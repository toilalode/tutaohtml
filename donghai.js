'use strict';
(function(){
const KEY='tm_donghai_v1',TEAL=0x3ad0c0,DEEP=0x0a5a8a,GLD=0xffd646,hyp=Math.hypot,now=()=>performance.now(),pl=()=>player.position,rnd=Math.random;
const T1=60,WAVE_GAP=2.2,ALIVE_CAP=28,TOUCH=2.4,ARENA=88,INTRO=2.6,FOG0=0x0a3550,FLOOR0=0x2a8a9a;
const DH={dh:0,f1:0,core:0,ga:0,gb:0,lv:0,cy:0,ck:0,lvn:0,ckn:0,dsc:0,sw:0},COMBO_NEED=2;
const SW={need:10,pow:1e5,dt:1e7,kcb:1e10,kcbX:1e20,yu:1e15,hb:1e8,m1:5e9},SWN=addSword();
function addSword(){SWORDS.push(['Kiếm Đại Thánh (Đại Thánh)',1]);SWC[SWORDS.length-1]=[0xff8c1a,0xffd646];return SWORDS.length-1}
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d)for(const k in DH)if(Number.isFinite(d[k])&&d[k]>=0)DH[k]=d[k]}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DH))}catch(e){}};
setInterval(save,3000);addEventListener('pagehide',save);

const css=document.createElement('style');
css.textContent='#dhBoss{position:fixed;top:2px;left:50%;transform:translateX(-50%);width:min(34%,300px);z-index:140;display:none;text-align:center;font:bold 10px "Courier New",monospace;color:#3ad0c0;pointer-events:none;will-change:transform}'
+'.dhBar{height:16px;border:1px solid #3ad0c0;background-color:rgba(0,10,20,.85);background-image:linear-gradient(90deg,#3ad0c0,#0a5a8a);background-repeat:no-repeat;background-size:var(--p,100%) 100%;line-height:16px}'
+'#dhHud{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:140;display:none;font:bold 12px "Courier New",monospace;color:#3ad0c0;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;will-change:transform;white-space:nowrap}'
+'#dhTalk{position:fixed;right:76px;bottom:62px;z-index:300;display:none;padding:10px 18px;font:bold 14px "Courier New",monospace;color:#3ad0c0;background:rgba(0,10,25,.92);border:2px solid #3ad0c0;border-radius:10px;box-shadow:0 0 10px rgba(58,208,192,.7);will-change:transform}';
document.head.appendChild(css);
const ui=document.createElement('div');ui.id='dhBoss';document.body.appendChild(ui);
const hud=document.createElement('div');hud.id='dhHud';document.body.appendChild(hud);
const talkBtn=document.createElement('button');talkBtn.id='dhTalk';talkBtn.textContent='Nói chuyện (I)';document.body.appendChild(talkBtn);
const show=(el,on)=>{if(el._v!==on){el._v=on;el.style.display=on?'block':'none'}};
const fmtN=n=>n>=1e9?n.toExponential(2).replace('e+','e'):Math.ceil(n).toLocaleString('vi-VN');
const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

const swOn=()=>P.sty==4&&P.sw==SWN&&DH.sw>0;
const swK=()=>{if(!swOn())return 1;let k=SW.pow;if(P.form==1)k*=SW.dt;else if(P.form==2)k*=SW.kcb*SW.kcbX;return k};
window.dhHb=()=>swOn()?SW.hb:1;
window.dhFoeK=swK;
window.dhYU=()=>swOn()?SW.yu:1;
let prev='test',world=null,npcs=[],near=null,dfx=[],origSky=null,skyTex=null,run=null,BS=[],B=null,propG=null,csCam=null,csLocked=0,fogCol=FOG0;

const baseStyle=setStyle;
setStyle=function(n){
 if(MAP=='dh'&&run&&run.floor>=2&&run.phase!='done'&&n!=4)return toast('Tầng 2, 3 chỉ dùng Định Hải Kiếm Pháp');
 if(n==4&&!DH.dh)return toast('Chưa mở khoá Định Hải Kiếm Pháp — hạ Long Vương Tướng ở Phó bản Đông Hải Long Cung');
 return baseStyle(n)};

const baseDmgSw=dmgMul;
dmgMul=function(){return baseDmgSw()*swK()};
const baseLookSw=swordLook;
swordLook=function(){
 baseLookSw();
 if(swOn()&&P.form==1){PA.sb.material.color.setHex(0xffd646);PA.sg.material.color.setHex(0xffd646)}};
