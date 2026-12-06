/* Offline cache. Bump VERSION whenever you ship a new build so users get it. */
const VERSION='fds-v3',FILES=['./','index.html','style.css','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});

/* Auto-update: refresh the offline copy now (page asks) or on Chrome's periodic background sync (installed PWA, about daily) */
async function precache(){const c=await caches.open(VERSION);await Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))}
self.addEventListener('message',e=>{if(e.data==='precache')e.waitUntil(precache())});
self.addEventListener('periodicsync',e=>{if(e.tag==='fds-update')e.waitUntil(precache())});
