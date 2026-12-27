// La montagne du col, en volume, et la route qui s'enroule autour d'elle du pied au sommet. Rien que des calculs : relief.js en fait des dessins, piste.jsx les affiche.
//
// Le monde est en mètres : x vers la droite, y vers nous, h vers le haut, et la montagne est posée au milieu.
//   a : l'angle d'un point autour de la montagne. 0 à la ligne de départ, un tour de plus (2π) chaque fois que la route repasse au-dessus.
//   t : où l'on est sur la route, en cases : 0 à la ligne de départ, 2N au sommet.
//   v : où l'on est en travers : +W au bord du ravin, -W au pied de la pente. On monte côté ravin, on redescend côté montagne.
//   p : où l'on est dans la course, en cases : on monte de 0 à 2N, puis on redescend la même route de 2N à 4N. En descente, t = 4N - p.
import { CASES } from '../donnees/reglages.js';
import { hasard } from './decor.js';
import { montee } from './jeu.js';
import { PLONGEE as DEGRES } from './voiture.js';

const { PI, abs, asin, atan2, ceil, cos, floor, hypot, max, min, round, sin } = Math; const TOUR = 2 * PI; const RAD = PI / 180;
export const borner = (x, a, b) => max(a, min(b, x)); export const lisse = (x) => { const z = borner(x, 0, 1); return z * z * (3 - 2 * z); };
export const replier = (a) => { const z = ((a % TOUR) + TOUR) % TOUR; return z > PI ? z - TOUR : z; }; // un angle ramené entre -π et π

// ---------- Les mesures ----------
export const W = 1.9; // la demi-largeur de la route
export const MUR = 1.5; // les murs qui la portent
const PAS = 7.8; const RAIDE = 1.2; // ce qu'on monte en un tour ; au-dessus de 1, la montagne se raidit vers le haut
const RETRAIT = 6.4; const ECART = 0.5; // ce que la route se rapproche du centre en un tour ; la place qui reste toujours entre la route et celle du dessus
const CASE = [2.7, 0.36]; const tours = (N) => 1.05 + 0.1 * N; // plus on est haut, plus les cases sont courtes ; combien de tours fait la route
export const PIC = 2.7; export const PLACE = 5.4; const PLATEAU = 6.1; const RONDE = 4.05; const ARRIVE = 3.3; const R1 = 6.6; // au sommet, en rayons : le rocher, la place où l'on fait demi-tour, son bord, le demi-tour, la fin de la route, la spirale
const EPINGLE = 3.9; // de combien une épingle s'avance au-dessus du ravin
const POINTS = { D: 4, T: 4, C: 8, S: 8, E: 12 }; // points de la route par case : le moins possible sans qu'un coin se voie, et toujours un multiple de 4, car il y a un tiret par quart de case. Le dernier tronçon tourne serré pour rejoindre la place : 12 aussi
const ACCES = 46; // la route qui arrive du village
const ENTREE = 0.15; const SORTIE = 0.7; const SERRE = 1.7; // où commence et où finit le demi-tour du sommet, en cases avant la place ; le rayon de son dernier virage

// ---------- La forme des tronçons ----------
// Combien la route s'écarte de la spirale, u allant de 0 à 1 le long d'un tronçon de longueur L.
const FORMES = { C: (u) => 1.8 * sin(PI * u) ** 2, S: (u, L) => min(2.2, (L * L) / 118) * sin(2 * PI * u) * sin(PI * u) };
// Une épingle contourne un éperon : la route part vers le ravin, fait demi-tour au bout, et revient. Rend des points [le long du tronçon, vers le ravin].
function fer(L) {
  const beta = 72 * RAD; const q = min(EPINGLE / (1 - cos(beta)), (L / 2 - 0.7) / sin(beta)); const r = q / 2; const x0 = L / 2 - q * sin(beta); const H = q * (1 - cos(beta)); const l = []; const n = 14;
  const droit = (a, b) => { const k = max(1, round((b - a) / 0.4)); for (let i = 0; i < k; i++) l.push([a + ((b - a) * i) / k, 0]); }; droit(0, x0);
  for (let i = 0; i <= n; i++) { const z = (beta * i) / n; l.push([x0 + r * sin(z), r * (1 - cos(z))]); } for (let i = 1; i < 2 * n; i++) { const z = beta - (beta * i) / n; l.push([L / 2 - r * sin(z), H - r + r * cos(z)]); } for (let i = n; i >= 0; i--) { const z = (beta * i) / n; l.push([L - x0 - r * sin(z), r * (1 - cos(z))]); }
  droit(L - x0 + 0.01, L); l.push([L, 0]); return l;
}

