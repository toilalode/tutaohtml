'use strict';
(function(){
const API='https://tutaohtml-worker.vudanhquy1002.workers.dev',ACC='tm_cloud_v1',SKIP=[ACC,'tm_gm_key'];
const keys=()=>Object.keys(localStorage).filter(k=>k.startsWith('tm_')&&!SKIP.includes(k)).sort();
const snap=()=>Object.fromEntries(keys().map(k=>[k,localStorage.getItem(k)]));
const acc=()=>{try{return JSON.parse(localStorage.getItem(ACC))}catch(_){return null}};
async function call(path,body,keepalive){
 const r=await fetch(API+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive}:undefined);
 const d=await r.json();
 if(!r.ok)throw new Error(d.error||r.status);
 return d}
let last='',busy=false;
async function push(leaving){
 if(busy)return;
 busy=true;
 try{
  const ls=snap(),s=JSON.stringify(ls);
  if(s===last||s==='{}')return;
  let a=acc();
  if(!a){
   const name='p'+Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(16).padStart(2,'0')).join('');
   a=await call('/register',JSON.stringify({name}));
   localStorage.setItem(ACC,JSON.stringify(a))}
  const body=JSON.stringify({name:a.name,token:a.token,data:{ls}});
  await call('/save',body,leaving&&new Blob([body]).size<60000);
  last=s
 }catch(e){console.warn('cloud',e)}finally{busy=false}}
async function restore(code){
 const [name,token]=code.trim().split(':');
 const {data}=await call('/load?name='+encodeURIComponent(name)+'&token='+encodeURIComponent(token||''));
 if(!data||!data.ls)throw new Error('Mã này chưa có dữ liệu');
 const apply=()=>{keys().forEach(k=>localStorage.removeItem(k));Object.entries(data.ls).forEach(([k,v])=>localStorage.setItem(k,v));localStorage.setItem(ACC,JSON.stringify({name,token}))};
 busy=true;apply();addEventListener('pagehide',apply);location.reload()}
const btn=document.createElement('button');
btn.textContent='☁';
btn.title='Lưu mây';
btn.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 2px);left:50%;margin-left:-16px;width:32px;height:24px;z-index:9999;border:0;border-radius:6px;background:#0008;color:#fff;opacity:.6';
['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'].forEach(t=>btn.addEventListener(t,e=>e.stopPropagation()));
function dialog(mine){
 const w=document.createElement('div');
 w.style.cssText='position:fixed;inset:0;z-index:99999;background:#000b;display:flex;align-items:center;justify-content:center;font-family:sans-serif';
 w.innerHTML='<div style="width:min(92vw,360px);background:#1c1f2b;color:#eee;border-radius:12px;padding:16px;box-sizing:border-box"><p style="margin:0 0 8px">Mã lưu của bạn. Dán mã khác rồi bấm Tải để lấy save đó.</p><input style="width:100%;box-sizing:border-box;padding:8px;user-select:text;-webkit-user-select:text"><p style="min-height:1.2em;color:#f99;margin:6px 0"></p><button>Chép</button> <button>Tải</button> <button>Đóng</button></div>';
 ['keydown','keyup','keypress','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','contextmenu'].forEach(t=>w.addEventListener(t,e=>e.stopPropagation()));
 const inp=w.querySelector('input'),msg=w.querySelectorAll('p')[1],[copy,load,close]=w.querySelectorAll('button');
 let sure=false;
 inp.value=mine;
 inp.oninput=()=>{sure=false};
 copy.onclick=()=>{inp.select();document.execCommand('copy');msg.textContent='Đã chép'};
 load.onclick=async()=>{
  const code=inp.value.trim();
  if(!code||code===mine)return;
  if(!sure){sure=true;msg.textContent='Save trên máy này sẽ bị ghi đè. Bấm Tải lần nữa.';return}
  try{await restore(code)}catch(e){msg.textContent=e.message}};
 close.onclick=()=>w.remove();
 document.body.appendChild(w)}
btn.addEventListener('click',async()=>{await push();const a=acc();dialog(a?a.name+':'+a.token:'')});
document.body.appendChild(btn);
setInterval(push,60000);
addEventListener('visibilitychange',()=>{if(document.hidden)push(true)});
})();
