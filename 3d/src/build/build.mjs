// Construit l'application 3D, séparée du jeu d'origine :
//   docs/3d/                 écran de choix (cadenas, codes d'accès)
//   docs/3d/lib/             moteur 3D, matières et lecteur de QR codes, communs à tous les épisodes
//   docs/3d/<épisode>/       une application installable par épisode
//   node 3d/src/build/build.mjs
// Rien n'est écrit ailleurs que dans docs/3d/.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import esbuild from 'esbuild';
import { DIR3, ROOT, OUT3, APP, EPISODES3, loadCase3, loadAccess3, short, rmrf, mkdirp, readAll } from './lib3d.mjs';
import { ENGINE_FILES, LAYER_FILES, engineJs, netJs, baseCss } from './engine.mjs';
import { serializer } from './serialize.mjs';
import { escapeHtml as esc } from '../../../src/render/typo.mjs';
import { pathToFileURL } from 'node:url';

const S = (f) => path.join(DIR3, 'src', f); const text = (f) => fs.readFileSync(f, 'utf8');
const ls = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? ls(path.join(d, f.name)) : [path.join(d, f.name)])).sort() : []);
export const threeGlobal = { name: 'three-global', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'g' })); b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.NS3D.THREE;', loader: 'js' })); } };
const OPT = { bundle: true, minify: true, write: false, format: 'iife', target: 'es2020', charset: 'utf8', logLevel: 'error', legalComments: 'none' };
const bundle = async (entry, plugins = []) => (await esbuild.build({ entryPoints: [entry], ...OPT, plugins })).outputFiles[0].text;

