'use strict';
(function(){
const ST=3,INK=0x16161c,PAPER=0xffffff,B=1e9,rnd=Math.random,hyp=Math.hypot;
const Z_SPIN=450*B,Z_FIN=300*B,X_A=250*B,X_B=500*B,X_FIN=500*B,C_SLASH=600*B,C_FIN=400*B,V_MERGE=300*B,V_SLASH=400*B,V_BOOM=800*B,N_TAP=2000*B,N_SPIN=2500*B,N_FIN=5000*B;
const SPIN_R=3.4,HOLD=30,CHARGE=240,CLONE_GAP=8,CLONE_BACK=14,CLONE_R=2,CLONE_SHOULDER=6.9,C_PAUSE=36;
const XV_HOLD=1.25,XV_A=150*B,XV_B=500*B,XV_SLASH=700*B,XV_BOOM=[400*B,500*B,600*B],XV_CHARGE=45,XV_SPIN=360,XV_RAISE=60;
SK[ST].z={n:'Đệ Nhất Thức (1)',cd:360,sta:25,cdk:'t1',sp:'tcz',tot:Z_SPIN+Z_FIN};
SK[ST].x={n:'Đệ Nhất Thức (2)',cd:420,sta:35,cdk:'t1',sp:'tcx',tot:X_A+X_B+X_FIN};
SK[ST].c={n:'Đệ Nhị Thức: Thái Cực Lộng Vân Thủ',cd:420,sta:30,sp:'tcc',tot:C_SLASH+C_FIN};
SK[ST].v={n:'Đệ Tam Thức: Âm Dương Cửu Cung Trảm',cd:420,sta:30,sp:'tcv',tot:V_MERGE+V_SLASH+V_BOOM};
SK[ST].n={n:'Đệ Tứ Thức: Âm Dương Bát Quái Trảm',cd:300,sta:20,need:'dom4',sp:'tcn',tot:N_SPIN+N_FIN};
NOTE[ST].z='Niệm 4 câu chú, xoay kiếm liên tục bằng hai tay trên mặt đất rồi chém một nhát. Hình Thái Cực hiện sau lưng và dưới chân suốt chiêu cho đến khi chiêu kết thúc. Tổng 750 tỷ sát thương gốc.';
NOTE[ST].x='Niệm tới Bát Quái Định Càn Khôn thì hình bát quái to gấp đôi, dừng 0,4 giây chuẩn bị cầm kiếm, sau đó cầm kiếm xoay mạnh và nhanh hơn rồi Thái Cực Bát Quái Trảm chém một nhát cực mạnh. Hình Thái Cực hiện sau lưng và dưới chân suốt chiêu cho đến khi chiêu kết thúc. Tổng 1250 tỷ sát thương gốc. Giữ X 1,25 giây (thanh tích luỹ hiện trên hàng chiêu) để dùng biến thể: Thái Cực khổng lồ hiện sau lưng và dưới chân suốt chiêu, Thái Cực nhỏ luôn ở sau lưng bạn và từng phân thân; lần lượt 2, 4, 8 phân thân xoay kiếm quanh bạn, rồi bạn giơ kiếm dọc thẳng lên trời, phân thân xoay nhanh hơn kèm chém đen suốt 6 giây (500 tỷ), khựng lại gồng, Thái Cực Bát Quái Trảm (700 tỷ) và kết thúc bằng cutscene 3 vụ nổ liên tiếp: nổ trắng 400 tỷ, nổ tròn cam 500 tỷ, nổ thẳng dọc 600 tỷ. Tổng 3150 tỷ sát thương gốc; bấm nhả sớm thì dùng bản thường.';
NOTE[ST].c='Chém loạn xạ siêu nhanh, dừng 0,6 giây rồi đánh một đòn khá mạnh. Bất tử ~1.2 giây. Tổng 1000 tỷ sát thương gốc.';
NOTE[ST].v='Hình Thái Cực khổng lồ gấp đôi dưới chân, 10 phân thân lần lượt hợp nhất rồi chém tạo vụ nổ âm dương. Tổng 1500 tỷ sát thương gốc.';
NOTE[ST].n='Cần Vô Địch Chi Cảnh đang bật. Bấm nhẹ: 1 nhát chém 2000 tỷ. Giữ hơn 0,5 giây: phân thân khổng lồ nửa âm nửa dương (một nửa trắng, một nửa đen) hiện sau lưng, xoay kiếm liên tục như Đệ Nhất Thức (tổng 2500 tỷ khi giữ đủ 4 giây); nhả phím thì phân thân biến mất và chém 5000 tỷ.';
let pose=null,hide=false,nTouch=false,nPid=-1;
const live=new Set();
{const rd=ren.render.bind(ren);ren.render=function(s,c){try{if(hide){PA.sb.visible=false;PA.sg.visible=false;SWH.visible=false}if(pose)pose();live.forEach(u=>u())}catch(e){}return rd(s,c)}}
const drop=g=>{scene.remove(g);freeObj(g)};
const deco=[],tNow=()=>performance.now()/1000;
const pinned=(m,place)=>{const u=()=>place(m);live.add(u);scene.add(m);u();return()=>{live.delete(u);drop(m)}};
const adorn=(m,place)=>{deco.push(pinned(m,place))};
const clearDeco=()=>deco.splice(0).forEach(f=>f());
const behindAt=(o,x,y,z,sp)=>{o.position.set(x,y,z);o.lookAt(cam.position);o.rotateZ(tNow()*sp)};
const taijiFloor=(size,op)=>{const m=plane(texTaiji,size,op);m.rotation.x=-Math.PI/2;adorn(m,o=>{const p=player.position;o.position.set(p.x,p.y+.12,p.z);o.rotation.z=-tNow()*.5})};
const taijiBack=(size,op,back,up)=>{const m=plane(texTaiji,size,op);adorn(m,o=>{const p=player.position;behindAt(o,p.x-Math.sin(yaw)*back,p.y+up,p.z-Math.cos(yaw)*back,.6)})};
const mkSword=(col,sc)=>{const g=new THREE.Group(),b=new THREE.Mesh(G('TCSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(col,.95)),gd=new THREE.Mesh(G('TCSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(PURP,.95));b.position.z=3.6;gd.position.z=.2;g.add(b,gd);g.scale.setScalar(sc);scene.add(g);return g};
function ringT(r){
 const g=new THREE.Group(),arcs=[];
 [[r,4.6,PAPER,.16],[r*.72,3.6,INK,.13],[r*1.25,2.8,PURP,.1]].forEach(([rr,arc,c,w],i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(rr,w,6,36,arc),mat(c,.85));m.rotation.z=i*2.1;g.add(m);arcs.push(m)});
 scene.add(g);return{g,arcs}}
const orbit=(sw,cx,cy,cz,fx,fz,r,th)=>{const rx=fz,rz=-fx,c=Math.cos(th),s=Math.sin(th),px=cx+rx*r*c,py=cy+r*s,pz=cz+rz*r*c;sw.position.set(px,py,pz);sw.lookAt(px-rx*s,py+c,pz-rz*s)};
const spinPose=k=>()=>{const t=performance.now()/1000*12*k;PA.aL.rotation.set(1.9,0,.25);PA.aR.rotation.set(-2.2+Math.sin(t)*.45,0,Math.cos(t)*.6)};
const readyPose=()=>{PA.aR.rotation.set(-1.5,0,-.25);PA.aL.rotation.set(-1.5,0,.25)};
const flatDisc=(x,z,t,size,life,spin)=>{const m=plane(t,1,.9);m.rotation.x=-Math.PI/2;m.position.set(x,.3,z);add(m,life,(f,k)=>{m.scale.setScalar(6+k*size);m.rotation.z+=spin;m.material.opacity=.9*(1-k)});return m};
const finalSlash=(tx,tz,d,r,sh)=>{FXK('slash',{x:tx,z:tz,r,col:PAPER});FXK('slash',{x:tx,z:tz,r:r*.7,col:INK});FXK('boom',{x:tx,z:tz,r:r*.9,col:PURP});flash(PAPER);shake=Math.max(shake,sh);hit(tx,tz,r,d*3,3)};
async function spin(frames,rate,total,every,tick,col){
 const p=player.position,R=ringT(SPIN_R),sw=mkSword(PAPER,.45),n=Math.ceil(frames/every),per=total/n;
 hide=true;pose=spinPose(rate);
 try{
  for(let f=0;f<frames;f++){
   const[ex,ez]=target(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l,cx=p.x+fx*SPIN_R,cy=p.y+1.9,cz=p.z+fz*SPIN_R;
   R.g.position.set(cx,cy,cz);R.g.rotation.y=Math.atan2(fx,fz);
   R.arcs.forEach((m,i)=>{m.rotation.z+=(i&1?-1:1)*.42*rate});
   orbit(sw,cx,cy,cz,fx,fz,SPIN_R,f*.55*rate);
   if(tick)tick(f);
   if(f%every==0){hit(ex,ez,12,per*3,.3);FXK('slash',{x:ex,z:ez,r:6,col:col??((f/every)&1?PAPER:INK)});shake=Math.max(shake,3)}
   await wait(1)}
 }finally{hide=false;pose=null;drop(R.g);drop(sw)}}
async function runZ(){
 const L=['Thái Cực Sinh Lưỡng Nghi','Lưỡng Nghi Sinh Tứ Tượng','Tứ Tượng Sinh Bát Quái','Bát Quái Định Càn Khôn'];
 clones(3,PURP);taijiFloor(14,.8);taijiBack(9,.85,3.5,3.8);
 await spin(L.length*24+60,1,Z_SPIN,4,f=>{if(f%24==0&&f/24<L.length)say(L[f/24],700)});
 const[tx,tz]=target();
 finalSlash(tx,tz,Z_FIN,14,16);
 await wait(16)}
async function runX(){
 const L=['Thái Cực Sinh Lưỡng Nghi','Lưỡng Nghi Sinh Tứ Tượng','Tứ Tượng Sinh Bát Quái'];
 clones(3,PURP);FXK('bagua',{r:8,life:100,col:PURP});taijiFloor(14,.8);taijiBack(9,.85,3.5,3.8);
 await spin(L.length*24,1,X_A,4,f=>{if(f%24==0)say(L[f/24],700)});
 say('Bát Quái Định Càn Khôn',900);FXK('ring',{r:10,life:24,col:PAPER});
 FXK('bagua',{r:16,life:150,col:PURP});FXK('back',{tex:texBagua,size:18,life:150});
 pose=readyPose;await wait(24);pose=null;
 say('Càn Khôn Hình Hóa Kiếm',900);flash(PURP);
 await spin(90,2,X_B,3);
 say('Thái Cực Bát Quái Trảm',1200);
 const[tx,tz]=target();
 finalSlash(tx,tz,X_FIN,20,30);FXK('boom',{x:tx,z:tz,r:26,col:INK});FXK('ring',{r:26,life:30,col:PAPER});
 await wait(20)}
const rn=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const CINE_F=85;
function cLines(g,W,H,f,col,n,inner){
 g.save();g.strokeStyle=col;g.lineWidth=Math.max(1,H*.004);
 for(let i=0;i<n;i++){
  const a=rn(i)*6.283,r0=H*(inner+rn(i+9)*.2),r1=r0+H*(.3+rn(i+5)*.6)*(.6+.4*Math.sin(f*.5+i));
  g.globalAlpha=.25+rn(i+3)*.5;g.beginPath();g.moveTo(W/2+Math.cos(a)*r0,H/2+Math.sin(a)*r0);g.lineTo(W/2+Math.cos(a)*r1,H/2+Math.sin(a)*r1);g.stroke()}
 g.restore()}
function cF(g,W,H,f){
 g.save();
 if(f<12){g.fillStyle='#fff';g.fillRect(0,0,W,H);cLines(g,W,H,f,'#000',60,.05);g.restore();return}
 g.globalAlpha=f>66?Math.max(0,1-(f-66)/18):1;
 g.fillStyle='#1c0600';g.fillRect(0,0,W,H);
 if(f<40){
  const r=H*.8*Math.min(1,(f-11)/18),gr=g.createRadialGradient(W/2,H/2,0,W/2,H/2,r);
  gr.addColorStop(0,'#fffbe0');gr.addColorStop(.4,'#ffd23a');gr.addColorStop(.85,'#ff7a12');gr.addColorStop(1,'#a01400');
  g.fillStyle=gr;g.beginPath();g.arc(W/2,H/2,r,0,7);g.fill()}
 else{
  const w=W*.55*Math.min(1,(f-39)/10)*(1+.06*Math.sin(f*1.7)),gr=g.createLinearGradient(W/2-w/2,0,W/2+w/2,0);
  gr.addColorStop(0,'rgba(160,20,0,0)');gr.addColorStop(.2,'#ff7a12');gr.addColorStop(.38,'#ffd23a');gr.addColorStop(.5,'#fffbe0');gr.addColorStop(.62,'#ffd23a');gr.addColorStop(.8,'#ff7a12');gr.addColorStop(1,'rgba(160,20,0,0)');
  g.fillStyle=gr;g.fillRect(W/2-w/2,0,w,H);
  g.fillStyle='#ff9a1f';g.beginPath();g.ellipse(W/2,H,w*.7,H*.12,0,0,7);g.fill()}
 if(f<18){g.globalAlpha=(18-f)/6;g.fillStyle='#fff';g.fillRect(0,0,W,H)}
 g.restore()}
async function cine2d(onFrame){
 const c=document.createElement('canvas'),W=Math.round(VW()*.5),H=Math.round(VH()*.5);
 c.width=W;c.height=H;
 Object.assign(c.style,{position:'fixed',left:'0',top:'0',width:'100%',height:'100%',zIndex:'120',pointerEvents:'none'});
 document.body.appendChild(c);
 const g=c.getContext('2d');
 try{for(let f=0;f<CINE_F;f++){g.clearRect(0,0,W,H);cF(g,W,H,f);onFrame(f);await wait(1)}}
 finally{c.remove()}}
const blastColumn=(x,z)=>{const m=new THREE.Mesh(G('CYP',()=>new THREE.CylinderGeometry(1,1,1,20,1,true)),mat(0xff8a1e,.7));m.scale.set(9,140,9);m.position.set(x,70,z);add(m,34,(f,t)=>{m.scale.x=m.scale.z=9+t*16;m.material.opacity=.7*(1-t)})};
const mkSpinners=(n,rr,off)=>{
 const p=player.position;
 return Array.from({length:n},(_,j)=>{
  const a=j/n*6.283+off,g=roblox({mat:mat(j&1?INK:PAPER,.6),sword:1.2}),u=g.userData,back=plane(texTaiji,2.6,.9);
  u.sb.visible=false;u.sg.visible=false;
  g.position.set(p.x+Math.cos(a)*rr,p.y,p.z+Math.sin(a)*rr);g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));scene.add(g);
  const rm=pinned(back,o=>{const q=g.position;behindAt(o,q.x+Math.cos(a)*1.3,q.y+2.2,q.z+Math.sin(a)*1.3,.6)});
  return{g,u,a,rm,ring:ringT(2.4),blade:mkSword(PAPER,.45)}})};
const stepSpinners=(arr,f,rate)=>arr.forEach((s,j)=>{
 const t=performance.now()/1000*12*rate,fx=-Math.cos(s.a),fz=-Math.sin(s.a),q=s.g.position,cx=q.x+fx*2.4,cy=q.y+1.9,cz=q.z+fz*2.4;
 s.u.aL.rotation.set(1.9,0,.25);s.u.aR.rotation.set(-2.2+Math.sin(t+j)*.45,0,Math.cos(t+j)*.6);
 s.ring.g.position.set(cx,cy,cz);s.ring.g.rotation.y=Math.atan2(fx,fz);
 s.ring.arcs.forEach((m,i)=>{m.rotation.z+=(i&1?-1:1)*.42*rate});
 orbit(s.blade,cx,cy,cz,fx,fz,2.4,f*.55*rate+j)});
const dropSpinners=arr=>arr.splice(0).forEach(s=>{s.rm();drop(s.g);drop(s.ring.g);drop(s.blade)});
async function runXv(){
 const L=['Thái Cực Sinh Lưỡng Nghi','Lưỡng Nghi Sinh Tứ Tượng','Tứ Tượng Sinh Bát Quái'],SP=[];
 try{
  taijiFloor(44,.85);taijiBack(22,.55,5,6);taijiBack(3,.9,1.5,2.2);
  for(let i=0;i<L.length;i++){
   dropSpinners(SP);SP.push(...mkSpinners(2<<i,8+i*2.5,i));
   say(L[i],700);flash(i&1?INK:PAPER);FXK('ring',{r:12+i*6,life:26,col:PAPER});
   await spin(40,1+i*.4,XV_A,4,f=>stepSpinners(SP,f,1+i*.4))}
  say('Bát Quái Định Càn Khôn',900);flash(PAPER);FXK('bagua',{r:20,life:150,col:PURP});
  const up=mkSword(PAPER,.7),pp=player.position;
  up.rotation.x=-Math.PI/2;hide=true;pose=()=>{PA.aR.rotation.set(-3.1,0,0);PA.aL.rotation.set(-3.1,0,0)};
  try{for(let f=0;f<XV_RAISE;f++){up.position.set(pp.x,pp.y+2+Math.min(1,f/20)*1.8,pp.z);stepSpinners(SP,f,1);await wait(1)}}
  finally{hide=false;pose=null;drop(up)}
  await spin(XV_SPIN,4,XV_B,6,f=>{
   stepSpinners(SP,f,4);
   if(f%4==0){const[ex,ez]=target(),a=rnd()*6.283,d=rnd()*6;FXK('slash',{x:ex+Math.cos(a)*d,z:ez+Math.sin(a)*d,r:5+rnd()*5,col:INK})}},INK);
  say('Càn Khôn Hình Hóa Kiếm',900);pose=readyPose;FXK('ring',{r:14,life:XV_CHARGE,col:INK});
  for(let f=0;f<XV_CHARGE;f++){if(f%15==0){FXK('ring',{r:10-f/6,life:14,col:f%30?INK:PURP});shake=Math.max(shake,2+f/8)}await wait(1)}
  pose=null;say('Thái Cực Bát Quái Trảm',1200);
  const[sx,sz]=target();
  finalSlash(sx,sz,XV_SLASH,24,36);FXK('slash',{x:sx,z:sz,r:30,col:INK});
  await wait(18);
  dropSpinners(SP);
  await cine2d(f=>{
   if(f==0){const[tx,tz]=target();FXK('boom',{x:tx,z:tz,r:30,col:PAPER});flash(PAPER);hit(tx,tz,34,XV_BOOM[0]*3,5);shake=Math.max(shake,30)}
   if(f==12){const[tx,tz]=target();FXK('boom',{x:tx,z:tz,r:36,col:0xff8a1e});FXK('ring',{r:34,life:30,col:INK});hit(tx,tz,34,XV_BOOM[1]*3,5);shake=Math.max(shake,44)}
   if(f==40){const[tx,tz]=target();flash(GOLD);blastColumn(tx,tz);hit(tx,tz,34,XV_BOOM[2]*3,5);shake=Math.max(shake,50)}});
  await wait(10)
 }finally{dropSpinners(SP)}}
async function runC(sp){
 P.inv=Math.max(P.inv,70);say(sp.n,1000);
 const FR=72,per=C_SLASH/FR;
 pose=()=>{const t=performance.now()/1000;PA.aR.rotation.set(-2.6+Math.sin(t*45)*1.4,0,Math.sin(t*37)*.5);PA.aL.rotation.set(-1.2+Math.cos(t*41)*.8,0,0)};
 try{
  for(let f=0;f<FR;f++){
   const[ex,ez]=target(),a=rnd()*6.283,d=rnd()*7;
   FXK('slash',{x:ex+Math.cos(a)*d,z:ez+Math.sin(a)*d,r:3+rnd()*5,col:f&1?PAPER:INK});
   hit(ex,ez,12,per*3,.1);
   if(f%6==0)shake=Math.max(shake,3);
   await wait(1)}
 }finally{pose=null}
 await wait(C_PAUSE);
 const[tx,tz]=target();
 finalSlash(tx,tz,C_FIN,16,20);FXK('ring',{r:20,life:30,col:INK});
 await wait(14)}
async function runV(sp){
 const p=player.position,cs=[];
 say(sp.n,1200);FXK('floor',{tex:texTaiji,size:20,life:160});
 try{
  for(let i=0;i<10;i++){
   const g=roblox({mat:mat(i&1?INK:PAPER,.6),sword:1.2}),a=i/10*6.283;
   g.userData.aR.rotation.x=-1.9;g.position.set(p.x+Math.cos(a)*10,p.y,p.z+Math.sin(a)*10);g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));scene.add(g);cs.push(g)}
  flash(PURP);await wait(28);
  for(let i=0;i<cs.length;i++){
   const g=cs[i],sx=g.position.x,sz=g.position.z,[ex,ez]=target();
   for(let f=0;f<8;f++){const k=(f+1)/8;g.position.set(sx+(p.x-sx)*k,p.y,sz+(p.z-sz)*k);await wait(1)}
   drop(g);cs[i]=null;
   FXK('ring',{r:5+i,life:14,col:i&1?INK:PAPER});hit(ex,ez,12,V_MERGE/10*3,.2);shake=Math.max(shake,3+i*.6)}
  flash(PAPER);
  const[tx,tz]=target();
  finalSlash(tx,tz,V_SLASH,16,20);
  await wait(10);
  FXK('boom',{x:tx,z:tz,r:60,col:PAPER});FXK('boom',{x:tx,z:tz,r:44,col:INK});FXK('ring',{r:70,life:40,col:PAPER});FXK('ring',{r:50,life:40,col:INK});
  flatDisc(tx,tz,texTaiji,260,50,.1);flatDisc(tx,tz,texBagua,200,44,-.1);
  flash(GOLD);shake=Math.max(shake,36);
  hit(tx,tz,40,V_BOOM*3,5);
  await wait(30)
 }finally{cs.forEach(g=>{if(g)drop(g)})}}
