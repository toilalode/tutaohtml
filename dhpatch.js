/* Định Hải Thần Trảm: Ngộ Không khổng lồ, bỏ đoạn kiếm lên trời trước khi phi, nổi bật người chơi, xuyên thủng 1 lần sát thương */
PATCHES['dinghai.js']=[
[
"function ovDraw(){\n",
"/* Tôn Ngộ Không khổng lồ cầm Kim Cô Bổng (Thần Châm); kk>.2: tay phải giơ lên rồi vung phi kiếm lớn */\nfunction ovWk(g,cx,cy,u,al,T,kk){\n g.save();g.globalAlpha=al;g.translate(cx,cy-u*.1);const br=(1+.012*Math.sin(T*2.2))*.5;g.scale(br,br);\n const gl=g.createRadialGradient(0,-u*.1,0,0,-u*.1,u*.95);gl.addColorStop(0,'rgba(255,200,90,.8)');gl.addColorStop(1,'rgba(150,20,10,0)');\n g.fillStyle=gl;g.fillRect(-u*1.8,-u*1.1,u*3.6,u*2.4);\n const dark='#7a160e',mid='#c23a1a',gold='#ffc84a',edge='rgba(255,215,130,.9)',fur='#d9962f';\n g.lineJoin='round';g.lineCap='round';\n g.fillStyle='#b01818';g.beginPath();g.moveTo(-u*.5,-u*.1);g.lineTo(-u*1.05,u*.75);g.lineTo(u*1.05,u*.75);g.lineTo(u*.5,-u*.1);g.closePath();g.fill();\n g.fillStyle=dark;g.beginPath();g.moveTo(-u*.62,u*.75);g.lineTo(-u*.5,-u*.02);g.lineTo(-u*.2,-u*.12);g.lineTo(u*.2,-u*.12);g.lineTo(u*.5,-u*.02);g.lineTo(u*.62,u*.75);g.closePath();g.fill();\n g.strokeStyle=gold;g.lineWidth=u*.014;g.stroke();\n g.beginPath();g.moveTo(-u*.2,-u*.12);g.lineTo(0,u*.08);g.lineTo(u*.2,-u*.12);g.moveTo(0,u*.08);g.lineTo(0,u*.7);g.stroke();\n [-1,1].forEach(s=>{g.fillStyle=gold;g.beginPath();g.arc(s*u*.5,-u*.02,u*.14,0,6.283);g.fill();g.strokeStyle=dark;g.lineWidth=u*.01;g.stroke()});\n /* tay trái (trái màn hình) cầm Kim Cô Bổng dựng đứng */\n const sx=-u*.78;\n g.strokeStyle=fur;g.lineWidth=u*.13;g.beginPath();g.moveTo(-u*.5,u*.02);g.quadraticCurveTo(sx-u*.1,u*.2,sx,u*.28);g.stroke();\n g.fillStyle=fur;g.beginPath();g.arc(sx,u*.3,u*.075,0,6.283);g.fill();\n const top=-u*1.12,bot=u*1.02;\n g.fillStyle='#b81810';g.fillRect(sx-u*.05,top,u*.1,bot-top);\n g.fillStyle='rgba(255,140,110,.7)';g.fillRect(sx-u*.012,top,u*.024,bot-top);\n g.fillStyle=gold;[top,top+u*.06,bot-u*.12,bot-u*.06,(top+bot)/2].forEach(y=>g.fillRect(sx-u*.085,y,u*.17,u*.06));\n g.fillStyle=fur;g.beginPath();g.arc(sx,u*.24,u*.08,0,6.283);g.fill();\n /* tay phải: giơ lên, vung xuống phi kiếm */\n const t=Math.max(0,Math.min(1,(kk-.12)/.3)),sw=Math.max(0,Math.min(1,(kk-.45)/.2));\n const hx=u*(.62+.1*t-.5*sw),hy=u*(.35-.95*t+1.0*sw);\n g.strokeStyle=fur;g.lineWidth=u*.13;g.beginPath();g.moveTo(u*.5,u*.02);g.quadraticCurveTo(u*.95,u*.1-u*.4*t,hx,hy);g.stroke();\n g.fillStyle=fur;g.beginPath();g.arc(hx,hy,u*.075,0,6.283);g.fill();\n if(kk>.12&&kk<.7)ovSword(g,hx,hy-u*.1,u*(.3+.55*t),u*.1,sw>0?PI*(1-sw*.45):0,.95);\n /* đầu */\n g.fillStyle=fur;g.beginPath();g.ellipse(0,-u*.36,u*.21,u*.23,0,0,6.283);g.fill();\n g.fillStyle='#f3cf94';g.beginPath();g.ellipse(0,-u*.32,u*.14,u*.15,0,0,6.283);g.fill();\n g.fillStyle='#ffe23a';[-1,1].forEach(s=>{g.beginPath();g.ellipse(s*u*.06,-u*.37,u*.03,u*.022,0,0,6.283);g.fill();g.fillStyle='#220';g.beginPath();g.arc(s*u*.06,-u*.37,u*.01,0,6.283);g.fill();g.fillStyle='#ffe23a'});\n g.fillStyle='#222';g.fillRect(-u*.03,-u*.26,u*.06,u*.012);\n g.strokeStyle=gold;g.lineWidth=u*.03;g.beginPath();g.arc(0,-u*.46,u*.19,PI*1.08,PI*1.92);g.stroke();\n g.fillStyle=gold;g.beginPath();g.moveTo(-u*.17,-u*.5);g.lineTo(0,-u*.8);g.lineTo(u*.17,-u*.5);g.closePath();g.fill();\n g.lineWidth=u*.016;[-1,1].forEach(s=>{g.beginPath();g.moveTo(s*u*.07,-u*.68);g.bezierCurveTo(s*u*.3,-u*1.1,s*u*.7,-u*1.15,s*u*.8,-u*.78);g.stroke()});\n g.restore()}\nfunction ovHalo(g,cx,cy,r,W,H){\n const gd=g.createRadialGradient(cx,cy,r*.85,cx,cy,r*1.5);gd.addColorStop(0,'rgba(255,245,200,.0)');gd.addColorStop(.25,'rgba(255,245,200,.55)');gd.addColorStop(1,'rgba(255,245,200,0)');\n g.fillStyle=gd;g.fillRect(0,0,W,H)}\nfunction ovDraw(){\n"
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
"if(f2)ovMask(g,cx,cy,u*.22,u*.4,W,H);else ovMask(g,cx,cy,u*.2,u*.36,W,H);ovHalo(g,cx,cy,u*.3,W,H)}"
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
"g.fillRect(0,0,W,H);ovSword(g,f2?W*.78+(cx-W*.78)*kf:cx,ty,H*1.3,W*.12,PI,.95)}\n   ovMask(g,cx,cy,u*.22,u*.4,W,H);ovHalo(g,cx,cy,u*.3,W,H)}"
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
