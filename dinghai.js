'use strict';
(function(){
const ST=4,M=1e8,PI=Math.PI,hyp=Math.hypot,LOW=!!window.LOW;
const RED=0xff2a2a,HOT=0xffe9c8,ORG=0xff8c1a,ORL=0xffc27a,ORD=0xff5a0a,GLD=0xffc928,VQM=1e11,MKM=500,STUN=3,GRY=0x6a6a72,YEL=0xf2c230;
const Z={sw:420,dive:3000,land:4000},X={cut:2500,tick:250,brk:14000},C={cut:7000,blast:24000},F={cut:6000,bolt:450,thr:9000,drop:60000};
const dm=d=>d*M;
/* Kích thước thật của khung game (đã xoay ngang) — dùng cho lớp 2D để hình không bị méo */
const vdim=()=>{const d=ren&&ren.domElement,w=d&&d.clientWidth,h=d&&d.clientHeight;return w&&h?[w,h]:[Math.max(innerWidth,innerHeight),Math.min(innerWidth,innerHeight)]};
SK[ST].z.n='Đệ Nhất Thức: Đạp Long Cung';SK[ST].z.sp='dh1';SK[ST].z.tot=(8*Z.sw+Z.dive+Z.land)/3*M;
SK[ST].x.n='Đệ Nhị Thức: Đoái Linh Tiêu';SK[ST].x.sp='dh2';SK[ST].x.tot=(X.cut+36*X.tick+X.brk)/3*M;
SK[ST].c.n='Đệ Tam Thức: Định Hải Châm';SK[ST].c.sp='dh3';SK[ST].c.tot=(C.cut+C.blast)/3*M;
SK[ST].f.sp='dhf';SK[ST].f.tot=(F.cut+46*F.bolt+F.thr+F.drop)/3*M;
SK[ST].t={n:'Vạn Hầu Xuất Kích',cd:900,sta:40,sp:'dhT'};
NOTE[ST].z='Chém ngang trái phải liên tục theo nhịp đều 8 nhát, rồi bay lên trời và phi xuống chém một nhát cực mạnh.';
NOTE[ST].x='Chém mạnh một nhát, bay lên trời xoay dọc người cùng kiếm, vết chém đỏ hiện quanh vòng xoay, quay siêu nhanh rồi phá vỡ toàn màn hình gây sát thương siêu mạnh.';
NOTE[ST].c='Vòng cam rất lớn dưới chân, 4 kiếm cam nhỏ ở 4 phía bay lên hợp nhất thành một kiếm lớn, bay lên cao rồi phi kiếm xuống, vụ nổ nghiêng thẳng theo hướng phi.';
NOTE[ST].v='Bật/tắt Hình Thái Đại Thánh: sát thương ×3.5, Thái Cực khổng lồ giữa lốc xoáy âm dương sau lưng, mũ và áo choàng Đại Thánh vàng.';
NOTE[ST].g='Bật/tắt Định Hải Thần Châm (nút R): sát thương ×6, kiếm cầm thành Kim Cô Bổng, hiện hình Đại Thánh phía sau. Mở khoá T, Y, U và M2 Trấn Áp.';
NOTE[ST].t='Chỉ dùng khi bật Thần Châm. Triệu hồi vạn con khỉ chạy đánh hộ y như Vạn Quái Cận Kiến của Phượng Tước: quái trúng đòn bị choáng 3 giây, khỉ vô hạn máu, bấm T lần nữa thì khỉ phát nổ. Sát thương bằng một nửa Vạn Quái Cận Kiến Phượng Tước.';
NOTE[ST].f='Cần Đại Thánh hoặc Thần Châm đang bật. Cutscene 2D kiểu anime: chém đỏ rồi phi lên giữa lốc xoáy âm dương và Thái Cực (Thần Châm bỏ lốc xoáy/vòng/bát quái), kiếm bay xuyên mây tối. Sau khi kiếm xuyên thủng thì bỏ cảnh 2D, camera quay chính diện người chơi: phi kiếm nhỏ trước, rồi kiếm to bay lên, giáng xuống làm vỡ màn hình vàng.';
GUIDE['Mẹo']+='<h3>Định Hải Thần Châm</h3>Bật bằng <b>R</b>: <b>T</b> Vạn Hầu Xuất Kích (vạn khỉ đánh hộ y như Vạn Quái Cận Kiến Phượng Tước, choáng 3 giây, sát thương bằng một nửa, bấm T lần nữa để khỉ phát nổ), <b>Y</b> Ngộ Không Phản Kích (bật/tắt, hấp thụ toàn bộ sát thương quái), <b>U</b> Phản Hồi (trả lại sát thương đã hấp thụ ×1e25), <b>M2</b> Trấn Áp (bật/tắt, quái đứng yên, mỗi tia 1e50 sát thương).';
let spinOn=false,spinA=0,flipOn=false,flipA=0,flipY=0,pose=null,camFn=null,hidSw=false,vortexOff=false,fly=0,figS=4.6,army=null,apK=-1,lastT=0,bgSaved=null,fmK=1;
const junk=[],hid=[],keep=o=>{scene.add(o);junk.push(o);return o};
const armH=()=>{PA.aR.rotation.set(-1.57,0,0);PA.aL.rotation.set(-1.57,0,0)};
const armUp=()=>{PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-2.7,0,.3)};
const up=h=>{if(!fly){fly=1;P.flyN++}P.flyH=h};
const unfly=()=>{if(fly){fly=0;P.flyN--}};
function cap(t,ms){const b=$('banner');b.style.bottom=($('btns').offsetHeight+11)+'px';b.textContent=t;b.style.opacity=1;clearTimeout(cap.t);cap.t=setTimeout(()=>{b.style.opacity=0},ms)}
function tint(c){
 if(!bgSaved)bgSaved=[scene.background.getHex(),scene.fog.color.getHex()];
 scene.background.setHex(c);scene.fog.color.setHex(c)}
function isolate(allow,col){
 unhide();
 scene.children.forEach(o=>{if(o.visible&&!o.isLight&&allow.indexOf(o)<0){o.visible=false;hid.push(o)}});
 if(!bgSaved)bgSaved=[scene.background.getHex(),scene.fog.color.getHex()];
 scene.background.setHex(col==null?0x0a0503:col);scene.fog.color.setHex(col==null?0x0a0503:col)}
function unhide(){
 hid.splice(0).forEach(o=>{o.visible=true});
 if(bgSaved){scene.background.setHex(bgSaved[0]);scene.fog.color.setHex(bgSaved[1]);bgSaved=null}}
const crescent=(R,A,w)=>{const sh=new THREE.Shape(),N=24;
 for(let i=0;i<=N;i++){const t=-A/2+A*i/N,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=N;i>=0;i--){const t=-A/2+A*i/N,r=R-w*Math.sin(PI*i/N);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}
 return new THREE.ShapeGeometry(sh)};
const gcr=(k,R,A,w)=>G('DHC'+k,()=>crescent(R,A,w));
function sweep(h,s,col){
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
function slant(x,z,hd,tilt,r,len,c1,c2,life){
 const a=new THREE.Mesh(cylG(),mat(c1,.8)),b=new THREE.Mesh(cylG(),mat(c2,.9)),g=new THREE.Group();
 a.position.y=len/2;b.position.y=len/2;g.add(a,b);g.position.set(x,0,z);g.rotation.order='YXZ';g.rotation.set(tilt,hd,0);
 add(g,life,(f,t)=>{const w=r*(.5+t*.8);a.scale.set(w,len,w);b.scale.set(w*.45*(1-t)+.01,len,w*.45*(1-t)+.01);a.material.opacity=.8*(1-t);b.material.opacity=.9*(1-t)})}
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
function trail(x,y,z,col,sz){
 const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(col,.8));
 m.position.set(x,y,z);m.scale.setScalar(sz);
 add(m,12,(f,t)=>{m.scale.setScalar(sz*(1-t*.6));m.material.opacity=.8*(1-t)})}
let crackT=null,vortexTx=null,bagO=null,covTx=null,cover=null,beamTx=null;
const covTex=()=>covTx||(covTx=tex((g,r)=>{
 for(let i=0;i<80;i++){const a=Math.random()*6.283,d=Math.random()*r*.8,x=Math.cos(a)*d,y=Math.sin(a)*d,q=r*(.16+Math.random()*.3),v=170+Math.random()*60|0,gd=g.createRadialGradient(x,y,0,x,y,q);
  gd.addColorStop(0,'rgba('+v+','+v+','+(v+8)+',.6)');gd.addColorStop(1,'rgba('+v+','+v+','+(v+8)+',0)');g.fillStyle=gd;g.beginPath();g.arc(x,y,q,0,7);g.fill()}},512));
function coverStep(c){
 if(!cover)return;
 const d=new THREE.Vector3();c.getWorldDirection(d);
 cover.m.position.set(c.position.x+d.x*6,c.position.y+d.y*6,c.position.z+d.z*6);cover.m.lookAt(c.position);cover.m.scale.setScalar(22);cover.m.material.opacity=cover.op}
const crackTex=()=>crackT||(crackT=tex((g,r)=>{
 const gd=g.createRadialGradient(0,0,r*.05,0,0,r);gd.addColorStop(0,'rgba(5,0,12,1)');gd.addColorStop(.7,'rgba(30,0,40,.92)');gd.addColorStop(1,'rgba(30,0,40,0)');
 g.fillStyle=gd;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.lineCap='round';
 for(let i=0;i<26;i++){let a=i/26*6.283+Math.random()*.2,x=0,y=0;const pts=[[0,0]];
  for(let s=0;s<7;s++){a+=(Math.random()-.5)*.7;const l=r*(.1+Math.random()*.1);x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push([x,y])}
  [[9,'rgba(255,90,10,.7)'],[3,'#ffffff']].forEach(([lw,c])=>{g.lineWidth=lw;g.strokeStyle=c;g.beginPath();pts.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()})}},512));
const vortexTex=()=>vortexTx||(vortexTx=tex((g,r)=>{
 for(let arm=0;arm<4;arm++){
  g.fillStyle=arm&1?'#f4f0ff':'#0b0b12';g.beginPath();
  for(let i=0;i<=40;i++){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;const px=Math.cos(a+w)*rad,py=Math.sin(a+w)*rad;i?g.lineTo(px,py):g.moveTo(px,py)}
  for(let i=40;i>=0;i--){const k=i/40,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;g.lineTo(Math.cos(a-w)*rad,Math.sin(a-w)*rad)}
  g.closePath();g.fill()}},512));
const baguaOrange=()=>bagO||(bagO=tex((g,r)=>baguaDraw(g,r,'#ff9632'),512));
const beamTex=()=>beamTx||(beamTx=tex((g,r)=>{
 const gd=g.createLinearGradient(-r,0,r,0);
 gd.addColorStop(0,'rgba(255,255,255,0)');gd.addColorStop(.35,'rgba(255,250,220,.9)');gd.addColorStop(.5,'rgba(255,255,255,1)');gd.addColorStop(.65,'rgba(255,250,220,.9)');gd.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gd;g.fillRect(-r,-r*.025,r*2,r*.05);g.fillRect(-r*.012,-r*.5,r*.024,r)},512));
function flare(life,sx,sy){
 const p=player.position,m=plane(beamTex(),1,.95);
 m.material.depthTest=false;m.renderOrder=700;
 add(m,life,(f,t)=>{m.position.set(p.x,p.y+(p.y>.6?1.8:1.4),p.z);m.lookAt(cam.position);m.scale.set(sx*(.6+t*.4),sy,1);m.material.opacity=.95*(1-t*t)})}
/* ===== Lớp vẽ 2D kiểu anime cho Đệ Tam Thức Cấm Kị ===== */
const ov={c:null,g:null,m:null,k:0,f:0,t0:0,form:1,W:0,H:0,sl:0,cl:null,veins:null};
function ovOn(m){
 if(!ov.c){
  const c=document.createElement('canvas'),s=LOW?.5:.7,vd=vdim();
  c.width=ov.W=Math.max(200,Math.round(vd[0]*s));c.height=ov.H=Math.max(120,Math.round(vd[1]*s));
  c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:250;pointer-events:none';
  document.body.appendChild(c);ov.c=c;ov.g=c.getContext('2d');
  ov.cl=[];for(let i=0;i<(LOW?16:34);i++)ov.cl.push({x:Math.random(),y:Math.random(),r:.12+Math.random()*.2,v:30+Math.random()*40|0});
  ov.veins=[];for(let i=0;i<18;i++){let a=Math.random()*6.283,x=0,y=0;const pts=[[0,0]];for(let s2=0;s2<6;s2++){a+=(Math.random()-.5)*.9;const l=.12+Math.random()*.1;x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push([x,y])}ov.veins.push(pts)}ov.tree=genTree()}
 ov.m=m;ov.t0=performance.now();ov.k=0;ov.f=0;ov.form=P.form}
function ovOff(){
 ov.m=null;ov.sl=0;
 if(ov.c){ov.c.remove();ov.c=null;ov.g=null}}
function ovVortex(g,x,y,r,rot,al){
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=al;
 for(let arm=0;arm<4;arm++){
  g.fillStyle=arm&1?'#fff8e0':'#0b0b12';g.beginPath();
  for(let i=0;i<=30;i++){const k=i/30,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;const px=Math.cos(a+w)*rad,py=Math.sin(a+w)*rad;i?g.lineTo(px,py):g.moveTo(px,py)}
  for(let i=30;i>=0;i--){const k=i/30,a=arm*1.5708+k*3.4,rad=r*.12+k*r*.84,w=((1-k)*.5+.06)*.5;g.lineTo(Math.cos(a-w)*rad,Math.sin(a-w)*rad)}
  g.closePath();g.fill()}
 g.restore()}
function ovInk(g,x,y,r,w,rot){
 g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle='#0b0b12';g.lineCap='round';
 for(let i=0;i<40;i++){const a0=i/40*6.283,a1=(i+1.3)/40*6.283,t=.35+.65*Math.abs(Math.sin(i*2.1+1));g.lineWidth=w*t;g.beginPath();g.arc(0,0,r*(1+.04*Math.sin(i*1.7)),a0,a1);g.stroke()}
 g.restore()}
function ovLat(g,x,y,R,rot,col,al,z){
 g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=col;g.globalAlpha=al;g.lineWidth=2.5;
 for(let i=0;i<9;i++){const r=R*Math.pow((i+z)/9,1.6);g.beginPath();g.arc(0,0,r,0,6.283);g.stroke()}
 g.beginPath();for(let i=0;i<24;i++){const a=i/24*6.283;g.moveTo(Math.cos(a)*R*.05,Math.sin(a)*R*.05);g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.stroke();
 g.fillStyle='rgba(255,140,40,.22)';
 for(let i=0;i<8;i++){const r0=R*Math.pow((i+z)/9,1.6),r1=R*Math.pow((i+1+z)/9,1.6);for(let j=0;j<24;j++)if((i*7+j*3)%5==0){const a0=j/24*6.283,a1=(j+1)/24*6.283;g.beginPath();g.arc(0,0,r1,a0,a1);g.arc(0,0,r0,a1,a0,true);g.closePath();g.fill()}}
 g.restore()}
function ovBeam(g,x,y,W,H,th,al,tn){
 const gd=g.createLinearGradient(0,0,W,0);
 gd.addColorStop(0,'rgba(255,255,255,0)');gd.addColorStop(.5,tn||'rgba(255,255,255,1)');gd.addColorStop(1,'rgba(255,255,255,0)');
 g.globalAlpha=al;g.fillStyle=gd;g.fillRect(0,y-th/2,W,th);
 g.fillStyle='rgba(255,255,255,.9)';g.fillRect(x-th*.1,0,th*.2,H);g.globalAlpha=1}
function ovMask(g,x,y,r0,r1,W,H){
 g.globalCompositeOperation='destination-out';
 const gd=g.createRadialGradient(x,y,r0,x,y,r1);gd.addColorStop(0,'rgba(0,0,0,1)');gd.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gd;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
function ovVeins(g,x,y,r,al,col){
 g.save();g.translate(x,y);g.globalAlpha=al;g.lineCap='round';
 [[r*.02,col],[r*.008,'#fff8d0']].forEach(([lw,c])=>{g.lineWidth=Math.max(1.5,lw);g.strokeStyle=c;ov.veins.forEach(p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]*r,q[1]*r):g.moveTo(q[0]*r,q[1]*r));g.stroke()})});
 g.restore()}
