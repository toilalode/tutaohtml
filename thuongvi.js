'use strict';
(function(){
const KEY='tm_thuongvi_v1',GLD=0xffd646,GRN=0x39e07a,hyp=Math.hypot,now=()=>performance.now(),pl=()=>player.position,rnd=Math.random;
const T1=60,WAVE_GAP=2.2,ALIVE_CAP=28,TOUCH=2.4,ARENA=88,INTRO=2.6,FOG0=0xa8d4ff,EYE_Y=70,SUCK=3.6,FLY=3.4,LAND=2.2,FALL=3;
const TV={f1:0,f2:0,f3:0};
const ISL=[{n:'Đảo Chính',x:0,z:0,r:ARENA},{n:'Đảo Mây',x:320,z:-30,r:(ARENA/2+3)*1.5}];
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d)for(const k in TV)if(Number.isFinite(d[k])&&d[k]>=0)TV[k]=d[k]}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(TV))}catch(e){}};
setInterval(save,3000);addEventListener('pagehide',save);

const css=document.createElement('style');
css.textContent='#tvBoss{position:fixed;top:2px;left:50%;transform:translateX(-50%);width:min(34%,300px);z-index:140;display:none;text-align:center;font:bold 10px "Courier New",monospace;color:#ffd646;pointer-events:none;will-change:transform}'
+'.tvBar{height:16px;border:1px solid #ffd646;background-color:rgba(25,15,0,.85);background-image:linear-gradient(90deg,#ffd646,#ff8a1a);background-repeat:no-repeat;background-size:var(--p,100%) 100%;line-height:16px;color:#fff}'
+'#tvHud{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:140;display:none;font:bold 12px "Courier New",monospace;color:#ffd646;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;will-change:transform;white-space:nowrap}'
+'#tvTalk{position:fixed;right:76px;bottom:62px;z-index:300;display:none;padding:10px 18px;font:bold 14px "Courier New",monospace;color:#ffd646;background:rgba(30,18,0,.92);border:2px solid #ffd646;border-radius:10px;box-shadow:0 0 10px rgba(255,214,70,.7);will-change:transform}';
document.head.appendChild(css);
const ui=document.createElement('div');ui.id='tvBoss';document.body.appendChild(ui);
const hud=document.createElement('div');hud.id='tvHud';document.body.appendChild(hud);
const talkBtn=document.createElement('button');talkBtn.id='tvTalk';talkBtn.textContent='Nói chuyện (I)';document.body.appendChild(talkBtn);
const show=(el,on)=>{if(el._v!==on){el._v=on;el.style.display=on?'block':'none'}};
const fmtN=n=>n>=1e9?n.toExponential(2).replace('e+','e'):Math.ceil(n).toLocaleString('vi-VN');
const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

let prev='test',world=null,topM=null,npcs=[],near=null,dfx=[],origSky=null,cloudTex=null,run=null,BS=[],B=null,propG=null,csCam=null,csLocked=0,fogCol=FOG0,ent=null,eyeDeco=null,lv=null,lvCl=null,cur=0;

const fxAdd=(m,sec,upd)=>{scene.add(m);dfx.push({m,t:0,max:sec,upd})};
function fxStep(dt){dfx=dfx.filter(f=>{f.t+=dt;if(f.upd)f.upd(Math.min(1,f.t/f.max));if(f.t>=f.max){scene.remove(f.m);freeObj(f.m);return false}return true})}
function fxClear(){dfx.forEach(f=>{scene.remove(f.m);freeObj(f.m)});dfx=[]}
const disc=(x,z,r,c,o)=>{const m=new THREE.Mesh(G('TVD',()=>new THREE.CircleGeometry(1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.14,z);m.scale.setScalar(r);return m};
const ringM=(x,z,c,o)=>{const m=new THREE.Mesh(G('TVR',()=>new THREE.RingGeometry(.9,1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.16,z);return m};
const bar=(x,z,a,len,w,c,o)=>{const m=new THREE.Mesh(G('TVB',()=>new THREE.BoxGeometry(1,.12,1)),mat(c,o));m.scale.set(w,1,len);m.position.set(x+Math.sin(a)*len/2,.2,z+Math.cos(a)*len/2);m.rotation.y=a;return m};
function warn(x,z,r,sec,c=GLD){const d=disc(x,z,r,c,.2),o=ringM(x,z,c,.8);o.scale.setScalar(r);fxAdd(d,sec,k=>{d.material.opacity=.12+.3*k});fxAdd(o,sec)}
function burst(x,z,r,c){const o=ringM(x,z,c,.9);fxAdd(o,.45,k=>{o.scale.setScalar(r*(.3+k*.7));o.material.opacity=.9*(1-k)})}
const inR=(x,z,r)=>{const q=pl();return q.y<3.5&&hyp(q.x-x,q.z-z)<r};
const laneHit=(x,z,a,len,w)=>{const q=pl(),dx=q.x-x,dz=q.z-z,pr=dx*Math.sin(a)+dz*Math.cos(a),pe=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));return q.y<3.5&&pr>0&&pr<len&&pe<w/2+.8};
const harm=d=>{if(P.hp>0)hurt(d)};

const foeK=()=>window.dhFoeK?window.dhFoeK():1;
const refDmg=()=>{const s=SK[P.sty]&&SK[P.sty].z,t=s&&Number.isFinite(s.tot)&&s.tot>0?s.tot:2500;return Math.max(1,t*dmgMul()/foeK()/3)};
const eyes=g=>{const ms=[];g.traverse(c=>{if(c.isMesh)(Array.isArray(c.material)?c.material:[c.material]).forEach(x=>{if(x.emissive&&!ms.includes(x))ms.push(x)})});return ms};

function addMinion(kind,x,z){
 const big=kind=='titan',hp=refDmg()*(big?2.2:.6),
  m=roblox({angry:1,skin:big?0xe8c860:0xf6e2a0,shirt:big?0x8a6a10:0xe0a820,pants:0x5a4a20});
 m.scale.setScalar(big?1.7:1.15);
 m.userData.aL.rotation.x=m.userData.aR.rotation.x=-1.45;
 m.position.set(x,0,z);scene.add(m);
 const e={m,ms:eyes(m),hp,lh:hp,max:hp,hit:0,cd:.4+rnd()*1.2,wind:0,ph:rnd()*6};
 enemies.push(e);
 if(run)run.mins.push(e);
 return e}
function spawnWave(){
 const alive=run.mins.filter(e=>e.hp>0).length,n=Math.min(3+Math.floor(run.wn*.25),7,ALIVE_CAP-alive),q=pl();
 for(let i=0;i<n;i++){const a=rnd()*6.283,r=26+rnd()*22;let x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;const d=hyp(x,z);if(d>ARENA){x*=ARENA/d;z*=ARENA/d}addMinion(i%4==3?'titan':'soldier',x,z)}
 run.wn++}

const AN={tide:'Kim Quang Triều!',pools:'Thiên Lôi Trận!',spear:'Thiên Thương Xuyên Vân!',summon:'Triệu Hồi Thiên Binh!',cross:'Thập Tự Kim Trảm!',slam:'Thiên Giáng!',dash:'Xung Thiên!',rain:'Mưa Sao Băng!'};
const BOSSES={
 tt:{n:'THIÊN TƯỚNG',cast:45,sc:4.6,sc2:5.2,sk:0xe8c860,sh:0xd4a017,pn:0x6a4a10,sw:2.4,col:GLD,k:1,spd:1,cdk:1,atk:['tide','pools','spear','summon'],rage:'Thiên Tướng nổi giận — Kim Cương Nộ!',decor:'halo',an:{}},
 h1:{n:'HỘ PHÁP KIM',cast:30,sc:3.4,sc2:3.8,sk:0xf0d070,sh:0xb8860b,pn:0x4a3408,sw:2,col:0xffc830,k:.8,spd:1.1,cdk:1,atk:['cross','slam','dash','summon'],rage:'Hộ Pháp Kim nổi điên!',decor:'wings',an:{cross:'Kim Giáp Thập Tự!',slam:'Kim Giáp Giáng!',dash:'Kim Giáp Xung!'}},
 h2:{n:'HỘ PHÁP NGÂN',cast:40,sc:3.4,sc2:3.8,sk:0xdde6ee,sh:0x8a9aaa,pn:0x2a3440,sw:2,col:0xc8e4ff,k:.9,spd:1.2,cdk:.95,atk:['rain','tide','pools','dash'],rage:'Hộ Pháp Ngân nổi điên!',decor:'wings',an:{rain:'Ngân Tinh Vũ!',dash:'Ngân Ảnh Xung!'}},
 ld:{n:'THIÊN ĐẾ',cast:80,sc:5.6,sc2:6.4,sk:0xfff0c0,sh:0xf0b020,pn:0x7a5a10,sw:3.2,col:0xfff0a0,k:1.2,spd:1,cdk:.9,atk:['tide','spear','pools','slam','cross','summon'],rage:'Thiên Đế nổi giận — Thiên Phạt!',decor:'crown',an:{tide:'Thiên Đế Quang Triều!',spear:'Thiên Đế Thần Thương!',pools:'Thiên Cung Lôi Vực!',slam:'Thiên Đế Chấn Địa!',cross:'Thiên Đế Thập Tự!'}},
 ey:{n:'THIÊN ĐẠO CỔ THẦN',cast:100,sc:5.4,sc2:6,sk:0x7a5a10,sh:0x2a1a00,pn:0x1a1000,sw:3,col:GRN,k:1.3,spd:1.4,cdk:.8,atk:['dash','slam','rain','spear','summon'],rage:'Thiên Đạo mở mắt — Hấp Lực Vô Biên!',decor:'eye',an:{dash:'Thiên Đạo Phi Nhào!',slam:'Thiên Đạo Giáng!',rain:'Mưa Kim Luân!',spear:'Nhãn Quang Xuyên Vân!',summon:'Triệu Thiên Binh!'}}
};
const STG={
 f1:{ids:['tt'],hud:'TẦNG 1 — THIÊN TƯỚNG',next:null},
 guards:{ids:['h1','h2'],pos:[[-26,-44],[26,-44]],len:6,hud:'TẦNG 2 — HỘ PHÁP THIÊN MÔN',title:'Tầng 2 — Hộ Pháp Thiên Môn',col:GLD,next:'ld'},
 ld:{ids:['ld'],pos:[[0,-48]],len:5.6,hud:'TẦNG 2 — THIÊN ĐẾ',title:'Thiên Đế giáng thế!',pre:'Tiến thẳng vào Thiên Cung...',col:0xfff0a0,fog:0xffe6a0,floor:0xffe9b0,prop:1,next:null},
 ey:{ids:['ey'],pos:[[0,-48]],len:5.4,hud:'TẦNG 3 — THIÊN ĐẠO CỔ THẦN',title:'Tầng 3 — Thiên Đạo Cổ Thần',col:GRN,fog:0xc8d89a,floor:0xd8e8b0,prop:1,next:null}
};

function decorate(g,c){
 const d=c.decor,bm=col=>new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}),
  put=(geo,col,x,y,z,rx,rz)=>{const m=new THREE.Mesh(geo,bm(col));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);g.add(m);return m},
  cone=(k,r,h,s)=>G('TVN'+k,()=>new THREE.ConeGeometry(r,h,s)),
  halo=y=>put(G('TVH',()=>new THREE.TorusGeometry(.62,.04,6,28)),GLD,0,y,-.4);
 if(d=='halo')halo(1.9);
 else if(d=='crown'){for(let i=0;i<7;i++){const a=i/7*6.2832;put(cone('c7',.08,.5,4),GLD,Math.cos(a)*.22,2.12,Math.sin(a)*.22)}halo(1.75);put(G('TVCP',()=>new THREE.PlaneGeometry(.9,1.5)),0xfff2c0,0,1.05,-.25)}
 else if(d=='wings'){[-1,1].forEach(s=>put(G('TVW',()=>new THREE.PlaneGeometry(1.1,1.7)),0xfff2c0,s*.75,1.25,-.3,0,s*.5));put(cone('w',.1,.5,4),GLD,0,2.05,0)}
 else if(d=='eye'){
  halo(1.8);put(G('TVH2',()=>new THREE.TorusGeometry(.95,.05,6,32)),0xffc030,0,1.8,-.45);
  put(G('TVEB',()=>new THREE.SphereGeometry(.3,12,10)),0xfff2c0,0,1.1,.24);
  put(G('TVEI',()=>new THREE.SphereGeometry(.17,10,8)),GRN,0,1.1,.5)}}
