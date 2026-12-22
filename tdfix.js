'use strict';
// Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại; sửa M2, K, dịch chuyển của Thiên Đạo Kiếm Pháp
(function(){
const F1=`
const f1hud=document.createElement('div');f1hud.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:141;display:none;font:bold 12px monospace;color:#ffd646;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;white-space:nowrap';document.body.appendChild(f1hud);
function f1start(){f1.got=0;f1.grace=3;wave=3;shards=POS.map(([x,z])=>{const g=new THREE.Group(),c=new THREE.Mesh(new THREE.OctahedronGeometry(1.1),mat(G0,.95)),b=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,30,8,1,true),mat(W,.35));c.position.y=2;b.position.y=15;g.add(c,b);g.position.set(x,0,z);scene.add(g);return g})}
function f1step(dt,q,busy){if(paused)return;
 const dead=mobs.filter(e=>e.hp<=0).length;mobs=mobs.filter(e=>e.hp>0&&enemies.includes(e));
 if(dead){const o=Math.floor(S.k1/40);S.k1=Math.min(120,S.k1+dead);const nw=Math.floor(S.k1/40);keep();if(nw>o)say('Nhận ấn phân thân '+nw+'/3',2500)}
 for(let i=shards.length-1;i>=0;i--){const s=shards[i];s.children[0].rotation.y+=dt*3;if(Math.hypot(q.x-s.position.x,q.z-s.position.z)<3){scene.remove(s);shards.splice(i,1);f1.got++;flash(G0);say('Mảnh Vỡ Cổ Đại '+f1.got+'/8',1800)}}
 if(!shards.length){clear();const first=!S.own;S.own=1;keep();say(first?'Đủ 8 mảnh — nhận Thiên Đạo Kiếm Pháp!':'Đủ 8 mảnh — hoàn thành lại Tầng 1!',3500);return}
 const far=shards.filter(s=>s.position.x>200).length;f1hud.style.display='block';f1hud.textContent='MẢNH VỠ '+f1.got+'/8 · Đảo Chính còn '+(shards.length-far)+' · Đảo Mây còn '+far;
 if(f1.grace>0){f1.grace-=dt;return}
 for(const e of mobs.slice()){const p=e.m.position,dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz);if(l>130){drop(e);mobs.splice(mobs.indexOf(e),1);continue}
  if(!(P.dom5>0||P.tf||P.ap>0)&&l>1.5){p.x+=dx/l*3.2*dt;p.z+=dz/l*3.2*dt}
  if(l<2.1&&q.y<3.5&&P.hp>0){P.hp=0;flash(0xff2a2a);shake=16;clear();say('Quái chạm vào người — bạn đã chết!',3000);return}}
 wave-=dt;
 if(wave<=0&&!busy){wave=1.8;const I=q.x>200?[320,-30,47]:[0,0,86];for(let i=0;i<5&&mobs.length<150;i++){const a=Math.random()*6.283,r=18+Math.random()*14;let x=q.x+Math.cos(a)*r-I[0],z=q.z+Math.sin(a)*r-I[1];const d=Math.hypot(x,z);if(d>I[2]){x*=I[2]/d;z*=I[2]/d}x+=I[0];z+=I[1];if(Math.hypot(x-q.x,z-q.z)>10)mobs.push(foe(x,z,1.3,5e5))}}}
`;
PATCHES['thiendao.js']=[
 ['function clear(){f1=null;',"function clear(){f1=null;f1hud.style.display='none';"],
 ['if(f1){','if(f1){f1step(dt,q,busy)}else if(0){'],
 ["'Tầng 1: giết 50 quái'+","'Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại'+"],
 ["f1={n:0};say('Tầng 1: giết 50 quái, không dùng được kiếm pháp',2800)","f1={n:0};f1start();say('Tìm 8 Mảnh Vỡ Cổ Đại. Quái chạm vào là chết!',3200)"],
 ['function talk(){',F1+'function talk(){']];

// K: sát thương 1e+750, mỗi 0,001 giây (vượt giới hạn số của JS nên diệt ngay)
let tag=null,tagT=0;
window.tdK=best=>{const c=best.m.position,x=c.x,z=c.z;let n=0;
 enemies.slice().forEach(e=>{if(!(e.hp>0)||e.max===1e300||Math.hypot(e.m.position.x-x,e.m.position.z-z)>14)return;e.hit=8;n++;if(e.infOn)killInf(e);else e.hp=0});
 if(!n)return;
 if(!tag){tag=document.createElement('div');tag.style.cssText='position:fixed;left:50%;top:30%;transform:translateX(-50%);z-index:141;font:bold 26px monospace;color:#ffd646;text-shadow:0 0 4px #000;pointer-events:none';document.body.appendChild(tag)}
 tag.textContent='-1e+750';tag.style.display='block';clearTimeout(tagT);tagT=setTimeout(()=>tag.style.display='none',600)};

const EXTRA={
'thiendao3.js':[
 ["['M2',wipe,()=>false]","['M2',wipe,()=>S.r]"],
 ["if(!kh)return toast('Bật Kiếm Hồn (R) trước');",'if(!kh){kh=1;flash(GOLD)}']],
'thiendao4.js':[
 ['wait_=1.5;strike(near_)','wait_=.001;strike(near_)'],
 ['function strike(best){','function strike(best){window.tdK(best);return;'],
 ['const rc=ren.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-((e.clientY-rc.top)/rc.height*2-1)),','const port=VP(),v=new THREE.Vector2((port?e.clientY:e.clientX)/VW()*2-1,-((port?innerWidth-e.clientX:e.clientY)/VH()*2-1)),']]};
const load=loadPatched;
loadPatched=function(file){if(EXTRA[file]){PATCHES[file].forEach(p=>p[1]=p[1].split('Tầng 1: giết 50 quái').join('Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại'));PATCHES[file].push(...EXTRA[file])}return load(file)};
})();
