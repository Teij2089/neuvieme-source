// Validation de cohérence de « Sous silence » : structure, références, réponses recalculées depuis le texte des pièces
// (ronde, caisson, coulures, assiette, trappes, boutons, téléphones, message caché), frise, extensions, mécaniques (ADN, réalité
// augmentée, plan 3D, appel du chef, reconstitution avec les téléphones, aveu filmé, lampe torche),
// répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=9 node src/build/validate.mjs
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
const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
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
ok(C.ui && C.ui.storage === 'ss', 'Stockage local propre à l’épisode (ss)');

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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('gauthier_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('regis_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
const sec = (hms) => { const [h, m, x] = hms.split(':').map(Number); return h * 3600 + m * 60 + (x || 0); };
const trv = (a, b) => (C.travel.find((x) => x.from === a && x.to === b) || C.travel.find((x) => x.from === b && x.to === a) || {}).min;
const plan = (re) => +P.A04.content.table.rows.find((r) => re.test(plain(r[0])))[1].match(/(\d+) min/)[1];
{ // Plan A04 = trajets du dossier
  ok(plan(/Chambre du second/) === trv('carre', 'sas') && plan(/^Central/) === trv('central', 'sas') && plan(/par l’échelle/) === trv('elec', 'sas') && plan(/Cafétéria/) === trv('cafeteria', 'sas') && plan(/avant → local/) === trv('poste', 'sas') && plan(/chargé/) === trv('elec', 'torpilles') && plan(/vide/) === trv('torpilles', 'elec'), 'Plan A04 = trajets du dossier');
}
{ // Ronde : ordre et rythme
  const rows = P.A09.content.rows.map((r) => r.slice(1).map((x) => min(plain(x))));
  ok(rows.slice(0, 3).every((r) => r.every((t, i) => !i || (t - r[i - 1] >= 9 && t - r[i - 1] <= 10))) && rows[3].every((t, i) => !i || r4(t, i)), 'Ronde : normale trois nuits, inversée et rapide la quatrième');
  function r4(t, i) { return rows[3][i - 1] - t === 4; }
  ok(ans.ronde === 'autre' && /genou droit raide/i.test(text('A02')), 'Ronde : genou raide');
}
{ // Caisson : somme des étapes
  const S = P.A05.content.sections; const tot = S.find((x) => x.table).table.rows.reduce((n, r) => n + +r[1].match(/(\d+) min/)[1], 0); const st = text('A05').match(/à (\d+) h (\d+)/);
  ok(tot === 102 && fmt(+st[1] * 60 + +st[2] + tot) === ans.caisson, `Énigme « caisson » : ${fmt(+st[1] * 60 + +st[2] + tot)} ≠ ${ans.caisson}`);
}
{ // Panneau : 8° vers l'arrière = nez en haut, une seule fois
  const deg = text('A12').match(/de (\d+) degrés vers l’arrière/)[1]; const hit = P.A08.content.rows.filter((r) => r[2] === `+${deg}°`);
  ok(/Quand le nez monte, tout file vers l’arrière/.test(text('A14')) && hit.length === 1 && digits(hit[0][0].slice(0, 5)) === ans.heure, 'Énigme « heure » : une seule assiette +8°');
  ok(P.A08.content.rows.some((r) => r[2] === `−${deg}°`), 'Piège : −8° existe, dans l’autre sens');
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer === 't' + ans.heure, 'Accusation « quand » = énigme « heure »');
  const c6 = text('C06').match(/22:10:42/); ok(c6 && sec('22:10:42') >= sec(hit[0][0]) && sec('22:10:42') <= sec(hit[0][1]), 'Sonar : coup pendant l’assiette +8°');
}
{ // Vis : plongée à 22:47
  ok(P.A08.content.rows.some((r) => r[0] === '22:47:00' && r[2] === '−15°') && /pas une seule vis/.test(text('A03')) && ans.vis === 'avant', 'Vis : corps couché avant la plongée');
}
const door = (re) => P.B02.content.rows.filter((r) => re.test(plain(r[1])));
{ // Trajet du chariot, absences de Falcoz, sonar
  const open = door(/Soute/)[0][0], close = door(/Soute/)[1][0]; const arr = sec(open) + trv('elec', 'torpilles') * 60;
  ok(fmt(Math.floor(arr / 60)) === ans.trajet, `Énigme « trajet » : ${fmt(Math.floor(arr / 60))} ≠ ${ans.trajet}`);
  ok(sec('22:36:20') >= arr && sec('22:36:20') + trv('torpilles', 'elec') * 60 <= sec(close) && text('C06').includes('22:36:20'), 'Aller et retour par la soute possibles entre les deux mouvements de trappe');
  const calls = P.B03.content.rows; ok(calls.filter((r) => /Pas de réponse/.test(r[2])).every((r) => sec(r[0]) > sec(open) && sec(r[1]) < sec(close)) && sec(calls[3][0]) > sec(close), 'Falcoz : absent pendant la soute, présent après');
  ok(sec(calls[0][0]) < sec('22:10:42') && sec(calls[0][1]) > sec('22:10:42') && sec(door(/Trappe de l’échelle/)[0][0]) > sec(calls[0][1]), 'Falcoz : au téléphone pendant le coup');
  ok(min('22:52') * 60 > min(close.slice(0, 5)) * 60 && text('A12').includes('22:52'), 'Panneau jeté après le retour');
}
{ // Vauquelin : portes du sas, boutons, fausse ronde
  const s = door(/^Local du sas/).map((r) => sec(r[0])); ok(s.length === 3 && s[1] < sec('22:10:00') && s[2] > sec('22:12:50'), 'Local du sas : deux entrées avant le coup, une sortie après l’appel');
  const b = P.B04.content.rows; const miss = b.filter((r) => /Pas de réponse/.test(r[3])).map((r) => r[0]); ok(miss.join() === '22:10,22:30' && b.every((r) => /Oui/.test(r[1]) && /Oui/.test(r[2])) && ans.alibi === 'non', 'Boutons : Vauquelin manque à 22:10 et 22:30, lui seul');
  ok(sec('22:00:00') + trv('carre', 'sas') * 60 <= s[1] && s[2] + trv('carre', 'sas') * 60 <= sec('22:20:00'), 'Vauquelin : trajets possibles entre deux boutons');
  const g = P.A09.content.rows[3].map((x) => plain(x)); ok(min('22:20') + 3 <= min(g[4]) && min(g[4]) < min('22:30') && min('22:30') < min(g[1]) && min(g[1]) + 3 <= min('22:40'), 'Fausse ronde : possible entre les boutons de 22:20 et 22:40');
  ok(P.A06.content.rows.filter((r) => /local du sas/.test(plain(r[2]))).map((r) => r[0].split(' ').pop()).join() === 'Vauquelin,Kerleau,Falcoz', 'Clé du local du sas : trois personnes et les plongeurs');
}
{ // Lieu, arme, complice
  ok(/60 × 40 cm/.test(text('A12')) && /60 × 40 cm : celle du sas/.test(text('B12')) && /60 × 40 cm/.test(text('B09')) && ans.lieu === 'sas', 'Lieu : un seul grand panneau');
  ok(/9 × 6 cm/.test(text('B01')) && /9 × 6 cm/.test(text('B08')) && ans.arme === 'plomb', 'Arme : 9 × 6 cm');
  const c = P.C03.content.rows; ok(c.some((r) => r[0] === '22:12:30' && /20 31/.test(r[1]) && /20 24/.test(r[2])) && c.some((r) => /20 24/.test(r[1]) && /20 14/.test(r[2])) && P.C12.content.rows.filter((r) => plain(r[1]) !== plain(r[2])).map((r) => r[0]).join() === '22:30' && ans.complice === C.accomplice, 'Complice : appels et mesure inventée');
}
{ // Message caché : premières lettres, nombre de mots, même texte sur l'illustration
  const L = P.B10.content.lines; const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
  ok(L.map((l) => norm(l)[0]).join('') === norm(ans.lettres) && L.length === 16, 'Seize lettres : ' + L.map((l) => l[0]).join(''));
  const n = L.join(' ').split(/\s+/).length; ok(n === 34 && text('B10').includes('34 mots sur 40'), `Message : ${n} mots`);
  const ill = plain(illustration('ss_chambre', { v: 1 })); ok(L.every((l) => ill.includes(l)), 'Message : même texte sur la photo C05');
}
{ // Mobile
  ok(/On n’attend pas\. Plongez/.test(text('C02')) && /dans le sas/.test(text('C13')) && /1er avril 2028/.test(text('C07')) && ans.mobile === 'rapport', 'Mobile');
}
{ // Rôles indispensables : chaque information secrète n'apparaît dans aucune pièce
  const sec2 = Object.fromEntries(X.roles.list.map((r) => [r.id, r.secret]));
  for (const [id, re] of [['terrain', /en maintenance/], ['scientifique', /dans les cheveux/], ['interrogatoire', /respirait fort/], ['archives', /parfaitement claire/]]) ok(re.test(sec2[id]) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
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
  ok(P3.finds.some((f) => (f.sets || []).includes('plan_soute')), 'Plan 3D : le passage par la soute est une trouvaille');
  // 4. Appel du commissariat : une bonne réponse par question, conséquences, message qui l'ouvre
  for (const Cf of X.chief) {
    ok(X.msgs.some((m) => m.chief === Cf.id && m.act === Cf.act), `Major ${Cf.id} : appel qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `Major, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `Major, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  ok(X.contacts.find((c) => c.id === 'elouan').scripts.some((s) => (s.when || {}).flag === 'elouan_libre'), 'Libérer Elouan le rend joignable');
  // 5. Reconstitution avec les téléphones : tests « possibles » faisables, test « impossible » infaisable
  const W = X.walk[0]; const wt = (a, b) => (W.travel[a] || {})[b] ?? (W.travel[b] || {})[a];
  for (const T of W.tests) {
    let pos = W.starts[T.c], t = min(W.start), feasible = true;
    for (const n of T.need) { const d = wt(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; }
    ok(feasible === !!T.goal, `Reconstitution : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`);
    for (const n of T.need) ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Reconstitution : étape ${T.id} ${n.at} hors scène`);
  }
  ok(['carre', 'elec', 'poste'].every((a) => wt(a, 'sas') === trv(a, 'sas')) && wt('elec', 'torpilles') === trv('elec', 'torpilles') && wt('torpilles', 'elec') === trv('torpilles', 'elec'), 'Reconstitution : trajets cohérent avec A04');
  // 6. Suspect qui craque : chaque mensonge a une preuve trouvable dans le paquet
  const K = X.crack[0]; const deckIds = K.deck.map((d) => d[0]);
  ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.includes('gauthier_aveu'), 'Aveu filmé : coupable, trois mensonges, aveu');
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
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : 2028;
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
