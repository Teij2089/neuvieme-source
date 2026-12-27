// Une vraie course sur la vraie base : des téléphones simulés créent une partie, roulent jusqu'au podium, puis s'en vont.
//   npm run essai                   à deux, sur la base que choisit le jeu (src/config.js) : à lancer après avoir changé de base, ou ses règles
//   npm run essai -- 6              à six
//   npm run essai -- --police       avec le mode police
//   npm run essai -- --emulateur    la même course sur une base locale, sans rien toucher en ligne
// Joue la version publiée (docs/touge/), puis vérifie que sa salle est bien effacée et que rien n'a été lu ni écrit en dehors de touge/ : la base est partagée. Compter une à deux minutes à deux, trois à six.
import { GOMMES, REGLAGES } from '../donnees/reglages.js';
import { RACINE } from '../src/config.js';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { depuisSalle } from '../src/fil.js';
import * as J from '../src/jeu.js';
import { lancerEmulateur } from '../tests/emulateur.mjs';
import { chromium } from '../tests/playwright.mjs';
import { servir } from '../tests/serveur.mjs';
import { IPHONE, PIXEL, telephone } from '../tests/telephones.mjs';

const PILOTES = ['Léa', 'Tom', 'Zoé', 'Max', 'Nina', 'Hugo'];
const noms = PILOTES.slice(0, Math.max(2, process.argv.map(Number).find((n) => n > 0) || 2));
const PREPARATIONS = [['Tendres', 'Vitesse de pointe'], ['Durs', 'Tenue de route'], ['Tendres', 'Tenue de route'], ['Durs', 'Vitesse de pointe']]; const choix = (nom) => PREPARATIONS[PILOTES.indexOf(nom) % 4]; // à chacun ses pneus et son réglage : la base les voit tous passer
const DECOS = [['Bordeaux', 'Flammes', 'TOFU86'], ['Turquoise', 'Cœur', '2CV'], ['Noir', 'Éclair', 'ZOE1'], ['Jaune', 'Damier', ''], ['Vert pomme', 'Fantôme', 'NINA'], ['Blanc', 'Soleil levant', '007']]; // et sa décoration
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

const locale = process.argv.includes('--emulateur') ? await lancerEmulateur() : null;
const site = await servir();
const mandataire = !locale && (process.env.HTTPS_PROXY || process.env.https_proxy);
const nav = await chromium.launch(mandataire ? { proxy: { server: mandataire, bypass: '127.0.0.1' } } : {});
const tels = [];
const chemins = new Set(); // tout ce que les téléphones demandent à la base, à lire comme à écrire
const chemin = (message) => { try { return JSON.parse(message)?.d?.b?.p; } catch { return 'message illisible'; } };

// Le SDK de Firebase retient une adresse interne que certains réseaux filtrés bloquent : on la lui fait oublier à chaque page.
const oublier = () => { for (const cle of Object.keys(localStorage)) if (cle.startsWith('firebase:')) localStorage.removeItem(cle); };
async function allumer(nom) {
  const x = await telephone(nav, 'about:blank', { nom, appareil: tels.length % 2 ? PIXEL : IPHONE });
  const [couleur, autocollant, plaque] = DECOS[PILOTES.indexOf(nom)]; x.deco = async () => { await x.page.getByRole('radio', { name: couleur, exact: true }).click(); await x.page.getByRole('radio', { name: autocollant, exact: true }).click(); await x.page.fill('#plaque', plaque); };
  tels.push(x); x.recu = 0; x.page.setDefaultTimeout(30000);
  x.page.on('websocket', (w) => { w.on('framereceived', (m) => { x.recu += m.payload.length; }); w.on('framesent', (m) => { const c = chemin(m.payload); if (c) chemins.add(c); }); });
  x.page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.origin !== new URL(site.url).origin) chemins.add(u.pathname); });
  await x.contexte.addInitScript(oublier); await x.page.goto(site.url + (locale ? `?emulateur=${locale.port}` : ''));
  return x;
}
// Si le jeu refuse, il dit pourquoi : autant le répéter.
const refus = (x) => x.page.locator('.arret h1, .annonce p').first().waitFor({ timeout: 60000 }).then(async () => {
  throw new Error((await x.page.locator('.arret, .annonce').allInnerTexts()).join('\n').split('\n').filter(Boolean).slice(0, 2).join(' '));
}, () => new Promise(() => { /* rien à redire */ }));

