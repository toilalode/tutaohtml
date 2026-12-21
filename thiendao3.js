(function(){
const KEY='tm_thiendao3_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={r:0,l:0,gem:0,skin:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const base={};for(const k in SK[N])base[k]={cd:SK[N][k].cd,sta:SK[N][k].sta};
let form=0,god=null,playing=0,cdR=0,cdM=0;
const exp=()=>(S.skin?150:0)+(form?1000:0);
const tune=()=>{for(const k in base){const s=SK[N][k];s.cd=form?0:base[k].cd*(S.skin?.05:1);s.sta=form?0:base[k].sta*(S.skin?.05:1)}};
window.td3Cd=c=>form?0:c*(S.skin?.05:1);
const hit0=hit;hit=function(...a){if(P.sty===N&&exp()&&a[3]>0){const p=Math.floor(Math.log10(a[3]));toast('Sát thương '+(a[3]/10**p).toFixed(1)+'e+'+(p+exp()));a[3]=Math.min(1e300,a[3]*10**Math.min(300,exp()))}return hit0(...a)};
const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:500;background:rgba(10,6,0,.9);display:none;color:#ffd646;font:bold 18px monospace;text-align:center;touch-action:manipulation';document.body.appendChild(box);
function game(i){return new Promise(done=>{
 const G=[['Bấm loạn xạ',100,15],['Chộp con mắt',20,15],['Bấm số 1 đến 12',12,15],['Chọn Thái Cực',15,15],['Đập 8 quẻ',30,18]][i];
 let n=0,end=performance.now()+G[2]*1000;box.innerHTML='<p></p>';box.style.display='block';const head=box.firstChild,btns=[];
 const btn=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='position:absolute;width:60px;height:60px;border-radius:12px;border:2px solid #ffd646;background:#1a1405;color:#ffd646;font-size:24px';b.addEventListener('pointerdown',e=>{e.preventDefault();fn(b)});box.appendChild(b);btns.push(b);return b};
 const move=b=>{b.style.left=5+Math.random()*75+'%';b.style.top=20+Math.random()*60+'%'};
 const show=()=>head.textContent=G[0]+' '+n+'/'+G[1]+' · '+Math.max(0,Math.ceil((end-performance.now())/1000))+'s';
 const ok=()=>{n++;show();if(n>=G[1])finish(true)};
 const shuffle=()=>btns.forEach(move);
 if(i==0)for(let k=0;k<4;k++)move(btn('☯',b=>{move(b);ok()}));
 if(i==1)move(btn('👁',b=>{move(b);ok()}));
 if(i==2)for(let k=1;k<=12;k++){const b=btn(k,()=>{if(k!=n+1)return;b.style.visibility='hidden';ok()});b.style.left=8+((k*5)%4)*23+'%';b.style.top=20+((k*7)%3)*22+'%'}
 if(i==3){for(let k=0;k<6;k++)btn(k?'☷':'☯',()=>{if(!k){ok();shuffle()}else n=Math.max(0,n-1)});shuffle()}
 if(i==4)for(const q of '☰☷☳☴☵☲☶☱')move(btn(q,b=>{move(b);ok()}));
 const timer=setInterval(()=>{show();if(performance.now()>end)finish(false)},200);
 function finish(w){clearInterval(timer);box.style.display='none';done(w)}show()})}
async function trial(){if(playing)return;playing=1;paused=true;
 const list=[0,1,2,3,4].sort(()=>Math.random()-.5);let won=0;
 for(const i of list){if(!await game(i))break;won++}
 paused=false;playing=0;
 if(won<5)return toast('Thử thách thất bại ('+won+'/5), nói chuyện với Thủ Vệ để thử lại');
 S.r=1;keep();say('Nhận R Kiếm Hồn Thiên Đạo và Xoá Sổ Vạn Vật!',3000);flash(GOLD)}
function summon(){if(god&&enemies.includes(god))return;const{m,ms}=mkEnemy();m.scale.setScalar(7);m.position.set(0,0,-45);scene.add(m);god={m,ms,hp:1e300,lh:1e300,max:1e300,hit:0,cd:1,wind:0,ph:0,tdBoss:true};enemies.push(god);say('THƯỢNG ĐẾ giáng lâm: máu vô hạn!',2500);flash(GOLD)}
function erase(e){if(e===god){scene.remove(e.m);enemies.splice(enemies.indexOf(e),1);god=null;if(!S.l){S.l=1;keep();say('Ta sẽ là Thượng Đế mới!',4000);flash(0xffffff);shake=30}}else e.hp=0}
function soul(){if(!S.r||cdR>0||paused)return;cdR=window.td3Cd(20);const[x,z]=target();say('Kiếm Hồn Thiên Đạo x1e+500',1500);
 const eye=new THREE.Group();[[6,GOLD],[3.5,0x39e07a],[1.4,0x101000]].forEach(([r,c],i)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,.5,8,40),new THREE.MeshBasicMaterial({color:c,fog:false}));t.position.z=i*.2;eye.add(t)});eye.position.set(x,9,z);scene.add(eye);
 setTimeout(()=>{scene.remove(eye);FXK('ring',{r:30,life:30,col:GOLD});enemies.slice().forEach(e=>{if(e!==god&&!e.dummy&&Math.hypot(e.m.position.x-x,e.m.position.z-z)<30)e.hp=0})},700)}
