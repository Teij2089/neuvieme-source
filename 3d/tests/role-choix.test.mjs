// L'écran de choix avec quatre enquêtes, vu depuis la quatrième : sa boule de verre, son cadenas, son code, sa partie.
//   node --test 3d/tests/role-choix.test.mjs
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'a-tour-de-role'; const { EP, T, EPISODES3, assert, fs, path, ROOT, serve3, launch, phone, create, signal, go, look, state, text, clean, settle, finger, tapEl } = await import('./helpers.mjs'); const { mesure } = await import('./vues.mjs');
let S, browser; before(async () => { S = await serve3({ codes: true }); browser = await launch(); }); after(async () => { await browser.close(); await S.close(); });
const I = EPISODES3.findIndex((e) => e.slug === EP.slug), autres = EPISODES3.filter((e) => e !== EPISODES3[I]);
const code = async (p, c) => { await p.fill('#acc', c); await p.click('#accf button'); }; const cadenas = (p) => p.$$eval('.puces3 [data-i]', (l) => l.map((b) => b.textContent.trim())); const reg = (p) => p.evaluate(() => localStorage.getItem('ns3d-access-v1')); const titre = (p) => text(p, '.ep3 h1');
const ouverts = (...l) => EPISODES3.map((e, i) => (l.includes(i) ? '🔓' : '🔒')); const vers = (p, i) => tapEl(p, `.puces3 [data-i="${i}"]`);
const visible = (p) => p.evaluate(() => { const r = document.querySelector('.ep3 .cad3').getBoundingClientRect(); return r.width > 8 && r.top >= 0 && r.bottom <= innerHeight; });

test('Le quatrième épisode est à sa place : après les trois autres, avec son dossier, sa sauvegarde et son empreinte', () => {
  assert.deepEqual(EPISODES3.slice(0, 4).map((e) => e.slug), ['grandeur-nature', 'un-quart-de-tour', 'le-dos-tourne', 'a-tour-de-role']); assert.equal(EP.num, '4'); assert.match(EP.accessHash, /^[0-9a-f]{64}$/); for (const e of autres) for (const k of ['num', 'slug', 'title', 'storage', 'cover', 'accessHash']) assert.notEqual(EP[k], e[k], k);
  // Une enquête en 3D ne figure pas dans les registres du jeu d'origine. Et le registre des quatre ne garde que des empreintes, jamais un code.
  for (const f of ['episodes.json', 'access.json']) { const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); assert.ok(!t.includes(EP.slug) && !t.includes(EP.accessHash), f); }
  assert.match(fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8'), /access-codes\.local\.json/);
});

