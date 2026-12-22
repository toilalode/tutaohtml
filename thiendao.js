// Thử thách Thượng Vị Giới: Tầng 1, Tầng 2 và Thiên Đạo Kiếm Pháp
(function(){
const KEY='tm_thiendao_v1',G0=0xffd646,W=0xffffff;
let S={t1:0,shard:[],own:0,t2:0,k1:0};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const N=STYLES.length;STYLES.push('Thiên Đạo Kiếm Pháp');STCOL.push(G0);
// [phím, tên, hồi chiêu (giây), bán kính, các nhát chém]
const M=[['z','Thiên Đạo Trảm',6,14,[5e29,5e29,1.5e30]],['x','Thái Cực Phi Không Kiếm',8,22,[8.5e30]],
['c','Lưỡng Nghi Trấn Nhạc',9,18,[3.2e30,3.2e30,9.8e30]],['v','Cấm Pháp Thiên Kiếm',12,24,[2.4e31]],
['b','Toàn Phong Thiên Giáng',15,26,[7.5e31]],['n','Thái Cực Quy Tông',20,34,[4.5e33,9.9e33]],
['f','Thiên Đạo Quy Kiếm',30,60,[1.2e36,1.2e36,1.2e36,1.2e36,5e36]]];
SK[N]={};const DEF={};
for(const [k,n,cd,r,d] of M){SK[N][k]={n,cd:cd*60,sta:20,sp:'td_'+k};DEF['td_'+k]={k,n,r,d}}
const FXS=[],ease=k=>Math.min(1,Math.max(0,k));
function fx(x,z,r){FXK('ring',{r,life:24,col:G0});FXK('ring',{r:r*.6,life:18,col:W});shake=Math.max(shake,8)}
const mat=(c,o=.9,map)=>new THREE.MeshBasicMaterial({color:c,map,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false});
const TJ=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),dot=(x,y,r,f,a=0,b=6.2832)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,a,b);g.fill()};
 dot(128,128,124,'#ffd646');dot(128,128,112,'#fff');dot(128,128,112,'#1a1405',1.5708,4.7124);dot(128,72,56,'#fff');dot(128,184,56,'#1a1405');dot(128,72,15,'#1a1405');dot(128,184,15,'#fff');return new THREE.CanvasTexture(c)})();
function add(o,life,up){scene.add(o);FXS.push({o,t:0,life,up});return o}
const disc=(x,y,z,r,life,flat=true)=>{const m=add(new THREE.Mesh(new THREE.CircleGeometry(r,40),mat(W,.85,TJ)),life,(o,t)=>{o.rotation.z+=.06;o.scale.setScalar(ease(t*4));o.material.opacity=.85*ease((life-t)*3)});m.position.set(x,y,z);if(flat)m.rotation.x=-Math.PI/2;return m};
function sword(len,c=G0){const g=new THREE.Group(),part=(w,h,y,col)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w*.25),mat(col,.95));m.position.y=y;g.add(m)};
 part(len*.09,len*.75,len*.375,c);part(len*.035,len*.75,len*.375,W);part(len*.3,len*.05,len*.77,G0);part(len*.04,len*.2,len*.9,0x8a6a10);return g}
