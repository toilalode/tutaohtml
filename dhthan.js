'use strict';
/* Định Hải Thần Trảm (Đệ Tam Thức Cấm Kị) — bản cutscene 3D thay cho lớp 2D trong dinghai.js
   v3: đoạn thái cực dùng KIẾM HỒN khổng lồ thay Tôn Ngộ Không; hình tròn thái cực làm phông phía sau
   v4: Thần Châm: kiếm xuyên mây không còn tia sét/sát thương sét, đoạn giữa là Tôn Ngộ Không khổng lồ cầm Kim Cô Bổng (Đại Thánh không có kiếm hồn);
       đoạn cuối (cả 2 dạng): phi kiếm nhỏ gây sát thương → phi kiếm lớn sát thương mạnh, nổ tròn + cột đỏ dọc; bỏ đoạn kiếm bay lên */
window.DHTHAN_VER=6;console.log('dhthan.js v6 loaded');
(function(){
const M=1e8,PI=Math.PI;
const RED=0xff2a2a,HOT=0xffe9c8,ORG=0xff8c1a,ORL=0xffc27a,ORD=0xff5a0a,GLD=0xffc928,GRY=0x6a6a72,YEL=0xf2c230;
const F={cut:6000,bolt:450,thr:9000,drop:60000};
const dm=d=>d*M;
const junk=[],hid=[],hidX=[];
let bgSaved=null,fly=0,CAM=null,POSE=null,SPIN=false,spinA=0,ON=0,H0=0,emb=null,embK=0,embB=1,embFree=false,clouds=null,pierced=false,big=null;
const keep=o=>{scene.add(o);junk.push(o);return o};
const armH=()=>{PA.aR.rotation.set(-1.57,0,0);PA.aL.rotation.set(-1.57,0,0)};
const armUp=()=>{PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};
const up=h=>{if(!fly){fly=1;P.flyN++}P.flyH=h};
const unfly=()=>{if(fly){fly=0;P.flyN--}};
const aim=(o,x,y,z)=>o.lookAt(x,y,z);
const findFm=()=>scene.children.find(o=>o.isGroup&&o.children.length==3&&o.children[2].material&&o.children[2].material.map===texTaiji);
const findFig=()=>scene.children.find(o=>o.userData&&o.userData.cape);
function cap(t,ms){const b=$('banner');b.style.bottom=($('btns').offsetHeight+11)+'px';b.textContent=t;b.style.opacity=1;clearTimeout(cap.t);cap.t=setTimeout(()=>{b.style.opacity=0},ms)}
function tint(c){
 if(!bgSaved)bgSaved=[scene.background.getHex(),scene.fog.color.getHex()];
 scene.background.setHex(c);scene.fog.color.setHex(c)}
function unhide(){
 hid.splice(0).forEach(o=>{o.visible=true});
 if(bgSaved){scene.background.setHex(bgSaved[0]);scene.fog.color.setHex(bgSaved[1]);bgSaved=null}}
function isolate(allow,col){
 unhide();
 scene.children.forEach(o=>{if(o.visible&&!o.isLight&&allow.indexOf(o)<0){o.visible=false;hid.push(o)}});
 if(!bgSaved)bgSaved=[scene.background.getHex(),scene.fog.color.getHex()];
 scene.background.setHex(col);scene.fog.color.setHex(col)}
const crescent=(R,A,w)=>{const sh=new THREE.Shape(),N=24;
 for(let i=0;i<=N;i++){const t=-A/2+A*i/N,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=N;i>=0;i--){const t=-A/2+A*i/N,r=R-w*Math.sin(PI*i/N);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}
 return new THREE.ShapeGeometry(sh)};
const gcr=(k,R,A,w)=>G('DTC'+k,()=>crescent(R,A,w));
function sweepH(h,s,col){
 const p=player.position,m=new THREE.Mesh(gcr('s',11,2.7,3.4),mat(col,.92));
 m.rotation.order='YXZ';
 add(m,10,(f,t)=>{m.position.set(p.x,p.y+1.7,p.z);m.rotation.set(-PI/2,h-PI/2+s*(1-2*t),0);m.material.opacity=.92*(1-t*t)})}
function vcut(x,z,col,sc){
 const p=player.position,h=Math.atan2(x-p.x,z-p.z),R=8.5*sc,m=new THREE.Mesh(gcr('v',8.5,2.4,3.2),mat(col,.95));
 m.position.set(x-Math.sin(h)*R,3*sc,z-Math.cos(h)*R);
 add(m,14,(f,t)=>{m.rotation.set(0,h-PI/2,1.3-t*2.2);m.scale.setScalar(sc*(1+t*.4));m.material.opacity=.95*(1-t*t)})}
function gring(x,z,r,col,life,y=.3){
 const m=new THREE.Mesh(G('R40',()=>new THREE.RingGeometry(.9,1,40)),mat(col,.9));
 m.rotation.x=-PI/2;m.position.set(x,y,z);
 add(m,life,(f,t)=>{m.scale.setScalar(2+t*r);m.material.opacity=.9*(1-t)})}
function impact(x,z,s,col,d,vert=true){
 FXK('boom',{x,z,r:14*s,col});FXK('boom',{x,z,r:9*s,col:HOT});
 gring(x,z,40*s,col,34);gring(x,z,70*s,HOT,44);
 if(vert)window.vfx.pillar(x,z,8*s,60*s,col,HOT);
 flash(col);shake=Math.max(shake,16+10*s);
 hit(x,z,20*s,dm(d),4)}
const cylG=()=>G('DHCY',()=>new THREE.CylinderGeometry(1,1,1,24,1,true));
function column(x,z,r,h,c1,c2,life){
 const a=new THREE.Mesh(cylG(),mat(c1,.8)),b=new THREE.Mesh(cylG(),mat(c2,.9)),g=new THREE.Group();
 a.position.set(x,h/2,z);b.position.set(x,h/2,z);g.add(a,b);
 add(g,life,(f,t)=>{const w=r*(.5+t*.8);a.scale.set(w,h,w);b.scale.set(w*.45*(1-t)+.01,h,w*.45*(1-t)+.01);a.material.opacity=.8*(1-t);b.material.opacity=.9*(1-t)})}
function mkSword(sc,cols){
 const g=new THREE.Group(),ms=[];
 const part=(geo,c,x,y,z)=>{const m=mat(c,.95),k=new THREE.Mesh(geo,m);k.position.set(x,y,z);g.add(k);ms.push(m);return k};
 const tip=new THREE.ConeGeometry(.45,1.8,4);tip.rotateX(PI/2);
 part(new THREE.BoxGeometry(.9,.2,9),cols[0],0,0,5.5);
 part(new THREE.BoxGeometry(.3,.26,9.2),cols[1],0,0,5.6);
 part(tip,cols[0],0,0,11);
 part(new THREE.BoxGeometry(3.2,.3,.5),cols[1],0,0,.9);
 part(new THREE.BoxGeometry(.4,.4,2.2),cols[0],0,0,-.4);
 part(new THREE.SphereGeometry(.45,8,6),cols[1],0,0,-1.7);
 g.scale.setScalar(sc);return{g,ms}}
function trail(x,y,z,col,sz){
 const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(col,.8));
 m.position.set(x,y,z);m.scale.setScalar(sz);
 add(m,12,(f,t)=>{m.scale.setScalar(sz*(1-t*.6));m.material.opacity=.8*(1-t)})}
/* Sét: lõi trắng + vỏ cam dày */
function boltPath(a,b,col,jit){
 const g=new THREE.Group(),n=9;let px=a[0],py=a[1],pz=a[2];
 for(let i=1;i<=n;i++){
  const k=i/n,nx=i==n?b[0]:a[0]+(b[0]-a[0])*k+(Math.random()-.5)*jit,ny=i==n?b[1]:a[1]+(b[1]-a[1])*k+(Math.random()-.5)*jit,nz=i==n?b[2]:a[2]+(b[2]-a[2])*k+(Math.random()-.5)*jit,dx=nx-px,dy=ny-py,dz=nz-pz,l=Math.sqrt(dx*dx+dy*dy+dz*dz);
  [[1.5,col,.55],[.55,HOT,.98]].forEach(([w,c,o])=>{
   const m=new THREE.Mesh(G('DHB',()=>new THREE.CylinderGeometry(1,1,1,5)),mat(c,o));
   m.material.depthTest=false;m.renderOrder=1000;
   m.scale.set(w,l,w);m.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2);m.lookAt(nx,ny,nz);m.rotateX(PI/2);m.userData.o=o;g.add(m)});
  px=nx;py=ny;pz=nz}
 add(g,10,(f,t)=>{g.children.forEach(c=>{c.material.opacity=c.userData.o*(1-t)})})}
