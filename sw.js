
const prefix='dharma-ganja-pages-'
const name=prefix+'1798603037292'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./","./index.html","./mark.svg","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/index-BYhJPDkF.css","./assets/index-ClYB86DI.js","./assets/inter-latin-wght-normal-CYcOjjCb.woff2","./assets/pdf-DMamtlx1.js","./assets/pdf.worker.min-BPK52Uye.js","./assets/pdf.worker.min-CIqJB0yW.mjs","./assets/readSource-1ugBelwa.js","./assets/space-grotesk-latin-wght-normal-DricC6y7.woff2"])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return
 e.respondWith(caches.open(name).then(async c=>{
   if(e.request.mode==='navigate'){
     try{const response=await fetch(e.request,{cache:'no-store'});if(response.ok)return response}catch{}
   }
   return await c.match(e.request,{ignoreSearch:true,ignoreVary:true})||fetch(e.request)
 }))
}
