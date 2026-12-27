// La route en lacets : où se trouve chaque case à l'écran. Rien que des calculs ; l'affichage est dans piste.jsx.
//
// Chaque tronçon est une rangée, lue de bas en haut, une fois vers la droite, une fois vers la gauche, comme une route qui grimpe.
// Rangée 0 : la grille de départ. Rangées 1 à N : les tronçons, deux cases chacune. Rangée N + 1 : l'arrivée.
import { CASES } from '../donnees/reglages.js';
import { longueur, tronconNumero } from './jeu.js';

// Le relief d'une rangée : de combien la route ondule, selon son type. u va de 0 (entrée) à 1 (sortie) ; rend des pixels, vers le haut.
const { sin, cos, PI } = Math;
const RELIEFS = {
  courbe: (u) => 7 * sin(PI * u) ** 2,
  virages: (u) => 5 * sin(4 * PI * u) * sin(PI * u) ** 0.5,
  epingle: (u) => 7 * sin(6 * PI * u) * sin(PI * u) ** 0.5
};

export function geometrie(col, largeur, pas) {
  const N = longueur(col); const bande = Math.round(pas * 0.48); const r = Math.min(22, pas / 2 - 6); const x0 = 6 + bande / 2 + r; const L = largeur - 2 * x0;
  const quart = (PI * r) / 2; const T = 2 * quart + pas - 2 * r; const haut = Math.round(pas * 0.9); const bas = Math.round(pas * 0.55); const hauteur = haut + (N + 1) * pas + bas;
  const y = (n) => hauteur - bas - n * pas; const sens = (n) => (n % 2 ? -1 : 1);
  const relief = (n) => (n < 1 || n > N ? null : RELIEFS[tronconNumero(col, n).cle]);

  // Un point de la rangée n, à la fraction u de sa longueur.
  function surRangee(n, u) {
    const f = relief(n); const s = sens(n); const h = f ? f(u) : 0; const pente = f ? (f(Math.min(1, u + 0.01)) - f(Math.max(0, u - 0.01))) / (0.02 * L) : 0;
    return { x: s > 0 ? x0 + u * L : largeur - x0 - u * L, y: y(n) - h, sens: s, angle: -s * Math.atan(pente) };
  }
  // Un point du virage qui mène de la rangée n à la suivante, à la distance d.
  function surVirage(n, d) {
    const s = sens(n); const x = s > 0 ? x0 + L : x0; const tourne = s * cos((PI * d) / T); // la voiture se retourne comme une carte
    if (d < quart) return { x: x + s * r * sin(d / r), y: y(n) - r * (1 - cos(d / r)), sens: tourne, angle: 0 };
    if (d < T - quart) return { x: x + s * r, y: y(n) - r - (d - quart), sens: tourne, angle: 0 };
    const a = (d - T + quart) / r; return { x: x + s * r * cos(a), y: y(n + 1) + r * (1 - sin(a)), sens: tourne, angle: 0 };
  }
  // La distance parcourue depuis le début de la grille jusqu'au milieu d'une case.
  const milieu = (pos) => {
    if (pos <= 0) return 0.5 * L; if (pos > N * CASES) return (N + 1) * (L + T) + 0.42 * L;
    const n = Math.ceil(pos / CASES); return n * (L + T) + ((pos - (n - 1) * CASES - 0.5) / CASES) * L;
  };
  // Où est une voiture : `pos` peut être entre deux cases, `ecart` la décale de quelques pixels vers l'avant.
  function lieu(pos, ecart = 0) {
    const a = Math.floor(pos); const d = Math.max(0, milieu(a) + (milieu(a + 1) - milieu(a)) * (pos - a) + ecart); const n = Math.min(N + 1, Math.floor(d / (L + T))); const reste = d - n * (L + T);
    return reste <= L || n > N ? { n, ...surRangee(n, Math.min(1, reste / L)) } : { n, ...surVirage(n, reste - L) };
  }

  // ---------- Les tracés ----------
  const f = (v) => Math.round(v * 10) / 10; const point = (p) => `${f(p.x)} ${f(p.y)}`;
  const trait = (n, de = 0, a = 1) => (relief(n) ? Array.from({ length: 41 }, (_, i) => point(surRangee(n, de + ((a - de) * i) / 40))).join('L') : `${point(surRangee(n, de))}L${point(surRangee(n, a))}`);
  let route = 'M';
  for (let n = 0; n <= N + 1; n++) {
    route += `${trait(n)}`; if (n > N) break;
    const s = sens(n); const x = f(s > 0 ? x0 + L : x0); const balaye = s > 0 ? 0 : 1; // l'arc tourne à gauche en montant vers la droite
    route += `A${r} ${r} 0 0 ${balaye} ${f(x + s * r)} ${f(y(n) - r)}V${f(y(n + 1) + r)}A${r} ${r} 0 0 ${balaye} ${x} ${f(y(n + 1))}L`;
  }
  return { N, largeur, hauteur, pas, bande, r, x0, L, y, sens, lieu, surRangee, route, rangee: (n, de, a) => 'M' + trait(n, de, a), largeurCase: L / CASES };
}

// Plusieurs voitures sur la même case se serrent côte à côte. Rend { id: décalage en pixels }.
export function ranger(g, places, longueurAuto) {
  const cases = {}; for (const [id, pos] of places) (cases[Math.min(pos, g.N * CASES + 1)] ||= []).push(id);
  const r = {};
  for (const [pos, la] of Object.entries(cases)) {
    const libre = (pos === '0' ? g.L * 1.02 : Number(pos) > g.N * CASES ? g.L * 0.8 : g.largeurCase * 0.94) - longueurAuto; const ecart = la.length > 1 ? Math.min(longueurAuto * 1.06, libre / (la.length - 1)) : 0;
    const recul = pos === '0' ? 0 : g.largeurCase * (la.length > 1 ? 0.06 : 0.19); // seule sur sa case, une voiture laisse la place au nom peint devant elle
    la.forEach((id, i) => { r[id] = ((la.length - 1) / 2 - i) * ecart - recul; });
  }
  return r;
}
