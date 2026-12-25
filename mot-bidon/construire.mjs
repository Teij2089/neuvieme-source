// Construit la version publiée : mot-bidon/ (sources) → docs/mot-bidon/ (ce que sert GitHub Pages).
//   npm run build            écrit dans docs/mot-bidon/
//   node construire.mjs DIR  écrit ailleurs (pour les tests)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const ICI = path.dirname(fileURLToPath(import.meta.url)); const la = (...p) => path.join(ICI, ...p);
export const PUBLIE = la('..', 'docs', 'mot-bidon');
const POLICES = { 'baloo-2.woff2': '@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2', 'nunito.woff2': '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2' };
const LICENCES = { 'Baloo 2 (police)': '@fontsource-variable/baloo-2', 'Nunito (police)': '@fontsource-variable/nunito', 'Preact': 'preact', 'qrcode': 'qrcode' };

export async function construire(sortie = PUBLIE) {
  const f = {}; // nom publié → contenu
  for (const [nom, source] of Object.entries(POLICES)) f[nom] = fs.readFileSync(la('node_modules', source));
  for (const nom of fs.readdirSync(la('public')).sort()) f[nom] = fs.readFileSync(la('public', nom));
  const js = await esbuild.build({ entryPoints: [la('src/app.jsx')], bundle: true, minify: true, write: false, format: 'iife', target: ['es2020', 'safari15'], jsx: 'automatic', jsxImportSource: 'preact', charset: 'utf8', legalComments: 'none', absWorkingDir: ICI });
  f['app.js'] = Buffer.from(js.outputFiles[0].contents);
  const css = await esbuild.transform(fs.readFileSync(la('src/style.css'), 'utf8'), { loader: 'css', minify: true, charset: 'utf8', target: ['safari15'] }); f['style.css'] = css.code;
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js']) f[nom] = fs.readFileSync(la('src', nom), 'utf8');
  f['licences.txt'] = 'Mot Bidon ! utilise ces composants libres.\n\n' + Object.entries(LICENCES).map(([nom, p]) => `===== ${nom} =====\n${fs.readFileSync(la('node_modules', p, fs.readdirSync(la('node_modules', p)).find((x) => /^licen[cs]e/i.test(x))), 'utf8').trim()}\n`).join('\n')
    + '\n===== Firebase JavaScript SDK =====\nCopyright Google LLC. Apache License 2.0 : https://www.apache.org/licenses/LICENSE-2.0\n';

  // La version est l'empreinte du contenu : mêmes sources, même version. Elle est ajoutée à chaque adresse de fichier.
  const h = crypto.createHash('sha256'); for (const nom of Object.keys(f).sort()) h.update(nom).update('\0').update(f[nom]); const version = h.digest('hex').slice(0, 10);
  const precache = ['./', ...['app.js', 'style.css', 'baloo-2.woff2', 'nunito.woff2', 'icone.svg'].map((nom) => `${nom}?v=${version}`)];
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js', 'style.css']) f[nom] = f[nom].replaceAll('__VERSION__', version).replace('__FICHIERS__', JSON.stringify(precache));

  fs.mkdirSync(sortie, { recursive: true });
  for (const nom of fs.readdirSync(sortie)) if (!(nom in f)) fs.rmSync(path.join(sortie, nom), { recursive: true });
  for (const [nom, contenu] of Object.entries(f)) fs.writeFileSync(path.join(sortie, nom), contenu);
  return { version, tailles: Object.fromEntries(Object.entries(f).map(([nom, c]) => [nom, Buffer.byteLength(c)])) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sortie = process.argv[2] ? path.resolve(process.argv[2]) : PUBLIE; const { version, tailles } = await construire(sortie);
  console.log(`Mot Bidon ! ${version} → ${sortie}`); for (const [nom, t] of Object.entries(tailles)) console.log(`  ${nom.padEnd(24)}${(t / 1024).toFixed(1).padStart(8)} Ko`);
}