// ---------- Élever la montagne d'un col ----------
const faites = {}; export const montagne = (col) => (faites[col.id] ||= elever(col));
function elever(col) {
  const N = montee(col); const fin = N * CASES; const alea = hasard(col.id); const entre = (a, b) => a + (b - a) * alea();
  // La spirale se calcule depuis le sommet : `reste` donne l'angle qu'il reste à parcourir, de petit pas en petit pas.
  const reste = [0]; const serre = RETRAIT / TOUR; for (const but = tours(N) * TOUR; reste[reste.length - 1] < but;) { const z = reste[reste.length - 1]; const r = R1 + serre * z; reste.push(z + (CASE[0] / r + CASE[1]) / 24); }
  const pas = reste.length - 1; const X = reste[pas]; const angleDe = (t) => { const z = (borner(fin - t, 0, fin) / fin) * pas; const i = min(pas - 1, floor(z)); return X - (reste[i] + (reste[i + 1] - reste[i]) * (z - i)); }; const spirale = (a) => R1 + serre * (X - a);

  // ---------- La route, tronçon par tronçon, du dernier au premier ----------
  // Chaque passage pousse vers le dehors celui du dessous : une épingle qui s'avance fait un éperon jusqu'en bas. `bord` retient jusqu'où va la route, `poussee` de combien elle repousse la suivante.
  const FIN = 320; const cran = TOUR / FIN; const nb = ceil(X / cran) + 60; const bord = new Float64Array(nb + FIN).fill(PLATEAU); const poussee = new Float64Array(nb); const D = 12;
  const rayon = (a) => { const z = borner(a / cran, 0, nb - 2); const i = floor(z); return spirale(a) + poussee[i] + (poussee[i + 1] - poussee[i]) * (z - i); };
  const troncons = []; const normales = (l) => l.forEach((p, i) => { const [u, w] = [l[max(0, i - 1)], l[min(l.length - 1, i + 1)]]; const [a, b] = [hypot(p.x - u.x, p.y - u.y) || 1e-9, hypot(w.x - p.x, w.y - p.y) || 1e-9]; const sens = ['x', 'y'].map((z) => ((p[z] - u[z]) * b) / a + ((w[z] - p[z]) * a) / b); const d = hypot(...sens); [p.tx, p.ty] = sens.map((z) => z / d); }); // le point le plus proche compte le plus
  for (let n = N; n >= 1; n--) {
    const [a0, a1] = [angleDe(2 * n - 2), angleDe(2 * n)]; const type = n < N ? col.trace[n - 1] : ''; const K = POINTS[type] || 12; const rentre = type === 'S' ? (g) => max(0, -FORMES.S(borner((g * cran - a0) / (a1 - a0), 0, 1), (a1 - a0) * spirale(a0))) : () => 0;
    const brut = (g) => (g < -40 || g + FIN >= bord.length ? 0 : max(0, (bord[g + FIN] + W + ECART) * cos(min(0, g) * cran) + rentre(g) - spirale(max(0, g) * cran))); const large = {}; const elargir = (g) => (large[g] ??= max(...Array.from({ length: 2 * D + 1 }, (_, k) => brut(g - D + k))));
    for (let g = max(0, floor(a0 / cran) - 2); g <= min(nb - 1, ceil(a1 / cran) + 2); g++) { let s = 0; let q = 0; for (let k = -D; k <= D; k++) { const w = 1 + cos((PI * k) / (D + 1)); s += w * elargir(g + k); q += w; } poussee[g] = s / q; }
    const L = (a1 - a0) * rayon((a0 + a1) / 2); const forme = n < N ? FORMES[type] || (() => 0) : (u) => (ARRIVE - rayon(a1)) * lisse(u / 0.75); const epingle = type === 'E';
    let l = (epingle ? fer(L) : Array.from({ length: 49 }, (_, j) => [(j / 48) * L, forme(j / 48, L)])).map(([x, o]) => { const a = angleDe(2 * n - 2 + (2 * x) / L); const r = rayon(a) + o; return [r * sin(a), r * cos(a), a]; });
    if (epingle) for (let k = 0; k < 4; k++) l = l.map((q, j) => (j && j < l.length - 1 ? q.map((z, i) => (l[j - 1][i] + 2 * z + l[j + 1][i]) / 4) : q));
    // Des points à égale distance : une voiture avance d'un pas régulier.
    const loin = [0]; for (let j = 1; j < l.length; j++) loin.push(loin[j - 1] + hypot(l[j][0] - l[j - 1][0], l[j][1] - l[j - 1][1])); const T = loin[loin.length - 1]; const pts = [];
    for (let m = 0, j = 0; m <= CASES * K; m++) { const d = (T * m) / (CASES * K); while (j < l.length - 2 && loin[j + 1] < d) j++; const f = (d - loin[j]) / (loin[j + 1] - loin[j] || 1); const [x, y, a] = l[j].map((z, i) => z + (l[j + 1][i] - z) * f); pts.push({ t: 2 * n - 2 + m / K, n, x, y, a }); }
    normales(pts); troncons[n] = { pts, L: T, K };
    for (let j = 0; j < pts.length - 1; j++) { const [u, w] = [pts[j], pts[j + 1]].map((q) => { const [x, y] = [q.x - q.ty * W, q.y + q.tx * W]; return [q.a + replier(atan2(x, y) - q.a), hypot(x, y)]; }); for (let g = ceil(u[0] / cran); g <= w[0] / cran; g++) if (g >= 0 && g < bord.length) bord[g] = max(bord[g], u[1] + ((w[1] - u[1]) * (g * cran - u[0])) / (w[0] - u[0] || 1)); }
  }
  // La route entière : tout droit depuis le village, puis la montée.
  const r0 = troncons[1].pts[0].y; const L0 = troncons[1].L / CASES; const P = []; for (let d = ACCES; d > 0.5; d -= 2) P.push({ t: -d / L0, n: 0, x: -d, y: r0, a: -atan2(d, r0) }); const pied = P.length; const debuts = []; for (let n = 1; n <= N; n++) { debuts[n] = P.length - (n > 1 ? 1 : 0); P.push(...troncons[n].pts.slice(n > 1 ? 1 : 0)); } normales(P);
  const indice = (t) => { const n = min(N, floor(t / CASES) + 1); return debuts[n] + (t - CASES * (n - 1)) * troncons[n].K; }; // de la case t à la liste des points
  const au = (l, i) => { const k = borner(floor(i), 0, l.length - 2); const f = i - k; return l[k].map((z, j) => z + (l[k + 1][j] - z) * f); }; // un point entre deux autres, dans une liste de [x, y, h]
  const enTravers = (p, v) => [p.x - p.ty * v, p.y + p.tx * v]; const rayonDe = (p, v) => hypot(...enTravers(p, v));
  // La hauteur : la route monte de plus en plus fort, puis arrive à plat sur la place du sommet, là où elle en touche le bord.
  const touche = P.findIndex((p) => p.t > fin - CASES && rayonDe(p, -W) < PLATEAU); const aH = P[touche].a; const H = (PAS * aH) / TOUR; const doux = 0.8;
  const rampe = (a) => H * (max(0, a) / (aH - doux / 2)) ** RAIDE; const hauteur = (a) => (a >= aH ? H : a <= aH - doux ? rampe(a) : H - (H - rampe(aH - doux)) * ((aH - a) / doux) ** 2); for (const p of P) p.h = p.t < 0 ? 0 : hauteur(p.a);
  const sortie = P.findIndex((p) => p.t > fin - CASES && rayonDe(p, W) < PLATEAU); const bout = P.findIndex((p) => p.t > fin - CASES && rayonDe(p, W) < PLACE - 0.1); // la route a rejoint la place : plus de mur, puis plus de route à dessiner
  // Ses bords, en [x, y, h] : e côté ravin, i côté montagne, b au pied du mur.
  for (const p of P) { p.mur = min(MUR, p.h, p.t > fin - CASES ? max(0, rayonDe(p, W) - PLATEAU) * 1.7 : MUR); p.e = [...enTravers(p, W), p.h]; p.i = [...enTravers(p, -W), p.h]; p.b = [...enTravers(p, W + 0.12 * min(1, p.mur)), p.h - p.mur]; }

  // Un point de la route, à la case t.
  const lieu = (t) => {
    const i = t >= 0 ? indice(min(t, fin)) : (borner(t, P[0].t, 0) - P[0].t) / (P[1].t - P[0].t); const k = min(P.length - 2, floor(i)); const f = i - k; const [p, q] = [P[k], P[k + 1]]; const e = (c) => p[c] + (q[c] - p[c]) * f; const [tx, ty] = [e('tx'), e('ty')]; const d = hypot(tx, ty); return { t, n: q.n, x: e('x'), y: e('y'), h: e('h'), a: e('a'), tx: tx / d, ty: ty / d, pente: (q.h - p.h) / hypot(q.x - p.x, q.y - p.y) };
  };
  // Un tiret par quart de case, au milieu de la route, et un piquet par demi-case, au bord du ravin. Sur la route du village, on compte en points.
  P.forEach((p, i) => { const q = p.t < 0 ? i : p.t * 4; if (abs(q - round(q)) > 1e-6) return; const z = lieu(p.t + 1 / 12); p.tiret = [z.x, z.y, z.h]; p.piquet = !(round(q) % 2); });
  // La hauteur du sol en un point, à peu près : celle du plus haut passage de la route qui va jusque-là.
  const mesurer = (x, y) => { const r = hypot(x, y); if (r < PLATEAU) return H; let a = atan2(x, y); if (a < 0) a += TOUR; for (let z = a + floor((aH - a) / TOUR) * TOUR; z >= 0; z -= TOUR) if (r < rayon(z) + W - 1) return hauteur(z); return 0; };
  const DEMI = 52; const grille = new Float32Array((4 * DEMI) ** 2).fill(-1); const sol = (x, y) => { const [i, j] = [floor((x + DEMI) * 2), floor((y + DEMI) * 2)]; if (i < 0 || j < 0 || i >= 4 * DEMI || j >= 4 * DEMI) return 0; const k = j * 4 * DEMI + i; if (grille[k] < 0) grille[k] = mesurer((i + 0.5) / 2 - DEMI, (j + 0.5) / 2 - DEMI); return grille[k]; }; // on la demande des milliers de fois : chaque demi-mètre n'est mesuré qu'une fois
  // Le demi-tour du sommet : la voie montante arrive sur la place, tourne autour du rocher, puis un virage serré la ramène sur la voie descendante. Des points à égale distance.
  // Les étapes, [x, y, sens où l'on roule]. Le virage serré : un arc de SERRE mètres de rayon, qu'on tient du dernier point jusqu'à 85° plus tôt.
  const tJ = P.find((p) => p.t > fin - CASES && hypot(p.x, p.y) < PLACE + 0.2).t; const J = lieu(tJ); const psi = atan2(J.x, J.y); const E = lieu(tJ - ENTREE); const S = lieu(tJ - SORTIE); const [sx, sy] = enTravers(S, -W / 2); const cles = [[...enTravers(E, W / 2), E.tx, E.ty]];
  for (const c of [58, 115, 175, 225]) { const z = psi + c * RAD; cles.push([RONDE * sin(z), RONDE * cos(z), cos(z), -sin(z)]); } for (const c of [85, 57, 28, 0]) { const [z, k] = [cos(c * RAD), sin(c * RAD)]; const [dx, dy] = [-S.tx * z - S.ty * k, S.tx * k - S.ty * z]; cles.push([sx + SERRE * (S.ty + dy), sy - SERRE * (S.tx + dx), dx, dy]); }
  const tour = []; for (let i = 0; i + 1 < cles.length; i++) { const [a, b] = [cles[i], cles[i + 1]]; const d = hypot(b[0] - a[0], b[1] - a[1]) * 1.12; for (let k = 0; k < 24; k++) { const u = k / 24; const [h1, h2, h3, h4] = [2 * u ** 3 - 3 * u * u + 1, u ** 3 - 2 * u * u + u, 3 * u * u - 2 * u ** 3, u ** 3 - u * u]; tour.push([0, 1].map((z) => h1 * a[z] + h2 * d * a[z + 2] + h3 * b[z] + h4 * d * b[z + 2])); } } tour.push(cles[cles.length - 1].slice(0, 2));
  const pasDe = [0]; for (let i = 1; i < tour.length; i++) pasDe.push(pasDe[i - 1] + hypot(tour[i][0] - tour[i - 1][0], tour[i][1] - tour[i - 1][1])); const boucle = []; for (let k = 0, i = 0; k <= 60; k++) { const d = (pasDe[tour.length - 1] * k) / 60; while (i < tour.length - 2 && pasDe[i + 1] < d) i++; const u = (d - pasDe[i]) / (pasDe[i + 1] - pasDe[i]); boucle.push(tour[i].map((z, n) => z + (tour[i + 1][n] - z) * u)); }

  // ---------- La pente ----------
  // Des facettes, cousues aux bords de la route : le bas d'une bande suit la route d'en dessous, le haut suit le pied du mur d'au-dessus. Entre les deux, le relief est tiré au hasard.
  const rang = (a) => { let lo = pied; let hi = P.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (P[m].a <= a) lo = m; else hi = m; } return lo + borner((a - P[lo].a) / (P[hi].a - P[lo].a || 1), 0, 1); };
  const [bas, haut] = [P.map((p) => p.i), P.map((p) => p.b)]; const surPlateau = (a) => [PLATEAU * sin(a), PLATEAU * cos(a), H]; const aS = P[sortie].a; const V = []; const facettes = []; const sommet = (q) => V.push(q) - 1;
  // Le bord d'une bande entre deux colonnes : tous les points de la route qui s'y trouvent.
  const suivre = (l, i, j) => { const s = []; for (let k = floor(i) + 1; k < j - 1e-6; k++) if (k > i + 1e-6) s.push(sommet(l[k])); return s; };
  function bande(colonnes, rangs, bordBas, bordHaut) {
    // Le relief : chaque point intérieur est un peu déplacé, d'autant moins que les colonnes voisines sont proches.
    const droit = (c, i) => c.u.map((z, k) => z + ((c.w[k] - z) * i) / rangs); const large = (j, i) => min(...[j - 1, j + 1].map((k) => { if (!colonnes[k]) return 9; const [p, q] = [droit(colonnes[j], i), droit(colonnes[k], i)]; return hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); }));
    colonnes.forEach((c, j) => { c.l = Array.from({ length: rangs + 1 }, (_, i) => { const q = droit(c, i); if (!i || i === rangs) return sommet(q); const k = c.relief * borner(large(j, i) / 2.8, 0, 1); const r = hypot(q[0], q[1]); const [hors, long] = [entre(-0.5, 0.65) * k, entre(-0.6, 0.6) * k]; return sommet([q[0] + (q[0] * hors + q[1] * long) / r, q[1] + (q[1] * hors - q[0] * long) / r, q[2] + entre(-0.6, 0.6) * k]); }); });
    for (let j = 0; j + 1 < colonnes.length; j++) {
      const [g, d] = [colonnes[j], colonnes[j + 1]]; const [sBas, sHaut] = [bordBas(g, d), bordHaut(g, d)];
      for (let i = 0; i < rangs; i++) { const [a, b, c, e] = [g.l[i], d.l[i], g.l[i + 1], d.l[i + 1]]; const [ab, ce] = [i ? [] : sBas, i + 1 < rangs ? [] : sHaut]; facettes.push(...((i + j) % 2 ? [[a, ...ab, b, e], [a, e, ...[...ce].reverse(), c]] : [[a, ...ab, b, c], [b, e, ...[...ce].reverse(), c]])); }
    }
  }
  // Les colonnes : une tous les 4,50 m à peu près (de grandes facettes, c'est autant de moins à redessiner), plus serrées là où la route du dessous ou celle du dessus tourne court.
  const loin = P.map(() => 0); for (let k = pied + 1; k < P.length; k++) loin[k] = loin[k - 1] + max(...['e', 'i'].map((c) => hypot(P[k][c][0] - P[k - 1][c][0], P[k][c][1] - P[k - 1][c][1]))); const chemin = (a) => { const i = rang(a); const k = floor(i); return loin[k] + ((loin[k + 1] ?? loin[k]) - loin[k]) * (i - k); };
  const angles = (a, b, coupes = []) => { const l = [a]; for (;;) { const z = l[l.length - 1]; let s = z; do s += 0.01; while (s < z + 4.4 / rayon(z) && chemin(s) - chemin(z) < 4.8 && (s + TOUR > aS || chemin(s + TOUR) - chemin(z + TOUR) < 4.8)); for (const c of coupes) if (z < c - 1e-6 && s > c - 0.06) s = c; if (s >= b - 0.05) break; l.push(s); } return [...l, b]; };
  // D'un passage de la route au suivant, et du dernier au plateau.
  bande(angles(0, aH, [aS - TOUR]).map((a) => { const i = rang(a); const dessus = a + TOUR <= aS + 1e-6; const k = dessus ? rang(a + TOUR) : 0; const u = au(bas, i); const w = dessus ? au(haut, k) : surPlateau(atan2(u[0], u[1])); return { i, k, dessus, z: atan2(u[0], u[1]), u, w, relief: borner((w[2] - u[2]) / 5, 0, 1) }; }), 2,
    (g, d) => suivre(bas, g.i, d.i), (g, d) => { if (g.dessus && d.dessus) return suivre(haut, g.k, d.k); const e = replier(d.z - g.z); return [1, 2].map((k) => sommet(surPlateau(g.z + (e * k) / 3))); });
  // Du premier passage à la vallée, en laissant la place à la route du village.
  bande(angles(0, TOUR).map((a) => { const i = rang(a); const w = au(haut, i); const z = atan2(w[0], w[1]); const f = TOUR - a; let r = hypot(w[0], w[1]) + 0.9 + 0.62 * w[2]; if (f < 1.25) r = min(r, (r0 - W) / cos(replier(z))); return { i, u: [r * sin(z), r * cos(z), -0.02], w, relief: borner(w[2] / 5, 0, 1) }; }), 2, () => [], (g, d) => suivre(haut, g.i, d.i));
  const F = facettes.map((f) => {
    const n = [0, 0, 0]; const c = [0, 0, 0]; f.forEach((k, i) => { const [p, q] = [V[k], V[f[(i + 1) % f.length]]]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); for (let z = 0; z < 3; z++) c[z] += p[z] / f.length; });
    const aire = hypot(...n) / 2; return aire > 0.02 && { f, n: n.map((z) => -z / aire / 2), x: c[0], y: c[1], h: c[2], a: atan2(c[0], c[1]), d: alea() };
  }).filter(Boolean); for (const t of F) t.lisiere = 0.05 * sin(3 * t.a + 1) + 0.03 * sin(7 * t.a) + (t.d - 0.5) * 0.05; // la neige s'arrête plus ou moins haut

  // ---------- Les arbres : sur les pentes, au-dessus de la route, et dans la vallée ----------
  const arbres = []; const planter = (x, y, h, plus) => { if (!arbres.some((q) => hypot(q.x - x, q.y - y) < 1.6 && abs(q.h - h) < 3)) arbres.push({ x, y, h, a: atan2(x, y), haut: entre(1.9, 3), c: alea(), ...plus }); };
  // Pas d'arbre là où le public se masse, ni sur le toit des tunnels.
  const pris = Array.from({ length: N }, (_, i) => i + 1).filter((n) => col.trace[n - 1] === 'E' || col.noms?.[n]).flatMap((n) => [-0.6, 0, 0.6].map((d) => enTravers(lieu(2 * n - 1 + d), -W - 1.2)));
  for (let k = 0; k < 170; k++) { const a = entre(0, aS - TOUR); const i = rang(a); const [u, w] = [au(bas, i), au(haut, rang(a + TOUR))]; const f = entre(0.04, 0.4); const [x, y, h] = u.map((z, j) => z + (w[j] - z) * f); if (col.trace[P[min(P.length - 1, ceil(i))].n - 1] !== 'T' && !pris.some((q) => hypot(q[0] - x, q[1] - y) < 2.8)) planter(x, y, h); }
  for (let k = 0; k < 50; k++) { const a = entre(0, TOUR); const r = rayon(a) + W + 3 + 0.62 * hauteur(a) + entre(0, 16); const [x, y] = [r * sin(a), r * cos(a)]; if (x > 3 || y < r0 - W - 2 || y > r0 + W + 7) planter(x, y, 0, { bas: true }); }
  // Le village, le long de la route qui arrive, et les champs de la vallée.
  const village = []; for (let k = 0; k < 40 && village.length < 7; k++) { const [x, y] = [entre(-42, -9), r0 + (k % 2 ? 1 : -1) * (W + entre(2.8, 9))]; if ((y < r0 || x < -19) && !village.some((c) => hypot(c.x - x, c.y - y) < 5) && V.every((q) => hypot(q[0] - x, q[1] - y) > 3.4) && hypot(x, y) < 47) village.push({ x, y, a: entre(-0.5, 0.5) + (alea() < 0.5 ? 0 : PI / 2), l: entre(3.4, 4.6), t: floor(alea() * 3) }); }
  const champs = Array.from({ length: 12 }, (_, i) => { const a = ((i + entre(0.1, 0.5)) * TOUR) / 12; const [r, da, dr] = [entre(29, 41), entre(0.12, 0.24), entre(4, 9)]; return { pts: [[r, a], [r + entre(-1, 1), a + da], [r + dr, a + da * entre(0.9, 1.2)], [r + dr * entre(0.8, 1.1), a]].map(([q, z]) => [q * sin(z), q * cos(z)]), clair: alea() < 0.5 }; }).filter((c) => c.pts.every(([x, y]) => hypot(x, y) < 50 && (x > 2 || abs(y - r0) > W + 1)));
  return { col, N, fin, H, P, indice, plateau: PLATEAU, V, F, village, champs, arbres: arbres.filter((q) => !q.bas || village.every((c) => hypot(c.x - q.x, c.y - q.y) > 3.6)), sol, lieu, boucle, tJ, bout, L0, rayon, spirale, hauteur, enTravers, aH, aS };
}

