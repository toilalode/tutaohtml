(function(){
const KEY='tm_thiendao3_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={r:0,l:0,gem:0,skin:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const base={};for(const k in SK[N])base[k]={cd:SK[N][k].cd,sta:SK[N][k].sta};
let form=0,god=null,playing=0,cdR=0,cdM=0,kh=0,ap=0,eye=null;
const exp=()=>(S.skin?150:0)+(form?1000:0);
const tune=()=>{for(const k in base){const s=SK[N][k];s.cd=form?0:base[k].cd*(S.skin?.05:1);s.sta=form?0:base[k].sta*(S.skin?.05:1)}};
window.td3Cd=c=>form?0:c*(S.skin?.05:1);
const seen=new Set();
const hit0=hit;hit=function(...a){if(P.sty===N&&exp()&&a[3]>0)a[3]=Math.min(1e300,a[3]*10**Math.min(300,exp()));const r=hit0(...a);if(MAP==='tv')enemies.forEach(e=>award(e));return r};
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
function erase(e){if(e===god){scene.remove(e.m);enemies.splice(enemies.indexOf(e),1);god=null;if(!S.l){S.l=1;keep();flash(0xffffff);shake=30}}else e.hp=0}
function zap(e){if(e===god)return erase(e);e.hit=8;if(e.inf&&!e.infOn)dummyInf(e,true);if(e.infOn){e.infDead=1;e.infDmg=Infinity}else e.hp=0;award(e)}
function soul(){if(!S.r||paused||P.sty!==N)return;kh=kh?0:1;if(!kh)ap=0;say('Kiếm Hồn Thiên Đạo — '+(kh?'BẬT':'TẮT'),1200);if(kh)flash(GOLD)}
function wipe(){if(!S.r||paused||P.sty!==N)return;if(!kh)return toast('Bật Kiếm Hồn (R) trước');ap=ap?0:1;say('Xoá Sổ Vạn Vật — '+(ap?'BẬT':'TẮT'),1400);if(ap)flash(0xffffff)}
function mkEye(){
 const g=new THREE.Group(),bm=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o==null?1:o,side:THREE.DoubleSide,depthWrite:false,fog:false}),rings=[];
 [[34,.9,0xffe600],[28,.7,0xffd000],[22,.8,0xfff04a],[40,.6,0xffc400]].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r[0],r[1],8,72),bm(r[2],.9));m.rotation.set(i*.5,i*.9,i*.3);g.add(m);rings.push({m,k:.35+i*.12,ax:i%2?'y':'x'})});
 const gear=(r,n,c,s)=>{const p=new THREE.Group();for(let i=0;i<n;i++){const a=i/n*6.2832,b=new THREE.Mesh(G('TVGT',()=>new THREE.BoxGeometry(1.6,3.2,.8)),bm(c,.9));b.position.set(Math.cos(a)*r,Math.sin(a)*r,0);b.rotation.z=a-1.5708;p.add(b)}g.add(p);rings.push({m:p,k:s,ax:'z'})};
 gear(25,36,0xffb020,.45);gear(17,28,0xff8a10,-.6);
 const d=new THREE.Mesh(new THREE.CircleGeometry(10,40),bm(0x2a1200));d.position.z=.5;g.add(d);
 for(let i=0;i<18;i++){const a=i/18*6.2832,s=new THREE.Mesh(G('TVSP',()=>new THREE.BoxGeometry(.5,6,.3)),bm(i%2?0xff7a1a:0xffc040));s.position.set(Math.cos(a)*6.4,Math.sin(a)*6.4,.8);s.rotation.z=a-1.5708;g.add(s)}
 const iris=new THREE.Mesh(new THREE.RingGeometry(1.6,3.6,32),bm(0x39e07a));iris.position.z=1;g.add(iris);
 const pu=new THREE.Mesh(new THREE.CircleGeometry(1.5,24),bm(0x0b2a14));pu.position.z=1.2;g.add(pu);
 g.userData.rings=rings;return g}
