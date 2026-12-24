// Aperçu d'un décor ou d'une figurine, hors de l'application (outil d'atelier).
//   node 3d/src/studio/preview.mjs <script.js> <sortie.png> [largeur] [hauteur] [finesse]
// Le script reçoit { N: NS3D, stage, wait } et renvoie éventuellement une liste de noms de vues à photographier.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import esbuild from 'esbuild';
import { createRequire } from 'node:module';
import { DIR3 } from '../build/lib3d.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

export function bundle(entry, opts = {}) { return esbuild.buildSync({ entryPoints: [entry], bundle: true, write: false, format: 'iife', minify: false, logLevel: 'error', ...opts }).outputFiles[0].text; }
export const threeGlobal = { name: 'three-global', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'g' })); b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.NS3D.THREE;', loader: 'js' })); } };
// Les mêmes polices que l'application, pour les étiquettes peintes sur les objets
const POLICES = [['Caveat', 'caveat-latin-700-normal', 700], ['Oswald', 'oswald-latin-600-normal', 600], ['Special Elite', 'special-elite-latin-400-normal', 400], ['Inter', 'inter-latin-600-normal', 600]].map(([n, f, w]) => `@font-face{font-family:'${n}';font-weight:${w};src:url(/fonts/${f}.woff2)}`).join('');
export async function serveStage(decor) {
  const lib = esbuild.buildSync({ entryPoints: [path.join(DIR3, 'src/stage/index.js')], bundle: true, write: false, format: 'iife', logLevel: 'error' }).outputFiles[0].text;
  const dec = decor ? (await esbuild.build({ entryPoints: [decor], bundle: true, write: false, format: 'iife', logLevel: 'error', plugins: [threeGlobal] })).outputFiles[0].text : '';
  const html = `<!doctype html><meta charset="utf-8"><style>${POLICES}html,body{margin:0;height:100%;background:#000;overflow:hidden}canvas{position:fixed;inset:0;width:100%;height:100%}#l{position:fixed;inset:0;pointer-events:none}.hs{position:absolute;width:14px;height:14px;border-radius:50%;border:2px solid #ffd28a;background:#0008}</style><canvas id="c"></canvas><div id="l"></div><script src="/lib/stage.js"></script><script src="/decor.js"></script>`;
  const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u.startsWith('/fonts/')) { const f = path.join(DIR3, '../src/assets/fonts', path.basename(u)); if (fs.existsSync(f)) { r.setHeader('content-type', 'font/woff2'); return r.end(fs.readFileSync(f)); } } if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end(html); } if (u === '/lib/stage.js') { r.setHeader('content-type', 'text/javascript'); return r.end(lib); } if (u === '/decor.js') { r.setHeader('content-type', 'text/javascript'); return r.end(dec); } if (u.startsWith('/lib/tex/')) { const f = path.join(DIR3, 'src/stage/tex', path.basename(u)); if (fs.existsSync(f)) { r.setHeader('content-type', 'image/webp'); return r.end(fs.readFileSync(f)); } } r.statusCode = 404; r.end(); });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); return { srv, url: `http://127.0.0.1:${srv.address().port}/` };
}
export async function openStage({ decor, w = 390, h = 760, dpr = 2, fonts = true } = {}) {
  const { srv, url } = await serveStage(decor); const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr }); const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text()); });
  await pg.goto(url); if (fonts) await pg.evaluate(() => Promise.all(['700 20px Caveat', '600 20px Oswald', '400 20px "Special Elite"', '600 20px Inter'].map((f) => document.fonts.load(f)))); await pg.evaluate(() => { const s = NS3D.stage; if (!s.mount(document.getElementById('c'), document.getElementById('l'))) throw new Error('WebGL indisponible : ' + s.error); s.quality = 'high'; window.wait = async (n = 2) => { for (let i = 0; i < 60 && NS3D.loading.size; i++) await new Promise((r) => setTimeout(r, 50)); for (let i = 0; i < n; i++) { s.invalidate(true); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); } }; });
  return { pg, errs, close: async () => { await br.close(); srv.close(); } };
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const [script, out, w, h, d] = process.argv.slice(2); const decorIdx = process.argv.indexOf('--decor'); const decor = decorIdx > 0 ? path.resolve(process.argv[decorIdx + 1]) : null;
  const o = await openStage({ decor, w: +w || 390, h: +h || 760, dpr: +d || 1 }); const code = fs.readFileSync(script, 'utf8');
  try { const t0 = Date.now(); const views = await o.pg.evaluate(`(async()=>{const N=NS3D,THREE=N.THREE,stage=N.stage;${code}\n})()`); if (Array.isArray(views)) { for (const v of views) { await o.pg.evaluate(`(async()=>{const N=NS3D,THREE=N.THREE,stage=N.stage;await window.shots[${JSON.stringify(v)}]();await wait(2);})()`); await o.pg.screenshot({ path: out.replace(/\.png$/, `-${v}.png`) }); } } else { await o.pg.evaluate('wait(2)'); await o.pg.screenshot({ path: out }); } console.log(JSON.stringify(await o.pg.evaluate(() => { const s = NS3D.stage.stats(); delete s.hot; return s; })), Date.now() - t0 + ' ms'); } finally { if (o.errs.length) console.log([...new Set(o.errs)].slice(0, 8).join('\n').slice(0, 2500)); await o.close(); }
}
