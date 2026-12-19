// Service worker : précache complet pour jouer hors ligne, mais la page et le numéro de version
// sont toujours redemandés au réseau d'abord : une nouvelle version en ligne arrive sans vider le cache.
const VERSION = '__VERSION__';
const CACHE = '__NAME__-' + VERSION;
const FILES = __FILES__;
// Les autres enquêtes, rangées dans des sous-dossiers, ont leur propre service worker : on ne s'en mêle pas.
const SKIP = __SKIP__;
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith('__NAME__-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
const networkFirst = (req) => fetch(req, { cache: 'no-store' }).then((res) => {
  if (res.ok && req.mode === 'navigate') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); }
  return res;
}).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./')));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const rel = url.href.slice(self.registration.scope.length).split(/[?#]/)[0];
  if (SKIP.some((d) => rel === d || rel.startsWith(d + '/'))) return;
  if (rel === 'version.json') return e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => new Response(JSON.stringify({ version: VERSION, offline: true }), { headers: { 'content-type': 'application/json' } })));
  if (e.request.mode === 'navigate' || rel === '' || rel === 'index.html') return e.respondWith(networkFirst(e.request));
  // Fichier d'une autre version (?v=…) : jamais servi depuis ce cache.
  const v = url.searchParams.get('v');
  if (v && v !== VERSION) return e.respondWith(fetch(e.request, { cache: 'no-store' }));
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => Response.error()))
  );
});