function boltFrom(o,col){
 const th=Math.random()*6.283,ph=(Math.random()-.2)*1.6,l=22+Math.random()*22;
 boltPath(o,[o[0]+Math.cos(th)*Math.cos(ph)*l,o[1]+Math.sin(ph)*l-6,o[2]+Math.sin(th)*Math.cos(ph)*l],col,l*.3)}
function buildClouds(){
 const g=new THREE.Group(),items=[],n=window.LOW?10:18;
 for(let i=0;i<n;i++){
  const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(0xc4c4cc,.82)),a=Math.random()*6.283,r=i<6?Math.random()*10:Math.random()*42,s=i<6?18+Math.random()*8:8+Math.random()*8;
  m.material.depthTest=false;m.renderOrder=500;
  m.scale.set(s,s*.28,s);m.position.set(Math.cos(a)*r,50+Math.random()*3,Math.sin(a)*r);g.add(m);items.push({m,a})}
 return{g,items}}
/* ===== Hình tròn thái cực (phông sau kiếm hồn) ===== */
let vTx=null;
const vortexTex=()=>vTx||(vTx=tex((g,r)=>{
 for(let arm=0;arm<4;arm++){
  g.fillStyle=arm&1?'#fff1d2':'#ff7a1a';g.beginPath();
  for(let i=0;i<=40;i++){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.78,w=((1-k)*.5+.06)*.5;const px=Math.cos(a+w)*rad,py=Math.sin(a+w)*rad;i?g.lineTo(px,py):g.moveTo(px,py)}
  for(let i=40;i>=0;i--){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.78,w=((1-k)*.5+.06)*.5;g.lineTo(Math.cos(a-w)*rad,Math.sin(a-w)*rad)}
  g.closePath();g.fill()}},512));
