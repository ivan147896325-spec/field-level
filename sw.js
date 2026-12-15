const key='field-level-3.3.0', files=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname)||u.origin!==location.origin)return;
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
}