function mkBoss(id,x,z){
 const c=BOSSES[id],hp=refDmg()*c.cast,g=roblox({skin:c.sk,shirt:c.sh,pants:c.pn,sword:c.sw||undefined});
 g.scale.setScalar(c.sc);g.position.set(x,0,z);decorate(g,c);scene.add(g);
 const e={m:g,ms:eyes(g),hp,max:hp,lh:hp,hit:0,cd:99,wind:0,ph:0,dummy:1,boss:1};
 return{id,cfg:c,e,q:[],cd:2.2,busy:0,ph:0,p2:false,arm:0,armT:0,k:c.k,col:c.col,ui:null,shown:0,landed:0}}
function addRow(name){
 const r=document.createElement('div'),n=document.createElement('div'),b=document.createElement('div'),t=document.createElement('span');
 n.textContent=name;b.className='tvBar';b.appendChild(t);r.appendChild(n);r.appendChild(b);ui.appendChild(r);
 return{r,b,t}}
function activate(b){enemies.push(b.e);b.ui=addRow(b.cfg.n);b.cd=2.2}
function spawnNow(id,x,z){const b=mkBoss(id,x,z);BS.push(b);activate(b);return b}

const later=(sec,fn)=>{B.q.push({t:sec,fn})};
const bp=()=>B.e.m.position;
const arm=(a,ms)=>{B.arm=a;B.armT=now()+ms};
const nm=k=>(B.cfg.an&&B.cfg.an[k])||AN[k];

const ATK={
 tide(){const p=bp(),x=p.x,z=p.z,n=B.p2?2:1,k=B.k,c=B.col;B.busy=2.6+(n-1)*.8;arm(-2.9,1100);say(nm('tide'),1200);
  for(let i=0;i<n;i++)later(1+i*.8,()=>{arm(.3,300);const o=ringM(x,z,c,.9);let done=0;fxAdd(o,1.8,t=>{const r=3+t*70;o.scale.setScalar(r);o.material.opacity=.9*(1-t*.6);const q=pl();if(!done&&q.y<3.5&&Math.abs(hyp(q.x-x,q.z-z)-r)<1.6){done=1;harm(18000*k)}})})},
 pools(){const n=B.p2?5:3,k=B.k,c=B.col;B.busy=n*.7+1.6;arm(-2.9,n*700);say(nm('pools'),1200);
  for(let i=0;i<n;i++)later(i*.7,()=>{const q=pl(),x=q.x,z=q.z;warn(x,z,8,1.4,c);later(1.4,()=>{burst(x,z,8,c);shake=Math.max(shake,6);if(inR(x,z,8))harm(15000*k)})})},
 spear(){const p=bp(),x=p.x,z=p.z,q=pl(),a=Math.atan2(q.x-x,q.z-z),k=B.k,c=B.col;B.busy=2.2;arm(-2.9,1200);say(nm('spear'),1200);fxAdd(bar(x,z,a,60,3.2,c,.3),1.2);
  later(1.2,()=>{arm(.3,300);const b=bar(x,z,a,60,3.2,GLD,.9);fxAdd(b,.3,t=>{b.material.opacity=.9*(1-t)});shake=Math.max(shake,8);if(laneHit(x,z,a,60,3.2))harm(22000*k)})},
 summon(){B.busy=1.6;arm(-2.9,900);say(nm('summon'),1200);const n=B.p2?5:3,p=bp();for(let i=0;i<n;i++){const a=rnd()*6.283;addMinion('soldier',p.x+Math.cos(a)*8,p.z+Math.sin(a)*8)}},
 cross(){const q=pl(),x=q.x,z=q.z,a=rnd()*3.1416,n=B.p2?2:1,k=B.k,c=B.col;B.busy=1.9+(n-1)*.9;arm(-2.9,1300);say(nm('cross'),1200);
  for(let i=0;i<n;i++)later(i*.9,()=>{
   const ts=[a+i*.7854,a+i*.7854+1.5708];
   ts.forEach(t=>fxAdd(bar(x-Math.sin(t)*40,z-Math.cos(t)*40,t,80,3.2,c,.3),1.1));
   later(1.1,()=>{arm(.3,300);shake=Math.max(shake,8);
    ts.forEach(t=>{const b=bar(x-Math.sin(t)*40,z-Math.cos(t)*40,t,80,3.2,GLD,.9);fxAdd(b,.3,u=>{b.material.opacity=.9*(1-u)})});
    if(ts.some(t=>laneHit(x-Math.sin(t)*40,z-Math.cos(t)*40,t,80,3.2)))harm(20000*k)})})},
 slam(){const p=bp(),x=p.x,z=p.z,r=B.p2?18:14,k=B.k,c=B.col,p2=B.p2;B.busy=2;arm(-2.9,1200);say(nm('slam'),1200);warn(x,z,r,1.1,c);
  later(1.1,()=>{arm(.3,300);burst(x,z,r,c);burst(x,z,r*.6,GLD);shake=Math.max(shake,12);if(inR(x,z,r))harm(24000*k);
   if(p2)later(.5,()=>{burst(x,z,r*1.8,c);shake=Math.max(shake,8);const q=pl(),d=hyp(q.x-x,q.z-z);if(q.y<3.5&&d>r&&d<r*1.8)harm(14000*k)})})},
 dash(){const p=bp(),x=p.x,z=p.z,q=pl(),a=Math.atan2(q.x-x,q.z-z),L=Math.min(58,hyp(q.x-x,q.z-z)+14),k=B.k,c=B.col;B.busy=2.4;arm(-2.9,1300);say(nm('dash'),1200);fxAdd(bar(x,z,a,L,4,c,.3),1.1);
  later(1.1,()=>{arm(.3,300);const b=bar(x,z,a,L,4,GLD,.9);fxAdd(b,.35,t=>{b.material.opacity=.9*(1-t)});shake=Math.max(shake,10);if(laneHit(x,z,a,L,4))harm(23000*k);
   const g=bp();g.x=x+Math.sin(a)*L;g.z=z+Math.cos(a)*L;const r=hyp(g.x,g.z);if(r>80){g.x*=80/r;g.z*=80/r}burst(g.x,g.z,14,c)})},
 rain(){const n=B.p2?10:7,k=B.k,c=B.col;B.busy=n*.4+1.8;arm(-2.9,n*400);say(nm('rain'),1200);
  for(let i=0;i<n;i++)later(i*.4,()=>{const q=pl(),w=i%2?18:6,x=q.x+(rnd()-.5)*w,z=q.z+(rnd()-.5)*w;warn(x,z,7,1.1,c);later(1.1,()=>{burst(x,z,7,c);shake=Math.max(shake,5);if(inR(x,z,7))harm(13000*k)})})}
};
function pick(){
 const pool=B.cfg.atk.filter(a=>a!='summon'||run.mins.filter(e=>e.hp>0).length<8);
 ATK[pool[Math.random()*pool.length|0]]();
 B.cd=(B.p2?1.1:2)*B.cfg.cdk}
