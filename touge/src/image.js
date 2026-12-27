// L'image du podium : un canevas de 1080 pixels de large. Les montagnes du col, les marches en volume, les voitures, le classement. Rien ne sort du téléphone.
import { paysageDe } from '../donnees/paysages.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { nomAuto } from './elements.jsx';
import { montagnes } from './horizon.js';
import { estAttrape, ligne, longueur, numero } from './jeu.js';
import { CONTOUR, ENCRE, LOGO } from './logo.js';
import { initiale, pluriel, rangEcrit } from './textes.js';
import { surCanevas } from './trace.js';
import { eclairer, peindre } from './voiture.js';

const L = 1080; const MARGE = 64; const TITRE = '"Barlow Condensed"'; const TEXTE = 'Barlow'; const PAPIER = '#f6f6f3'; const GRIS = '#565c65'; const ROUGE = '#d42a22'; const TRAIT = '#d3d6d0';
const SOCLES = [300, 236, 196]; const SOL = 850; const DESSUS = [44, 62]; // les marches ; leur pied ; de combien le dessus d'une marche file vers le fond

// Ce qu'a fait un pilote, en deux mots : ses tours s'il est arrivé, sinon où il s'est arrêté.
export const resultat = (j, e, col) => (estAttrape(e, j.id) ? `rattrapé au tour ${j.fini}` : j.id === e.police ? 'police' : j.fini ? pluriel(j.fini, 'tour') : `tronçon ${numero(Math.min(j.pos, ligne(col) - 1))} sur ${longueur(col)}`);

