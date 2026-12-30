// Le service worker de « Qui en veut ? ». Il ne s'occupe que du dossier qui-en-veut/ et de ses propres caches. Grâce à lui, le jeu marche sans réseau.
// La page vient toujours du réseau d'abord ; les fichiers portent leur version (?v=…), donc une copie gardée est toujours la bonne.
const CACHE = 'qui-en-veut-ed5fc78a0a';
const FICHIERS = ["./","app.js?v=ed5fc78a0a","style.css?v=ed5fc78a0a","bricolage.woff2?v=ed5fc78a0a","icone.svg?v=ed5fc78a0a"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('qui-en-veut-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url); if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.open(CACHE).then((c) => c.match('./')).then((r) => r || Response.error())));
  else if (url.searchParams.get('v')) e.respondWith(caches.open(CACHE).then((c) => c.match(e.request).then((r) => r || fetch(e.request))));
});
