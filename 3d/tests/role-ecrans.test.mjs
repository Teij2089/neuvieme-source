// « À tour de rôle » sur différents écrans : petit et grand téléphone, téléphone couché, tablette, ordinateur. Mêmes exigences que pour le pilote (ecrans.test.mjs).
//   node --test 3d/tests/role-ecrans.test.mjs      NS3D_PHOTOS=dossier : garde une capture de chaque vue
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'a-tour-de-role'; const { assert, serve3, launch, phone, go, look, clean, path, state, garder } = await import('./helpers.mjs'); const { VUES, ouvrir, verifie } = await import('./vues.mjs');
const shots = (n) => (process.env.NS3D_PHOTOS ? path.join(process.env.NS3D_PHOTOS, 'role-' + n) : null); const clock = '2035-06-24T05:30:00'; let S, partie;
before(async () => { S = await serve3(); const b = await launch(); const e = []; const p = await phone(b, S.ep, e, 'départ', { clock }); await ouvrir(p); partie = await garder(p); assert.deepEqual(e, []); await b.close(); });
after(async () => { await S.close(); });
// Un navigateur par écran : chacun a sa carte graphique (logicielle), ils travaillent côte à côte.
const ecran = (nom, w, h, f) => async () => { const b = await launch(); try { const errors = []; const p = await phone(b, S.ep, errors, nom, { w, h, clock, init: partie }); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 3); await f(p); assert.equal((await state(p)).act, 3); assert.deepEqual(errors, []); } finally { await b.close(); } };
// Une grosse tour au milieu, des bâtiments autour : aucun nom de lieu ne doit passer derrière les boutons posés sous la maquette.
const caches = (p) => p.evaluate(() => { const B = [...document.querySelectorAll('.dock3 > *')].map((e) => e.getBoundingClientRect()); return [...document.querySelectorAll('#hot3 .hs')].filter((e) => e.style.visibility === 'visible').flatMap((e) => [...e.querySelectorAll('.chip3, .nm')]).filter((n) => getComputedStyle(n).visibility !== 'hidden').filter((n) => { const r = n.getBoundingClientRect(); return B.some((k) => Math.min(r.right, k.right) - Math.max(r.left, k.left) > 2 && Math.min(r.bottom, k.bottom) - Math.max(r.top, k.top) > 2); }).map((n) => n.textContent); });
const vues = (nom, filtre, plus) => async (p) => { for (const v of VUES.filter((x) => !filtre || filtre.test(x.nom))) { const m = await verifie(p, v, { shots: shots(nom) }); if (/^(marche|reconstitution)$/.test(v.nom)) assert.deepEqual(await caches(p), [], nom + ' ' + v.nom + ' : des noms passent derrière les boutons'); await clean(p, nom + ' ' + v.nom); if (plus) plus(m, v); } };

test('« À tour de rôle » : chaque écran montre une scène nette et légère', { concurrency: 4 }, async (t) => {
  await Promise.all([
    t.test('Petit téléphone (360 × 640) : toutes les vues', ecran('petit', 360, 640, vues('petit'))),
    t.test('Grand téléphone (390 × 844) : toutes les vues', ecran('grand', 390, 844, vues('grand'))),
    t.test('Tablette (820 × 1180)', ecran('tablette', 820, 1180, vues('tablette', /bureau|carte|tour|rempart|roulotte|mannequin|interrogatoire|tableau/))),
    t.test('Ordinateur (1280 × 800) : le texte passe à côté de la scène', ecran('ordinateur', 1280, 800, vues('ordinateur', /bureau|carte|tour|roulotte|marche|reconstitution|interrogatoire|plan|objet-dague/, (m, v) => { if (!v.call) assert.ok(m.zone[0] >= 1280 * 0.6, v.nom + ' : ' + m.zone); }))),
    t.test('Téléphone couché (844 × 390) : la légende se lit à côté de la scène', ecran('couche', 844, 390, async (p) => {
      await vues('couche', /bureau|tour|roulotte|carte|marche|reconstitution|interrogatoire/)(p); await go(p, '#/scene/tour'); await look(p, 'craie', { stay: true });
      const [bas, haut, scene] = await p.evaluate(() => { const c = document.querySelector('#cap3').getBoundingClientRect(), a = window.NS3D.stage.area(); return [innerHeight - c.bottom, c.top, a.x + a.w - c.left]; });
      assert.ok(scene <= 0, 'la légende mord sur la scène de ' + scene + ' px'); assert.ok(haut > 0 && bas > 0, 'la légende tient à l’écran'); await p.click('#capBack'); await clean(p, 'légende, téléphone couché');
    }))
  ]);
});
