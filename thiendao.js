// Thử thách Thượng Vị Giới: Tầng 1, Tầng 2 và Thiên Đạo Kiếm Pháp
(function(){
const KEY='tm_thiendao_v1',G0=0xffd646,W=0xffffff;
let S={t1:0,shard:[],own:0,t2:0,k1:0};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const N=STYLES.length;STYLES.push('Thiên Đạo Kiếm Pháp');STCOL.push(G0);
// sát thương phân thân: số thực lớn nhất của JS (1.797e308), vượt mức này mới thành Infinity
const CLD=Number.MAX_VALUE;
// [phím, tên, hồi chiêu (giây), bán kính, các nhát sát thương]
const M=[['z','Thiên Đạo Trảm',6,14,[2.6e30]],['x','Thái Cực Phi Không Kiếm',8,22,[2e30,2e30,8.5e30]],
['c','Lưỡng Nghi Trấn Nhạc',9,18,[3.2e30,3.2e30,9.8e30]],['v','Cấm Pháp Thiên Kiếm',12,24,[2.4e31]],
['b','Toàn Phong Thiên Giáng',15,26,[2e31,2e31,5e31,7.5e31]],['n','Thái Cực Quy Tông',20,34,[5e33,1e35]],
['f','Thiên Đạo Quy Kiếm',30,60,[2e36,2e36,6e36]]];
SK[N]={};const DEF={};
for(const [k,n,cd,r,d] of M){SK[N][k]={n,cd:cd*60,sta:20,sp:'td_'+k};DEF['td_'+k]={k,n,r,d}}
const FXS=[],ease=k=>Math.min(1,Math.max(0,k)),V3=THREE.Vector3;
function fx(x,z,r){FXK('ring',{r,life:24,col:G0});FXK('ring',{r:r*.6,life:18,col:W});shake=Math.max(shake,8)}
const mat=(c,o=.9,map)=>new THREE.MeshBasicMaterial({color:c,map,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false});
const TJ=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),dot=(x,y,r,f,a=0,b=6.2832)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,a,b);g.fill()};
 dot(128,128,124,'#ffd646');dot(128,128,112,'#fff');dot(128,128,112,'#1a1405',1.5708,4.7124);dot(128,72,56,'#fff');dot(128,184,56,'#1a1405');dot(128,72,15,'#1a1405');dot(128,184,15,'#fff');return new THREE.CanvasTexture(c)})();
function add(o,life,up){scene.add(o);FXS.push({o,t:0,life,up});return o}
const disc=(x,y,z,r,life,flat=true)=>{const m=add(new THREE.Mesh(new THREE.CircleGeometry(r,40),mat(W,.85,TJ)),life,(o,t)=>{o.rotation.z+=.06;o.scale.setScalar(ease(t*4));o.material.opacity=.85*ease((life-t)*3)});m.position.set(x,y,z);if(flat)m.rotation.x=-Math.PI/2;return m};
function sword(len,c=G0){const g=new THREE.Group(),part=(w,h,y,col)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w*.25),mat(col,.95));m.position.y=y;g.add(m)};
 part(len*.09,len*.75,len*.375,c);part(len*.035,len*.75,len*.375,W);part(len*.3,len*.05,len*.77,G0);part(len*.04,len*.2,len*.9,0x8a6a10);return g}
