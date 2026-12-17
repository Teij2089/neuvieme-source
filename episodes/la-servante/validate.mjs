// Validation de cohérence de « La Servante » : structure, références, réponses recalculées depuis le texte des pièces,
// horaires et alibis, calendrier, répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=2 node src/build/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EP, loadCase, puzzleHash } from '../../src/build/lib.mjs';
import { pieceText } from '../../src/render/docs.mjs';
import { normalizeAnswer, plain } from '../../src/render/typo.mjs';

const C = loadCase();
const errors = []; const warnings = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); };
const warn = (cond, msg) => { if (!cond) warnings.push(msg); };
const P = Object.fromEntries(C.pieces.map((p) => [p.id, p]));
const text = (id) => plain(pieceText(P[id], C.tablet, C.mailbox)).replace(/[  ]/g, ' ');
const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; }; // nuit : 12:00 → 35:59
const sec = (hms) => { const [h, m, s] = hms.split(':').map(Number); return h * 3600 + m * 60 + (s || 0); };
const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}${String(m % 60).padStart(2, '0')}`;
const num = (s) => parseFloat(String(s).replace(',', '.'));
const travel = (from, to) => { const t = C.travel.find((x) => (x.from === from && x.to === to) || (x.from === to && x.to === from)); if (!t) throw new Error(`Trajet inconnu ${from} → ${to}`); return t.min; };
const ans = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer]));
const MURDER = min('23:41');

// ---------- 1. Structure ----------
ok(C.suspects.length === 8, `8 suspects attendus (${C.suspects.length})`);
ok(C.suspects.some((s) => s.id === C.culprit) && C.suspects.some((s) => s.id === C.accomplice) && C.culprit !== C.accomplice, 'Coupable et complice définis et distincts');
ok(C.pieces.length >= 40 && C.pieces.length <= 55, `40 à 55 pièces attendues (${C.pieces.length})`);
ok(new Set(C.pieces.map((p) => p.id)).size === C.pieces.length, 'Identifiants de pièces uniques');
ok(C.acts.length === 3, 'Trois actes');
for (const a of [1, 2, 3]) ok(C.pieces.filter((p) => p.act === a).every((p) => p.id.startsWith('ABC'[a - 1])), `Acte ${a} : préfixe des pièces`);
const kinds = new Set(C.puzzles.map((z) => z.kind));
ok(kinds.size >= 8, `Au moins 8 types d’énigmes (${kinds.size})`);
ok(C.puzzles.length >= 12, `Au moins 12 énigmes (${C.puzzles.length})`);
ok(new Set(C.pieces.map((p) => p.type)).size >= 12, 'Supports variés (12 types au moins)');
for (const id of ['tablette', 'mdp', 'acte2', 'acte3']) ok(C.puzzles.some((z) => z.id === id), `Énigme moteur « ${id} » présente`);
for (const s of C.suspects) {
  for (const k of ['motive', 'alibi', 'secret', 'lie', 'lieReason']) ok(s[k] && s[k].length > 10, `${s.name} : champ « ${k} » manquant`);
  ok((s.liePieces || []).length, `${s.name} : pièce où apparaît le mensonge manquante`);
  if (s.id !== C.culprit) {
    ok(s.exclusionPieces.length > 0, `${s.name} : aucune pièce d’exclusion`);
    ok(C.solution.eliminations.some((e) => e.suspect === s.id), `${s.name} : absent de la preuve d’unicité`);
  }
  ok(C.statementNodes[s.id] && C.interrogations[s.id]?.nodes.some((n) => n.id === C.statementNodes[s.id]), `${s.name} : nœud de déclaration absent`);
}
for (const p of C.pieces) for (const k of ['proves', 'excludes', 'where', 'unlockedBy']) ok(p.clue && p.clue[k], `${p.id} : clue.${k} manquant`);
ok(C.pieces.filter((p) => p.type === 'phone').length === 1 && C.tablet.lockPuzzle === 'tablette', 'Téléphone : une pièce et un verrou');
ok(C.pieces.filter((p) => p.type === 'mail').length === 1 && C.mailbox.lockPuzzle === 'mdp', 'Ordinateur : une pièce et un verrou');
ok(C.ui && C.ui.storage && C.ui.storage !== 'ns', 'Stockage local distinct de l’épisode 1');

// ---------- 2. Références ----------
const allStrings = []; const walk = (v, where) => { if (typeof v === 'string') allStrings.push([v, where]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`); };
walk(C, 'case');
const refRe = /\b([ABC]\d{2})\b/g;
for (const [s, where] of allStrings) for (const m of s.matchAll(refRe)) ok(P[m[1]], `Référence à une pièce inexistante ${m[1]} dans ${where}`);
for (const z of C.puzzles) z.pieces.forEach((id) => { ok(P[id], `Énigme ${z.id} : pièce ${id} inconnue`); ok(!P[id] || P[id].act <= z.act, `Énigme ${z.id} : pièce ${id} pas encore disponible à l’acte ${z.act}`); });
for (const z of C.puzzles) for (const [pid] of z.mustContain) ok(z.pieces.includes(pid), `Énigme ${z.id} : ${pid} cité dans mustContain mais pas dans pieces`);
for (const e of C.solution.eliminations) e.pieces.forEach((id) => ok(P[id], `Élimination ${e.suspect} : pièce ${id} inconnue`));
const flagsSet = new Set(); const nodeIds = new Set();
for (const it of Object.values(C.interrogations)) { it.nodes.forEach((n) => { ok(!nodeIds.has(n.id), `Nœud d’interrogatoire dupliqué ${n.id}`); nodeIds.add(n.id); (n.sets || []).forEach((f) => flagsSet.add(f)); }); it.presents.forEach((p) => (p.sets || []).forEach((f) => flagsSet.add(f))); }
for (const [sid, it] of Object.entries(C.interrogations)) {
  ok(C.suspects.some((s) => s.id === sid), `Interrogatoire d’un suspect inconnu : ${sid}`);
  ok(it.intro && it.tooEarly && it.default, `${sid} : textes d’interrogatoire manquants`);
  for (const n of it.nodes) { (n.requires?.seen || []).forEach((id) => ok(P[id] && P[id].act <= n.act, `${n.id} : pièce requise ${id} indisponible à l’acte ${n.act}`)); (n.requires?.flags || []).forEach((f) => ok(flagsSet.has(f), `${n.id} : drapeau ${f} jamais posé`)); }
  for (const pr of it.presents) {
    ok(P[pr.piece], `${sid} : pièce présentée inconnue ${pr.piece}`);
    ok(!P[pr.piece] || P[pr.piece].act <= pr.act, `${sid} : pièce ${pr.piece} présentée avant d’être disponible`);
    (pr.requiresFlags || []).forEach((f) => ok(flagsSet.has(f), `${sid}/${pr.piece} : drapeau ${f} jamais posé`));
    if (pr.contradiction && !(pr.requiresFlags || []).length) { const st = it.nodes.find((n) => n.id === C.statementNodes[sid]); ok(st && st.act <= pr.act, `${sid}/${pr.piece} : la déclaration doit être disponible avant la contradiction`); }
  }
}
ok(C.suspects.every((s) => C.interrogations[s.id]), 'Chaque suspect a un arbre d’interrogatoire');
{
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('arbogast_confession'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois contradictions requises');
  for (const f of conf.requires.flags) ok(C.interrogations[C.culprit].presents.some((p) => (p.sets || []).includes(f) && p.act <= conf.act), `Aveu : drapeau ${f} atteignable`);
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('duroc_confession')), 'Aveu du complice présent');
}

