// Service worker : précache complet pour jouer hors ligne, mais la page et le numéro de version
// sont toujours redemandés au réseau d'abord : une nouvelle version en ligne arrive sans vider le cache.
const VERSION = '3a2c36af69';
const CACHE = 'neuvieme-source-' + VERSION;
const FILES = ["./","app.css","app.js","data.js","fonts/caveat-latin-400-normal.woff2","fonts/caveat-latin-700-normal.woff2","fonts/courier-prime-latin-400-normal.woff2","fonts/courier-prime-latin-700-normal.woff2","fonts/inter-latin-400-normal.woff2","fonts/inter-latin-600-normal.woff2","fonts/inter-latin-700-normal.woff2","fonts/libre-baskerville-latin-400-italic.woff2","fonts/libre-baskerville-latin-400-normal.woff2","fonts/libre-baskerville-latin-700-normal.woff2","fonts/oswald-latin-400-normal.woff2","fonts/oswald-latin-600-normal.woff2","fonts/special-elite-latin-400-normal.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","manifest.webmanifest","net.js","vendor.js"];
// Les autres enquêtes, rangées dans des sous-dossiers, ont leur propre service worker : on ne s'en mêle pas.
const SKIP = ["la-servante","le-dernier-ferry","la-nuit-des-automates","hors-antenne","neige-noire","vin-d-honneur","cent-jours-de-nuit","sous-silence","la-cloche-a-menti","minuit-n-aura-pas-lieu","le-sens-de-la-marche","un-souffle-de-trop","en-double-aveugle","personne-n-a-sonne","la-dame-du-pont-huit","noyer-le-poisson"];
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
