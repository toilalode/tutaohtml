'use strict';
/* Xi Vưu Dạng 2 — chuỗi kết liễu.
   1) Chung Chương (N): giữ 1,5s → hiện thanh 2,5s → bấm N lần nữa (phuongtuoc.js + patch.js).
   2) Nhất Vương Tài Quyết Lục chỉ có 1,75s để ra chiêu:
      - Chúng Sinh Bình Giới Điệu (X): cutscene kết liễu (cine).
      - Khúc Chung Trảm (Z): trời tối, chém mạnh, giết Xi Vưu Dạng 2 (zVar).
   3) Biến thể 2 Đệ Ngũ Thức: giữ B 1,25s (không cần điều kiện) → bay cao, xoay dọc như biến thể 1, chém đều x20, chém cuối x100, nổ cutscene (s5v2). */
(function(){
const WHT=0xfff4d0,GLD=0xffd646,BLK=0x111111,RED=0xff2a2a,ORG=0xff8a1a,hyp=Math.hypot,PI=Math.PI,rnd=Math.random;
const own=()=>P.sw==4;
const drop=g=>{scene.remove(g);freeObj(g)};
const mkSword=(col,sc)=>{const g=new THREE.Group(),b=new THREE.Mesh(G('PTSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(col,.95)),gd=new THREE.Mesh(G('PTSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(GLD,.95));b.position.z=3.6;gd.position.z=.2;g.add(b,gd);g.scale.setScalar(sc);scene.add(g);return g};
function boom(x,z,r,col,d){FXK('boom',{x,z,r,col});FXK('ring',{r:r*1.4,life:40,col:WHT});flash(col);shake=Math.max(shake,Math.min(60,r/2));if(d)hit(x,z,r,d*3,3)}
const nearFoe=()=>{const p=player.position;let b=null,bd=1e9;enemies.forEach(e=>{if(e.hp>0){const d=hyp(e.m.position.x-p.x,e.m.position.z-p.z);if(d<bd){bd=d;b=e}}});return b};

let pose=null,hid=false,face=null,shot=null,t0=0,flipOn=false,flipA=0,flipY=0;
const unflip=()=>{if(flipOn){flipOn=false;try{player.rotation.order='XYZ';player.rotation.x=0;pb.position.set(0,0,0)}catch(err){}}};
const cut=fn=>{shot=fn;t0=performance.now()};
const st=()=>(performance.now()-t0)/1000;
const setCam=(x,y,z,lx,ly,lz)=>{cam.up.set(0,1,0);cam.position.set(x,Math.max(.6,y),z);cam.lookAt(lx,ly,lz);skyM.position.copy(cam.position)};
{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{
  if(face)player.rotation.y=Math.atan2(face.x-player.position.x,face.z-player.position.z);
  if(flipOn){player.rotation.order='YXZ';player.rotation.set(flipA,flipY,0);pb.position.set(0,1.1*(Math.cos(flipA)-1),-1.1*Math.sin(flipA))}
  if(hid){PA.sb.visible=false;PA.sg.visible=false}
  if(pose)pose();
  if(shot)shot()
 }catch(e){}
 return rd(s,c)}}

function bars(on){
 let b=document.getElementById('ptCine');
 if(!b){b=document.createElement('div');b.id='ptCine';b.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:60;pointer-events:none;display:none;box-shadow:inset 0 14vh 0 0 #000,inset 0 -14vh 0 0 #000';document.body.appendChild(b)}
 b.style.display=on?'block':'none'}

let dk=null;
function dark(on){
 if(on&&!dk){dk={s:skyM.material.color.getHex(),g:gr.material.color.getHex(),f:scene.fog.color.getHex()};skyM.material.color.setHex(0x0c0c16);gr.material.color.setHex(0x34344a);scene.fog.color.setHex(0x0c0c16)}
 else if(!on&&dk){skyM.material.color.setHex(dk.s);gr.material.color.setHex(dk.g);scene.fog.color.setHex(dk.f);dk=null}}

/* Camera điện ảnh: nhìn ngang (trái/phải), chính diện nhân vật, góc thấp, chính diện quái */
function shots(B){
 const p=player.position,th=()=>Math.atan2(B.x-p.x,B.z-p.z);
 return{th,
  wide:(R,h,sp)=>()=>{const mx=(B.x+p.x)/2,mz=(B.z+p.z)/2,a=th()+PI/2+st()*sp;setCam(mx+Math.sin(a)*R,h,mz+Math.cos(a)*R,mx,4,mz)},
  pFront:(R,h,d)=>()=>{const a=th()+.5,r=R-st()*d;setCam(p.x+Math.sin(a)*r,p.y+h,p.z+Math.cos(a)*r,p.x,p.y+1.6,p.z)},
  pLow:()=>{const a=th()+.9;setCam(p.x+Math.sin(a)*4.5,p.y+.5,p.z+Math.cos(a)*4.5,p.x,p.y+2.6,p.z)},
  bFront:(R,h,d)=>()=>{const a=th()+.4,r=R-st()*d;setCam(B.x-Math.sin(a)*r,h,B.z-Math.cos(a)*r,B.x,7,B.z)}}}

/* ===== X: Chúng Sinh Bình Giới Điệu — cutscene kết liễu ===== */
async function cine(){
 const e=ptXv.begin();if(!e)return;
 const bp=e.m.position,p=player.position,S=shots(bp),th=S.th;
 const live=()=>[bp.x,bp.z];
 const toward=(d,k)=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;p.x+=(ex-dx/l*d-p.x)*k;p.z+=(ez-dz/l*d-p.z)*k};
 const dir=()=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l]};
 let sw=null;
 try{
  bars(true);face=bp;
  cut(S.wide(36,16,.12));
  P.flyH=14;
  for(let f=0;f<36;f++){toward(30,.12);await wait(1)}
  P.flyH=0;
  for(let f=0;f<70&&p.y>.4;f++){toward(26,.12);await wait(1)}
  p.y=0;
  cut(S.pFront(7,1.8,.5));
  pose=()=>{pb.rotation.x=.18;PA.aR.rotation.set(-.55,0,-.3);PA.aL.rotation.set(-.3,0,.25)};
  for(let f=0;f<84;f++){if(f%24==0)FXK('ring',{r:8+f/4,life:30,col:f%48?WHT:GLD});shake=Math.max(shake,1.5);await wait(1)}
  cut(S.pLow);
  sw=mkSword(WHT,.3);hid=true;
  pose=()=>{pb.rotation.x=.05;PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-.4,0,.3)};
  flash(WHT);FXK('sky',{col:0xffffff});FXK('ring',{r:34,life:40,col:WHT});shake=Math.max(shake,14);
  for(let f=0;f<24;f++){
   const[fx,fz]=dir(),k=Math.min(1,(f+1)/20);sw.scale.setScalar(.3+k*1.1);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*.8,p.y+30,p.z+fz*.8);await wait(1)}
  ptXv.fear(true);
  cut(S.bFront(17,6,.9));
  for(let f=0;f<100;f++){
   if(f==56)cut(S.wide(24,6,.18));
   const[fx,fz]=dir(),[ex,ez]=live(),k=Math.min(1,f/30);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*(.8+k*20),p.y+1.9-k*1.5,p.z+fz*(.8+k*20));
   if(f%16==0){FXK('boom',{x:ex,z:ez,r:7,col:BLK});shake=Math.max(shake,5)}
   await wait(1)}
  cut(S.wide(22,4,.1));
  pose=()=>{pb.rotation.x=.2;PA.aR.rotation.set(-1.5,0,-.2);PA.aL.rotation.set(-1.5,0,.2)};
  for(let f=0;f<16;f++){
   toward(5,.35);const[fx,fz]=dir();
   sw.position.set(p.x+fx*.9,p.y+1.5,p.z+fz*.9);sw.lookAt(p.x+fx*10,p.y+1.2-(f/16)*2,p.z+fz*10);
   if(f%2==0)FXK('slash',{x:p.x,z:p.z,r:12,col:f&2?BLK:WHT});await wait(1)}
  {const[ex,ez]=live();
   FXK('slash',{x:ex,z:ez,r:46,col:WHT});FXK('slash',{x:ex,z:ez,r:34,col:BLK});
   boom(ex,ez,80,WHT);FXK('boom',{x:ex,z:ez,r:50,col:BLK});FXK('sky',{col:0xffffff});shake=Math.max(shake,34)}
  ptXv.kill();
  cut(S.bFront(15,5,.5));
  await wait(78);
  say('Chúng Sinh Bình Giới Điệu!',2000);
  pose=()=>{pb.rotation.x=0;PA.aR.rotation.set(-1.2,0,-.45);PA.aL.rotation.set(-1.2,0,.45)};
  const[bx,bz]=live(),A0=th()+PI/2;
  cut(()=>setCam(bx+Math.sin(A0)*30,Math.max(6,p.y*.55),bz+Math.cos(A0)*30,(p.x+bx)/2,p.y*.75+1,(p.z+bz)/2));
  P.flyH=42;
  const hold=()=>{const fx=Math.sin(player.rotation.y),fz=Math.cos(player.rotation.y);sw.scale.setScalar(1.4);sw.position.set(p.x+fx*.7,p.y+1.5,p.z+fz*.7);sw.lookAt(p.x+fx*.7,p.y-20,p.z+fz*.7)};
  for(let f=0;f<44;f++){p.x+=(bx-p.x)*.18;p.z+=(bz-p.z)*.18;hold();await wait(1)}
  face=null;
  for(let f=0;f<120&&p.y>3;f++){P.flyH=Math.max(0,p.y-25);p.x+=(bx-p.x)*.2;p.z+=(bz-p.z)*.2;hold();await wait(1)}
  P.flyH=0;p.y=0;p.x=bx;p.z=bz;
  sw.position.set(bx,1,bz);sw.lookAt(bx,-20,bz);
  cut(()=>{const a=A0+st()*.25;setCam(bx+Math.sin(a)*50,16,bz+Math.cos(a)*50,bx,5,bz)});
  boom(bx,bz,160,WHT);FXK('boom',{x:bx,z:bz,r:110,col:BLK});FXK('boom',{x:bx,z:bz,r:70,col:GLD});
  for(let i=0;i<4;i++)FXK('ring',{r:30+i*22,life:40+i*8,col:i&1?GLD:WHT});
  FXK('sky',{col:0xffffff});shake=Math.max(shake,60);
  await wait(60)
 }finally{
  bars(false);pose=null;hid=false;face=null;shot=null;
  try{pb.rotation.x=0;PA.sb.visible=true;PA.sg.visible=true}catch(err){}
  if(sw)drop(sw);
  P.flyH=0;
  try{camYaw=player.rotation.y+PI}catch(err){}
  if(ptXv.stage()===3)ptXv.end()}}

