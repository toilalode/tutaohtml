(function(){
const KEY='tm_thiendao4_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={k:0,orb:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const godForm=()=>SK[N].z.cd===0;
let absorbed=0,clone=null,orb=null,wait_=0,next=0;
const hurt0=hurt;hurt=function(d){if(P.sty===N)absorbed+=d;return hurt0(d)};
const hit0=hit;hit=function(...a){if(P.sty===N&&godForm())a[2]=1000;return hit0(...a)};
function use(k){if(paused||P.sty!==N)return;
 if(k==='k')return call();
 if(!read('tm_thiendao_v1').t2)return;
 const q=player.position;flash(GOLD);
 if(k==='t'){say('Thiên Đạo Tỏa Hồn',900);enemies.forEach(e=>{e.wind=0;e.cd=3});FXK('ring',{r:60,life:30,col:GOLD});hit(q.x,q.z,60,1.2e32,0)}
 if(k==='y'){say('Toái Thái Cực',900);const[x,z]=target();FXK('ring',{r:40,life:30,col:0xffffff});shake=20;hit(x,z,40,8.8e35,1);if(Math.random()<.5)enemies.forEach(e=>{if(!e.tdBoss&&!e.boss&&!e.dummy&&e.m.position.distanceTo(q)<40)e.hp=0})}
 if(k==='u'){say('Phản Thiên Đạo',900);FXK('ring',{r:80,life:30,col:GOLD});hit(q.x,q.z,80,Math.max(absorbed,100)*1e75,1);absorbed=0}}
window.td4Key=use;
function figure(){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.65,fog:false});
 const part=(geo,x,y)=>{const p=new THREE.Mesh(geo,m);p.position.set(x,y,0);g.add(p)};
 part(new THREE.SphereGeometry(.9,16,12),0,3.6);part(new THREE.BoxGeometry(1.1,1.4,.6),0,2);
 for(const s of[-1,1]){part(new THREE.BoxGeometry(.3,1.5,.3),s*.8,2);part(new THREE.BoxGeometry(.35,1.3,.35),s*.3,.65)}
 return g}
function call(){if(!S.k)return toast('Phân thân: xong tầng 1, 2 rồi nhặt 3 ấn ở Đảo Mây');
 if(clone){scene.remove(clone);clone=null;return toast('Đã thu phân thân')}
 clone=figure();clone.position.copy(player.position);scene.add(clone);say('Thiên Đạo Cận Kiến',1500);flash(GOLD)}
const MOVES=[['Trảm',1.5e30],['Phi Không Kiếm',8.5e30],['Trấn Nhạc',9.8e30],['Cấm Pháp',2.4e31],['Toàn Phong',7.5e31]];
function strike(){let best=null,d=60;enemies.forEach(e=>{const l=e.m.position.distanceTo(clone.position);if(e.hp>0&&!e.dummy&&l<d){d=l;best=e}});if(!best)return;
 const[n,v]=MOVES[next++%MOVES.length],p=best.m.position;toast('Phân thân: '+n);FXK('slash',{x:p.x,z:p.z,r:14,col:GOLD});hit(p.x,p.z,14,v*2,.2)}
function blink(){if(!godForm()||paused||P.sty!==N)return;const[x,z]=target();player.position.x=x;player.position.z=z+4;FXK('ring',{r:20,life:20,col:0xffffff});flash(GOLD);hit(x,z,30,5e36,1)}
const old=[...document.body.children].find(d=>d.style.right==='12px'&&d.style.top==='38%');if(old)old.style.visibility='hidden';
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:12px;top:38%;z-index:41;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);
const btns=['T','Y','U','K','⚡'].map(t=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:36px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();t==='⚡'?blink():use(t.toLowerCase())});bar.appendChild(b);return b});
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat)blink()});
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
 const on=P.sty===N,t2=on&&read('tm_thiendao_v1').t2;
 btns.forEach((b,i)=>b.style.display=on&&(i<3?t2:i===3?S.k:godForm())?'block':'none');
 if(orb&&MAP!=='tv'){scene.remove(orb);orb=null}
 if(paused)return;
 const q=player.position,tv=read('tm_thuongvi_v1');
 if(!S.k&&MAP==='tv'&&tv.f1&&tv.f2){
  if(!orb){orb=new THREE.Mesh(new THREE.OctahedronGeometry(1.5),new THREE.MeshBasicMaterial({color:0xff9a20,fog:false}));orb.position.set(320+(Math.random()-.5)*40,2,-30+(Math.random()-.5)*40);scene.add(orb)}
  orb.rotation.y+=dt*3;
  if(Math.hypot(q.x-orb.position.x,q.z-orb.position.z)<3.5){scene.remove(orb);orb=null;S.orb++;if(S.orb>=3){S.k=1;say('Nhận K: Thiên Đạo Cận Kiến!',2500)}else toast('Ấn phân thân '+S.orb+'/3');keep()}}
 if(clone){clone.position.lerp(new THREE.Vector3(q.x+3,q.y,q.z+2),Math.min(1,dt*4));wait_-=dt;if(wait_<=0){wait_=1.5;strike()}}
})();
})();
