// Validation de cohérence de « Un souffle de trop » : structure, références, réponses recalculées depuis le texte des pièces
// (scaphandre, cri impossible, poids lunaire, filtres, réservoir, silences, morse, tours de garde, Terre qui tourne, alibis, mille jours),
// frise, extensions, mécaniques (ADN, réalité augmentée, plan 3D, appel du chef, reconstitution avec les téléphones,
// aveu filmé, lampe torche), répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=13 node src/build/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EP, loadCase } from '../../src/build/lib.mjs';
import { pieceText } from '../../src/render/docs.mjs';
import { plain } from '../../src/render/typo.mjs';
import { illustration } from '../../src/render/illustrations.mjs';

const C = loadCase(); const X = C.ext;
const errors = []; const warnings = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); };
const warn = (cond, msg) => { if (!cond) warnings.push(msg); };
const P = Object.fromEntries(C.pieces.map((p) => [p.id, p]));
const text = (id) => plain(pieceText(P[id], null, null)).replace(/[  ]/g, ' ');
const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h) * 60 + m; };
const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}${String(m % 60).padStart(2, '0')}`;
const ans = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer]));
const digits = (s) => String(s).replace(/\D/g, '');

// ---------- 1. Structure ----------
ok(C.suspects.length === 7, `7 suspects attendus (${C.suspects.length})`);
ok(C.suspects.some((s) => s.id === C.culprit) && C.suspects.some((s) => s.id === C.accomplice) && C.culprit !== C.accomplice, 'Coupable et complice définis et distincts');
ok(C.pieces.length >= 38 && C.pieces.length <= 55, `38 à 55 pièces attendues (${C.pieces.length})`);
ok(new Set(C.pieces.map((p) => p.id)).size === C.pieces.length, 'Identifiants de pièces uniques');
ok(C.acts.length === 3, 'Trois actes');
for (const a of [1, 2, 3]) ok(C.pieces.filter((p) => p.act === a).every((p) => p.id.startsWith('ABC'[a - 1])), `Acte ${a} : préfixe des pièces`);
const kinds = new Set(C.puzzles.map((z) => z.kind));
ok(kinds.size >= 8, `Au moins 8 types d’énigmes (${kinds.size})`);
ok(C.puzzles.length >= 11, `Au moins 11 énigmes (${C.puzzles.length})`);
ok(new Set(C.puzzles.map((z) => z.id)).size === C.puzzles.length, 'Identifiants d’énigmes uniques');
ok(C.puzzles.filter((z) => z.gate === 2).length === 1 && C.puzzles.filter((z) => z.gate === 3).length === 1, 'Un verrou par fin d’acte');
for (const g of [2, 3]) { const z = C.puzzles.find((x) => x.gate === g); ok(z && z.act === g - 1, `Verrou ${g} : posé à l’acte ${g - 1}`); }
ok(new Set(C.pieces.map((p) => p.type)).size >= 10, 'Supports variés (10 types au moins, en plus du téléphone, de la carte et des scènes)');
ok(!C.tablet && !C.mailbox, 'Pas de tablette ni de messagerie verrouillées (remplacées par le téléphone de service)');
for (const s of C.suspects) {
  const honest = /^Aucun mensonge/.test(s.lie || '');
  for (const k of ['motive', 'alibi', 'secret', 'lie', ...(honest ? [] : ['lieReason'])]) ok(s[k] && s[k].length > 10, `${s.name} : champ « ${k} » manquant`);
  ok(honest || (s.liePieces || []).length, `${s.name} : pièce où apparaît le mensonge manquante`);
  if (s.id !== C.culprit) { ok((s.exclusionPieces || []).length > 0, `${s.name} : aucune pièce d’exclusion`); ok(C.solution.eliminations.some((e) => e.suspect === s.id), `${s.name} : absent de la preuve d’unicité`); }
  ok(C.statementNodes[s.id] && C.interrogations[s.id]?.nodes.some((n) => n.id === C.statementNodes[s.id]), `${s.name} : nœud de déclaration absent`);
}
for (const p of C.pieces) for (const k of ['proves', 'excludes', 'where', 'unlockedBy']) ok(p.clue && p.clue[k], `${p.id} : clue.${k} manquant`);
ok(C.ui && C.ui.storage === 'us', 'Stockage local propre à l’épisode (us)');

// ---------- 2. Drapeaux : qui les pose ----------
const flagsSet = new Set(C.puzzles.map((z) => 'z:' + z.id));
const addF = (l) => (l || []).forEach((f) => flagsSet.add(f));
for (const it of Object.values(C.interrogations)) { it.nodes.forEach((n) => addF(n.sets)); it.presents.forEach((p) => addF(p.sets)); }
X.scenes.forEach((s) => s.hot.forEach((h) => addF(h.sets)));
X.lab.forEach((l) => addF(l.sets));
X.map.places.forEach((p) => (p.actions || []).forEach((a) => addF(a.sets)));
X.contacts.forEach((c) => c.scripts.forEach((s) => addF(s.sets)));
X.confront.forEach((c) => c.rounds.forEach((r) => r.opts.forEach((o) => addF(o.sets))));
X.autopsy.forEach((a) => a.zones.forEach((z) => addF(z.sets)));
(X.dna || []).forEach((d) => d.candidates.forEach((c) => addF(c.sets)));
(X.ar || []).forEach((a) => a.hot.forEach((h) => addF(h.sets)));
(X.plan3d || []).forEach((p) => (p.finds || []).forEach((f) => addF(f.sets)));
(X.chief || []).forEach((c) => c.questions.forEach((q) => q.opts.forEach((o) => addF(o.sets))));
(X.walk || []).forEach((w) => w.tests.forEach((t) => addF(t.sets)));
(X.crack || []).forEach((k) => addF(k.sets));
const itemIds = new Set(X.items.map((i) => i.id));
const itemSources = new Set([...X.scenes.flatMap((s) => s.hot.map((h) => h.item).filter(Boolean)), ...X.autopsy.flatMap((a) => a.zones.map((z) => z.item).filter(Boolean)), ...(X.ar || []).flatMap((a) => a.hot.map((h) => h.item).filter(Boolean)), ...X.items.filter((i) => i.sample).map((i) => i.id)]);

// ---------- 3. Références ----------
const allStrings = []; const walk = (v, where) => { if (typeof v === 'string') allStrings.push([v, where]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`); };
walk(C, 'case');
for (const [s, where] of allStrings) for (const m of s.matchAll(/\b([ABC]\d{2})\b/g)) ok(P[m[1]], `Référence à une pièce inexistante ${m[1]} dans ${where}`);
for (const z of C.puzzles) z.pieces.forEach((id) => { ok(P[id], `Énigme ${z.id} : pièce ${id} inconnue`); ok(!P[id] || P[id].act <= z.act, `Énigme ${z.id} : pièce ${id} pas encore disponible à l’acte ${z.act}`); });
for (const z of C.puzzles) { ok(z.hints.length === 3, `Énigme ${z.id} : trois indices`); for (const [pid, str] of z.mustContain) { ok(z.pieces.includes(pid), `Énigme ${z.id} : ${pid} cité dans mustContain mais pas dans pieces`); ok(P[pid] && text(pid).includes(str), `Énigme ${z.id} : « ${str} » introuvable dans ${pid}`); } }
for (const z of C.puzzles.filter((x) => ['choice', 'multi'].includes(x.input))) for (const a of z.answer.split(',')) ok((z.choices || []).some((c) => c[0] === a), `Énigme ${z.id} : réponse ${a} absente des choix`);
for (const e of C.solution.eliminations) e.pieces.forEach((id) => ok(P[id], `Élimination ${e.suspect} : pièce ${id} inconnue`));
const nodeIds = new Set();
for (const [sid, it] of Object.entries(C.interrogations)) {
  ok(C.suspects.some((s) => s.id === sid), `Interrogatoire d’un suspect inconnu : ${sid}`);
  ok(it.intro && it.tooEarly && it.default, `${sid} : textes d’interrogatoire manquants`);
  for (const n of it.nodes) { ok(!nodeIds.has(n.id), `Nœud dupliqué ${n.id}`); nodeIds.add(n.id); (n.requires?.seen || []).forEach((id) => ok(P[id] && P[id].act <= n.act, `${n.id} : pièce requise ${id} indisponible`)); (n.requires?.flags || []).forEach((f) => ok(flagsSet.has(f), `${n.id} : drapeau ${f} jamais posé`)); }
  for (const pr of it.presents) {
    if (pr.piece.startsWith('@')) ok(itemIds.has(pr.piece.slice(1)), `${sid} : objet présenté inconnu ${pr.piece}`);
    else { ok(P[pr.piece], `${sid} : pièce présentée inconnue ${pr.piece}`); ok(!P[pr.piece] || P[pr.piece].act <= pr.act, `${sid} : pièce ${pr.piece} présentée avant d’être disponible`); }
    (pr.requiresFlags || []).forEach((f) => ok(flagsSet.has(f), `${sid}/${pr.piece} : drapeau ${f} jamais posé`));
  }
}
{
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('ulysse_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('apolline_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
const sec = (hms) => { const [h, m, x] = hms.split(':').map(Number); return h * 3600 + m * 60 + (x || 0); };
const trv = (a, b) => (C.travel.find((x) => x.from === a && x.to === b) || C.travel.find((x) => x.from === b && x.to === a) || {}).min;
const plan = (re) => +P.A04.content.table.rows.find((r) => re.test(plain(r[0])))[1].match(/(\d+) min/)[1];
const flat = (v) => plain(String(v)).replace(/\s/g, ' ');
const rows = (id) => P[id].content.rows.map((r) => r.map(flat));
const rowOf = (id, re) => rows(id).find((r) => r.some((c) => re.test(c)));
const field = (id, name) => flat(P[id].content.fields.find((f) => f[0] === name)[1]);
const capt = (id, i) => flat(P[id].content.plates[i].caption);
const num = (v) => parseFloat(String(v).replace(',', '.'));
const grams = (v) => +(String(v).match(/(\d+)\s*g/) || [0, NaN])[1];
const clock = (s) => { const m = String(s).match(/(\d+) h ?(\d\d)?/); return +m[1] * 60 + +(m[2] || 0); };
const HIT = min('22:44');
{ // Plan A04 = trajets du dossier
  ok(['commande', 'radio', 'infirmerie', 'cabines'].every((x) => trv('carre', x) === plan(/^Carré → poste de commande, radio, infirmerie ou cabines/)) && ['coupole', 'serre', 'reserve', 'vestiaire'].every((x) => trv('carre', x) === plan(/^Carré → coupole, serre, réserve ou vestiaire/)), 'Plan A04 : trajets depuis le carré');
  ok(plan(/^Vestiaire du sas → atelier/) === trv('vestiaire', 'atelier') && plan(/^Vestiaire du sas → sas/) === trv('vestiaire', 'sas') && plan(/^Serre → couloir/) === trv('serre', 'couloir') && plan(/^Couloir technique → sas/) === trv('couloir', 'sas') && plan(/^Couloir technique → réserve/) === trv('couloir', 'reserve') && plan(/^Couloir technique → atelier/) === trv('couloir', 'atelier') && plan(/^Couloir technique → poste de commande/) === trv('couloir', 'commande') && plan(/^Sas → grande antenne/) === trv('sas', 'antenne'), 'Plan A04 = trajets du dossier');
}
{ // Scaphandre : loquet fermé par quelqu'un d'autre, cartouche neuve
  const neuve = +text('A08').match(/Neuve, elle pèse (\d+) g/)[1], pesee = grams(capt('A03', 1));
  ok(/loquet du dos est fermé/.test(capt('A03', 0)) && /Impossible de l’atteindre toute seule/.test(text('A08')) && neuve === pesee && ans.verrou === 'cartouche,loquet', `Énigme « verrou » : ${pesee} g / ${neuve} g`);
  ok(illustration('to_combi', { v: 2 }).includes(`${pesee}`), 'La balance dessinée affiche le même poids');
  const Z = C.puzzles.find((z) => z.id === 'verrou'); ok(Z.input === 'multi' && Z.answer.split(',').every((a) => Z.choices.some((c) => c[0] === a)), 'Énigme « verrou » : choix multiples valides');
}
{ // Cri : après la fin de l'air
  const vide = sec(rowOf('A09', /Sas vide/)[0]) / 60, cri = clock(text('A13').match(/Un cri\. À (\d+ h \d+)/)[1]);
  ok(vide < cri && /Le vide ne transporte aucun son/.test(text('A08')) && /Radio du scaphandre d’Iris Belair : éteinte/.test(text('A09')) && ans.cri === 'personne' && /23 h 11/.test(text('A01')), 'Énigme « cri » : le sas est vide avant le cri');
}
{ // Un sixième
  const kg = +field('A02', 'Pesée').match(/Avec son scaphandre : (\d+) kg/)[1], nu = +field('A02', 'Pesée').match(/^(\d+) kg/)[1];
  ok(kg % 6 === 0 && String(kg / 6) === ans.onze && kg - nu === 12 && /six fois moins/.test(text('A08')), `Énigme « onze » : ${kg} ÷ 6`);
}
const per = +text('A08').match(/Une personne : (\d+) g toutes les dix minutes/)[1];
{ // Heure : ce qui manque au filtre général
  const normal = grams(rowOf('A12', /^22:14$/)[1]), last = grams(rowOf('A12', /^23:14$/)[1]); const t = fmt(min('23:14') - ((normal - last) / per) * 10);
  ok(t === ans.heure && rows('A12').filter((r) => r[0] !== '23:14').every((r) => grams(r[1]) === normal), `Énigme « heure » : ${t} ≠ ${ans.heure}`);
  const faux = 8 * per * 6; const tf = Math.round(((faux - last) / per) * 10); ok(faux === 336 && fmt(min('23:14') - tf) === '2301' && /23 h 01/.test(text('A01')) && /336 g/.test(text('A01')), 'Calcul du commandant : 336, donc 23 h 01');
  ok(/348\. Douze grammes de trop/.test(text('A14')) && normal - faux === 12, 'Cahier d’air : douze grammes de trop');
  // Rien ne donne cette heure avant le premier verrou : ni question, ni message, ni lieu.
  const quiet = (o) => (typeof o === 'string' ? !/22 h 44|22:44|2244/.test(o) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 1 || (o.when || {}).act > 1)) || Object.values(o).every(quiet));
  ok([C.acts[0], C.pieces.map((p) => ({ act: p.act, content: p.content })), C.interrogations, C.suspects.map((s) => [s.bio, s.motive, s.alibi]), ...['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone'].map((k) => X[k])].every(quiet), 'Acte I : l’heure de la mort n’est écrite nulle part avant le verrou');
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer === 't' + ans.heure && /22 h 44 : je confirme/.test(text('B01')), 'Accusation « quand » et médecin');
}
const cell = (id, re, i) => grams(rows(id).find((r) => re.test(r[0]))[i]);
{ // Filtres des pièces : la somme redonne le filtre général, et chacun respire quelque part
  const c = [1, 2, 3, 4].map((i) => [...rows('B02'), ...rows('C02')].reduce((s, r) => s + grams(r[i]), 0));
  ok(c[0] * 6 === 348 && c[0] === 8 * per + 1 + 1 && c.slice(1).every((v) => v === c[0] - per) && c[0] * 3 + c[1] * 3 === 327, `Filtres des pièces : ${c.join(' / ')} g`);
  ok(cell('B02', /^Serre/, 1) === per && cell('B02', /^Serre/, 2) === 0 && cell('B02', /^Couloir/, 1) === per && cell('B02', /^Couloir/, 2) === per, 'Vingt minutes dans le couloir technique, pendant que la serre s’arrête');
  ok(cell('B02', /^Serre/, 3) + cell('B02', /^Couloir/, 3) + cell('B02', /^Sas/, 3) === per && cell('B02', /^Couloir/, 4) + cell('C02', /^Poste de commande/, 4) === per, 'Une seule personne va de la serre au sas, puis au poste de commande');
  ok([1, 2, 3, 4].every((i) => cell('C02', /^Coupole/, i) === 0 && cell('C02', /^Cabines/, i) === 0 && cell('B02', /^Vestiaire/, i) === per && cell('C02', /^Carré/, i) === per && cell('C02', /^Atelier/, i) === per && cell('C02', /^Infirmerie/, i) === 2 * per), 'Coupole et cabines vides ; vestiaire, carré, atelier : une personne ; infirmerie : deux');
}
{ // Pièce : 38 kg de plus dans le réservoir
  const L = P.B13.content.lines.map((l) => l.map(flat)); const kg = (t) => num(L.find((l) => l[0] === t)[1]); const gain = kg('22:44') - kg('22:34');
  const tab = P.B08.content.table2.rows.map((r) => r.map(flat)); const same = tab.filter((r) => num(r[1]) === gain);
  ok(same.length === 1 && same[0][0] === 'Serre' && ans.module === 'serre' && kg('22:54') === kg('22:34'), `Énigme « module » : ${gain} kg`);
  ok(kg('23:14') - kg('23:04') === num(tab.find((r) => /^Sas/.test(r[0]))[1]) && /Quatre kilos/.test(text('B03')), 'Le sas rend ses quatre kilos');
  ok(/petits losanges/.test(text('B01')) && /grillage en losanges/.test(capt('B09', 0)) && /C’est le seul de la base/.test(capt('B09', 0)) && /sol lisse/.test(capt('A05', 0)), 'Le sol en losanges n’existe que dans la serre');
}
{ // Souffles de trop : une poule, un bébé
  const t2 = P.A08.content.table2.rows.map((r) => r.map(flat)); const ten = (re) => t2.find((r) => re.test(r[0]))[2];
  ok(t2.filter((r) => /g$/.test(r[2])).every((r) => grams(r[1]) === 6 * grams(r[2])), 'Manuel : une heure = six fois dix minutes');
  ok(ten(/poule/) === '1 g' && t2.filter((r) => r[2] === '1 g').length === 1 && [1, 2, 3, 4].every((i) => cell('B02', /^Réserve/, i) === 1) && ans.poule === 'poule', 'Énigme « poule »');
  ok(ten(/enceinte/) === '8 g' && [1, 2, 3, 4].every((i) => cell('C02', /^Cabine radio/, i) === 8) && /dix-neuvième semaine/.test(field('C08', 'Motif')) && /lui lit des histoires/.test(field('C08', 'Santé')), 'La cabine radio respire pour deux');
}
{ // Abeilles
  ok(/bouchée avec de la cire toute fraîche/.test(capt('B09', 1)) && /cire toute fraîche/.test(text('B01')) && /le soir \?[^?]*Jamais/.test(text('B06')) && /une minute/.test(text('B08')) && ans.abeilles === 'iris', 'Énigme « abeilles »');
}
const GARDES = [...rowOf('C13', /Tours de garde/)[1].matchAll(/(\d+) h – (\d+ h|minuit) : ([A-Z]\. \p{L}+)/gu)].map((m) => [+m[1], m[2] === 'minuit' ? 24 : parseInt(m[2], 10), m[3]]);
const garde = (h) => (GARDES.find(([a, b]) => h >= a && h < b) || [])[2];
{ // Voix : plus vite que la lumière, puis les tours de garde
  const lum = num(text('A08').match(/il lui faut (\d,\d) secondes/)[1]); const sil = [...text('B03').matchAll(/Silence : (\d,\d) seconde/g)].map((m) => num(m[1])); const c = rows('B12').map((r) => [r[1], num(r[3]), r[0]]);
  ok(Math.abs((2 * 384400) / 299792 - lum) < 0.1, 'Aller-retour Terre-Lune à la vitesse de la lumière');
  ok(sil.length === 3 && sil.every((s) => s < lum / 2) && c.filter((r) => r[0] === 'Rémi').every((r) => r[1] === lum) && c.filter((r) => r[0] === 'Céleste').length >= 4 && c.filter((r) => r[0] === 'Céleste').every((r) => r[1] < lum / 2) && ans.voix === 'base', 'Énigme « voix »');
  const calls = [...rowOf('C13', /^Appels de/)[1].matchAll(/(\d+) h/g)].map((m) => +m[1]); ok(calls.length === 7 && calls.every((h) => garde(h) === 'A. Marelle') && ans.huit === C.accomplice, `Énigme « huit » : ${calls.join(', ')} h`);
  ok(c.filter((r) => r[0] === 'Céleste').every((r) => garde(+r[2].match(/, (\d+) h/)[1]) === 'A. Marelle') && garde(18) === 'U. Santerre', 'Céleste parle quand Apolline est de garde ; Ulysse est seul à 18 h 02');
  ok(/23:05:10 — du couloir technique vers la cabine radio/.test(text('C13')) && /23:06:00 — de la cabine radio vers le vestiaire du sas/.test(text('C13')) && /23:06:00/.test(text('B03')), 'Le même appel, vu des deux côtés');
}
{ // Laine : morse de la Gazette
  const visible = (s) => s.replace(/\u2060/g, '').replace(/\u00a0/g, ' ');
  const alpha = Object.fromEntries(visible(P.A11.content.sidebar.paras.join(' / ')).split('/').map((x) => x.trim().split(' ')).map(([a, b]) => [b, a])); ok(Object.keys(alpha).length === 26, 'Alphabet morse complet');
  const words = [...visible(P.C04.content.plates.map((p) => p.caption).join(' ')).matchAll(/\*\*([·− /]+)\*\*/g)].map((m) => m[1].split('/').map((x) => alpha[x.trim()] || '?').join('')); ok(words.join(' ') === ans.laine, `Énigme « laine » : ${words.join(' ')}`);
  const drawn = [2, 3].map((v) => illustration('to_laine', { v })).join('').match(/data-m="[^"]+"/g).map((s) => s.slice(8, -1)).join(''); ok(drawn === words.join('').split('').map((l) => Object.entries(alpha).find(([, a]) => a === l)[0]).join(''), 'La couverture dessinée porte le même message');
}
{ // Photo : la Terre donne l'heure
  const aff = [...capt('C06', 0).matchAll(/(\d+) h : ([^.]+)\./g)].map((m) => [+m[1], m[2]]); const af = aff.filter((a) => /Afrique/.test(a[1]));
  ok(aff.length === 8 && af.length === 1 && String(af[0][0]) === ans.photo && /juste au milieu, l’Afrique/.test(capt('B10', 1)) && /22 h 41/.test(capt('B10', 0)), 'Énigme « photo »');
  ok(aff.filter(([h]) => h === 21 || h === 0).every((a) => /Pacifique/.test(a[1])), 'À 22 h 41, la Terre ne montre que de l’eau');
}
{ // Alibis : la minute de la mort est encadrée
  const em = rows('A09').filter((r) => /Présence confirmée/.test(r[1])); ok(em.map((r) => r[0]).join() === '22:40:00,22:50:00,23:00:00,23:10:00' && em.every((r) => r[2] === 'M. Novak') && /est restée fermée de 20:10 à 23:20/.test(text('A09')), 'Milan : son empreinte toutes les dix minutes');
  ok(/accroché dans la serre/.test(text('A10')) && X.ar[0].hot.some((h) => h.id === 'scaphandre' && /crochet/.test(h.text)) && /pris dans la serre \(A10\)/.test(C.solution.staging), 'Le scaphandre d’Iris était dans la serre, pas au vestiaire');
  const w = text('C13').match(/De (\d\d:\d\d) à (\d\d:\d\d) : (\d+) pièces, une toutes les (\d+) secondes/); ok(((min(w[2]) - min(w[1])) * 60) / +w[4] === +w[3] && min(w[1]) < HIT - 1 && HIT < min(w[2]) && trv('atelier', 'couloir') * 120 > +w[4], 'Wanda : 68 pièces, sans un trou');
  const d = rowOf('B04', /Patient n° 3/); const [d0, d1] = d[0].split(' à ').map(min); ok(d0 < HIT && HIT < d1 && /terre sous les ongles/.test(d[2]), 'Selma et Gustave : la partie de dames');
  const k = P.C12.content.period.match(/\d\d:\d\d:\d\d/g).map(sec); ok(k[0] / 60 < HIT && HIT < k[1] / 60 && /sans coupure/.test(P.C12.content.period) && /Personne ne traverse le carré/.test(P.C12.content.note), 'Kofi : filmé pendant la mort');
  const s = P.C12.content.rows.map((r) => r.map(flat)).filter((r) => /souffle/.test(r[1])).map((r) => sec(r[0]) / 60); ok(s.length === 2 && s[0] + 1 === HIT && s[1] + 1 <= min('22:54') && s[1] > HIT, 'Les tuyaux soufflent quand la serre se vide, puis se remplit');
  const l = text('B07').match(/en direct, de (\d+ h \d+) à (\d+ h \d+)/); ok(clock(l[1]) < HIT && HIT < clock(l[2]) && /Il était 22 h 47/.test(text('B07')) && /22 h 35/.test(text('A11')), 'Apolline : en direct');
  const cles = rows('A06'); ok(cles.filter((r) => /Couloir technique/.test(r[1])).map((r) => r[0].split(',')[0]).join() === 'Ulysse Santerre,Wanda Zielinski,Gustave Pommier' && cles.filter((r) => /clé rouge/.test(r[1])).map((r) => r[0].split(',')[0]).join() === 'Ulysse Santerre,Wanda Zielinski', 'Clés : trois pour le couloir, deux pour le panneau rouge');
  const lampe = sec(rowOf('A09', /La lampe du sas s’éteint/)[0]) / 60; ok(lampe >= min('22:54') + trv('serre', 'couloir') + trv('couloir', 'sas') && lampe < min('23:04') && min('23:04') - lampe >= cell('B02', /^Sas/, 3) / per * 10 - 1, 'La lampe s’éteint quand on arrive dans le sas');
}
{ // Samedi : l'ordre, l'antenne, la garde
  const o = clock(P.C01.content.ref.match(/18 h 02/)[0]), b = clock(text('C07').match(/Câble débranché : samedi, (\d+ h \d+)/)[1]), x = text('C07').match(/U\. Santerre, de (\d+ h \d+) à (\d+ h \d+)/);
  ok(o < clock(x[1]) && clock(x[1]) + trv('sas', 'antenne') <= b && b + trv('sas', 'antenne') <= clock(x[2]) && /Dernier message reçu : samedi, 18 h 02/.test(text('C07')) && /à 18 h 20/.test(text('C09')), 'Samedi : message, sortie, câble débranché');
  const f = field('C08', 'Derniers contrôles').match(/de (\d+ h \d+) à (\d+ h \d+)/); ok(clock(f[1]) < o && o < clock(f[2]), 'À 18 h 02, Apolline est à l’infirmerie');
  const day = (y, m, j) => Date.UTC(y, m - 1, j) / 864e5; const j1 = day(2039, 4, 27); ok(day(2042, 1, 18) - j1 + 1 === 998 && day(2042, 1, 20) - j1 + 1 === 1000 && /27 avril 2039/.test(P.C03.content.ref) && /mille jours de suite/.test(text('C03')) && /Lundi 20 janvier 2042/.test(P.A11.content.date), 'Le compte des mille jours tombe juste');
  // La Cigogne : arrivée mardi 19 h 05, un tour toutes les deux heures ; vue à 21 h 05 et 23 h 05 (rôle, vidéo), dernier passage mercredi 19 h 05.
  ok(/toutes les deux heures/.test(text('C11')) && /mardi, 19 h 05/.test(text('C11')) && /ce soir, à 19 h 05/.test(text('C11')) && /23:05:10/.test(rowOf('C12', /Une étoile/)[0]) && /21 h 05, puis à 23 h 05/.test(X.roles.list[0].secret), 'La Cigogne passe toutes les deux heures');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /en clignotant/], ['scientifique', /abeille morte/], ['interrogatoire', /est-ce qu’on est un assassin/], ['archives', /elle a ri tout de suite/]]) ok(re.test(plain(sec2[id])) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
}
{ // ---- Les sept mécaniques ----
  const actOf = (f) => Math.min(...[...C.puzzles.filter((z) => 'z:' + z.id === f).map((z) => z.act)]);
  // 1. ADN : un seul test, un seul bon profil, délai réel, objet saisi avant
  const Dn = X.dna[0]; ok(Dn && Dn.candidates.filter((c) => c.match).length === 1 && Dn.candidates.find((c) => c.match).id === C.culprit, 'ADN : un seul profil correspondant, celui du coupable');
  ok(Dn.delay >= 5 && Dn.delay <= 20 && itemIds.has(Dn.item) && itemSources.has(Dn.item), 'ADN : délai réel et prélèvement trouvable');
  ok(X.roles.list.some((r) => r.power.includes(Dn.power)), 'ADN : pouvoir connu');
  // 2. Réalité augmentée : détails atteignables par le viseur (panorama, fenêtre 4:3)
  for (const A of X.ar) {
    const half = A.vw / 2; ok(A.hot.filter((h) => h.key).length >= 3, `RA ${A.id} : au moins 3 détails clés`);
    for (const h of A.hot) { ok(h.x >= half && h.x <= A.w - half, `RA ${A.id}/${h.id} : x hors de portée du viseur`); ok(h.y >= A.h * 0.375 && h.y <= A.h * 0.625, `RA ${A.id}/${h.id} : y hors de portée du viseur`); if (h.item) ok(itemIds.has(h.item), `RA ${A.id}/${h.id} : objet inconnu`); }
  }
  // 3. Plan 3D : chaque « trouvaille » correspond au résultat réel de la recherche de passage
  const P3 = X.plan3d[0]; const rid = new Set(P3.rooms.map((r) => r.id));
  for (const d of P3.doors) { ok(rid.has(d.a) && rid.has(d.b), `Plan 3D : porte ${d.id} vers une pièce inconnue`); ok(P3.floors.some((f) => f.id === d.floor), `Plan 3D : étage de ${d.id}`); }
  const route = (who, from, to, avoid) => { const can = (dr) => dr.who === 'all' || [].concat(dr.who || []).includes(who); const seen = new Set([from]); const q = [from];
    while (q.length) { const r = q.shift(); if (r === to) return true; for (const dr of P3.doors) { if (!can(dr) || (avoid && dr.cam)) continue; if (dr.oneway && dr.a !== r && ![].concat(dr.open || []).includes(who)) continue; const nx = dr.a === r ? dr.b : dr.b === r ? dr.a : null; if (!nx || seen.has(nx)) continue; if (avoid && (P3.rooms.find((x) => x.id === nx) || {}).cam) continue; seen.add(nx); q.push(nx); } } return false; };
  for (const f of P3.finds) ok(route(f.who, f.from, f.to, !!f.avoid) === !f.none, `Plan 3D : la trouvaille ${f.id} ne correspond pas au calcul de passage`);
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_ulysse')), 'Plan 3D : le passage du coupable est une trouvaille');
  // 4. Appel de Céleste : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `Céleste ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `Céleste, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `Céleste, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'milan').scripts.some((s) => (s.when || {}).flag === 'milan_libre'), 'Défendre Milan le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok([['carre', 'commande'], ['carre', 'infirmerie'], ['carre', 'serre'], ['serre', 'couloir'], ['couloir', 'sas'], ['couloir', 'atelier'], ['couloir', 'commande'], ['vestiaire', 'atelier']].every(([a, b]) => wt(a, b) === trv(a, b)), 'Reconstitution : trajets cohérents avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('ulysse_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
  for (const [i, st] of K.steps.entries()) for (const pf of [].concat(st.proof)) { ok(deckIds.includes(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} absente du paquet`); ok(P[pf] || itemIds.has(pf) || flagsSet.has(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} introuvable`); }
  ok(X.msgs.some((m) => m.crack === K.id), 'Aveu filmé : appel vidéo qui l’ouvre');
  // 7. Fouille à la lampe : au moins une scène sombre, un objet à trouver
  const dark = X.scenes.filter((s) => s.dark); ok(dark.length >= 1 && dark.some((s) => s.hot.some((h) => h.item)), 'Lampe torche : une scène sombre avec un objet');
}

