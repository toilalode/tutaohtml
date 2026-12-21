// Thử thách Thượng Vị Giới: Tầng 1, Tầng 2 và Thiên Đạo Kiếm Pháp
(function(){
const KEY='tm_thiendao_v1',G0=0xffd646,W=0xffffff;
let S={t1:0,shard:[],own:0,t2:0};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const N=STYLES.length;STYLES.push('Thiên Đạo Kiếm Pháp');STCOL.push(G0);
// [phím, tên, hồi chiêu (giây), bán kính, các nhát chém]
const M=[['z','Thiên Đạo Trảm',6,14,[5e29,5e29,1.5e30]],['x','Thái Cực Phi Không Kiếm',8,22,[8.5e30]],
['c','Lưỡng Nghi Trấn Nhạc',9,18,[3.2e30,3.2e30,9.8e30]],['v','Cấm Pháp Thiên Kiếm',12,24,[2.4e31]],
['b','Toàn Phong Thiên Giáng',15,26,[7.5e31]],['n','Thái Cực Quy Tông',20,34,[4.5e33,9.9e33]],
['f','Thiên Đạo Quy Kiếm',30,60,[1.2e36,1.2e36,1.2e36,1.2e36,5e36]]];
SK[N]={};const DEF={};
for(const [k,n,cd,r,d] of M){SK[N][k]={n,cd:cd*60,sta:20,sp:'td_'+k};DEF['td_'+k]={n,r,d}}
function fx(x,z,r){FXK('ring',{r,life:24,col:G0});FXK('ring',{r:r*.6,life:18,col:W});for(let i=0;i<4;i++)FXK('slash',{x:x+Math.random()*r-r/2,z:z+Math.random()*r-r/2,r:r*.4,col:i%2?W:G0});burst(x,z,18,G0);shake=Math.max(shake,8)}
async function strike(m){P.busy++;try{say(m.n,1200);const [x,z]=target();fx(x,z,m.r*.4);
 for(const d of m.d){await wait(18);fx(x,z,m.r);hit(x,z,m.r,d,.2)}}finally{P.busy--}}
const run0=run;run=function(sp,k0){const m=sp&&DEF[sp.sp];return m?strike(m):run0(sp,k0)};
const save0=save;save=function(){const s=P.sty;if(s===N)P.sty=1;save0();P.sty=s};
let absorbed=0;const hurt0=hurt;hurt=function(d){if(P.sty===N){absorbed+=d;return}return hurt0(d)};
const cd2={t:0,y:0,u:0};
const EX={t:['Thiên Đạo Tỏa Hồn',60,async()=>{for(let i=0;i<6;i++){const q=player.position;fx(q.x,q.z,30);enemies.forEach(e=>{e.wind=0;e.cd=2});hit(q.x,q.z,60,1.2e32,0);await wait(30)}}],
y:['Toái Thái Cực',75,async()=>{const[x,z]=target();fx(x,z,20);await wait(30);flash(W);fx(x,z,40);hit(x,z,40,8.8e35,1);if(Math.random()<.5)enemies.forEach(e=>{if(!e.tdBoss&&!e.boss&&!e.dummy&&e.m.position.distanceTo(player.position)<40)e.hp=0})}],
u:['Phản Thiên Đạo',8,async()=>{const q=player.position,d=Math.max(absorbed,100)*1e75;absorbed=0;flash(G0);fx(q.x,q.z,50);hit(q.x,q.z,80,d,1)}]};
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:12px;top:38%;z-index:40;display:none;flex-direction:column;gap:8px';document.body.appendChild(bar);
const eb={};
function useEx(k){if(P.sty!==N||!S.t2||paused||P.lk>0||P.busy>0||cd2[k]>0)return;cd2[k]=EX[k][1];say(EX[k][0],1200);P.busy++;EX[k][2]().finally(()=>P.busy--)}
for(const k in EX){const b=eb[k]=document.createElement('button');b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();useEx(k)});bar.appendChild(b)}
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(EX[k])useEx(k);if(e.code==='KeyI')talk()});
const sty=()=>{P.sty=N;syncRT();buildBtns();toast('Đang dùng Thiên Đạo Kiếm Pháp')};
let npc=null,near=false,shards=[],mobs=[],boss=null,wave=0;
const btn=document.createElement('button');btn.textContent='Thử Thách Thiên Đạo';btn.style.cssText='position:fixed;left:50%;bottom:30%;transform:translateX(-50%);z-index:41;display:none;padding:10px 18px;border:2px solid #ffd646;border-radius:12px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';document.body.appendChild(btn);
const POS=[[50,20],[-55,30],[30,-60],[-40,-55],[65,-25],[-10,70],[305,-50],[340,-10]];
function foe(x,z,sc,hp,isBoss){const{m,ms}=mkEnemy();m.scale.setScalar(sc);m.position.set(x,0,z);scene.add(m);const e={m,ms,hp,lh:hp,hit:0,cd:1,wind:0,ph:Math.random()*6,tdBoss:isBoss};enemies.push(e);return e}
function drop(e){if(!e)return;const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);scene.remove(e.m)}
function clear(){shards.forEach(s=>scene.remove(s));shards=[];mobs.forEach(drop);mobs=[];drop(boss);boss=null}
function talk(){if(!near||paused||P.busy>0)return;
 const o=[],f=[],add=(t,fn)=>{o.push(t);f.push(fn)};
 if(!S.t1&&!S.own)add('Tầng 1: tìm 8 mảnh vỡ cổ đại',()=>{S.t1=1;keep();toast('Tìm 8 mảnh vỡ (6 ở đảo chính, 2 ở Đảo Mây)')});
 if(S.t1&&!S.own)add('Đổi 8 mảnh lấy Thiên Đạo Kiếm Pháp ('+S.shard.length+'/8)',()=>{if(S.shard.length<8)return toast('Chưa đủ 8 mảnh');S.own=1;keep();clear();sty()});
 if(S.own)add('Dùng Thiên Đạo Kiếm Pháp',sty);
 if(S.own&&!S.t2)add('Tầng 2: hạ Hậu Vệ Bầu Trời',()=>{if(!boss){boss=foe(0,-35,4,3e31,1);say('HẬU VỆ BẦU TRỜI giáng lâm!',2000);flash(G0)}});
 add('Đóng',()=>{});popup('Thử Thách Thiên Đạo',o,0,i=>f[i]())}
