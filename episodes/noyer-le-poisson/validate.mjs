// Validation de cohérence de « Noyer le poisson » : structure, références, réponses recalculées depuis le texte des pièces
// (air et bars, numéro retourné, signes, marées, réserve, plongées impossibles, ronde trop rapide, alibis), écoutes
// téléphoniques, preuves en 3D, relevé bancaire, frise, extensions, mécaniques (ADN, réalité augmentée, plan 3D, appel de la
// juge, reconstitution avec les téléphones, aveu filmé, lampe torche), répartition multijoueur, typographie, absence de fuite
// dans les données publiques.
//   EPISODE=17 node src/build/validate.mjs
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
ok(C.ui && C.ui.storage === 'np', 'Stockage local propre à l’épisode (np)');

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
X.taps.forEach((t) => addF(t.sets)); X.banks.forEach((b) => addF(b.sets)); X.objects3d.forEach((o) => o.marks.forEach((m) => addF(m.sets)));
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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('constant_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('hippolyte_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
const trv = (a, b) => (C.travel.find((x) => x.from === a && x.to === b) || C.travel.find((x) => x.from === b && x.to === a) || {}).min;
const plan = (re) => +P.A04.content.table.rows.find((r) => re.test(plain(r[0])))[1].match(/(\d+) min/)[1];
const flat = (v) => plain(String(v)).replace(/[\s\u00a0\u202f]/g, ' ');
const rows = (id) => P[id].content.rows.map((r) => r.map(flat));
const rowOf = (id, re) => rows(id).find((r) => r.some((c) => re.test(c)));
const field = (id, name) => flat(P[id].content.fields.find((f) => f[0] === name)[1]);
const capt = (id, i) => flat(P[id].content.plates[i].caption);
const eur = (s) => Math.round(parseFloat(String(s).replace(/[^\d,]/g, '').replace(',', '.')) * 100) / 100;
const hm = (s) => { const m = String(s).match(/(\d{1,2}) h(?: (\d\d))?/); return +m[1] * 60 + +(m[2] || 0); };
const CACHE = min('17:10');
const viaCouloir = (a, b) => trv('couloir', a) + trv('couloir', b);
{ // Plan A04 = trajets du dossier
  ok(['local', 'bureau'].every((x) => trv('couloir', x) === plan(/^Local des bouteilles/)) && ['hall', 'tunnel', 'machinerie', 'labo', 'loge', 'regie', 'clinique', 'marees'].every((x) => trv('couloir', x) === plan(/^Grand hall, tunnel/)) && ['raies', 'passerelle', 'buvette', 'poulpes'].every((x) => trv('couloir', x) === plan(/^Bassin des raies/)) && trv('marees', 'hall') === plan(/^Du bassin des marées/) && trv('hall', 'bathyscaphe') === plan(/^Du grand hall au bathyscaphe/), 'Plan A04 = trajets du dossier');
}
{ // L'air : seize minutes, quarante bars, dix bars, quatre minutes
  const [, full] = flat(P.A09.content.intro).match(/contient (\d+) bars/).map(Number); const [, mins] = flat(P.A09.content.intro).match(/cela fait (\d+) minutes/).map(Number); const perMin = full / mins;
  const dive = min(rowOf('A12', /Elle plonge/)[0]), last = min(rowOf('A12', /La dernière bulle/)[0]); const used = (last - dive) * perMin;
  ok(String(used) === ans.pression && /À 18 h 46, il n’y en avait plus/.test(text('A14')), `Énigme « pression » : ${used}`);
  const turn = (s) => [...s].reverse().map((c) => ({ 6: '9', 9: '6', 8: '8', 1: '1', 0: '0' })[c]).join('');
  const seen = '6189'; const real = turn(seen); const line = rowOf('A09', new RegExp(`^n° ${real}$`));
  ok(real === ans.numero && line[1] === 'Ancien' && +line[2].match(/\d+/)[0] === used, `Énigme « numero » : ${real}`);
  ok(rows('A09').filter((r) => +r[2].match(/\d+/)[0] === used).length === 2, 'Deux bouteilles à 40 bars : le calcul seul ne suffit pas, il faut retourner la photo');
  ok(turn('8919') !== seen && /200 bars, le 13\/11 à 16 h 50/.test(rowOf('A09', /^n° 6189$/)[2]) && /200 bars, à 16 h 50, deux signatures/.test(capt('A05', 0)), 'La vraie bouteille était pleine à 16 h 50');
  const hard = +flat(P.A09.content.notes[1]).match(/que (\d+) bars/)[1]; const tHard = dive + (used - hard) / perMin;
  ok(tHard === min('18:42') && rows('B12').some((r) => hm(r[0]) === tHard && /manquer d’air/.test(r[2])) && rows('B12').some((r) => hm(r[0]) === last && /Plus de bulles/.test(r[2])) && /17 h 40/.test(flat(P.B12.content.notes[0])) && ans.page === 'echange', 'Énigme « page » : la page de 17 h 40 annonce 18 h 42 et 18 h 46');
  const reserve = +capt('C04', 1).match(/RÉSERVE : (\d+) MINUTES/)[1]; ok(reserve === hard / perMin && reserve === last - tHard, 'Réserve : 10 bars = 4 minutes');
  const WALK = { trois: 3 }; const walkB = WALK[text('B12').match(/(trois) minutes à pied/i)[1].toLowerCase()], walkC = WALK[text('C07').match(/à (trois) minutes de marche/)[1]];
  ok(walkB === walkC && String((reserve - walkB) * 60) === ans.secondes, `Énigme « secondes » : ${(reserve - walkB) * 60}`);
  ok(last - min(rowOf('A12', /L’alarme/)[0]) === 1 && /il restait une minute d’air/.test(text('C07')), 'À l’alarme, il restait une minute');
}
{ // Les gestes
  const nb = { Dix: 10, sept: 7 }; const m = capt('B02', 0).match(/(Dix) doigts, puis (sept)/); const n = nb[m[1]] + nb[m[2]];
  ok(/on additionne/.test(text('B08')) && String(n) === ans.vitre && new RegExp(`vitre ${n}\\b`).test(text('C09')), `Énigme « vitre » : ${n}`);
  ok(/On remonte\. Tout de suite\./.test(text('A08')) && ans.pouce === 'remonter' && /répondez-lui par le même signe/.test(text('A11')), 'Énigme « pouce »');
  ok(/sous le menton/.test(capt('B02', 1)) && /sous son propre menton/.test(text('C12')) && !/menton/i.test(text('B08')) && ans.menton === 'colin', 'Énigme « menton » : le geste n’est pas dans le dictionnaire');
}
{ // La marée : l'heure se calcule avec l'horaire d'hiver et les dix minutes d'arrêt, et avec rien d'autre
  const mark = +capt('B10', 1).match(/en face du trait (\d+)/)[1]; const high = +P.B04.content.cols[1].match(/(\d+) cm/)[1], low = +P.B04.content.cols[2].match(/(\d+) cm/)[1];
  const winter = rowOf('B04', /^D’hiver/), summer = rowOf('B04', /^D’été/), sat = rowOf('B04', /^Samedi 13 novembre/); const [, s0, s1] = flat(P.B03.content.lines[5].t).match(/De (16 h 20) à (16 h 30)/); const stop = hm(s1) - hm(s0);
  ok(hm(winter[1]) + high - low === hm(winter[2]) && hm(summer[1]) + high - low === hm(summer[2]) && hm(sat[1]) + high - low + stop === hm(sat[2]) && stop === 10, 'Machine des marées : un centimètre par minute, dix minutes de retard');
  const t = hm(sat[1]) + (high - mark) + stop; ok(fmt(t) === ans.maree && t === CACHE, `Énigme « maree » : ${fmt(t)}`);
  ok(hm(summer[1]) + (high - mark) + stop < min('16:50') && t > min('16:50') && t < min('17:40'), 'Avec l’horaire d’été, la bouteille serait cachée avant d’être remplie'); ok((mark - low) % 20 === 0 && ans.cachette === 'marees' && /bassin des marées/.test(text('B14')), 'Énigme « cachette »');
  // Rien ne donne cette heure avant le deuxième verrou.
  const quiet = (o) => (typeof o === 'string' ? !/17[\s\u00a0\u202f]h[\s\u00a0\u202f]10|17:10|\b1710\b/.test(o) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 2 || (o.when || {}).act > 2)) || Object.values(o).every(quiet));
  const bag = { actes: C.acts.slice(0, 2), interrogations: C.interrogations, suspects: C.suspects.map((s) => [s.bio]), enigmes: C.puzzles.filter((z) => z.act < 3).map((z) => [z.prompt, z.kind, z.title, z.choices]), pieces: C.pieces.map((p) => ({ act: p.act, content: p.content })) };
  for (const k of ['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone', 'taps', 'objects3d', 'news', 'confront', 'ar', 'plan3d', 'chief', 'dna', 'walk']) bag[k] = X[k];
  for (const [k, o] of Object.entries(bag)) ok(quiet(o), `Actes I et II : l’heure de l’échange est écrite avant le verrou (${k})`);
  // Le numéro de la vitre n'est écrit nulle part avant que l'on ait traduit ses mains.
  const mute = (o) => (typeof o === 'string' ? !/vitre(?: n°)? 17\b|dix-septième vitre|n° 17\b/i.test(flat(o)) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 2 || (o.when || {}).act > 2)) || Object.values(o).every(mute));
  for (const k of ['pieces', 'actes', 'enigmes', 'roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'taps', 'objects3d', 'news', 'ar', 'plan3d', 'chief', 'dna']) ok(mute(bag[k]), `Actes I et II : le numéro de la vitre est écrit en clair (${k})`);
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer.includes(ans.maree), 'Accusation « quand »');
}
{ // La ronde immobile, et l'après-midi du coupable
  const L6 = rows('C06'); const sec = (s) => { const [h, m, x] = s.split(':').map(Number); return h * 3600 + m * 60 + x; }; const dings = L6.filter((r) => /ding/.test(r[2]));
  ok(dings.length === 6 && sec(dings[5][0]) - sec(dings[0][0]) === 32 && 32 < 5 * 4 * 60 && /de quatre à six minutes/.test(text('A04')), 'Six bornes en trente-deux secondes, au lieu de vingt minutes');
  const shut = sec(L6.find((r) => /ferme sa session/.test(r[2]))[0]) / 60, open = sec(L6.find((r) => /ouvre sa session/.test(r[2]))[0]) / 60, d0 = sec(dings[0][0]) / 60, print = sec(L6.find((r) => /Imprimante/.test(r[1]))[0]) / 60;
  ok(shut + viaCouloir('bureau', 'local') + viaCouloir('local', 'marees') <= CACHE, 'Du bureau au local, puis au bassin des marées, avant l’heure de l’échange'); ok(Math.floor(d0) === CACHE + trv('marees', 'hall') && /À 17 h 12, la caméra du hall/.test(text('C13')), 'Du bassin des marées au hall : deux minutes, et les bornes sonnent');
  const pouce = hm(field('C08', 'Date et heure').match(/17 h \d\d/)[0]); ok(CACHE + trv('marees', 'hall') + viaCouloir('hall', 'buvette') <= pouce && pouce + viaCouloir('buvette', 'bureau') <= open, 'Du hall à la buvette, puis au bureau'); ok(print > open && print + viaCouloir('bureau', 'loge') <= min('17:40'), 'La page imprimée est dans la loge à 17 h 40');
  const scr = L6.filter((r) => /Écran 4/.test(r[1])).map((r) => sec(r[0]) / 60); ok(scr[0] < min('18:42') && scr[1] > min('18:46'), 'Il regarde du début à la fin'); ok(/Dans mon bureau/.test(text('A13')) && /Je n’ai rien regardé/.test(text('C10')), 'Et il le nie');
}
{ // Les plongées inventées et l'argent
  const T = P.C07.content.sections[1].table.rows.map((r) => r.map(flat)); const MO = { mai: 5 }; const [, d0, d1, mo] = text('C11').match(/Du lundi (\d+) au vendredi (\d+) (mai)/); const dry = T.filter((r) => { const [, d, m] = r[1].match(/(\d+) ([a-zéû]+)$/); return m === mo && +d >= +d0 && +d <= +d1; });
  ok(dry.length === 1 && dry[0][1].match(/(\d+) mai/)[1].padStart(2, '0') + String(MO[mo]).padStart(2, '0') === ans.inspection && T.every((r) => /Visibilité excellente/.test(r[3])), `Énigme « inspection » : ${dry.map((r) => r[1]).join()}`);
  const panes = +text('A04').match(/(\d+) vitres/)[1], price = eur(flat(P.C02.content.lines[1][1])); const inv = rows('C03').filter((r) => /ABYSSE/.test(r[1])); ok(panes === 24 && price === 350 && inv.length === 4 && inv.every((r) => eur(r[3]) === panes * price), 'Quatre virements : 24 vitres à 350 €');
  ok(/Boîte postale 88/i.test(text('C02')) && /boîte postale 88/i.test(text('C03')) && /VU ET CONTRÔLÉ/i.test(text('C03')) && text('C02').includes('03 53 48 84 00'), 'La même boîte postale, le même tampon');
  ok(eur(P.B13.content.total) === P.B13.content.lines.reduce((a, l) => a + (/^−/.test(flat(l[1])) ? -1 : 1) * eur(l[1]), 0), 'Ticket de la buvette : le total est juste');
}
{ // Alibis : l'heure de l'échange est couverte pour six suspects sur sept
  const who = rows('C13'); ok(who.length === 7 && who.filter((r) => !/En ronde/.test(r[1])).length === 6 && /Constant Verdeil/.test(who.find((r) => /En ronde/.test(r[1]))[0]), 'À l’heure de l’échange, un seul suspect sans témoin');
  const cam = rows('C12').map((r) => min(r[0])); ok(Math.min(...cam) < CACHE - viaCouloir('raies', 'marees') && Math.max(...cam) > CACHE + viaCouloir('raies', 'marees') && cam.includes(CACHE), 'Colin : filmé avant, pendant et après');
  const [, t0, t1] = flat(P.B13.content.dt).match(/de (17 h 05) à (17 h 25)/); ok(hm(t0) < CACHE && hm(t1) > CACHE, 'Fantine : à la buvette'); ok(/de cinq heures à cinq heures et quart/.test(text('A07')), 'Albane : les bras dans le poisson');
  ok(/de 16 h 55 à 17 h 35, sans une coupure/.test(text('C13')) && /de 17 h à 17 h 30, douze enfants/.test(text('C11')) && /neuf dessins/.test(text('C11')), 'Hippolyte, Esther et Séraphin : une bande, une caméra, neuf dessins');
  const keys = rows('A06').filter((r) => /Bleu|Passe général/.test(r[2])); ok(keys.length === 4 && /Josépha Cazenave et Colin Abadie/.test(keys.map((r) => r[0]).join()) && ['Hippolyte', 'Esther', 'Séraphin'].every((n) => !/Bleu|Passe/.test(rowOf('A06', new RegExp(n))[2])), 'Cinq personnes seulement ouvrent le local');
  ok(ans.details === 'etiquette,fiche,fil' && /tu as oublié l’étiquette/.test(text('A12')) && /Bonne dernière/.test(text('A10')), 'Énigme « details »');
}
{ // Dessins et objets : mêmes numéros que les pièces
  const O = (id) => X.objects3d.find((o) => o.id === id); const said = (id) => O(id).decals.map((d) => d.text || '').join(''); ok(said('bouteille').startsWith('6189') && said('ancienne').startsWith(ans.numero) && O('ancienne').act === 3 && said('ancienne').includes('RÉSERVE:4MINUTES'), 'Bouteilles en 3D : les bons numéros');
  ok(!illustration('np_photo', { v: 1 }).includes(ans.numero), 'La photo de Prune ne donne pas le numéro retourné en clair'); ok(!/\b17\b/.test(plain(illustration('np_tunnel', { v: 2 }).replace(/<[^>]+>/g, ' '))) && !/\b17\b/.test(plain(illustration('np_ar', { t: 'then' }).replace(/<[^>]+>/g, ' '))), 'Le numéro de la vitre est caché sur les images de l’acte II');
  ok(illustration('np_frame', { k: 'marees' }).length > 500 && illustration('np_plan', {}).includes('24'), 'Plan et film dessinés');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /Un homme en ciré jaune vous a dépassé/], ['scientifique', /comme un glaçon/], ['interrogatoire', /vous lui laisseriez une journée/], ['archives', /J’ai compté sur mes doigts/]]) ok(re.test(plain(sec2[id])) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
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
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_constant')), 'Plan 3D : le passage du coupable est une trouvaille');
  // 4. Appel de la juge : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `La juge ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `La juge, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `La juge, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'colin').scripts.some((s) => (s.when || {}).flag === 'colin_libre'), 'Défendre Colin le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok([['couloir', 'bureau'], ['couloir', 'local'], ['couloir', 'marees'], ['couloir', 'buvette'], ['couloir', 'raies'], ['couloir', 'regie']].every(([a, b]) => wt(a, b) === trv(a, b)), 'Reconstitution : trajets cohérents avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('constant_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
  for (const [i, st] of K.steps.entries()) for (const pf of [].concat(st.proof)) { ok(deckIds.includes(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} absente du paquet`); ok(P[pf] || itemIds.has(pf) || flagsSet.has(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} introuvable`); }
  ok(X.msgs.some((m) => m.crack === K.id), 'Aveu filmé : appel vidéo qui l’ouvre');
  // 7. Fouille à la lampe : au moins une scène sombre, un objet à trouver
  const dark = X.scenes.filter((s) => s.dark); ok(dark.length >= 1 && dark.some((s) => s.hot.some((h) => h.item)), 'Lampe torche : une scène sombre avec un objet');
}