const beam=(x,z,r,h,life,c=G0)=>add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20,1,true),mat(c,.5)),life,(o,t)=>{o.scale.x=o.scale.z=1+Math.sin(t*30)*.12;o.material.opacity=.5*ease((life-t)*4)}).position.set(x,h/2,z);
const boom=(x,y,z,r,tilt=0)=>{for(const[g,c]of[[new THREE.SphereGeometry(1,20,14),G0],[new THREE.TorusGeometry(1.3,.08,6,48),W]]){const m=add(new THREE.Mesh(g,mat(c,.8)),.7,(o,t)=>{o.scale.setScalar(.5+r*ease(t/.5));o.material.opacity=.8*(1-t/.7)});m.position.set(x,y,z);m.rotation.x=1.57+tilt}fx(x,z,r)};
const fly=(h,dur)=>{P.flyN++;P.flyH=h;setTimeout(()=>{P.flyN=Math.max(0,P.flyN-1)},dur*1000)};
const W8=n=>wait(n*60);
const tween=(dur,fn)=>new Promise(res=>{let done=0;add(new THREE.Group(),dur+.1,(o,t)=>{const k=Math.min(1,t/dur);fn(k);if(k>=1&&!done){done=1;res()}})});
// ngữ cảnh người thi triển: người chơi hoặc phân thân (phân thân không hiện vệt chém)
const PL={get p(){return player.position},isP:1,quiet:0};
const slashFx=(c,o)=>{if(!c.quiet)FXK('slash',o)};
// ===== hiệu ứng dùng chung =====
// quẻ bát quái vẽ bằng vạch (không dùng chữ); b = [trên, giữa, dưới], 1 = vạch liền
const tri=b=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#ffd646';b.forEach((v,i)=>{const y=26+i*34;if(v)g.fillRect(14,y,100,18);else{g.fillRect(14,y,40,18);g.fillRect(74,y,40,18)}});return new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false,depthWrite:false}))};
// vòng cung vàng xoay quanh người (thay cho kiếm ảo)
const spinArcs=(c,dur)=>{const g=new THREE.Group();for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.RingGeometry(2.6,4.2,24,1,0,2.1),mat(i?W:G0,.85));a.rotation.x=-Math.PI/2;a.rotation.z=i*2.094;a.position.y=.4*i-.4;g.add(a)}
 add(g,dur,(o,t)=>{o.position.set(c.p.x,c.p.y+1.6,c.p.z);o.rotation.y=t*24})};
// phi thẳng tới mục tiêu, để lại vệt vàng
const dashTo=(c,x,z,dur,hf)=>{const sx=c.p.x,sz=c.p.z,dx=x-sx,dz=z-sz,L=Math.hypot(dx,dz)||1,ex=x-dx/L*Math.min(3,L),ez=z-dz/L*Math.min(3,L),y0=c.p.y+1.5;
 const tr=add(new THREE.Mesh(new THREE.BoxGeometry(1.4,1.4,Math.hypot(ex-sx,ez-sz)||1),mat(G0,.7)),dur+.3,(o,t)=>{o.material.opacity=.7*ease((dur+.3-t)*3)});tr.position.set((sx+ex)/2,y0,(sz+ez)/2);tr.lookAt(ex,y0,ez);
 return tween(dur,k=>{c.p.x=sx+(ex-sx)*k;c.p.z=sz+(ez-sz)*k;if(hf)hf(k)})};
// vụ nổ có lỗ đen, bầu trời vàng xung quanh
const hole=(x,y,z,r)=>{flash(G0);boom(x,y,z,r);
 const sk=add(new THREE.Mesh(new THREE.SphereGeometry(140,24,16),mat(0xffc830,0)),2.6,(o,t)=>{o.position.copy(cam.position);o.material.opacity=.6*Math.sin(Math.min(1,t/2.6)*Math.PI)});sk.material.side=THREE.BackSide;
 const sz=t=>Math.max(.01,r*.4*Math.sin(Math.min(1,t/2.2)*Math.PI));
 const b=add(new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat(0x000000,1)),2.2,(o,t)=>o.scale.setScalar(sz(t)));b.position.set(x,y,z);
 const a=add(new THREE.Mesh(new THREE.TorusGeometry(1.7,.16,8,48),mat(G0,.95)),2.2,(o,t)=>{o.rotation.z+=.15;o.scale.setScalar(sz(t))});a.position.set(x,y,z);a.rotation.x=1.2;shake=Math.max(shake,22)};
