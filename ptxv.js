'use strict';
/* Cutscene kết liễu Xi Vưu Dạng 2: Chung Chương (giữ N 4s) -> Nhất Vương Tài Quyết Lục -> bấm Chúng Sinh Bình Giới Điệu (X).
   Rút kiếm -> Xi Vưu sợ hãi -> chém chết -> ôm kiếm đâm xuống gây nổ -> nhận thưởng (ptXv.end -> bossWin trong phuongtuoc.js). */
(function(){
const WHT=0xfff4d0,GLD=0xffd646,BLK=0x111111,hyp=Math.hypot;
const drop=g=>{scene.remove(g);freeObj(g)};
const mkSword=(col,sc)=>{const g=new THREE.Group(),b=new THREE.Mesh(G('PTSB',()=>new THREE.BoxGeometry(.5,.15,7)),mat(col,.95)),gd=new THREE.Mesh(G('PTSG',()=>new THREE.BoxGeometry(2,.22,.3)),mat(GLD,.95));b.position.z=3.6;gd.position.z=.2;g.add(b,gd);g.scale.setScalar(sc);scene.add(g);return g};
function boom(x,z,r,col){FXK('boom',{x,z,r,col});FXK('ring',{r:r*1.4,life:40,col:WHT});flash(col);shake=Math.max(shake,Math.min(60,r/2))}

let pose=null,hid=false,face=null;
{const rd=ren.render.bind(ren);ren.render=function(s,c){
 try{
  if(face)player.rotation.y=Math.atan2(face.x-player.position.x,face.z-player.position.z);
  if(hid){PA.sb.visible=false;PA.sg.visible=false}
  if(pose)pose()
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
 const toward=(d,k)=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;p.x+=(ex-dx/l*d-p.x)*k;p.z+=(ez-dz/l*d-p.z)*k};
 const dir=()=>{const[ex,ez]=live(),dx=ex-p.x,dz=ez-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l]};
 let sw=null;
 try{
  bars(true);face=bp;
  say('Nhất Vương Tài Quyết Lục — Chúng Sinh Bình Giới Điệu',2400);
  /* 1. Tiến lại gần Xi Vưu rồi hạ xuống đất */
  P.flyH=34;
  for(let f=0;f<36;f++){toward(30,.12);await wait(1)}
  P.flyH=-8;
  for(let f=0;f<60&&p.y>.3;f++){toward(26,.12);await wait(1)}
  /* 2. Thủ thế chuẩn bị rút kiếm */
  say('Nhân vật hạ thấp người, tay đặt lên chuôi kiếm...',2600);
  pose=()=>{pb.rotation.x=.18;PA.aR.rotation.set(-.55,0,-.3);PA.aL.rotation.set(-.3,0,.25)};
  for(let f=0;f<84;f++){if(f%24==0)FXK('ring',{r:8+f/4,life:30,col:f%48?WHT:GLD});shake=Math.max(shake,1.5);await wait(1)}
  /* 3. Rút kiếm */
  say('RÚT KIẾM!',1400);
  sw=mkSword(WHT,.3);hid=true;
  pose=()=>{pb.rotation.x=.05;PA.aR.rotation.set(-2.7,0,-.3);PA.aL.rotation.set(-.4,0,.3)};
  flash(WHT);FXK('sky',{col:0xffffff});FXK('ring',{r:34,life:40,col:WHT});shake=Math.max(shake,14);
  for(let f=0;f<20;f++){
   const[fx,fz]=dir(),k=(f+1)/20;sw.scale.setScalar(.3+k*1.1);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*.8,p.y+30,p.z+fz*.8);await wait(1)}
  /* 4. Xi Vưu Dạng 2 hiện hình sợ hãi */
  ptXv.fear(true);
  say('Xi Vưu Dạng 2 run rẩy, hoảng sợ tột độ!',2800);
  for(let f=0;f<96;f++){
   const[fx,fz]=dir(),[ex,ez]=live(),k=Math.min(1,f/30);
   sw.position.set(p.x+fx*.8,p.y+1.9,p.z+fz*.8);sw.lookAt(p.x+fx*(.8+k*20),p.y+1.9-k*1.5,p.z+fz*(.8+k*20));
   if(f%16==0){FXK('boom',{x:ex,z:ez,r:7,col:BLK});shake=Math.max(shake,5)}
   await wait(1)}
  /* 5. Lao tới chém siêu mạnh */
  say('Một nhát chém duy nhất!',1200);
  pose=()=>{pb.rotation.x=.2;PA.aR.rotation.set(-1.5,0,-.2);PA.aL.rotation.set(-1.5,0,.2)};
  for(let f=0;f<16;f++){
   toward(5,.35);const[fx,fz]=dir();
   sw.position.set(p.x+fx*.9,p.y+1.5,p.z+fz*.9);sw.lookAt(p.x+fx*10,p.y+1.2-(f/16)*2,p.z+fz*10);
   if(f%2==0)FXK('slash',{x:p.x,z:p.z,r:12,col:f&2?BLK:WHT});await wait(1)}
  {const[ex,ez]=live();
   FXK('slash',{x:ex,z:ez,r:46,col:WHT});FXK('slash',{x:ex,z:ez,r:34,col:BLK});
   boom(ex,ez,80,WHT);FXK('boom',{x:ex,z:ez,r:50,col:BLK});FXK('sky',{col:0xffffff});shake=Math.max(shake,34)}
  ptXv.kill();
  say('Xi Vưu Dạng 2 bị chém diệt!',1800);
  await wait(70);
  /* 6. Ôm kiếm bay lên rồi đâm xuống, gây nổ */
  say('Chúng Sinh Bình Giới Điệu!',2000);
  pose=()=>{pb.rotation.x=0;PA.aR.rotation.set(-1.2,0,-.45);PA.aL.rotation.set(-1.2,0,.45)};
  P.flyH=42;
  const hold=(dy)=>{const[fx,fz]=dir?[Math.sin(player.rotation.y),Math.cos(player.rotation.y)]:[0,1];sw.scale.setScalar(1.4);sw.position.set(p.x+fx*.7,p.y+1.5,p.z+fz*.7);sw.lookAt(p.x+fx*.7,p.y-20,p.z+fz*.7)};
  const[bx,bz]=live();
  for(let f=0;f<34;f++){p.x+=(bx-p.x)*.18;p.z+=(bz-p.z)*.18;hold();await wait(1)}
  face=null;
  P.flyH=-8;
  for(let f=0;f<100&&p.y>.3;f++){p.x+=(bx-p.x)*.2;p.z+=(bz-p.z)*.2;hold();await wait(1)}
  P.flyH=0;
  sw.position.set(bx,1,bz);sw.lookAt(bx,-20,bz);
  boom(bx,bz,160,WHT);FXK('boom',{x:bx,z:bz,r:110,col:BLK});FXK('boom',{x:bx,z:bz,r:70,col:GLD});
  for(let i=0;i<4;i++)FXK('ring',{r:30+i*22,life:40+i*8,col:i&1?GLD:WHT});
  FXK('sky',{col:0xffffff});shake=Math.max(shake,60);
  await wait(50)
 }finally{
  bars(false);pose=null;hid=false;face=null;
  try{pb.rotation.x=0;PA.sb.visible=true;PA.sg.visible=true}catch(err){}
  if(sw)drop(sw);
  P.flyH=0;
  if(ptXv.stage()===3)ptXv.end()}}

async function exec(){P.busy++;P.lk++;try{await cine()}catch(err){console.error(err)}finally{P.busy--;P.lk--}}
const baseRun=run;
run=function(sp,k0){
 if(sp&&sp.sp=='pt8'&&window.ptXv&&ptXv.stage()===2)return exec();
 return baseRun(sp,k0)};
})();
