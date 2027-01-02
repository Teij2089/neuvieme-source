// Construit l'application web statique d'un épisode à partir de son case.json.
//   node src/build/build.mjs                 (épisode 1 → docs/)
//   EPISODE=2 node src/build/build.mjs       (épisode 2 → docs/la-servante/)
import fs from 'node:fs';
import esbuild from 'esbuild';
import path from 'node:path';
import { ROOT, EP, EPISODES, loadAccess, loadCase, puzzleHash, accHash, encrypt, sha256, rmrf, mkdirp, KDF_ITER } from './lib.mjs';
import { renderPiece } from '../render/docs.mjs';
import { illustration, portrait } from '../render/illustrations.mjs';
import { rich, frTypo, escapeHtml as esc } from '../render/typo.mjs';
import { pathToFileURL } from 'node:url';
import { RETRO6 } from '../../episodes/retro-six.mjs';

const OUT = EP.docs;
const OTHER = EPISODES.filter((e) => e.slug && e.slug !== EP.slug).map((e) => e.slug); // sous-dossiers des autres épisodes, à préserver
const APART = ['3d', 'mot-bidon', 'touge', 'cest-pour-ca', 'qui-en-veut', 'chef-de-rang', 'verdict']; // l’application 3D (dossier 3d/), Mot Bidon (dossier mot-bidon/), Touge (dossier touge/), C’est pour ça ! (dossier cest-pour-ca/), Qui en veut ? (dossier qui-en-veut/), Le Chef de Rang (dossier chef-de-rang/) et Le Verdict (dossier verdict/) sont publiés à côté : ni effacés, ni mis en cache par ce jeu
// L'accueil du site (épisode 1 seulement) mène aussi à Touge, juste au-dessus de la liste des enquêtes.
// Le lien est ajouté ici et non dans src/app/ : les pages et la version des enquêtes ne changent pas.
const TOUGE = EP.slug ? '' : `<template id="touge"><div style="margin-top:2rem;text-align:left"><h2 style="font-size:1.1rem">Un autre jeu</h2><ul class="list"><li><a class="item" href="touge/"><span class="tag" aria-hidden="true">🏁</span><span class="grow"><b>Touge</b><span class="sub">La course de col au tour par tour, chacun sur son téléphone</span></span><span aria-hidden="true">→</span></a></li></ul></div></template>
<script>
(() => {
  const main = document.getElementById('main'); const lien = document.getElementById('touge').content;
  new MutationObserver(() => { const liste = main.querySelector('.hero .episodes'); if (liste && !main.querySelector('a[href="touge/"]')) liste.before(lien.cloneNode(true)); }).observe(main, { childList: true });
})();
</script>
`;
const C = loadCase();
const SALT = C.meta.salt;

// Question à poser avant qu'une contradiction puisse être relevée (le suspect doit d'abord donner sa version).
const statementNode = C.statementNodes || { paul: 'p1', juliette: 'j1', antoine: 'a1', vasseur: 'v1', lucas: 'l1', nadia: 'n1', marion: 'm1', arnaud: 'd4' };
const UI = C.ui || {};