// kiếm ảo vàng hình chữ X (chiêu C)
const gx=(x,z,sg)=>{const m=add(new THREE.Mesh(new THREE.PlaneGeometry(22,1.1),mat(G0,.95)),.5,(o,t)=>{o.scale.x=ease(t*8);o.material.opacity=.95*ease((.5-t)*3)});m.position.set(x,4,z);m.lookAt(cam.position);m.rotateZ(sg*.785);shake=Math.max(shake,6)};
// cột nổ thẳng đứng (có thể nghiêng theo hướng f)
const column=(x,z,r,h,life,col,fxv=0,fzv=0,tilt=0)=>{const m=add(new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r,h,24,1,true),mat(col,.55)),life,(o,t)=>{o.material.opacity=.55*ease((life-t)*3);o.scale.x=o.scale.z=1+t*.5});m.position.set(x,h/2*.95,z);if(tilt)m.quaternion.setFromAxisAngle(new V3(fzv,0,-fxv),tilt);return m};
// điện ảnh: thanh đen + camera
const bars=[0,1].map(i=>{const b=document.createElement('div');b.style.cssText='position:fixed;left:0;right:0;height:0;background:#000;z-index:60;pointer-events:none;transition:height .4s;'+(i?'bottom:0':'top:0');document.body.appendChild(b);return b});
const showBars=on=>bars.forEach(b=>b.style.height=on?'12%':'0');
let CIN=null;const rd0=ren.render.bind(ren);ren.render=function(s,c){if(CIN){try{CIN()}catch(e){CIN=null}}return rd0(s,c)};
// ===== hình chiêu (hình ảnh hiệu ứng của từng chiêu, không chữ, không kiếm) =====
const crescentG=(R,A,w)=>{const sh=new THREE.Shape(),n=24;for(let i=0;i<=n;i++){const t=-A/2+A*i/n,x=Math.cos(t)*R,y=Math.sin(t)*R;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 for(let i=n;i>=0;i--){const t=-A/2+A*i/n,r=R-w*Math.sin(Math.PI*i/n);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}return new THREE.ShapeGeometry(sh)};
const phx=()=>{const g=new THREE.Group(),cr=mat(0xfff0c8,.9),or=mat(0xff9a30,.9),ye=mat(G0,.9);
 const b=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),cr);b.scale.set(.8,1.1,.8);g.add(b);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),cr);h.position.set(0,1.3,.2);g.add(h);
 const bk=new THREE.Mesh(new THREE.ConeGeometry(.15,.5,6),or);bk.rotation.x=Math.PI/2;bk.position.set(0,1.25,.65);g.add(bk);
 const fg=new THREE.PlaneGeometry(.6,3.4);fg.translate(0,1.7,0);
 [-1,1].forEach(s=>{for(let i=0;i<7;i++){const f=new THREE.Mesh(fg,i&1?or:cr);f.position.set(s*.7,.5,i*.01);f.rotation.z=s*(-Math.PI/2+(i-1.5)*.3);g.add(f)}});
 for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.16,2.6,5),i&1?or:ye);t.rotation.x=-Math.PI/2;t.rotation.z=(i-2)*.25;t.position.set((i-2)*.35,-.6,-1.8);g.add(t)}
 g.scale.setScalar(1.3);return g};
// 6 hình chiêu Phượng Tước Kiếm Pháp + 2 hình chiêu Nhất Vương Tài Quyết Lục
const mkForms=()=>{const mk=(...a)=>{const g=new THREE.Group();a.forEach(m=>g.add(m));return g},
 tor=(r,arc,c,w,rz=0,rx=0)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,w,6,36,arc),mat(c,.9));m.rotation.set(rx,0,rz);return m},
 cres=(R,A,w,c,rz=0)=>{const m=new THREE.Mesh(crescentG(R,A,w),mat(c,.9));m.rotation.z=rz;return m},RED=0xff2a2a,DK=0x303060,f=[];
 f.push(mk(cres(3,2.4,1.3,RED,1.1),cres(3,2.4,.5,W,1.1)));
 f.push(mk(tor(3,4.6,RED,.16),tor(2.2,3.6,G0,.12,2.1),tor(3.8,2.8,W,.09,4.2)));
 f.push(mk(tor(3,4.6,G0,.16,0,.9),tor(2.2,3.6,RED,.12,2.1,.9),tor(3.8,2.8,W,.09,4.2,.9)));
 f.push(mk(tor(3,4.2,RED,.22,0,Math.PI/2),tor(2.4,3.2,G0,.18,3.1,Math.PI/2)));
 f.push(mk(tor(3,4.6,0xff8c1a,.35),tor(3,4.6,G0,.2),tor(3,4.6,0xfff6b0,.08),tor(2.1,3.6,0xff3a22,.2,2.1),cres(1.6,2.4,.6,0xff8c1a)));
 f.push(phx());
 f.push(mk(cres(3.4,2.4,1.5,W),cres(3.4,2.4,.5,DK),tor(2.4,6,DK,.1)));
 f.push(mk(new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,6,16,1,true),mat(W,.6)),tor(1.6,6.2,W,.1,0,Math.PI/2),tor(2.4,6.2,DK,.1,0,Math.PI/2)));
 return f};
