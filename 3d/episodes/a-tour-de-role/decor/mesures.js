// La Vis, en mètres : une seule source pour les maquettes, les dessins et les contrôles.
// Le centre de la tour est à l'origine, la salle des gardes à y = 0 ; x vers l'est, z vers le sud.
// Un azimut a donne la direction (cos a, sin a) dans le plan (x, z) : 90° au sud, et l'on monte dans le sens des azimuts croissants.
export const D = Math.PI / 180;
export const HM = 0.19, PAR_TOUR = 24, PAS = 360 / PAR_TOUR; // hauteur d'une marche, marches par tour, angle d'une marche
export const R = { noyau: 0.55, dedans: 1.75, dehors: 2.5, haut: 3.6, tambour: 1.9 }; // noyau creux, mur dedans et dehors, chartrier en encorbellement
export const VOLEE = { a: { n: 72, y0: 0 }, b: { n: 84, y0: -2.28 } }; // le grand escalier, et l'autre
export const HAUT = VOLEE.a.n * HM; // le sol du chartrier : 13,68 m
export const az = (k) => (90 + k * PAS) % 360;
export const ym = (v, k) => VOLEE[v].y0 + k * HM;
export const pt = (a, r, y = 0) => [Math.cos(a * D) * r, y, Math.sin(a * D) * r];
export const marche = (v, k, r = 1.15) => pt(az(k), r, ym(v, k));
const suite = (de, a) => { const l = []; for (let k = de; k <= a; k += 6) l.push(k); return l; };
export const FACES = { 135: 'so', 225: 'no', 315: 'ne', 45: 'se' };
export const ARCHERES = [...suite(3, 69).map((k) => ({ v: 'a', k })), ...suite(15, 81).map((k) => ({ v: 'b', k }))]
  .map((q) => ({ ...q, a: az(q.k), face: FACES[az(q.k)], y: ym(q.v, q.k) - 0.25 })).sort((p, q) => p.y - q.y); // y : le milieu de la fente ; on s'assied sur la marche pour regarder dehors
export const LOGETTE = { a: 12, b: 24, y: 2.28 }; // la petite pièce du noyau : au nord, le grand escalier ; au sud, l'autre