function ovBolt(g,x0,y0,x1,y1,j,w){
 const pts=[[x0,y0]],n=8;
 for(let i=1;i<n;i++){const k=i/n;pts.push([x0+(x1-x0)*k+(Math.random()-.5)*j,y0+(y1-y0)*k+(Math.random()-.5)*j])}
 pts.push([x1,y1]);g.lineCap='round';g.lineJoin='round';
 [[w*3,'rgba(140,190,255,.45)'],[w,'#ffffff']].forEach(([lw,c])=>{g.lineWidth=lw;g.strokeStyle=c;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()})}
function ovSky(g,W,H,T){
 g.fillStyle='#141f29';g.fillRect(0,0,W,H);
 ov.cl.forEach((b,i)=>{
  const x=b.x*W+Math.sin(T*.4+i)*10,y=b.y*H,r=b.r*Math.max(W,H),gd=g.createRadialGradient(x,y,0,x,y,r);
  gd.addColorStop(0,'rgba('+(b.v+10)+','+(b.v+30)+','+(b.v+45)+',.5)');gd.addColorStop(1,'rgba('+b.v+','+(b.v+20)+','+(b.v+35)+',0)');
  g.fillStyle=gd;g.fillRect(x-r,y-r,r*2,r*2)})}
function genTree(){
 const segs=[],rnd=Math.random,dm2=LOW?2:3;
 const grow=(x,y,a,l,w,d)=>{
  const n=3+(rnd()*3|0);
  for(let i=0;i<n;i++){
   const na=a+(rnd()-.5)*.7,nx=x+Math.cos(na)*l,ny=y+Math.sin(na)*l;
   segs.push([x,y,nx,ny,w]);x=nx;y=ny;a=na;
   if(d<dm2&&rnd()<.55)grow(x,y,a+(rnd()<.5?-1:1)*(.5+rnd()*.7),l*.8,w*.62,d+1)}};
 for(let i=0;i<7;i++)grow((i+.5)/7+(rnd()-.5)*.08,-.05,PI/2+(rnd()-.5)*.5,.12,.034,0);
 for(let i=0;i<4;i++){grow(-.05,.2+i*.22,(rnd()-.5)*.8,.1,.026,0);grow(1.05,.2+i*.22,PI+(rnd()-.5)*.8,.1,.026,0)}
 return segs}
function ovTaiji(g,x,y,r,rot,al){
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=al;
 g.fillStyle='#fff8e0';g.beginPath();g.arc(0,0,r,0,6.283);g.fill();
 g.fillStyle='#0b0b12';g.beginPath();g.arc(0,0,r,-PI/2,PI/2);g.closePath();g.fill();
 g.beginPath();g.arc(0,-r/2,r/2,0,6.283);g.fill();
 g.fillStyle='#fff8e0';g.beginPath();g.arc(0,r/2,r/2,0,6.283);g.fill();
 g.beginPath();g.arc(0,-r/2,r/8,0,6.283);g.fill();
 g.fillStyle='#0b0b12';g.beginPath();g.arc(0,r/2,r/8,0,6.283);g.fill();
 g.strokeStyle='#0b0b12';g.lineWidth=Math.max(2,r*.03);g.beginPath();g.arc(0,0,r,0,6.283);g.stroke();
 g.restore()}