function bossStep(dt,T){
 const e=B.e,g=e.m,p=g.position,q=pl(),tp=Math.atan2(q.x-p.x,q.z-p.z),c=B.cfg;
 if(!B.p2&&e.hp<e.max*.5){B.p2=true;say(c.rage,2400);flash(B.col);shake=Math.max(shake,14);g.scale.setScalar(c.sc2)}
 g.rotation.y=tp;
 const bdt=P.dom5>0||P.tf>0||P.ap>0?0:dt;
 if(bdt>0){
  if(B.busy<=0){const d=hyp(q.x-p.x,q.z-p.z);if(d>12){const s=(B.p2?6:4.2)*(c.spd||1)*bdt;p.x+=Math.sin(tp)*s;p.z+=Math.cos(tp)*s;B.ph+=bdt*7}}
  const r=hyp(p.x,p.z);if(r>80){p.x*=80/r;p.z*=80/r}
  const old=B.q;B.q=[];old.forEach(a=>{a.t-=bdt;if(a.t<=0)a.fn();else B.q.push(a)});
  B.busy-=bdt;B.cd-=bdt;
  if(B.busy<=0&&B.cd<=0)pick()}
 const u=g.userData,a=B.armT>now()?B.arm:-.9+Math.sin(T*2)*.12;
 u.aL.rotation.x=a;u.aR.rotation.x=a;u.lL.rotation.x=Math.sin(B.ph)*.6;u.lR.rotation.x=-Math.sin(B.ph)*.6}

const WIN={
 tt(){TV.f1=1;save();say('Thiên Tướng đã gục — Tầng 1 hoàn thành!',4200)},
 h1(){say('Hộ Pháp Kim đã gục!',3000)},
 h2(){say('Hộ Pháp Ngân đã gục!',3000)},
 ld(){TV.f2=1;save();say('Thiên Đế đã gục — Tầng 2 hoàn thành!',4200)},
 ey(){TV.f3=1;save();say('Thiên Đạo Cổ Thần đã gục — Tầng 3 hoàn thành!',4200)}
};
function downBoss(b){
 const p=b.e.m.position;
 burst(p.x,p.z,30,b.col);flash(b.col);shake=Math.max(shake,18);
 scene.remove(b.e.m);freeObj(b.e.m);enemies=enemies.filter(x=>x!==b.e);BS=BS.filter(x=>x!==b);
 if(b.ui)b.ui.r.remove();
 WIN[b.id]()}
function stageClear(){
 run.mins.forEach(m=>{m.hp=-1});
 const nx=STG[run.stage].next;
 if(nx){run.phase='gap';run.gap=4.6;run.next=nx;run.pre=0}
 else run.phase='done'}
function fightStep(dt,T){
 BS.slice().forEach(b=>{
  if(b.e.hp<=0)return downBoss(b);
  B=b;bossStep(dt,T)});
 B=null;
 if(!BS.length)stageClear()}

const csLock=()=>{if(!csLocked){csLocked=1;P.lk++}};
const csUnlock=()=>{if(csLocked){csLocked=0;P.lk=Math.max(0,P.lk-1)}};
function setProps(x,z,c){
 clearProps();
 const g=new THREE.Group(),d=new THREE.Mesh(G('TVD',()=>new THREE.CircleGeometry(1,40)),mat(c,.3));
 d.rotation.x=-Math.PI/2;d.position.set(x,.1,z);d.scale.setScalar(16);g.add(d);
 for(let i=0;i<8;i++){const a=i/8*6.283,p=new THREE.Mesh(G('TVPR',()=>new THREE.CylinderGeometry(.9,1.1,14,8)),new THREE.MeshLambertMaterial({color:c}));p.position.set(x+Math.cos(a)*16,7,z+Math.sin(a)*16);g.add(p)}
 scene.add(g);propG=g}
function clearProps(){if(propG){scene.remove(propG);freeObj(propG);propG=null}}
function look(st){
 fogCol=st.fog||FOG0;if(topM)topM.color.setHex(st.floor||0xffffff);
 if(st.prop)setProps(st.pos[0][0],st.pos[0][1],st.col);else clearProps()}
function beginStage(name){
 const st=STG[name];
 run.stage=name;run.phase='cs';run.cs={t:0};run.pre=0;
 BS=st.ids.map((id,i)=>{const b=mkBoss(id,st.pos[i][0],st.pos[i][1]),m=b.e.m;m.position.y=-14;m.scale.setScalar(b.cfg.sc*.6);return b});
 look(st);
 player.position.set(0,0,32);P.vy=0;
 csLock();flash(st.col);say(st.title,2400)}
function csStep(dt){
 const st=STG[run.stage],cs=run.cs,n=BS.length,w=st.len*.72/n,q=pl(),T=now()/1000;
 cs.t+=dt;P.cut=Math.max(P.cut,2);P.inv=Math.max(P.inv,10);
 let focus=-1;
 BS.forEach((b,i)=>{
  const t0=.4+i*w,k=Math.max(0,Math.min(1,(cs.t-t0)/w)),e=k*k*(3-2*k),m=b.e.m,p=m.position;
  if(!b.shown&&cs.t>=t0){b.shown=1;burst(p.x,p.z,26,b.col);burst(p.x,p.z,44,GLD);flash(b.col);shake=Math.max(shake,12);say(b.cfg.n+' xuất hiện!',1600)}
  p.y=-14*(1-e);
  m.scale.setScalar(b.cfg.sc*(.6+.4*e));
  m.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);
  if(cs.t>=t0&&cs.t<t0+w)focus=i});
 if(focus>=0){
  const b=BS[focus],p=b.e.m.position,d=b.cfg.sc*4+9,a=T*.35+focus*2;
  csCam=[p.x+Math.sin(a)*d,3+b.cfg.sc*1.1+Math.max(0,p.y)*.3,p.z+Math.cos(a)*d,p.x,Math.max(p.y,0)+b.cfg.sc*1.2,p.z]}
 else csCam=[q.x,13,q.z+22,0,6,-40];
 if(cs.t>=st.len){
  BS.forEach(b=>{b.e.m.position.y=0;b.e.m.scale.setScalar(b.cfg.sc);activate(b)});
  csCam=null;csUnlock();P.cut=0;run.phase='fight';run.cs=null;say('Chiến đấu!',1400)}}

