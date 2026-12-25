// Les vues 3D d'un épisode et ce qu'on attend d'elles : une image nette, des étiquettes lisibles, une charge raisonnable.
import { C, assert, create, signal, solved, emit, go, settle, flag, state, path, fs } from './helpers.mjs';

const X = C.ext;
// dark : fouille à la torche, noire par principe ; call : l'écran d'appel, une petite fenêtre au-dessus du texte ; split : deux décors dessinés côte à côte.
export const VUES = [
  { h: '#/hub', nom: 'bureau' }, { h: '#/pieces', nom: 'dossier' }, { h: '#/suspects', nom: 'suspects' }, { h: '#/board', nom: 'tableau' }, { h: '#/map', nom: 'carte' },
  ...X.scenes.map((s) => ({ h: '#/scene/' + s.id, nom: s.id, dark: !!s.dark })), ...X.ar.map((a) => ({ h: '#/ar/' + a.id, nom: 'retour-' + a.id, split: true })),
  { h: '#/plan3d', nom: 'plan' }, { h: '#/walk', nom: 'marche' }, { h: '#/reco', nom: 'reconstitution' }, { h: '#/autopsy/au1', nom: 'mannequin' }, ...X.objects3d.map((o) => ({ h: '#/obj3d/' + o.id, nom: 'objet-' + o.id })),
  { h: '#/i/' + C.culprit, nom: 'interrogatoire', call: true }, { h: '#/tap/' + X.taps[0].id, nom: 'ecoute', call: true }, { h: '#/crack/' + X.crack[0].id, nom: 'aveu', call: true }, { h: '#/news/2', nom: 'journal', call: true }, { h: '#/chief/' + X.chief[0].id, nom: 'commandante', call: true }, { h: '#/confront/' + X.confront[0].id, nom: 'confrontation', call: true }
];
// Va droit à l'acte III, avec tous les scellés : de quoi ouvrir chaque écran sans rejouer l'épisode. Les énigmes qui ouvrent un lieu sont résolues au passage.
const portes = (act) => C.puzzles.filter((z) => z.act === act && !z.gate && X.map.places.some((q) => q.lock && q.lock.flag === 'z:' + z.id));
export async function ouvrir(p) {
  await create(p, 1, 'Camille'); await signal([p]); await solved(p, 'acte2'); await signal([p]); for (const z of portes(2)) await solved(p, z.id); await solved(p, 'acte3'); await signal([p]); for (const z of portes(3)) await solved(p, z.id);
  for (const s of X.scenes.filter((q) => q.timed)) await emit(p, 'search', { sc: s.id }); for (const s of X.scenes) for (const h of s.hot) if (h.item) await emit(p, 'find', { sc: s.id, h: h.id });
  // Les scellés qui ne viennent pas d'une scène : une zone du légiste, un geste dans un lieu, un prélèvement.
  for (const id of new Set(X.objects3d.map((o) => o.item).filter(Boolean))) {
    if ((await state(p)).items.includes(id)) continue; const au = X.autopsy.flatMap((a) => a.zones.filter((z) => z.item === id).map((z) => ({ au: a.id, z: z.id })))[0]; const ac = X.map.places.flatMap((q) => (q.actions || []).filter((a) => a.item === id).map((a) => ({ place: q.id, id: a.id })))[0];
    if (au) await emit(p, 'exam', au); else if (ac) await emit(p, 'action', ac); else await emit(p, 'sample', { item: id }); assert.ok((await state(p)).items.includes(id), 'scellé ' + id);
  }
  for (const x of X.reco[0].cast) for (const sl of X.reco[0].slots) await emit(p, 'rset', { c: x.id, s: sl, v: X.reco[0].cells[x.id][sl].truth }); assert.equal(await p.evaluate(() => Object.values(window.NS_APP.G.reco).flatMap((l) => Object.values(l)).filter(Boolean).length), X.reco[0].cast.length * X.reco[0].slots.length, 'figurines posées'); assert.equal(await flag(p, 'z:photo'), true); await go(p, '#/hub');
}
// Mesure ce que montre l'écran : image (clarté, contraste), étiquettes (taille, chevauchements, débordements), charge de dessin.
export const mesure = (p) => p.evaluate(() => {
  const s = window.NS3D.stage; if (s.asleep || !s.world) return null; const A = s.clip || s.area(); const cv = document.createElement('canvas'); s.copyTo(cv); const k = cv.width / s.w; const c = document.createElement('canvas'); c.width = 60; c.height = 80; const x = c.getContext('2d'); x.drawImage(cv, A.x * k, A.y * k, A.w * k, A.h * k, 0, 0, 60, 80); const d = x.getImageData(0, 0, 60, 80).data; let m = 0, q = 0; for (let i = 0; i < 4800; i++) { const l = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11; m += l; q += l * l; } m /= 4800;
  const T = []; for (let i = 0; i < 5; i++) { const t = performance.now(); s.render(); T.push(performance.now() - t); }
  const vis = [...document.querySelectorAll('#hot3 .hs')].filter((e) => e.style.visibility === 'visible' && !e.classList.contains('occ')); const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
  const txt = vis.flatMap((e) => [...e.querySelectorAll('.chip3, .nm')].filter((n) => n.textContent.trim() && getComputedStyle(n).visibility !== 'hidden').map((n) => ({ id: e.dataset.id, t: n.textContent.trim(), f: Math.min(...[n, ...n.querySelectorAll('span, b')].filter((z) => z.textContent.trim()).map((z) => parseFloat(getComputedStyle(z).fontSize))), ...box(n) })));
  const dots = vis.map((e) => ({ id: e.dataset.id, e: e.querySelector('.dot') || (e.querySelector('.chip3') ? null : e) })).filter((z) => z.e).map((z) => ({ id: z.id, ...box(z.e) })); const over = (l, max) => { const o = []; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j]; const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (w > 0 && h > 0 && (w * h) / Math.min(a.w * a.h, b.w * b.h) > max) o.push(a.id + ' / ' + b.id); } return o; };
  return { clair: Math.round(m), contraste: Math.round(Math.sqrt(q / 4800 - m * m)), calls: s.info.calls, tris: s.info.tris, js: Math.min(...T), ratio: s.ratio, zone: [A.w, A.h], points: vis.length, police: txt.length ? Math.min(...txt.map((t) => t.f)) : null, cachent: over(txt, 0.12), dehors: txt.filter((t) => t.x < -1 || t.x + t.w > innerWidth + 1 || t.y < 0 || t.y + t.h > innerHeight).map((t) => t.id), petits: dots.filter((t) => Math.min(t.w, t.h) < 34).map((t) => t.id) };
});
// Budgets : un téléphone d'entrée de gamme tient 60 images par seconde avec la moitié de cette charge, 30 avec le tout.
export async function verifie(p, v, o = {}) {
  await go(p, v.h); await p.waitForTimeout(120); await settle(p); if (o.shots) { fs.mkdirSync(o.shots, { recursive: true }); await p.screenshot({ path: path.join(o.shots, `${o.shots.split(path.sep).pop()}-${v.nom}.png`) }); } const m = await mesure(p); const w = v.nom + ' : '; assert.ok(m, w + 'la scène est affichée');
  const k = v.split ? 2 : 1; assert.ok(m.tris <= 160000 * k, `${w}${m.tris} triangles`); assert.ok(m.calls <= 175 * k, `${w}${m.calls} appels de dessin`); assert.ok(m.js <= 16, `${w}${m.js.toFixed(1)} ms de calcul par image`);
  if (!v.dark) { assert.ok(m.clair >= 20 && m.clair <= 215, `${w}clarté ${m.clair}`); assert.ok(m.contraste >= 14, `${w}contraste ${m.contraste}`); } assert.ok(m.zone[0] >= 280 && m.zone[1] >= (v.call ? 110 : 140), `${w}zone de la scène ${m.zone}`);
  if (m.police) assert.ok(m.police >= 10.5, `${w}texte de ${m.police} px`); assert.deepEqual(m.cachent, [], w + 'étiquettes qui se cachent'); assert.deepEqual(m.dehors, [], w + 'étiquettes hors de l’écran'); assert.deepEqual(m.petits, [], w + 'points trop petits pour un doigt'); return m;
}
