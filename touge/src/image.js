// L'image du podium : un canevas de 1080 pixels de large, aux couleurs du jeu, avec les voitures. Rien ne sort du téléphone.
import { COULEURS_JOUEURS } from './couleurs.js';
import { nomAuto } from './elements.jsx';
import { ligne, numero } from './jeu.js';
import { CONTOUR, ENCRE, LOGO } from './logo.js';
import { initiale, pluriel, rangEcrit } from './textes.js';
import { COULEURS, dessin } from './voiture.js';

const L = 1080; const MARGE = 64; const TITRE = '"Barlow Condensed"'; const TEXTE = 'Barlow'; const PAPIER = '#f6f6f3'; const GRIS = '#565c65'; const ROUGE = '#d42a22'; const TRAIT = '#d3d6d0';
const SOCLES = [320, 250, 205]; const SOL = 800;

export async function imagePodium({ rangs, col, solo }, date = new Date()) {
  await Promise.all([document.fonts.load(`700 60px ${TITRE}`), document.fonts.load(`500 30px ${TEXTE}`), document.fonts.load(`700 30px ${TEXTE}`)]).catch(() => {});
  const seul = solo === 'chrono'; const rang = 84; const H = Math.max(1350, SOL + 60 + (seul ? 0 : rangs.length * rang) + 130);
  const toile = document.createElement('canvas'); toile.width = L; toile.height = H; const c = toile.getContext('2d'); c.lineJoin = 'round';

  // ---------- Outils ----------
  // Écrit un texte, en réduisant les lettres si la place manque. Rend la largeur occupée.
  const ecrire = (t, x, y, { taille, police = TEXTE, gras = 700, couleur = ENCRE, aligne = 'left', max = 1e4 }) => {
    let px = taille; do { c.font = `${gras} ${px}px ${police}, sans-serif`; px -= 1; } while (c.measureText(t).width > max && px > 14);
    c.textAlign = aligne; c.textBaseline = 'alphabetic'; c.fillStyle = couleur; c.fillText(t, x, y); return c.measureText(t).width;
  };
  const bloc = (x, y, l, h, [a, b], fond) => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + a); c.arcTo(x, y, x + a + 1, y, a); c.lineTo(x + l - b - 1, y); c.arcTo(x + l, y, x + l, y + b + 1, b); c.lineTo(x + l, y + h); c.closePath(); c.fillStyle = fond; c.fill(); };
  // Une voiture posée sur le sol y, centrée en x.
  const auto = (j, x, y, metre) => {
    const { boite, pieces } = dessin(j.voiture); const k = metre / 100; c.save(); c.translate(x - (boite.x + boite.l / 2) * k, y); c.scale(k, k); c.lineWidth = 2.4;
    for (const { genre, d } of pieces) { const p = new Path2D(d); if (genre === 'trait' || genre === 'bord') { c.strokeStyle = COULEURS[genre]; c.stroke(p); } else { c.fillStyle = genre === 'caisse' ? COULEURS_JOUEURS[j.couleur].fond : COULEURS[genre]; c.fill(p); } }
    c.restore();
  };

  // ---------- Titre ----------
  c.fillStyle = PAPIER; c.fillRect(0, 0, L, H);
  c.save(); c.translate(MARGE - 14 * 1.7, 50); c.scale(1.7, 1.7); for (const { d, fond, trait, large } of LOGO) { const p = new Path2D(d); if (fond) { c.fillStyle = fond; c.fill(p); } else { c.strokeStyle = trait; c.lineWidth = large; c.stroke(p); } } c.strokeStyle = ENCRE; c.lineWidth = 4; c.stroke(new Path2D(CONTOUR)); c.restore();
  ecrire('Touge', 222, 150, { taille: 140, police: TITRE }); ecrire(`${col.nom}, le ${date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`, 226, 222, { taille: 36, gras: 500, couleur: GRIS, max: L - 226 - MARGE });

  // ---------- Podium ----------
  const l = (L - 2 * MARGE) / 3; const places = [[1, MARGE], [0, MARGE + l], [2, MARGE + 2 * l]];
  if (seul) { // un seul pilote : sa voiture en grand, et son temps
    const j = rangs[0]; const x = (L - 620) / 2; const y = SOL - 300; bloc(x, y, 620, 300, [36, 36], ROUGE); auto(j, L / 2, y, 128);
    ecrire(pluriel(j.fini, 'tour'), L / 2, y + 208, { taille: 190, police: TITRE, couleur: '#fff', aligne: 'center', max: 560 });
  } else for (const [i, x] of places) {
    const j = rangs[i]; if (!j) continue; const h = SOCLES[i]; const y = SOL - h; const milieu = x + l / 2;
    bloc(x, y, l, h, !i ? [28, 28] : i === 1 ? [28, 0] : [0, 28], i ? ENCRE : ROUGE); auto(j, milieu, y, Math.min(i ? 62 : 74, ((l - 14) * 100) / dessin(j.voiture).boite.l));
    ecrire(String(j.rang), milieu, y + 118, { taille: 132, police: TITRE, couleur: '#fff', aligne: 'center' }); ecrire(j.nom, milieu, y + 172, { taille: 42, couleur: '#fff', aligne: 'center', max: l - 24 });
  }
  c.fillStyle = ENCRE; c.fillRect(MARGE, SOL, L - 2 * MARGE, 8);

  // ---------- Classement ----------
  if (seul) { const j = rangs[0]; ecrire(j.nom, L / 2, SOL + 130, { taille: 92, police: TITRE, aligne: 'center', max: L - 2 * MARGE }); ecrire(`Contre-la-montre en ${nomAuto(j.voiture)}`, L / 2, SOL + 200, { taille: 42, gras: 500, couleur: GRIS, aligne: 'center', max: L - 2 * MARGE }); }
  else rangs.forEach((j, i) => {
    const y = SOL + 60 + i * rang; const k = COULEURS_JOUEURS[j.couleur]; ecrire(rangEcrit(j.rang), MARGE, y + 48, { taille: 48, police: TITRE });
    c.beginPath(); c.arc(MARGE + 118, y + 32, 28, 0, 7); c.fillStyle = k.fond; c.fill(); ecrire(initiale(j.nom), MARGE + 118, y + 45, { taille: 38, police: TITRE, couleur: k.encre, aligne: 'center' });
    const fait = j.fini ? pluriel(j.fini, 'tour') : `tronçon ${numero(Math.min(j.pos, ligne(col) - 1))}`; const lf = ecrire(fait, L - MARGE, y + 45, { taille: 34, gras: 500, couleur: GRIS, aligne: 'right' });
    const ln = ecrire(j.nom, MARGE + 166, y + 46, { taille: 40, max: 330 }); ecrire(nomAuto(j.voiture), MARGE + 166 + ln + 18, y + 45, { taille: 32, gras: 500, couleur: GRIS, max: L - 2 * MARGE - 166 - ln - lf - 50 });
    if (i < rangs.length - 1) { c.fillStyle = TRAIT; c.fillRect(MARGE, y + rang - 16, L - 2 * MARGE, 3); }
  });
  ecrire('teij2089.github.io/neuvieme-source/touge', L / 2, H - 52, { taille: 34, aligne: 'center', max: L - 2 * MARGE });
  return new Promise((ok, non) => toile.toBlob((x) => (x ? ok(x) : non(new Error('image vide'))), 'image/png'));
}