// các hình chiêu hiện ra quanh người, xoay, rồi bay vào một điểm và hợp nhất
async function gather(arr,cx,cy,cz,R,ctr){arr.forEach((s,i)=>{const a=i/arr.length*6.2832;s.userData.p=new V3(cx+Math.cos(a)*R,cy+(i%2)*1.6,cz+Math.sin(a)*R);s.position.copy(s.userData.p);s.scale.setScalar(.001);scene.add(s)});
 add(new THREE.Group(),8,()=>arr.forEach(s=>{s.rotation.y+=.07}));
 for(const s of arr){await tween(.22,k=>s.scale.setScalar(Math.max(.001,k)));flash(G0)}
 await W8(.3);const c=new V3(ctr.x,ctr.y,ctr.z);
 await tween(.9,k=>arr.forEach(s=>{s.position.lerpVectors(s.userData.p,c,k*k);s.scale.setScalar(Math.max(.001,1-k*.9))}));
 arr.forEach(s=>scene.remove(s))}
// mỗi chiêu: hàm dựng hiệu ứng; d(i) = gây nhát sát thương thứ i
const SHOW={
z:async(x,z,d,c=PL)=>{slashFx(c,{x,z,r:14,col:G0});boom(x,1,z,9);await W8(.15);d(0)},
x:async(x,z,d,c=PL)=>{spinArcs(c,.7);fx(c.p.x,c.p.z,6);await W8(.7);d(0);await dashTo(c,x,z,.35);d(1);hole(x,4,z,22);await W8(.25);d(2)},
c:async(x,z,d,c=PL)=>{gx(x,z,1);await W8(.3);d(0);gx(x,z,-1);await W8(.3);d(1);disc(x,.2,z,12,1.2);await W8(.3);slashFx(c,{x,z,r:26,col:W});flash(W);boom(x,1,z,18);d(2)},
v:async(x,z,d,c=PL)=>{const H=26;if(c.isP)fly(H,1.7);else tween(.6,k=>c.p.y=H*k*(2-k));FXK('ring',{r:8,life:20,col:G0});await W8(.8);
 await dashTo(c,x,z,.3,k=>{if(c.isP)P.flyH=H*(1-k);else c.p.y=H*(1-k)});slashFx(c,{x,z,r:22,col:G0});flash(G0);boom(x,2,z,18);d(0)},
b:async(x,z,d,c=PL)=>{await SHOW.x(x,z,d,c);await SHOW.v(x,z,()=>d(3),c)},
n:async(x,z,d)=>{const p=player.position,dx=x-p.x,dz=z-p.z,L=Math.hypot(dx,dz)||1,nx=dx/L,nz=dz/L;
 await dashTo(PL,x,z,.3);FXK('slash',{x,z,r:30,col:G0});flash(G0);
 column(x,z,9,110,1,G0,nx,nz,.35);column(x,z,5,110,1,W,nx,nz,.35);boom(x,2,z,24,.35);d(0);await W8(.6);
 // cutscene 3D
 const sv=new V3(-nz,0,nx);let ph=0;const t0=performance.now(),mid=new V3();showBars(1);
 CIN=()=>{const t=(performance.now()-t0)/1000,q=player.position;
  if(ph<2){const o=12-Math.min(t,3)*1.5;cam.position.set(q.x+sv.x*o,q.y+4,q.z+sv.z*o);cam.lookAt(q.x,q.y+6,q.z)}
  else if(ph===2){cam.position.set(mid.x+sv.x*16,6,mid.z+sv.z*16);cam.lookAt(mid.x,3,mid.z)}
  else{cam.position.set(x+sv.x*22,12,z+sv.z*22);cam.lookAt(x,14,z)}};
 const sw=sword(14),q=player.position;sw.position.set(q.x+nx*2.5,45,q.z+nz*2.5);scene.add(sw);
 try{say('Kiếm Phượng Tước Thiên Đạo giáng xuống',1500);
  await tween(1,k=>{sw.position.y=45-40*k*k;sw.rotation.y=k*8});
  ph=1;for(let i=0;i<3;i++){FXK('ring',{r:5+i*3,life:16,col:G0});beam(q.x,q.z,2,16,.5);await W8(.35)}
  mid.set(q.x+nx*2.5,5,q.z+nz*2.5).lerp(new V3(x,2,z),.5);ph=2;FXK('ring',{r:12,life:14,col:W});flash(W);shake=Math.max(shake,18);
  const s0=sw.position.clone(),e0=new V3(x,1,z),dir=e0.clone().sub(s0).normalize(),qa=new THREE.Quaternion().setFromUnitVectors(new V3(0,-1,0),dir),qb=sw.quaternion.clone();
  await tween(.4,k=>{sw.position.lerpVectors(s0,e0,k*k);sw.quaternion.copy(qb).slerp(qa,Math.min(1,k*3))});
  ph=3;const st=add(new THREE.Mesh(new THREE.BoxGeometry(1.4,60,1.4),mat(W,.9)),.6,(o,t)=>{o.position.set(x,200-t*400,z)});st.position.set(x,200,z);
  await tween(.35,()=>{});flash(W);shake=34;column(x,z,18,170,1.6,G0);column(x,z,9,170,1.6,W);beam(x,z,4,160,1.4,W);boom(x,2,z,40);boom(x,2,z,30);d(1);
  await W8(1.1)}
 finally{scene.remove(sw);CIN=null;showBars(0)}},
f:async(x,z,d)=>{const p=player.position,cx=p.x,cz=p.z,dx=x-cx,dz=z-cz,L=Math.hypot(dx,dz)||1,bx=-dx/L,bz=-dz/L;
 // bát quái phía sau người (quẻ vẽ bằng vạch, không chữ)
 const bq=add(new THREE.Group(),12,(o,t)=>{o.position.set(player.position.x+bx*4,8,player.position.z+bz*4);o.lookAt(cam.position);o.userData.d.rotation.z+=.03});
 const ds=new THREE.Mesh(new THREE.CircleGeometry(8,48),mat(W,.9,TJ));bq.add(ds);bq.userData.d=ds;
 [[1,1,1],[0,0,0],[0,0,1],[1,1,0],[0,1,0],[1,0,1],[1,0,0],[0,1,1]].forEach((b,i)=>{const s=tri(b);s.scale.set(3,3,1);const a=i*.785;s.position.set(Math.cos(a)*11,Math.sin(a)*11,0);bq.add(s)});
 flash(G0);await W8(1);
 const aR=player.children[0]&&player.children[0].userData.aR;
 try{
  // hạ kiếm, hiện 6 hình chiêu Phượng Tước + 2 hình chiêu Nhất Vương Tài Quyết Lục rồi hợp nhất
  await gather(mkForms(),cx,6,cz,12,{x:cx,y:7,z:cz});
  flash(G0);boom(cx,7,cz,16);d(0);await W8(.4);
  // giơ kiếm lên (không kiếm ảo), hiện 4 hình chiêu đầu rồi hợp nhất
  if(aR)await tween(.6,k=>aR.rotation.x=-2.3*k);
  await gather(mkForms().slice(0,4),cx,9,cz,9,{x:cx,y:11,z:cz});
  flash(W);boom(cx,11,cz,18);d(1);await W8(.3);
  // đập chuôi kiếm
  if(aR)await tween(.25,k=>aR.rotation.x=-2.3+1.8*k);
  disc(x,.2,z,40,2);beam(x,z,12,120,1.2);flash(W);boom(x,2,z,60);boom(x,2,z,40);FXK('ring',{r:80,life:30,col:G0});shake=30;d(2);
  await W8(.5)}
 finally{if(aR)aR.rotation.x=0;scene.remove(bq)}}};
