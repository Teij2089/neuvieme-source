// L'Alcyon, en données : étages, bords, plaques, bornes. En mètres réels ; y en hauteur au-dessus de la mer.
// Aucune image ici : la plateforme (plateforme.js), la coursive (coursive.js), le plan du dossier (illus.mjs) et les
// contrôles (validate.mjs) lisent les mêmes nombres. Deux repères, qui se superposent en tournant d'un demi-tour :
//   plateforme : x vers l'est, z vers le sud (le nord est au fond, comme sur le plan) ;
//   face nord  : x vers l'ouest, z vers le large (vue depuis la mer : la borne 1 est à droite).
export const NIVEAUX = { mer: 0, inferieur: 12, coursive: 23, pont: 31, passerelle: 38, helisurface: 44, grue: 52 };
export const PLAQUES = 36; // par côté, un mètre chacune
export const AXE = (n) => PLAQUES / 2 - (n - 0.5); // milieu de la plaque n, face nord (borne 1 en +18, borne 2 en -18)
// Face nord : jusqu'où chaque étage avance vers le large. La coursive est à l'intérieur ; la lisse jaune dépasse tout le monde.
export const BORDS = { lisse: 0, inferieur: -0.6, coursive: [-1.6, -2.6] };
export const COTE = 40; // le pont principal est un carré de quarante mètres
// La cabine de la grue, au bout de son bras, au coin nord-ouest : dans le repère de la face nord.
export const GRUE = [21, NIVEAUX.grue, 9];
export const auNord = ([x, y, z]) => [-x, y, -z - COTE / 2]; // face nord -> plateforme
export const D2R = Math.PI / 180; export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)); export const lerp = (a, b, t) => a + (b - a) * t;
export const hash = (x, y = 0) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), a), lerp(hash(i, j + 1), hash(i + 1, j + 1), a), b); };
// La maquette de la plateforme est au cinquantième. PHOTO : ce que voit quelqu'un qui est assis dans la cabine de la grue.
export const K = 1 / 50;
const OEIL = [-20.2, 53.2, -27.8], VISE = [1.5, 28.5, 0], RECUL = OEIL.map((v, i) => v - VISE[i]), LOIN = Math.hypot(...RECUL);
export const PHOTO = { target: VISE.map((v) => v * K), yaw: Math.atan2(RECUL[0], RECUL[2]) / D2R, pitch: Math.asin(RECUL[1] / LOIN) / D2R, dist: LOIN * K, fov: 46, ratio: 1.5 };
