/* يفتح النظام بدون إنترنت، ويأخذ أحدث نسخة عند توفر الاتصال */
const CACHE='eeval-v1',CORE=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eeval-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  const key=q.mode==='navigate'?'./':q;
  e.respondWith(fetch(q).then(r=>{if(r.ok||(font&&r.type==='opaque')){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(key,c)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
