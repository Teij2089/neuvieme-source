// Validation de cohérence de « Le Dernier Ferry » : structure, références, réponses recalculées depuis le texte des pièces,
// refroidissement du corps, frise (vérités, preuves, trajets), extensions (carte, scènes, labo, téléphone, JT, confrontations,
// film), répartition multijoueur, typographie, absence de fuite dans les données publiques.
//   EPISODE=3 node src/build/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { EP, loadCase } from '../../src/build/lib.mjs';
import { pieceText } from '../../src/render/docs.mjs';
import { plain } from '../../src/render/typo.mjs';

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
ok(C.ui && C.ui.storage === 'df', 'Stockage local propre à l’épisode (df)');

// ---------- 2. Drapeaux : qui les pose ----------
const flagsSet = new Set(C.puzzles.map((z) => 'z:' + z.id));
const addF = (l) => (l || []).forEach((f) => flagsSet.add(f));
for (const it of Object.values(C.interrogations)) { it.nodes.forEach((n) => addF(n.sets)); it.presents.forEach((p) => addF(p.sets)); }
X.scenes.forEach((s) => s.hot.forEach((h) => addF(h.sets)));
X.lab.forEach((l) => addF(l.sets));
X.map.places.forEach((p) => (p.actions || []).forEach((a) => addF(a.sets)));
X.contacts.forEach((c) => c.scripts.forEach((s) => addF(s.sets)));
X.confront.forEach((c) => c.rounds.forEach((r) => r.opts.forEach((o) => addF(o.sets))));
const itemIds = new Set(X.items.map((i) => i.id));
const itemSources = new Set([...X.scenes.flatMap((s) => s.hot.map((h) => h.item).filter(Boolean)), ...X.items.filter((i) => i.sample).map((i) => i.id)]);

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
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('bourhis_aveu'));
  ok(conf && conf.requires.flags.length >= 3, 'Aveu du coupable : au moins trois preuves requises');
  ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('ledu_aveu')), 'Aveu du complice présent');
}
{ const used = new Set(); for (const z of C.puzzles) z.pieces.forEach((p) => used.add(p)); for (const it of Object.values(C.interrogations)) it.presents.forEach((p) => used.add(p.piece)); for (const e of C.solution.eliminations) e.pieces.forEach((p) => used.add(p)); X.map.places.forEach((p) => p.pieces.forEach((x) => used.add(x)));
  for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

// ---------- 4. Réponses recalculées ----------
{ // Refroidissement : température mesurée (secret de la Légiste) → heure de la mort
  const K = C.cooling; const h = (K.start - K.measured) / K.rate; const death = min(K.measuredAt) - Math.round(h * 60) - K.plateau;
  ok(fmt(death) === ans.thermo, `Heure de la mort recalculée ${fmt(death)} ≠ ${ans.thermo}`);
  const secret = X.roles.list.find((r) => r.id === 'scientifique').secret;
  ok(secret.includes(String(K.measured).replace('.', ',')) && secret.includes(K.measuredAt.replace(/^0/, '').replace(':', ' h ')), 'Secret de la Légiste : mesure et heure présentes');
  ok(!C.pieces.some((p) => text(p.id).includes(String(K.measured).replace('.', ',') + ' °C')), 'La température mesurée n’apparaît dans aucune pièce (rôle indispensable)');
}
ok(text('A05').includes('23:06') && ans.alarme === '2306', 'Ouverture de la CF2 à 23 h 06');
ok(/22:03/.test(text('B08')) && ans.cartes === '2203', 'Reprise du match à 22 h 03');
ok(/22:21/.test(text('C01')) && ans.appel === '2221', 'Appel de 22 h 21 dans les fadettes');
{ // Pesée : −12 % sur chaque lot M-07
  const t2 = text('B02'), t3 = text('B03');
  const pairs = [[400, 352], [600, 528], [200, 176], [350, 308]];
  for (const [a, b] of pairs) { ok(t2.includes(String(a)) && t3.includes(String(b)), `Pesée ${a} → ${b} présente`); ok(Math.round((1 - b / a) * 100) === +ans.pesee, `Pesée ${a} → ${b} : ${Math.round((1 - b / a) * 100)} %`); }
}
ok(ans.porte === C.accomplice && ans.adn === C.culprit, 'Énigmes « porte » et « adn » : complice et coupable');
ok(C.accusation.questions.find((q) => q.id === 'quand').answer === 't2214' && X.scenes.find((s) => s.id === 'bureau').hot.some((h) => /22 h 14/.test(h.text)), 'Pendule arrêtée à 22 h 14');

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
{ const nums = X.contacts.map((c) => digits(c.num)); ok(new Set(nums).size === nums.length, 'Numéros de contacts uniques');
  const findable = [...C.pieces.map((p) => text(p.id)), ...X.msgs.map((m) => (m.text || '') + ' ' + (m.num || '')), ...X.msgs.flatMap((m) => (m.variants || []).flatMap((v) => (v.lines || []).map((l) => l.t))), ...X.msgs.flatMap((m) => (m.lines || []).map((l) => l.t)), C.print.brief || ''].map(digits).join('|');
  for (const c of X.contacts) ok(findable.includes(digits(c.num)), `Contact ${c.name} : numéro ${c.num} introuvable dans les pièces ou les messages`); }
for (const l of X.lab) { ok(itemIds.has(l.item), `Labo : objet ${l.item} inconnu`); ok(l.delay >= 5 && l.delay <= 10, `Labo ${l.item} : délai ${l.delay} min hors de 5–10`); }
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
  ok(liars.includes(C.culprit) && liars.includes(C.accomplice), `Frise : coupable et complice démasquables (${liars.join(', ')})`);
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
    else ok(k === 'chrono', `Film : étiquette ${t} inconnue`);
  }
  for (const w of R.witnesses) ok(flagsSet.has(w.flag) && flagsSet.has(w.late), `Film : drapeaux du témoin ${w.id}`);
  ok(qids.every((q) => R.frames.some((f) => f.tags.includes('acc:' + q))), 'Film : chaque question de l’accusation est montrée');
}
{ // Témoin qui disparaît : rencontre avant 50 min, VHF après, coûteuse
  const quai = X.map.places.find((p) => p.id === 'quai').actions[0]; const vhf = X.map.places.find((p) => p.id === 'capitainerie').actions.find((a) => a.id === 'vhf_tanguy');
  ok(quai.when.smLt === vhf.when.smGte && vhf.cost > 0, 'Témoin du quai : bascule rencontre → VHF au même instant, VHF coûteuse');
  const gone = X.msgs.find((m) => m.id === 'tanguy_gone'); ok(gone && gone.trig.sm === quai.when.smLt, 'Message de départ de l’Ar Vran au bon moment');
}

