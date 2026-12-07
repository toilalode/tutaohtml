'use strict';
(function(){
const KEY='tm_donghai_v1',TEAL=0x3ad0c0,DEEP=0x0a5a8a,GLD=0xffd646,hyp=Math.hypot,now=()=>performance.now(),pl=()=>player.position,rnd=Math.random;
const T1=180,WAVE_GAP=11,ALIVE_CAP=22,ARENA=88,BOSS_CASTS=45,INTRO=2.6;
const DH={dh:0,f1:0,core:0};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d)for(const k in DH)if(Number.isFinite(d[k])&&d[k]>=0)DH[k]=d[k]}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DH))}catch(e){}};
setInterval(save,3000);addEventListener('pagehide',save);

const css=document.createElement('style');
css.textContent='#dhBoss{position:fixed;top:2px;left:50%;transform:translateX(-50%);width:min(34%,300px);z-index:140;display:none;text-align:center;font:bold 10px "Courier New",monospace;color:#3ad0c0;pointer-events:none;will-change:transform}'
+'#dhBar{height:16px;border:1px solid #3ad0c0;background-color:rgba(0,10,20,.85);background-image:linear-gradient(90deg,#3ad0c0,#0a5a8a);background-repeat:no-repeat;background-size:var(--p,100%) 100%;line-height:16px}'
+'#dhHud{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:140;display:none;font:bold 12px "Courier New",monospace;color:#3ad0c0;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;will-change:transform;white-space:nowrap}'
+'#dhTalk{position:fixed;right:76px;bottom:62px;z-index:300;display:none;padding:10px 18px;font:bold 14px "Courier New",monospace;color:#3ad0c0;background:rgba(0,10,25,.92);border:2px solid #3ad0c0;border-radius:10px;box-shadow:0 0 10px rgba(58,208,192,.7);will-change:transform}';
document.head.appendChild(css);
const ui=document.createElement('div');ui.id='dhBoss';ui.innerHTML='<div id="dhBossN"></div><div id="dhBar"><span id="dhBossT"></span></div>';document.body.appendChild(ui);
const hud=document.createElement('div');hud.id='dhHud';document.body.appendChild(hud);
const talkBtn=document.createElement('button');talkBtn.id='dhTalk';talkBtn.textContent='Nói chuyện (I)';document.body.appendChild(talkBtn);
const show=(el,on)=>{if(el._v!==on){el._v=on;el.style.display=on?'block':'none'}};
const fmtN=n=>n>=1e9?n.toExponential(2).replace('e+','e'):Math.ceil(n).toLocaleString('vi-VN');
const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

let prev='test',world=null,npcs=[],near=null,dfx=[],origSky=null,skyTex=null,run=null,B=null;

const baseStyle=setStyle;
setStyle=function(n){
 if(n==4&&!DH.dh)return toast('Chưa mở khoá Định Hải Kiếm Pháp — hạ Long Vương Tướng ở Phó bản Đông Hải Long Cung');
 return baseStyle(n)};