const baseCostSw=costMul;
costMul=function(){return swOn()?{cd:0,st:0}:baseCostSw()};
const baseAtkSw=atk;let m1Sw=false;
atk=function(){m1Sw=true;try{baseAtkSw()}finally{m1Sw=false}};
const baseHitSw=hit;
hit=function(x,z,r,d,kb){
 if(swOn()&&m1Sw){
  r=Math.max(r*SW.hb*hbMul(),12);kb=P.dom5>0?0:kb==null?.6:kb;
  enemies.forEach(e=>{const p=e.m.position,dx=p.x-x,dz=p.z-z;if(e.hp>0&&hyp(dx,dz)<r+.8){e.hp-=SW.m1;e.hit=8;const l=hyp(dx,dz)||1;if(!e.dummy){p.x+=dx/l*kb;p.z+=dz/l*kb}if(P.td>0)P.hp=Math.min(100,P.hp+.3)}});
  return}
 return baseHitSw(x,z,swOn()?r*SW.hb:r,d,kb)};

const baseCastLock=cast;
cast=function(k){
 if(P.sty==4){const c=String(k).toUpperCase();if((c=='V'||c=='F')&&!DH.lv)return toast('Chưa mở khoá — hạ Long Vương ở Tầng 2 Đông Hải Long Cung')}
 return baseCastLock(k)};
const baseBuffLock=buff;
buff=function(k){
 if(P.sty==4){
  const c=String(k).toUpperCase();
  if(c=='R'&&!DH.ck)return toast('Chưa mở khoá Định Hải Thần Châm — hạ Cùng Kỳ ở Tầng 3');
  if(c=='T'&&!DH.ga)return toast('Chưa mở khoá T — hạ Hậu Vệ A ở Tầng 2');
  if((c=='Y'||c=='U')&&!DH.gb)return toast('Chưa mở khoá Y, U — hạ Hậu Vệ B ở Tầng 2')}
 return baseBuffLock(k)};
const baseLawLock=lawMenu;
lawMenu=function(){
 if(P.sty==4&&!DH.ck)return toast('Chưa mở khoá M2 Trấn Áp — hạ Cùng Kỳ ở Tầng 3');
 return baseLawLock()};
const baseBuildLock=buildBtns;
buildBtns=function(){
 baseBuildLock();
 if(P.sty!=4)return;
 const lock={R:!DH.ck,T:!DH.ga,Y:!DH.gb,U:!DH.gb,V:!DH.lv,F:!DH.lv,H:!DH.ck,M2:!DH.ck};
 for(const k in lock)if(lock[k]&&bt[k])bt[k].style.display='none';
 placeCols()};

const fxAdd=(m,sec,upd)=>{scene.add(m);dfx.push({m,t:0,max:sec,upd})};
function fxStep(dt){dfx=dfx.filter(f=>{f.t+=dt;if(f.upd)f.upd(Math.min(1,f.t/f.max));if(f.t>=f.max){scene.remove(f.m);freeObj(f.m);return false}return true})}
function fxClear(){dfx.forEach(f=>{scene.remove(f.m);freeObj(f.m)});dfx=[]}
const disc=(x,z,r,c,o)=>{const m=new THREE.Mesh(G('DHD',()=>new THREE.CircleGeometry(1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.14,z);m.scale.setScalar(r);return m};
const ringM=(x,z,c,o)=>{const m=new THREE.Mesh(G('DHR',()=>new THREE.RingGeometry(.9,1,40)),mat(c,o));m.rotation.x=-Math.PI/2;m.position.set(x,.16,z);return m};
const bar=(x,z,a,len,w,c,o)=>{const m=new THREE.Mesh(G('DHB',()=>new THREE.BoxGeometry(1,.12,1)),mat(c,o));m.scale.set(w,1,len);m.position.set(x+Math.sin(a)*len/2,.2,z+Math.cos(a)*len/2);m.rotation.y=a;return m};
function warn(x,z,r,sec,c=TEAL){const d=disc(x,z,r,c,.2),o=ringM(x,z,c,.8);o.scale.setScalar(r);fxAdd(d,sec,k=>{d.material.opacity=.12+.3*k});fxAdd(o,sec)}
function burst(x,z,r,c){const o=ringM(x,z,c,.9);fxAdd(o,.45,k=>{o.scale.setScalar(r*(.3+k*.7));o.material.opacity=.9*(1-k)})}
const inR=(x,z,r)=>{const q=pl();return q.y<3.5&&hyp(q.x-x,q.z-z)<r};
const laneHit=(x,z,a,len,w)=>{const q=pl(),dx=q.x-x,dz=q.z-z,pr=dx*Math.sin(a)+dz*Math.cos(a),pe=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));return q.y<3.5&&pr>0&&pr<len&&pe<w/2+.8};
const harm=d=>{if(P.hp>0)hurt(d)};