// ---------- 5. Accusation ----------
const A = C.accusation.questions;
ok(A.reduce((s, q) => s + q.points, 0) === 100, 'Total des points ≠ 100');
A.forEach((q) => ok(q.choices.some((c) => c[0] === q.answer), `Accusation ${q.id} : réponse absente`));
ok(A.find((q) => q.id === 'qui').answer === C.culprit && A.find((q) => q.id === 'complice').answer === C.accomplice, 'Accusation : coupable et complice');

// ---------- 6. Extensions ----------
const roleIds = X.roles.list.map((r) => r.id);
ok(roleIds.length === 4 && C.profiles.every((p) => roleIds.includes(p.id)), 'Un rôle par profil (4)');
for (const [n, ids] of [[2, ['A', 'B']], [3, ['terrain', 'scientifique', 'interrogatoire']]]) { const m = X.roles.map[n]; ok(m && ids.every((g) => m[g]) && new Set(ids.flatMap((g) => m[g])).size === 4, `Rôles à ${n} joueurs : les 4 rôles répartis`); }
for (const r of X.roles.list) ok(r.brief && r.secret && r.power, `Rôle ${r.id} complet`);
ok(X.chrono.minutes > 0 && /^\d\d:\d\d$/.test(X.chrono.start) && X.chrono.end.penalty > 0, 'Chrono défini');
const sms = (m) => (m.trig || {}).sm;
for (const m of X.msgs) { ok(!m.to || roleIds.includes(m.to), `Message ${m.id} : rôle destinataire inconnu`); ok(sms(m) == null || sms(m) <= X.chrono.minutes, `Message ${m.id} : après la fin du chrono`); ok(m.text || m.lines || m.variants, `Message ${m.id} : vide`); ok(['sms', 'call', 'voice', 'video'].includes(m.kind), `Message ${m.id} : type`); }
ok(X.msgs.some((m) => m.variants && m.variants.some((v) => /^ep\d/.test(v.if || ''))), 'Mémoire : au moins un message varie selon les épisodes précédents');
ok(![...X.msgs, ...X.contacts.flatMap((c) => c.scripts)].some((m) => (m.variants || []).some((v) => /:wrong/.test(v.if || '')) || /:wrong/.test((m.when || {}).mem || '')), 'Mémoire : aucune réaction à une accusation à tort (idée écartée)');
{ const nums = X.contacts.map((c) => digits(c.num)); ok(new Set(nums).size === nums.length, 'Numéros de contacts uniques');
  const findable = [...C.pieces.map((p) => text(p.id)), ...X.msgs.map((m) => (m.text || '') + ' ' + (m.num || '')), ...X.msgs.flatMap((m) => (m.variants || []).flatMap((v) => (v.lines || []).map((l) => l.t))), ...X.msgs.flatMap((m) => (m.lines || []).map((l) => l.t)), C.print.briefContext || '', ...X.roles.list.map((r) => r.secret)].map(digits).join('|');
  for (const c of X.contacts) ok(findable.includes(digits(c.num)), `Contact ${c.name} : numéro ${c.num} introuvable dans les pièces ou les messages`); }