/* ===== Z: Khúc Chung Trảm trong 1,75s — trời tối, chém mạnh, giết Xi Vưu Dạng 2 ===== */
async function zVar(){
 const be=window.ptXv?ptXv.begin():null,fe=be||nearFoe(),p=player.position,B=fe?fe.m.position:{x:p.x+Math.sin(yaw)*14,y:0,z:p.z+Math.cos(yaw)*14};
 const live=()=>[B.x,B.z],S=shots(B);
 const toward=(d,k)=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;p.x+=(ex-dx/l*d-p.x)*k;p.z+=(ez-dz/l*d-p.z)*k};
 let sw=null,killed=false;
 try{
  bars(true);dark(true);face=B;
  if(be)ptXv.fear(true);
  say('Khúc Chung Trảm!',1600);
  cut(S.wide(30,10,.15));
  FXK('sky',{col:0xffffff});FXK('sky',{col:BLK});FXK('ring',{r:24,life:40,col:WHT});shake=Math.max(shake,12);
  sw=mkSword(WHT,1.2);hid=true;
  pose=()=>{pb.rotation.x=.15;PA.aR.rotation.set(-1.6,0,-.2);PA.aL.rotation.set(-1.6,0,.2)};
  P.flyH=4;
  for(let f=0;f<26;f++){
   toward(7,.2);
   const dx=B.x-p.x,dz=B.z-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l;
   sw.position.set(p.x+fx*.9,p.y+1.7,p.z+fz*.9);sw.lookAt(p.x+fx*10,p.y+1.7-(f/26)*3,p.z+fz*10);
   if(f%2==0)FXK('slash',{x:p.x,z:p.z,r:12,col:f&2?BLK:WHT});await wait(1)}
  {const[ex,ez]=live();
   FXK('slash',{x:ex,z:ez,r:40,col:WHT});FXK('slash',{x:ex,z:ez,r:30,col:BLK});
   boom(ex,ez,110,WHT,5.5e14*2);FXK('boom',{x:ex,z:ez,r:70,col:BLK});shake=Math.max(shake,34)}
  if(be){ptXv.kill();killed=true}
  cut(S.wide(34,8,.2));
  await wait(60)
 }finally{
  dark(false);bars(false);pose=null;hid=false;face=null;shot=null;
  try{pb.rotation.x=0;PA.sb.visible=true;PA.sg.visible=true}catch(err){}
  if(sw)drop(sw);
  P.flyH=0;
  if(window.ptXv){if(killed){if(window.ptXvI&&ptXvI.unlockV2())setTimeout(()=>say('Mở khóa Đệ Ngũ Thức biến thể 2 — giữ nút B 1,25 giây',4200),5600);if(ptXv.stage()===3)ptXv.end()}else if(ptXv.stage()===2||ptXv.stage()===3)ptXv.back()}}}