// ---------- Où est une voiture ----------
// p : sa place dans la course, en cases, entre deux cases si elle roule. `voie` : 0.5, elle tient sa droite (côté ravin en montant, côté montagne en descendant) ; -0.5, elle est sur l'autre voie. Rend aussi le sens où elle roule (tx, ty) et la pente devant elle.
export function place(M, p, voie = 0.5) {
  const { fin, tJ, boucle, H } = M; const [de, a] = [tJ - ENTREE, 2 * fin - tJ + SORTIE];
  if (p <= de || p >= a) { const s = p < fin ? 1 : -1; const q = M.lieu(s > 0 ? p : 2 * fin - p); const [x, y] = M.enTravers(q, voie * s * W); return { x, y, h: q.h, t: q.t, n: q.n, tx: q.tx * s, ty: q.ty * s, pente: q.pente * s, haut: q.a >= M.aH }; }
  // Sur la place du sommet, on tourne autour du rocher ; il n'y a pas la largeur de deux voitures.
  const z = (p - de) / (a - de); const u = z * (boucle.length - 1); const i = min(boucle.length - 2, floor(u)); const [b, c] = [boucle[i], boucle[i + 1]]; const d = hypot(c[0] - b[0], c[1] - b[1]) || 1; const [tx, ty] = [(c[0] - b[0]) / d, (c[1] - b[1]) / d]; const e = (voie - 0.5) * W * (1 - 0.6 * lisse(z * 5) * lisse((1 - z) * 5));
  const [x, y] = [b[0] + (c[0] - b[0]) * (u - i) - ty * e, b[1] + (c[1] - b[1]) * (u - i) + tx * e]; const haut = hypot(x, y) < M.plateau - 0.2 || replier(atan2(x, y) - M.aH) >= 0; return { x, y, h: H, t: fin, n: M.N, tx, ty, pente: 0, haut };
}
// Les bords d'une case qu'on peint sur la route, à la place p : [gauche, droite] dans le sens de la marche, en [x, y]. `moitie` : seulement la voie où l'on roule. `retrait` : de combien on rentre, en mètres.
export function bords(M, p, moitie, retrait = 0) {
  const { fin, tJ } = M; const [de, a] = [tJ - ENTREE, 2 * fin - tJ + SORTIE]; const c = place(M, p); const z = (p - de) / (a - de); const k = z > 0 && z < 1 ? lisse(z * 5) * lisse((1 - z) * 5) : 0; // sur la place du sommet, une bande de 2,30 m autour du rocher
  const [g, d] = [moitie ? -0.47 * W : -1.45 * W, 0.45 * W]; return { h: c.h, haut: c.haut, bords: [g + (-1.15 - g) * k + retrait, d + (1.15 - d) * k - retrait].map((v) => [c.x - c.ty * v, c.y + c.tx * v]) };
}
// Où se mettent les voitures arrêtées. `l` : [identifiant, case] pour chacune. Rend { p, voie } pour chaque identifiant : seule, au milieu de sa case ; à plusieurs, côte à côte ou à la file, sans jamais se chevaucher.
const ESPACE = 4.6; // d'une voiture à celle qui la suit, en mètres
export function ranger(M, l) {
  const rend = {}; const { fin } = M; const total = 2 * fin; const sens = (p) => (p <= fin ? 1 : -1); const surRoute = (p) => (p <= fin ? p : total - p); const longueur = (p) => { const t = borner(surRoute(p), 0.3, fin); if (t > M.tJ - 0.3) return 9; const [a, b] = [M.lieu(t - 0.25), M.lieu(t + 0.25)]; return 2 * hypot(a.x - b.x, a.y - b.y); };
  const groupes = {}; for (const [id, pos] of l) (groupes[min(pos, total + 1)] ||= []).push(id); const roulent = [];
  for (const [cle, g] of Object.entries(groupes)) {
    const pos = Number(cle); if (!pos || pos > total) { g.forEach((id, i) => { const d = floor(i / 2) * 5 + (i % 2) * 1.9; rend[id] = { p: pos ? total + (12.5 - d) / M.L0 : -(3.2 + d) / M.L0, voie: i % 2 ? -0.5 : 0.5 }; }); continue; } // la grille de départ, deux par deux, la première au ras de la ligne ; après l'arrivée, pareil
    const milieu = pos - 0.5; const L = longueur(milieu); const file = groupes[total + 1 - pos]?.length || abs(pos - fin - 0.5) < 1; const rangs = file ? g.length : ceil(g.length / 2); // la voie d'en face est prise, ou la place du sommet est trop étroite : à la file
    g.forEach((id, i) => { const k = file ? i : floor(i / 2); const decale = file || g.length < 2 ? 0 : i % 2 ? -0.55 : 0.55; rend[id] = { p: milieu + (((rangs - 1) / 2 - k) * ESPACE + decale) / L, voie: !file && i % 2 ? -0.5 : 0.5 }; roulent.push(rend[id]); });
  }
  // Deux voitures trop près sur la même voie, venues de deux cases voisines : on les écarte un peu.
  for (let tour = 0; tour < 8; tour++) for (let i = 0; i < roulent.length; i++) for (let j = i + 1; j < roulent.length; j++) {
    const [a, b] = [roulent[i], roulent[j]]; if (a.voie * sens(a.p) * b.voie * sens(b.p) < 0) continue; const [u, w] = [surRoute(a.p), surRoute(b.p)]; const L = longueur((a.p + b.p) / 2); const manque = ESPACE - abs(u - w) * L; if (manque < 0.05) continue;
    const pousse = (manque / 2 / L) * (u > w || (u === w && i < j) ? 1 : -1); a.p = max(0.1, a.p + pousse * sens(a.p)); b.p = max(0.1, b.p - pousse * sens(b.p));
  }
  return rend;
}

