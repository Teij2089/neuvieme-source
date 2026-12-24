// L'équipe : deux à quatre téléphones reliés par QR code, chacun son bureau et ses pièces, une seule enquête.
//   node --test 3d/tests/equipe.test.mjs
import { test, before, after } from 'node:test';
import { C, RIGHT, assert, serve3, launch, phone, create, link, signal, solved, solve, go, hash, text, tapEl, yes, state, stats, look, findSpot, finger, spots, settle, emit, flag, ans } from './helpers.mjs';
import { startBroker } from '../../tests/broker.mjs';

const X = C.ext; const R = X.roles; let S; const browsers = []; before(async () => { S = await serve3(); }); after(async () => { for (const b of browsers) await b.close(); await S.close(); });
const nav = async (o) => { const b = await launch(o); browsers.push(b); return b; };
const listes = (id) => ({ 'ns3d-gn-dev-v1': JSON.stringify({ id, name: '', q3: 'off' }) }); // un téléphone réglé sur « Sans 3D »
const attend = (p, f, a) => p.waitForFunction(f, a); const lit = async (p, id) => { await go(p, '#/p/' + id); return p.evaluate(() => !!document.querySelector('.paper-wrap')); };
const vote = async (p) => { await go(p, '#/accuse'); await p.waitForSelector('#af', { state: 'attached' }); await p.evaluate((l) => { for (const [q, v] of Object.entries(l)) document.querySelector(`#af input[name="${q}"][value="${v}"]`).click(); }, RIGHT); };

