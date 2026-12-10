const CACHE_PREFIX='hbg-urlaubsplaner-';
const CACHE='hbg-urlaubsplaner-v12-5-20261210';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./deployment-config.json','./msal-browser-5.19.0.min.js','./msal-redirect-bridge-5.19.0.min.js','./redirect.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith('/redirect.html')||u.pathname.endsWith('/msal-redirect-bridge-5.19.0.min.js'))return;e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x));}return r;}).catch(async()=>{const hit=await caches.match(e.request);if(hit)return hit;if(e.request.mode==='navigate')return caches.match('./index.html');return Response.error();}));});
