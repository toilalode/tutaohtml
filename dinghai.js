'use strict';
(function(){
const ST=4,M=1e8,PI=Math.PI,hyp=Math.hypot,LOW=!!window.LOW;
const RED=0xff2a2a,WHT=0xffffff,GLD=0xffc928,CYAN=0xbfe8ff;
const Z={sw:420,dive:3000,land:4000},X={cut:2500,tick:250,brk:14000},C={cut:7000,blast:24000},F={cut:6000,bolt:450,thr:9000,drop:60000};
const dm=d=>d*M;
SK[ST].z.n='Đệ Nhất Thức: Đạp Long Cung';SK[ST].z.sp='dh1';SK[ST].z.tot=(8*Z.sw+Z.dive+Z.land)/3*M;
SK[ST].x.n='Đệ Nhị Thức: Đoái Linh Tiêu';SK[ST].x.sp='dh2';SK[ST].x.tot=(X.cut+36*X.tick+X.brk)/3*M;
SK[ST].c.n='Đệ Tam Thức: Định Hải Châm';SK[ST].c.sp='dh3';SK[ST].c.tot=(C.cut+C.blast)/3*M;
SK[ST].f.sp='dhf';SK[ST].f.tot=(F.cut+46*F.bolt+F.thr+F.drop)/3*M;
NOTE[ST].z='Chém ngang trái phải liên tục theo nhịp đều 8 nhát, rồi bay lên trời và phi xuống chém một nhát cực mạnh.';
NOTE[ST].x='Chém mạnh một nhát, bay lên trời xoay liên tục, vết chém đỏ hiện quanh vòng xoay, quay siêu nhanh rồi phá vỡ không gian trên trời gây sát thương siêu mạnh.';
NOTE[ST].c='Triệu hồi vòng dưới chân, 4 thanh kiếm hiện ra rồi hợp nhất thành một thanh kiếm lớn, bay lên trời chém một nhát siêu mạnh tạo vụ nổ thẳng dọc.';
NOTE[ST].v='Bật/tắt Hình Thái Đại Thánh: sát thương ×3.5, Thái Cực khổng lồ giữa lốc xoáy âm dương sau lưng, mũ và áo choàng Đại Thánh vàng.';
NOTE[ST].g='Bật/tắt Định Hải Thần Châm: sát thương ×6, kiếm cầm thành Kim Cô Bổng, hiện hình Đại Thánh phía sau.';
NOTE[ST].f='Cần Đại Thánh hoặc Thần Châm đang bật. Cutscene: chém một nhát mạnh, bay lên trời, kiếm khổng lồ xuyên mây gây sét đánh, camera chính diện, lốc xoáy âm dương hoá thành 3 vòng, phi kiếm gây sát thương rồi kiếm khổng lồ giáng xuống siêu mạnh.';
let spinOn=false,spinA=0,pose=null,camFn=null,hidSw=false,vortexOff=false,fly=0;
const junk=[],keep=o=>{scene.add(o);junk.push(o);return o};
const armH=()=>{PA.aR.rotation.set(-1.57,0,0);PA.aL.rotation.set(-1.57,0,0)};
const armUp=()=>{PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};
const up=h=>{if(!fly){fly=1;P.flyN++}P.flyH=h};
const unfly=()=>{if(fly){fly=0;P.flyN--}};
function cap(t,ms){const b=$('banner');b.style.bottom=($('btns').offsetHeight+11)+'px';b.textContent=t;b.style.opacity=1;clearTimeout(cap.t);cap.t=setTimeout(()=>{b.style.opacity=0},ms)}
const crescent=(R,A,w)=>{const sh=new THREE.Shape(),N=24;
 for(let i=0;i<=N;i++){const t=-A/2+A*i/N,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=N;i>=0;i--){const t=-A/2+A*i/N,r=R-w*Math.sin(PI*i/N);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}
 return new THREE.ShapeGeometry(sh)};
const gcr=(k,R,A,w)=>G('DHC'+k,()=>crescent(R,A,w));
function sweep(h,s,col){
 const p=player.position,m=new THREE.Mesh(gcr('s',9,2.2,2.6),mat(col,.9));
 m.rotation.order='YXZ';
 add(m,9,(f,t)=>{m.position.set(p.x,p.y+1.6,p.z);m.rotation.set(-PI/2,h-PI/2+s*(.9-1.8*t),0);m.material.opacity=.9*(1-t*t)})}
function vcut(x,z,col,sc){
 const p=player.position,h=Math.atan2(x-p.x,z-p.z),R=8.5*sc,m=new THREE.Mesh(gcr('v',8.5,2.4,3.2),mat(col,.95));
 m.position.set(x-Math.sin(h)*R,3*sc,z-Math.cos(h)*R);
 add(m,14,(f,t)=>{m.rotation.set(0,h-PI/2,1.3-t*2.2);m.scale.setScalar(sc*(1+t*.4));m.material.opacity=.95*(1-t*t)})}
function gring(x,z,r,col,life,y=.3){
 const m=new THREE.Mesh(G('R40',()=>new THREE.RingGeometry(.9,1,40)),mat(col,.9));
 m.rotation.x=-PI/2;m.position.set(x,y,z);
 add(m,life,(f,t)=>{m.scale.setScalar(2+t*r);m.material.opacity=.9*(1-t)})}
function impact(x,z,s,col,d){
 FXK('boom',{x,z,r:14*s,col});FXK('boom',{x,z,r:9*s,col:WHT});
 gring(x,z,40*s,col,34);gring(x,z,70*s,WHT,44);
 window.vfx.pillar(x,z,8*s,60*s,col,WHT);
 flash(col);shake=Math.max(shake,16+10*s);
 hit(x,z,20*s,dm(d),4)}
function column(x,z,r,h,c1,c2,life){
 const a=new THREE.Mesh(G('DHCY',()=>new THREE.CylinderGeometry(1,1,1,24,1,true)),mat(c1,.8)),b=new THREE.Mesh(G('DHCY',()=>new THREE.CylinderGeometry(1,1,1,24,1,true)),mat(c2,.9));
 a.position.set(x,h/2,z);b.position.set(x,h/2,z);
 const g=new THREE.Group();g.add(a,b);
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
const aim=(o,x,y,z)=>o.lookAt(x,y,z);
let crackT=null,vortexTx=null;
const crackTex=()=>crackT||(crackT=tex((g,r)=>{
 const gd=g.createRadialGradient(0,0,r*.05,0,0,r);gd.addColorStop(0,'rgba(5,0,12,1)');gd.addColorStop(.7,'rgba(30,0,40,.92)');gd.addColorStop(1,'rgba(30,0,40,0)');
 g.fillStyle=gd;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.lineCap='round';
 for(let i=0;i<26;i++){let a=i/26*6.283+Math.random()*.2,x=0,y=0;const pts=[[0,0]];
  for(let s=0;s<7;s++){a+=(Math.random()-.5)*.7;const l=r*(.1+Math.random()*.1);x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push([x,y])}
  [[9,'rgba(255,40,40,.7)'],[3,'#ffffff']].forEach(([lw,c])=>{g.lineWidth=lw;g.strokeStyle=c;g.beginPath();pts.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()})}},512));
const vortexTex=()=>vortexTx||(vortexTx=tex((g,r)=>{
 for(let arm=0;arm<4;arm++){
  g.fillStyle=arm&1?'#f4f0ff':'#0b0b12';g.beginPath();
  for(let i=0;i<=40;i++){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;const px=Math.cos(a+w)*rad,py=Math.sin(a+w)*rad;i?g.lineTo(px,py):g.moveTo(px,py)}
  for(let i=40;i>=0;i--){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;g.lineTo(Math.cos(a-w)*rad,Math.sin(a-w)*rad)}
  g.closePath();g.fill()}},512));
function shatter(x,y,z,R){
 const m=plane(crackTex(),1,.95);
 add(m,70,(f,t)=>{m.position.set(x,y,z);m.lookAt(cam.position);m.scale.setScalar(R*(.15+Math.min(1,t*6)*.85));m.material.opacity=t>.7?.95*(1-t)/.3:.95});
 const n=LOW?14:34;
 for(let i=0;i<n;i++){
  const g=new THREE.Mesh(G('DHSH',()=>new THREE.CircleGeometry(1,3)),mat(i&1?0x1a0830:RED,.9)),a=Math.random()*6.283,e=(Math.random()-.5)*1.6,sp=.6+Math.random()*1.4,sz=1+Math.random()*3;
  g.position.set(x,y,z);g.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);
  add(g,60,(f,t)=>{g.position.set(x+Math.cos(a)*Math.cos(e)*sp*t*R*1.4,y+Math.sin(e)*sp*t*R*1.1-t*t*30,z+Math.sin(a)*Math.cos(e)*sp*t*R*1.4);g.scale.setScalar(sz*(1-t*.5));g.rotation.x+=.2;g.material.opacity=.9*(1-t)})}
 const o=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(0x120018,.9));
 o.position.set(x,y,z);add(o,50,(f,t)=>{o.scale.setScalar(2+t*R*.5);o.material.opacity=.9*(1-t)})}
function redMark(rad){
 const p=player.position,m=new THREE.Mesh(gcr('m'+rad,rad,1.1,1.1),mat(RED,.95)),ry=Math.random()*6.283,rx=-PI/2+(Math.random()-.5)*.5,rz=(Math.random()-.5)*.5;
 m.rotation.order='YXZ';
 add(m,16,(f,t)=>{m.position.set(p.x,p.y+1.4,p.z);m.rotation.set(rx,ry+t*1.2,rz);m.material.opacity=.95*(1-t)})}
function bolt(x,z,col){
 const g=new THREE.Group(),n=9;let px=x+(Math.random()-.5)*14,py=62,pz=z+(Math.random()-.5)*14;
 for(let i=1;i<=n;i++){
  const k=i/n,nx=i==n?x:x+(Math.random()-.5)*10*(1-k),ny=62*(1-k),nz=i==n?z:z+(Math.random()-.5)*10*(1-k),dx=nx-px,dy=ny-py,dz=nz-pz,l=Math.sqrt(dx*dx+dy*dy+dz*dz);
  const m=new THREE.Mesh(G('DHB',()=>new THREE.CylinderGeometry(1,1,1,5)),mat(col,.95));
  m.scale.set(.35,l,.35);m.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2);m.lookAt(nx,ny,nz);m.rotateX(PI/2);g.add(m);
  px=nx;py=ny;pz=nz}
 add(g,9,(f,t)=>{g.children.forEach(c=>{c.material.opacity=.95*(1-t)})})}
