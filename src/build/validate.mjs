// Validation de cohérence de case.json : structure, références, codes déductibles des pièces,
// calculs physiques (neige, eau, montre), horaires et alibis, calendrier, répartition multijoueur, typographie.
//   node src/build/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, EP, loadCase, puzzleHash } from './lib.mjs';

// Chaque épisode a ses propres contrôles de cohérence (calculs, horaires, alibis) : episodes/<slug>/validate.mjs.
if (EP.num !== '1') { await import(path.join(ROOT, EP.dir, 'validate.mjs')); process.exit(process.exitCode || 0); }
import { pieceText } from '../render/docs.mjs';
import { normalizeAnswer, plain } from '../render/typo.mjs';

const C = loadCase();
const errors = []; const warnings = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); };
const warn = (cond, msg) => { if (!cond) warnings.push(msg); };
const P = Object.fromEntries(C.pieces.map((p) => [p.id, p]));
const text = (id) => plain(pieceText(P[id], C.tablet, C.mailbox)).replace(/[  ]/g, ' ');
const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; }; // nuit : 12:00 → 35:59
const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}${String(m % 60).padStart(2, '0')}`;
const num = (s) => parseFloat(String(s).replace(',', '.'));
const travel = (from, to, mode) => { const t = C.travel.find((x) => ((x.from === from && x.to === to) || (x.from === to && x.to === from)) && (!mode || x.mode.startsWith(mode))); if (!t) throw new Error(`Trajet inconnu ${from} → ${to}`); return t.min; };
const ans = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer]));
const MURDER = min('23:14');

// ---------- 1. Structure ----------
ok(C.suspects.length === 8, `8 suspects attendus (${C.suspects.length})`);
ok(C.suspects.some((s) => s.id === C.culprit) && C.suspects.some((s) => s.id === C.accomplice) && C.culprit !== C.accomplice, 'Coupable et complice définis et distincts');
ok(C.pieces.length >= 40 && C.pieces.length <= 55, `40 à 55 pièces attendues (${C.pieces.length})`);
ok(new Set(C.pieces.map((p) => p.id)).size === C.pieces.length, 'Identifiants de pièces uniques');
ok(C.acts.length === 3, 'Trois actes');
const kinds = new Set(C.puzzles.map((z) => z.kind));
ok(kinds.size >= 8, `Au moins 8 types d’énigmes (${kinds.size})`);
ok(C.puzzles.length >= 12, `Au moins 12 énigmes (${C.puzzles.length})`);
const types = new Set(C.pieces.map((p) => p.type));
ok(types.size >= 12, `Supports variés (${types.size} types)`);
for (const s of C.suspects) {
  for (const k of ['motive', 'alibi', 'secret', 'lie', 'lieReason']) ok(s[k] && s[k].length > 10, `${s.name} : champ « ${k} » manquant`);
  ok((s.liePieces || []).length, `${s.name} : pièce où apparaît le mensonge manquante`);
  if (s.id !== C.culprit) {
    ok(s.exclusionPieces.length > 0, `${s.name} : aucune pièce d’exclusion`);
    ok(C.solution.eliminations.some((e) => e.suspect === s.id), `${s.name} : absent de la preuve d’unicité`);
  }
}
for (const p of C.pieces) for (const k of ['proves', 'excludes', 'where', 'unlockedBy']) ok(p.clue && p.clue[k], `${p.id} : clue.${k} manquant`);
ok(C.pieces.filter((p) => p.type === 'phone').length === 1 && C.tablet && C.tablet.lockPuzzle === 'tablette', 'Tablette : une pièce et un verrou');
ok(C.pieces.filter((p) => p.type === 'mail').length === 1 && C.mailbox && C.mailbox.lockPuzzle === 'mdp', 'Messagerie : une pièce et un verrou');

// ---------- 2. Références ----------
const allStrings = []; const walk = (v, where) => { if (typeof v === 'string') allStrings.push([v, where]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`); };
walk(C, 'case');
const refRe = /\b([ABC]\d{2})\b/g;
for (const [s, where] of allStrings) for (const m of s.matchAll(refRe)) ok(P[m[1]], `Référence à une pièce inexistante ${m[1]} dans ${where}`);
for (const z of C.puzzles) z.pieces.forEach((id) => { ok(P[id], `Énigme ${z.id} : pièce ${id} inconnue`); ok(!P[id] || P[id].act <= z.act, `Énigme ${z.id} : pièce ${id} pas encore disponible à l’acte ${z.act}`); });
for (const e of C.solution.eliminations) e.pieces.forEach((id) => ok(P[id], `Élimination ${e.suspect} : pièce ${id} inconnue`));
const flagsSet = new Set(); const nodeIds = new Set();
for (const it of Object.values(C.interrogations)) { it.nodes.forEach((n) => { ok(!nodeIds.has(n.id), `Nœud d’interrogatoire dupliqué ${n.id}`); nodeIds.add(n.id); (n.sets || []).forEach((f) => flagsSet.add(f)); }); it.presents.forEach((p) => (p.sets || []).forEach((f) => flagsSet.add(f))); }
for (const [sid, it] of Object.entries(C.interrogations)) {
  ok(C.suspects.some((s) => s.id === sid), `Interrogatoire d’un suspect inconnu : ${sid}`);
  ok(it.intro && it.tooEarly && it.default, `${sid} : textes d’interrogatoire manquants`);
  for (const n of it.nodes) { (n.requires?.seen || []).forEach((id) => ok(P[id] && P[id].act <= n.act, `${n.id} : pièce requise ${id} indisponible à l’acte ${n.act}`)); (n.requires?.flags || []).forEach((f) => ok(flagsSet.has(f), `${n.id} : drapeau ${f} jamais posé`)); }
  for (const pr of it.presents) { ok(P[pr.piece], `${sid} : pièce présentée inconnue ${pr.piece}`); ok(!P[pr.piece] || P[pr.piece].act <= pr.act, `${sid} : pièce ${pr.piece} présentée avant d’être disponible`); (pr.requiresFlags || []).forEach((f) => ok(flagsSet.has(f), `${sid}/${pr.piece} : drapeau ${f} jamais posé`)); }
}
ok(C.suspects.every((s) => C.interrogations[s.id]), 'Chaque suspect a un arbre d’interrogatoire');
{ // les aveux complets doivent être atteignables (drapeaux posés par des pièces de l'acte III au plus tard)
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('antoine_confession'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois contradictions requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('vasseur_confession')), 'Aveu du complice présent');
}