const refDmg=()=>{const s=SK[P.sty]&&SK[P.sty].z,t=s&&Number.isFinite(s.tot)&&s.tot>0?s.tot:2500;return Math.max(1,t*dmgMul()/swK()/3)};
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
 const alive=run.mins.filter(e=>e.hp>0).length,n=Math.min(3+Math.floor(run.wn*.25),7,ALIVE_CAP-alive),q=pl();
 for(let i=0;i<n;i++){const a=rnd()*6.283,r=26+rnd()*22;let x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;const d=hyp(x,z);if(d>ARENA){x*=ARENA/d;z*=ARENA/d}addMinion(i%4==3?'crab':'shrimp',x,z)}
 run.wn++}

const AN={tide:'Sóng Thần!',pools:'Vòng Nước!',spear:'Đinh Ba Xuyên Hải!',summon:'Triệu Hồi Thuỷ Tộc!',cross:'Thập Tự Trảm!',slam:'Chấn Địa!',dash:'Xung Phong!',rain:'Mưa Sao!'};
const BOSSES={
 lvt:{n:'LONG VƯƠNG TƯỚNG',cast:45,sc:4.6,sc2:5.2,sk:0x3aa6a0,sh:DEEP,pn:0x06304a,sw:2.4,col:TEAL,k:1,spd:1,cdk:1,atk:['tide','pools','spear','summon'],rage:'Long Vương Tướng nổi giận — Cuồng Thuỷ!',decor:'crown',cape:0x0a8a9a,an:{}},
 ga:{n:'HẬU VỆ A',cast:30,sc:3.4,sc2:3.8,sk:0x6aa87a,sh:0x1a5a44,pn:0x0a2a22,sw:2,col:0x6ae08a,k:.8,spd:1.1,cdk:1,atk:['cross','slam','dash','summon'],rage:'Hậu Vệ A nổi điên!',decor:'shield',an:{cross:'Giáp Trảm Thập Tự!',slam:'Giáp Giáng!',dash:'Giáp Xung!'}},
 gb:{n:'HẬU VỆ B',cast:40,sc:3.4,sc2:3.8,sk:0xa88ac8,sh:0x4a1a6a,pn:0x1a0a2a,sw:2,col:0xb27aff,k:.9,spd:1.2,cdk:.95,atk:['rain','tide','pools','dash'],rage:'Hậu Vệ B nổi điên!',decor:'fins',an:{rain:'Mưa Sao Biển!',dash:'Ảnh Xung!'}},
 lv:{n:'LONG VƯƠNG',cast:80,sc:5.6,sc2:6.4,sk:0x2ab6c8,sh:0x0a4a9a,pn:0x041a4a,sw:3.2,col:0x4adfff,k:1.2,spd:1,cdk:.9,atk:['tide','spear','pools','slam','cross','summon'],rage:'Long Vương nổi giận — Nộ Hải!',decor:'crown',cape:0x1a7acc,an:{tide:'Long Vương Nộ Hải!',spear:'Long Vương Đinh Ba!',pools:'Vòng Xoáy Long Cung!',slam:'Long Vương Chấn Địa!',cross:'Long Trảm Thập Tự!'}},
 cy:{n:'CHUNG YÊN HOÀNG ĐẾ',cast:110,sc:5.4,sc2:6,sk:0x2a1a2e,sh:0x7a0a14,pn:0x1a0408,sw:3.6,col:0xff2a2a,k:1.5,spd:1.2,cdk:.75,atk:['cross','rain','dash','slam','tide'],rage:'Chung Yên Hoàng Đế nổi giận — Chung Yên Trảm Địa!',decor:'emperor',an:{cross:'Chung Yên Thập Tự!',rain:'Mưa Kiếm Chung Yên!',dash:'Chung Yên Phá Không!',slam:'Chung Yên Trảm Địa!',tide:'Chung Yên Vạn Kiếp!'}},
 ck:{n:'CÙNG KỲ',cast:100,sc:5.4,sc2:6,sk:0x5a3a8a,sh:0x2a1a5a,pn:0x120a30,col:0xb27aff,k:1.3,spd:1.5,cdk:.8,atk:['dash','slam','rain','spear','summon'],rage:'Cùng Kỳ gầm thét — Cuồng Huyết!',decor:'beast',an:{dash:'Cùng Kỳ Phi Nhào!',slam:'Cùng Kỳ Giáng!',rain:'Mưa Gai Cùng Kỳ!',spear:'Gai Xuyên Hải!',summon:'Triệu Thú!'}}
};
const STG={
 f1:{ids:['lvt'],hud:'TẦNG 1 — LONG VƯƠNG TƯỚNG',next:null},
 guards:{ids:['ga','gb'],pos:[[-26,-44],[26,-44]],len:6,hud:'TẦNG 2 — HẬU VỆ LONG CUNG',title:'Tầng 2 — Hậu Vệ Long Cung',col:TEAL,next:'lv'},
 lv:{ids:['lv'],pos:[[0,-48]],len:5.6,hud:'TẦNG 2 — LONG VƯƠNG',title:'Long Vương giáng thế!',pre:'Tiến thẳng vào trong Long Cung...',col:0x4adfff,fog:0x062a58,floor:0x1a5f8f,prop:1,next:'cy'},
 cy:{ids:['cy'],pos:[[0,-44]],len:5.6,hud:'TẦNG 2 — CHUNG YÊN HOÀNG ĐẾ',title:'Chung Yên Hoàng Đế ngăn cản!',pre:'Một luồng sát khí chặn lối...',col:0xff2a2a,fog:0x2a0a14,floor:0x5a1a2a,prop:1,fall:1,next:null},
 ck:{ids:['ck'],pos:[[0,-48]],len:5.4,hud:'TẦNG 3 — CÙNG KỲ',title:'Tầng 3 — Cùng Kỳ',col:0xb27aff,fog:0x180a30,floor:0x2a1a50,prop:1,next:null}
};

