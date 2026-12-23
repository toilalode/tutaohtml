'use strict';
// Parkour Đảo Mây lấy K, cutscene Phân Thân / Kiếm Hồn, 2 NPC trải nghiệm ở Thượng Vị Giới
(function(){
const GOLD=0xffd646,C={x:320,z:-30},ORB=[4,9,14,19,24,29,34,38,42,45],IDLE=6;
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const hasK=()=>!!rd('tm_thiendao4_v1').k,cams=()=>rd('tm_thiendao3_v1').cam||0;
const mat=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:o!=null,opacity:o==null?1:o,side:THREE.DoubleSide,fog:false,depthWrite:o==null});
const ease=k=>k*k*(3-2*k),show=(el,b)=>{el.style.display=b?'block':'none'};
let park=null,cs=null,camOv=null,myLock=0,npcs=[],near=null,okT=0,eyeObj=null,figure=null,spirit=null;
const lock=()=>{if(!myLock){myLock=1;P.lk=(P.lk||0)+1}},unlock=()=>{if(myLock){myLock=0;P.lk=Math.max(0,(P.lk||0)-1)}};
const free=o=>{scene.remove(o);o.traverse(c=>{if(c.geometry)c.geometry.dispose();if(c.material&&c.material.dispose)c.material.dispose()})};

// ---------- mô hình ----------
function mkEye(){const g=new THREE.Group(),rings=[];
 [[3.2,.12,0xffe600],[2.6,.09,0xffd000],[2,.1,0xfff04a],[3.7,.07,0xffc400]].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r[0],r[1],8,48),mat(r[2],.9));m.rotation.set(i*.5,i*.9,i*.3);g.add(m);rings.push({m,k:.5+i*.2,a:i%2?'y':'x'})});
 const d=new THREE.Mesh(new THREE.CircleGeometry(1.1,32),mat(0x2a1200));g.add(d);
 const ir=new THREE.Mesh(new THREE.RingGeometry(.35,.8,28),mat(0x39e07a));ir.position.z=.05;g.add(ir);
 const pu=new THREE.Mesh(new THREE.CircleGeometry(.3,20),mat(0x0b2a14));pu.position.z=.08;g.add(pu);
 g.userData.rings=rings;return g}
const spinEye=(g,dt)=>g.userData.rings.forEach(r=>{r.m.rotation[r.a]+=dt*r.k});
function mkSword(){const g=new THREE.Group(),add=(geo,c,y,o)=>{const m=new THREE.Mesh(geo,mat(c,o));m.position.y=y;g.add(m);return m};
 add(new THREE.BoxGeometry(.35,4,.1),0xfff6c0,-1.2);
 add(new THREE.ConeGeometry(.18,.7,4),0xffffff,-3.5).rotation.x=Math.PI;
 add(new THREE.BoxGeometry(1.3,.18,.18),GOLD,.85);
 add(new THREE.BoxGeometry(.16,.9,.16),0xffc030,1.5);
 add(new THREE.TorusGeometry(1.6,.05,6,32),GOLD,0,.7).rotation.x=Math.PI/2;
 return g}
function mkNpc(label,shirt,x,z,fn){
 const g=roblox({skin:0xf6e2a0,shirt,pants:0x5a4a20,sword:1.4});g.scale.setScalar(1.7);g.position.set(x,0,z);
 const c=document.createElement('canvas');c.width=512;c.height=96;const t=c.getContext('2d');t.font='bold 40px "Courier New",monospace';t.textAlign='center';t.lineWidth=6;t.strokeStyle='#000';t.strokeText(label,256,60);t.fillStyle='#ffd646';t.fillText(label,256,60);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));sp.scale.set(5.2,.98,1);sp.position.y=3.5;sp.renderOrder=20;g.add(sp);scene.add(g);
 return{g,fn,x,z}}

// ---------- giao diện ----------
const btn=document.createElement('button');btn.textContent='NÓI CHUYỆN';
btn.style.cssText='position:fixed;right:76px;bottom:122px;z-index:140;display:none;padding:10px 14px;border:2px solid #ffd646;border-radius:10px;background:#1a1405;color:#ffd646;font:bold 14px monospace';
document.body.appendChild(btn);
const hud=document.createElement('div');
hud.style.cssText='position:fixed;left:50%;top:48px;transform:translateX(-50%);z-index:141;display:none;font:bold 13px monospace;color:#ffd646;text-shadow:0 0 3px #000,0 0 3px #000;white-space:nowrap;text-align:center';
const hudT=document.createElement('div'),quit=document.createElement('button');
quit.textContent='Thoát parkour';quit.style.cssText='margin-top:6px;padding:6px 10px;border:2px solid #ffd646;border-radius:8px;background:#1a1405;color:#ffd646;font:bold 12px monospace';
quit.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(park&&!cs)endPark(true)});
hud.append(hudT,quit);document.body.appendChild(hud);
const later=f=>setTimeout(f,0);

