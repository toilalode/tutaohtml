'use strict';
(function(){
const RED=0xff2a2a,DEEP=0xc01010,BLK=0x0a0a0c,ORG=0xff6a1a,hyp=Math.hypot,PI=Math.PI;
const VIS=60,HP_LOSS=.4,DMG_UP=1.4,DELAY_K=.95,SELF_COST=.005,STA_UP=3,DMG_DIV=3,CD_KEYS=['5z','5x','5c','5v'];
const OFF_CD=0,KT_CD=0,KT_WIN=500,KT_HOLD=600,KT_RANGE=90,B_KEY='5b',KT_KEY='5kt';
const FEAR_SPD=18,BOSS_CD_K=3;
let fearOn=false;
const HEAL_PEN=2,sealDmg=()=>['z','x','c','v'].reduce((a,k)=>a+((SK[5][k]&&SK[5][k].tot)||0),0)*2;
const Sl={on:false,id:0,g:null,core:null},Kt={m:null,t:0};
let hid=false,pose=null,lastT=performance.now()/1000,sealTx=null,prevHp=P.hp,holdT=0,holdId=null;
const own=k=>!window.cyOwn||window.cyOwn(k);
const drop=g=>{scene.remove(g);freeObj(g)};
const raised=()=>{PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};
const reset=()=>{pose=null;if(hid){hid=false;try{PA.sb.visible=true;PA.sg.visible=true}catch(e){}}};
const mkBlade=sc=>{
 const g=new THREE.Group(),
  b=new THREE.Mesh(G('CYSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(RED,.95)),
  e=new THREE.Mesh(G('CYSE',()=>new THREE.BoxGeometry(.18,.2,7.2)),mat(BLK,.97)),
  gd=new THREE.Mesh(G('CYSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(BLK,.95));
 b.position.z=3.6;e.position.z=3.6;gd.position.z=.2;g.add(b,e,gd);g.scale.setScalar(sc);scene.add(g);return g};
const nearFoe=(x,z)=>{let b=null,bd=1e9;enemies.forEach(e=>{if(e.hp>0){const d=hyp(e.m.position.x-x,e.m.position.z-z);if(d<bd){bd=d;b=e}}});return b?{e:b,d:bd}:null};
const lock=()=>{const p=player.position,F=nearFoe(p.x,p.z);return F&&F.d<60?F.e:null};
const posOf=(fe,fx,fz)=>()=>fe&&fe.hp>0?[fe.m.position.x,fe.m.position.z]:[fx,fz];
const trail=(x,y,z,col,sz)=>{
 const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(col,.8));
 m.position.set(x,y,z);m.scale.setScalar(sz);
 add(m,12,(f,t)=>{m.scale.setScalar(sz*(1-t*.6));m.material.opacity=.8*(1-t)})};
const sealTex=()=>sealTx||(sealTx=tex((g,r)=>{
 g.strokeStyle='#ff2a2a';g.fillStyle='#ff2a2a';g.lineCap='round';
 [[.97,10],[.86,5],[.62,6],[.3,5]].forEach(([k,w])=>{g.lineWidth=w;g.beginPath();g.arc(0,0,r*k,0,7);g.stroke()});
 g.font='bold 44px sans-serif';g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.fillText('封',0,-r*.74);g.restore()}
 g.lineWidth=4;g.beginPath();
 for(let i=0;i<8;i++){const a=i*PI/4,b=(i+3)*PI/4;g.moveTo(Math.cos(a)*r*.62,Math.sin(a)*r*.62);g.lineTo(Math.cos(b)*r*.62,Math.sin(b)*r*.62)}
 g.stroke();
 g.font='bold 120px sans-serif';g.fillText('封',0,0)},512));
const piv=m=>{const q=new THREE.Group();q.add(m);return q};
function buildZone(x,z){
 const g=new THREE.Group(),pl=plane(sealTex(),VIS*2,.85),
  a1=new THREE.Mesh(G('CYSR1',()=>new THREE.TorusGeometry(VIS,.5,6,48,4.2)),mat(RED,.85)),
  a2=new THREE.Mesh(G('CYSR2',()=>new THREE.TorusGeometry(VIS*.62,.4,6,40,3.4)),mat(BLK,.85)),
  wall=new THREE.Mesh(G('CYSW',()=>new THREE.CylinderGeometry(1,1,1,48,1,true)),mat(RED,.13));
 pl.rotation.x=-PI/2;pl.position.y=.12;
 a1.rotation.x=a2.rotation.x=PI/2;a1.position.y=a2.position.y=.2;
 wall.scale.set(VIS,32,VIS);wall.position.y=16;
 const p1=piv(a1),p2=piv(a2);
 g.add(pl,p1,p2,wall);
 const n=window.LOW?6:10;
 for(let i=0;i<n;i++){
  const a=i/n*PI*2,b=new THREE.Mesh(G('CYSP',()=>new THREE.BoxGeometry(1.2,30,1.2)),mat(i&1?DEEP:RED,.6));
  b.position.set(Math.cos(a)*VIS,15,Math.sin(a)*VIS);g.add(b)}
 g.position.set(x,0,z);g.userData={pl,p1,p2,wall};g.scale.setScalar(.05);scene.add(g);return g}
const mkMark=()=>{
 const m=new THREE.Mesh(G('CYMK',()=>new THREE.RingGeometry(.7,1,24)),mat(RED,.9));
 m.rotation.x=-PI/2;m.position.y=3.2;m.scale.setScalar(1.1);return m};
const dropMark=e=>{if(e.cyMk){e.m.remove(e.cyMk);e.cyMk.material.dispose();e.cyMk=null}};
const baseMax=e=>isFinite(e.max)&&e.max>0?e.max:e.hp;
const freeFoes=()=>{enemies.forEach(e=>{e.cyIn=0;dropMark(e)})};

function beginSeal(g,core){
 ktDrop();
 Sl.on=true;Sl.id++;Sl.g=g;Sl.core=core;
 P.cd[B_KEY]=0;
 CD_KEYS.forEach(k=>{P.cd[k]=0})}
function endSeal(){
 if(!Sl.on)return;
 Sl.on=false;
 freeFoes();
 if(Sl.g){drop(Sl.g);Sl.g=null}
 if(Sl.core){drop(Sl.core);Sl.core=null}
 say('Chung Yên Phong Ấn — TẮT',1200)}
function reflect(dd){
 const foes=enemies.filter(e=>e.hp>0);
 if(!foes.length)return;
 const q=player.position;
 let a=foes[0],bd=1e9;
 foes.forEach(e=>{const t=hyp(e.m.position.x-q.x,e.m.position.z-q.z);if(t<bd){bd=t;a=e}});
 if(a.cyMax===undefined)a.cyMax=baseMax(a);
 a.hp-=a.cyMax*SELF_COST;
 const back=dd*dmgMul();
 foes.forEach(e=>{e.hp-=back;e.hit=8});
 FXK('slash',{x:a.m.position.x,z:a.m.position.z,r:5,col:RED})}
function slay(x,z,r){
 enemies.forEach(e=>{
  if(e.hp<=0||hyp(e.m.position.x-x,e.m.position.z-z)>r)return;
  e.hit=10;
  if(e.infOn||e.inf){if(!e.infOn)dummyInf(e,true);e.infDead=1;e.infDmg=Infinity}else{e.imm=0;e.hp=-1}
  FXK('slash',{x:e.m.position.x,z:e.m.position.z,r:8,col:RED})})}
function ktDrop(){
 if(!Kt.m)return;
 drop(Kt.m);Kt.m=null;Kt.t=0}
function ktStep(dt,T){
 const m=Kt.m;
 if(!m||paused)return;
 if(P.sty!=5){ktDrop();return}
 Kt.t-=dt;
 if(Kt.t<=0){ktDrop();say('Kiếm Lãnh Địa tan biến',1200);return}
 const p=player.position,s=Math.sin(yaw),c=Math.cos(yaw),
  tx=p.x-s*2.4+c*1.8,tz=p.z-c*2.4-s*1.8,ty=p.y+3.6+Math.sin(T*2)*.3;
 m.position.x+=(tx-m.position.x)*.2;
 m.position.y+=(ty-m.position.y)*.2;
 m.position.z+=(tz-m.position.z)*.2;
 m.scale.setScalar(m.scale.x+(1.1-m.scale.x)*.2);
 m.lookAt(m.position.x,m.position.y+10,m.position.z);
 m.visible=Kt.t>3||Math.floor(T*6)%2==0}
function fearStep(dt){
 if(!fearOn||paused)return;
 const b=enemies.find(e=>e.boss&&e.hp>0);
 if(!b)return;
 const p=b.m.position,q=player.position,dx=p.x-q.x,dz=p.z-q.z,d=hyp(dx,dz)||1,s=FEAR_SPD*dt;
 p.x+=dx/d*s;p.z+=dz/d*s;
 const r=hyp(p.x,p.z);if(r>96){p.x*=96/r;p.z*=96/r}}
function step(dt,T){
 fearStep(dt);
 if(!Sl.on){prevHp=P.hp;ktStep(dt,T);return}
 if(paused)return;
 if(P.hp<prevHp){const loss=prevHp-P.hp;P.hp=prevHp;reflect(loss)}
 prevHp=P.hp;
 P.cd[B_KEY]=0;
 if(P.sty==5)CD_KEYS.forEach(k=>{if(P.cd[k]>0)P.cd[k]=0});
 enemies.forEach(e=>{
  if(e.hp<=0)return;
  if(!e.cyIn){
   e.cyIn=1;
   if(e.cyId!==Sl.id){e.cyId=Sl.id;e.cyMax=baseMax(e);e.hp-=e.cyMax*HP_LOSS;e.hit=8}
   e.cyLast=e.hp;
   e.cyX=e.m.position.x;e.cyZ=e.m.position.z;
   if(!e.cyMk){e.cyMk=mkMark();e.m.add(e.cyMk)}}
  if(!e.infOn&&!e.imm){if(e.cyLast!==undefined&&e.hp>e.cyLast)e.hp-=(e.hp-e.cyLast)*HEAL_PEN;e.cyLast=e.hp}
  e.m.position.x=e.cyX;e.m.position.z=e.cyZ;
  if(e.cyMk)e.cyMk.rotation.z+=dt*3;
  if(!e.dummy&&e.cd>0)e.cd-=dt*(1/DELAY_K-1)});
 const u=Sl.g&&Sl.g.userData;
 if(u){u.pl.rotation.z+=dt*.4;u.p1.rotation.y+=dt*.9;u.p2.rotation.y-=dt*1.3;u.wall.material.opacity=.12+.05*Math.sin(T*3)}}

async function sB(){
 const p=player.position,fe=lock(),[tx,tz]=target(),live=posOf(fe,tx,tz);
 say('Chung Yên Kiếm Pháp — Chiêu B: Chung Yên Phong Ấn',1600);
 if(enemies.some(e=>e.boss&&e.hp>0)){fearOn=true;say('Chung Yên Hoàng Đế hoảng sợ bỏ chạy!',2000)}
 const R0=11,names=['Nhất Thức: Vô Thủ','Tam Thức: Trảm Thần','Tứ Thức: Trích Tiên','Chung Chương'],cols=[RED,DEEP,ORG,BLK],
  poses=[u=>{u.aL.rotation.x=u.aR.rotation.x=-2.7},u=>{u.aR.rotation.x=-3;u.aL.rotation.x=-.6},u=>{u.aL.rotation.x=u.aR.rotation.x=-1.57},u=>{u.aR.rotation.x=-2.3;u.aL.rotation.x=-1.2}],
  face=q=>{q.g.rotation.y=Math.atan2(p.x-q.g.position.x,p.z-q.g.position.z)},
  figs=cols.map((c,i)=>{
   const m=mat(c,0),g=roblox({mat:m}),a=i*PI/2+PI/4;
   g.scale.setScalar(4.2);poses[i](g.userData);g.position.set(p.x+Math.cos(a)*R0,p.y,p.z+Math.sin(a)*R0);
   const q={g,m,a};face(q);scene.add(g);return q}),
  sw=mkBlade(.01);
 let handed=false,zone=null,fl=0;
 hid=true;pose=raised;
 try{
  P.flyN++;fl=1;P.flyH=26;
  for(let i=0;i<4;i++){
   say(names[i],700);flash(cols[i]==BLK?RED:cols[i]);
   for(let f=0;f<14;f++){figs[i].m.opacity=.6*(f+1)/14;figs.forEach(q=>{q.g.position.y=p.y});await wait(1)}}
  await wait(10);
  for(let f=0;f<36;f++){
   const k=(f+1)/36,e=k*k;
   figs.forEach(q=>{
    const a=q.a+k*PI*1.6,r=R0*(1-e);
    q.g.position.set(p.x+Math.cos(a)*r,p.y+6.5*e,p.z+Math.sin(a)*r);face(q);
    q.g.scale.setScalar(4.2*(1-.8*e));q.m.opacity=.6*(1-.5*e)});
   sw.scale.setScalar(.2+1.8*e);sw.position.set(p.x,p.y+6.5,p.z);sw.lookAt(p.x,p.y+60,p.z);
   await wait(1)}
  figs.splice(0).forEach(q=>drop(q.g));
  flash(RED);shake=Math.max(shake,14);FXK('ring',{r:12,life:24,col:RED});
  await wait(6);
  const s0=p.y+6.5;
  for(let f=0;f<32;f++){
   const k=(f+1)/32,e=k*k,y=s0+(95-s0)*e;
   sw.scale.setScalar(2+.4*k);sw.position.set(p.x,y,p.z);sw.lookAt(p.x,y+40,p.z);
   p.y=y-6.5;P.flyH=p.y;
   if(f%2==0){trail(p.x,y-4,p.z,f&2?RED:ORG,2.2);trail(p.x,p.y,p.z,f&2?ORG:RED,1.6)}
   await wait(1)}
  const top=p.y,[ax,az]=live();
  sw.position.set(ax,100,az);sw.lookAt(ax,0,az);
  for(let f=0;f<14;f++){
   const k=(f+1)/14,e=k*k,[x,z]=live(),y=100+(14.5-100)*e;
   sw.position.set(x,y,z);sw.lookAt(x,0,z);
   trail(x,y+4,z,f&1?RED:ORG,2.6);
   await wait(1)}
  const[ex,ez]=live();
  hit(ex,ez,18,sealDmg(),.6);
  FXK('boom',{x:ex,z:ez,r:22,col:RED});FXK('boom',{x:ex,z:ez,r:14,col:BLK});
  window.vfx.pillar(ex,ez,14,110,RED,BLK);flash(RED);shake=Math.max(shake,30);
  zone=buildZone(ex,ez);
  fearOn=false;beginSeal(zone,sw);handed=true;
  say('Phong Ấn — BẬT (bấm B để rút kiếm, tắt phong ấn)',1800);
  for(let f=0;f<24;f++){
   const k=(f+1)/24,e=1-(1-k)*(1-k);
   zone.scale.setScalar(.05+.95*e);shake=Math.max(shake,6);
   p.y=top*(1-e);P.flyH=p.y;
   await wait(1)}
  await wait(12)
 }finally{
  fearOn=false;
  figs.forEach(q=>drop(q.g));
  if(!handed){drop(sw);if(zone)drop(zone)}
  if(fl){P.flyN--;P.flyH=.01}}}

async function sOff(){
 const g=Sl.g,core=Sl.core,p=player.position;
 if(!g||!core){endSeal();P.cd[B_KEY]=OFF_CD;return}
 const cx=core.position.x,cz=core.position.z,sy=core.position.y,top=sy+26,fx=Math.sin(yaw),fz=Math.cos(yaw),u=g.userData;
 let fl=0,gAlive=true,handed=false;
 say('Chung Yên Phong Ấn — Rút kiếm',1800);
 hid=true;
 pose=()=>{PA.aR.rotation.set(-.6,0,0);PA.aL.rotation.set(-.6,0,0)};
 try{
  P.flyN++;fl=1;
  const x0=p.x,z0=p.z,y0=p.y;
  for(let f=0;f<26;f++){
   const k=(f+1)/26,e=1-(1-k)*(1-k),y=y0+(sy+.5-y0)*e;
   p.set(x0+(cx-x0)*e,y,z0+(cz-z0)*e);P.flyH=y;
   if(f%3==0)trail(p.x,p.y+1,p.z,f&1?RED:ORG,1.4);
   await wait(1)}
  Sl.on=false;Sl.g=null;Sl.core=null;
  freeFoes();
  say('Chung Yên Phong Ấn — TẮT',1600);
  flash(RED);shake=Math.max(shake,14);
  window.vfx.pillar(cx,cz,10,90,RED,BLK);
  for(let f=0;f<28;f++){
   const k=(f+1)/28,e=k*k,y=sy+(top-sy)*e;
   core.position.y=y;p.y=y+.5;P.flyH=p.y;
   u.pl.rotation.z+=.02;u.p1.rotation.y+=.04;u.p2.rotation.y-=.05;
   shake=Math.max(shake,5+k*6);
   if(f%4==0){FXK('boom',{x:cx,z:cz,r:6+k*8,col:RED});trail(cx,y-6,cz,ORG,2)}
   await wait(1)}
  for(let f=0;f<34;f++){
   const k=(f+1)/34,e=k*k,a=k*PI,dx=fx*Math.sin(a),dy=-Math.cos(a),dz=fz*Math.sin(a),s=2.4+k,m=s*3.6;
   core.scale.setScalar(s);
   core.position.set(cx,top,cz);core.lookAt(cx+dx*10,top+dy*10,cz+dz*10);
   p.y=top+.5-Math.min(1,k*1.6)*7;P.flyH=p.y;
   if(k>.5)pose=raised;
   g.scale.setScalar(Math.max(.001,1-e));
   g.position.set(cx+dx*m*e,(top+dy*m)*e,cz+dz*m*e);
   g.rotation.y+=.1+k*.5;u.p1.rotation.y+=.08;u.p2.rotation.y-=.1;
   shake=Math.max(shake,8);
   if(f%3==0)trail(cx+dx*m*(.3+k*.7),top+dy*m*(.3+k*.7),cz+dz*m*(.3+k*.7),f&1?RED:BLK,2.4);
   await wait(1)}
  drop(g);gAlive=false;
  flash(RED);shake=Math.max(shake,16);FXK('ring',{r:16,life:24,col:RED});
  const yt=p.y;
  for(let f=0;f<30;f++){
   const k=(f+1)/30,e=1-(1-k)*(1-k);
   p.y=yt*(1-e);P.flyH=p.y;
   core.position.set(p.x,p.y+6.5,p.z);core.lookAt(p.x,p.y+60,p.z);
   core.scale.setScalar(3.4-2*e);
   await wait(1)}
  Kt.m=core;Kt.t=KT_WIN;handed=true;
  say(own('kt')?'Kiếm Lãnh Địa — giữ B 0,6 giây để Lãnh Địa Kiếm Trảm (bấm nhanh B = Phong Ấn mới)':'Kiếm Lãnh Địa — chưa mở khoá Lãnh Địa Kiếm Trảm',3000)
 }finally{
  if(Sl.on){endSeal();gAlive=false;handed=true}
  if(gAlive)drop(g);
  if(!handed)drop(core);
  if(fl){P.flyN--;P.flyH=.01}
  P.cd[B_KEY]=OFF_CD}}

async function sK(){
 const sw=Kt.m;
 if(!sw)return;
 Kt.m=null;Kt.t=0;
 P.cd[KT_KEY]=KT_CD;
 const p=player.position,fe=lock(),[tx,tz]=target(),live=posOf(fe,tx,tz);
 let fl=0;
 say('Chung Yên Kiếm Pháp — Lãnh Địa Kiếm Trảm',2400);
 hid=true;pose=raised;
 try{
  P.flyN++;fl=1;P.flyH=16;
  flash(RED);FXK('floor',{tex:sealTex(),size:56,life:120});
  for(let f=0;f<24;f++){
   const k=(f+1)/24;
   sw.scale.setScalar(1.1+k*3.9);sw.position.set(p.x,p.y+6.5,p.z);sw.lookAt(p.x,p.y+60,p.z);
   shake=Math.max(shake,3+k*5);
   if(f%6==0)FXK('ring',{r:10+k*14,life:16,col:f%12?BLK:RED});
   await wait(1)}
  const[ax,az]=live(),dx0=ax-p.x,dz0=az-p.z,d=hyp(dx0,dz0),
   fx=d>1?dx0/d:Math.sin(yaw),fz=d>1?dz0/d:Math.cos(yaw),
   H=p.y+6.5,reach=Math.max(60,hyp(d,H)+14),S=reach/7.2;
  for(let f=0;f<16;f++){
   const k=(f+1)/16;
   sw.scale.setScalar(5+(S-5)*k);sw.position.set(p.x,p.y+6.5,p.z);sw.lookAt(p.x,p.y+60,p.z);
   shake=Math.max(shake,8+k*6);
   await wait(1)}
  const th0=-.35,th1=Math.atan2(d,-H);
  for(let f=0;f<12;f++){
   const k=(f+1)/12,th=th0+(th1-th0)*k*k,sn=Math.sin(th),cs=Math.cos(th),ox=p.x,oy=p.y+6.5,oz=p.z;
   sw.position.set(ox,oy,oz);sw.lookAt(ox+fx*sn*10,oy+cs*10,oz+fz*sn*10);
   [.5,.75,1].forEach((j,i)=>trail(ox+fx*sn*reach*j,oy+cs*reach*j,oz+fz*sn*reach*j,i?RED:ORG,3.4));
   shake=Math.max(shake,14);
   await wait(1)}
  const[ex,ez]=live();
  FXK('boom',{x:ex,z:ez,r:46,col:RED});FXK('boom',{x:ex,z:ez,r:30,col:BLK});FXK('boom',{x:ex,z:ez,r:18,col:ORG});
  window.vfx.pillar(ex,ez,28,170,RED,BLK);window.vfx.orb(ex,ez,70,RED,BLK);
  flash(RED);shake=Math.max(shake,40);
  slay(ex,ez,KT_RANGE);
  P.flyH=.01;
  for(let f=0;f<24;f++){
   const k=(f+1)/24;
   sw.scale.setScalar(S*(1-k)+.01);
   await wait(1)}
  await wait(20)
 }finally{
  drop(sw);
  if(fl){P.flyN--;P.flyH=.01}}}

async function exec(f){P.busy++;P.lk++;try{await f()}catch(e){console.error(e)}finally{reset();P.busy--;P.lk--}}

const ktReady=()=>P.sty==5&&!!Kt.m&&!paused&&!(P.lk>0)&&!(P.busy>0)&&!(P.cut>0);
function ktTry(){
 if(!ktReady())return;
 if(!own('kt'))return toast('Chưa mở khoá Lãnh Địa Kiếm Trảm — cần chết 1 lần bởi Chung Yên Trảm Địa, rồi mở ở Thương Nhân Chung Yên');
 if(P.cd[KT_KEY]>0)return toast('Lãnh Địa Kiếm Trảm hồi chiêu '+Math.ceil(P.cd[KT_KEY])+' giây');
 exec(sK)}
function holdStop(id){
 if(id!==undefined&&id!==holdId)return;
 clearTimeout(holdT);holdT=0;holdId=null}
function holdStart(id){
 holdStop();
 if(!(P.sty==5&&Kt.m))return;
 holdId=id;
 holdT=setTimeout(()=>{holdT=0;holdId=null;ktTry()},KT_HOLD)}
function holdRelease(id){
 if(id!==undefined&&id!==holdId)return;
 const pend=!!holdT;
 holdStop();
 if(pend&&P.sty==5&&Kt.m&&!Sl.on&&!paused&&!(P.lk>0)&&!(P.busy>0)){ktDrop();cast('b',true)}}
addEventListener('keydown',e=>{if(e.code=='KeyB'&&!e.repeat)holdStart('key')});
addEventListener('keyup',e=>{if(e.code=='KeyB')holdRelease('key')});
document.addEventListener('pointerdown',e=>{const b=bt.B;if(b&&b.contains(e.target))holdStart(e.pointerId)},true);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,e=>holdRelease(e.pointerId),true));

const LOCKED='RTYUZXCVKL',LOCK_MSG='Phong Ấn đang bật: cấm R T Y U Z X C V K L';
const lockedBtn=t=>{
 const b=t&&t.closest&&t.closest('button');
 if(!b)return false;
 for(const k of LOCKED)if(bt[k]&&bt[k]===b)return true;
 const n=b.querySelector('i');
 return !!n&&(n.textContent=='Cận Kiến'||n.textContent=='Quy Nhất'||n.textContent=='Hồn Chung Yên')};
const sealLocked=()=>Sl.on&&P.sty==5;
addEventListener('keydown',e=>{if(sealLocked()&&e.code.length==4&&e.code.startsWith('Key')&&LOCKED.includes(e.code[3])){e.stopImmediatePropagation();toast(LOCK_MSG)}},true);
document.addEventListener('pointerdown',e=>{if(sealLocked()&&lockedBtn(e.target)){e.stopPropagation();e.preventDefault();toast(LOCK_MSG)}},true);

const baseRun=run;
run=function(sp,k0){if(sp&&sp.sp=='cyB')return exec(sB);return baseRun(sp,k0)};
const baseCast=cast;
cast=function(k,force){
 const kb=P.sty==5&&String(k).toLowerCase()=='b';
 if(sealLocked()&&'zxcv'.includes(String(k).toLowerCase()))return toast(LOCK_MSG);
 if(kb&&Sl.on&&!paused&&!(P.lk>0)){exec(sOff);return}
 if(kb&&!Sl.on&&!own('seal'))return toast('Chưa mở khoá Chung Yên Phong Ấn — cần chết 10 lần bởi Kiếm Hồn Hộ Chủ hoặc Mưa Kiếm, rồi mở ở Thương Nhân Chung Yên');
 if(kb&&!force&&!Sl.on&&Kt.m&&own('kt'))return;
 return baseCast(k)};
const baseBuff=buff;
buff=function(k){if(sealLocked())return toast(LOCK_MSG);return baseBuff(k)};
const baseCost=costMul;
costMul=function(){const c=baseCost();return Sl.on&&P.sty==5?{cd:0,st:c.st*STA_UP}:c};
const baseDmg=dmgMul;
dmgMul=function(){const m=baseDmg();return Sl.on&&P.sty==5?m/DMG_DIV:m};
const baseHurt=hurt;
hurt=function(d){
 if(!Sl.on)return baseHurt(d);
 if(P.inv>0||P.lk>0)return;
 reflect(d*DMG_UP)};
window.cyBossK=e=>Sl.on?BOSS_CD_K:1;

{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{
  const T=performance.now()/1000,dt=Math.min(.05,Math.max(0,T-lastT));lastT=T;
  if(hid){PA.sb.visible=false;PA.sg.visible=false}
  if(pose)pose();
  step(dt,T)}catch(e){console.error(e)}
 return rd(s,c)}}

SK[5].b={n:'Phong Ấn Chung Yên',sp:'cyB',cd:OFF_CD*60,sta:80};
NOTE[5]=NOTE[5]||{};
NOTE[5].b='Chiêu B (bật/tắt): cần mở khoá ở Thương Nhân Chung Yên (chết 10 lần bởi Kiếm Hồn Hộ Chủ hoặc Mưa Kiếm của boss). Hiện hình bóng 4 chiêu Chung Yên rồi dung hợp thành kiếm, người chơi bay theo kiếm lên trời, kiếm phi xuống quái và phong ấn toàn bản đồ. Bấm B lần nữa: người chơi rút kiếm phong ấn, toàn bộ Lãnh Địa hợp nhất thành 1 thanh kiếm, chiêu không có hồi chiêu. Ngay sau đó giữ B 0,6 giây để dùng Lãnh Địa Kiếm Trảm (cần mở khoá riêng); bấm nhanh B (nhả trước 0,6 giây) thì mở Phong Ấn mới.';
GUIDE['Phó bản']+='<h3>Chung Yên Kiếm Pháp — Chiêu B: Chung Yên Phong Ấn</h3>Mở khoá ở Thương Nhân Chung Yên: cần chết 10 lần bởi Kiếm Hồn Hộ Chủ hoặc Mưa Kiếm của boss (cộng chung, không mất số lần chết). Boss Chung Yên sợ hãi bỏ chạy khi bạn thi triển chiêu này. Bốn hình bóng Chung Yên dung hợp thành kiếm, người chơi bay theo kiếm lên trời rồi kiếm phi xuống quái. Phong ấn bán kính vô hạn, bật/tắt bằng B. <b>Người chơi:</b> cấm dùng R T Y U Z X C V K L, sát thương Chung Yên Kiếm Pháp ÷3, mọi sát thương nhận vào được phản lại quái và <b>không bị mất máu</b>. <b>Quái:</b> mất 40% máu gốc (máu tối đa), sát thương ×1,4, hồi chiêu nhanh hơn 5% (riêng boss Chung Yên hồi chiêu nhanh gấp 3 nên ra chiêu nhiều hơn), <b>đứng yên tại chỗ</b>, mỗi lần đánh trúng người chơi lại mất thêm 0,5% máu gốc; quái hồi bao nhiêu máu thì bị trừ gấp 2 lần số máu hồi đó. Nhát phong ấn gây sát thương bằng 2 lần tổng sát thương 4 chiêu đầu (Z X C V).<br><b>Tắt phong ấn:</b> bấm B, người chơi bay tới rút kiếm phong ấn, toàn bộ Lãnh Địa hợp nhất thành 1 thanh kiếm. Chiêu Phong Ấn không có hồi chiêu.<h3>Chung Yên Kiếm Pháp — Lãnh Địa Kiếm Trảm</h3>Mở khoá ở Thương Nhân Chung Yên: cần chết 1 lần bởi Chung Yên Trảm Địa của boss Dạng 2 (không mất số lần chết). Sau khi tắt phong ấn, Kiếm Lãnh Địa tồn tại <b>500 giây</b> rồi mới bị huỷ. Trong thời gian đó, <b>giữ B 0,6 giây</b> để dùng sức mạnh Kiếm Lãnh Địa chém một nhát tạo vụ nổ cực mạnh, quái trong tầm chắc chắn chết, <b>kể cả quái vô hạn máu</b>. Bấm nhanh B (nhả trước 0,6 giây) thì mở Phong Ấn mới. Không có hồi chiêu.';
})();