/* ===== Lửa ===== */
function mkFire(){
 const N=520,pos=new Float32Array(N*3),col=new Float32Array(N*3),sd=[];
 for(let i=0;i<N;i++){sd.push([rnd()*6.283,2+rnd()*10,rnd(),.6+rnd()*1.4]);col.set([[1,.16,.16],[1,.54,.1],[1,.84,.27]][i%3],i*3)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({vertexColors:true,size:1.7,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));pts.frustumCulled=false;scene.add(pts);
 return{pts,pos,sd,geo,N,k:1}}
function fireStep(F,T,cx,cy,cz){
 for(let i=0;i<F.N;i++){const s=F.sd[i],a=s[0]+T*s[3]*3,r=s[1]*F.k,h=((s[2]+T*.5*s[3])%1)*16-4;F.pos[i*3]=cx+Math.cos(a)*r;F.pos[i*3+1]=cy+h;F.pos[i*3+2]=cz+Math.sin(a)*r}
 F.geo.attributes.position.needsUpdate=true}
function dropFire(F){scene.remove(F.pts);F.geo.dispose();F.pts.material.dispose()}

/* ===== B giữ 1,25s: Đệ Ngũ Thức biến thể 2 ===== */
const crescent=(R,A,w)=>{
 const sh=new THREE.Shape(),N=24;
 for(let i=0;i<=N;i++){const t=-A/2+A*i/N,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=N;i>=0;i--){const t=-A/2+A*i/N,r=R-w*Math.sin(PI*i/N);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}
 return new THREE.ShapeGeometry(sh)};
const vslash=(sx,sz,fx,fz,l,col)=>{
 const R=8.5,A=2.4,th=Math.atan2(fx,fz)-PI/2,reach=Math.max(6,l-4),
  m=new THREE.Mesh(G('PTCR1',()=>crescent(R,A,3.2)),mat(col,.95)),
  c=new THREE.Mesh(G('PTCR2',()=>crescent(R,A,1.4)),mat(WHT,.95)),
  place=t=>{const d=1+(reach-1)*t;m.position.set(sx+fx*d,2,sz+fz*d);m.rotation.set(0,th,1.1-t);m.scale.setScalar(1+t*.3)};
 c.renderOrder=1;m.add(c);place(0);
 add(m,12,(f,t)=>{place(t);const o=.95*(1-t);m.material.opacity=o;c.material.opacity=o})};
const goldSkin=()=>{try{const d=JSON.parse(localStorage.getItem('tm_pt_v1')||'{}');return !!(d.up&&d.skin)}catch(e){return false}};
function ringFire(r){
 const pal=goldSkin()?[0xffb81a,0xffe14a,0xfff6b0]:[0xd01414,0xff3a22,0xff8c50],g=new THREE.Group(),arcs=[];
 [[r,4.6,.1],[r*.72,3.6,.08],[r*1.25,2.8,.06]].forEach(([rr,arc,w],i)=>{
  const q=new THREE.Group();
  [[w*3.4,.35],[w*2,.6],[w,.95]].forEach(([tube,o],j)=>q.add(new THREE.Mesh(G('PTFR'+i+j+r,()=>new THREE.TorusGeometry(rr,tube,6,36,arc)),mat(pal[j],o))));
  q.rotation.z=i*2.1;g.add(q);arcs.push(q)});
 scene.add(g);return{g,arcs}}
const orbit=(sw,cx,cy,cz,fx,fz,r,th)=>{
 const rx=fz,rz=-fx,c=Math.cos(th),s=Math.sin(th),px=cx+rx*r*c,py=cy+r*s,pz=cz+rz*r*c;
 sw.position.set(px,py,pz);sw.lookAt(px-rx*s,py+c,pz-rz*s)};

async function s5v2(){
 const fe=nearFoe(),p=player.position,B=fe?fe.m.position:{x:p.x+Math.sin(yaw)*14,y:0,z:p.z+Math.cos(yaw)*14};
 const live=()=>[B.x,B.z],S=shots(B),F=mkFire();
 const wh=[3.6,8,12.5].map(r=>ringFire(r));
 const dirTo=()=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l,hyp(dx,dz)]};
 const toB=k=>{const[ex,ez]=live();p.x+=(ex-p.x)*k;p.z+=(ez-p.z)*k};
 const T0=performance.now(),upd=()=>{const T=(performance.now()-T0)/1000,[fx,fz]=dirTo();fireStep(F,T,p.x,p.y,p.z);wh.forEach((w,i)=>{w.g.position.set(p.x,p.y+1.7,p.z);w.g.rotation.y=Math.atan2(fx,fz)+PI/2;w.arcs.forEach((m,j)=>{m.rotation.z+=(i&1?1:-1)*(j&1?-1:1)*.5;m.scale.setScalar(1+Math.sin(T*9+j*2.1+i)*.05)})})};
 const FC=[RED,ORG,GLD];
 let sw=null;
 try{
  bars(true);face=null;
  cut(S.wide(42,26,.2));
  P.flyH=30;
  for(let f=0;f<44;f++){toB(.1);upd();await wait(1)}
  /* Xoay dọc như bánh xe, chém đều x20 */
  sw=mkSword(RED,.7);hid=true;flipOn=true;
  pose=()=>{pb.rotation.x=0;PA.aR.rotation.set(-1.45,0,-.2);PA.aL.rotation.set(-1.45,0,.2)};
  cut(()=>{const a=st()*.7;setCam(p.x+Math.sin(a)*30,p.y+8,p.z+Math.cos(a)*30,p.x,p.y+1,p.z)});
  flash(RED);
  for(let f=0;f<192;f++){
   toB(.05);
   const[fx,fz,l]=dirTo(),[ex,ez]=live();
   flipY=Math.atan2(fx,fz);flipA=f*.5;
   upd();
   orbit(sw,p.x,p.y+1.7,p.z,-fz,fx,3.6,-f*.5);
   if(f%6==0)hit(ex,ez,10,1e12*3*5,.2);
   if(f%24==0){vslash(p.x,p.z,fx,fz,l,RED);FXK('ring',{r:20+f/6,life:30,col:FC[(f/24|0)%3]});hit(ex,ez,16,1.9e14*10,.6);shake=Math.max(shake,12)}
   if(f%24==12){vslash(p.x,p.z,fx,fz,l,ORG);FXK('slash',{x:ex,z:ez,r:30,col:f&1?RED:WHT});FXK('boom',{x:ex,z:ez,r:16,col:ORG});hit(ex,ez,16,1.9e14*20,.6);flash(RED);shake=Math.max(shake,18)}
   if(f%3==0){const a=rnd()*6.283,r=4+rnd()*16;FXK('boom',{x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r,r:4+rnd()*3,col:FC[f%3]})}
   if(f%5==0)FXK('slash',{x:p.x+rnd()*20-10,z:p.z+rnd()*20-10,r:8+rnd()*6,col:FC[(f/5|0)%3]});
   shake=Math.max(shake,6);await wait(1)}
  /* Gom lửa, dồn lực cho nhát cuối x100 */
  unflip();face=B;dark(true);
  pose=()=>{pb.rotation.x=.05;PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};
  cut(S.pFront(11,1,0));
  for(let f=0;f<40;f++){
   F.k=1-.85*Math.min(1,f/30);toB(.05);upd();
   sw.scale.setScalar(.7+Math.min(1,f/30)*1.6);sw.position.set(p.x,p.y+2.2,p.z);sw.lookAt(p.x,p.y+40,p.z);
   if(f%10==0)FXK('ring',{r:10+f/2,life:24,col:FC[(f/10|0)%3]});
   shake=Math.max(shake,3);await wait(1)}
  flash(WHT);
  const[ex,ez]=live();
  for(let f=0;f<10;f++){
   const k=(f+1)/10;upd();
   sw.position.set(p.x,p.y+2.2,p.z);sw.lookAt(p.x+(ex-p.x)*k,p.y+40-(40+p.y)*k,p.z+(ez-p.z)*k);await wait(1)}
  /* Nhát chém cuối x100 + vụ nổ cutscene */
  let be=null;
  if(window.ptXv&&ptXv.stage()>=0&&ptXv.stage()<=2){be=ptXv.take();if(be)ptXv.kill()}
  P.flyH=0;dropFire(F);F.k=0;wh.forEach(w=>drop(w.g));wh.length=0;
  boom(ex,ez,170,WHT,1.9e14*100);FXK('boom',{x:ex,z:ez,r:120,col:RED});FXK('boom',{x:ex,z:ez,r:80,col:GLD});FXK('sky',{col:0xffffff});FXK('sky',{col:BLK});shake=Math.max(shake,60);
  cut(()=>{const a=st()*.3+PI/3;setCam(ex+Math.sin(a)*58,18,ez+Math.cos(a)*58,ex,6,ez)});
  for(let f=0;f<110;f++){
   if(f%14==0){FXK('ring',{r:30+f/2,life:40,col:FC[(f/14|0)%3]});FXK('boom',{x:ex+rnd()*30-15,z:ez+rnd()*30-15,r:20+rnd()*20,col:FC[f%3]});shake=Math.max(shake,24)}
   if(f==40)flash(WHT);
   await wait(1)}
 }finally{
  unflip();dark(false);bars(false);pose=null;hid=false;face=null;shot=null;
  try{pb.rotation.x=0;PA.sb.visible=true;PA.sg.visible=true}catch(err){}
  if(sw)drop(sw);
  wh.forEach(w=>drop(w.g));
  if(F.k)dropFire(F);
  P.flyH=0;
  try{camYaw=player.rotation.y+PI}catch(err){}
  if(window.ptXv&&ptXv.stage()===3)ptXv.end()}}

