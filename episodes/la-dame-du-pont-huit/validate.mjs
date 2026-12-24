// Validation de cohérence de « La Dame du pont huit » : structure, références, réponses recalculées depuis le texte des pièces
// (marches, tapis, loch et vitesses, canots, service, tirelire, alibis), écoutes téléphoniques, preuves en 3D, relevé bancaire,
// frise, extensions, mécaniques (ADN, réalité augmentée, plan 3D, appel du chef, reconstitution avec les téléphones,
// aveu filmé, lampe torche), répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=16 node src/build/validate.mjs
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
ok(C.ui && C.ui.storage === 'dp', 'Stockage local propre à l’épisode (dp)');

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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('cordelia_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('ludmila_aveu')), 'Aveu du complice présent');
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
const span = (s) => [...s.matchAll(/(\d\d):(\d\d)/g)].map((m) => +m[1] * 60 + +m[2]);
const covers = (s, t) => { const [x, y] = span(s); return x <= t && (y || y === 0 ? (y < x ? y + 1440 : y) : 0) > t; };
const eur = (s) => Math.round(parseFloat(String(s).replace(/[^\d,]/g, '').replace(',', '.')) * 100) / 100;
const num = (s) => parseFloat(String(s).replace(/[^\d,]/g, '').replace(',', '.'));
const HIT = min('22:50'), TEA = min('23:40');
{ // Plan A04 = trajets du dossier
  ok(['salon', 'loge', 'bureau', 'cuisine', 'galerie'].every((x) => trv('escalier', x) === plan(/^Grand Salon/)) && trv('escalier', 'infirmerie') === plan(/^Infirmerie/) && ['c712', 'canot'].every((x) => trv('escalier', x) === plan(/^Cabines du pont 7/)) && ['c812', 'c814', 'office'].every((x) => trv('escalier', x) === plan(/^Cabines du pont 8/)) && trv('escalier', 'machines') === plan(/^Machines/) && trv('escalier', 'passerelle') === plan(/^Passerelle/) && trv('c712', 'canot') === plan(/^D’une cabine du pont 7/) && trv('canot', 'c812') === plan(/par l’ascenseur/), 'Plan A04 = trajets du dossier');
}
{ // Marches et cabine
  const step = +P.A04.content.notes.map(flat).join(' ').match(/(\d+) marches/)[1]; const guide = P.A08.content.rows.map((r) => r.map(flat));
  ok(step === +guide[1][1].match(/(\d+) marches/)[1] && String(3 * step) === ans.marches, `Énigme « marches » : ${3 * step}`);
  const des = P.A14.content.lines.map(flat).join(' '); ok(/quarante-deux/.test(des) && 42 / step === 2 && /tapis vert/.test(des) && /bleu au 8, et vert au 7/.test(guide[0][1]) && ans.cabine === '0' + (5 + 42 / step) + '12', 'Énigme « cabine » : deux ponts au-dessus de la cuisine, tapis vert');
  ok(/tapis bleu/.test(capt('A05', 0)) && illustration('dp_couloir', { v: 1 }).includes('PONT 8'), 'Le vrai couloir du pont 8 est bleu');
  ok(/gros ventre orange/.test(des) && /ventre orange d’un canot/.test(guide[2][1]) && ans.fenetre === 'canot' && ans.details === 'couverture,pantoufles,plateau', 'Énigmes « fenetre » et « details »');
  const dark = rows('A12').find((r) => r[2] === 'Rien du tout'); ok(covers(dark[0] + ' ' + dark[1], TEA), 'Aucune lampe dans la 812 à 23 h 40');
  const doors = rows('B02'); ok(!doors.some((r) => r[1] === '812' && min(r[0]) > min('21:41') && min(r[0]) < 1440 && min(r[0]) >= 720) && doors.some((r) => r[1] === '712' && r[0] === '23:22') && doors.some((r) => r[1] === '712' && r[0] === '23:49') && doors.some((r) => r[1] === '812' && r[0] === '00:55'), 'Portes : la 712 est occupée à 23 h 40, la 812 ne rouvre qu’à 0 h 55');
}
{ // Milles et minutes : l'heure se calcule avec la vraie vitesse, et la fausse donne une autre heure
  const at = (re) => num(rows('B04').find((r) => re.test(r[1]))[0]); const start = num(rowOf('B12', /^22:00$/)[1].match(/1 630,0/)[0]);
  const clock = (loch, v2) => { const d = loch - start; if (d <= 10) return 1320 + d * 3; if (d <= 10 + v2 / 2) return 1350 + (d - 10) * 60 / v2; return 1380 + (d - 10 - v2 / 2) * 3; };
  const kit = at(/Trousse de secours/); ok(fmt(Math.round(clock(kit, 18))) === ans.loch && clock(kit, 18) === HIT, `Énigme « loch » : ${clock(kit, 18)}`);
  ok(fmt(clock(kit, 20)) === '2248', 'Avec le journal du lieutenant : 22 h 48'); ok(Math.round(clock(at(/deuxième personne/), 18)) === min('22:40') && Math.round(clock(at(/Une personne sort/), 18)) === min('22:54'), 'Boîte noire = micro (22 h 40 – 22 h 54)');
  ok(clock(num('1 669,0'), 18) === 1440 && clock(num('1 670,0'), 20) === 1440 && /1 669,0/.test(rowOf('B12', /^00:00$/)[1]) && /1 669/.test(text('B05')), 'Loch à minuit : 1 669, et 1 670 pour le menteur');
  const back = clock(at(/Canot vide/), 18), up = clock(1685, 18); ok(up === 1440 + 48 && back === 1440 + 51 && back + trv('canot', 'c812') === 1440 + 55, 'Du canot à la 812 : 0 h 51 + 4 min = 0 h 55');
  ok(up >= 1440 + 45 + trv('escalier', 'salon') + trv('escalier', 'canot'), 'Elle quitte le salon à 0 h 45 et peut être au canot à 0 h 48'); ok(1440 + 58 + trv('escalier', 'c812') + trv('escalier', 'salon') <= 1440 + 65, 'De la 812 à la table de la commandante, 1 h 05');
  ok(illustration('dp_frame', { k: 'gouttes' }).includes('LOCH 1 646,0'), 'Film : le même loch');
  // Rien ne donne cette heure avant le deuxième verrou.
  const quiet = (o) => (typeof o === 'string' ? !/22 h 50|22:50|\b2250\b/.test(o) : !o || typeof o !== 'object' || (!Array.isArray(o) && (o.act > 2 || (o.when || {}).act > 2)) || Object.values(o).every(quiet));
  const bag = { actes: C.acts.slice(0, 2), interrogations: C.interrogations, suspects: C.suspects.map((s) => [s.bio, s.motive, s.alibi]), pieces: C.pieces.map((p) => ({ act: p.act, content: p.content })) };
  for (const k of ['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone', 'taps', 'objects3d', 'news', 'confront', 'ar', 'plan3d', 'chief', 'dna', 'frise', 'walk']) bag[k] = X[k];
  for (const [k, o] of Object.entries(bag)) ok(quiet(o), `Actes I et II : l’heure de la mort est écrite avant le verrou (${k})`);
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer.includes(ans.loch), 'Accusation « quand »');
}
{ // Cause, canot, rôle
  ok(/il est plein, à ras bord/.test(text('B01')) && /poche de son gilet/.test(field('A02', 'Ses gouttes')) && ans.cause === 'gouttes', 'Énigme « cause »');
  const boat = P.B08.content.rows.map((r) => r.map(flat)).filter((r) => /coussin brodé/.test(r[2])); ok(boat.length === 1 && boat[0][0] === ans.canot && /712/.test(boat[0][1]), 'Énigme « canot »');
  ok(/pastille au miel/.test(capt('B10', 1)) && /nylon/.test(capt('B10', 1)) && /vieille reine/.test(text('B11')) && ans.endormie === C.accomplice, 'Énigme « endormie »');
}
{ // Argent
  const paid = +flat(P.C02.content.notes[0]).match(/(\d+) € par passager/)[1], got = +text('C07').match(/(\d+) € de service/)[1]; const [, pax, nights] = text('A11').match(/(\d+) passagers, (\d+) nuits/).map(Number);
  const stolen = (paid - got) * pax * nights; ok(String(stolen) === ans.service, `Énigme « service » : ${stolen}`);
  const v = rows('C03').filter((r) => /Virement reçu, Embruns/.test(r[1])); ok(v.length === 4 && v.every((r) => eur(r[3]) === stolen), 'Quatre virements du montant volé');
  const [, n, c] = field('C08', 'Qui paiera ?').match(/(\d+) personnes, (\d+) centimes/).map(Number); ok(String(n * c / 100) === ans.secret && String(C.victim.age) === ans.secret && /84 euros par jour/.test(text('C09')), `Énigme « secret » : ${n * c / 100}`);
  ok(eur(P.C02.content.lines[0][1]) === paid * nights && eur(P.C02.content.total) === P.C02.content.lines.reduce((a, l) => a + eur(l[1]), 0) && /3 € × 300 passagers × 8 nuits/.test(capt('C05', 1)) && ans.nom === C.culprit, 'Note de bord et page déchirée');
  ok(eur(P.B13.content.total) === 43 * 3, 'Reçu : 43 tirages à 3 €');
}
{ // Alibis : 22 h 50 est encadrée
  const cam = P.C12.content.rows.map((r) => [min(r[0]), flat(r[1])]); ok(cam[0][0] === min('22:42') && cam.some((r) => r[0] < HIT && r[0] >= HIT - 2) && cam.some((r) => r[0] > HIT && r[0] <= HIT + 2 && /Nilo n’a pas bougé/.test(r[1])), 'Nilo : filmé avant et après 22 h 50');
  for (const [re, who] of [[/^Régie/, 'Ludmila'], [/^Cahier de la plonge/, 'Aymeric'], [/^Porte étanche/, 'Ursule'], [/^Caméra de la galerie/, 'Gwenaëlle']]) ok(covers(rowOf('C13', re)[1], HIT), `${who} : ailleurs à 22 h 50`);
  ok(/À 22:50/.test(rowOf('C13', /^Homme de barre/)[1]), 'Émilien : à la passerelle à 22 h 50');
  const mic = rows('C06').filter((r) => covers(r[0] + ' ' + r[1], HIT)); ok(mic.length === 1 && /Pont 7/.test(mic[0][2]), 'Cordélia : son micro est au pont 7 à 22 h 50'); ok(rows('C06').some((r) => /Grand Salon/.test(r[2]) && covers(r[0] + ' ' + r[1], TEA)), 'Cordélia est en scène à 23 h 40');
  const g = trv('escalier', 'salon') + trv('escalier', 'canot'); ok(min('22:37') + g === min('22:40') && min('22:54') + g === min('22:57'), 'Micro et plan : trois minutes à l’aller, trois au retour');
  ok(P.A06.content.rows.filter((r) => /Passe hôtel/.test(flat(r[3]))).length === 2, 'Deux passes hôtel seulement');
  ok(X.objects3d.find((o) => o.id === 'numero').decals.some((d) => d.text === '812' && d.n[2] === 1), 'La plaque en 3D porte 812'); ok(!X.objects3d.find((o) => o.id === 'biscuits').decals.some((d) => /canot/i.test(d.text || '')), 'La boîte de biscuits ne donne pas le numéro du canot');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /chaussure bleue/], ['scientifique', /branche gauche est cassée/], ['interrogatoire', /elle sentait le miel/], ['archives', /Elle va décrocher/]]) ok(re.test(plain(sec2[id])) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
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
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_cordelia')), 'Plan 3D : le passage du coupable est une trouvaille');
  // 4. Appel de la commandante : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `La commandante ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `La commandante, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `La commandante, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'nilo').scripts.some((s) => (s.when || {}).flag === 'nilo_libre'), 'Défendre Nilo le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok([['escalier', 'salon'], ['escalier', 'canot'], ['escalier', 'infirmerie'], ['escalier', 'office'], ['c712', 'canot']].every(([a, b]) => wt(a, b) === trv(a, b)), 'Reconstitution : trajets cohérents avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('cordelia_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
  for (const [i, st] of K.steps.entries()) for (const pf of [].concat(st.proof)) { ok(deckIds.includes(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} absente du paquet`); ok(P[pf] || itemIds.has(pf) || flagsSet.has(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} introuvable`); }
  ok(X.msgs.some((m) => m.crack === K.id), 'Aveu filmé : appel vidéo qui l’ouvre');
  // 7. Fouille à la lampe : au moins une scène sombre, un objet à trouver
  const dark = X.scenes.filter((s) => s.dark); ok(dark.length >= 1 && dark.some((s) => s.hot.some((h) => h.item)), 'Lampe torche : une scène sombre avec un objet');
}

