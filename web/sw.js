/* زمورة سكول 3 — يحفظ الملفات ليعمل دون إنترنت */
const C="zamoura-school3-v9";
const FILES = ["./","index.html","app.js","manifest.json","icon-192.png","icon-512.png","./data/core.js","./data/g0_core.js","./data/m_core.js","./data/s1_ar.js","./data/s1_lang.js","./data/s1_ma.js","./data/s1_more.js","./data/s1_sci.js","./data/s1x_ar.js","./data/s1x_lang.js","./data/s1x_ma.js","./data/s1x_more.js","./data/s1x_sci.js","./data/s1y_ar.js","./data/s1y_lang.js","./data/s1y_more.js","./data/s1y_sci.js","./data/s1z_en.js","./data/s2_ar.js","./data/s2_lang.js","./data/s2_ma.js","./data/s2_more.js","./data/s2_philo.js","./data/s2_sci.js","./data/s2y_ar.js","./data/s2y_lang.js","./data/s2y_more.js","./data/s2y_sci.js","./data/s2z_book.js","./data/s2z_more.js","./data/s2z_pdf.js","./data/s2z_sci.js","./data/s_core.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
