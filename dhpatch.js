/* Định Hải Thần Trảm: Ngộ Không khổng lồ, bỏ đoạn kiếm lên trời trước khi phi, nổi bật người chơi, xuyên thủng 1 lần sát thương */
PATCHES['dinghai.js']=[
[
"function ovDraw(){\n",
"/* Tôn Ngộ Không khổng lồ: đúng hình Đại Thánh vàng trong suốt (mũ, áo choàng, Kim Cô Bổng) hiện sau lưng khi bật Thần Châm; kk>.12: tay kia giơ kiếm rồi vung phi */\nfunction ovWk(g,cx,cy,u,al,T,kk){\n g.save();g.globalAlpha=al;g.translate(cx,cy-u*.02);const br=(1+.012*Math.sin(T*2.2))*.5;g.scale(br,br);\n const gl=g.createRadialGradient(0,0,0,0,0,u*.95);gl.addColorStop(0,'rgba(255,230,140,.7)');gl.addColorStop(1,'rgba(255,150,40,0)');\n g.fillStyle=gl;g.fillRect(-u*1.8,-u*1.2,u*3.6,u*2.6);\n const body='rgba(255,201,40,.55)',line='rgba(255,236,160,.95)',gold='#ffc928';\n const bx=(x,y,w,h,c)=>{g.fillStyle=c||body;g.fillRect(x,y,w,h);g.strokeStyle=line;g.lineWidth=u*.01;g.strokeRect(x,y,w,h)};\n /* áo choàng vàng sau lưng */\n g.fillStyle='#f2b91c';g.fillRect(-u*.5,-u*.1,u*1,u*1.1);g.fillStyle='#fff1c4';g.fillRect(-u*.5,-u*.12,u,u*.07);g.fillRect(-u*.5,u*.93,u,u*.07);\n /* chân, thân */\n bx(-u*.26,u*.62,u*.24,u*.55);bx(u*.02,u*.62,u*.24,u*.55);\n bx(-u*.3,-u*.1,u*.6,u*.74);\n /* đầu */\n bx(-u*.2,-u*.46,u*.4,u*.38);\n g.fillStyle='#331a00';[-1,1].forEach(s=>g.fillRect(s*u*.08-u*.025,-u*.33,u*.05,u*.05));g.fillRect(-u*.06,-u*.2,u*.12,u*.02);\n /* mũ: đế vàng, mão trụ, bi trắng, hai sừng cong */\n g.fillStyle=gold;g.fillRect(-u*.23,-u*.54,u*.46,u*.09);\n g.beginPath();g.moveTo(-u*.15,-u*.54);g.lineTo(-u*.1,-u*.8);g.lineTo(u*.1,-u*.8);g.lineTo(u*.15,-u*.54);g.closePath();g.fill();\n g.fillStyle='#ffe9c8';g.beginPath();g.arc(0,-u*.84,u*.06,0,6.283);g.fill();\n g.strokeStyle=gold;g.lineWidth=u*.025;g.lineCap='round';\n [-1,1].forEach(s=>{g.beginPath();g.moveTo(s*u*.2,-u*.56);g.bezierCurveTo(s*u*.5,-u*.65,s*u*.62,-u*.8,s*u*.55,-u*1.0);g.stroke()});\n /* tay trái (trái màn hình) cầm Kim Cô Bổng dựng đứng */\n const sx=-u*.5;\n bx(-u*.52,-u*.08,u*.2,u*.52);\n g.fillStyle='#a01810';g.fillRect(sx-u*.045,-u*1.1,u*.09,u*2.2);\n g.fillStyle='rgba(255,150,120,.7)';g.fillRect(sx-u*.012,-u*1.1,u*.024,u*2.2);\n g.fillStyle=gold;[-1.1,-1.06,1.0,1.04].forEach(y=>g.fillRect(sx-u*.075,u*y-u*.02,u*.15,u*.06));\n bx(sx-u*.07,u*.34,u*.14,u*.13);\n /* tay phải: giơ lên, vung phi kiếm */\n const t=Math.max(0,Math.min(1,(kk-.12)/.3)),sw=Math.max(0,Math.min(1,(kk-.45)/.2));\n const hx=u*(.48+.1*t-.3*sw),hy=u*(.4-1.0*t+1.1*sw);\n g.strokeStyle=body;g.lineWidth=u*.2;g.beginPath();g.moveTo(u*.4,u*.0);g.lineTo(hx,hy);g.stroke();\n g.strokeStyle=line;g.lineWidth=u*.01;g.strokeRect(hx-u*.1,hy-u*.1,u*.2,u*.2);\n if(kk>.12&&kk<.7)ovSword(g,hx,hy-u*.08,u*(.3+.55*t),u*.1,sw>0?PI*(1-sw*.45):0,.95);\n g.restore()}\nfunction ovHalo(g,cx,cy,r,W,H){\n const gd=g.createRadialGradient(cx,cy,r*.85,cx,cy,r*1.5);gd.addColorStop(0,'rgba(255,245,200,.0)');gd.addColorStop(.25,'rgba(255,245,200,.55)');gd.addColorStop(1,'rgba(255,245,200,0)');\n g.fillStyle=gd;g.fillRect(0,0,W,H)}\nfunction ovDraw(){\n"
],
[
"if(f%(form==2?2:4)==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2),.2);shake=Math.max(shake,10)}",
"if(form==2?f==0:f%4==0){const[a,b]=target();hit(a,b,12,dm(F.bolt*2),.2);shake=Math.max(shake,10)}"
],
[
"if(f2)ovSoul(g,cx,cy,u,.95,T);",
"if(f2)ovWk(g,cx,cy,u,.95,T,0);"
],
[
"if(f2)ovSoul(g,cx,cy,u,Math.max(.12,.9-kk*.9),T);",
"if(f2)ovWk(g,cx,cy,u,.95,T,kk);"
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
"   if(kk<.5){const ks=kk/.5;ovSword(g,cx,H*(.82-1.05*ks),H*.3,W*.02,0,1-.4*ks)}\n",
""
],
[
"   const kr=Math.max(0,(kk-.12)/.5);\n   if(kr<1)ovSword(g,W*.86,-H*.3-H*1.5*kr*kr,H*1.3,W*.16,0,.8);\n   const kf=(kk-.62)/.38;",
"   const kf=(kk-.5)/.5;"
],
[
"g.fillRect(0,0,W,H);ovSword(g,cx,ty,H*1.3,W*.12,PI,.95)}}",
"g.fillRect(0,0,W,H);ovSword(g,f2?W*.78+(cx-W*.78)*kf:cx,ty,H*1.3,W*.12,PI,.95)}\n   ovMask(g,cx,cy,u*.15,u*.3,W,H);ovHalo(g,cx,cy,u*.3,W,H)}"
],
[
"Math.min(1,T/1.3)",
"Math.min(1,T/.9)"
],
[
"ovMask(g,cx,cy,u*.1,u*.2,W,H);\n  return}",
"ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H);\n  return}"
],
[
"camCut(h0+1,form==2?44:34,12,8);",
"camCut(h0,7,2.6,2.2);"
],
[
" await go(24,(f,n,k)=>{\n  const e=k*k*(3-2*k),a=e*PI,x=px0+(dx-px0)*e,y=py0+(100-py0)*e,z=pz0+(dz-pz0)*e;\n  sw.g.position.set(x,y,z);aim(sw.g,x,y+Math.cos(a)*20,z+Math.sin(a)*20);\n  shake=Math.max(shake,4)});\n",
""
]
];
