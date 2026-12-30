// 通信できれば最新版、3秒待ってもだめなら端末に保存した版を出す
const C='eitore-eb53792383',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eitore-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/(lily|block)\//.test(u.pathname))return; // lily/ と block/ は別のアプリなので触らない
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),a=new AbortController,t=setTimeout(()=>a.abort(),3000);
  try{const r=await fetch(e.request.url,{signal:a.signal,cache:'no-cache'});if(r.ok){const copy=r.clone();e.waitUntil(c.put(key,copy).catch(()=>{}))}return r}
  catch{return await c.match(key)||Response.error()}finally{clearTimeout(t)}})())});