// kiếm mũi chúc xuống, rơi từ độ cao h
const drop_=(x,z,len,h,dur)=>add(sword(len),dur+.5,(o,t)=>{const k=ease(t/dur);o.position.set(x,h*(1-k*k),z);o.rotation.y+=.03}).position.set(x,h,z);
const beam=(x,z,r,h,life,c=G0)=>add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20,1,true),mat(c,.5)),life,(o,t)=>{o.scale.x=o.scale.z=1+Math.sin(t*30)*.12;o.material.opacity=.5*ease((life-t)*4)}).position.set(x,h/2,z);
const boom=(x,y,z,r,tilt=0)=>{for(const[g,c]of[[new THREE.SphereGeometry(1,20,14),G0],[new THREE.TorusGeometry(1.3,.08,6,48),W]]){const m=add(new THREE.Mesh(g,mat(c,.8)),.7,(o,t)=>{o.scale.setScalar(.5+r*ease(t/.5));o.material.opacity=.8*(1-t/.7)});m.position.set(x,y,z);m.rotation.x=1.57+tilt}fx(x,z,r)};
const fly=(h,dur)=>{P.flyN++;P.flyH=h;setTimeout(()=>{P.flyN=Math.max(0,P.flyN-1)},dur*1000)};
const spin=dur=>{const p=player.position;add(new THREE.Group(),dur,(o,t)=>{o.position.set(p.x,p.y+1.5,p.z);o.rotation.y=t*22}).add(...[0,1,2,3].map(i=>{const s=sword(5);s.rotation.z=1.57;s.rotation.y=i*1.57;return s}))};
const W8=n=>wait(n*60);
// mỗi chiêu: hàm dựng hiệu ứng; d(i) = gây nhát sát thương thứ i
const SHOW={
z:async(x,z,d)=>{const p=player.position;disc(p.x,.2,p.z,6,2);for(let i=0;i<2;i++){await W8(.3);fx(p.x,p.z,7);d(i)}drop_(x,z,16,26,.45);await W8(.45);flash(G0);boom(x,1,z,14);d(2)},
x:async(x,z,d)=>{spin(.6);await W8(.6);fly(14,1.4);await W8(.3);const p=player.position,sy=p.y+2,v=new THREE.Vector3(x,22,z);
 add(sword(8),.5,(o,t)=>{o.position.set(p.x,sy,p.z).lerp(v,ease(t/.4));o.lookAt(v);o.rotateX(1.57)});await W8(.45);boom(x,22,z,18);disc(x,30,z,14,2.5);beam(x,z,2,30,.8);d(0)},
c:async(x,z,d)=>{for(let i=0;i<2;i++){FXK('slash',{x,z,r:10,col:i?W:G0});const s=add(sword(10),.3,(o,t)=>{o.rotation.z=(i?-1:1)*(1.8-t*12)});s.position.set(x,3,z);await W8(.35);d(i)}
 disc(x,.2,z,12,1.5);beam(x,z,5,18,.6);await W8(.3);drop_(x,z,22,34,.35);await W8(.35);flash(W);boom(x,1,z,18);d(2)},
v:async(x,z,d)=>{const p=player.position;for(let i=0;i<5;i++){const s=add(sword(6),1.6,(o,t)=>{o.position.y=8+Math.sin(t*5+i)*.4});s.position.set(p.x+(i-2)*2.5,8,p.z)}await W8(.7);
 const a=new THREE.Vector3(p.x,p.y+2,p.z),b=new THREE.Vector3(x,2,z),l=add(new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,a.distanceTo(b)||1,12),mat(G0,.8)),.7,(o,t)=>{o.scale.x=o.scale.z=1+Math.sin(t*40)*.2});l.position.copy(a).lerp(b,.5);l.lookAt(b);l.rotateX(1.57);
 enemies.forEach(e=>{if(e.m.position.distanceTo(b)<24){e.cd=5;e.wind=0}});disc(x,9,z,6,3);toast('Cấm pháp: địch bị câm lặng');await W8(.5);FXK('slash',{x,z,r:20,col:G0});boom(x,2,z,16);d(0)},
b:async(x,z,d)=>{spin(1);fly(20,1.6);await W8(1);disc(x,.2,z,16,2);beam(x,z,7,40,.8);drop_(x,z,26,40,.4);await W8(.4);flash(G0);boom(x,1,z,26);d(0)},
n:async(x,z,d)=>{const p=player.position;disc(p.x,.2,p.z,10,3);disc(x,.3,z,14,3);beam(p.x,p.z,3,30,1);enemies.forEach(e=>{e.cd=4;e.wind=0});await W8(1);fly(16,1.6);await W8(.4);boom(x,2,z,28,.6);d(0);
 await W8(.4);const s=add(sword(9),.8,(o,t)=>{o.position.set(p.x,p.y+30*(1-ease(t/.5)),p.z)});s.position.set(p.x,p.y+30,p.z);await W8(.8);FXK('slash',{x,z,r:30,col:W});flash(W);await W8(.35);boom(x,2,z,34);d(1)},
