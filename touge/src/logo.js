// Le logo : une borne kilométrique de col, coiffée de rouge, avec 峠 (« touge », le col de montagne) et une route en lacets.
// Dessiné à la main dans un carré de 100. Sert à l'écran, à l'icône de l'application et sur l'image du podium.
export const ROUGE = '#e0322a'; export const ENCRE = '#17191d'; export const PIERRE = '#ffffff';

const COIFFE = 'M18 54V36a32 32 0 0 1 64 0v18z'; const PIED = 'M18 54h64v42H18z';
const LACETS = 'M18 88.5H63a6.5 6.5 0 0 0 0-13H37a6.5 6.5 0 0 1 0-13H82';
// 峠 : à gauche la montagne (山), à droite monter (上) et descendre (下).
export const KANJI = 'M32 24v21.5M39 16.5v26M46 24v20.3M30.2 42.5h17.6M58 13v18M58 21.2h10M49.5 31h21M49.5 37.6h21M58 37.6V51.5M59 42.4l9.6 4.9';

// À peindre dans l'ordre : { d, fond } remplit, { d, trait, large } trace.
export const LOGO = [
  { d: PIED, fond: PIERRE }, { d: COIFFE, fond: ROUGE }, { d: LACETS, trait: ENCRE, large: 5.4 }, { d: KANJI, trait: PIERRE, large: 3.7 }
];
export const CONTOUR = 'M18 96V36a32 32 0 0 1 64 0v60z';
const peindre = ({ d, fond, trait, large }) => (fond ? `<path d="${d}" fill="${fond}"/>` : `<path d="${d}" fill="none" stroke="${trait}" stroke-width="${large}"/>`);
export const logoSVG = ({ fond = null, rayon = 0, echelle = 1, taille, bord = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"${taille ? ` width="${taille}" height="${taille}"` : ''}>${fond ? `<rect width="100" height="100"${rayon ? ` rx="${rayon}"` : ''} fill="${fond}"/>` : ''}<g transform="translate(${50 - 50 * echelle} ${51 - 50 * echelle}) scale(${echelle})">${LOGO.map(peindre).join('')}${bord ? `<path d="${CONTOUR}" fill="none" stroke="${ENCRE}" stroke-width="${bord}" stroke-linejoin="round"/>` : ''}</g></svg>`;
