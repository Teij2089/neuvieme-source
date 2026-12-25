// Transforme un case.json (même format que les épisodes du jeu d'origine) en données publiées, avec les champs 3D en plus :
//   scenes[].set / mode / hot[].at    décor 3D, manière de l'observer, point d'ancrage dans le décor
//   objects3d[].parts (mat, g…)       objets à examiner sous tous les angles
//   items[].parts                     scellés visibles en 3D
//   map.places[].at, ar.hot[].at, autopsy.zones[].at, replay.frames[].shot   ancrages et plans de caméra
//   plates[].img / svg                images rendues depuis les décors 3D, dessins propres à l'épisode
import fs from 'node:fs';
import path from 'node:path';
import { puzzleHash, accHash, encrypt, KDF_ITER } from './lib3d.mjs';
import { renderPiece } from '../../../src/render/docs.mjs';
import { illustration, portrait } from '../../../src/render/illustrations.mjs';
import { rich, frTypo, escapeHtml as esc } from '../../../src/render/typo.mjs';

const ty = (s) => (s == null ? s : frTypo(String(s)));
const lines = (ls) => ls && ls.map((l) => ({ sp: l.sp, t: rich(l.t), ...(l.act ? { act: l.act } : {}) }));
const variants = (o) => (o.variants ? { variants: o.variants.map((v) => ({ if: v.if, lines: lines(v.lines), text: v.text != null ? rich(v.text) : undefined })) } : {});

