// L'image du podium : un canevas de 1080 pixels de large, aux couleurs du jeu.
import { BLANC, COULEURS, CREME, MARINE, OR, ORANGE } from './couleurs.js';
import { ICONES } from './icones.js';
import { initiale, pluriel } from './textes.js';

const L = 1080; const MARGE = 64; const TITRE = '"Baloo 2"'; const TEXTE = 'Nunito';
const SOCLES = { 1: 270, 2: 215, 3: 170 };

export async function imagePodium(rang, honneurs, date = new Date()) {
  await Promise.all([document.fonts.load(`800 60px ${TITRE}`), document.fonts.load(`800 30px ${TEXTE}`)]).catch(() => {});
  const colonnes = rang.length > 4 ? 2 : 1; const ligne = colonnes > 1 ? 40 : 46; const large = (L - 2 * MARGE - (colonnes - 1) * 28) / colonnes;
  const cases = rang.map((j) => ({ j, titres: honneurs[j.id], h: 116 + honneurs[j.id].length * ligne })); const rangs = [];
  for (let i = 0; i < cases.length; i += colonnes) rangs.push(cases.slice(i, i + colonnes));
  const HAUT_SOL = 880; const H = Math.max(1350, HAUT_SOL + 60 + rangs.reduce((h, r) => h + Math.max(...r.map((c) => c.h)) + 28, 0) + 90);
  const toile = document.createElement('canvas'); toile.width = L; toile.height = H; const c = toile.getContext('2d');

  // ---------- Outils ----------
  const cadre = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const bloc = (x, y, w, h, r, fond, trait = 6, ombre = 8) => { if (ombre) { cadre(x + ombre, y + ombre, w, h, r); c.fillStyle = MARINE; c.fill(); } cadre(x, y, w, h, r); c.fillStyle = fond; c.fill(); c.lineWidth = trait; c.strokeStyle = MARINE; c.stroke(); };
  // Écrit un texte, en réduisant les lettres si la place manque. Rend la largeur occupée.
  const ecrire = (t, x, y, { taille, police = TEXTE, gras = 800, couleur = MARINE, aligne = 'left', max = 1e4 }) => {
    let px = taille; do { c.font = `${gras} ${px}px ${police}, sans-serif`; px -= 1; } while (c.measureText(t).width > max && px > 14);
    c.textAlign = aligne; c.textBaseline = 'alphabetic'; c.fillStyle = couleur; c.fillText(t, x, y); return c.measureText(t).width;
  };
  const icone = (nom, x, y, taille, couleur, bord) => {
    const i = ICONES[nom]; const p = new Path2D(i.d); c.save(); c.translate(x, y); c.scale(taille / 24, taille / 24);
    if (i.plein) { c.fillStyle = couleur; c.fill(p, i.trous ? 'evenodd' : 'nonzero'); if (bord) { c.strokeStyle = bord; c.lineWidth = 1.4; c.lineJoin = 'round'; c.stroke(p); } } else { c.strokeStyle = couleur; c.lineWidth = 2.3; c.lineCap = c.lineJoin = 'round'; c.stroke(p); } c.restore();
  };
  const jeton = (j, x, y, r) => {
    const k = COULEURS[j.couleur]; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = k.fond; c.fill(); c.lineWidth = Math.max(4, r / 10); c.strokeStyle = MARINE; c.stroke();
    ecrire(initiale(j.nom), x, y + r * 0.42, { taille: r * 1.2, police: TITRE, couleur: k.encre, aligne: 'center' });
  };

  // ---------- Fond : une grande carte du jeu ----------
  c.fillStyle = CREME; c.fillRect(0, 0, L, H);
  c.fillStyle = 'rgba(28,43,74,.045)'; c.font = `800 74px ${TITRE}, sans-serif`; c.textAlign = 'center';
  for (let y = 70, n = 0; y < H + 60; y += 128, n++) for (let x = n % 2 ? 0 : 82; x < L + 80; x += 164) { c.save(); c.translate(x, y); c.rotate(((x * 7 + y * 3) % 60 - 30) / 100); c.fillText((x + y) % 3 ? '?' : '!', 0, 0); c.restore(); }
  c.lineWidth = 10; c.strokeStyle = MARINE; cadre(18, 18, L - 36, H - 36, 48); c.stroke(); c.lineWidth = 4; c.strokeStyle = ORANGE; cadre(34, 34, L - 68, H - 68, 36); c.stroke();

  // ---------- Titre ----------
  c.font = `800 124px ${TITRE}, sans-serif`; const a = 'Mot '; const b = 'Bidon\u00a0!'; const la = c.measureText(a).width; const lt = la + c.measureText(b).width;
  ecrire(a, (L - lt) / 2, 176, { taille: 124, police: TITRE }); ecrire(b, (L - lt) / 2 + la, 176, { taille: 124, police: TITRE, couleur: ORANGE });
  ecrire(`Le podium du ${date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`, L / 2, 236, { taille: 38, aligne: 'center' });

  // ---------- Podium ----------
  const w = 296; const places = [[1, L / 2 - w * 1.5], [0, L / 2 - w / 2], [2, L / 2 + w / 2]];
  for (const [i, x] of places) {
    const j = rang[i]; if (!j) continue; const h = SOCLES[Math.min(3, j.rang)]; const y = HAUT_SOL - h; const milieu = x + w / 2; const r = j.rang === 1 ? 82 : 66;
    bloc(x, y, w, h, 14, j.rang === 1 ? OR : j.rang === 2 ? BLANC : ORANGE, 7, 0);
    ecrire(String(j.rang), milieu, y + 100, { taille: 108, police: TITRE, couleur: j.rang === 3 ? '#ffffff' : MARINE, aligne: 'center' });
    ecrire(pluriel(j.score, 'point'), milieu, y + 148, { taille: 38, gras: 900, couleur: j.rang === 3 ? '#ffffff' : MARINE, aligne: 'center', max: w - 30 });
    ecrire(j.nom, milieu, y - 22, { taille: 46, police: TITRE, aligne: 'center', max: w - 16 });
    jeton(j, milieu, y - 82 - r, r); if (j.rang === 1) icone('couronne', milieu - 50, y - 82 - 2 * r - 88, 100, OR, MARINE);
  }
  cadre(MARGE, HAUT_SOL, L - 2 * MARGE, 14, 7); c.fillStyle = MARINE; c.fill();

  // ---------- Tous les joueurs et leurs titres ----------
  let y = HAUT_SOL + 60;
  for (const r of rangs) {
    const h = Math.max(...r.map((k) => k.h));
    r.forEach(({ j, titres }, i) => {
      const x = MARGE + i * (large + 28); bloc(x, y, large, h, 26, BLANC, 5, 6); jeton(j, x + 58, y + 58, 34);
      const pts = pluriel(j.score, 'pt'); const lp = ecrire(pts, x + large - 26, y + 72, { taille: 40, gras: 900, couleur: ORANGE, aligne: 'right' });
      ecrire(`${j.rang}. ${j.nom}`, x + 108, y + 73, { taille: 44, police: TITRE, max: large - 108 - 44 - lp });
      titres.forEach((t, k) => { const ty = y + 104 + k * ligne; const px = colonnes > 1 ? 28 : 34; icone(t.icone, x + 28, ty + (colonnes > 1 ? 0 : 1), px + 2, t.cle === 'champion' ? '#d9930a' : ORANGE); ecrire(t.titre, x + 28 + px + 14, ty + px * 0.82, { taille: px, max: large - 28 - px - 14 - 22 }); });
    });
    y += h + 28;
  }
  ecrire('Joue toi aussi\u00a0: teij2089.github.io/neuvieme-source/mot-bidon', L / 2, H - 66, { taille: 30, aligne: 'center', max: L - 2 * MARGE });
  return new Promise((ok, non) => toile.toBlob((x) => (x ? ok(x) : non(new Error('image vide'))), 'image/png'));
}
