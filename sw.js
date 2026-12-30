/* غلاف التطبيق وحده، بلا أي بيانات. يُفتح من الجهاز فورًا، وتُجلب النسخة الجديدة في الخلفية كاملة أو لا تُستخدم:
   كل ملف يُطابق ببصمته، فلا تختلط ملفات نسختين أثناء النشر. */
const V = 'rota-v11-lab-4c46e2de8261', F = {"./":"210453a9bb8a404861ef","config.js":"e20666418c04da6a6130","net.js":"d817e8fe3b2f6777ffee","app.css":"9e4826e2337f7d3d4574","app.js":"87a7294f8d87cd76d4ff","core.js":"ea8e89200c0801d96428","icons.js":"3f3479b8955099392710","theme.js":"7396aaed9a6ffc0a7973","manifest.webmanifest":"e09795d0ffb31af13d8a","app-192.png":"715c406a8ca438ddb8fa","kufi-arabic.woff2":"c47924f643f833f98f43","kufi-latin.woff2":"d8befda4b225fd83b183"}, at = p => new URL(p, registration.scope).href, U = new Set(Object.keys(F).map(at));
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V);
  try { await Promise.all(Object.entries(F).map(async ([p, h]) => { const r = await fetch(new Request(at(p), { cache: 'reload' })); if (!r.ok || (h && hex(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer())).slice(0, 20) !== h)) throw new Error('نسخة غير مكتملة: ' + p); await c.put(at(p), r); })); } catch (x) { await caches.delete(V); throw x; }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('rota-v11-lab-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return; const k = q.mode === 'navigate' ? at('./') : u.origin + u.pathname; if (!U.has(k)) return;
  e.respondWith(caches.open(V).then(c => c.match(k)).then(r => r || fetch(q)));
});
