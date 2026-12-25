// Quatre écrans très différents autour de la même table, du tout petit téléphone à l'ordinateur : rien ne dépasse, tout se lit.
import assert from 'node:assert/strict';
import test from 'node:test';
import { CARTES, dresser, jusqua } from './table.mjs';

const TAILLES = { 320: [320, 568], 360: [360, 640], 768: [768, 1024], 1280: [1280, 720] };
const NOMS = { 320: 'Anne-Charlotte', 360: 'Constantinople', 768: 'Papi Jacques', 1280: 'Léa' }; // des pseudos aussi longs que permis
const DEFS = { 320: 'Sauce ratée que tout le monde trouve délicieuse par politesse', 360: 'Extraordinairement anticonstitutionnellement hippopotomonstrosesquippedaliophobie', 768: 'Bruit que fait un frigo quand il s’ennuie', 1280: 'Oncle qui raconte la même blague' };

test('du petit téléphone à l’ordinateur, rien ne dépasse', { timeout: 90000 }, async (t) => {
  const table = await dresser(t, { vues: 'tailles' }); const x = {}; const deborde = [];
  for (const [k, [width, height]] of Object.entries(TAILLES)) x[k] = await table.tel(NOMS[k], { viewport: { width, height }, deviceScaleFactor: 1.5, isMobile: k < 700, hasTouch: k < 700, reducedMotion: 'reduce' });
  const tous = Object.keys(x); const chacun = (f) => Promise.all(tous.map((k) => f(x[k], k)));
  // Un écran déborde s'il défile de côté, ou si un pseudo, un bouton ou un titre est coupé.
  const vue = async (nom, l = tous, plein = true) => { for (const k of l) {
    const { page } = x[k]; const pb = await page.evaluate(() => { const d = document.documentElement; const r = d.scrollWidth > d.clientWidth ? [`la page fait ${d.scrollWidth} de large`] : []; for (const e of document.querySelectorAll('.nom, .bouton span, h1:not(.logo), h2, .mot, .etiquette, .plus, .puce-code')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' || e.matches('.nom') && e.scrollHeight > e.clientHeight + 3) r.push(`« ${e.textContent} » est coupé`); return r; });
    deborde.push(...pb.map((p) => `${nom}, ${k} : ${p}`)); await table.photo(x[k], `${nom}-${k}`, 0, { fullPage: plein });
  } };

  await vue('accueil'); const code = await x[320].creer(0); for (const k of [360, 768]) await x[k].rejoindre(code); await x[1280].page.goto(`${table.url}#${code}`); await x[1280].page.waitForSelector('#pseudo'); await vue('entrer', [1280]); await x[1280].profil('Entrer dans la salle');
  await jusqua(async () => (await x[320].page.locator('.joueurs li').count()) === 4, 'quatre joueurs'); await vue('salon'); await x[320].bouton('Les règles').click(); await vue('regles', [320], false); await x[320].bouton('Compris').click(); await x[320].bouton('Agrandir le QR code').click(); await vue('inviter', [320], false); await x[320].page.keyboard.press('Escape');

  // Le mot le plus long du paquet sort en premier.
  const long = [...CARTES].sort((a, b) => b.mot.length - a.mot.length)[0]; await x[320].bouton('Lancer la partie').click(); await chacun((y) => y.ecran('annonce')); await vue('annonce', tous, false); await table.base.ecrire(`motbidon/salles/${code}/etat/cartes/0`, long.id); await chacun((y) => y.ecran('ecriture')); await vue('ecriture');
  for (const k of [320, 360, 768]) await x[k].ecrire(DEFS[k]); await vue('envoyee', [320, 360, 768]); await x[1280].ecrire(DEFS[1280]); await chacun((y) => y.ecran('vote')); await vue('vote');
  await x[320].voter(long.definition.replace(/'/g, '’'), DEFS[360]); await x[360].voter(DEFS[320], DEFS[320]); await vue('a-vote', [320, 360]); await x[768].voter(DEFS[320], DEFS[360]); await x[1280].voter(DEFS[320], DEFS[360]);
  await chacun((y) => y.ecran('bilan')); await vue('revelation'); await x[320].bouton('Voir le classement').click(); await x[320].bouton('Manche suivante').waitFor(); await vue('classement');
  await table.base.modifier(`motbidon/salles/${code}/etat`, { phase: 'podium', manche: 4, debut: Date.now() }); await chacun((y) => y.ecran('titres')); await vue('podium'); await vue('podium-haut', [320], false);
  assert.deepEqual(deborde, []); assert.deepEqual(table.erreurs(), []);
});