async function strike(m){P.busy++;P.lk++;try{say(m.n,1400);const[x,z]=target();await SHOW[m.k](x,z,i=>{if(m.d[i]!=null)hit(x,z,m.r,m.d[i],.2)})}finally{P.busy--;P.lk=Math.max(0,P.lk-1)}}
const run0=run;run=function(sp,k0){if(f1&&sp)return toast('Tầng 1: không dùng được kiếm pháp');if(P.sty===N&&sp&&!skinOk())return toast('Thiên Đạo Kiếm Pháp chỉ dùng với Kiếm Phượng Tước có skin Thiên Đạo');const m=sp&&DEF[sp.sp];return m?strike(m):run0(sp,k0)};
const save0=save;save=function(){const s=P.sty;if(s===N)P.sty=1;save0();P.sty=s};
let absorbed=0;const hurt0=hurt;hurt=function(d){if(P.sty===N){absorbed+=d;return}return hurt0(d)};
// ===== T: bật/tắt x100 sát thương, cấm quái hồi máu (tối đa 30 giây, hồi 2 giây cố định) =====
let tOn=0,tLeft=0;
// mọi sát thương của Thiên Đạo luôn bị kẹp về mức hữu hạn, không để thành Infinity/NaN
const hit1=hit;hit=function(...a){if(P.sty===N&&typeof a[3]==='number'){if(a[3]!==a[3])a[3]=0;else{if(tOn&&a[3]>0&&a[3]<CLD)a[3]=Math.min(CLD,a[3]*100);if(a[3]>CLD)a[3]=CLD}}return hit1(...a)};
const cd2={t:0,y:0,u:0};
function endT(msg){tOn=0;cd2.t=2;enemies.forEach(e=>{delete e.tHp});toast(msg)}
function toggleT(){if(tOn)return endT('Thiên Đạo Bá Thể: tắt');if(cd2.t>0)return;tOn=1;tLeft=30;enemies.forEach(e=>{e.tHp=e.hp});say('Thiên Đạo Bá Thể: x100 sát thương, quái không hồi máu',1800);flash(G0)}
// ===== K: phân thân dùng ngẫu nhiên 5 chiêu đầu (Z X C V B), sát thương CLD, chỉ hiệu ứng chiêu =====
let cl=null,clT=0;
function mkClone(){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.5,.4,2,10),mat(G0,.55)),h=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),mat(W,.7)),r=new THREE.Mesh(new THREE.TorusGeometry(.9,.05,6,24),mat(W,.8));b.position.y=1.2;h.position.y=2.6;r.rotation.x=Math.PI/2;r.position.y=1.2;g.add(b,h,r);return g}
function toggleClone(){if(cl){scene.remove(cl);cl=null;return toast('Đã thu phân thân')}cl=mkClone();cl.position.copy(player.position);scene.add(cl);clT=1;say('Phân thân Thiên Đạo',1200);flash(G0)}
const KM=['z','x','c','v','b'];
async function cloneStrike(e){const k=KM[Math.floor(Math.random()*5)],m=DEF['td_'+k],c={p:cl.position,isP:0,quiet:1},x=e.m.position.x,z=e.m.position.z;cl.busy=1;
 try{await SHOW[k](x,z,()=>hit(x,z,m.r,CLD,.2),c)}finally{if(cl){cl.busy=0;cl.position.y=0}}}
