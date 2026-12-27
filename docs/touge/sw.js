// Le service worker de Touge. Il ne s'occupe que du dossier touge/ et de ses propres caches. Grâce à lui, le solo marche même sans réseau.
// La page vient toujours du réseau d'abord ; les fichiers portent leur version (?v=…), donc une copie gardée est toujours la bonne.
const CACHE = 'touge-40720d1c51';
const FICHIERS = ["./","app.js?v=40720d1c51","style.css?v=40720d1c51","titre.woff2?v=40720d1c51","texte.woff2?v=40720d1c51","texte-gras.woff2?v=40720d1c51","icone.svg?v=40720d1c51"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('touge-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return; // la base de données passe sans détour
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.open(CACHE).then((c) => c.match('./')).then((r) => r || Response.error())));
  else if (url.searchParams.get('v')) e.respondWith(caches.open(CACHE).then((c) => c.match(e.request).then((r) => r || fetch(e.request))));
});
