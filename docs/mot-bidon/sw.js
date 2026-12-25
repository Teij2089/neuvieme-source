// Le service worker de Mot Bidon. Il ne s'occupe que du dossier mot-bidon/ et de ses propres caches.
// La page vient toujours du réseau d'abord ; les fichiers portent leur version (?v=…), donc une copie gardée est toujours la bonne.
const CACHE = 'mot-bidon-607f38384e';
const FICHIERS = ["./","app.js?v=607f38384e","style.css?v=607f38384e","baloo-2.woff2?v=607f38384e","nunito.woff2?v=607f38384e","icone.svg?v=607f38384e"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('mot-bidon-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return; // la base de données passe sans détour
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.open(CACHE).then((c) => c.match('./')).then((r) => r || Response.error())));
  else if (url.searchParams.get('v')) e.respondWith(caches.open(CACHE).then((c) => c.match(e.request).then((r) => r || fetch(e.request))));
});
