// Construit la version publiée : cest-pour-ca/ (sources) → docs/cest-pour-ca/ (ce que sert GitHub Pages).
//   npm run build            écrit dans docs/cest-pour-ca/
//   node construire.mjs DIR  écrit ailleurs (pour les tests)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const ICI = path.dirname(fileURLToPath(import.meta.url)); const la = (...p) => path.join(ICI, ...p);
export const PUBLIE = la('..', 'docs', 'cest-pour-ca');
const LICENCES = { 'Overpass (police)': '@fontsource-variable/overpass', Preact: 'preact' };

export async function construire(sortie = PUBLIE) {
  const f = {}; // nom publié → contenu
  f['overpass.woff2'] = fs.readFileSync(la('node_modules/@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2'));
  for (const nom of fs.readdirSync(la('public')).sort()) f[nom] = fs.readFileSync(la('public', nom));
  const js = await esbuild.build({ entryPoints: [la('src/app.jsx')], bundle: true, minify: true, write: false, format: 'iife', target: ['es2020', 'safari15'], jsx: 'automatic', jsxImportSource: 'preact', charset: 'utf8', legalComments: 'none', absWorkingDir: ICI });
  f['app.js'] = Buffer.from(js.outputFiles[0].contents);
  f['style.css'] = (await esbuild.transform(fs.readFileSync(la('src/style.css'), 'utf8'), { loader: 'css', minify: true, charset: 'utf8', target: ['safari15'] })).code;
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js']) f[nom] = fs.readFileSync(la('src', nom), 'utf8');
  f['licences.txt'] = 'C’est pour ça ! utilise ces composants libres.\n\n' + Object.entries(LICENCES).map(([nom, p]) => `===== ${nom} =====\n${fs.readFileSync(la('node_modules', p, 'LICENSE'), 'utf8').trim()}\n`).join('\n');

  // La version est l'empreinte du contenu : mêmes sources, même version. Elle est ajoutée à chaque adresse de fichier.
  const h = crypto.createHash('sha256'); for (const nom of Object.keys(f).sort()) h.update(nom).update('\0').update(f[nom]); const version = h.digest('hex').slice(0, 10);
  const precache = ['./', ...['app.js', 'style.css', 'overpass.woff2', 'icone.svg'].map((nom) => `${nom}?v=${version}`)];
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js', 'style.css']) f[nom] = f[nom].replaceAll('__VERSION__', version).replace('__FICHIERS__', JSON.stringify(precache));

  fs.mkdirSync(sortie, { recursive: true });
  for (const nom of fs.readdirSync(sortie)) if (!(nom in f)) fs.rmSync(path.join(sortie, nom), { recursive: true });
  for (const [nom, contenu] of Object.entries(f)) fs.writeFileSync(path.join(sortie, nom), contenu);
  return { version, tailles: Object.fromEntries(Object.entries(f).map(([nom, c]) => [nom, Buffer.byteLength(c)])) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sortie = process.argv[2] ? path.resolve(process.argv[2]) : PUBLIE; const { version, tailles } = await construire(sortie);
  console.log(`C’est pour ça ! ${version} → ${sortie}`); for (const [nom, t] of Object.entries(tailles)) console.log(`  ${nom.padEnd(24)}${(t / 1024).toFixed(1).padStart(8)} Ko`);
}