const spinEye=(g,dt)=>g.userData.rings.forEach(r=>{r.m.rotation[r.ax]+=dt*r.k});
function sweep(dt){const on=P.sty===N&&kh;
 if(!on){if(eye){scene.remove(eye);eye=null}if(P.sty!==N){kh=0;ap=0}return}
 if(!eye){eye=mkEye();scene.add(eye)}
 const q=player.position;spinEye(eye,dt);
 if(ap){eye.scale.setScalar(.12);eye.position.set(q.x,q.y+26,q.z);eye.rotation.set(Math.PI/2,0,0)}
 else{eye.scale.setScalar(.07);eye.position.set(q.x-Math.sin(yaw)*3.5,q.y+5,q.z-Math.cos(yaw)*3.5);eye.rotation.set(0,yaw,0)}
 if(ap&&!paused){let n=0;enemies.slice().forEach(e=>{if(!(e.hp>0))return;if(e.s0===undefined)e.s0=e.m.scale.x;e.td5=(e.td5||0)+dt;const k=Math.min(1,e.td5/.7),p=e.m.position;p.x+=(q.x-p.x)*(.08+k*.25);p.z+=(q.z-p.z)*(.08+k*.25);p.y=k*18;e.m.scale.setScalar(Math.max(.02,e.s0*(1-k*.95)));e.wind=0;e.cd=9;if(n++<6)mk('beam',{x:p.x,z:p.z,col:GOLD});if(k>=1)zap(e)})}}
let cape=null;
function mkCape(){const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),dot=(x,y,r,f,a=0,b=6.2832)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,a,b);g.fill()};
 const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#fff3b0');gr.addColorStop(.08,'#ffd646');gr.addColorStop(.1,'#3a0a0a');gr.addColorStop(1,'#12040a');g.fillStyle=gr;g.fillRect(0,0,128,256);g.strokeStyle='#ffd646';g.lineWidth=6;g.strokeRect(3,3,122,250);
 dot(64,140,44,'#ffd646');dot(64,140,38,'#fff');dot(64,140,38,'#14102a',1.5708,4.7124);dot(64,121,19,'#fff');dot(64,159,19,'#14102a');dot(64,121,5,'#14102a');dot(64,159,5,'#fff');
 const piv=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide,fog:false}));m.position.y=-1.2;piv.add(m);piv.position.set(0,2.15,-.34);return piv}
function capeStep(){const on=form&&P.sty===N;if(!on){if(cape)cape.visible=false;return}
 if(!cape){cape=mkCape();player.add(cape)}cape.visible=true;cape.rotation.x=.12+Math.sin(performance.now()/350)*.05+Math.min(.5,Math.hypot(P.vx||0,P.vz||0)*.1)}
function ascend(){if(!S.l)return;form=!form;tune();say(form?'Thái Cực Thượng Đế':'Trở về dạng thường',1500);flash(GOLD)}
addEventListener('keyup',e=>{if(P.sty!==N)return;if(e.code==='KeyR')soul();if(e.code==='KeyL')ascend()},true);
const law0=lawMenu;lawMenu=function(){if(P.sty===N)return wipe();return law0()};
const award=e=>{if(MAP==='tv'&&!e.tdBoss&&!e.dummy&&e.hp<=0&&!seen.has(e)){seen.add(e);S.gem++;keep();toast('Ngọc Thượng Đế Tướng '+S.gem)}};
function menu(){const o=['Kiếm pháp và nhiệm vụ cũ'],f=[()=>window.td3Old()],add=(t,fn)=>{o.push(t);f.push(fn)};
 add('Tầng 3: triệu hồi Thượng Đế',summon);add('Tầng 3: thử thách 5 mini game',trial);
 if(!S.skin)add('Skin Phượng Tước: Thiên Đạo Gia Trì ('+S.gem+'/10 ngọc)',()=>{if(S.gem<10)return toast('Chưa đủ 10 Ngọc Thượng Đế Tướng');S.gem-=10;S.skin=1;keep();tune();say('Phượng Tước Thiên Đạo Gia Trì!',2000)});
 add('Đóng',()=>{});popup('Thiên Môn Thủ Vệ',o,0,i=>f[i]())}
window.td3Old=window.tdTalk;window.tdTalk=menu;
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:72px;top:38%;z-index:40;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);
const bt=[['R',soul,()=>S.r],['M2',wipe,()=>false],['L',ascend,()=>S.l]].map(([t,fn,has])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();fn()});bar.appendChild(b);return[b,has]});
tune();
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
 if(!paused){cdR-=dt;cdM-=dt}
 sweep(dt);capeStep();
 bt.forEach(([b,has])=>b.style.display=P.sty===N&&has()?'block':'none');
 if(god){if(MAP!=='tv'){scene.remove(god.m);const i=enemies.indexOf(god);if(i>=0)enemies.splice(i,1);god=null}else god.hp=god.lh=1e300}
 if(MAP==='tv')enemies.forEach(e=>award(e));else seen.clear()
})();
})();