const cs={a:0,d:16,h:4,ly:2,ta:0,td:16,th:4,tly:2,an:null};
function camInit(){cs.a=cs.ta=camYaw;cs.d=cs.td=Math.min(camDist,18);cs.h=cs.th=3;cs.ly=cs.tly=2;cs.an=null}
function camRender(c){
 cs.a+=(cs.ta-cs.a)*.07;cs.d+=(cs.td-cs.d)*.07;cs.h+=(cs.th-cs.h)*.07;cs.ly+=(cs.tly-cs.ly)*.07;
 const b=cs.an||player.position;
 c.up.set(0,1,0);
 c.position.set(b.x+Math.sin(cs.a)*cs.d+(Math.random()-.5)*shake*.12,b.y+cs.h+(Math.random()-.5)*shake*.12,b.z+Math.cos(cs.a)*cs.d);
 c.lookAt(b.x,b.y+cs.ly,b.z)}
async function descend(){
 const p=player.position;P.flyH=-6;
 for(let f=0;f<90&&p.y>.9;f++)await wait(1);
 p.y=0;P.flyH=.01;unfly()}
async function nhat(){
 const p=player.position;
 say(SK[ST].z.n,1000);FXK('aura',{life:24,col:GLD});
 await wait(14);
 spinOn=true;pose=armH;
 for(let i=0;i<8;i++){
  const[tx,tz]=target(),h=Math.atan2(tx-p.x,tz-p.z),s=i&1?-1:1;
  sweep(h,s,i&1?WHT:GLD);hit(tx,tz,9,dm(Z.sw),.3);shake=Math.max(shake,5);
  for(let f=0;f<6;f++){spinA=h+s*(.9-1.8*f/5);await wait(1)}
  await wait(1)}
 pose=armUp;up(26);FXK('aura',{life:30,col:GLD});flash(GLD);
 for(let f=0;f<28;f++){const[tx,tz]=target();spinA=Math.atan2(tx-p.x,tz-p.z);await wait(1)}
 say('Phi Thiên Trảm!',900);
 P.flyH=-6;
 for(let f=0;f<45&&p.y>.9;f++){
  const[tx,tz]=target(),dx=tx-p.x,dz=tz-p.z,l=hyp(dx,dz)||1,s=Math.max(0,l-4)*.3;
  p.x+=dx/l*s;p.z+=dz/l*s;spinA=Math.atan2(dx,dz);
  if(f%3==0)FXK('ghost',{x:p.x,z:p.z,col:GLD,life:14});
  await wait(1)}
 P.flyH=.01;p.y=0;unfly();
 const[tx,tz]=target();
 vcut(tx,tz,GLD,2.4);hit(tx,tz,16,dm(Z.dive),.6);impact(tx,tz,1.2,GLD,Z.land);
 await wait(30)}
