'use strict';
(function(){
const ST=3,INK=0x16161c,PAPER=0xffffff,B=1e9,rnd=Math.random,hyp=Math.hypot;
const Z_SPIN=450*B,Z_FIN=300*B,X_A=250*B,X_B=500*B,X_FIN=500*B,C_SLASH=600*B,C_FIN=400*B,V_MERGE=300*B,V_SLASH=400*B,V_BOOM=800*B,N_TAP=2000*B,N_SPIN=2500*B,N_FIN=5000*B;
const SPIN_R=3.4,HOLD=30,CHARGE=240,CLONE_GAP=8,CLONE_BACK=14,CLONE_R=2,CLONE_SHOULDER=6.9,C_PAUSE=36;
SK[ST].z={n:'Đệ Nhất Thức (1)',cd:360,sta:25,cdk:'t1',sp:'tcz',tot:Z_SPIN+Z_FIN};
SK[ST].x={n:'Đệ Nhất Thức (2)',cd:420,sta:35,cdk:'t1',sp:'tcx',tot:X_A+X_B+X_FIN};
SK[ST].c={n:'Đệ Nhị Thức: Thái Cực Lộng Vân Thủ',cd:420,sta:30,sp:'tcc',tot:C_SLASH+C_FIN};
SK[ST].v={n:'Đệ Tam Thức: Âm Dương Cửu Cung Trảm',cd:420,sta:30,sp:'tcv',tot:V_MERGE+V_SLASH+V_BOOM};
SK[ST].n={n:'Đệ Tứ Thức: Âm Dương Bát Quái Trảm',cd:300,sta:20,need:'dom4',sp:'tcn',tot:N_SPIN+N_FIN};
NOTE[ST].z='Niệm 4 câu chú, xoay kiếm liên tục bằng hai tay trên mặt đất rồi chém một nhát. Tổng 750 tỷ sát thương gốc.';
NOTE[ST].x='Niệm tới Bát Quái Định Càn Khôn thì hình bát quái to gấp đôi, dừng 0,4 giây chuẩn bị cầm kiếm, sau đó cầm kiếm xoay mạnh và nhanh hơn rồi Thái Cực Bát Quái Trảm chém một nhát cực mạnh. Tổng 1250 tỷ sát thương gốc.';
NOTE[ST].c='Chém loạn xạ siêu nhanh, dừng 0,6 giây rồi đánh một đòn khá mạnh. Bất tử ~1.2 giây. Tổng 1000 tỷ sát thương gốc.';
NOTE[ST].v='Hình Thái Cực khổng lồ gấp đôi dưới chân, 10 phân thân lần lượt hợp nhất rồi chém tạo vụ nổ âm dương. Tổng 1500 tỷ sát thương gốc.';
NOTE[ST].n='Cần Vô Địch Chi Cảnh đang bật. Bấm nhẹ: 1 nhát chém 2000 tỷ. Giữ hơn 0,5 giây: phân thân khổng lồ nửa âm nửa dương (một nửa trắng, một nửa đen) hiện sau lưng, xoay kiếm liên tục như Đệ Nhất Thức (tổng 2500 tỷ khi giữ đủ 4 giây); nhả phím thì phân thân biến mất và chém 5000 tỷ.';
let pose=null,hide=false,nTouch=false,nPid=-1;
{const rd=ren.render.bind(ren);ren.render=function(s,c){try{if(hide){PA.sb.visible=false;PA.sg.visible=false;SWH.visible=false}if(pose)pose()}catch(e){}return rd(s,c)}}
const drop=g=>{scene.remove(g);freeObj(g)};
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
async function spin(frames,rate,total,every,tick){
 const p=player.position,R=ringT(SPIN_R),sw=mkSword(PAPER,.45),n=Math.ceil(frames/every),per=total/n;
 hide=true;pose=spinPose(rate);
 try{
  for(let f=0;f<frames;f++){
   const[ex,ez]=target(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1,fx=dx/l,fz=dz/l,cx=p.x+fx*SPIN_R,cy=p.y+1.9,cz=p.z+fz*SPIN_R;
   R.g.position.set(cx,cy,cz);R.g.rotation.y=Math.atan2(fx,fz);
   R.arcs.forEach((m,i)=>{m.rotation.z+=(i&1?-1:1)*.42*rate});
   orbit(sw,cx,cy,cz,fx,fz,SPIN_R,f*.55*rate);
   if(tick)tick(f);
   if(f%every==0){hit(ex,ez,12,per*3,.3);FXK('slash',{x:ex,z:ez,r:6,col:(f/every)&1?PAPER:INK});shake=Math.max(shake,3)}
   await wait(1)}
 }finally{hide=false;pose=null;drop(R.g);drop(sw)}}
async function runZ(){
 const L=['Thái Cực Sinh Lưỡng Nghi','Lưỡng Nghi Sinh Tứ Tượng','Tứ Tượng Sinh Bát Quái','Bát Quái Định Càn Khôn'];
 clones(3,PURP);FXK('back',{tex:texBagua,size:9,life:100});
 await spin(L.length*24+60,1,Z_SPIN,4,f=>{if(f%24==0&&f/24<L.length)say(L[f/24],700)});
 const[tx,tz]=target();
 finalSlash(tx,tz,Z_FIN,14,16);
 await wait(16)}
async function runX(){
 const L=['Thái Cực Sinh Lưỡng Nghi','Lưỡng Nghi Sinh Tứ Tượng','Tứ Tượng Sinh Bát Quái'];
 clones(3,PURP);FXK('bagua',{r:8,life:100,col:PURP});FXK('back',{tex:texBagua,size:9,life:100});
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
async function exec(h,sp){P.busy++;P.lk++;try{await h(sp)}catch(e){console.error(e)}finally{pose=null;hide=false;P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){const h=sp&&sp.sp&&HANDLERS[sp.sp];if(!h)return baseRun(sp,k0);return exec(h,sp)};
const baseBuild=buildBtns;
buildBtns=function(){baseBuild();const b=bt.N;if(b)b.addEventListener('pointerdown',e=>{nPid=e.pointerId;nTouch=true})};
buildBtns();
})();
