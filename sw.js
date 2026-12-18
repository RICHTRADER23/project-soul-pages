const files=["cormorant-garamond-cyrillic-600-normal-C2atO-64.woff2","cormorant-garamond-cyrillic-600-normal-FNmA3REe.woff","cormorant-garamond-latin-600-normal-2CBVLo0M.woff","cormorant-garamond-latin-600-normal-Co1r35X9.woff2","fallback-D26PV9U2.webp","icon-180.png","icon-192.png","icon-512.png","index-BeZNz7uS.css","index-CtdHLliH.js","index.html","manifest.webmanifest","manrope-cyrillic-wght-normal-DfGDO6bq.woff2","manrope-greek-wght-normal-DYTlBpHj.woff2","manrope-latin-ext-wght-normal-C-cYlMBm.woff2","manrope-latin-wght-normal-B6Sd7_ZV.woff2","manrope-vietnamese-wght-normal-CYN2vEce.woff2","night-BLtS2cCH.webp"], version="4bad708a02838964";
const prefix='soul-v02:'+self.registration.scope+':'
const cacheName=prefix+version
const root=self.registration.scope
const assets=new Set(files.map(f=>new URL(f,root).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll([...assets].map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const req=e.request
 const url=req.url===root?root+'index.html':req.url
 if(req.method!=='GET'||!assets.has(url))return
 e.respondWith(caches.open(cacheName).then(async cache=>{
  if(req.mode==='navigate'){
    try{const res=await fetch(req);if(res.ok)return res}catch{}
  }
  return (await cache.match(url))||fetch(req)
 }))
})
