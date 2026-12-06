/* Định Hải Thần Trảm: Ngộ Không 3D khổng lồ phi kiếm, bay lên cầm kiếm nghiêng lưng, bỏ đoạn kiếm lên trên, nổi bật người chơi, xuyên thủng 1 lần sát thương */
PATCHES['dinghai.js']=[
[
"function ovDraw(){\n",
"function ovHalo(g,cx,cy,r,W,H){\n const gd=g.createRadialGradient(cx,cy,r*.85,cx,cy,r*1.5);gd.addColorStop(0,'rgba(255,245,200,.0)');gd.addColorStop(.25,'rgba(255,245,200,.55)');gd.addColorStop(1,'rgba(255,245,200,0)');\n g.fillStyle=gd;g.fillRect(0,0,W,H)}\nfunction ovDraw(){\n"
],
[
"if(f%(form==2?2:4)==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2),.2);shake=Math.max(shake,10)}",
"if(form==2?f==0:f%4==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2)*(form==2?23:1),.2);shake=Math.max(shake,10)}"
],
[
" ovOn('B');\n await go(40,()=>{});\n",
" ovOn('B');\n spinOn=false;flipOn=true;flipA=0;flipY=h0;\n sw.g.visible=true;sw.g.scale.setScalar(1.6);\n await go(40,(f,n,k)=>{\n  const e=k*k*(3-2*k);flipA=-.42*e;flipY=h0;\n  const px=p.x,py=p.y+2.7,pz=p.z;\n  sw.g.position.set(px,py,pz);\n  aim(sw.g,px-Math.sin(h0)*5,py+16,pz-Math.cos(h0)*5)});\n endFlip();spinOn=true;spinA=h0;sw.g.visible=false;sw.g.scale.setScalar(3.6);\n"
],
[
"g.fillStyle=bg;g.fillRect(0,0,W,H);\n  if(!f2){\n   ovTaiji",
"g.globalAlpha=m=='B'?.3:1;g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalAlpha=1;\n  if(!f2){\n   ovTaiji"
],
[
"ovMask(g,cx,cy,u*.1,u*.2,W,H);\n  return}",
"ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H);\n  return}"
],
[
"g.fillStyle=bg;g.fillRect(0,0,W,H);\n  if(!f2)ovLat(",
"if(!f2){g.fillStyle=bg;g.fillRect(0,0,W,H)}\n  if(!f2)ovLat("
],
[
"if(f2)ovSoul(g,cx,cy,u,.95,T);",
"if(f2){}"
],
[
"if(f2)ovSoul(g,cx,cy,u,Math.max(.12,.9-kk*.9),T);",
""
],
[
"   ovSword(g,W*.86,-H*.3,H*1.3,W*.16,0,.8);\n",
"   if(!f2)ovSword(g,W*.86,-H*.3,H*1.3,W*.16,0,.8);\n"
],
[
"if(f2)ovMask(g,cx,cy,u*.1,u*.22,W,H);else ovMask(g,cx,cy,u*.035,u*.09,W,H)}",
"if(f2)ovMask(g,cx,cy,u*.15,u*.3,W,H);else ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H)}"
],
[
"   g.fillStyle=tg;g.fillRect(0,0,W,H);\n",
"   if(!f2){g.fillStyle=tg;g.fillRect(0,0,W,H)}\n"
],
[
"   g.save();g.translate(cx,H*.86);g.scale(1,.42);",
"   if(!f2){g.save();g.translate(cx,H*.86);g.scale(1,.42);"
],
[
"   g.restore();\n   if(kk<.5){const ks=kk/.5;ovSword(g,cx,H*(.82-1.05*ks),H*.3,W*.02,0,1-.4*ks)}\n   const kr=Math.max(0,(kk-.12)/.5);\n   if(kr<1)ovSword(g,W*.86,-H*.3-H*1.5*kr*kr,H*1.3,W*.16,0,.8);\n   const kf=(kk-.62)/.38;\n   if(kf>0){",
"   g.restore()}\n   const kf=(kk-.5)/.5;\n   if(kf>0&&!f2){"
],
[
"g.fillRect(0,0,W,H);ovSword(g,cx,ty,H*1.3,W*.12,PI,.95)}}",
"g.fillRect(0,0,W,H);ovSword(g,cx,ty,H*1.3,W*.12,PI,.95)}\n   ovMask(g,cx,cy,u*.15,u*.3,W,H);ovHalo(g,cx,cy,u*.3,W,H)}"
],
[
"Math.min(1,T/1.3)",
"Math.min(1,T/.9)"
],
[
"impact(ax,az,1.6,ORG,F.thr,false);\n await go(20,()=>{});",
"impact(ax,az,1.6,ORG,F.thr,false);\n const handP=new THREE.Vector3();\n await go(20,(f,n,k)=>{\n  if(form==2){const u2=fig.userData;u2.aL.rotation.x=-.6-2.4*Math.min(1,k*1.6);fig.updateMatrixWorld(true);u2.aL.localToWorld(handP.set(0,-.72,0));\n   sw.g.visible=true;sw.g.scale.setScalar(3.6*(.2+.8*Math.min(1,k*1.4)));sw.g.position.copy(handP);aim(sw.g,handP.x,handP.y+40,handP.z)}});"
],
[
"const px0=sw.g.position.x,py0=sw.g.position.y,pz0=sw.g.position.z;",
"let px0=sw.g.position.x,py0=sw.g.position.y,pz0=sw.g.position.z;if(form==2){px0=handP.x;py0=handP.y;pz0=handP.z}"
],
[
" await go(14,(f,n,k)=>{\n  const e=k*k,by=100-(100-11.6*3.6)*e;\n  sw.g.position.set(dx,by,dz);aim(sw.g,dx,-50,dz)});\n",
" sw.g.position.set(dx,11.6*3.6,dz);aim(sw.g,dx,-50,dz);\n"
],
[
"ovOff();\n endFlip();\n if(camFn)",
"ovOff();\n endFlip();try{fig.userData.aL.rotation.x=-.6}catch(e){}\n if(camFn)"
],
[
" await go(24,(f,n,k)=>{\n  const e=k*k*(3-2*k),a=e*PI,x=px0+(dx-px0)*e,y=py0+(100-py0)*e,z=pz0+(dz-pz0)*e;\n  sw.g.position.set(x,y,z);aim(sw.g,x,y+Math.cos(a)*20,z+Math.sin(a)*20);\n  shake=Math.max(shake,4)});\n",
" await go(18,(f,n,k)=>{\n  const e=k*k,x=px0+(dx-px0)*e,y=py0+(11.6*3.6-py0)*e,z=pz0+(dz-pz0)*e;\n  if(form==2)fig.userData.aL.rotation.x=-3+2.4*Math.min(1,k*3);\n  sw.g.position.set(x,y,z);aim(sw.g,dx,0,dz);trail(x,y,z,f&1?ORL:HOT,3.4);shake=Math.max(shake,4)});\n"
],
/* ===== Cảnh 3D chính diện sau khi xuyên thủng ===== */
[
"anc.x=dx;anc.y=0;anc.z=dz;camCut(h0+.8,48,22,22,anc);",
"camCut(h0,Math.max(40,hyp(dx-p.x,dz-p.z)+26),16,12);"
],
[
"function buildBack(){\n",
"let rtTx=null;\nconst ringTrungTex=()=>rtTx||(rtTx=tex((g,r)=>{g.globalCompositeOperation='lighter';const pal=[['#ffe14a','#ff9a1f','#ff3b1f'],['#7dff6a','#2fd06a','#0b8a4a'],['#ffffff','#ffe9a0','#ffc040']];[[-5,0,'#ff3030'],[5,0,'#30ff60'],[0,5,'#3080ff']].forEach(([ox,oy,tint],pi)=>{g.save();g.translate(ox,oy);for(let i=0;i<46;i++){const rr=14+i*5.2,a0=(i*2.399+pi*1.7)%6.283,len=1.2+((i*7+pi*3)%10)*.32,w=2+((i*5+pi)%9)*(.55+i*.014);g.strokeStyle=i%7==0?tint:pal[(i+pi)%3][i%3];g.globalAlpha=Math.max(.15,.55-i*.006);g.lineWidth=w;g.beginPath();g.arc(0,0,rr,a0,a0+len);g.stroke()}g.restore()});g.globalAlpha=1;const rg=g.createRadialGradient(0,0,0,0,0,150);rg.addColorStop(0,'rgba(255,255,230,.95)');rg.addColorStop(.35,'rgba(255,214,70,.55)');rg.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=rg;g.beginPath();g.arc(0,0,256,0,7);g.fill();g.globalCompositeOperation='destination-in';const mk=g.createRadialGradient(0,0,0,0,0,256);mk.addColorStop(0,'rgba(0,0,0,1)');mk.addColorStop(.6,'rgba(0,0,0,1)');mk.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=mk;g.fillRect(-256,-256,512,512);g.globalCompositeOperation='source-over'},512));\nfunction buildBack(){\n"
],
[
"bag=plane(baguaOrange(),70,.85)",
"bag=plane(ringTrungTex(),70,.85)"
],
[
"vor=plane(vortexTex(),48,.8)",
"vor=plane(ringTrungTex(),48,.9)"
],
[
"mat(i&1?ORL:ORG,.9)",
"mat(i&1?HOT:GLD,.9)"
],
[
"mat(i&1?ORL:GLD,.7)",
"mat(i&1?HOT:GLD,.7)"
],
[
"function buildClouds(){\n",
"function mkKimCo(sc){\n const g=new THREE.Group(),cy=(r,l,c,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,12),mat(c,.95));m.rotation.x=PI/2;m.position.z=z;g.add(m)};\n cy(.4,12.5,0xc01810,5.25);cy(.62,1.4,GLD,-.9);cy(.62,1.4,GLD,11.4);cy(.46,.5,GLD,3.4);cy(.46,.5,GLD,7.2);\n g.scale.setScalar(sc);return{g,ms:[]}}\nfunction buildClouds(){\n"
],
[
"sw=mkSword(3.6,[ORG,HOT]),back=form==1?buildBack():null",
"sw=form==2?mkKimCo(3.6):mkSword(3.6,[ORG,HOT]),back=form==1?buildBack():null"
],
[
"back.g.position.set(p.x-Math.sin(h0)*14,p.y+2,p.z-Math.cos(h0)*14);",
"back.g.position.set(p.x-Math.sin(h0)*(back.d||14),p.y+2,p.z-Math.cos(h0)*(back.d||14));"
],
[
" if(back)back.g.visible=true;\n const[ax,az]=target(),fa=h0+.45;\n camCut(fa,form==2?13:10,3,2.2);\n",
" clouds.g.visible=false;\n if(back){back.d=14;back.g.scale.setScalar(1);back.g.visible=true}\n if(form==2)figS=5.4;\n const[ax,az]=target(),fd=hyp(ax-p.x,az-p.z);\n camCut(h0,Math.max(form==2?13:9,fd+10),2.6,2.2);\n"
],
[
" if(back)back.g.visible=false;\n const[dx,dz]=target();",
" if(back)back.g.visible=false;clouds.g.visible=true;\n const[dx,dz]=target();"
],
[
"phi kiếm nhỏ trước, rồi kiếm to bay lên, giáng xuống làm vỡ màn hình vàng.",
"phi kiếm nhỏ trước, rồi kiếm to (Thần Trảm: Kim Cô Bổng khổng lồ) phi xuống làm vỡ màn hình vàng. Thần Trảm xuyên thủng bầu trời gây sát thương bằng tổng mọi tia sét của Đại Thánh."
]
];