const bar=document.createElement('div'),fill=document.createElement('i');
Object.assign(bar.style,{position:'fixed',display:'none',left:'50%',transform:'translateX(-50%)',width:'160px',height:'14px',background:'rgba(0,0,0,.6)',border:'1px solid #fff',borderRadius:'4px',zIndex:'250',pointerEvents:'none',overflow:'hidden'});
Object.assign(fill.style,{position:'absolute',left:'0',top:'0',height:'100%',width:'0%',background:'linear-gradient(90deg,#fff,#555,#fff)',opacity:'.75'});
bar.appendChild(fill);document.body.appendChild(bar);
const barShow=k=>{bar.style.bottom=($('btns').offsetHeight+60)+'px';bar.style.display='block';fill.style.width=(k*100).toFixed(1)+'%'};
const barHide=()=>{bar.style.display='none';fill.style.width='0%'};
const nHeld=()=>!!keys.KeyN||nTouch;
const nRelease=e=>{if(e.pointerId===nPid){nPid=-1;nTouch=false}};
addEventListener('pointerup',nRelease);addEventListener('pointercancel',nRelease);
const halve=(o,mw,mb)=>{
 const v=new THREE.Vector3(),parts=[];
 o.updateMatrixWorld(true);
 o.traverse(m=>{if(m.isMesh)parts.push(m)});
 parts.forEach(m=>{
  m.getWorldPosition(v);
  if(Math.abs(v.x)>.05){m.material=v.x<0?mw:mb;return}
  const gp=m.geometry.parameters;
  if(!gp||!gp.width){m.material=mw;return}
  const w=gp.width/2,g=new THREE.BoxGeometry(w,gp.height,gp.depth),r=new THREE.Mesh(g,mb);
  m.geometry=g;m.material=mw;m.position.x-=w/2;
  r.position.copy(m.position);r.position.x+=w;m.parent.add(r)})};