const fxAdd=(m,sec,upd)=>{scene.add(m);dfx.push({m,t:0,max:sec,upd})};
function fxStep(dt){dfx=dfx.filter(f=>{f.t+=dt;if(f.upd)f.upd(Math.min(1,f.t/f.max));if(f.t>=f.max){scene.remove(f.m);freeObj(f.m);return false}return true})}
function fxClear(){dfx.forEach(f=>{scene.remove(f.m);freeObj(f.m)});dfx=[]}
const disc=(x,z,r,c,o)=>{const m=new THREE.Mesh(G('DHD',()=>new THREE.CircleGeometry(1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.14,z);m.scale.setScalar(r);return m};
const ringM=(x,z,c,o)=>{const m=new THREE.Mesh(G('DHR',()=>new THREE.RingGeometry(.9,1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.16,z);return m};
const bar=(x,z,a,len,w,c,o)=>{const m=new THREE.Mesh(G('DHB',()=>new THREE.BoxGeometry(1,.12,1)),mat(c,o));m.scale.set(w,1,len);m.position.set(x+Math.sin(a)*len/2,.2,z+Math.cos(a)*len/2);m.rotation.y=a;return m};
function warn(x,z,r,sec){const d=disc(x,z,r,TEAL,.2),o=ringM(x,z,TEAL,.8);o.scale.setScalar(r);fxAdd(d,sec,k=>{d.material.opacity=.12+.3*k});fxAdd(o,sec)}
function burst(x,z,r,c){const o=ringM(x,z,c,.9);fxAdd(o,.45,k=>{o.scale.setScalar(r*(.3+k*.7));o.material.opacity=.9*(1-k)})}
const inR=(x,z,r)=>{const q=pl();return q.y<3.5&&hyp(q.x-x,q.z-z)<r};
const harm=d=>{if(P.hp>0)hurt(d)};

const refDmg=()=>{const s=SK[P.sty]&&SK[P.sty].z,t=s&&Number.isFinite(s.tot)&&s.tot>0?s.tot:2500;return Math.max(1,t*dmgMul()/3)};
const eyes=g=>{const ms=[];g.traverse(c=>{if(c.isMesh)(Array.isArray(c.material)?c.material:[c.material]).forEach(x=>{if(x.emissive&&!ms.includes(x))ms.push(x)})});return ms};

function addMinion(kind,x,z){
 const crab=kind=='crab',hp=refDmg()*(crab?2.2:.6),
  m=roblox({angry:1,skin:crab?0xd8402a:0xff8a5a,shirt:crab?0x8a1a14:0xe0502e,pants:0x3a1a2a});
 m.scale.setScalar(crab?1.7:1.15);
 m.userData.aL.rotation.x=m.userData.aR.rotation.x=-1.45;
 m.position.set(x,0,z);scene.add(m);
 const e={m,ms:eyes(m),hp,lh:hp,max:hp,hit:0,cd:.4+rnd()*1.2,wind:0,ph:rnd()*6};
 enemies.push(e);
 if(run)run.mins.push(e);
 return e}
function spawnWave(){
 const alive=run.mins.filter(e=>e.hp>0).length,n=Math.min(6+Math.floor(run.wn*1.5),14,ALIVE_CAP-alive),q=pl();
 for(let i=0;i<n;i++){const a=rnd()*6.283,r=26+rnd()*22;let x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;const d=hyp(x,z);if(d>ARENA){x*=ARENA/d;z*=ARENA/d}addMinion(i%4==3?'crab':'shrimp',x,z)}
 run.wn++}

function mkBoss(){
 const hp=refDmg()*BOSS_CASTS,g=roblox({skin:0x3aa6a0,shirt:DEEP,pants:0x06304a,sword:2.4});
 g.scale.setScalar(4.6);g.position.set(0,0,-45);
 const gold=new THREE.MeshBasicMaterial({color:GLD});
 for(let i=0;i<5;i++){const a=i*1.2566,k=new THREE.Mesh(G('DHC5',()=>new THREE.ConeGeometry(.08,.3,4)),gold);k.position.set(Math.cos(a)*.2,2.05,Math.sin(a)*.2);g.add(k)}
 const cape=new THREE.Mesh(G('DHCP',()=>new THREE.PlaneGeometry(.9,1.5)),new THREE.MeshBasicMaterial({color:0x0a8a9a,side:THREE.DoubleSide}));cape.position.set(0,1.05,-.25);g.add(cape);
 scene.add(g);
 const e={m:g,ms:eyes(g),hp,max:hp,lh:hp,hit:0,cd:99,wind:0,ph:0,dummy:1,boss:1};
 enemies.push(e);
 return{e,q:[],cd:2.2,busy:0,ph:0,p2:false,arm:0,armT:0}}
const later=(sec,fn)=>{B.q.push({t:sec,fn})};
const bp=()=>B.e.m.position;
const arm=(a,ms)=>{B.arm=a;B.armT=now()+ms};

const ATK={
 tide(){const p=bp(),x=p.x,z=p.z,n=B.p2?2:1;B.busy=2.6+(n-1)*.8;arm(-2.9,1100);say('Sóng Thần!',1200);
  for(let k=0;k<n;k++)later(1+k*.8,()=>{arm(.3,300);const o=ringM(x,z,TEAL,.9);let done=0;fxAdd(o,1.8,t=>{const r=3+t*70;o.scale.setScalar(r);o.material.opacity=.9*(1-t*.6);const q=pl();if(!done&&q.y<3.5&&Math.abs(hyp(q.x-x,q.z-z)-r)<1.6){done=1;harm(18000)}})})},
 pools(){const n=B.p2?5:3;B.busy=n*.7+1.6;arm(-2.9,n*700);say('Vòng Nước!',1200);
  for(let i=0;i<n;i++)later(i*.7,()=>{const q=pl(),x=q.x,z=q.z;warn(x,z,8,1.4);later(1.4,()=>{burst(x,z,8,TEAL);shake=Math.max(shake,6);if(inR(x,z,8))harm(15000)})})},
 spear(){const p=bp(),x=p.x,z=p.z,q=pl(),a=Math.atan2(q.x-x,q.z-z);B.busy=2.2;arm(-2.9,1200);say('Đinh Ba Xuyên Hải!',1200);fxAdd(bar(x,z,a,60,3.2,TEAL,.3),1.2);
  later(1.2,()=>{arm(.3,300);const b=bar(x,z,a,60,3.2,GLD,.9);fxAdd(b,.3,t=>{b.material.opacity=.9*(1-t)});shake=Math.max(shake,8);const w=pl(),dx=w.x-x,dz=w.z-z,pr=dx*Math.sin(a)+dz*Math.cos(a),pe=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));if(pr>0&&pr<60&&pe<2.4&&w.y<3.5)harm(22000)})},
 summon(){B.busy=1.6;arm(-2.9,900);say('Triệu Hồi Thuỷ Tộc!',1200);const n=B.p2?5:3,p=bp();for(let i=0;i<n;i++){const a=rnd()*6.283;addMinion('shrimp',p.x+Math.cos(a)*8,p.z+Math.sin(a)*8)}}
};
function pick(){
 const pool=['tide','pools','spear'];
 if(run.mins.filter(e=>e.hp>0).length<8)pool.push('summon');
 ATK[pool[Math.random()*pool.length|0]]();
 B.cd=B.p2?1.1:2}
function bossDown(){
 const e=B.e;
 scene.remove(e.m);freeObj(e.m);enemies=enemies.filter(x=>x!==e);B=null;
 run.mins.forEach(m=>{m.hp=-1});
 run.phase='done';DH.f1=1;if(!DH.dh)DH.core=1;save();
 say('Long Vương Tướng đã gục!'+(DH.dh?'':' Nhận Lõi Định Hải — gặp Hải Thần Thủ Vệ để đổi'),4200);flash(TEAL);shake=Math.max(shake,18)}
function bossStep(dt,T){
 const e=B.e,g=e.m,p=g.position,q=pl(),tp=Math.atan2(q.x-p.x,q.z-p.z);
 if(e.hp<=0)return bossDown();
 if(!B.p2&&e.hp<B.e.max*.5){B.p2=true;say('Long Vương Tướng nổi giận — Cuồng Thuỷ!',2400);flash(TEAL);shake=Math.max(shake,14);g.scale.setScalar(5.2)}
 g.rotation.y=tp;
 const bdt=P.dom5>0||P.tf>0||P.ap>0?0:dt;
 if(bdt>0){
  if(B.busy<=0){const d=hyp(q.x-p.x,q.z-p.z);if(d>12){const s=(B.p2?6:4.2)*bdt;p.x+=Math.sin(tp)*s;p.z+=Math.cos(tp)*s;B.ph+=bdt*7}}
  const r=hyp(p.x,p.z);if(r>80){p.x*=80/r;p.z*=80/r}
  const old=B.q;B.q=[];old.forEach(a=>{a.t-=bdt;if(a.t<=0)a.fn();else B.q.push(a)});
  B.busy-=bdt;B.cd-=bdt;
  if(B.busy<=0&&B.cd<=0)pick()}
 const u=g.userData,a=B.armT>now()?B.arm:-.9+Math.sin(T*2)*.12;
 u.aL.rotation.x=a;u.aR.rotation.x=a;u.lL.rotation.x=Math.sin(B.ph)*.6;u.lR.rotation.x=-Math.sin(B.ph)*.6}

function startFloor1(){
 if(run&&run.phase!='done')return toast('Đang trong Tầng 1');
 clearRun();
 run={floor:1,phase:'wave',t:T1,waveT:0,wn:0,kills:0,mins:[],intro:0};
 say('Tầng 1 — Thuỷ Tộc Trận: sống sót '+clock(T1)+'!',2800);flash(TEAL)}
function clearRun(){
 if(B){scene.remove(B.e.m);freeObj(B.e.m);B=null}
 enemies=enemies.filter(e=>{if(e.dummy||(run&&run.mins.includes(e))){scene.remove(e.m);freeObj(e.m);return false}return true});
 fxClear();run=null}
function runStep(dt){
 if(!run||run.phase=='done')return;
 run.mins=run.mins.filter(e=>{if(enemies.includes(e)&&e.hp>0)return true;if(run.phase=='wave')run.kills++;return false});
 if(run.phase=='wave'){
  run.t-=dt;run.waveT-=dt;
  if(run.waveT<=0){run.waveT=WAVE_GAP;spawnWave()}
  if(run.t<=0){
   run.phase='intro';run.intro=INTRO;
   run.mins.forEach(m=>{m.hp=-1});
   say('Biển động — Long Vương Tướng giáng thế!',2600);flash(TEAL);shake=Math.max(shake,16);
   const q=pl();burst(q.x,q.z,30,TEAL);burst(q.x,q.z,50,DEEP)}}
 else if(run.phase=='intro'){
  run.intro-=dt;shake=Math.max(shake,4);
  if(run.intro<=0){B=mkBoss();run.phase='boss';burst(0,-45,25,TEAL)}}
 else if(run.phase=='boss'&&B)bossStep(dt,now()/1000)}

function oceanSky(){
 if(skyTex)return skyTex;
 const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),gr2=g.createLinearGradient(0,0,0,512);
 gr2.addColorStop(0,'#021a2e');gr2.addColorStop(.5,'#0a4a6a');gr2.addColorStop(.52,'#1a8a9a');gr2.addColorStop(1,'#04243a');g.fillStyle=gr2;g.fillRect(0,0,1024,512);
 for(let i=0;i<160;i++){g.fillStyle='rgba(150,240,230,'+Math.random()*.6+')';g.fillRect(Math.random()*1024,Math.random()*250,2,2)}
 return skyTex=new THREE.CanvasTexture(c)}
function buildWorld(){
 const w=new THREE.Group(),pil=G('DHP',()=>new THREE.CylinderGeometry(2.2,2.8,28,10)),cap=G('DHK',()=>new THREE.BoxGeometry(3.6,1,3.6));
 for(let i=0;i<16;i++){const a=i/16*6.283,x=Math.cos(a)*92,z=Math.sin(a)*92,p=new THREE.Mesh(pil,new THREE.MeshLambertMaterial({color:0x14606e})),k=new THREE.Mesh(cap,new THREE.MeshBasicMaterial({color:i%2?TEAL:GLD}));p.position.set(x,14,z);k.position.set(x,28.5,z);w.add(p,k)}
 const h=new THREE.Mesh(G('DHD',()=>new THREE.CircleGeometry(1,40)),new THREE.MeshLambertMaterial({color:0x0a3a4a}));h.rotation.x=-Math.PI/2;h.scale.setScalar(18);h.position.set(0,.08,-4);w.add(h);
 return w}
function npc(label,shirt,x,z,fn){
 const g=roblox({skin:0xd8e8e0,shirt,pants:0x0a2a3a,sword:1.4});g.scale.setScalar(1.7);g.position.set(x,0,z);
 const c=document.createElement('canvas');c.width=512;c.height=96;const t=c.getContext('2d');t.font='bold 40px "Courier New",monospace';t.textAlign='center';t.lineWidth=6;t.strokeStyle='#000';t.strokeText(label,256,60);t.fillStyle='#3ad0c0';t.fillText(label,256,60);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));sp.scale.set(5.2,.98,1);sp.position.y=3.5;sp.renderOrder=20;g.add(sp);scene.add(g);
 return{g,sp,fn,x,z}}

