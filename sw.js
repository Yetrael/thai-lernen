/* Offline-Betrieb: erst die neueste Version aus dem Netz, ohne Netz die gespeicherte */
const V='lernen-6c453025',FILES=['./','fonts.css','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lernen-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');
    const net=fetch('./',{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put('./',x.clone());return x});
    if(!old)return net;
    const slow=new Promise(f=>setTimeout(()=>f(old.clone()),3000));
    return Promise.race([net.then(x=>x.ok?x:old.clone()).catch(()=>old.clone()),slow])})());return}
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