const EX={t:['Thiên Đạo Bá Thể',0,null],
y:['Toái Thái Cực',75,async()=>{const[x,z]=target();disc(x,6,z,8,1,false);await wait(30);flash(W);boom(x,2,z,34);hit(x,z,40,8.8e35,1);if(Math.random()<.5)enemies.forEach(e=>{if(!e.tdBoss&&!e.boss&&!e.dummy&&e.m.position.distanceTo(player.position)<40)e.hp=0})}],
u:['Phản Thiên Đạo',8,async()=>{const q=player.position,d=Math.max(absorbed,100)*1e75;absorbed=0;flash(G0);boom(q.x,2,q.z,40);hit(q.x,q.z,80,d,1)}],
k:['Phân Thân',0,null]};
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:12px;top:38%;z-index:40;display:none;flex-direction:column;gap:8px';document.body.appendChild(bar);
const eb={};
function useEx(k){if(P.sty!==N||paused)return;
 if(k==='k')return S.own?toggleClone():toast('Chưa có Thiên Đạo Kiếm Pháp');
 if(!S.t2)return;
 if(k==='t')return toggleT();
 if(P.lk>0||P.busy>0||cd2[k]>0)return;cd2[k]=EX[k][1];say(EX[k][0],1200);P.busy++;EX[k][2]().finally(()=>P.busy--)}
