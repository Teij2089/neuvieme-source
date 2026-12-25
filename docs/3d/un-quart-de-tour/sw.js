// Service worker de l'application 3D : jeu complet hors ligne.
// La page et le numéro de version sont toujours redemandés au réseau d'abord. Il ne touche qu'à ses propres caches
// et à ses propres adresses (son dossier et la bibliothèque commune ../lib, ../fonts, ../icons).
const VERSION = '124772ee9a';
const NAME = 'ns3d-un-quart-de-tour';
const CACHE = NAME + '-' + VERSION;
const FILES = ["./","app.css","app.js","data.js","decor.js","index.html","manifest.webmanifest","net.js","../lib/stage.js","../lib/tex/cork.webp","../lib/tex/fabric.webp","../lib/tex/leather.webp","../lib/tex/metal.webp","../lib/tex/paper.webp","../lib/tex/planks.webp","../lib/tex/plaster.webp","../lib/tex/snow.webp","../lib/tex/stone.webp","../lib/tex/tiles.webp","../lib/tex/wood.webp","../lib/vendor.js","../fonts/caveat-latin-400-normal.woff2","../fonts/caveat-latin-700-normal.woff2","../fonts/courier-prime-latin-400-normal.woff2","../fonts/courier-prime-latin-700-normal.woff2","../fonts/inter-latin-400-normal.woff2","../fonts/inter-latin-600-normal.woff2","../fonts/inter-latin-700-normal.woff2","../fonts/libre-baskerville-latin-400-italic.woff2","../fonts/libre-baskerville-latin-400-normal.woff2","../fonts/libre-baskerville-latin-700-normal.woff2","../fonts/oswald-latin-400-normal.woff2","../fonts/oswald-latin-600-normal.woff2","../fonts/special-elite-latin-400-normal.woff2","../icons/icon-192.png","../icons/icon-512.png","../icons/icon.svg"];
const SHARED = ["../lib/","../fonts/","../icons/"]; // dossiers partagés, relatifs à ce fichier
const SCOPE = new URL('./', self.location.href);
const abs = (f) => new URL(f, SCOPE).href;
const KNOWN = new Set(FILES.map(abs));
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => fetch(new Request(abs(f) + (f.endsWith('/') ? '' : '?v=' + VERSION), { cache: 'reload' })).then((r) => { if (!r.ok) throw new Error(f + ' : ' + r.status); return c.put(abs(f), r); })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith(NAME + '-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url); if (url.origin !== location.origin) return;
  const bare = url.origin + url.pathname; const own = bare.startsWith(SCOPE.href) && !([]).some((d) => bare.startsWith(abs(d))); const shared = SHARED.some((d) => bare.startsWith(abs(d)));
  if (!own && !shared) return;
  if (bare === abs('version.json')) return e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => new Response(JSON.stringify({ version: VERSION, offline: true }), { headers: { 'content-type': 'application/json' } })));
  const page = own && (e.request.mode === 'navigate' || bare === SCOPE.href || bare === abs('index.html'));
  if (page) return e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(SCOPE.href, copy)); } return res; }).catch(() => caches.open(CACHE).then((c) => c.match(SCOPE.href))));
  const v = url.searchParams.get('v'); if (v && v !== VERSION) return e.respondWith(fetch(e.request, { cache: 'no-store' }));
  if (!KNOWN.has(bare)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(bare)).then((hit) => hit || fetch(e.request)));
});
