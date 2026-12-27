// La route du col, en relief : où se trouve chaque case, et comment la montrer vue d'en haut et de biais. Rien que des calculs ; l'affichage est dans piste.jsx et terrain.js.
//
// Chaque tronçon est une rangée de la route en lacets, de bas en haut : une fois vers la droite, une fois vers la gauche, avec une épingle au bout.
// Rangée 0 : la grille de départ. Rangées 1 à N : les tronçons, deux cases chacune. Rangée N + 1 : l'arrivée.
// Au sol, x va vers la droite et p vers le fond ; à l'écran, le fond remonte : une longueur p s'y lit p * FOND.
import { CASES } from '../donnees/reglages.js';
import { longueur, tronconNumero } from './jeu.js';
import { PLONGEE } from './voiture.js';

const { sin, cos, tan, atan, min, max, abs, floor, ceil, PI } = Math; const RAD = PI / 180;
const FOND = sin(PLONGEE * RAD);

// Comment la route ondule, selon le type du tronçon. u va de 0 (entrée) à 1 (sortie) ; rend des pixels d'écran, vers le haut.
export const ONDULE = {
  courbe: (u) => 8 * sin(PI * u) ** 2,
  virages: (u) => 5 * sin(4 * PI * u) * sin(PI * u) ** 0.5,
  epingle: (u) => 5 * sin(6 * PI * u) * sin(PI * u) ** 0.5
};

// L'échelle du dessin, selon la place : la largeur de la piste et la hauteur de l'écran, en pixels.
//   pas : de combien on monte d'une rangée à la suivante ; metre : la taille d'un mètre, pour les voitures, la route et les murs
export function echelle(largeur, hauteur) { const pas = Math.round(min(90, max(66, hauteur * 0.118))); return { pas, metre: Math.round(min(14.5, pas / 5.5, max(11, largeur / 29)) * 10) / 10 }; }