{ // ---- Écoutes, preuves en 3D, relevé bancaire ----
  ok(X.taps.length === 3 && new Set(X.taps.map((t) => t.act)).size === 3, 'Écoutes : une par acte');
  for (const t of X.taps) { const p = P[t.piece]; ok(p && p.type === 'audio' && p.act === t.act && p.content.lines[t.key] && !/^\[/.test(p.content.lines[t.key].t), `Écoute ${t.id} : phrase clé dans la pièce ${t.piece}`); ok(flat(p.content.ref).includes(digits(t.from).slice(0, 4).replace(/(\d\d)(\d\d)/, '$1 $2')), `Écoute ${t.id} : numéro d’appel de la pièce`); }
  ok(/dix heures et quart à minuit et demi/.test(flat(P.A07.content.lines[3].t)) && /dix-huit nœuds/.test(flat(P.B03.content.lines[3].t)) && /Mets-toi dans le lit de la 712/.test(flat(P.C01.content.lines[2].t)), 'Écoutes : les phrases clés sont les bonnes');
  ok(X.objects3d.length >= 3 && X.objects3d.every((o) => (o.item ? itemIds.has(o.item) : P[o.piece] && P[o.piece].act <= o.act) && o.marks.length >= 3 && o.marks.some((m) => m.key) && o.parts.length >= 4), 'Preuves en 3D : objets reliés à un scellé ou à une pièce');
  for (const b of X.banks) { const bk = P[b.piece]; const n = bk.content.rows.length; ok(bk.type === 'bank' && bk.act <= b.act && [...Object.keys(b.bad), ...Object.keys(b.fine || {})].every((i) => +i < n) && Object.keys(b.bad).length >= 3 && !Object.keys(b.bad).some((i) => (b.fine || {})[i]), `Relevé ${b.id} : lignes valides`); }
  const bad = Object.keys(X.banks[0].bad).map((i) => flat(P.C03.content.rows[i][1])); const all = P.C03.content.rows.map((r) => flat(r[1])).filter((t) => /Embruns Conseil|villa/.test(t)); ok(JSON.stringify(bad) === JSON.stringify(all), 'Relevé : les lignes suspectes sont celles d’Embruns Conseil et de la villa');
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
  // Les numéros d'épisode ("11", "12") ne sont pas des réponses : on les retire avant de chercher.
  const bare = pub.replace(/"episodes":\{[^}]*\}/, '').replace(/"episodes":\[[^\]]*\]/, '');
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