async function runN(sp){
 let clone=null,ring=null,blade=null;
 try{
  await wait(2);
  let f=0;
  while(f<HOLD&&nHeld()){f++;await wait(1)}
  if(!nHeld()){
   say(sp.n,900);await wait(14);
   const[ax,az]=target();strike('slash',ax,az,N_TAP*3,9,PURP);
   return}
  say('Tích Luỹ Tinh Tuý Thái Cực Kiếm Pháp',1100);
  const mw=mat(PAPER,.75),mb=mat(INK,.75),pp=player.position,n=Math.ceil(CHARGE/CLONE_GAP),per=N_SPIN/n,R=SPIN_R*CLONE_R;
  clone=roblox({mat:mw,sword:1.5});
  halve(clone,mw,mb);
  clone.scale.setScalar(4.8);scene.add(clone);
  ring=ringT(R);blade=mkSword(PAPER,.45*CLONE_R);
  const u=clone.userData;
  u.sb.visible=false;u.sg.visible=false;
  let c=0;
  while(c<CHARGE&&nHeld()){
   c++;
   const[cx,cz]=target(),fx=Math.sin(yaw),fz=Math.cos(yaw),bx=pp.x-fx*CLONE_BACK,bz=pp.z-fz*CLONE_BACK,rx=bx+fx*R,rz=bz+fz*R,ry=pp.y+CLONE_SHOULDER,t=performance.now()/1000*12;
   clone.position.set(bx,pp.y,bz);clone.rotation.y=yaw;
   u.aL.rotation.set(1.9,0,.25);u.aR.rotation.set(-2.2+Math.sin(t)*.45,0,Math.cos(t)*.6);
   ring.g.position.set(rx,ry,rz);ring.g.rotation.y=Math.atan2(fx,fz);
   ring.arcs.forEach((m,i)=>{m.rotation.z+=(i&1?-1:1)*.42});
   orbit(blade,rx,ry,rz,fx,fz,R,c*.55);
   if(c%CLONE_GAP==0){FXK('slash',{x:cx,z:cz,r:7,col:(c/CLONE_GAP)&1?PAPER:INK});hit(cx,cz,12,per*3,.2)}
   barShow(c/CHARGE);
   await wait(1)}
  barHide();drop(clone);clone=null;drop(ring.g);ring=null;drop(blade);blade=null;
  const[tx,tz]=target();
  say('Âm Dương Bát Quái Trảm!',1200);
  finalSlash(tx,tz,N_FIN,24,32);FXK('boom',{x:tx,z:tz,r:30,col:INK});FXK('ring',{r:30,life:30,col:PAPER});
  await wait(20)
 }finally{barHide();if(clone)drop(clone);if(ring)drop(ring.g);if(blade)drop(blade)}}
