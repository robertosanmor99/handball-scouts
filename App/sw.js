const V="hs-v1",ARCH=["./","./index.html","./manifest.json","./icon-192.png"];
const red=r=>new Promise((ok,ko)=>{const t=setTimeout(ko,3000);fetch(r).then(x=>{clearTimeout(t);ok(x)},e=>{clearTimeout(t);ko(e)})});
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARCH)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
// Primero red (así los arreglos llegan solos); sin cobertura, usa la copia guardada
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(red(e.request).then(r=>{const c=r.clone();caches.open(V).then(h=>h.put(e.request,c));return r})
 .catch(()=>caches.match(e.request).then(m=>m||caches.match("./index.html"))))});
