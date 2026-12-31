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

const { DESSINS } = await import('../src/icones.js');
const carte = (nom, f, bord, fond, style) => `<div class="carte" style="border-color:${bord};background:${fond};${style}"><svg viewBox="0 0 24 24" width="104" height="104">${DESSINS[f].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('')}</svg><b>${nom}</b></div>`;
await photo('partage.png', 1200, 630, `<div class="fond">${carte('Limonade', 'B', '#2f83b5', '#e3f1f9', 'left:900px;top:70px;transform:rotate(7deg)')}${carte('Carotte', 'L', '#4d8a3a', '#e9f3e1', 'left:690px;top:120px;transform:rotate(-6deg)')}${carte('Camembert', 'P', '#b98312', '#fdf3d3', 'left:830px;top:330px;transform:rotate(3deg)')}
  <h1><small>Le</small> Chef<br><em>de Rang</em></h1><p>À chacun son menu.<br>On se sert dans l’ordre… ou presque.</p><small class="bas">De 3 à 10 joueurs, chacun sur son téléphone</small></div>`,
`${police('Young Serif', '@fontsource/young-serif/files/young-serif-latin-400-normal.woff2').replace('200 1000', '400')}${police('Nunito', '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2')}
.fond{position:relative;width:1200px;height:630px;background:repeating-linear-gradient(0deg,#8c21320f 0 40px,transparent 40px 80px),repeating-linear-gradient(90deg,#8c21320f 0 40px,transparent 40px 80px),#f6efe1;border:14px solid #8c2132;color:#2b1d1a;font:700 34px Nunito}
h1{position:absolute;left:66px;top:66px;font:400 124px/1 'Young Serif'}h1 small{font-size:64px}h1 em{font-style:normal;color:#8c2132}
p{position:absolute;left:70px;top:356px;font-size:35px;line-height:1.3}.bas{position:absolute;left:70px;top:500px;font-size:25px;color:#6b5a52}
.carte{position:absolute;width:210px;height:236px;border:5px solid;border-radius:26px;display:grid;place-content:center;justify-items:center;gap:14px;box-shadow:0 10px 0 #2b1d1a33}.carte b{font:800 32px Nunito}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');
