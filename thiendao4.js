(function(){
const KEY='tm_thiendao4_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={k:0,orb:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const godForm=()=>SK[N].z.cd===0;
let ball=null,absorbed=0,clone=null,orb=null,wait_=0,next=0,near_=null,hold=null,cutY=0;
const hurt0=hurt;hurt=function(d){if(P.sty===N)absorbed+=d;return hurt0(d)};
const hit0=hit;hit=function(...a){if(P.sty===N&&godForm())a[2]=1000;return hit0(...a)};
const cutBlock=e=>{if(!cutY||paused)return;if(e.type==='keydown'||(e.target.closest&&e.target.closest('button,#btns>*,#colR>*'))){e.preventDefault();e.stopImmediatePropagation()}};
['pointerdown','touchstart','mousedown','click','keydown'].forEach(n=>addEventListener(n,cutBlock,{capture:true,passive:false}));
function use(k){if(paused||cutY||P.sty!==N)return;
 if(k==='k')return call();
 if(!read('tm_thiendao_v1').t2)return;
 const q=player.position;
 if(k==='t')return holdStart();
 if(k==='y')return smash();
 if(k==='u'&&!(absorbed>0))return toast('Chưa nhận sát thương nào để phản');
 flash(GOLD);
 if(k==='u'){say('Phản Thiên Đạo',900);FXK('ring',{r:80,life:30,col:GOLD});hit(q.x,q.z,80,absorbed*1e75,1);absorbed=0}}
window.td4Key=use;
const zap=e=>{e.hit=8;if(e.inf&&!e.infOn)dummyInf(e,true);if(e.infOn){e.infDead=1;e.infDmg=Infinity}else e.hp=0};
function holdStart(){if(hold||cutY)return;hold={t:0,tick:0};say('Thiên Đạo Tỏa Hồn',900);flash(GOLD)}
function holdStop(){if(!hold)return;hold=null;toast('Thiên Đạo Tỏa Hồn: dừng')}
function limb2(g,x1,y1,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
const TCT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),dot=(x,y,r,f,a=0,b=6.2832)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,a,b);g.fill()};dot(64,64,62,'#fff');dot(64,64,62,'#14102a',1.5708,4.7124);dot(64,32,31,'#fff');dot(64,96,31,'#14102a');dot(64,32,8,'#14102a');dot(64,96,8,'#fff');return new THREE.CanvasTexture(c)})();
let cutT=0,hiddenFoes=[];
function hideFoes(){enemies.forEach(e=>{if(e.m&&e.m.visible){e.m.visible=false;hiddenFoes.push(e)}})}
function showFoes(){hiddenFoes.forEach(e=>{if(e.m)e.m.visible=true});hiddenFoes=[]}
function smash(){if(cutY||paused)return;if(P.busy>0||P.lk>0||P.cut>0)return toast('Đang dùng chiêu khác, chưa thể dùng Oanh Tạc Thiên Bạo');cutY=1;cutT=performance.now();P.lk++;pick=0;holdStop();hideFoes();
 ball=new THREE.Mesh(new THREE.CircleGeometry(.55,32),new THREE.MeshBasicMaterial({map:TCT,transparent:true,side:THREE.DoubleSide,fog:false}));ball.visible=false;scene.add(ball)}
const rdY=ren.render.bind(ren);
ren.render=function(s,c){try{if(cutY)cutFrame()}catch(e){console.error(e)}return rdY(s,c)};
function cutFrame(){hideFoes();const t=performance.now()-cutT,TOT=3400,raise=Math.max(0,Math.min(1,t/1000)),sq=Math.max(0,Math.min(1,(t-1500)/700));
 P.cutMax=100;P.cut=50;P.inv=Math.max(P.inv,10);
 const aR=player.children[0]&&player.children[0].userData.aR;
 if(aR)aR.rotation.x=-2.3*raise;
 player.updateMatrixWorld(true);
 if(aR&&ball&&t<2200){const p=aR.localToWorld(new THREE.Vector3(0,-1.1,0));ball.visible=true;ball.position.set(p.x,p.y+.55,p.z);ball.lookAt(cam.position);ball.rotateZ(t*.006);ball.scale.setScalar((.35+.65*raise)*(1-.85*sq)*(1+Math.sin(t/25)*.06*sq))}
 if(t>=2200&&ball&&ball.visible){ball.visible=false;const p=ball.position;FXK('boom',{x:p.x,z:p.z,r:6,col:GOLD});flash(0xffffff);shake=Math.max(shake,16)}
 if(t>=TOT){showFoes();scene.remove(ball);ball=null;cutY=0;P.cut=0;P.lk=Math.max(0,P.lk-1);slash()}}
