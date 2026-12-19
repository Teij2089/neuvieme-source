// Améliorations appliquées aux épisodes 1 et 2 : carte, téléphone, rôles, JT, frise, confrontation, carnet, film.
// Vérifie qu'aucune vue ne casse et que l'histoire (accusation, solution) reste inchangée.
//   node --test tests/extensions-ep12.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, signal, solve, accuse } from './helpers.mjs';

const PORT = 8136; const ROOTURL = `http://localhost:${PORT}/`;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(200); };

for (const [num, sub] of [['1', ''], ['2', 'la-servante/']]) {
  test(`Épisode ${num} : les nouvelles vues s'ouvrent sans erreur`, async () => {
    const BASE = ROOTURL + sub; const C = caseOf(num); const errors = [];
    const p = await phone(browser, BASE, errors, 'ep' + num, { 'ns-rdv-off': '1' });
    await create(p, 1, 'Camille');
    assert.equal(await p.evaluate(() => window.NS_APP.G.chrono), false, 'chrono décoché par défaut');
    await signal(BASE, [p]);
    for (const h of ['#/map', '#/phone', '#/role', '#/carnet', '#/rules']) {
      await go(p, h); const t = await p.textContent('#main'); assert.ok(t.trim().length > 20, h);
    }
    await go(p, '#/map'); assert.ok(await p.locator('.mpin').count() >= 5, 'lieux sur la carte');
    // Débloquer les actes 2 et 3 avec les vraies réponses des énigmes porte.
    for (const z of C.puzzles.filter((z) => z.gate).sort((a, b) => a.gate - b.gate)) { await solve(BASE, p, z.id, z.answer); await signal(BASE, [p]); }
    assert.equal(await p.evaluate(() => window.NS_APP.G.act), 3);
    // Autopsie vidéo (acte II) : elle reprend le rapport B01 ; reconstitution jouée tirée de la frise.
    const au = await p.evaluate(() => window.NS_APP.X('autopsy').map((a) => a.id)); assert.equal(au.length, 1, 'une autopsie vidéo');
    await go(p, '#/autopsy/' + au[0]); await p.click('.au-item >> nth=0'); await p.waitForSelector('#aures');
    await go(p, '#/reco'); assert.ok(await p.locator('[data-rp]').count() >= 4, 'reconstitution jouée'); assert.ok(await p.locator('[data-rc]').count() >= 2, 'qui joue qui');
    for (const h of ['#/news/2', '#/news/3', '#/frise']) { await go(p, h); assert.ok((await p.textContent('#main')).trim().length > 40, h); }
    const ids = await p.evaluate(() => window.NS_APP.X('confront').map((c) => c.id));
    assert.ok(ids.length >= 1, 'confrontation');
    for (const id of ids) { await go(p, '#/confront/' + id); assert.ok((await p.textContent('#main')).trim().length > 40, 'confront ' + id); }
    // Frise : la vraie chronologie ne doit produire aucune contradiction (toutes les pièces sont débloquées à l'acte 3).
    const truth = await p.evaluate(() => { const L = window.NS_APP.L; for (const n of [3, 2]) { const a = L.acts[n]; if (a && a.ext && a.ext.frise) return a.ext.frise; } return null; });
    for (const pe of truth.people) for (const sl of truth.slots) { const c = truth.cells[pe.id][sl]; if (c.truth) await p.evaluate((d) => window.NS_APP.emit('fset', d), { p: pe.id, s: sl, v: c.truth }); }
    await p.waitForTimeout(200);
    const rep = await p.evaluate(() => window.NS_APP.friseReport());
    const bad = Object.entries(rep.out || {}).flatMap(([pe, r]) => Object.entries(r).filter(([, x]) => x && ['bad', 'lie'].includes(x.s)).map(([sl, x]) => pe + ' ' + sl + ' ' + x.t));
    assert.deepEqual(bad, [], 'la vérité tient'); assert.equal(rep.goal, true, 'objectif de la frise atteint');
    // Accusation inchangée (mêmes questions, mêmes réponses), puis film rejoué avec les erreurs de l'équipe.
    const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
    await accuse(BASE, p, RIGHT);
    await p.waitForFunction(() => !!window.NS_APP.G.final);
    await go(p, '#/trial'); await p.waitForSelector('[data-pl]'); assert.match(await p.textContent('#main'), /Procès éclair/);
    await go(p, '#/film'); await p.waitForSelector('.film-frame, .film', { timeout: 5000 });
    assert.ok((await p.textContent('#main')).trim().length > 40, 'film');
    assert.deepEqual(errors, []);
  });
}
