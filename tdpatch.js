'use strict';
(function(){
const TONE=`const tdTone=new Map();
function tdToneStep(){
 const on=form&&P.sty===N&&P.sw===4;
 if(!on){tdTone.forEach((h,m)=>m.color.setHex(h));tdTone.clear();return}
 player.traverse(o=>{
  const m=o.isMesh&&o.material;
  if(!m||Array.isArray(m)||!(m.isMeshBasicMaterial||m.isMeshLambertMaterial||m.isMeshStandardMaterial)||!m.color)return;
  if(tdTone.has(m)){m.color.setHex(0xfff2b0);return}
  const c=m.color;
  if(c.r>.6&&c.g<.78&&c.b<.5){tdTone.set(m,c.getHex());c.setHex(0xfff2b0)}})}
const swordLook0=swordLook;
swordLook=function(){swordLook0();tdToneStep()};
function capeStep(){`;
const ADD={
'thiendao.js':[
 ["y:['Toái Thái Cực',75","y:['Oanh Tạc Thiên Bạo',75"],
 ['const CLD=Number.MAX_VALUE;','const CLD=1.797e308;const cloneHit=(x,z,r)=>{r=Math.max(r,12)+.8;enemies.forEach(e=>{if(e.hp>0&&Math.hypot(e.m.position.x-x,e.m.position.z-z)<r){e.hp-=CLD;e.hit=8}})};'],
 ['()=>hit(x,z,m.r,CLD,.2)','()=>cloneHit(x,z,m.r)'],
 ["const KM=['z','x','c','v','b'];","window.tdCancel=()=>{if(tOn)endT('Thiên Đạo Bá Thể: tắt');if(cl){scene.remove(cl);cl=null}};const KM=['z','x','c','v','b'];"],
 ['function useEx(k){',"window.tdTOn=()=>tOn;window.tdT=()=>{if(P.sty===N&&S.t2&&!paused)toggleT()};window.tdKc=()=>{if(P.sty===N&&S.own&&!paused)toggleClone()};function useEx(k){if((k==='y'||k==='u')&&window.td4Key)return window.td4Key(k);"],
 ["'rtyukl'.includes(k)&&k.length===1","'tyuk'.includes(k)&&k.length===1"],
 ["z-index:40;display:none;flex-direction:column;gap:8px';document.body.appendChild(bar);","z-index:40;display:none;flex-direction:column;gap:8px';"]],
'thiendao3.js':[
 ["say('Nhận L: Thái Cực Thượng Đế!'","say('Nhận L: Thiên Đạo Thượng Đế!'"],
 ["say(form?'Thái Cực Thượng Đế'","say(form?'Thiên Đạo Thượng Đế'"],
 ['function ascend(){','window.td3Cancel=()=>{if(kh||ap){kh=0;ap=0;restoreMobs()}if(form){form=0;tune()}};function ascend(){'],
 ['function capeStep(){',TONE],
 ["right:72px;top:38%;z-index:40;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);","right:72px;top:38%;z-index:40;display:flex;flex-direction:column;gap:8px';window.tdBarA=bar;"]],
'thiendao4.js':[
 ["say('Toái Thái Cực',900)","say('Oanh Tạc Thiên Bạo',900)"],
 // T: Tỏa Hồn + Bá Thể gộp, bấm một lần để bật, bấm lại để tắt, tối đa 30 giây (không còn giữ nút)
 ["if(k==='t')return holdStart();","if(k==='t')return tComb();"],
 ['function holdStart(){',"function tComb(){const bOn=()=>window.tdTOn&&window.tdTOn();if(hold){holdStop();if(bOn())window.tdT();return}if(!bOn()&&window.tdT)window.tdT();holdStart()}function holdStart(){"],
 ['hold.t>=15','hold.t>=30'],
 ["'Thiên Đạo Tỏa Hồn: hết 15 giây'","'Thiên Đạo Tỏa Hồn: hết 30 giây'"],
 ["if(t==='T')['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,holdStop));",''],
 ["addEventListener('keyup',e=>{if(e.code==='KeyT')holdStop()});",''],
 // K: phân thân dạng người vàng như commit cũ, vẫn phải làm nhiệm vụ (đủ 10 ấn cam, S.k) mới có K
 ['function call(){','window.td4Cancel=()=>{if(clone){scene.remove(clone);clone=null}holdStop();pick=0};function call(){'],
 // phân thân đánh ngay (delay 0s), mỗi đòn vẫn gây sát thương và còn diệt thêm mọi quái trong bán kính 14
 ['wait_=1.5;strike(near_)','wait_=0;strike(near_)'],
 ['hit(p.x,p.z,14,v*2,.2)}','hit(p.x,p.z,14,v*2,.2);try{if(window.tdK)window.tdK(best)}catch(e){}}'],
 ["right:12px;top:38%;z-index:41;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);","right:12px;top:38%;z-index:41;display:flex;flex-direction:column;gap:8px';window.tdBarB=bar;"]]};
const prev=loadPatched;
loadPatched=function(file){
 if(ADD[file]){(PATCHES[file]=PATCHES[file]||[]).push(...ADD[file])}
 return prev(file)};
const isTD=()=>P.sty===STYLES.indexOf('Thiên Đạo Kiếm Pháp');
function tdAuraGate(){PA.sb.children.forEach(c=>{if(!c.userData||!c.userData.disc||c.__tdv)return;c.__tdv=1;let v=c.visible;Object.defineProperty(c,'visible',{configurable:true,get(){return isTD()&&v},set(x){v=x}})})}
const FM=new Map(),baseR=ren.render.bind(ren);
function tdForm(){
 tdAuraGate();
 const st=window.td3State,on=st&&st.form()&&P.sw===4&&P.sty===STYLES.indexOf('Thiên Đạo Kiếm Pháp');
 if(!on){FM.forEach((h,m)=>{delete m.color.setHex;m.color.setHex(h)});FM.clear();return}
 const set=(m,h)=>{if(!m||!m.color)return;const c=m.color;if(!FM.has(m)){FM.set(m,c.getHex());c.setHex=function(){return this}}THREE.Color.prototype.setHex.call(c,h)};
 set(PA.sb.material,0xffffff);set(PA.sg.material,0xffe070);
 player.traverse(q=>{const m=q.isMesh&&q.material;if(!m||Array.isArray(m)||!m.color||m===PA.sb.material||m===PA.sg.material)return;
  const c=m.color,warm=c.r>.6&&c.g<.8&&c.b<.5,grn=m.transparent&&c.g>c.r*1.05&&c.g>c.b*1.05;
  if(FM.has(m)||warm||grn)set(m,0xfff2b0)});
 // con chim trên kiếm (phuongtuoc.js: userData.m1 thân/đầu, m2 mỏ/cánh/đuôi): trắng + vàng nhạt như skin Vàng Trắng
 PA.sb.children.forEach(o=>{const u=o.userData;if(u&&u.m1&&u.m2){set(u.m1,0xffffff);set(u.m2,0xffe070)}})}
ren.render=function(s,c){try{tdForm()}catch(e){console.error('tdForm',e)}return baseR(s,c)};
window.tdK=best=>{const c=best.m.position,x=c.x,z=c.z;
 enemies.slice().forEach(e=>{if(!(e.hp>0)||e.max===1e300||Math.hypot(e.m.position.x-x,e.m.position.z-z)>14)return;e.hit=8;if(e.infOn){killInf(e);e.infDmg=1.797e308}else e.hp-=1.797e308})};
})();