function ovSlash(g,cx,cy,W,H,u,s){
 if(!(s>=0)||s>1)return;
 const al=s<.5?1:Math.max(0,1-(s-.5)/.5);
 if(s<.3){
  const a=1-s/.3;g.save();g.translate(cx,cy);g.rotate(-.45);
  const gd=g.createLinearGradient(-W,0,W,0);gd.addColorStop(0,'rgba(255,255,255,0)');gd.addColorStop(.5,'rgba(255,255,255,'+a+')');gd.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gd;g.beginPath();g.moveTo(-W,0);g.lineTo(0,-u*.035*a-1);g.lineTo(W,0);g.lineTo(0,u*.035*a+1);g.closePath();g.fill();g.restore()}
 const gr=Math.min(1,s/.2),a0=-1.15+s*1.6,sp=3.2*gr,R1=u*.5,wm=u*.17,N=30,pts=[];
 for(let i=0;i<=N;i++){const t=i/N,a=a0+sp*t;pts.push([cx+Math.cos(a)*R1,cy+Math.sin(a)*R1])}
 for(let i=N;i>=0;i--){const t=i/N,a=a0+sp*t,r=R1-wm*Math.sin(PI*t);pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 const rg=g.createRadialGradient(cx,cy,R1-wm,cx,cy,R1);rg.addColorStop(0,'rgba(255,214,90,'+al+')');rg.addColorStop(1,'rgba(225,25,20,'+al+')');
 g.fillStyle=rg;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();
 g.strokeStyle='rgba(255,255,255,'+al+')';g.lineWidth=Math.max(2,u*.01);g.beginPath();
 for(let i=0;i<=N;i++){const a=a0+sp*i/N,px=cx+Math.cos(a)*R1,py=cy+Math.sin(a)*R1;i?g.lineTo(px,py):g.moveTo(px,py)}
 g.stroke()}
function ovRise(g,W,H,T,k){
 const bg=g.createLinearGradient(0,H,0,H*.35);bg.addColorStop(0,'rgba(255,255,235,'+(.85*Math.min(1,k*2))+')');bg.addColorStop(1,'rgba(255,255,235,0)');
 g.fillStyle=bg;g.fillRect(0,H*.35,W,H*.65);
 g.lineCap='round';
 for(let i=0;i<34;i++){
  const x=((i*.6180339+.13)%1)*W,sp=1.2+((i*.37)%1)*1.6,len=H*(.18+((i*.53)%1)*.22),y=((T*sp+i*.137)%1.4-.2)*H*1.15;
  g.strokeStyle='rgba(255,255,255,'+(.5+((i*.29)%1)*.4)+')';g.lineWidth=1.5+((i*.71)%1)*2.5;
  g.beginPath();g.moveTo(x,y-len);g.lineTo(x,y);g.stroke()}}
function ovSword(g,x,y,len,w,rot,al){
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=al;
 const bl=len*.68,gd=g.createLinearGradient(-w/2,0,w/2,0);
 gd.addColorStop(0,'rgba(255,238,150,.55)');gd.addColorStop(.5,'rgba(255,255,236,.95)');gd.addColorStop(1,'rgba(255,224,120,.55)');
 g.fillStyle=gd;g.strokeStyle='rgba(255,255,240,.9)';g.lineWidth=Math.max(2,w*.04);g.lineJoin='round';
 g.beginPath();g.moveTo(0,0);g.lineTo(w/2,w*.9);g.lineTo(w/2,bl);g.lineTo(-w/2,bl);g.lineTo(-w/2,w*.9);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.6)';g.fillRect(-w*.05,w*.5,w*.1,bl-w*.5);
 g.fillStyle='rgba(255,226,130,.92)';g.fillRect(-w*1.1,bl,w*2.2,len*.045);g.strokeRect(-w*1.1,bl,w*2.2,len*.045);
 g.fillRect(-w*.2,bl+len*.045,w*.4,len*.2);g.strokeRect(-w*.2,bl+len*.045,w*.4,len*.2);
 g.beginPath();g.arc(0,len*.96,w*.38,0,6.283);g.stroke();
 g.restore()}
function ovGiant(g,cx,cy,u,al,T){
 g.save();g.globalAlpha=al;g.translate(cx,cy);
 const br=1+.012*Math.sin(T*2.2);g.scale(br,br);
 const gl=g.createRadialGradient(0,-u*.1,0,0,-u*.1,u*.95);gl.addColorStop(0,'rgba(255,120,60,.85)');gl.addColorStop(1,'rgba(120,10,10,0)');
 g.fillStyle=gl;g.fillRect(-u*1.8,-u,u*3.6,u*2);
 const dark='#6e140e',mid='#b02a18',edge='rgba(255,196,110,.8)';
 g.lineJoin='round';g.lineCap='round';
 g.fillStyle=dark;g.beginPath();g.moveTo(-u*.95,u*.6);g.lineTo(-u*.78,-u*.05);g.lineTo(-u*.3,-u*.2);g.lineTo(u*.3,-u*.2);g.lineTo(u*.78,-u*.05);g.lineTo(u*.95,u*.6);g.closePath();g.fill();
 g.strokeStyle=edge;g.lineWidth=u*.01;g.beginPath();g.moveTo(-u*.3,-u*.2);g.lineTo(0,u*.1);g.lineTo(u*.3,-u*.2);g.moveTo(0,u*.1);g.lineTo(0,u*.6);g.stroke();
 [-1,1].forEach(s=>{
  g.strokeStyle=mid;g.lineWidth=u*.2;g.beginPath();g.moveTo(s*u*.7,u*.08);g.quadraticCurveTo(s*u*.9,u*.45,s*u*.38,u*.68);g.stroke();
  g.strokeStyle=edge;g.lineWidth=u*.01;g.beginPath();g.moveTo(s*u*.7,u*.08);g.quadraticCurveTo(s*u*.9,u*.45,s*u*.38,u*.68);g.stroke();
  g.fillStyle=mid;g.beginPath();g.arc(s*u*.62,-u*.02,u*.24,0,6.283);g.fill();
  g.strokeStyle=edge;g.lineWidth=u*.012;g.beginPath();g.arc(s*u*.62,-u*.02,u*.24,0,6.283);g.stroke();
  g.beginPath();g.arc(s*u*.62,-u*.02,u*.15,.3,5.2);g.stroke()});
 g.fillStyle='#5a0e0a';g.beginPath();g.ellipse(0,-u*.36,u*.15,u*.18,0,0,6.283);g.fill();
 g.fillStyle='#8f2415';g.beginPath();g.ellipse(0,-u*.33,u*.1,u*.12,0,0,6.283);g.fill();
 g.fillStyle='#ffd24a';[-1,1].forEach(s=>{g.beginPath();g.moveTo(s*u*.03,-u*.34);g.lineTo(s*u*.09,-u*.37);g.lineTo(s*u*.08,-u*.32);g.closePath();g.fill()});
 g.strokeStyle='#ffc84a';g.lineWidth=u*.015;g.beginPath();g.arc(0,-u*.42,u*.15,PI*1.1,PI*1.9);g.stroke();
 [-1,1].forEach(s=>{g.beginPath();g.moveTo(s*u*.08,-u*.5);g.bezierCurveTo(s*u*.2,-u*.85,s*u*.5,-u*.95,s*u*.55,-u*.6);g.stroke()});
 g.restore();
 ovVeins(g,cx,cy,u*1.1,.4*al,'#ffb020')}
/* ===== Kiếm hồn khổng lồ (Định Hải Thần Châm): thay hình Tôn Ngộ Không khổng lồ ===== */
function ovSoul(g,cx,cy,u,al,T){
 g.save();g.globalAlpha=al;
 const bob=Math.sin(T*2.2)*u*.02;
 /* hào quang vàng đỏ quanh kiếm */
 const gl=g.createRadialGradient(cx,cy,0,cx,cy,u*1.15);gl.addColorStop(0,'rgba(255,230,140,.85)');gl.addColorStop(.5,'rgba(255,150,60,.5)');gl.addColorStop(1,'rgba(150,20,10,0)');
 g.fillStyle=gl;g.fillRect(cx-u*1.6,cy-u*1.2,u*3.2,u*2.4);
 /* vòng hào quang xoay */
 g.save();g.translate(cx,cy+bob);g.rotate(T*.5);g.strokeStyle='rgba(255,222,120,.75)';g.lineWidth=Math.max(2,u*.012);g.lineCap='round';
 for(let i=0;i<8;i++){g.beginPath();g.arc(0,0,u*.62,i*.785,i*.785+.45);g.stroke()}
 g.restore();
 /* thanh kiếm hồn thẳng đứng, mũi hướng lên, rất to */
 const len=u*2.1,w=u*.36;
 g.save();g.shadowColor='rgba(255,190,60,.9)';g.shadowBlur=u*.08;
 ovSword(g,cx,cy-u*.98+bob,len,w,0,1);
 g.restore();
 /* sọc sáng chạy dọc thân kiếm */
 const sy=((T*.8)%1);g.globalAlpha=al*.55;g.fillStyle='rgba(255,255,255,.9)';
 g.fillRect(cx-w*.08,cy-u*.98+bob+len*.1+sy*len*.5,w*.16,u*.12);
 g.globalAlpha=al;
 /* mũ Đại Thánh vàng gắn trên chuôi: hai sừng cong */
 g.strokeStyle='#ffc84a';g.lineWidth=u*.016;g.lineCap='round';
 const hy=cy-u*.98+bob+len*.68+len*.045;
 [-1,1].forEach(s=>{g.beginPath();g.moveTo(cx+s*w*.9,hy);g.bezierCurveTo(cx+s*w*1.5,hy-u*.18,cx+s*w*2.1,hy-u*.2,cx+s*w*2.0,hy-u*.42);g.stroke()});
 /* linh hồn bay lên */
 for(let i=0;i<14;i++){
  const ph=(T*.45+i*.137)%1,x=cx+Math.sin(T*1.3+i*1.9)*u*.55,y=cy+u*.9-ph*u*1.9,r=u*(.03+.025*((i*.37)%1)),a=al*(1-ph);
  const sg=g.createRadialGradient(x,y,0,x,y,r*2.5);sg.addColorStop(0,'rgba(255,240,170,'+a+')');sg.addColorStop(1,'rgba(255,190,60,0)');
  g.fillStyle=sg;g.beginPath();g.arc(x,y,r*2.5,0,6.283);g.fill()}
 g.restore();
 ovVeins(g,cx,cy,u*1.1,.35*al,'#ffb020')}