export function geometrie(col, largeur, pas, metre) {
  const N = longueur(col); const utile = min(largeur, 440); const bord = (largeur - utile) / 2;
  const W = 2.45 * metre; const R = W + 0.5 * metre; const monte = 0.95 * metre; // la demi-route et le rayon des épingles, au sol ; ce qu'une épingle monte, à l'écran
  let cap = 20 * RAD; let x0 = 0; let L = 0; let saut = 0; // le cap de la route ; le début et la longueur d'une rangée ; la hauteur d'une épingle, à l'écran
  for (let i = 0; i < 6; i++) { x0 = 7 + R * (1 - sin(cap)) + W; L = utile - 2 * x0; saut = 2 * R * cos(cap) * FOND + monte; cap = max(9 * RAD, min(30 * RAD, atan((pas - saut) / (L * FOND)))); }
  const rampe = pas - saut; const bande = (2 * W * FOND) / cos(cap); const haut = Math.round(pas * 2.1); const bas = Math.round(pas * 0.7); const hauteur = Math.round(haut + (N + 1) * pas + bas);
  const y = (n) => hauteur - bas - n * pas; const sens = (n) => (n % 2 ? -1 : 1); const onde = (n) => (n < 1 || n > N ? null : ONDULE[tronconNumero(col, n).cle]);
  const Lsol = L / cos(cap); const T = R * (PI - 2 * cap); // les longueurs parcourues : une rangée, une épingle

  // Un point de la rangée n : u, la fraction de sa longueur ; v, de -1 (bord vers nous, côté ravin) à 1 (bord vers la montagne).
  function surRangee(n, u, v = 0) {
    const f = onde(n); const s = sens(n); const h = u * rampe + (f ? f(u) : 0); const pente = f ? (f(min(1, u + 0.01)) - f(max(0, u - 0.01))) / (0.02 * L * FOND) : 0;
    const c = atan(tan(cap) + pente * 0.8); return { x: (s > 0 ? bord + x0 + u * L : largeur - bord - x0 - u * L) - s * v * W * sin(cap), y: y(n) - h - v * W * cos(cap) * FOND, cap: s > 0 ? c / RAD : 180 - c / RAD };
  }
  // Un point de l'épingle qui mène de la rangée n à la suivante : t va de 0 à 1 ; v, de -1 (dehors) à 1 (dedans).
  function surVirage(n, t, v = 0) {
    const s = sens(n); const a = cap + t * (PI - 2 * cap); const r = R - v * W; const x = s > 0 ? bord + x0 + L : largeur - bord - x0 - L;
    return { x: x + s * (r * sin(a) - R * sin(cap)), y: y(n) - rampe - ((R * cos(cap) - r * cos(a)) * FOND + t * monte), cap: s > 0 ? a / RAD : 180 - a / RAD };
  }
  // La distance parcourue depuis le début de la grille jusqu'au milieu d'une case.
  const milieu = (pos) => {
    if (pos <= 0) return 0.5 * Lsol; if (pos > N * CASES) return (N + 1) * (Lsol + T) + 0.42 * Lsol;
    const n = ceil(pos / CASES); return n * (Lsol + T) + ((pos - (n - 1) * CASES - 0.5) / CASES) * Lsol;
  };
  // Où est une voiture : `pos` peut être entre deux cases, `ecart` la décale de quelques pixels vers l'avant, `voie` vers la montagne (> 0) ou le ravin (< 0).
  function lieu(pos, ecart = 0, voie = 0) {
    const a = floor(pos); const d = max(0, milieu(a) + (milieu(a + 1) - milieu(a)) * (pos - a) + ecart); const n = min(N + 1, floor(d / (Lsol + T))); const reste = d - n * (Lsol + T);
    if (reste <= Lsol || n > N) return { n, ...surRangee(n, min(1, reste / Lsol), voie) };
    const t = (reste - Lsol) / T; return { n, ...surVirage(n, t, voie * (1 - 2 * t)) }; // dans l'épingle, le côté montagne passe de l'intérieur à l'extérieur
  }
  // Un morceau de rangée, en deux lignes de points : le bord v1 à l'aller, le bord v2 au retour.
  const ligne = (n, de, a, v) => { const k = onde(n) ? max(2, ceil(28 * abs(a - de))) : 1; return Array.from({ length: k + 1 }, (_, i) => surRangee(n, de + ((a - de) * i) / k, v)); };
  const courbe = (n, de, a, v) => { const k = max(2, ceil(14 * abs(a - de))); return Array.from({ length: k + 1 }, (_, i) => surVirage(n, de + ((a - de) * i) / k, v)); };
  // ---------- La pente entre deux rangées ----------
  const mur = 1.6 * metre; const crete = y(N + 1) - rampe - 0.62 * pas; // la hauteur des murs de soutènement ; la ligne de crête, tout en haut
  // Ce que la rangée n et son épingle occupent à l'abscisse x, mur compris : [haut, bas] de l'écran, ou null.
  function occupe(n, x) {
    if (n < 0 || n > N + 1) return null; const s = sens(n); const u = s > 0 ? (x - bord - x0) / L : (largeur - bord - x0 - x) / L; const l = [];
    const biais = W * sin(cap) / L; const [ua, ub] = [u + biais, u - biais]; if (ua > (n ? -0.05 : -9) && ub < (n > N ? 9 : 1.05)) l.push(surRangee(n, max(n ? 0 : ua, min(n > N ? ua : 1, ua)), 1).y, surRangee(n, max(n ? 0 : ub, min(n > N ? ub : 1, ub)), -1).y + mur);
    for (const k of [n, n - 1]) if (k >= 0 && k <= N) { const e = surVirage(k, 0.5, 0); const cx = e.x - sens(k) * R; const d = (x - cx) * sens(k); const r = R + W; if (d > 0 && d < r) { const h = r * Math.sqrt(1 - (d / r) ** 2) * FOND; if (k === n) l.push(e.y, e.y + h + mur * 1.3); else l.push(e.y - h, e.y); } }
    return l.length ? [min(...l), max(...l)] : null;
  }
  // La pente libre au-dessus de la rangée n, à l'abscisse x : [plafond, sol]. n = -1 : tout en bas.
  function libre(n, x) { const dessous = n < 0 ? null : occupe(n, x); let k = n + 1; let dessus = occupe(k, x); if (!dessus && k <= N) dessus = occupe(++k, x); return [n > N ? crete + 12 : dessus ? dessus[1] : crete, n < 0 ? hauteur + 6 : dessous ? dessous[0] : -1e6]; }
  // La place entre le bord montagne de la rangée n et le mur de la suivante, à la fraction u de sa longueur.
  const ouvre = (n, u) => { const q = surRangee(n, u, 1); return n > N ? 999 : q.y - surRangee(n + 1, max(0, min(1, 1 - u + (2 * W * sin(cap)) / L)), -1).y - mur; };
  return { N, largeur, hauteur, pas, metre, bord, x0, L, W, bande, rampe, saut, mur, crete, cap: cap / RAD, y, sens, lieu, surRangee, surVirage, ligne, courbe, libre, ouvre, largeurCase: Lsol / CASES, Lsol };
}

// Plusieurs voitures sur la même case se serrent sur deux files, en quinconce. Rend { id: { ecart, voie } }.
export function ranger(g, places, longueurAuto) {
  const cases = {}; for (const [id, pos] of places) (cases[min(pos, g.N * CASES + 1)] ||= []).push(id);
  const r = {};
  for (const [pos, la] of Object.entries(cases)) {
    const libre = (pos === '0' ? g.Lsol * 1.02 : Number(pos) > g.N * CASES ? g.Lsol * 0.8 : g.largeurCase * 0.96) - longueurAuto; const ecart = la.length > 1 ? min(longueurAuto * (la.length > 2 ? 0.62 : 0.56), libre / (la.length - 1)) : 0;
    const recul = pos === '0' ? 0 : g.largeurCase * (la.length > 1 ? 0.03 : 0.17); // seule sur sa case, une voiture laisse la place au nom peint devant elle
    la.forEach((id, i) => { r[id] = { ecart: ((la.length - 1) / 2 - i) * ecart - recul, voie: la.length > 1 ? (i % 2 ? 0.46 : -0.46) : 0 }; });
  }
  return r;
}