f:async(x,z,d)=>{const p=player.position,cx=p.x,cz=p.z;disc(cx,.2,cz,18,5);['☰','☷','☳','☴','☵','☲','☶','☱'].forEach((q,i)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#ffd646';g.font='bold 110px serif';g.textAlign='center';g.fillText(q,64,104);
  add(new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false})),4.5,(o,t)=>{const a=i*.785+t;o.position.set(cx+Math.cos(a)*14,6,cz+Math.sin(a)*14);o.scale.setScalar(4*ease(t*2-i*.15))})});
 await W8(1.4);[0x7affff,0xff3a1a,0xb27aff,0x50e696].forEach((c,i)=>{const a=i*1.57,s=add(sword(12,c),1.8,(o,t)=>{const k=ease((t-.8)/.5);o.position.set(cx+Math.cos(a)*10*(1-k),14*(1-k),cz+Math.sin(a)*10*(1-k))});s.position.set(cx+Math.cos(a)*10,14,cz+Math.sin(a)*10);say(['Ảo Nghĩa Càn Khôn','Ảo Nghĩa Chấn Tốn','Ảo Nghĩa Khảm Ly','Ảo Nghĩa Cấn Đoài'][i],600)});
 for(let i=0;i<4;i++){await W8(.45);boom(cx,1,cz,10+i*3);d(i)}drop_(cx,cz,30,40,.4);await W8(.4);const dx=x-cx,dz=z-cz,L=Math.hypot(dx,dz)||1;
 const ln=add(new THREE.Mesh(new THREE.BoxGeometry(3,.3,50),mat(G0,.9)),1.2,(o,t)=>{o.scale.z=ease(t*5)});ln.position.set(cx+dx/L*25,.3,cz+dz/L*25);ln.rotation.y=Math.atan2(dx,dz);
 await W8(.6);flash(W);for(let i=1;i<=4;i++)boom(cx+dx/L*i*11,2,cz+dz/L*i*11,16);shake=24;d(4)}};
async function strike(m){P.busy++;P.lk++;try{say(m.n,1400);const[x,z]=target();await SHOW[m.k](x,z,i=>hit(x,z,m.r,m.d[i],.2))}finally{P.busy--;P.lk=Math.max(0,P.lk-1)}}
const run0=run;run=function(sp,k0){if(f1&&sp)return toast('Tầng 1: không dùng được kiếm pháp');if(P.sty===N&&sp&&!skinOk())return toast('Thiên Đạo Kiếm Pháp chỉ dùng với Kiếm Phượng Tước có skin Thiên Đạo');const m=sp&&DEF[sp.sp];return m?strike(m):run0(sp,k0)};
const save0=save;save=function(){const s=P.sty;if(s===N)P.sty=1;save0();P.sty=s};
let absorbed=0;const hurt0=hurt;hurt=function(d){if(P.sty===N){absorbed+=d;return}return hurt0(d)};
const cd2={t:0,y:0,u:0};
const EX={t:['Thiên Đạo Tỏa Hồn',60,async()=>{for(let i=0;i<6;i++){const q=player.position;disc(q.x,.3,q.z,24,.6);beam(q.x,q.z,2,20,.5);enemies.forEach(e=>{e.wind=0;e.cd=2});hit(q.x,q.z,60,1.2e32,0);await wait(30)}}],
y:['Toái Thái Cực',75,async()=>{const[x,z]=target();disc(x,6,z,8,1,false);await wait(30);flash(W);boom(x,2,z,34);hit(x,z,40,8.8e35,1);if(Math.random()<.5)enemies.forEach(e=>{if(!e.tdBoss&&!e.boss&&!e.dummy&&e.m.position.distanceTo(player.position)<40)e.hp=0})}],
u:['Phản Thiên Đạo',8,async()=>{const q=player.position,d=Math.max(absorbed,100)*1e75;absorbed=0;flash(G0);boom(q.x,2,q.z,40);hit(q.x,q.z,80,d,1)}]};
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:12px;top:38%;z-index:40;display:none;flex-direction:column;gap:8px';document.body.appendChild(bar);
const eb={};
function useEx(k){if(P.sty!==N||!S.t2||paused||P.lk>0||P.busy>0||cd2[k]>0)return;cd2[k]=EX[k][1];say(EX[k][0],1200);P.busy++;EX[k][2]().finally(()=>P.busy--)}
for(const k in EX){const b=eb[k]=document.createElement('button');b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();useEx(k)});bar.appendChild(b)}
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(P.sty===N&&'rtyukl'.includes(k)&&k.length===1){e.stopImmediatePropagation();if(EX[k])useEx(k)}},true);
const active=()=>MAP==='tv'&&!!boss&&skinOk();
const sty=()=>{if(!skinOk())return toast('Thiên Đạo Kiếm Pháp chỉ dùng với Kiếm Phượng Tước có skin Thiên Đạo');P.sty=N;syncRT();buildBtns();toast('Đang dùng Thiên Đạo Kiếm Pháp')};
let shards=[],mobs=[],boss=null,wave=0,f1=null;
const skinOk=()=>{try{const d=JSON.parse(localStorage.getItem('tm_thiendao3_v1')||'{}');return P.sw===4&&!!d.skin&&d.skinOn!==0}catch(e){return false}};
const POS=[[50,20],[-55,30],[30,-60],[-40,-55],[65,-25],[-10,70],[305,-50],[340,-10]];
function foe(x,z,sc,hp,isBoss){const{m,ms}=mkEnemy();m.scale.setScalar(sc);m.position.set(x,0,z);scene.add(m);const e={m,ms,hp,lh:hp,hit:0,cd:1,wind:0,ph:Math.random()*6,tdBoss:isBoss};enemies.push(e);return e}
function drop(e){if(!e)return;const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);scene.remove(e.m)}
function clear(){f1=null;shards.forEach(s=>scene.remove(s));shards=[];mobs.forEach(drop);mobs=[];drop(boss);boss=null}
function talk(){if(paused||P.busy>0)return;
 const o=[],f=[],add=(t,fn)=>{o.push(t);f.push(fn)};
 add('Tầng 1: giết 50 quái'+(S.own?' (làm lại)':''),()=>{if(f1||boss)return toast('Đang trong thử thách');clear();f1={n:0};say('Tầng 1: giết 50 quái, không dùng được kiếm pháp',2800);flash(G0)});
 if(S.own)add('Dùng Thiên Đạo Kiếm Pháp',sty);
 if(S.own)add('Tầng 2: hạ Tướng Bầu Trời'+(S.t2?' (làm lại)':''),()=>{if(f1||boss)return toast('Đang trong thử thách');if(!skinOk())return toast('Cần Kiếm Phượng Tước có skin Thiên Đạo');boss=foe(0,-35,4,3e31,1);say('TƯỚNG BẦU TRỜI giáng lâm!',2000);flash(G0)});
 add('Rời Thượng Vị Giới',()=>setMap('main'));add('Đóng',()=>{});popup('Thiên Môn Thủ Vệ',o,0,i=>f[i]())}
