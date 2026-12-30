(function(){
const KEY='tm_thiendao3_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={r:0,l:0,gem:0,skin:0,skinOn:1,tot:0,gk:0,sky:0,cam:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}S.tot=Math.max(S.tot||0,S.gem||0);
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const base={};for(const k in SK[N])base[k]={cd:SK[N][k].cd,sta:SK[N][k].sta};
let form=0,god=null,playing=0,cdR=0,cdM=0,kh=0,ap=0,eye=null,streaks=null,tdAura=null,tdGodAura=null,sT=0;
window.td3State={skin:()=>!!S.skin,skinOn:()=>!!S.skin&&S.skinOn!==0,form:()=>!!form,ap:()=>!!ap,m2Ok:()=>!!(S.r&&kh),setSkinOn:v=>{S.skinOn=v?1:0;keep()}};
const exp=()=>(S.skin&&S.skinOn!==0?150:0)+(form?1000:0);
const tune=()=>{for(const k in base){const s=SK[N][k];s.cd=form?0:base[k].cd*(S.skin&&S.skinOn!==0?.05:1);s.sta=form?0:base[k].sta*(S.skin&&S.skinOn!==0?.05:1)}};
window.td3Cd=c=>form?0:c*(S.skin&&S.skinOn!==0?.05:1);
const seen=new Set();
const hit0=hit;hit=function(...a){if(db.dmg>0&&a[3]>0)a[3]=0;if(P.sty===N&&exp()&&a[3]>0)a[3]=Math.min(1e300,a[3]*10**Math.min(300,exp()));const r=hit0(...a);if(MAP==='tv')enemies.forEach(e=>award(e));return r};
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
function summon(){if(god&&enemies.includes(god))return;const{m,ms}=mkGodLook();m.scale.setScalar(7);m.position.set(0,0,-45);scene.add(m);god={m,ms,hp:1e300,lh:1e300,max:1e300,hit:0,cd:1,wind:0,ph:0,tdBoss:true};Object.defineProperty(god,'hp',{get:()=>1e300,set:()=>{},enumerable:true,configurable:true});enemies.push(god);say('THƯỢNG ĐẾ giáng lâm: máu vô hạn!',2500);flash(GOLD)}
function mkGodLook(){
 const m=roblox({angry:1,skin:0xfff1d6,shirt:0xffffff,pants:0xffffff}),W=0xffffff,GL=new THREE.MeshBasicMaterial({color:GOLD,fog:false});
 const add=(geo,mat,x,y,z,rx)=>{const k=new THREE.Mesh(geo,mat);k.position.set(x,y,z);if(rx)k.rotation.x=rx;m.add(k);return k};
 const white=new THREE.MeshLambertMaterial({color:W,side:THREE.DoubleSide});
 add(new THREE.BoxGeometry(.9,1.1,.5),white,0,.55,0);
 add(new THREE.PlaneGeometry(1,1.8),white,0,1.05,-.32);
 add(new THREE.BoxGeometry(.76,.1,.4),GL,0,1.05,0);
 [-.11,.11].forEach(x=>add(new THREE.BoxGeometry(.12,.07,.03),GL,x,1.7,.235));
 add(new THREE.TorusGeometry(.42,.03,8,32),GL,0,2.25,0,Math.PI/2);
 const u=m.userData;u.aL.rotation.x=u.aR.rotation.x=-1.45;
 const ms=[];m.traverse(c=>{if(c.isMesh)(Array.isArray(c.material)?c.material:[c.material]).forEach(x=>{if(x.emissive&&!ms.includes(x))ms.push(x)})});
 return{m,ms}}
let gdFx=[],gdT=4,gdN=0,gT=4,gN=0,casting=0;
const db={sta:0,dmg:0,dash:0,jump:0,abs:0,hard:0},DBN={sta:'Hết thể lực',dmg:'Không gây sát thương',dash:'Không lướt',jump:'Không nhảy',abs:'Không hấp thụ sát thương',hard:'Quái đánh đau hơn'};
const dbHud=document.createElement('div');dbHud.style.cssText='position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:141;display:none;font:bold 12px monospace;color:#ff8a8a;text-shadow:0 0 3px #000,0 0 3px #000;pointer-events:none;white-space:pre;text-align:center';document.body.appendChild(dbHud);
function addDb(keys,sec){keys.forEach(k=>db[k]=Math.max(db[k],sec));say('Bị hiệu ứng: '+keys.map(k=>DBN[k]).join(', ')+' ('+sec+' giây)',2800);flash(0xff4040)}
function dbStep(dt){
 if(MAP!=='tv')for(const k in db)db[k]=0;
 else if(!paused)for(const k in db)if(db[k]>0)db[k]=Math.max(0,db[k]-dt);
 if(db.sta>0)P.st=-.001;
 const t=Object.keys(db).filter(k=>db[k]>0).map(k=>DBN[k]+' '+Math.ceil(db[k])+'s').join('\n');
 dbHud.style.display=t?'block':'none';if(t&&dbHud.textContent!==t)dbHud.textContent=t}
const blockDb=(e,k,msg)=>{if(db[k]>0){e.stopImmediatePropagation();e.preventDefault();toast(msg)}};
addEventListener('keydown',e=>{if(e.code==='Space')blockDb(e,'jump','Đang bị hiệu ứng: không nhảy được');if(e.code==='KeyQ')blockDb(e,'dash','Đang bị hiệu ứng: không lướt được')},true);
['pointerdown','touchstart','mousedown','click'].forEach(ev=>addEventListener(ev,e=>{const t=e.target&&e.target.closest?e.target.closest('#btns>*,#colR>*,.col>*'):null;if(!t)return;if(t.classList.contains('c4'))blockDb(e,'jump','Đang bị hiệu ứng: không nhảy được');if(t.classList.contains('c6'))blockDb(e,'dash','Đang bị hiệu ứng: không lướt được')},true));
const hurtB=hurt;hurt=function(d){if(db.hard>0)d*=3;if(db.abs>0&&P.sty===N){const s=P.sty;P.sty=1;try{return hurtB(d)}finally{P.sty=s}}return hurtB(d)};
function gdDisc(x,z,r,col,op){const k=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false,fog:false}));k.rotation.x=-Math.PI/2;k.position.set(x,.15,z);scene.add(k);return k}
function gdPush(o,life,up,end){gdFx.push({o,t:0,life,up,end})}
function gdClear(){gdFx.forEach(f=>scene.remove(f.o));gdFx=[]}
function gdBlast(x,z,r,d,h){flash(GOLD);shake=Math.max(shake,12);const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.35,r*.35,70,16,1,true),new THREE.MeshBasicMaterial({color:0xfff3b0,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false,fog:false}));b.position.set(x,35,z);scene.add(b);gdPush(b,.3,(o,t)=>{o.material.opacity=.7*(1-t/.3)});if(Math.hypot(player.position.x-x,player.position.z-z)<r&&player.position.y<3.5){hurt(d);if(h)h()}}
const FOE_MOVES=[
 (s,h)=>{const x=player.position.x,z=player.position.z,k=gdDisc(x,z,7,0xffd646,.2);gdPush(k,1.3,(o,t)=>{o.material.opacity=.2+.5*t/1.3},()=>gdBlast(x,z,7,30,h))},
 (s,h)=>{const gx=s.m.position.x,gz=s.m.position.z,k=new THREE.Mesh(new THREE.TorusGeometry(1,.08,8,64),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false,fog:false}));k.rotation.x=Math.PI/2;k.position.set(gx,.4,gz);scene.add(k);let hitDone=0;gdPush(k,1.8,(o,t)=>{const r=3+t/1.8*34;o.scale.setScalar(r);if(!hitDone&&Math.abs(Math.hypot(player.position.x-gx,player.position.z-gz)-r)<2.5&&player.position.y<3.5){hitDone=1;hurt(30);shake=Math.max(shake,10);if(h)h()}})},
 (s,h)=>{for(let i=0;i<6;i++){const a=Math.random()*6.2832,r=Math.random()*20,x=player.position.x+Math.cos(a)*r,z=player.position.z+Math.sin(a)*r,k=gdDisc(x,z,4.5,0xffffff,.2),life=.8+i*.15;gdPush(k,life,(o,t)=>{o.material.opacity=.2+.5*t/life},()=>gdBlast(x,z,4.5,20,h))}}];
