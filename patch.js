'use strict';

const PATCHES={
'dungeon.js':[
 ['HPX=1e14,','HPX=750,'],
 ['1.5e13','1e13'],
 ['1e28 máu','75 triệu tỷ máu'],
 ['1,5e28 máu','75 triệu tỷ máu'],
 ["setMap=function(m){const was=MAP;if(was=='dungeon')dgLeave();","setMap=function(m){const was=MAP;endArmy(false);endGiant(false);if(was=='dungeon')dgLeave();"]],
'phuongtuoc.js':[
 ['const fmtB=n=>(n/1e9)',"const fmtB=n=>n<1e9?Math.ceil(n).toLocaleString('vi-VN'):(n/1e9)"],
 ['hp:1e18*20,','hp:3.75e12*20,'],
 ['hp:1.5e18*20,','hp:1e14*20,'],
 ['hp:2.5e18*20,','hp:1.5e14*20,'],
 ['hp:5e18*20,','hp:2.5e14*20,'],
 ['hp:6e18*20,','hp:3.75e14*20,'],
 ['hp:1e19*10,','hp:5e14*10,'],
 ['hp:2e19*50,','hp:1e15*50,'],
 ['hp:1e17*5,','hp:2.5e15*5,'],
 ['500 triệu tỷ máu','12,5 triệu tỷ máu'],
 ['if(apOn){if(e.hp>0){if(e.inf){e.inf=0;e.apInf=1}e.hp=-1;e.hit=8}}','if(apOn){if(!e.infOn&&!e.imm&&e.hp>0){e.hp=-1;e.hit=8}}'],
 ["const ptOnly=()=>MAP=='pt'&&ptMap>=2;","const ptOnly=()=>MAP=='pt'&&ptMap>=2;window.ptOnly=ptOnly;const baseStyleOnly=setStyle;setStyle=function(n){if(ptOnly()&&n<6)return toast('Map này chỉ dùng được kiếm pháp Phượng Tước');return baseStyleOnly(n)};"],
 ['m*=ttMul();if(P.kh>0&&PT.kh)m*=1e6;return m}','if(!xvSeal)m*=ttMul();if(P.kh>0&&PT.kh)m*=1e6;return m}'],
 ['function toggleKH(){',"function toggleKH(){if(xvSeal)return toast('Xi Vưu phong ấn: cấm Kiếm Hồn Nhất Vương');"],
 ['function ttMenu(){',"function ttMenu(){if(xvSeal)return toast('Xi Vưu phong ấn: cấm Thiên Tướng');"],
 ['function endAll(){xvFree();','function endAll(){xvSeal=false;xvFree();'],

 ['const XVH=4;let xh=null,xvFly=false;','const XVH=4,XG=1.5,XW=2.5,XP=1.75;let xh=null,xvFly=false,xvSeal=false;'],
 ["if(key=='xv2')setTimeout(()=>{if(PB&&PB.e===e&&PB.stage===0)say('Bất tử! Giữ nút Chung Chương (N) '+XVH+' giây để kết liễu',4200)},2600)}","}"],
 ["say('Chung Chương — giữ nút '+XVH+' giây',1400);",""],
 ['xh={t:0,pid:null};b.stage=1;','xh={t:0,pid:null,ph:0};b.stage=1;'],
 ["b.stage=0;say('Nhả nút sớm — hủy',1000)}}","b.stage=0;P.cd['6n']=1000}}"],
 ['function xvRelease(){','function xvRelease(){if(xh&&xh.ph)return;'],
 ["b.stage=2;b.ps=P.sty;setStyle(7);P.flyH=34;","b.stage=2;b.w2=XP;b.ps=P.sty;setStyle(7);P.flyH=34;"],
 ["say('Nhất Vương Tài Quyết Lục — dùng Chúng Sinh Bình Giới Điệu (nút X)',3600);",""],
 ["FXK('ring',{r:26,life:40,col:WHT})}","FXK('ring',{r:26,life:40,col:WHT});if(P.kh>0&&window.ptKh)window.ptKh.auto()}"],
 ['show(holdUi,true);','show(holdUi,!!xh.ph);'],
 ["$('ptHoldT').textContent='CHUNG CHƯƠNG — GIỮ NÚT '+Math.max(0,XVH-xh.t).toFixed(1)+'s';","$('ptHoldT').textContent=xh.ph?Math.max(0,XW-xh.t).toFixed(1)+'s':'';"],
 ["Math.min(100,xh.t/XVH*100).toFixed(1)+'%'","(xh.ph?Math.max(0,100-xh.t/XW*100):0).toFixed(1)+'%'"],
 ['if(xh.t>=XVH)xvReady();',"if(!xh.ph){if(xh.t>=XG){xh.ph=1;xh.t=0;flash(GLD);shake=Math.max(shake,6);FXK('ring',{r:20,life:40,col:GLD})}}else if(xh.t>=XW){const b2=xv2();xvFree();if(b2&&b2.stage===1){b2.stage=0;P.cd['6n']=1000}}"],
 ["if(k.toLowerCase()=='n'&&P.sty==6&&own()&&xv2()&&xv2().stage===0){xvBegin();return}","if(k.toLowerCase()=='n'&&P.sty==6&&own()&&xv2()){if(xv2().stage===0){if(P.cd['6n']>0)return toast('Chung Chương đang hồi chiêu');xvBegin();return}if(xv2().stage===1&&xh&&xh.ph){xvReady();return}}"],
 ['if(!P.busy&&!P.lk)P.flyH=34}}','if(!P.busy&&!P.lk){P.flyH=34;b.w2-=dt;if(b.w2<=0){b.stage=0;P.cd[\'6n\']=1000;xvFree();if(b.ps!==undefined&&P.sty!=b.ps)setStyle(b.ps)}}}}'],
 ["+(e.imm?' — BẤT TỬ':'')",""],
 ['stage:()=>{const b=xv2();return b?b.stage:-1},',"stage:()=>{const b=xv2();return b?b.stage:-1},take:()=>{const b=xv2();if(!b||b.stage>2)return null;if(xh)xvFree();b.stage=3;b.e.m.rotation.order='YXZ';return b.e},back:()=>{xvSeal=false;const b=xv2();if(!b)return;b.stage=0;if(b.ps!==undefined&&P.sty!=b.ps)setStyle(b.ps);xvFree()},"],
 ['end:()=>{const b=xv2();if(b){b.stage=4;','end:()=>{xvSeal=false;const b=xv2();if(b){b.stage=4;'],
 ['window.ptXv={',"window.ptXvI={pb:()=>xv2(),kh:()=>!!PT.kh,v2:()=>!!PT.v2,unlockV2:()=>{if(PT.v2)return false;PT.v2=1;save();return true},seal:on=>{xvSeal=!!on},free:()=>xvFree()};window.ptXv={"],
 ['if(e.imm&&e.hp<e.max)e.hp=e.max;','if(e.imm&&PB.stage!==5&&e.hp<e.max)e.hp=e.max;'],
 ['if(PB.stage===3)return xvStep(dt,T);','if(PB.stage===3)return xvStep(dt,T);if(PB.stage===5)return window.ptKh&&window.ptKh.step(dt,T);'],
 ["<h3>Xi Vưu Dạng 2</h3>Bất tử: Nhất Vương Trấn Áp và mọi chiêu đều không diệt được. Giữ nút Chung Chương (N) '+XVH+' giây: nhân vật bay lên trời, hiện thanh đếm giờ, nhả nút sớm thì hủy. Hết giờ game tự chuyển sang Nhất Vương Tài Quyết Lục, bấm Chúng Sinh Bình Giới Điệu (X) để mở cắt cảnh: rút kiếm, Xi Vưu hoảng sợ, bị chém diệt, rồi nhân vật ôm kiếm đâm xuống gây nổ và nhận thưởng.",""]],
'ptskill.js':[
 ['NPHP=1e14;','NPHP=2.5e15*5;'],
 ['M1P=5e7,','M1P=2e8,']],
'autoai.js':[
 ['function plan(){',"function plan(){if(window.ptOnly&&window.ptOnly())return{sw:4,sty:P.sty>=6?P.sty:6};"],
 ['const isBoss=e=>!!e.boss||','const isBoss=e=>!!e.boss||!!e.bigNP||']]
};
function escapeRe(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function applyPatch(code,a,b){
 if(code.includes(a))return{code:code.split(a).join(b),ok:true};
 const trimmed=a.trim();
 if(!trimmed)return{code,ok:false};
 const pattern=trimmed
  .split(/(\s+|[{};,()])/)
  .filter(Boolean)
  .map(t=>/^\s+$/.test(t)?'\\s+':/^[{};,()]$/.test(t)?'\\s*'+escapeRe(t)+'\\s*':escapeRe(t))
  .join('')
  .replace(/(\\s[+*])+/g,'\\s*')
  .replace(/^\\s\*|\\s\*$/g,'');
 const re=new RegExp(pattern,'g');
 if(!re.test(code))return{code,ok:false};
 return{code:code.replace(re,()=>b),ok:true};
}
function patchCode(file,code){
 const missed=[];
 (PATCHES[file]||[]).forEach(([a,b])=>{
  const r=applyPatch(code,a,b);
  if(r.ok)code=r.code;else missed.push(a);
 });
 return{code,missed};
}
function execPatched(file,raw){
 const res=patchCode(file,raw);
 const s=document.createElement('script');
 s.textContent=res.code+'\n//# sourceURL='+file;
 document.body.appendChild(s);
 if(res.missed.length)throw new Error('patch.js không khớp '+file+': '+res.missed.join(' | '));
}
async function loadPatchedAsync(file){
 const r=await fetch(file);
 if(!r.ok)throw new Error('Không tải được '+file);
 const raw=await r.text();
 if(!raw)throw new Error('Không tải được '+file);
 execPatched(file,raw);
}
function loadPatched(file){
 const x=new XMLHttpRequest();x.open('GET',file,false);x.send();
 if(x.status>=400||!x.responseText)throw new Error('Không tải được '+file);
 execPatched(file,x.responseText);
}