const dialog=(title,opts,fn)=>{popup(title,opts,-1,fn);const o=$('popts');o.lastChild.textContent='Hủy Popup';o.style.pointerEvents='none';setTimeout(()=>{o.style.pointerEvents=''},450)};
function exchange(){
 if(DH.dh)toast('Đã sở hữu Định Hải Kiếm Pháp');
 else if(DH.core<1)toast('Chưa có Lõi Định Hải — hạ Long Vương Tướng ở Tầng 1');
 else{DH.core--;DH.dh=1;save();say('Đã mở khoá Định Hải Kiếm Pháp — chọn ở menu Kiếm Pháp',3200);flash(GLD)}}
function guardNpc(){
 dialog('Hải Thần Thủ Vệ',['Tầng 1 — Thuỷ Tộc Trận'+(DH.f1?' [ĐÃ XONG]':''),'Tầng 2 — Hậu Vệ Long Cung [CHƯA MỞ]','Tầng 3 — Cùng Kỳ [CHƯA MỞ]','Đổi Lõi Định Hải ('+DH.core+')'+(DH.dh?' [ĐÃ CÓ]':''),'Rời phó bản'],i=>{
  if(i==0)startFloor1();
  else if(i==1||i==2)toast('Tầng này sẽ mở ở bản cập nhật sau');
  else if(i==3)exchange();
  else setMap(prev)})}
