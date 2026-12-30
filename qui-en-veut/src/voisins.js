// Cohabiter avec le jeu d'enquête publié à la racine du même site.
// Son service worker couvre tout /neuvieme-source/ : à la première visite de « Qui en veut ? », c'est lui qui répond, et il range notre page
// à la place de son propre accueil (« ./ ») dans son cache. Le nôtre prend ensuite le relais ; en attendant, on remet son accueil en place.
const NOTRE = 'name="qui-en-veut"'; // la marque de notre page (voir index.html)

async function reparer(racine) {
  for (const nom of (await caches.keys()).filter((n) => n.startsWith('neuvieme-source-'))) {
    const cache = await caches.open(nom); const range = await cache.match(racine); if (!range || !(await range.text()).includes(NOTRE)) continue;
    const accueil = await cache.match(racine + 'index.html');
    if (accueil && !(await accueil.clone().text()).includes(NOTRE)) await cache.put(racine, accueil); else await cache.delete(racine);
  }
}

export function installer() {
  if (!location.protocol.startsWith('http')) return; // la page ouverte comme un simple fichier n'a pas besoin de réseau
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { /* le jeu marche sans */ });
  const [, racine] = location.href.match(/^(.*\/)qui-en-veut\//) || []; if (!racine || !window.caches) return;
  for (const quand of [0, 2000, 10000]) setTimeout(() => reparer(racine).catch(() => { /* cache indisponible : rien à réparer */ }), quand);
}