const GD_NAMES=['Thiên Nhãn Phán Quyết','Thái Cực Trấn Áp','Vạn Kiếm Thiên Giáng'],GEN_NAMES=['Thiên Binh Trảm','Lôi Kiếm Trận','Phong Kiếm Giáng'];
function styleGeneral(e){
 e.tdLook=1;const m=e.m,u=m.userData;
 m.children[0].material.color.setHex(0x2c6bd6);
 [u.lL,u.lR].forEach(l=>l.children[0].material.color.setHex(0x1c2f66));
 const b=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,1.6),new THREE.MeshBasicMaterial({color:0xdde6ee}));b.position.set(0,-.72,.8);u.aR.add(b);
 const g=new THREE.Mesh(new THREE.BoxGeometry(.34,.06,.06),new THREE.MeshBasicMaterial({color:GOLD}));g.position.set(0,-.72,.04);u.aR.add(g)}
async function godCast(i){
 if(casting||playing)return;casting=1;playing=1;paused=true;
 const g=god;let won=false;
 try{won=await game(Math.floor(Math.random()*5))}finally{paused=false;playing=0}
 if(!g||god!==g||MAP!=='tv'){casting=0;return}
 const extra=['dash','jump','abs','hard'];
 addDb([Math.random()<.5?'sta':'dmg',...extra],won?15:30);
 FOE_MOVES[i](g,null);casting=0}
