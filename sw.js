// Uygulama dosyalarını önbelleğe alır. Kayıtlar burada değil, IndexedDB'de durur.
const V='antrenman-bd30b98771',F=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-512m.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('antrenman-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='gec')self.skipWaiting();if(e.data==='hazir?')e.waitUntil(caches.open(V).then(c=>Promise.all(['./',...F].map(u=>c.match(u)))).then(r=>e.ports[0].postMessage(r.every(Boolean))))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)));
});
