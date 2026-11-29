'use strict';
/* Cutscene kết liễu Xi Vưu Dạng 2: Chung Chương (bấm N, có 4s để bấm N lần nữa) -> Nhất Vương Tài Quyết Lục -> bấm Chúng Sinh Bình Giới Điệu (X).
   Có camera điện ảnh riêng: cảnh rộng nhìn ngang, chính diện nhân vật, chính diện quái, bám theo cú đâm.
   Kết thúc gọi ptXv.end() -> bossWin (phuongtuoc.js) để nhận thưởng. */
(function(){
const WHT=0xfff4d0,GLD=0xffd646,BLK=0x111111,hyp=Math.hypot,PI=Math.PI;
const drop=g=>{scene.remove(g);freeObj(g)};
const mkSword=(col,sc)=>{const g=new THREE.Group(),b=new THREE.Mesh(G('PTSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(col,.95)),gd=new THREE.Mesh(G('PTSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(GLD,.95));b.position.z=3.6;gd.position.z=.2;g.add(b,gd);g.scale.setScalar(sc);scene.add(g);return g};
function boom(x,z,r,col){FXK('boom',{x,z,r,col});FXK('ring',{r:r*1.4,life:40,col:WHT});flash(col);shake=Math.max(shake,Math.min(60,r/2))}

let pose=null,hid=false,face=null,shot=null,t0=0;
const cut=fn=>{shot=fn;t0=performance.now()};
const st=()=>(performance.now()-t0)/1000;
const setCam=(x,y,z,lx,ly,lz)=>{cam.up.set(0,1,0);cam.position.set(x,Math.max(.6,y),z);cam.lookAt(lx,ly,lz);skyM.position.copy(cam.position)};
{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{
  if(face)player.rotation.y=Math.atan2(face.x-player.position.x,face.z-player.position.z);
  if(hid){PA.sb.visible=false;PA.sg.visible=false}
  if(pose)pose();
  if(shot)shot()
 }catch(e){}
 return rd(s,c)}}

function bars(on){
 let b=document.getElementById('ptCine');
 if(!b){b=document.createElement('div');b.id='ptCine';b.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:60;pointer-events:none;display:none;box-shadow:inset 0 14vh 0 0 #000,inset 0 -14vh 0 0 #000';document.body.appendChild(b)}
 b.style.display=on?'block':'none'}

async function cine(){
 const e=ptXv.begin();if(!e)return;
 const bp=e.m.position,p=player.position;
 const live=()=>[bp.x,bp.z];
 const th=()=>Math.atan2(bp.x-p.x,bp.z-p.z);
 const mid=()=>[(bp.x+p.x)/2,(bp.z+p.z)/2];
 const toward=(d,k)=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;p.x+=(ex-dx/l*d-p.x)*k;p.z+=(ez-dz/l*d-p.z)*k};
 const dir=()=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l]};
 /* Camera: cảnh rộng nhìn ngang (trái/phải), chính diện nhân vật, thấp góc nhân vật, chính diện quái */
 const wide=(R,h,sp)=>()=>{const[mx,mz]=mid(),a=th()+PI/2+st()*sp;setCam(mx+Math.sin(a)*R,h,mz+Math.cos(a)*R,mx,4,mz)};
 const pFront=(R,h,d)=>()=>{const a=th()+.5,r=R-st()*d;setCam(p.x+Math.sin(a)*r,p.y+h,p.z+Math.cos(a)*r,p.x,p.y+1.6,p.z)};
 const pLow=()=>{const a=th()+.9;setCam(p.x+Math.sin(a)*4.5,p.y+.5,p.z+Math.cos(a)*4.5,p.x,p.y+2.6,p.z)};
 const bFront=(R,h,d)=>()=>{const a=th()+.4,r=R-st()*d;setCam(bp.x-Math.sin(a)*r,h,bp.z-Math.cos(a)*r,bp.x,7,bp.z)};
 let sw=null;
 try{
  bars(true);face=bp;
  /* 1. Tiến lại gần Xi Vưu rồi hạ xuống đất (P.flyH=0, không đặt âm để không rơi xuyên đất) */
  cut(wide(36,16,.12));
  P.flyH=14;
  for(let f=0;f<36;f++){toward(30,.12);await wait(1)}
  P.flyH=0;
  for(let f=0;f<70&&p.y>.4;f++){toward(26,.12);await wait(1)}
  p.y=0;
  /* 2. Thủ thế chuẩn bị rút kiếm — chính diện nhân vật */
  cut(pFront(7,1.8,.5));
  pose=()=>{pb.rotation.x=.18;PA.aR.rotation.set(-.55,0,-.3);PA.aL.rotation.set(-.3,0,.25)};
  for(let f=0;f<84;f++){if(f%24==0)FXK('ring',{r:8+f/4,life:30,col:f%48?WHT:GLD});shake=Math.max(shake,1.5);await wait(1)}
  /* 3. Rút kiếm — góc thấp */
  cut(pLow);
  sw=mkSword(WHT,.3);hid=true;
  pose=()=>{pb.rotation.x=.05;PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-.4,0,.3)};
  flash(WHT);FXK('sky',{col:0xffffff});FXK('ring',{r:34,life:40,col:WHT});shake=Math.max(shake,14);
  for(let f=0;f<24;f++){
   const[fx,fz]=dir(),k=Math.min(1,(f+1)/20);sw.scale.setScalar(.3+k*1.1);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*.8,p.y+30,p.z+fz*.8);await wait(1)}
  /* 4. Xi Vưu Dạng 2 hiện hình sợ hãi — chính diện quái */
  ptXv.fear(true);
  cut(bFront(17,6,.9));
  for(let f=0;f<100;f++){
   if(f==56)cut(wide(24,6,.18));
   const[fx,fz]=dir(),[ex,ez]=live(),k=Math.min(1,f/30);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*(.8+k*20),p.y+1.9-k*1.5,p.z+fz*(.8+k*20));
   if(f%16==0){FXK('boom',{x:ex,z:ez,r:7,col:BLK});shake=Math.max(shake,5)}
   await wait(1)}
  /* 5. Lao tới chém siêu mạnh — nhìn ngang */
  cut(wide(22,4,.1));
  pose=()=>{pb.rotation.x=.2;PA.aR.rotation.set(-1.5,0,-.2);PA.aL.rotation.set(-1.5,0,.2)};
  for(let f=0;f<16;f++){
   toward(5,.35);const[fx,fz]=dir();
   sw.position.set(p.x+fx*.9,p.y+1.5,p.z+fz*.9);sw.lookAt(p.x+fx*10,p.y+1.2-(f/16)*2,p.z+fz*10);
   if(f%2==0)FXK('slash',{x:p.x,z:p.z,r:12,col:f&2?BLK:WHT});await wait(1)}
  {const[ex,ez]=live();
   FXK('slash',{x:ex,z:ez,r:46,col:WHT});FXK('slash',{x:ex,z:ez,r:34,col:BLK});
   boom(ex,ez,80,WHT);FXK('boom',{x:ex,z:ez,r:50,col:BLK});FXK('sky',{col:0xffffff});shake=Math.max(shake,34)}
  ptXv.kill();
  cut(bFront(15,5,.5));
  await wait(78);
  /* 6. Ôm kiếm bay lên rồi đâm xuống, gây nổ */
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

async function exec(){P.busy++;P.lk++;try{await cine()}catch(err){console.error(err)}finally{P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){
 if(sp&&sp.sp=='pt8'&&window.ptXv&&ptXv.stage()===2)return exec();
 return baseRun(sp,k0)};
})();
