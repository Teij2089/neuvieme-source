// Illustrations de l'épisode « Cent jours de nuit » (station Orsel). Vectorielles, sobres.
// Les scènes (cj_centrale, cj_carotheque v3, cj_atelier), le corps (cj_body) et la réalité augmentée (cj_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/cent-jours-de-nuit/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const person = (x, y, s = 1, c = '#333', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/>${extra}</g>`;
const flakes = (w, h, n = 60, seed = 7, c = '#fff') => range(n, (i) => `<circle cx="${(i * 97 + seed * 13) % w}" cy="${(i * 53 + seed * 31) % h}" r="${1.2 + (i % 3) * 0.7}" fill="${c}" opacity="${0.25 + (i % 4) * 0.15}"/>`);
const stars = (w, h, n = 70, seed = 3) => range(n, (i) => `<circle cx="${(i * 131 + seed * 17) % w}" cy="${(i * 71 + seed * 29) % h}" r="${0.8 + (i % 3) * 0.5}" fill="#fff" opacity="${0.4 + (i % 3) * 0.2}"/>`);
// Carotte de glace dans sa gouttière d'aluminium.
const core = (x, y, w, h = 30, label = '', fill = '#cfe6f2') => `${R(x - 6, y + h * 0.45, w + 12, h * 0.75, '#9aa4ab', 'rx="4"')}${R(x, y, w, h, fill, `rx="${h / 2}" stroke="#8fb4c8" stroke-width="2"`)}<path d="M${x + h / 2},${y + h * 0.28} H${x + w - h / 2}" stroke="#fff" stroke-width="3" opacity=".8"/>${label ? `${R(x + w * 0.3, y + h * 0.35, Math.min(92, w * 0.42), h * 0.55, '#fff', 'stroke="#99a"')}${T(x + w * 0.3 + Math.min(92, w * 0.42) / 2, y + h * 0.77, label, { anchor: 'middle', size: h * 0.4, weight: 700 })}` : ''}`;
const plier = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-6,-8 L-30,40 M6,-8 L30,40" stroke="#c22" stroke-width="12" stroke-linecap="round"/><path d="M-9,-6 L-3,-40 L0,-40 L0,-4 Z M9,-6 L3,-40 L0,-40 L0,-4 Z" fill="#aab" stroke="#556"/><circle r="7" fill="#778"/>${T(-24, 30, '4', { size: 12, fill: '#fff', weight: 700 })}</g>`;
const watch = (x, y, s = 1, txt = true) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-22, -92, 44, 60, '#222', 'rx="8"')}<path d="M-22,34 h44 v34 l-12,10 l-8,-8 l-10,12 l-14,-8 Z" fill="#222"/>${R(-60, -44, 120, 88, '#333', 'rx="18" stroke="#111" stroke-width="4"')}${R(-46, -32, 92, 64, '#b9c7a8', 'rx="6"')}${txt ? T(0, -2, '21:52', { anchor: 'middle', size: 30, weight: 700, font: 'Courier Prime, monospace' }) + T(0, 22, '−54 °C', { anchor: 'middle', size: 17, weight: 700, font: 'Courier Prime, monospace' }) : ''}</g>`;
const mast = (x, y, h, num, frost = true) => `${R(x - 7, y - h, 14, h, '#b5651d')}${frost ? R(x - 10, y - h - 4, 7, h, '#fff', 'opacity=".85" rx="3"') : ''}${R(x - 20, y - h - 4, 40, 28, '#f4f1ea', 'stroke="#333"')}${T(x, y - h + 17, num, { anchor: 'middle', size: 18, weight: 700 })}`;

// Plan de sécurité (pièce A04), 760 × 520.
function cj_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 11, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 11, sub, { anchor: 'middle', size: 9 }) : ''}`;
  return svg(760, 520, 'Plan de la station Orsel : étage, niveau principal, galeries sous la neige, fil de vie', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'STATION ORSEL — PLAN DE SÉCURITÉ', { size: 13, weight: 700 })}
    ${T(230, 50, 'ÉTAGE', { size: 11, weight: 700, fill: '#555' })}
    ${room(230, 58, 120, 62, 'BUREAU DU CHEF', 'satellite · 40 01', '#eef')}${room(356, 58, 100, 62, 'RADIO', '40 02', '#eef')}${room(462, 58, 130, 62, 'M. VASSELIN', 'bureau · 40 10', '#eef')}${room(598, 58, 142, 62, 'CHAMBRES', '', '#eef')}
    ${T(230, 146, 'NIVEAU PRINCIPAL', { size: 11, weight: 700, fill: '#555' })}
    ${room(230, 154, 90, 90, 'SAS', 'registre', '#f4f1ea')}${room(326, 154, 110, 42, 'INFIRMERIE', '40 04', '#f4f1ea')}${room(326, 202, 110, 42, 'CUISINE', '40 05', '#f4f1ea')}${room(442, 154, 150, 90, 'SALLE COMMUNE', '40 03', '#f6f3ea')}${room(598, 154, 142, 90, 'LABORATOIRE', 'glaciologie · 40 06', '#efe6d2')}
    <path d="M690,244 v46" stroke="#a11" stroke-width="6" stroke-dasharray="6 4"/>${T(682, 272, 'escalier des galeries', { anchor: 'end', size: 9, fill: '#a11' })}
    <path d="M0,282 H640" stroke="#7aa7c0" stroke-width="2" stroke-dasharray="8 6"/>${T(230, 276, 'surface de la neige', { size: 9, fill: '#38708c' })}
    ${T(230, 306, 'GALERIES SOUS LA NEIGE', { size: 11, weight: 700, fill: '#555' })}
    ${room(230, 314, 110, 76, 'GARAGE', 'atelier · 40 08', '#e6e6e6')}${room(346, 314, 110, 76, 'CENTRALE', '40 07', '#e6e6e6')}${room(520, 314, 220, 76, 'CAROTHÈQUE', '−54 °C', '#dbeaf2')}${R(346, 394, 394, 20, '#eee', 'stroke="#222"')}${T(543, 408, 'galerie', { anchor: 'middle', size: 9 })}
    <path d="M740,330 l14,-40" stroke="#222" stroke-width="8"/>${T(752, 282, 'rampe', { anchor: 'end', size: 9, weight: 700 })}
    ${range(8, (i) => `<circle cx="${196 - i * 24}" cy="${190 + (i % 2) * 5}" r="3" fill="#b5651d"/>`)}<path d="M230,192 H28" stroke="#b5651d" stroke-width="1.5"/>${T(28, 180, 'mât n° 8', { size: 9, weight: 700 })}${T(12, 216, '→ vers l’abri Zéphyr', { size: 9 })}${T(120, 170, 'FIL DE VIE', { anchor: 'middle', size: 10, weight: 700, fill: '#7a3f0c' })}
    ${T(20, 440, 'Dehors, on ne se détache jamais du fil de vie. On écrit toujours sa sortie au registre. On ne part jamais sans lampe.', { size: 10.5 })}
    ${T(20, 460, 'La carothèque a deux portes : la galerie, et la rampe des traîneaux.', { size: 10.5 })}
    <path d="M30,490 h60 M30,484 v12 M90,484 v12" stroke="#222"/>${T(98, 494, 'plan sans échelle', { size: 9 })}`);
}

// Carte (écran Carte), 1000 × 680 : la station en coupe, dans la nuit polaire.
function cj_carte() {
  return svg(1000, 680, 'Coupe de la station Orsel dans la nuit polaire : étage, niveau principal, galeries sous la neige', `
    ${R(0, 0, 1000, 680, '#12202e')}${stars(1000, 400, 110)}
    <path d="M0,130 Q250,20 500,110 T1000,70" stroke="#5fd0b0" stroke-width="26" fill="none" opacity=".25"/><path d="M0,170 Q300,70 560,150 T1000,120" stroke="#7fe0c8" stroke-width="12" fill="none" opacity=".25"/>
    <path d="M0,420 Q250,405 500,418 T1000,412 L1000,680 L0,680 Z" fill="#c9dae6"/><path d="M0,420 Q250,405 500,418 T1000,412" stroke="#fff" stroke-width="6" fill="none"/>
    ${R(220, 130, 480, 120, '#a43e2c', 'rx="14" stroke="#5e2116" stroke-width="4"')}${R(120, 256, 690, 126, '#c4553d', 'rx="14" stroke="#5e2116" stroke-width="4"')}
    ${range(7, (i) => R(160 + i * 95, 382, 12, 36, '#5b6670'))}
    ${range(5, (i) => R(262 + i * 88, 150, 30, 18, '#f9d98a', 'rx="4"'))}${range(8, (i) => R(150 + i * 82, 272, 30, 18, '#f9d98a', 'rx="4"'))}
    ${T(460, 122, 'STATION ORSEL — 3 230 m', { anchor: 'middle', size: 15, weight: 700, fill: '#e6eef4' })}
    ${R(150, 466, 680, 130, '#8fa9b9', 'rx="20" stroke="#6b8596" stroke-width="4"')}${T(490, 622, 'GALERIES SOUS LA NEIGE', { anchor: 'middle', size: 13, weight: 700, fill: '#41596a' })}
    <path d="M740,382 V470" stroke="#5b6670" stroke-width="14"/><path d="M828,520 L920,414" stroke="#8fa9b9" stroke-width="26"/>${T(880, 500, 'rampe', { size: 12, fill: '#41596a' })}
    <path d="M120,340 Q90,300 40,240" stroke="#e08a3c" stroke-width="3" fill="none"/>${range(4, (i) => R(98 - i * 20, 300 - i * 24, 5, 34, '#e08a3c'))}
    <path d="M850,212 a40,40 0 0 1 80,0 Z" fill="#dfe6ea" stroke="#6b7a88" stroke-width="3"/>${R(850, 212, 80, 40, '#b9c3cc', 'stroke="#6b7a88"')}
    <path d="M50,540 L90,440 L130,540 Z" fill="#e8b04a" stroke="#8a6420" stroke-width="3"/>`);
}

// Le fil de vie (planche A03) : v1 mât et mousqueton, v2 traces de patins, 640 × 400.
function cj_fil(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo de deux traces parallèles et lisses dans la neige, devant le mât n° 8', `
    ${R(0, 0, 640, 400, '#0c131b')}<ellipse cx="320" cy="270" rx="330" ry="170" fill="#8fa0ad"/><ellipse cx="320" cy="280" rx="230" ry="110" fill="#c8d4dc"/>${flakes(640, 400, 120, 5)}
    <path d="M230,400 Q270,280 330,200" stroke="#eef5f9" stroke-width="16" fill="none"/><path d="M390,400 Q400,290 420,205" stroke="#eef5f9" stroke-width="13" fill="none"/><path d="M236,400 Q276,280 334,202 M396,400 Q406,290 424,207" stroke="#7f93a1" stroke-width="3" fill="none"/>
    <path d="M250,350 H388" stroke="#ffd400" stroke-width="2"/><path d="M250,343 v14 M388,343 v14" stroke="#ffd400" stroke-width="2"/>${T(320, 342, '60 cm', { anchor: 'middle', size: 15, weight: 700, fill: '#5a4a00' })}
    ${mast(560, 250, 190, '8')}`);
  return svg(640, 400, 'Photo du mât n° 8 couvert de givre, avec un mousqueton de métal nu, sans givre', `
    ${R(0, 0, 640, 400, '#0c131b')}<ellipse cx="300" cy="220" rx="300" ry="200" fill="#5d6f7c"/>${flakes(640, 400, 150, 9)}${R(0, 340, 640, 60, '#dfe8ee')}
    ${mast(230, 350, 300, '8')}<path d="M230,120 Q420,150 640,110" stroke="#e9f2f7" stroke-width="16" fill="none"/><path d="M230,120 Q420,150 640,110" stroke="#c08a4a" stroke-width="4" fill="none"/>
    <path d="M232,130 Q250,230 300,250" stroke="#e9f2f7" stroke-width="14" fill="none"/><path d="M232,130 Q250,230 300,250" stroke="#c08a4a" stroke-width="4" fill="none"/>
    <g transform="translate(322 262) rotate(28)"><rect x="-16" y="-34" width="32" height="68" rx="16" fill="none" stroke="#e8b400" stroke-width="8"/><path d="M16,-12 L2,16" stroke="#fff3b0" stroke-width="6"/></g>
    ${T(372, 270, 'métal nu', { size: 18, fill: '#ffe27a', weight: 700 })}${T(300, 60, 'givre : 1 cm', { size: 16, fill: '#fff' })}`);
}

function cj_montre() {
  return svg(640, 400, 'Photo de la montre de la victime : écran figé sur 21:52 et moins 54 degrés, bracelet cassé', `
    ${R(0, 0, 640, 400, '#8193a0')}${flakes(640, 400, 160, 4)}${R(40, 330, 560, 40, '#e8eef2', 'rx="6"')}${range(28, (i) => `<path d="M${60 + i * 19},330 v${i % 5 ? 10 : 20}" stroke="#333"/>`)}
    ${watch(320, 190, 1.7)}${T(24, 40, 'photographiée dehors, 0 h 50', { size: 15, fill: '#fff', weight: 700 })}`);
}

// Carothèque : v1 les étagères, v2 la porte de la rampe (planche B09, 640 × 400), v3 pour la lampe (1000 × 640).
function cj_carotheque(p = {}) {
  const v = p.v || 1;
  if (v === 1) return svg(640, 400, 'Photo des étagères de la carothèque, chargées de carottes de glace étiquetées OR-7', `
    ${R(0, 0, 640, 400, '#2a3c4a')}${range(4, (r) => `${R(20, 86 + r * 86, 600, 8, '#6b7a86')}${range(3, (i) => core(34 + i * 198, 46 + r * 86, 176, 30, 'OR-7'))}`)}
    ${R(0, 0, 640, 400, '#000', 'opacity=".25"')}${T(320, 24, 'éclairage coupé : photo au flash', { anchor: 'middle', size: 13, fill: '#dfe8ee' })}`);
  if (v === 2) return svg(640, 400, 'Photo de la porte de la rampe : deux rayures parallèles sur le sol gelé', `
    ${R(0, 0, 640, 400, '#33485a')}${R(190, 30, 260, 230, '#7c8a94', 'stroke="#22303b" stroke-width="8"')}${R(206, 46, 228, 198, '#93a1ab')}${T(320, 130, 'RAMPE', { anchor: 'middle', size: 26, weight: 700, fill: '#22303b' })}${T(320, 156, 'traîneaux seulement', { anchor: 'middle', size: 14, fill: '#22303b' })}${R(410, 140, 14, 44, '#d8dde0')}
    <path d="M0,260 H640 V400 H0 Z" fill="#a9bdc9"/><path d="M270,262 L190,400 M370,262 L430,400" stroke="#e9f3f9" stroke-width="10"/><path d="M274,262 L196,400 M366,262 L425,400" stroke="#6f8696" stroke-width="3"/>
    <path d="M236,330 H396" stroke="#c22" stroke-width="2"/>${T(316, 322, '60 cm', { anchor: 'middle', size: 15, weight: 700, fill: '#8a1010' })}`);
  const bub = (x, y, w) => range(14, (i) => `<circle cx="${x + 14 + (i * 37) % (w - 28)}" cy="${y + 10 + (i * 11) % 20}" r="${1.5 + (i % 3)}" fill="#fff" opacity=".9"/>`);
  return svg(1000, 640, 'La carothèque dans le noir : étagères de carottes de glace, thermomètre, loquet, porte de la rampe', `
    ${R(0, 0, 1000, 640, '#5b7486')}${R(0, 540, 1000, 100, '#a9bdc9')}
    ${range(3, (r) => `${R(190, 244 + r * 132, 640, 10, '#76858f')}`)}${R(190, 160, 12, 380, '#66757f')}${R(820, 160, 12, 380, '#66757f')}
    ${core(214, 196, 180, 40)}${R(204, 186, 92, 26, '#fdfdfd', 'stroke="#7a8c98"')}${T(250, 204, 'OR-7 · 812', { anchor: 'middle', size: 13, weight: 700 })}${R(288, 200, 16, 14, '#d9caa0')}${core(420, 196, 180, 40, 'OR-7')}${core(626, 196, 180, 40, 'OR-7')}
    ${core(214, 328, 180, 40, 'OR-7')}${core(420, 328, 180, 40, 'OR-7')}${core(626, 328, 120, 40)}
    ${R(746, 312, 28, 36, '#c9d0d4', 'stroke="#55626b" stroke-width="2" rx="4"')}<path d="M750,322 q6,6 2,12 M758,320 q4,8 -1,14 M766,322 q5,5 1,12" stroke="#e3b7a0" stroke-width="4" fill="none"/><path d="M766,336 q10,10 6,22" stroke="#fff" stroke-width="1.6" fill="none"/>
    <g transform="rotate(-5 420 470)">${core(340, 452, 190, 40, '', '#d6e8ef')}${bub(340, 452, 190)}<path d="M400,456 q26,-6 34,8 q2,20 -18,24 q-22,0 -22,-14 Z" fill="#6d1f1a" opacity=".85"/>${R(446, 466, 60, 20, '#fff', 'stroke="#99a"')}${T(476, 481, '815', { anchor: 'middle', size: 14, weight: 700 })}</g>${core(600, 460, 180, 40, 'OR-7')}
    <circle cx="130" cy="120" r="44" fill="#f2f5f7" stroke="#333" stroke-width="5"/><path d="M130,120 L106,142" stroke="#c22" stroke-width="5"/>${T(130, 108, '−54', { anchor: 'middle', size: 18, weight: 700 })}
    <path d="M470,560 Q600,580 960,600 L960,622 Q600,612 462,590 Z" fill="#dcebf3"/>
    ${R(890, 300, 100, 250, '#7c8a94', 'stroke="#22303b" stroke-width="6"')}${T(940, 420, 'RAMPE', { anchor: 'middle', size: 18, weight: 700, fill: '#22303b' })}`);
}

// Fouille de la chambre (C05) : v1 le sous-gant déchiré, v2 la planche d'étiquettes, 640 × 400.
function cj_gant(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo d’une planche d’étiquettes OR-7 : neuf étiquettes manquent', `
    ${R(0, 0, 640, 400, '#7a5d3f')}${R(110, 30, 420, 340, '#f4f1ea', 'transform="rotate(-2 320 200)" stroke="#bbb"')}${range(24, (i) => { const x = 134 + (i % 4) * 96, y = 46 + Math.floor(i / 4) * 52; return i < 9 ? R(x, y, 84, 40, '#ddd6c6', 'rx="4" stroke="#b8ae98" stroke-dasharray="4 3"') : `${R(x, y, 84, 40, '#fff', 'rx="4" stroke="#668"')}${T(x + 42, y + 26, 'OR-7', { anchor: 'middle', size: 16, weight: 700 })}`; })}`);
  const tip = (x, y, w, h, torn) => torn ? `<path d="M${x},${y + h} V${y + 26} l${w * 0.2},-9 l${w * 0.2},10 l${w * 0.2},-12 l${w * 0.2},11 l${w * 0.2},-7 V${y + h} Z" fill="#f3efe6" stroke="#b8ae9c" stroke-width="3"/>` : `<path d="M${x},${y + h} V${y + w / 2} a${w / 2},${w / 2} 0 0 1 ${w},0 V${y + h} Z" fill="#f3efe6" stroke="#b8ae9c" stroke-width="3"/>`;
  return svg(640, 400, 'Photo d’un sous-gant de soie blanche : le bout de trois doigts est arraché', `
    ${R(0, 0, 640, 400, '#4b545c')}<ellipse cx="320" cy="350" rx="260" ry="60" fill="#3a4249"/>
    ${tip(228, 70, 40, 150, true)}${tip(276, 44, 42, 170, true)}${tip(326, 60, 40, 160, true)}${tip(374, 104, 34, 120, false)}
    <path d="M226,200 H410 V330 Q410,360 380,362 H262 Q230,360 228,330 L176,250 q-10,-26 16,-30 q14,0 34,30 Z" fill="#f3efe6" stroke="#b8ae9c" stroke-width="3"/><path d="M240,340 H400" stroke="#cfc6b4" stroke-width="6"/>
    ${T(440, 90, 'trois bouts de doigts', { size: 17, fill: '#ffd27a', weight: 700 })}${T(440, 112, 'arrachés', { size: 17, fill: '#ffd27a', weight: 700 })}`);
}

// La centrale (scène à zoomer), 1000 × 640.
function cj_centrale() {
  return svg(1000, 640, 'La centrale électrique : groupes, armoire et bouton d’arrêt de l’alarme, interphone mural, ardoise des rondes, parka', `
    ${R(0, 0, 1000, 640, '#4a545c')}${R(0, 520, 1000, 120, '#363e44')}
    ${R(70, 90, 200, 160, '#26332c', 'stroke="#8a6a44" stroke-width="8"')}${T(170, 118, 'RONDES', { anchor: 'middle', size: 16, fill: '#eee', weight: 700 })}${range(6, (i) => `${T(90 + (i % 2) * 90, 146 + Math.floor(i / 2) * 32, ['20 h 30', '21 h', '21 h 30', '22 h', '22 h 30', '23 h'][i], { size: 13, fill: '#dfe' })}${T(150 + (i % 2) * 90, 146 + Math.floor(i / 2) * 32, '×', { size: 18, fill: '#fff', weight: 700 })}`)}
    ${R(110, 330, 400, 190, '#4f8a6a', 'stroke="#234534" stroke-width="6" rx="12"')}${R(140, 356, 150, 80, '#22332b', 'rx="6"')}${range(8, (i) => R(312 + i * 22, 362, 12, 130, '#3c6d53'))}${T(300, 506, 'GROUPE N° 1', { anchor: 'middle', size: 16, weight: 700, fill: '#dfeee6' })}
    ${R(560, 140, 160, 320, '#bfc6cb', 'stroke="#667" stroke-width="4"')}${T(640, 206, 'ALARME', { anchor: 'middle', size: 16, weight: 700 })}<circle cx="640" cy="250" r="22" fill="#d22" stroke="#811" stroke-width="4"/><path d="M618,140 a22,26 0 0 1 44,0 Z" fill="#e8a33a" stroke="#7a5316" stroke-width="3"/>${range(4, (i) => R(582, 310 + i * 34, 116, 20, '#99a3aa'))}
    ${R(800, 230, 60, 110, '#222', 'rx="8"')}${R(810, 244, 18, 74, '#444', 'rx="8"')}${range(6, (i) => `<circle cx="${840 + (i % 2) * 11}" cy="${262 + Math.floor(i / 2) * 14}" r="3" fill="#9ab"/>`)}<path d="M820,318 q-10,34 14,40" stroke="#111" stroke-width="4" fill="none"/>${T(830, 224, '40 07', { anchor: 'middle', size: 14, fill: '#eee', weight: 700 })}
    <circle cx="900" cy="404" r="6" fill="#ddd"/><path d="M866,420 Q900,396 934,420 L944,540 H856 Z" fill="#c4553d" stroke="#5e2116" stroke-width="3"/><path d="M876,418 Q900,440 924,418" stroke="#f3f7fa" stroke-width="10" fill="none"/>${R(890, 462, 22, 14, '#fff')}${T(901, 473, 'D. C.', { anchor: 'middle', size: 8, weight: 700 })}`);
}

// Le garage-atelier (fouille minutée), 1000 × 640.
function cj_atelier() {
  return svg(1000, 640, 'Le garage-atelier : traîneau, armoire à outils, ordinateur et radio portative, hublot givré, photo aimantée', `
    ${R(0, 0, 1000, 640, '#565b5f')}${R(0, 510, 1000, 130, '#3d4245')}
    <path d="M100,480 H420 M120,500 q-40,0 -46,-34" stroke="#c9d2d8" stroke-width="10" fill="none"/>${R(110, 420, 300, 26, '#a9743c', 'stroke="#5a3a18" stroke-width="3"')}${range(4, (i) => R(140 + i * 80, 446, 8, 34, '#7b858c'))}<path d="M250,416 v36 M330,416 v36" stroke="#2b2b2b" stroke-width="12"/><path d="M246,424 h9 v14 h-9 Z" fill="#7a2a1c"/>${T(150, 412, 'N° 2', { size: 15, weight: 700, fill: '#eee' })}
    ${R(390, 100, 60, 56, '#f4f1ea', 'stroke="#999"')}${range(4, (i) => person(402 + i * 12, 148, 0.24, ['#246', '#a43', '#363', '#555'][i]))}<circle cx="420" cy="104" r="4" fill="#d22"/>
    ${R(470, 90, 200, 230, '#7d868c', 'stroke="#33393d" stroke-width="5"')}${range(3, (r) => R(484, 160 + r * 66, 172, 6, '#5c656b'))}${plier(610, 130, 0.42)}${plier(640, 130, 0.42)}${R(505, 196, 30, 50, '#fff', 'opacity=".12" stroke="#fff" stroke-dasharray="4 3"')}${T(520, 262, 'n° 4', { anchor: 'middle', size: 12, fill: '#fff' })}${range(5, (i) => R(560 + i * 18, 182, 8, 40, '#c9ced2'))}<circle cx="480" cy="220" r="5" fill="#ffd400"/>
    ${R(600, 410, 340, 18, '#8a6a44')}${R(620, 428, 12, 90, '#5a4430')}${R(910, 428, 12, 90, '#5a4430')}${R(760, 320, 120, 80, '#1b2226', 'stroke="#0b0e10" stroke-width="5" rx="4"')}${R(770, 330, 100, 60, '#3f6b7a')}${R(808, 400, 24, 10, '#1b2226')}
    ${R(688, 374, 26, 36, '#222', 'rx="4"')}<path d="M708,374 v-32" stroke="#222" stroke-width="4"/>${R(692, 380, 18, 9, '#8fd08a')}${T(701, 388, 'C6', { anchor: 'middle', size: 8, weight: 700 })}
    <circle cx="880" cy="160" r="54" fill="#dfeaf0" stroke="#33393d" stroke-width="10"/>${range(10, (i) => `<path d="M880,160 L${880 + Math.cos(i * 0.63) * 46},${160 + Math.sin(i * 0.63) * 46}" stroke="#fff" stroke-width="4"/>`)}`);
}

// Examen du corps en appel vidéo, 1000 × 640.
function cj_body() {
  return svg(1000, 640, 'Appel vidéo : la tente froide, le corps sous un drap', `
    ${R(0, 0, 1000, 640, '#22303a')}<path d="M0,0 L500,60 L1000,0 V180 L500,110 L0,180 Z" fill="#a9792f"/><path d="M500,60 V110" stroke="#6d4c1a" stroke-width="6"/>${flakes(1000, 200, 40, 3)}${R(90, 220, 860, 220, '#8a979b', 'stroke="#56656a" stroke-width="4" rx="18"')}
    <circle cx="170" cy="315" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/><path d="M140,340 Q170,384 204,338 Q190,366 170,366 Q150,364 140,340 Z" fill="#8d8d8d"/><path d="M126,296 Q170,246 214,296 Q170,272 126,296 Z" fill="#777"/>
    <path d="M230,262 C 340,240 480,240 600,256 L600,382 C 480,396 340,396 230,378 Z" fill="#c4553d" stroke="#5e2116" stroke-width="3"/><path d="M250,318 L600,322" stroke="#5e2116" stroke-width="4"/>${R(440, 292, 70, 40, '#a8432e', 'stroke="#5e2116" stroke-width="2" rx="4"')}
    <path d="M600,262 C 700,250 780,262 830,280 L830,362 C 780,380 700,386 600,378 Z" fill="#e8ecec" stroke="#8a989c" stroke-width="3"/>
    <path d="M640,300 Q690,304 718,328" stroke="#c4553d" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M712,322 q22,-4 28,10 q-8,16 -26,10 Z" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="2"/>
    ${R(826, 284, 60, 36, '#2a2a2a', 'rx="12"')}${R(826, 330, 60, 36, '#2a2a2a', 'rx="12"')}
    ${R(20, 20, 330, 34, '#000', 'opacity=".6" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'Satellite · Dr Rochebrune · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#2e5a6a', '<circle cx="0" cy="-92" r="14" fill="#9a6f52"/>')}`);
}

// Réalité augmentée du mât n° 8 : panorama 3000 × 1000 ; « now » (effacé par le vent) et « then » (panorama de 0 h 40).
function cj_ar(p = {}) {
  if (p.t === 'then') {
    const g = (s) => `<g fill="none" stroke="#5ff2e0" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Panorama de la nuit superposé à la neige : mousqueton, pince, traces de patins, corps', `
      ${R(0, 0, 3000, 1000, '#03241f', 'opacity=".45"')}${flakes(3000, 1000, 220, 11, '#bff')}
      <circle cx="580" cy="440" r="16" fill="#fff"/>${g('<circle cx="580" cy="440" r="46" stroke-dasharray="10 8"/>')}${T(580, 540, 'givre partout', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      <path d="M620,430 Q800,470 900,420" stroke="#fff" stroke-width="14" fill="none"/><path d="M900,330 Q920,430 972,440" stroke="#fff" stroke-width="12" fill="none"/>
      <g transform="translate(985 465) rotate(24)"><rect x="-14" y="-32" width="28" height="64" rx="14" fill="none" stroke="#ffc800" stroke-width="9"/></g>${g('<circle cx="980" cy="460" r="58" stroke-dasharray="10 8"/>')}
      ${plier(1320, 590, 1.1, 78)}${g('<ellipse cx="1320" cy="585" rx="86" ry="46" stroke-dasharray="10 8"/>')}
      <path d="M1600,820 Q1660,660 1740,560 M1720,840 Q1750,680 1800,565" stroke="#d9fff9" stroke-width="14" fill="none"/>${g('<path d="M1580,830 Q1640,660 1726,552 M1740,850 Q1772,680 1816,566" stroke-dasharray="12 10"/>')}${T(1700, 520, '60 cm', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      <circle cx="1945" cy="560" r="26" fill="#cbb6a4"/><path d="M1975,532 H2120 L2230,545 V585 L2120,598 H1975 Z" fill="#c4553d" stroke="#5ff2e0" stroke-width="4"/>${R(2222, 540, 34, 20, '#222', 'rx="8"')}${R(2222, 570, 34, 20, '#222', 'rx="8"')}${watch(2060, 556, 0.42, false)}
      ${R(2360, 360, 130, 110, '#5d6f7c', 'opacity=".5"')}${T(2425, 505, 'aucune lumière', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      ${T(1500, 120, 'PANORAMA — 22/06/2027 — 00:40', { anchor: 'middle', size: 40, fill: '#5ff2e0', weight: 700 })}`);
  }
  return svg(3000, 1000, 'Le mât n° 8 aujourd’hui : la neige lissée par le vent', `
    ${R(0, 0, 3000, 1000, '#0d1822')}${stars(3000, 420, 240)}<path d="M0,260 Q700,120 1500,240 T3000,180" stroke="#5fd0b0" stroke-width="60" fill="none" opacity=".22"/>
    <path d="M0,640 Q700,600 1500,640 T3000,620 V1000 H0 Z" fill="#8ea3b2"/><path d="M0,740 Q800,700 1600,745 T3000,720 V1000 H0 Z" fill="#b4c6d2"/>${range(9, (i) => `<path d="M${120 + i * 330},${800 + (i % 3) * 50} q90,-22 190,0" stroke="#dbe7ee" stroke-width="8" fill="none"/>`)}
    ${mast(560, 700, 330, '7', false)}${mast(900, 720, 400, '8', false)}<path d="M0,420 Q280,470 560,410 Q730,470 900,360 Q1300,470 1800,440 T3000,450" stroke="#c08a4a" stroke-width="7" fill="none"/>
    ${range(5, (i) => R(2360 + i * 28, 420, 12, 8, '#f9d98a'))}
    ${T(1500, 120, 'AUJOURD’HUI — 22/06/2027', { anchor: 'middle', size: 40, fill: '#e6e6e6', weight: 700 })}`);
}

// Images du film final, 800 × 450.
function cj_frame(p = {}) {
  const k = p.k || 'coup';
  const bg = (c) => R(0, 0, 800, 450, c);
  const cave = `${bg('#223544')}${range(3, (r) => `${R(0, 120 + r * 90, 800, 6, '#5d6f7c')}${range(4, (i) => core(20 + i * 200, 86 + r * 90, 170, 28))}`)}${R(0, 360, 800, 90, '#8ea3b2')}`;
  const night = `${bg('#0a1118')}${flakes(800, 450, 160, 6)}<path d="M0,370 Q400,350 800,372 V450 H0 Z" fill="#8295a3"/>`;
  const S = {
    fonte: () => `${bg('#35505f')}${range(4, (i) => core(40 + i * 190, 130 + (i % 2) * 14, 160, 28))}${range(16, (i) => `<path d="M${60 + i * 46},${180 + (i % 3) * 20} q5,12 0,18 q-6,-6 0,-18" fill="#bfe6f7"/>`)}<ellipse cx="400" cy="380" rx="330" ry="40" fill="#7fc0da" opacity=".8"/>${T(400, 70, '+3 °C', { anchor: 'middle', size: 40, fill: '#ffb27a', weight: 700 })}`,
    etiquettes: () => `${bg('#223544')}${core(120, 170, 560, 110)}${R(280, 196, 240, 60, '#fff', 'stroke="#99a" stroke-width="3" transform="rotate(-2 400 226)"')}${T(400, 238, 'OR-7 · 820', { anchor: 'middle', size: 30, weight: 700 })}<path d="M560,450 Q520,330 470,262 q-6,-22 14,-24 q30,24 110,130 Z" fill="#d8b79c" stroke="#6b5a4c" stroke-width="3"/>`,
    attente: () => `${cave}${core(200, 300, 180, 30, '815')}${core(420, 300, 180, 30, '402')}${person(400, 420, 1.3, '#1d2a33')}<circle cx="400" cy="300" r="70" fill="#fff8e0" opacity=".16"/>`,
    coup: () => `${cave}${person(320, 420, 1.35, '#1d2a33')}${person(480, 420, 1.35, '#0f161b')}<g transform="rotate(-24 430 250)">${core(360, 236, 170, 30)}</g>${watch(610, 400, 0.4, false)}`,
    loquet: () => `${bg('#223544')}${core(60, 180, 520, 70)}${R(590, 160, 70, 110, '#c9d0d4', 'rx="8" stroke="#55626b" stroke-width="5"')}<path d="M800,320 Q720,260 664,226 M800,350 Q730,290 660,246 M800,380 Q730,320 662,262" stroke="#e3c1a8" stroke-width="20" stroke-linecap="round"/>${T(300, 380, '−54 °C', { anchor: 'middle', size: 44, fill: '#bfe6f7', weight: 700 })}`,
    appel: () => `${bg('#2b2f33')}${R(300, 90, 200, 260, '#191c1f', 'rx="16" stroke="#555" stroke-width="4"')}${T(400, 190, '40 06 → 40 07', { anchor: 'middle', size: 21, fill: '#9fe', weight: 700 })}${T(400, 230, '0:45', { anchor: 'middle', size: 20, fill: '#9fe' })}${person(640, 420, 1.3, '#0f161b')}`,
    salle: () => `${bg('#141014')}${R(180, 50, 440, 200, '#c9d2dc', 'opacity=".85"')}${T(400, 160, 'LE FILM', { anchor: 'middle', size: 30, fill: '#556' })}${range(5, (i) => person(160 + i * 110, 450, 1.05, '#000'))}${person(720, 450, 1.05, '#3a1c18')}${range(9, (i) => `<circle cx="${40 + i * 90}" cy="${20 + (i % 2) * 10}" r="6" fill="${['#d44', '#fd8', '#5c9'][i % 3]}"/>`)}`,
    rampe: () => `${night}<path d="M0,450 V210 L170,190 V450 Z" fill="#7c8a94"/>${R(40, 230, 100, 190, '#fff8e0', 'opacity=".25"')}${person(560, 390, 1.1, '#000')}<path d="M540,340 L420,380" stroke="#c9a56a" stroke-width="4"/>${R(270, 376, 160, 12, '#a9743c')}<path d="M260,398 H440" stroke="#dfe8ee" stroke-width="6"/><path d="M285,376 q60,-36 130,0 Z" fill="#c4553d"/>`,
    mat: () => `${night}${mast(300, 390, 260, '8')}<path d="M0,170 Q160,200 300,150" stroke="#fff" stroke-width="8" fill="none"/><path d="M300,150 Q312,270 350,360" stroke="#fff" stroke-width="7" fill="none"/>${plier(360, 402, 0.7, 80)}${person(480, 400, 1.2, '#000')}<path d="M600,404 q70,-34 150,0 Z" fill="#c4553d"/>`,
    registre: () => `${bg('#3a332a')}${R(150, 60, 500, 330, '#f4f1ea', 'rx="6"')}${range(6, (i) => `<path d="M170,${120 + i * 44} H630" stroke="#b9c3cc"/>`)}${T(190, 110, 'SORTIES', { size: 18, weight: 700 })}${T(190, 330, '21/06   22:20   A. Vasselin   Zéphyr', { size: 22, font: 'Caveat, cursive', fill: '#124' })}<path d="M640,430 L590,336" stroke="#e8b400" stroke-width="12"/>`,
    radio: () => `${bg('#22282c')}${R(140, 110, 280, 190, '#101517', 'rx="8" stroke="#000" stroke-width="6"')}<path d="M170,205 ${range(24, (i) => `L${172 + i * 10},${205 + (i % 2 ? -1 : 1) * (8 + (i * 13) % 44)} `)}" stroke="#5fd0b0" stroke-width="4" fill="none"/>${R(500, 170, 80, 150, '#191c1f', 'rx="10"')}<path d="M564,170 v-80" stroke="#191c1f" stroke-width="8"/>${R(512, 186, 56, 26, '#8fd08a')}${T(540, 206, 'C 6', { anchor: 'middle', size: 18, weight: 700 })}${R(100, 330, 600, 16, '#8a6a44')}`,
    fin: () => `${bg('#0a1118')}${stars(800, 300, 120)}<path d="M0,120 Q200,40 420,110 T800,70" stroke="#5fd0b0" stroke-width="30" fill="none" opacity=".35"/><path d="M0,340 Q400,320 800,342 V450 H0 Z" fill="#6f8494"/>${R(250, 250, 300, 70, '#c4553d', 'rx="12"')}${range(5, (i) => R(276 + i * 54, 270, 26, 18, '#f9d98a', 'rx="3"'))}${range(4, (i) => R(280 + i * 76, 320, 8, 24, '#4a5660'))}`
  };
  return svg(800, 450, 'Reconstitution', (S[k] || S.coup)());
}

export const ORSEL = { cj_plan, cj_carte, cj_fil, cj_montre, cj_carotheque, cj_gant, cj_centrale, cj_atelier, cj_body, cj_ar, cj_frame };