function ovDraw(){
 const g=ov.g;if(!ov.m||!g)return;
 const W=ov.W,H=ov.H,cx=W/2,cy=H/2,u=Math.min(W,H),T=(performance.now()-ov.t0)/1000,k=ov.k,m=ov.m,f2=ov.form==2;
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
 if(m=='A'||m=='B'){
  const bg=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.65);
  if(m=='A'){bg.addColorStop(0,'rgba(255,238,120,.92)');bg.addColorStop(.55,'rgba(246,205,80,.82)');bg.addColorStop(1,'rgba(110,84,52,.8)')}
  else{bg.addColorStop(0,'rgba(255,255,225,.9)');bg.addColorStop(.4,'rgba(255,225,70,.9)');bg.addColorStop(1,'rgba(205,150,40,.85)')}
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(!f2){
   ovTaiji(g,cx,cy,u*.44,T*(m=='A'?.5:1.1),m=='A'?.4:.3);
   ovVortex(g,cx,cy,u*1.0,T*(m=='A'?1.3:2.2),m=='A'?.55:.3);
   ovInk(g,cx,cy,u*.34,u*.05,T*.9)}
  if(m=='A'){if(ov.sl)ovSlash(g,cx,cy,W,H,u,(performance.now()-ov.sl)/1000)}
  else ovRise(g,W,H,T,k);
  ovMask(g,cx,cy,u*.1,u*.2,W,H);
  return}
 if(m=='C1'){
  ovSky(g,W,H,T);
  const e=k*k*(3-2*k),hx=W*(.4+.08*k),hy=H*(1.15-.9*e),L=H*1.3,tx=hx-.12*L,ty=hy+L,w0=u*.05,w1=u*.13;
  const gl=Math.max(0,(k-.55)/.45);
  if(gl>0){const gd=g.createRadialGradient(hx,H*.25,0,hx,H*.25,u*.9);gd.addColorStop(0,'rgba(255,170,50,'+(.7*gl)+')');gd.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gd;g.fillRect(0,0,W,H)}
  const tg=g.createLinearGradient(hx,hy,tx,ty);tg.addColorStop(0,'rgba(255,235,130,.95)');tg.addColorStop(.4,'rgba(255,150,30,.7)');tg.addColorStop(1,'rgba(255,90,10,0)');
  g.fillStyle=tg;g.beginPath();g.moveTo(hx-w0,hy);g.lineTo(hx+w0,hy);g.lineTo(tx+w1,ty);g.lineTo(tx-w1,ty);g.closePath();g.fill();
  g.lineCap='round';g.strokeStyle='rgba(255,200,90,.85)';g.lineWidth=1.6;
  for(let i=0;i<30;i++){const p=Math.random(),sx=hx+(tx-hx)*p*.8+(Math.random()-.5)*w1*2.2*p,sy=hy+(ty-hy)*p*.8;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-.1*18,sy+8+Math.random()*26);g.stroke()}
  for(let i=0;i<24;i++){const a=Math.PI*.5+(Math.random()-.5)*2.6,l=u*(.05+Math.random()*.12);g.beginPath();g.moveTo(hx+Math.cos(a)*u*.04,hy+Math.sin(a)*u*.04);g.lineTo(hx+Math.cos(a)*(u*.04+l),hy+Math.sin(a)*(u*.04+l));g.stroke()}
  const hg=g.createRadialGradient(hx,hy,0,hx,hy,u*.16);hg.addColorStop(0,'rgba(255,248,200,1)');hg.addColorStop(.45,'rgba(255,180,50,.7)');hg.addColorStop(1,'rgba(255,120,20,0)');
  g.fillStyle=hg;g.beginPath();g.arc(hx,hy,u*.16,0,6.283);g.fill();
  return}
 if(m=='C2'){
  ovSky(g,W,H,T);
  const gx=cx,gy=H*.3,gd=g.createRadialGradient(gx,gy,0,gx,gy,u*.85);
  gd.addColorStop(0,'rgba(255,200,80,.95)');gd.addColorStop(.4,'rgba(255,150,40,.7)');gd.addColorStop(1,'rgba(255,110,30,0)');
  g.fillStyle=gd;g.fillRect(0,0,W,H);
  const bw=u*.03*(.8+.4*Math.sin(T*30)),bgd=g.createLinearGradient(0,gy,0,H);bgd.addColorStop(0,'rgba(255,255,220,1)');bgd.addColorStop(.5,'rgba(255,190,50,.95)');bgd.addColorStop(1,'rgba(255,140,30,.9)');
  g.fillStyle=bgd;g.fillRect(gx-bw/2,gy,bw,H-gy);
  g.fillStyle='rgba(255,255,255,.9)';g.fillRect(gx-bw*.18,gy,bw*.36,H-gy);
  if(!f2)for(let i=0;i<6;i++){const a=Math.random()*6.283,l=u*(.5+Math.random()*.9);ovBolt(g,gx+(Math.random()-.5)*20,gy+(Math.random()-.5)*14,gx+Math.cos(a)*l*1.3,gy+Math.sin(a)*l*.9,u*.12,u*.007)}
  if(k<.12){g.fillStyle='rgba(255,255,255,'+(.85*(1-k/.12))+')';g.fillRect(0,0,W,H)}
  return}
 if(m=='D'||m=='D2'){
  const kk=m=='D'?k:Math.min(1,T/1.3),bg=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.7);
  if(f2){bg.addColorStop(0,'rgba(255,150,70,1)');bg.addColorStop(.6,'rgba(225,80,40,1)');bg.addColorStop(1,'rgba(150,30,20,1)')}
  else{bg.addColorStop(0,'rgba(255,235,100,.92)');bg.addColorStop(.6,'rgba(255,190,60,.92)');bg.addColorStop(1,'rgba(255,125,50,.92)')}
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(!f2)ovLat(g,cx,cy,Math.max(W,H)*.75,T*.15,'#fff0a0',.85,(T*(m=='D'?1:3))%1);
  if(m=='D'){
   if(f2)ovSoul(g,cx,cy,u,.95,T);
   else{ovInk(g,cx,cy,u*.3,u*.04,-T*.8);ovInk(g,cx,cy,u*.42,u*.02,T*.6);ovVortex(g,cx,cy,u*.5,T*1.5,.25)}
   ovSword(g,W*.86,-H*.3,H*1.3,W*.16,0,.8);
   const ag=g.createRadialGradient(cx,cy,0,cx,cy,u*.2);
   if(f2){ag.addColorStop(0,'rgba(255,60,200,.7)');ag.addColorStop(1,'rgba(255,60,200,0)')}else{ag.addColorStop(0,'rgba(230,50,70,.75)');ag.addColorStop(1,'rgba(230,50,70,0)')}
   g.fillStyle=ag;g.fillRect(cx-u*.2,cy-u*.2,u*.4,u*.4);
   if(!f2)ovTaiji(g,cx,cy,u*.2,T*.9,.95);
   ovBeam(g,cx,cy,W,H,u*(.02+.015*Math.sin(T*12)),.9);
   if(kk>.9){g.fillStyle='rgba(255,255,255,'+((kk-.9)*8)+')';g.fillRect(0,0,W,H)}
   if(f2)ovMask(g,cx,cy,u*.1,u*.22,W,H);else ovMask(g,cx,cy,u*.035,u*.09,W,H)}
  else{
   if(f2)ovVeins(g,cx,cy,u*1.1,.3,'#ffb020');
   const tg=g.createLinearGradient(0,0,0,H*.75);tg.addColorStop(0,'rgba(255,255,245,'+(.3+.6*Math.min(1,kk*1.6))+')');tg.addColorStop(1,'rgba(255,255,245,0)');
   g.fillStyle=tg;g.fillRect(0,0,W,H);
   if(f2)ovSoul(g,cx,cy,u,Math.max(.12,.9-kk*.9),T);
   g.save();g.translate(cx,H*.86);g.scale(1,.42);
   if(!f2)ovInk(g,0,0,u*.3*(1-.25*kk),u*.05,T);
   const rc=g.createRadialGradient(0,0,0,0,0,u*.16);rc.addColorStop(0,f2?'rgba(255,60,200,.8)':'rgba(230,50,70,.8)');rc.addColorStop(1,'rgba(230,50,70,0)');
   g.fillStyle=rc;g.fillRect(-u*.2,-u*.2,u*.4,u*.4);
   if(!f2)ovTaiji(g,0,0,u*.09,T*2,.9);
   g.restore();
   if(kk<.5){const ks=kk/.5;ovSword(g,cx,H*(.82-1.05*ks),H*.3,W*.02,0,1-.4*ks)}
   const kr=Math.max(0,(kk-.12)/.5);
   if(kr<1)ovSword(g,W*.86,-H*.3-H*1.5*kr*kr,H*1.3,W*.16,0,.8);
   const kf=(kk-.62)/.38;
   if(kf>0){
    const ty=H*.55*kf*kf,fg=g.createRadialGradient(cx,ty,0,cx,ty,u*.5);
    fg.addColorStop(0,'rgba(255,255,230,'+(.9*kf)+')');fg.addColorStop(1,'rgba(255,230,120,0)');
    g.fillStyle=fg;g.fillRect(0,0,W,H);ovSword(g,cx,ty,H*1.3,W*.12,PI,.95)}}
  return}
 if(m=='E'){
  const grow=Math.min(1,T/.45),r=u*(.08+1.5*Math.pow(grow,.55)),al=T<.9?1:Math.max(0,1-(T-.9)/.6),x=cx,y=H*.52;
  if(al>0){
   g.save();g.globalAlpha=al;g.beginPath();g.arc(x,y,r,0,6.283);g.clip();
   g.fillStyle='#ffa726';g.fillRect(0,0,W,H);
   [[.04,.2,.3],[.96,.12,.26],[.08,.85,.28],[.94,.8,.3],[.5,.98,.25]].forEach(b=>{
    const bx=b[0]*W,by=b[1]*H,br=b[2]*Math.max(W,H),bd=g.createRadialGradient(bx,by,0,bx,by,br);
    bd.addColorStop(0,'rgba(235,70,30,.7)');bd.addColorStop(1,'rgba(235,70,30,0)');g.fillStyle=bd;g.fillRect(bx-br,by-br,br*2,br*2)});
   const cg=g.createRadialGradient(x,y,0,x,y,Math.max(W,H)*.55);cg.addColorStop(0,'rgba(255,245,120,.9)');cg.addColorStop(1,'rgba(255,200,50,0)');
   g.fillStyle=cg;g.fillRect(0,0,W,H);
   g.lineCap='round';g.lineJoin='round';
   [[1.8,'rgba(255,140,30,.7)'],[1,'#ffe600']].forEach(([wk,c])=>{
    g.strokeStyle=c;ov.tree.forEach(q=>{g.lineWidth=Math.max(1.5,q[4]*u*wk);g.beginPath();g.moveTo(q[0]*W,q[1]*H);g.lineTo(q[2]*W,q[3]*H);g.stroke()})});
   g.restore()}
  if(T<.18){g.fillStyle='rgba(255,255,255,'+(.9*(1-T/.18))+')';g.fillRect(0,0,W,H)}}}
