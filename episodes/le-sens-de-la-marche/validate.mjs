// Validation de cohérence de « Le sens de la marche » : structure, références, réponses recalculées depuis le texte des pièces
// (chaussons secs, profondeur des traces, cirage, point kilométrique, marteau, sens du train, recul, alibis, clés, réveils),
// frise, extensions, mécaniques (ADN, réalité augmentée, plan 3D, appel du chef, reconstitution avec les téléphones,
// aveu filmé, lampe torche), répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=12 node src/build/validate.mjs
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
ok(C.ui && C.ui.storage === 'sm', 'Stockage local propre à l’épisode (sm)');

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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('alban_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('delphine_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
const sec = (hms) => { const [h, m, x] = hms.split(':').map(Number); return h * 3600 + m * 60 + (x || 0); };
const trv = (a, b) => (C.travel.find((x) => x.from === a && x.to === b) || C.travel.find((x) => x.from === b && x.to === a) || {}).min;
const plan = (re) => +P.A04.content.table.rows.find((r) => re.test(plain(r[0])))[1].match(/(\d+) min/)[1];
const rows = (id) => P[id].content.rows.map((r) => r.map((c) => plain(String(c))));
const rowOf = (id, re) => rows(id).find((r) => r.some((c) => re.test(c)));
const field = (id, name) => plain(P[id].content.fields.find((f) => f[0] === name)[1]);
const num = (v) => parseFloat(String(v).replace(',', '.'));
const HIT = sec('00:47:00');
{ // Plan A04 = trajets du dossier
  ok(plan(/^Voiture 11/) === trv('infirmerie', 'service') && plan(/^Locomotive/) === trv('loco', 'service') && plan(/^Compartiment de service → bar/) === trv('service', 'bar') && plan(/^Bar → cabines/) === trv('bar', 'cabines') && plan(/^Cabines → voiture 15/) === trv('cabines', 'v15') && plan(/^Voiture 15 → fourgon/) === trv('v15', 'fourgon') && plan(/en portant quelqu’un/) === trv('fourgon', 'sapin') && plan(/les mains vides/) === trv('sapin', 'fourgon') && plan(/^Bar → grand sapin/) === trv('bar', 'sapin'), 'Plan A04 = trajets du dossier');
}
{ // Feutre et traces : on l'a porté
  ok(/feutre est sec et propre/.test(plain(P.A03.content.plates[1].caption)) && /Un pas dans la neige, et il est trempé/.test(text('A08')) && ans.feutre === 'porte', 'Énigme « feutre » : chaussons secs, donc porté');
  const d = P.A05.content.plates.slice(1).map((p) => +plain(p.caption).match(/(\d+) cm/)[1]); ok(d[0] > d[1] && /aller et au retour/.test(plain(P.A05.content.plates[0].caption)) && ans.traces === 'charge', `Énigme « traces » : ${d.join(' cm / ')} cm`);
  ok(d.every((n, i) => plain(illustration('nt_traces', { v: i + 2 })).includes(`${n} cm`)), 'Traces : mêmes mesures sur les photos');
}
{ // Cirage : début + sept paires de quatre minutes = la carte du soulier
  const m = text('A09').match(/Commencé à (\d+) h (\d+)/); const pairs = P.A09.content.rows.length; const each = /Quatre minutes par paire/.test(text('A08')) ? 4 : NaN;
  const t = fmt(+m[1] * 60 + +m[2] + pairs * each); ok(pairs === 7 && t === ans.cirage, `Énigme « cirage » : ${t} ≠ ${ans.cirage}`);
  const c = plain(P.C05.content.plates[0].caption).match(/Fini à (\d+) h (\d+)/); ok(fmt(+c[1] * 60 + +c[2]) === ans.cirage && plain(illustration('nt_cabine', { v: 1 })).includes('0 h 39') && /0 h 15/.test(text('A13')) && /0 h 15/.test(text('C10')), 'Carte du soulier = calcul ; Alban ment sur 0 h 15');
}
{ // Heure : point kilométrique de la casquette
  const pk = +field('A12', 'Où').match(/PK (\d+)/)[1]; const r = rowOf('A14', /90 km\/h/); const v = 1.5; const t0 = min(r[0].slice(0, 5)); const t = fmt(t0 + (pk - num(r[1])) / v);
  ok(t === ans.heure && /1,5 km par minute/.test(text('A14')), `Énigme « heure » : ${t} ≠ ${ans.heure}`);
  // Rien ne donne cette heure avant le premier verrou : ni question, ni message, ni lieu.
  const quiet = (o) => (typeof o === 'string' ? !/0 h 47|0:47|0047/.test(o) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 1 || (o.when || {}).act > 1)) || Object.values(o).every(quiet));
  ok([C.acts[0], C.pieces.map((p) => ({ act: p.act, content: p.content })), C.interrogations, C.suspects.map((s) => [s.bio, s.motive, s.alibi]), ...['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone'].map((k) => X[k])].every(quiet), 'Acte I : l’heure du coup n’est écrite nulle part avant le verrou');
  const n = rowOf('A14', /Ralentit/); ok(num(r[1]) + (min(n[0].slice(0, 5)) - t0) * v === num(n[1]) && min(n[0].slice(0, 5)) > min('00:47'), 'Enregistreur : positions et vitesse concordent');
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer === 't' + ans.heure && /0 h 47 : je confirme/.test(text('B01')), 'Accusation « quand » et médecin');
}
{ // Arme : ronde, 3 cm, ébréchée
  ok(/ronde, de 3 cm de large/.test(text('B01')) && /ébréché/.test(text('B01')) && /Ronde, 3 cm de large, ébréchée/.test(field('B08', 'Tête')) && /pointu/.test(field('B08', 'À côté')) && /carré/.test(field('B08', 'À côté')) && ans.arme === 'marteau' && /sang d’Honoré Arvieux/.test(text('C06')), 'Énigme « arme »');
}
{ // Sens : couchée avant Saint-Elme, donc « l'avant » est le fourgon
  const bed = text('B06').match(/couchée à (\d+) h (\d+)/); const turn = rowOf('A14', /Saint-Elme/)[0]; ok(+bed[1] * 60 + +bed[2] < min(turn.slice(0, 5)) && /du côté de la voiture 16\. Après, elle est du côté de la voiture 11/.test(text('B10')) && /locomotive devant la voiture 11/.test(text('A04')) && ans.avant === 'fourgon', 'Énigme « avant » : le sens a changé à Saint-Elme');
  ok(/tête du train/.test(text('C02')) && /en queue, pas en tête/.test(text('C02')) && /la dernière du train/.test(text('C01')) && /en tête du train/.test(text('C03')) && /en tête du train/.test(text('C10')), '1999 : la voiture 15 était la dernière ; Alban recopie l’erreur du journal');
}
{ // Recul : deux positions, une longueur de voiture
  const a = num(rowOf('B02', /Marche arrière/)[1]), b = num(rows('B02').find((r) => /^01:58:20/.test(r[0]))[1]); const d = Math.round((a - b) * 1000);
  ok(String(d) === ans.recul && new RegExp(`^${d} mètres`).test(rowOf('B10', /Combien mesure une voiture/)[1]) && /Une longueur de voiture/.test(field('C08', 'Distance')), `Énigme « recul » : ${d} m`);
  ok(/voiture 13/.test(plain(P.B12.content.plates[0].caption)) && /voiture 12/.test(plain(P.B12.content.plates[1].caption)) && /1 h 50/.test(P.B12.content.plates[0].caption) && /3 h 20/.test(P.B12.content.plates[1].caption), 'Bonhomme de neige : avant et après le recul, une voiture d’écart');
  // Une voiture vers les petits PK : la 15 prend la place de la 16, la 12 prend celle de la 13 (locomotive côté 11, PK croissants).
  const shift = d / 26; ok(shift === 1 && 15 + shift === 16 && 12 + shift === 13, 'Géométrie du recul');
  ok(['1:57:40', '1:58:20'].every((t) => sec(t) > sec('01:56:00')) && /1 h 56/.test(field('C08', 'Heure')), 'Ordre écrit juste avant le recul');
}
{ // Lieu : la neige en papier n'existe que là
  ok(/Il n’y en a nulle part ailleurs dans le train/.test(text('B10')) && /papier de soie/.test(text('B01')) && ans.lieu === 'fourgon', 'Énigme « lieu »');
}
{ // Réveils : initiales dans l'ordre des heures ; les onze de 1999
  const L = rows('B11').sort((x, y) => min(x[2]) - min(y[2])); const w = L.map((r) => r[1].normalize('NFD').replace(/[^A-Za-z]/g, '')[0].toUpperCase()).join(''); const nf = (v) => v.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();
  ok(w === nf(ans.reveils) && w.length === 11 && w.startsWith('MERCI'), `Énigme « réveils » : ${w}`);
  ok(L.every((r) => text('C01').includes(r[1])), 'Les onze réveils sont les onze voyageurs de 1999');
  ok(min(L[5][2]) - min(L[4][2]) > 5 || /pause au milieu/.test(text('B11')), 'Réveils : la pause sépare les deux mots');
}
{ // Alibis : le coup est encadré
  const a7 = P.A07.content.ref.match(/\d:\d\d:\d\d/g).map(sec); ok(a7[0] < HIT && HIT < a7[1] && /poste fixe/.test(P.A07.content.ref) && /Un bip, trois fois/.test(text('A07')), 'Delphine : à la radio pendant le coup, et l’alarme sonne');
  const ped = rows('B13').map((r) => sec(r[0])); ok(ped.includes(HIT) && ped.every((t, i) => !i || t - ped[i - 1] === 40) && rows('B13').every((r) => /Oriol/.test(r[2])) && trv('loco', 'service') * 60 > 40, 'Gildas : la pédale toutes les 40 secondes');
  const bell = rowOf('B03', /On sonne, sans rien dire/); ok(bell[1] === '2' && sec(bell[0]) - HIT < (trv('cabines', 'v15') + trv('v15', 'fourgon')) * 60 && /à la tête du lit/.test(text('B03')), 'Hortense : sonne trop près de l’heure');
  const seal = [field('B04', 'Posé le'), field('B04', 'Coupé le')]; ok(/21 h 40/.test(seal[0]) && /2 h 35/.test(seal[1]) && /Intact/.test(field('B04', 'État')) && /Vissée/.test(field('B04', 'Fenêtre')), 'Ilan : enfermé de 21 h 40 à 2 h 35');
  const till = P.C11.content.lines.map((l) => l[0]).find((l) => /lait chaud/.test(l)).slice(0, 8); ok(HIT - sec(till) < (trv('bar', 'cabines') + trv('cabines', 'v15') + trv('v15', 'fourgon')) * 60 && /empreinte de Z\. TOUSSAINT/.test(text('C11')), 'Zacharie : au bar trente secondes avant');
  const [c0, c1] = rowOf('C12', /Assise, immobile/)[0].split(' – ').map((t) => sec(t)); ok(c0 < HIT && HIT < c1, 'Clotilde : assise, endormie');
  const keys = rows('A06').filter((r) => /porte 14\/15 et fourgon/.test(r[1])).map((r) => r[0].split(',')[0]); ok(keys.length === 4 && keys.join() === 'Delphine Lachenal,Gildas Oriol,Honoré Arvieux,Alban Montclar' && /quatre trousseaux, pas un de plus/.test(text('A06')), 'Quatre trousseaux : victime, complice, conducteur, coupable');
}
{ // Portes et alarmes (C07) : deux entrées à la clé avant le coup, l'une après l'autre ; la sortie du corps ; les retours
  const R = rows('C07').map((r) => [sec(r[0]), r[1], r[2]]); const d1415 = R.filter((r) => /14\/15/.test(r[1])).map((r) => r[0]); const side = R.filter((r) => /porte de côté/.test(r[1])).map((r) => r[0]);
  ok(d1415.length === 5 && d1415[0] < d1415[1] && d1415[1] < HIT && d1415[2] > HIT && /il faut une clé à chaque passage/.test(text('C07')), 'Porte 14/15 : deux entrées avant le coup, l’une après l’autre');
  ok(side[0] < HIT && HIT < side[1] && /trois bips/.test(R.find((r) => r[0] === side[0])[2]) && side[0] > sec('00:45:10') && side[1] < sec('00:49:00'), 'Porte de côté : ouverte pendant le coup, alarme entendue à la radio');
  const del = R.find((r) => /D\. Lachenal/.test(r[2])); ok(del[0] > sec('00:49:00') && del[0] - sec('00:49:00') < 120 && del[1].includes('voiture 12'), 'Delphine efface l’alarme juste après la radio');
  ok(d1415[2] - del[0] === (trv('service', 'bar') + trv('bar', 'cabines') + trv('cabines', 'v15')) * 60 - 5 && d1415[3] > d1415[2], 'Delphine : du compartiment de service à la porte 14/15 en cinq minutes');
  ok(side[2] > sec('01:12:00') && side[3] - side[2] > 0 && side[2] + (trv('fourgon', 'sapin') + trv('sapin', 'fourgon')) * 60 <= side[3] + 60 && d1415[4] > side[3], 'Le corps sort après l’arrêt : six minutes à l’aller, trois au retour, puis la porte 14/15');
  ok(d1415[4] < sec('01:40:00') && /1 h 45/.test(text('A13')), 'Alban est rentré avant l’heure où il dit s’être réveillé');
}
{ // Mobile : il n'était pas dans le train ; douze, pas onze
  ok(/Descend téléphoner\. N’est pas remonté/.test(rowOf('C04', /Montclar/)[2]) && min(rowOf('C04', /Montclar/)[0]) < min('23:36') && /Douze vivants/.test(text('C01')) && /Onze\. Il n’y avait plus personne/.test(text('C03')) && /les bébés n’ont pas de billet/.test(text('C02')) && ans.mobile === 'imposture', 'Énigme « mobile »');
  const conf = rowOf('C13', /conférences/); ok(+conf[1].match(/\d+/)[0] * 4000 === num(conf[2].replace(/ /g, '')) && /304/.test(conf[1]), 'Banque : 304 conférences à 4 000 €');
  ok(/les deux mains gelées et coupées par du verre/.test(text('C01')) && /H\. A\./.test(text('C06')) && ans.complice === C.accomplice, 'Honoré est le vrai sauveteur : ses mains, ses initiales');
  ok(!C.pieces.some((p) => p.act < 3 && /Nour|Meskine, 22 ans/.test(text(p.id))), 'Le nom de Nour Meskine n’apparaît qu’à l’acte III');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /bruit du train/], ['scientifique', /pétale/], ['interrogatoire', /je la connaissais déjà/], ['archives', /n’ose pas le réclamer/]]) ok(re.test(sec2[id]) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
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
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_alban')), 'Plan 3D : le passage du coupable est une trouvaille');
  // 4. Appel de la capitaine : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `Capitaine ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `Capitaine, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `Capitaine, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'ilan').scripts.some((s) => (s.when || {}).flag === 'ilan_libre'), 'Libérer Ilan le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok([['service', 'bar'], ['bar', 'cabines'], ['cabines', 'v15'], ['v15', 'fourgon'], ['fourgon', 'sapin'], ['sapin', 'fourgon']].every(([a, b]) => wt(a, b) === trv(a, b)), 'Reconstitution : trajets cohérents avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('alban_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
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
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : 2029;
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
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!pub.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans data.js`);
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