for (const l of X.lab) { ok(itemIds.has(l.item), `Labo : objet ${l.item} inconnu`); ok(l.delay >= 5 && l.delay < 20, `Labo ${l.item} : délai ${l.delay} min hors de 5–19`); }
for (const i of X.items) ok(itemSources.has(i.id), `Objet ${i.id} : jamais trouvable (scène ou prélèvement)`);
const placeIds = new Set(X.map.places.map((p) => p.id));
for (const p of X.map.places) {
  ok(p.x >= 0 && p.x <= X.map.w && p.y >= 0 && p.y <= X.map.h, `Lieu ${p.id} hors carte`);
  (p.pieces || []).forEach((id) => ok(P[id], `Lieu ${p.id} : pièce ${id} inconnue`));
  if (p.lock?.item) ok(itemIds.has(p.lock.item), `Lieu ${p.id} : clé ${p.lock.item} inconnue`);
  if (p.lock?.flag) ok(flagsSet.has(p.lock.flag), `Lieu ${p.id} : drapeau ${p.lock.flag} jamais posé`);
  if (p.lock?.role) ok(X.roles.list.some((r) => r.power.includes(p.lock.role)), `Lieu ${p.id} : pouvoir ${p.lock.role} inconnu`);
  for (const a of p.actions || []) { ok(a.lines && a.lines.length, `Action ${a.id} : texte`); if (a.power) ok(X.roles.list.some((r) => r.power.includes(a.power)), `Action ${a.id} : pouvoir inconnu`); }
}
ok(X.map.places.some((p) => p.lock?.item) && X.map.places.some((p) => p.lock?.flag), 'Carte : au moins un lieu ouvert par une clé trouvée ailleurs et un par une énigme');
for (const s of X.scenes) {
  ok(placeIds.has(s.place), `Scène ${s.id} : lieu ${s.place} inconnu`);
  for (const h of s.hot) { ok(h.x - h.r >= 0 && h.x + h.r <= s.w && h.y - h.r >= 0 && h.y + h.r <= s.h + 1, `Scène ${s.id}/${h.id} : point hors image`); if (h.item) ok(itemIds.has(h.item), `Scène ${s.id}/${h.id} : objet ${h.item} inconnu`); }
  if (s.timed) ok(s.timed === 300, `Perquisition ${s.id} : 5 minutes`);
}
ok(X.scenes.some((s) => s.hot.some((h) => h.zoom >= 3)), 'Au moins un détail visible seulement de très près');
ok(X.scenes.filter((s) => s.timed).length >= 1, 'Une perquisition minutée');
for (const n of X.news) {
  ok(n.claims.length === 6 && n.claims.filter((c) => c.false).length >= 2 && n.claims.filter((c) => !c.false).length >= 2, `JT acte ${n.act} : 6 affirmations, vraies et fausses`);
  for (const c of n.claims) ok(/\b[ABC]\d{2}\b/.test(c.why), `JT acte ${n.act} : justification sans pièce « ${c.t.slice(0, 40)} »`);
  ok(n.lines.length >= 3, `JT acte ${n.act} : texte lu`);
}
for (const c of X.confront) {
  ok(C.suspects.some((s) => s.id === c.a) && C.suspects.some((s) => s.id === c.b), `Confrontation ${c.id} : suspects`);
  c.rounds.forEach((r, i) => { ok(r.opts.filter((o) => o.ok).length === 1, `Confrontation ${c.id}, manche ${i + 1} : une seule bonne question`); r.opts.forEach((o) => (o.requires || []).forEach((f) => ok(flagsSet.has(f), `Confrontation ${c.id} : drapeau ${f} jamais posé`))); });
}
{ // Frise : vérités cohérentes avec les preuves, trajets possibles, menteurs détectables
  const F = X.frise; const tr = (a, b) => (F.travel[a] || {})[b] ?? (F.travel[b] || {})[a];
  ok(F.goal.every((g) => F.people.some((p) => p.id === g)), 'Frise : objectif sur des personnes connues');
  for (const pe of F.people) {
    const row = F.cells[pe.id]; ok(row, `Frise : ligne ${pe.id} absente`); if (!row) continue;
    F.slots.forEach((sl, i) => {
      const c = row[sl]; ok(c && F.places.some((p) => p.id === c.truth), `Frise ${pe.id} ${sl} : vérité inconnue`);
      for (const p of c.proof) { ok(p.place === c.truth, `Frise ${pe.id} ${sl} : preuve contraire à la vérité`); (p.flags || []).forEach((f) => ok(flagsSet.has(f), `Frise ${pe.id} ${sl} : drapeau ${f} jamais posé`)); for (const m of p.text.matchAll(/\b([ABC]\d{2})\b/g)) ok(P[m[1]].act <= Math.max(p.act, F.act === 1 ? 1 : p.act), `Frise ${pe.id} ${sl} : ${m[1]} citée trop tôt`); }
      if (i) { const a = row[F.slots[i - 1]].truth, b = c.truth; const need = tr(a, b); ok(need == null || need <= min(sl) - min(F.slots[i - 1]), `Frise ${pe.id} : trajet ${a} → ${b} impossible entre ${F.slots[i - 1]} et ${sl}`); }
    });
  }
  for (const g of F.goal) ok(F.slots.every((sl) => F.cells[g][sl].proof.length), `Frise : ${g} entièrement prouvable`);
  const liars = F.people.filter((pe) => F.slots.some((sl) => { const c = F.cells[pe.id][sl]; return c.claim && c.claim.place !== c.truth && c.proof.length; })).map((p) => p.id);
  ok(liars.includes(C.culprit), `Frise : coupable démasquable (${liars.join(', ')})`);
}
{ // Film : étiquettes valides
  const R = X.replay; const qids = A.map((q) => q.id); const pz = C.puzzles.map((z) => z.id);
  ok(R.frames.length >= 8, 'Film : au moins 8 plans');
  for (const f of R.frames) for (const t of f.tags) {
    const [k, a, ...b] = t.split(':');
    if (k === 'acc') ok(qids.includes(a), `Film : question ${a} inconnue`);
    else if (k === 'hint') ok(pz.includes(a), `Film : énigme ${a} inconnue`);
    else if (k === 'frise') ok(X.frise.people.some((p) => p.id === a) && X.frise.slots.includes(b.join(':')), `Film : case de frise ${t} inconnue`);
    else if (k === 'witness') ok(R.witnesses.some((w) => w.id === a), `Film : témoin ${a} inconnu`);
    else if (k === 'search') ok(X.scenes.some((s) => s.id === a && s.timed), `Film : perquisition ${a} inconnue`);
    else if (k === 'reco') ok(X.reco[0].cast.some((c) => c.id === a) && X.reco[0].slots.includes(b.join(':')), `Film : case de reconstitution ${t} inconnue`);
    else ok(k === 'chrono', `Film : étiquette ${t} inconnue`);
  }
  for (const w of R.witnesses) ok(flagsSet.has(w.flag) && flagsSet.has(w.late), `Film : drapeaux du témoin ${w.id}`);
  ok(qids.every((q) => R.frames.some((f) => f.tags.includes('acc:' + q))), 'Film : chaque question de l’accusation est montrée');
}