function talk(){if(paused||MAP!='dh'||!near)return;near.fn()}
talkBtn.addEventListener('click',e=>{e.preventDefault();talk()});
addEventListener('keydown',e=>{if(e.repeat||e.code!='KeyI')return;const t=e.target;if(t&&(t.tagName=='INPUT'||t.tagName=='TEXTAREA'))return;talk()});

function dhEnter(){
 world=buildWorld();scene.add(world);
 origSky=skyM.material.map;skyM.material.map=oceanSky();skyM.material.needsUpdate=true;
 gr.material.color.setHex(0x2a8a9a);
 npcs=[npc('Hải Thần Thủ Vệ',0x0a6a8a,0,-8,guardNpc)];
 toast('Đông Hải Long Cung: lại gần Hải Thần Thủ Vệ rồi bấm Nói chuyện (phím I)')}
function dhLeave(){
 B=null;run=null;fxClear();
 npcs.forEach(n=>{scene.remove(n.g);n.sp.material.map.dispose();n.sp.material.dispose();freeObj(n.g)});npcs=[];near=null;
 if(world){scene.remove(world);freeObj(world);world=null}
 if(origSky){skyM.material.map=origSky;skyM.material.needsUpdate=true;origSky=null}
 scene.fog.color.set(HOR)}