function startFloor1(){
 if(run&&run.phase!='done')return toast('Đang trong phó bản');
 clearRun();
 run={floor:1,stage:'f1',phase:'wave',t:T1,waveT:0,wn:0,kills:0,mins:[],intro:0,cs:null,gap:0,next:'',pre:0};
 look(STG.f1);
 say('Tầng 1 — Thiên Binh Trận: sống sót '+clock(T1)+'!',2800);flash(GLD)}
function startFloor(n){
 if(run&&run.phase!='done')return toast('Đang trong phó bản');
 clearRun();
 run={floor:n,stage:'',phase:'cs',t:0,waveT:0,wn:0,kills:0,mins:[],intro:0,cs:null,gap:0,next:'',pre:0};
 beginStage(n==2?'guards':'ey')}
function clearRun(){
 BS.forEach(b=>{scene.remove(b.e.m);freeObj(b.e.m)});BS=[];B=null;ui.innerHTML='';
 enemies=enemies.filter(e=>{if(e.dummy||(run&&run.mins.includes(e))){scene.remove(e.m);freeObj(e.m);return false}return true});
 fxClear();clearProps();csUnlock();csCam=null;run=null}
function failRun(){
 run.mins.forEach(m=>{m.hp=-1});
 run.phase='done';
 say('Quái chạm vào người — bạn đã thua Tầng 1!',3600);flash(0xff2a2a);shake=Math.max(shake,16)}
function runStep(dt){
 if(!run||run.phase=='done')return;
 run.mins=run.mins.filter(e=>{if(enemies.includes(e)&&e.hp>0)return true;if(run.phase=='wave')run.kills++;return false});
 const ph=run.phase;
 if(ph=='wave'){
  run.t-=dt;run.waveT-=dt;
  if(run.waveT<=0){run.waveT=WAVE_GAP;spawnWave()}
  {const q=pl();if(q.y<3.5&&run.mins.some(e=>e.hp>0&&hyp(e.m.position.x-q.x,e.m.position.z-q.z)<TOUCH))return failRun()}
  if(run.t<=0){
   run.phase='intro';run.intro=INTRO;
   run.mins.forEach(m=>{m.hp=-1});
   say('Thiên môn rung chuyển — Thiên Tướng giáng thế!',2600);flash(GLD);shake=Math.max(shake,16);
   const q=pl();burst(q.x,q.z,30,GLD);burst(q.x,q.z,50,0xffffff)}}
 else if(ph=='intro'){
  run.intro-=dt;shake=Math.max(shake,4);
  if(run.intro<=0){spawnNow('tt',0,-45);run.phase='fight';burst(0,-45,25,GLD)}}
 else if(ph=='cs')csStep(dt);
 else if(ph=='gap'){
  run.gap-=dt;
  if(!run.pre&&run.gap<2.4){run.pre=1;say(STG[run.next].pre,2200)}
  if(run.gap<=0)beginStage(run.next)}
 else if(ph=='fight')fightStep(dt,now()/1000)}

function cloudSky(){
 if(cloudTex)return cloudTex;
 const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),gr2=g.createLinearGradient(0,0,0,512);
 gr2.addColorStop(0,'#1f62c8');gr2.addColorStop(.4,'#4f9be8');gr2.addColorStop(.7,'#8cc8ff');gr2.addColorStop(1,'#cfe8ff');g.fillStyle=gr2;g.fillRect(0,0,1024,512);
 for(let i=0;i<46;i++){const x=rnd()*1024,y=190+rnd()*260,r=30+rnd()*70,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,.85)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,r*2,r*2)}
 return cloudTex=new THREE.CanvasTexture(c)}
function groundTex(){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),rg=g.createRadialGradient(256,256,0,256,256,256);
 rg.addColorStop(0,'#fff8e0');rg.addColorStop(.7,'#f4ead0');rg.addColorStop(1,'#e0cf9a');g.fillStyle=rg;g.fillRect(0,0,512,512);
 g.strokeStyle='#d4a017';g.lineWidth=5;[240,190,120,60].forEach(r=>{g.beginPath();g.arc(256,256,r,0,6.2832);g.stroke()});
 g.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*6.2832;g.beginPath();g.moveTo(256+Math.cos(a)*60,256+Math.sin(a)*60);g.lineTo(256+Math.cos(a)*240,256+Math.sin(a)*240);g.stroke()}
 g.fillStyle='#2a1200';g.beginPath();g.arc(256,256,22,0,6.2832);g.fill();g.fillStyle='#39e07a';g.beginPath();g.arc(256,256,10,0,6.2832);g.fill();
 return new THREE.CanvasTexture(c)}
function mkEye(){
 const g=new THREE.Group(),bm=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o==null?1:o,side:THREE.DoubleSide,depthWrite:false,fog:false}),rings=[];
 [[34,.9,0xffe600],[28,.7,0xffd000],[22,.8,0xfff04a],[40,.6,0xffc400]].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r[0],r[1],8,72),bm(r[2],.9));m.rotation.set(i*.5,i*.9,i*.3);g.add(m);rings.push({m,k:.35+i*.12,ax:i%2?'y':'x'})});
 const gear=(r,n,c,s)=>{const p=new THREE.Group();for(let i=0;i<n;i++){const a=i/n*6.2832,b=new THREE.Mesh(G('TVGT',()=>new THREE.BoxGeometry(1.6,3.2,.8)),bm(c,.9));b.position.set(Math.cos(a)*r,Math.sin(a)*r,0);b.rotation.z=a-1.5708;p.add(b)}g.add(p);rings.push({m:p,k:s,ax:'z'})};
 gear(25,36,0xffb020,.45);gear(17,28,0xff8a10,-.6);
 const d=new THREE.Mesh(new THREE.CircleGeometry(10,40),bm(0x2a1200));d.position.z=.5;g.add(d);
 for(let i=0;i<18;i++){const a=i/18*6.2832,s=new THREE.Mesh(G('TVSP',()=>new THREE.BoxGeometry(.5,6,.3)),bm(i%2?0xff7a1a:0xffc040));s.position.set(Math.cos(a)*6.4,Math.sin(a)*6.4,.8);s.rotation.z=a-1.5708;g.add(s)}
 const iris=new THREE.Mesh(new THREE.RingGeometry(1.6,3.6,32),bm(GRN));iris.position.z=1;g.add(iris);
 const pu=new THREE.Mesh(new THREE.CircleGeometry(1.5,24),bm(0x0b2a14));pu.position.z=1.2;g.add(pu);
 g.userData.rings=rings;return g}
function spinEye(g,dt){g.userData.rings.forEach(r=>{r.m.rotation[r.ax]+=dt*r.k})}
function cloudPuff(x,y,z,s,o){
 const p=new THREE.Group();
 for(let i=0;i<4;i++){const m=new THREE.Mesh(G('TVCL',()=>new THREE.SphereGeometry(1,10,8)),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:o,fog:false,depthWrite:false}));m.position.set((i-1.5)*s*.8,rnd()*s*.3,(rnd()-.5)*s*.6);m.scale.set(s*(.8+rnd()*.5),s*.6,s*.8);p.add(m)}
 p.position.set(x,y,z);return p}
function mkIsle(I){
 const g=new THREE.Group(),bm=(c,o)=>new THREE.MeshBasicMaterial({color:c,fog:false,transparent:o!=null,opacity:o==null?1:o}),r=I.r;
 const top=new THREE.Mesh(new THREE.CircleGeometry(r,32),bm(0xf6fbff));top.rotation.x=-Math.PI/2;top.position.y=.02;g.add(top);
 const rim=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.85,6,28,1,true),new THREE.MeshBasicMaterial({color:0xe4eefb,fog:false,side:THREE.DoubleSide}));rim.position.y=-3;g.add(rim);
 const cone=new THREE.Mesh(new THREE.ConeGeometry(r*.85,22,16),bm(0xd2e4f7));cone.rotation.x=Math.PI;cone.position.y=-17;g.add(cone);
 const mk=new THREE.Mesh(new THREE.CircleGeometry(5,24),bm(GLD,.55));mk.rotation.x=-Math.PI/2;mk.position.y=.05;g.add(mk);
 for(let i=0;i<18;i++){const a=i/18*6.2832;g.add(cloudPuff(Math.cos(a)*r*.95,-2+rnd()*2,Math.sin(a)*r*.95,5+rnd()*4,.95))}
 g.position.set(I.x,0,I.z);return g}
