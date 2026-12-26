'use strict';
(function(){
const SCALE=1000,baseHurt=hurt,el=$('hpT');
hurt=function(d){const h=P.hp;baseHurt(d);if(P.hp<h)P.hp=h-(h-P.hp)/SCALE};
(function tick(){requestAnimationFrame(tick);const t=String(Math.max(0,Math.round(P.hp*SCALE)));if(el.textContent!==t)el.textContent=t})();
})();
(function(){
const DIG=100,MAXHP=1e99;
tpOpen=function(){tpEdit=true;{const e=enemies.find(x=>x.dummy);tpBuf=!e?'':e.inf?'∞':BigInt(Math.floor(e.max)).toString().slice(0,DIG)}$('kp').style.display='grid';$('tpM').style.borderColor='#fc0'};
tpKey=function(k){if(tpBuf=='∞'&&k!='inf')tpBuf='';if(k=='inf')tpBuf='∞';else if(k=='del')tpBuf=tpBuf.slice(0,-1);else if(k=='clr')tpBuf='';else if(tpBuf.length<DIG)tpBuf=(tpBuf+k).replace(/^0+(?=\d)/,'');$('tpM').value=fmtHp(tpBuf)};
tpApply=function(full){const e=enemies.find(x=>x.dummy);if(!e)return;if($('tpM').value=='∞'){dummyInf(e,true);$('tpM').value='∞';$('tpC').value='∞';dmgSum=0;dmgT=0;tpClose();return}dummyInf(e,false);let mx=Math.floor(+(tpEdit?tpBuf:String(e.max)))||0;if(mx<100){mx=100;toast('Máu tối đa tối thiểu 100')}if(mx>MAXHP){mx=MAXHP;toast('Máu tối đa 1e+99')}tpClose();const c=mx;e.max=mx;e.hp=c;e.lh=c;$('tpM').value=fmtHp(mx);$('tpC').value=fmtHp(c);dmgSum=0;dmgT=0};
})();
(function(){

const baseKill=killInf;
killInf=function(e){const was=e.infDead;baseKill(e);if(!was&&e.infDead)e.infDmg=Infinity};
const baseST=sT;
sT=function(id,v){return baseST(id,id==='dmg'&&v==='-Infinity'?'-∞':v)};
})();
addEventListener('load',function(){var s=document.createElement('script');s.src='floorlock.js';document.body.appendChild(s)});