test('En équipe', { concurrency: 3 }, async (t) => {
  await Promise.all([
    t.test('Deux téléphones reliés par QR code : chacun son bureau en 3D, une seule enquête', async () => {
      const errors = []; const A = await phone(await nav(), S.ep, errors, 'Camille'), B = await phone(await nav(), S.ep, errors, 'Tom', { w: 360, h: 640 });
      await create(A, 2, 'Camille', 'A'); await link(A, B, S.ep, 'Tom', 'B'); for (const p of [A, B]) assert.equal((await state(p)).players, 2); await signal([A, B]); for (const p of [A, B]) await go(p, '#/hub');
      assert.match((await stats(A)).world, /^desk:A:/); assert.match((await stats(B)).world, /^desk:B:/); const pile = (p) => p.evaluate(() => document.querySelector('.hs[data-id="pieces"]').textContent); const a1 = C.pieces.filter((x) => x.act === 1 && x.duo === 'A').map((x) => x.id), b1 = C.pieces.filter((x) => x.act === 1 && x.duo === 'B').map((x) => x.id); assert.match(await pile(A), new RegExp('0/' + a1.length)); assert.match(await pile(B), new RegExp('0/' + b1.length));
      // Une pièce de l'autre : on la demande, elle arrive sur le bureau de l'autre comme une demande à honorer.
      assert.equal(await lit(A, a1[0]), true); assert.equal(await lit(B, a1[0]), false); assert.match(await text(B), /Camille/); await tapEl(B, '#req'); await go(A, '#/hub'); await A.waitForSelector('.hs[data-id="team"] .hot, .hs[data-id="team"] .chip3.hot'); await settle(A); const [x, y] = (await spots(A)).team; await (await finger(A)).tap(x, y); await attend(A, () => location.hash === '#/team'); await tapEl(A, `[data-give="${a1[0]}"]`); await B.waitForSelector('.paper-wrap', { state: 'attached' });
      await go(A, '#/p/' + a1[1]); await tapEl(A, '#show'); await yes(A); await go(B, '#/p/' + a1[1]); await B.waitForSelector('.paper-wrap', { state: 'attached' });
      // La scène de crime est commune : ce que l'un relève est marché vu chez l'autre, sans qu'il quitte la scène des yeux.
      await go(B, '#/scene/atelier'); await look(A, 'pieds').catch(async () => { await go(A, '#/scene/atelier'); return look(A, 'pieds'); }); await B.waitForSelector('.hs.done[data-id="pieds"]', { state: 'attached' }); await go(A, '#/scene/atelier'); await look(B, 'balai'); await attend(A, (i) => !!window.NS_APP.G.items[i], X.scenes[0].hot.find((h) => h.id === 'balai').item);
      // L'interrogatoire, au téléphone de service : l'autre suit la conversation.
      const sid = Object.keys(C.interrogations)[0]; await go(B, '#/i/' + sid); await go(A, '#/i/' + sid); assert.equal(await A.evaluate(() => document.body.classList.contains('vphone')), true, 'l’interrogatoire passe par le téléphone de service'); await tapEl(A, '[data-q]'); await B.waitForSelector('.bubble.them', { state: 'attached' });
      // Le tableau de liège : une fiche déplacée du doigt chez l'un bouge chez l'autre.
      await go(A, '#/board'); await go(B, '#/board'); const s1 = C.suspects[0].id; const [cx, cy] = await A.evaluate((id) => { const s = window.NS3D.stage, g = s.world.M[id]; return s.toScreen([g.position.x, g.position.y - 0.07, 0.01]); }, s1); const f = await finger(A); await f.drag(cx, cy, 60, 90); await attend(B, (id) => !!window.NS_APP.G.board.pos[id], s1); assert.deepEqual(await B.evaluate((id) => window.NS_APP.G.board.pos[id], s1), await A.evaluate((id) => window.NS_APP.G.board.pos[id], s1)); await settle(B); const mur = (p) => p.evaluate((id) => { const g = window.NS3D.stage.world.M[id]; return [g.position.x.toFixed(2), g.position.y.toFixed(2)]; }, s1); assert.deepEqual(await mur(B), await mur(A), 'la fiche est au même endroit sur les deux tableaux');
      // La carte montre où est l'autre ; le fil de l'équipe transmet les messages.
      const pl = X.map.places.find((q) => !q.hidden && !q.lock && (q.act || 1) === 1); await go(A, '#/place/' + pl.id); await tapEl(A, '#moveBtn'); await go(B, '#/map'); await attend(B, (id) => { const h = document.querySelector(`.hs[data-id="${id}"]`); return !!h && /C/.test((h.querySelector('.who3, .wh, b, small') || h).textContent); }, pl.id);
      await go(B, '#/team'); await B.evaluate(() => { document.querySelector('#msg').value = 'Regarde sous la table !'; }); await tapEl(B, '#chatf button'); await go(A, '#/team'); await attend(A, () => /Regarde sous la table/.test(document.querySelector('#main').textContent));
      // Chacun résout, l'enveloppe s'ouvre chez les deux en même temps.
      const Z = C.puzzles.filter((z) => z.act === 1); for (const [i, z] of Z.filter((q) => !q.gate).entries()) await solved(i % 2 ? A : B, z.id); await go(B, '#/hub'); await solve(A, Z.find((z) => z.gate).id); await attend(B, () => location.hash === '#/signal'); await signal([A, B]); assert.equal((await state(B)).act, 2); assert.equal((await state(A)).act, 2); assert.deepEqual(errors, []);
    }),

    t.test('Quatre enquêteurs, deux en 3D et deux en listes : pièces et rôles répartis, pouvoirs, accusation commune', async () => {
      const errors = []; const b1 = await nav(), b2 = await nav({ gl: false }); const noms = ['Ana', 'Bilal', 'Chloé', 'David'], profs = C.profiles.map((q) => q.id); const ps = [await phone(b1, S.ep, errors, 'Ana'), await phone(b1, S.ep, errors, 'Bilal', { w: 360, h: 640 }), await phone(b2, S.ep, errors, 'Chloé', { init: listes('chloe1') }), await phone(b2, S.ep, errors, 'David', { init: listes('david1') })];
      await create(ps[0], 4, noms[0], profs[0]); for (let i = 1; i < 4; i++) await link(ps[0], ps[i], S.ep, noms[i], profs[i]); for (const p of ps) await attend(p, () => Object.keys(window.NS_APP.G.players).length === 4); await signal(ps); assert.deepEqual(await Promise.all(ps.map((p) => p.evaluate(() => document.body.classList.contains('no3d')))), [false, false, true, true]);
      // Chaque pièce est chez une personne, et une seule ; ensemble, ils ont tout.
      const l1 = C.pieces.filter((x) => x.act === 1); await Promise.all(ps.map(async (p, i) => { for (const x of l1) assert.equal(await lit(p, x.id), x.profile === profs[i], `${x.id} chez ${noms[i]}`); }));
      // Chaque rôle a son secret, que les autres ne voient pas.
      const plat = (s) => s.replace(/<[^>]+>|\*\*/g, '').replace(/[\s\u00a0\u202f]+/g, ' ').trim(); await Promise.all(ps.map(async (p, i) => { await go(p, '#/role'); await tapEl(p, `[data-rev="${profs[i]}"]`); const tt = plat(await text(p)); for (const r of R.list) assert.equal(tt.includes(plat(r.secret).slice(0, 40)), r.id === profs[i], `secret « ${r.name} » chez ${noms[i]}`); }));
      // Un pouvoir appartient à un rôle : un autre peut agir à sa place, mais on le prévient.
      const a = X.autopsy[0]; await go(ps[3], '#/autopsy/' + a.id); await tapEl(ps[3], `[data-z="${a.zones[0].id}"]`); await ps[3].waitForSelector('#dlg #yes'); assert.match(await text(ps[3], '#dlg'), /Bilal/, 'le rôle est celui de Bilal'); await ps[3].evaluate(() => document.querySelector('#dlg').close());
      // Le détenteur est absent : on peut lire sa pièce sans attendre.
      const autre = l1.find((x) => x.profile === profs[2]).id; await go(ps[1], '#/p/' + autre); await tapEl(ps[1], '#ovr'); await yes(ps[1]); await ps[1].waitForSelector('.paper-wrap', { state: 'attached' });
      // Un relevé fait en liste apparaît dans la scène en 3D des autres.
      await go(ps[0], '#/scene/atelier'); await go(ps[2], '#/scene/atelier'); await tapEl(ps[2], '[data-zn="presse"]'); await ps[0].waitForSelector('.hs.done[data-id="presse"]', { state: 'attached' });
      await solved(ps[0], 'acte2'); for (const p of ps) await attend(p, () => location.hash === '#/signal'); await signal(ps); await solved(ps[1], 'photo'); await solved(ps[2], 'acte3'); for (const p of ps) await attend(p, () => location.hash === '#/signal'); await signal(ps); for (const p of ps) assert.equal((await state(p)).act, 3);
      // Tout le monde vote, un seul porte l'accusation, chacun lit le verdict.
      await Promise.all(ps.map(vote)); await attend(ps[0], () => Object.keys(window.NS_APP.G.votes).length === 4 && Object.values(window.NS_APP.G.votes).every((v) => Object.keys(v).length === 7)); await go(ps[0], '#/accuse'); await attend(ps[0], () => document.querySelectorAll('#af .pill.ok').length === 7); await tapEl(ps[0], '#af button.primary'); await yes(ps[0]);
      await Promise.all(ps.map((p) => attend(p, () => !!window.NS_APP.G.final && /Affaire résolue/.test(document.querySelector('#main').textContent)))); assert.deepEqual(errors, []);
    }),

    t.test('Coupure en pleine scène : un bandeau prévient, la scène se décale, tout se rattrape au retour, même après un rechargement ; un troisième joueur suit par relais', async () => {
      const broker = await startBroker(8947); try {
        const errors = [], b = await nav(), o = { rdv: true, init: { 'ns-rdv-urls': JSON.stringify([broker.url]) } }; const A = await phone(b, S.ep, errors, 'Lina', o), B = await phone(b, S.ep, errors, 'Tom', { ...o, w: 360, h: 640 }), D = await phone(b, S.ep, errors, 'Zoé', { init: { ...o.init, ...listes('zoe123') }, rdv: true });
        await create(A, 3, 'Lina', 'terrain'); await link(A, B, S.ep, 'Tom', 'scientifique'); await link(B, D, S.ep, 'Zoé', 'interrogatoire'); for (const p of [A, B, D]) await attend(p, () => Object.keys(window.NS_APP.G.players).length === 3); await signal([A, B, D]);
        const l1 = C.pieces.filter((x) => x.act === 1); await Promise.all([[A, 'terrain'], [B, 'scientifique'], [D, 'interrogatoire']].map(async ([p, r]) => { for (const x of l1) assert.equal(await lit(p, x.id), (x.trio || x.profile) === r, `${x.id} à trois : ${r}`); }));
        await attend(A, () => window.NS_APP.Link.rdvUp); await go(B, '#/scene/atelier'); const haut = () => B.evaluate(() => window.NS3D.stage.area().y); const y0 = await haut();
        for (const p of [A, D]) await p.evaluate(() => { window.NS_APP.Link.holdUntil = Date.now() + 5000; }); await B.evaluate(() => { window.NS_APP.Link.holdUntil = Date.now() + 5000; for (const q of window.NS_APP.Net.peers.values()) q.pc.close(); }); await attend(B, () => !document.querySelector('#netbar').hidden); assert.match(await text(B, '#netbar'), /Reconnexion/); assert.match(await text(B, '#netbar'), /rien n’est perdu/);
        await settle(B); await B.waitForTimeout(200); const y1 = await haut(); const nb = await B.evaluate(() => { const r = document.querySelector('#netbar').getBoundingClientRect(); return [r.bottom, r.height]; }); assert.ok(y1 >= nb[0] - 1 && y1 > y0 + 8, `la scène passe sous le bandeau : ${y0}, ${y1}, ${nb}`); await look(B, 'lampe'); assert.equal(await flag(B, 'x:rien'), false);
        await solved(A, C.puzzles[0].id); await attend(B, (z) => !!window.NS_APP.G.solved[z], C.puzzles[0].id); await attend(D, (z) => !!window.NS_APP.G.solved[z], C.puzzles[0].id); await attend(A, () => !!(window.NS_APP.G.finds.atelier || {}).lampe); await attend(B, () => document.querySelector('#netbar').hidden); await B.waitForTimeout(150); assert.equal(await haut(), y0, 'le bandeau parti, la scène reprend sa place');
        await B.reload(); await attend(B, () => window.NS_APP && window.NS_APP.Net.connectedCount() > 0); await settle(B); assert.equal((await state(B)).act, 1); assert.equal(await hash(B), '#/scene/atelier', 'on retrouve la scène où on l’a laissée'); assert.ok(await findSpot(B, 'marche')); await emit(A, 'find', { sc: 'atelier', h: 'marche' }); await B.waitForSelector('.hs.done[data-id="marche"]', { state: 'attached' }); assert.deepEqual(errors, []); assert.ok(ans(C.puzzles[0].id));
      } finally { await broker.close(); }
    })
  ]);
});