export async function build(out = OUT3) {
  const stage = await bundle(S('stage/index.js')); const vendor = await bundle(path.join(ROOT, 'src/vendor/entry.js'));
  const tex = ls(S('stage/tex')); const icons = ls(S('app/icons')); const fonts = ls(path.join(ROOT, 'src/assets/fonts')); const access = loadAccess3();
  const css = baseCss().replaceAll('url(fonts/', 'url(../fonts/').replaceAll("url('fonts/", "url('../fonts/").replaceAll('url("fonts/', 'url("../fonts/') + '\n' + text(S('app/app3d.css')); if (/url\(["']?fonts\//.test(css)) throw new Error('Polices : adresse non convertie');
  // Une seule version pour toute l'application : la bibliothèque commune et les épisodes changent ensemble.
  const common = short(stage, vendor, css, ...readAll([...tex, ...icons, ...fonts, ...ENGINE_FILES, ...LAYER_FILES, S('app/index.html'), S('app/sw.js'), ...ls(S('app/choice')), S('build/serialize.mjs'), S('build/engine.mjs')]), JSON.stringify([APP, access]), JSON.stringify(EPISODES3.map(({ dir, ...e }) => e)));
  const parts = []; for (const ep of EPISODES3) { const dec = fs.existsSync(path.join(ep.dir, 'decor/index.js')) ? await bundle(path.join(ep.dir, 'decor/index.js'), [threeGlobal]) : ''; const il = path.join(ep.dir, 'illus.mjs'); parts.push({ ep, dec, C: loadCase3(ep), illus: fs.existsSync(il) ? (await import(pathToFileURL(il).href)).default : {}, sig: short(dec, text(path.join(ep.dir, 'case.json')), ...readAll([...ls(path.join(ep.dir, 'images')), ...(fs.existsSync(il) ? [il] : [])])) }); }
  const version = short(common, ...parts.map((p) => p.sig));
  // Chaque adresse porte la version, polices comprises : le service worker du jeu d'origine, qui voit passer la première visite, ne garde alors rien d'ici.
  const cssV = css.replaceAll('.woff2', '.woff2?v=' + version);

  rmrf(out); for (const d of ['', 'lib/tex', 'fonts', 'icons']) mkdirp(path.join(out, d));
  const put = (rel, body) => { mkdirp(path.dirname(path.join(out, rel))); fs.writeFileSync(path.join(out, rel), body); };
  put('lib/stage.js', stage); put('lib/vendor.js', vendor); for (const f of tex) fs.copyFileSync(f, path.join(out, 'lib/tex', path.basename(f))); for (const f of fonts) fs.copyFileSync(f, path.join(out, 'fonts', path.basename(f))); for (const f of icons) fs.copyFileSync(f, path.join(out, 'icons', path.basename(f)));
  const fill = (s, o) => { for (const [k, v] of Object.entries(o)) s = s.replaceAll(`{{${k}}}`, () => v); const m = s.match(/\{\{[A-Z0-9]+\}\}/); if (m) throw new Error('Repère non rempli : ' + m[0]); return s; };
  const manifest = (name, short_name, ic) => JSON.stringify({ name, short_name, lang: 'fr', start_url: './', scope: './', display: 'standalone', background_color: '#0c0a08', theme_color: '#0c0a08', icons: [{ src: ic + 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: ic + 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: ic + 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }] }, null, 2);
  const sw = (dir, name, shared, subs) => { const own = ls(path.join(out, dir)).map((f) => path.relative(path.join(out, dir), f).split(path.sep).join('/')).filter((f) => !/(^|\/)\.|^sw\.js$|^version\.json$/.test(f) && !subs.some((s) => f.startsWith(s))); const com = shared.flatMap((d) => ls(path.join(out, dir, d)).map((f) => path.relative(path.join(out, dir), f).split(path.sep).join('/'))); put(path.join(dir, 'sw.js'), text(S('app/sw.js')).replace('__VERSION__', version).replace('__NAME__', name).replace('__FILES__', () => JSON.stringify(['./', ...own, ...com])).replace('__SHARED__', JSON.stringify(shared)).replace('__SUBS__', JSON.stringify(subs))); };
  const list = (cur) => EPISODES3.map((e) => ({ num: e.num, title: e.title, subtitle: e.subtitle, storage: e.storage, current: e.num === cur, href: (cur ? '../' : './') + e.slug + '/' }));

  const js = engineJs(); const net = netJs(); const size = {};
  for (const { ep, dec, C, illus } of parts) {
    const data = serializer(C, ep, illus)({ release: APP.release, version, access, episodes: list(ep.num) }); const d = ep.slug + '/'; const ui = C.ui || {}; const brand = ui.brand || [ep.title, ''];
    put(d + 'data.js', `window.NS_DATA=${JSON.stringify(data)};\n`); put(d + 'app.js', js); put(d + 'net.js', net); put(d + 'decor.js', dec); put(d + 'app.css', cssV);
    put(d + 'index.html', fill(text(S('app/index.html')), { VERSION: version, TITLE: esc(`${C.meta.title} — ${APP.name}`), DESC: esc(ui.description || `${C.meta.title} — enquête policière coopérative en 3D, de 1 à 4 joueurs, chacun sur son téléphone.`), BRAND1: esc(brand[0]), BRAND2: esc(brand[1]) }));
    put(d + 'manifest.webmanifest', manifest(`${C.meta.title} — ${APP.name}`, C.meta.title, '../icons/')); put(d + 'version.json', JSON.stringify({ version, release: APP.release })); sw(d, 'ns3d-' + ep.slug, ['../lib/', '../fonts/', '../icons/'], []); size[ep.slug] = Math.round(fs.statSync(path.join(out, d, 'data.js')).size / 1024);
  }
  put('app.css', cssV.replaceAll('../fonts/', 'fonts/') + '\n' + text(S('app/choice/choix.css'))); put('choix.js', text(S('app/choice/choix.js')));
  put('index.html', fill(text(S('app/choice/index.html')), { VERSION: version, TITLE: esc(`${APP.name} — ${APP.subtitle}`), DESC: esc(APP.description || APP.subtitle), BRAND1: esc(APP.brand[0]), BRAND2: esc(APP.brand[1]), LIST: JSON.stringify({ version, release: APP.release, howto: APP.howto, access, episodes: EPISODES3.map((e) => ({ num: e.num, title: e.title, subtitle: e.subtitle, storage: e.storage, cover: e.cover, players: e.players, duration: e.duration, age: e.age, pitch: e.pitch, href: './' + e.slug + '/' })) }).replace(/</g, '\\u003c') }));
  put('manifest.webmanifest', manifest(`${APP.name} — ${APP.subtitle}`, APP.name, 'icons/')); put('version.json', JSON.stringify({ version, release: APP.release })); sw('', 'ns3d-choix', [], EPISODES3.map((e) => e.slug + '/'));
  return { version, size };
}
// Lancé seul : chaque épisode assemble d'abord son case.json (make-case.mjs), puis l'application est écrite.
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) { for (const ep of EPISODES3) { const m = path.join(ep.dir, 'make-case.mjs'); if (fs.existsSync(m)) execFileSync(process.execPath, [m], { stdio: 'inherit' }); } const r = await build(process.env.OUT3D ? path.resolve(process.env.OUT3D) : OUT3); console.log(`Application 3D construite dans ${path.relative(process.cwd(), process.env.OUT3D || OUT3)}/ (version ${r.version}, données : ${Object.entries(r.size).map(([k, v]) => `${k} ${v} Ko`).join(', ')}).`); }