async function nhi(){
 const p=player.position;
 say(SK[ST].x.n,1000);FXK('aura',{life:24,col:RED});
 spinOn=true;pose=armH;
 await wait(14);
 const[a0,b0]=target();spinA=Math.atan2(a0-p.x,b0-p.z);
 vcut(a0,b0,RED,2.6);hit(a0,b0,14,dm(X.cut),.6);flash(RED);shake=Math.max(shake,14);
 await wait(20);
 pose=armUp;up(24);flash(RED);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(5.2,.1,6,40),mat(RED,.9));
 ring.rotation.x=PI/2;keep(ring);
 let ang=spinA,spd=.25,ticks=0;
 const spin=(n,s0,s1,markEvery,sizes)=>(async()=>{
  for(let f=0;f<n;f++){
   const k=f/n;spd=s0+(s1-s0)*k;ang+=spd;spinA=ang;
   ring.position.set(p.x,p.y+1.4,p.z);ring.scale.setScalar(1+k*.6);
   if(f%markEvery==0)redMark(sizes[f%sizes.length]);
   if(f%6==0&&ticks<36){ticks++;const[tx,tz]=target();hit(tx,tz,12,dm(X.tick),.2);shake=Math.max(shake,4)}
   await wait(1)}})();
 await spin(150,.25,.7,3,[5,6.5,8]);
 say('Phá Vỡ Hư Không!',1200);flash(RED);
 await spin(70,.9,1.7,1,[5,6.5,8,6]);
 const[tx,tz]=target();
 shatter(tx,36,tz,LOW?70:100);flash(WHT);shake=Math.max(shake,44);
 hit(tx,tz,70,dm(X.brk),3);
 gring(tx,tz,90,RED,50);
 await wait(50);
 await descend()}