function shatter(x,y,z,R){
 const m=plane(crackTex(),1,.95);
 add(m,70,(f,t)=>{m.position.set(x,y,z);m.lookAt(cam.position);m.scale.setScalar(R*(.15+Math.min(1,t*6)*.85));m.material.opacity=t>.7?.95*(1-t)/.3:.95});
 const n=LOW?14:34;
 for(let i=0;i<n;i++){
  const g=new THREE.Mesh(G('DHSH',()=>new THREE.CircleGeometry(1,3)),mat(i&1?0x3a1404:ORD,.9)),a=Math.random()*6.283,e=(Math.random()-.5)*1.6,sp=.6+Math.random()*1.4,sz=1+Math.random()*3;
  g.position.set(x,y,z);g.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);
  add(g,60,(f,t)=>{g.position.set(x+Math.cos(a)*Math.cos(e)*sp*t*R*1.4,y+Math.sin(e)*sp*t*R*1.1-t*t*30,z+Math.sin(a)*Math.cos(e)*sp*t*R*1.4);g.scale.setScalar(sz*(1-t*.5));g.rotation.x+=.2;g.material.opacity=.9*(1-t)})}
 const o=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(0x1a0800,.9));
 o.position.set(x,y,z);add(o,50,(f,t)=>{o.scale.setScalar(2+t*R*.5);o.material.opacity=.9*(1-t)})}
function screenShatter(){
 const[W,H]=vdim(),c2=document.createElement('canvas');
 c2.width=W;c2.height=H;
 c2.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:300;pointer-events:none';
 document.body.appendChild(c2);
 const g=c2.getContext('2d'),cx=W/2,cy=H/2,N=16,big=hyp(W,H)/2+20,rr=[0,.07,.18,.34,.56,.82,1.2].map(k=>k*big),an=[];
 for(let i=0;i<N;i++)an.push(i/N*6.283+(Math.random()-.5)*.25);
 const jit=()=>(Math.random()-.5)*big*.03,shards=[];
 for(let j=0;j<rr.length-1;j++)for(let i=0;i<N;i++){
  const a0=an[i],a1=an[(i+1)%N]+(i==N-1?6.283:0),pts=[[rr[j],a0],[rr[j],a1],[rr[j+1],a1],[rr[j+1],a0]].map(([r,a])=>[cx+Math.cos(a)*r+jit(),cy+Math.sin(a)*r+jit()]);
  const mx=pts.reduce((s,q)=>s+q[0],0)/4-cx,my=pts.reduce((s,q)=>s+q[1],0)/4-cy,l=hyp(mx,my)||1;
  shards.push({pts,vx:mx/l*(6+Math.random()*10),vy:my/l*(6+Math.random()*10)+Math.random()*4,vr:(Math.random()-.5)*.12,cx:mx+cx,cy:my+cy,d:j*2})}
 let f=0;
 const step=()=>{
  f++;g.clearRect(0,0,W,H);
  if(f<6){g.fillStyle='rgba(255,200,120,'+(.8-f*.13)+')';g.fillRect(0,0,W,H)}
  const k=Math.max(0,f-16),al=f<40?1:Math.max(0,1-(f-40)/22);
  shards.forEach(s=>{
   const t=Math.max(0,k-s.d),ox=s.vx*t*1.2,oy=s.vy*t*1.2+t*t*.35,sc=1+t*.012;
   g.save();g.translate(s.cx+ox,s.cy+oy);g.rotate(s.vr*t);g.scale(sc,sc);g.translate(-s.cx,-s.cy);
   g.beginPath();s.pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();
   g.fillStyle='rgba(255,150,60,'+(.1*al)+')';g.fill();g.lineWidth=2;g.strokeStyle='rgba(255,235,200,'+(.9*al)+')';g.stroke();g.restore()});
  if(f<62)requestAnimationFrame(step);else c2.remove()};
 requestAnimationFrame(step)}
function boltPath(a,b,col,jit){
 const g=new THREE.Group(),n=9;let px=a[0],py=a[1],pz=a[2];
 for(let i=1;i<=n;i++){
  const k=i/n,nx=i==n?b[0]:a[0]+(b[0]-a[0])*k+(Math.random()-.5)*jit,ny=i==n?b[1]:a[1]+(b[1]-a[1])*k+(Math.random()-.5)*jit,nz=i==n?b[2]:a[2]+(b[2]-a[2])*k+(Math.random()-.5)*jit,dx=nx-px,dy=ny-py,dz=nz-pz,l=Math.sqrt(dx*dx+dy*dy+dz*dz);
  const m=new THREE.Mesh(G('DHB',()=>new THREE.CylinderGeometry(1,1,1,5)),mat(col,.95));
  m.material.depthTest=false;m.renderOrder=1000;
  m.scale.set(.4,l,.4);m.position.set((px+nx)/2,(py+ny)/2,(pz+nz)/2);m.lookAt(nx,ny,nz);m.rotateX(PI/2);g.add(m);
  px=nx;py=ny;pz=nz}
 add(g,9,(f,t)=>{g.children.forEach(c=>{c.material.opacity=.95*(1-t)})})}
function boltFrom(o,col){
 const th=Math.random()*6.283,ph=(Math.random()-.35)*2.4,l=26+Math.random()*28;
 boltPath(o,[o[0]+Math.cos(th)*Math.cos(ph)*l,o[1]+Math.sin(ph)*l,o[2]+Math.sin(th)*Math.cos(ph)*l],col,l*.35)}
function redMark(rad){
 const p=player.position,m=new THREE.Mesh(gcr('m'+rad,rad,1.1,1.1),mat(RED,.95)),psi=Math.random()*6.283;
 m.rotation.order='YXZ';
 add(m,16,(f,t)=>{m.position.set(p.x,p.y+1.4,p.z);m.rotation.set(0,flipY+PI/2,psi+t*1.4);m.material.opacity=.95*(1-t)})}
const cs={a:0,d:16,h:4,ly:2,ta:0,td:16,th:4,tly:2,an:null};
function camInit(){cs.a=cs.ta=camYaw;cs.d=cs.td=Math.min(camDist,18);cs.h=cs.th=3;cs.ly=cs.tly=2;cs.an=null}
function camCut(a,d,h,ly,an){cs.a=cs.ta=a;cs.d=cs.td=d;cs.h=cs.th=h;cs.ly=cs.tly=ly;cs.an=an||null}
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
 say(SK[ST].z.n,1000);FXK('aura',{life:24,col:ORG});
 await wait(14);
 spinOn=true;pose=armH;
 for(let i=0;i<8;i++){
  const[tx,tz]=target(),h=Math.atan2(tx-p.x,tz-p.z),s=i&1?-1:1;
  sweep(h,s,i&1?HOT:ORG);hit(tx,tz,9,dm(Z.sw),.3);shake=Math.max(shake,5);
  for(let f=0;f<7;f++){spinA=h+s*(1-2*f/6);await wait(1)}
  await wait(1)}
 pose=armUp;up(26);FXK('aura',{life:30,col:ORG});flash(ORG);
 for(let f=0;f<28;f++){const[tx,tz]=target();spinA=Math.atan2(tx-p.x,tz-p.z);await wait(1)}
 P.flyH=-6;
 for(let f=0;f<45&&p.y>.9;f++){
  const[tx,tz]=target(),dx=tx-p.x,dz=tz-p.z,l=hyp(dx,dz)||1,s=Math.max(0,l-4)*.3;
  p.x+=dx/l*s;p.z+=dz/l*s;spinA=Math.atan2(dx,dz);
  if(f%3==0)FXK('ghost',{x:p.x,z:p.z,col:ORG,life:14});
  await wait(1)}
 P.flyH=.01;p.y=0;unfly();
 const[tx,tz]=target();
 vcut(tx,tz,ORG,2.4);hit(tx,tz,16,dm(Z.dive),.6);impact(tx,tz,1.2,ORG,Z.land);
 await wait(30)}