// ---------- La caméra ----------
export const PLONGEE = DEGRES * RAD; const LOIN = 80; const [CE, SE] = [cos(PLONGEE), sin(PLONGEE)]; // elle regarde d'en haut, d'assez loin
export const echelle = (l, h) => borner(min(h / 28, l / 34), 9, 22); // pixels par mètre, pour un cadre de l sur h
// Pour une voiture à la place p de la course, dans un cadre de l sur h dont les `haut` premiers pixels sont recouverts. La voiture suivie n'est pas au milieu : on garde la route devant elle.
// `tourne` et `leve` : ce que le doigt ajoute, en radians et en mètres ; `zoom` : 1 en course.
export function cadrer(M, { l, h, haut = 0, p, tourne = 0, leve = 0, zoom = 1 }) {
  const q = M.lieu(borner(p <= M.fin ? p : 2 * M.fin - p, 0, M.tJ)); const r = M.spirale(q.a) + W; const route = lisse(min(p, 2 * M.fin - p) / 1.8); // 0 sur la grille et à l'arrivée, 1 en route
  const m = echelle(l, h - haut) * (0.8 + 0.2 * lisse((2 * q.h) / M.H)) * (0.9 + 0.1 * route); // en bas, la montagne est plus large et les cases plus longues : on recule, et un peu plus encore sur la grille
  // La voiture se tient à 4,90 m du bord du cadre. Au départ et à l'arrivée, on montre plutôt la grille, et le portique près du milieu. En montant, la route s'élève devant elle ; en descendant, elle plonge : la voiture se tient plus haut dans le cadre. Près du sommet, elle remonte vers le milieu : on voit la route d'où l'on vient plutôt que le ciel.
  const x = max(0, l / m / 2 - 15.4) * (1 - route) + (l / m / 2 - 4.9) * route; let devant = 0.5; for (let i = 0; i < 4; i++) devant = asin(borner((x * (LOIN - r * cos(devant) * CE)) / (LOIN * r), 0, 0.72)); devant *= borner((M.fin - p) / 1.8, -1, 1); // au sommet, la vue passe de l'autre côté
  const F = r * cos(devant); const ou = 0.75 - 0.11 * lisse((q.h / M.H - 0.55) / 0.45) - 0.11 * lisse((p - M.fin) / 4) * route; return { phi: q.a + devant + tourne, h0: q.h + leve, m: m * zoom, cx: l / 2, cy: haut + (h - haut) * ou - (m * zoom * LOIN * F * SE) / (LOIN - F * CE), l, h };
}
// Rend la fonction qui met un point du monde sur l'écran : [x, y, échelle, proximité]. Plus la proximité est grande, plus le point est près de nous.
export function projeter(V) {
  const [cp, sp] = [cos(V.phi), sin(V.phi)]; const { m, cx, cy, h0 } = V;
  return (x, y, h) => { const X = x * cp - y * sp; const F = y * cp + x * sp; const Z = h - h0; const q = (m * LOIN) / (LOIN - F * CE - Z * SE); return [cx + q * X, cy - q * (Z * CE - F * SE), q, F]; };
}
// Le cap d'une voiture à l'écran, en degrés : 0 vers la droite, 90 si elle s'éloigne, négatif si elle vient vers nous.
export const capDe = (V, { tx, ty }) => atan2(-(ty * cos(V.phi) + tx * sin(V.phi)), tx * cos(V.phi) - ty * sin(V.phi)) / RAD;
export function regarder(V) { const [c, s] = [cos(V.phi) * CE, sin(V.phi) * CE]; return (n) => n[1] * c + n[0] * s + n[2] * SE; } // rend une fonction positive pour une face d'orientation n tournée vers nous
export { TOUR };
