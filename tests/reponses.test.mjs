// Une réponse en cours de saisie reste en place quand une nouveauté (message, indice, action d'un coéquipier) redessine l'écran.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, subOf, phone, create, link, signal, solve } from './helpers.mjs';

const PORT = 8149; const ROOTURL = `http://localhost:${PORT}/`;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

const init = { 'ns-rdv-off': '1' };
const checked = (p, form) => p.$$eval(`${form} input:checked`, (l) => l.map((x) => x.value).sort().join(','));
// Marque l'écran, provoque la nouveauté, puis attend que l'écran ait vraiment été redessiné.
async function redraw(p, action, sel = 'h1') {
  await p.evaluate((s) => { document.querySelector('#main ' + s).dataset.old = '1'; }, sel);
  await action();
  await p.waitForFunction((s) => { const h = document.querySelector('#main ' + s); return h && !h.dataset.old; }, sel, { timeout: 15000 });
}
const event = (p, kind, d) => p.evaluate(([k, d]) => window.NS_APP.emit(k, d), [kind, d]);

for (const ep of ['1', '2', '3', '4', '5', '6', '7', '8']) {
  test(`Épisode ${ep} : cases, choix et texte gardés quand l’écran se redessine, sans passer d’une énigme à l’autre`, async () => {
    const errors = []; const BASE = ROOTURL + subOf(ep); const zs = caseOf(ep).puzzles.filter((z) => z.act === 1);
    const p = await phone(browser, BASE, errors, 'p', init);
    await create(p, 1, 'Lina'); await signal(BASE, [p]);
    const other = (z) => zs.find((x) => x.id !== z.id);
    let seen = 0;
    for (const z of zs) {
      await p.goto(BASE + '#/z/' + z.id); await p.waitForSelector('#zf');
      const text = await p.locator('#ans').count();
      if (text) { await p.fill('#ans', '12'); await p.evaluate(() => document.activeElement.blur()); }
      else for (const v of z.answer.split(',')) await p.check(`#zf input[value="${v}"]`);
      await redraw(p, () => event(p, 'hint', { z: other(z).id, level: 0 }));
      if (text) assert.equal(await p.inputValue('#ans'), '12', z.id);
      else {
        assert.equal(await checked(p, '#zf'), z.answer.split(',').sort().join(','), z.id);
        if (z.input === 'multi') { // une case décochée reste décochée
          const v = z.answer.split(',')[0]; await p.uncheck(`#zf input[value="${v}"]`);
          await redraw(p, () => event(p, 'hint', { z: other(z).id, level: 1 }));
          assert.ok(!(await checked(p, '#zf')).split(',').includes(v)); await p.check(`#zf input[value="${v}"]`);
        }
        if (!z.gate) { await p.click('#zf button'); await p.waitForSelector('.feedback.ok'); }
      }
      seen++;
    }
    assert.ok(seen >= 2);
    // Quitter l'énigme puis y revenir : le formulaire repart vide.
    const last = zs.find((z) => z.gate) || zs.at(-1);
    await p.goto(BASE + '#/z/' + zs.find((z) => z.id !== last.id).id); await p.goto(BASE + '#/z/' + last.id); await p.waitForSelector('#zf');
    assert.equal(await checked(p, '#zf'), ''); if (await p.locator('#ans').count()) assert.equal(await p.inputValue('#ans'), '');
    assert.deepEqual(errors, []);
  });
}

test('2 joueurs : un coéquipier agit pendant que je coche, mes cases restent et ma réponse est acceptée', async () => {
  const errors = []; const BASE = ROOTURL + subOf('3'); const z = caseOf('3').puzzles.find((x) => x.id === 'contra');
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom'); await signal(BASE, [A, B]);
  await A.goto(BASE + '#/z/contra'); for (const v of z.answer.split(',')) await A.check(`#zf input[value="${v}"]`);
  await redraw(A, () => event(B, 'hint', { z: 'contra', level: 0 }));
  await A.waitForSelector('text=Indice 1.');
  assert.equal(await checked(A, '#zf'), z.answer.split(',').sort().join(','));
  await A.click('#zf button'); await A.waitForSelector('.feedback.ok');
  assert.deepEqual(errors, []);
});

test('Journal télévisé : le tri en cours reste coché', async () => {
  // Il n'est diffusé qu'à l'acte II : on résout d'abord l'acte I.
  const errors = []; const BASE = ROOTURL + subOf('3'); const p = await phone(browser, BASE, errors, 'p', init);
  await create(p, 1, 'Lina'); await signal(BASE, [p]);
  const zs = caseOf('3').puzzles.filter((z) => z.act === 1);
  for (const z of zs.filter((x) => !x.gate)) { await solve(BASE, p, z.id, z.answer); await p.waitForSelector('.feedback.ok'); }
  const gate = zs.find((x) => x.gate); await solve(BASE, p, gate.id, gate.answer);
  await p.waitForFunction(() => location.hash === '#/signal'); await signal(BASE, [p]);
  await p.goto(BASE + '#/news/2'); await p.waitForSelector('#nf'); await p.check('#nf input[value="2"]');
  await redraw(p, () => event(p, 'hint', { z: 'pesee', level: 0 }), 'h2');
  assert.equal(await checked(p, '#nf'), '2');
  assert.deepEqual(errors, []);
});