function godMoves(dt){
 if(MAP!=='tv'){if(gdFx.length)gdClear();gdT=4;gT=4;return}
 if(paused)return;
 for(let i=gdFx.length-1;i>=0;i--){const f=gdFx[i];f.t+=dt;if(f.up)f.up(f.o,f.t);if(f.t>=f.life){scene.remove(f.o);gdFx.splice(i,1);if(f.end)f.end()}}
 if(god){gdT-=dt;if(gdT<=0&&!casting){gdT=5;const i=gdN++%3;say('Thượng Đế: '+GD_NAMES[i]+' — giải mini game!',1800);godCast(i)}}else gdT=4;
 const gen=enemies.find(e=>e.tdBoss&&e!==god&&e.hp>0);
 if(gen){gT-=dt;if(gT<=0){gT=5;const i=gN++%3;say('Tướng Bầu Trời: '+GEN_NAMES[i],1600);FOE_MOVES[i](gen,()=>addDb([Math.random()<.5?'sta':'dmg'],7))}}else gT=4}
function erase(e){if(e===god){scene.remove(e.m);enemies.splice(enemies.indexOf(e),1);god=null;S.gk++;keep();flash(0xffffff);shake=30;toast('Giết Thượng Đế '+S.gk+'/25');chkL()}else e.hp=0}
const needL=()=>S.tot>=1500&&S.sky>=50&&S.gk>=25;
function chkL(){if(S.l||!needL())return;S.l=1;keep();say('Nhận L: Thái Cực Thượng Đế!',3000);flash(GOLD)}
function zap(e){if(e===god)return erase(e);e.hit=8;if(e.dummy)e.m.visible=false;if(e.inf&&!e.infOn)dummyInf(e,true);if(e.infOn){e.infDead=1;e.infDmg=Infinity}else e.hp=0;award(e)}
function mkTdStreaks(n){
 const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:GOLD,transparent:true,opacity:.9,fog:false,depthWrite:false}),geo=G('TDST',()=>new THREE.BoxGeometry(.18,.18,3)),a=[];
 for(let i=0;i<n;i++){const s=new THREE.Mesh(geo,m);s.visible=false;g.add(s);a.push({s,a:Math.random()*6.2832,r:6+Math.random()*24,h:Math.random()*9,ph:Math.random(),sp:.55+Math.random()*.55})}
 return{g,a,m}}
function restoreMobs(){
 if(streaks)streaks.g.visible=false;
 enemies.forEach(e=>{
  if(e.td5Pos){e.m.position.copy(e.td5Pos);delete e.td5Pos}
  if(e.s0!==undefined){e.m.scale.setScalar(e.s0);delete e.s0}
  e.m.visible=true;e.td5=0;
  if(e.dummy){if(e.infOn){e.infDead=0;e.infDmg=0;e.apKill=0}else if(!(e.hp>0)){const mx=e.max||e.lh||1e6;e.hp=mx;e.lh=mx}}})}