{ // ---- Écoutes, preuves en 3D, relevé bancaire ----
  ok(X.taps.length === 3 && new Set(X.taps.map((t) => t.act)).size === 3, 'Écoutes : une par acte');
  for (const t of X.taps) { const p = P[t.piece]; ok(p && p.type === 'audio' && p.act === t.act && p.content.lines[t.key] && !/^\[/.test(p.content.lines[t.key].t), `Écoute ${t.id} : phrase clé dans la pièce ${t.piece}`); ok(flat(p.content.ref).includes(digits(t.from).slice(0, 4).replace(/(\d\d)(\d\d)/, '$1 $2')), `Écoute ${t.id} : numéro d’appel de la pièce`); }
  const keyLine = (i) => flat(P[X.taps[i].piece].content.lines[X.taps[i].key].t); ok(/les deux bras dans le poisson de cinq heures à cinq heures et quart/.test(keyLine(0)) && /De 16 h 20 à 16 h 30/.test(keyLine(1)) && /Vous m’aviez dit que c’était son idée/.test(keyLine(2)), 'Écoutes : les phrases clés sont les bonnes');
  ok(X.objects3d.length >= 3 && X.objects3d.every((o) => (o.item ? itemIds.has(o.item) : P[o.piece] && P[o.piece].act <= o.act) && o.marks.length >= 3 && o.marks.some((m) => m.key) && o.parts.length >= 4), 'Preuves en 3D : objets reliés à un scellé ou à une pièce');
  for (const b of X.banks) { const bk = P[b.piece]; const n = bk.content.rows.length; ok(bk.type === 'bank' && bk.act <= b.act && [...Object.keys(b.bad), ...Object.keys(b.fine || {})].every((i) => +i < n) && Object.keys(b.bad).length >= 3 && !Object.keys(b.bad).some((i) => (b.fine || {})[i]), `Relevé ${b.id} : lignes valides`); }
  const bad = Object.keys(X.banks[0].bad).map((i) => flat(P.C03.content.rows[i][1])); const all = P.C03.content.rows.map((r) => flat(r[1])).filter((t) => /ABYSSE|VU ET CONTRÔLÉ|boîte postale 88/.test(t)); ok(JSON.stringify(bad) === JSON.stringify(all), 'Relevé : les lignes suspectes sont celles d’Abysse Contrôle, du tampon et de la boîte postale');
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
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : 2032;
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
  // Les numéros d'épisode ("12", "17") ne sont pas des réponses : on les retire avant de chercher.
  const bare = pub.replace(/"episodes":\{[^}]*\}/, '').replace(/"episodes":\[[^\]]*\]/, '').replace(/"num":"17"/g, '');
  ok(bare.length < pub.length, 'Listes d’épisodes retirées avant la recherche des réponses');
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!bare.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans data.js`);
  for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(plain(p.title).slice(0, 40)), `Titre de ${p.id} lisible en clair`);
  for (const s of [...C.meta.secrets]) ok(!pub.includes(s), `Indice verrouillé lisible en clair : ${s}`);
  for (const n of X.news.filter((x) => x.act > 1)) ok(!pub.includes(n.claims[1].t.slice(0, 30)), `JT de l’acte ${n.act} lisible en clair`);
} else warnings.push('data.js absent : lancez la construction avant la validation pour contrôler les fuites.');

console.log(`Validation de « ${C.meta.title} » : ${checks} contrôles, ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
console.log(`  ${C.suspects.length} suspects · ${C.pieces.length} pièces · ${C.puzzles.length} énigmes (${kinds.size} types) · ${X.scenes.length} scènes · ${X.msgs.length} messages · ${X.contacts.length} contacts · ${X.autopsy.length} autopsies · ${X.dna.length} test ADN · ${X.ar[0].hot.length} détails en RA · ${X.plan3d[0].finds.length} passages 3D · ${X.walk[0].tests.length} trajets · ${X.crack[0].steps.length} mensonges · ${X.trial.rounds.length} objections · ${X.taps.length} écoutes · ${X.objects3d.length} objets en 3D · ${X.banks.length} relevé`);
errors.forEach((e) => console.log('  ✗ ' + e));
warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
if (warnings.length > 40) console.log(`  … ${warnings.length - 40} autres avertissements`);
process.exitCode = errors.length ? 1 : 0;