// ---------- cutscene ----------
window.tdCS=(type,demo)=>new Promise(res=>startCS(type,!!demo,res));
function startCS(type,demo,res){
 if(cs||MAP!=='tv'){res(false);return}
 const q=player.position;
 cs={type,demo,t:0,res,x:q.x,y:q.y,z:q.z,a:.5,s:{}};
 lock();P.cut=Math.max(P.cut,2);
 eyeObj=mkEye();scene.add(eyeObj);
 if(type==='clone'){figure=roblox({skin:0xfff0c8,shirt:0xffd646,pants:0xcfae3c});
  const h=new THREE.Mesh(new THREE.TorusGeometry(.6,.04,6,24),mat(GOLD));h.position.y=2.4;figure.add(h);figure.visible=false;scene.add(figure)}
 else{spirit=mkSword();spirit.visible=false;scene.add(spirit)}}
function endCS(){
 if(eyeObj){free(eyeObj);eyeObj=null}if(figure){free(figure);figure=null}if(spirit){free(spirit);spirit=null}
 camOv=null;unlock();P.cut=0;const r=cs&&cs.res;cs=null;if(r)r(true)}
function csStep(dt){
 const c=cs,t=c.t+=dt,e=eyeObj;
 P.cut=Math.max(P.cut,2);P.inv=Math.max(P.inv,10);P.vy=0;
 const ev=(k,tm,fn)=>{if(!c.s[k]&&t>=tm){c.s[k]=1;fn()}};
 let ly=3,cy=3.2;spinEye(e,dt*(1+t*.3));
 if(c.type==='clone'){
  if(t<1.6){e.position.set(c.x,c.y+24,c.z);e.scale.setScalar(1.3);ly=12;ev('a',.2,()=>say('Thiên Đạo: Ngươi đã vượt qua thử thách của ta.',2800))}
  else if(t<3.6){const k=ease((t-1.6)/2);e.position.set(c.x,c.y+24-19*k,c.z);e.scale.setScalar(1.3-.6*k);ly=12-9*k;ev('b',1.7,()=>say('Thiên Đạo: Ta sẽ làm phân thân của ngươi.',2800))}
  else if(t<5){const k=Math.min(1,(t-3.6)/.5),g=Math.min(1,(t-3.6)/.7);e.position.set(c.x,c.y+5,c.z);e.scale.setScalar(Math.max(.001,.7*(1-k)));
   ev('c',3.6,()=>{flash(GOLD);shake=Math.max(shake,8);figure.visible=true});
   figure.position.set(c.x+2.4,c.y,c.z);figure.rotation.y=-Math.PI/2;figure.scale.setScalar(.01+1.3*ease(g));ly=3}
  else if(t<6.9){e.visible=false;if(!c.s.f)figure.visible=true;const k=ease(Math.min(1,(t-5)/1.5));figure.position.set(c.x+2.4*(1-k),c.y,c.z);figure.scale.setScalar(Math.max(.01,1.3*(1-.9*k)));ly=2.5;
   ev('d',5.1,()=>say('Nhận K: Thiên Đạo Cận Kiến!',2800));ev('f',6.3,()=>{flash(0xffffff);figure.visible=false})}
  else return endCS()}
 else{cy=1.8;
  if(t<2){e.position.set(c.x,c.y+26,c.z);e.scale.setScalar(2);ly=14;ev('a',.2,()=>say('Thiên Đạo: Ngươi đã vượt qua thử thách.',2800))}
  else if(t<3.8){const k=ease((t-2)/1.8);e.position.set(c.x,c.y+26-22.5*k,c.z);e.scale.setScalar(2-1.4*k);ly=14-11*k;ev('b',2.1,()=>say('Thiên Đạo: Ta sẽ làm kiếm hồn của ngươi.',2800))}
  else if(t<5.2){e.visible=false;spirit.visible=true;spirit.position.set(c.x,c.y+4.2+Math.sin(t*4)*.15,c.z);spirit.rotation.y+=dt*6;ly=3;ev('c',3.8,()=>{flash(GOLD);shake=Math.max(shake,8)})}
  else if(t<6.1){const k=ease((t-5.2)/.8);spirit.position.set(c.x,c.y+4.2-3*Math.min(1,k),c.z);spirit.rotation.y+=dt*14;ly=2;ev('f',5.95,()=>{flash(0xffffff);shake=Math.max(shake,12);spirit.visible=false})}
  else if(t<8.4){ly=2;ev('d',6.1,()=>say('Hãy dùng M2 Xoá Sổ, xoá sổ Thượng Đế cho ta!',3600))}
  else return endCS()}
 const a=c.a+t*.12,D=12,cx=c.x+Math.sin(a)*D,cz=c.z+Math.cos(a)*D;
 camOv=[cx,c.y+cy,cz,c.x,c.y+ly,c.z];e.lookAt(cx,c.y+cy,cz)}