async function exec(f){P.busy++;P.lk++;try{await f()}catch(err){console.error(err)}finally{P.busy--;P.lk--}}
async function execFly(f){P.busy++;P.lk++;P.flyN++;P.flyH=30;try{await f()}catch(err){console.error(err)}finally{P.busy--;P.lk--;P.flyN--;P.fly=Math.max(P.fly,25)}}

const baseRun=run;
run=function(sp,k0){
 if(sp&&window.ptXv&&ptXv.stage()===2){
  if(sp.sp=='pt8')return exec(cine);
  if(sp.sp=='pt7')return exec(zVar)}
 return baseRun(sp,k0)};

/* Giữ B 1,25s */
const HB=1.25;
let hb=null,kbB=false,lastPid=null,lt=performance.now();
const hbEl=document.createElement('div');hbEl.style.cssText='position:fixed;top:38%;left:50%;transform:translateX(-50%);width:min(40%,260px);height:12px;border:2px solid #ffd646;border-radius:7px;background:rgba(10,5,25,.85);z-index:145;display:none;pointer-events:none';
const hbIn=document.createElement('div');hbIn.style.cssText='height:100%;width:0;background:linear-gradient(90deg,#ffd646,#fff4d0);border-radius:5px';hbEl.appendChild(hbIn);document.body.appendChild(hbEl);
addEventListener('keydown',e=>{if(e.code=='KeyB'&&!e.repeat)kbB=true},true);
addEventListener('pointerdown',e=>{lastPid=e.pointerId},true);
const baseCast=cast;
cast=function(k){
 if(String(k).toLowerCase()=='b'&&!hb&&P.sty==6&&own()&&window.ptXvI&&ptXvI.v2()&&!paused&&P.hp>0&&!P.busy&&!P.lk&&!P.block&&!(P.cd['6b']>0)){
  hb={t:0,pid:kbB?null:lastPid};kbB=false;return}
 kbB=false;
 return baseCast(k)};