function decorate(g,c){
 const u=g.userData,bm=col=>new THREE.MeshBasicMaterial({color:col}),
  put=(geo,col,x,y,z,rx,rz,par)=>{const m=new THREE.Mesh(geo,bm(col));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);(par||g).add(m);return m},
  cone=(k,r,h,s)=>G('DHN'+k,()=>new THREE.ConeGeometry(r,h,s)),
  box=(w,h,d)=>G('DHX'+w+'_'+h+'_'+d,()=>new THREE.BoxGeometry(w,h,d)),
  cape=col=>{const m=new THREE.Mesh(G('DHCP',()=>new THREE.PlaneGeometry(.9,1.5)),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(0,1.05,-.25);g.add(m)},
  d=c.decor;
 if(d=='crown'){for(let i=0;i<5;i++){const a=i*1.2566;put(cone('c5',.08,.3,4),GLD,Math.cos(a)*.2,2.05,Math.sin(a)*.2)}cape(c.cape||0x0a8a9a)}
 else if(d=='emperor'){
  for(let i=0;i<7;i++){const a=i/7*6.2832;put(cone('e7',.08,.55,4),0xff2a2a,Math.cos(a)*.22,2.15,Math.sin(a)*.22)}
  cape(0x4a0408);
  const h=new THREE.Mesh(G('DHHL',()=>new THREE.TorusGeometry(.62,.04,6,28)),bm(0xff2a2a));h.position.set(0,1.75,-.4);g.add(h)}
 else if(d=='shield'){put(G('DHSD',()=>new THREE.CylinderGeometry(.5,.5,.08,14)),0x2a8a6a,-.3,-.55,.1,0,1.5708,u.aL);put(box(.9,1,.3),0x143a2c,0,1.1,-.3)}
 else if(d=='fins'){[-1,1].forEach(s=>put(cone('f',.1,.5,4),0xb27aff,s*.28,1.98,0,0,-s*.9));put(cone('fb',.14,.7,4),0xb27aff,0,1.3,-.3,-1.2)}
 else if(d=='beast'){
  [-1,1].forEach(s=>{put(cone('h',.12,.6,5),0xe8dcc0,s*.17,2.05,0,0,-s*.35);put(box(1.7,.06,.8),0x3a2a6a,s*1.15,1.4,-.35,0,s*.5)});
  for(let i=0;i<7;i++)put(cone('s',.09,.45,4),0xb27aff,(i-3)*.09,.75+i%4*.18,-.25,-1.5708);
  put(box(.12,.12,.9),0x2a1a5a,0,.78,-.6,.4)}}
