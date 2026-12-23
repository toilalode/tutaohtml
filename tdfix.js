'use strict';
// Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại; sửa M2, K, dịch chuyển của Thiên Đạo Kiếm Pháp
(function(){
const F1=`
const f1hud=document.createElement('div');f1hud.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:141;display:none;font:bold 12px monospace;color:#ffd646;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;white-space:nowrap';document.body.appendChild(f1hud);
function f1start(){f1.got=0;f1.grace=3;wave=3;shards=POS.map(([x,z])=>{const g=new THREE.Group(),c=new THREE.Mesh(new THREE.OctahedronGeometry(1.1),mat(G0,.95)),b=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,30,8,1,true),mat(W,.35));c.position.y=2;b.position.y=15;g.add(c,b);g.position.set(x,0,z);scene.add(g);return g})}
function f1step(dt,q,busy){if(paused)return;
 mobs=mobs.filter(e=>e.hp>0&&enemies.includes(e));
 for(let i=shards.length-1;i>=0;i--){const s=shards[i];s.children[0].rotation.y+=dt*3;if(Math.hypot(q.x-s.position.x,q.z-s.position.z)<3){scene.remove(s);shards.splice(i,1);f1.got++;flash(G0);say('Mảnh Vỡ Cổ Đại '+f1.got+'/8',1800)}}
 if(!shards.length){clear();const first=!S.own;S.own=1;keep();say(first?'Đủ 8 mảnh — nhận Thiên Đạo Kiếm Pháp!':'Đủ 8 mảnh — hoàn thành lại Tầng 1!',3500);return}
 const far=shards.filter(s=>s.position.x>200).length;f1hud.style.display='block';f1hud.textContent='MẢNH VỠ '+f1.got+'/8 · Đảo Chính còn '+(shards.length-far)+' · Đảo Mây còn '+far;
 if(f1.grace>0){f1.grace-=dt;return}
 for(const e of mobs.slice()){const p=e.m.position,dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz);if(l>130){drop(e);mobs.splice(mobs.indexOf(e),1);continue}
  if(!(P.dom5>0||P.tf||P.ap>0)&&l>1.5){p.x+=dx/l*3.2*dt;p.z+=dz/l*3.2*dt}
  if(l<2.1&&q.y<3.5&&P.hp>0){P.hp=0;flash(0xff2a2a);shake=16;clear();say('Quái chạm vào người — bạn đã chết!',3000);return}}
 wave-=dt;
 if(wave<=0&&!busy){wave=1.8;const I=q.x>200?[320,-30,70.5]:[0,0,86];for(let i=0;i<5&&mobs.length<150;i++){const a=Math.random()*6.283,r=18+Math.random()*14;let x=q.x+Math.cos(a)*r-I[0],z=q.z+Math.sin(a)*r-I[1];const d=Math.hypot(x,z);if(d>I[2]){x*=I[2]/d;z*=I[2]/d}x+=I[0];z+=I[1];if(Math.hypot(x-q.x,z-q.z)>10)mobs.push(foe(x,z,1.3,5e5))}}}
`;
PATCHES['thiendao.js']=[
 ['function clear(){f1=null;',"function clear(){f1=null;f1hud.style.display='none';"],
 ['if(f1){','if(f1){f1step(dt,q,busy)}else if(0){'],
 ["'Tầng 1: giết 50 quái'+","'Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại'+"],
 ["f1={n:0};say('Tầng 1: giết 50 quái, không dùng được kiếm pháp',2800)","f1={n:0};f1start();say('Tìm 8 Mảnh Vỡ Cổ Đại. Quái chạm vào là chết!',3200)"],
 ['function talk(){',F1+'function talk(){'],
 ['function useEx(k){',"function useEx(k){if(k==='u'&&P.sty===N&&S.t2&&!(absorbed>0))return toast('Chưa nhận sát thương nào để phản');"],
 ['const sty=()=>{',"const setStyle0=setStyle;setStyle=function(n){if(n===N&&!skinOk())return toast('Thiên Đạo Kiếm Pháp chỉ dùng với Kiếm Phượng Tước có skin Thiên Đạo');return setStyle0(n)};const sty=()=>{"],
 ['else if(P.sty===N&&!S.own){','else if(P.sty===N&&(!S.own||!skinOk())){']];

// K: sát thương 1e+750, mỗi 0,001 giây (vượt giới hạn số của JS nên diệt ngay)
window.tdK=best=>{const c=best.m.position,x=c.x,z=c.z;
 enemies.slice().forEach(e=>{if(!(e.hp>0)||e.max===1e300||Math.hypot(e.m.position.x-x,e.m.position.z-z)>14)return;e.hit=8;if(e.infOn){killInf(e);e.infDmg=Infinity}else e.hp=0})};

const EXTRA={
'thiendao3.js':[
 ["m2Ok:()=>!!(S.r&&kh),","m2Ok:()=>!!(S.r&&kh),wipe:()=>wipe(),"],
 ["c.width=128;c.height=256;","c.width=128;c.height=144;"],
 ["g.createLinearGradient(0,0,0,256)","g.createLinearGradient(0,0,0,144)"],
 ["g.fillRect(0,0,128,256);g.strokeStyle='#ffd646';g.lineWidth=6;g.strokeRect(3,3,122,250);","g.fillRect(0,0,128,144);g.strokeStyle='#ffd646';g.lineWidth=6;g.strokeRect(3,3,122,138);"],
 ["dot(64,132,42,'#ffd646');dot(64,132,37,'#fff');dot(64,132,37,'#14102a',1.5708,4.7124);dot(64,113.5,18.5,'#fff');dot(64,150.5,18.5,'#14102a');dot(64,113.5,5,'#14102a');dot(64,150.5,5,'#fff');","dot(64,72,42,'#ffd646');dot(64,72,37,'#fff');dot(64,72,37,'#14102a',1.5708,4.7124);dot(64,53.5,18.5,'#fff');dot(64,90.5,18.5,'#14102a');dot(64,53.5,5,'#14102a');dot(64,90.5,5,'#fff');"],
 ["new THREE.PlaneGeometry(1.5,2.4)","new THREE.PlaneGeometry(1.28,1.44)"],
 ["m.position.y=-1.2;piv.add(m);piv.position.set(0,2.15,-.34);return piv}","m.position.y=-.72;piv.add(m);piv.position.set(0,1.44,-.2);return piv}"]],
'thiendao4.js':[
 ['wait_=1.5;strike(near_)','wait_=.0001;strike(near_)'],
 ["if(!S.k&&(read('tm_thiendao3_v1').cam||0)>=10){S.k=1;keep();say('Nhận K: Thiên Đạo Cận Kiến!',2500)}",''],
 ['function call(){','window.td4Give=()=>{if(!S.k){S.k=1;keep()}};function call(){'],
 ['Phân thân: đổi 100 ngọc lấy 1 ấn cam, đủ 10 ấn cam để nhận K','Phân thân: đủ 10 ấn cam rồi parkour ở Đảo Mây để nhận K'],
 ['function strike(best){','function strike(best){window.tdK(best);return;'],
 ['const rc=ren.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-((e.clientY-rc.top)/rc.height*2-1)),','const port=VP(),v=new THREE.Vector2((port?e.clientY:e.clientX)/VW()*2-1,-((port?innerWidth-e.clientX:e.clientY)/VH()*2-1)),'],
 ["let last=performance.now();","addEventListener('pointerdown',e=>{if(P.sty!==N||paused)return;const mb=bt.M2||bt.H;if(!mb||!mb.contains(e.target))return;const st=window.td3State;if(!st||!st.wipe)return;e.preventDefault();e.stopImmediatePropagation();st.wipe()},true);let last=performance.now();"],
 ['window.td4Give=','window.td4Figure=figure;window.td4Give=']]};
const load=loadPatched;
loadPatched=function(file){if(EXTRA[file]){PATCHES[file].forEach(p=>p[1]=p[1].split('Tầng 1: giết 50 quái').join('Tầng 1: tìm 8 Mảnh Vỡ Cổ Đại'));PATCHES[file].push(...EXTRA[file])}return load(file)};
})();