window.tdTalk=talk;
if(P.sty===N){syncRT();buildBtns()}
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused)for(const k in cd2)if(cd2[k]>0)cd2[k]-=dt;
 bar.style.display=P.sty===N&&S.t2?'flex':'none';for(const k in EX)eb[k].textContent=cd2[k]>0?Math.ceil(cd2[k]):k.toUpperCase();
 for(let i=FXS.length-1;i>=0&&!paused;i--){const e=FXS[i];e.t+=dt;if(e.up)e.up(e.o,e.t);if(e.t>=e.life){scene.remove(e.o);FXS.splice(i,1)}}
 if(active()){if(P.sty!==N){P.sty=N;syncRT();buildBtns()}}else if(P.sty===N&&!S.own){P.sty=1;syncRT();buildBtns()}
 if(P.sty===N)for(const el of $('btns').parentNode.querySelectorAll('#btns button,#colL button,#colR button')){const b=el.querySelector('b');if(b&&'RTYUKL'.includes(b.textContent)&&b.textContent.length===1)el.style.display='none'}
 if(MAP!=='tv'){if(shards.length||mobs.length||boss||f1)clear();return}
 const q=player.position,busy=P.lk>0||P.cut>0;
 if(f1){
  const dead=mobs.filter(e=>e.hp<=0).length;
  mobs=mobs.filter(e=>e.hp>0&&enemies.includes(e));
  if(dead){f1.n+=dead;const o=Math.floor(S.k1/40);S.k1=Math.min(120,S.k1+dead);const nw=Math.floor(S.k1/40);keep();if(nw>o)say('Nhận ấn phân thân '+nw+'/3',2500);toast('Tầng 1: '+Math.min(50,f1.n)+'/50 · K: '+S.k1+'/120')}
  if(f1.n>=50){clear();if(!S.own){S.own=1;keep();say('Hoàn thành Tầng 1 — nhận Thiên Đạo Kiếm Pháp!',3000)}else say('Hoàn thành lại Tầng 1!',2500);flash(G0)}
  else{wave-=dt;
  if(wave<=0&&mobs.length<6&&!busy&&Math.hypot(q.x,q.z+8)>15){wave=6;for(let i=0;i<3;i++){const a=Math.random()*6.28;mobs.push(foe(q.x+Math.cos(a)*16,q.z+Math.sin(a)*16,1.3,5e5))}}}}
 if(boss){if(boss.hp<=0){boss=null;if(!S.t2){S.t2=1;keep();say('Nhận chiêu T, Y, U!',2500)}flash(G0)}else if(!enemies.includes(boss))boss=null}
})();
})();
