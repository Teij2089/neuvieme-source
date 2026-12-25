// Le dos tourné — les nombres du lieu. Une seule source pour le couloir, la salle des coffres, le couloir déplié (réalité
// augmentée), le hall vu de la verrière, le plan du dossier et les contrôles.
// Unité : le mètre. x vers l'est, z vers le sud, y vers le haut ; origine au centre de la salle forte, au sol du couloir.
export const LARGE = 1.6, HAUT = 2.6, CARREAU = 0.5;
export const AXE = { x: 4.5, z: 3 };                                             // milieu du passage : 9 m d'est en ouest, 6 m du nord au sud
export const BLOC = { x: AXE.x - LARGE / 2, z: AXE.z - LARGE / 2 };              // la salle forte, vue du dehors : ± 3,70 et ± 2,20
export const MURS = { x: AXE.x + LARGE / 2, z: AXE.z + LARGE / 2 };              // les murs du couloir : ± 5,30 et ± 3,80
export const TOUR = 2 * (2 * AXE.x + 2 * AXE.z);                                 // 30 m : soixante carreaux
export const GLACE = Math.hypot(LARGE, LARGE);                                   // largeur d'une glace : 2,26 m

// Les quatre coins. sx, sz : côté (−1 = ouest ou nord). Le gond est toujours sur le grand mur extérieur est ou ouest.
export const COINS = [['no', -1, -1], ['ne', 1, -1], ['se', 1, 1], ['so', -1, 1]].map(([id, sx, sz]) => ({
  id, sx, sz, gond: [sx * MURS.x, sz * BLOC.z], libre: [sx * BLOC.x, sz * MURS.z], axe: [sx * AXE.x, sz * AXE.z]
}));

export const PORTE = { x: 0, r: 1.02, y: 1.18 };                                 // porte forte, ronde, au milieu du côté sud
export const CAMERA = { x: 0.1, y: 2.34, z: BLOC.z + 0.34 };                     // au-dessus de la porte forte, tournée vers l'ouest
export const LOGE = { x: 0, w: 2.6, d: 1.25 };                                   // la niche d'Edmée Escoffier, en face de la porte
export const SAS = { z: 0, w: 1.15, d: 1.3 };                                    // au milieu du côté est
export const TRAPPE = { x: 1.2, w: 0.45 };                                       // côté nord, au ras du sol
export const CONDUIT = { x: -0.9, y: 2.02, w: 0.42, h: 0.26 };                   // côté nord, en hauteur
export const PLAQUES = { SUD: [3, AXE.z], OUEST: [-AXE.x, 0], NORD: [0, -AXE.z], EST: [AXE.x, -1.9] }; // une par côté, au plafond
export const CORPS = { x0: -2.9, x1: -1.3, z: -AXE.z - 0.02 };                   // les pieds vers le coin, la tête vers l'est
export const FENDU = [-AXE.x, 1];                                                // un carreau fendu, côté ouest
export const BATTANT = 0.05;                                                     // épaisseur d'une glace avec son cadre
export const PERLE = 0.011;                                                      // la baguette de laiton : une perle tous les onze millimètres

// Ce que l'on voit de la porte forte en regardant vers l'ouest : distance parcourue par le regard jusqu'à chaque chose.
// libre : les quatre glaces en biais, le regard fait le tour ; ferme : la glace du fond du côté ouest est en travers, il revient.
export const LIBRE = { ouest: AXE.x + AXE.z, nord: AXE.x + 2 * AXE.z + AXE.x, est: AXE.x + 2 * AXE.z + 2 * AXE.x + (AXE.z - 1.9), sud: TOUR - 3, soi: TOUR };
export const FERME = { glace: AXE.x + AXE.z + BLOC.z, soi: 2 * (AXE.x + AXE.z + BLOC.z) };

// Dedans : 6,60 m sur 3,60 m, deux cent quarante casiers. On les lit comme une page, de gauche à droite, colonne par colonne :
// le mur ouest, le mur est, puis les deux côtés de la porte forte.
export const DEDANS = { x: 3.3, z: 1.8, h: 2.4 }; export const CASIER = { w: 0.36, h: 0.26, bas: 0.2, rangs: 8, colonnes: [10, 10, 5, 5] };
export function casier(n) { // mur (o, e, s), place sur le mur vu de face (x vers la droite), hauteur du milieu
  const c = Math.floor((n - 1) / CASIER.rangs), r = (n - 1) % CASIER.rangs; const y = CASIER.bas + CASIER.h * (CASIER.rangs - r - 0.5); const q = (i) => CASIER.w * (i + 0.5);
  return c < 10 ? { mur: 'o', x: -DEDANS.z + q(c), y } : c < 20 ? { mur: 'e', x: -DEDANS.z + q(c - 10), y } : c < 25 ? { mur: 's', x: -DEDANS.x + q(c - 20), y } : { mur: 's', x: DEDANS.x - 5 * CASIER.w + q(c - 25), y };
}
export function lieuCasier(n) { const k = casier(n); return k.mur === 'o' ? { p: [-DEDANS.x, k.y, -k.x], n: [1, 0, 0] } : k.mur === 'e' ? { p: [DEDANS.x, k.y, k.x], n: [-1, 0, 0] } : { p: [-k.x, k.y, DEDANS.z], n: [0, 0, -1] }; }

// Le hall, juste au-dessus : le plafond du couloir est son plancher de verre.
export const HALL = { x: 9.4, z: 7.2, sol: 0, galerie: 4.1, verriere: 10.9 };