export function serializer(C, ep, illus = {}) {
  const SALT = C.meta.salt; const EXT = C.ext;
  const pieceOf = (id) => { const p = C.pieces.find((x) => x.id === id); if (!p) throw new Error('Pièce introuvable pour une écoute ou un relevé : ' + id); return p; };
  // Images : rendues depuis les décors (images/<nom>.webp), dessinées par l'épisode (illus.mjs) ou reprises du jeu d'origine.
  const image = (name, alt) => {
    const f = ['webp', 'jpg', 'png'].map((x) => path.join(ep.dir, 'images', `${name}.${x}`)).find((x) => fs.existsSync(x));
    if (!f) { if (process.env.NS3D_NOIMG) return `<svg viewBox="0 0 300 200" role="img" aria-label="${esc(alt || name)}"><rect width="300" height="200" fill="#333"/></svg>`; throw new Error(`Image 3D manquante : images/${name} (lancer « npm run photos:3d »)`); }
    const mime = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' }[path.extname(f)];
    return `<img class="i3" alt="${esc(alt || '')}" src="data:${mime};base64,${fs.readFileSync(f).toString('base64')}">`;
  };
  const draw = (o) => {
    if (!o) return '';
    if (o.img) return image(o.img, o.alt || o.caption);
    if (o.draw) { if (!illus[o.draw]) throw new Error('Dessin inconnu : ' + o.draw); return illus[o.draw](o.params || {}); }
    return o.ill ? illustration(o.ill, o.params || {}) : '';
  };
  // Les documents sont mis en page par src/render/docs.mjs ; une image propre à l'épisode y remplace un dessin repère.
  const REP = illustration('pool', {});
  function paper(p, prof) {
    const c = structuredClone(p.content); const q = [];
    const swap = (o) => { if (o && (o.img || o.draw)) { q.push(draw(o)); o.ill = 'pool'; delete o.params; } };
    (c.plates || []).forEach(swap); swap(c.photo); if (p.type === 'map' && (c.img || c.draw)) swap(c);
    let html = renderPiece({ ...p, content: c }, { profile: prof });
    for (const x of q) { if (!html.includes(REP)) throw new Error('Image non placée dans ' + p.id); html = html.replace(REP, () => x); }
    return html;
  }
  const suspectPortrait = (s) => (fs.existsSync(path.join(ep.dir, 'images', `portrait-${s.id}.webp`)) ? image(`portrait-${s.id}`, `Portrait de ${s.name}`) : portrait(s.portrait, s.name));

  const EXT_OUT = {
    scenes: (s) => ({ id: s.id, act: s.act || 1, place: s.place, title: ty(s.title), set: s.set, mode: s.mode || 'orbit', dark: !!s.dark, timed: s.timed || 0, retimed: s.retimed || 0, intro: ty(s.intro), closed: ty(s.closed), when: s.when, item: s.item || null,
      cam: s.cam || null, props: s.props || null, frame: s.frame ? { ...s.frame, img: image(s.frame.img, s.frame.alt), title: ty(s.frame.title), done: rich(s.frame.done), ...(s.frame.away ? { away: ty(s.frame.away) } : {}) } : null,
      hot: s.hot.map((h) => ({ id: h.id, at: h.at || h.id, near: h.near || 0, in: h.in || null, zone: ty(h.zone), label: ty(h.label), text: rich(h.text), item: h.item || null, sets: h.sets || [] })) }),
    items: (i) => ({ id: i.id, act: i.act || 1, name: ty(i.name), desc: rich(i.desc), svg: draw(i), parts: i.parts || null, model: i.model || null, props: i.props || null, decals: i.decals || [], view: i.view || null, sample: i.sample || null, where: ty(i.where) }),
    lab: (l) => ({ item: l.item, act: l.act || 1, delay: l.delay, title: ty(l.title), result: rich(l.result), sets: l.sets || [] }),
    contacts: (c) => ({ id: c.id, act: c.act || 1, num: c.num, name: ty(c.name), scripts: c.scripts.map((x) => ({ when: x.when, lines: lines(x.lines), ...variants(x), sets: x.sets || [], cost: x.cost || 0, item: x.item || null })) }),
    msgs: (m) => ({ id: m.id, act: m.act || 1, trig: m.trig || {}, when: m.when, to: m.to || null, kind: m.kind, autopsy: m.autopsy || null, chief: m.chief || null, crack: m.crack || null, from: m.from, fromName: ty(m.fromName), num: m.num, lines: lines(m.lines), text: m.text != null ? rich(m.text) : undefined, ...variants(m) }),
    news: (n) => {
      const answer = n.claims.map((c, i) => (c.false ? i + 1 : 0)).filter(Boolean).join(',') || '0';
      return { act: n.act, channel: ty(n.channel), anchor: ty(n.anchor), title: ty(n.title), svg: draw(n), ticker: n.ticker.map(ty), lines: lines(n.lines),
        claims: n.claims.map((c) => ({ t: rich(c.t), why: rich(c.why), false: undefined })), hash: puzzleHash(SALT, 'news' + n.act, answer), _reveal: n.claims.map((c) => !!c.false) };
    },
    autopsy: (a) => ({ id: a.id, act: a.act || 1, title: ty(a.title), docName: ty(a.docName), from: ty(a.from), power: a.power || null, when: a.when, limit: a.limit || 0, extraCost: a.extraCost || 0, extraPts: a.extraPts || 0, body: a.body || null, svg: '', w: 100, h: 100, intro: lines(a.intro),
      zones: a.zones.map((z) => ({ id: z.id, at: z.at || z.id, x: 0, y: 0, label: ty(z.label), lines: lines(z.lines), sets: z.sets || [], item: z.item || null, key: !!z.key })) }),
    cipher: (c) => ({ id: c.id, act: c.act || 1, title: ty(c.title), intro: rich(c.intro), item: c.item || null, key: c.key || null, keyHint: rich(c.keyHint || ''), missing: ty(c.missing), delay: c.delay ?? 2, cost: c.cost || 0,
      pages: c.pages.map((p) => ({ id: p.id, title: ty(p.title), cipher: p.cipher, plain: rich(p.plain), sets: p.sets || [], delay: p.delay, cost: p.cost })) }),
    second: (x) => ({ id: x.id || 'second', act: x.act || 1, title: ty(x.title), ...(x.heading ? { heading: ty(x.heading) } : {}), intro: rich(x.intro), a: ty(x.a), b: ty(x.b), question: rich(x.question), puzzle: x.puzzle || null, rows: x.rows.map((r) => ({ label: ty(r.label), a: rich(r.a), b: rich(r.b), hint: ty(r.hint), flag: r.flag || null, act: r.act || 0 })) }),
    reco: (r) => ({ id: r.id || 'reco', act: r.act || 1, title: ty(r.title), intro: rich(r.intro), cast: r.cast, slots: r.slots, goal: r.goal || null, places: r.places.map((p) => ({ ...p, at: p.at || p.id, name: ty(p.name) })), set: r.set || null, cam: r.cam || null, travel: r.travel, w: r.w || 1000, h: r.h || 640, svg: '',
      cells: Object.fromEntries(Object.entries(r.cells).map(([k, row]) => [k, Object.fromEntries(Object.entries(row).map(([sl, c]) => [sl, { truth: c.truth, proof: [].concat(c.proof || []).map((x) => ({ ...x, text: rich(x.text) })) }]))])) }),
    dna: (x) => ({ id: x.id || 'dna', act: x.act || 1, title: ty(x.title), intro: rich(x.intro), item: x.item || null, missing: ty(x.missing), delay: x.delay, cost: x.cost || 0, power: x.power || null,
      candidates: x.candidates.map((c) => ({ id: c.id, name: ty(c.name), sub: ty(c.sub), result: rich(c.result), match: !!c.match, sets: c.sets || [] })) }),
    ar: (a) => ({ id: a.id, act: a.act || 1, title: ty(a.title), intro: rich(a.intro), at: ty(a.at), atShort: ty(a.atShort), set: a.set, cam: a.cam || null, w: 1, h: 1, vw: 1, fov: 120, now: '', then: '',
      hot: a.hot.map((h) => ({ id: h.id, at: h.at || h.id, near: h.near || 0, in: h.in || null, zone: ty(h.zone), x: 0, y: 0, r: 0, label: ty(h.label), text: rich(h.text), sets: h.sets || [], item: h.item || null, key: !!h.key })) }),
    plan3d: (p) => ({ id: p.id || 'plan', act: p.act || 1, title: ty(p.title), intro: rich(p.intro), w: p.w, h: p.h, floors: p.floors.map((f) => ({ ...f, name: ty(f.name) })),
      rooms: p.rooms.map((r) => ({ ...r, name: ty(r.name), short: ty(r.short) })), doors: p.doors.map((d) => ({ ...d, label: ty(d.label), short: ty(d.short), note: ty(d.note) })), cams: p.cams || [],
      people: p.people.map((x) => ({ ...x, name: ty(x.name) })), finds: (p.finds || []).map((f) => ({ ...f, label: ty(f.label), text: rich(f.text) })),
      ...(p.labels ? { labels: Object.fromEntries(Object.entries(p.labels).map(([k, v]) => [k, ty(v)])) } : {}) }),
    chief: (c) => ({ id: c.id, act: c.act || 1, title: ty(c.title), from: c.from, fromName: ty(c.fromName), num: c.num, intro: lines(c.intro), outro: lines(c.outro),
      questions: c.questions.map((q) => ({ q: rich(q.q), opts: q.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, reply: lines(o.reply), sets: o.sets || [], min: o.min || 0, pts: o.pts || 0, gain: o.gain || 0, fx: ty(o.fx) })) })) }),
    walk: (w) => ({ id: w.id || 'walk', act: w.act || 1, title: ty(w.title), intro: rich(w.intro), cast: w.cast, places: w.places.map((p) => ({ id: p.id, at: p.at || p.id, name: ty(p.name) })), set: w.set || null, cam: w.cam || null, travel: w.travel, start: w.start, end: w.end, scale: w.scale || 3, starts: w.starts,
      tests: w.tests.map((t) => ({ ...t, title: ty(t.title), okText: ty(t.okText), koText: ty(t.koText) })) }),
    crack: (k) => ({ id: k.id, act: k.act || 1, suspect: k.suspect, title: ty(k.title), intro: rich(k.intro), sets: k.sets || [], bonus: k.bonus || 0, missPts: k.missPts || 0, missMin: k.missMin || 0,
      deck: k.deck.map(([id, label]) => [id, ty(label)]), early: lines(k.early), late: lines(k.late), confession: lines(k.confession),
      steps: k.steps.map((st) => ({ pre: st.pre, pre_t: rich(st.pre_t), lie: rich(st.lie), window: st.window, proof: st.proof, bad: lines(st.bad) })) }),
    taps: (t) => ({ id: t.id, act: t.act || 1, when: t.when, piece: t.piece || null, title: ty(t.title), date: ty(t.date), dur: ty(t.dur || ''), from: ty(t.from), to: ty(t.to), legal: rich(t.legal || 'Conversation enregistrée sur autorisation d’un juge.'), lines: lines(t.lines || pieceOf(t.piece).content.lines), ask: rich(t.ask), key: t.key, why: rich(t.why), sets: t.sets || [] }),
    objects3d: (o) => ({ id: o.id, act: o.act || 1, when: o.when, item: o.item || null, piece: o.piece || null, name: ty(o.name), intro: rich(o.intro), view: o.view, open: !!o.open, opens: o.opens ? { ...o.opens, label: ty(o.opens.label), back: ty(o.opens.back) } : null, parts: o.parts || [], model: o.model || null, props: o.props || null, decals: o.decals || [],
      marks: o.marks.map((m) => ({ id: m.id, p: m.p, n: m.n, zoom: m.zoom || 1, zone: ty(m.zone), needs: m.needs || null, label: ty(m.label), text: rich(m.text), key: m.key !== false, sets: m.sets || [] })) }),
    banks: (b) => { const c = pieceOf(b.piece).content; return { id: b.id, act: b.act || pieceOf(b.piece).act, piece: b.piece, title: ty(b.title || c.title), bank: ty(c.bank), holder: ty(c.holder), cols: c.cols.map(ty), intro: rich(b.intro), ask: rich(b.ask), okText: rich(b.okText), sets: b.sets || [],
      rows: c.rows.map((r, i) => ({ c: r.map((x) => rich(String(x).replaceAll('**', ''))), bad: i in b.bad, why: rich(b.bad[i] || (b.fine || {})[i] || '') })) }; },
    confront: (c) => ({ id: c.id, act: c.act || 1, a: c.a, b: c.b, title: ty(c.title), intro: rich(c.intro), outro: rich(c.outro), tooEarly: c.tooEarly,
      rounds: c.rounds.map((r) => ({ a: rich(r.a), b: rich(r.b), opts: r.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, requires: o.requires || null, sets: o.sets || [], reply: (o.reply || []).map((x) => ({ sp: x.sp, t: rich(x.t), contra: !!x.contra })) })) })) })
  };
  const placesOut = (M) => ({ title: ty(M.title), help: ty(M.help || ''), go: ty(M.go || ''), here: ty(M.here || ''), w: M.w || 100, h: M.h || 100, svg: '', set: M.set, cam: M.cam || null, places: M.places.map((p) => ({ id: p.id, at: p.at || p.id, name: ty(p.name), short: ty(p.short), sub: ty(p.sub), icon: p.icon, x: p.x || 0, y: p.y || 0, act: p.act || 0, hidden: !!p.hidden, desc: rich(p.desc),
    lock: p.lock ? { ...p.lock, text: ty(p.lock.text) } : null, pieces: p.pieces || [],
    actions: (p.actions || []).map((a) => ({ id: a.id, label: ty(a.label), name: ty(a.name), kind: a.kind, when: a.when, once: a.once, power: a.power, cost: a.cost || 0, feed: ty(a.feed), sets: a.sets || [], item: a.item || null, lines: lines(a.lines), ...variants(a) })) })) });
  function friseOut(f) {
    const cells = {};
    for (const [pid, row] of Object.entries(f.cells)) { cells[pid] = {}; for (const [sl, c] of Object.entries(row)) cells[pid][sl] = { truth: c.truth, proof: [].concat(c.proof || []).map((x) => ({ ...x, text: rich(x.text) })), claim: c.claim || null }; }
    return { act: f.act || 1, intro: rich(f.intro), slots: f.slots, people: f.people, places: f.places.map((p) => ({ id: p.id, at: p.at || p.id, name: ty(p.name) })), travel: f.travel || null, cells, goal: f.goal };
  }
  function extFor(act) {
    const o = {};
    for (const [k, fn] of Object.entries(EXT_OUT)) {
      const list = (EXT[k] || []).filter((x) => (x.act || (k === 'banks' ? pieceOf(x.piece).act : 1)) === act);
      if (list.length) o[k] = list.map(fn).map((x) => { if (x._reveal) { x.claims.forEach((c, i) => { c.false = x._reveal[i]; }); delete x._reveal; } return x; });
    }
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
    const o = { id: p.id, act: p.act, title: p.title, support: p.support, type: p.type, profile: p.profile, duo: p.duo, trio: p.trio || null, html: paper(p, prof) };
    if (p.type === 'audio') o.audio = { lines: p.content.lines, voices: p.content.voices || {} };
    if (p.type === 'cctv') o.cctv = { cam: p.content.cam, rows: p.content.rows };
    return o;
  }
  const puzzleOut = (z) => ({ id: z.id, act: z.act, kind: z.kind, title: z.title, prompt: rich(z.prompt), input: z.input, choices: z.choices || null, gate: z.gate || null, pieces: z.pieces, scene: z.scene || null, hash: puzzleHash(SALT, z.id, z.answer), hints: z.hints.map((h) => rich(h)), reward: rich(z.reward) });
  function interroFor(act) {
    const out = {}; const statementNode = C.statementNodes || {};
    for (const [sid, it] of Object.entries(C.interrogations)) {
      const nodes = it.nodes.filter((n) => n.act === act).map((n) => ({ ...n, q: rich(n.q), a: rich(n.a) }));
      const presents = it.presents.filter((p) => p.act === act).map((p) => ({ ...p, a: rich(p.a), requiresAsked: p.requiresAsked || (p.contradiction && !(p.requiresFlags && p.requiresFlags.length) ? statementNode[sid] : null) }));
      if (act === 1 || nodes.length || presents.length) {
        out[sid] = { nodes, presents };
        if (act === 1) Object.assign(out[sid], { mood: it.mood, intro: rich(it.intro), tooEarly: rich(it.tooEarly), def: rich(it.default) });
      }
    }
    return out;
  }
  function actPayload(n) {
    const a = C.acts.find((x) => x.id === n);
    const p = { act: n, title: a.title, envelope: a.envelope, intro: rich(a.intro), objectives: a.objectives.map(rich), pieces: C.pieces.filter((x) => x.act === n).map(pieceOut), puzzles: C.puzzles.filter((x) => x.act === n).map(puzzleOut), interro: interroFor(n) };
    if (n > 1) p.ext = extFor(n);
    if (n === 3) p.truth = C.meta.truthCode; // pas de livret de solution : l'équipe qui abandonne à l'acte III peut se faire raconter la vérité
    return p;
  }
  function epilogue() {
    const accQ = C.accusation.questions;
    const epi = {
      summary: rich(C.solution.summary), how: rich(C.solution.how), why: rich(C.solution.why), when: rich(C.solution.when), staging: rich(C.solution.staging), twist: rich(C.solution.twist), chain: C.solution.chain.map(rich),
      eliminations: C.solution.eliminations.map((e) => ({ ...e, reason: rich(e.reason) })), epilogue: C.solution.epilogue.map(rich), answers: Object.fromEntries(accQ.map((q) => [q.id, q.answer]))
    };
    const T = EXT.trial;
    if (T) epi.trial = { title: ty(T.title), lawyer: ty(T.lawyer), intro: rich(T.intro), outro: rich(T.outro), bonus: T.bonus || 0, rounds: T.rounds.map((r) => ({ objection: rich(r.objection), opts: r.opts.map((o) => ({ t: rich(o.t), ok: !!o.ok, reply: (o.reply || []).map((x) => ({ sp: x.sp || null, t: rich(x.t), ok: !!o.ok })) })) })) };
    const R = EXT.replay;
    if (R) epi.replay = { title: ty(R.title), credits: rich(R.credits || ''), witnesses: (R.witnesses || []).map((w) => ({ ...w })), frames: R.frames.map((f) => ({ t: f.t, narr: rich(f.narr), svg: '', shot: f.shot || null, tags: f.tags || [] })) };
    return epi;
  }

  // Données publiées : seul l'acte I est en clair ; les actes II et III et la vérité sont chiffrés par les réponses.
  return function data({ release, version, access, episodes }) {
    const gates = Object.fromEntries(C.puzzles.filter((z) => z.gate).map((z) => [z.gate, z])); const accQ = C.accusation.questions; const epi = epilogue();
    const D = {
      release, version, kdfIter: KDF_ITER, salt: SALT, app3d: true,
      meta: { title: C.meta.title, subtitle: C.meta.subtitle, tagline: C.meta.tagline, setting: C.meta.setting, playerRole: C.meta.playerRole, disclaimer: C.meta.disclaimer, players: C.meta.players, duration: C.meta.duration },
      victim: { name: C.victim.name, age: C.victim.age, role: rich(C.victim.role), discovery: rich(C.victim.discovery) },
      profiles: C.profiles, distribution: C.distribution, hintCosts: C.hintCosts,
      acts: C.acts.map((a) => ({ id: a.id, title: a.title, envelope: a.envelope, gate: a.gate })),
      suspects: C.suspects.map((s) => ({ id: s.id, code: s.code, name: s.name, age: s.age, role: s.role, bio: rich(s.bio), portrait: suspectPortrait(s), fig: s.fig || null })),
      figures: C.figures || {},
      index: C.pieces.map((p) => ({ id: p.id, act: p.act, profile: p.profile, duo: p.duo, trio: p.trio || null })),
      tabletLock: null, ext: extFor(1), act1: actPayload(1),
      locked: {
        2: encrypt(actPayload(2), gates[2].answer, `${SALT}|acte|2`), 3: encrypt(actPayload(3), gates[3].answer, `${SALT}|acte|3`), tablet: null, mail: null,
        epi: encrypt(epi, accQ.find((q) => q.id === 'qui').answer, `${SALT}|epi`), epiTruth: encrypt(epi, C.meta.truthCode, `${SALT}|verite`)
      },
      ui: C.ui || null, access, episodes,
      accusation: { intro: rich(C.accusation.intro), questions: accQ.map((q) => ({ id: q.id, text: q.text, points: q.points, choices: q.choices, hash: accHash(SALT, q.id, q.answer) })) },
      screens: { TABLEAU: '#/board', ACC: '#/accuse', REG: '#/rules', EQUIPE: '#/team', SCAN: '#/scan', ENV2: '#/z/acte2', ENV3: '#/z/acte3', GO: '#/', TEL: '#/phone', CARTE: '#/map', FRISE: '#/frise', CARNET: '#/carnet', LABO: '#/items', ROLE: '#/role', JT2: '#/news/2', JT3: '#/news/3', ADN: '#/dna', PLAN3D: '#/plan3d', MARCHE: '#/walk', ECOUTE: '#/taps', OBJET3D: '#/objs', RELEVE: '#/banks' }
    };
    // Les réponses en clair et les secrets de l'intrigue ne doivent jamais apparaître dans le code public.
    const pub = JSON.stringify({ ...D, locked: undefined });
    for (const z of C.puzzles) if (!['choice', 'multi'].includes(z.input) && z.answer.length >= 3 && pub.includes(`"${z.answer}"`)) throw new Error(`Réponse en clair détectée : ${z.id}`);
    for (const secret of [C.meta.truthCode, ...(C.meta.secrets || [])]) if (pub.includes(secret)) throw new Error('Fuite de contenu verrouillé dans les données publiques : ' + secret);
    return D;
  };
}