function emblem(r){
 const g=new THREE.Group();
 const disc=new THREE.Mesh(new THREE.CircleGeometry(r,48),mat(ORD,.3));
 const vor=plane(vortexTex(),r*1.8,.7),tj=plane(texTaiji,r*.8,.9);
 const r1=new THREE.Mesh(new THREE.RingGeometry(r*.94,r,64),mat(ORG,.95));
 const r2=new THREE.Mesh(new THREE.RingGeometry(r*.62,r*.67,64,1,0,4.2),mat(ORL,.9));
 vor.position.z=.02;r1.position.z=.03;r2.position.z=.03;tj.position.z=.05;
 g.add(disc,vor,r1,r2,tj);g.userData={vor,tj,r2};
 return g}
/* ===== Kiếm hồn: Tôn Ngộ Không hoá thành thanh kiếm khổng lồ ===== */
/* Định Hải Thần Châm: cột sắt đỏ, hai đầu và các đai vàng (trục dọc theo +Z như mkSword) */
function mkStaff(sc){
 const g=new THREE.Group(),ms=[];
 const part=(geo,c,z)=>{const m=mat(c,.9),k=new THREE.Mesh(geo,m);k.position.set(0,0,z);g.add(k);ms.push(m);return k};
 const cyl=(r,l)=>{const c=new THREE.CylinderGeometry(r,r,l,16);c.rotateX(PI/2);return c};
 part(cyl(.5,13),0xc8201a,5.2);
 part(cyl(.2,13.2),0xff7a5a,5.2);
 part(cyl(.82,1.7),GLD,-1.2);part(cyl(.82,1.7),GLD,11.6);
 part(cyl(.64,.55),GLD,.9);part(cyl(.64,.55),GLD,9.5);
 part(cyl(.6,.4),GLD,5.2);
 g.scale.setScalar(sc);return{g,ms}}
function mkSoul(sc,staff){
 const g=new THREE.Group(),sw=staff?mkStaff(sc):mkSword(sc,[GLD,HOT]);
 sw.ms.forEach(m=>{m.opacity=.6});
 const fg=roblox({mat:mat(GLD,.45)}),u=fg.userData;
 fg.rotation.x=-PI/2;fg.scale.setScalar(sc*1.15);fg.position.set(0,0,-.5*sc);
 u.aR.rotation.x=-2.6;u.aL.rotation.x=-2.6;
 const au=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(ORG,.22));
 au.scale.set(sc*1.6,sc*1.6,sc*7);au.position.z=sc*5;
 g.add(sw.g,fg,au);
 return g}
