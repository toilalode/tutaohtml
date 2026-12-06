'use strict';
(function(){
const RED=0xff2a2a,DEEP=0xc01010,BLK=0x0a0a0c,ORG=0xff6a1a,hyp=Math.hypot,PI=Math.PI;
const VIS=60,HP_LOSS=.4,DMG_UP=1.4,DELAY_K=.95,SELF_COST=.005,STA_UP=3,DMG_DIV=3,CD_KEYS=['5z','5x','5c','5v'];
const Sl={on:false,id:0,g:null,core:null};
let hid=false,pose=null,lastT=performance.now()/1000,sealTx=null,prevHp=P.hp;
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

function beginSeal(g,core){
 Sl.on=true;Sl.id++;Sl.g=g;Sl.core=core;
 CD_KEYS.forEach(k=>{P.cd[k]=0})}
function endSeal(){
 if(!Sl.on)return;
 Sl.on=false;
 enemies.forEach(e=>{e.cyIn=0;dropMark(e)});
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
function step(dt,T){
 if(!Sl.on){prevHp=P.hp;return}
 if(paused)return;
 const loss=prevHp-Math.max(0,P.hp);
 if(loss>0)reflect(loss);
 prevHp=P.hp;
 if(P.sty==5)CD_KEYS.forEach(k=>{if(P.cd[k]>0)P.cd[k]=0});
 enemies.forEach(e=>{
  if(e.hp<=0)return;
  if(!e.cyIn){
   e.cyIn=1;
   if(e.cyId!==Sl.id){e.cyId=Sl.id;e.cyMax=baseMax(e);e.hp-=e.cyMax*HP_LOSS;e.hit=8}
   if(!e.cyMk){e.cyMk=mkMark();e.m.add(e.cyMk)}}
  if(e.cyMk)e.cyMk.rotation.z+=dt*3;
  if(!e.dummy&&e.cd>0)e.cd-=dt*(1/DELAY_K-1)});
 const u=Sl.g&&Sl.g.userData;
 if(u){u.pl.rotation.z+=dt*.4;u.p1.rotation.y+=dt*.9;u.p2.rotation.y-=dt*1.3;u.wall.material.opacity=.12+.05*Math.sin(T*3)}}

async function sB(){
 const p=player.position,fe=lock(),[tx,tz]=target(),live=posOf(fe,tx,tz);
 say('Chung Yên Kiếm Pháp — Chiêu B: Chung Yên Phong Ấn',1600);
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
  for(let f=0;f<32;f++){
   const k=(f+1)/32,e=k*k,y=p.y+6.5+(95-p.y-6.5)*e;
   sw.scale.setScalar(2+.4*k);sw.position.set(p.x,y,p.z);sw.lookAt(p.x,y+40,p.z);
   if(f%2==0)trail(p.x,y-4,p.z,f&2?RED:ORG,2.2);
   await wait(1)}
  const[ax,az]=live();
  sw.position.set(ax,100,az);sw.lookAt(ax,0,az);
  for(let f=0;f<14;f++){
   const k=(f+1)/14,e=k*k,[x,z]=live(),y=100+(14.5-100)*e;
   sw.position.set(x,y,z);sw.lookAt(x,0,z);
   trail(x,y+4,z,f&1?RED:ORG,2.6);
   await wait(1)}
  const[ex,ez]=live();
  hit(ex,ez,18,60000,.6);
  FXK('boom',{x:ex,z:ez,r:22,col:RED});FXK('boom',{x:ex,z:ez,r:14,col:BLK});
  window.vfx.pillar(ex,ez,14,110,RED,BLK);flash(RED);shake=Math.max(shake,30);
  zone=buildZone(ex,ez);
  beginSeal(zone,sw);handed=true;
  say('Phong Ấn — BẬT (bấm B để tắt)',1800);
  for(let f=0;f<24;f++){
   const k=(f+1)/24,e=1-(1-k)*(1-k);
   zone.scale.setScalar(.05+.95*e);shake=Math.max(shake,6);
   await wait(1)}
  await wait(12)
 }finally{
  figs.forEach(q=>drop(q.g));
  if(!handed){drop(sw);if(zone)drop(zone)}
  if(fl){P.flyN--;P.flyH=.01}}}

async function exec(f){P.busy++;P.lk++;try{await f()}catch(e){console.error(e)}finally{reset();P.busy--;P.lk--}}

const baseRun=run;
run=function(sp,k0){if(sp&&sp.sp=='cyB')return exec(sB);return baseRun(sp,k0)};
const baseCast=cast;
cast=function(k){
 if(P.sty==5&&String(k).toLowerCase()=='b'&&Sl.on&&!paused&&!(P.lk>0)){endSeal();return}
 return baseCast(k)};
const baseCost=costMul;
costMul=function(){const c=baseCost();return Sl.on&&P.sty==5?{cd:0,st:c.st*STA_UP}:c};
const baseDmg=dmgMul;
dmgMul=function(){const m=baseDmg();return Sl.on&&P.sty==5?m/DMG_DIV:m};
const baseHurt=hurt;
hurt=function(d){
 if(!Sl.on)return baseHurt(d);
 baseHurt(d*DMG_UP);
 reflect(d*DMG_UP);
 prevHp=P.hp};
window.cyBossK=e=>Sl.on?1/DELAY_K:1;

{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{
  const T=performance.now()/1000,dt=Math.min(.05,Math.max(0,T-lastT));lastT=T;
  if(hid){PA.sb.visible=false;PA.sg.visible=false}
  if(pose)pose();
  step(dt,T)}catch(e){console.error(e)}
 return rd(s,c)}}

SK[5].b={n:'Phong Ấn Chung Yên',sp:'cyB',cd:60,sta:80};
NOTE[5]=NOTE[5]||{};
NOTE[5].b='Chiêu B (bật/tắt): hiện hình bóng 4 chiêu Chung Yên rồi dung hợp thành kiếm, người chơi bay lên trời, kiếm phi xuống quái và phong ấn toàn bản đồ (bán kính vô hạn) cho đến khi bấm B lần nữa.';
GUIDE['Phó bản']+='<h3>Chung Yên Kiếm Pháp — Chiêu B: Chung Yên Phong Ấn</h3>Bốn hình bóng Chung Yên dung hợp thành kiếm, người chơi bay lên trời, kiếm phi xuống quái. Phong ấn bán kính vô hạn, bật/tắt bằng B. <b>Người chơi:</b> Z X C V không hồi chiêu, tiêu hao thể lực ×3, sát thương Chung Yên Kiếm Pháp ÷3, mọi sát thương nhận vào được tự phản lại quái. <b>Quái:</b> mất 40% máu gốc (máu tối đa), sát thương ×1,4, hồi chiêu nhanh hơn 5%, mỗi lần đánh trúng người chơi lại mất thêm 0,5% máu gốc.';
})();