async function nhi(){
 const p=player.position;
 say(SK[ST].x.n,1000);FXK('aura',{life:24,col:ORG});
 spinOn=true;pose=armH;
 await wait(14);
 const[a0,b0]=target();spinA=Math.atan2(a0-p.x,b0-p.z);
 vcut(a0,b0,ORG,2.6);hit(a0,b0,14,dm(X.cut),.6);flash(ORG);shake=Math.max(shake,14);
 await wait(20);
 spinOn=false;flipOn=true;flipA=0;flipY=spinA;pose=armUp;up(24);flash(ORG);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(5.2,.1,6,40),mat(RED,.9));
 keep(ring);
 let spd=.25,ticks=0;
 const spin=(n,s0,s1,markEvery,sizes)=>(async()=>{
  for(let f=0;f<n;f++){
   const k=f/n,[tx,tz]=target();spd=s0+(s1-s0)*k;flipA+=spd;flipY=Math.atan2(tx-p.x,tz-p.z);
   ring.position.set(p.x,p.y+1.4,p.z);ring.rotation.set(0,flipY+PI/2,0);ring.scale.setScalar(1+k*.6);
   if(f%markEvery==0)redMark(sizes[f%sizes.length]);
   if(f%6==0&&ticks<36){ticks++;hit(tx,tz,12,dm(X.tick),.2);shake=Math.max(shake,4)}
   await wait(1)}})();
 await spin(150,.25,.7,3,[5,6.5,8]);
 flash(RED);
 await spin(70,.9,1.7,1,[5,6.5,8,6]);
 const[tx,tz]=target();
 screenShatter();shatter(tx,36,tz,LOW?70:100);flash(HOT);shake=Math.max(shake,50);
 hit(tx,tz,70,dm(X.brk),3);
 gring(tx,tz,90,ORG,50);
 endFlip();
 await wait(50);
 await descend()}
function bigRing(){
 const g=new THREE.Group(),mk=(a,b,c,o)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,56),mat(c,o));m.rotation.x=-PI/2;g.add(m);return m};
 mk(8.2,9.8,ORG,.9);mk(10.4,11,ORL,.7);
 const d=new THREE.Mesh(new THREE.CircleGeometry(8.2,48),mat(ORD,.28));d.rotation.x=-PI/2;g.add(d);
 return g}
async function tam(){
 const p=player.position,RS=1.9,R0=17,gy=p.y;
 say(SK[ST].c.n,1000);
 flash(ORG);
 const ring=keep(bigRing()),cols=[ORG,ORL,ORD,ORG],sws=cols.map(c=>{const s=mkSword(.8,[c,HOT]);keep(s.g);return s}),big=mkSword(1,[ORG,HOT]);
 keep(big.g);big.g.visible=false;
 spinOn=true;pose=armH;
 for(let f=0;f<50;f++){
  const k=f/49,e=1-(1-k)*(1-k),[tx,tz]=target();
  ring.position.set(p.x,gy+.15,p.z);ring.scale.setScalar((.05+.95*Math.min(1,f/24))*RS);
  sws.forEach((s,i)=>{const a=i*PI/2+PI/4;s.g.position.set(p.x+Math.cos(a)*R0,gy-4+e*6,p.z+Math.sin(a)*R0);aim(s.g,s.g.position.x,s.g.position.y+10,s.g.position.z)});
  spinA=Math.atan2(tx-p.x,tz-p.z);await wait(1)}
 hidSw=true;pose=armUp;up(22);FXK('aura',{life:30,col:ORG});flash(ORG);
 for(let f=0;f<36;f++){
  const k=f/35,e=k*k,[tx,tz]=target(),h=Math.atan2(tx-p.x,tz-p.z),hx=p.x+Math.sin(h)*1.3,hz=p.z+Math.cos(h)*1.3,hy=p.y+1.8;
  ring.position.set(p.x,gy+.15,p.z);
  sws.forEach((s,i)=>{const a=i*PI/2+PI/4,r=R0*(1-e);s.g.position.set(hx+(p.x+Math.cos(a)*r-hx)*(1-e),hy+(gy+2+(1-e)*4-hy)*(1-e),hz+(p.z+Math.sin(a)*r-hz)*(1-e));aim(s.g,s.g.position.x+Math.sin(h)*10*e,s.g.position.y+10*(1-e),s.g.position.z+Math.cos(h)*10*e)});
  spinA=h;await wait(1)}
 sws.forEach(s=>{s.g.visible=false});
 big.g.visible=true;flash(HOT);shake=Math.max(shake,14);
 for(let f=0;f<24;f++){
  const k=f/23,[tx,tz]=target(),h=Math.atan2(tx-p.x,tz-p.z);
  big.g.scale.setScalar(1+k*1.6);big.g.position.set(p.x+Math.sin(h)*1.3,p.y+1.8,p.z+Math.cos(h)*1.3);aim(big.g,tx,p.y+1.8,tz);
  ring.position.set(p.x,gy+.15,p.z);spinA=h;
  if(f%4==0)gring(p.x,p.z,18,ORL,16,gy+.3);
  await wait(1)}
 const[tx0,tz0]=target(),h0=Math.atan2(tx0-p.x,tz0-p.z),sx=p.x+Math.sin(h0)*1.3,sz=p.z+Math.cos(h0)*1.3,sy=p.y+1.8;
 for(let f=0;f<18;f++){
  const k=(f+1)/18,x=sx+(tx0-sx)*k,z=sz+(tz0-sz)*k,y=sy+(.5-sy)*k;
  big.g.position.set(x,y,z);aim(big.g,tx0,.5,tz0);
  for(let i=0;i<3;i++)trail(x-(tx0-sx)/18*i*2,y-(.5-sy)/18*i*2,z-(tz0-sz)/18*i*2,i?ORL:HOT,1.4);
  spinA=h0;shake=Math.max(shake,5);await wait(1)}
 big.g.visible=false;
 const bx=sx-tx0,by=sy-.5,bz=sz-tz0;
 vcut(tx0,tz0,ORG,3);hit(tx0,tz0,18,dm(C.cut),.6);
 impact(tx0,tz0,2.2,ORG,C.blast,false);
 const hd=Math.atan2(bx,bz),tl=Math.atan2(hyp(bx,bz),by);
 slant(tx0,tz0,hd,tl,16,230,ORG,HOT,56);slant(tx0,tz0,hd,tl,26,230,ORD,ORL,70);
 window.vfx.orb(tx0,tz0,40,ORG,HOT);
 shake=Math.max(shake,46);
 await wait(48);
 await descend()}
function buildClouds(){
 const g=new THREE.Group(),items=[],n=LOW?10:18;
 for(let i=0;i<n;i++){
  const m=new THREE.Mesh(G('S16',()=>new THREE.SphereGeometry(1,16,12)),mat(0xc4c4cc,.82)),a=Math.random()*6.283,r=i<6?Math.random()*10:Math.random()*42,s=i<6?18+Math.random()*8:8+Math.random()*8;
  m.material.depthTest=false;m.renderOrder=500;
  m.scale.set(s,s*.28,s);m.position.set(Math.cos(a)*r,50+Math.random()*3,Math.sin(a)*r);g.add(m);items.push({m,a})}
 return{g,items}}
function buildBack(){
 const g=new THREE.Group(),bag=plane(baguaOrange(),70,.85),tj=plane(texTaiji,16,.95),vor=plane(vortexTex(),48,.8),rings=[];
 tj.position.z=.1;vor.position.z=.08;g.add(bag,vor,tj);
 [[14,15,4.2],[19,20.2,3.4],[25,26.4,4.8],[31,32.6,3.6]].forEach(([a,b,len],i)=>{
  const m=new THREE.Mesh(new THREE.RingGeometry(a,b,64,1,0,len),mat(i&1?ORL:ORG,.9));
  m.position.z=.05;g.add(m);rings.push({m,sp:(i&1?-1:1)*(.012+i*.006)})});
 const nL=LOW?8:16;
 for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.RingGeometry(38,39,LOW?24:48),mat(i&1?ORL:GLD,.7));m.position.z=-i*9-4;g.add(m)}
 for(let i=0;i<nL;i++){const a=i/nL*6.283,b=new THREE.Mesh(G('DHLN',()=>new THREE.BoxGeometry(.6,.6,56)),mat(GLD,.6));b.position.set(Math.cos(a)*38,Math.sin(a)*38,-26);g.add(b)}
 return{g,bag,tj,vor,rings}}
