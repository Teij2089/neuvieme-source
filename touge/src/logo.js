// Le logo : une borne kilométrique de col, coiffée de rouge, avec 峠 (« touge », le col de montagne) et une route en lacets. Vue de trois quarts, elle a son épaisseur, à droite, dans l'ombre.
// Dessiné à la main dans un carré de 100. Sert à l'écran, à l'icône de l'application et sur l'image du podium.
export const ROUGE = '#e0322a'; export const ENCRE = '#17191d'; export const PIERRE = '#ffffff';

const COIFFE = 'M14 54V38a32 32 0 0 1 64 0v16z'; const PIED = 'M14 54h64v42H14z'; const LACETS = 'M14 88.5H59a6.5 6.5 0 0 0 0-13H33a6.5 6.5 0 0 1 0-13H78';
// Le côté droit : la borne glissée de (10, -5), coiffe puis pied.
const COTE = 'M31.7 9.4l10-5A32 32 0 0 1 88 33V49L78 54V38A32 32 0 0 0 31.7 9.4z'; const COTE_PIED = 'M78 54l10-5V91l-10 5z';
// 峠 : à gauche la montagne (山), à droite monter (上) et descendre (下).
export const KANJI = 'M28 26v21.5M35 18.5v26M42 26v20.3M26.2 44.5h17.6M54 15v18M54 23.2h10M45.5 33h21M45.5 39.6h21M54 39.6V53.5M55 44.4l9.6 4.9';

// Des tracés (voir trace.js), à peindre dans l'ordre.
export const LOGO = [
  { d: COTE, fond: '#9a1f1b' }, { d: COTE_PIED, fond: '#b9beb9' }, { d: PIED, fond: PIERRE }, { d: COIFFE, fond: ROUGE }, { d: 'M17.5 40a28.5 28.5 0 0 1 28.5-30.5a28.5 28.5 0 0 0-23.5 30.5z', fond: 'rgba(255,255,255,.34)' }, { d: LACETS, trait: ENCRE, large: 5.4 }, { d: KANJI, trait: PIERRE, large: 3.7 }
];
export const CONTOUR = 'M14 96V38A32 32 0 0 1 31.7 9.4l10-5A32 32 0 0 1 88 33V91l-10 5z';
const peindre = ({ d, fond, trait, large }) => `<path d="${d}" fill="${fond || 'none'}"${trait ? ` stroke="${trait}" stroke-width="${large}"` : ''}/>`;
export const logoSVG = ({ fond = null, rayon = 0, echelle = 1, taille, bord = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"${taille ? ` width="${taille}" height="${taille}"` : ''}>${fond ? `<rect width="100" height="100"${rayon ? ` rx="${rayon}"` : ''} fill="${fond}"/>` : ''}<g transform="translate(${50 - 51 * echelle} ${50.5 - 50 * echelle}) scale(${echelle})">${LOGO.map(peindre).join('')}${bord ? `<path d="${CONTOUR}" fill="none" stroke="${ENCRE}" stroke-width="${bord}" stroke-linejoin="round"/>` : ''}</g></svg>`;