function mkBoss(id,x,z){
 const c=BOSSES[id],hp=refDmg()*c.cast,g=roblox({skin:c.sk,shirt:c.sh,pants:c.pn,sword:c.sw||undefined});
 g.scale.setScalar(c.sc);g.position.set(x,0,z);decorate(g,c);scene.add(g);
 const e={m:g,ms:eyes(g),hp,max:hp,lh:hp,hit:0,cd:99,wind:0,ph:0,dummy:1,boss:1};
 return{id,cfg:c,e,q:[],cd:2.2,busy:0,ph:0,p2:false,arm:0,armT:0,k:c.k,col:c.col,ui:null,shown:0,landed:0}}
function addRow(name){
 const r=document.createElement('div'),n=document.createElement('div'),b=document.createElement('div'),t=document.createElement('span');
 n.textContent=name;b.className='dhBar';b.appendChild(t);r.appendChild(n);r.appendChild(b);ui.appendChild(r);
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
 summon(){B.busy=1.6;arm(-2.9,900);say(nm('summon'),1200);const n=B.p2?5:3,p=bp();for(let i=0;i<n;i++){const a=rnd()*6.283;addMinion('shrimp',p.x+Math.cos(a)*8,p.z+Math.sin(a)*8)}},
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

function unlock(key,msg){
 const fresh=!DH[key];DH[key]=1;save();
 say(msg+(fresh?'':' (đã sở hữu)'),4200);
 if(fresh&&P.sty==4)buildBtns()}
const WIN={
 lvt(){DH.f1=1;if(!DH.dh)DH.core=1;save();say('Long Vương Tướng đã gục!'+(DH.dh?'':' Nhận Lõi Định Hải — gặp Hải Thần Thủ Vệ để đổi'),4200)},
 ga(){unlock('ga','Hậu Vệ A đã gục — mở khoá T')},
 gb(){unlock('gb','Hậu Vệ B đã gục — mở khoá Y và U')},
 lv(){DH.lvn++;DH.dsc++;unlock('lv','Long Vương đã gục — Lõi Đại Thánh: '+DH.dsc+'/'+SW.need+(DH.lv?'':' — nhận skin Đại Thánh (V) và Cấm Kị (F)'))},
 cy(){
  DH.cy=1;save();
  if(window.cyGrant){window.cyGrant('seal');window.cyGrant('kt');say('Chung Yên Hoàng Đế đã gục — mở khoá B bấm thường và B giữ của Chung Yên Kiếm Pháp',4600)}
  else{say('Chung Yên Hoàng Đế đã gục',3000);toast('Không mở được khoá B: thiếu cyGrant trong dungeon.js')}},
 ck(){DH.ckn++;unlock('ck','Cùng Kỳ đã gục — nhận skin Thần Châm (R) và M2 Trấn Áp')}
};
window.dhComboOk=()=>{
 if(DH.lvn>=COMBO_NEED&&DH.ckn>=COMBO_NEED)return true;
 toast('Liên Hoàn Tuyệt Sát cần hạ Long Vương '+COMBO_NEED+' lần ('+Math.min(DH.lvn,COMBO_NEED)+'/'+COMBO_NEED+') và Cùng Kỳ '+COMBO_NEED+' lần ('+Math.min(DH.ckn,COMBO_NEED)+'/'+COMBO_NEED+')');
 return false};
function downBoss(b){
 const p=b.e.m.position;
 burst(p.x,p.z,30,b.col);flash(b.col);shake=Math.max(shake,18);
 scene.remove(b.e.m);freeObj(b.e.m);enemies=enemies.filter(x=>x!==b.e);BS=BS.filter(x=>x!==b);
 if(b.ui)b.ui.r.remove();
 WIN[b.id]()}
function stageClear(){
 run.mins.forEach(m=>{m.hp=-1});
 let nx=STG[run.stage].next;
 if(nx=='cy'&&DH.cy)nx=null;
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
 const g=new THREE.Group(),d=new THREE.Mesh(G('DHD',()=>new THREE.CircleGeometry(1,40)),mat(c,.3));
 d.rotation.x=-Math.PI/2;d.position.set(x,.1,z);d.scale.setScalar(16);g.add(d);
 for(let i=0;i<8;i++){const a=i/8*6.283,p=new THREE.Mesh(G('DHPR',()=>new THREE.CylinderGeometry(.9,1.1,14,8)),new THREE.MeshLambertMaterial({color:c}));p.position.set(x+Math.cos(a)*16,7,z+Math.sin(a)*16);g.add(p)}
 scene.add(g);propG=g}
function clearProps(){if(propG){scene.remove(propG);freeObj(propG);propG=null}}
function look(st){
 fogCol=st.fog||FOG0;gr.material.color.setHex(st.floor||FLOOR0);
 if(st.prop)setProps(st.pos[0][0],st.pos[0][1],st.col);else clearProps()}
function beginStage(name){
 const st=STG[name];
 run.stage=name;run.phase='cs';run.cs={t:0};run.pre=0;
 BS=st.ids.map((id,i)=>{const b=mkBoss(id,st.pos[i][0],st.pos[i][1]),m=b.e.m;m.position.y=st.fall?70:-14;m.scale.setScalar(b.cfg.sc*.6);return b});
 look(st);
 player.position.set(0,0,32);P.vy=0;
 csLock();flash(st.col);say(st.title,2400)}
function csStep(dt){
 const st=STG[run.stage],cs=run.cs,n=BS.length,w=st.len*.72/n,q=pl(),T=now()/1000;
 cs.t+=dt;P.cut=Math.max(P.cut,2);P.inv=Math.max(P.inv,10);
 let focus=-1;
 BS.forEach((b,i)=>{
  const t0=.4+i*w,k=Math.max(0,Math.min(1,(cs.t-t0)/w)),e=k*k*(3-2*k),m=b.e.m,p=m.position;
  if(!b.shown&&cs.t>=t0){b.shown=1;burst(p.x,p.z,26,b.col);burst(p.x,p.z,44,DEEP);flash(b.col);shake=Math.max(shake,12);say(b.cfg.n+' xuất hiện!',1600)}
  p.y=st.fall?70*(1-e*e):-14*(1-e);
  m.scale.setScalar(b.cfg.sc*(.6+.4*e));
  m.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);
  if(st.fall&&!b.landed&&k>=1){b.landed=1;burst(p.x,p.z,40,b.col);flash(0xffffff);shake=Math.max(shake,30)}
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
 say('Tầng 1 — Thuỷ Tộc Trận: sống sót '+clock(T1)+'!',2800);flash(TEAL)}
function startFloor(n){
 if(run&&run.phase!='done')return toast('Đang trong phó bản');
 if(P.sty!=4)return toast('Tầng 2, 3 chỉ dùng Định Hải Kiếm Pháp — hãy chọn Định Hải Kiếm Pháp (phím 1) trước');
 clearRun();
 run={floor:n,stage:'',phase:'cs',t:0,waveT:0,wn:0,kills:0,mins:[],intro:0,cs:null,gap:0,next:'',pre:0};
 beginStage(n==2?'guards':'ck')}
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
   say('Biển động — Long Vương Tướng giáng thế!',2600);flash(TEAL);shake=Math.max(shake,16);
   const q=pl();burst(q.x,q.z,30,TEAL);burst(q.x,q.z,50,DEEP)}}
 else if(ph=='intro'){
  run.intro-=dt;shake=Math.max(shake,4);
  if(run.intro<=0){spawnNow('lvt',0,-45);run.phase='fight';burst(0,-45,25,TEAL)}}
 else if(ph=='cs')csStep(dt);
 else if(ph=='gap'){
  run.gap-=dt;
  if(!run.pre&&run.gap<2.4){run.pre=1;say(STG[run.next].pre,2200)}
  if(run.gap<=0)beginStage(run.next)}
 else if(ph=='fight')fightStep(dt,now()/1000)}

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
function exchangeSword(){
 if(DH.sw)toast('Đã sở hữu Kiếm Đại Thánh');
 else if(DH.dsc<SW.need)toast('Chưa đủ Lõi Đại Thánh ('+DH.dsc+'/'+SW.need+') — hạ Long Vương thật ở Tầng 2');
 else{DH.dsc-=SW.need;DH.sw=1;save();say('Đã nhận Kiếm Đại Thánh — chọn ở nút Kiếm (nút 2)',3600);flash(GLD)}}
