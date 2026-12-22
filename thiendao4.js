(function(){
const KEY='tm_thiendao4_v1',N=STYLES.indexOf('Thiên Đạo Kiếm Pháp'),GOLD=0xffd646;
let S={k:0,orb:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const godForm=()=>SK[N].z.cd===0;
let absorbed=0,clone=null,orb=null,wait_=0,next=0,near_=null,hold=null,cutY=0;
const hurt0=hurt;hurt=function(d){if(P.sty===N)absorbed+=d;return hurt0(d)};
const hit0=hit;hit=function(...a){if(P.sty===N&&godForm())a[2]=1000;return hit0(...a)};
function use(k){if(paused||P.sty!==N)return;
 if(k==='k')return call();
 if(!read('tm_thiendao_v1').t2)return;
 const q=player.position;
 if(k==='t')return holdStart();
 if(k==='y')return smash();
 flash(GOLD);
 if(k==='u'){say('Phản Thiên Đạo',900);FXK('ring',{r:80,life:30,col:GOLD});hit(q.x,q.z,80,Math.max(absorbed,100)*1e75,1);absorbed=0}}
window.td4Key=use;
const zap=e=>{e.hit=8;if(e.inf&&!e.infOn)dummyInf(e,true);if(e.infOn){e.infDead=1;e.infDmg=Infinity}else e.hp=0};
function holdStart(){if(hold||cutY)return;hold={t:0,tick:0};say('Thiên Đạo Tỏa Hồn',900);flash(GOLD)}
function holdStop(){if(!hold)return;hold=null;toast('Thiên Đạo Tỏa Hồn: dừng')}
function limb2(g,x1,y1,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function smash(){if(cutY||paused)return;cutY=1;paused=true;holdStop();
 const cv=document.createElement('canvas'),W=cv.width=innerWidth,H=cv.height=innerHeight,g=cv.getContext('2d'),u=Math.min(W,H)/10,cx=W/2,sy=H*.7,t0=performance.now(),TOT=3600;
 cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:600;background:#07040f';document.body.appendChild(cv);
 const ease=k=>Math.max(0,Math.min(1,k)),parts=[];
 const step=now=>{const t=now-t0,k=t/TOT,raise=ease(t/1100),sq=ease((t-1700)/700),burst=ease((t-2400)/500);
  g.clearRect(0,0,W,H);const bg=g.createRadialGradient(cx,H*.4,0,cx,H*.4,W*.7);bg.addColorStop(0,'#2a1d05');bg.addColorStop(1,'#07040f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const sh=sq>0&&burst<1?(Math.random()-.5)*u*.12*sq:0;g.save();g.translate(sh,sh);
  g.fillStyle='#1c2a5a';g.fillRect(cx-u*1.3,sy,u*2.6,H);g.fillStyle='#ffd646';g.fillRect(cx-u*1.3,sy,u*2.6,u*.12);g.fillRect(cx-u*.07,sy,u*.14,H);
  g.fillStyle='#e8bf93';g.fillRect(cx-u*.3,sy-u*.4,u*.6,u*.4);g.fillRect(cx-u*.75,sy-u*1.9,u*1.5,u*1.55);
  g.fillStyle='#14102a';g.fillRect(cx-u*.8,sy-u*2.0,u*1.6,u*.5);g.fillStyle='#fff';g.fillRect(cx-u*.45,sy-u*1.35,u*.2,u*.12);g.fillRect(cx+u*.25,sy-u*1.35,u*.2,u*.12);
  const lsx=cx-u*1.3,lsy=sy+u*.3;limb2(g,lsx,lsy,lsx-u*.3,lsy+u*2.4,u*.55,'#1c2a5a');
  const rsx=cx+u*1.3,rsy=sy+u*.3,ex=rsx+u*(.6+.9*raise),ey=rsy-u*(.3+1.6*raise),hx=rsx+u*(.5-.15*raise),hy=ey-u*(.4+2.1*raise*raise);
  limb2(g,rsx,rsy,ex,ey,u*.55,'#1c2a5a');limb2(g,ex,ey,hx,hy,u*.45,'#e8bf93');
  g.fillStyle='#e8bf93';g.beginPath();g.arc(hx,hy,u*.32*(1-.25*sq),0,6.2832);g.fill();
  const br=u*(.15+.85*raise)*(1-.9*sq),by=hy-u*.55*(1-sq*.6);
  if(burst<=0&&br>1){g.save();g.translate(hx,by);g.rotate(t/400);g.shadowColor='#ffd646';g.shadowBlur=u*.8;g.fillStyle='#fff';g.beginPath();g.arc(0,0,br,0,6.2832);g.fill();g.fillStyle='#14102a';g.beginPath();g.arc(0,0,br,1.5708,4.7124);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,-br/2,br/2,0,6.2832);g.fill();g.fillStyle='#14102a';g.beginPath();g.arc(0,br/2,br/2,0,6.2832);g.fill();g.fillStyle='#14102a';g.beginPath();g.arc(0,-br/2,br/7,0,6.2832);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,br/2,br/7,0,6.2832);g.fill();g.restore()}
  if(burst>0&&!parts.length)for(let i=0;i<60;i++){const a=Math.random()*6.2832,v=u*(.1+Math.random()*.5);parts.push({x:hx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:i%2?'#ffd646':'#fff'})}
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;g.fillStyle=p.c;g.globalAlpha=1-burst*.8;g.fillRect(p.x,p.y,u*.12,u*.12)});g.globalAlpha=1;
  g.restore();
  if(burst>0){g.fillStyle='rgba(255,255,255,'+(burst<.5?burst*2:2-burst*2)*.9+')';g.fillRect(0,0,W,H)}
  if(t<TOT)return requestAnimationFrame(step);
  cv.remove();paused=false;cutY=0;slash()};
 requestAnimationFrame(step)}
function slash(){const q=player.position,[x,z]=target();say('Toái Thái Cực',900);FXK('ring',{r:40,life:30,col:0xffffff});shake=20;hit(x,z,40,8.8e35,1);
 if(Math.random()<.5)enemies.forEach(e=>{if(!e.tdBoss&&!e.boss&&e.m.position.distanceTo(q)<40)zap(e)})}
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
function call(){if(!S.k)return toast('Phân thân: giết đủ 50 quái Tầng 1 rồi nhặt 3 ấn ở Đảo Mây');
 if(clone){scene.remove(clone);clone=null;return toast('Đã thu phân thân')}
 clone=figure();clone.position.copy(player.position);scene.add(clone);say('Thiên Đạo Cận Kiến',1500);flash(GOLD)}
const MOVES=[['Trảm',1.5e30],['Phi Không Kiếm',8.5e30],['Trấn Nhạc',9.8e30],['Cấm Pháp',2.4e31],['Toàn Phong',7.5e31]];
function aim(q){near_=null;let bd=80;const c=clone.position;enemies.forEach(e=>{const d=e.m.position.distanceTo(c);if(e.hp>0&&d<bd){bd=d;near_=e}});
 if(!near_)return new THREE.Vector3(q.x+3,q.y,q.z+2);
 const p=near_.m.position,dx=p.x-c.x,dz=p.z-c.z,l=Math.hypot(dx,dz)||1;clone.rotation.y=Math.atan2(dx,dz);
 return new THREE.Vector3(p.x-dx/l*5,q.y,p.z-dz/l*5)}
function strike(best){const[n,v]=MOVES[next++%MOVES.length],p=best.m.position;hit(p.x,p.z,14,v*2,.2)}
function blink(){if(!godForm()||paused||P.sty!==N)return;const[x,z]=target();player.position.x=x;player.position.z=z+4;FXK('ring',{r:20,life:20,col:0xffffff});flash(GOLD);hit(x,z,30,5e36,1)}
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
 if(hold&&!paused){hold.t+=dt;hold.tick-=dt;if(hold.tick<=0){hold.tick=.25;const h=player.position;enemies.forEach(e=>{e.wind=0;e.cd=3});FXK('ring',{r:60,life:30,col:GOLD});hit(h.x,h.z,60,1.2e32,0)}if(hold.t>=15){holdStop();say('Thiên Đạo Tỏa Hồn: hết 15 giây',1200)}}
 if(paused)return;
 const q=player.position,tv=read('tm_thuongvi_v1');
 if(!S.k&&MAP==='tv'&&read('tm_thiendao_v1').own){
  if(!orb){orb=new THREE.Mesh(new THREE.OctahedronGeometry(1.5),new THREE.MeshBasicMaterial({color:0xff9a20,fog:false}));orb.position.set(320+(Math.random()-.5)*40,2,-30+(Math.random()-.5)*40);scene.add(orb)}
  orb.rotation.y+=dt*3;
  if(Math.hypot(q.x-orb.position.x,q.z-orb.position.z)<3.5){scene.remove(orb);orb=null;S.orb++;if(S.orb>=3){S.k=1;say('Nhận K: Thiên Đạo Cận Kiến!',2500)}else toast('Ấn phân thân '+S.orb+'/3');keep()}}
 if(clone){clone.position.lerp(aim(q),Math.min(1,dt*4));wait_-=dt;if(wait_<=0&&near_){wait_=1.5;strike(near_)}}
})();
})();
