'use strict';
// Sửa lỗi: khoá R T Y U K L M2 ở Tầng 1 Thượng Vị Giới, thứ tự nút Định Hải, hồi chiêu, hướng dẫn
(function(){
var warnT=0;
function f1on(){
 var c=document.body&&document.body.children;if(!c)return false;
 for(var i=0;i<c.length;i++){var el=c[i],st=el.style;if(!st||st.display!=='block')continue;
  if(st.zIndex==='141'&&st.top==='24px')return true;
  if(el.id==='tvHud'&&/THIÊN BINH TRẬN|TẦNG 1/.test(el.textContent||''))return true}
 return false}
function deny(e){
 e.stopImmediatePropagation();e.preventDefault();
 var n=Date.now();if(n-warnT>1500){warnT=n;try{toast('Tầng 1: không dùng được R T Y U K L M2')}catch(_){}}}
var KEYS={KeyR:1,KeyT:1,KeyY:1,KeyU:1,KeyK:1,KeyL:1};
addEventListener('keydown',function(e){if(KEYS[e.code]&&f1on())deny(e)},true);
addEventListener('pointerdown',function(e){if(e.button===2&&f1on())deny(e)},true);
var LOCK={R:1,T:1,Y:1,U:1,K:1,L:1,M2:1};
function lockedBtn(t){
 var n=t&&t.closest?t.closest('#btns>*,#colR>*,.col>*'):null;if(!n)return false;
 var b=n.querySelector('b'),lb=((b?b.textContent:n.textContent)||'').trim().toUpperCase();
 return !!LOCK[lb]||/(^|\s)td[RTKLY]\b/.test(n.className||'')}
['pointerdown','touchstart','mousedown','click'].forEach(function(ev){
 addEventListener(ev,function(e){if(f1on()&&lockedBtn(e.target))deny(e)},true)});

var css=document.createElement('style');
css.textContent=
 'body.tdf1 #btns .rt,body.tdf1 #colR .c3,body.tdf1 #btns .tdR,body.tdf1 #btns .tdT,body.tdf1 #btns .tdK,body.tdf1 #btns .tdL{display:none!important}'+
 'body>div,body>span,body>button,body>p,body>pre{will-change:transform}'+
 '#btns button,.col button{box-sizing:border-box;overflow:hidden;-webkit-flex:0 0 auto;flex:0 0 auto}'+
 '#btns button b,.col button b{display:block;line-height:1.15;white-space:nowrap}'+
 '#btns button i,.col button i{display:block;line-height:1.1;max-width:100%;overflow:hidden}'+
 '#btns button.cd b,.col button.cd b{font-size:12px}';
(document.head||document.documentElement).appendChild(css);
setInterval(function(){if(document.body)document.body.classList.toggle('tdf1',f1on())},150);

var TCN={'Càn':1,'Khôn':1,'Chấn':1,'Tốn':1,'Khảm':1,'Ly':1,'Cấn':1,'Đoài':1,'Bát Quái Quy Nhất':1,'Thái Cực Thần Trảm':1};
function tcCut(t){return P.sty===3&&(TCN[t]===1||/^Thái Cực Kiếm Pháp/.test(String(t)))}
function hookSay(){
 var prev=say;
 say=function(t,ms){
  var c=P.cut;
  if(c>0&&!tcCut(t)){P.cut=0;try{return prev(t,ms)}finally{P.cut=c}}
  return prev(t,ms)}}

var tdLast=0;
setInterval(function(){
 try{
  if(MAP!=='tv'||paused)return;
  var n=STYLES.indexOf('Thiên Đạo Kiếm Pháp');if(n<0||P.sty===n)return;
  if(!enemies.some(function(e){return e.tdBoss&&e.hp>0}))return;
  var d={};try{d=JSON.parse(localStorage.getItem('tm_thiendao3_v1')||'{}')}catch(_){}
  if(!(P.sw===4&&d.skin&&d.skinOn!==0)){var t=Date.now();if(t-tdLast>4000){tdLast=t;toast('Tầng 2, 3 cần Kiếm Phượng Tước có skin Thiên Đạo để dùng Thiên Đạo Kiếm Pháp')}return}
  P.sty=n;syncRT();buildBtns();toast('Tầng này bắt buộc dùng Thiên Đạo Kiếm Pháp')
 }catch(e){}},120);

var ORDER=['R','T','Y','U','Z','X','C','V','B','F'];
function rank(n){var t=n.firstChild?n.firstChild.textContent:'';var i=ORDER.indexOf(t);return i<0?100:i}
function lateInit(){
 hookSay();
 var base=buildBtns;
 buildBtns=function(){
  base();
  try{
   if(P.sty===4){
    var bot=document.getElementById('btns'),a=[].slice.call(bot.children);
    a.map(function(n,i){return[n,rank(n),i]}).sort(function(x,y){return x[1]-y[1]||x[2]-y[2]})
     .forEach(function(x){bot.appendChild(x[0])})}
  }catch(e){}
  placeCols()};
 if(typeof GUIDE!=='undefined'){
  GUIDE['Thượng Vị Giới']='<h3>Phó bản Thượng Vị Giới</h3>Nút Map → Thượng Vị Giới: Thiên Đạo mở mắt hút bạn lên mây rồi hạ xuống đảo chính. Rời map thì đảo tan biến, bạn rơi xuống rồi được đưa sang map Test. Đảo Chính và Đảo Mây đều có Dẫn Đường Mây (phím I) để dịch chuyển qua lại.'+
   '<h3>Thiên Môn Thủ Vệ</h3>NPC trên đảo chính, nói chuyện để nhận thử thách.<br>• <b>Tầng 1</b>: tìm 8 Mảnh Vỡ Cổ Đại (6 ở Đảo Chính, 2 ở Đảo Mây). Quái đuổi theo, chạm vào là chết. Ở tầng này không dùng được kiếm pháp, cũng không dùng được R T Y U K L và M2. Hoàn thành lần đầu nhận Thiên Đạo Kiếm Pháp, các tầng đều làm lại được.<br>• <b>Tầng 2</b>: hạ Tướng Bầu Trời (cần Kiếm Phượng Tước có skin Thiên Đạo). Bắt buộc dùng Thiên Đạo Kiếm Pháp, game tự chuyển sang và không đổi sang kiếm pháp khác được.<br>• <b>Tầng 3</b>: thử thách 5 mini game rồi triệu hồi Thượng Đế; dùng M2 Xoá Sổ để hạ Thượng Đế và nhận R, M2. Khi Thượng Đế xuất hiện cũng bắt buộc dùng Thiên Đạo Kiếm Pháp.'+
   '<h3>Đảo Mây</h3>Có thử thách parkour lấy nút K. Đổi 100 ngọc lấy 1 ấn cam ở Thiên Môn Thủ Vệ, đủ 10 ấn cam để nhận K.';
  GUIDE['Thiên Đạo Kiếm Pháp']='<h3>Thiên Đạo Kiếm Pháp</h3>Nhận sau khi hoàn thành Tầng 1 Thượng Vị Giới. Chỉ dùng được khi cầm Kiếm Phượng Tước có skin Thiên Đạo (chọn ở phím 1 hoặc nhờ Thiên Môn Thủ Vệ). Sát thương nhận vào được hấp thụ thay vì trừ máu.'+
   '<h3>Chiêu đặc biệt</h3><b>T</b> Thiên Đạo Tỏa Hồn: giữ tối đa 15 giây, thả nút để dừng.<br><b>Y</b> Toái Thái Cực: có 50% xoá sổ quái thường xung quanh.<br><b>U</b> Phản Thiên Đạo: phản lại sát thương đã hấp thụ.<br><b>K</b> Thiên Đạo Cận Kiến: phân thân (mở ở Đảo Mây).<br><b>R</b> Kiếm Hồn Thiên Đạo (bật/tắt) và <b>M2</b> Xoá Sổ Vạn Vật (bật/tắt, cần bật R trước).'+
   '<h3>Lưu ý</h3>Ở Tầng 1 toàn bộ R T Y U K L và M2 bị khoá, kể cả khi đã có kiếm pháp khác.'}
 buildBtns()}
addEventListener('load',lateInit);
})();
