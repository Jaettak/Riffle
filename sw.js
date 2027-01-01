const cacheName='riffle-shell-0.8.0-v1'
const paths=['./','./firebase.js','./app.webmanifest','./mark180.png','./mark192.png','./mark512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 for(const path of paths){
  const r=await fetch(path,{credentials:'same-origin',redirect:'error'})
  if(!r.ok)throw Error('asset')
  await cache.put(path,r)
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('riffle-shell-')&&name!==cacheName)await caches.delete(name)
 await clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url),known=paths.map(p=>new URL(p,self.registration.scope).pathname)
 if(u.origin!==self.location.origin||r.method!=='GET'||!known.includes(u.pathname))return
 event.respondWith(fetch(r).catch(async()=>await caches.match(r)||Response.error()))
})
