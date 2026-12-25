// L'épisode pilote joué à l'écran, du premier appel au film final, comme le ferait une personne seule devant son téléphone.
// Avec la 3D, on touche vraiment la scène du doigt ; « p.flat » : la même partie sur un téléphone sans 3D, en listes.
import { C, ans, RIGHT, MIN, assert, go, hash, text, flag, flags, state, tapEl, yes, settle, signal, solve, solved, accuse, spots, finger, look, findSpot, sheet, clean } from './helpers.mjs';

const X = C.ext;
export const later = async (p, min) => { await p.clock.fastForward(Math.round(min * MIN)); await p.waitForTimeout(1300); await settle(p); };
const has = (p, sel) => p.evaluate((s) => !!document.querySelector(s), sel);
const G = (p, fn, a) => p.evaluate(fn, a);
const wait = (p, fn, a) => p.waitForFunction(fn, a);

// ---------- Gestes communs aux deux affichages ----------
// Une fenêtre (sans 3D) ou un écran d'appel (3D) vient de s'ouvrir : on lit, puis on revient.
async function readCall(p) {
  await wait(p, () => /^#\/(call|msg)\//.test(location.hash) || document.querySelector('#dlg').open); const dlg = await G(p, () => document.querySelector('#dlg').open);
  const t = await text(p, dlg ? '#dlg' : '#main'); assert.doesNotMatch(t, /undefined|\[object/); assert.ok(t.length > 40, 'appel vide'); if (dlg) await G(p, () => document.querySelector('#dlg').close()); return t;
}
// Examine un point d'une scène.
async function see(p, h) { if (p.flat) { await tapEl(p, `[data-zn="${h.id}"]`); return text(p); } return look(p, h.id); }

export async function readPieces(p, act) { for (const x of C.pieces.filter((q) => q.act === act)) { await go(p, '#/p/' + x.id); await clean(p, x.id); } }

// Interrogatoires : toutes les questions disponibles, puis toutes les pièces qui font réagir.
export async function interview(p, act) {
  for (const [sid, it] of Object.entries(C.interrogations)) {
    await go(p, '#/i/' + sid); const ask = async () => { for (let i = 0; i < 14 && (await has(p, '[data-q]')); i++) await tapEl(p, '[data-q]'); }; await ask();
    for (const pr of it.presents.filter((x) => x.act === act)) {
      const id = pr.piece || '@' + pr.item; if (await G(p, () => /exige la présence d’un avocat/.test(document.querySelector('#main').textContent))) await later(p, 2);
      await G(p, (v) => { const s = document.querySelector('#pres'); s.value = v; if (s.value !== v) throw new Error('pièce impossible à présenter : ' + v); }, id); await tapEl(p, '#presBtn'); await p.waitForTimeout(80);
      if (pr.contradiction) assert.match(await text(p), /Contradiction/, `${sid} face à ${id}`); if (pr.sets) await flags(p, pr.sets);
    }
    await ask(); await clean(p, 'interrogatoire ' + sid);
  }
}
// La carte : se rendre dans chaque lieu ouvert et y faire tout ce qui est possible.
export async function visit(p, act) {
  await go(p, '#/map'); await clean(p, 'carte');
  for (const pl of X.map.places.filter((x) => (x.act || 1) <= act)) {
    await go(p, '#/place/' + pl.id); if (await G(p, () => /🔒/.test(document.querySelector('#main').textContent) && !document.querySelector('#moveBtn'))) continue; if (await has(p, '#moveBtn')) { await tapEl(p, '#moveBtn'); await p.waitForSelector('#moveBtn', { state: 'detached' }); }
    for (let i = 0; i < 4 && (await has(p, '[data-act]')); i++) { const id = await G(p, () => document.querySelector('[data-act]').dataset.act); await tapEl(p, '[data-act]'); if (await G(p, () => !!document.querySelector('#dlg #yes') && document.querySelector('#dlg').open)) await yes(p); await readCall(p); await flags(p, (pl.actions.find((a) => a.id === id) || {}).sets || []); await go(p, '#/place/' + pl.id); }
    if (await has(p, '[data-sample]')) { await tapEl(p, '[data-sample]'); await wait(p, () => !document.querySelector('[data-sample]')); }
  }
}
export async function dial(p, id) { const c = X.contacts.find((x) => x.id === id); await go(p, '#/phone/dial'); await G(p, (n) => { for (const d of n.replace(/\D/g, '')) document.querySelector(`[data-dk="${d}"]`).click(); }, c.num); await tapEl(p, '#dialf button.primary'); await readCall(p); }
export async function observe(p, id, o = {}) {
  const s = X.scenes.find((x) => x.id === id); await go(p, '#/scene/' + id); const hot = s.hot.filter((h) => !o.only || o.only.includes(h.id));
  for (const h of hot) { const t = await see(p, h); assert.ok(t.includes(h.label.slice(0, 12)) || t.length > 60, 'légende de ' + h.id); await flags(p, h.sets || []); if (h.item) assert.ok((await state(p)).items.includes(h.item), 'scellé ' + h.item); }
  await clean(p, 'scène ' + id);
}
export async function object(p, id) {
  const O = X.objects3d.find((x) => x.id === id); await go(p, '#/obj3d/' + id); assert.equal(await hash(p), '#/obj3d/' + id, 'objet disponible');
  for (const m of [...O.marks].sort((a, b) => (a.needs === 'open') - (b.needs === 'open'))) {
    if (!p.flat && m.needs === 'open' && !(await G(p, () => window.NS_APP.ui3.obj.open))) { assert.ok(!(await spots(p))[m.id], 'fermé, on ne voit pas dedans'); await tapEl(p, '#op3'); await wait(p, () => window.NS_APP.ui3.obj.open); await settle(p); }
    await see(p, m); await flags(p, m.sets || []);
  }
  await clean(p, 'objet ' + id);
}
export async function lab(p, items) {
  await go(p, '#/items'); for (const i of items) await tapEl(p, `[data-lab="${i}"]`); const L = X.lab.filter((l) => items.includes(l.item)); for (const l of L) assert.equal(await flag(p, l.sets[0]), false, 'le labo prend son temps');
  await later(p, Math.max(...L.map((l) => l.delay)) + 0.2); await go(p, '#/items'); assert.match(await text(p), /Résultat du labo/); await flags(p, L.flatMap((l) => l.sets));
}
export async function wiretap(p, i) {
  const T = X.taps[i]; await go(p, '#/taps'); await tapEl(p, `a[href="#/tap/${T.id}"]`); await p.waitForSelector('[data-tl]', { state: 'attached' }); const wrong = T.key ? 0 : 1;
  if (i === 0) { await tapEl(p, `[data-tl="${wrong}"]`); await yes(p); assert.match(await text(p), /ne nous apprend rien/); }
  await tapEl(p, `[data-tl="${T.key}"]`); await yes(p); assert.match(await text(p), /Phrase relevée/); await flags(p, T.sets);
}
export async function journal(p, n) {
  const N = X.news.find((x) => x.act === n); await go(p, '#/news/' + n); const bad = N.claims.map((c, i) => (c.false ? String(i + 1) : null)).filter(Boolean); const last = String(N.claims.length); const box = () => G(p, () => [...document.querySelectorAll('#nf input[name=cl]:checked')].map((i) => i.value));
  const pick = (l) => G(p, (v) => document.querySelectorAll('#nf input[name=cl]').forEach((i) => { if (i.checked !== v.includes(i.value)) i.click(); }), l);
  await pick([last]); await tapEl(p, '#nf button'); await wait(p, (k) => window.NS_APP.G.news[k].tries === 1, n); await p.waitForTimeout(100); assert.match(await text(p, '#fb'), /Le tri n’est pas juste/); assert.deepEqual(await box(), [last], 'les cases cochées le restent'); await clean(p, 'journal');
  await pick(bad); await tapEl(p, '#nf button'); await wait(p, () => /Tri validé/.test(document.querySelector('#main').textContent));
}
export async function confront(p, id) {
  const c = X.confront.find((x) => x.id === id); await go(p, '#/confront/' + id); let k = 0;
  for (const [i, r] of c.rounds.entries()) { const ok = r.opts.findIndex((o) => o.ok); if (!i) { const no = r.opts.findIndex((o) => !o.ok); await tapEl(p, `[data-press="${no}"]`); await p.waitForTimeout(60); assert.equal(await has(p, `[data-press="${ok}"]`), true, 'une mauvaise question ne fait pas avancer'); } await tapEl(p, `[data-press="${ok}"]`); await p.waitForTimeout(80); await flags(p, r.opts[ok].sets || []); k++; }
  assert.equal(k, c.rounds.length); assert.ok((await text(p)).includes('✓'), 'confrontation terminée');
}

// ---------- Étapes communes à tous les épisodes ----------
// Le bureau : ce qui est posé dessus se touche. Le dossier s'ouvre, une feuille se prend.
export async function desk(p) {
  if (p.flat) return; const s = await spots(p); for (const id of ['clock', 'board', 'suspects', 'pieces', 'phone', 'puzzles', 'gate', 'items', 'map', 'tools', 'role']) assert.ok(s[id], 'objet du bureau : ' + id); const f = await finger(p);
  await f.tap(...s.pieces); await wait(p, () => /^#\/pieces/.test(location.hash)); await settle(p); const q = await G(p, () => { const w = window.NS3D.stage.world; const g = w.M.A01; return window.NS3D.stage.toScreen(g.position.toArray()); }); await f.tap(...q); await wait(p, () => /^#\/p\/A01/.test(location.hash)); await go(p, '#/hub');
}
// Rôle, carnet, tableau : outils de l'équipe
export async function tools(p, note = 'Je pense que quelqu’un a balayé (A09).') {
  await go(p, '#/role'); for (let i = 0; i < 4; i++) await tapEl(p, '[data-rev]'); assert.equal((await text(p)).match(/Information secrète/g).length, 4, 'seul, on a les quatre rôles'); await clean(p, 'rôles');
  await go(p, '#/carnet'); await p.fill('#tht', note); await p.selectOption('#ths', RIGHT.qui); await tapEl(p, '#thf button'); await wait(p, () => window.NS_APP.G.theories.length === 1);
  await board(p);
}
// L'appel vidéo du légiste sonne : on décroche, quatre examens compris, les suivants coûtent du temps.
export async function doctor(p) {
  await G(p, () => { window.__sonne = true; window.NS_APP.LOC && (window.NS_APP.LOC.msgSeen = {}); }); await go(p, '#/autopsy/au1'); const A = X.autopsy[0]; const cost0 = await G(p, () => window.NS_APP.chrono().left);
  for (const [i, z] of A.zones.entries()) {
    if (p.flat) await tapEl(p, `[data-z="${z.id}"]`); else { const at = await findSpot(p, z.id); const f = await finger(p); await f.tap(...at); } if (i >= A.limit) await yes(p); await wait(p, (id) => !!(window.NS_APP.G.exams.au1 || {})[id], z.id);
    if (p.flat) await G(p, () => document.querySelector('#dlg').close()); else { await p.waitForSelector('#cap3:not([hidden])'); await settle(p); await p.click('#capBack'); await settle(p); } await flags(p, z.sets || []);
  }
  await G(p, () => { window.__sonne = false; });
  assert.ok(cost0 - (await G(p, () => window.NS_APP.chrono().left)) >= (A.zones.length - A.limit) * A.extraCost, 'les examens en plus coûtent du temps'); const it = (await state(p)).items; for (const z of A.zones.filter((q) => q.item)) assert.ok(it.includes(z.item), 'scellé du légiste : ' + z.item); await clean(p, 'autopsie');
}
// Une mauvaise réponse à une énigme à choix, puis un premier indice.
export async function mistake(p, id) {
  await solve(p, id, C.puzzles.find((z) => z.id === id).choices.find((c) => c[0] !== ans(id))[0]); await p.waitForSelector('.feedback.bad', { state: 'attached' }); assert.ok(!(await state(p)).solved.includes(id)); await tapEl(p, '#hintBtn'); await yes(p); await wait(p, (z) => window.NS_APP.G.hints[z] === 1, id); assert.match(await text(p), /Indice 1\./);
}
// La commandante appelle : le téléphone sonne, on décroche, on répond au nom de l'équipe.
export async function report(p) {
  const K = X.chief[0]; await G(p, () => { window.__sonne = true; }); await go(p, '#/hub'); await later(p, 4.1); for (let i = 0; i < 6 && !/^#\/chief/.test(await hash(p)); i++) { await p.waitForSelector('#ring:not([hidden]) #rgOk', { timeout: 6000 }).catch(() => {}); if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(250); await G(p, () => { const d = document.querySelector('#dlg'); if (d.open) d.close(); }); } if (!/^#\/chief/.test(await hash(p))) { await go(p, '#/hub'); await later(p, 0.6); } } await G(p, () => { window.__sonne = false; });
  assert.equal(await hash(p), '#/chief/' + K.id); for (const q of K.questions) { const o = q.opts.findIndex((x) => x.ok); await tapEl(p, `[data-rep="${o}"]`); await yes(p); await flags(p, q.opts[o].sets || []); }
}
// Le test ADN : un seul, avec son vrai délai.
export async function sequence(p) {
  const d = X.dna[0]; const who = d.candidates.find((c) => c.sets); const f = who.sets[0]; await go(p, '#/dna'); await tapEl(p, `[data-dna="${who.id}"]`); await yes(p); assert.match(await text(p), /Analyse en cours/); assert.equal(await has(p, '[data-dna]'), false, 'pas de deuxième test'); await later(p, d.delay - 1); assert.equal(await flag(p, f), false, 'pas avant le délai'); await later(p, 1.2); assert.equal(await flag(p, f), true); await go(p, '#/dna'); await clean(p, 'test ADN');
}
// Le carnet chiffré : une page à la fois.
export async function decipher(p) {
  const K = X.cipher[0]; const at = '#/cipher/' + K.id; await go(p, at); for (const pg of K.pages) { await tapEl(p, `[data-dec="${pg.id}"]`); await yes(p); assert.equal(await has(p, '[data-dec]:not([disabled])'), false, 'une page à la fois'); await later(p, (pg.delay || K.delay) + 0.1); await go(p, '#/hub'); await go(p, at); await flags(p, pg.sets); } await clean(p, 'carnet');
}
// Qui pouvait passer où ?
export async function floors(p) {
  await go(p, '#/plan3d'); for (const f of X.plan3d[0].finds) { await G(p, (v) => { for (const [k, x] of [['who', v.who], ['from', v.from], ['to', v.to]]) document.querySelector('#p3' + k).value = x; document.querySelector('#p3av').checked = !!v.avoid; }, f); await tapEl(p, '#p3go'); await p.waitForTimeout(80); assert.match(await text(p, '#p3res'), f.none ? /Aucun passage/ : /Passage possible/); await flags(p, f.sets); await settle(p); } await clean(p, 'plan');
}
// Le tableau à deux colonnes, rempli par les découvertes.
export async function compare(p) { await go(p, '#/second'); await clean(p, 'deux colonnes'); const t = (await text(p)).replace(/\s+/g, ' '); assert.doesNotMatch(t, /À établir/); for (const r of X.second[0].rows.filter((x) => x.hint)) assert.ok(!t.includes(r.hint.slice(0, 24)), 'case encore vide : ' + r.label); }
// Relevé bancaire : une ligne de trop, puis les bonnes.
export async function bank(p) {
  const B = X.banks[0]; const bad = Object.keys(B.bad).map(Number); const other = [...Array(12).keys()].find((i) => !bad.includes(i)); await go(p, '#/bank/' + B.id); const tick = (l) => G(p, (v) => document.querySelectorAll('#bf input').forEach((i) => { if (i.checked !== v.includes(+i.value)) i.click(); }), l);
  await tick([bad[0], other]); await tapEl(p, '#bf button'); await wait(p, () => /1 bonne ligne sur/.test(document.querySelector('#main').textContent)); await tick(bad); assert.match(await text(p, '#bsum'), new RegExp(`${bad.length} lignes cochées`)); await tapEl(p, '#bf button'); await flags(p, B.sets); await clean(p, 'relevé');
}
// Rien n'est perdu : tout indice prévu par l'épisode a été atteint.
export async function complet(p) { const all = await G(p, (l) => l.filter((f) => !window.NS_APP.hasFlag(f)), allFlags()); assert.deepEqual(all, [], 'indices jamais atteints'); }
// Énigme de passage : l'acte suivant s'ouvre pour tous.
export async function porte(p, id, act) { await solved(p, id); await wait(p, () => location.hash === '#/signal'); await signal([p]); assert.equal((await state(p)).act, act); }

// ---------- Acte I ----------
export async function acte1(p) {
  await desk(p); await readPieces(p, 1); assert.match(await text(p, '#actbadge'), /Acte I/); await tools(p);
  await wiretap(p, 0); await visit(p, 1); await observe(p, 'atelier'); await object(p, 'eglise'); await lab(p, ['poudre', 'balai']); await dial(p, 'atelier'); await dial(p, 'ecole'); await dial(p, 'josiane'); await flags(p, ['repondeur_horloge', 'ecole_aquarium', 'josiane_zelie']);
  await interview(p, 1); await doctor(p);
  // Énigmes : une erreur, un indice, puis les réponses.
  await mistake(p, 'geant'); for (const z of ['geant', 'places', 'bottes']) await solved(p, z); for (const z of ['geant', 'places', 'bottes']) { await go(p, '#/z/' + z); await clean(p, 'énigme ' + z); }
  await porte(p, 'acte2', 2);
}
// Le tableau de liège : une note, un fil tendu entre deux fiches, une fiche déplacée du doigt.
export async function board(p) {
  await go(p, '#/board'); const [a, b] = C.suspects.map((s) => s.id);
  if (p.flat) { await G(p, ([x, y]) => { document.querySelector('#linkMode').click(); for (const id of [x, y]) { const n = document.querySelector(`.node[data-id="${id}"]`); n.onkeydown({ key: 'Enter', preventDefault() {} }); } }, [a, b]); } else {
    const f = await finger(p); const at = (id) => G(p, (i) => { const g = window.NS3D.stage.world.M[i]; const q = g.position.toArray(); q[1] -= 0.05; return window.NS3D.stage.toScreen(q); }, id); const from = await at(a); await f.drag(...from, 30, 26, 5); await wait(p, (i) => !!window.NS_APP.G.board.pos[i], a);
    await tapEl(p, '#blk3'); await settle(p); await f.tap(...(await at(a))); await f.tap(...(await at(b)));
  }
  await p.waitForSelector('#lkok'); await p.fill('#lk', 'frère et sœur ?'); await p.click('#lkok'); await wait(p, () => Object.values(window.NS_APP.G.board.links).some((l) => l[2] === 'frère et sœur ?')); await settle(p); if (!p.flat) { assert.match(await text(p, '#hot3'), /frère et sœur/); await tapEl(p, '#blk3'); } await clean(p, 'tableau');
}

// ---------- Acte II ----------
export async function acte2(p) {
  await journal(p, 2); await report(p); await readPieces(p, 2); await wiretap(p, 1);
  // Sous la maquette, dans le noir : la lampe suit le doigt ; ce qui reste dans la lumière se laisse voir.
  if (p.flat) await observe(p, 'dessous'); else await torch(p, 'dessous');
  await sequence(p); for (const o of ['maison7', 'figurine0', 'escabeau']) await object(p, o); await lab(p, ['figurine0', 'sangle']); await dial(p, 'yvette'); await dial(p, 'corentin'); await flags(p, ['yvette_dit', 'corentin_dit']);
  // Le belvédère reste fermé tant que la photo n'a pas parlé ; ensuite, on refait la photo sur la maquette.
  await go(p, '#/scene/angle'); assert.equal(await hash(p), '#/place/belvedere'); await solved(p, 'photo'); await frame(p); await visit(p, 2); await interview(p, 2);
  await solved(p, 'femme'); await interview(p, 2); await confront(p, 'escabeau'); await decipher(p); await floors(p); await compare(p);
  await solved(p, 'plancher'); await interview(p, 2); await porte(p, 'acte3', 3);
}
// La lampe, tenue du doigt : on la promène jusqu'à chaque point. Le regard glisse avec elle : la main s'approche sans se précipiter.
export async function torch(p, id) {
  const s = X.scenes.find((x) => x.id === id); await go(p, '#/scene/' + id); const f = await finger(p); assert.equal(Object.keys(await spots(p)).length, 0, 'rien ne se montre dans le noir');
  for (const h of s.hot) {
    if ((await flagsOf(p, id)).includes(h.id)) continue; let down = null; // où est le doigt
    for (let k = 0; k < 40; k++) { if (await G(p, () => !!window.NS3D.stage.focusId)) break; const [x, y] = await G(p, (a) => { const g = window.NS3D.stage; const q = g.toScreen((g.world.anchors[a] || {}).p); const A = g.area(); return [Math.max(A.x + 8, Math.min(A.x + A.w - 8, q[0])), Math.max(A.y + 8, Math.min(A.y + A.h - 8, q[1]))]; }, h.at || h.id); if (down) { down = [down[0] + (x - down[0]) * 0.4, down[1] + (y - down[1]) * 0.4]; await f.move(down[0] + (k % 2), down[1]); } else { down = [x, y]; await f.down(x, y); } await p.waitForTimeout(130); }
    if (down) await f.up(); await p.waitForSelector('#cap3:not([hidden])'); await settle(p); await p.click('#capBack'); await settle(p); assert.ok((await flagsOf(p, id)).length, 'relevé à la lampe'); await flags(p, (await flagsOf(p, id)).flatMap((x) => (s.hot.find((q) => q.id === x) || {}).sets || []));
  }
  assert.deepEqual((await flagsOf(p, id)).sort(), s.hot.map((h) => h.id).sort(), 'tout a été trouvé à la lampe'); await clean(p, 'fouille ' + id);
}
const flagsOf = (p, sc) => G(p, (x) => Object.keys(window.NS_APP.G.finds[x] || {}), sc);
// Refaire la photo : tourner, monter, s'approcher, jusqu'à ce que l'image et le décor se superposent.
export async function frame(p, id = 'angle') {
  await go(p, '#/scene/' + id); if (p.flat) { await tapEl(p, '#cad0'); await flags(p, ['angle_trouve']); return; } const f = await finger(p); const at = await G(p, () => { const a = window.NS3D.stage.area(); return [a.x + a.w / 2, a.y + a.h * 0.42, a.w]; });
  await p.click('#cadgo'); await p.waitForTimeout(60); assert.equal(await flag(p, 'angle_trouve'), false, 'pas de photo au hasard');
  for (let k = 0; k < 60; k++) {
    const e = await G(p, () => { const s = window.NS3D.stage, q = s.world.photo, r = s.rig; return { y: ((((q.yaw - r.yaw) % 360) + 540) % 360) - 180, p: q.pitch - r.pitch, d: r.dist / q.dist, ok: /c’est là/.test(document.querySelector('#cadn').textContent) }; }); if (e.ok) break;
    if (Math.abs(e.y) > 3 || Math.abs(e.p) > 2.5) await f.drag(at[0], at[1], Math.max(-150, Math.min(150, -e.y * 3.4)), Math.max(-120, Math.min(120, e.p * 4.2)), 8); else await f.pinch(at[0], at[1], 120, Math.max(60, Math.min(230, 120 * Math.max(0.6, Math.min(1.7, e.d))))); await p.waitForTimeout(260); await settle(p);
  }
  assert.match(await text(p, '#cadn'), /c’est là/); await p.click('#cadgo'); await wait(p, () => window.NS_APP.hasFlag('angle_trouve')); await p.waitForSelector('#cap3:not([hidden])'); assert.match(await text(p, '#cap3'), new RegExp(X.scenes.find((s) => s.id === id).hot[0].label.slice(0, 10))); await p.click('#capBack'); await settle(p); await clean(p, 'angle');
}

// ---------- Acte III ----------
export async function acte3(p) {
  await journal(p, 3); await readPieces(p, 3); await wiretap(p, 2); await bank(p);
  await dial(p, 'renee'); await flags(p, ['renee_dit']); await visit(p, 3); await search(p); await lab(p, ['manteau', 'appareil']); for (const o of ['figurine16', 'appareil']) await object(p, o); await curtain(p); await interview(p, 3);
  for (const z of ['poussiere', 'rond', 'metres']) await solved(p, z); await interview(p, 3); await confront(p, 'lecture'); await confront(p, 'camion'); await timeline(p); await replay(p);
  await walk(p, [['aime', 'atelier'], '22:54', ['aime', 'mairie'], '23:04', ['zelie', 'atelier'], '23:17', ['zelie', 'ecole']], /Impossible\. Il faut vingt-sept minutes/); await crack(p); await complet(p);
}
export function allFlags() {
  const S = new Set(); const add = (o) => (o.sets || []).forEach((f) => S.add(f)); const each = (l, f) => (l || []).forEach(f);
  each(X.scenes, (s) => s.hot.forEach(add)); each(X.ar, (a) => a.hot.forEach(add)); each(X.map.places, (q) => each(q.actions, add)); each(X.contacts, (c) => c.scripts.forEach(add)); each(X.lab, add); each(X.autopsy, (a) => a.zones.forEach(add)); each(X.objects3d, (o) => o.marks.forEach(add)); each(X.chief, (c) => c.questions.forEach((q) => q.opts.filter((o) => o.ok).forEach(add)));
  each(X.confront, (c) => c.rounds.forEach((r) => r.opts.forEach(add))); each(X.taps, add); each(X.banks, add); each(X.dna, (d) => d.candidates.forEach(add)); each(X.crack, add); each(X.walk, (w) => w.tests.forEach(add)); each(X.plan3d, (q) => q.finds.forEach(add)); each(X.cipher, (c) => c.pages.forEach(add)); for (const it of Object.values(C.interrogations)) { it.nodes.forEach(add); it.presents.forEach(add); } return [...S];
}
// La perquisition minutée : le temps court pour de vrai, la porte se referme, on négocie un retour.
export async function search(p, id = 'mairie') {
  const s = X.scenes.find((x) => x.id === id); await go(p, '#/scene/' + id); if (!p.flat) assert.equal(Object.keys(await spots(p)).length, 0, 'porte fermée : rien à toucher'); await tapEl(p, p.flat ? '#srch' : '[data-fwd="srch"]'); await wait(p, (k) => (window.NS_APP.G.windows[k] || []).length === 1, id); await settle(p);
  const first = s.hot.slice(0, 6), rest = s.hot.slice(6); for (const h of first) await see(p, h); await later(p, s.timed / 60 + 0.1); await go(p, '#/hub'); await go(p, '#/scene/' + id); assert.match(await text(p), /La porte s’est refermée/); if (!p.flat) assert.equal(Object.keys(await spots(p)).length, 0);
  await tapEl(p, p.flat ? '#nego' : '[data-fwd="nego"]'); await yes(p); await wait(p, (k) => window.NS_APP.G.windows[k].length === 2, id); await settle(p); for (const h of rest) await see(p, h); await flags(p, s.hot.flatMap((h) => h.sets || [])); await clean(p, 'perquisition');
}
// Le rideau « maintenant / cette nuit-là »
export async function curtain(p) {
  const A = X.ar[0]; await go(p, '#/ar/' + A.id); const slide = (v) => G(p, (x) => { const e = document.querySelector('#arx3'); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  if (!p.flat) { await slide(100); await settle(p); assert.equal(Object.keys(await spots(p)).length, 0, 'rideau fermé : la nuit ne se voit pas'); } for (const h of A.hot) { if (!p.flat) { await slide(0); await settle(p); } await see(p, h); } await flags(p, A.hot.flatMap((h) => h.sets)); await clean(p, 'nuit du crime');
}
export async function timeline(p) {
  const F = X.frise; await go(p, '#/frise'); for (const g of F.goal) for (const sl of F.slots) await G(p, ([a, b, v]) => { const s = document.querySelector(`[data-fp="${a}"][data-fs="${b}"]`); s.value = v; if (s.value !== v) throw new Error('lieu absent ' + v); s.onchange(); }, [g, sl, F.cells[g][sl].truth]);
  await tapEl(p, '#frck'); await wait(p, () => /La frise tient/.test(document.querySelector('#main').textContent)); assert.equal(await G(p, () => document.querySelectorAll('#main td.fr-bad').length), 0); await clean(p, 'frise');
}
// La reconstitution : une version impossible d'abord, puis la vraie ; les pions bougent sur la maquette.
export async function replay(p, faux = 'belvedere') {
  const R = X.reco[0]; await go(p, '#/reco'); const set = (c, sl, v) => G(p, ([a, b, x]) => { const s = document.querySelector(`[data-rp="${a}"][data-rs="${b}"]`); s.value = x; if (s.value !== x) throw new Error('lieu absent ' + x); s.onchange(); }, [c, sl, v]);
  for (const c of R.goal) for (const sl of R.slots) await set(c, sl, R.cells[c][sl].truth); const [c0, s0] = [R.goal[1], R.slots[2]]; const good = R.cells[c0][s0].truth; await set(c0, s0, faux); await tapEl(p, '#rck'); await p.waitForTimeout(60); assert.match(await text(p), /Impossible physiquement|Contredit par le dossier/); await set(c0, s0, good); await go(p, '#/hub'); await go(p, '#/reco');
  if (!p.flat) assert.ok(await G(p, () => Object.values(window.NS3D.stage.world.actors).filter((g) => g.visible).length >= 3), 'les pions sont sur la maquette');
  await tapEl(p, p.flat ? '#rplay' : '[data-fwd="rplay"]'); for (let i = 0; i < R.slots.length; i++) { await p.waitForTimeout(120); await p.clock.fastForward(1700); } await wait(p, () => /correspond au dossier/.test(document.querySelector('#main').textContent)); await settle(p); await clean(p, 'reconstitution');
}
// La marche chronométrée : on envoie les pions, l'horloge tourne. « moves » : [qui, où], ou l'heure à attendre avant le trajet suivant.
export async function walk(p, moves, impossible) {
  const W = X.walk[0]; const m = (t) => { const [a, b] = t.split(':').map(Number); return a * 60 + b; }; await go(p, '#/walk'); await tapEl(p, p.flat ? '#wgo' : '[data-fwd="wgo"]'); await wait(p, () => !!window.NS_APP.G.walk); const now = () => G(p, ([s, k]) => s + (Date.now() - window.NS_APP.G.walk.t0) / (k * 1000), [m(W.start), W.scale]);
  const till = async (t) => { const d = m(t) - (await now()); if (d > 0) { await p.clock.fastForward(Math.round(d * W.scale * 1000) + 200); await p.waitForTimeout(300); await settle(p); } };
  const send = async (c, to) => { if (p.flat) { await tapEl(p, `[data-wm="${c}"][data-to="${to}"]`); } else { await tapEl(p, `[data-ws="${c}"]`); await settle(p); const s = await spots(p); assert.ok(s[to], 'épingle du lieu ' + to); const f = await finger(p); await f.tap(...s[to]); } await wait(p, ([a, b]) => { const l = window.NS_APP.G.walk.pos[a]; return l[l.length - 1].to === b; }, [c, to]); };
  for (const x of moves) await (typeof x === 'string' ? till(x) : send(...x)); await till(W.end); await p.waitForTimeout(1300); await go(p, '#/hub'); await go(p, '#/walk'); await wait(p, () => window.NS_APP.G.walk.ended); await flags(p, W.tests.flatMap((t) => t.sets || [])); assert.match(await text(p), impossible); await clean(p, 'marche');
}
// L'aveu en direct : interrompre au bon moment, avec la bonne preuve.
export async function crack(p) {
  const K = X.crack[0]; await go(p, '#/crack/' + K.id); await tapEl(p, '#ctalk'); await tapEl(p, `[data-cp="${K.steps[0].proof[0]}"]`); await wait(p, (id) => (window.NS_APP.G.crack[id] || {}).miss === 1, K.id);
  for (const [i, st] of K.steps.entries()) { await tapEl(p, '#ctalk'); await p.clock.fastForward((st.pre + 1.5) * 1000); await p.waitForTimeout(200); assert.match(await text(p, '#csub'), /\S{3}/); await tapEl(p, `[data-cp="${st.proof[0]}"]`); await wait(p, ([id, n]) => window.NS_APP.G.crack[id].step === n || window.NS_APP.G.crack[id].done, [K.id, i + 1]); }
  await wait(p, () => /Aveu/.test(document.querySelector('#main').textContent)); await flags(p, K.sets); await clean(p, 'aveu');
}

// ---------- Accusation, procès, épilogue, film ----------
export async function finale(p, faux = 'fulbert') {
  await accuse(p, { ...RIGHT, qui: faux }); await wait(p, () => /result\/fail/.test(location.hash)); assert.match(await text(p), /Accusation rejetée/); await clean(p, 'accusation rejetée');
  await go(p, '#/truth'); assert.match(await text(p), /abandonnez l’enquête/); assert.doesNotMatch(await text(p), /livret|imprim/);
  await accuse(p); await wait(p, () => /Affaire résolue/.test(document.querySelector('#main').textContent)); assert.match(await text(p), /100 pts d’accusation/); const score = await G(p, () => parseInt(document.querySelector('.score').textContent, 10)); assert.ok(score >= 85, 'score ' + score); await clean(p, 'résultat');
  await go(p, '#/trial'); const T = X.trial; for (const r of T.rounds) { await tapEl(p, `[data-pl="${r.opts.findIndex((o) => o.ok)}"]`); await p.waitForTimeout(80); } await wait(p, () => /réfutées du premier coup/.test(document.querySelector('#main').textContent)); await clean(p, 'procès');
  await go(p, '#/epilogue'); await clean(p, 'épilogue'); await go(p, '#/film'); const n = X.replay.frames.length;
  for (let i = 0; i < n; i++) { await settle(p); const t = await text(p); assert.ok(t.includes(`Plan ${i + 1}/${n}`), `plan ${i + 1}`); assert.doesNotMatch(t, /undefined|NaN/); if (!p.flat) assert.equal(await G(p, () => window.NS_APP.ui3.ok), true); if (i < n - 1) await tapEl(p, p.flat ? '#fnext' : '[data-fwd="fnext"]'); } assert.match(await text(p), /Générique/); assert.match(await text(p), /Avaient vu juste dans le carnet/);
  const mem = await G(p, () => JSON.parse(localStorage.getItem('ns3d-memory-v1'))); assert.ok(mem && Object.values(mem).some((v) => v && v.solved), 'l’enquête résolue est retenue'); return score;
}