const HANDLERS={tcz:runZ,tcx:runX,tcc:runC,tcv:runV,tcn:runN};
async function exec(h,sp){P.busy++;P.lk++;try{await h(sp)}catch(e){console.error(e)}finally{clearDeco();pose=null;hide=false;P.busy--;P.lk--}}
const baseRun=run;
let xvGo=false;
run=function(sp,k0){const h=sp&&sp.sp&&HANDLERS[sp.sp];if(!h)return baseRun(sp,k0);if(xvGo&&h===runX){xvGo=false;return exec(runXv,sp)}return exec(h,sp)};
let xv=null,xvKey=false,xvPid=-1,xvLast=performance.now();
const xvEnd=()=>{xv=null;barHide()};
const xvReady=()=>{const x=SK[ST].x;return P.sty==ST&&!paused&&P.hp>0&&!P.busy&&!P.lk&&!P.block&&!(P.dom5>0)&&!(P.cd[ST+x.cdk]>0)&&(P.nost>0||P.st>=x.sta*costMul().st)};
const baseCast=cast;
cast=function(k){
 if(String(k).toLowerCase()=='x'&&!xv&&xvReady()){xv={t:0,pid:xvKey?null:xvPid};xvKey=false;return}
 xvKey=false;
 return baseCast(k)};