function buildWorld(){
 const w=new THREE.Group();
 topM=new THREE.MeshLambertMaterial({map:groundTex()});
 const top=new THREE.Mesh(new THREE.CircleGeometry(94,64),topM);top.rotation.x=-Math.PI/2;top.position.y=.02;w.add(top);
 const rim=new THREE.Mesh(new THREE.CylinderGeometry(94,70,10,64,1,true),new THREE.MeshLambertMaterial({color:0xe8d8a0,side:THREE.DoubleSide}));rim.position.y=-5;w.add(rim);
 const rock=new THREE.Mesh(new THREE.ConeGeometry(70,46,14),new THREE.MeshLambertMaterial({color:0xb9a77a}));rock.rotation.x=Math.PI;rock.position.y=-33;w.add(rock);
 
 for(let i=0;i<18;i++){const a=rnd()*6.283,r=130+rnd()*250;w.add(cloudPuff(Math.cos(a)*r,-27+rnd()*3,Math.sin(a)*r,10+rnd()*16,.9))}
 for(let i=1;i<ISL.length;i++)w.add(mkIsle(ISL[i]));
 const pil=G('TVP',()=>new THREE.CylinderGeometry(2.2,2.8,28,10)),cap=G('TVK',()=>new THREE.BoxGeometry(3.6,1,3.6));
 for(let i=0;i<16;i++){const a=i/16*6.283,x=Math.cos(a)*92,z=Math.sin(a)*92,p=new THREE.Mesh(pil,new THREE.MeshLambertMaterial({color:0xf4efe0})),k=new THREE.Mesh(cap,new THREE.MeshBasicMaterial({color:i%2?GLD:0xffa21a}));p.position.set(x,14,z);k.position.set(x,28.5,z);w.add(p,k)}
 const h=new THREE.Mesh(G('TVD',()=>new THREE.CircleGeometry(1,40)),new THREE.MeshLambertMaterial({color:0xffe9a0}));h.rotation.x=-Math.PI/2;h.scale.setScalar(18);h.position.set(0,.08,-4);w.add(h);
 eyeDeco=mkEye();eyeDeco.scale.setScalar(.45);eyeDeco.position.set(0,58,-70);eyeDeco.rotation.x=.35;w.add(eyeDeco);
 return w}
function npc(label,shirt,x,z,fn){
 const g=roblox({skin:0xf6e2a0,shirt,pants:0x5a4a20,sword:1.4});g.scale.setScalar(1.7);g.position.set(x,0,z);
 const c=document.createElement('canvas');c.width=512;c.height=96;const t=c.getContext('2d');t.font='bold 40px "Courier New",monospace';t.textAlign='center';t.lineWidth=6;t.strokeStyle='#000';t.strokeText(label,256,60);t.fillStyle='#ffd646';t.fillText(label,256,60);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));sp.scale.set(5.2,.98,1);sp.position.y=3.5;sp.renderOrder=20;g.add(sp);scene.add(g);
 return{g,sp,fn,x,z}}

const dialog=(title,opts,fn)=>{popup(title,opts,-1,fn);const o=$('popts');o.lastChild.textContent='Hủy Popup';o.style.pointerEvents='none';setTimeout(()=>{o.style.pointerEvents=''},450)};
function guardNpc(){
 if(window.tdTalk)return window.tdTalk();
 dialog('Thiên Môn Thủ Vệ — Đang cập nhật',['Tầng 1 — Thiên Binh Trận','Tầng 2 — Hộ Pháp Thiên Môn','Tầng 3 — Thiên Đạo Cổ Thần','Rời Thượng Vị Giới'],()=>{});
 [...$('popts').children].slice(0,-1).forEach(b=>{b.disabled=true;b.style.opacity='.4'});
 toast('Phó bản đang cập nhật, chưa thể nhận nhiệm vụ')}
function tpMenu(i){
 const ids=[];ISL.forEach((o,j)=>{if(j!=i)ids.push(j)});
 dialog('Dẫn Đường Mây — dịch chuyển',ids.map(j=>ISL[j].n),k=>tpTo(ids[k]))}
function tpTo(j){
 if(ent||lv||MAP!='tv')return;
 const I=ISL[j],q=pl();cur=j;flash(0xffffff);shake=Math.max(shake,6);
 q.set(I.x,0,I.z+6);P.vy=0;yaw=Math.PI;toast('Đã đến '+I.n)}
function talk(){if(paused||MAP!='tv'||!near||ent||lv)return;near.fn()}
talkBtn.addEventListener('click',e=>{e.preventDefault();talk()});
addEventListener('keydown',e=>{if(e.repeat||e.code!='KeyI')return;const t=e.target;if(t&&(t.tagName=='INPUT'||t.tagName=='TEXTAREA'))return;talk()});

const i2c=()=>rnd()<.5?GLD:0xffffff;
const mixHex=(a,b,k)=>new THREE.Color(a).lerp(new THREE.Color(b),k).getHex();
function mkStreaks(n){
 const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:GLD,transparent:true,opacity:.9,fog:false,depthWrite:false}),geo=G('TVST',()=>new THREE.BoxGeometry(.18,.18,3)),a=[];
 for(let i=0;i<n;i++){const s=new THREE.Mesh(geo,m);s.visible=false;g.add(s);a.push({s,a:rnd()*6.2832,r:5+rnd()*22,h:rnd()*9,ph:rnd(),sp:.5+rnd()*.5})}
 return{g,a,m}}
function entClean(){
 if(!ent)return;
 [ent.eye,ent.streaks&&ent.streaks.g,ent.orb,ent.clouds].forEach(o=>{if(o){scene.remove(o);freeObj(o)}});
 if(ent.streaks)ent.streaks.m.dispose();
 player.visible=true;player.scale.setScalar(ent.ps);P.fly=0;P.flyH=0;
 skyM.material.color.setRGB(1,1,1);
 ent=null}
function entStart(){
 ent={t:0,ph:0,ps:player.scale.x||1,eye:mkEye(),streaks:mkStreaks(70),orb:null,clouds:null};
 ent.eye.position.set(0,EYE_Y,0);ent.eye.rotation.x=Math.PI/2;ent.eye.scale.setScalar(.05);scene.add(ent.eye);scene.add(ent.streaks.g);
 csLock();flash(GLD);say('Thiên Đạo mở ra...',2200)}
function entFragments(p){
 for(let i=0;i<40;i++){
  const m=new THREE.Mesh(G('TVFR',()=>new THREE.BoxGeometry(.35,.35,.35)),mat(i%3?GLD:0xffffff,1)),v=new THREE.Vector3((rnd()-.5)*14,(rnd()-.2)*16,(rnd()-.5)*14);
  m.position.set(p.x,p.y+1.5,p.z);
  fxAdd(m,1.4,k=>{m.position.addScaledVector(v,.016);v.y+=.1;m.material.opacity=1-k;m.scale.setScalar(1-k*.6)})}}