// Extensions de jeu (voix, chrono, rôles, téléphone, carte, scènes, labo, journal TV, frise, confrontations, film).
// Épisode 3 : dans case.json ; épisodes 1 et 2 : fichier séparé déclaré dans episodes.json, leur case.json reste intact.
const EXT0 = C.ext || (EP.ext ? (await import(pathToFileURL(path.join(ROOT, EP.ext)).href)).default : null);
// Écoutes, preuves en 3D et relevés bancaires ajoutés aux épisodes 1 à 14 (episodes/retro-six.mjs) : leurs dossiers imprimés ne changent pas.
const EXT = EXT0 && RETRO6[EP.num] ? { ...EXT0, ...RETRO6[EP.num], voices: { ...EXT0.voices, ...RETRO6[EP.num].voices } } : EXT0;
const ill = (o) => (o && o.ill ? illustration(o.ill, o.params || {}) : '');
const ty = (s) => (s == null ? s : frTypo(String(s)));
const lines = (ls) => ls && ls.map((l) => ({ sp: l.sp, t: rich(l.t) }));
const variants = (o) => (o.variants ? { variants: o.variants.map((v) => ({ if: v.if, lines: lines(v.lines), text: v.text != null ? rich(v.text) : undefined })) } : {});
const pieceOf = (id) => { const p = C.pieces.find((x) => x.id === id); if (!p) throw new Error('Pièce introuvable pour une écoute ou un relevé : ' + id); return p; };
const EXT_OUT = {
  scenes: (s) => ({ id: s.id, act: s.act || 1, place: s.place, title: ty(s.title), svg: ill(s), w: s.w, h: s.h, dark: !!s.dark, beam: s.beam || 0, timed: s.timed || 0, retimed: s.retimed || 0, intro: ty(s.intro), closed: ty(s.closed), maxZoom: s.maxZoom,
    hot: s.hot.map((h) => ({ id: h.id, x: h.x, y: h.y, r: h.r, zoom: h.zoom || 1, label: ty(h.label), text: rich(h.text), item: h.item || null, sets: h.sets || [] })) }),
  items: (i) => ({ id: i.id, act: i.act || 1, name: ty(i.name), desc: rich(i.desc), svg: ill(i), sample: i.sample || null, where: ty(i.where) }),
  lab: (l) => ({ item: l.item, act: l.act || 1, delay: l.delay, title: ty(l.title), result: rich(l.result), sets: l.sets || [] }),
  contacts: (c) => ({ id: c.id, act: c.act || 1, num: c.num, name: ty(c.name), scripts: c.scripts.map((x) => ({ when: x.when, lines: lines(x.lines), ...variants(x), sets: x.sets || [], cost: x.cost || 0, item: x.item || null })) }),
  msgs: (m) => ({ id: m.id, act: m.act || 1, trig: m.trig || {}, when: m.when, to: m.to || null, kind: m.kind, autopsy: m.autopsy || null, chief: m.chief || null, crack: m.crack || null, from: m.from, fromName: ty(m.fromName), num: m.num, lines: lines(m.lines), text: m.text != null ? rich(m.text) : undefined, ...variants(m) }),
  news: (n) => {
    const answer = n.claims.map((c, i) => (c.false ? i + 1 : 0)).filter(Boolean).join(',') || '0';
    return { act: n.act, channel: ty(n.channel), anchor: ty(n.anchor), title: ty(n.title), svg: ill(n), ticker: n.ticker.map(ty), lines: lines(n.lines),
      claims: n.claims.map((c) => ({ t: rich(c.t), why: rich(c.why), false: undefined })), hash: puzzleHash(SALT, 'news' + n.act, answer), _reveal: n.claims.map((c) => !!c.false) };
  },
  autopsy: (a) => ({ id: a.id, act: a.act || 1, title: ty(a.title), docName: ty(a.docName), from: ty(a.from), power: a.power || null, when: a.when, limit: a.limit || 0, extraCost: a.extraCost || 0, extraPts: a.extraPts || 0, svg: ill(a), w: a.w, h: a.h, intro: lines(a.intro),
    zones: a.zones.map((z) => ({ id: z.id, x: z.x, y: z.y, label: ty(z.label), lines: lines(z.lines), sets: z.sets || [], item: z.item || null, key: !!z.key })) }),
  cipher: (c) => ({ id: c.id, act: c.act || 1, title: ty(c.title), intro: rich(c.intro), item: c.item || null, key: c.key || null, keyHint: rich(c.keyHint || ''), missing: ty(c.missing), delay: c.delay ?? 2, cost: c.cost || 0,
    pages: c.pages.map((p) => ({ id: p.id, title: ty(p.title), cipher: p.cipher, plain: rich(p.plain), sets: p.sets || [], delay: p.delay, cost: p.cost })) }),
  second: (x) => ({ id: x.id || 'second', act: x.act || 1, title: ty(x.title), intro: rich(x.intro), a: ty(x.a), b: ty(x.b), question: rich(x.question), puzzle: x.puzzle || null, rows: x.rows.map((r) => ({ label: ty(r.label), a: rich(r.a), b: rich(r.b), hint: ty(r.hint), flag: r.flag || null, act: r.act || 0 })) }),
  reco: (r) => ({ id: r.id || 'reco', act: r.act || 1, title: ty(r.title), intro: rich(r.intro), cast: r.cast, slots: r.slots, goal: r.goal || null, places: r.places.map((p) => ({ ...p, name: ty(p.name) })), travel: r.travel, w: r.w || 1000, h: r.h || 640, svg: ill(r),
    cells: Object.fromEntries(Object.entries(r.cells).map(([k, row]) => [k, Object.fromEntries(Object.entries(row).map(([sl, c]) => [sl, { truth: c.truth, proof: [].concat(c.proof || []).map((x) => ({ ...x, text: rich(x.text) })) }]))])) }),
  dna: (x) => ({ id: x.id || 'dna', act: x.act || 1, title: ty(x.title), intro: rich(x.intro), item: x.item || null, missing: ty(x.missing), delay: x.delay, cost: x.cost || 0, power: x.power || null,
    candidates: x.candidates.map((c) => ({ id: c.id, name: ty(c.name), sub: ty(c.sub), result: rich(c.result), match: !!c.match, sets: c.sets || [] })) }),
  ar: (a) => ({ id: a.id, act: a.act || 1, title: ty(a.title), intro: rich(a.intro), at: ty(a.at), atShort: ty(a.atShort), w: a.w, h: a.h, vw: a.vw, fov: a.fov || 120,
    now: illustration(a.now.ill, a.now.params || {}), then: illustration(a.then.ill, a.then.params || {}),
    hot: a.hot.map((h) => ({ id: h.id, x: h.x, y: h.y, r: h.r || 60, label: ty(h.label), text: rich(h.text), sets: h.sets || [], item: h.item || null, key: !!h.key })) }),
  plan3d: (p) => ({ id: p.id || 'plan', act: p.act || 1, title: ty(p.title), intro: rich(p.intro), w: p.w, h: p.h, floors: p.floors.map((f) => ({ ...f, name: ty(f.name) })),
    rooms: p.rooms.map((r) => ({ ...r, name: ty(r.name), short: ty(r.short) })), doors: p.doors.map((d) => ({ ...d, label: ty(d.label), short: ty(d.short), note: ty(d.note) })), cams: p.cams || [],
    people: p.people.map((x) => ({ ...x, name: ty(x.name) })), finds: (p.finds || []).map((f) => ({ ...f, label: ty(f.label), text: rich(f.text) })),
    ...(p.labels ? { labels: Object.fromEntries(Object.entries(p.labels).map(([k, v]) => [k, ty(v)])) } : {}) }),
  chief: (c) => ({ id: c.id, act: c.act || 1, title: ty(c.title), from: c.from, fromName: ty(c.fromName), num: c.num, intro: lines(c.intro), outro: lines(c.outro),
    questions: c.questions.map((q) => ({ q: rich(q.q), opts: q.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, reply: lines(o.reply), sets: o.sets || [], min: o.min || 0, pts: o.pts || 0, gain: o.gain || 0, fx: ty(o.fx) })) })) }),
  walk: (w) => ({ id: w.id || 'walk', act: w.act || 1, title: ty(w.title), intro: rich(w.intro), cast: w.cast, places: w.places.map((p) => ({ id: p.id, name: ty(p.name) })), travel: w.travel, start: w.start, end: w.end, scale: w.scale || 3, starts: w.starts,
    tests: w.tests.map((t) => ({ ...t, title: ty(t.title), okText: ty(t.okText), koText: ty(t.koText) })) }),
  crack: (k) => ({ id: k.id, act: k.act || 1, suspect: k.suspect, title: ty(k.title), intro: rich(k.intro), sets: k.sets || [], bonus: k.bonus || 0, missPts: k.missPts || 0, missMin: k.missMin || 0,
    deck: k.deck.map(([id, label]) => [id, ty(label)]), early: lines(k.early), late: lines(k.late), confession: lines(k.confession),
    steps: k.steps.map((st) => ({ pre: st.pre, pre_t: rich(st.pre_t), lie: rich(st.lie), window: st.window, proof: st.proof, bad: lines(st.bad) })) }),
  // Une écoute, un relevé peuvent reprendre le texte exact d'une pièce (piece) : une seule source, aucune divergence.
  taps: (t) => ({ id: t.id, act: t.act || 1, when: t.when, piece: t.piece || null, title: ty(t.title), date: ty(t.date), dur: ty(t.dur || ''), from: ty(t.from), to: ty(t.to), legal: rich(t.legal || 'Conversation enregistrée sur autorisation d’un juge.'), lines: lines(t.lines || pieceOf(t.piece).content.lines), ask: rich(t.ask), key: t.key, why: rich(t.why), sets: t.sets || [] }),
  objects3d: (o) => ({ id: o.id, act: o.act || 1, when: o.when, item: o.item || null, piece: o.piece || null, name: ty(o.name), intro: rich(o.intro), view: o.view, open: !!o.open, parts: o.parts, decals: o.decals || [], marks: o.marks.map((m) => ({ id: m.id, p: m.p, n: m.n, zoom: m.zoom || 1, label: ty(m.label), text: rich(m.text), key: m.key !== false, sets: m.sets || [] })) }),
  banks: (b) => { const c = pieceOf(b.piece).content; return { id: b.id, act: b.act || pieceOf(b.piece).act, piece: b.piece, title: ty(b.title || c.title), bank: ty(c.bank), holder: ty(c.holder), cols: c.cols.map(ty), intro: rich(b.intro), ask: rich(b.ask), okText: rich(b.okText), sets: b.sets || [],
    rows: c.rows.map((r, i) => ({ c: r.map((x) => rich(String(x).replaceAll('**', ''))), bad: i in b.bad, why: rich(b.bad[i] || (b.fine || {})[i] || '') })) }; },
  confront: (c) => ({ id: c.id, act: c.act || 1, a: c.a, b: c.b, title: ty(c.title), intro: rich(c.intro), outro: rich(c.outro), tooEarly: c.tooEarly,
    rounds: c.rounds.map((r) => ({ a: rich(r.a), b: rich(r.b), opts: r.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, requires: o.requires || null, sets: o.sets || [], reply: (o.reply || []).map((x) => ({ sp: x.sp, t: rich(x.t), contra: !!x.contra })) })) })) })
};
function placesOut(M) {
  return { title: ty(M.title), w: M.w, h: M.h, svg: ill(M), places: M.places.map((p) => ({ id: p.id, name: ty(p.name), short: ty(p.short), sub: ty(p.sub), icon: p.icon, x: p.x, y: p.y, act: p.act || 0, hidden: !!p.hidden, desc: rich(p.desc),
    lock: p.lock ? { ...p.lock, text: ty(p.lock.text) } : null, pieces: p.pieces || [],
    actions: (p.actions || []).map((a) => ({ id: a.id, label: ty(a.label), name: ty(a.name), kind: a.kind, when: a.when, once: a.once, power: a.power, cost: a.cost || 0, feed: ty(a.feed), sets: a.sets || [], item: a.item || null, lines: lines(a.lines), ...variants(a) })) })) };
}
function friseOut(f) {
  const cells = {};
  for (const [pid, row] of Object.entries(f.cells)) { cells[pid] = {}; for (const [sl, c] of Object.entries(row)) cells[pid][sl] = { truth: c.truth, proof: [].concat(c.proof || []).map((x) => ({ ...x, text: rich(x.text) })), claim: c.claim || null }; }
  return { act: f.act || 1, intro: rich(f.intro), slots: f.slots, people: f.people, places: f.places.map((p) => ({ id: p.id, name: ty(p.name) })), travel: f.travel || null, cells, goal: f.goal };
}
// Partie publique (acte I) des extensions ; le reste est chiffré avec l'acte correspondant.
function extFor(act) {
  if (!EXT) return null;
  const o = {};
  for (const [k, fn] of Object.entries(EXT_OUT)) {
    const list = (EXT[k] || []).filter((x) => (x.act || (k === 'banks' ? pieceOf(x.piece).act : 1)) === act); // un relevé suit l'acte de sa pièce
    if (list.length) o[k] = list.map(fn).map((x) => { if (x._reveal) { x.claims.forEach((c, i) => { c.false = x._reveal[i]; }); delete x._reveal; } return x; });
  }
  // Le journal télévisé publié avec l'acte I garde ses réponses secrètes (seul le hash est public).
  if (act === 1 && o.news) o.news.forEach((n) => n.claims.forEach((c) => { c.false = undefined; c.why = undefined; }));
  if (EXT.frise && (EXT.frise.act || 1) === act) o.frise = friseOut(EXT.frise);
  if (act === 1) {
    for (const k of ['voices', 'chrono', 'memory', 'search', 'bonus', 'phone', 'carnet']) if (EXT[k] !== undefined) o[k] = k === 'chrono' ? { ...EXT[k], text: rich(EXT[k].text) } : EXT[k];
    if (EXT.roles) o.roles = { map: EXT.roles.map, list: EXT.roles.list.map((r) => ({ ...r, brief: rich(r.brief), secret: rich(r.secret), powerText: ty(r.powerText) })) };
    if (EXT.map) o.map = placesOut(EXT.map);
  }
  return o;
}

