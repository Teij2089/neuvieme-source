// Construit l'application web statique d'un épisode à partir de son case.json.
//   node src/build/build.mjs                 (épisode 1 → docs/)
//   EPISODE=2 node src/build/build.mjs       (épisode 2 → docs/la-servante/)
import fs from 'node:fs';
import esbuild from 'esbuild';
import path from 'node:path';
import { ROOT, EP, EPISODES, loadCase, puzzleHash, accHash, encrypt, sha256, rmrf, mkdirp, KDF_ITER } from './lib.mjs';
import { renderPiece } from '../render/docs.mjs';
import { illustration, portrait } from '../render/illustrations.mjs';
import { rich, escapeHtml as esc } from '../render/typo.mjs';

const OUT = EP.docs;
const OTHER = EPISODES.filter((e) => e.slug && e.slug !== EP.slug).map((e) => e.slug); // sous-dossiers des autres épisodes, à préserver
const C = loadCase();
const SALT = C.meta.salt;

// Question à poser avant qu'une contradiction puisse être relevée (le suspect doit d'abord donner sa version).
const statementNode = C.statementNodes || { paul: 'p1', juliette: 'j1', antoine: 'a1', vasseur: 'v1', lucas: 'l1', nadia: 'n1', marion: 'm1', arnaud: 'd4' };
const UI = C.ui || {};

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
  for (const f of fs.readdirSync(OUT)) if (!OTHER.includes(f)) rmrf(path.join(OUT, f));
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

  const data = {
    version: sha256(JSON.stringify(C) + EP.slug + ['app.js', 'net.js', 'app.css', 'index.html', 'sw.js', 'fonts.css'].map((f) => fs.readFileSync(path.join(ROOT, 'src/app', f), 'utf8')).join('') + fs.readFileSync(path.join(ROOT, 'src/render/docs.css'), 'utf8')).slice(0, 10),
    kdfIter: KDF_ITER,
    salt: SALT,
    meta: C.meta.title && { title: C.meta.title, subtitle: C.meta.subtitle, tagline: C.meta.tagline, setting: C.meta.setting, playerRole: C.meta.playerRole, disclaimer: C.meta.disclaimer, players: C.meta.players, duration: C.meta.duration },
    victim: { name: C.victim.name, age: C.victim.age, role: rich(C.victim.role), discovery: rich(C.victim.discovery) },
    profiles: C.profiles, distribution: C.distribution, hintCosts: C.hintCosts,
    acts: C.acts.map((a) => ({ id: a.id, title: a.title, envelope: a.envelope, gate: a.gate })),
    suspects: C.suspects.map((s) => ({ id: s.id, code: s.code, name: s.name, age: s.age, role: s.role, bio: rich(s.bio), portrait: portrait(s.portrait, s.name) })),
    index: C.pieces.map((p) => ({ id: p.id, act: p.act, profile: p.profile, duo: p.duo, trio: p.trio || null })),
    tabletLock: { date: C.tablet.lockDate, time: C.tablet.lockTime },
    act1: actPayload(1),
    locked: {
      2: encrypt(actPayload(2), gates[2].answer, `${SALT}|acte|2`),
      3: encrypt(actPayload(3), gates[3].answer, `${SALT}|acte|3`),
      tablet: encrypt(tabletPayload(), C.puzzles.find((z) => z.id === 'tablette').answer, `${SALT}|tablette`),
      mail: encrypt({ mails: C.mailbox.mails.map((m) => ({ ...m, subject: rich(m.subject), body: rich(m.body), from: rich(m.from), to: rich(m.to) })) }, C.puzzles.find((z) => z.id === 'mdp').answer, `${SALT}|mail`),
      epi: encrypt(epi, guiltyAnswer, `${SALT}|epi`),
      epiTruth: encrypt(epi, C.meta.truthCode, `${SALT}|verite`)
    },
    ui: C.ui || null,
    episodes: EPISODES.map((e) => ({ num: e.num, title: e.title, subtitle: e.subtitle, current: e.num === EP.num, href: (EP.slug ? '../' : './') + (e.slug ? e.slug + '/' : '') })),
    accusation: { intro: rich(C.accusation.intro), questions: accQ.map((q) => ({ id: q.id, text: q.text, points: q.points, choices: q.choices, hash: accHash(SALT, q.id, q.answer) })) },
    screens: { TABLETTE: '#/tablet', MAIL: '#/mail', TABLEAU: '#/board', ACC: '#/accuse', AUD: '#/audio', VID: '#/video', REG: '#/rules', EQUIPE: '#/team', SCAN: '#/scan', ENV2: '#/z/acte2', ENV3: '#/z/acte3', GO: '#/', ...(UI.deviceCode ? { [UI.deviceCode]: '#/tablet' } : {}) }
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
  fs.copyFileSync(path.join(ROOT, 'src/app/app.js'), path.join(OUT, 'app.js'));
  fs.copyFileSync(path.join(ROOT, 'src/app/net.js'), path.join(OUT, 'net.js'));
  // Bibliothèques QR (génération et lecture) regroupées en un seul fichier, servi hors ligne.
  esbuild.buildSync({ entryPoints: [path.join(ROOT, 'src/vendor/entry.js')], bundle: true, minify: true, format: 'iife', outfile: path.join(OUT, 'vendor.js'), logLevel: 'silent', legalComments: 'none' });
  const brand = UI.brand || ['Neuvième', 'Source'];
  fs.writeFileSync(path.join(OUT, 'index.html'), fs.readFileSync(path.join(ROOT, 'src/app/index.html'), 'utf8').replaceAll('{{VERSION}}', data.version)
    .replaceAll('{{TITLE}}', esc(`${C.meta.title} — ${C.meta.subtitle}`))
    .replaceAll('{{DESC}}', esc(UI.description || `${C.meta.title} — enquête policière coopérative et connectée. Application compagnon du dossier imprimé.`))
    .replaceAll('{{BRAND1}}', esc(brand[0])).replaceAll('{{BRAND2}}', esc(brand[1])));
  fs.copyFileSync(path.join(ROOT, 'src/app/icon.svg'), path.join(OUT, 'icons/icon.svg'));
  for (const f of fs.readdirSync(path.join(ROOT, 'src/app/icons'))) fs.copyFileSync(path.join(ROOT, 'src/app/icons', f), path.join(OUT, 'icons', f));
  fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({
    name: `${C.meta.title} — ${C.meta.subtitle}`, short_name: UI.shortName || 'Neuvième Source', lang: 'fr', start_url: './', scope: './', display: 'standalone',
    background_color: '#0b0f10', theme_color: '#0b0f10',
    icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
  }, null, 2));
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

  // Service worker : tout est mis en cache pour un fonctionnement hors ligne.
  const files = [];
  const walk = (d, rel = '') => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const r = rel + f; if (!rel && OTHER.includes(f)) continue; if (fs.statSync(p).isDirectory()) walk(p, r + '/'); else if (!f.startsWith('.') && f !== 'sw.js') files.push(r); } };
  walk(OUT);
  const sw = fs.readFileSync(path.join(ROOT, 'src/app/sw.js'), 'utf8').replace('__VERSION__', data.version).replace('__FILES__', JSON.stringify(['./', ...files])).replace('__SKIP__', JSON.stringify(OTHER)).replace('__NAME__', EP.slug || 'neuvieme-source');
  fs.writeFileSync(path.join(OUT, 'sw.js'), sw);
  console.log(`Application construite dans ${path.relative(ROOT, OUT)}/ (${files.length + 1} fichiers, version ${data.version}).`);
}

build();