async function tam(){
 const p=player.position;
 say(SK[ST].c.n,1000);
 FXK('floor',{tex:texBagua,size:18,life:130});FXK('ring',{r:14,life:40,col:GLD});flash(GLD);
 const cols=[GLD,WHT,RED,CYAN],sws=cols.map(c=>{const s=mkSword(1.3,[c,WHT]);keep(s.g);return s}),big=mkSword(1,[GLD,WHT]);
 keep(big.g);big.g.visible=false;
 spinOn=true;pose=armUp;
 for(let f=0;f<50;f++){
  const k=f/49,e=1-(1-k)*(1-k);
  sws.forEach((s,i)=>{const a=i*PI/2+f*.06;s.g.position.set(p.x+Math.cos(a)*5.2,p.y-3+e*6.2,p.z+Math.sin(a)*5.2);aim(s.g,s.g.position.x,s.g.position.y+10,s.g.position.z)});
  spinA+=.1;await wait(1)}
 for(let f=0;f<26;f++){
  const k=f/25,e=k*k,r=5.2*(1-e),a0=f*.06+f*.15;
  sws.forEach((s,i)=>{const a=i*PI/2+a0;s.g.position.set(p.x+Math.cos(a)*r,p.y+3.2+e*4,p.z+Math.sin(a)*r);aim(s.g,s.g.position.x,s.g.position.y+10,s.g.position.z)});
  spinA+=.2;await wait(1)}
 sws.forEach(s=>{s.g.visible=false});
 big.g.visible=true;hidSw=true;flash(WHT);shake=Math.max(shake,14);say('Tứ Kiếm Hợp Nhất!',1000);
 up(28);
 for(let f=0;f<40;f++){
  const k=f/39,s=1+k*2.4;
  big.g.scale.setScalar(s);big.g.position.set(p.x,p.y+3+k*2,p.z);aim(big.g,p.x,p.y+60,p.z);
  const[tx,tz]=target();spinA=Math.atan2(tx-p.x,tz-p.z);await wait(1)}
 const[tx0,tz0]=target(),S=3.4;
 say('Định Hải Châm!',1000);
 for(let f=0;f<12;f++){
  const k=f/11,a=k*PI,bx=p.x+(tx0-p.x)*k,bz=p.z+(tz0-p.z)*k,by=p.y+5+k*(60-p.y-5);
  big.g.position.set(bx,by,bz);
  big.g.lookAt(bx+Math.sin(a)*Math.sin(Math.atan2(tx0-p.x,tz0-p.z))*20,by+Math.cos(a)*20,bz+Math.sin(a)*Math.cos(Math.atan2(tx0-p.x,tz0-p.z))*20);
  p.x+=(tx0-p.x)*.12;p.z+=(tz0-p.z)*.12;await wait(1)}
 for(let f=0;f<8;f++){
  const k=(f+1)/8,e=k*k,by=60-(60-11.6*S)*e;
  big.g.position.set(tx0,by,tz0);aim(big.g,tx0,-50,tz0);await wait(1)}
 vcut(tx0,tz0,GLD,3);hit(tx0,tz0,18,dm(C.cut),.6);flash(WHT);shake=Math.max(shake,30);
 await wait(8);
 impact(tx0,tz0,2.4,GLD,C.blast);
 column(tx0,tz0,14,220,WHT,GLD,50);column(tx0,tz0,22,220,GLD,WHT,64);
 window.vfx.pillar(tx0,tz0,26,170,WHT,GLD);window.vfx.orb(tx0,tz0,40,WHT,GLD);
 shake=Math.max(shake,50);
 await wait(24);
 big.g.visible=false;hidSw=false;
 await wait(22);
 await descend()}