const rr=ren.render.bind(ren);
ren.render=function(s,c){if(camOv&&MAP==='tv'){c.position.set(camOv[0],camOv[1],camOv[2]);c.lookAt(camOv[3],camOv[4],camOv[5])}return rr(s,c)};

// ---------- parkour ----------
function course(){
 const pl=[],rises=[.5,.8,.9,.7,.9,.6,.9,.8,.9,.5,.8,.9,.7,.9,.8];
 let th=Math.PI,r=53,y=.5;
 for(let i=0;i<46;i++){
  const sp=i%2?7.2:6.4,sz=i<30?4.2:3.8;
  if(i>0){th+=sp/r;r-=.8;y+=rises[i%rises.length]}
  pl.push({x:C.x+Math.cos(th)*r,z:C.z+Math.sin(th)*r,y,h:sz/2})}
 const L=pl[45],tx=-Math.sin(th),tz=Math.cos(th),d=L.h+2.8+7;
 pl.push({x:L.x+tx*d,z:L.z+tz*d,y:L.y+.8,h:7,fin:1});
 return pl}
function startPark(demo){
 if(park||cs||paused||MAP!=='tv')return;
 const pl=course(),g=new THREE.Group(),orbs=[],fin=pl[46];
 const geoC={};
 pl.forEach((p,i)=>{const w=p.h*2,k=w+'';const geo=geoC[k]||(geoC[k]=new THREE.BoxGeometry(w,.5,w));
  const m=new THREE.Mesh(geo,mat(p.fin?0xfff0b0:0xf6fbff));m.position.set(p.x,p.y-.25,p.z);g.add(m);
  const e=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.12,w+.3),mat(GOLD));e.position.set(p.x,p.y-.55,p.z);g.add(e)});
 ORB.forEach(i=>{const p=pl[i],o=new THREE.Group();
  o.add(new THREE.Mesh(new THREE.SphereGeometry(.45,14,10),mat(0xff8a1a)));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.85,.07,6,28),mat(0xffc060,.85));ring.rotation.x=Math.PI/2;o.add(ring);
  o.position.set(p.x,p.y+1.4,p.z);o.userData.ring=ring;g.add(o);orbs.push(o)});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,fin.y+80,12,1,true),mat(0xfff0a0,.2));beam.position.set(fin.x,(fin.y+80)/2,fin.z);g.add(beam);
 const eye=mkEye();eye.scale.setScalar(2.4);eye.position.set(fin.x,fin.y+26,fin.z);g.add(eye);
 scene.add(g);
 park={pl,g,orbs,eye,fin,demo,got:0,maxPl:-1,idle:0,lx:0,ly:0,lz:0,py:0,fin_:0};
 tp(0);flash(0xffffff);show(hud,true);
 say(demo?'Parkour (trải nghiệm, không nhận thưởng): nhặt đủ 10 ấn cam rồi vào Thiên Đạo!':'Parkour: nhặt đủ 10 ấn cam, không bỏ sót, rồi vào Thiên Đạo trên đỉnh!',3600)}
function tp(i){const p=park.pl[i],q=player.position;q.set(p.x,p.y,p.z);P.vy=0;P.ground=true;park.py=p.y;park.lx=p.x;park.ly=p.y;park.lz=p.z;park.idle=0;if(i>park.maxPl)park.maxPl=i}
function die(msg){
 const k=park;flash(0xff2a2a);shake=Math.max(shake,14);say(msg+' — Bạn đã chết, parkour lại từ đầu!',2800);
 k.got=0;k.maxPl=-1;k.orbs.forEach(o=>o.visible=true);tp(0)}
function endPark(quitBtn){
 const k=park;if(!k)return;park=null;free(k.g);show(hud,false);
 const q=player.position;q.set(C.x+13,0,C.z+4);P.vy=0;P.ground=true;
 if(quitBtn)toast('Đã thoát parkour')}
