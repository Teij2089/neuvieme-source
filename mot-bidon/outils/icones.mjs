// Fabrique les icônes PNG et l'image de partage à partir de public/icone.svg, avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le dessin change ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p);
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = fs.readFileSync(la('public/icone.svg'), 'utf8'); const b64 = (f) => fs.readFileSync(la(f)).toString('base64');
const police = (nom, f) => `@font-face{font-family:'${nom}';src:url(data:font/woff2;base64,${b64('node_modules/' + f)});font-weight:200 1000}`;

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}${style}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
const taille = (n) => svg.replace('<svg ', `<svg width="${n}" height="${n}" `);
await photo('icone-192.png', 192, 192, taille(192)); await photo('icone-512.png', 512, 512, taille(512));
// Sans coins ronds : iOS et Android découpent eux-mêmes.
const pleine = (n) => svg.replace(' rx="116"', '').replace('<svg ', `<svg width="${n}" height="${n}" `);
await photo('icone-180.png', 180, 180, pleine(180));
await photo('icone-pleine-512.png', 512, 512, pleine(512).replace('<g stroke=', '<g transform="translate(46 46) scale(.82)" stroke='));

const carte = (mot, son, style) => `<div class="carte" style="${style}"><i>?</i><i class="b">?</i><b>${mot}</b><span>[ ${son} ]</span></div>`;
await photo('partage.png', 1200, 630, `<div class="fond">${carte('Zéphyrune', 'zé-fi-rune', 'left:682px;top:62px;transform:rotate(5deg)')}${carte('Tralimuche', 'tra-li-muche', 'left:628px;top:290px;transform:rotate(-5deg)')}
  <h1>Mot<br><em>Bidon !</em></h1><p>Invente des définitions,<br>démasque la vraie.</p><small>De 3 à 10 joueurs, chacun sur son téléphone</small></div>`,
`${police('Baloo 2', '@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2')}${police('Nunito', '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2')}
.fond{position:relative;width:1200px;height:630px;background:#fbf4e2;border:14px solid #1c2b4a;color:#1c2b4a;font:800 34px Nunito}
.fond::before{content:'';position:absolute;inset:12px;border:5px solid #e85b45;border-radius:22px}
h1{position:absolute;left:78px;top:62px;font:800 158px/.86 'Baloo 2'}h1 em{font-style:normal;color:#e85b45}
p{position:absolute;left:84px;top:372px;font-size:40px;line-height:1.25}small{position:absolute;left:84px;top:508px;font-size:25px;color:#59627b}
.carte{position:absolute;width:440px;height:250px;border:7px solid #1c2b4a;border-radius:34px;background:#fffdf7;box-shadow:0 12px 0 #1c2b4a;display:grid;place-content:center;text-align:center}
.carte::before{content:'';position:absolute;inset:12px;border:4px solid #e85b45;border-radius:20px}.carte b{font:800 72px/1 'Baloo 2'}.carte span{color:#b23621;font-size:32px}
.carte i{position:absolute;left:32px;top:24px;font:800 40px/1 'Baloo 2';color:#e85b45}.carte i.b{left:auto;top:auto;right:32px;bottom:24px;transform:rotate(180deg)}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');