function hbEnd(){hb=null;hbEl.style.display='none'}
function hbRel(){if(!hb)return;hbEnd();baseCast('B')}
addEventListener('keyup',e=>{if(e.code=='KeyB'&&hb&&hb.pid===null)hbRel()});
addEventListener('pointerup',e=>{if(hb&&hb.pid!==null&&e.pointerId===hb.pid)hbRel()});
addEventListener('pointercancel',e=>{if(hb&&hb.pid!==null&&e.pointerId===hb.pid)hbRel()});
addEventListener('blur',()=>{if(hb&&hb.pid===null)hbRel()});
function launchV2(){
 const sp=SK[6]&&SK[6].b;if(!sp)return;
 const cm=costMul();
 if(!(P.nost>0)){const sc=sp.sta*cm.st;if(P.st<sc)return toast('Thiếu thể lực');P.st-=sc}
 P.cd['6b']=sp.cd/60*(P.fat>0?1.5:1)*cm.cd;
 execFly(s5v2)}
(function tick(){requestAnimationFrame(tick);
 const n=performance.now(),dt=Math.min(.05,(n-lt)/1000);lt=n;
 if(!hb)return;
 if(paused||P.hp<=0||P.busy>0||P.lk>0)return hbEnd();
 hb.t+=dt;hbEl.style.display='block';hbIn.style.width=Math.min(100,hb.t/HB*100).toFixed(1)+'%';
 if(hb.t>=HB){hbEnd();launchV2()}})();

GUIDE['Phượng Tước']+='<h3>Đệ Ngũ Thức biến thể 2</h3>Phải hạ Xi Vưu Dạng 2 bằng Khúc Chung Trảm (Z của Nhất Vương Tài Quyết Lục, dùng khi chưa bật Kiếm Hồn) mới mở khóa. Sau đó giữ nút B 1,25 giây để dùng.';
})();
