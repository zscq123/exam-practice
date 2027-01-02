const cache='exam-practice-github-4'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!['./','index.html','manifest.webmanifest','icon192.png','icon512.png'].some(p=>new URL(p,self.registration.scope).href===req.url))return
 e.respondWith(fetch(req).then(async r=>{
 if(r.ok)await (await caches.open(cache)).put(req,r.clone())
 return r
 }).catch(()=>caches.open(cache).then(c=>c.match(req))))
})
