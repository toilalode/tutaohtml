'use strict';
SK[6]=SK[6]||{};
SK[7]=SK[7]||{};
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(k.length===1&&'tyuk'.includes(k)&&window.td4Key&&P.sty===STYLES.indexOf('Thiên Đạo Kiếm Pháp')){e.stopImmediatePropagation();if(!e.repeat)window.td4Key(k)}},true);
addEventListener('load',()=>{
 const css=document.createElement('style');
 css.textContent='#btns button.tdR{border-color:#ff7a00!important;color:#fff!important;background:#b34700!important}#btns button.tdT{border-color:#ff3333!important;color:#fff!important;background:#a80f0f!important}#btns button.tdK{border-color:#ff9a1f!important;color:#c45500!important;background:#fff3e0!important}#btns button.tdK[style*="138, 106, 16"]{background:#ffb04d!important;color:#000!important}';
 document.head.appendChild(css);
 const find=f=>[...document.body.children].find(f),a=find(d=>d.tagName==='DIV'&&d.style.right==='72px'&&d.style.top==='38%'),b=find(d=>d.tagName==='DIV'&&d.style.zIndex==='41'&&d.style.top==='38%');
 if(!a||!b)return;
 const [r,m2,l]=a.children,[t,y,u,k,z]=b.children;
 const paint=(list,c)=>list.forEach(x=>{x.style.height='40px';x.style.width='44px';x.style.margin='2px';x.className=c});
 paint([r,m2],'tdR');paint([t,y,u],'tdT');paint([k,l,z],'tdK');
 (function place(){requestAnimationFrame(place);const bot=document.getElementById('btns');if(r.parentNode!==bot){bot.prepend(r,m2,t,y,u);bot.append(k,l,z)}})();
});