async function than(){
 const p=player.position,dark=new THREE.Color(0x4a4a52),form=P.form,clouds=buildClouds(),sw=mkSword(3.6,[ORG,HOT]),back=form==1?buildBack():null,BG=form==2?0xc2401e:YEL;
 let pierced=false,swY=-48,bx=0,bz=0;
 const anc={x:0,y:0,z:0};
 say('Định Hải Kiếm Pháp — Đệ Tam Thức Cấm Kị',1800);
 await wait(24);
 P.cut=P.cutMax=640;camInit();camFn=camRender;
 const[tx,tz]=target(),h0=Math.atan2(tx-p.x,tz-p.z);
 bx=p.x-Math.sin(h0)*10;bz=p.z-Math.cos(h0)*10;
 clouds.g.position.set(bx,0,bz);
 const tick=()=>{
  if(back){back.g.position.set(p.x-Math.sin(h0)*14,p.y+2,p.z-Math.cos(h0)*14);back.g.rotation.y=h0;back.bag.rotation.z+=.008;back.tj.rotation.z-=.02;back.vor.rotation.z-=.03;back.rings.forEach(r=>{r.m.rotation.z+=r.sp})}
  if(pierced)clouds.items.forEach(it=>{it.m.position.x+=Math.cos(it.a)*.08;it.m.position.z+=Math.sin(it.a)*.08;it.m.material.color.lerp(dark,.03)})};
 const go=async(n,fn)=>{for(let f=0;f<n;f++){ov.f=f;ov.k=f/Math.max(1,n-1);fn(f,n,f/Math.max(1,n-1));tick();await wait(1)}};
 keep(clouds.g);keep(sw.g);if(back){keep(back.g);back.g.visible=false}
 cover={m:plane(covTex(),1,0),op:0};cover.m.material.depthTest=false;cover.m.renderOrder=600;keep(cover.m);
 sw.g.visible=false;clouds.g.visible=false;
 spinOn=true;pose=armH;
 fmK=1.7;
 camCut(h0,7.5,2.4,2);
 ovOn('A');
 await go(14,()=>{spinA=h0});
 vcut(tx,tz,RED,3);vcut(tx,tz,ORG,2.4);hit(tx,tz,16,dm(F.cut),.6);flash(RED);shake=Math.max(shake,18);
 ov.sl=performance.now();
 await go(36,()=>{});
 pose=armUp;up(30);flash(HOT);
 camCut(h0,4.4,1.8,2.2);tint(YEL);FXK('aura',{life:40,col:GLD});
 ovOn('B');
 await go(40,()=>{});
 fmK=1;
 clouds.g.visible=true;
 isolate([sw.g,clouds.g,cover.m,back?back.g:null],GRY);
 aim(sw.g,bx,100,bz);
 anc.x=bx;anc.z=bz;camCut(h0+1.2,34,-16,8,anc);
 ovOn('C1');
 await go(100,(f,n,k)=>{
  const e=k*k*(3-2*k);swY=-48+e*88;
  sw.g.position.set(bx,swY,bz);anc.y=swY+14;
  if(f%2==0&&!pierced)trail(bx,swY-4,bz,f&2?ORL:HOT,2.4);
  if(!pierced&&swY>7){pierced=true;flash(HOT);shake=Math.max(shake,34);gring(bx,bz,130,HOT,40,50);gring(bx,bz,90,ORG,52,50)}
  if(pierced&&form==1&&f%2==0){boltFrom([bx,50,bz],f&2?HOT:ORL);boltFrom([bx,50,bz],ORG)}
  cover.op=.96*Math.max(0,Math.min(1,(k-.25)/.2));
  spinA=h0});
 ovOn('C2');
 await go(form==2?50:90,(f,n,k)=>{
  cover.op=.96-.4*Math.min(1,f/20);
  if(form==1&&f%2==0){boltFrom([bx,50,bz],HOT);boltFrom([bx,50,bz],ORL);boltFrom([bx,50,bz],ORG)}
  if(f%(form==2?2:4)==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2),.2);shake=Math.max(shake,10)}
  if(f%12==0)flash(ORL)});
 scene.remove(cover.m);cover=null;
 /* Sau khi kiếm xuyên thủng: bỏ cảnh 2D, quay 3D chính diện người chơi, phi kiếm nhỏ trước rồi kiếm to */
 ovOff();
 unhide();tint(BG);
 vortexOff=true;
 clouds.items.forEach(it=>{it.m.material.depthTest=true;it.m.renderOrder=0});
 if(back)back.g.visible=true;
 const[ax,az]=target(),fa=h0+.45;
 camCut(fa,form==2?13:10,3,2.2);
 flash(HOT);
 FXK('aura',{life:80,col:form==2?0xff3cc8:RED});
 const th=mkSword(1,[ORG,HOT]),thS=form==2?2.8:1.6;keep(th.g);
 const hx=p.x+Math.sin(h0)*1.3,hy=p.y+2.4,hz=p.z+Math.cos(h0)*1.3;
 th.g.scale.setScalar(.01);
 /* kiếm nhỏ hiện ra trước mặt người chơi */
 await go(30,(f,n,k)=>{
  if(f%10==0)flash(ORG);
  th.g.scale.setScalar(thS*(.1+.9*Math.min(1,k*1.6)));
  th.g.position.set(hx,hy+Math.sin(f*.3)*.12,hz);aim(th.g,ax,hy,az);
  if(f%6==0)gring(p.x,p.z,12,ORL,14,p.y+.3);
  shake=Math.max(shake,4);spinA=h0});
 cap('Định Hải Thần Trảm',1400);
 /* phi kiếm nhỏ */
 await go(20,(f,n,k)=>{
  const x=hx+(ax-hx)*k,z=hz+(az-hz)*k,y=hy+(1-hy)*k*k;
  th.g.position.set(x,y,z);aim(th.g,ax,1,az);spinA=h0;
  for(let i=0;i<4;i++)trail(x-(ax-hx)/20*i*.6,y,z-(az-hz)/20*i*.6,i&1?ORL:HOT,2);
  if(f%4==0)gring(x,z,14,ORG,14,y);
  shake=Math.max(shake,6)});
 th.g.visible=false;
 impact(ax,az,1.6,ORG,F.thr,false);
 await go(20,()=>{});
 /* kiếm to phi sau, vụ nổ phá vỡ như cũ */
 if(back)back.g.visible=false;
 const[dx,dz]=target();
 anc.x=dx;anc.y=0;anc.z=dz;camCut(h0+.8,48,22,22,anc);
 sw.g.visible=true;
 const px0=sw.g.position.x,py0=sw.g.position.y,pz0=sw.g.position.z;
 await go(24,(f,n,k)=>{
  const e=k*k*(3-2*k),a=e*PI,x=px0+(dx-px0)*e,y=py0+(100-py0)*e,z=pz0+(dz-pz0)*e;
  sw.g.position.set(x,y,z);aim(sw.g,x,y+Math.cos(a)*20,z+Math.sin(a)*20);
  shake=Math.max(shake,4)});
 await go(14,(f,n,k)=>{
  const e=k*k,by=100-(100-11.6*3.6)*e;
  sw.g.position.set(dx,by,dz);aim(sw.g,dx,-50,dz)});
 ovOn('E');
 screenShatter();shatter(dx,30,dz,110);
 impact(dx,dz,3.4,ORG,F.drop*.5,false);
 flash(HOT);shake=Math.max(shake,60);
 await go(14,()=>{});
 column(dx,dz,18,240,HOT,ORG,60);column(dx,dz,30,240,ORG,ORD,72);
 window.vfx.pillar(dx,dz,30,200,ORG,HOT);window.vfx.orb(dx,dz,80,ORG,HOT);
 hit(dx,dz,80,dm(F.drop*.5),4);
 flash(HOT);shake=Math.max(shake,60);
 await go(60,(f,n,k)=>{
  clouds.items.forEach(it=>{it.m.material.opacity=.82*(1-k)})});
 figS=4.6;vortexOff=false;camFn=null;P.cut=0;
 await descend()}
function endFlip(){if(flipOn){flipOn=false;player.rotation.order='XYZ';player.rotation.x=0;pb.position.set(0,0,0)}}
function cleanup(){
 cover=null;spinOn=false;pose=null;hidSw=false;fmK=1;
 ovOff();
 endFlip();
 if(camFn){camFn=null;P.cut=0}
 vortexOff=false;figS=4.6;cs.an=null;
 unhide();
 junk.splice(0).forEach(o=>{scene.remove(o);freeObj(o)});
 if(fly){unfly();P.fly=Math.max(P.fly,25)}}
async function exec(fn){
 P.busy++;P.lk++;
 try{await fn()}catch(e){console.error(e)}
 finally{cleanup();P.busy--;P.lk--}}
function endArmy(ex){
 const a=army;if(!a)return;army=null;
 if(ex&&a.n>0){stunV(a.x,a.z,140,STUN);foe(a.n*1e8*VQM*MKM,a.x,a.z,140);FXK('boom',{x:a.x,z:a.z,r:24,col:ORG});FXK('boom',{x:a.x,z:a.z,r:18,col:ORD});flash(ORG);shake=Math.max(shake,18)}
 scene.remove(a.pts);a.geo.dispose();a.pts.material.dispose();
 a.figs.forEach(f=>{scene.remove(f);freeObj(f)})}
const stunV=(x,z,r,sec)=>{enemies.forEach(e=>{if(hyp(e.m.position.x-x,e.m.position.z-z)<r)stunFoe(e,sec)})};
function addStars(e){const g=new THREE.Group();for(let i=0;i<4;i++)g.add(new THREE.Mesh(G('DHSTR',()=>new THREE.SphereGeometry(.14,8,6)),new THREE.MeshBasicMaterial({color:0xffe14d})));g.position.y=2.9;e.m.add(g);e.stk=g}
function stunFoe(e,sec){if(e.hp<=0)return;if(!e.dummy){e.dummy=1;e.sk=1;e.wind=0}if(!e.stars&&!e.stk)addStars(e);e.stunT=Math.max(e.stunT||0,sec)}
const foe=(d,x,z,r)=>{enemies.forEach(e=>{if(e.hp>0&&hyp(e.m.position.x-x,e.m.position.z-z)<r){e.hp-=d;e.hit=8}})};
function monkeys(){
 endArmy();
 const[tx,tz]=target(),n=10000,ox=new Float32Array(n),oz=new Float32Array(n),ph=new Float32Array(n),pos=new Float32Array(n*3),cols=new Float32Array(n*3);
 for(let i=0;i<n;i++){cols.set(i%2?[1,.62,.2]:[.85,.45,.1],i*3);const r=Math.sqrt(Math.random())*22,a=Math.random()*6.283;ox[i]=Math.cos(a)*r;oz[i]=Math.sin(a)*r;ph[i]=Math.random()*6.283}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({vertexColors:true,size:1.2,transparent:true,opacity:.9,depthWrite:false}));pts.frustumCulled=false;scene.add(pts);
 const figs=[];
 for(let i=0;i<(LOW?8:18);i++){
  const f=roblox({skin:0xc98a3c,shirt:0xe0a040,pants:0x8a4a14});f.scale.setScalar(1.8);
  const tl=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.9),mb(0x8a4a14,1));tl.position.set(0,.8,-.5);tl.rotation.x=.6;f.add(tl);
  scene.add(f);figs.push(f)}
 army={x:tx,z:tz,n,n0:LOW?3000:n,t:0,ox,oz,ph,pos,geo,pts,figs};
 FXK('hole',{x:tx,z:tz,r:6,col:ORG});flash(ORG)}