function parkStep(dt){
 const k=park,q=player.position;
 if(k.fin_||P.hp<=0)return;
 k.eye.lookAt(cam.position);spinEye(k.eye,dt);
 k.orbs.forEach((o,i)=>{o.userData.ring.rotation.z+=dt*3;o.position.y=k.pl[ORB[i]].y+1.4+Math.sin(performance.now()/300+i)*.12});
 // đứng trên bục
 let on=-1;
 for(let i=0;i<k.pl.length;i++){const p=k.pl[i];
  if(Math.abs(q.x-p.x)<=p.h+.2&&Math.abs(q.z-p.z)<=p.h+.2&&P.vy<=.5&&q.y<=p.y+.04&&k.py>=p.y-.02){on=i;break}}
 if(on>=0){const p=k.pl[on];q.y=p.y;P.vy=0;P.ground=true;if(on>k.maxPl)k.maxPl=on}
 else if(q.y>.03)P.ground=false;
 k.py=q.y;
 // bỏ qua ấn cam
 if(on>=0&&k.got<10&&on>ORB[k.got])return die('Bạn đã bỏ qua ấn cam');
 // nhặt ấn cam
 if(k.got<10){const o=k.orbs[k.got];
  if(Math.hypot(q.x-o.position.x,q.z-o.position.z)<2.1&&Math.abs(q.y+1-o.position.y)<3){o.visible=false;k.got++;flash(0xffa030);toast('Ấn cam '+k.got+'/10');k.idle=0}}
 // rơi xuống đất
 if(on<0&&q.y<=.03&&k.maxPl>=0){const cp=k.got>0?ORB[k.got-1]:0;toast('Rơi xuống! Về bục gần nhất');tp(cp);return}
 // đứng yên
 const d=Math.hypot(q.x-k.lx,q.y-k.ly,q.z-k.lz);k.lx=q.x;k.ly=q.y;k.lz=q.z;
 if(d<.02)k.idle+=dt;else k.idle=0;
 if(k.idle>=IDLE)return die('Đứng yên quá '+IDLE+' giây');
 hudT.textContent='PARKOUR · Ấn cam '+k.got+'/10'+(k.demo?' · trải nghiệm':'')+(k.idle>=3?' · CỬ ĐỘNG! '+Math.ceil(IDLE-k.idle)+'s':'');
 // vào Thiên Đạo
 if(k.got>=10&&on===46&&Math.hypot(q.x-k.fin.x,q.z-k.fin.z)<4.5){
  k.fin_=1;show(hud,false);
  startCS('clone',k.demo,ok=>{if(ok&&!k.demo&&window.td4Give){window.td4Give();toast('Đã nhận K')}endPark(false)});if(!cs)endPark(false)}}

// ---------- NPC ----------
function cloudMenu(){
 const k=hasK(),c=cams(),o=[k?'Trải nghiệm Parkour + cutscene (đã có K)':'Parkour nhận K (ấn cam '+c+'/10)'];
 popup('Thử Thách Thiên Đạo',o,-1,i=>later(()=>{
  if(i!==0)return;
  if(!k&&c<10)return toast('Cần đủ 10 ấn cam: đổi 100 ngọc lấy 1 ấn cam ở Thiên Môn Thủ Vệ');
  startPark(k)}))}
function mainMenu(){
 popup('Trải Nghiệm',['Xem cutscene: Thiên Đạo thành Phân Thân (K)','Xem cutscene: Thiên Đạo thành Kiếm Hồn (R, M2)'],-1,i=>later(()=>{
  if(i===0)startCS('clone',true,()=>toast('Hết cutscene Phân Thân'));
  if(i===1)startCS('soul',true,()=>toast('Hết cutscene Kiếm Hồn'))}))}
function talk(){if(near&&!cs&&!park&&!paused)near.fn()}
btn.addEventListener('click',e=>{e.preventDefault();talk()});
addEventListener('keydown',e=>{if(e.repeat||e.code!=='KeyI')return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;talk()});
function teardown(){
 if(park){free(park.g);park=null}
 if(cs){const r=cs.res;cs=null;if(eyeObj){free(eyeObj);eyeObj=null}if(figure){free(figure);figure=null}if(spirit){free(spirit);spirit=null}camOv=null;r&&r(false)}
 npcs.forEach(n=>free(n.g));npcs=[];near=null;unlock();show(hud,false);show(btn,false);okT=0}

// ---------- vòng lặp ----------
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;try{tick(dt)}catch(e){console.error(e)}})();
function tick(dt){
 if(MAP!=='tv'){if(npcs.length||park||cs||myLock)teardown();return}
 const ok=!(P.cut>0)&&!((P.lk||0)-myLock>0);
 okT=ok||cs||park?okT+dt:0;
 const vis=okT>.4;
 if(vis&&!npcs.length)npcs=[mkNpc('Trải Nghiệm',0xb084ff,16,-8,mainMenu),mkNpc('Thử Thách Thiên Đạo',0xff9a2a,C.x+13,C.z+9,cloudMenu)];
 const q=player.position;near=null;
 npcs.forEach(n=>{n.g.visible=vis&&!cs;n.g.rotation.y=Math.atan2(q.x-n.x,q.z-n.z);if(vis&&!cs&&!park&&Math.hypot(q.x-n.x,q.z-n.z)<9)near=n});
 show(btn,!!near&&!paused&&!cs&&!park);
 if(paused)return;
 if(cs)csStep(dt);
 if(park&&!cs)parkStep(dt);
}
})();