function slash(){const q=player.position,[x,z]=target(),win=Math.random()<.5;say('Oanh Tạc Thiên Bạo',900);FXK('ring',{r:40,life:30,col:0xffffff});shake=20;hit(x,z,40,8.8e35,1);
 if(win)enemies.slice().forEach(e=>{if(e.hp>0&&!e.tdBoss&&!e.boss&&(Math.hypot(e.m.position.x-x,e.m.position.z-z)<50||e.m.position.distanceTo(q)<50))zap(e)})}
function figure(){const g=new THREE.Group(),V=THREE.Vector3,
 mk=(c,o,side)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,fog:false,depthWrite:false,side:side||THREE.FrontSide}),
 m=mk(0xfff0c8,.7),hm=mk(0xfffaf0,.8),gm=mk(0xffd646,.35,THREE.BackSide),rm=mk(0xffc830,.95);
 const put=(geo,mt,x,y,z,sx=1,sy=1,sz=1)=>{const p=new THREE.Mesh(geo,mt);p.position.set(x,y,z);p.scale.set(sx,sy,sz);g.add(p);return p};
 const blob=(r,x,y,z,sx,sy,sz,mt=m)=>{const geo=new THREE.SphereGeometry(r,20,14);put(geo,mt,x,y,z,sx,sy,sz);put(geo,gm,x,y,z,sx*1.1,sy*1.1,sz*1.1)};
 const limb=(a,b,r)=>{const d=new V().subVectors(b,a),l=d.length(),geo=new THREE.CylinderGeometry(r,r*.85,l,12);for(const[mt,k]of[[m,1],[gm,1.18]]){const p=new THREE.Mesh(geo,mt);p.position.copy(a).add(b).multiplyScalar(.5);p.quaternion.setFromUnitVectors(new V(0,1,0),d.clone().normalize());p.scale.set(k,1,k);g.add(p)}};
 const ring=(r,x,y,z,rx)=>{const p=put(new THREE.TorusGeometry(r,r*.22,8,24),rm,x,y,z);p.rotation.x=rx};
 blob(.88,0,3.72,0,1,1,1,hm);
 limb(new V(0,2.75,0),new V(0,3,0),.2);
 blob(.62,0,2.35,0,1,1,.62);blob(.42,0,1.75,0,1,1.1,.7);blob(.4,0,1.45,0,1.1,.7,.7);
 ring(.2,0,2.4,.42,0);put(new THREE.CircleGeometry(.14,16),rm,0,2.4,.42);
 for(const s of[-1,1]){
  blob(.2,s*.7,2.5,0,1,1,1);
  limb(new V(s*.7,2.5,0),new V(s*.82,1.9,.05),.17);
  ring(.15,s*.82,1.9,.05,Math.PI/2);
  limb(new V(s*.82,1.9,.05),new V(s*.72,1.3,.2),.15);
  blob(.14,s*.72,1.22,.22,1,1,1);
  limb(new V(s*.22,1.4,0),new V(s*.26,.75,.05),.22);
  ring(.17,s*.26,.75,.08,Math.PI/2);
  limb(new V(s*.26,.75,.05),new V(s*.22,.12,0),.17);
  blob(.17,s*.22,.08,.1,1,.6,1.5)}
 return g}
function call(){if(!S.k)return toast('Phân thân: đổi 100 ngọc lấy 1 ấn cam, đủ 10 ấn cam để nhận K');
 if(clone){scene.remove(clone);clone=null;return toast('Đã thu phân thân')}
 clone=figure();clone.position.copy(player.position);scene.add(clone);say('Thiên Đạo Cận Kiến',1500);flash(GOLD)}