// Un pilote qui joue tout seul : dès qu'on lui demande un choix, il en fait un au hasard. Jamais Prudent s'il peut faire autrement : la course d'essai n'a pas à durer.
async function rouler(x) {
  const [vite, sinon] = ['.allures:not(:has(.choisie)) .allure:not(.prudent):not(:disabled), .cotes:not(:has(.choisie)) .cote', '.allures:not(:has(.choisie)) .allure.prudent'].map((s) => x.page.locator(s));
  for (const fin = Date.now() + 8 * 60e3; !(await x.page.locator('.podium').count()); await attendre(250)) {
    if (Date.now() > fin) throw new Error(`${x.nom} n’est toujours pas arrivé au bout de huit minutes`);
    const n = await vite.count(); const bouton = n ? vite.nth(Math.floor(Math.random() * n)) : sinon;
    if (n || await sinon.count()) await bouton.click({ timeout: 1500 }).catch(() => { /* le tour vient de changer */ });
  }
}
const podium = (x) => x.page.locator('.classement li').evaluateAll((l) => l.map((li) => ['.rang', '.nom', '.fait'].map((c) => li.querySelector(c).textContent.trim()).join(' ')).join(' | ').replaceAll(' (toi)', '').replaceAll('(toi)', ''));

try {
  const lea = await allumer(noms[0]); const code = await Promise.race([lea.creer(null, choix(noms[0])), refus(lea)]);
  const base = new URL(locale ? locale.adresse : await lea.page.evaluate(() => JSON.parse(localStorage.getItem('touge-base')))); console.log(`Base : ${base.origin}\nPartie ${code} créée`);
  for (const nom of noms.slice(1)) { const x = await allumer(nom); await Promise.race([x.rejoindre(code, null, choix(nom)), refus(x)]); await lea.page.locator('.pilotes', { hasText: nom }).waitFor(); console.log(`${nom} est entré avec le code`); }

  if (process.argv.includes('--police')) { await lea.page.getByRole('switch', { name: 'Mode police' }).click(); await tels[1].page.locator('.bascule[aria-checked=true]').waitFor(); console.log('Mode police allumé'); }
  await lea.bouton('Au départ').click(); const debut = Date.now(); await Promise.all(tels.map(rouler));
  const vus = await Promise.all(tels.map(podium)); console.log(`Podium après ${Math.round((Date.now() - debut) / 1000)} s : ${vus[0]}`);
  if (!vus[0] || new Set(vus).size > 1) throw new Error(`Les téléphones ne voient pas tous le même podium :\n${vus.join('\n')}`);
  const lire = () => lea.page.evaluate(async (u) => (await fetch(u)).json(), `${base.origin}/${RACINE}/salles/${code}.json${base.search}`);
  const { etat, joueurs } = depuisSalle(await lire()); if (etat.police) console.log(`La police : ${joueurs[etat.police].nom}`); const mouilles = Array.from({ length: etat.tour }, (_, i) => i + 1).filter((t) => J.meteo(etat, t)); console.log(`${etat.tour} tours, ${mouilles.length ? `${J.meteo(etat, mouilles[0]).nom.toLowerCase()} du tour ${mouilles[0]} au tour ${mouilles.at(-1)}` : 'temps sec'}`);
  for (const j of Object.values(joueurs)) { const v = J.voitureDe(j.voiture); console.log(`  ${j.nom} : ${v.marque} ${v.modele}, pneus ${GOMMES[v.gomme].nom.toLowerCase()}, réglage « ${REGLAGES[v.reglage].nom.toLowerCase()} », ${COULEURS_JOUEURS[j.couleur].nom.toLowerCase()}, autocollant ${v.autocollant}, plaque ${v.plaque || 'vide'}`); }
  const total = tels.reduce((n, x) => n + x.recu, 0); if (total) console.log(`Données reçues de la base : ${Math.round(total / 1024)} Ko pour tous les téléphones`);

  for (const x of tels) { await x.bouton('Quitter').click(); await x.page.waitForSelector('.accueil'); await attendre(1500); }
  if (await lire() !== null) throw new Error(`La salle ${code} n’a pas été effacée`);
  const dehors = [...chemins].filter((c) => !new RegExp(`^/${RACINE}(/|$)`).test(c)); if (dehors.length || !chemins.size) throw new Error(`Demandé en dehors de ${RACINE}/ : ${dehors.join(', ') || 'rien n’a été vu passer'}`);
  const erreurs = tels.flatMap((x) => x.erreurs.map((e) => `${x.nom} : ${e}`)); if (erreurs.length) throw new Error(erreurs.join('\n'));
  console.log(`Salle effacée, rien de lu ni d’écrit en dehors de ${RACINE}/ (${chemins.size} chemins vérifiés), aucune erreur : tout marche.`);
} catch (e) { console.error(`\nÉCHEC : ${e.message}`); process.exitCode = 1; } finally { await nav.close(); await site.arreter(); await locale?.arreter(); }
