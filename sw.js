const CACHE='steel-horse-shell-v53';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png','./user-cruiser.png','./user-app-icon.png','./steel-horse-mark.svg','./vendor/pdf.mjs','./vendor/pdf.worker.mjs'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('steel-horse-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url),sameOrigin=url.origin===location.origin,path=url.pathname;
 const shell=sameOrigin&&(/\/(?:index\.html|app\.js|style\.css|sw\.js)$/.test(path)||path.endsWith('/'));
 event.respondWith((async()=>{
  if(shell){try{const fresh=await fetch(event.request,{cache:'no-store'});if(fresh.ok)caches.open(CACHE).then(cache=>cache.put(event.request,fresh.clone()));return fresh}catch{return await caches.match(event.request,{ignoreSearch:true})||await caches.match('./index.html',{ignoreSearch:true})}}
  const cached=await caches.match(event.request,{ignoreSearch:true});if(cached)return cached;
  const fresh=await fetch(event.request);if(sameOrigin&&fresh.ok)caches.open(CACHE).then(cache=>cache.put(event.request,fresh.clone()));return fresh
 })());
});