function guardNpc(){
 dialog('Hải Thần Thủ Vệ',['Tầng 1 — Thuỷ Tộc Trận'+(DH.f1?' [ĐÃ XONG]':''),'Tầng 2 — Hậu Vệ Long Cung'+(DH.cy?' [ĐÃ XONG]':DH.f1?'':' [CẦN XONG TẦNG 1]'),'Tầng 3 — Cùng Kỳ'+(DH.ck?' [ĐÃ XONG]':DH.cy?'':' [CẦN XONG TẦNG 2]'),'Đổi Lõi Định Hải ('+DH.core+')'+(DH.dh?' [ĐÃ CÓ]':''),'Đổi Kiếm Đại Thánh (Lõi Đại Thánh '+DH.dsc+'/'+SW.need+')'+(DH.sw?' [ĐÃ CÓ]':''),'Rời phó bản'],i=>{
  if(i==0)startFloor1();
  else if(i==1){if(DH.f1)startFloor(2);else toast('Cần hạ Long Vương Tướng ở Tầng 1 trước')}
  else if(i==2){if(DH.cy)startFloor(3);else toast('Cần hạ Chung Yên Hoàng Đế ở Tầng 2 trước')}
  else if(i==3)exchange();
  else if(i==4)exchangeSword();
  else setMap(prev)})}
