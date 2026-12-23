'use strict';
(function(){
const KEYS=['tm_save_v1','tm_dungeon_v1','tm_pt_v1','tm_donghai_v1','tm_thuongvi_v1','tm_tvunlock_v1','tm_thiendao_v1','tm_thiendao3_v1','tm_thiendao4_v1'];
const wipe=()=>{for(const k of KEYS){try{localStorage.removeItem(k)}catch(e){}}};
window.resetSave=()=>{wipe();addEventListener('pagehide',wipe);location.reload()};
const menuCode=String.raw`
const later=f=>setTimeout(f,0),done=k=>{try{return JSON.parse(localStorage.getItem('tm_thiendao_v1'))[k]}catch(e){return 0}},hasK=()=>{try{return JSON.parse(localStorage.getItem('tm_thiendao4_v1')).k}catch(e){return 0}};
function old(prefix,none){window.td3Old();const all=[...document.querySelectorAll('#popts button')],b=all.find(x=>x.textContent.startsWith(prefix));(b||all[all.length-1]).click();if(!b)toast(none)}
function play(i){return new Promise(end=>{
 const [name,need,sec]=[['Bấm 50 lần',50,30],['Bắt Thái Cực, bấm hụt mất máu',10,16],['Bấm số 1 đến 12',12,15]][i];
 let n=0;const stop=performance.now()+sec*1000;box.innerHTML='<p></p>';box.style.display='block';const head=box.firstChild;
 const show=()=>head.textContent=name+' '+n+'/'+need+' · '+Math.max(0,Math.ceil((stop-performance.now())/1000))+'s';
 const finish=w=>{clearInterval(timer);box.onpointerdown=null;box.style.display='none';end(w)};
 const ok=()=>{n++;show();if(n>=need)finish(true)};
 const btn=(t,x,y,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='position:absolute;width:64px;height:64px;border-radius:50%;border:2px solid #ffd646;background:#1a1405;color:#ffd646;font-size:26px';b.style.left=x;b.style.top=y;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn(b)});box.appendChild(b);return b};
 const move=b=>{b.style.left=5+Math.random()*75+'%';b.style.top=20+Math.random()*60+'%'};
 if(i===0)btn('☯','calc(50% - 32px)','calc(50% - 32px)',ok);
 if(i===1){move(btn('☯','0','0',b=>{move(b);ok()}));box.onpointerdown=()=>{P.hp=Math.max(1,P.hp-5000);toast('Bấm hụt! -5000 máu')}}
 if(i===2)for(let k=1;k<=12;k++)btn(k,8+((k*5)%4)*23+'%',20+((k*7)%3)*22+'%',b=>{if(k!==n+1)return;b.style.visibility='hidden';ok()});
 const timer=setInterval(()=>{show();if(performance.now()>stop)finish(false)},200);show()})}
async function floor3(){if(playing)return;if(!S.skin||P.sw!==4)return toast('Cần Kiếm Phượng Tước có skin Thiên Đạo để vào Tầng 3');if(S.r)return summon();playing=1;paused=true;let won=0;
 for(;won<3;won++){paused=true;if(!await play(won))break}
 paused=false;playing=0;
 if(won<3)return toast('Thua ở mini game '+(won+1)+', hãy thử lại');
 playing=1;if(window.tdCS){const ok=await window.tdCS('soul',false);if(!ok){playing=0;return}}playing=0;S.r=1;keep();say('Nhận R Kiếm Hồn và M2 Xoá Sổ Vạn Vật!',3000);flash(GOLD);summon()}
function swap(){const cam=S.cam||0,o=['Đổi 150 ngọc lấy skin Phượng Tước ('+S.gem+'/150)','Đổi 100 ngọc lấy 1 ấn cam ('+cam+'/10, đủ 10 thì parkour Đảo Mây nhận K)','Xem điều kiện L'];
 popup('Đổi',o,-1,i=>later(()=>{
  if(i===0){if(S.skin)return toast('Đã có skin');if(S.gem<150)return toast('Chưa đủ 150 ngọc');S.gem-=150;S.skin=1;S.skinOn=1;keep();tune();say('Phượng Tước Thiên Đạo Gia Trì!',2000)}
  if(i===1){if(hasK())return toast('Đã có K');if(cam>=10)return toast('Đã đủ 10 ấn cam: sang Đảo Mây, nói chuyện NPC Thử Thách Thiên Đạo để parkour nhận K');if(S.gem<100)return toast('Chưa đủ 100 ngọc');S.gem-=100;S.cam=cam+1;keep();say(S.cam>=10?'Đủ 10 ấn cam! Sang Đảo Mây parkour để nhận K':'Nhận ấn cam '+S.cam+'/10',3000)}
  if(i===2)toast('L: Thượng Đế Tướng '+Math.min(S.tot,1500)+'/1500 · Tướng Bầu Trời '+Math.min(S.sky,50)+'/50 · Thượng Đế '+Math.min(S.gk,25)+'/25')}))}
window.td3Old=window.tdTalk;
window.tdTalk=()=>popup('Thiên Môn Thủ Vệ',['Tầng 1: giết 50 quái','Tầng 2: hạ Tướng Bầu Trời','Tầng 3: thử thách mini game','Đổi'],-1,i=>later(()=>{
 if(i===0)old('Tầng 1','Không mở được Tầng 1');
 if(i===1){if(!done('own'))return toast('Hãy xong Tầng 1 trước');old('Tầng 2','Không mở được Tầng 2')}
 if(i===2)floor3();
 if(i===3)swap()}));`;
PATCHES['thiendao3.js']=[['window.td3Old=window.tdTalk;window.tdTalk=menu;',menuCode],['bt.forEach(([b,has])=>b.style.display=',"bt.forEach(([b])=>{if(b.textContent==='L')b.style.background=form?'#8a6a10':'#0d0a1a'});bt.forEach(([b,has])=>b.style.display="]];
PATCHES['thiendao4.js']=[['if(clone){clone.position',"btns[3].style.background=clone?'#8a6a10':'#0d0a1a';if(clone)clone.visible=on;if(clone&&on){clone.position"]];
loadPatched('thiendao3.js');
window.td3Cd=()=>0;
loadPatched('thiendao4.js');
{const s=document.createElement('script');s.src='tdpark.js';document.body.appendChild(s)}
})();