function pieceOut(p) {
  const prof = C.profiles.find((x) => x.id === p.profile);
  const o = { id: p.id, act: p.act, title: p.title, support: p.support, type: p.type, profile: p.profile, duo: p.duo, trio: p.trio || null, html: renderPiece(p, { profile: prof }) };
  if (p.type === 'audio') o.audio = { lines: p.content.lines, voices: p.content.voices || {} };
  if (p.type === 'cctv') o.cctv = { cam: p.content.cam, rows: p.content.rows };
  return o;
}

function puzzleOut(z) {
  return {
    id: z.id, act: z.act, kind: z.kind, title: z.title, prompt: rich(z.prompt), input: z.input,
    choices: z.choices || null, gate: z.gate || null, pieces: z.pieces,
    hash: puzzleHash(SALT, z.id, z.answer), hints: z.hints.map((h) => rich(h)), reward: rich(z.reward)
  };
}

function interroFor(act) {
  const out = {};
  for (const [sid, it] of Object.entries(C.interrogations)) {
    const nodes = it.nodes.filter((n) => n.act === act).map((n) => ({ ...n, q: rich(n.q), a: rich(n.a) }));
    const presents = it.presents.filter((p) => p.act === act).map((p) => ({
      ...p, a: rich(p.a), requiresAsked: p.requiresAsked || (p.contradiction && !(p.requiresFlags && p.requiresFlags.length) ? statementNode[sid] : null)
    }));
    if (act === 1 || nodes.length || presents.length) {
      out[sid] = { nodes, presents };
      if (act === 1) Object.assign(out[sid], { mood: it.mood, intro: rich(it.intro), tooEarly: rich(it.tooEarly), def: rich(it.default) });
    }
  }
  return out;
}

