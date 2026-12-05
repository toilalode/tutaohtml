'use strict';
(function(){
const ST=4,BOOST=1e13,COMBO_MS=1500,ORG=0xff8c1a,DH_SKILLS=['dh1','dh2','dh3'];
const baseDmg=dmgMul;
dmgMul=function(){let m=baseDmg();if(P.sty==ST)m*=BOOST;return m};
let step=0,endAt=0,pend=0;
const baseRun=run;
run=function(sp,k0){
 const r=baseRun(sp,k0);
 if(P.sty==ST&&sp&&DH_SKILLS.indexOf(sp.sp)>=0&&r&&r.finally)r.finally(()=>{endAt=performance.now()});
 return r};
function killAll(){
 enemies.forEach(e=>{
  if(!(e.hp>0))return;
  if(e.infOn)e.infDead=1;else e.hp=0;
  e.hit=8;
  FXK('boom',{x:e.m.position.x,z:e.m.position.z,r:10,col:ORG})});
 say('Định Hải Kiếm Pháp — Liên Hoàn Tuyệt Sát',1400);
 flash(ORG);shake=Math.max(shake,20)}
/* Liên Hoàn Tuyệt Sát: giết sạch đúng lúc vụ nổ của Đệ Tam Thức (cột sáng cuối) */
if(window.vfx&&window.vfx.pillar){const vp=window.vfx.pillar,vo=window.vfx.orb;window.vfx.pillar=function(x,z,r,h){if(pend&&r==30&&h==200){pend=0;killAll()}return vp.apply(this,arguments)};window.vfx.orb=function(x,z,r){if(pend&&r==80){pend=0;killAll()}return vo.apply(this,arguments)}}
const baseCast=cast;
cast=function(k){
 const key=String(k).toUpperCase(),lockBefore=P.lk;
 baseCast(k);
 if(P.sty!=ST){step=0;return}
 if(!(P.lk>lockBefore))return;
 pend=0;
 const inWindow=performance.now()-endAt<=COMBO_MS;
 if(key=='Z')step=1;
 else if(key=='X')step=step==1&&inWindow?2:0;
 else if(key=='C'){if(step==2&&inWindow)pend=1;step=0}
 else step=0};
GUIDE['Mẹo']+='<h3>Định Hải Kiếm Pháp — Liên Hoàn Tuyệt Sát</h3>Dùng liên tiếp <b>Z → X → C</b>, mỗi chiêu bấm trong vòng 1,5 giây sau khi chiêu trước kết thúc: đến lúc vụ nổ của <b>C</b> (Đệ Tam Thức), toàn bộ quái bị giết không điều kiện.';
})();