function talk(){if(paused||MAP!='dh'||!near)return;near.fn()}
talkBtn.addEventListener('click',e=>{e.preventDefault();talk()});
addEventListener('keydown',e=>{if(e.repeat||e.code!='KeyI')return;const t=e.target;if(t&&(t.tagName=='INPUT'||t.tagName=='TEXTAREA'))return;talk()});

function dhEnter(){
 world=buildWorld();scene.add(world);
 origSky=skyM.material.map;skyM.material.map=oceanSky();skyM.material.needsUpdate=true;
 fogCol=FOG0;gr.material.color.setHex(FLOOR0);
 npcs=[npc('Hải Thần Thủ Vệ',0x0a6a8a,0,-8,guardNpc)];
 toast('Đông Hải Long Cung: lại gần Hải Thần Thủ Vệ rồi bấm Nói chuyện (phím I)')}
function dhLeave(){
 BS.forEach(b=>{scene.remove(b.e.m);freeObj(b.e.m)});BS=[];B=null;ui.innerHTML='';
 run=null;fxClear();clearProps();csUnlock();csCam=null;P.cut=0;fogCol=FOG0;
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

const baseRender=ren.render.bind(ren);
ren.render=function(s,c){
 if(csCam&&MAP=='dh'){
  c.up.set(0,1,0);
  c.position.set(csCam[0]+(rnd()-.5)*shake*.1,csCam[1],csCam[2]);
  c.lookAt(csCam[3],csCam[4],csCam[5])}
 return baseRender(s,c)};

NOTE[4].v+=' Mở khoá khi hạ Long Vương ở Tầng 2 Đông Hải Long Cung.';
NOTE[4].f+=' Mở khoá cùng Đại Thánh khi hạ Long Vương ở Tầng 2.';
NOTE[4].g='Bật/tắt Định Hải Thần Châm (nút R): sát thương ×6, kiếm cầm thành Kim Cô Bổng, hiện hình Đại Thánh phía sau. Mở khoá khi hạ Cùng Kỳ ở Tầng 3, kèm M2 Trấn Áp. T mở khi hạ Hậu Vệ A, Y và U mở khi hạ Hậu Vệ B (cần bật Thần Châm mới dùng được).';
GUIDE['Đông Hải']='<h3>Phó bản Đông Hải Long Cung</h3>Nút Map → Phó bản Đông Hải Long Cung. Nói chuyện với Hải Thần Thủ Vệ (phím I) để chọn tầng.<h3>Tầng 1 — Thuỷ Tộc Trận</h3>Sống sót 1 phút trước tôm tướng và cua binh liên tục xuất hiện — để quái chạm vào người là thua. Sau đó hạ Long Vương Tướng (Sóng Thần, Vòng Nước, Đinh Ba, triệu hồi thuỷ tộc; dưới 50% máu thì nổi giận). Hạ boss nhận Lõi Định Hải, đổi ở Hải Thần Thủ Vệ để mở Định Hải Kiếm Pháp.<h3>Tầng 2 — Hậu Vệ Long Cung</h3>Cần xong Tầng 1 và chỉ dùng được Định Hải Kiếm Pháp (Tầng 3 cũng vậy). Cutscene triệu hồi 2 Hậu Vệ: hạ Hậu Vệ A mở <b>T</b>, hạ Hậu Vệ B mở <b>Y</b> và <b>U</b>. Vào thẳng trong, cutscene triệu hồi Long Vương: hạ nó nhận skin <b>Đại Thánh (V)</b> và Định Hải Kiếm Pháp <b>Cấm Kị (F)</b>. Chung Yên Hoàng Đế xuất hiện ngăn cản: hạ nó mở <b>B bấm thường</b> và <b>B giữ</b> của Chung Yên Kiếm Pháp. Hạ xong một lần thì các lần sau Chung Yên Hoàng Đế không xuất hiện nữa.<h3>Tầng 3 — Cùng Kỳ</h3>Cần xong Tầng 2. Hạ Cùng Kỳ nhận skin <b>Thần Châm (R)</b> kèm <b>M2 Trấn Áp</b>.<h3>Khoá nút Định Hải</h3>R, T, Y, U, V, F và M2 bị ẩn cho đến khi mở khoá. Chết trong phó bản thì trở về map cũ, phần thưởng đã nhận vẫn giữ.<h3>Liên Hoàn Tuyệt Sát</h3>Chỉ hoạt động sau khi hạ Long Vương 2 lần và Cùng Kỳ 2 lần (tính cả lần đầu).<h3>Kiếm Đại Thánh</h3>Mỗi lần hạ Long Vương thật ở Tầng 2 rơi 1 Lõi Đại Thánh. Đủ 10 lõi, đổi ở Hải Thần Thủ Vệ, rồi chọn ở nút Kiếm (nút 2). Chỉ có tác dụng với Định Hải Kiếm Pháp: sát thương ×100.000, không hồi chiêu, không tốn thể lực, mọi chiêu ×100 triệu vùng đánh. Hình thái Đại Thánh (V) thêm ×10 triệu. Thần Châm / Kim Cô Bổng (R) thêm ×10 tỷ và ×1e20. Y và U ×1e15.';

buildBtns();
let last=now();
(function tick(){
 requestAnimationFrame(tick);
 const t=now(),dt=paused?0:Math.min(.05,(t-last)/1000);last=t;
 try{step(dt,t/1000)}catch(e){console.error(e)}})();
function step(dt,T){
 if(P.sty==4&&!DH.dh)baseStyle(1);
 if(P.sw==SWN&&!DH.sw){P.sw=2;syncRT();buildBtns();toast('Chưa có Kiếm Đại Thánh — cần 10 Lõi Đại Thánh từ Long Vương thật')}
 if(swOn())P.nost=Math.max(P.nost,3);
 if(MAP!='dh'){show(ui,false);show(hud,false);show(talkBtn,false);return}
 if(!DC)scene.fog.color.setHex(fogCol);
 const q=pl(),d=hyp(q.x,q.z);if(d>ARENA+4){q.x*=(ARENA+4)/d;q.z*=(ARENA+4)/d}
 near=null;npcs.forEach(n=>{n.g.rotation.y=Math.atan2(q.x-n.x,q.z-n.z);n.g.userData.aR.rotation.x=-.35+Math.sin(T*2+n.x)*.08;if(hyp(q.x-n.x,q.z-n.z)<9)near=n});
 show(talkBtn,!!near&&!paused);
 runStep(dt);fxStep(dt);
 const inRun=!!run&&run.phase!='done';
 show(hud,inRun);
 if(inRun){
  if(run.phase=='wave')hud.textContent='THUỶ TỘC TRẬN  '+clock(run.t)+'  |  Diệt: '+run.kills;
  else if(run.phase=='intro')hud.textContent='BIỂN ĐỘNG...';
  else hud.textContent=STG[run.stage].hud+(run.stage=='f1'&&BS[0]&&BS[0].p2?' — CUỒNG THUỶ':'')}
 const live=BS.filter(b=>b.ui);
 show(ui,live.length>0);
 live.forEach(b=>{
  b.ui.b.style.setProperty('--p',Math.max(0,Math.min(100,b.e.hp/b.e.max*100)).toFixed(1)+'%');
  b.ui.t.textContent=fmtN(Math.max(0,b.e.hp))+' / '+fmtN(b.e.max)});
 const top=(24+Math.max(0,live.length-1)*31)+'px';
 if(hud._t!==top){hud._t=top;hud.style.top=top}
 }
})();