// ---------- 7. Horaires, calendrier, numéros ----------
for (const p of C.pieces) { const tx = text(p.id); for (const m of tx.matchAll(/\b(\d{1,2})[:h](\d{2})\b/g)) ok(+m[1] < 24 && +m[2] < 60, `${p.id} : heure invalide ${m[0]}`); }
{
  const J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi)) {
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : 2042;
    ok(J[new Date(Date.UTC(y, mo, +m[2])).getUTCDay()] === m[1].toLowerCase(), `Jour de la semaine erroné : « ${m[0]} » dans ${where}`);
  }
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(\d\d)\/(\d\d)\/(\d{4})\b/g)) { const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); ok(d.getUTCDate() === +m[1], `Date invalide ${m[0]} dans ${where}`); }
  for (const [s, where] of allStrings) for (const m of s.matchAll(/0\d(?: \d\d){4}/g)) ok(/^(06 39 98|03 53 48)/.test(m[0]), `Numéro non fictif ${m[0]} dans ${where}`);
}

// ---------- 8. Répartition multijoueur ----------
const holder = (p, n) => (n === 2 ? p.duo : n === 3 ? (p.trio || p.profile) : p.profile);
const groups = { 2: ['A', 'B'], 3: ['terrain', 'scientifique', 'interrogatoire'], 4: C.profiles.map((p) => p.id) };
for (const [n, ids] of Object.entries(groups)) {
  for (const a of [1, 2, 3]) for (const g of ids) ok(C.pieces.some((p) => p.act === a && holder(p, +n) === g), `Acte ${a}, ${n} joueurs : aucune pièce pour ${g}`);
  const counts = ids.map((g) => C.pieces.filter((p) => holder(p, +n) === g).length);
  ok(Math.max(...counts) / Math.min(...counts) <= 1.5, `${n} joueurs : répartition déséquilibrée (${counts.join('/')})`);
  for (const p of C.pieces) ok(ids.includes(holder(p, +n)), `${p.id} : détenteur inconnu à ${n} joueurs`);
}
for (const n of [2, 3, 4]) { const cross = C.puzzles.filter((z) => new Set(z.pieces.map((id) => holder(P[id], n))).size >= 2).length; warn(cross >= 5, `${n} joueurs : énigmes exigeant de croiser plusieurs joueurs : ${cross}`); }

