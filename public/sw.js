// Cache only Pyodide downloads. Remove the retired mixed Java/Python cache on upgrade.
const CACHE = 'dsaforge-pyodide-v2';
const CACHEABLE = [/^https:\/\/cdn\.jsdelivr\.net\/pyodide\//];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.delete('dsaforge-runtimes-v1').then(() => self.clients.claim())
));

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  if (!CACHEABLE.some((re) => re.test(req.url))) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.status === 200) cache.put(req, res.clone());
    return res;
  })());
});
