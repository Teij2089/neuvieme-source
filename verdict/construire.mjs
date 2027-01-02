// Construit la version publiée : verdict/ (sources) → docs/verdict/ (ce que sert GitHub Pages).
//   npm run build            écrit dans docs/verdict/
//   node construire.mjs DIR  écrit ailleurs (pour les tests)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const ICI = path.dirname(fileURLToPath(import.meta.url)); const la = (...p) => path.join(ICI, ...p);
export const PUBLIE = la('..', 'docs', 'verdict');
const POLICES = { 'abril-fatface.woff2': '@fontsource/abril-fatface/files/abril-fatface-latin-400-normal.woff2', 'nunito.woff2': '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2' };
const LICENCES = { 'Abril Fatface (police)': '@fontsource/abril-fatface', 'Nunito (police)': '@fontsource-variable/nunito', 'Preact': 'preact', 'qrcode': 'qrcode' };

// Les empreintes des codes d'accès, toutes déjà dans le dépôt : Le Verdict n'a pas de code à lui. Il s'ouvre avec celui du jeu de soirée
// Le Chef de Rang (chef-de-rang/acces.json) ou avec le code maître des enquêtes (access.json, à la racine).
export function acces() {
  const lire = (f) => JSON.parse(fs.readFileSync(f, 'utf8')); const { salt, iter, master } = lire(la('..', 'access.json'));
  return { salt, iter, empreintes: [lire(la('..', 'chef-de-rang', 'acces.json')).empreinte, master] };
}

// `codes` : d'autres empreintes, pour les tests (le vrai code n'est écrit nulle part dans le dépôt).
export async function construire(sortie = PUBLIE, codes = acces()) {
  const f = {}; // nom publié → contenu
  for (const [nom, source] of Object.entries(POLICES)) f[nom] = fs.readFileSync(la('node_modules', source));
  for (const nom of fs.readdirSync(la('public')).sort()) f[nom] = fs.readFileSync(la('public', nom));
  const js = await esbuild.build({ entryPoints: [la('src/app.jsx')], bundle: true, minify: true, write: false, format: 'iife', target: ['es2020', 'safari15'], jsx: 'automatic', jsxImportSource: 'preact', charset: 'utf8', legalComments: 'none', define: { __ACCES__: JSON.stringify(codes) }, absWorkingDir: ICI });
  f['app.js'] = Buffer.from(js.outputFiles[0].contents);
  const css = await esbuild.transform(fs.readFileSync(la('src/style.css'), 'utf8'), { loader: 'css', minify: true, charset: 'utf8', target: ['safari15'] }); f['style.css'] = css.code;
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js']) f[nom] = fs.readFileSync(la('src', nom), 'utf8');
  f['licences.txt'] = 'Le Verdict utilise ces composants libres.\n\n' + Object.entries(LICENCES).map(([nom, p]) => `===== ${nom} =====\n${fs.readFileSync(la('node_modules', p, fs.readdirSync(la('node_modules', p)).find((x) => /^licen[cs]e/i.test(x))), 'utf8').trim()}\n`).join('\n')
    + '\n===== Firebase JavaScript SDK =====\nCopyright Google LLC. Apache License 2.0 : https://www.apache.org/licenses/LICENSE-2.0\n';

  // La version est l'empreinte du contenu : mêmes sources, même version. Elle est ajoutée à chaque adresse de fichier.
  const h = crypto.createHash('sha256'); for (const nom of Object.keys(f).sort()) h.update(nom).update('\0').update(f[nom]); const version = h.digest('hex').slice(0, 10);
  const precache = ['./', ...['app.js', 'style.css', 'abril-fatface.woff2', 'nunito.woff2', 'icone.svg'].map((nom) => `${nom}?v=${version}`)];
  for (const nom of ['index.html', 'manifest.webmanifest', 'sw.js', 'style.css']) f[nom] = f[nom].replaceAll('__VERSION__', version).replace('__FICHIERS__', JSON.stringify(precache));

  fs.mkdirSync(sortie, { recursive: true });
  for (const nom of fs.readdirSync(sortie)) if (!(nom in f)) fs.rmSync(path.join(sortie, nom), { recursive: true });
  for (const [nom, contenu] of Object.entries(f)) fs.writeFileSync(path.join(sortie, nom), contenu);
  return { version, tailles: Object.fromEntries(Object.entries(f).map(([nom, c]) => [nom, Buffer.byteLength(c)])) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sortie = process.argv[2] ? path.resolve(process.argv[2]) : PUBLIE; const { version, tailles } = await construire(sortie);
  console.log(`Le Verdict ${version} → ${sortie}`); for (const [nom, t] of Object.entries(tailles)) console.log(`  ${nom.padEnd(24)}${(t / 1024).toFixed(1).padStart(8)} Ko`);
}