test('Quatre cadenas côte à côte : chaque code n’ouvre que son enquête, le code maître ouvre les quatre', async () => {
  const errors = []; const p = await phone(browser, S.app, errors, 'petit téléphone', { open: false, w: 360, h: 640 }); await p.waitForSelector('#acc'); await settle(p); assert.deepEqual(await cadenas(p), ouverts()); assert.match(await titre(p), /Grandeur nature/);
  // Le château attend au bout de l'étagère : une pastille y mène, puis sa voisine se touche du doigt, et l'on revient.
  await vers(p, I); await p.waitForFunction((i) => window.NS3D_CHOIX.cur === i, I); await settle(p); assert.match(await titre(p), /🔒 À tour de rôle/); assert.ok((await text(p, '.ep3')).includes(EP.subtitle)); assert.ok(await visible(p), 'le cadenas se voit sans faire défiler'); const m = await mesure(p); assert.ok(m && m.tris <= 160000 && m.calls <= 175 && m.contraste >= 14, JSON.stringify(m)); await clean(p, 'écran de choix, le château');
  const [x, y] = await p.evaluate(([n, i]) => { const g = window.NS3D.stage; return g.toScreen([(i - 1 - (n - 1) / 2) * g.world.gap + 0.16, 0.05, 0]); }, [EPISODES3.length, I]); assert.ok(x > 10, 'la voisine dépasse du bord de l’écran : ' + x); await (await finger(p)).tap(x, y); await p.waitForFunction((i) => window.NS3D_CHOIX.cur === i - 1, I); assert.match(await titre(p), /Le dos tourné/); await vers(p, I); await p.waitForSelector('#acc');
  // Un code faux, puis celui d'une autre enquête, puis le bon.
  await code(p, 'FAUX-1234'); await p.waitForFunction(() => /ne marche pas/.test(document.querySelector('#accmsg').textContent)); await code(p, T.two); await p.waitForSelector('#ouvrir'); assert.match(await titre(p), /Un quart de tour/, 'le code du deuxième ouvre le deuxième, et lui seul'); assert.deepEqual(await cadenas(p), ouverts(1)); assert.equal(await reg(p), '{"2":1}');
  await vers(p, I); await p.waitForSelector('#acc'); await code(p, T.four.toLowerCase()); await p.waitForSelector('#ouvrir'); assert.match(await titre(p), /À tour de rôle/); assert.deepEqual(await cadenas(p), ouverts(1, I)); assert.equal(await reg(p), '{"2":1,"4":1}'); await p.click('#ouvrir'); await p.waitForSelector('a[href="#/setup"]'); assert.ok(p.url().includes(`/3d/${EP.slug}/`));
  // Sur un autre téléphone : le quatrième code seul, puis le code maître seul.
  const q = await phone(browser, S.app, errors, 'quatrième seul', { open: false, w: 1280, h: 800 }); await q.waitForSelector('#acc'); await code(q, T.four); await q.waitForSelector('#ouvrir'); assert.match(await titre(q), /À tour de rôle/); assert.deepEqual(await cadenas(q), ouverts(I)); await settle(q); await clean(q, 'écran de choix, ordinateur'); for (const e of autres) { await q.goto(S.app + e.slug + '/'); await q.waitForSelector('#acc'); }
  const r = await phone(browser, S.app, errors, 'code maître', { open: false }); await r.waitForSelector('#acc'); await code(r, T.master); await r.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(r), ouverts(...EPISODES3.keys())); assert.equal(await reg(r), '{"all":1}'); for (const e of EPISODES3) { await r.goto(S.app + e.slug + '/'); await r.waitForSelector('a[href="#/setup"]'); }
  assert.deepEqual(errors, []);
});

test('Sans son code, le château ne dit rien ; avec celui d’une autre enquête, il indique la bonne porte', async () => {
  const errors = []; const p = await phone(browser, S.ep + '#/p/A01', errors, 'sans code', { open: false }); await p.waitForSelector('#acc'); assert.match(await text(p), /🔒/); assert.doesNotMatch(await text(p), /Sauvan|chartrier|Miséricorde/);
  for (const [c, nom] of [[T.ep, /débloque une autre enquête : Grandeur nature/], [T.two, /débloque une autre enquête : Un quart de tour/], [T.three, /débloque une autre enquête : Le dos tourné/]]) { await p.goto(S.ep); await p.waitForSelector('#acc'); await code(p, c); await p.waitForSelector('#accmsg a'); assert.match(await text(p, '#accmsg'), nom); }
  await p.goto(S.ep); await p.waitForSelector('#acc'); await code(p, T.four); await p.waitForSelector('a[href="#/setup"]'); assert.deepEqual(errors, []);
});

test('Quatre parties côte à côte : l’une ne touche jamais aux autres, et l’écran de choix rouvre celle qui est en cours', async () => {
  const errors = []; const p = await phone(browser, S.ep, errors, 'Camille', {}); await create(p, 1, 'Camille'); await signal([p]); await go(p, '#/scene/tour'); await look(p, 'porte'); const garde = () => p.evaluate((k) => localStorage.getItem(k), EP.storage + '-game-v1'); const partie = await garde(); assert.ok(partie);
  for (const e of autres) { await p.goto(S.app + e.slug + '/'); await p.waitForSelector('a[href="#/setup"]'); assert.equal((await state(p)).act, 0, e.title + ' est neuf'); assert.equal(await garde(), partie); }
  await p.goto(S.app); await p.waitForSelector('#ouvrir'); assert.match(await titre(p), /À tour de rôle/); assert.match(await text(p, '#ouvrir'), /Reprendre l’enquête/); await p.click('#ouvrir'); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1); assert.ok(await p.evaluate(() => window.NS_APP.G.finds.tour.porte)); assert.deepEqual(errors, []);
});
