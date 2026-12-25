// « Le dos tourné » à plusieurs : téléphones reliés par QR code, zones interdites ouvertes par un rôle, lieux ouverts par une énigme.
//   node --test 3d/tests/dos-equipe.test.mjs
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'le-dos-tourne'; const { C, RIGHT, assert, serve3, launch, phone, create, link, signal, solved, solve, go, hash, text, tapEl, yes, state, stats, look, spots, settle, flag } = await import('./helpers.mjs');
const X = C.ext; let S; const browsers = []; before(async () => { S = await serve3(); }); after(async () => { for (const b of browsers) await b.close(); await S.close(); });
const nav = async (o) => { const b = await launch(o); browsers.push(b); return b; };
// Tous les téléphones sont à la même heure, comme dans la vie : la fouille minutée se partage à la seconde près.
const debut = Date.now(); const heure = () => ({ clock: Date.parse('2034-12-01T04:00:00') + Date.now() - debut });
const attend = (p, f, a) => p.waitForFunction(f, a); const lit = async (p, id) => { await go(p, '#/p/' + id); return p.evaluate(() => !!document.querySelector('.paper-wrap')); };
const epingle = (p, id) => p.evaluate((x) => { const e = document.querySelector(`.hs[data-id="${x}"]`); return e ? e.textContent : null; }, id); const vote = async (p) => { await go(p, '#/accuse'); await p.waitForSelector('#af', { state: 'attached' }); await p.evaluate((l) => { for (const [q, v] of Object.entries(l)) document.querySelector(`#af input[name="${q}"][value="${v}"]`).click(); }, RIGHT); };

