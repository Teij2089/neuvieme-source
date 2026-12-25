// L'écran de choix avec les enquêtes publiées, vu depuis la deuxième : sa couverture, son cadenas, son code, sa partie.
//   node --test 3d/tests/quart-choix.test.mjs
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'un-quart-de-tour'; const { EP, PILOT, T, EPISODES3, assert, fs, path, ROOT, serve3, launch, phone, create, signal, go, look, state, text, clean, settle, finger, tapEl } = await import('./helpers.mjs'); const { mesure } = await import('./vues.mjs');
let S, browser; before(async () => { S = await serve3({ codes: true }); browser = await launch(); }); after(async () => { await browser.close(); await S.close(); });
const code = async (p, c) => { await p.fill('#acc', c); await p.click('#accf button'); }; const cadenas = (p) => p.$$eval('.puces3 [data-i]', (l) => l.map((b) => b.textContent.trim())); const reg = (p) => p.evaluate(() => localStorage.getItem('ns3d-access-v1')); const titre = (p) => text(p, '.ep3 h1');
const ouverts = (...l) => EPISODES3.map((e, i) => (l.includes(i) ? '🔓' : '🔒'));
const visible = (p) => p.evaluate(() => { const r = document.querySelector('.ep3 .cad3').getBoundingClientRect(); return r.width > 8 && r.top >= 0 && r.bottom <= innerHeight; });

test('Le deuxième épisode est à sa place : après le pilote, avec son dossier, sa sauvegarde et son empreinte', () => {
  assert.deepEqual(EPISODES3.slice(0, 2).map((e) => e.slug), ['grandeur-nature', 'un-quart-de-tour']); assert.equal(EP.num, '2'); for (const k of ['num', 'slug', 'title', 'storage', 'cover', 'accessHash']) assert.notEqual(EP[k], PILOT[k], k);
  // Le jeu d'origine ne connaît ni l'un ni l'autre : une enquête en 3D ne figure pas dans ses registres.
  for (const f of ['episodes.json', 'access.json']) { const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); assert.ok(!t.includes(EP.slug) && !t.includes(EP.accessHash), f); }
});

test('Les cadenas côte à côte : chaque code n’ouvre que son enquête, le code maître les ouvre toutes', async () => {
  const errors = []; const p = await phone(browser, S.app, errors, 'petit téléphone', { open: false, w: 360, h: 640 }); await p.waitForSelector('#acc'); await settle(p); assert.deepEqual(await cadenas(p), ouverts()); assert.match(await titre(p), /Grandeur nature/); assert.ok(await visible(p)); const m = await mesure(p); assert.ok(m && m.tris <= 160000 && m.calls <= 175 && m.contraste >= 14, JSON.stringify(m));
  // La plateforme dépasse à droite, sur l'étagère : on la touche du doigt, et voici son nom, son résumé, son cadenas.
  const [x, y] = await p.evaluate((n) => { const g = window.NS3D.stage; return g.toScreen([(1 - (n - 1) / 2) * g.world.gap - 0.16, 0.05, 0]); }, EPISODES3.length); assert.ok(x < 350, 'la voisine dépasse du bord de l’écran : ' + x); await (await finger(p)).tap(x, y); await p.waitForFunction(() => window.NS3D_CHOIX.cur === 1); await settle(p); assert.match(await titre(p), /🔒 Un quart de tour/); assert.ok((await text(p, '.ep3')).includes(EP.subtitle)); assert.ok(await visible(p), 'le cadenas se voit sans faire défiler'); await clean(p, 'écran de choix');
  await code(p, T.ep); await p.waitForSelector('#ouvrir'); assert.match(await titre(p), /Grandeur nature/, 'le code du pilote ouvre le pilote, et lui seul'); assert.deepEqual(await cadenas(p), ouverts(0)); assert.equal(await reg(p), '{"1":1}');
  await tapEl(p, '.puces3 [data-i="1"]'); await p.waitForSelector('#acc'); await code(p, 'FAUX-1234'); await p.waitForFunction(() => /ne marche pas/.test(document.querySelector('#accmsg').textContent)); await code(p, T.two); await p.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(p), ouverts(0, 1)); assert.equal(await reg(p), '{"1":1,"2":1}'); await p.click('#ouvrir'); await p.waitForSelector('a[href="#/setup"]'); assert.ok(p.url().includes(`/3d/${EP.slug}/`));
  // Sur un autre téléphone : le deuxième code seul, puis le code maître seul.
  const q = await phone(browser, S.app, errors, 'deuxième seul', { open: false, w: 1280, h: 800 }); await q.waitForSelector('#acc'); await code(q, T.two); await q.waitForSelector('#ouvrir'); assert.match(await titre(q), /Un quart de tour/); assert.deepEqual(await cadenas(q), ouverts(1)); await settle(q); await clean(q, 'écran de choix, ordinateur'); await q.goto(S.app + PILOT.slug + '/'); await q.waitForSelector('#acc');
  const r = await phone(browser, S.app, errors, 'code maître', { open: false }); await r.waitForSelector('#acc'); await code(r, T.master); await r.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(r), ouverts(...EPISODES3.keys())); assert.equal(await reg(r), '{"all":1}'); for (const e of EPISODES3) { await r.goto(S.app + e.slug + '/'); await r.waitForSelector('a[href="#/setup"]'); }
  assert.deepEqual(errors, []);
});

test('Sans son code, la plateforme ne dit rien ; avec celui du pilote, elle indique la bonne porte', async () => {
  const errors = []; const p = await phone(browser, S.ep + '#/p/A01', errors, 'sans code', { open: false }); await p.waitForSelector('#acc'); assert.match(await text(p), /🔒/); assert.doesNotMatch(await text(p), /Kermarec|plaque 17/); await code(p, T.ep); await p.waitForSelector('#accmsg a'); assert.match(await text(p, '#accmsg'), /débloque une autre enquête : Grandeur nature/);
  await p.goto(S.ep); await p.waitForSelector('#acc'); await code(p, T.two); await p.waitForSelector('a[href="#/setup"]'); assert.deepEqual(errors, []);
});

test('Deux parties côte à côte : l’une ne touche jamais à l’autre, et l’écran de choix rouvre celle qui est en cours', async () => {
  const errors = []; const p = await phone(browser, S.ep, errors, 'Camille', {}); await create(p, 1, 'Camille'); await signal([p]); await go(p, '#/scene/coursive'); await look(p, 'capteur'); const partie = await p.evaluate((k) => localStorage.getItem(k), EP.storage + '-game-v1'); assert.ok(partie);
  await p.goto(S.app + PILOT.slug + '/'); await p.waitForSelector('a[href="#/setup"]'); assert.equal((await state(p)).act, 0, 'le pilote est neuf'); assert.equal(await p.evaluate((k) => localStorage.getItem(k), EP.storage + '-game-v1'), partie);
  await p.goto(S.app); await p.waitForSelector('#ouvrir'); assert.match(await titre(p), /Un quart de tour/); assert.match(await text(p, '#ouvrir'), /Reprendre l’enquête/); await p.click('#ouvrir'); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1); assert.ok(await p.evaluate(() => window.NS_APP.G.finds.coursive.capteur)); assert.deepEqual(errors, []);
});