function buildClouds(){
 const g=new THREE.Group(),items=[],n=LOW?10:18;
 for(let i=0;i<n;i++){
  const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(0xe8eefa,.82)),a=Math.random()*6.283,r=Math.random()*42,s=8+Math.random()*8;
  const bx=Math.cos(a)*r,bz=Math.sin(a)*r;
  m.scale.set(s,s*.28,s);m.position.set(bx,50+Math.random()*3,bz);g.add(m);items.push({m,bx,bz,s,a})}
 return{g,items}}
function buildRings(){
 const g=new THREE.Group(),items=[[3.2,GLD,1.1,.2,1],[4.3,WHT,.6,-.3,-1.3],[5.4,RED,.2,.4,1.7]].map(([r,c,rx,rz,sp])=>{
  const piv=new THREE.Group(),m=new THREE.Mesh(new THREE.TorusGeometry(r,.14,8,48),mat(c,.9));
  m.rotation.set(rx,0,rz);piv.add(m);piv.visible=false;g.add(piv);return{piv,sp,on:0,s:0}});
 return{g,items}}
async function than(){
 const p=player.position,dark=new THREE.Color(0x59607a),clouds=buildClouds(),sw=mkSword(3.6,[GLD,WHT]),rings=buildRings();
 let pierced=false,follow=false,boost=0,bx=0,bz=0;
 say(SK[ST].f.n,1200);
 await wait(18);
 P.cut=P.cutMax=560;camInit();camFn=camRender;
 const[tx,tz]=target(),h0=Math.atan2(tx-p.x,tz-p.z);
 clouds.g.position.set(tx,0,tz);
 cs.ta=h0+1.25;cs.td=17;cs.th=3.5;cs.tly=2.2;
 const tick=()=>{
  rings.g.position.set(p.x,p.y+1.6,p.z);
  rings.items.forEach(it=>{if(it.on){it.s=Math.min(1,it.s+.06);it.piv.scale.setScalar(it.s);it.piv.rotation.y+=.05*it.sp*(1+boost)}});
  if(follow)sw.g.position.set(p.x-Math.sin(h0)*10,40+Math.sin(performance.now()/300)*.6,p.z-Math.cos(h0)*10);
  if(pierced)clouds.items.forEach(it=>{it.m.position.x+=Math.cos(it.a)*.08;it.m.position.z+=Math.sin(it.a)*.08;it.m.material.color.lerp(dark,.03)})};
 const go=async(n,fn)=>{for(let f=0;f<n;f++){fn(f,n,f/Math.max(1,n-1));tick();await wait(1)}};
 keep(clouds.g);keep(sw.g);keep(rings.g);
 sw.g.visible=false;
 spinOn=true;pose=armH;
 cap('Nhất Kiếm Định Hải',900);
 await go(14,()=>{spinA=h0});
 vcut(tx,tz,GLD,2.6);hit(tx,tz,16,dm(F.cut),.6);flash(GLD);shake=Math.max(shake,18);
 await go(30,()=>{});
 pose=armUp;up(30);flash(WHT);
 cs.ta=h0+1;cs.td=36;cs.th=12;cs.tly=14;
 bx=p.x-Math.sin(h0)*10;bz=p.z-Math.cos(h0)*10;
 sw.g.visible=true;aim(sw.g,bx,100,bz);
 cap('Thần Kiếm Xuất Thế',1400);
 await go(100,(f,n,k)=>{
  const e=k*k*(3-2*k),oy=-48+e*88;
  sw.g.position.set(bx,oy,bz);
  if(f%3==0)FXK('ring',{r:6,life:12,col:GLD});
  if(!pierced&&oy>10){pierced=true;flash(WHT);shake=Math.max(shake,30);gring(bx,bz,120,WHT,40,50);gring(bx,bz,80,CYAN,50,50)}
  spinA=h0});
 follow=true;
 cap('Thiên Lôi Giáng Thế',1200);
 await go(90,f=>{
  if(f%4==0){
   const[a,b]=target();
   for(let i=0;i<2;i++){const lx=a+(Math.random()-.5)*(i?40:6),lz=b+(Math.random()-.5)*(i?40:6);bolt(lx,lz,i?CYAN:WHT);hit(lx,lz,10,dm(F.bolt),.2)}
   shake=Math.max(shake,8);if(f%12==0)flash(CYAN)}
  spinA=h0});
 vortexOff=true;
 cs.ta=h0;cs.td=6.5;cs.th=2.4;cs.tly=2;
 const lines=['Âm Dương Tán Loạn','Tam Hoàn Thành Hình','Định Hải Thần Trảm!'];
 for(let i=0;i<3;i++){
  cap(lines[i],900);flash([GLD,WHT,RED][i]);shake=Math.max(shake,8);
  rings.items[i].on=1;rings.items[i].piv.visible=true;
  await go(26,()=>{spinA=h0})}
 boost=3;
 cs.an=null;cs.ta=h0+1;cs.td=30;cs.th=10;cs.tly=6;
 const th=mkSword(1.2,[WHT,GLD]);keep(th.g);
 const[ax,az]=target();
 cap('Phi Kiếm!',800);
 await go(16,(f,n,k)=>{
  const x=p.x+(ax-p.x)*k,z=p.z+(az-p.z)*k,y=p.y+1.8+(1-p.y-1.8)*k;
  th.g.position.set(x,y,z);aim(th.g,ax,1,az);spinA=h0});
 scene.remove(th.g);
 impact(ax,az,1.6,WHT,F.thr);
 await go(20,()=>{});
 cap('Định Hải Thần Trảm!',1500);
 const[dx,dz]=target();
 cs.an={x:dx,y:0,z:dz};cs.a=cs.ta=h0+.8;cs.d=cs.td=48;cs.h=cs.th=22;cs.ly=cs.tly=22;
 follow=false;
 const sx=sw.g.position.x,sy=sw.g.position.y,sz=sw.g.position.z;
 await go(24,(f,n,k)=>{
  const e=k*k*(3-2*k),a=e*PI;
  const px=sx+(dx-sx)*e,py=sy+(100-sy)*e,pz=sz+(dz-sz)*e;
  sw.g.position.set(px,py,pz);aim(sw.g,px,py+Math.cos(a)*20,pz+Math.sin(a)*20);
  shake=Math.max(shake,4)});
 await go(14,(f,n,k)=>{
  const e=k*k,by=100-(100-11.6*3.6)*e;
  sw.g.position.set(dx,by,dz);aim(sw.g,dx,-50,dz)});
 impact(dx,dz,3.4,WHT,F.drop);
 column(dx,dz,18,240,WHT,GLD,60);
 shatter(dx,30,dz,110);
 window.vfx.orb(dx,dz,50,GLD,WHT);
 flash(WHT);shake=Math.max(shake,60);
 await go(60,(f,n,k)=>{
  clouds.items.forEach(it=>{it.m.material.opacity=.82*(1-k)});
  rings.items.forEach(it=>{it.piv.scale.setScalar(Math.max(.01,it.s*(1-k)))})});
 vortexOff=false;camFn=null;P.cut=0;
 await descend()}
