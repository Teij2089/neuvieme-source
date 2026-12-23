// Validation de cohérence de « En double aveugle » : structure, références, réponses recalculées depuis le texte des pièces
// (traces, chaleur, compteur de blouses, tube, tiroir, témoins, journal des badges, courbes, alphabet de la plaque, alibis),
// frise, extensions, mécaniques (ADN, réalité augmentée, plan 3D, appel du chef, reconstitution avec les téléphones,
// aveu filmé, lampe torche), répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=14 node src/build/validate.mjs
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
ok(C.ui && C.ui.storage === 'da', 'Stockage local propre à l’épisode (da)');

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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('quentin_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('noemie_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
const trv = (a, b) => (C.travel.find((x) => x.from === a && x.to === b) || C.travel.find((x) => x.from === b && x.to === a) || {}).min;
const plan = (re) => +P.A04.content.table.rows.find((r) => re.test(plain(r[0])))[1].match(/(\d+) min/)[1];
const flat = (v) => plain(String(v)).replace(/\s/g, ' ');
const rows = (id) => P[id].content.rows.map((r) => r.map(flat));
const rowOf = (id, re) => rows(id).find((r) => r.some((c) => re.test(c)));
const field = (id, name) => flat(P[id].content.fields.find((f) => f[0] === name)[1]);
const capt = (id, i) => flat(P[id].content.plates[i].caption);
const clock = (s) => { const m = String(s).match(/(\d+) h ?(\d\d)?/); return +m[1] * 60 + +(m[2] || 0); };
const HIT = min('22:52');
{ // Plan A04 = trajets du dossier
  ok(['direction', 'pharmacien', 'reception', 'couloir'].every((x) => trv('hall', x) === plan(/^Hall → bureau de la directrice/)) && trv('hall', 'quai') === plan(/^Hall → quai/), 'Plan A04 : trajets depuis le hall');
  ok(['medecin', 'donnees', 'sas'].every((x) => trv('couloir', x) === plan(/^Couloir arrière → bureau du médecin/)) && trv('couloir', 'technique') === plan(/salle des machines/) && ['preparation', 'remplissage'].every((x) => trv('sas', x) === plan(/^Sas → salle/)) && ['etuve', 'remplissage'].every((x) => trv('preparation', x) === plan(/^Salle de préparation → chambre tiède/)), 'Plan A04 = trajets du dossier');
}
{ // Détails : tiré par les bras, badge pris
  const Z = C.puzzles.find((z) => z.id === 'details');
  ok(/bien parallèles, vont de la porte jusqu’au corps/.test(capt('A03', 1)) && /viennent de ses talons/.test(capt('A03', 1)) && /il n’y a pas de badge/.test(capt('A03', 2)) && /on ne le quitte jamais/.test(rowOf('A08', /^1\. Le badge/)[1]) && Z.answer === 'badge,talons' && Z.input === 'multi', 'Énigme « details »');
  ok(/sol bleu\. Celui de la chambre tiède est blanc/.test(text('B01')), 'La poudre bleue vient de la salle de préparation');
}
{ // Chaleur : le corps, la pièce et le livret disent le même nombre
  const deg = (s) => +s.match(/(\d+)(?:,0)? °C/)[1]; const c = [field('A02', 'Température du corps'), capt('A05', 0), rowOf('A08', /^3\. /)[1]].map(deg);
  ok(c.every((x) => x === 37) && /Rien n’y refroidit/.test(text('A08')) && ans.chaud === 'rien' && illustration('da_sas', { v: 1 }).includes('37,0 °C'), `Énigme « chaud » : ${c.join(' / ')}`);
}
const gowns = rows('A12').map((r) => [r[0], +digits(r[1])]); const B2 = rows('B02'); const T = (s) => (/\d/.test(s) ? min(s) : 9999);
{ // Blouses : le compteur, l'écran et le journal complet racontent la même nuit
  const n = gowns.at(-1)[1] - gowns[0][1], screen = +text('A09').match(/Entrées du personnel depuis 20 h : (\d+)/)[1];
  ok(String(n) === ans.blouses && n === screen + 1, `Énigme « blouses » : ${n} blouses, ${screen} entrées`);
  ok(gowns.every(([h, v]) => v - gowns[0][1] === B2.filter((r) => T(r[0]) > min('20:00') && T(r[0]) <= min(h)).length), 'Compteur de blouses = entrées du journal complet, relevé par relevé');
  ok(B2.length === n && B2.filter((r) => r[2] !== '00').length === screen, 'Journal complet : une entrée de plus que l’écran');
  const name = { 'Sacha Rozier': '07', 'Barnabé Cordier': '04', 'Noémie Valmy': '12' }; const shown = rows('A09').filter((r) => name[r[1]]);
  const ev = B2.filter((r) => r[2] !== '00').flatMap((r) => [[r[0], r[2], 'Entrée'], [r[1], r[2], 'Sortie']]).filter((e) => /\d/.test(e[0])).sort((a, b) => T(a[0]) - T(b[0])).slice(-7);
  ok(JSON.stringify(shown.map((r) => [r[0], name[r[1]], r[2]])) === JSON.stringify(ev), 'L’écran de la porte = les derniers passages du journal, sans le badge 00');
  const wear = +digits(capt('B09', 2).match(/n° ([\d ]+)/)[1]), mine = gowns[0][1] + B2.findIndex((r) => r[0] === '22:05') + 1; ok(wear === mine && wear === 2855 && illustration('da_manche', { v: 3 }).replace(/\D/g, '').includes('2855'), `Barnabé porte la blouse de 22 h 05 : ${wear} / ${mine}`);
  ok(gowns[0][1] + B2.findIndex((r) => r[2] === '00') + 1 === 2857, 'La blouse du badge 00 est le n° 2 857');
}
{ // Heure : le tube
  const cold = +rowOf('A08', /^4\. /)[1].match(/−(\d+) °C/)[1], at = +capt('A03', 0).match(/\+(\d+) °C/)[1], per = +flat(P.A08.content.table2.rows.find((r) => /Plastique/.test(r[0]))[1]).match(/\+(\d+)/)[1], seen = clock(capt('A03', 0).match(/23 h 38/)[0]);
  const t = fmt(seen - (cold + at) / per); ok(t === ans.heure && (cold + at) % per === 0 && /en plastique/.test(capt('A03', 0)), `Énigme « heure » : ${t} ≠ ${ans.heure}`);
  const verre = +flat(P.A08.content.table2.rows.find((r) => /Verre/.test(r[0]))[1]).match(/\+(\d+)/)[1]; ok(Math.round(seen - (cold + at) / verre) === min('23:29') && /23 h 29/.test(text('A01')) && /tube en verre/.test(text('A01')), 'Calcul du rapport : le verre, donc 23 h 29');
  ok(illustration('da_zone', { v: 1 }).includes(`+${at} °C`), 'Le tube dessiné affiche la même température');
  // Rien ne donne cette heure avant le premier verrou : ni question, ni message, ni lieu.
  const quiet = (o) => (typeof o === 'string' ? !/22 h 52|22:52|2252/.test(o) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 1 || (o.when || {}).act > 1)) || Object.values(o).every(quiet));
  ok([C.acts[0], C.pieces.map((p) => ({ act: p.act, content: p.content })), C.interrogations, C.suspects.map((s) => [s.bio, s.motive, s.alibi]), ...['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone'].map((k) => X[k])].every(quiet), 'Acte I : l’heure de la mort n’est écrite nulle part avant le verrou');
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer === 't' + ans.heure && /22 h 52, me convient/.test(text('B01')), 'Accusation « quand » et légiste');
}
{ // Arme
  ok(/À l’épaule gauche, un point rouge/.test(text('B01')) && /narcoline/.test(text('B01')) && /manche gauche/.test(capt('B09', 0)) && /trois seringues de narcoline/.test(capt('B09', 1)) && /Il en manque une/.test(capt('B09', 1)) && /On n’en meurt pas/.test(text('B08')) && ans.arme === 'piqure', 'Énigme « arme »');
  const open = P.B08.content.table2.rows.map((r) => r.map(flat)).filter((r) => /minutes/.test(r[1])); ok(open.length === 1 && min(open[0][0]) > HIT && min(open[0][0]) < min('23:01'), 'La chambre tiède ne reste ouverte longtemps qu’une fois, après la mort');
}
{ // Tiroir : douze grammes, et une porte qui ne bouge pas
  const badge = +text('A06').match(/Un badge pèse (\d+) g/)[1]; const same = rows('B04').filter((r) => r[2] === `${badge} g`);
  ok(same.length === 1 && same[0][0] === '23:03' && /zone → réception/.test(same[0][1]) && same[0][3] === '—' && ans.passe === 'tiroir', `Énigme « passe » : ${badge} g`);
  ok(rows('B04').filter((r) => /tubes/.test(r[3])).every((r) => parseInt(r[2], 10) === 12 * parseInt(r[3], 10)), 'Carnet du tiroir : douze grammes par tube');
  const row = B2.find((r) => r[2] === '04' && r[0] === '22:05'); ok(row[1] === '23:10' && row[3] === 'Réception' && /en dehors de la zone/.test(text('B02')) && B2.filter((r) => r !== row).every((r) => r[3] !== 'Réception'), 'Le badge 04 sort par la réception, et lui seul');
  ok(!B2.some((r) => r !== row && [T(r[0]), T(r[1])].some((t) => t > min('23:04') && t < min('23:14'))), 'La porte du sas ne bouge pas entre 23 h 04 et 23 h 14');
}
{ // Témoins : deux tenues qui se contredisent
  ok(/gilet vert/.test(text('B05')) && /à 21 h/.test(text('B07')) && /Il n’a pas quitté ma chaise/.test(text('B07')) && /Il était en blouse, avec son masque/.test(text('B06')) && /On la jette en sortant/.test(text('A08')) && /Pas de réponse\. Pas un bruit de pas/.test(text('B03')) && /Il n’y a personne devant lui/.test(rowOf('C12', /^23:10:05$/)[1]) && ans.vu === 'personne', 'Énigme « vu »');
}
{ // Badge de secours : présence à 22 h 52
  const inside = B2.filter((r) => T(r[0]) <= HIT && HIT < T(r[1])).map((r) => r[2]); ok(inside.join() === '04,00' && ans.secours === 'b00', `Énigme « secours » : ${inside.join(' et ')}`);
  ok(/Deux clés : une pour la directrice, une pour le médecin/.test(text('A06')) && /n° 3 131/.test(capt('B10', 0)) && /n° 3 118/.test(capt('B10', 1)) && illustration('da_boite', { v: 1 }).includes('3 131') && illustration('da_boite', { v: 2 }).includes('3 118'), 'Le plomb de la boîte rouge a changé de numéro');
  ok(/n° 3 118/.test(flat(JSON.stringify(X.lab.concat(X.items, X.scenes)))) , 'L’ancien plomb est au sous-sol');
}
{ // Courbes : deux demi-tours, et les lundis
  const c = rows('C02').map((r) => r.map(Number)); const turn = (k) => c.slice(1, -1).map((r, i) => [r[0], Math.sign(r[k] - c[i][k]), Math.sign(c[i + 2][k] - r[k])]).filter((t) => t[1] !== t[2]).map((t) => [t[0] + 1, t[2]]);
  ok(JSON.stringify(turn(1)) === '[[36,-1],[43,1]]' && JSON.stringify(turn(2)) === '[[36,1],[43,-1]]' && ans.courbes === '43', `Énigme « courbes » : ${JSON.stringify([turn(1), turn(2)])}`);
  const wk = (m, j) => { const d = new Date(Date.UTC(2030, m - 1, j)); d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); return Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); };
  ok(wk(9, 2) === 36 && wk(10, 21) === 43 && wk(11, 14) === 46 && new Date(Date.UTC(2030, 9, 21)).getUTCDay() === 1 && new Date(Date.UTC(2030, 8, 2)).getUTCDay() === 1 && /21 octobre\. Remis deux choses à leur place/.test(text('A14')) && /le 2 septembre/.test(text('C09')), 'Semaines 36, 43 et 46 : 2 septembre, 21 octobre, 14 novembre');
  ok(/Boîte B : vrai médicament/.test(text('C03')) && /117 : B — 118 : A/.test(text('C03')) && /117 : B\. 118 : A\. A = le vrai/.test(capt('C05', 0)), 'Le code dit B ; l’agenda croit A');
  ok(/semaine 40.*malade 117.*: 118\./.test(capt('C06', 0)) && /semaine 44.*malade 117.*: 117\./.test(capt('C06', 1)) && illustration('da_soleil', { v: 1 }).includes('>118<') && illustration('da_soleil', { v: 2 }).includes('>117<'), 'Les soleils suivent les boîtes');
}
{ // Alphabet de la plaque
  const side = P.A11.content.sidebar.paras.map(flat).join(' '); const key = {}; for (const m of side.matchAll(/Rangée ([ABC]), puits 1 (?:à|et) \d+ : ((?:[A-Z] ?)+)\./g)) m[2].trim().split(' ').forEach((l, i) => { key[m[1] + (i + 1)] = l; });
  ok(Object.values(key).join('') === 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', `Alphabet complet (${Object.keys(key).length})`);
  const code = capt('C04', 1).split(' : ')[1].replace(/\.$/, '').split(' / ').map((w) => w.split('·').map((x) => x.replace(/\s/g, ''))); const words = code.map((w) => w.map((x) => key[x] || '?').join('')).join(' ');
  ok(words === ans.plaque, `Énigme « plaque » : ${words}`);
  const drawn = [...illustration('da_etiquette', { v: 2 }).matchAll(/data-code="([^"]+)"/g)].map((m) => m[1].split(' ')); ok(JSON.stringify(drawn) === JSON.stringify(code), 'L’étiquette dessinée porte le même message');
  ok(key.B3 === 'O' && key.A11 === 'K', 'Exemple du journal : OK');
}
{ // Noémie : le message, le tiroir, la machine
  const lect = rowOf('C13', /^Machine à lire/)[1].match(/de (\d\d:\d\d) à (\d\d:\d\d)\. Arrêt\. Reprise à (\d\d:\d\d)/).slice(1).map(min); const asked = min(rowOf('B12', /^23:01$/)[0]);
  ok(asked < lect[1] && lect[1] < min('23:09') && min('23:10') < lect[2] && lect[0] < HIT && HIT < lect[1] && /à 23:09 : « Bien sûr, monsieur Cordier/.test(text('B12')) && /côté réception à 23:09/.test(text('B04')) && /personne n’entre à la réception/.test(P.C12.content.note) && ans.sortie === C.accomplice, 'Énigme « sortie »');
  const m = rows('B12'); ok(m.slice(0, 3).every((r) => r[1] === r[1].toUpperCase() && /VOUS/.test(r[1] + (/HUIT AUTRES/.test(r[1]) ? 'VOUS' : ''))) && /Passe-le/.test(m[3][1]) && m[3][2] !== m[0][2], 'Le faux message ne ressemble pas aux autres');
  ok(asked > HIT && asked < min('23:03'), 'À 23 h 01, Barnabé est déjà mort, et le badge 00 est encore dans la zone');
}
{ // Alibis : 22 h 52 est encadrée
  ok(/22:49/.test(P.B13.content.dt) && /S\. Rozier/.test(JSON.stringify(P.B13.content.lines)) && /L\. Dubreuil/.test(JSON.stringify(P.B13.content.lines)) && trv('quai', 'hall') + trv('hall', 'couloir') + trv('couloir', 'sas') + trv('sas', 'preparation') === 6 && min('22:49') + 6 > HIT, 'Sacha et Léandre : au quai à 22 h 49, à six minutes');
  const sachaOut = T(B2.find((r) => r[0] === '21:58')[1]), cam = (re) => { const [h, m] = rowOf('C12', re)[0].split(':').map(Number); return h * 60 + m; };
  ok(sachaOut + trv('sas', 'couloir') <= cam(/Sacha Rozier sort/) && cam(/Sacha Rozier sort/) + 2 < min('22:49') && cam(/Sacha Rozier revient/) + trv('hall', 'couloir') + trv('couloir', 'sas') === min('23:14') && cam(/Léandre Dubreuil part/) + trv('hall', 'quai') < min('22:49') && min('22:49') + trv('hall', 'quai') <= cam(/Léandre Dubreuil revient/), 'La caméra du hall, le journal et le ticket s’accordent');
  const g = P.C01.content.ref.match(/(\d\d:\d\d) à (\d\d:\d\d)/).slice(1).map(min); ok(g[0] < HIT && HIT < g[1] && /Elle chante toujours/.test(text('C01')), 'Gisèle : elle chante');
  const f = rowOf('C13', /^Réunion vidéo/)[1]; const [f0, f1] = f.match(/de (\d\d:\d\d) à (\d\d:\d\d)/).slice(1).map(min); ok(f0 < HIT && HIT < f1 && /au moins une fois par minute/.test(f) && /À 22:52/.test(f) && /ne s’ouvre pas une seule fois/.test(P.C12.content.note) && /Dernière ouverture : 4 mars 2030/.test(text('C07')), 'Félicie : en réunion, clé au coffre');
  const d = rowOf('C13', /^Porte de la salle des données/)[1].match(/Entrée : (\d\d:\d\d)\. Sortie : (\d\d:\d\d)/).slice(1).map(min); ok(d[0] < HIT && HIT < d[1] && /n° 15 \(D\)/.test(rowOf('A06', /Tancrède/)[1]), 'Tancrède : salle des données');
  ok(rows('A06').filter((r) => /\(Z\)/.test(r[1])).length === 4 && rows('A06').filter((r) => r[1] === 'Aucun').length === 3, 'Badges : quatre pour la zone, trois personnes sans badge');
}
{ // Le docteur : vingt-huit minutes de musique, une fille, une clé
  const h = rowOf('C13', /^Téléphone 30 03/)[1]; const [c0, c1, h0, h1] = [...h.matchAll(/\d\d:\d\d/g)].map((m) => min(m[0])); const z = B2.find((r) => r[2] === '00').slice(0, 2).map(min);
  ok(c0 === min('22:36') && c1 === min('23:08') && h1 - h0 === 28 && h0 + trv('medecin', 'couloir') + trv('couloir', 'sas') <= z[0] && z[1] + trv('sas', 'couloir') + trv('couloir', 'medecin') <= h1 && z[0] + trv('sas', 'preparation') < HIT, 'Le docteur a le temps d’aller et de revenir pendant l’attente');
  const mob = rowOf('A06', /Kerloch/)[3]; ok(field('C08', 'À prévenir en cas d’urgence') === mob && /à dimanche, papa/.test(text('C09')) && /Il est médecin/.test(text('C11')) && /AUMONT Ysé/.test(field('C08', 'Nom et prénom')), 'Le numéro d’urgence de 117 est le portable du docteur');
  ok(/plomb gris, tout frais/.test(text('C07')) && min('23:04') <= min('23:04') && /23:04:50/.test(text('C01')) && /23:04:40/.test(text('B03')) && /souliers de cuir/.test(text('B03')) && /souliers cirés/.test(text('C11')) && /cirage/.test(capt('C05', 1)), 'La clé, les souliers et la grille');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /brillait comme un sou neuf/], ['scientifique', /odeur de poire/], ['interrogatoire', /un service peut devenir grave/i], ['archives', /échangé leur santé/]]) ok(re.test(plain(sec2[id])) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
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
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_quentin')), 'Plan 3D : le passage du coupable est une trouvaille');
  // 4. Appel de la procureure : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `La procureure ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `La procureure, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `La procureure, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'sacha').scripts.some((s) => (s.when || {}).flag === 'sacha_libre'), 'Défendre Sacha le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok([['hall', 'direction'], ['hall', 'quai'], ['hall', 'couloir'], ['couloir', 'medecin'], ['couloir', 'sas'], ['sas', 'preparation'], ['preparation', 'etuve']].every(([a, b]) => wt(a, b) === trv(a, b)) && wt('preparation', 'sas') === plan(/^Salle de préparation → sas/), 'Reconstitution : trajets cohérents avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('quentin_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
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
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : 2030;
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