function armyStep(dt,T){
 const a=army;if(!a)return;
 a.t+=dt;
 if(!(P.sty==ST&&P.form==2)){endArmy();return}
 let b=null,bd=1e9;
 enemies.forEach(e=>{if(e.hp>0){const d=hyp(e.m.position.x-a.x,e.m.position.z-a.z);if(d<bd){bd=d;b=e}}});
 const q=player.position,tx=b?b.m.position.x:q.x+8,tz=b?b.m.position.z:q.z+8,d=hyp(tx-a.x,tz-a.z);
 if(d>(b?9:2)){const s=Math.min(d,16*dt);a.x+=(tx-a.x)/d*s;a.z+=(tz-a.z)/d*s}
 if(b){stunV(a.x,a.z,90,STUN);foe(a.n*1e6*VQM*2*MKM*dt,a.x,a.z,90)}
 for(let i=0;i<a.n0;i++){const j=i*3;a.pos[j]=a.x+a.ox[i]+Math.sin(T*3+a.ph[i])*.6;a.pos[j+1]=.5+Math.abs(Math.sin(T*6+a.ph[i]))*.8;a.pos[j+2]=a.z+a.oz[i]+Math.cos(T*3+a.ph[i])*.6}
 a.geo.attributes.position.needsUpdate=true;a.geo.setDrawRange(0,a.n0);
 a.figs.forEach((f2,i)=>{const an=i*.349+T*.5,w=Math.sin(T*10+i);f2.position.set(a.x+Math.cos(an)*(6+i%3*4),0,a.z+Math.sin(an)*(6+i%3*4));f2.rotation.y=Math.atan2(tx-f2.position.x,tz-f2.position.z);const u=f2.userData;u.lL.rotation.x=w*.7;u.lR.rotation.x=-w*.7;u.aL.rotation.x=u.aR.rotation.x=-1.4+w*.3})}
function reflect(){
 if(!(P.dhAbs>0))return toast('Chưa hấp thụ sát thương (bật Y rồi chịu đòn)');
 const d=P.dhAbs*1e25,p=player.position;P.dhAbs=0;
 FXK('boom',{x:p.x,z:p.z,r:30,col:ORG});FXK('boom',{x:p.x,z:p.z,r:20,col:HOT});
 gring(p.x,p.z,60,ORG,40);gring(p.x,p.z,90,HOT,50);
 flash(ORG);shake=Math.max(shake,20);
 hit(p.x,p.z,40,d,3);say('Ngộ Không Phản Kích!',1000)}
const baseRun=run;
run=function(sp,k0){
 const k=sp&&sp.sp;
 if(k=='dh1')return exec(nhat);
 if(k=='dh2')return exec(nhi);
 if(k=='dh3')return exec(tam);
 if(k=='dhf')return exec(than);
 if(k=='dhT'){monkeys();say(sp.n,1400);return Promise.resolve()}
 return baseRun(sp,k0)};
const baseCast=cast;
cast=function(k){
 if(P.sty==ST&&k==='G')return;
 return baseCast(k)};
const baseBuff=buff;
buff=function(k){
 if(P.sty!=ST)return baseBuff(k);
 k=String(k).toUpperCase();
 if(k=='R')return cast('g');
 if(P.form!=2)return toast('Cần bật Định Hải Thần Châm (R)');
 if(k=='T'){if(army){endArmy(true);return}return cast('t')}
 if(k=='Y'){P.dhY=P.dhY?0:1;say('Ngộ Không Phản Kích — '+(P.dhY?'BẬT':'TẮT'),1200);if(P.dhY)flash(ORG);return}
 if(k=='U')return reflect()};
const baseHurt=hurt;
hurt=function(d){
 if(P.sty==ST&&P.dhY>0&&!(P.inv>0)&&!(P.lk>0)){P.dhAbs=(P.dhAbs||0)+d;return}
 return baseHurt(d)};
const baseSync=syncRT;
syncRT=function(){const a=P.ap;baseSync();if(P.sty==ST&&P.form==2)P.ap=a};
const baseLaw=lawMenu;
lawMenu=function(){
 if(P.sty!=ST)return baseLaw();
 if(castBusy())return;
 if(P.form!=2)return toast('Cần bật Định Hải Thần Châm (R)');
 P.ap=P.ap?0:1;say('Định Hải Trấn Áp — '+(P.ap?'BẬT':'TẮT'),1400);if(P.ap)flash(ORG)};
const baseMk=mk;
mk=function(k,o){
 if(k==='beam'&&P.sty==ST&&P.ap>0&&o)o=Object.assign({},o,{col:ORG});
 return baseMk(k,o)};
const baseBuild=buildBtns;
buildBtns=function(){
 baseBuild();
 if(P.sty!=ST)return;
 if(bt.G){bt.G.remove();delete bt.G}
 const bot=$('btns'),first=bot.firstChild;
 [['R','Thần Châm','rR'],['T','Vạn Hầu','rT'],['Y','Ngộ Không','rY'],['U','Phản Hồi','rU']].forEach(([l,n,c])=>{
  const b=document.createElement('button');
  b.innerHTML='<b>'+l+'</b><i>'+n+'</i>';b.className='rt '+c;
  b.addEventListener('pointerdown',e=>{e.preventDefault();buff(l)});
  bot.insertBefore(b,first);bt[l]=b});
 if(bt.M2)bt.M2.innerHTML='<b>M2</b><i>Trấn Áp</i>';
 placeCols()};
const mb=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o});
function buildHat(o){
 const g=new THREE.Group();
 const bx=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mb(c,o));m.position.set(x,y,z);g.add(m);return m};
 bx(.56,.14,.56,GLD,0,1.96,0);
 const cr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.28,.36,8),mb(GLD,o));cr.position.set(0,2.2,0);g.add(cr);
 const bl=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),mb(HOT,o));bl.position.set(0,2.45,0);g.add(bl);
 [-1,1].forEach(s=>{
  const m=new THREE.Mesh(new THREE.TorusGeometry(.5,.035,6,20,PI*.85),mb(GLD,o));
  m.material.side=THREE.DoubleSide;m.position.set(s*.7,2.3,-.05);m.rotation.z=s>0?PI*.15:0;g.add(m)});
 return g}
function buildCape(o){
 const piv=new THREE.Group(),bx=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mb(c,o));m.position.set(x,y,z);piv.add(m)};
 piv.position.set(0,1.45,-.2);
 bx(.95,1.35,.05,0xf2b91c,0,-.68,-.04);bx(.95,.12,.06,0xfff1c4,0,-1.3,-.045);bx(.95,.1,.06,0xfff1c4,0,-.06,-.045);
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
let glowTx=null;
const glowTex=()=>glowTx||(glowTx=tex((g,r)=>{const gd=g.createRadialGradient(0,0,0,0,0,r);gd.addColorStop(0,'rgba(255,250,200,1)');gd.addColorStop(.45,'rgba(255,214,80,.75)');gd.addColorStop(1,'rgba(255,190,40,0)');g.fillStyle=gd;g.beginPath();g.arc(0,0,r,0,7);g.fill()},256));
const fm=new THREE.Group(),fmBag=plane(glowTex(),15,.8),fmVor=plane(vortexTex(),11,.92),fmTj=plane(texTaiji,5,.95);
fmVor.position.z=.05;fmTj.position.z=.1;fm.add(fmBag,fmVor,fmTj);
const yAura=new THREE.Mesh(G('S14',()=>new THREE.SphereGeometry(1,14,10)),mat(ORG,.28));
yAura.scale.setScalar(2.2);
const gAura=new THREE.Mesh(G('S14',()=>new THREE.SphereGeometry(1,14,10)),mat(GLD,.2));
gAura.scale.setScalar(2.6);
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
 if(f1){fm.scale.setScalar(fmK);fm.position.set(pp.x-Math.sin(yaw)*2.6,pp.y+3.8,pp.z-Math.cos(yaw)*2.6);fm.rotation.y=yaw;fmBag.rotation.z=T*.4;fmVor.rotation.z=-T*1.3;fmTj.rotation.z=T*.8}
 sh(fig,on2);
 if(on2){const k=figS/4.6;fig.scale.setScalar(figS);fig.position.set(pp.x-Math.sin(yaw)*7*k,pp.y+Math.sin(T*2)*.4,pp.z-Math.cos(yaw)*7*k);fig.rotation.y=yaw;fig.userData.cape.rotation.x=.15+Math.sin(T*3)*.08}
 sh(gAura,on1);
 if(gAura.parent)gAura.position.set(pp.x,pp.y+1.2,pp.z);
 sh(yAura,P.sty==ST&&P.dhY>0);
 if(yAura.parent)yAura.position.set(pp.x,pp.y+1.2,pp.z);
 if(!on2){P.dhY=0;P.dhAbs=0;if(P.sty==ST&&P.ap>0)P.ap=0}}
const baseLook=swordLook;
swordLook=function(){
 baseLook();
 const on2=P.sty==ST&&P.form==2;
 if(on2||hidSw){PA.sb.visible=PA.sg.visible=false;SWH.visible=false}
 staff.visible=on2&&!hidSw};
const rd=ren.render.bind(ren);
ren.render=function(s,c){
 try{
  const T=performance.now()/1000,dt=Math.min(.05,Math.max(0,T-lastT));lastT=T;
  if(spinOn)player.rotation.y=spinA;
  if(flipOn){player.rotation.order='YXZ';player.rotation.set(flipA,flipY,0);pb.position.set(0,1.1*(Math.cos(flipA)-1),-1.1*Math.sin(flipA))}
  if(pose)pose();
  syncForm();
  if(!paused){
   armyStep(dt,T);
   if(P.sty==ST&&P.form==2&&P.ap>0){const k=Math.floor(T*4);if(k!==apK){apK=k;enemies.forEach(e=>{if(e.hp>0){e.hp-=1e50;e.hit=8}})}}
   if(bt.R&&P.sty==ST){bt.R.classList.toggle('on',P.form==2);if(bt.Y)bt.Y.classList.toggle('on',P.dhY>0);if(bt.M2)bt.M2.classList.toggle('on',P.ap>0)}}
  if(camFn)camFn(c);
  coverStep(c);
  ovDraw();
 }catch(e){console.error(e)}
 return rd(s,c)};
})();
