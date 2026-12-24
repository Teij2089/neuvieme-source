// Rend les textures de matière dans 3d/src/stage/tex/*.webp (à relancer seulement si studio/textures.js change).
//   npm run textures:3d
import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';
import { createRequire } from 'node:module';
import { DIR3 } from '../build/lib3d.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = path.join(DIR3, 'src/stage/tex'); fs.mkdirSync(out, { recursive: true });
const js = esbuild.buildSync({ entryPoints: [path.join(DIR3, 'src/studio/textures.js')], bundle: true, write: false, format: 'iife', globalName: 'TX' }).outputFiles[0].text;
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent('<!doctype html><body></body>'); await p.addScriptTag({ content: js });
const only = process.argv.slice(2);
for (const n of await p.evaluate(() => TX.names())) {
  if (only.length && !only.includes(n)) continue;
  const d = await p.evaluate((x) => TX.draw(x).toDataURL('image/webp', 0.82), n); const buf = Buffer.from(d.split(',')[1], 'base64'); fs.writeFileSync(path.join(out, n + '.webp'), buf); console.log(n, (buf.length / 1024).toFixed(0) + ' Ko');
}
await b.close();