export async function imagePodium({ rangs, col, solo, e }, date = new Date()) {
  await Promise.all([document.fonts.load(`700 60px ${TITRE}`), document.fonts.load(`500 30px ${TEXTE}`), document.fonts.load(`700 30px ${TEXTE}`)]).catch(() => {});
  const seul = solo === 'chrono'; const rang = 84; const H = Math.max(1350, SOL + 60 + (seul ? 0 : rangs.length * rang) + 130); const p = paysageDe(col); const encre = p.nuit ? '#ffffff' : ENCRE;
  const toile = document.createElement('canvas'); toile.width = L; toile.height = H; const c = toile.getContext('2d'); c.lineJoin = 'round';

  // ---------- Outils ----------
  // Écrit un texte, en réduisant les lettres si la place manque. Rend la largeur occupée.
  const ecrire = (t, x, y, { taille, police = TEXTE, gras = 700, couleur = ENCRE, aligne = 'left', max = 1e4 }) => {
    let px = taille; do { c.font = `${gras} ${px}px ${police}, sans-serif`; px -= 1; } while (c.measureText(t).width > max && px > 14);
    c.textAlign = aligne; c.textBaseline = 'alphabetic'; c.fillStyle = couleur; c.fillText(t, x, y); return c.measureText(t).width;
  };
  const face = (l, fond) => { c.beginPath(); l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fillStyle = fond; c.fill(); }; const degrade = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  // Une marche en volume : le devant, le dessus au soleil, le côté droit à l'ombre.
  const marche = (x, y, l, h, couleur) => { const [dx, dy] = DESSUS; face([[x + l, y], [x + l + dx, y - dy], [x + l + dx, y + h - dy], [x + l, y + h]], eclairer(couleur, 0.62)); face([[x, y], [x + dx, y - dy], [x + l + dx, y - dy], [x + l, y]], eclairer(couleur, 1.16)); face([[x, y], [x + l, y], [x + l, y + h], [x, y + h]], couleur); };
  // Une voiture posée en (x, y), le milieu de sa trace au sol.
  const auto = (j, x, y, metre) => { const { traces } = peindre(j.voiture, COULEURS_JOUEURS[j.couleur].fond); c.save(); c.translate(x, y); c.scale(metre / 100, metre / 100); surCanevas(c, traces); c.restore(); };
  const largeur = (j) => peindre(j.voiture, COULEURS_JOUEURS[j.couleur].fond).boite.l;

  // ---------- Les montagnes, puis le titre ----------
  c.fillStyle = PAPIER; c.fillRect(0, 0, L, H); c.fillStyle = degrade(0, 640, p.ciel[0], p.ciel[1]); c.fillRect(0, 0, L, SOL - 40);
  p.plans.forEach((q, i) => { c.save(); c.translate(0, [250, 390, 500][i]); surCanevas(c, montagnes(q, L, [400, 330, 300][i])); c.restore(); });
  c.fillStyle = degrade(440, SOL - 40, 'rgba(246,246,243,0)', PAPIER); c.fillRect(0, 440, L, SOL - 440);
  c.save(); c.translate(MARGE - 14 * 1.7, 44); c.scale(1.7, 1.7); surCanevas(c, [...LOGO, { d: CONTOUR, trait: ENCRE, large: 3 }]); c.restore();
  ecrire('Touge', 222, 150, { taille: 140, police: TITRE, couleur: encre }); ecrire(`${col.nom}, le ${date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`, 226, 214, { taille: 38, couleur: encre, max: L - 226 - MARGE });

  // ---------- Le podium ----------
  const l = (L - 2 * MARGE - DESSUS[0]) / 3; const places = [[1, MARGE], [0, MARGE + l], [2, MARGE + 2 * l]]; const centre = (x, y, large) => [x + (large + DESSUS[0]) / 2, y - DESSUS[1] * 0.5];
  if (seul) { // un seul pilote : sa voiture en grand, et son temps
    const j = rangs[0]; const x = (L - 640 - DESSUS[0]) / 2; const y = SOL - 270; marche(x, y, 640, 270, ROUGE); auto(j, ...centre(x, y, 640), 104);
    ecrire(pluriel(j.fini, 'tour'), x + 320, y + 196, { taille: 190, police: TITRE, couleur: '#fff', aligne: 'center', max: 580 });
  } else {
    for (const [i, x] of places) if (rangs[i]) marche(x, SOL - SOCLES[i], l, SOCLES[i], i ? '#23262c' : ROUGE);
    for (const [i, x] of places) {
      const j = rangs[i]; if (!j) continue; const y = SOL - SOCLES[i]; auto(j, ...centre(x, y, l), Math.min(i ? 62 : 70, ((l + 10) * 100) / largeur(j)));
      ecrire(String(j.rang), x + l / 2, y + 116, { taille: 130, police: TITRE, couleur: '#fff', aligne: 'center' }); ecrire(j.nom, x + l / 2, y + 168, { taille: 42, couleur: '#fff', aligne: 'center', max: l - 24 });
    }
  }

  // ---------- Le classement ----------
  if (seul) { const j = rangs[0]; ecrire(j.nom, L / 2, SOL + 130, { taille: 92, police: TITRE, aligne: 'center', max: L - 2 * MARGE }); ecrire(`Contre-la-montre en ${nomAuto(j.voiture)}`, L / 2, SOL + 200, { taille: 42, gras: 500, couleur: GRIS, aligne: 'center', max: L - 2 * MARGE }); }
  else rangs.forEach((j, i) => {
    const y = SOL + 54 + i * rang; const k = COULEURS_JOUEURS[j.couleur]; ecrire(rangEcrit(j.rang), MARGE, y + 48, { taille: 48, police: TITRE });
    c.beginPath(); c.arc(MARGE + 118, y + 32, 28, 0, 7); c.fillStyle = k.fond; c.fill(); ecrire(initiale(j.nom), MARGE + 118, y + 45, { taille: 38, police: TITRE, couleur: k.encre, aligne: 'center' });
    const fait = resultat(j, e, col); const lf = ecrire(fait, L - MARGE, y + 45, { taille: 34, gras: 500, couleur: GRIS, aligne: 'right' });
    const ln = ecrire(j.nom, MARGE + 166, y + 46, { taille: 40, max: 330 }); ecrire(nomAuto(j.voiture), MARGE + 166 + ln + 18, y + 45, { taille: 32, gras: 500, couleur: GRIS, max: L - 2 * MARGE - 166 - ln - lf - 50 });
    if (i < rangs.length - 1) { c.fillStyle = TRAIT; c.fillRect(MARGE, y + rang - 16, L - 2 * MARGE, 3); }
  });
  ecrire('teij2089.github.io/neuvieme-source/touge', L / 2, H - 52, { taille: 34, aligne: 'center', max: L - 2 * MARGE });
  return new Promise((ok, non) => toile.toBlob((x) => (x ? ok(x) : non(new Error('image vide'))), 'image/png'));
}