// ---------- 7. Horaires, calendrier, numéros ----------
for (const p of C.pieces) { const tx = text(p.id); for (const m of tx.matchAll(/\b(\d{1,2})[:h](\d{2})\b/g)) ok(+m[1] < 24 && +m[2] < 60, `${p.id} : heure invalide ${m[0]}`); }
{
  const J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi)) {
    const mo = MOIS.indexOf(m[3].toLowerCase()); const y = m[4] ? +m[4] : (mo <= 2 ? 2027 : 2026);
    ok(J[new Date(Date.UTC(y, mo, +m[2])).getUTCDay()] === m[1].toLowerCase(), `Jour de la semaine erroné : « ${m[0]} » dans ${where}`);
  }
  for (const [str, where] of allStrings) for (const m of str.matchAll(/\b(\d\d)\/(\d\d)\/(\d{4})\b/g)) { const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); ok(d.getUTCDate() === +m[1], `Date invalide ${m[0]} dans ${where}`); }
  for (const [s, where] of allStrings) for (const m of s.matchAll(/0\d(?: \d\d){4}/g)) ok(/^(06 39 98|02 61 91)/.test(m[0]), `Numéro non fictif ${m[0]} dans ${where}`);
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
  if (/\.(id|type|profile|duo|trio|ill|scene|input|answer|kind|salt|screen|culprit|accomplice|storage|sp|from|to|item|place|truth|sample|power|icon|num)$/.test(where) || !/\s/.test(s)) continue;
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
  // Les empreintes des codes d'accès sont rangées par numéro d'épisode : on les retire avant de chercher les réponses.
  const bare = pub.replace(/"episodes":\{[^}]*\}/, '').replace(/"episodes":\[[^\]]*\]/, '');
  ok(bare.length < pub.length, 'Listes d’épisodes retirées avant la recherche des réponses');
  for (const z of C.puzzles.filter((x) => !['choice', 'multi'].includes(x.input))) ok(!bare.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans data.js`);
  for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(plain(p.title).slice(0, 40)), `Titre de ${p.id} lisible en clair`);
  for (const s of [...C.meta.secrets, 'cabine 214', 'P-7']) ok(!pub.includes(s), `Indice verrouillé lisible en clair : ${s}`);
  for (const n of X.news.filter((x) => x.act > 1)) ok(!pub.includes(n.claims[1].t.slice(0, 30)), `JT de l’acte ${n.act} lisible en clair`);
} else warnings.push('data.js absent : lancez la construction avant la validation pour contrôler les fuites.');

console.log(`Validation de « ${C.meta.title} » : ${checks} contrôles, ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
console.log(`  ${C.suspects.length} suspects · ${C.pieces.length} pièces · ${C.puzzles.length} énigmes (${kinds.size} types) · ${X.scenes.length} scènes · ${X.msgs.length} messages · ${X.contacts.length} contacts`);
errors.forEach((e) => console.log('  ✗ ' + e));
warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
if (warnings.length > 40) console.log(`  … ${warnings.length - 40} autres avertissements`);
process.exitCode = errors.length ? 1 : 0;