const baseSet=setMap;
setMap=function(m){
 const was=MAP;if(was=='dh')dhLeave();
 if(m!='dh')return baseSet(m);
 if(was!='dh')prev=was=='dungeon'||was=='pt'?'test':was;
 baseSet('main');enemies.forEach(e=>{scene.remove(e.m);freeObj(e.m)});enemies=[];wave=0;MAP='dh';dhEnter()};
const baseResp=respawn;
respawn=function(){if(MAP=='dh'){setMap(prev);return}baseResp()};

GUIDE['Đông Hải']='<h3>Phó bản Đông Hải Long Cung</h3>Nút Map → Phó bản Đông Hải Long Cung. Nói chuyện với Hải Thần Thủ Vệ (phím I) để chọn tầng.<h3>Tầng 1 — Thuỷ Tộc Trận</h3>Sống sót 3 phút trước sóng tôm tướng và cua binh, rồi hạ Long Vương Tướng (Sóng Thần, Vòng Nước, Đinh Ba, triệu hồi thuỷ tộc; dưới 50% máu thì nổi giận). Hạ boss nhận Lõi Định Hải, đổi ở Hải Thần Thủ Vệ để mở Định Hải Kiếm Pháp.';

buildBtns();
let last=now();
(function tick(){
 requestAnimationFrame(tick);
 const t=now(),dt=paused?0:Math.min(.05,(t-last)/1000);last=t;
 try{step(dt,t/1000)}catch(e){console.error(e)}})();
function step(dt,T){
 if(P.sty==4&&!DH.dh)baseStyle(1);
 if(MAP!='dh'){show(ui,false);show(hud,false);show(talkBtn,false);return}
 if(!DC)scene.fog.color.setHex(0x0a3550);
 const q=pl(),d=hyp(q.x,q.z);if(d>ARENA+4){q.x*=(ARENA+4)/d;q.z*=(ARENA+4)/d}
 near=null;npcs.forEach(n=>{n.g.rotation.y=Math.atan2(q.x-n.x,q.z-n.z);n.g.userData.aR.rotation.x=-.35+Math.sin(T*2+n.x)*.08;if(hyp(q.x-n.x,q.z-n.z)<9)near=n});
 show(talkBtn,!!near&&!paused);
 runStep(dt);fxStep(dt);
 const inRun=!!run&&run.phase!='done';
 show(hud,inRun);
 if(inRun){
  if(run.phase=='wave')hud.textContent='THUỶ TỘC TRẬN  '+clock(run.t)+'  |  Diệt: '+run.kills;
  else if(run.phase=='intro')hud.textContent='BIỂN ĐỘNG...';
  else hud.textContent='LONG VƯƠNG TƯỚNG'+(B&&B.p2?' — CUỒNG THUỶ':'')}
 show(ui,!!B);
 if(B){
  $('dhBossN').textContent='LONG VƯƠNG TƯỚNG';
  ui.querySelector('#dhBar').style.setProperty('--p',Math.max(0,Math.min(100,B.e.hp/B.e.max*100)).toFixed(1)+'%');
  $('dhBossT').textContent=fmtN(Math.max(0,B.e.hp))+' / '+fmtN(B.e.max)}
 }
})();
