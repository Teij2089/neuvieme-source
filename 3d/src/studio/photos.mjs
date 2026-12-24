// Photographie les décors d'un épisode 3D : les images des pièces du dossier sortent des mêmes décors que le jeu.
//   node 3d/src/studio/photos.mjs [épisode] [nom…]          → écrit 3d/episodes/<épisode>/images/<nom>.webp
// Les prises de vue sont décrites dans 3d/episodes/<épisode>/photos.js (exécuté dans la page, avec N, THREE, stage et wait).
import fs from 'node:fs';
import path from 'node:path';
import { EPISODES3, mkdirp } from '../build/lib3d.mjs';
import { openStage } from './preview.mjs';

const [key, ...names] = process.argv.slice(2); const eps = EPISODES3.filter((e) => fs.existsSync(path.join(e.dir, 'photos.js')) && (!key || key === e.slug || key === e.num));
if (!eps.length) { console.error('Aucun épisode avec des photos à prendre' + (key ? ` sous le nom « ${key} »` : '') + '.'); process.exit(1); }
for (const ep of eps) {
  const code = fs.readFileSync(path.join(ep.dir, 'photos.js'), 'utf8'); const out = path.join(ep.dir, 'images'); mkdirp(out); const t0 = Date.now();
  const list = await (async () => { const o = await openStage({ decor: path.join(ep.dir, 'decor/index.js'), w: 300, h: 200, dpr: 1 }); const r = await o.pg.evaluate(`(()=>{const N=NS3D,THREE=N.THREE,stage=N.stage;const S=(()=>{${code}\n})();return Object.entries(S).map(([k,v])=>[k,v.w||900,v.h||600]);})()`); await o.close(); return r; })();
  const todo = list.filter(([k]) => !names.length || names.includes(k)); const fails = []; let total = 0;
  // Trois pages à la fois : chacune photographie une partie de la liste.
  const lanes = [0, 1, 2].map((i) => todo.filter((_, j) => j % 3 === i)).filter((l) => l.length);
  await Promise.all(lanes.map(async (lane) => {
    const o = await openStage({ decor: path.join(ep.dir, 'decor/index.js'), w: 900, h: 600, dpr: 1 });
    try {
      await o.pg.evaluate(`(()=>{const N=NS3D,THREE=N.THREE,stage=N.stage;window.SHOTS=(()=>{${code}\n})();stage.maxRatio=2;stage.setQuality('high');})()`);
      for (const [k, w, h] of lane) {
        await o.pg.setViewportSize({ width: w, height: h }); await o.pg.evaluate(() => NS3D.stage.resize());
        const url = await o.pg.evaluate(async (k) => {
          const s = window.SHOTS[k], st = NS3D.stage; st.free = null; await s.go(); await window.wait(3); st.render(); const W = st.canvas.width, H = st.canvas.height; const c = document.createElement('canvas'); const kx = Math.min(1, (s.max || 1200) / W); c.width = Math.round(W * kx); c.height = Math.round(H * kx); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(st.canvas, 0, 0, c.width, c.height); if (s.post) await s.post(x, c.width, c.height, c); return c.toDataURL('image/webp', s.q || 0.8);
        }, k);
        const buf = Buffer.from(url.split(',')[1], 'base64'); if (!url.startsWith('data:image/webp') || buf.length < 1500) fails.push(k); fs.writeFileSync(path.join(out, k + '.webp'), buf); total += buf.length;
      }
    } finally { if (o.errs.length) console.log([...new Set(o.errs)].filter((e) => !/ReadPixels|GPU stall/.test(e)).slice(0, 6).join('\n').slice(0, 2000)); await o.close(); }
  }));
  console.log(`${ep.title} : ${todo.length} photo${todo.length > 1 ? 's' : ''}, ${Math.round(total / 1024)} Ko, ${((Date.now() - t0) / 1000).toFixed(0)} s.${fails.length ? ' À revoir : ' + fails.join(', ') : ''}`); if (fails.length) process.exitCode = 1;
}