function cleanup(){
 spinOn=false;pose=null;hidSw=false;
 if(camFn){camFn=null;P.cut=0}
 vortexOff=false;cs.an=null;
 junk.splice(0).forEach(o=>{scene.remove(o);freeObj(o)});
 if(fly){unfly();P.fly=Math.max(P.fly,25)}}
async function exec(fn){
 P.busy++;P.lk++;
 try{await fn()}catch(e){console.error(e)}
 finally{cleanup();P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){
 const k=sp&&sp.sp;
 if(k=='dh1')return exec(nhat);
 if(k=='dh2')return exec(nhi);
 if(k=='dh3')return exec(tam);
 if(k=='dhf')return exec(than);
 return baseRun(sp,k0)};
const mb=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o});
function buildHat(o){
 const g=new THREE.Group(),bx=(w,h,d,c,x,y,z,rx=0,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mb(c,o));m.position.set(x,y,z);m.rotation.set(rx,0,rz);g.add(m);return m};
 bx(.56,.14,.56,GLD,0,1.96,0);
 const cr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.28,.36,8),mb(GLD,o));cr.position.set(0,2.2,0);g.add(cr);
 const bl=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),mb(RED,o));bl.position.set(0,2.45,0);g.add(bl);
 [-1,1].forEach(s=>{bx(.07,1.5,.05,0xd8261c,s*.2,2.95,-.2,-.45,s*-.25);bx(.07,.4,.05,GLD,s*.28,3.5,-.5,-.45,s*-.25)});
 return g}