// ---------- 3. Pièces orphelines ----------
const used = new Set();
C.puzzles.forEach((z) => z.pieces.forEach((id) => used.add(id)));
C.timeline.forEach((t) => t.src.forEach((id) => used.add(id)));
C.suspects.forEach((s) => [...s.exclusionPieces, ...(s.liePieces || [])].forEach((id) => used.add(id)));
Object.values(C.interrogations).forEach((it) => it.presents.forEach((p) => used.add(p.piece)));
JSON.stringify(C.solution).replace(refRe, (m) => used.add(m));
for (const p of C.pieces) ok(used.has(p.id) || p.redHerring, `Pièce orpheline : ${p.id}`);

// ---------- 4. Énigmes : réponses déductibles des documents ----------
for (const z of C.puzzles) {
  ok(z.hints.length === 3, `${z.id} : 3 indices requis`);
  ok(!z.hints.slice(0, 2).some((h) => normalizeAnswer(h).includes(normalizeAnswer(z.answer)) && z.answer.length > 3), `${z.id} : la réponse apparaît dans les indices 1 ou 2`);
  if (z.input === 'choice') ok(z.choices.some((c) => c[0] === z.answer), `${z.id} : réponse absente des choix`);
  if (z.input === 'multi') { ok(z.answer.split(',').sort().join(',') === z.answer, `${z.id} : réponse multiple non triée`); z.answer.split(',').forEach((a) => ok(z.choices.some((c) => c[0] === a), `${z.id} : ${a} absent des choix`)); }
  if (z.input.startsWith('digits')) ok(/^\d+$/.test(z.answer) && z.answer.length === +z.input.slice(-1), `${z.id} : longueur du code`);
  for (const [pid, s] of z.mustContain) ok(text(pid).includes(s), `${z.id} : « ${s} » introuvable dans ${pid}`);
  ok(puzzleHash(C.meta.salt, z.id, z.answer) !== puzzleHash(C.meta.salt, z.id, z.answer + 'x'), 'hash');
}
ok(C.puzzles.filter((z) => z.gate).map((z) => z.gate).sort().join() === '2,3', 'Deux verrous de fin d’acte (2 et 3)');
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
{ // code de la tablette : jour et mois de la disparition de Marc
  ok(/le jour et le mois où Marc nous a quittés/.test(text('A07')), 'A07 : règle du code absente');
  const m = text('A13').match(/vendredi (\d{1,2}) (\p{L}+) (\d{4}) au soir, Marc Ternier/u); ok(m, 'A13 : date de la disparition introuvable');
  if (m) ok(String(m[1]).padStart(2, '0') + String(MOIS.indexOf(m[2]) + 1).padStart(2, '0') === ans.tablette, 'Code de la tablette non déductible');
  ok(!/tablette/i.test(text('A13')), 'A13 ne doit pas citer la tablette');
}
{ // neige : régularité, cumul, empreintes de la trappe
  const S = C.snow; const dur = (min(S.end) - min(S.start)) / 60;
  ok(Math.abs(dur * S.rateCmPerHour - S.total) < 0.05, `Neige : ${dur} h × ${S.rateCmPerHour} cm/h ≠ ${S.total} cm`);
  for (const r of P.A06.content.rows) { const t = min(r[0]); if (t < min(S.start) || t > min('06:00')) continue; const exp = Math.min(S.total, Math.max(0, (Math.min(t, min(S.end)) - min(S.start)) / 60 * S.rateCmPerHour)); ok(Math.abs(num(r[2]) - exp) < 0.06, `A06 : cumul à ${r[0]} = ${r[2]}, attendu ${exp.toFixed(1)} cm`); }
  ok(text('A06').includes(`début à ${S.start.replace(':', ' h ')}`) && text('A06').includes(`fin à ${S.end.replace(/^0/, '').replace(':', ' h ')}`), 'A06 : bornes de la chute de neige');
  const depth = num(text('A03').match(/(\d+,\d+) cm de neige fraîche au fond des empreintes/)[1]);
  const exit = min(S.end) - depth / S.rateCmPerHour * 60;
  ok(fmt(exit) === ans.acte2, `Sortie de la trappe calculée ${fmt(exit)} ≠ ${ans.acte2}`);
  ok(/9 cm alentour/.test(text('A03')) && /9 cm de neige/.test(text('A01')), 'Épaisseur totale cohérente (9 cm)');
  // emplacement 14
  const left = num(text('B16').match(/ne mesure que (\d+) cm/)[1]);
  const parked = (S.total - left) / S.rateCmPerHour * 60;
  ok(String(parked) === ans.parking, `Stationnement calculé ${parked} min ≠ ${ans.parking}`);
  const arrive = min('00:35'), leave = min('02:35');
  ok(leave - arrive === parked, 'Arrivée 0 h 35 et départ 2 h 35 cohérents avec la neige manquante');
  ok(leave >= exit + 1, 'La voiture part après la sortie de la trappe');
  ok(arrive > min(S.start) && leave < min(S.end), 'Stationnement entièrement pendant la chute de neige');
  const len = num(text('B16').match(/(\d+,\d+) m × /)[1]); const car = num(text('C06').match(/Longueur : (\d+,\d+) m/)[1]);
  ok(Math.abs(len - car) <= 0.1, `Empreinte ${len} m ≠ voiture de Vasseur ${car} m`);
  ok(/Fiat 500/.test(text('B17')), 'La maire roule en Fiat 500 (trop courte pour 4,9 m)');
}
{ // montre : immersion, eau froide, changement d'eau
  const rows = P.B03.content.sections[2].table.rows.map((r) => [min(r[0]), num(r[1])]);
  const firstWarm = rows.find((r) => r[0] > min('23:20') && r[1] > 20);
  ok(firstWarm && fmt(firstWarm[0]) === ans.montre, `Changement d’eau ${firstWarm && fmt(firstWarm[0])} ≠ ${ans.montre}`);
  ok(rows.filter((r) => r[0] >= min('23:20') && r[0] < firstWarm[0]).every((r) => r[1] >= 10.8 && r[1] <= 11.6), 'Palier à 11 °C continu');
  ok(rows.filter((r) => r[0] >= min('02:00')).every((r) => r[1] === 36), 'Palier final à 36 °C (Grand Bassin)');
  ok(/23:14:22 — détection d’immersion/.test(text('B03')) && /23:14:30/.test(text('B03')), 'Heure d’immersion');
  const win = text('B01').match(/entre (\d+) h et (\d+) h (\d+) environ/);
  ok(win && MURDER >= min(`${win[1]}:00`) && MURDER <= min(`${win[2]}:${win[3]}`), 'Meurtre dans la fenêtre de l’autopsie');
  ok(firstWarm[0] > min('01:12') && min('01:24') > firstWarm[0], 'Badge 1 h 12 < corps 1 h 20 < lumière 1 h 24');
}
{ // eau des poumons → source unique
  const lung = P.B02.content.sections[0].table.rows; const val = (k) => num(lung.find((r) => r[0].startsWith(k))[1]);
  ok(/non détecté/.test(lung.find((r) => r[0].startsWith('Chlore'))[1]), 'Pas de chlore dans les poumons');
  const li = val('Lithium'), fe = val('Fer');
  const match = P.B04.content.rows.filter((r) => Math.abs(num(r[3]) - li) <= 0.3 && Math.abs(num(r[4]) - fe) <= 0.3 && num(r[2]) < 15);
  ok(match.length === 1 && match[0][1] === ans.acte3, `Source unique attendue (${match.map((r) => r[1])})`);
  ok(P.B04.content.table2.rows.every((r) => Math.abs(num(r[3]) - li) > 1), 'Aucune source exploitée ne ressemble à l’eau des poumons');
  ok(/11,0 °C/.test(text('B03')) && /11 °C/.test(text('C01')), 'Température de la source (11 °C)');
  // mot de passe
  const y = match[0][5].match(/tarie en (\d{4})/)[1];
  ok(normalizeAnswer(match[0][1] + y) === ans.mdp, 'Mot de passe non déductible');
  // carnet chiffré
  const code = text('C15').match(/((?:\d-\d ?){7})sous/)[1].trim();
  const names = Object.fromEntries(P.B04.content.rows.map((r) => [r[0], r[1]]));
  const dec = code.split(' ').map((pair) => { const [n, k] = pair.split('-').map(Number); return names[n][k - 1]; }).join('');
  ok(dec === ans.carnet, `Carnet déchiffré « ${dec} » ≠ ${ans.carnet}`);
  ok(/rang de la lettre dans le nom usuel/.test(text('C15')) && /annuaire des sources/.test(text('C15')), 'Clé du carnet indiquée');
}
{ // appel de 23 h 31 : numéro masqué
  ok(text('C05').includes('06 39 98 4• 27'), 'Numéro masqué absent de C05');
  const nums = new Set(); for (const [s] of allStrings) for (const m of s.matchAll(/06 39 98 4\d 27/g)) nums.add(m[0]);
  ok(nums.size === 2 && nums.has('06 39 98 47 27') && nums.has('06 39 98 48 27'), `Deux candidats attendus pour le masque (${[...nums]})`);
  ok(C.tablet.threads.find((t) => /Vasseur/.test(t.with)).number === '06 39 98 47 27', 'Numéro de Vasseur dans la tablette');
  ok(/06 39 98 48 27/.test(text('C12')) && /23:20 – 00:55, sans interruption/.test(text('C12')) && /23:31/.test(text('C12')), 'La maire est en visio sur son mobile à 23 h 31');
  ok(ans.appel === C.accomplice, 'L’appel désigne le complice');
  for (const [s, where] of allStrings) for (const m of s.matchAll(/0\d(?: \d\d){4}/g)) ok(/^(06 39 98|04 65 71)/.test(m[0]), `Numéro non fictif ${m[0]} dans ${where}`);
}
{ // contradictions de l'acte I
  ok(/Ni vue, ni parlé/.test(text('A10')) && C.tablet.calls.some((c) => /22:40/.test(c[0]) && /Juliette/.test(c[2])), 'Juliette : appel de 22 h 40');
  ok(/Aucune depuis la réunion de vendredi/.test(text('A11')) && C.tablet.threads.find((t) => /Antoine/.test(t.with)).msgs.some((m) => m[0] === 'in' && /J’y serai/.test(m[2])), 'Antoine : SMS « J’y serai »');
  ok(P.A05.content.rows.some((r) => r[0] === '00:50' && /Lucas/.test(r[2])), 'Lucas : badge 0 h 50');
  ok(ans.contra === 'A10,A11,A12', 'Contradictions de l’acte I');
}
{ // le badge de 1 h 12 : côté technique
  ok(/sans préciser le côté/.test(text('A05')), 'Lecteur du bassin sans côté');
  const cam = P.B09.content.rows.map((r) => min(r[0]));
  ok(!cam.some((t) => t >= min('01:08') && t <= min('01:20')), 'Aucun passage filmé autour de 1 h 12');
  ok(/aucune coupure/.test(text('B09')), 'Caméra C-3 sans coupure');
  ok(ans.acces === 'technique', 'Côté du badge');
}
ok(/Corps encore tiède/.test(text('A02')) && /36,0 °C/.test(text('A01')) && ans.heure === 'eau', 'Estimation du médecin invalidée par l’eau à 36 °C');

