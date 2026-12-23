// Winterslaap: verwijdert de offline kopie van de app en schakelt zichzelf uit.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('kerstmarkt-'))await caches.delete(k);
  await self.registration.unregister();
})()));
