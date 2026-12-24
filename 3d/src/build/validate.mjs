// Validation des épisodes 3D : structure, références, preuves, extensions, mécaniques, répartition des pièces,
// typographie, et absence de fuite dans tout ce qui est publié en clair (données, décors, page).
// Ces contrôles valent pour tout épisode. Chaque épisode ajoute les siens dans son propre validate.mjs
// (réponses recalculées depuis le texte des pièces).
//   node 3d/src/build/validate.mjs [épisode…]
// Les points d'observation (ancrages dans les décors) sont contrôlés par les tests, dans un vrai navigateur.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DIR3, OUT3, EPISODES3, episode3, loadCase3 } from './lib3d.mjs';
import { pieceText } from '../../../src/render/docs.mjs';
import { plain } from '../../../src/render/typo.mjs';

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
// Numéros réservés à la fiction (Arcep) : aucun numéro du jeu ne peut appartenir à quelqu'un.
const FICTIF = /^(06 39 98|01 99 00|02 61 91|03 53 01|04 65 71|05 36 49)/;

export async function validate(ep) {
  const C = loadCase3(ep); const X = C.ext;
  const errors = []; const warnings = []; let checks = 0;
  const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); };
  const warn = (cond, msg) => { if (!cond) warnings.push(msg); };
  const P = Object.fromEntries(C.pieces.map((p) => [p.id, p]));
  const flat = (v) => plain(String(v ?? '')).replace(/[\s\u00a0\u202f]/g, ' ');
  const text = (id) => flat(pieceText(P[id], null, null));
  const min = (hhmm) => { const [h, m] = String(hhmm).split(':').map(Number); return h * 60 + m; };
  const digits = (s) => String(s).replace(/\D/g, '');
  const list = (k) => X[k] || [];
  const ids = (l) => new Set(l.map((x) => x.id));
  const unique = (l, name) => ok(new Set(l).size === l.length, `${name} : identifiants uniques`);
  const actOf = (o, d = 1) => o.act || d;

  // ---------- 1. Structure ----------
  ok(C.suspects.length === 7, `7 suspects attendus (${C.suspects.length})`);
  ok(C.suspects.some((s) => s.id === C.culprit) && C.suspects.some((s) => s.id === C.accomplice) && C.culprit !== C.accomplice, 'Coupable et complice définis et distincts');
  ok(C.pieces.length >= 38 && C.pieces.length <= 55, `38 à 55 pièces attendues (${C.pieces.length})`);
  unique(C.pieces.map((p) => p.id), 'Pièces'); unique(C.puzzles.map((z) => z.id), 'Énigmes');
  ok(C.acts.length === 3, 'Trois actes');
  for (const a of [1, 2, 3]) ok(C.pieces.filter((p) => p.act === a).every((p) => p.id.startsWith('ABC'[a - 1])), `Acte ${a} : préfixe des pièces`);
  const kinds = new Set(C.puzzles.map((z) => z.kind)); const types = new Set(C.pieces.map((p) => p.type));
  ok(kinds.size >= 8, `Au moins 8 types d’énigmes (${kinds.size})`);
  ok(C.puzzles.length >= 11, `Au moins 11 énigmes (${C.puzzles.length})`);
  ok(types.size >= 10, `Au moins 10 supports différents (${types.size})`);
  for (const g of [2, 3]) { const z = C.puzzles.filter((x) => x.gate === g); ok(z.length === 1 && z[0].act === g - 1, `Un verrou, posé à l’acte ${g - 1}, ouvre l’acte ${g}`); }
  for (const s of C.suspects) {
    const honest = /^Aucun mensonge/.test(s.lie || '');
    for (const k of ['motive', 'alibi', 'secret', 'lie', ...(honest ? [] : ['lieReason'])]) ok(s[k] && s[k].length > 10, `${s.name} : champ « ${k} » manquant`);
    ok(honest || (s.liePieces || []).length, `${s.name} : pièce où apparaît le mensonge manquante`);
    if (s.id !== C.culprit) { ok((s.exclusionPieces || []).length > 0, `${s.name} : aucune pièce d’exclusion`); ok(C.solution.eliminations.some((e) => e.suspect === s.id), `${s.name} : absent de la preuve d’unicité`); }
    ok(C.statementNodes[s.id] && C.interrogations[s.id]?.nodes.some((n) => n.id === C.statementNodes[s.id]), `${s.name} : nœud de déclaration absent`);
    ok(s.fig, `${s.name} : figurine absente`);
  }
  for (const p of C.pieces) for (const k of ['proves', 'excludes', 'where', 'unlockedBy']) ok(p.clue && p.clue[k], `${p.id} : clue.${k} manquant`);
  ok(C.ui && C.ui.storage === ep.storage && /^ns3d-/.test(ep.storage), 'Sauvegarde propre à l’épisode, au nom de l’application 3D (ns3d-…)');

  // ---------- 2. Drapeaux : qui les pose ----------
  const flags = new Set(C.puzzles.map((z) => 'z:' + z.id)); const addF = (l) => (l || []).forEach((f) => flags.add(f));
  for (const it of Object.values(C.interrogations)) { it.nodes.forEach((n) => addF(n.sets)); it.presents.forEach((p) => addF(p.sets)); }
  for (const k of ['scenes', 'ar']) list(k).forEach((s) => s.hot.forEach((h) => addF(h.sets)));
  for (const k of ['lab', 'crack', 'taps', 'banks']) list(k).forEach((x) => addF(x.sets));
  X.map.places.forEach((p) => (p.actions || []).forEach((a) => addF(a.sets)));
  list('contacts').forEach((c) => c.scripts.forEach((s) => addF(s.sets)));
  list('confront').forEach((c) => c.rounds.forEach((r) => r.opts.forEach((o) => addF(o.sets))));
  list('autopsy').forEach((a) => a.zones.forEach((z) => addF(z.sets)));
  list('dna').forEach((d) => d.candidates.forEach((c) => addF(c.sets)));
  list('plan3d').forEach((p) => (p.finds || []).forEach((f) => addF(f.sets)));
  list('chief').forEach((c) => c.questions.forEach((q) => q.opts.forEach((o) => addF(o.sets))));
  list('walk').forEach((w) => w.tests.forEach((t) => addF(t.sets)));
  list('objects3d').forEach((o) => o.marks.forEach((m) => addF(m.sets)));
  list('cipher').forEach((c) => c.pages.forEach((p) => addF(p.sets)));
  const itemIds = ids(list('items')); const powers = X.roles.list.flatMap((r) => r.power);
  const itemSources = new Set([...list('scenes'), ...list('ar')].flatMap((s) => s.hot.map((h) => h.item)).concat(list('autopsy').flatMap((a) => a.zones.map((z) => z.item)), list('contacts').flatMap((c) => c.scripts.map((s) => s.item)), list('items').filter((i) => i.sample).map((i) => i.id)).filter(Boolean));
  const placeIds = ids(X.map.places); const sceneIds = ids(list('scenes'));
  // Toute condition « when » porte sur quelque chose qui existe.
  const cond = (w, where) => { if (!w) return; for (const [k, v] of Object.entries(w)) for (const x of [].concat(v)) {
    if (['flag', 'notFlag'].includes(k)) ok(flags.has(x), `${where} : drapeau ${x} jamais posé`);
    else if (['item', 'notItem'].includes(k)) ok(itemIds.has(x), `${where} : objet ${x} inconnu`);
    else if (k === 'solved') ok(flags.has('z:' + x), `${where} : énigme ${x} inconnue`);
    else ok(['act', 'chrono', 'noChrono', 'smLt', 'smGte', 'mem'].includes(k), `${where} : condition ${k} inconnue`);
  } };
  X.map.places.forEach((p) => (p.actions || []).forEach((a) => cond(a.when, `Action ${p.id}/${a.id}`)));
  list('contacts').forEach((c) => c.scripts.forEach((s, i) => cond(s.when, `Contact ${c.id}, texte ${i + 1}`)));
  for (const k of ['msgs', 'scenes', 'autopsy', 'taps', 'objects3d']) list(k).forEach((m) => cond(m.when, `${k}/${m.id}`));

  // ---------- 3. Références ----------
  const strings = []; const walk = (v, where) => { if (typeof v === 'string') strings.push([v, where]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`); };
  walk(C, 'case');
  for (const [s, where] of strings) for (const m of s.matchAll(/\b([ABC]\d{2})\b/g)) ok(P[m[1]], `Référence à une pièce inexistante ${m[1]} dans ${where}`);
  // Un texte visible dès un acte ne cite pas une pièce d'un acte suivant.
  const early = (o, act, where) => { const l = []; const w = (v) => { if (typeof v === 'string') l.push(v); else if (Array.isArray(v)) v.forEach(w); else if (v && typeof v === 'object') Object.values(v).forEach(w); }; w(o); for (const s of l) for (const m of s.matchAll(/\b([ABC]\d{2})\b/g)) if (P[m[1]]) ok(P[m[1]].act <= act, `${where} : ${m[1]} citée dès l’acte ${act}`); };
  for (const p of C.pieces) early(p.content, p.act, `Pièce ${p.id}`);
  for (const z of C.puzzles) early([z.prompt, z.hints, z.reward, z.choices], z.act, `Énigme ${z.id}`);
  for (const a of C.acts) early([a.intro, a.objectives], a.id, `Présentation de l’acte ${a.id}`);
  for (const k of ['scenes', 'items', 'lab', 'autopsy', 'cipher', 'second', 'reco', 'dna', 'ar', 'plan3d', 'chief', 'walk', 'crack', 'objects3d', 'confront', 'news']) for (const o of list(k)) early({ ...o, cells: null }, actOf(o), `${k}/${o.id || o.act || o.item}`);
  for (const m of list('msgs')) early(m, Math.max(actOf(m), (m.when || {}).act || 0), `Message ${m.id}`);
  X.map.places.forEach((p) => { early([p.desc, p.sub, (p.lock || {}).text], p.act || 1, `Lieu ${p.id}`); (p.actions || []).forEach((a) => early(a, Math.max(p.act || 1, (a.when || {}).act || 1), `Action ${a.id}`)); });
  for (const z of C.puzzles) {
    ok(z.hints.length === 3, `Énigme ${z.id} : trois indices`);
    z.pieces.forEach((id) => { ok(P[id], `Énigme ${z.id} : pièce ${id} inconnue`); ok(!P[id] || P[id].act <= z.act, `Énigme ${z.id} : pièce ${id} pas encore disponible à l’acte ${z.act}`); });
    ok((z.mustContain || []).length > 0, `Énigme ${z.id} : aucun passage indispensable (mustContain)`);
    for (const [pid, str] of z.mustContain || []) { ok(z.pieces.includes(pid), `Énigme ${z.id} : ${pid} cité dans mustContain mais pas dans pieces`); ok(P[pid] && text(pid).includes(str), `Énigme ${z.id} : « ${str} » introuvable dans ${pid}`); }
    if (['choice', 'multi'].includes(z.input)) { for (const a of z.answer.split(',')) ok((z.choices || []).some((c) => c[0] === a), `Énigme ${z.id} : réponse ${a} absente des choix`); ok(z.answer === z.answer.split(',').sort().join(','), `Énigme ${z.id} : réponses à ranger par ordre alphabétique`); }
    else { const n = /^digits(\d)$/.exec(z.input); ok(n && new RegExp(`^\\d{${n[1]}}$`).test(z.answer), `Énigme ${z.id} : réponse conforme à la saisie ${z.input}`); }
    if (z.scene) ok(sceneIds.has(z.scene), `Énigme ${z.id} : scène ${z.scene} inconnue`);
  }
  for (const e of C.solution.eliminations) { ok(C.suspects.some((s) => s.id === e.suspect), `Élimination : ${e.suspect} inconnu`); e.pieces.forEach((id) => ok(P[id], `Élimination ${e.suspect} : pièce ${id} inconnue`)); }
  const nodeIds = new Set();
  for (const [sid, it] of Object.entries(C.interrogations)) {
    ok(C.suspects.some((s) => s.id === sid), `Interrogatoire d’un suspect inconnu : ${sid}`);
    ok(it.intro && it.tooEarly && it.default, `${sid} : textes d’interrogatoire manquants`);
    for (const n of it.nodes) { ok(!nodeIds.has(n.id), `Nœud dupliqué ${n.id}`); nodeIds.add(n.id); early([n.q, n.a], n.act, `Question ${n.id}`); (n.requires?.seen || []).forEach((id) => ok(P[id] && P[id].act <= n.act, `${n.id} : pièce requise ${id} indisponible`)); (n.requires?.flags || []).forEach((f) => ok(flags.has(f), `${n.id} : drapeau ${f} jamais posé`)); }
    for (const pr of it.presents) {
      if (pr.piece.startsWith('@')) ok(itemIds.has(pr.piece.slice(1)), `${sid} : objet présenté inconnu ${pr.piece}`);
      else { ok(P[pr.piece], `${sid} : pièce présentée inconnue ${pr.piece}`); ok(!P[pr.piece] || P[pr.piece].act <= pr.act, `${sid} : pièce ${pr.piece} présentée avant d’être disponible`); }
      (pr.requiresFlags || []).forEach((f) => ok(flags.has(f), `${sid}/${pr.piece} : drapeau ${f} jamais posé`));
      if (pr.requiresAsked) ok(it.nodes.some((n) => n.id === pr.requiresAsked), `${sid}/${pr.piece} : question ${pr.requiresAsked} inconnue`);
    }
    for (const a of [1, 2, 3]) ok(it.nodes.some((n) => n.act === a) || it.presents.some((p) => p.act === a), `${sid} : rien de neuf à dire à l’acte ${a}`);
  }
  { const used = new Set(); C.puzzles.forEach((z) => z.pieces.forEach((p) => used.add(p))); Object.values(C.interrogations).forEach((it) => it.presents.forEach((p) => used.add(p.piece))); C.solution.eliminations.forEach((e) => e.pieces.forEach((p) => used.add(p))); X.map.places.forEach((p) => (p.pieces || []).forEach((x) => used.add(x))); for (const k of ['taps', 'banks', 'objects3d']) list(k).forEach((t) => used.add(t.piece));
    for (const p of C.pieces) warn(used.has(p.id), `${p.id} : pièce jamais utilisée (énigme, interrogatoire, élimination, carte)`); }

  // ---------- 4. Accusation ----------
  const Q = C.accusation.questions;
  ok(Q.reduce((s, q) => s + q.points, 0) === 100, 'Accusation : le total des points n’est pas 100');
  Q.forEach((q) => ok(q.choices.some((c) => c[0] === q.answer), `Accusation ${q.id} : réponse absente`));
  ok(Q.find((q) => q.id === 'qui').answer === C.culprit && Q.find((q) => q.id === 'complice').answer === C.accomplice, 'Accusation : coupable et complice');

  // ---------- 5. Extensions ----------
  const roleIds = X.roles.list.map((r) => r.id);
  ok(roleIds.length === 4 && C.profiles.every((p) => roleIds.includes(p.id)), 'Un rôle par profil (4)');
  for (const [n, who] of [[2, ['A', 'B']], [3, ['terrain', 'scientifique', 'interrogatoire']]]) { const m = X.roles.map[n]; ok(m && who.every((g) => m[g]) && new Set(who.flatMap((g) => m[g])).size === 4, `Rôles à ${n} joueurs : les 4 rôles répartis`); }
  for (const r of X.roles.list) { ok(r.brief && r.secret && r.power, `Rôle ${r.id} complet`); early([r.brief, r.secret], 1, `Rôle ${r.id}`); }
  ok(X.chrono.minutes > 0 && /^\d\d:\d\d$/.test(X.chrono.start) && X.chrono.end.penalty > 0, 'Chrono défini');
  unique(list('msgs').map((m) => m.id), 'Messages');
  for (const m of list('msgs')) {
    ok(!m.to || roleIds.includes(m.to), `Message ${m.id} : rôle destinataire inconnu`); ok((m.trig || {}).sm == null || m.trig.sm <= X.chrono.minutes, `Message ${m.id} : après la fin du chrono`);
    ok(m.text || m.lines || m.variants, `Message ${m.id} : vide`); ok(['sms', 'call', 'voice', 'video'].includes(m.kind), `Message ${m.id} : type`); if ((m.trig || {}).flag) [].concat(m.trig.flag).forEach((f) => ok(flags.has(f), `Message ${m.id} : drapeau ${f} jamais posé`));
    for (const [k, l] of [['autopsy', 'autopsy'], ['chief', 'chief'], ['crack', 'crack']]) if (m[k]) ok(ids(list(l)).has(m[k]), `Message ${m.id} : ${k} ${m[k]} inconnu`);
  }
  ok(list('msgs').some((m) => m.variants && m.variants.some((v) => /^ep/.test(v.if || ''))), 'Mémoire : au moins un message varie selon les épisodes déjà joués');
  { const eps = new Set(X.memory.eps.map((e) => 'ep' + e.ep)); const uses = strings.filter(([, w]) => /\.(if|mem)$/.test(w)).map(([s]) => s); for (const u of uses) { ok(eps.has(u.split(':')[0]), `Mémoire : ${u} ne correspond à aucun épisode proposé`); ok(!/:wrong/.test(u), 'Mémoire : aucune réaction à une accusation à tort'); } }
  { const nums = list('contacts').map((c) => digits(c.num)); ok(new Set(nums).size === nums.length, 'Numéros de contacts uniques');
    const found = [...C.pieces.map((p) => text(p.id)), ...list('msgs').flatMap((m) => [m.text || '', m.num || '', ...(m.lines || []).map((l) => l.t), ...(m.variants || []).flatMap((v) => (v.lines || []).map((l) => l.t))]), ...X.roles.list.map((r) => r.secret), ...X.map.places.flatMap((p) => [p.desc, ...(p.actions || []).flatMap((a) => (a.lines || []).map((l) => l.t))]), ...list('objects3d').flatMap((o) => [...o.marks.map((m) => m.text), ...(o.decals || []).flatMap((d) => d.text)]), ...list('contacts').flatMap((c) => c.scripts.flatMap((s) => (s.lines || []).map((l) => l.t)))].map((s) => digits(flat(s))).join('|');
    for (const c of list('contacts')) ok(found.includes(digits(c.num)), `Contact ${c.name} : numéro ${c.num} introuvable dans les pièces ou les messages`); }
  for (const l of list('lab')) { ok(itemIds.has(l.item), `Labo : objet ${l.item} inconnu`); ok(l.delay >= 3 && l.delay < 20, `Labo ${l.item} : délai ${l.delay} min hors de 3–19`); }
  for (const i of list('items')) { ok(itemSources.has(i.id), `Objet ${i.id} : jamais trouvable`); ok(i.parts || i.model, `Objet ${i.id} : pas de modèle 3D`); }
  for (const p of X.map.places) {
    (p.pieces || []).forEach((id) => ok(P[id], `Lieu ${p.id} : pièce ${id} inconnue`));
    if (p.lock?.item) ok(itemIds.has(p.lock.item), `Lieu ${p.id} : clé ${p.lock.item} inconnue`); if (p.lock?.flag) ok(flags.has(p.lock.flag), `Lieu ${p.id} : drapeau ${p.lock.flag} jamais posé`); if (p.lock?.role) ok(powers.includes(p.lock.role), `Lieu ${p.id} : pouvoir ${p.lock.role} inconnu`);
    for (const a of p.actions || []) { ok(a.lines?.length || a.variants, `Action ${a.id} : texte`); if (a.power) ok(powers.includes(a.power), `Action ${a.id} : pouvoir inconnu`); }
  }
  ok(X.map.places.some((p) => p.lock?.flag || p.lock?.item), 'Carte : au moins un lieu à ouvrir');
  for (const s of list('scenes')) {
    ok(placeIds.has(s.place), `Scène ${s.id} : lieu ${s.place} inconnu`); unique(s.hot.map((h) => h.id), `Scène ${s.id}`);
    for (const h of s.hot) { ok(h.label && h.text && h.zone, `Scène ${s.id}/${h.id} : textes`); if (h.item) ok(itemIds.has(h.item), `Scène ${s.id}/${h.id} : objet ${h.item} inconnu`); }
    if (s.timed) ok(s.timed === 300 && s.retimed < s.timed, `Perquisition ${s.id} : 5 minutes, puis moins`);
  }
  ok(list('scenes').some((s) => (s.mode || 'orbit') === 'orbit' && !s.dark && !s.timed && s.hot.length >= 8), 'Une grande scène de crime à observer (8 points au moins)');
  ok(list('scenes').some((s) => s.hot.some((h) => h.near)), 'Au moins un détail visible seulement de très près');
  ok(list('scenes').some((s) => s.timed), 'Une perquisition minutée'); ok(list('scenes').some((s) => s.dark && s.hot.some((h) => h.item)), 'Une fouille à la lampe torche, avec un objet à trouver');
  for (const s of list('scenes').filter((x) => x.mode === 'cadrage')) ok(s.hot.length === 1 && s.frame && s.frame.img, `Cadrage ${s.id} : une photo et un seul angle`);
  for (const a of list('autopsy')) { ok(a.limit > 0 && a.limit < a.zones.length, `Autopsie ${a.id} : il faut choisir`); a.zones.forEach((z) => { if (z.item) ok(itemIds.has(z.item), `Autopsie ${a.id}/${z.id} : objet inconnu`); }); if (a.power) ok(powers.includes(a.power), `Autopsie ${a.id} : pouvoir inconnu`); }
  for (const n of list('news')) {
    ok(n.claims.length === 6 && n.claims.filter((c) => c.false).length >= 2 && n.claims.filter((c) => !c.false).length >= 2, `JT acte ${n.act} : 6 affirmations, vraies et fausses`);
    for (const c of n.claims) { ok(/\b[ABC]\d{2}\b/.test(c.why), `JT acte ${n.act} : justification sans pièce « ${c.t.slice(0, 40)} »`); ok(/^(Vrai|Faux)/.test(c.why) && /^Faux/.test(c.why) === !!c.false, `JT acte ${n.act} : « ${c.t.slice(0, 40)} » et sa justification se contredisent`); }
    ok(n.lines.length >= 3, `JT acte ${n.act} : texte lu`);
  }
  for (const c of list('confront')) {
    ok(C.suspects.some((s) => s.id === c.a) && C.suspects.some((s) => s.id === c.b), `Confrontation ${c.id} : suspects`);
    c.rounds.forEach((r, i) => { ok(r.opts.filter((o) => o.ok).length === 1, `Confrontation ${c.id}, manche ${i + 1} : une seule bonne question`); r.opts.forEach((o) => (o.requires || []).forEach((f) => ok(flags.has(f), `Confrontation ${c.id} : drapeau ${f} jamais posé`))); });
  }
  // Tables de trajets : symétriques, complètes.
  const trip = (T) => (a, b) => (T[a] || {})[b] ?? (T[b] || {})[a];
  for (const [k, l] of [['Frise', X.frise ? [X.frise] : []], ['Reconstitution', list('reco')], ['Marche', list('walk')]]) for (const F of l) for (const a of F.places) for (const b of F.places) { const t = trip(F.travel)(a.id, b.id); ok(Number.isFinite(t) && t === trip(F.travel)(b.id, a.id) && (a.id === b.id) === (t === 0), `${k} : trajet ${a.id} – ${b.id}`); }
  { // Frise : vérités conformes aux preuves, trajets possibles, menteurs détectables
    const F = X.frise; const tr = trip(F.travel);
    ok(F.goal.every((g) => F.people.some((p) => p.id === g)), 'Frise : objectif sur des personnes connues');
    for (const pe of F.people) {
      const row = F.cells[pe.id]; ok(row, `Frise : ligne ${pe.id} absente`); if (!row) continue;
      F.slots.forEach((sl, i) => {
        const c = row[sl]; ok(c && F.places.some((p) => p.id === c.truth), `Frise ${pe.id} ${sl} : vérité inconnue`); if (!c) return;
        for (const p of [].concat(c.proof || [])) { ok(p.place === c.truth, `Frise ${pe.id} ${sl} : preuve contraire à la vérité`); (p.flags || []).forEach((f) => ok(flags.has(f), `Frise ${pe.id} ${sl} : drapeau ${f} jamais posé`)); early(p.text, p.act, `Frise ${pe.id} ${sl}`); }
        if (c.claim) ok(P[c.claim.src] && F.places.some((p) => p.id === c.claim.place), `Frise ${pe.id} ${sl} : déclaration`);
        if (i) { const need = tr(row[F.slots[i - 1]].truth, c.truth); ok(need <= min(sl) - min(F.slots[i - 1]), `Frise ${pe.id} : trajet impossible entre ${F.slots[i - 1]} et ${sl}`); }
      });
    }
    for (const g of F.goal) ok(F.slots.every((sl) => [].concat(F.cells[g][sl].proof).length), `Frise : ${g} entièrement prouvable`);
    const liars = F.people.filter((pe) => F.slots.some((sl) => { const c = F.cells[pe.id][sl]; return c.claim && c.claim.place !== c.truth && [].concat(c.proof).length; })).map((p) => p.id);
    ok(liars.includes(C.culprit), `Frise : coupable démasquable (${liars.join(', ')})`);
  }
  for (const R of list('reco')) { const tr = trip(R.travel); for (const g of R.goal || R.cast.map((c) => c.id)) R.slots.forEach((sl, i) => { const c = R.cells[g]?.[sl]; ok(c && [].concat(c.proof).length && [].concat(c.proof).every((p) => p.place === c.truth), `Reconstitution ${g} ${sl} : prouvée`); if (c) [].concat(c.proof).forEach((p) => { (p.flags || []).forEach((f) => ok(flags.has(f), `Reconstitution ${g} ${sl} : drapeau ${f}`)); early(p.text, p.act, `Reconstitution ${g} ${sl}`); }); if (i && c) ok(tr(R.cells[g][R.slots[i - 1]].truth, c.truth) <= min(sl) - min(R.slots[i - 1]), `Reconstitution ${g} : trajet impossible avant ${sl}`); }); }
  { // Film : étiquettes valides
    const R = X.replay; const qids = Q.map((q) => q.id);
    ok(R.frames.length >= 8, 'Film : au moins 8 plans');
    for (const f of R.frames) { ok(f.shot && f.shot.set && f.shot.view, `Film, « ${f.t} » : plan de caméra`); for (const t of f.tags || []) {
      const [k, a, ...b] = t.split(':');
      if (k === 'acc') ok(qids.includes(a), `Film : question ${a} inconnue`);
      else if (k === 'hint') ok(flags.has('z:' + a), `Film : énigme ${a} inconnue`);
      else if (k === 'frise') ok(X.frise.people.some((p) => p.id === a) && X.frise.slots.includes(b.join(':')), `Film : case de frise ${t} inconnue`);
      else if (k === 'witness') ok(R.witnesses.some((w) => w.id === a), `Film : témoin ${a} inconnu`);
      else if (k === 'search') ok(list('scenes').some((s) => s.id === a && s.timed), `Film : perquisition ${a} inconnue`);
      else if (k === 'reco') ok(list('reco')[0].cast.some((c) => c.id === a) && list('reco')[0].slots.includes(b.join(':')), `Film : case ${t} inconnue`);
      else ok(k === 'chrono', `Film : étiquette ${t} inconnue`);
    } }
    for (const w of R.witnesses) ok(flags.has(w.flag) && (!w.late || flags.has(w.late)), `Film : drapeaux du témoin ${w.id}`);
    ok(qids.every((q) => R.frames.some((f) => (f.tags || []).includes('acc:' + q))), 'Film : chaque question de l’accusation est montrée');
  }

  // ---------- 6. Mécaniques ----------
  for (const D of list('dna')) { const good = D.candidates.filter((c) => c.match); ok(good.length === 1 && good[0].id === C.culprit, `ADN ${D.id} : un seul profil correspondant, celui du coupable`); ok(D.delay >= 5 && D.delay <= 20 && itemIds.has(D.item) && itemSources.has(D.item), `ADN ${D.id} : délai réel et prélèvement trouvable`); ok(powers.includes(D.power), `ADN ${D.id} : pouvoir connu`); ok(D.candidates.length >= 4, `ADN ${D.id} : quatre personnes au moins à comparer`); }
  for (const A of list('ar')) { ok(A.hot.filter((h) => h.key).length >= 3 && A.set, `RA ${A.id} : décor et 3 détails clés`); unique(A.hot.map((h) => h.id), `RA ${A.id}`); }
  for (const P3 of list('plan3d')) {
    const rid = new Map(P3.rooms.map((r) => [r.id, r])); unique(P3.rooms.map((r) => r.id), 'Plan, pièces'); unique(P3.doors.map((r) => r.id), 'Plan, portes');
    for (const d of P3.doors) {
      ok(rid.has(d.a) && rid.has(d.b), `Plan : porte ${d.id} vers une pièce inconnue`); ok(P3.floors.some((f) => f.id === d.floor), `Plan : étage de ${d.id}`);
      for (const r of [rid.get(d.a), rid.get(d.b)]) if (r) { const dx = Math.max(r.x - d.x, 0, d.x - r.x - r.w), dy = Math.max(r.y - d.y, 0, d.y - r.y - r.h); ok(Math.hypot(dx, dy) <= 16, `Plan : porte ${d.id} trop loin du mur de ${r.id}`); }
    }
    const route = (who, from, to, avoid) => { const can = (d) => d.who === 'all' || [].concat(d.who || []).includes(who); const seen = new Set([from]); const q = [from]; while (q.length) { const r = q.shift(); if (r === to) return true; for (const d of P3.doors) { if (!can(d) || (avoid && d.cam)) continue; if (d.oneway && d.a !== r && ![].concat(d.open || []).includes(who)) continue; const nx = d.a === r ? d.b : d.b === r ? d.a : null; if (!nx || seen.has(nx) || (avoid && rid.get(nx).cam)) continue; seen.add(nx); q.push(nx); } } return false; };
    for (const f of P3.finds) ok(rid.has(f.from) && rid.has(f.to) && P3.people.some((x) => x.id === f.who) && route(f.who, f.from, f.to, !!f.avoid) === !f.none, `Plan : la trouvaille ${f.id} ne correspond pas au calcul de passage`);
    ok(P3.finds.some((f) => f.who === C.culprit && !f.none), 'Plan : le passage du coupable est une trouvaille');
  }
  for (const Cf of list('chief')) {
    ok(list('msgs').some((m) => m.chief === Cf.id && actOf(m) === actOf(Cf)), `Appel ${Cf.id} : message qui l’ouvre`);
    Cf.questions.forEach((q, i) => { ok(q.opts.filter((o) => o.ok).length === 1, `Appel ${Cf.id}, question ${i + 1} : une seule bonne réponse`); ok(q.opts.some((o) => !o.ok && (o.min > 0 || o.pts > 0)), `Appel ${Cf.id}, question ${i + 1} : une mauvaise réponse coûte`); });
  }
  for (const W of list('walk')) {
    const tr = trip(W.travel);
    for (const T of W.tests) {
      let pos = W.starts[T.c], t = min(W.start), feasible = true;
      for (const n of T.need) { const d = tr(pos, n.place); if (d == null || t + d > min(n.at)) { feasible = false; break; } t = Math.max(t + d, min(n.at)); pos = n.place; ok(W.places.some((p) => p.id === n.place) && min(n.at) >= min(W.start) && min(n.at) <= min(W.end), `Marche : étape ${T.id} ${n.at} hors scène`); }
      ok(feasible === !!T.goal, `Marche : test ${T.id} ${T.goal ? 'devrait être faisable' : 'devrait être impossible'}`); ok(W.cast.some((c) => c.id === T.c), `Marche : personnage du test ${T.id}`);
    }
    ok(W.tests.some((t) => t.goal) && W.tests.some((t) => !t.goal), 'Marche : des trajets possibles et des impossibles');
  }
  for (const K of list('crack')) {
    const deck = K.deck.map((d) => d[0]); ok(K.suspect === C.culprit && K.steps.length >= 3 && K.sets.length, 'Aveu filmé : coupable, trois mensonges, aveu'); ok(list('msgs').some((m) => m.crack === K.id), 'Aveu filmé : appel vidéo qui l’ouvre');
    for (const id of deck) ok(P[id] || itemIds.has(id) || flags.has(id), `Aveu : preuve ${id} inconnue`);
    for (const [i, st] of K.steps.entries()) for (const pf of [].concat(st.proof)) ok(deck.includes(pf), `Aveu, mensonge ${i + 1} : preuve ${pf} absente du paquet`);
  }
  ok(list('taps').length === 3 && new Set(list('taps').map((t) => t.act)).size === 3, 'Écoutes : une par acte');
  for (const t of list('taps')) { const p = P[t.piece]; ok(p && p.type === 'audio' && p.act === t.act && p.content.lines[t.key] && !/^\[/.test(p.content.lines[t.key].t), `Écoute ${t.id} : phrase clé dans la pièce ${t.piece}`); const ref = p ? digits(p.content.ref) : ''; for (const k of ['from', 'to']) ok(ref.includes(digits(t[k])), `Écoute ${t.id} : numéro « ${t[k]} » absent de la pièce ${t.piece}`); }
  ok(list('objects3d').length >= 3, 'Au moins 3 preuves en 3D');
  for (const o of list('objects3d')) { ok(o.item ? itemIds.has(o.item) : P[o.piece] && P[o.piece].act <= o.act, `Objet ${o.id} : relié à un scellé ou à une pièce disponible`); ok(o.marks.length >= 3 && o.marks.some((m) => m.key !== false && m.key), `Objet ${o.id} : trois détails, dont un important`); ok(o.model || (o.parts || []).length >= 4, `Objet ${o.id} : modèle 3D`); ok(!o.marks.some((m) => m.needs === 'open') || o.opens, `Objet ${o.id} : un détail demande de l’ouvrir, mais il ne s’ouvre pas`); }
  for (const b of list('banks')) { const bk = P[b.piece]; const n = bk.content.rows.length; ok(bk.type === 'bank' && bk.act <= b.act && [...Object.keys(b.bad), ...Object.keys(b.fine || {})].every((i) => +i < n) && Object.keys(b.bad).length >= 3 && !Object.keys(b.bad).some((i) => (b.fine || {})[i]), `Relevé ${b.id} : lignes valides`); ok(Object.keys({ ...b.bad, ...b.fine }).length === n, `Relevé ${b.id} : chaque ligne a son explication`); }
  for (const c of list('cipher')) { ok(!c.item || itemIds.has(c.item), `Carnet ${c.id} : objet inconnu`); ok(!c.key || flags.has(c.key), `Carnet ${c.id} : clé inconnue`); }
  for (const s of list('second')) { ok(!s.puzzle || flags.has('z:' + s.puzzle), `Comparaison ${s.id} : énigme inconnue`); s.rows.forEach((r) => { if (r.flag) ok(flags.has(r.flag), `Comparaison ${s.id} : drapeau ${r.flag} jamais posé`); }); }
  if (X.trial) X.trial.rounds.forEach((r, i) => ok(r.opts.filter((o) => o.ok).length === 1, `Procès, objection ${i + 1} : une seule bonne réponse`));

  // ---------- 7. Horaires, calendrier, numéros ----------
  const year = +(C.meta.year || (strings.map(([s]) => /\b\d{1,2} (?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})/.exec(s)).filter(Boolean)[0] || [])[1]);
  for (const p of C.pieces) for (const m of text(p.id).matchAll(/\b(\d{1,2})(?::| h )(\d{2})\b/g)) ok(+m[1] < 24 && +m[2] < 60, `${p.id} : heure invalide ${m[0]}`);
  for (const [s, where] of strings) {
    for (const m of s.matchAll(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi)) ok(JOURS[new Date(Date.UTC(m[4] ? +m[4] : year, MOIS.indexOf(m[3].toLowerCase()), +m[2])).getUTCDay()] === m[1].toLowerCase(), `Jour de la semaine erroné : « ${m[0]} » dans ${where}`);
    for (const m of s.matchAll(/\b(\d\d)\/(\d\d)\/(\d{4})\b/g)) { const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); ok(d.getUTCDate() === +m[1], `Date invalide ${m[0]} dans ${where}`); }
    for (const m of s.matchAll(/\b0\d(?: \d\d){4}\b/g)) ok(FICTIF.test(m[0]), `Numéro non fictif ${m[0]} dans ${where}`);
  }

  // ---------- 8. Répartition des pièces ----------
  const holder = (p, n) => (n === 2 ? p.duo : n === 3 ? (p.trio || p.profile) : p.profile);
  const groups = { 2: ['A', 'B'], 3: ['terrain', 'scientifique', 'interrogatoire'], 4: C.profiles.map((p) => p.id) };
  for (const [n, who] of Object.entries(groups)) {
    for (const a of [1, 2, 3]) for (const g of who) ok(C.pieces.some((p) => p.act === a && holder(p, +n) === g), `Acte ${a}, ${n} joueurs : aucune pièce pour ${g}`);
    const counts = who.map((g) => C.pieces.filter((p) => holder(p, +n) === g).length);
    ok(Math.max(...counts) / Math.min(...counts) <= 1.5, `${n} joueurs : répartition déséquilibrée (${counts.join('/')})`);
    for (const p of C.pieces) ok(who.includes(holder(p, +n)), `${p.id} : détenteur inconnu à ${n} joueurs`);
    const cross = C.puzzles.filter((z) => new Set(z.pieces.map((id) => holder(P[id], +n))).size >= 2).length; ok(cross >= 5, `${n} joueurs : seulement ${cross} énigmes à croiser`);
  }

  // ---------- 9. Typographie française ----------
  for (const [s, where] of strings) {
    if (/\.(id|type|profile|duo|trio|ill|img|draw|scene|input|answer|kind|salt|screen|culprit|accomplice|storage|sp|from|item|place|truth|sample|power|icon|num|emblem|font|set|model|color|bg|mat|s|at)$/.test(where) || /\.(shot|parts|decals|fig|portrait|cam|view)\b/.test(where) || !/\s/.test(s)) continue;
    warn(!/ ,|  |\s\.(?!\.)/.test(s), `Espace mal placée dans ${where} : « ${s.slice(0, 60)} »`);
    warn(!/'/.test(s), `Apostrophe droite dans ${where} : « ${s.slice(0, 60)} »`);
    warn(!/"/.test(s), `Guillemets droits dans ${where}`);
    warn(!/\.\.\./.test(s), `Points de suspension à remplacer par … dans ${where}`);
    warn(!/[^\s\d(«][:;?!](?=\s|$)/.test(s.replace(/https?:\S+/g, '')) || /\d:\d/.test(s), `Espace manquante avant une ponctuation dans ${where} : « ${s.slice(0, 60)} »`);
  }

  // ---------- 10. Images ----------
  const imgs = new Set(); for (const [s, where] of strings) if (/\.img$/.test(where)) imgs.add(s);
  for (const n of imgs) ok(['webp', 'jpg', 'png'].some((x) => fs.existsSync(path.join(ep.dir, 'images', `${n}.${x}`))), `Image absente : images/${n}`);
  for (const p of C.pieces) for (const pl of [...(p.content.plates || []), ...(p.content.photo ? [p.content.photo] : [])]) ok(!pl.img || (pl.alt && pl.alt.length > 10), `${p.id} : image ${pl.img} sans description`);

  // ---------- 11. Rien de secret dans ce qui est publié en clair ----------
  const out = path.join(process.env.OUT3D ? path.resolve(process.env.OUT3D) : OUT3, ep.slug); const secrets = [...(C.meta.secrets || []), C.meta.truthCode];
  const files = ['data.js', 'decor.js', 'index.html', 'app.js'].map((f) => path.join(out, f));
  if (files.every((f) => fs.existsSync(f))) {
    const win = {}; new Function('window', fs.readFileSync(files[0], 'utf8'))(win); const D = win.NS_DATA; const pub = JSON.stringify({ ...D, locked: undefined, access: undefined, episodes: undefined, version: undefined });
    ok(D.locked[2] && D.locked[3] && D.locked.epi && D.locked.epiTruth && pub.length < JSON.stringify(D).length, 'Données : actes II, III et vérité chiffrés');
    for (const z of C.puzzles) { if (!['choice', 'multi'].includes(z.input)) ok(!pub.includes(`"${z.answer}"`), `Réponse de ${z.id} lisible dans les données publiques`); if (z.act > 1) ok(!pub.includes(z.title) && !pub.includes(plain(z.prompt).slice(0, 40)), `Énigme ${z.id} lisible avant son acte`); }
    for (const p of C.pieces.filter((x) => x.act > 1)) ok(!pub.includes(JSON.stringify(p.title).slice(1, -1)), `Titre de ${p.id} lisible en clair`);
    for (const n of list('news').filter((x) => x.act > 1)) ok(!pub.includes(n.claims[1].t.slice(0, 30)), `JT de l’acte ${n.act} lisible en clair`);
    for (const f of files.slice(1)) { const t = fs.readFileSync(f, 'utf8'); for (const s of secrets) ok(!t.includes(s), `${path.basename(f)} : « ${s} » lisible en clair`); }
    for (const s of secrets) ok(!pub.includes(s), `Données publiques : « ${s} » lisible en clair`);
    // Les décors sont publics : aucun texte d'enquête des actes II et III ne doit s'y trouver.
    const dec = fs.readFileSync(files[1], 'utf8'); const later = [...C.pieces.filter((p) => p.act > 1).map((p) => text(p.id)), ...list('objects3d').filter((o) => actOf(o) > 1).flatMap((o) => (o.decals || []).flatMap((d) => d.text))].flatMap((s) => String(s || '').split(/[.!?:;«»]\s*/)).map((s) => s.trim()).filter((s) => s.length >= 18);
    for (const s of new Set(later)) if (dec.includes(s)) errors.push(`Décor : texte d’enquête lisible en clair « ${s.slice(0, 70)} »`); checks++;
    ok(C.puzzles.every((z) => z.answer.length < 4 || ['choice', 'multi'].includes(z.input) || !new RegExp(`["'\`]${z.answer}["'\`]`).test(dec)), 'Décor : aucune réponse en clair');
  } else warnings.push('Application non construite : lancez « npm run build:3d » avant la validation pour contrôler les fuites.');

  // ---------- 12. Contrôles propres à l'épisode ----------
  const own = path.join(ep.dir, 'validate.mjs'); const T = { C, X, P, ok, warn, text, flat, min, digits, flags, itemIds, list, strings, trip, actOf, ep, plain };
  if (fs.existsSync(own)) await (await import(pathToFileURL(own).href)).default(T); else warnings.push(`Aucun contrôle propre à l’épisode (${path.relative(DIR3, own)}).`);

  const summary = `${C.suspects.length} suspects · ${C.pieces.length} pièces (${types.size} supports) · ${C.puzzles.length} énigmes (${kinds.size} types) · ${list('scenes').length} scènes · ${list('objects3d').length} preuves en 3D · ${list('msgs').length} messages · ${list('contacts').length} contacts · ${list('taps').length} écoutes · ${list('banks').length} relevé bancaire · ${list('dna').length} test ADN · ${list('crack')[0]?.steps.length || 0} mensonges filmés · ${X.trial?.rounds.length || 0} objections · ${X.replay.frames.length} plans de film`;
  return { title: C.meta.title, checks, errors, warnings, summary };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  for (const ep of process.argv.length > 2 ? process.argv.slice(2).map(episode3) : EPISODES3) {
    const r = await validate(ep);
    console.log(`Validation de « ${r.title} » : ${r.checks} contrôles, ${r.errors.length} erreur(s), ${r.warnings.length} avertissement(s).\n  ${r.summary}.`);
    r.errors.forEach((e) => console.log('  ✗ ' + e)); r.warnings.slice(0, 40).forEach((w) => console.log('  ⚠ ' + w));
    if (r.warnings.length > 40) console.log(`  … ${r.warnings.length - 40} autres avertissements`);
    if (r.errors.length) process.exitCode = 1;
  }
}