function entStep(dt){
 const q=pl();ent.t+=dt;const t=ent.t;
 P.cut=Math.max(P.cut,2);P.inv=Math.max(P.inv,10);P.vy=0;
 if(ent.eye)spinEye(ent.eye,dt);
 if(ent.ph==0){
  const ke=Math.min(1,t/1.2),ks=Math.max(0,Math.min(1,(t-1)/(SUCK-1))),e=ks*ks;
  ent.eye.scale.setScalar(.05+.95*ke*ke*(3-2*ke));
  ent.eye.position.set(0,EYE_Y,0);
  skyM.material.color.setRGB(1-.7*ke,1-.78*ke,1-.9*ke);
  fogCol=mixHex(0xbfe3ff,0x3a2200,ke);
  ent.streaks.a.forEach((p,i)=>{
   p.s.visible=i<ent.streaks.a.length*Math.min(1,ke*1.4);
   const u=(p.ph+t*p.sp*.6)%1,f=u*u,ang=p.a+u*2.2,rr=p.r*(1-f);
   p.s.position.set(Math.cos(ang)*rr,p.h+(EYE_Y-p.h)*f,Math.sin(ang)*rr);
   p.s.lookAt(0,EYE_Y,0)});
  P.fly=Math.max(P.fly,5);q.y=16*e;P.flyH=q.y;
  yaw+=dt*(2+10*ks);player.scale.setScalar(ent.ps*(1-.75*e));
  shake=Math.max(shake,3+ks*8);
  orbit(0,q.y+3,q.z+16,0,q.y+(EYE_Y-q.y)*.5,0);
  if(t>=SUCK){
   entFragments(q);flash(0xffffff);shake=Math.max(shake,16);burst(q.x,q.z,24,GLD);
   player.visible=false;
   ent.streaks.g.visible=false;
   skyM.material.map=cloudSky();skyM.material.color.setRGB(1,1,1);skyM.material.needsUpdate=true;fogCol=0xa8d4ff;
   ent.orb=new THREE.Group();
   ent.orb.add(new THREE.Mesh(G('TVO1',()=>new THREE.SphereGeometry(1.1,14,10)),new THREE.MeshBasicMaterial({color:0xffffff,fog:false})),new THREE.Mesh(G('TVO2',()=>new THREE.SphereGeometry(2.2,14,10)),new THREE.MeshBasicMaterial({color:GLD,transparent:true,opacity:.45,fog:false,depthWrite:false})));
   ent.orb.position.set(0,16,0);scene.add(ent.orb);
   ent.clouds=new THREE.Group();
   for(let i=0;i<30;i++){const a=rnd()*6.283,r=12+rnd()*34;ent.clouds.add(cloudPuff(Math.cos(a)*r,45+i*9+rnd()*8,Math.sin(a)*r,7+rnd()*9,.88))}
   scene.add(ent.clouds);
   ent.t=0;ent.ph=1;say('Phi thẳng lên mây...',2200)}}
 else if(ent.ph==1){
  const k=Math.min(1,t/FLY),oy=16+300*k*k;
  ent.orb.position.y=oy;ent.orb.rotation.y+=dt*6;
  const tr=new THREE.Mesh(G('TVFR',()=>new THREE.BoxGeometry(.35,.35,.35)),mat(i2c(),.8));
  tr.position.set((rnd()-.5)*1.4,oy-1,(rnd()-.5)*1.4);fxAdd(tr,.5,u=>{tr.material.opacity=.8*(1-u);tr.scale.setScalar(1.6*(1-u*.7))});
  if(ent.eye&&oy>=EYE_Y-4){flash(GLD);shake=Math.max(shake,20);scene.remove(ent.eye);freeObj(ent.eye);ent.eye=null;ent.streaks.g.visible=false}
  q.y=oy;P.fly=Math.max(P.fly,5);P.flyH=oy;
  shake=Math.max(shake,6);
  orbit(0,oy-14,20,0,oy+4,0);
  if(t>=FLY){
   flash(0xffffff);shake=Math.max(shake,18);
   scene.remove(ent.orb);freeObj(ent.orb);ent.orb=null;scene.remove(ent.clouds);freeObj(ent.clouds);ent.clouds=null;
   world.visible=true;gr.visible=false;fogCol=FOG0;topM.color.setHex(0xffffff);
   player.visible=true;player.scale.setScalar(ent.ps);q.set(0,46,30);
   ent.t=0;ent.ph=2;say('Thượng Vị Giới',2600)}}
 else{
  const k=Math.min(1,t/LAND),y=46*(1-k)*(1-k);
  q.set(0,y,30);P.fly=Math.max(P.fly,5);P.flyH=y+.01;yaw=Math.PI;
  orbit(0,y+8+(1-k)*10,48+(1-k)*14,0,y+1.5,30);
  if(t>=LAND){
   q.y=0;P.vy=0;P.fly=0;P.flyH=0;
   csCam=null;camYaw=0;camPitch=.427;camDist=zm0;csUnlock();P.cut=0;P.inv=Math.max(P.inv,30);
   scene.remove(ent.streaks.g);freeObj(ent.streaks.g);ent.streaks.m.dispose();ent.streaks=null;
   ent=null;
   toast('Thượng Vị Giới đang cập nhật')}}}

function lvStart(m){
 camYaw=0;camPitch=0;zm0=camDist;
 const I=ISL[cur],p=pl();lv={t:0,m,x:p.x,z:p.z,tx:I.x,tz:I.z+I.r+18};csLock();flash(0xffffff);shake=Math.max(shake,14);say('Rời đảo... rơi xuống!',2200);
 lvCl=new THREE.Group();
 for(let i=0;i<30;i++){const a=rnd()*6.283,r=10+rnd()*30;lvCl.add(cloudPuff(Math.cos(a)*r,-20-i*10-rnd()*8,Math.sin(a)*r,7+rnd()*9,.88))}
 lvCl.position.set(lv.tx,0,lv.tz);scene.add(lvCl)}
function lvStep(dt){
 const q=pl();lv.t+=dt;
 const k=Math.min(1,lv.t/FALL),y=-1-300*k*k;
 P.cut=Math.max(P.cut,2);P.inv=Math.max(P.inv,10);P.vy=0;P.fly=Math.max(P.fly,5);P.flyH=y;q.y=y;yaw+=dt*3;
 const e=Math.min(1,k/.12);q.x=lv.x+(lv.tx-lv.x)*e;q.z=lv.z+(lv.tz-lv.z)*e;
 shake=Math.max(shake,5);
 orbit(q.x,y+12,q.z+16,q.x,y-3,q.z);
 if(lv.t>=FALL){camDist=zm0;camPitch=.427;const m=lv.m;lv=null;flash(0xffffff);shake=Math.max(shake,12);realSet(m)}}

const bas=(c,x,y,z,geo,g)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,fog:false,side:THREE.DoubleSide}));m.position.set(x,y,z);g.add(m);return m};
const low=new THREE.Mesh(new THREE.CircleGeometry(750,48),new THREE.MeshBasicMaterial({map:gtex,fog:false}));low.rotation.x=-Math.PI/2;low.visible=false;scene.add(low);
const far=new THREE.Group();
bas(0xfff0c0,0,0,0,new THREE.CylinderGeometry(70,70,3,40),far);
bas(0xb9a77a,0,-19,0,new THREE.ConeGeometry(62,36,14),far).rotation.x=Math.PI;
for(let i=0;i<12;i++){const a=i/12*6.2832;bas(0xf4efe0,Math.cos(a)*64,12,Math.sin(a)*64,new THREE.CylinderGeometry(2,2.6,22,8),far);bas(0xffd646,Math.cos(a)*64,24,Math.sin(a)*64,new THREE.BoxGeometry(4,1.4,4),far)}
for(let i=0;i<10;i++){const a=i/10*6.2832;far.add(cloudPuff(Math.cos(a)*76,-6,Math.sin(a)*76,9+rnd()*6,.9))}
far.visible=false;scene.add(far);
function views(){
 npcs.forEach(n=>n.g.visible=!(ent||lv));
 const q=pl();far.visible=MAP!='tv';far.position.set(q.x,100,q.z-330);
 low.visible=MAP=='tv'&&(!ent||ent.ph>0);low.position.set(q.x,-320,q.z)}
let zm0=12;
function orbit(px,py,pz,x,y,z){const dx=px-x,dy=py-y,dz=pz-z,r=Math.hypot(dx,dy,dz),a=Math.atan2(dx,dz)+camYaw,p=Math.asin(dy/r)+camPitch,D=r*camDist/zm0,cp=Math.cos(p),sn=Math.sin(p);
 csCam=[x+Math.sin(a)*cp*D,y+sn*D,z+Math.cos(a)*cp*D,x,y,z,[-Math.sin(a)*sn,cp,-Math.cos(a)*sn]]}
function tvEnter(){
 low.material.color.copy(gr.material.color);camYaw=0;camPitch=0;zm0=camDist;
 world=buildWorld();world.visible=false;scene.add(world);
 origSky=skyM.material.map;
 cur=0;
 npcs=[npc('Thiên Môn Thủ Vệ',0xd4a017,0,-8,guardNpc),npc('Dẫn Đường Mây',0x6ec6ff,-14,-8,()=>tpMenu(0))];
 for(let i=1;i<ISL.length;i++)npcs.push(npc('Dẫn Đường Mây',0x6ec6ff,ISL[i].x,ISL[i].z,()=>tpMenu(i)));
 fogCol=HOR;
 $('tp').style.display='none';tpClose();
 entStart()}
