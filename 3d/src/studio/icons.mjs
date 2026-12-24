// Icônes PNG de l'application 3D, tirées de src/app/icons/icon.svg :  node 3d/src/studio/icons.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { DIR3 } from '../build/lib3d.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = path.join(DIR3, 'src/app/icons'); const svg = fs.readFileSync(path.join(dir, 'icon.svg'), 'utf8'); const b = await chromium.launch();
for (const n of [192, 512]) { const p = await b.newPage({ viewport: { width: n, height: n } }); await p.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg}`); await p.screenshot({ path: path.join(dir, `icon-${n}.png`), omitBackground: true }); }
await b.close(); console.log('Icônes : 192 et 512 px.');
