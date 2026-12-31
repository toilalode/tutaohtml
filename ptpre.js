'use strict';
SK[6]=SK[6]||{};
SK[7]=SK[7]||{};
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(k.length===1&&'tyuk'.includes(k)&&window.td4Key&&P.sty===STYLES.indexOf('Thiên Đạo Kiếm Pháp')){e.stopImmediatePropagation();if(!e.repeat)window.td4Key(k)}},true);
addEventListener('load',()=>{
 const css=document.createElement('style');
 css.textContent='#btns button.tdR{border-color:#ff9a1f!important;color:#ff9a1f!important;background:#7a4210!important}#btns button.tdT{border-color:#ff3333!important;color:#ff3333!important;background:#2a0808!important}#btns button.tdK{border-color:#ff9a1f!important;color:#c45500!important;background:#fff3e0!important}#btns button.tdL,#btns button.tdL b{border-color:#ffd646!important;color:#ffd646!important}#btns button.tdL[style*="138, 106, 16"]{background:#8a6a10!important;color:#ffd646!important}#btns button.tdZ{border-color:#2f8bff!important}#btns button.tdK[style*="138, 106, 16"]{background:#ffb04d!important;color:#000!important}#btns button.tdR,#btns button.tdT,#btns button.tdK{font-size:13px;font-weight:bold}#btns button.tdR[style*="display: block"],#btns button.tdT[style*="display: block"],#btns button.tdK[style*="display: block"]{display:flex!important;flex-direction:column;align-items:center;justify-content:center}#btns button.tdR::after,#btns button.tdT::after,#btns button.tdK::after{content:attr(data-n);display:block;font-size:7px;font-weight:normal;white-space:nowrap}#btns button.tdR::after,#btns button.tdT::after{color:#aaa}'+
  // đang bật: nền sáng như các kiếm pháp khác; Dịch Chuyển sáng xanh
  '#btns button.tdR.on,#btns button.tdK.on{background:#ff9a1f!important;color:#000!important;box-shadow:0 0 12px #ff9a1f}#btns button.tdT.on{background:#ff3333!important;color:#000!important;box-shadow:0 0 12px #ff3333}#btns button.tdK.tdL.on{background:#ffd646!important;color:#000!important;box-shadow:0 0 12px #ffd646}#btns button.tdK.tdL.on b,#btns button.tdK.tdL.on i{color:#000!important}#btns button.tdK.tdZ.on{background:#2ad4ff!important;border-color:#bff3ff!important;color:#000!important;box-shadow:0 0 14px #2ad4ff}#btns button.tdR.on::after,#btns button.tdT.on::after{color:#000}';
 document.head.appendChild(css);
 const names={R:'Kiếm Hồn',T:'Tỏa Hồn',Y:'Oanh Tạc Thiên Bạo',U:'Phản Đạo',K:'Cận Kiến',L:'Thiên Đạo Thượng Đế','⚡':'Dịch Chuyển'};
 const paint=(list,c)=>list.forEach(x=>{if(!x)return;x.dataset.n=names[x.textContent]||'';x.removeAttribute('style');x.className=c});
 // thiendao3/thiendao4 không gắn cột nút vào trang nữa, chỉ để nút trong tdBarA (R,L) và tdBarB (T,Y,U,K,⚡)
 const a=window.tdBarA,b=window.tdBarB;
 if(!a||!b)return;
 const [r,l]=a.children,[t,y,u,k,z]=b.children;
 paint([r],'tdR');paint([t,y,u],'tdT');paint([k,l,z],'tdK');
 if(l)l.classList.add('tdL');
 if(z)z.classList.add('tdZ');
 const lead=[r,t,y,u].filter(Boolean),tail=[k,l,z].filter(Boolean);
 (function place(){requestAnimationFrame(place);
  const s=window.td3State,q=window.td4On,lit=(x,v)=>{if(x)x.classList.toggle('on',!!v)};
  lit(r,s&&s.soulOn&&s.soulOn());lit(l,s&&s.form());lit(t,(q&&q.t())||(window.tdTOn&&window.tdTOn()));lit(k,q&&q.k());lit(z,q&&q.z());
  const bot=document.getElementById('btns');if(!bot)return;
  const own=new Set([...lead,...tail]),mid=[...bot.children].filter(c=>!own.has(c)),want=[...lead,...(window.flSortBtns?window.flSortBtns(mid):mid),...tail],have=[...bot.children];
  if(want.length!==have.length||want.some((c,i)=>c!==have[i]))want.forEach(c=>bot.appendChild(c))})();
});