function actPayload(n) {
  const a = C.acts.find((x) => x.id === n);
  const p = {
    act: n, title: a.title, envelope: a.envelope, intro: rich(a.intro), objectives: a.objectives.map(rich),
    pieces: C.pieces.filter((x) => x.act === n).map(pieceOut),
    puzzles: C.puzzles.filter((x) => x.act === n).map(puzzleOut),
    interro: interroFor(n)
  };
  if (EXT && n > 1) p.ext = extFor(n);
  return p;
}

function tabletPayload() {
  const a = C.tablet;
  return {
    number: a.number,
    threads: a.threads.map((t) => ({ ...t, msgs: t.msgs.map((m) => [m[0], m[1], rich(m[2])]) })),
    calls: a.calls,
    photos: a.photos.map((ph) => ({ svg: illustration(ph.ill, ph.params), caption: rich(ph.caption) })),
    notes: a.notes.map((n) => ({ title: rich(n.title), body: rich(n.body) })),
    map: a.map,
    health: { rows: a.health.rows, note: rich(a.health.note) }
  };
}

function build() {
  mkdirp(OUT);
  for (const f of fs.readdirSync(OUT)) if (![...OTHER, ...APART].includes(f)) rmrf(path.join(OUT, f));
  mkdirp(path.join(OUT, 'fonts')); mkdirp(path.join(OUT, 'icons'));
  for (const f of fs.readdirSync(path.join(ROOT, 'src/assets/fonts'))) fs.copyFileSync(path.join(ROOT, 'src/assets/fonts', f), path.join(OUT, 'fonts', f));

  const gates = Object.fromEntries(C.puzzles.filter((z) => z.gate).map((z) => [z.gate, z]));
  const accQ = C.accusation.questions;
  const guiltyAnswer = accQ.find((q) => q.id === 'qui').answer;
  const epi = {
    summary: rich(C.solution.summary), how: rich(C.solution.how), why: rich(C.solution.why), when: rich(C.solution.when),
    staging: rich(C.solution.staging), twist: rich(C.solution.twist), chain: C.solution.chain.map(rich),
    eliminations: C.solution.eliminations.map((e) => ({ ...e, reason: rich(e.reason) })),
    epilogue: C.solution.epilogue.map(rich),
    answers: Object.fromEntries(accQ.map((q) => [q.id, q.answer]))
  };
  if (EXT && EXT.trial) {
    const T = EXT.trial;
    epi.trial = { title: ty(T.title), lawyer: ty(T.lawyer), intro: rich(T.intro), outro: rich(T.outro), bonus: T.bonus || 0, rounds: T.rounds.map((r) => ({ objection: rich(r.objection), opts: r.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, reply: (o.reply || []).map((x) => ({ sp: x.sp || null, t: rich(x.t), ok: !!o.ok })) })) })) };
  }
  if (EXT && EXT.replay) {
    const R = EXT.replay;
    epi.replay = { title: ty(R.title), credits: rich(R.credits || ''), witnesses: (R.witnesses || []).map((w) => ({ ...w })), frames: R.frames.map((f) => ({ t: f.t, narr: rich(f.narr), svg: ill(f), tags: f.tags || [] })) };
  }

  const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const data = {
    release: PKG.version,
    version: sha256(JSON.stringify(C) + JSON.stringify(EXT) + EP.slug + JSON.stringify(loadAccess()) + ['app.js', 'features.js', 'features-plus.js', 'features-five.js', 'features-six.js', 'net.js', 'app.css', 'index.html', 'sw.js', 'fonts.css'].map((f) => fs.readFileSync(path.join(ROOT, 'src/app', f), 'utf8')).join('') + fs.readFileSync(path.join(ROOT, 'src/render/docs.css'), 'utf8')).slice(0, 10),
    kdfIter: KDF_ITER,
    salt: SALT,
    meta: C.meta.title && { title: C.meta.title, subtitle: C.meta.subtitle, tagline: C.meta.tagline, setting: C.meta.setting, playerRole: C.meta.playerRole, disclaimer: C.meta.disclaimer, players: C.meta.players, duration: C.meta.duration },
    victim: { name: C.victim.name, age: C.victim.age, role: rich(C.victim.role), discovery: rich(C.victim.discovery) },
    profiles: C.profiles, distribution: C.distribution, hintCosts: C.hintCosts,
    acts: C.acts.map((a) => ({ id: a.id, title: a.title, envelope: a.envelope, gate: a.gate })),
    suspects: C.suspects.map((s) => ({ id: s.id, code: s.code, name: s.name, age: s.age, role: s.role, bio: rich(s.bio), portrait: portrait(s.portrait, s.name) })),
    index: C.pieces.map((p) => ({ id: p.id, act: p.act, profile: p.profile, duo: p.duo, trio: p.trio || null })),
    tabletLock: C.tablet ? { date: C.tablet.lockDate, time: C.tablet.lockTime } : null,
    ext: extFor(1),
    act1: actPayload(1),
    locked: {
      2: encrypt(actPayload(2), gates[2].answer, `${SALT}|acte|2`),
      3: encrypt(actPayload(3), gates[3].answer, `${SALT}|acte|3`),
      tablet: C.tablet ? encrypt(tabletPayload(), C.puzzles.find((z) => z.id === 'tablette').answer, `${SALT}|tablette`) : null,
      mail: C.mailbox ? encrypt({ mails: C.mailbox.mails.map((m) => ({ ...m, subject: rich(m.subject), body: rich(m.body), from: rich(m.from), to: rich(m.to) })) }, C.puzzles.find((z) => z.id === 'mdp').answer, `${SALT}|mail`) : null,
      epi: encrypt(epi, guiltyAnswer, `${SALT}|epi`),
      epiTruth: encrypt(epi, C.meta.truthCode, `${SALT}|verite`)
    },
    ui: C.ui || null,
    access: loadAccess(), // empreintes des codes d'accès, jamais les codes
    episodes: EPISODES.map((e) => ({ num: e.num, title: e.title, subtitle: e.subtitle, storage: e.storage || null, current: e.num === EP.num, href: (EP.slug ? '../' : './') + (e.slug ? e.slug + '/' : '') })),
    accusation: { intro: rich(C.accusation.intro), questions: accQ.map((q) => ({ id: q.id, text: q.text, points: q.points, choices: q.choices, hash: accHash(SALT, q.id, q.answer) })) },
    screens: { TABLETTE: '#/tablet', MAIL: '#/mail', TABLEAU: '#/board', ACC: '#/accuse', AUD: '#/audio', VID: '#/video', REG: '#/rules', EQUIPE: '#/team', SCAN: '#/scan', ENV2: '#/z/acte2', ENV3: '#/z/acte3', GO: '#/', ...(EXT ? { TEL: '#/phone', CARTE: '#/map', FRISE: '#/frise', CARNET: '#/carnet', LABO: '#/items', ROLE: '#/role', JT2: '#/news/2', JT3: '#/news/3', ADN: '#/dna', PLAN3D: '#/plan3d', MARCHE: '#/walk', ECOUTE: '#/taps', OBJET3D: '#/objs', RELEVE: '#/banks' } : {}), ...(UI.deviceCode ? { [UI.deviceCode]: '#/tablet' } : {}) }
  };
  // Les réponses en clair ne doivent jamais apparaître dans le code public.
  const pub = JSON.stringify({ ...data, locked: undefined });
  for (const z of C.puzzles) if (!["choice", "multi"].includes(z.input) && z.answer.length >= 4 && pub.includes(`"${z.answer}"`)) throw new Error(`Réponse en clair détectée : ${z.id}`);
  for (const secret of [C.meta.truthCode, ...(C.meta.secrets || ['CAPUCINS1931', 'Si tu fais ça, tu nous enterres', 'Lucas TERNIER', '06 39 98 4• 27', 'antoine_confession'])])
    if (pub.includes(secret)) throw new Error('Fuite de contenu verrouillé dans les données publiques : ' + secret);

  fs.writeFileSync(path.join(OUT, 'data.js'), `window.NS_DATA=${JSON.stringify(data)};\n`);

  // CSS : polices + documents + application
  const fontCss = fs.readFileSync(path.join(ROOT, 'src/app/fonts.css'), 'utf8');
  const css = fontCss + '\n' + fs.readFileSync(path.join(ROOT, 'src/render/docs.css'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'src/app/app.css'), 'utf8');
  fs.writeFileSync(path.join(OUT, 'app.css'), css);
  const appJs = fs.readFileSync(path.join(ROOT, 'src/app/app.js'), 'utf8');
  if (!appJs.includes('/*@FEATURES@*/')) throw new Error('Marqueur /*@FEATURES@*/ absent de app.js');
  fs.writeFileSync(path.join(OUT, 'app.js'), appJs.replace('/*@FEATURES@*/', () => fs.readFileSync(path.join(ROOT, 'src/app/features.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'src/app/features-plus.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'src/app/features-five.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'src/app/features-six.js'), 'utf8')));
  fs.copyFileSync(path.join(ROOT, 'src/app/net.js'), path.join(OUT, 'net.js'));
  // Bibliothèques QR (génération et lecture) regroupées en un seul fichier, servi hors ligne.
  esbuild.buildSync({ entryPoints: [path.join(ROOT, 'src/vendor/entry.js')], bundle: true, minify: true, format: 'iife', outfile: path.join(OUT, 'vendor.js'), logLevel: 'silent', legalComments: 'none' });
  const brand = UI.brand || ['Neuvième', 'Source'];
  fs.writeFileSync(path.join(OUT, 'index.html'), fs.readFileSync(path.join(ROOT, 'src/app/index.html'), 'utf8').replaceAll('{{VERSION}}', data.version)
    .replaceAll('{{TITLE}}', esc(`${C.meta.title} — ${C.meta.subtitle}`))
    .replaceAll('{{DESC}}', esc(UI.description || `${C.meta.title} — enquête policière coopérative et connectée. Application compagnon du dossier imprimé.`))
    .replaceAll('{{BRAND1}}', esc(brand[0])).replaceAll('{{BRAND2}}', esc(brand[1])).replace('<noscript>', () => TOUGE + '<noscript>'));
  fs.copyFileSync(path.join(ROOT, 'src/app/icon.svg'), path.join(OUT, 'icons/icon.svg'));
  for (const f of fs.readdirSync(path.join(ROOT, 'src/app/icons'))) fs.copyFileSync(path.join(ROOT, 'src/app/icons', f), path.join(OUT, 'icons', f));
  fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({
    name: `${C.meta.title} — ${C.meta.subtitle}`, short_name: UI.shortName || 'Neuvième Source', lang: 'fr', start_url: './', scope: './', display: 'standalone',
    background_color: '#0b0f10', theme_color: '#0b0f10',
    icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
  }, null, 2));
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
  // Fichier interrogé par les téléphones pour savoir si une nouvelle version est en ligne (jamais mis en cache).
  fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ version: data.version, release: data.release }));

  // Service worker : tout est mis en cache pour un fonctionnement hors ligne.
  const files = [];
  const walk = (d, rel = '') => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const r = rel + f; if (!rel && [...OTHER, ...APART].includes(f)) continue; if (fs.statSync(p).isDirectory()) walk(p, r + '/'); else if (!f.startsWith('.') && f !== 'sw.js' && f !== 'version.json') files.push(r); } };
  walk(OUT);
  const sw = fs.readFileSync(path.join(ROOT, 'src/app/sw.js'), 'utf8').replace('__VERSION__', data.version).replace('__FILES__', JSON.stringify(['./', ...files])).replace('__SKIP__', JSON.stringify(OTHER)).replace('__NAME__', EP.slug || 'neuvieme-source');
  fs.writeFileSync(path.join(OUT, 'sw.js'), sw);
  console.log(`Application construite dans ${path.relative(ROOT, OUT)}/ (${files.length + 1} fichiers, version ${data.version}).`);
}

build();