test('« Le dos tourné » en équipe', { concurrency: 2 }, async (t) => {
  await Promise.all([
    t.test('Deux téléphones, par QR code : le couloir en commun, le balcon de l’enseigne au Chef d’équipe, la passerelle de la verrière pour tous au même instant', async () => {
      const errors = []; const A = await phone(await nav(), S.ep, errors, 'Camille', heure()), B = await phone(await nav(), S.ep, errors, 'Tom', { w: 360, h: 640, ...heure() });
      await create(A, 2, 'Camille', 'A'); await link(A, B, S.ep, 'Tom', 'B'); await signal([A, B]); for (const p of [A, B]) { assert.equal((await state(p)).players, 2); await go(p, '#/hub'); } assert.match((await stats(A)).world, /^desk:A:/); assert.match((await stats(B)).world, /^desk:B:/);
      // Quatorze pièces à l'acte I, sept chacun : ce que l'un lit, l'autre l'attend.
      for (const x of C.pieces.filter((q) => q.act === 1)) { assert.equal(await lit(A, x.id), x.duo === 'A', x.id + ' chez Camille'); assert.equal(await lit(B, x.id), x.duo === 'B', x.id + ' chez Tom'); }
      await go(B, '#/p/A01'); await tapEl(B, '#req'); await go(A, '#/team'); await tapEl(A, '[data-give="A01"]'); await B.waitForSelector('.paper-wrap', { state: 'attached' });
      // Le couloir : un relevé chez l'un se marque chez l'autre, et la graisse trouvée par Tom est aussi sur le bureau de Camille.
      await go(A, '#/scene/couloir'); await go(B, '#/scene/couloir'); await look(A, 'contour'); await B.waitForSelector('.hs.done[data-id="contour"]', { state: 'attached' }); await look(B, 'dos'); await attend(A, () => !!window.NS_APP.G.items.graisse); await A.waitForSelector('.hs.done[data-id="dos"]', { state: 'attached' });
      // Le balcon de l'enseigne : Camille est Chef d'équipe et signe l'entrée. Tom trouve la fenêtre fermée, avec le nom de qui peut l'ouvrir.
      await go(B, '#/map'); assert.match(await epingle(B, 'balcon'), /🔒/); await go(A, '#/map'); assert.doesNotMatch(await epingle(A, 'balcon'), /🔒/); await go(B, '#/place/balcon'); assert.match(await text(B), /Seul le Chef d’équipe peut signer l’entrée/); assert.equal(await B.locator('#moveBtn').count(), 0);
      await go(A, '#/place/balcon'); await tapEl(A, '#moveBtn'); await go(B, '#/map'); await attend(B, () => /C/.test((document.querySelector('.hs[data-id="balcon"] .who3, .hs[data-id="balcon"] .wh') || document.querySelector('.hs[data-id="balcon"]')).textContent.replace(/Balcon/i, '')));
      await tapEl(A, '[data-act="lettres"]'); await attend(B, () => window.NS_APP.hasFlag('enseigne_compte')); await go(B, '#/place/balcon'); await tapEl(B, '#lkOvr'); assert.match(await text(B, '#dlg'), /Chef d’équipe \(Camille\)/); await yes(B); await attend(B, () => !document.querySelector('#lkOvr'));
      // Les portes des actes, puis la passerelle et le bureau des conseillers : fermés pour les deux, ouverts aux deux par la réponse d'un seul.
      await solved(A, 'homme'); await solved(B, 'mot'); await solve(B, 'acte2'); for (const p of [A, B]) await attend(p, () => location.hash === '#/signal'); await signal([A, B]); for (const p of [A, B]) { assert.equal((await state(p)).act, 2); await go(p, '#/place/conseil'); assert.match(await text(p), /🔒/); }
      await go(A, '#/place/verriere'); assert.match(await text(A), /🔒/); await solved(B, 'photo'); await attend(A, () => !/🔒/.test(document.querySelector('#main').textContent)); await solved(A, 'acte3'); for (const p of [A, B]) await attend(p, () => location.hash === '#/signal'); await signal([A, B]);
      await go(B, '#/place/conseil'); assert.match(await text(B), /🔒/); await solved(A, 'pendule'); await attend(B, () => !!document.querySelector('#moveBtn')); assert.equal(await flag(B, 'z:pendule'), true); assert.deepEqual(errors, []);
    }),

    t.test('Quatre enquêteurs, deux en 3D et deux en listes : pièces, secrets, pouvoirs, perquisition commune, accusation', async () => {
      const errors = []; const b1 = await nav(), b2 = await nav({ gl: false }); const noms = ['Ana', 'Bilal', 'Chloé', 'David'], profs = C.profiles.map((q) => q.id); assert.deepEqual(profs, ['terrain', 'scientifique', 'interrogatoire', 'archives']);
      const ps = [await phone(b1, S.ep, errors, 'Ana', heure()), await phone(b1, S.ep, errors, 'Bilal', { w: 360, h: 640, ...heure() }), await phone(b2, S.ep, errors, 'Chloé', heure()), await phone(b2, S.ep, errors, 'David', heure())];
      await create(ps[0], 4, noms[0], profs[0]); for (let i = 1; i < 4; i++) await link(ps[0], ps[i], S.ep, noms[i], profs[i]); for (const p of ps) await attend(p, () => Object.keys(window.NS_APP.G.players).length === 4); await signal(ps); assert.deepEqual(await Promise.all(ps.map((p) => p.evaluate(() => window.NS_APP.ui3.ok))), [true, true, false, false]);
      const l1 = C.pieces.filter((x) => x.act === 1); await Promise.all(ps.map(async (p, i) => { for (const x of l1) assert.equal(await lit(p, x.id), x.profile === profs[i], `${x.id} chez ${noms[i]}`); }));
      const plat = (s) => s.replace(/<[^>]+>|\*\*/g, '').replace(/[\s\u00a0\u202f]+/g, ' ').trim(); await Promise.all(ps.map(async (p, i) => { await go(p, '#/role'); await tapEl(p, `[data-rev="${profs[i]}"]`); const tt = plat(await text(p)); for (const r of X.roles.list) assert.equal(tt.includes(plat(r.secret).slice(0, 40)), r.id === profs[i], `secret « ${r.name} » chez ${noms[i]}`); }));
      // Le légiste répond à l'Expert scientifique ; la zone interdite, au Chef d'équipe : les autres sont prévenus. Ce que Bilal voit au bout du fil, l'équipe le sait.
      const a = X.autopsy[0]; await go(ps[3], '#/autopsy/' + a.id); await tapEl(ps[3], `[data-z="${a.zones[0].id}"]`); await ps[3].waitForSelector('#dlg #yes'); assert.match(await text(ps[3], '#dlg'), /Bilal/); await ps[3].evaluate(() => document.querySelector('#dlg').close()); const zz = a.zones.find((z) => z.item === 'trousseau'); await go(ps[1], '#/autopsy/' + a.id); await look(ps[1], zz.id); for (const p of ps) await attend(p, (i) => !!window.NS_APP.G.items[i], zz.item); await go(ps[2], '#/place/balcon'); assert.match(await text(ps[2]), /🔒/); assert.equal(await ps[2].locator('#moveBtn').count(), 0);
      // Un relevé fait en liste se marque dans la scène en 3D.
      await go(ps[0], '#/scene/couloir'); await go(ps[2], '#/scene/couloir'); await tapEl(ps[2], '[data-zn="camera"]'); await ps[0].waitForSelector('.hs.done[data-id="camera"]', { state: 'attached' });
      await solved(ps[0], 'acte2'); for (const p of ps) await attend(p, () => location.hash === '#/signal'); await signal(ps); await solved(ps[2], 'acte3'); for (const p of ps) await attend(p, () => location.hash === '#/signal'); await signal(ps); for (const p of ps) assert.equal((await state(p)).act, 3);
      // La fouille de la salle des coffres : Ana donne le signal, la même minuterie court sur les quatre téléphones.
      const sc = X.scenes.find((q) => q.timed); await go(ps[0], '#/scene/' + sc.id); await tapEl(ps[0], '[data-fwd="srch"]'); for (const p of ps) await attend(p, (id) => (window.NS_APP.G.windows[id] || []).length === 1, sc.id);
      const fin = await Promise.all(ps.map((p) => p.evaluate((id) => window.NS_APP.G.windows[id][0][1], sc.id))); assert.ok(fin.every((x) => x === fin[0]), 'même fin pour tous'); await go(ps[1], '#/scene/' + sc.id); await go(ps[3], '#/scene/' + sc.id); await tapEl(ps[3], `[data-zn="${sc.hot[0].id}"]`); await ps[1].waitForSelector(`.hs.done[data-id="${sc.hot[0].id}"]`, { state: 'attached' });
      await Promise.all(ps.map(vote)); await attend(ps[0], () => Object.keys(window.NS_APP.G.votes).length === 4 && Object.values(window.NS_APP.G.votes).every((v) => Object.keys(v).length === 7)); await go(ps[0], '#/accuse'); await attend(ps[0], () => document.querySelectorAll('#af .pill.ok').length === 7); await tapEl(ps[0], '#af button.primary'); await yes(ps[0]);
      await Promise.all(ps.map((p) => attend(p, () => !!window.NS_APP.G.final && /Affaire résolue/.test(document.querySelector('#main').textContent)))); assert.deepEqual(errors, []);
    })
  ]); assert.ok(hash && spots && settle);
});