// ---------- 3. Pièces orphelines ----------
const used = new Set();
C.puzzles.forEach((z) => z.pieces.forEach((id) => used.add(id)));
C.timeline.forEach((t) => t.src.forEach((id) => used.add(id)));
C.suspects.forEach((s) => [...s.exclusionPieces, ...(s.liePieces || [])].forEach((id) => used.add(id)));
Object.values(C.interrogations).forEach((it) => it.presents.forEach((p) => used.add(p.piece)));
JSON.stringify(C.solution).replace(refRe, (m) => used.add(m));
for (const p of C.pieces) ok(used.has(p.id) || p.redHerring, `Pièce orpheline : ${p.id}`);

// ---------- 4. Énigmes : réponses recalculées depuis les documents ----------
for (const z of C.puzzles) {
  ok(z.hints.length === 3, `${z.id} : 3 indices requis`);
  ok(!z.hints.slice(0, 2).some((h) => normalizeAnswer(h).includes(normalizeAnswer(z.answer)) && z.answer.length > 3), `${z.id} : la réponse apparaît dans les indices 1 ou 2`);
  if (z.input === 'choice') ok(z.choices.some((c) => c[0] === z.answer), `${z.id} : réponse absente des choix`);
  if (z.input === 'multi') { ok(z.answer.split(',').sort().join(',') === z.answer, `${z.id} : réponse multiple non triée`); z.answer.split(',').forEach((a) => ok(z.choices.some((c) => c[0] === a), `${z.id} : ${a} absent des choix`)); }
  if (z.input.startsWith('digits')) ok(/^\d+$/.test(z.answer) && z.answer.length === +z.input.slice(-1), `${z.id} : longueur du code`);
  for (const [pid, s] of z.mustContain) ok(text(pid).includes(s), `${z.id} : « ${s} » introuvable dans ${pid}`);
}
ok(C.puzzles.filter((z) => z.gate).map((z) => z.gate).sort().join() === '2,3', 'Deux verrous de fin d’acte (2 et 3)');
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
{ // code du téléphone : l'année de l'incendie à l'envers
  ok(/l’année où tout a brûlé, à l’envers/.test(text('A05')), 'A05 : règle du code absente');
  const years = [...text('A13').matchAll(/\b(1[89]\d\d)\b/g)].map((m) => m[1]);
  const fire = text('A13').match(/(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d{1,2} \p{L}+ (\d{4}) : en pleine répétition, un incendie/u);
  ok(fire, 'A13 : date de l’incendie introuvable');
  if (fire) ok([...fire[1]].reverse().join('') === ans.tablette, 'Code du téléphone non déductible');
  ok(!years.includes('1789') && !/téléphone/i.test(text('A13')), 'A13 : aucune autre année trompeuse, pas de mention du téléphone');
  ok(/trente-neuf ans/.test(text('A16')) && 2026 - 39 === 1987, 'Le discours confirme l’année (il y a trente-neuf ans)');
}
{ // le corps a été déplacé
  ok(/très peu de sang/.test(text('A01')) && /ayant abondamment saigné/.test(text('A02')) && /une seule petite tache de sang/.test(text('A03')), 'Sang : plaie abondante mais sol presque propre');
  ok(/poussière grise/.test(text('A01')) && /graisse noire/.test(text('A01')) && /Sciure/.test(text('B02')), 'Traces au dos absentes du dessous');
  ok(ans.deplace === 'deplace', 'Réponse « déplacé »');
}
{ // bougie : verrou de l'acte I
  const len = num(text('A07').match(/Longueur neuve : (\d+(?:,\d+)?) cm/)[1]);
  const rate = num(text('A07').match(/(\d+(?:,\d+)?) cm par heure/)[1]);
  const stub = num(text('A01').match(/Longueur restante mesurée : (\d+(?:,\d+)?) cm/)[1]);
  const out = text('A08').match(/il était (\d+) h (\d+)/);
  ok(len === C.candle.length && rate === C.candle.rate && stub === C.candle.stub, 'Bougie : données cohérentes avec case.candle');
  ok(/neuves à chaque représentation/.test(text('A07')) && /neuve/.test(text('B15')), 'La bougie était neuve');
  ok(num(text('A05').match(/longueur restante (\d+(?:,\d+)?) cm/)[1]) === stub && /12,5 cm/.test(text('A03')), 'Longueur restante identique dans A03, A05');
  const lit = min(`${out[1].padStart(2, '0')}:${out[2]}`) - Math.round((len - stub) / rate * 60);
  ok(fmt(lit) === ans.acte2, `Allumage calculé ${fmt(lit)} ≠ ${ans.acte2}`);
  ok(/Aucune allumette ni aucun briquet/.test(text('A05')), 'La victime n’avait pas d’allumettes');
  ok(text('A07').includes('22 h 55') && /\| 12|12$/.test(text('A07')) || /\b12\b/.test(text('A07')), 'Boîte de 12 bougies à 22 h 55');
}
{ // timecode : heure du coup et cohérence de toute la piste
  const start = text('B05').match(/lancé l’enregistrement à (\d+) h (\d+) pile/);
  const t0 = (+start[1]) * 3600 + (+start[2]) * 60;
  const at = (tc) => { const s = (t0 + sec(tc)) % 86400; return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}`; };
  ok(/timecode du fichier démarre à 00:00:00/.test(text('B05')), 'Timecode à zéro au lancement');
  ok(at('04:11:07').replace(':', '') === ans.coup, `Coup calculé ${at('04:11:07')} ≠ ${ans.coup}`);
  ok(fmt(MURDER) === ans.coup, 'Heure du meurtre cohérente');
  ok(at('03:35:10') === '23:05', 'Discours à 23 h 05');
  ok(at('03:54:02') === '23:24' && C.tablet.calls.some((c) => /23:24/.test(c[0]) && /Gilles/.test(c[2])), 'Appel de 23 h 24 entendu sur la piste');
  ok(at('04:59:10') === '00:29' && /00:29/.test(text('B09')), 'Coupure générale à 0 h 29');
  ok(at('06:05:12') === '01:35' && text('C05').includes('01:35'), 'Retour par le quai à 1 h 35');
  ok(at('06:10:40') === '01:40' && at('06:18:00') === '01:48', 'Descente du corps 1 h 40 – 1 h 48');
  ok(at('06:19:05') === '01:49' && at('06:20:10') === '01:50' && fmt(MURDER) && ans.acte2 === '0150', 'Trappe à 1 h 49, allumette à 1 h 50');
  const pile = text('B05').match(/Autonomie : (\d+) h (\d+)/);
  ok(/19 h 15/.test(text('B05')) && min('19:15') + (+pile[1]) * 60 + (+pile[2]) === min(at('06:25:00')), 'Fin de pile HF (19 h 15 + 6 h 40) = timecode 06:25:00');
  const H = C.tablet.health.rows;
  ok(H.find((r) => r[0] === '23:39')[1] === '+5' && H.find((r) => r[0] === '01:48')[1] === '0' && H.find((r) => r[0] === '01:49')[1] === '−1', 'Altimètre : galerie, plateau, dessous');
  ok(new Set(H.filter((r) => min(r[0]) >= min('23:39')).map((r) => r[2])).size === 1, 'Aucun pas après 23 h 39');
  ok(/\+14,5 m \(5 étages\)/.test(text('B12')) && /−3,5 m \(1 étage\)/.test(text('B12')), 'Niveaux de la coupe cohérents avec l’altimètre');
}
{ // porteuse 14 : 81 kg
  const g = num(text('B04').match(/Une gueuse pèse (\d+(?:,\d+)?) kg/)[1]);
  const row = P.B04.content.rows.find((r) => r[0] === '14'); const before = +row[2];
  const after = +text('B03').match(/contient (\d+) gueuses/)[1];
  const weight = num(text('B01').match(/Poids : (\d+) kg/)[1]);
  ok((after - before) * g === weight && String(weight) === ans.porteuse, `Porteuse : (${after} − ${before}) × ${g} ≠ ${ans.porteuse}`);
  for (const r of P.B04.content.rows) ok(Math.abs(num(r[2]) * g - num(r[3])) < 0.01, `B04 : poids de la porteuse ${r[0]}`);
  const stock = +P.B04.content.table2.rows[0][2]; const left = +text('B03').match(/en contient (\d+)/)[1];
  ok(stock - left === after - before + 1, 'Une septième gueuse manque : l’arme');
  ok(/12 cm sur 7 cm/.test(text('B01')) && /40 × 12 × 7 cm/.test(text('B04')) && /12 × 7 cm/.test(text('C02')), 'Arme : dimensions de la gueuse = plaie');
  ok(/à l’aplomb du bord avant de la trappe 3/.test(text('B04')) && /trappe 3/.test(text('B12')), 'La porteuse 14 descend au-dessus de la trappe 3');
}
{ // retour par le quai
  const rows = P.A06.content.rows.map((r) => [min(r[0]), r[2]]);
  ok(!rows.some(([t, e]) => e === 'Entrée' && t > min('00:31') && t < min('06:48')), 'Aucune entrée au digicode entre 0 h 31 et 6 h 48');
  ok(/aucune ouverture ni intrusion/.test(text('B09')) && /exutoires de désenfumage n’ont pas été ouverts/.test(text('B09')), 'Façade et exutoires fermés');
  ok(/long grincement aigu/.test(text('A10')) && /Long grincement métallique, aigu/.test(text('B06')), 'Grincement reconnaissable');
  ok(/2 exemplaires/.test(text('A15')) && /B\. Lescure ; R\. Duroc/.test(text('A15')), 'Deux clés du quai');
  ok(/porte du quai de déchargement/.test(text('A05')) && /restée sur le corps/.test(text('C06')), 'La clé de la victime est restée à l’intérieur');
  ok(ans.decors === 'quai' && ans.manoeuvre === C.accomplice, 'Accès par le quai, clé du complice');
}
{ // véritable auteur, mot de passe, carnet
  ok(/Il est de celui que l’incendie nous a pris/.test(text('B11')) && /seule victime de l’incendie/.test(text('B10')), 'Auteur : seul mort de l’incendie');
  const m = text('B10').match(/(\p{Lu}\p{Ll}+) (\p{Lu}\p{Ll}+), 29 ans/u);
  ok(m && normalizeAnswer(m[2]) === ans.acte3, 'Nom du véritable auteur déductible');
  ok(/son nom, puis l’année où nous l’avons perdu/.test(text('B11')) && normalizeAnswer(ans.acte3 + '1987') === ans.mdp, 'Mot de passe déductible');
  ok(!/Vidal/i.test(JSON.stringify(P.A13)) && !C.pieces.filter((p) => p.act === 1).some((p) => /Vidal/.test(JSON.stringify(p))), 'Le nom de Vidal n’apparaît pas à l’acte I');
  const code = text('C13').match(/((?:\d-\d ?){9})/)[1].trim();
  const names = Object.fromEntries(P.C14.content.rows.map((r) => [r[0], r[1]]));
  const dec = code.split(' ').map((pair) => { const [n, k] = pair.split('-').map(Number); return names[n][k - 1]; }).join('');
  ok(dec === ans.carnet, `Carnet déchiffré « ${dec} » ≠ ${ans.carnet}`);
  ok(/rang de la lettre dans son nom/.test(text('C13')) && /programme de la saison 1986-1987/.test(text('C13')), 'Clé du carnet indiquée');
  ok(/Souffleur : Jean-Baptiste Corvin/.test(text('C14')) && /drame en vers de Simon Vidal/.test(text('C14')), 'Le programme désigne Vidal et le souffleur');
  ok(/Sélène/.test(text('A13')) && names[4] === 'SELENE', 'Mêmes personnages en 1987 et en 2026');
}
{ // contradictions de l'acte I
  const th = (w) => C.tablet.threads.find((t) => t.with.startsWith(w));
  ok(/aucune nouvelle de lui après le discours/.test(text('A09')) && th('Claire').msgs.some((m) => m[0] === 'in' && /21\/11 23:40/.test(m[1])), 'Claire : réponse de 23 h 40');
  ok(/je ne lui ai pas parlé après son discours/.test(text('A11')) && C.tablet.calls.some((c) => /23:24/.test(c[0]) && /Gilles/.test(c[2]) && c[1] === 'entrant'), 'Arbogast : appel de 23 h 24');
  ok(/Je ne suis jamais revenue au théâtre/.test(text('A12')) && P.A06.content.rows.some((r) => r[0] === '23:22' && /Code 04/.test(r[1])), 'Inès : code 04 à 23 h 22');
  ok(ans.contra === 'A09,A11,A12', 'Contradictions de l’acte I');
  ok(C.interrogations.claire.presents.some((p) => p.piece === 'A14' && p.contradiction && p.act === 1) && C.interrogations.arbogast.presents.some((p) => p.piece === 'A14' && p.contradiction && p.act === 1) && C.interrogations.ines.presents.some((p) => p.piece === 'A06' && p.contradiction && p.act === 1), 'Contradictions jouables dans l’application à l’acte I');
}

// ---------- 5. Horaires et alibis ----------
const T = C.timeline.map((t) => { const m = t.t.match(/^(\d\d)\/(\d\d)(?:\/(\d{4}))?(?: (\d\d):(\d\d))?$/); ok(m, `Chronologie : format ${t.t}`); const y = m[3] ? +m[3] : 2026; return { ...t, abs: Date.UTC(y, +m[2] - 1, +m[1], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0) }; });
for (let i = 1; i < T.length; i++) ok(T[i].abs >= T[i - 1].abs, `Chronologie non triée : ${T[i].t}`);
{
  // Duroc : console en régie à 23 h 40 et 23 h 43
  const r = travel('regie', 'galerie');
  ok(/23:40/.test(text('B09')) && /23:43/.test(text('B09')) && /depuis son pupitre, en régie/.test(text('B09')), 'Duroc : enregistrements console');
  ok(min('23:40') + r > MURDER && min('23:43') - r < MURDER, 'Duroc : impossible d’être sur la galerie à 23 h 41');
  // Kerboul et Corvin : photos du foyer
  const fo = travel('foyer', 'galerie');
  ok(text('C08').includes('23:40:12') && text('C08').includes('23:42:30') && /exacte à la seconde/.test(text('C08')), 'Photos du foyer horodatées');
  ok(sec('23:40:12') + fo * 60 > sec('23:41:07') && sec('23:42:30') - fo * 60 < sec('23:41:07'), 'Kerboul et Corvin : galerie hors d’atteinte');
  ok(/Kerboul/.test(P.C08.content.plates[2].caption) && /Corvin/.test(P.C08.content.plates[2].caption) && /Corvin/.test(P.C08.content.plates[3].caption) && /Kerboul/.test(P.C08.content.plates[3].caption), 'Kerboul et Corvin sur les deux clichés');
  ok(ans.photo === 'corvin,kerboul', 'Photos : Corvin et Kerboul');
  // Claire : taxi
  ok(/23:33/.test(text('C09')) && /23:45/.test(text('C09')) && /sans arrêt/.test(text('C09')), 'Claire : taxi 23 h 33 – 23 h 45 sans arrêt');
  ok(min('23:33') < MURDER && min('23:45') > MURDER, 'Claire dans le taxi à 23 h 41');
  ok(/12, rue des Tanneurs/.test(text('C09')) && /12, rue des Tanneurs/.test(text('B17')), 'La dépose est chez Kerboul');
  // Inès et Malo : direct vidéo
  ok(/23:32/.test(text('C10')) && /23:58/.test(text('C10')) && min('23:32') < MURDER && min('23:58') > MURDER, 'Inès et Malo : direct 23 h 32 – 23 h 58');
  ok(min('23:24') + travel('licorne', 'moderne') <= min('23:32'), 'Inès : sortie 23 h 24 → Moderne avant 23 h 32');
  ok(/01:47/.test(text('C10')) && min('01:47') > min('01:40') && min('01:47') < min('01:48'), 'Malo : au Moderne pendant la descente du corps');
  // Sorel : télépéage
  ok(/23:26:40/.test(text('C08')) && /23:58/.test(text('C09')), 'Sorel : départ 23 h 26, péage 23 h 58');
  ok(MURDER + travel('artistes', 'galerie') + travel('licorne', 'peage') > min('23:58'), 'Sorel : impossible d’être sur la galerie à 23 h 41 et au péage à 23 h 58');
  ok(min('23:26') + travel('licorne', 'peage') <= min('23:58'), 'Sorel : trajet 23 h 26 → péage cohérent');
  // Arbogast : aucune alibi, chaîne d'indices
  ok(/23:18:05/.test(text('C08')) && min('23:18') < min('23:24'), 'Arbogast quitte le foyer à 23 h 18');
  ok(/23:44/.test(text('C05')) && min('23:44') > MURDER, 'Appel à Duroc après le meurtre');
  ok(min('23:31') + travel('artistes', 'galerie') <= MURDER, 'Arbogast : entrée 23 h 31 → galerie avant 23 h 41');
  ok(min('23:35') + 4 <= min('23:39') && C.tablet.health.rows.some((r) => r[0] === '23:39'), 'Lescure atteint la galerie à 23 h 39');
  // Fin de nuit
  ok(/0 h 41/.test(text('C15')) && /1 h pile/.test(text('C15')) && min('00:31') + travel('licorne', 'cenacle') <= min('00:41'), 'Cénacle : 0 h 41 – 1 h');
  ok(min('01:00') + travel('licorne', 'cenacle') <= min('01:35'), 'Cénacle → théâtre avant 1 h 35');
  ok(/02:08/.test(text('C05')) && /02:20/.test(text('C04')) && min('02:08') + travel('licorne', 'liondor') <= min('02:20'), 'Arbogast : théâtre 2 h 08 → hôtel 2 h 20');
  ok(min('01:15') < min('01:35') && /vers 1 h 15/.test(text('B08')) && /à 1 h 10/.test(text('B07')), 'Les alibis de fin de nuit sont démentis');
  ok(ans.alibis === 'B07,B08', 'Alibis : B07 et B08');
  ok(/ne couvre que l’intérieur du théâtre/.test(text('C05')), 'La picocellule prouve la présence dans le théâtre');
  ok(/cachemire bleu marine/.test(text('C02')) && /bleu marine, 100 % cachemire/.test(text('C06')) && /identiques/.test(text('C07')), 'Fibres de l’arme = manteau d’Arbogast');
}
for (const p of C.pieces) { const tx = text(p.id); for (const m of tx.matchAll(/\b(\d{1,2})[:h](\d{2})\b/g)) ok(+m[1] < 24 && +m[2] < 60, `${p.id} : heure invalide ${m[0]}`); }
{ // calendrier
  const J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi)) {
    const mo = MOIS.indexOf(m[3].toLowerCase());
    const y = m[4] ? +m[4] : (/1987/.test(str) && mo === 2 ? 1987 : 2026);
    const d = new Date(Date.UTC(y, mo, +m[2]));
    ok(J[d.getUTCDay()] === m[1].toLowerCase(), `Jour de la semaine erroné : « ${m[0]} » (${y}) dans ${where}`);
  }
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(\d\d)\/(\d\d)\/(\d{4})\b/g)) { const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); ok(d.getUTCDate() === +m[1], `Date invalide ${m[0]} dans ${where}`); }
  for (const [s, where] of allStrings) for (const m of s.matchAll(/0\d(?: \d\d){4}/g)) ok(/^(06 39 98|04 65 71)/.test(m[0]), `Numéro non fictif ${m[0]} dans ${where}`);
  ok(2026 - 63 === 1963 && 1987 - 1963 === 24 && /Gilles Arbogast, 24 ans/.test(text('B10')) && /Bertrand Lescure, 23 ans/.test(text('B10')), 'Âges de 1987 cohérents');
}

// ---------- 6. Accusation ----------
const A = C.accusation.questions;
ok(A.reduce((s, q) => s + q.points, 0) === 100, 'Total des points ≠ 100');
A.forEach((q) => ok(q.choices.some((c) => c[0] === q.answer), `Accusation ${q.id} : réponse absente`));
ok(A.find((q) => q.id === 'qui').answer === C.culprit, 'Accusation : mauvais coupable');
ok(A.find((q) => q.id === 'complice').answer === C.accomplice, 'Accusation : mauvais complice');
ok(A.find((q) => q.id === 'qui').choices.length === C.suspects.length, 'Accusation : tous les suspects proposés');
ok(A.find((q) => q.id === 'quand').answer === 't' + ans.coup, 'Accusation : heure = timecode');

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
  if (/\.(id|type|profile|duo|trio|ill|scene|input|answer|kind|salt|screen|lockPuzzle|culprit|accomplice|storage)$/.test(where) || !/\s/.test(s)) continue;
  warn(!/ ,|  |\s\.(?!\.)/.test(s), `Espace mal placée dans ${where} : « ${s.slice(0, 60)} »`);
  warn(!/'/.test(s), `Apostrophe droite dans ${where}`);
  warn(!/"/.test(s), `Guillemets droits dans ${where}`);
  warn(!/\.\.\./.test(s), `Points de suspension à remplacer par … dans ${where}`);
  warn(!/« [^»]*$/.test(s) || /»/.test(s) || /\n/.test(s), `Guillemet ouvrant sans fermant dans ${where}`);
}

// ---------- 9. Données publiques sans réponses en clair ----------
const dataJs = path.join(EP.docs, 'data.js');
if (fs.existsSync(dataJs)) {
  const d = fs.readFileSync(dataJs, 'utf8');
  const pub = d.replace(/"locked":\{[\s\S]*?\},"(ui|accusation)"/, '"$1"');
  ok(pub.length < d.length, 'Bloc chiffré repéré dans data.js');
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!pub.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans data.js`);
  for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(plain(p.title).slice(0, 40)), `Titre de ${p.id} lisible en clair`);
  for (const s of [...C.meta.secrets, 'Vidal', 'VIDAL']) ok(!pub.includes(s), `Indice verrouillé lisible en clair : ${s}`);
} else warnings.push('data.js absent : lancez la construction avant la validation pour contrôler les fuites.');

console.log(`Validation de « ${C.meta.title} » : ${checks} contrôles, ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
console.log(`  ${C.suspects.length} suspects · ${C.pieces.length} pièces · ${C.puzzles.length} énigmes (${kinds.size} types) · ${C.timeline.length} événements chronologiques`);
errors.forEach((e) => console.log('  ✗ ' + e));
warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
if (warnings.length > 40) console.log(`  … ${warnings.length - 40} autres avertissements`);
process.exitCode = errors.length ? 1 : 0;