function tvLeave(){
 BS.forEach(b=>{scene.remove(b.e.m);freeObj(b.e.m)});BS=[];B=null;ui.innerHTML='';
 lv=null;if(lvCl){scene.remove(lvCl);freeObj(lvCl);lvCl=null}
 run=null;fxClear();clearProps();csUnlock();csCam=null;P.cut=0;P.fly=0;P.flyH=0;fogCol=FOG0;
 entClean();
 npcs.forEach(n=>{scene.remove(n.g);n.sp.material.map.dispose();n.sp.material.dispose();freeObj(n.g)});npcs=[];near=null;
 if(world){scene.remove(world);freeObj(world);world=null;topM=null;eyeDeco=null}
 gr.visible=true;
 if(origSky){skyM.material.map=origSky;skyM.material.needsUpdate=true;origSky=null}
 skyM.material.color.setRGB(1,1,1);
 scene.fog.color.set(HOR)}

const baseSet=setMap;
function realSet(m){
 const was=MAP;if(was=='tv')tvLeave();
 if(m!='tv')return baseSet(m);
 if(was!='tv')prev=was=='dungeon'||was=='pt'||was=='dh'?'test':was;
 baseSet('main');enemies.forEach(e=>{scene.remove(e.m);freeObj(e.m)});enemies=[];wave=0;MAP='tv';tvEnter()}
setMap=function(m){
 if(m=='tv'&&!open_)return toast('Chưa mở khóa: dùng Thái Cực Thần Trảm khi đấu Chung Yên Hoàng Đế Cực Hạn');
 if(MAP=='tv'&&m!='tv'){if(lv)return;if(!ent){lvStart(m);return}}
 return realSet(m)};
const baseResp=respawn;
respawn=function(){if(MAP=='tv'){setMap(prev);return}baseResp()};

const baseRender=ren.render.bind(ren);
ren.render=function(s,c){
 if(MAP=='tv'&&(world&&world.visible||ent&&ent.ph>0))gr.visible=false;/* giấu cỏ map cũ, kể cả khi chiêu khác bật lại */
 if(tr){const u=player.userData;if(u.aL&&tr.t>5){u.aL.rotation.x=u.aR.rotation.x=-2.8}}
 if(csCam&&(MAP=='tv'||tr)){
  c.up.set(...(csCam[6]||[0,1,0]));
  c.position.set(csCam[0]+(rnd()-.5)*shake*.1,csCam[1],csCam[2]);
  c.lookAt(csCam[3],csCam[4],csCam[5])}
 return baseRender(s,c)};

GUIDE['Thượng Vị Giới']='<h3>Phó bản Thượng Vị Giới</h3>Đang cập nhật. Nút Map → Phó bản Thượng Vị Giới: Thiên Đạo mở ra hút bạn lên mây, rồi bạn hạ xuống đảo. Khi rời map, đảo tan biến, bạn rơi xuống rồi được đưa sang map Test. Có Đảo Mây, đảo chính và đảo này đều có Dẫn Đường Mây giúp dịch chuyển qua lại (phím I). Thiên Môn Thủ Vệ sẽ được cập nhật sau.';

const UK='tm_tvunlock_v1',ULT='Thái Cực Thần Trảm';
let open_=false,pend=false,tr=null;try{open_=localStorage.getItem(UK)==='1'}catch(e){}
const extBoss=()=>{try{return MAP=='dungeon'&&enemies.some(e=>e.boss&&e.hp>0)&&!!JSON.parse(localStorage.getItem('tm_dungeon_v1')).extreme}catch(e){return false}};
for(const s of SK)if(s.j&&s.j.n.includes(ULT)){s.j.tot=1e300;if(s.j.seq)s.j.seq[0][1]=1e300}
const sayTv=say;say=function(t,ms){if(t===ULT&&!open_&&!tr&&extBoss())pend=true;return sayTv(t,ms)};
function trStart(replay){
 const q=pl(),x=q.x,z=q.z,all=[],add=o=>{scene.add(o);all.push(o);return o};
 const bm=(c,o=1,add_)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false,blending:add_===0?THREE.NormalBlending:THREE.AdditiveBlending});
 const eye=add(mkEye());eye.position.set(x,EYE_Y,z);eye.rotation.x=Math.PI/2;
 const beam=add(new THREE.Mesh(new THREE.CylinderGeometry(5,2.2,EYE_Y,24,1,true),bm(0xffd646,.2)));beam.position.set(x,EYE_Y/2,z);
 const rune=add(new THREE.Group());rune.position.set(x,.15,z);
 [[3,3.3],[5.6,5.8],[8,8.5]].forEach(([i,o],n)=>{const m=new THREE.Mesh(new THREE.RingGeometry(i,o,n==1?8:48),bm(0xffc040,.8));m.rotation.x=-Math.PI/2;rune.add(m)});
 const link=new THREE.BoxGeometry(.22,.6,.22),gold=bm(0xffe08a,.95,0),chains=[0,1,2].map(()=>Array.from({length:36},()=>add(new THREE.Mesh(link,gold))));
 const motes=Array.from({length:60},(_,i)=>{const m=add(new THREE.Mesh(new THREE.BoxGeometry(.14,.7,.14),bm(i%3?0xffd646:0xffffff,.9)));m.userData={a:rnd()*6.283,r:1.5+rnd()*9,p:rnd()};return m});
 const man=c=>{const g=add(roblox({skin:0xf6e2a0,shirt:c,pants:0x222233,sword:1.4}));g.scale.setScalar(1.15);g.visible=false;return g};
 const bua=add(new THREE.Group());bua.add(new THREE.Mesh(new THREE.PlaneGeometry(.8,1.5),bm(0xffe36a,1,0)),new THREE.Mesh(new THREE.TorusGeometry(1.2,.07,6,40),bm(0xff5030)));
 for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.45,.08),bm(0xc01010,1,0));s.position.set(0,.35-i*.35,.02);bua.add(s)}
 const ui_=document.createElement('div');ui_.style.cssText='position:fixed;inset:0;z-index:500;pointer-events:none;font-family:serif';
 ui_.innerHTML='<div style="position:absolute;left:0;right:0;top:0;height:9%;background:#000"></div><div style="position:absolute;left:0;right:0;bottom:0;height:9%;background:#000"></div><div style="position:absolute;left:7%;right:7%;bottom:12%;padding:12px 16px;border:1px solid #d9b45a;border-radius:6px;background:linear-gradient(#1a1208e8,#000c);text-align:center"><b style="display:block;letter-spacing:3px;font-size:14px"></b><span style="display:block;color:#fff;font-size:17px;line-height:1.45;min-height:1.45em;margin-top:4px"></span></div><button style="position:absolute;right:12px;top:11%;pointer-events:auto;background:#000a;color:#ddd;border:1px solid #777;border-radius:14px;padding:5px 14px">Bỏ qua</button>';
 document.body.appendChild(ui_);
 tr={t:0,x,z,replay,eye,beam,rune,chains,motes,a:man(0x2a6fdb),b:man(0x2aa84a),bua,all,ui:ui_,sky:skyM.material.color.clone(),name:ui_.querySelector('b'),text:ui_.querySelector('span')};
 ui_.querySelector('button').onclick=()=>{if(tr)tr.t=Math.max(tr.t,TEND)};
 csLock();flash(GLD);shake=14}
function trEnd(){
 tr.all.forEach(o=>{scene.remove(o);freeObj(o)});tr.ui.remove();skyM.material.color.copy(tr.sky);player.visible=true;
 const u=player.userData;if(u.aL){u.aL.rotation.set(0,0,0);u.aR.rotation.set(0,0,0)}
 tr=null;csCam=null;csUnlock();P.fly=0;P.flyH=0;player.position.y=0}