// ---------- 9. Typographie française ----------
for (const [s, where] of allStrings) {
  if (/\.(id|type|profile|duo|trio|ill|scene|input|answer|kind|salt|screen|culprit|accomplice|storage|sp|from|to|item|place|truth|sample|power|icon|num|emblem)$/.test(where) || !/\s/.test(s)) continue;
  warn(!/ ,|  |\s\.(?!\.)/.test(s), `Espace mal placée dans ${where} : « ${s.slice(0, 60)} »`);
  warn(!/'/.test(s), `Apostrophe droite dans ${where}`);
  warn(!/"/.test(s), `Guillemets droits dans ${where}`);
  warn(!/\.\.\./.test(s), `Points de suspension à remplacer par … dans ${where}`);
}

// ---------- 10. Données publiques sans réponses en clair ----------
const dataJs = path.join(EP.docs, 'data.js');
if (fs.existsSync(dataJs)) {
  const d = fs.readFileSync(dataJs, 'utf8');
  const pub = d.replace(/"locked":\{[\s\S]*?\},"(ui|accusation)"/, '"$1"');
  ok(pub.length < d.length, 'Bloc chiffré repéré dans data.js');
  // Les numéros d'épisode ("11", "12") ne sont pas des réponses : on les retire avant de chercher.
  const bare = pub.replace(/"episodes":\{[^}]*\}/, '').replace(/"episodes":\[[^\]]*\]/, '');
  ok(bare.length < pub.length, 'Listes d’épisodes retirées avant la recherche des réponses');
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!bare.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans data.js`);
  for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(plain(p.title).slice(0, 40)), `Titre de ${p.id} lisible en clair`);
  for (const s of [...C.meta.secrets]) ok(!pub.includes(s), `Indice verrouillé lisible en clair : ${s}`);
  for (const n of X.news.filter((x) => x.act > 1)) ok(!pub.includes(n.claims[1].t.slice(0, 30)), `JT de l’acte ${n.act} lisible en clair`);
} else warnings.push('data.js absent : lancez la construction avant la validation pour contrôler les fuites.');

console.log(`Validation de « ${C.meta.title} » : ${checks} contrôles, ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
console.log(`  ${C.suspects.length} suspects · ${C.pieces.length} pièces · ${C.puzzles.length} énigmes (${kinds.size} types) · ${X.scenes.length} scènes · ${X.msgs.length} messages · ${X.contacts.length} contacts · ${X.autopsy.length} autopsies · ${X.dna.length} test ADN · ${X.ar[0].hot.length} détails en RA · ${X.plan3d[0].finds.length} passages 3D · ${X.walk[0].tests.length} trajets · ${X.crack[0].steps.length} mensonges · ${X.trial.rounds.length} objections`);
errors.forEach((e) => console.log('  ✗ ' + e));
warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
if (warnings.length > 40) console.log(`  … ${warnings.length - 40} autres avertissements`);
process.exitCode = errors.length ? 1 : 0;