function buildCape(o){
 const piv=new THREE.Group(),bx=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mb(c,o));m.position.set(x,y,z);piv.add(m)};
 piv.position.set(0,1.45,-.2);
 bx(.95,1.35,.05,0xf2b91c,0,-.68,-.04);bx(.95,.12,.06,0xc01810,0,-1.3,-.045);bx(.95,.1,.06,0xc01810,0,-.06,-.045);
 return piv}
function buildStaff(len,o){
 const g=new THREE.Group(),sh=new THREE.CylinderGeometry(.09,.09,len,8),bd=new THREE.CylinderGeometry(.14,.14,.5,8);
 sh.rotateX(PI/2);bd.rotateX(PI/2);
 const s=new THREE.Mesh(sh,mb(0xa01810,o));g.add(s);
 [-1,1].forEach(d=>{const b=new THREE.Mesh(bd,mb(GLD,o));b.position.z=d*(len/2-.25);g.add(b)});
 return g}
const hat=buildHat(1),cape=buildCape(1),staff=buildStaff(2.4,1);
hat.visible=cape.visible=staff.visible=false;
pb.add(hat);pb.add(cape);
staff.position.set(0,-.72,.85);PA.aR.add(staff);
const fm=new THREE.Group(),fmBag=plane(texBagua,15,.8),fmVor=plane(vortexTex(),11,.92),fmTj=plane(texTaiji,5,.95);
fmVor.position.z=.05;fmTj.position.z=.1;fm.add(fmBag,fmVor,fmTj);
const fig=(()=>{
 const m=mat(GLD,.42),g=roblox({mat:m}),u=g.userData,hh=buildHat(.7),cc=buildCape(.7),st=buildStaff(3.2,.8);
 u.aR.rotation.x=-2.2;u.aL.rotation.x=-.6;st.position.set(0,-.72,.7);u.aR.add(st);g.add(hh);g.add(cc);g.userData.cape=cc;g.scale.setScalar(4.6);return g})();