const xvRelease=()=>{if(!xv)return;xvEnd();baseCast('X')};
addEventListener('keydown',e=>{if(e.code=='KeyX'&&!e.repeat)xvKey=true},true);
addEventListener('pointerdown',e=>{xvPid=e.pointerId},true);
addEventListener('keyup',e=>{if(e.code=='KeyX'&&xv&&xv.pid===null)xvRelease()});
addEventListener('pointerup',e=>{if(xv&&xv.pid!==null&&e.pointerId===xv.pid)xvRelease()});
addEventListener('pointercancel',e=>{if(xv&&xv.pid!==null&&e.pointerId===xv.pid)xvRelease()});
addEventListener('blur',()=>{if(xv&&xv.pid===null)xvEnd()});
const launchXv=()=>{xvGo=true;baseCast('X');xvGo=false};
(function xvTick(){
 requestAnimationFrame(xvTick);
 const n=performance.now(),dt=Math.min(.05,(n-xvLast)/1000);xvLast=n;
 if(!xv)return;
 if(paused||P.hp<=0||P.busy>0||P.lk>0)return xvEnd();
 xv.t+=dt;
 if(xv.t>.25)barShow(Math.min(1,xv.t/XV_HOLD));
 if(xv.t>=XV_HOLD){xvEnd();launchXv()}})();
const baseBuild=buildBtns;
buildBtns=function(){baseBuild();const b=bt.N;if(b)b.addEventListener('pointerdown',e=>{nPid=e.pointerId;nTouch=true})};
buildBtns();
})();