function soul(){if(!S.r||paused||P.sty!==N)return;kh=kh?0:1;if(!kh){ap=0;restoreMobs()}say('Kiếm Hồn Thiên Đạo — '+(kh?'BẬT':'TẮT'),1200);if(kh)flash(GOLD)}
function wipe(){if(paused||P.sty!==N)return;if(db.dmg>0)return toast('Đang bị hiệu ứng: không gây sát thương');if(!S.r)return toast('Chưa có Kiếm Hồn Thiên Đạo');if(!kh)return toast('Bật Kiếm Hồn (R) trước');ap=ap?0:1;if(!ap)restoreMobs();say('Xoá Sổ Vạn Vật — '+(ap?'BẬT':'TẮT'),1400);if(ap)flash(0xffffff)}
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
 if(!on){if(eye){scene.remove(eye);eye=null}if(ap)restoreMobs();if(streaks)streaks.g.visible=false;if(P.sty!==N){kh=0;ap=0}return}
 if(!eye){eye=mkEye();scene.add(eye)}
 if(!streaks){streaks=mkTdStreaks(70);scene.add(streaks.g)}
 const q=player.position;spinEye(eye,dt);
 const ex=q.x-Math.sin(yaw)*3.5,ey=q.y+5,ez=q.z-Math.cos(yaw)*3.5;
 eye.scale.setScalar(.07);eye.position.set(ex,ey,ez);eye.rotation.set(0,yaw,0);
 streaks.g.visible=!!ap;
 if(ap&&!paused){
  sT+=dt;
  streaks.a.forEach(p=>{p.s.visible=true;const u=(p.ph+sT*p.sp*.6)%1,f=u*u,ang=p.a+u*2.2,rr=p.r*(1-f);p.s.position.set(ex+Math.cos(ang)*rr,Math.max(.3,p.h+(ey-p.h)*f),ez+Math.sin(ang)*rr);p.s.lookAt(ex,ey,ez)});
  enemies.slice().forEach(e=>{if(!(e.hp>0))return;if(e.s0===undefined)e.s0=e.m.scale.x;if(!e.td5Pos)e.td5Pos=e.m.position.clone();e.td5=(e.td5||0)+dt;const k=Math.min(1,e.td5/.7),p=e.m.position;p.x+=(ex-p.x)*(.08+k*.25);p.z+=(ez-p.z)*(.08+k*.25);p.y=e.td5Pos.y+(ey-e.td5Pos.y)*k;e.m.scale.setScalar(Math.max(.02,e.s0*(1-k*.95)));e.wind=0;e.cd=9;if(k>=1)zap(e)})}}
function mkCape(){const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),dot=(x,y,r,f,a=0,b=6.2832)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,a,b);g.fill()};
 const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#fff3b0');gr.addColorStop(.12,'#ffffff');gr.addColorStop(.5,'#fff9e2');gr.addColorStop(.88,'#ffffff');gr.addColorStop(1,'#ffe27a');g.fillStyle=gr;g.fillRect(0,0,128,256);g.strokeStyle='#ffd646';g.lineWidth=6;g.strokeRect(3,3,122,250);
 dot(64,132,42,'#ffd646');dot(64,132,37,'#fff');dot(64,132,37,'#14102a',1.5708,4.7124);dot(64,113.5,18.5,'#fff');dot(64,150.5,18.5,'#14102a');dot(64,113.5,5,'#14102a');dot(64,150.5,5,'#fff');
 const piv=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide,fog:false}));m.position.y=-1.2;piv.add(m);piv.position.set(0,2.15,-.34);return piv}
let cape=null;
function capeStep(){const on=form&&P.sty===N;if(!on){if(cape)cape.visible=false;return}
 if(!cape){cape=mkCape();player.add(cape)}cape.visible=true;cape.rotation.x=.12+Math.sin(performance.now()/350)*.05+Math.min(.5,Math.hypot(P.vx||0,P.vz||0)*.1)}
function mkTdAura(){
 const g=new THREE.Group(),bm=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false});
 const tc=document.createElement('canvas');tc.width=tc.height=128;const q=tc.getContext('2d'),d=(x,y,r,f,a=0,b=6.2832)=>{q.fillStyle=f;q.beginPath();q.arc(x,y,r,a,b);q.fill()};
 d(64,64,60,'#ffd646');d(64,64,54,'#fff');d(64,64,54,'#14102a',1.5708,4.7124);d(64,37,27,'#fff');d(64,91,27,'#14102a');d(64,37,7,'#14102a');d(64,91,7,'#fff');
 const disc=new THREE.Mesh(new THREE.CircleGeometry(.32,24),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tc),transparent:true,opacity:.78,side:THREE.DoubleSide,depthWrite:false,fog:false}));
 disc.position.set(0,0,.05);g.add(disc);
 const r1=new THREE.Mesh(new THREE.TorusGeometry(.36,.016,6,28),bm(0xffffff,.72));g.add(r1);
 const r2=new THREE.Mesh(new THREE.TorusGeometry(.42,.014,6,28),bm(0x14102a,.65));r2.rotation.x=Math.PI/2;g.add(r2);
 const o1=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),bm(0xffffff,.9)),o2=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),bm(0x14102a,.9));
 o1.position.set(.38,0,0);o2.position.set(-.38,0,0);g.add(o1,o2);
 g.userData={disc,r1,r2,o1,o2};
 const gd=new THREE.Group();
 const shell=new THREE.Mesh(new THREE.CylinderGeometry(.16,.11,1.65,10,1,true),bm(0xfff3b0,.28));shell.rotation.x=Math.PI/2;shell.position.z=.1;gd.add(shell);
 const g1=new THREE.Mesh(new THREE.TorusGeometry(.52,.024,6,32),bm(0xffd646,.78));g1.position.z=.1;gd.add(g1);
 const g2=new THREE.Mesh(new THREE.TorusGeometry(.6,.018,6,32),bm(0xffffff,.75));g2.rotation.y=Math.PI/2;g2.position.z=.1;gd.add(g2);
 gd.userData={g1,g2};gd.visible=false;g.add(gd);
 tdGodAura=gd;return g}