// ---------- 5. Horaires et alibis ----------
const T = C.timeline.map((t) => { const m = t.t.match(/^(\d\d)\/(\d\d)(?:\/(\d{4}))?(?: (\d\d):(\d\d))?$/); ok(m, `Chronologie : format ${t.t}`); const y = m[3] ? +m[3] : 2026; return { ...t, abs: Date.UTC(y, +m[2] - 1, +m[1], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0) }; });
for (let i = 1; i < T.length; i++) ok(T[i].abs >= T[i - 1].abs, `Chronologie non triée : ${T[i].t}`);
for (const t of C.timeline) t.src.forEach((id) => ok(P[id], `Chronologie : source ${id} inconnue`));
const reach = travel('chaufferie', 'capucins') + 2; // escalier + tunnel, au plus vite
{ // un seul suspect peut être à la galerie à 23 h 14
  // Paul : enregistrements sur un poste utilisable seulement sur place
  ok(/23:13/.test(text('C10')) && /23:21/.test(text('C10')) && /utilisable que sur place/.test(text('C10')), 'Paul : enregistrements 23 h 13 et 23 h 21');
  ok(min('23:13') + travel('thermes', 'etude') + reach > MURDER && min('23:21') - travel('thermes', 'etude') - reach < MURDER, 'Paul : impossible d’être à la galerie à 23 h 14');
  // Juliette et Lucas : sur scène
  const scene = text('C08').match(/de (\d+) h (\d+) à (\d+) h (\d+)\. Personne/);
  ok(scene && min(`${scene[1]}:${scene[2]}`) < MURDER && min(`${scene[3].padStart(2, '0')}:${scene[4]}`) > MURDER, 'Juliette et Lucas sur scène à 23 h 14');
  ok(/23:10:41/.test(text('C08')), 'Photo horodatée à 23 h 10');
  const lucasLeaves = min(`${scene[3].padStart(2, '0')}:${scene[4]}`) + 1;
  ok(lucasLeaves + travel('thermes', 'kursaal', 'à pied') <= min('00:50'), 'Lucas : Kursaal → Thermes à pied avant le badge de 0 h 50');
  // Nadia : validations horaires à 50 min
  ok(['23:00', '00:00', '01:00', '02:00'].every((h) => text('C09').includes(h)), 'Nadia : validations horaires');
  ok(min('23:00') + travel('thermes', 'staure') > MURDER && min('02:00') + travel('thermes', 'staure') > min('02:25'), 'Nadia : trop loin pour 23 h 14 comme pour 2 h 25');
  // Marion : visio depuis chez elle à partir de 23 h 20
  ok(MURDER + reach + travel('thermes', 'vignes') > min('23:20'), 'Marion : impossible d’être à la galerie à 23 h 14 et chez elle à 23 h 20');
  // Arnaud : consultation 23 h 05 – 23 h 18
  ok(/23:05 – 23:18/.test(text('C13')) && /23:11/.test(text('C13')), 'Arnaud : consultation pendant le meurtre');
  // Vasseur : à l'hôtel
  ok(/23:05/.test(text('C04')) && /M\. Vasseur \(ch\. 7\) passe au salon|monte à sa chambre/.test(text('C04')), 'Vasseur : monte à 23 h 05');
  ok(/23:00 – 00:30/.test(text('C05')) && /Vaulnay-Parc/.test(text('C05')), 'Vasseur : borne de l’hôtel jusqu’à 0 h 30');
  // Antoine : aucun alibi, borne des Thermes à 23 h 31
  ok(/Fermeture du bar/.test(text('C04')) && min('22:45') < min('23:00'), 'Le bar est fermé avant 23 h');
  ok(/23:31/.test(text('C05')) && /Vaulnay-Thermes/.test(text('C05')), 'Antoine : borne des Thermes à 23 h 31');
  ok(min('23:31') > MURDER && min('23:21') > MURDER, 'Appel et perte de réseau après le meurtre');
}
{ // trajets du complice
  ok(min('00:25') + travel('thermes', 'hotel', 'voiture') === min('00:35'), 'Vasseur : hôtel 0 h 25 → parking 0 h 35');
  ok(min('02:35') + travel('thermes', 'hotel', 'voiture') === min('02:45'), 'Vasseur : parking 2 h 35 → hôtel 2 h 45');
  ok(/00:36 – 02:34/.test(text('C05')), 'Vasseur : téléphone aux Thermes pendant le stationnement');
  ok(min('02:25') + travel('thermes', 'forges') <= min('02:41'), 'Antoine : trappe 2 h 25 → rue des Forges avant 2 h 41');
  ok(/42/.test(text('B05')) && /45/.test(text('B06')) && /pointure 42/.test(text('B15')) && /pointure 45/.test(text('B15')), 'Pointures 42 et 45');
}
for (const p of C.pieces) { const tx = text(p.id); for (const m of tx.matchAll(/\b(\d{1,2})[:h](\d{2})\b/g)) ok(+m[1] < 24 && +m[2] < 60, `${p.id} : heure invalide ${m[0]}`); }
{ // jours de la semaine cohérents avec le calendrier
  const J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi)) {
    const mo = MOIS.indexOf(m[3].toLowerCase());
    const y = m[4] ? +m[4] : (/2011/.test(str) ? 2011 : mo === 11 ? 2025 : 2026);
    const d = new Date(Date.UTC(y, mo, +m[2]));
    ok(J[d.getUTCDay()] === m[1].toLowerCase(), `Jour de la semaine erroné : « ${m[0]} » (${y}) dans ${where}`);
  }
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(\d\d)\/(\d\d)\/(\d{4})\b/g)) { const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); ok(d.getUTCDate() === +m[1], `Date invalide ${m[0]} dans ${where}`); }
}

