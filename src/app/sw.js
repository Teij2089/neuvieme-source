// Service worker : précache complet, fonctionnement hors ligne.
const CACHE = '__NAME__-__VERSION__';
const FILES = __FILES__;
// Les autres enquêtes, rangées dans des sous-dossiers, ont leur propre service worker : on ne s'en mêle pas.
const SKIP = __SKIP__;
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith('__NAME__-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const rel = url.href.slice(self.registration.scope.length);
  if (SKIP.some((d) => rel === d || rel.startsWith(d + '/'))) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
