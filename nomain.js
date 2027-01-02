'use strict';
(function(){
const L=[['test','Test (quái bù nhìn)'],['dungeon','Phó bản Chung Yên Hoàng Đế'],['pt','Phó bản Phượng Tước Kiếm'],['dh','Phó bản Đông Hải Long Cung'],['tv','Phó bản Thượng Vị Giới']];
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

(function(){
const API='https://generativelanguage.googleapis.com/v1beta/models/';
const MODELS=[['gemma-4-31b-it','Gemma 4 31B'],['gemma-4-26b-a4b-it','Gemma 4 26B A4B (MoE)']];
const EVERY=25000,HOLD_MS=600;
const SAFE=['tutaohtml.vudanhquy1002.workers.dev','toilalode.github.io','localhost','127.0.0.1'].includes(location.hostname);
let key='',model=MODELS[1][0],next=0,pending=false,plan={},setter=null;
if(SAFE)try{key=localStorage.getItem('tm_gm_key')||'';model=localStorage.getItem('tm_gm_model')||model}catch(_){}
const save=()=>{if(SAFE)try{localStorage.setItem('tm_gm_key',key);localStorage.setItem('tm_gm_model',model)}catch(_){}};

function dialog(onOk,err,change){
 const old=document.getElementById('gmDlg');if(old)old.remove();
 const w=document.createElement('div');w.id='gmDlg';
 w.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;font-family:sans-serif';
 const opts=MODELS.map(m=>'<label style="display:block;margin:6px 0;cursor:pointer"><input type="radio" name="gmM" value="'+m[0]+'"'+(m[0]===model?' checked':'')+'> '+m[1]+'</label>').join('');
 w.innerHTML='<div style="width:min(92vw,360px);background:#1c1f2b;color:#eee;border:1px solid #5a6;border-radius:12px;padding:16px;box-sizing:border-box">'
  +'<div style="font-size:17px;font-weight:bold;margin-bottom:8px">🤖 '+(change?'Đổi model Gemma 4':'AI Gemma 4')+'</div>'
  +'<div style="font-size:13px;opacity:.8;margin-bottom:8px">'+(change?'Giữ nguyên key hoặc nhập key mới, rồi chọn model.':'Nhập API key Gemini (lấy ở aistudio.google.com/apikey) rồi chọn model.')+'</div>'
  +(err?'<div style="color:#f77;font-size:13px;margin-bottom:6px">'+err+'</div>':'')
  +'<input id="gmKey" type="password" autocomplete="off" placeholder="AIza..." style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #556;background:#0e1018;color:#fff;font-size:15px">'
  +'<div style="margin:10px 0;font-size:14px">'+opts+'</div>'
  +'<div style="display:flex;gap:8px"><button id="gmNo" style="flex:1;padding:10px;border-radius:8px;border:0;background:#444;color:#fff;font-size:15px">Hủy</button>'
  +'<button id="gmOk" style="flex:1;padding:10px;border-radius:8px;border:0;background:#2a9d4a;color:#fff;font-size:15px;font-weight:bold">'+(change?'Lưu':'Bật AI')+'</button></div></div>';
 ['keydown','keyup','keypress','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','contextmenu'].forEach(t=>w.addEventListener(t,e=>e.stopPropagation()));
 document.body.appendChild(w);
 const inp=w.querySelector('#gmKey');inp.value=key;
 w.querySelector('#gmNo').onclick=()=>w.remove();
 w.querySelector('#gmOk').onclick=()=>{
  const k=inp.value.trim();
  if(!k){inp.style.borderColor='#f55';return}
  key=k;model=w.querySelector('input[name=gmM]:checked').value;save();next=0;plan={};w.remove();onOk()};
}

function ready(setOn){
 setter=setOn;
 if(key)return true;
 dialog(()=>setOn(true));
 return false}

function press(toggle){
 let held=false;
 const t=setTimeout(()=>{held=true;dialog(()=>{},'',true)},HOLD_MS);
 const stopAll=()=>{clearTimeout(t);removeEventListener('pointerup',up);removeEventListener('pointercancel',stopAll)};
 const up=()=>{stopAll();if(!held)toggle()};
 addEventListener('pointerup',up);addEventListener('pointercancel',stopAll)}

async function think(boss){
 const now=Date.now();
 if(pending||now<next)return;
 pending=true;next=now+EVERY;
 try{
  const sty=P.sty,set=SK[sty]||{};
  const skills=Object.keys(set).map(k=>({k,damage:set[k].tot||0,stamina:set[k].sta||0}));
  const prompt='You advise an autoplay bot in an action game. State: '+JSON.stringify({hp:P.hp,stamina:P.st,boss,skills})+'. Reply with JSON only, no other text: {"keep":<distance to keep from enemies, 4-25>,"skill":"<preferred skill k>","buff":<true|false>}';
  const r=await fetch(API+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},
   body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.3,maxOutputTokens:1024}})});
  if(!r.ok){
   let msg='';try{msg=(await r.json()).error.message||''}catch(_){}
   if(r.status===429){next=Date.now()+60000;toast('Gemini: hết lượt tạm thời, AI tự chơi tiếp');return}
   if([400,401,403].includes(r.status)&&/api key|permission|credential/i.test(msg)){
    key='';save();
    if(setter)setter(false);
    setTimeout(()=>dialog(()=>{if(setter)setter(true)},'API key không hợp lệ, nhập lại'),50);
    return}
   throw new Error('HTTP '+r.status+(msg?' '+msg.slice(0,60):''))}
  const d=await r.json();
  const txt=((d.candidates||[])[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');
  const m=/\{[\s\S]*?\}/.exec(txt);
  if(!m)throw new Error('trả lời sai định dạng');
  const j=JSON.parse(m[0]);
  plan={sty,boss,keep:+j.keep>=4&&+j.keep<=25?+j.keep:0,skill:String(j.skill||''),buff:j.buff!==false};
  toast('Gemma: giữ cách '+(plan.keep||'mặc định')+', ưu tiên chiêu '+(plan.skill||'?'))
 }catch(e){toast('Gemma lỗi: '+e.message)}
 finally{pending=false}
}
window.GM={
 ready,
 press,
 keep:(boss,def)=>{think(boss);return plan.boss===boss&&plan.keep?plan.keep:def},
 skill:()=>plan.sty===P.sty?plan.skill:'',
 buff:()=>plan.buff!==false,
 reset:()=>{key='';save()}
};
PATCHES['autoai.js'].push(
 ['function setOn(v){','function setOn(v){if(v&&!window.GM.ready(setOn))return;'],
 ["ab.addEventListener('pointerdown',e=>{e.preventDefault();setOn(!on)});","ab.addEventListener('pointerdown',e=>{e.preventDefault();window.GM.press(()=>setOn(!on))});"],
 ['keep=boss?BOSSKEEP:KEEP;','keep=window.GM.keep(boss,boss?BOSSKEEP:KEEP);'],
 ['useBuffs();\n','if(window.GM.buff())useBuffs();\n'],
 ['const sv=(sp.tot||0)+','const sv=(k===window.GM.skill()?1e8:0)+(sp.tot||0)+']
);
})();
