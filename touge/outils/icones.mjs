// Fabrique l'icône du jeu et l'image de partage à partir du logo (src/logo.js), avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le logo ou une voiture de l'image changent ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { paysageDe } from '../donnees/paysages.js';
import { LACETS, affiche } from '../src/affiche.js';
import { montagnes } from '../src/horizon.js';
import { ENCRE, logoSVG } from '../src/logo.js';
import { enSVG } from '../src/trace.js';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p); const { chromium } = createRequire(import.meta.url)('playwright');
const police = (nom, poids, f) => `@font-face{font-family:'${nom}';src:url(data:font/woff2;base64,${fs.readFileSync(la('node_modules', f)).toString('base64')});font-weight:${poids}}`;
fs.mkdirSync(la('public'), { recursive: true }); fs.writeFileSync(la('public/icone.svg'), logoSVG({ fond: ENCRE, rayon: 22.6, echelle: 0.84 }) + '\n');

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}${style}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
for (const n of [192, 512]) await photo(`icone-${n}.png`, n, n, logoSVG({ fond: ENCRE, rayon: 22.6, echelle: 0.84, taille: n }));
// Sans coins ronds : iOS et Android découpent eux-mêmes. Android peut ne garder qu'un rond : le dessin s'y tient au large.
await photo('icone-180.png', 180, 180, logoSVG({ fond: ENCRE, echelle: 0.82, taille: 180 })); await photo('icone-pleine-512.png', 512, 512, logoSVG({ fond: ENCRE, echelle: 0.68, taille: 512 }));

// L'image qui s'affiche quand on envoie le lien du jeu dans une conversation : l'affiche de l'accueil, en grand.
const p = paysageDe(LACETS); const { l, h, svg } = affiche('kaiju', 0, [3.95, 2.78, 0.4]); const plans = [[96, 300], [178, 240], [214, 220]]; // de quelle hauteur part chaque plan de montagnes, et sa taille
await photo('partage.png', 1200, 630, `<div class="ciel"></div>${p.plans.map((q, i) => `<svg class="plan" style="top:${plans[i][0]}px" width="1200" height="${plans[i][1]}">${enSVG(montagnes(q, 1200, plans[i][1]))}</svg>`).join('')}<div class="brume"></div><svg class="colline" width="1200" height="400" viewBox="0 0 ${l} ${h}" preserveAspectRatio="xMidYMin slice">${svg}</svg>
<div class="logo">${logoSVG({ taille: 236, bord: 3 })}</div><h1>Touge</h1><p>La course de col au tour par tour, chacun sur son téléphone.</p>`,
`${police('Barlow Condensed', 700, '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2')}${police('Barlow', 700, '@fontsource/barlow/files/barlow-latin-700-normal.woff2')}
body{position:relative;color:${ENCRE}}.ciel,.plan,.brume,.colline{position:absolute;left:0;width:1200px}.ciel{height:480px;background:linear-gradient(${p.ciel[0]},${p.ciel[1]} 85%)}.brume{top:160px;height:200px;background:linear-gradient(rgba(223,234,240,0),${p.brume})}.colline{top:230px;clip-path:polygon(0 30px,9% 12px,21% 36px,38% 18px,52% 42px,67% 16px,81% 28px,92% 0,100% 14px,100% 100%,0 100%)}
.logo{position:absolute;left:22px;top:14px}h1{position:absolute;left:272px;top:-2px;font:700 164px/1 'Barlow Condensed'}p{position:absolute;left:276px;top:194px;font:700 33px/1.2 Barlow}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');
