// La 3D sur différents écrans : petit et grand téléphone, téléphone couché, tablette, ordinateur. Chaque vue doit être nette et légère, chaque point à portée de doigt.
//   node --test 3d/tests/ecrans.test.mjs            NS3D_PHOTOS=dossier : garde une capture de chaque vue
import { test, before, after } from 'node:test';
import { C, assert, serve3, launch, phone, go, findSpot, look, spots, clean, path, state, garder } from './helpers.mjs';
import { VUES, ouvrir, verifie } from './vues.mjs';

const X = C.ext; const shots = (n) => (process.env.NS3D_PHOTOS ? path.join(process.env.NS3D_PHOTOS, n) : null); const clock = '2033-01-22T13:00:00'; let S, partie;
before(async () => { S = await serve3(); const b = await launch(); const e = []; const p = await phone(b, S.ep, e, 'départ', { clock }); await ouvrir(p); partie = await garder(p); assert.deepEqual(e, []); await b.close(); });
after(async () => { await S.close(); });
// Un navigateur par écran : chacun a sa carte graphique (logicielle), ils travaillent côte à côte.
const ecran = (nom, w, h, f) => async () => { const b = await launch(); try { const errors = []; const p = await phone(b, S.ep, errors, nom, { w, h, clock, init: partie }); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 3); await f(p); assert.equal((await state(p)).act, 3); assert.deepEqual(errors, []); } finally { await b.close(); } };
const vues = (nom, filtre, plus) => async (p) => { for (const v of VUES.filter((x) => !filtre || filtre.test(x.nom))) { const m = await verifie(p, v, { shots: shots(nom) }); await clean(p, nom + ' ' + v.nom); if (plus) plus(m, v); } };

test('Chaque écran montre une scène nette, légère, et des points à portée de doigt', { concurrency: 4 }, async (t) => {
  await Promise.all([
    t.test('Petit téléphone (360 × 640) : toutes les vues', ecran('petit', 360, 640, vues('petit'))),
    t.test('Petit téléphone : tous les points d’observation, toutes les épingles', ecran('doigt', 360, 640, async (p) => {
      const lieux = [['#/scene/atelier', X.scenes.find((s) => s.id === 'atelier').hot], ['#/autopsy/au1', X.autopsy[0].zones], ...X.objects3d.map((o) => ['#/obj3d/' + o.id, o.marks.filter((m) => m.needs !== 'open')])];
      for (const [h, l] of lieux) { await go(p, h); for (const m of l) { await findSpot(p, m.id); assert.ok(p.gestes <= 9, `${h} : « ${m.id} » demande ${p.gestes} gestes`); } }
      await go(p, '#/map'); await p.waitForTimeout(150); const s = await spots(p); for (const pl of X.map.places.filter((q) => !q.hidden)) assert.ok(s[pl.id], 'épingle à portée de doigt : ' + pl.id);
    })),
    t.test('Grand téléphone (390 × 844) : toutes les vues', ecran('grand', 390, 844, vues('grand'))),
    t.test('Tablette (820 × 1180)', ecran('tablette', 820, 1180, vues('tablette', /bureau|carte|atelier|mannequin|interrogatoire|tableau/))),
    t.test('Ordinateur (1280 × 800) : le texte passe à côté de la scène', ecran('ordinateur', 1280, 800, vues('ordinateur', /bureau|carte|atelier|reconstitution|interrogatoire|objet-eglise/, (m, v) => { if (!v.call) assert.ok(m.zone[0] >= 1280 * 0.6, v.nom + ' : ' + m.zone); }))),
    t.test('Téléphone couché (844 × 390) : la légende se lit à côté de la scène', ecran('couche', 844, 390, async (p) => {
      await vues('couche', /bureau|atelier|carte|interrogatoire/)(p); await go(p, '#/scene/atelier'); await look(p, 'porte', { stay: true });
      const [bas, haut, scene] = await p.evaluate(() => { const c = document.querySelector('#cap3').getBoundingClientRect(), a = window.NS3D.stage.area(); return [innerHeight - c.bottom, c.top, a.x + a.w - c.left]; });
      assert.ok(scene <= 0, 'la légende mord sur la scène de ' + scene + ' px'); assert.ok(haut > 0 && bas > 0, 'la légende tient à l’écran'); await p.click('#capBack'); await clean(p, 'légende, téléphone couché');
    }))
  ]);
});