const MOVES=[['Trảm',1.5e30],['Phi Không Kiếm',8.5e30],['Trấn Nhạc',9.8e30],['Cấm Pháp',2.4e31],['Toàn Phong',7.5e31]];
function aim(q){near_=null;let bd=80;const c=clone.position;enemies.forEach(e=>{const d=e.m.position.distanceTo(c);if(e.hp>0&&d<bd){bd=d;near_=e}});
 if(!near_)return new THREE.Vector3(q.x+3,q.y,q.z+2);
 const p=near_.m.position,dx=p.x-c.x,dz=p.z-c.z,l=Math.hypot(dx,dz)||1;clone.rotation.y=Math.atan2(dx,dz);
 return new THREE.Vector3(p.x-dx/l*5,q.y,p.z-dz/l*5)}
function strike(best){const[n,v]=MOVES[next++%MOVES.length],p=best.m.position;hit(p.x,p.z,14,v*2,.2)}
let pick=0,pickT=0;
function blink(){if(!godForm()||paused||P.sty!==N)return;if(pick){pick=0;return toast('Huỷ dịch chuyển')}pick=1;pickT=8;say('Chạm vào chỗ muốn dịch chuyển',3000)}
function jump(x,z){player.position.x=x;player.position.z=z;FXK('ring',{r:20,life:20,col:0xffffff});flash(GOLD);hit(x,z,30,5e36,1)}
addEventListener('pointerdown',e=>{if(!pick||paused||P.sty!==N)return;if(e.target.closest&&e.target.closest('button'))return;const rc=ren.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-((e.clientY-rc.top)/rc.height*2-1)),r=new THREE.Raycaster(),pt=new THREE.Vector3();r.setFromCamera(v,cam);if(!r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),pt))return toast('Không chọn được chỗ này');pick=0;e.stopImmediatePropagation();e.preventDefault();jump(pt.x,pt.z)},true);
const old=[...document.body.children].find(d=>d.style.right==='12px'&&d.style.top==='38%');if(old)old.style.visibility='hidden';
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:12px;top:38%;z-index:41;display:flex;flex-direction:column;gap:8px';document.body.appendChild(bar);
const btns=['T','Y','U','K','⚡'].map(t=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:36px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();t==='⚡'?blink():use(t.toLowerCase())});if(t==='T')['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,holdStop));bar.appendChild(b);return b});
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat)blink()});
addEventListener('keyup',e=>{if(e.code==='KeyT')holdStop()});
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
 const on=P.sty===N,t2=on&&read('tm_thiendao_v1').t2;
 btns.forEach((b,i)=>b.style.display=on&&(i<3?t2:i===3?S.k:godForm())?'block':'none');
 if(orb&&MAP!=='tv'){scene.remove(orb);orb=null}
 if(P.sty!==N)holdStop();
 const mb=bt.M2||bt.H;if(on&&mb){if(mb.innerHTML.indexOf('Xoá Sổ')<0)mb.innerHTML='<b>M2</b><i>Xoá Sổ</i>';const st=window.td3State;if(st){mb.classList.toggle('on',!!st.ap());mb.classList.toggle('lock',!st.m2Ok())}}
 if(hold&&!paused){hold.t+=dt;hold.tick-=dt;if(hold.tick<=0){hold.tick=.25;const h=player.position;let n=0;enemies.forEach(e=>{e.wind=0;e.cd=3;if(e.hp>0&&n++<8)mk('beam',{x:e.m.position.x,z:e.m.position.z,col:GOLD})});const[tx,tz]=target();[-.6,0,.6].forEach(o=>mk('beam',{x:tx+o,z:tz+o,col:0xfff2a0}));hit(h.x,h.z,60,1.2e32,0)}if(hold.t>=15){holdStop();say('Thiên Đạo Tỏa Hồn: hết 15 giây',1200)}}
 if(P.sty!==N)pick=0;
 if(pick){pickT-=dt;if(pickT<=0){pick=0;toast('Hết thời gian chọn chỗ dịch chuyển')}}
 if(paused)return;
 const q=player.position,tv=read('tm_thuongvi_v1');
 if(!S.k&&(read('tm_thiendao3_v1').cam||0)>=10){S.k=1;keep();say('Nhận K: Thiên Đạo Cận Kiến!',2500)}
 if(clone){clone.position.lerp(aim(q),Math.min(1,dt*4));wait_-=dt;if(wait_<=0&&near_){wait_=1.5;strike(near_)}}
})();
})();
