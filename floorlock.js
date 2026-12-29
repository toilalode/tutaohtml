'use strict';
// 1) Nút R T Y U luôn đứng trước Z X C V... ở mọi kiếm pháp
// 2) Thượng Vị Giới: Tầng 1 cấm mọi kiếm pháp; Tầng 2, 3 chỉ dùng Thiên Đạo Kiếm Pháp.
//    Chiêu bị cấm: không thi triển được, vào tầng thì huỷ hiệu ứng đang chạy và chiêu đang thi triển không gây sát thương.
//    Đông Hải Tầng 2, 3 và Phượng Tước map 2 trở đi cũng huỷ chiêu bật tắt khi vào và chỉ cho dùng kiếm pháp của phó bản.
//    Không áp dụng cho map Test và Phó bản Chung Yên Hoàng Đế.
(function(){
const RTYU=['R','T','Y','U'];
const ORDER=['R','T','Y','U','Z','X','C','V','B','N','M','F','J','G'];
const FULL_NAMES=['Cửu Ngũ Chí Tôn Kiếm','Thiên Mệnh Kiếm Pháp','Định Hải Kiếm Pháp'];
const fullOrder=()=>FULL_NAMES.some(n=>STYLES.indexOf(n)===P.sty);
function btnLabel(n){
 const b=n.querySelector&&n.querySelector('b');
 return((b?b.textContent:(n.firstChild?n.firstChild.textContent:''))||'').trim().toUpperCase()}
function keyOf(n){
 if(n.dataset&&n.dataset.fk)return n.dataset.fk;
 let k='';
 for(const x in bt)if(bt[x]===n){k=x;break}
 if(!k){const l=btnLabel(n);if(l.length===1)k=l}
 if(k&&n.dataset)n.dataset.fk=k;
 return k}
const SKILL_KEYS='ZXCVBNMJFG';
function sortBtns(list){
 const full=fullOrder();
 const rank=n=>{const k=keyOf(n),i=(full?ORDER:RTYU).indexOf(k);return i<0?ORDER.length:i};
 const out=list.map((n,i)=>[n,rank(n),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0]);
 const tt=out.find(n=>keyOf(n)==='TT');
 if(!tt)return out;
 out.splice(out.indexOf(tt),1);
 const r=full?null:out.find(n=>keyOf(n)==='R');
 if(r)out.splice(out.indexOf(r),1);
 let at=r?-1:out.findIndex(n=>keyOf(n)==='R');
 if(at<0)out.forEach((n,i)=>{const k=keyOf(n);if(k.length===1&&SKILL_KEYS.includes(k))at=i});
 out.splice(at+1,0,...(r?[r,tt]:[tt]));
 return out}
window.flSortBtns=sortBtns;
function orderRTYU(){
 try{
  if(window.tdBarA&&window.tdBarB)return;
  const bot=$('btns');if(!bot)return;
  const kids=[].slice.call(bot.children),sorted=sortBtns(kids);
  if(sorted.every((n,i)=>n===kids[i]))return;
  sorted.forEach(n=>bot.appendChild(n));
  placeCols()}catch(e){}}
const baseBuild=buildBtns;
buildBtns=function(){
 baseBuild();
 orderRTYU()};
setInterval(orderRTYU,300);

const TDN=()=>STYLES.indexOf('Thiên Đạo Kiếm Pháp');
function zone(){
 if(MAP==='dh'){
  const f=typeof window.dhFloor==='function'?window.dhFloor():0;
  return f>=2?{f:12,all:[4]}:null}
 if(MAP==='pt')return typeof window.ptOnly==='function'&&window.ptOnly()?{f:22,all:STYLES.map((_,i)=>i).filter(i=>i>=6)}:null;
 const f=floorNo();
 return f?{f,all:f>1?[TDN()]:[]}:null}
function floorNo(){
 if(MAP!=='tv')return 0;
 if(typeof window.tvFloor==='function'){
  const f=window.tvFloor();
  if(f===1)return 1;
  if(f>=2)return 2;
 }
 const c=document.body.children;
 for(let i=0;i<c.length;i++){const el=c[i],st=el.style;if(!st||st.display!=='block')continue;
  if(st.zIndex==='141'&&st.top==='24px')return 1;
  if(el.id==='tvHud'){const t=el.textContent||'';if(/THIÊN BINH TRẬN|TẦNG 1/.test(t))return 1;if(/TẦNG [23]/.test(t))return 2}}
 if(enemies.some(e=>e.tdBoss&&e.hp>0))return 2;
 return 0}
function banned(){
 const z=zone();if(!z)return false;
 if(z.f===1)return true;
 return !z.all.includes(P.sty)}
window.flBanned=banned;

const KEYS={KeyR:1,KeyT:1,KeyY:1,KeyU:1,KeyK:1,KeyL:1,KeyH:1,KeyZ:1,KeyX:1,KeyC:1,KeyV:1,KeyB:1,KeyN:1,KeyM:1,KeyJ:1,KeyF:1,KeyG:1};
let warnT=0;
function deny(e){
 e.stopImmediatePropagation();e.preventDefault();
 const n=Date.now();if(n-warnT>1500){warnT=n;try{toast(floorNo()===1?'Tầng 1: không dùng được kiếm pháp':'Tầng này chỉ dùng kiếm pháp của phó bản')}catch(_){}}}
addEventListener('keydown',e=>{if(KEYS[e.code]&&banned())deny(e)},true);
addEventListener('pointerdown',e=>{if(e.button===2&&banned())deny(e)},true);
['pointerdown','touchstart','mousedown','click'].forEach(ev=>addEventListener(ev,e=>{
 const t=e.target,n=t&&t.closest?t.closest('#btns>*,#colR>.c3'):null;
 if(n&&banned())deny(e)},true));

const baseCast=cast;cast=function(k){if(banned())return;return baseCast(k)};
const baseBuff=buff;buff=function(k){if(banned())return;return baseBuff(k)};
if(typeof ruleSkill==='function'){const baseRule=ruleSkill;ruleSkill=function(k){if(banned())return;return baseRule(k)}}
const baseMk=mk;mk=function(k,o){if((P.busy>0||P.lk>0)&&banned())return;return baseMk(k,o)};
const baseHit=hit;hit=function(x,z,r,d,kb){if((P.busy>0||P.lk>0)&&banned())d=0;return baseHit(x,z,r,d,kb)};

const CANCEL_HOOKS=['cyCancel','dgCancel','tdCancel','td3Cancel','td4Cancel'];
function cancelFx(){
 P.busy=0;P.lk=0;
 P.kh=P.td=P.xich=P.absorb=P.pwr=P.ap=0;
 P.dom4=P.dom5=P.form=P.law=P.guard=P.fat=P.tf=0;
 try{if(DC)domainClose()}catch(_){}
 P.cut=0;
 try{fx.forEach(f=>{scene.remove(f.m);freeObj(f.m)});fx=[]}catch(_){}
 CANCEL_HOOKS.forEach(h=>{try{if(typeof window[h]==='function')window[h]()}catch(_){}});
 syncRT();buildBtns()}
let was=false,lastF=0,lastS=P.sty;
setInterval(()=>{
 const b=banned(),z=zone(),f=z?z.f:0,s=P.sty;
 if((b&&!was)||(f&&(f!==lastF||(f<10&&s!==lastS&&lastS!==TDN()))))cancelFx();
 was=b;lastF=f;lastS=s},100);
buildBtns();
})();
