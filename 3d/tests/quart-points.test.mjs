// « Un quart de tour » sur un petit téléphone (360 × 640) : chaque point d'observation, chaque détail d'objet, chaque épingle vient sous le doigt.
//   node --test 3d/tests/quart-points.test.mjs
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'un-quart-de-tour'; const { C, assert, serve3, launch, phone, create, signal, solved, go, settle, findSpot, spots, state, garder } = await import('./helpers.mjs'); const { ouvrir } = await import('./vues.mjs'); const { torch } = await import('./pilote.mjs');
const X = C.ext; const clock = '2033-12-09T07:00:00'; let S, partie;
before(async () => { S = await serve3(); const b = await launch(); const e = []; const p = await phone(b, S.ep, e, 'départ', { clock }); await ouvrir(p); partie = await garder(p); assert.deepEqual(e, []); await b.close(); });
after(async () => { await S.close(); });
const petit = (nom, f, init = true) => async () => { const b = await launch(); try { const errors = []; const p = await phone(b, S.ep, errors, nom, { w: 360, h: 640, clock, ...(init ? { init: partie } : {}) }); if (init) await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 3); await f(p); assert.deepEqual(errors, []); } finally { await b.close(); } };
// En partant de la vue d'arrivée, jamais plus de neuf gestes d'un point au suivant.
const atteindre = async (p, h, l, avant = async () => {}) => { await go(p, h); await avant(); for (const m of l) { await findSpot(p, m.id); assert.ok(p.gestes <= 9, `${h} : « ${m.id} » demande ${p.gestes} gestes`); } };
const objets = (l) => async (p) => { for (const o of l) await atteindre(p, '#/obj3d/' + o.id, o.marks.filter((m) => m.needs !== 'open')); };

test('« Un quart de tour », petit téléphone : rien n’échappe au doigt', { concurrency: 4 }, async (t) => {
  await Promise.all([
    t.test('Les treize points de la coursive, ceux de l’atelier, toutes les épingles du plan', petit('scènes', async (p) => {
      assert.equal(X.scenes[0].hot.length, 13); for (const id of ['coursive', 'atelier']) await atteindre(p, '#/scene/' + id, X.scenes.find((s) => s.id === id).hot);
      await go(p, '#/map'); await p.waitForTimeout(150); const s = await spots(p); for (const pl of X.map.places.filter((q) => !q.hidden)) assert.ok(s[pl.id], 'épingle à portée de doigt : ' + pl.id);
    })),
    t.test('Le légiste, la réalité augmentée rideau ouvert, les deux premiers objets', petit('légiste', async (p) => {
      await atteindre(p, '#/autopsy/au1', X.autopsy[0].zones);
      await atteindre(p, '#/ar/soir', X.ar[0].hot, async () => { await p.evaluate(() => { const e = document.querySelector('#arx3'); e.value = 0; e.dispatchEvent(new Event('input', { bubbles: true })); }); await settle(p); });
      await objets(X.objects3d.slice(0, 2))(p);
    })),
    t.test('Les cinq autres preuves à prendre en main', petit('objets', async (p) => { assert.equal(X.objects3d.length, 7); await objets(X.objects3d.slice(2))(p); assert.equal((await state(p)).act, 3); })),
    t.test('Dans le noir, sous la coursive : chaque recoin se trouve à la lampe', petit('lampe', async (p) => { await create(p, 1, 'Camille'); await signal([p]); await solved(p, 'acte2'); await signal([p]); await torch(p, 'dessous'); }, false))
  ]);
});
