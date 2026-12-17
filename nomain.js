'use strict';
(function(){
const L=[['test','Test (quái bù nhìn)'],['dungeon','Phó bản Chung Yên Hoàng Đế'],['pt','Phó bản Phượng Tước Kiếm'],['dh','Phó bản Đông Hải Long Cung']];
mapMenu=function(){if(castBusy())return;popup('Chọn map',L.map(x=>x[1]),L.findIndex(x=>x[0]===MAP),i=>setMap(L[i][0]))};
const sm=setMap;
setMap=function(m){return sm(m==='main'?'test':m)};
setMap('test');
buildBtns();
const kt=document.getElementById('killT');
if(kt){
 const fix=()=>{const t=kt.textContent,n=t.replace(/\s*\|\s*ĐỢT.*$/,'');if(n!==t)kt.textContent=n};
 fix();
 new MutationObserver(fix).observe(kt,{childList:true,characterData:true,subtree:true});
}
})();

/* AI chiến thuật qua Velocitix (Gemma 4) */
(function(){
const URL_API='https://my-ai-worker.vudanhquy1002.workers.dev/api/external/chat';
const EVERY=25000;
// Chỉ lưu key lâu dài trên domain của bạn; domain xem thử dùng chung thì chỉ giữ trong bộ nhớ.
const SAFE=['toilalode.github.io','localhost','127.0.0.1'].includes(location.hostname);
let key='',model='',next=0,pending=false,plan={},stop=null;
if(SAFE)try{key=localStorage.getItem('tm_vx_key')||'';model=localStorage.getItem('tm_vx_model')||''}catch(_){}
const save=()=>{if(SAFE)try{localStorage.setItem('tm_vx_key',key);localStorage.setItem('tm_vx_model',model)}catch(_){}};
function ready(off){
 stop=()=>off(false);
 if(!key){
  key=(prompt('Nhập API key Velocitix AI:')||'').trim();
  if(!key){toast('Cần API key Velocitix để bật AI');return false}
 }
 if(!model){
  const c=prompt('Chọn model:\n1 = Gemma 4 31B\n2 = Gemma 4 26B A4B (MoE)','2');
  if(c===null)return false;
  model=c.trim()==='1'?'gemma':'gemma-moe';
 }
 save();next=0;plan={};
 return true}
async function think(boss){
 const now=Date.now();
 if(pending||now<next)return;
 pending=true;next=now+EVERY;
 try{
  const sty=P.sty,set=SK[sty]||{};
  const skills=Object.keys(set).map(k=>({k,damage:set[k].tot||0,stamina:set[k].sta||0}));
  const r=await fetch(URL_API,{method:'POST',headers:{'Content-Type':'application/json','x-api-key':key},
   body:JSON.stringify({model,thinking:false,prompt:'You advise an autoplay bot in an action game. State: '+JSON.stringify({hp:P.hp,stamina:P.st,boss,skills})+'. Reply with JSON only: {"keep":<distance to keep from enemies, 4-25>,"skill":"<preferred skill k>","buff":<true|false>}'})});
  if(r.status===401){
   key='';save();toast('API key không hợp lệ, đã tắt AI');
   if(stop)stop();
   return}
  if(r.status===429){next=Date.now()+60000;toast('Gemma: hết lượt tạm thời, AI tự chơi tiếp');return}
  if(!r.ok)throw new Error('HTTP '+r.status);
  const m=/\{[\s\S]*?\}/.exec((await r.json()).text||'');
  if(!m)throw new Error('trả lời sai định dạng');
  const j=JSON.parse(m[0]);
  plan={sty,boss,keep:+j.keep>=4&&+j.keep<=25?+j.keep:0,skill:String(j.skill||''),buff:j.buff!==false};
  toast('Gemma: giữ cách '+(plan.keep||'mặc định')+', ưu tiên chiêu '+(plan.skill||'?'))
 }catch(e){toast('Gemma lỗi: '+e.message)}
 finally{pending=false}
}
window.GM={
 ready,
 keep:(boss,def)=>{think(boss);return plan.boss===boss&&plan.keep?plan.keep:def},
 skill:()=>plan.sty===P.sty?plan.skill:'',
 buff:()=>plan.buff!==false,
 reset:()=>{key='';model='';save()}
};
PATCHES['autoai.js'].push(
 ['function setOn(v){','function setOn(v){if(v&&!window.GM.ready(setOn))return;'],
 ['keep=boss?BOSSKEEP:KEEP;','keep=window.GM.keep(boss,boss?BOSSKEEP:KEEP);'],
 ['useBuffs();\n','if(window.GM.buff())useBuffs();\n'],
 ['const sv=(sp.tot||0)+','const sv=(k===window.GM.skill()?1e8:0)+(sp.tot||0)+']
);
})();