btn.onclick=talk;
function mkNpc(){const g=roblox({skin:0xf6e2a0,shirt:0xffffff,pants:0xd4a017,sword:1.4});g.scale.setScalar(1.8);g.position.set(12,0,8);
 const h=new THREE.Mesh(new THREE.TorusGeometry(1.1,.1,8,32),new THREE.MeshBasicMaterial({color:G0,fog:false}));h.position.y=3.2;h.rotation.x=Math.PI/2;g.add(h);scene.add(g);return g}
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused)for(const k in cd2)if(cd2[k]>0)cd2[k]-=dt;
 bar.style.display=P.sty===N&&S.t2?'flex':'none';for(const k in EX)eb[k].textContent=cd2[k]>0?Math.ceil(cd2[k]):k.toUpperCase();
 if(P.sty===N&&!S.own){P.sty=1;syncRT();buildBtns()}
 if(MAP!=='tv'){if(npc){scene.remove(npc);npc=null;clear()}near=false;btn.style.display='none';return}
 if(!npc)npc=mkNpc();
 const q=player.position,busy=P.lk>0||P.cut>0;
 near=Math.hypot(q.x-12,q.z-8)<7;btn.style.display=near&&!busy&&!paused?'block':'none';npc.visible=!busy;
 if(S.t1&&!S.own&&!busy){
  if(!shards.length)POS.forEach(([x,z],i)=>{if(S.shard.includes(i))return;const s=new THREE.Mesh(new THREE.OctahedronGeometry(1.2),new THREE.MeshBasicMaterial({color:0x7affff,fog:false}));s.position.set(x,2,z);s.userData.i=i;scene.add(s);shards.push(s)});
  shards=shards.filter(s=>{s.rotation.y+=dt*2;if(Math.hypot(q.x-s.position.x,q.z-s.position.z)>3.5)return true;S.shard.push(s.userData.i);keep();scene.remove(s);toast('Mảnh vỡ cổ đại '+S.shard.length+'/8');flash(G0);return false});
  mobs=mobs.filter(e=>e.hp>0&&enemies.includes(e));wave-=dt;
  if(wave<=0&&mobs.length<6&&Math.hypot(q.x-12,q.z-8)>15){wave=6;for(let i=0;i<3;i++){const a=Math.random()*6.28;mobs.push(foe(q.x+Math.cos(a)*16,q.z+Math.sin(a)*16,1.3,5e5))}}}
 if(boss){if(boss.hp<=0){boss=null;S.t2=1;keep();say('Nhận chiêu T, Y, U!',2500);flash(G0)}else if(!enemies.includes(boss))boss=null}
})();
})();