/* ===== Camera ===== */
const cs={a:0,d:16,h:4,ly:2,ta:0,td:16,th:4,tly:2,an:null};
function camInit(){cs.a=cs.ta=camYaw;cs.d=cs.td=Math.min(camDist,18);cs.h=cs.th=3;cs.ly=cs.tly=2;cs.an=null}
function camCut(a,d,h,ly,an){cs.a=cs.ta=a;cs.d=cs.td=d;cs.h=cs.th=h;cs.ly=cs.tly=ly;cs.an=an||null}
function camRender(c){
 const b=cs.an||player.position;
 c.up.set(0,1,0);
 c.position.set(b.x+Math.sin(cs.a)*cs.d+(Math.random()-.5)*shake*.12,b.y+cs.h+(Math.random()-.5)*shake*.12,b.z+Math.cos(cs.a)*cs.d);
 c.lookAt(b.x,b.y+cs.ly,b.z)}
const cdark=new THREE.Color(0x4a4a52);
function tick(){
 const p=player.position;
 if(emb&&emb.visible){
  embK=Math.min(1,embK+.05);const u=emb.userData;
  if(!embFree)emb.position.set(p.x-Math.sin(H0)*2.6,p.y+3.2,p.z-Math.cos(H0)*2.6);
  emb.lookAt(cam.position);
  emb.scale.setScalar((.15+.85*embK)*embB);
  u.vor.rotation.z-=.03;u.tj.rotation.z+=.02;u.r2.rotation.z+=.045}
 if(pierced&&clouds)clouds.items.forEach(it=>{it.m.position.x+=Math.cos(it.a)*.08;it.m.position.z+=Math.sin(it.a)*.08;it.m.material.color.lerp(cdark,.03)})}
const go=async(n,fn)=>{for(let f=0;f<n;f++){if(fn)fn(f,n,f/Math.max(1,n-1));tick();await wait(1)}};
const flip=(o,x,y,z,e)=>{const a=e*PI;aim(o,x+Math.sin(H0)*Math.sin(a)*20,y+Math.cos(a)*20,z+Math.cos(H0)*Math.sin(a)*20)};
async function descend(){
 const p=player.position;P.flyH=-6;
 for(let f=0;f<90&&p.y>.9;f++)await wait(1);
 p.y=0;P.flyH=.01;unfly()}
