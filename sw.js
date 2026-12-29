const version='v3.3.5',key='field-level-'+version.slice(1),files=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))
 for(const path of files.slice(0,2)){
  const html=await (await cache.match(path)).text()
  if(!html.includes('id="version">'+version+'</small>'))throw Error('Release still deploying')
 }
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const name of await caches.keys()){
  if(/^field-level-\d+\.\d+\.\d+$/.test(name)&&name!==key)await caches.delete(name)
 }
})())
self.onmessage=e=>{
 if(e.data==='field-level:version')e.source?.postMessage({type:'field-level:version',version})
}
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname)||u.origin!==location.origin)return;
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
}