function wipe(){if(!S.r||cdM>0||paused)return;cdM=window.td3Cd(30);say('XOÁ SỔ VẠN VẬT',1500);flash(0xffffff);const q=player.position;enemies.slice().forEach(e=>{if(!e.dummy&&e.m.position.distanceTo(q)<60){e.cd=4;e.wind=0;erase(e)}})}
function ascend(){if(!S.l)return;form=!form;tune();say(form?'Thái Cực Thượng Đế':'Trở về dạng thường',1500);flash(GOLD)}
addEventListener('keyup',e=>{if(P.sty!==N)return;if(e.code==='KeyR')soul();if(e.code==='KeyL')ascend()},true);
addEventListener('mousedown',e=>{if(e.button===2&&P.sty===N&&S.r){e.stopImmediatePropagation();wipe()}},true);
function menu(){const o=['Kiếm pháp và nhiệm vụ cũ'],f=[()=>window.td3Old()],add=(t,fn)=>{o.push(t);f.push(fn)};
 add('Tầng 3: triệu hồi Thượng Đế',summon);add('Tầng 3: thử thách 5 mini game',trial);
 if(!S.skin)add('Skin Phượng Tước: Thiên Đạo Gia Trì ('+S.gem+'/10 ngọc)',()=>{if(S.gem<10)return toast('Chưa đủ 10 Ngọc Thượng Đế Tướng');S.gem-=10;S.skin=1;keep();tune();say('Phượng Tước Thiên Đạo Gia Trì!',2000)});
 add('Đóng',()=>{});popup('Thiên Môn Thủ Vệ',o,0,i=>f[i]())}
window.td3Old=window.tdTalk;window.tdTalk=menu;
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:72px;top:38%;z-index:40;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);
const bt=[['R',soul,()=>S.r],['M2',wipe,()=>S.r],['L',ascend,()=>S.l]].map(([t,fn,has])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();fn()});bar.appendChild(b);return[b,has]});
const seen=new Set();tune();
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
 if(!paused){cdR-=dt;cdM-=dt}
 bt.forEach(([b,has])=>b.style.display=P.sty===N&&has()?'block':'none');
 if(god){if(MAP!=='tv'){scene.remove(god.m);const i=enemies.indexOf(god);if(i>=0)enemies.splice(i,1);god=null}else god.hp=god.lh=1e300}
 if(MAP==='tv')enemies.forEach(e=>{if(e.hp<=0&&!e.tdBoss&&!e.dummy&&!seen.has(e)){seen.add(e);if(Math.random()<.2){S.gem++;keep();toast('Ngọc Thượng Đế Tướng '+S.gem)}}});else seen.clear()
})();
})();
