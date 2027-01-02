const V='thienmenh-v48';
const CORE=['./','index.html','style.css','dungeon.css','fix.css','custom.css','skills.js','chungyen.js','ptpre.js','beasts.js','rule.js','patch.js','sealpatch.js','game.js','hp.js','zoom.js','cutscene.js','dungeon.js','taicuc.js','chungyen-rtyu.js','bossai.js','luongcuc.js','taicucrw.js','phuongtuoc.js','ptfix.js','vfx.js','ptskill.js','ptxv.js','ptkh.js','ptpalette.js','cyskill.js','cyseal.js','dinghai.js','dhpatch.js','dhopen.js','dhboost.js','donghai.js','dhthan.js','nomain.js','thuongvi.js','tdfix.js','tdpatch.js','thiendao.js','thiendao3.js','thiendao4.js','tdpark.js','tvblock.js','fix.js','floorlock.js','autoai.js','resetsave.js','cloud.js','manifest.json','lib/three.min.js','gl.js',
  'icons/icon-192.png','icons/icon-512.png','icons/maskable-192.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-48.png'];
const STATIC=/\/(lib\/three\.min\.js|icons\/[^/]+)$/;
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(V);
    await Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const ks=await caches.keys();
    await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    if(STATIC.test(u.pathname)){
      const hit=await c.match(r);
      if(hit)return hit;
      try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){return Response.error()}
    }
    try{
      const n=await fetch(r,{cache:'no-cache'});
      if(n.ok)c.put(r,n.clone());
      return n;
    }catch(_){
      const hit=await c.match(r,{ignoreSearch:true});
      if(hit)return hit;
      if(r.mode==='navigate'){const h=await c.match('index.html');if(h)return h}
      return Response.error();
    }
  })());
});
