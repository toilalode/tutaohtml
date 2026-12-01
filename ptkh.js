'use strict';
(function(){
const WHT=0xfff4d0,GLD=0xffd646,BLK=0x111111,RED=0xff2a2a,hyp=Math.hypot,PI=Math.PI,rnd=Math.random,now=()=>performance.now();
const RAGE_MS=2000,WIN_SEC=50,PASS=.01;
const ABORT=new Error('ptkh-abort');
const FC=[RED,WHT,GLD];
const I=()=>window.ptXvI;
const own=()=>P.sw==4;
const drop=g=>{scene.remove(g);freeObj(g)};
const fmtB=n=>n<1e9?Math.ceil(n).toLocaleString('vi-VN'):(n/1e9).toLocaleString('vi-VN',{maximumFractionDigits:1})+' tỷ';

let pose=null,face=null,shot=null,t0=0,dk=null,rage=null,active=false,K=null,hudOn=false;
const cut=fn=>{shot=fn;t0=now()};
const tm=()=>(now()-t0)/1000;
const setCam=(x,y,z,lx,ly,lz)=>{cam.up.set(0,1,0);cam.position.set(x,Math.max(.6,y),z);cam.lookAt(lx,ly,lz);skyM.position.copy(cam.position)};
{const rd=ren.render.bind(ren);ren.render=function(s,c){
 if(face||pose||shot){
  try{
   if(face)player.rotation.y=Math.atan2(face.x-player.position.x,face.z-player.position.z);
   if(pose)pose();
   if(shot)shot()
  }catch(err){}}
 return rd(s,c)}}

function bars(on){
 let b=document.getElementById('ptKhCine');
 if(!b){b=document.createElement('div');b.id='ptKhCine';b.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:60;pointer-events:none;display:none;box-shadow:inset 0 14vh 0 0 #000,inset 0 -14vh 0 0 #000';document.body.appendChild(b)}
 b.style.display=on?'block':'none'}

function dark(on){
 if(on&&!dk){dk={s:skyM.material.color.getHex(),g:gr.material.color.getHex(),f:scene.fog.color.getHex()};skyM.material.color.setHex(0x0c0c16);gr.material.color.setHex(0x34344a);scene.fog.color.setHex(0x0c0c16)}
 else if(!on&&dk){skyM.material.color.setHex(dk.s);gr.material.color.setHex(dk.g);scene.fog.color.setHex(dk.f);dk=null}}

function shots(B){
 const p=player.position,th=()=>Math.atan2(B.x-p.x,B.z-p.z);
 return{th,
  wide:(R,h,sp)=>()=>{const mx=(B.x+p.x)/2,mz=(B.z+p.z)/2,a=th()+PI/2+tm()*sp;setCam(mx+Math.sin(a)*R,h,mz+Math.cos(a)*R,mx,6,mz)},
  bFront:(R,h,d)=>()=>{const a=th()+.4,r=Math.max(10,R-tm()*d);setCam(B.x-Math.sin(a)*r,h,B.z-Math.cos(a)*r,B.x,6,B.z)},
  pLow:()=>{const a=th()+.9;setCam(p.x+Math.sin(a)*5,p.y+.5,p.z+Math.cos(a)*5,p.x+Math.sin(th())*3.5,p.y+8,p.z+Math.cos(th())*3.5)}}}

const mkBlade=sc=>{
 const g=new THREE.Group(),
  b=new THREE.Mesh(G('KHB',()=>new THREE.BoxGeometry(.6,.2,8)),mat(0x0a0a0c,.97)),
  r=new THREE.Mesh(G('KHE',()=>new THREE.BoxGeometry(.2,.26,8.2)),mat(RED,.95)),
  gd=new THREE.Mesh(G('KHG',()=>new THREE.BoxGeometry(2.4,.26,.36)),mat(0x0a0a0c,.97));
 b.position.z=4.1;r.position.z=4.1;gd.position.z=.2;g.add(b,r,gd);g.scale.setScalar(sc);scene.add(g);return g};

function boom(x,z,r,col){FXK('boom',{x,z,r,col});FXK('ring',{r:r*1.4,life:40,col:WHT});flash(col);shake=Math.max(shake,Math.min(60,r/2))}

const rgEl=document.createElement('div');
rgEl.style.cssText='position:fixed;top:30%;left:50%;transform:translateX(-50%);width:min(56%,380px);z-index:150;display:none;text-align:center;font:bold 14px "Courier New",monospace;color:#ff6a4a;text-shadow:0 0 4px #000,0 0 4px #000;pointer-events:none';
rgEl.innerHTML='<div></div><div style="height:16px;margin-top:4px;border:2px solid #ff2a2a;border-radius:8px;background:rgba(10,0,0,.85);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#ff8a1a,#ff2a2a)"></div></div>';
document.body.appendChild(rgEl);
const rgT=rgEl.children[0],rgF=rgEl.children[1].firstChild;

const hudEl=document.createElement('div');
hudEl.style.cssText='position:fixed;top:46px;left:50%;transform:translateX(-50%);z-index:140;display:none;font:bold 12px "Courier New",monospace;color:#ff8a60;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;white-space:nowrap';
document.body.appendChild(hudEl);
const hudHide=()=>{hudOn=false;hudEl.style.display='none'};

function guard(e){
 let h=e.hp;
 Object.defineProperty(e,'hp',{configurable:true,enumerable:true,get:()=>h,set:v=>{h=v<h?h-(h-v)*PASS:v}})}
function unguard(e){const h=e.hp;delete e.hp;e.hp=h}

function kneel(b,dt){
 const g=b.e.m,u=g.userData,p=g.position,q=player.position,tp=Math.atan2(q.x-p.x,q.z-p.z);
 K.k=Math.min(1,K.k+dt*2.2);
 const k=K.k*K.k*(3-2*K.k);
 g.rotation.set(.3*k,tp,0);
 p.y=-.45*b.d.sc*k;
 u.lL.rotation.x=u.lR.rotation.x=1.4*k;
 u.aL.rotation.x=.3*k;u.aR.rotation.x=.9*k}

function hudUpdate(b,e){
 $('ptBossN').textContent=b.d.n.toUpperCase()+' — QUỲ GỐI';
 $('ptBar').style.setProperty('--p',(Math.max(0,Math.min(1,e.hp/e.max))*100).toFixed(1)+'%');
 $('ptBossT').textContent=fmtB(Math.max(0,e.hp))+' / '+fmtB(e.max);
 hudOn=true;hudEl.style.display='block';
 hudEl.textContent='TRẤN ÁP THẤT BẠI — còn '+Math.max(0,K.t).toFixed(1)+'s — sát thương -'+Math.round((1-PASS)*100)+'% — cấm Kiếm Hồn, Thiên Tướng'}

function endWin(b){
 const e=b.e,g=e.m;
 unguard(e);K.mode='none';hudHide();
 g.position.y=0;g.rotation.set(0,g.rotation.y,0);
 window.ptXv.back();
 P.cd['6n']=1000;
 say('Xi Vưu Dạng 2 đã đứng dậy',1800)}

function finish(b){
 unguard(b.e);K.mode='fin';hudHide();
 b.e.hp=b.e.max;b.stage=3;b.dead=true;K.killed=true;
 exec(()=>fin(b))}

async function exec(f){P.busy++;P.lk++;try{await f()}catch(err){if(err!==ABORT)console.error(err)}finally{P.busy--;P.lk--}}

async function fin(b){
 const B=b.e.m.position,sh=shots(B),A0=sh.th()+PI/2;
 const frames=async n=>{for(let i=0;i<n;i++){if(I().pb()!==b)throw ABORT;await wait(1)}};
 try{
  active=true;
  bars(true);dark(true);face=B;
  say('Kết liễu Xi Vưu Dạng 2!',1800);
  cut(()=>{const a=A0+tm()*.25;setCam(B.x+Math.sin(a)*50,16,B.z+Math.cos(a)*50,B.x,5,B.z)});
  boom(B.x,B.z,150,WHT);FXK('boom',{x:B.x,z:B.z,r:100,col:RED});FXK('boom',{x:B.x,z:B.z,r:70,col:BLK});
  FXK('sky',{col:0xffffff});FXK('sky',{col:BLK});shake=Math.max(shake,50);
  for(let f=0;f<96;f++){
   if(f%16==0){FXK('ring',{r:26+f/2,life:40,col:FC[(f/16|0)%3]});FXK('boom',{x:B.x+rnd()*24-12,z:B.z+rnd()*24-12,r:16+rnd()*16,col:FC[f%3]});shake=Math.max(shake,20)}
   await frames(1)}
 }finally{
  bars(false);dark(false);face=null;shot=null;active=false;
  try{camYaw=player.rotation.y+PI}catch(err){}
  const x=I();if(x&&x.pb()===b)window.ptXv.end()}}

async function cine(b){
 const e=b.e,B=e.m.position,p=player.position,sh=shots(B);
 const frames=async n=>{for(let i=0;i<n;i++){if(I().pb()!==b)throw ABORT;await wait(1)}};
 const dirv=()=>{const dx=B.x-p.x,dz=B.z-p.z,l=hyp(dx,dz)||1;return[dx/l,dz/l]};
 const toward=(d,k)=>{const dx=B.x-p.x,dz=B.z-p.z,l=hyp(dx,dz)||1;p.x+=(B.x-dx/l*d-p.x)*k;p.z+=(B.z-dz/l*d-p.z)*k};
 let sw=null,apSet=false,ap0=0;
 try{
  bars(true);dark(true);face=B;
  P.flyH=10;
  camYaw=Math.atan2(p.x-B.x,p.z-B.z);
  say('Kiếm Hồn Nhất Vương!',1500);
  flash(0x202020);FXK('ring',{r:26,life:40,col:RED});FXK('ring',{r:16,life:40,col:BLK});FXK('sky',{col:BLK});shake=Math.max(shake,10);
  pose=()=>{PA.aR.rotation.set(-1.5,0,-.1);PA.aL.rotation.set(-1.2,0,.35)};
  cut(sh.wide(36,14,.1));
  for(let f=0;f<48;f++){toward(26,.12);if(f%16==0)FXK('ring',{r:10+f/3,life:30,col:f%32?RED:WHT});await frames(1)}

  cut(sh.bFront(32,7,5));
  rage={hit:false};
  rgT.textContent='THANH NỘ — BẤM TRẤN ÁP (nút M2 / chuột phải)';
  rgF.style.width='0%';rgEl.style.display='block';
  const r0=now();let pressed=false;
  for(;;){
   await frames(1);
   const t=now()-r0;
   rgF.style.width=Math.min(100,t/RAGE_MS*100).toFixed(1)+'%';
   shake=Math.max(shake,2+t/RAGE_MS*4);
   if(rage.hit){pressed=true;break}
   if(t>=RAGE_MS)break}
  rage=null;rgEl.style.display='none';

  if(pressed){
   ap0=P.ap;apSet=true;P.ap=1;
   say('Nhất Vương Trấn Áp!',1800);flash(BLK);FXK('ring',{r:30,life:40,col:WHT});shake=Math.max(shake,12);
   const[fx,fz]=dirv(),sx=p.x+fx*3.5,sz=p.z+fz*3.5,hy=p.y+14;
   const ax=B.x-fx*24,az=B.z-fz*24,ay=28;
   const dx=B.x-ax,dy=6-ay,dz=B.z-az,dl=hyp(dx,dy,dz),aim=[dx/dl,dy/dl,dz/dl];
   sw=mkBlade(.5);
   cut(sh.pLow);
   for(let f=0;f<30;f++){const k=(f+1)/30;sw.scale.setScalar(.5+k*2.3);sw.position.set(sx,p.y+3+k*(hy-p.y-3),sz);sw.lookAt(sx,p.y+60,sz);await frames(1)}
   cut(sh.wide(40,16,.05));
   for(let f=0;f<36;f++){
    const k=(f+1)/36,s=k*k*(3-2*k),px=sx+(ax-sx)*s,py=hy+(ay-hy)*s,pz=sz+(az-sz)*s;
    let vx=aim[0]*s,vy=1+(aim[1]-1)*s,vz=aim[2]*s;const vl=hyp(vx,vy,vz)||1;vx/=vl;vy/=vl;vz/=vl;
    sw.scale.setScalar(2.8+k*.6);sw.position.set(px,py,pz);sw.lookAt(px+vx*20,py+vy*20,pz+vz*20);
    if(f%12==0)FXK('ring',{r:16+f/2,life:26,col:f%24?BLK:RED});
    await frames(1)}
   cut(sh.bFront(34,12,3));
   for(let f=0;f<26;f++){
    sw.position.set(ax+(rnd()-.5)*.3,ay+(rnd()-.5)*.3,az);sw.lookAt(B.x,6,B.z);
    if(f%8==0){FXK('boom',{x:B.x,z:B.z,r:10,col:BLK});shake=Math.max(shake,6)}
    await frames(1)}
   cut(sh.wide(34,12,.15));
   for(let f=0;f<14;f++){const k=(f+1)/14,s=k*k;sw.position.set(ax+(B.x-ax)*s,ay+(6-ay)*s,az+(B.z-az)*s);sw.lookAt(B.x,6,B.z);await frames(1)}
   boom(B.x,B.z,230,WHT);FXK('boom',{x:B.x,z:B.z,r:160,col:BLK});FXK('boom',{x:B.x,z:B.z,r:110,col:RED});
   for(let i=0;i<4;i++)FXK('ring',{r:30+i*24,life:40+i*8,col:i&1?GLD:WHT});
   FXK('sky',{col:0xffffff});FXK('sky',{col:BLK});shake=Math.max(shake,60);
   K.killed=true;b.stage=3;b.dead=true;
   const A0=sh.th()+PI/2;
   cut(()=>{const a=A0+tm()*.3;setCam(B.x+Math.sin(a)*58,18,B.z+Math.cos(a)*58,B.x,6,B.z)});
   for(let f=0;f<110;f++){
    if(f%14==0){FXK('ring',{r:30+f/2,life:40,col:FC[(f/14|0)%3]});FXK('boom',{x:B.x+rnd()*30-15,z:B.z+rnd()*30-15,r:20+rnd()*20,col:FC[f%3]});shake=Math.max(shake,24)}
    if(f==40)flash(WHT);
    await frames(1)}
  }else{
   say('Không kịp Trấn Áp — '+WIN_SEC+' giây phản công, sát thương -'+Math.round((1-PASS)*100)+'%, cấm Kiếm Hồn và Thiên Tướng',3400);
   guard(e);K.t=WIN_SEC;K.mode='win';
   P.kh=0;P.ap=0;I().seal(true);
   I().free()}
 }finally{
  rage=null;rgEl.style.display='none';
  bars(false);dark(false);pose=null;face=null;shot=null;
  if(sw)drop(sw);
  if(apSet)P.ap=ap0;
  P.flyH=0;
  try{camYaw=player.rotation.y+PI}catch(err){}
  active=false;
  const x=I();
  if(x&&x.pb()===b){
   if(K.killed)window.ptXv.end();
   else if(K.mode==='cut'){
    K.mode='none';e.m.position.y=0;e.m.rotation.set(0,e.m.rotation.y,0);
    window.ptXv.back()}}}}

function start(){
 const b=I().pb();
 active=true;
 b.stage=5;b.q=[];b.rush=null;b.busy=0;b.e.m.rotation.order='YXZ';b.e.hp=b.e.max;
 K={mode:'cut',k:0,t:0,killed:false};
 exec(()=>cine(b))}

const gate=()=>{
 const x=I(),b=x&&x.pb();
 return !!b&&b.stage===2&&x.kh()&&!active&&!paused&&P.hp>0&&P.sty==7&&own()};

window.ptKh={step(dt){
 const x=I(),b=x&&x.pb();
 if(!b||!K)return;
 const e=b.e;
 kneel(b,dt);
 if(K.mode==='cut'){if(e.hp<e.max)e.hp=e.max;return}
 if(K.mode!=='win')return;
 hudUpdate(b,e);
 if(!(e.hp>0)){finish(b);return}
 K.t-=dt;
 if(K.t<=0)endWin(b)},
 auto(){if(P.kh>0&&gate())start()}};

(function tick(){
 requestAnimationFrame(tick);
 if(!hudOn)return;
 const x=I(),b=x&&x.pb();
 if(!b||b.stage!==5||!K||K.mode!=='win')hudHide()})();

const baseLaw=lawMenu;
lawMenu=function(){
 if(rage&&!rage.hit){rage.hit=true;return}
 return baseLaw.apply(this,arguments)};

const baseBuff=buff;
buff=function(k){
 if(String(k).toUpperCase()!=='R'||!gate())return baseBuff(k);
 if(!P.kh)baseBuff(k);
 if(P.kh)start()};

GUIDE['Phượng Tước']+='<h3>Xi Vưu Dạng 2 — Kiếm Hồn Trấn Áp</h3>Cần đã mở Kiếm Hồn Nhất Vương (hạ Xi Vưu Dạng 2 một lần). Đang bật Kiếm Hồn (R) mà giữ Chung Chương rồi bấm lại để sang Nhất Vương Tài Quyết Lục thì cắt cảnh mở ngay: Xi Vưu quỳ gối, không cử động được và hiện thanh nộ kéo dài đúng 2 giây. Nếu chưa bật Kiếm Hồn, bấm R (bật Kiếm Hồn) trước khi hết 1,75 giây cũng mở được cắt cảnh. Bấm Trấn Áp (nút M2 / chuột phải) trong lúc thanh nộ chạy: Kiếm Hồn phi kiếm nghiêng rồi gây vụ nổ cực mạnh kết liễu. Không bấm kịp: bạn có 50 giây tấn công Xi Vưu đang quỳ, Kiếm Hồn bị tắt và cấm dùng cả Kiếm Hồn lẫn Thiên Tướng, sát thương chỉ còn 1% (giảm 99%) nhưng vẫn có thể kết liễu; hết 50 giây Xi Vưu đứng dậy và lại bất tử.<h3>Chung Chương thất bại</h3>Nhả nút sớm, hết thanh 2,5 giây, hết 1,75 giây của Nhất Vương Tài Quyết Lục hoặc hết 50 giây phản công mà chưa hạ được Xi Vưu Dạng 2: Chung Chương hồi chiêu 1000 giây.';

buildBtns();
})();