async function than2(){
 const p=player.position,f2=P.form==2,BG=f2?0xc2401e:YEL;
 const D={A1:14,A2:36,B:40,C1:100,C2:f2?0:90,D:f2?34:60,S1:16,S3:14,E1:16,E3:14,E4:60};
 let total=0;for(const k in D)total+=D[k];
 say('Định Hải Kiếm Pháp — Đệ Tam Thức Cấm Kị',1800);
 await wait(24);
 ON=1;P.cut=P.cutMax=total+70;
 const[tx,tz]=target();H0=Math.atan2(tx-p.x,tz-p.z);
 const anc={x:0,y:0,z:0};
 camInit();CAM=camRender;SPIN=true;spinA=H0;POSE=armH;
 if(!f2){const o=findFm();if(o){o.visible=false;hidX.push(o)}emb=keep(emblem(2.2));embK=0;embB=1;emb.visible=false}
 /* A: chém đỏ cận cảnh */
 camCut(H0,9,2.6,2.4);
 await go(D.A1,()=>{spinA=H0});
 vcut(tx,tz,RED,3);vcut(tx,tz,ORG,2.4);sweepH(H0,2.4,HOT);hit(tx,tz,16,dm(F.cut),.6);flash(RED);shake=Math.max(shake,18);
 await go(D.A2,()=>{spinA=H0});
 /* B: bay lên */
 POSE=armUp;up(30);flash(HOT);camCut(H0,6,2,2.4);tint(YEL);FXK('aura',{life:40,col:GLD});
 await go(D.B,f=>{spinA=H0;if(f%10==0)gring(p.x,p.z,26,ORG,18)});
 /* C1: kiếm lớn xuyên mây */
 clouds=buildClouds();pierced=false;
 const sw=mkSword(3.6,[ORG,HOT]),bx=p.x-Math.sin(H0)*10,bz=p.z-Math.cos(H0)*10;
 clouds.g.position.set(bx,0,bz);keep(clouds.g);keep(sw.g);
 isolate([sw.g,clouds.g],GRY);
 anc.x=bx;anc.z=bz;camCut(H0+1.2,38,-10,8,anc);
 let swY=-48;
 await go(D.C1,(f,n,k)=>{
  const e=k*k*(3-2*k);swY=-48+e*88;
  sw.g.position.set(bx,swY,bz);aim(sw.g,bx,swY+100,bz);anc.y=swY+14;
  if(f%2==0&&!pierced)trail(bx,swY-4,bz,f&2?ORL:HOT,2.4);
  if(!pierced&&swY>8){
   pierced=true;flash(HOT);shake=Math.max(shake,34);gring(bx,bz,60,HOT,40,50);gring(bx,bz,40,ORG,52,50);
   }
  if(pierced&&!f2&&f%4==0){boltFrom([bx,50,bz],ORL)}});
 sw.g.visible=false;
 /* C2: tia sét (chỉ Đại Thánh; Thần Châm bỏ hẳn tia sét và sát thương sét, sang thẳng đoạn D) */
 if(!f2){
  anc.x=bx;anc.y=50;anc.z=bz;camCut(H0+1.2,46,-6,0,anc);
  await go(D.C2,f=>{
   if(f%3==0){boltFrom([bx,50,bz],ORG);boltFrom([bx,50,bz],ORL)}
   if(f%4==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2),.2);shake=Math.max(shake,8)}
   if(f%15==0)flash(ORL)})}

 /* D: thái cực — KIẾM HỒN khổng lồ (cả hai dạng); Đại Thánh có thêm hình tròn thái cực làm phông */
 const tipS=11.9*3.4,sx0=p.x-Math.sin(H0)*8,sz0=p.z-Math.cos(H0)*8,sy0=p.y+8;
 const fg0=findFig();if(fg0){fg0.visible=false;hidX.push(fg0)}
 big=null;
 if(!f2){
  /* người chơi bị ẩn (isolate không cho phép), chỉ còn kiếm hồn + hình tròn */
  emb.visible=true;embFree=true;embK=0;embB=5;
  isolate([emb],BG);
  anc.x=sx0;anc.y=sy0+10;anc.z=sz0;camCut(H0+.5,62,4,4,anc);flash(HOT);
  const cx=Math.sin(H0+.5),cz=Math.cos(H0+.5);
  await go(D.D,(f,n,k)=>{
   spinA=H0;const e=k*k*(3-2*k);
   emb.position.set(sx0-cx*10,sy0+10,sz0-cz*10);
   if(f%20==0)flash(ORG);shake=Math.max(shake,3)})}
 else{
  /* Thần Châm: Tôn Ngộ Không khổng lồ cầm Kim Cô Bổng, y hệt hình Đại Thánh phía sau khi bật Thần Châm */
  if(fg0){big=fg0.clone(true);big.visible=true;scene.add(big)}
  isolate(big?[player,big]:[player],BG);
  anc.x=p.x;anc.y=18;anc.z=p.z;camCut(H0+.5,64,8,10,anc);flash(HOT);
  await go(D.D,(f,n,k)=>{
   spinA=H0;const e=k*k*(3-2*k);
   if(big){const sc=4.6*(1+2.4*e),kk=sc/4.6;big.scale.setScalar(sc);big.position.set(p.x-Math.sin(H0)*7*kk*.5,p.y,p.z-Math.cos(H0)*7*kk*.5);big.rotation.y=H0}
   if(f%8==0)gring(sx0,sz0,24,GLD,20);shake=Math.max(shake,4)})}
 /* Phi kiếm nhỏ gây sát thương (cả 2 dạng, bay thẳng, không bay lên) */
 unhide();tint(BG);if(emb)emb.visible=false;embFree=false;
 clouds.g.visible=true;clouds.items.forEach(it=>{it.m.depthTest=true;it.m.renderOrder=0});
 const[ax,az]=target();
 anc.x=ax;anc.y=f2?30:14;anc.z=az;
 camCut(H0+1,f2?66:42,f2?24:12,0,anc);
 cap('Định Hải Thần Trảm',1400);
 {
  const sc=f2?2.2:1.6,tipY=11.9*sc,th=mkSword(sc,[ORG,HOT]);keep(th.g);
  const sx=p.x+Math.sin(H0)*1.3,sy=p.y+1.8,sz=p.z+Math.cos(H0)*1.3;
  await go(D.S1,(f,n,k)=>{
   const e=k*k,x=sx+(ax-sx)*e,y=sy+(tipY-sy)*e,z=sz+(az-sz)*e;
   th.g.position.set(x,y,z);aim(th.g,ax,0,az);trail(x,y,z,ORL,1.4*sc/1.6);shake=Math.max(shake,3)});
  th.g.visible=false;vcut(ax,az,ORG,f2?3:2.4);impact(ax,az,f2?2.6:1.6,ORG,F.thr,false);
  if(f2)window.vfx.orb(ax,az,50,ORG,HOT)}
 await go(D.S3);
 /* Phi kiếm lớn: bay thẳng tới, sát thương mạnh, nổ tròn + cột đỏ thẳng dọc */
 const[dx,dz]=target();
 anc.x=dx;anc.y=0;anc.z=dz;camCut(H0+.8,48,22,22,anc);
 sw.g.visible=true;
 let px0=bx,py0=swY,pz0=bz,arm=null;const tipE=11.6*3.6;
 if(big&&fg0){
  /* Tôn Ngộ Không khổng lồ tự tay phi kiếm lớn: giơ tay, kiếm hiện trong tay, rồi vung phi ra */
  const al=[],bl=[];fg0.traverse(o=>al.push(o));big.traverse(o=>bl.push(o));
  const i=al.indexOf(fg0.userData.aR);if(i>=0)arm=bl[i];
  const bs=big.scale.x;
  px0=big.position.x;py0=p.y+bs*2.6;pz0=big.position.z;
  anc.x=(px0+dx)/2;anc.y=0;anc.z=(pz0+dz)/2;camCut(H0+.8,120,46,12,anc);
  await go(12,(f,n,k)=>{
   if(arm)arm.rotation.x=-2.2-1.0*k;
   sw.g.scale.setScalar(3.6*(.25+.75*k));sw.g.position.set(px0,py0+k*8,pz0);aim(sw.g,px0,py0+100,pz0);
   if(f%4==0)gring(px0,pz0,30,ORG,16);shake=Math.max(shake,4)});
  py0+=8}
 await go(D.E1,(f,n,k)=>{
  const e=k*k,x=px0+(dx-px0)*e,y=py0+(tipE-py0)*e,z=pz0+(dz-pz0)*e;
  if(arm)arm.rotation.x=-3.2+2.4*Math.min(1,k*3);
  sw.g.position.set(x,y,z);aim(sw.g,dx,0,dz);trail(x,y,z,f&1?ORL:HOT,3.4);shake=Math.max(shake,6)});
 aim(sw.g,dx,-50,dz);
 impact(dx,dz,3.4,RED,F.drop*.5,false);gring(dx,dz,130,RED,50);flash(RED);shake=Math.max(shake,60);
 await go(D.E3);
 column(dx,dz,18,240,HOT,RED,60);column(dx,dz,30,240,RED,0x9a0a0a,72);
 window.vfx.pillar(dx,dz,30,200,RED,HOT);window.vfx.orb(dx,dz,80,RED,HOT);
 hit(dx,dz,80,dm(F.drop*.5),4);flash(HOT);shake=Math.max(shake,60);
 if(big){scene.remove(big);big=null}
 await go(D.E4,(f,n,k)=>{clouds.items.forEach(it=>{it.m.material.opacity=.82*(1-k)})});
 P.cut=0;
 await descend()}
function cleanup(){
 ON=0;CAM=null;POSE=null;SPIN=false;emb=null;embFree=false;clouds=null;pierced=false;cs.an=null;
 if(big){scene.remove(big);big=null}
 unhide();
 hidX.splice(0).forEach(o=>{o.visible=true});
 junk.splice(0).forEach(o=>{scene.remove(o);freeObj(o)});
 P.cut=0;
 if(fly){unfly();P.fly=Math.max(P.fly,25)}}
async function exec(fn){
 P.busy++;P.lk++;
 try{await fn()}catch(e){console.error(e)}
 finally{cleanup();P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){
 if(sp&&sp.sp=='dhf')return exec(than2);
 return baseRun(sp,k0)};
const rd=ren.render.bind(ren);
ren.render=function(s,c){
 try{
  if(ON){
   if(SPIN)player.rotation.y=spinA;
   if(POSE)POSE();
   if(CAM)CAM(c)}
 }catch(e){console.error(e)}
 return rd(s,c)};
})();