for(const k in EX){const b=eb[k]=document.createElement('button');b.style.cssText='width:52px;height:44px;border:2px solid #ffd646;border-radius:10px;background:#0d0a1a;color:#ffd646;font:bold 15px monospace';b.addEventListener('pointerdown',e=>{e.preventDefault();useEx(k)});bar.appendChild(b)}
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(P.sty===N&&'rtyukl'.includes(k)&&k.length===1){e.stopImmediatePropagation();if(EX[k]&&!e.repeat)useEx(k)}},true);
const active=()=>MAP==='tv'&&!!boss&&skinOk();
const sty=()=>{if(!skinOk())return toast('Thiên Đạo Kiếm Pháp chỉ dùng với Kiếm Phượng Tước có skin Thiên Đạo');P.sty=N;syncRT();buildBtns();toast('Đang dùng Thiên Đạo Kiếm Pháp')};
let shards=[],mobs=[],boss=null,wave=0,f1=null;
const skinOk=()=>{try{const d=JSON.parse(localStorage.getItem('tm_thiendao3_v1')||'{}');return P.sw===4&&!!d.skin&&d.skinOn!==0}catch(e){return false}};
const POS=[[50,20],[-55,30],[30,-60],[-40,-55],[65,-25],[-10,70],[305,-50],[340,-10]];
function foe(x,z,sc,hp,isBoss){const{m,ms}=mkEnemy();m.scale.setScalar(sc);m.position.set(x,0,z);scene.add(m);const e={m,ms,hp,lh:hp,hit:0,cd:1,wind:0,ph:Math.random()*6,tdBoss:isBoss};enemies.push(e);return e}
function drop(e){if(!e)return;const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);scene.remove(e.m)}
function clear(){f1=null;shards.forEach(s=>scene.remove(s));shards=[];mobs.forEach(drop);mobs=[];drop(boss);boss=null}
function talk(){if(paused||P.busy>0)return;
 const o=[],f=[],add=(t,fn)=>{o.push(t);f.push(fn)};
 add('Tầng 1: giết 50 quái'+(S.own?' (làm lại)':''),()=>{if(f1||boss)return toast('Đang trong thử thách');clear();f1={n:0};say('Tầng 1: giết 50 quái, không dùng được kiếm pháp',2800);flash(G0)});
 if(S.own)add('Dùng Thiên Đạo Kiếm Pháp',sty);
 if(S.own)add('Tầng 2: hạ Tướng Bầu Trời'+(S.t2?' (làm lại)':''),()=>{if(f1||boss)return toast('Đang trong thử thách');if(!skinOk())return toast('Cần Kiếm Phượng Tước có skin Thiên Đạo');boss=foe(0,-35,4,6e31,1);say('TƯỚNG BẦU TRỜI giáng lâm!',2000);flash(G0)});
 add('Rời Thượng Vị Giới',()=>setMap('main'));add('Đóng',()=>{});popup('Thiên Môn Thủ Vệ',o,0,i=>f[i]())}
