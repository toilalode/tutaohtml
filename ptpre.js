'use strict';
SK[6]=SK[6]||{};
SK[7]=SK[7]||{};
addEventListener('keydown',e=>{const k=e.code.slice(3).toLowerCase();if(k.length===1&&'tyuk'.includes(k)&&window.td4Key&&P.sty===STYLES.indexOf('Thiên Đạo Kiếm Pháp')){e.stopImmediatePropagation();if(!e.repeat)window.td4Key(k)}},true);
addEventListener('load',()=>{
 const css=document.createElement('style');
 css.textContent='#btns button.tdR{border-color:#ff9a1f!important;color:#ff9a1f!important;background:#7a4210!important}#btns button.tdT{border-color:#ff3333!important;color:#ff3333!important;background:#2a0808!important}#btns button.tdK{border-color:#ff9a1f!important;color:#c45500!important;background:#fff3e0!important}#btns button.tdL,#btns button.tdL b{border-color:#ffd646!important;color:#ffd646!important}#btns button.tdL[style*="138, 106, 16"]{background:#8a6a10!important;color:#ffd646!important}#btns button.tdZ{border-color:#2f8bff!important}#btns button.tdK[style*="138, 106, 16"]{background:#ffb04d!important;color:#000!important}#btns button.tdR,#btns button.tdT,#btns button.tdK{font-size:13px;font-weight:bold}#btns button.tdR[style*="display: block"],#btns button.tdT[style*="display: block"],#btns button.tdK[style*="display: block"]{display:flex!important;flex-direction:column;align-items:center;justify-content:center}#btns button.tdR::after,#btns button.tdT::after,#btns button.tdK::after{content:attr(data-n);display:block;font-size:7px;font-weight:normal;white-space:nowrap}#btns button.tdR::after,#btns button.tdT::after{color:#aaa}';
 document.head.appendChild(css);
 const names={R:'Kiếm Hồn',T:'Tỏa Hồn',Y:'Oanh Tạc Thiên Bạo',U:'Phản Đạo',K:'Cận Kiến',L:'Thiên Đạo Thượng Đế','⚡':'Dịch Chuyển'};
 const paint=(list,c)=>list.forEach(x=>{if(!x)return;x.dataset.n=names[x.textContent]||'';x.removeAttribute('style');x.className=c});
 const kids=d=>[...d.children].map(c=>c.textContent.trim()).join();
 const lettersBase=['Z','X','C','V','B','N','F'],lettersDH=['R','T','Y','U'].concat(lettersBase),keyOf=el=>{const b=el.querySelector('b');if(!b)return '';const t=b.textContent.trim().toUpperCase();if(/^[A-Z]$/.test(t))el.dataset.k=t;return el.dataset.k||t};
 let ready=0,a=null,b=null,lead=[],tail=[];
 // Tìm 2 cột nút cũ của Thiên Đạo (R L và T Y U K ⚡), sơn lại rồi đưa hết vào hàng chiêu #btns.
 const setup=()=>{
  const ds=[...document.body.children].filter(d=>d.tagName==='DIV'&&d.style.top==='38%');
  a=ds.find(d=>d.style.right==='72px'||kids(d)==='R,L');
  b=ds.find(d=>d!==a&&d.children.length===5&&(d.style.zIndex==='41'||[...d.children].some(c=>c.textContent.trim()==='⚡')));
  if(!a||!b){a=b=null;return}
  const [r,l]=a.children,[t,y,u,k,z]=b.children;
  paint([r],'tdR');paint([t,y,u],'tdT');paint([k,l,z],'tdK');
  if(l)l.classList.add('tdL');
  if(z)z.classList.add('tdZ');
  lead=[r,t,y,u].filter(Boolean);tail=[k,l,z].filter(Boolean);ready=1};
 (function place(){requestAnimationFrame(place);
  if(!ready)setup();
  const bot=document.getElementById('btns');if(!ready||!bot)return;
  // cột nút cũ ở bên cạnh luôn bị ẩn, chỉ còn bản trong hàng chiêu
  if(a.style.display!=='none')a.style.display='none';
  if(b.style.display!=='none')b.style.display='none';
  const letters=P.sty===4?lettersDH:lettersBase,own=new Set([...lead,...tail]),mid=[...bot.children].filter(c=>!own.has(c)),sk=letters.map(q=>mid.find(c=>keyOf(c)===q)).filter(Boolean),rest=mid.filter(c=>!sk.includes(c)),want=[...lead,...sk,...rest,...tail],have=[...bot.children];
  if(want.length!==have.length||want.some((c,i)=>c!==have[i]))want.forEach(c=>bot.appendChild(c))})();
});
