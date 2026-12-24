// La main et la scène : les gestes répondent, rien n'est dessiné pour rien, la finesse s'adapte au téléphone, la mémoire ne gonfle pas.
//   node --test 3d/tests/gestes.test.mjs
import { test, before, after } from 'node:test';
import { C, assert, serve3, launch, phone, create, signal, solved, go, hash, finger, findSpot, settle, stats, spots, state, garder, tapEl, text } from './helpers.mjs';
import { torch } from './pilote.mjs';
import { ouvrir } from './vues.mjs';

const X = C.ext; const clock = '2033-01-22T13:00:00'; let S, partie;
before(async () => { S = await serve3(); const b = await launch(); const e = []; const p = await phone(b, S.ep, e, 'départ', { clock }); await ouvrir(p); partie = await garder(p); assert.deepEqual(e, []); await b.close(); });
after(async () => { await S.close(); });
const seul = (nom, o, f) => async () => { const b = await launch(); try { const errors = []; const p = await phone(b, S.ep, errors, nom, { clock, init: partie, ...o }); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 3); await f(p); assert.deepEqual(errors, []); } finally { await b.close(); } };
const rig = async (p) => (await stats(p)).rig; const images = async (p) => (await stats(p)).frames; const milieu = (p) => p.evaluate(() => { const a = window.NS3D.stage.area(); return [a.x + a.w / 2, a.y + a.h / 2]; });
// Empreinte grossière de l'image : 24 × 32 clartés.
const image = (p) => p.evaluate(() => { const s = window.NS3D.stage, A = s.area(); const cv = document.createElement('canvas'); s.copyTo(cv); const k = cv.width / s.w; const c = document.createElement('canvas'); c.width = 24; c.height = 32; const x = c.getContext('2d'); x.drawImage(cv, A.x * k, A.y * k, A.w * k, A.h * k, 0, 0, 24, 32); const d = x.getImageData(0, 0, 24, 32).data; return Array.from({ length: 768 }, (_, i) => Math.round((d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3)); });
const ecart = (a, b) => a.reduce((t, x, i) => t + Math.abs(x - b[i]), 0) / a.length;

test('La scène répond au doigt et reste fluide', { concurrency: 4 }, async (t) => {
  await Promise.all([
    t.test('Tourner, zoomer, revenir : un doigt, deux doigts, deux petits coups', seul('gestes', {}, async (p) => {
      const f = await finger(p); await go(p, '#/scene/atelier'); const [x, y] = await milieu(p); const r0 = await rig(p), i0 = await image(p);
      await f.drag(x + 60, y, -120, 0); await settle(p); const r1 = await rig(p); assert.ok(r1.yaw > r0.yaw + 15, 'glisser vers la gauche fait tourner'); assert.ok(Math.abs(r1.pitch - r0.pitch) < 1 && Math.abs(r1.dist - r0.dist) < 0.01, 'tourner ne zoome pas'); assert.ok(ecart(i0, await image(p)) > 6, 'l’image a vraiment changé');
      await f.drag(x, y - 60, 0, 120); await settle(p); const r2 = await rig(p); assert.ok(r2.pitch > r1.pitch + 8, 'glisser vers le bas fait monter le regard'); await f.drag(x, y - 200, 0, 420); await f.drag(x, y - 200, 0, 420); await settle(p); const L = await p.evaluate(() => window.NS3D.stage.lim); assert.ok((await rig(p)).pitch <= L.pitch[1] + 0.01, 'le regard s’arrête au plafond');
      // Le doigt arrêté arrête la scène : le geste rend exactement ce qu'il a donné.
      const a = await rig(p); await f.down(x, y); await f.move(x + 20, y); await f.move(x + 80, y); await p.waitForTimeout(120); const b = await rig(p); await f.move(x, y); await p.waitForTimeout(120); const c = await rig(p); await f.up(); assert.ok(Math.abs(b.yaw - a.yaw) > 8); assert.ok(Math.abs(c.yaw - a.yaw) < 2.5, 'retour du doigt, retour de la scène : ' + (c.yaw - a.yaw)); await p.waitForTimeout(200); assert.ok(Math.abs((await rig(p)).yaw - c.yaw) < 0.01);
      // Deux doigts : on s'approche de l'endroit montré, jusqu'à la butée ; la page, elle, ne bouge ni ne grossit.
      await p.evaluate(() => { const s = window.NS3D.stage; s.view(s.world.view, 0); }); await settle(p); const vise = await p.evaluate(() => { const s = window.NS3D.stage, a = s.area(); const h = s.cast(a.x + a.w * 0.68, a.y + a.h * 0.58)[0]; return { p: h.point.toArray(), x: a.x + a.w * 0.68, y: a.y + a.h * 0.58 }; });
      const d0 = (await rig(p)).dist; await f.pinch(vise.x, vise.y, 60, 120, 6); await settle(p); const z = await rig(p); assert.ok(z.dist < d0 * 0.62, 'écarter les doigts approche'); const at = await p.evaluate((q) => window.NS3D.stage.toScreen(q), vise.p); assert.ok(Math.hypot(at[0] - vise.x, at[1] - vise.y) < 70, 'l’endroit visé reste sous les doigts : ' + at.map(Math.round));
      for (let i = 0; i < 6; i++) await f.pinch(x, y, 50, 230, 3); assert.ok((await rig(p)).dist >= L.dist[0] - 0.001, 'butée de près'); for (let i = 0; i < 9; i++) await f.pinch(x, y, 230, 50, 3); assert.ok((await rig(p)).dist <= L.dist[1] + 0.001, 'butée de loin');
      assert.deepEqual(await p.evaluate(() => [Math.round(visualViewport.scale * 100), scrollX, scrollY, document.querySelector('#main').scrollTop]), [100, 0, 0, 0], 'la page reste en place');
      await f.drag(x + 60, y, -90, 30); await p.evaluate(([a1, b1]) => { document.querySelector('#stage3').dispatchEvent(new MouseEvent('dblclick', { clientX: a1, clientY: b1, bubbles: true })); }, [x, y]); await settle(p); const r9 = await rig(p); assert.ok(Math.abs(r9.dist - r0.dist) < 0.02 && Math.abs(r9.pitch - r0.pitch) < 0.5, 'deux petits coups : retour au point de départ'); assert.ok(ecart(i0, await image(p)) < 4, 'même image qu’au début');
      // Un glissement qui part d'un point fait tourner ; un simple toucher ouvre le point.
      const pt = await findSpot(p, 'marche'); const u = await rig(p); await f.drag(pt[0], pt[1], 90, 0); await settle(p); assert.ok(Math.abs((await rig(p)).yaw - u.yaw) > 8, 'le point ne retient pas le doigt'); assert.equal((await stats(p)).focus, null);
      const q = await findSpot(p, 'marche'); await f.tap(q[0], q[1]); await p.waitForFunction(() => window.NS3D.stage.focusId === 'marche'); await settle(p); assert.ok((await rig(p)).dist < d0 * 0.6, 'on s’est approché'); assert.match(await text(p, '#cap3'), /escabeau/i); await p.click('#capBack'); await settle(p); assert.equal((await stats(p)).focus, null);
    })),
    t.test('Dans le noir, sur petit téléphone : chaque recoin se trouve à la lampe ; un doigt gardé sur un point relevé y amène la lumière', async () => {
      const b = await launch(); try {
        const errors = []; const p = await phone(b, S.ep, errors, 'lampe', { clock, w: 360, h: 640 }); await create(p, 1, 'Camille'); await signal([p]); await solved(p, 'acte2'); await signal([p]); await torch(p, 'dessous');
        const f = await finger(p); const ecart2 = (id) => p.evaluate((k) => { const s = window.NS3D.stage, c = s.cam.position, V = window.NS3D.THREE.Vector3; return new V(...s.world.anchors[k].p).sub(c).angleTo(s.world.aim.clone().sub(c)); }, id);
        const l = Object.entries(await spots(p)); const loin = []; for (const [id, at] of l) if (await ecart2(id) > 0.25) loin.push([id, at]); assert.ok(loin.length, 'un point relevé, hors de la lumière'); const [id, at] = loin[0];
        const e0 = await ecart2(id); await f.down(at[0], at[1]); await p.waitForTimeout(700); await f.up(); await settle(p); assert.ok(await ecart2(id) < e0 - 0.1, 'la lumière vient sous le doigt'); assert.equal((await stats(p)).focus, null, 'garder n’est pas toucher');
        const [x, y] = await findSpot(p, id); await f.tap(x, y); await p.waitForFunction((k) => window.NS3D.stage.focusId === k, id); await p.click('#capBack'); await settle(p); assert.deepEqual(errors, []);
      } finally { await b.close(); }
    }),
    t.test('Chaque objet du bureau ouvre son écran, au toucher de l’objet lui-même', seul('bureau', {}, async (p) => {
      const vers = { board: /^#\/board/, suspects: /^#\/suspects/, pieces: /^#\/pieces/, phone: /^#\/phone/, puzzles: /^#\/puzzles/, gate: /^#\/accuse/, items: /^#\/items/, map: /^#\/map/, news: /^#\/news\/3/, role: /^#\/role/, clock: 'volet', tools: 'volet' }; const f = await finger(p); await go(p, '#/hub'); const l = Object.keys(await spots(p)); for (const id of Object.keys(vers)) assert.ok(l.includes(id), 'étiquette à portée de doigt : ' + id);
      for (const [id, ou] of Object.entries(vers)) for (const geste of ['objet', 'étiquette']) {
        await go(p, '#/hub'); await p.evaluate(() => { const s = document.querySelector('#sheet3.open'); if (s) document.querySelector('#grip3').click(); }); await p.waitForTimeout(40);
        if (geste === 'étiquette') { const [x, y] = (await spots(p))[id]; await f.tap(x, y); } else assert.equal(await p.evaluate((k) => { const s = window.NS3D.stage, w = s.world, a = w.anchors[k]; const [x, y] = s.toScreen(a ? a.p : w.points[k]); let id = null; const o = s.onPick; s.onPick = (i, h, u, v) => { id = i; return o(i, h, u, v); }; s.tap(x, y); s.onPick = o; return id; }, id), id, 'objet touché');
        if (ou === 'volet') await p.waitForSelector('#sheet3.open'); else await p.waitForFunction((r) => new RegExp(r).test(location.hash), ou.source); assert.ok(id);
      }
    })),
    t.test('Au repos, rien n’est dessiné ; l’ambiance s’éteint après une minute ; les écrans de texte endorment la scène', seul('repos', { calm: false, w: 360, h: 640 }, async (p) => {
      await go(p, '#/scene/atelier'); await p.waitForFunction(() => window.NS3D.stage.idle || window.NS3D.stage.count > 4, null, { timeout: 30000 });
      // Un doigt qui s'envole laisse la scène courir un instant, puis s'arrêter d'elle-même.
      const elan = await p.evaluate(async () => { const s = window.NS3D.stage, c = s.canvas, a = s.area(); const e = (t, x) => c.dispatchEvent(new PointerEvent(t, { pointerId: 7, clientX: x, clientY: a.y + a.h / 2, bubbles: true })); const y0 = s.rig.yaw; e('pointerdown', 250); for (const x of [236, 220, 202, 184]) e('pointermove', x); e('pointerup', 184); const y1 = s.rig.yaw; await new Promise((r) => { const n = () => (Math.abs(s.rig.vy) + Math.abs(s.rig.vp) > 0.02 ? setTimeout(n, 30) : r()); n(); }); return [y1 - y0, s.rig.yaw - y1]; }); assert.ok(elan[0] > 3 && elan[1] > 1, 'élan : ' + elan);
      const n0 = await images(p); await p.waitForTimeout(1500); const n1 = await images(p); assert.ok(n1 > n0, 'l’ambiance vit'); assert.ok(n1 - n0 <= 40, 'jamais plus de 24 images par seconde pour l’ambiance : ' + (n1 - n0));
      await p.clock.fastForward(61000); await p.waitForTimeout(900); const n2 = await images(p); await p.waitForTimeout(900); assert.equal(await images(p), n2, 'une minute sans toucher l’écran : plus aucune image'); const [x, y] = await milieu(p); const f = await finger(p); await f.drag(x, y, 40, 0); await p.waitForTimeout(300); assert.ok((await images(p)) > n2, 'un doigt la réveille');
      await go(p, '#/p/A01'); await p.waitForTimeout(300); assert.equal((await stats(p)).asleep, true, 'on lit : la carte graphique dort'); const n3 = await images(p); await p.waitForTimeout(500); assert.equal(await images(p), n3);
    })),
    t.test('Un téléphone trop lent dessine moins fin, sans que rien d’autre change ; la mémoire ne gonfle pas ; une carte graphique perdue revient', seul('lent', { dpr: 3, w: 360, h: 640 }, async (p) => {
      assert.equal((await stats(p)).ratio, 2, 'jamais plus de deux points par pixel, même sur un écran très fin'); await go(p, '#/scene/atelier');
      const paliers = await p.evaluate(() => { const s = window.NS3D.stage, out = []; const lent = (ms) => { for (let i = 0; i < 14; i++) s.adapt(ms); out.push(Math.round(s.ratio * 100) / 100); }; lent(16); lent(45); lent(45); lent(45); lent(45); lent(90); lent(90); return out; }); assert.equal(paliers[0], 2, 'un téléphone rapide garde toute la finesse'); assert.ok(paliers[1] < 2 && paliers[4] === 1, 'palier par palier : ' + paliers); assert.equal(paliers.at(-1), 0.7);
      const net = await p.evaluate(() => { const s = window.NS3D.stage; s.setQuality('high'); s.render(); const a = s.canvas.width; s.setQuality('low'); s.render(); return [a, s.canvas.width]; }); assert.deepEqual(net, [720, 360]); assert.ok(Object.keys(await spots(p)).length >= 4, 'les points restent à leur place');
      const tour = async () => { for (const h of ['#/hub', '#/scene/atelier', '#/map', '#/reco', '#/suspects', '#/autopsy/au1', '#/obj3d/eglise', '#/obj3d/maison7', '#/ar/nuit', '#/scene/mairie', '#/i/aime', '#/board', '#/pieces', '#/hub']) await go(p, h); return p.evaluate(() => { const s = window.NS3D.stage; return { ...s.renderer.info.memory, decors: s.cache.size, programmes: s.renderer.info.programs.length }; }); };
      const m1 = await tour(), m2 = await tour(), m3 = await tour(); assert.ok(m2.decors <= 4 && m3.decors <= 4, 'quatre décors au plus en mémoire'); assert.ok(m3.geometries <= m2.geometries * 1.05 + 5, `géométries : ${m1.geometries}, ${m2.geometries}, ${m3.geometries}`); assert.ok(m3.textures <= m2.textures + 3, `textures : ${m1.textures}, ${m2.textures}, ${m3.textures}`); assert.ok(m3.programmes <= m2.programmes + 2, 'programmes');
      await go(p, '#/scene/atelier'); const i0 = await image(p); await p.evaluate(async () => { const s = window.NS3D.stage; const x = window.__perte = s.renderer.getContext().getExtension('WEBGL_lose_context'); x.loseContext(); await new Promise((r) => setTimeout(r, 200)); }); assert.equal(await p.evaluate(() => !!window.NS3D.stage.lost), true); await tapEl(p, '#grip3'); assert.match(await text(p, '#sbody3'), /Blanche/, 'le texte reste lisible pendant la panne'); await tapEl(p, '#grip3');
      await p.evaluate(async () => { window.__perte.restoreContext(); await new Promise((r) => setTimeout(r, 400)); }); await settle(p); assert.equal(await p.evaluate(() => !!window.NS3D.stage.lost), false); const d = ecart(i0, await image(p)); assert.ok(d < 5, 'la scène revient, éclairée comme avant : ' + d);
    }))
  ]); assert.ok(X && hash && state);
});
