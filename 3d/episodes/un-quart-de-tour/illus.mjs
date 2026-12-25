// Le dessin propre à « Un quart de tour » : l'affiche de l'escalier A, la coursive vue de dessus.
// Tracée d'après les mêmes nombres que la maquette (decor/alcyon.js) : le nord en haut, trente-six plaques par côté.
import { NIVEAUX, PLAQUES, BORDS, hash } from './decor/alcyon.js';

const n1 = (x) => Math.round(x * 10) / 10;
const VERT = '#2f7a5a', JAUNE = '#e0a91c', ENCRE = '#1f3a34', PAPIER = '#f1efe0', MER = '#c4d8dc', ROUGE = '#b8402f', STYLO = '#2b4a94';

function plan() {
  const W = 720, H = 748, P = 11.6, S = P * PLAQUES, C = 17, CX = W / 2, CY = 424; // P : une plaque ; C : le palier d'un coin
  const R = S / 2, B = R + C; // demi-côté sans, puis avec les coins
  const T = (x, y, t, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-family="${o.f || 'Oswald, sans-serif'}" font-size="${o.s || 24}" font-weight="${o.w || 600}" fill="${o.c || ENCRE}" text-anchor="${o.a || 'middle'}"${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''}${o.l ? ` letter-spacing="${o.l}"` : ''}${o.h ? ` stroke="${o.h}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${t}</text>`;
  // Un côté de la coursive, dessiné au nord puis tourné : la plaque 1 est à gauche, les numéros suivent les aiguilles d'une montre
  const cote = (k) => {
    let s = ''; for (let i = 0; i < PLAQUES; i++) { const n = k * PLAQUES + i + 1; s += `<rect x="${n1(-R + i * P)}" y="${n1(-B)}" width="${n1(P)}" height="${C}" fill="${['#c99a72', '#bf8c62', '#d3a57e', '#c4936b'][Math.floor(hash(n, 3) * 4)]}"/>`; }
    const traits = Array.from({ length: PLAQUES + 1 }, (_, i) => `M${n1(-R + i * P)},${n1(-B)}v${C}`).join('');
    const grands = Array.from({ length: 5 }, (_, i) => `M${n1(-R + i * 9 * P)},${n1(-B + C)}v7`).join('');
    return `<g transform="rotate(${k * 90})">${s}<path d="${traits}" stroke="${ENCRE}" stroke-width="1.1" opacity=".75"/><path d="${grands}" stroke="${ENCRE}" stroke-width="2"/><rect x="${n1(-B)}" y="${n1(-B)}" width="${C}" height="${C}" fill="#5c8f7a"/><path d="M${n1(-B)},${n1(-B)}H${n1(B)}M${n1(-R)},${n1(-R)}H${n1(R)}" stroke="${VERT}" stroke-width="5" stroke-linecap="square"/></g>`;
  };
  // Les numéros, à l'intérieur : le premier et le dernier de chaque côté
  const nums = [[1, -R + 22, -R + 29], [PLAQUES, R - 26, -R + 29], [PLAQUES + 1, R - 13, -R + 64, 'end'], [2 * PLAQUES, R - 13, R - 42, 'end'], [2 * PLAQUES + 1, R - 28, R - 12], [3 * PLAQUES, -R + 34, R - 12], [3 * PLAQUES + 1, -R + 13, R - 42, 'start'], [4 * PLAQUES, -R + 13, -R + 64, 'start']];
  const vagues = Array.from({ length: 84 }, (_, i) => { const x = 14 + hash(i, 1) * 680, y = 104 + hash(i, 2) * 628; return `M${n1(x)},${n1(y)}q6,-7 12,0t12,0`; }).join('');
  const borne = (n, sx, sy) => { const x = sx * (B - C / 2), y = sy * (B - C / 2); return `<g transform="translate(${n1(x)} ${n1(y)})"><circle r="19" fill="${ENCRE}" stroke="${PAPIER}" stroke-width="3"/>${T(0, 9.5, String(n), { s: 27, c: '#8dffb0', w: 700 })}</g>`; };
  const marches = (x, y) => `<g transform="translate(${n1(x)} ${n1(y)})"><rect x="-13" y="-26" width="26" height="52" fill="${PAPIER}" stroke="${ENCRE}" stroke-width="2.4"/><path d="${Array.from({ length: 6 }, (_, i) => `M-13,${n1(-26 + (i + 1) * 7.4)}h26`).join('')}" stroke="${ENCRE}" stroke-width="1.8"/></g>`;
  const L = R + C + (C * -BORDS.coursive[0]) / 1; // la lisse jaune déborde de la coursive : 1,60 m, à l'échelle du plan
  const plus = NIVEAUX.pont - NIVEAUX.coursive, moins = NIVEAUX.coursive - NIVEAUX.inferieur;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plan de la coursive, le nord en haut : un anneau carré de ${4 * PLAQUES} plaques. Borne 1 au nord-ouest, borne 2 au nord-est, borne 3 au sud-est, borne 4 au sud-ouest. Rambardes vertes ; la lisse jaune du pont principal passe au-dessus.">
    <rect width="${W}" height="${H}" fill="${MER}"/><path d="${vagues}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
    <rect width="${W}" height="88" fill="${ENCRE}"/>${T(24, 58, 'LA COURSIVE', { s: 46, w: 700, a: 'start', c: PAPIER, l: 1 })}${T(W - 24, 37, `${4 * PLAQUES} plaques`, { s: 25, a: 'end', c: PAPIER, w: 500 })}${T(W - 24, 69, `à ${NIVEAUX.coursive} m au-dessus de la mer`, { s: 25, a: 'end', c: PAPIER, w: 500 })}
    <g transform="translate(${CX} ${CY})">
      <rect x="${n1(-R)}" y="${n1(-R)}" width="${n1(2 * R)}" height="${n1(2 * R)}" fill="#dbe5de"/><rect x="${n1(-L)}" y="${n1(-L)}" width="${n1(2 * L)}" height="${n1(2 * L)}" fill="none" stroke="#fff" stroke-width="9" opacity=".5"/><rect x="${n1(-L)}" y="${n1(-L)}" width="${n1(2 * L)}" height="${n1(2 * L)}" fill="none" stroke="${JAUNE}" stroke-width="5.5"/>
      ${[0, 1, 2, 3].map(cote).join('')}${nums.map(([n, x, y, a]) => T(x, y, String(n), { s: 26, a: a || 'middle', w: 700 })).join('')}
      ${marches(-L - 36, -R + 62)}${marches(L + 36, R - 62)}${borne(1, -1, -1)}${borne(2, 1, -1)}${borne(3, 1, 1)}${borne(4, -1, 1)}
      ${T(0, -L - 12, 'NORD', { s: 27, l: 3 })}${T(0, L + 33, 'SUD', { s: 27, l: 3 })}${T(L + 14, 8, 'EST', { s: 27, l: 3, r: 90 })}${T(-L - 14, 0, 'OUEST', { s: 27, l: 3, r: -90 })}
      ${T(-L - 36, -R + 117, 'Esc. A', { s: 24 })}${T(L + 36, R - 99, 'Esc. B', { s: 24 })}
      <g transform="translate(0 -86)"><circle r="46" fill="${PAPIER}" stroke="${ENCRE}" stroke-width="2.4"/><path d="M0,-38L11,0L0,-7L-11,0Z" fill="${ROUGE}"/><path d="M0,38L11,0L0,7L-11,0Z" fill="${ENCRE}"/></g>${T(0, -142, 'N', { s: 30, w: 700 })}
      <g fill="none" stroke-width="6" stroke-linecap="square"><path d="M-186,2h30" stroke="${VERT}"/><path d="M-186,42h30" stroke="${JAUNE}"/></g>${T(-143, 11, 'Rambardes vertes : la coursive', { s: 24, a: 'start', w: 500 })}${T(-143, 51, `Lisse jaune : le pont, ${plus} m plus haut`, { s: 24, a: 'start', w: 500 })}
      ${T(0, 94, `Pont inférieur : ${moins} m plus bas.`, { s: 24, w: 500 })}${T(0, 125, 'Entre les deux : rien.', { s: 24, w: 500 })}${T(0, 163, 'Tenez la rambarde.', { s: 29, w: 700, c: ROUGE })}
    </g>
    <path d="M172,116C188,122 184,150 ${n1(CX - B + 22)},${n1(CY - B - 14)}" fill="none" stroke="${ROUGE}" stroke-width="4" stroke-linecap="round"/>${T(26, 126, 'VOUS ÊTES ICI', { s: 26, a: 'start', c: ROUGE, w: 700, h: MER })}
    ${T(34, 162, '(moi aussi)', { f: 'Caveat, cursive', s: 33, w: 700, a: 'start', c: STYLO, r: -5, h: MER })}
    <rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="none" stroke="${ENCRE}" stroke-width="6"/>${[[16, 104], [W - 16, 104], [16, H - 16], [W - 16, H - 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#8d9a94" stroke="${ENCRE}" stroke-width="1.4"/>`).join('')}
  </svg>`;
}

export default { plan };