window.tdTalk=talk;
if(P.sty===N){syncRT();buildBtns()}
let last=performance.now();
(function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused)for(const k in cd2)if(cd2[k]>0)cd2[k]-=dt;
 bar.style.display=P.sty===N&&S.own?'flex':'none';
 for(const k in EX){const b=eb[k];let tx=k.toUpperCase();if(k==='t')tx=tOn?Math.ceil(tLeft)+'s':cd2.t>0?'..':'T';else if(k==='k')tx=cl?'●':'K';else if(cd2[k]>0)tx=Math.ceil(cd2[k]);b.textContent=tx;b.style.display=k==='k'?'block':S.t2?'block':'none';b.style.background=(k==='t'&&tOn)||(k==='k'&&cl)?'#5a4300':'#0d0a1a'}
 for(let i=FXS.length-1;i>=0&&!paused;i--){const e=FXS[i];e.t+=dt;if(e.up)e.up(e.o,e.t);if(e.t>=e.life){scene.remove(e.o);FXS.splice(i,1)}}
 if(tOn&&!paused){if(P.sty!==N)endT('Thiên Đạo Bá Thể: tắt');else{tLeft-=dt;enemies.forEach(e=>{if(e.tHp===undefined)e.tHp=e.hp;else e.tHp=Math.min(e.tHp,e.hp);if(e.hp>e.tHp)e.hp=e.tHp});if(tLeft<=0)endT('Thiên Đạo Bá Thể: hết 30 giây')}}
 if(cl){if(P.sty!==N){scene.remove(cl);cl=null}else if(!paused){clT-=dt;let ne=null,bd=90;enemies.forEach(e=>{if(e.hp>0){const dd=e.m.position.distanceTo(cl.position);if(dd<bd){bd=dd;ne=e}}});
  if(!cl.busy){const q=player.position;let gx_=q.x+3,gz_=q.z+2;if(ne){const ex=ne.m.position.x,ez=ne.m.position.z,ddx=ex-cl.position.x,ddz=ez-cl.position.z,l=Math.hypot(ddx,ddz)||1;gx_=ex-ddx/l*8;gz_=ez-ddz/l*8;cl.rotation.y=Math.atan2(ddx,ddz)}const k=Math.min(1,dt*3);cl.position.x+=(gx_-cl.position.x)*k;cl.position.z+=(gz_-cl.position.z)*k}
  if(ne&&clT<=0&&!cl.busy){clT=2;cloneStrike(ne)}}}
 if(active()){if(P.sty!==N){P.sty=N;syncRT();buildBtns()}}else if(P.sty===N&&!S.own){P.sty=1;syncRT();buildBtns()}
 if(P.sty===N)for(const el of $('btns').parentNode.querySelectorAll('#btns button,#colL button,#colR button')){const b=el.querySelector('b');if(b&&'RTYUKL'.includes(b.textContent)&&b.textContent.length===1)el.style.display='none'}
 if(MAP!=='tv'){if(shards.length||mobs.length||boss||f1)clear();return}
 const q=player.position,busy=P.lk>0||P.cut>0;
 if(f1){
  const dead=mobs.filter(e=>e.hp<=0).length;
  mobs=mobs.filter(e=>e.hp>0&&enemies.includes(e));
  if(dead){f1.n+=dead;const o=Math.floor(S.k1/40);S.k1=Math.min(120,S.k1+dead);const nw=Math.floor(S.k1/40);keep();if(nw>o)say('Nhận ấn phân thân '+nw+'/3',2500);toast('Tầng 1: '+Math.min(50,f1.n)+'/50 · K: '+S.k1+'/120')}
  if(f1.n>=50){clear();if(!S.own){S.own=1;keep();say('Hoàn thành Tầng 1 — nhận Thiên Đạo Kiếm Pháp!',3000)}else say('Hoàn thành lại Tầng 1!',2500);flash(G0)}
  else{wave-=dt;
  if(wave<=0&&mobs.length<6&&!busy&&Math.hypot(q.x,q.z+8)>15){wave=6;for(let i=0;i<3;i++){const a=Math.random()*6.28;mobs.push(foe(q.x+Math.cos(a)*16,q.z+Math.sin(a)*16,1.3,5e5))}}}}
 if(boss){if(boss.hp<=0){boss=null;if(!S.t2){S.t2=1;keep();say('Nhận chiêu T, Y, U!',2500)}flash(G0)}else if(!enemies.includes(boss))boss=null}
})();
})();
