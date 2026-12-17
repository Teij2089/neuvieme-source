// Tests des trois corrections demandées après la partie réelle, sur les deux épisodes :
//  1. coupure puis retour de connexion (point de rendez-vous, relais par un coéquipier, rechargement complet) ;
//  2. légendes des fils du tableau d'enquête lisibles, au premier plan, hors des fiches, modifiables ;
//  3. boutons précédent / suivant toujours présents et fonctionnels après la transmission d'une pièce.
//   npm run test:corrections
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { startBroker } from './broker.mjs';
import { ARGS, caseOf, subOf, phone, create, link, signal, solve } from './helpers.mjs';

const PORT = 8131; const ROOTURL = `http://localhost:${PORT}/`;
let srv, browser, broker;
before(async () => { srv = await serve(PORT); broker = await startBroker(8932); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); await broker.close(); });

const net = (p) => p.evaluate(() => ({ conn: window.NS_APP.Net.connectedCount(), bar: !document.querySelector('#netbar').hidden, barText: document.querySelector('#netbar').textContent }));

for (const ep of ['1', '2']) {
  const C = caseOf(ep); const BASE = ROOTURL + subOf(ep); const T = C.puzzles.find((z) => z.id === 'tablette').answer;
  const name = `Épisode ${ep}`;

  test(`${name} — 1. coupure puis reconnexion par le point de rendez-vous, synchronisation, rechargement`, async () => {
    const errors = []; const init = { 'ns-rdv-urls': JSON.stringify([broker.url]) };
    const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
    await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom');
    await signal(BASE, [A, B]);
    await A.waitForFunction(() => window.NS_APP.Link.rdvUp, null, { timeout: 15000 });
    // Coupure franche des deux côtés ; la reconnexion est retenue 3 s pour observer le bandeau.
    await A.evaluate(() => { window.NS_APP.Link.holdUntil = Date.now() + 3000; });
    await B.evaluate(() => { window.NS_APP.Link.holdUntil = Date.now() + 3000; for (const p of window.NS_APP.Net.peers.values()) p.pc.close(); });
    await A.waitForFunction(() => window.NS_APP.Net.connectedCount() === 0, null, { timeout: 30000 });
    await B.waitForFunction(() => !document.querySelector('#netbar').hidden, null, { timeout: 10000 });
    const cut = await net(B);
    assert.match(cut.barText, /Reconnexion à Lina/); assert.match(cut.barText, /rien n’est perdu/);
    // Pendant la coupure, A résout une énigme : B doit la recevoir au retour de la liaison.
    await solve(BASE, A, 'tablette', T);
    await B.waitForFunction(() => !!window.NS_APP.G.solved.tablette, null, { timeout: 40000 });
    await B.waitForFunction(() => document.querySelector('#netbar').hidden, null, { timeout: 15000 });
    // Rechargement complet de B (application fermée puis rouverte) : reprise de la partie et liaison automatique.
    await B.reload();
    await B.waitForFunction(() => window.NS_APP.Net.connectedCount() > 0, null, { timeout: 40000 });
    assert.ok(await B.evaluate(() => !!window.NS_APP.G.solved.tablette), 'état conservé après rechargement');
    assert.deepEqual(errors, []);
  });

  test(`${name} — 1 bis. sans point de rendez-vous : relais par un coéquipier encore relié`, async () => {
    const errors = []; const init = { 'ns-rdv-off': '1' };
    const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init); const Cc = await phone(browser, BASE, errors, 'C', init);
    await create(A, 3, 'Ana', 'terrain'); await link(BASE, A, B, 'Bilal', 'scientifique'); await link(BASE, B, Cc, 'Chloé', 'interrogatoire');
    const cId = await Cc.evaluate(() => window.NS_APP.DEV.id);
    // A et C, reliés seulement par B, se relient directement entre eux en passant par B.
    await A.waitForFunction((c) => window.NS_APP.Net.direct(c) && window.NS_APP.Net.connectedCount() === 2, cId, { timeout: 40000 });
    await signal(BASE, [A, B, Cc]);
    // Coupure de la liaison directe A–C : reconnexion par le relais de B.
    const closed = await A.evaluate((c) => { let n = 0; for (const p of window.NS_APP.Net.peers.values()) if (p.remote === c) { p.pc.close(); n++; } return n; }, cId);
    assert.ok(closed >= 1, 'liaison A–C coupée');
    await A.waitForFunction((c) => !window.NS_APP.Net.direct(c), cId, { timeout: 30000 });
    await A.waitForFunction((c) => window.NS_APP.Net.direct(c) && window.NS_APP.Net.connectedCount() === 2, cId, { timeout: 40000 });
    await solve(BASE, Cc, 'tablette', T);
    await A.waitForFunction(() => !!window.NS_APP.G.solved.tablette, null, { timeout: 15000 });
    assert.deepEqual(errors, []);
  });

  test(`${name} — 2. légendes des fils lisibles, au premier plan, hors des fiches, modifiables`, async () => {
    const errors = []; const p = await phone(browser, BASE, errors, 'solo');
    await create(p, 1, 'Camille'); await signal(BASE, [p]);
    await p.goto(BASE + '#/board'); await p.waitForSelector('.node');
    const ids = await p.$$eval('.node', (n) => n.map((x) => x.dataset.id));
    await p.click('#linkMode');
    const labels = ['Ment sur sa soirée', 'Mobile financier ?', 'Appel de 23 h', 'Même trousseau ?'];
    const pairs = [[0, 3], [0, 4], [1, 6], [2, 5]];
    for (let i = 0; i < pairs.length; i++) { await p.click(`.node[data-id="${ids[pairs[i][0]]}"]`); await p.click(`.node[data-id="${ids[pairs[i][1]]}"]`); await p.fill('#lk', labels[i]); await p.click('#lkok'); }
    await p.waitForTimeout(300);
    const r = await p.evaluate(async () => {
      const box = (e) => ({ l: e.offsetLeft, t: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight });
      const hit = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      const N = [...document.querySelectorAll('.node')].map(box); const L = [...document.querySelectorAll('.lklabel')]; const out = [];
      for (const e of L) {
        e.scrollIntoView({ block: 'center', inline: 'center' }); await new Promise((res) => setTimeout(res, 60));
        const rc = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        out.push({ txt: e.textContent, overNode: N.some((n) => hit(box(e), n)), overLabel: L.some((o) => o !== e && hit(box(e), box(o))), onTop: document.elementFromPoint(rc.left + rc.width / 2, rc.top + rc.height / 2) === e, bg: cs.backgroundColor, visible: rc.width > 20 && rc.height > 10 });
      }
      return out;
    });
    assert.equal(r.length, 4);
    for (const l of r) {
      assert.ok(labels.includes(l.txt), `texte complet : ${l.txt}`);
      assert.ok(l.onTop, `${l.txt} : au premier plan`); assert.ok(!l.overNode, `${l.txt} : ne recouvre aucune fiche`); assert.ok(!l.overLabel, `${l.txt} : ne recouvre aucune autre légende`);
      assert.ok(l.visible && l.bg !== 'rgba(0, 0, 0, 0)', `${l.txt} : fond opaque`);
    }
    // Relire et modifier une légende en la touchant.
    await p.click('.lklabel >> nth=0'); await p.fill('#lke', 'Mobile : héritage'); await p.click('#lkesv');
    await p.waitForFunction(() => [...document.querySelectorAll('.lklabel')].some((e) => e.textContent === 'Mobile : héritage'));
    // La liste « Fils tendus » sous le tableau reprend chaque légende, avec modification et suppression.
    assert.equal(await p.locator('.linklist [data-edit]').count(), 4);
    await p.reload(); await p.waitForSelector('.lklabel');
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('.lklabel')].some((e) => e.textContent === 'Mobile : héritage')), 'légende conservée');
    assert.deepEqual(errors, []);
  });

  test(`${name} — 3. précédent / suivant après transmission d’une pièce`, async () => {
    const errors = []; const A = await phone(browser, BASE, errors, 'A'); const B = await phone(browser, BASE, errors, 'B');
    await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom'); await signal(BASE, [A, B]);
    await A.goto(BASE + '#/p/A03'); await A.waitForSelector('.paper-wrap');
    await A.click('#give'); await A.click('#dlg [data-to]');
    await B.waitForFunction(() => window.NS_APP.G.grants && Object.keys(window.NS_APP.G.grants).includes('A03'), null, { timeout: 15000 });
    // Après la transmission, la barre de navigation reste visible, au-dessus de la barre d'onglets et des messages.
    await A.waitForSelector('.pnav .pn-next', { state: 'visible' });
    const vis = await A.evaluate(() => { const n = document.querySelector('.pnav').getBoundingClientRect(); const tb = document.querySelector('#tabbar').getBoundingClientRect(); const nx = document.querySelector('.pnav .pn-next').getBoundingClientRect(); return { inView: n.bottom <= innerHeight && n.top >= 0, aboveTabs: n.bottom <= tb.top + 1, onTop: document.elementFromPoint(nx.left + nx.width / 2, nx.top + nx.height / 2)?.closest('.pn-next') !== null }; });
    assert.ok(vis.inView && vis.aboveTabs && vis.onTop, JSON.stringify(vis));
    await A.click('.pnav .pn-next'); await A.waitForFunction(() => location.hash === '#/p/A04');
    await A.click('.pnav .pn-prev'); await A.waitForFunction(() => location.hash === '#/p/A03');
    await A.click('.pnav .pn-prev'); await A.waitForFunction(() => location.hash === '#/p/A02');
    // Sur une pièce détenue par le coéquipier, la barre est aussi là.
    await A.goto(BASE + '#/p/A02'); await A.waitForSelector('.pnav .pn-next');
    // Côté receveur, la pièce reçue se lit et se parcourt aussi.
    await B.goto(BASE + '#/p/A03'); await B.waitForSelector('.paper-wrap'); await B.click('.pnav .pn-next'); await B.waitForFunction(() => location.hash === '#/p/A04');
    assert.deepEqual(errors, []);
  });
}