const lerp=(a,b,k)=>a+(b-a)*Math.max(0,Math.min(1,k)),ease=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},TEND=21;
const LINES=[[0,'','Bầu trời nứt ra...'],[2,'THIÊN ĐẠO','Sức mạnh tổng thể ngươi quá mạnh - ta sẽ phải xóa sổ ngươi!'],[7.2,'ĐỒNG ĐẠO','Nắm chặt tay ta! Đừng buông!'],[10.4,'ĐỒNG ĐẠO','Không... ta không giữ được nữa!'],[12.4,'ĐẠO HỮU','Bùa Thế Mạng! Lấy mạng ta đổi cho ngươi!'],[16.4,'','Bùa phản phệ!'],[18,'THIÊN ĐẠO','Không kẻ nào thoát khỏi Thiên Đạo.']];
function trStep(dt){
 if(MAP!='dungeon'){trEnd();return}
 const q=pl(),{x,z,a,b,bua,eye}=tr,t=(tr.t+=dt);
 P.inv=Math.max(P.inv,30);P.vy=0;yaw=0;player.rotation.y=0;spinEye(eye,dt);
 const y=t<5?0:t<9.5?lerp(0,7,ease((t-5)/3)):t<12.4?lerp(7,13,ease((t-10.4)/1.6)):t<16.4?lerp(13,6,ease((t-14)/2)):lerp(6,EYE_Y,Math.pow(Math.max(0,(t-17)/4),2));
 q.x=x;q.z=z;q.y=y;if(y>0){P.fly=Math.max(P.fly,5);P.flyH=y}
 const dark=ease(t/2);skyM.material.color.setRGB(1-.75*dark,1-.85*dark,1-.9*dark);
 eye.scale.setScalar(.05+.95*ease(t/3));
 tr.beam.material.opacity=(t>4.5?.22:0)+Math.sin(t*9)*.04;tr.beam.rotation.y+=dt;
 tr.rune.rotation.y+=dt*.8;tr.rune.scale.setScalar(ease((t-3)/2)+.001);
 tr.chains.forEach((c,j)=>{const k=ease((t-4-j*.35)/1.1),an=j*2.094+t*.5,sx=x+Math.cos(an)*14,sz=z+Math.sin(an)*14;
  c.forEach((m,i)=>{const u=i/35;m.visible=u<=k;m.position.set(lerp(sx,x,u),lerp(EYE_Y*.8,y+1.6,u)+Math.sin(u*9+t*6)*.25,lerp(sz,z,u));m.lookAt(x,y+1.6,z);m.rotateX(Math.PI/2);m.rotateY(i%2*1.57)})});
 tr.motes.forEach(m=>{const d=m.userData,f=(d.p+t*.3)%1,r=d.r*(1-f*.8);m.position.set(x+Math.cos(d.a+f*3)*r,f*f*30,z+Math.sin(d.a+f*3)*r)});
 a.visible=t>6&&t<12.4;
 const au=a.userData;
 if(t<10.4){a.position.set(lerp(x-13,x-1.5,ease((t-6)/1.2)),Math.max(0,y-.4),z);a.rotation.set(0,1.57,0);au.aL.rotation.x=au.aR.rotation.x=-1.6}
 else{const k=(t-10.4)/1.4;a.position.set(lerp(x-1.5,x-8,k),Math.max(0,lerp(6.6,0,k*k)),z);a.rotation.set(0,1.57,lerp(0,1.4,k));au.aL.rotation.x=au.aR.rotation.x=-2.8}
 b.visible=t>11.8&&t<16.6;
 const bu=b.userData;
 b.position.set(lerp(x+13,x+3,ease((t-11.8)/1)),t<14?0:lerp(0,26,ease((t-14)/2.4)),z);b.rotation.y=-1.57;bu.aR.rotation.x=t<14?-1.6:-3;bu.aL.rotation.x=t<14?0:-3;
 bua.visible=t>12.8&&t<16.4;const k=ease((t-13)/1);bua.position.set(lerp(x+2.4,x,k),lerp(2,y+1.3,k),z+.9);bua.children[1].rotation.z+=dt*4;bua.scale.setScalar(1+Math.sin(t*12)*.08);
 const L=LINES.filter(l=>l[0]<=t).pop();tr.name.textContent=L[1];tr.name.style.color=L[1]=='THIÊN ĐẠO'?'#ffd646':'#8fd0ff';tr.text.textContent=L[2].slice(0,Math.floor((t-L[0])*34));
 const hitT=[5,10.4,16.4];if(hitT.some(h=>t>=h&&t-dt<h)){flash(t>16?0xffffff:GLD);shake=18;burst(x,z,24,GLD)}
 if(t>5)shake=Math.max(shake,2);
 csCam=t<2?[x,3,z+16,x,lerp(4,EYE_Y*.7,ease(t/2)),z]
 :t<5?[x+lerp(-4,4,(t-2)/3),2.2,z+10,x,lerp(9,14,(t-2)/3),z-4]
 :t<7.2?[x+Math.sin((t-5)*.45)*15,y+3,z+Math.cos((t-5)*.45)*15,x,y+1.5,z]
 :t<12.4?[x-3,y+2,z+lerp(10,13,(t-7.2)/5),x-1.5,y+.8,z]
 :t<16.4?[x+5,y+2.5,z+lerp(9,13,(t-12.4)/4),x+1,y+1.5,z]
 :[x+4,4,z+24,x,y+1,z];
 if(t>=TEND){const rp=tr.replay;trEnd();if(rp){toast('Hết kí ức');return}
  open_=true;try{localStorage.setItem(UK,'1')}catch(e){}
  flash(0xffffff);setMap('tv');if(ent)ent.t=SUCK;toast('Đã mở khóa Thượng Vị Giới')}}
let mem=null;const memBtn=document.createElement('button');memBtn.id='tvTalk';memBtn.textContent='Xem kí ức (I)';memBtn.style.display='none';document.body.appendChild(memBtn);
const memPlay=()=>{if(tr||!mem||!mem.near||paused)return;if(P.busy>0||P.lk>0||enemies.some(e=>e.boss&&e.hp>0))return toast('Không thể xem kí ức lúc đang giao chiến');trStart(true)};
memBtn.onclick=memPlay;addEventListener('keydown',e=>{if(e.code=='KeyI')memPlay()});
function memStep(){
 if(MAP!='dungeon'){if(mem){scene.remove(mem.g);mem.sp.material.map.dispose();mem.sp.material.dispose();freeObj(mem.g);mem=null}show(memBtn,false);return}
 if(!mem)mem=npc('NPC Kí Ức',0x7a4ad0,0,9,memPlay);
 const q=pl();mem.near=hyp(q.x-mem.x,q.z-mem.z)<6;mem.g.rotation.y=Math.atan2(q.x-mem.x,q.z-mem.z);mem.g.visible=!tr;show(memBtn,mem.near&&!tr&&!paused)}
function step(dt,T){
 memStep();
 if(pend&&MAP!='dungeon')pend=false;
 if(pend&&!(P.busy>0)&&!(P.cut>0)&&P.hp>0){pend=false;trStart()}
 if(tr){if(dt>0)trStep(dt);return}
 views();
 if(MAP!='tv'){show(ui,false);show(hud,false);show(talkBtn,false);return}
 if(!DC)scene.fog.color.setHex(fogCol);
 if(lv){show(ui,false);show(hud,false);show(talkBtn,false);if(dt>0){lvStep(dt);fxStep(dt)}return}
 if(ent){show(ui,false);show(hud,false);show(talkBtn,false);if(dt>0){entStep(dt);fxStep(dt)}return}
 const q=pl(),I=ISL[cur],R=I.r+4,d=hyp(q.x-I.x,q.z-I.z);if(d>R){q.x=I.x+(q.x-I.x)*R/d;q.z=I.z+(q.z-I.z)*R/d}
 if(eyeDeco)spinEye(eyeDeco,dt);
 near=null;npcs.forEach(n=>{n.g.rotation.y=Math.atan2(q.x-n.x,q.z-n.z);n.g.userData.aR.rotation.x=-.35+Math.sin(T*2+n.x)*.08;if(hyp(q.x-n.x,q.z-n.z)<9)near=n});
 show(talkBtn,!!near&&!paused);
 runStep(dt);fxStep(dt);
 const inRun=!!run&&run.phase!='done';
 show(hud,inRun);
 if(inRun){
  if(run.phase=='wave')hud.textContent='THIÊN BINH TRẬN  '+clock(run.t)+'  |  Diệt: '+run.kills;
  else if(run.phase=='intro')hud.textContent='THIÊN MÔN RUNG CHUYỂN...';
  else hud.textContent=STG[run.stage].hud+(run.stage=='f1'&&BS[0]&&BS[0].p2?' — KIM CƯƠNG NỘ':'')}
 const live=BS.filter(b=>b.ui);
 show(ui,live.length>0);
 live.forEach(b=>{
  b.ui.b.style.setProperty('--p',Math.max(0,Math.min(100,b.e.hp/b.e.max*100)).toFixed(1)+'%');
  b.ui.t.textContent=fmtN(Math.max(0,b.e.hp))+' / '+fmtN(b.e.max)});
 const top=(24+Math.max(0,live.length-1)*31)+'px';
 if(hud._t!==top){hud._t=top;hud.style.top=top}
 }
let last=now();
(function tick(){
 requestAnimationFrame(tick);
 const t=now(),dt=paused?0:Math.min(.05,(t-last)/1000);last=t;
 try{step(dt,t/1000)}catch(e){console.error(e)}})();
})();
