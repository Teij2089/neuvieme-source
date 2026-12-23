// Contrôle du dossier imprimé :
//  1. chaque QR code des pages HTML d'impression est décodé (jsQR) et comparé à l'URL attendue (BASE_URL + route) ;
//     sa taille imprimée doit être ≥ 22 mm et son code de secours présent ;
//  2. si pdftoppm (poppler) est disponible, les PDF eux-mêmes sont rastérisés et tous leurs QR décodés ;
//     et leur texte ne doit contenir ni « undefined », ni « [object Object] », ni « NaN » ;
//  3. chaque route ciblée existe dans case.json ; aucune page PDF n'est vide ; le livret de règles fait 2 pages.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { ROOT, EP, loadCase, baseUrl } from './lib.mjs';
import { chromium } from './pw.mjs';

const C = loadCase();
const BASE = baseUrl();
const HTML = EP.html;
const PDF = EP.print;
const MM = 96 / 25.4;
const errors = [];
const err = (m) => { errors.push(m); console.error('✗ ' + m); };

const screens = new Set(['', 'tablet', 'mail', 'board', 'team', 'audio', 'video', 'accuse', 'scan', 'role', 'phone', 'map', 'items', 'frise', 'carnet', 'news', 'rules', 'reco', 'second', 'dna', 'plan3d', 'walk', 'ar', 'chief', 'crack', 'taps', 'objs', 'banks']);
function routeOk(url) {
  if (!url.startsWith(BASE)) return false;
  const h = url.slice(BASE.length);
  if (!h.startsWith('#/')) return false;
  const [kind, id] = h.slice(2).split('/');
  if (id === undefined) return screens.has(kind);
  if (kind === 'p') return C.pieces.some((p) => p.id === id);
  if (kind === 's') return C.suspects.some((s) => s.id === id);
  if (kind === 'z') return C.puzzles.some((p) => p.id === id);
  if (kind === 'autopsy' || kind === 'cipher') return (C.ext?.[kind] || []).some((x) => x.id === id);
  if (kind === 'news') return (C.ext?.news || []).some((n) => String(n.act) === id);
  return false;
}

function decode(png) {
  const r = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  return r ? r : null;
}

// 1. HTML d'impression
const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 4 });
const page = await ctx.newPage();
await page.emulateMedia({ media: 'print' });
const htmlUrls = new Set();
let nQr = 0;
for (const f of fs.readdirSync(HTML).filter((x) => x.endsWith('.html')).sort()) {
  await page.goto('file://' + path.join(HTML, f), { waitUntil: 'load' });
  const qrs = page.locator('.qr');
  const n = await qrs.count();
  for (let i = 0; i < n; i++) {
    const q = qrs.nth(i);
    const expected = await q.getAttribute('data-url');
    const svg = q.locator('svg');
    const box = await svg.boundingBox();
    const mm = Math.min(box.width, box.height) / MM;
    if (mm < 22 - 0.05) err(`${f} : QR ${expected} trop petit (${mm.toFixed(1)} mm)`);
    const code = (await q.locator('.qr-code').textContent()).trim();
    if (!/^Code : \S+/.test(code)) err(`${f} : code de secours absent sous ${expected}`);
    // Marge blanche autour pour la zone calme, puis décodage
    await svg.evaluate((el) => { el.style.outline = '6mm solid #fff'; el.style.background = '#fff'; });
    const shot = PNG.sync.read(await svg.screenshot({ scale: 'device' }));
    const pad = new PNG({ width: shot.width + 80, height: shot.height + 80 });
    pad.data.fill(255); PNG.bitblt(shot, pad, 0, 0, shot.width, shot.height, 40, 40);
    const r = decode(pad);
    if (!r) err(`${f} : QR ${expected} illisible`);
    else if (r.data !== expected) err(`${f} : QR décodé « ${r.data} » ≠ attendu « ${expected} »`);
    if (!routeOk(expected)) err(`${f} : route inconnue ${expected}`);
    htmlUrls.add(expected); nQr++;
  }
  console.log(`✓ ${f} : ${n} QR décodés`);
}
await browser.close();

// Couverture : chaque pièce et chaque suspect possède son QR imprimé
for (const p of C.pieces) if (!htmlUrls.has(BASE + '#/p/' + p.id)) err(`pièce ${p.id} sans QR imprimé`);
for (const s of C.suspects) if (!htmlUrls.has(BASE + '#/s/' + s.id)) err(`suspect ${s.id} sans QR imprimé`);

