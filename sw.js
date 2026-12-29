// Coxia 3.6.1: com internet, abre sempre a versão nova; sem internet, abre a última guardada
const C="coxia-3.6.1",F=["./","index.html","r.html","c.html","manifest.webmanifest","icone-192.png","icone-512.png","icone-512-m.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("coxia-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),k=u.pathname,old=()=>c.match(k,{ignoreSearch:true});
    try{const r=await Promise.race([fetch(e.request,{cache:"no-cache"}),new Promise((_,n)=>setTimeout(n,4000))]);if(r&&r.ok)c.put(k,r.clone());return r}
    catch(x){return await old()||fetch(e.request)}})())});