// ---------- 6. Accusation ----------
const A = C.accusation.questions;
ok(A.reduce((s, q) => s + q.points, 0) === 100, 'Total des points ≠ 100');
A.forEach((q) => ok(q.choices.some((c) => c[0] === q.answer), `Accusation ${q.id} : réponse absente`));
ok(A.find((q) => q.id === 'qui').answer === C.culprit, 'Accusation : mauvais coupable');
ok(A.find((q) => q.id === 'complice').answer === C.accomplice, 'Accusation : mauvais complice');
ok(A.find((q) => q.id === 'qui').choices.length === C.suspects.length, 'Accusation : tous les suspects proposés');

// ---------- 7. Répartition multijoueur ----------
const holder = (p, n) => (n === 2 ? p.duo : n === 3 ? (p.trio || p.profile) : p.profile);
const groups = { 2: ['A', 'B'], 3: ['terrain', 'scientifique', 'interrogatoire'], 4: C.profiles.map((p) => p.id) };
for (const [n, ids] of Object.entries(groups)) {
  for (const a of [1, 2, 3]) for (const g of ids) ok(C.pieces.some((p) => p.act === a && holder(p, +n) === g), `Acte ${a}, ${n} joueurs : aucune pièce pour ${g}`);
  const counts = ids.map((g) => C.pieces.filter((p) => holder(p, +n) === g).length);
  ok(Math.max(...counts) / Math.min(...counts) <= 1.5, `${n} joueurs : répartition déséquilibrée (${counts.join('/')})`);
  for (const p of C.pieces) ok(ids.includes(holder(p, +n)), `${p.id} : détenteur inconnu à ${n} joueurs`);
}
for (const p of C.pieces.filter((x) => x.profile === 'archives')) ok(['terrain', 'scientifique', 'interrogatoire'].includes(p.trio), `${p.id} : pièce Archives sans répartition à 3`);
for (const n of [2, 3, 4]) { const cross = C.puzzles.filter((z) => new Set(z.pieces.map((id) => holder(P[id], n))).size >= 2).length; ok(cross >= 7, `${n} joueurs : énigmes exigeant de croiser plusieurs joueurs : ${cross}`); }