function auraStep(dt){
 const on=P.sw===4&&!!S.skin&&S.skinOn!==0;
 if(!on){if(tdAura)tdAura.visible=false;return}
 if(!tdAura){tdAura=mkTdAura();PA.sb.add(tdAura)}
 tdAura.visible=true;const u=tdAura.userData,t=performance.now()/1000;
 u.disc.rotation.z+=dt*1.8;u.r1.rotation.z-=dt*1.4;u.r2.rotation.y+=dt*2;
 u.o1.position.set(Math.cos(t*4)*.38,Math.sin(t*4)*.38,Math.sin(t*2)*.2);
 u.o2.position.set(Math.cos(t*4+Math.PI)*.38,Math.sin(t*4+Math.PI)*.38,-Math.sin(t*2)*.2);
 if(tdGodAura){tdGodAura.visible=!!form;if(form){tdGodAura.userData.g1.rotation.z+=dt*2.4;tdGodAura.userData.g2.rotation.x-=dt*2.2}}}
function ascend(){if(!S.l)return;form=!form;tune();say(form?'Thái Cực Thượng Đế':'Trở về dạng thường',1500);flash(GOLD)}
addEventListener('keyup',e=>{if(P.sty!==N)return;if(e.code==='KeyR')soul();if(e.code==='KeyL')ascend()},true);
const law0=lawMenu;lawMenu=function(){if(P.sty===N)return wipe();return law0()};
const award=e=>{if(MAP!=='tv'||e.dummy||!(e.hp<=0)||seen.has(e))return;seen.add(e);if(e.tdBoss){if(e===god)return;S.sky++;keep();toast('Tướng Bầu Trời '+S.sky+'/50');return chkL()}S.gem++;S.tot++;keep();toast('Ngọc Thượng Đế Tướng '+S.gem);chkL()};
function menu(){const o=['Kiếm pháp và nhiệm vụ cũ'],f=[()=>window.td3Old()],add=(t,fn)=>{o.push(t);f.push(fn)};
 add('Tầng 3: triệu hồi Thượng Đế',summon);add('Tầng 3: thử thách 5 mini game',trial);
 if(!S.skin)add('Skin Phượng Tước: Thiên Đạo Gia Trì ('+S.gem+'/10 ngọc)',()=>{if(S.gem<10)return toast('Chưa đủ 10 Ngọc Thượng Đế Tướng');S.gem-=10;S.skin=1;S.skinOn=1;keep();tune();say('Phượng Tước Thiên Đạo Gia Trì!',2000)});
 add('Đóng',()=>{});popup('Thiên Môn Thủ Vệ',o,0,i=>f[i]())}
window.td3Old=window.tdTalk;window.tdTalk=menu;
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:72px;top:38%;z-index:40;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);
const bt=[['R',soul,()=>S.r],['L',ascend,()=>S.l]].map(([t,fn,has])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();fn()});bar.appendChild(b);return[b,has]});
tune();
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
 if(!paused){cdR-=dt;cdM-=dt}
 sweep(dt);capeStep();auraStep(dt);
 bt.forEach(([b,has])=>b.style.display=P.sty===N&&has()?'block':'none');
 godMoves(dt);
 dbStep(dt);
 enemies.forEach(e=>{if(e.tdBoss&&e!==god&&!e.tdLook)styleGeneral(e)});
 if(god){if(MAP!=='tv'){scene.remove(god.m);const i=enemies.indexOf(god);if(i>=0)enemies.splice(i,1);god=null}else god.hp=god.lh=1e300}
 if(MAP==='tv')enemies.forEach(e=>award(e));else seen.clear()
})();
})();
