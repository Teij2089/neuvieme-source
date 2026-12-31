// Outils communs aux tests de l'application 3D : serveur, téléphones simulés, partie, observation dans la scène.
// Le site est servi comme sur GitHub Pages : le jeu d'origine sous /neuvieme-source/, l'application 3D sous /neuvieme-source/3d/.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from '../../src/build/pw.mjs';
import { DIR3, ROOT, OUT3, EPISODES3, loadCase3, hashCode } from '../src/build/lib3d.mjs';

export { assert, DIR3, ROOT, OUT3, EPISODES3, loadCase3, hashCode, path, fs };
export const DOCS = path.join(ROOT, 'docs');
export const PILOT = EPISODES3.find((e) => e.slug === 'grandeur-nature');
// L'épisode joué : le pilote, sauf si le fichier de test en choisit un autre (NS3D_EP) avant de charger ces outils.
export const EP = EPISODES3.find((e) => e.slug === (process.env.NS3D_EP || PILOT.slug));
export const C = loadCase3(EP);
export const ans = (id) => String(C.puzzles.find((z) => z.id === id).answer);
export const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
export const MIN = 60000;

// ---------- Codes de test ----------
// Les vrais codes ne sont pas dans le dépôt : le serveur remplace, dans les pages servies, les empreintes par celles de codes de test.
export const T = { ep: 'ESSAI-1234', two: 'DEUXIEME-4321', three: 'TROISIEME-2143', four: 'QUATRIEME-3412', other: 'AUTRE-5678', master: 'PASSE-99887766' };
const swapOf = () => { const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8')); const M = {}; M[A.master] = hashCode(T.master); M[A.episodes['5']] = hashCode(T.other); EPISODES3.forEach((e, i) => { M[e.accessHash] = hashCode([T.ep, T.two, T.three, T.four][i]); }); return M; };

// ---------- Serveur ----------
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2' };
export const PREFIX = '/neuvieme-source/';
// o : { dir, codes (empreintes de test), tweak(rel, texte) }. « down » simule la perte du réseau : les connexions sont coupées.
export async function serve3(o = {}) {
  const dir = o.dir || DOCS; const swap = o.codes ? swapOf() : null; const S = { down: false, hits: [] };
  const srv = http.createServer((req, res) => {
    if (S.down) return req.socket.destroy(); let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (!p.startsWith(PREFIX)) { res.writeHead(404); return res.end('404'); }
    p = p.slice(PREFIX.length); if (p === '' || p.endsWith('/')) p += 'index.html'; const f = path.join(dir, path.normalize(p).replace(/^(\.\.[/\\])+/, '')); S.hits.push(p);
    if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404'); }
    let b = fs.readFileSync(f); const ext = path.extname(f).slice(1);
    if ((swap || o.tweak) && /^(html|js|json)$/.test(ext)) { let t = b.toString('utf8'); if (swap) for (const [a, z] of Object.entries(swap)) t = t.replaceAll(a, z); if (o.tweak) t = o.tweak(p, t); b = Buffer.from(t); }
    res.writeHead(200, { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': 'no-cache' }); res.end(b);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); S.root = `http://127.0.0.1:${srv.address().port}${PREFIX}`; S.app = S.root + '3d/'; S.ep = S.app + EP.slug + '/';
  S.close = () => new Promise((r) => { srv.closeAllConnections(); srv.close(r); }); return S;
}

// ---------- Téléphones ----------
// Carte graphique logicielle : bien plus lente que celle d'un vrai téléphone, elle montre le pire des cas.
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const NOGL = ['--disable-gpu', '--disable-webgl', '--disable-webgl2', '--disable-3d-apis'];
export const launch = (o = {}) => chromium.launch({ args: ['--disable-features=WebRtcHideLocalIpsWithMdns', ...(o.gl === false ? NOGL : GL)] });
// o : { w, h, dpr, init (stockage local de départ), open (débloqué, vrai par défaut), calm (animations réduites, vrai par défaut), sw (service worker), clock (date de départ), rdv (reconnexion par relais), quiet (les appels entrants sont refusés) }
export async function phone(browser, url, errors, label, o = {}) {
  const w = o.w || 390, h = o.h || 844; const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: o.dpr || 1, isMobile: Math.min(w, h) < 700, hasTouch: true, locale: 'fr-FR', reducedMotion: o.calm === false ? 'no-preference' : 'reduce', serviceWorkers: o.sw ? 'allow' : 'block' });
  const origin = new URL(url).origin; await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  const init = { ...(o.open === false ? {} : { 'ns3d-access-v1': '{"all":1}' }), ...(o.rdv ? {} : { 'ns-rdv-off': '1' }), ...(o.init || {}) };
  await ctx.addInitScript((kv) => { if (localStorage.getItem('test-init')) return; localStorage.setItem('test-init', '1'); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, init);
  if (o.quiet !== false) await ctx.addInitScript(() => { setInterval(() => { const r = document.getElementById('ring'); if (r && !r.hidden && !window.__sonne) { const b = document.getElementById('rgNo'); if (b) b.click(); } }, 120); });
  const page = await ctx.newPage(); page.setDefaultTimeout(o.timeout || 20000); page.label = label;
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error' && /Scène 3D|THREE\./.test(m.text())) errors.push(`${label} (console) : ${m.text().slice(0, 300)}`); });
  if (o.clock) await page.clock.install({ time: new Date(o.clock) }); await page.goto(url); return page;
}

// Attendre qu'une fonction asynchrone de la page réponde oui. (« waitForFunction » ne sait pas le faire : il prend la promesse elle-même pour un oui.)
export async function jusqua(p, f, arg, ms = 30000) { const fin = Date.now() + ms; let err = ''; for (;;) { const oui = await p.evaluate(f, arg).catch((e) => { err = e.message.split('\n')[0]; return false; }); if (oui) return; assert.ok(Date.now() < fin, `attendu en vain pendant ${ms / 1000} s : ${f} ${err}`); await p.waitForTimeout(120); } }

// Copie la partie d'un téléphone, pour la rouvrir ailleurs (init) sans la rejouer.
export const garder = (p) => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => k !== 'test-init').map((k) => [k, localStorage.getItem(k)])));

// ---------- Partie ----------
export const go = async (p, h) => { await p.evaluate((x) => { if (location.hash === x) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = x; }, h); await p.waitForTimeout(60); await settle(p); };
export const hash = (p) => p.evaluate(() => location.hash);
export const text = (p, sel = '#main') => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.textContent : ''; }, sel);
export const flag = (p, f) => p.evaluate((x) => window.NS_APP.hasFlag(x), f);
export const emit = (p, k, d) => p.evaluate(([a, b]) => window.NS_APP.emit(a, b), [k, d]);
export const state = (p) => p.evaluate(() => { const G = window.NS_APP.G; return { act: G.act, solved: Object.keys(G.solved), players: Object.keys(G.players).length, final: !!G.final, items: Object.keys(G.items) }; });
export async function flags(p, list) { for (const f of list) assert.equal(await flag(p, f), true, 'indice attendu : ' + f); }
// Toucher un élément du texte, même au fond d'un volet qui défile.
export const tapEl = async (p, sel) => { await p.waitForSelector(sel, { state: 'attached' }); await p.evaluate((s) => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.click(); }, sel); await p.waitForTimeout(50); };
export const yes = async (p) => { await p.waitForSelector('#dlg #yes'); await p.click('#dlg #yes'); await p.waitForTimeout(80); };
// La scène a fini de bouger, de charger et de dessiner.
export async function settle(p, max = 15000) {
  await p.waitForFunction(() => { const s = window.NS3D && window.NS3D.stage; return !s || !s.ok || s.asleep || (!s.move && !s.tweens.length && !window.NS3D.loading.size && !s.dirty); }, null, { timeout: max, polling: 60 }).catch(() => { throw new Error('La scène ne se pose pas'); });
}
export async function create(p, n, name, profile) {
  await p.click('a[href="#/setup"]'); await p.click(`[data-n="${n}"]`); await p.fill('#nm', name); if (profile) await p.check(`input[name=pf][value="${profile}"]`); await p.click('#sf button.primary'); await p.waitForSelector('#rdy, #startAct');
}
export async function signal(pages) {
  for (const p of pages) if (!/^#\/signal/.test(await hash(p))) await p.evaluate(() => { location.hash = '#/signal'; });
  for (const p of pages) { await p.waitForSelector('#rdy, #startAct'); if (await p.$('#rdy')) await p.click('#rdy'); }
  for (const p of pages) { await p.waitForSelector('#startAct'); await p.click('#startAct'); await p.waitForFunction(() => location.hash === '#/hub'); await settle(p); }
}
export async function solve(p, id, answer = ans(id)) {
  await go(p, '#/z/' + id); await p.waitForSelector('#zf', { state: 'attached' });
  if (await p.$('#zf #ans')) await p.evaluate((v) => { document.querySelector('#zf #ans').value = v; }, String(answer)); else await p.evaluate((l) => { for (const i of document.querySelectorAll('#zf input[name=a]')) { const want = l.includes(i.value); if (i.checked !== want) i.click(); } }, String(answer).split(','));
  await tapEl(p, '#zf button.primary, #zf button:not([type=button])');
}
export const solved = async (p, id, answer) => { await solve(p, id, answer); await p.waitForFunction((z) => !!window.NS_APP.G.solved[z], id); };
export async function link(host, guest, base, name, profile) {
  await go(host, '#/team'); await tapEl(host, '#inv'); await host.waitForSelector('.qrbox svg', { state: 'attached' }); await host.evaluate(() => document.querySelector('#cpy').click()); await host.waitForTimeout(150);
  const invite = await host.evaluate(() => navigator.clipboard.readText()); assert.match(invite, /\/3d\/[a-z0-9-]+\/#\/join\/NS3\./, 'l’invitation mène à cette enquête en 3D');
  await guest.goto(base + invite.slice(invite.indexOf('#/'))); await guest.fill('#nm', name); await guest.click('#jf button'); await guest.waitForSelector('#ansTxt', { state: 'attached' });
  const answer = await guest.$eval('#ansTxt', (t) => t.value); await host.evaluate((a) => { document.querySelector('#ans-txt').value = a; }, answer); await tapEl(host, '#ans [data-use]'); await host.waitForSelector('text=Téléphone relié'); await host.click('#ok');
  if (profile === false) return; await guest.waitForSelector('#pf'); if (profile) await guest.check(`input[name=pf][value="${profile}"]`); await guest.click('#pf button');
}
export async function accuse(p, a = RIGHT) {
  await go(p, '#/accuse'); await p.waitForSelector('#af', { state: 'attached' });
  await p.evaluate((l) => { for (const [q, v] of Object.entries(l)) for (const x of [].concat(v)) { const i = document.querySelector(`#af input[name="${q}"][value="${x}"]`); if (!i) throw new Error(`choix absent : ${q} = ${x}`); i.click(); } }, a); await tapEl(p, '#af button.primary'); await yes(p);
}

// ---------- Dans la scène ----------
// Points d'observation qu'un doigt peut toucher en ce moment : { id: [x, y] }
export const spots = (p) => p.evaluate(() => { const s = window.NS3D.stage; s.occlude = 1; s.occQ = null; for (let i = 0; i < 60; i++) { s.hide(performance.now()); if (s.occQ && !s.occQ.length) break; } const at = (h) => { const e = h.html && h.el.querySelector('.dot, .chip3'); if (!e) return [h.sx, h.sy]; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }; const free = (h) => { const t = document.elementFromPoint(...at(h)), b = t && t.closest('.hs'); if (b) return b === h.el || (!h.html && !s.hs.find((q) => q.el === b).html); return !!t && !!t.closest('canvas, #hot3'); }; return Object.fromEntries(s.hs.filter((h) => h.on && !h.occ && !h.off && free(h)).map((h) => [h.id, at(h)])); });
export const stats = (p) => p.evaluate(() => window.NS3D.stage.stats());
// Un vrai doigt (événements tactiles du navigateur) : toucher, glisser, pincer.
export async function finger(p) {
  if (p.cdp) return p.cdp; const s = p.cdp = await p.context().newCDPSession(p); const send = (type, pts) => s.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  s.tap = async (x, y) => { await send('touchStart', [[x, y]]); await send('touchEnd', []); await p.waitForTimeout(40); };
  s.drag = async (x, y, dx, dy, n = 6) => { await send('touchStart', [[x, y]]); for (let i = 1; i <= n; i++) { await send('touchMove', [[x + (dx * i) / n, y + (dy * i) / n]]); await p.waitForTimeout(16); } await p.waitForTimeout(80); await send('touchEnd', []); };
  s.pinch = async (x, y, from, to, n = 6) => { const at = (d) => [[x - d / 2, y], [x + d / 2, y]]; await send('touchStart', at(from)); for (let i = 1; i <= n; i++) { await send('touchMove', at(from + ((to - from) * i) / n)); await p.waitForTimeout(16); } await send('touchEnd', []); };
  s.down = (x, y) => send('touchStart', [[x, y]]); s.move = (x, y) => send('touchMove', [[x, y]]); s.up = () => send('touchEnd', []); return s;
}
// Tourne autour de la scène, du doigt, jusqu'à voir le point ; s'approche si le point ne se montre que de près. Renvoie sa place à l'écran.
const AROUND = [[0, 0], [26, 0], [-26, 0], [0, 16], [0, -16], [50, 6], [-50, 6], [24, 20], [-24, 20], [75, 10], [-75, 10]];
export async function findSpot(p, id) {
  const f = await finger(p); let s, k = 0; p.gestes = 0;
  for (let i = 0; i < 40 && k < AROUND.length; i++) {
    await settle(p); s = await spots(p); if (s[id]) return s[id];
    const q = await p.evaluate(([x, off]) => {
      const g = window.NS3D.stage, h = g.hs.find((z) => z.id === x); if (!h) return null; const A = g.area(), r = g.rig, l = g.lim, D = 180 / Math.PI, C = (v, a, b) => Math.max(a, Math.min(b, v)); const n = h.nn; const flat = !n || Math.hypot(n.x, n.z) < 0.35; const at = g.toScreen(h.v.toArray());
      let yaw = (flat ? r.yaw : Math.atan2(n.x, n.z) * D) + off[0]; let dy = ((((yaw - r.yaw) % 360) + 540) % 360) - 180; if (l.yaw) dy = C(r.yaw + dy, l.yaw[0], l.yaw[1]) - r.yaw; if (flat && !off[0]) dy = 0;
      const pitch = C((n ? Math.asin(C(n.y, -1, 1)) * D : r.pitch) + off[1], l.pitch[0], l.pitch[1]); const px = 0.26 * C(r.dist / (l.dist[1] || 1), 0.35, 1);
      return { dy, dp: pitch - r.pitch, px, A, at, near: h.near && h.v.distanceTo(g.cam.position) > h.near * 0.96, out: at[0] < A.x + 6 || at[0] > A.x + A.w - 6 || at[1] < A.y + 6 || at[1] > A.y + A.h - 6, close: r.dist < g.fitD * 0.92 };
    }, [id, AROUND[k]]);
    if (!q) throw new Error('Point absent de la scène : ' + id); const { A } = q; const cx = A.x + A.w / 2, cy = A.y + A.h / 2; const lim = (v, a, b) => Math.max(a, Math.min(b, v)); p.gestes++;
    // Les doigts se posent sur la scène, à distance des boutons (le navigateur accorde au bouton voisin un doigt posé tout près) : on remonte un peu s'il le faut.
    const clear = (l) => p.evaluate(([pts, top]) => { const ok = (x, y) => { const e = document.elementFromPoint(x, y); return !e || !!e.closest('canvas, #hot3'); }; for (let up = 0; up < 260; up += 16) if (pts.every(([x, y]) => y - up > top && [[0, 0], [20, 0], [-20, 0], [0, 20], [0, -20]].every(([a, b]) => ok(x + a, y - up + b)))) return up; return 0; }, [l, A.y + 12]);
    if (q.out && q.close) await f.pinch(cx, cy, 200, 90, 3);
    else if (Math.abs(q.dy) > 6 || Math.abs(q.dp) > 8) { const dx = lim(-q.dy / q.px, -A.w * 0.7, A.w * 0.7), dv = lim(q.dp / (q.px * 0.8), -A.h * 0.6, A.h * 0.6); const up = await clear([[cx - dx / 2, cy - dv / 2]]); await f.drag(cx - dx / 2, cy - dv / 2 - up, dx, dv, 3); } else if (q.near) { const x = lim(q.at[0], A.x + 90, A.x + A.w - 90), y = lim(q.at[1], A.y + 20, A.y + A.h - 20); const up = await clear([[x - 35, y], [x + 35, y]]); await f.pinch(x, y - up, 70, 170, 3); } else k++;
  }
  const top = await p.evaluate(() => { const A = window.NS3D.stage.area(); const e = document.elementFromPoint(A.x + A.w / 2, A.y + A.h / 2); return e ? (e.closest('[id]') || e).id || e.className : 'rien'; }); throw new Error(`Point introuvable en tournant autour de la scène : ${id} (visibles : ${Object.keys(s).join(', ')} ; au premier plan : ${top})`);
}
// Touche un point et lit la légende.
export async function look(p, id, o = {}) {
  const f = await finger(p); const [x, y] = o.at || (await findSpot(p, id)); await f.tap(x, y); await p.waitForFunction((i) => window.NS3D.stage.focusId === i, id); await p.waitForSelector('#cap3:not([hidden])'); await settle(p); const t = await text(p, '#cap3');
  if (!o.stay) { await p.click('#capBack'); await p.waitForTimeout(30); await settle(p); } return t;
}
export const sheet = async (p, on = true) => { await p.evaluate((v) => { const s = document.querySelector('#sheet3'); if (s && s.classList.contains('open') !== v) document.querySelector('#grip3').click(); }, on); await p.waitForTimeout(30); };
// Aucun texte cassé, rien qui déborde de l'écran.
export async function clean(p, where) {
  const r = await p.evaluate(() => ({ t: document.querySelector('#main').textContent, wide: Math.max(document.documentElement.scrollWidth, document.querySelector('.topbar').scrollWidth) - document.documentElement.clientWidth })); assert.doesNotMatch(r.t, /undefined|\[object|NaN|\{\{|\*\*/, where); assert.ok(r.t.trim().length > 20, where + ' : page vide'); assert.ok(r.wide <= 1, where + ' : déborde de l’écran (' + r.wide + ' px)');
}
export const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
export const walkDir = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walkDir(path.join(d, f.name)) : [path.join(d, f.name)])).sort();