// 2-3. PDF
let pdftoppm = true;
try { execFileSync('pdftoppm', ['-v'], { stdio: 'ignore' }); } catch { pdftoppm = false; }
if (!pdftoppm) console.log('ℹ pdftoppm absent : décodage direct des PDF ignoré (contrôle HTML effectué).');
else {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hm-pdf-'));
  const DPI = 150, PXMM = DPI / 25.4;
  const pdfUrls = new Set();
  for (const f of fs.readdirSync(PDF).filter((x) => x.endsWith('.pdf')).sort()) {
    const stem = path.join(tmp, f.replace('.pdf', ''));
    const missing = execFileSync('pdftotext', [path.join(PDF, f), '-'], { encoding: 'utf8', maxBuffer: 1 << 26 }).match(/\bundefined\b|\[object \w+\]|\bNaN\b/g);
    if (missing) err(`${f} : ${missing.length} champ(s) manquant(s) (${[...new Set(missing)].join(', ')})`);
    execFileSync('pdftoppm', ['-q', '-r', String(DPI), '-gray', '-png', path.join(PDF, f), stem]);
    const pages = fs.readdirSync(tmp).filter((x) => x.startsWith(path.basename(stem) + '-')).sort();
    if (f.startsWith('00_') && pages.length !== 2) err(`${f} : ${pages.length} pages au lieu de 2`);
    let found = 0;
    for (const pg of pages) {
      const png = PNG.sync.read(fs.readFileSync(path.join(tmp, pg)));
      // Page vide ? (hors pied de page : on ignore les 15 derniers mm)
      let ink = 0; const limit = png.height - Math.round(15 * PXMM);
      for (let y = 0; y < limit; y += 4) for (let x = 0; x < png.width; x += 4) if (png.data[(y * png.width + x) * 4] < 200) ink++;
      if (ink < 50) err(`${f} / ${pg} : page vide`);
      // Décodage par fenêtres glissantes (jsQR ne lit qu'un code par image)
      const seen = new Set();
      const W = Math.round(50 * PXMM), STEP = Math.round(20 * PXMM);
      const tile = new PNG({ width: W, height: W });
      for (let ty = 0; ty < png.height - STEP; ty += STEP) for (let tx = 0; tx < png.width - STEP; tx += STEP) {
        tile.data.fill(255);
        PNG.bitblt(png, tile, tx, ty, Math.min(W, png.width - tx), Math.min(W, png.height - ty), 0, 0);
        const r = decode(tile);
        if (!r || !r.data || seen.has(r.data)) continue;
        seen.add(r.data);
        const L = r.location;
        const side = Math.hypot(L.topRightCorner.x - L.topLeftCorner.x, L.topRightCorner.y - L.topLeftCorner.y) / PXMM;
        if (side < 21.5) err(`${f} / ${pg} : QR ${r.data} imprimé à ${side.toFixed(1)} mm`);
        if (!htmlUrls.has(r.data)) err(`${f} / ${pg} : QR inattendu ${r.data}`);
        pdfUrls.add(r.data); found++;
      }
    }
    console.log(`✓ ${f} : ${pages.length} pages, ${found} QR décodés dans le PDF`);
  }
  // Codes serrés sur une planche : une grande fenêtre peut en contenir deux et n'en lire aucun. Deuxième passe, plus fine.
  if ([...htmlUrls].some((u) => !pdfUrls.has(u))) {
    const W = Math.round(34 * PXMM), STEP = Math.round(9 * PXMM); const tile = new PNG({ width: W, height: W });
    for (const pg of fs.readdirSync(tmp).filter((x) => x.endsWith('.png')).sort((a, b) => b.startsWith('04_') - a.startsWith('04_') || b.localeCompare(a))) { // d'abord les planches à découper
      if ([...htmlUrls].every((u) => pdfUrls.has(u))) break;
      const png = PNG.sync.read(fs.readFileSync(path.join(tmp, pg)));
      for (let ty = 0; ty < png.height - STEP; ty += STEP) for (let tx = 0; tx < png.width - STEP; tx += STEP) {
        tile.data.fill(255); PNG.bitblt(png, tile, tx, ty, Math.min(W, png.width - tx), Math.min(W, png.height - ty), 0, 0);
        const r = decode(tile); if (r && htmlUrls.has(r.data)) pdfUrls.add(r.data);
      }
    }
  }
  for (const u of htmlUrls) if (!pdfUrls.has(u)) err(`QR ${u} non retrouvé dans les PDF`);
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n${nQr} QR contrôlés pour BASE_URL=${BASE} — ${errors.length} erreur(s).`);
if (errors.length) process.exit(1);