// ---------- 8. Typographie française ----------
for (const [s, where] of allStrings) {
  if (/\.(id|type|profile|duo|trio|ill|scene|input|answer|kind|salt|screen|lockPuzzle|culprit|accomplice)$/.test(where) || !/\s/.test(s)) continue;
  warn(!/ ,|  |\s\.(?!\.)/.test(s), `Espace mal placée dans ${where} : « ${s.slice(0, 60)} »`);
  warn(!/'/.test(s), `Apostrophe droite dans ${where}`);
  warn(!/"/.test(s), `Guillemets droits dans ${where}`);
  warn(!/\.\.\./.test(s), `Points de suspension à remplacer par … dans ${where}`);
  warn(!/[a-zé](«|»)[a-z]/i.test(s), `Guillemets collés dans ${where}`);
  warn(!/« [^»]*$/.test(s) || /»/.test(s) || /\n/.test(s), `Guillemet ouvrant sans fermant dans ${where}`);
}

// ---------- 9. Données publiques sans réponses en clair ----------
const dataJs = path.join(EP.docs, 'data.js');
if (fs.existsSync(dataJs)) {
  const d = fs.readFileSync(dataJs, 'utf8');
  const pub = d.replace(/"locked":\{[\s\S]*?\},"(ui|accusation)"/, '"$1"');
  ok(pub.length < d.length, 'Bloc chiffré repéré dans data.js');
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!pub.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans docs/data.js`);
  for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(plain(p.title).slice(0, 40)), `Titre de ${p.id} lisible en clair`);
  for (const s of ['Lucas TERNIER', 'Si tu fais ça', '06 39 98 4• 27', C.meta.truthCode, 'CAPUCINS1931']) ok(!pub.includes(s), `Indice verrouillé lisible en clair : ${s}`);
} else warnings.push('docs/data.js absent : lancez npm run build avant validate pour contrôler les fuites.');

// ---------- Rapport ----------
console.log(`Validation de « ${C.meta.title} » : ${checks} contrôles, ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
console.log(`  ${C.suspects.length} suspects · ${C.pieces.length} pièces · ${C.puzzles.length} énigmes (${kinds.size} types) · ${C.timeline.length} événements chronologiques`);
errors.forEach((e) => console.log('  ✗ ' + e));
warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
if (warnings.length > 40) console.log(`  … ${warnings.length - 40} autres avertissements`);
process.exit(errors.length ? 1 : 0);