S.f2.remove(S.f2.children[2]);
const sh=(o,on)=>{if(on&&!o.parent)scene.add(o);if(!on&&o.parent)o.parent.remove(o)};
function syncForm(){
 const pp=player.position,T=performance.now()/1000,on1=P.sty==ST&&P.form==1,on2=P.sty==ST&&P.form==2;
 hat.visible=cape.visible=on1;
 cape.rotation.x=.12+Math.sin(T*3)*.05+(P.mv?.3:0)+(P.fly>0||pp.y>.6?.2:0);
 S.f1g.visible=false;
 const f1=on1&&!vortexOff;
 sh(fm,f1);
 if(f1){fm.position.set(pp.x-Math.sin(yaw)*2.6,pp.y+3.8,pp.z-Math.cos(yaw)*2.6);fm.rotation.y=yaw;fmBag.rotation.z=T*.4;fmVor.rotation.z=-T*1.3;fmTj.rotation.z=T*.8}
 sh(fig,on2);
 if(on2){fig.position.set(pp.x-Math.sin(yaw)*7,pp.y+Math.sin(T*2)*.4,pp.z-Math.cos(yaw)*7);fig.rotation.y=yaw;fig.userData.cape.rotation.x=.15+Math.sin(T*3)*.08}}
const baseLook=swordLook;
swordLook=function(){
 baseLook();
 const on2=P.sty==ST&&P.form==2;
 if(on2||hidSw){PA.sb.visible=PA.sg.visible=false;SWH.visible=false}
 staff.visible=on2&&!hidSw};
const rd=ren.render.bind(ren);
ren.render=function(s,c){
 try{
  if(spinOn)player.rotation.y=spinA;
  if(pose)pose();
  syncForm();
  if(camFn)camFn(c);
 }catch(e){console.error(e)}
 return rd(s,c)};
})();
