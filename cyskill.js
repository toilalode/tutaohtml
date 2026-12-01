'use strict';
(function(){
const RED=0xff2a2a,DEEP=0xc01010,BLK=0x0a0a0c,ORG=0xff6a1a,AMB=0xffa030,hyp=Math.hypot,PI=Math.PI;
const drop=g=>{scene.remove(g);freeObj(g)};
const mkBlade=sc=>{
 const g=new THREE.Group(),
  b=new THREE.Mesh(G('CYSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(RED,.95)),
  e=new THREE.Mesh(G('CYSE',()=>new THREE.BoxGeometry(.18,.2,7.2)),mat(BLK,.97)),
  gd=new THREE.Mesh(G('CYSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(BLK,.95));
 b.position.z=3.6;e.position.z=3.6;gd.position.z=.2;g.add(b,e,gd);g.scale.setScalar(sc);scene.add(g);return g};
const nearFoe=(x,z)=>{let b=null,bd=1e9;enemies.forEach(e=>{if(e.hp>0){const d=hyp(e.m.position.x-x,e.m.position.z-z);if(d<bd){bd=d;b=e}}});return b?{e:b,d:bd}:null};
const lock=()=>{const p=player.position,F=nearFoe(p.x,p.z);return F&&F.d<60?F.e:null};
const posOf=(fe,fx,fz)=>()=>fe&&fe.hp>0?[fe.m.position.x,fe.m.position.z]:[fx,fz];

let spinOn=false,spinA=0,hid=false,flipOn=false,flipA=0,flipY=0,pose=null;
{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{if(spinOn)player.rotation.y=spinA;if(flipOn){player.rotation.order='YXZ';player.rotation.set(flipA,flipY,0);pb.position.set(0,1.1*(Math.cos(flipA)-1),-1.1*Math.sin(flipA))}if(hid){PA.sb.visible=false;PA.sg.visible=false;PA.aR.rotation.x=PA.aL.rotation.x=-1.5}if(pose)pose()}catch(e){}
 return rd(s,c)}}
const reset=()=>{spinOn=false;pose=null;if(flipOn){flipOn=false;try{player.rotation.order='XYZ';player.rotation.x=0;pb.position.set(0,0,0)}catch(e){}}if(hid){hid=false;try{PA.sb.visible=true;PA.sg.visible=true}catch(e){}}};
const raised=()=>{PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};

function ringFire(r){
 const pal=[BLK,DEEP,0xff3a22],g=new THREE.Group(),arcs=[];
 [[r,4.6,.1],[r*.72,3.6,.08],[r*1.25,2.8,.06]].forEach(([rr,arc,w],i)=>{
  const q=new THREE.Group();
  [[w*3.4,.35],[w*2,.6],[w,.95]].forEach(([tb,o],j)=>q.add(new THREE.Mesh(G('CYFR'+i+j+r,()=>new THREE.TorusGeometry(rr,tb,6,36,arc)),mat(pal[j],o))));
  q.rotation.z=i*2.1;g.add(q);arcs.push(q)});
 scene.add(g);return{g,arcs}}
function ringFlat(r){
 const g=new THREE.Group(),ws=[];
 [[r,4.2,RED,.2],[r*1.6,3.2,BLK,.16],[r*2.3,3.6,DEEP,.14]].forEach(([rr,arc,c,w],i)=>{
  const m=new THREE.Mesh(G('CYFL'+i+r,()=>new THREE.TorusGeometry(rr,w,6,36,arc)),mat(c,.85)),q=new THREE.Group();
  m.rotation.x=PI/2;q.add(m);q.rotation.y=i*3.1;g.add(q);ws.push(q)});
 scene.add(g);return{g,ws}}
const orbit=(sw,cx,cy,cz,fx,fz,r,th)=>{
 const rx=fz,rz=-fx,c=Math.cos(th),s=Math.sin(th),px=cx+rx*r*c,py=cy+r*s,pz=cz+rz*r*c;
 sw.position.set(px,py,pz);sw.lookAt(px-rx*s,py+c,pz-rz*s)};

const crescent=(R,A,w)=>{
 const sh=new THREE.Shape(),N=24;
 for(let i=0;i<=N;i++){const t=-A/2+A*i/N,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=N;i>=0;i--){const t=-A/2+A*i/N,r=R-w*Math.sin(PI*i/N);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}
 return new THREE.ShapeGeometry(sh)};
const vslash=(sx,sz,fx,fz,l,col,sc=1,tilt=0)=>{
 const R=8.5,A=2.4,th=Math.atan2(fx,fz)-PI/2,reach=Math.max(6,l-4),
  m=new THREE.Mesh(G('CYCR1',()=>crescent(R,A,3.2)),mat(col,.95)),
  c=new THREE.Mesh(G('CYCR2',()=>crescent(R,A,1.4)),mat(BLK,.95)),
  place=t=>{const d=1+(reach-1)*t;m.position.set(sx+fx*d,2*sc,sz+fz*d);m.rotation.set(0,th,1.1-t+tilt);m.scale.setScalar((1+t*.3)*sc)};
 c.renderOrder=1;m.add(c);place(0);
 add(m,12,(f,t)=>{place(t);const o=.95*(1-t);m.material.opacity=o;c.material.opacity=o})};
const hslash=(x,z,a,col)=>{
 const m=new THREE.Mesh(G('CYCR1',()=>crescent(8.5,2.4,3.2)),mat(col,.9));
 m.rotation.order='YXZ';m.rotation.set(-PI/2,a-PI/2,0);m.position.set(x,1.4,z);
 add(m,10,(f,t)=>{m.scale.setScalar(.5+t*1.1);m.material.opacity=.9*(1-t)})};

async function s1(){
 const fe=lock(),[tx,tz]=target(),p=player.position,live=posOf(fe,tx,tz);
 say('Chung Yên Kiếm Pháp — Nhất Thức: Vô Thủ',1200);
 const A=ringFire(3.6),sw=mkBlade(.5);hid=true;let fl=0;
 const wheel=(R,cx,cy,cz,fx,fz,dir)=>{R.g.position.set(cx,cy,cz);R.g.rotation.y=Math.atan2(fx,fz)+PI/2;const t=performance.now()/80;R.arcs.forEach((m,i)=>{m.rotation.z+=dir*(i&1?-1:1)*.5;m.scale.setScalar(1+Math.sin(t+i*2.1)*.05)})};
 try{
  let n=0,nx=performance.now()+400;
  for(let f=0;n<15;f++){
   const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l;
   wheel(A,p.x,p.y+1.7,p.z,fx,fz,-1);
   orbit(sw,p.x,p.y+1.7,p.z,-fz,fx,3.6,-f*.5);
   flipY=Math.atan2(fx,fz);flipA=f*.5;flipOn=true;
   if(f%6==0)hit(ex,ez,10,250,.2);
   const t=performance.now();
   if(t>=nx){
    nx=t+400;n++;
    if(n==1)flash(RED);
    vslash(p.x,p.z,fx,fz,l,RED);
    hit(ex,ez,16,4000,.6);shake=Math.max(shake,10)}
   await wait(1)}
  reset();hid=true;A.g.visible=false;
  P.flyN++;fl=1;P.flyH=24;spinOn=true;pose=raised;
  for(let f=0;f<20;f++){
   const[ex,ez]=live();
   spinA=Math.atan2(ex-p.x,ez-p.z);
   sw.scale.setScalar(.5+Math.min(1,f/16)*1.3);sw.position.set(p.x,p.y+2.2,p.z);sw.lookAt(p.x,p.y+40,p.z);
   await wait(1)}
  P.flyH=-6;
  for(let f=0;f<45&&p.y>.9;f++){
   const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l,s=Math.max(0,l-3)*.3;
   spinA=Math.atan2(dx,dz);p.x+=fx*s;p.z+=fz*s;
   sw.position.set(p.x+fx*.8,p.y+2,p.z+fz*.8);sw.lookAt(p.x+fx*10,p.y-8,p.z+fz*10);
   await wait(1)}
  P.flyH=.01;p.y=0;
  const[ix,iz]=live(),dx=ix-p.x,dz=iz-p.z,l=hyp(dx,dz)||1;
  vslash(p.x,p.z,dx/l,dz/l,l,RED,3);
  vslash(p.x,p.z,dx/l,dz/l,l,BLK,2.2,.15);
  hit(ix,iz,40,15000,3);flash(RED);shake=Math.max(shake,30);
  window.vfx.pillar(ix,iz,18,120,RED,BLK);
  await wait(50)
 }finally{reset();drop(A.g);drop(sw);if(fl){P.flyN--;P.flyH=.01}}}

async function s3(){
 const fe=lock(),[tx,tz]=target(),p=player.position,live=posOf(fe,tx,tz);
 say('Chung Yên Kiếm Pháp — Tam Thức: Trảm Thần',1200);
 const sw=mkBlade(.9);hid=true;let fl=0;
 const aim=()=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l,l,ex,ez]};
 try{
  P.flyN++;fl=1;P.flyH=9;spinOn=true;pose=raised;
  for(let f=0;f<28;f++){
   const[fx,fz,l]=aim(),s=Math.max(0,l-6)*.1;
   spinA=Math.atan2(fx,fz);p.x+=fx*s;p.z+=fz*s;
   sw.scale.setScalar(.9+Math.min(1,f/22)*.8);sw.position.set(p.x,p.y+2.3,p.z);sw.lookAt(p.x,p.y+40,p.z);
   await wait(1)}
  P.flyH=-6;
  for(let f=0;f<45&&p.y>.9;f++){
   const[fx,fz,l]=aim(),s=Math.max(0,l-4)*.3;
   spinA=Math.atan2(fx,fz);p.x+=fx*s;p.z+=fz*s;
   sw.position.set(p.x+fx*.8,p.y+2,p.z+fz*.8);sw.lookAt(p.x+fx*10,p.y-8,p.z+fz*10);
   await wait(1)}
  P.flyH=.01;p.y=0;
  const[fx,fz,l,ex,ez]=aim();
  vslash(p.x,p.z,fx,fz,l,RED,2.4);
  hit(ex,ez,20,40000,.6);flash(RED);shake=Math.max(shake,14);
  await wait(10);
  window.vfx.tornado(ex,ez,14,38,RED,BLK,70);
  for(let i=0;i<10;i++){const[,,,bx,bz]=aim();hit(bx,bz,14,4000,.3);shake=Math.max(shake,6);await wait(7)}
  const[,,,cx,cz]=aim();
  window.vfx.orb(cx,cz,36,RED,BLK);hit(cx,cz,36,25000,2);flash(RED);shake=Math.max(shake,24);
  await wait(26);
  const[,,,gx,gz]=aim();
  window.vfx.pillar(gx,gz,16,130,RED,BLK);hit(gx,gz,30,30000,3);flash(RED);shake=Math.max(shake,34);
  await wait(50)
 }finally{reset();drop(sw);if(fl){P.flyN--;P.flyH=.01}}}

async function s4(){
 const fe=lock(),[tx,tz]=target(),p=player.position,live=posOf(fe,tx,tz);
 say('Chung Yên Kiếm Pháp — Tứ Thức',1000);
 const R=ringFlat(3.2),sw=mkBlade(.9);hid=true;spinOn=true;
 pose=()=>{PA.aR.rotation.set(-1.57,0,0);PA.aL.rotation.set(-1.57,0,0)};
 try{
  for(let f=0;f<150;f++){
   const[ex,ez]=live(),a=f*.5,sn=Math.sin(a),cs=Math.cos(a);
   spinA=a;
   R.g.position.set(p.x,p.y+1.4,p.z);R.ws.forEach((q,i)=>{q.rotation.y+=(i&1?-1:1)*.35});
   sw.position.set(p.x+sn*1.1,p.y+1.45,p.z+cs*1.1);sw.lookAt(p.x+sn*12,p.y+1.45,p.z+cs*12);
   if(f%3==0)hslash(p.x,p.z,a,f%6?RED:BLK);
   if(f%5==0)hit(ex,ez,12,2250,.2);
   shake=Math.max(shake,4);
   await wait(1)}
  R.g.visible=false;pose=raised;
  for(let f=0;f<45;f++){
   const[ex,ez]=live();
   spinA=Math.atan2(ex-p.x,ez-p.z);
   sw.scale.setScalar(.9+Math.min(1,f/20)*.7);sw.position.set(p.x,p.y+2.2,p.z);sw.lookAt(p.x,p.y+40,p.z);
   await wait(1)}
  say('Trích Tiên',1400);
  for(let f=0;f<8;f++){
   const k=(f+1)/8,[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;
   spinA=Math.atan2(dx,dz);
   sw.position.set(p.x+dx/l*.9*k,p.y+2.2-.7*k,p.z+dz/l*.9*k);sw.lookAt(p.x+dx/l*10*k,p.y+40-41*k,p.z+dz/l*10*k);
   await wait(1)}
  const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l,cols=[ORG,RED,AMB,ORG,BLK];
  hit(ex,ez,16,82500,.6);flash(RED);shake=Math.max(shake,20);
  for(let i=0;i<14;i++){
   const o=(i-6.5)*.16,c=Math.cos(o),s=Math.sin(o);
   vslash(p.x,p.z,fx*c-fz*s,fx*s+fz*c,l,cols[i%5],1+(i%3)*.45,i%2?.25:-.25);
   await wait(1)}
  await wait(30)
 }finally{reset();drop(R.g);drop(sw)}}

async function exec(f){P.busy++;P.lk++;try{await f()}catch(e){console.error(e)}finally{reset();P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){const k=sp&&sp.sp;if(k=='cy1')return exec(s1);if(k=='cy3')return exec(s3);if(k=='cy4')return exec(s4);return baseRun(sp,k0)};

GUIDE['Phó bản']+='<h3>Chung Yên Kiếm Pháp — chiêu đã rework</h3><b>Z</b> Nhất Thức: xoay dọc rồi chém liên hoàn như Đệ Ngũ Thức Phượng Tước (đỏ, tí đen), kết thúc bay xuống chém mạnh kèm một vụ nổ thẳng dọc. <b>X</b> Tam Thức: bay thấp rồi rơi xuống chém một nhát, tạo lốc xoáy đỏ, vụ nổ tròn rồi vụ nổ thẳng dọc. <b>C</b> Tứ Thức: xoay kiếm và người theo chiều ngang gây 45% sát thương tổng, nghỉ 0,75 giây, hô Trích Tiên rồi chém một nhát tạo nhiều vệt chém lửa.';
})();
