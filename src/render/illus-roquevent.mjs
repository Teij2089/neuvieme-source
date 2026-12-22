// Illustrations de l'épisode « La cloche a menti » (monastère de Roquevent). Vectorielles, sobres.
// Les scènes (rv_horloge, rv_treuil v3, rv_galerie), le corps (rv_body) et la réalité augmentée (rv_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/la-cloche-a-menti/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const C = (x, y, r, fill, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${o}/>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Silhouette en habit de moine.
const monk = (x, y, s = 1, c = '#3a2c22') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16,-84 Q-16,-112 0,-112 Q16,-112 16,-84 L24,-66 L32,40 H-32 L-24,-66 Z" fill="${c}"/></g>`;
const lay = (x, y, s = 1, c = '#333') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/></g>`;
// Corps couché, tête à gauche.
const lying = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-96" cy="-14" r="16" fill="#cbb6a4" stroke="#5b4a3c" stroke-width="2"/><path d="M-110,-20 a16,16 0 0 1 26,-6 Z" fill="#eee"/><path d="M-82,-26 Q-60,-40 0,-32 L84,-18 V2 H-82 Z" fill="#5a4230" stroke="#33251a" stroke-width="2"/><path d="M-82,-26 q-14,10 -4,26" fill="none" stroke="#33251a" stroke-width="5"/>${R(82, -16, 22, 8, '#8a6a44', 'rx="3"')}${R(82, -4, 22, 8, '#8a6a44', 'rx="3"')}<circle cx="-62" cy="-22" r="6" fill="#2f74c8"/></g>`;
// Cadran : heures et minutes données.
const dial = (x, y, r, h, m, face = '#fdf3cf', ink = '#2a2118') => { const am = m * 6, ah = (h % 12) * 30 + m / 2; const p = (a, l) => `${(x + Math.sin(a * Math.PI / 180) * l).toFixed(1)},${(y - Math.cos(a * Math.PI / 180) * l).toFixed(1)}`;
  return `${C(x, y, r, face, `stroke="${ink}" stroke-width="${(r * 0.09).toFixed(1)}"`)}${range(12, (i) => `<path d="M${p(i * 30, r * 0.74)} L${p(i * 30, r * 0.9)}" stroke="${ink}" stroke-width="${(i % 3 ? r * 0.035 : r * 0.08).toFixed(1)}"/>`)}<path d="M${x},${y} L${p(ah, r * 0.48)}" stroke="${ink}" stroke-width="${(r * 0.1).toFixed(1)}" stroke-linecap="round"/><path d="M${x},${y} L${p(am, r * 0.72)}" stroke="${ink}" stroke-width="${(r * 0.06).toFixed(1)}" stroke-linecap="round"/>${C(x, y, r * 0.07, ink)}`; };
const bell = (x, y, s = 1, c = '#b98a3a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-60 V-46 M-44,30 Q-32,18 -32,-10 Q-32,-46 0,-46 Q32,-46 32,-10 Q32,18 44,30 Z" fill="${c}" stroke="#5d4214" stroke-width="5" stroke-linejoin="round"/>${C(0, 38, 9, '#5d4214')}</g>`;
const lozenges = (x, y, w, h, st = 40, c = '#8b979e') => { let o = ''; for (let j = 0; j * st / 2 < h; j++) for (let i = 0; i * st < w; i++) { const cx = x + i * st + (j % 2 ? st / 2 : 0) + st / 4, cy = y + j * st / 2 + st / 4; if (cx < x + w && cy < y + h) o += `<path d="M${cx - st * 0.22},${cy} L${cx},${cy - st * 0.1} L${cx + st * 0.22},${cy} L${cx},${cy + st * 0.1} Z" fill="${c}"/>`; } return o; };
const straw = (x, y, w, h, n) => range(n, (i) => { const a = x + (i * 53 % 100) / 100 * w, b = y + (i * 31 % 100) / 100 * h; return `<path d="M${a.toFixed(0)},${b.toFixed(0)} l${10 + i % 9},${(i % 5) * 4 - 8}" stroke="#e2bf55" stroke-width="3"/>`; });
const crank = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 V120 M0,120 H44 V152" stroke="#e3e9ec" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M-22,0 L-11,-19 H11 L22,0 L11,19 H-11 Z" fill="#eef3f5" stroke="#7b868c" stroke-width="3"/></g>`;
const lantern = (x, y, s = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${s})">${lit ? C(0, 0, 60, '#ffd97a', 'opacity=".25"') : ''}<path d="M-14,-34 Q0,-56 14,-34" fill="none" stroke="#2a2118" stroke-width="4"/>${R(-18, -34, 36, 62, lit ? '#ffe9a8' : '#c9d2d6', 'stroke="#2a2118" stroke-width="5"')}${R(-5, -4, 10, 28, '#fff')}${lit ? '<path d="M0,-22 q8,10 0,18 q-8,-8 0,-18" fill="#f08a24"/>' : ''}</g>`;
const cart = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130,-30 H130 L116,14 H-116 Z" fill="#8a6238" stroke="#4c3318" stroke-width="5"/>${C(-60, 34, 34, 'none', 'stroke="#4c3318" stroke-width="9"')}${C(60, 34, 34, 'none', 'stroke="#4c3318" stroke-width="9"')}<path d="M-60,0 V68 M-94,34 H-26 M60,0 V68 M26,34 H94" stroke="#4c3318" stroke-width="5"/><path d="M130,-26 L196,-52" stroke="#4c3318" stroke-width="9"/></g>`;
const jar = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-15, -30, 30, 34, c, 'rx="5" stroke="#2a2118" stroke-width="2"')}${R(-16, -39, 32, 10, '#f2ead8', 'stroke="#2a2118" stroke-width="2"')}${R(-10, -20, 20, 13, '#fffbe9')}</g>`;
const JAM = ['#8c2f39', '#c8641e', '#5a2d5c', '#d9a22a', '#3f6b35'];
const satchel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70,-20 Q-70,-90 0,-90 Q70,-90 70,-20" fill="none" stroke="#5a4320" stroke-width="8"/>${R(-86, -26, 172, 100, '#7a7440', 'rx="12" stroke="#3b3718" stroke-width="5"')}<path d="M-86,-14 H86 V20 Q0,44 -86,20 Z" fill="#8f894e" stroke="#3b3718" stroke-width="4"/></g>`;
const watch = (x, y, s = 1, h = 5, m = 12) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-34 q-40,-30 -74,4" fill="none" stroke="#cfd6da" stroke-width="4" stroke-dasharray="6 4"/>${R(-6, -36, 12, 12, '#cfd6da')}${dial(0, 0, 26, h, m, '#fdfdfd', '#5b666c')}</g>`;
const rain = (n, w, h, c = '#a9c4d4') => range(n, (i) => { const x = (i * 97) % w, y = (i * 61) % h; return `<path d="M${x},${y} l-7,22" stroke="${c}" stroke-width="2" opacity=".55"/>`; });
const phone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-34, -50, 68, 100, '#20262a', 'rx="8" stroke="#0b0e10" stroke-width="4"')}${C(0, 12, 22, '#dfe5e8')}${C(0, 12, 8, '#20262a')}<path d="M-40,-46 Q0,-74 40,-46" stroke="#0b0e10" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;

// Plan d'évacuation (pièce A04), 760 × 520.
function rv_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 11, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 13, sub, { anchor: 'middle', size: 9.5 }) : ''}`;
  return svg(760, 520, 'Plan de Roquevent : chambre du treuil à l’ouest, galerie nord, cour et clocher à l’est, cloître au centre', `
    ${R(0, 0, 760, 520, '#fff')}<path d="M30,60 L200,40 L420,46 L640,38 L736,90 L742,300 L716,440 L520,488 L260,480 L60,440 L22,260 Z" fill="#f7f4ea" stroke="#8a7d60" stroke-width="3" stroke-dasharray="10 5"/>
    ${T(16, 24, 'MONASTÈRE DE ROQUEVENT — PLAN D’ÉVACUATION', { size: 13, weight: 700 })}${T(744, 24, 'NORD ↑', { anchor: 'end', size: 12, weight: 700, fill: '#a11' })}
    ${room(44, 74, 120, 130, 'TREUIL', '60 20', '#efe0c4')}${R(164, 74, 386, 34, '#fff2c0', 'stroke="#222" stroke-width="2"')}${T(357, 96, 'GALERIE NORD (couverte)', { anchor: 'middle', size: 11, weight: 700 })}
    ${room(550, 74, 160, 110, 'COUR', 'puits, tilleul', '#e9f0e2')}${room(600, 184, 110, 96, 'CLOCHER', '60 15', '#efe0c4')}
    ${room(226, 128, 130, 66, 'INFIRMERIE', '60 16', '#e6eef4')}${room(362, 128, 150, 66, 'CHAPELLE', '', '#f4f1ea')}
    ${R(226, 206, 286, 110, '#e3ecd8', 'stroke="#222" stroke-width="2"')}${R(262, 232, 214, 58, '#cfe0bd', 'stroke="#222" stroke-dasharray="3 3"')}${T(369, 266, 'CLOÎTRE', { anchor: 'middle', size: 13, weight: 700 })}
    ${room(80, 226, 130, 90, 'DORTOIR', 'à l’étage', '#f4f1ea')}${room(80, 326, 130, 80, 'ÉCONOMAT', '60 14', '#f4f1ea')}${room(226, 330, 134, 90, 'FOURNIL', 'atelier de Simon : 60 21', '#f4f1ea')}${room(368, 330, 144, 90, 'PORTERIE', '60 11 — hôtellerie dessus', '#f4f1ea')}${room(530, 330, 160, 84, 'BIBLIOTHÈQUE', '', '#f4f1ea')}
    <path d="M164,176 H196 V214 H226" stroke="#a11" stroke-width="5" fill="none" stroke-dasharray="7 4"/><path d="M512,250 H600" stroke="#a11" stroke-width="5" stroke-dasharray="7 4"/>${T(556, 240, 'passage', { anchor: 'middle', size: 9.5, fill: '#a11', weight: 700 })}
    ${R(158, 82, 12, 18, '#8a6420')}${R(544, 82, 12, 18, '#8a6420')}${T(196, 122, 'porte (clé)', { anchor: 'middle', size: 9, fill: '#8a6420', weight: 700 })}${T(520, 122, 'grille (clé)', { anchor: 'middle', size: 9, fill: '#8a6420', weight: 700 })}
    ${T(104, 219, 'panier ↓ 140 m', { anchor: 'middle', size: 10, fill: '#a11', weight: 700 })}
    ${T(30, 506, 'Il n’y a pas de barrière au bord du rocher. En cas de feu : restez calmes, et sonnez la cloche.', { size: 11 })}`);
}

// Carte (écran Carte), 1000 × 680 : le monastère vu d'en haut, posé sur son rocher.
function rv_carte() {
  const roof = (x, y, w, h, c = '#a5583a') => `${R(x + 8, y + 10, w, h, '#000', 'opacity=".22"')}${R(x, y, w, h, c, 'stroke="#4c2516" stroke-width="3"')}<path d="M${x},${y + h / 2} H${x + w}" stroke="#4c2516" stroke-width="3"/>${range(Math.floor(w / 16), (i) => `<path d="M${x + 8 + i * 16},${y} v${h}" stroke="#7f3f28" stroke-width="1.5"/>`)}`;
  return svg(1000, 680, 'Le monastère de Roquevent vu d’en haut : treuil, galerie nord, cour, clocher, cloître, sur un rocher entouré de brume', `
    ${R(0, 0, 1000, 680, '#2c3f4a')}${range(14, (i) => `<ellipse cx="${(i * 173) % 1000}" cy="${(i * 97) % 680}" rx="180" ry="38" fill="#8fa6b0" opacity=".16"/>`)}
    <path d="M60,150 L200,50 L470,40 L760,60 L960,130 L975,350 L900,520 L640,600 L560,668 L400,668 L340,610 L120,560 L40,380 Z" fill="#a39678" stroke="#5f563f" stroke-width="8"/><path d="M90,170 L215,80 L470,68 L750,88 L930,150 L944,345 L876,500 L620,575 L540,645 L415,645 L360,585 L140,536 L70,372 Z" fill="#c3b795"/>
    ${roof(100, 190, 140, 120, '#7d6a58')}${roof(240, 90, 370, 58, '#8c7a66')}${R(610, 88, 190, 150, '#d8cfb4', 'stroke="#8f8566" stroke-width="3"')}${C(660, 206, 16, '#5b6a72', 'stroke="#8f8566" stroke-width="5"')}${C(760, 122, 26, '#5f7d45')}
    ${roof(810, 160, 105, 105, '#6e4632')}${dial(862, 262, 20, 1, 15)}${roof(820, 320, 120, 90)}${roof(400, 240, 130, 90)}${roof(560, 270, 170, 110)}<path d="M645,300 v44 M630,314 h30" stroke="#f2ead8" stroke-width="7"/>
    ${R(260, 345, 270, 130, '#8c7a66', 'stroke="#4c2516" stroke-width="3"')}${R(300, 372, 190, 76, '#7fa05c')}${roof(90, 390, 145, 100)}${roof(265, 495, 160, 90)}${roof(490, 480, 160, 86)}${roof(670, 420, 150, 88)}${roof(420, 596, 120, 48, '#7d6a58')}
    ${R(20, 236, 90, 14, '#4a4238')}<path d="M26,250 V330" stroke="#222" stroke-width="4"/><path d="M8,330 h36 l-5,30 h-26 Z" fill="#a9843f" stroke="#4c3318" stroke-width="3"/>
    <g opacity=".9">${range(6, (i) => R(800 + i * 28, 560 + (i % 2) * 24, 20, 14, '#8a5a44'))}</g><path d="M780,660 Q880,600 1000,640" stroke="#5f7f6a" stroke-width="16" fill="none"/>`);
}

// Pied du clocher (planche A03), 640 × 400.
function rv_pied(p = {}) {
  const v = p.v || 1;
  if (v === 3) return svg(640, 400, 'Photo de l’atelier : une sacoche ouverte sur l’établi, une montre d’argent posée dessus', `
    ${R(0, 0, 640, 400, '#4b3f34')}${range(9, (i) => R(0, i * 32, 640, 28, i % 2 ? '#54473a' : '#4f4337'))}${R(0, 270, 640, 130, '#8a6a44')}${range(5, (i) => `<path d="M0,${288 + i * 26} H640" stroke="#76593a" stroke-width="2"/>`)}
    ${range(4, (i) => `${C(70 + i * 46, 90 + (i % 2) * 30, 24, 'none', 'stroke="#b98a3a" stroke-width="7" stroke-dasharray="7 5"')}${C(70 + i * 46, 90 + (i % 2) * 30, 6, '#b98a3a')}`)}${range(5, (i) => `<path d="M${440 + i * 34},60 v${60 + i * 8}" stroke="#aab3b8" stroke-width="6"/>${R(434 + i * 34, 46, 12, 22, '#7a3b1e')}`)}
    ${satchel(320, 250, 1.35)}${watch(322, 236, 1.5)}${R(180, 340, 60, 14, '#b9c0c4', 'transform="rotate(-14 210 347)"')}${T(24, 384, 'porte sans serrure, à gauche', { size: 15, weight: 700, fill: '#2a1c10' })}`);
  if (v === 2) return svg(640, 400, 'Photo du sol : la pierre est mouillée tout autour, et sèche à l’endroit du corps', `
    ${R(0, 0, 640, 400, '#4a545a')}${range(5, (j) => range(7, (i) => R(i * 100 - (j % 2) * 50, j * 82, 96, 78, ['#465056', '#4d575d', '#414b51'][(i + j) % 3])))}${range(40, (i) => `<ellipse cx="${(i * 83) % 640}" cy="${(i * 57) % 400}" rx="16" ry="3" fill="#8fa3ae" opacity=".5"/>`)}
    <g transform="translate(330 210)"><path d="M-206,-10 a34,34 0 0 1 60,-22 Q-60,-66 40,-56 L190,-34 Q214,0 190,30 L40,50 Q-70,58 -146,26 A34,34 0 0 1 -206,-10 Z" fill="#c9bfa4" stroke="#a89c7c" stroke-width="3"/><path d="M-60,-56 V52 M60,-52 V48" stroke="#b0a585" stroke-width="3"/></g>${T(330, 216, 'SEC', { anchor: 'middle', size: 34, weight: 700, fill: '#5d5238' })}${T(80, 370, 'mouillé', { size: 20, weight: 700, fill: '#dfe9ee' })}${T(520, 60, 'mouillé', { size: 20, weight: 700, fill: '#dfe9ee' })}`);
  return svg(640, 400, 'Photo de la cour mouillée, le corps au pied du clocher, le cadran éclairé au-dessus', `
    ${R(0, 0, 640, 400, '#1b2530')}${R(330, 0, 230, 270, '#59503f')}${range(8, (j) => range(4, (i) => R(332 + i * 58 - (j % 2) * 20, j * 34 + 2, 54, 30, (i + j) % 2 ? '#625845' : '#544b3b')))}${R(300, 0, 30, 270, '#1b2530')}${R(560, 0, 40, 270, '#1b2530')}
    ${C(445, 84, 82, '#ffe9a8', 'opacity=".18"')}${dial(445, 84, 58, 5, 10)}${R(410, 180, 64, 90, '#1c150e')}${T(442, 172, 'atelier', { anchor: 'middle', size: 13, fill: '#e9dfc8' })}
    ${R(0, 268, 640, 132, '#3f4a51')}${range(22, (i) => `<ellipse cx="${(i * 119) % 640}" cy="${284 + (i * 37) % 110}" rx="26" ry="4" fill="#8fa3ae" opacity=".45"/>`)}${C(90, 262, 34, '#5b5344')}<ellipse cx="90" cy="240" rx="38" ry="11" fill="#7a705b"/><path d="M190,270 V120 M190,170 q-50,-20 -60,-70 M190,150 q40,-20 50,-60" stroke="#2a2118" stroke-width="12" fill="none"/>${lying(420, 338, 1.15)}${lantern(250, 352, 0.6, false)}`);
}

// La bougie de la lanterne (planche A12), 640 × 400. 1 cm = 20 px : 17 cm = 340 px.
function rv_bougie(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Gros plan : la cire aplatie a gardé l’empreinte de losanges en relief', `
    ${R(0, 0, 640, 400, '#39322a')}<path d="M40,130 Q320,96 600,134 L604,276 Q320,306 36,272 Z" fill="#f3ead2" stroke="#b9ac88" stroke-width="4"/><g>${lozenges(70, 146, 500, 116, 58, '#cdbf98')}</g><path d="M56,150 Q320,118 586,152" stroke="#fffaf0" stroke-width="5" fill="none"/>
    ${T(320, 352, 'empreinte dans la cire : petits losanges', { anchor: 'middle', size: 19, weight: 700, fill: '#ffe27a' })}`);
  return svg(640, 400, 'Photo de la bougie couchée le long d’une règle : 17 centimètres', `
    ${R(0, 0, 640, 400, '#4a4238')}${R(150, 120, 340, 62, '#f7efda', 'stroke="#bdb08c" stroke-width="3"')}<path d="M490,122 q14,28 0,58" fill="#efe4c6"/><path d="M490,150 q16,-4 22,8 q6,8 14,2" stroke="#2a2118" stroke-width="5" fill="none"/><path d="M490,130 q-30,20 -10,44" stroke="#d9cba4" stroke-width="5" fill="none"/>
    ${R(130, 220, 400, 62, '#e8c65a', 'stroke="#7a6018" stroke-width="3"')}${range(20, (i) => `<path d="M${150 + i * 20},220 v${i % 5 ? 14 : 24}" stroke="#3a2d08" stroke-width="2"/>${i % 5 && i !== 17 ? '' : T(150 + i * 20, 264, i, { anchor: 'middle', size: 15, weight: 700, fill: i === 17 ? '#b02a1a' : '#3a2d08' })}`)}
    <path d="M150,196 V216 M490,196 V216" stroke="#ffd400" stroke-width="3"/>${T(320, 330, '17 cm', { anchor: 'middle', size: 30, weight: 700, fill: '#ffe27a' })}`);
}

// Chambre du treuil : v1 vue générale, v2 la manivelle (planche B09, 640 × 400), v3 pour la lampe (1000 × 640).
function rv_treuil(p = {}) {
  const v = p.v || 1;
  const wheel = (x, y, r) => `${C(x, y, r, 'none', 'stroke="#3c444a" stroke-width="22"')}${C(x, y, r, 'none', 'stroke="#2f74c8" stroke-width="5" stroke-dasharray="26 18"')}${range(4, (i) => `<path d="M${x},${y} L${x + Math.cos(i * 1.57 + 0.5) * r},${y + Math.sin(i * 1.57 + 0.5) * r}" stroke="#3c444a" stroke-width="14"/>`)}${C(x, y, 20, '#5b666d', 'stroke="#22282c" stroke-width="5"')}`;
  if (v === 2) return svg(640, 400, 'Photo de la manivelle de secours à son crochet, brillante, au milieu d’outils couverts de poussière et de graisse bleue', `
    ${R(0, 0, 640, 400, '#5e564a')}${range(6, (j) => range(8, (i) => R(i * 90 - (j % 2) * 40, j * 70, 86, 66, (i + j) % 2 ? '#665d50' : '#584f44')))}
    ${[90, 180, 460, 550].map((x, i) => `${C(x, 80, 7, '#22282c')}<path d="M${x},84 v${150 + i * 14}" stroke="#4d5256" stroke-width="15"/>${R(x - 18, 230 + i * 12, 36, 34, '#4d5256')}<path d="M${x - 5},110 v60" stroke="#2f74c8" stroke-width="7"/>`).join('')}
    ${C(320, 78, 9, '#22282c')}${crank(320, 110, 1.35)}<path d="M286,90 l-14,-14 M356,92 l14,-14 M320,70 v-20" stroke="#fff" stroke-width="5"/>${T(320, 374, 'essuyée', { anchor: 'middle', size: 22, weight: 700, fill: '#ffe27a' })}<path d="M300,132 h40 M320,100 v20" stroke="#7b868c" stroke-width="0"/>`);
  if (v === 1) return svg(640, 400, 'Photo de la chambre du treuil : grande roue, câble, trou dans le plancher, sol en tôle à losanges', `
    ${R(0, 0, 640, 400, '#6b6254')}${R(0, 270, 640, 130, '#626d74')}${lozenges(0, 272, 640, 128, 44)}${wheel(210, 150, 104)}<path d="M210,46 H520 V300" stroke="#8c979d" stroke-width="9" fill="none"/>${R(462, 292, 120, 60, '#0c1216', 'stroke="#d0a43a" stroke-width="6"')}${T(522, 330, '140 m', { anchor: 'middle', size: 16, weight: 700, fill: '#e8d9a8' })}
    ${crank(50, 120, 0.8)}${R(330, 180, 44, 74, '#20262a', 'rx="6"')}${T(352, 172, '60 20', { anchor: 'middle', size: 13, fill: '#efe6d2' })}<path d="M320,0 v26" stroke="#222" stroke-width="4"/><path d="M308,26 h24 l-4,14 l-6,-6 l-6,8 Z" fill="#cfd6da"/>${T(20, 26, 'ampoule brisée : photo au flash', { size: 14, fill: '#f2ead8' })}`);
  return svg(1000, 640, 'La chambre du treuil dans le noir : roue, câble effiloché, plomb scellé, manivelle, cire, deux morceaux de pain', `
    ${R(0, 0, 1000, 640, '#6b6254')}${range(6, (j) => range(9, (i) => R(i * 124 - (j % 2) * 60, j * 74, 119, 69, (i + j) % 2 ? '#736a5b' : '#655c4e')))}${R(0, 440, 1000, 200, '#626d74')}${lozenges(0, 444, 1000, 196, 56)}
    ${wheel(400, 220, 130)}<path d="M400,90 H560 V420" stroke="#8c979d" stroke-width="14" fill="none"/><path d="M553,200 v120 M560,190 v140 M567,196 v120" stroke="#59646b" stroke-width="2"/>${range(13, (i) => `<path d="M${i % 2 ? 566 : 554},${150 + i * 18} l${i % 2 ? 18 : -18},-${8 + i % 5}" stroke="#d5dde1" stroke-width="2.5"/>`)}<path d="M566,256 l24,-12" stroke="#d5dde1" stroke-width="3"/>${C(590, 244, 5, '#b3221a')}
    <path d="M560,330 H672" stroke="#8c979d" stroke-width="5"/>${C(690, 330, 26, '#aab3b8', 'stroke="#4e585e" stroke-width="5"')}${T(690, 336, '1987', { anchor: 'middle', size: 17, weight: 700 })}
    ${C(180, 222, 9, '#22282c')}${crank(180, 256, 1.15)}<path d="M164,268 l12,8" stroke="#6d1f1a" stroke-width="4"/>${[70, 270].map((x) => `<path d="M${x},220 v150" stroke="#4d5256" stroke-width="15"/><path d="M${x - 4},240 v50" stroke="#2f74c8" stroke-width="7"/>`).join('')}
    ${R(500, 420, 130, 40, '#0c1216', 'stroke="#d0a43a" stroke-width="6"')}<path d="M374,552 q26,-14 52,2 q10,16 -22,20 q-34,0 -30,-22 Z" fill="#f3ead2" stroke="#c9bc96" stroke-width="2"/><path d="M438,572 l16,-10 l4,16 Z" fill="#cfe3ea"/>
    ${R(796, 518, 92, 48, '#f4f4ef', 'transform="rotate(-5 842 542)" stroke="#bbb"')}<ellipse cx="822" cy="538" rx="18" ry="13" fill="#b9813f" stroke="#6b4a1c" stroke-width="3"/><path d="M846,532 q22,-10 30,8 q-6,14 -26,10 q6,-10 -4,-18" fill="#b9813f" stroke="#6b4a1c" stroke-width="3"/>
    ${phone(900, 260, 1)}${T(900, 340, '60 20', { anchor: 'middle', size: 15, fill: '#efe6d2' })}${R(760, 80, 80, 14, '#8a6a44')}${range(3, (i) => R(768 + i * 24, 50, 18, 30, '#2f74c8', 'stroke="#173c6b"'))}`);
}

// Économat et cellule (planche C05), 640 × 400.
function rv_economat(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo d’une cellule : un lit étroit, une table, un gobelet de bois', `
    ${R(0, 0, 640, 400, '#d9d0bc')}${R(0, 290, 640, 110, '#a89c84')}${R(420, 40, 90, 120, '#9fc0cf', 'stroke="#6b5a40" stroke-width="8"')}<path d="M465,40 V160 M420,100 H510" stroke="#6b5a40" stroke-width="5"/><path d="M200,50 v60 M178,68 h44" stroke="#5a4430" stroke-width="8"/>
    ${R(30, 210, 290, 26, '#efe9da', 'stroke="#9a8d70" stroke-width="3"')}${R(30, 236, 290, 34, '#6b4f36')}${R(44, 194, 70, 22, '#fff', 'rx="8" stroke="#bbb"')}${R(38, 270, 14, 60, '#4c3318')}${R(298, 270, 14, 60, '#4c3318')}${R(400, 236, 190, 14, '#7a5a38')}${R(412, 250, 12, 100, '#5a4028')}${R(566, 250, 12, 100, '#5a4028')}
    <path d="M462,186 h44 l-6,50 h-32 Z" fill="#a9743c" stroke="#5a3a18" stroke-width="4"/><path d="M468,204 h32 M470,220 h28" stroke="#5a3a18" stroke-width="2"/>${T(484, 380, 'gobelet de bois, intact', { anchor: 'middle', size: 17, weight: 700, fill: '#3a2d18' })}`);
  return svg(640, 400, 'Photo de l’économat : pots de confiture, un tampon taillé dans une gomme et trois factures d’essai', `
    ${R(0, 0, 640, 400, '#4a3b2c')}${range(2, (r) => `${range(13, (i) => jar(40 + i * 47, 70 + r * 76, JAM[(i + r * 2) % 5], 1.1))}${R(0, 76 + r * 76, 640, 10, '#8a6a44')}`)}${R(0, 190, 640, 210, '#a07a4c')}
    ${range(3, (i) => `<g transform="translate(${70 + i * 118} 214) rotate(${-7 + i * 5})">${R(0, 0, 150, 160, '#fbf9f3', 'stroke="#bbb"')}${T(75, 24, 'FACTURE', { anchor: 'middle', size: 13, weight: 700 })}${range(4, (j) => R(14, 40 + j * 14, 120 - j * 18, 4, '#c9c3b4'))}${R(24, 108, 104, 30, 'none', 'stroke="#28458c" stroke-width="2"')}${T(76, 121, 'CÂBLERIES', { anchor: 'middle', size: 9.5, weight: 700, fill: '#28458c' })}${T(76, 133, 'MARCHETTI', { anchor: 'middle', size: 9.5, weight: 700, fill: '#28458c' })}</g>`)}
    <g transform="translate(530 280) rotate(8)">${R(-58, -26, 116, 52, '#e9b8a8', 'rx="8" stroke="#8a4a3a" stroke-width="4"')}${R(-58, -26, 116, 16, '#28458c', 'rx="6"')}${T(0, 14, 'gomme taillée', { anchor: 'middle', size: 14, weight: 700, fill: '#5a2a1c' })}</g>`);
}

// L'horloge du clocher (scène à zoomer), 1000 × 640.
function rv_horloge() {
  const gear = (x, y, r, c = '#b98a3a') => `${C(x, y, r, 'none', `stroke="${c}" stroke-width="${r * 0.22}" stroke-dasharray="${r * 0.16} ${r * 0.11}"`)}${C(x, y, r * 0.84, 'none', `stroke="${c}" stroke-width="${r * 0.16}"`)}${range(5, (i) => `<path d="M${x},${y} L${(x + Math.cos(i * 1.257) * r * 0.8).toFixed(1)},${(y + Math.sin(i * 1.257) * r * 0.8).toFixed(1)}" stroke="${c}" stroke-width="${r * 0.1}"/>`)}${C(x, y, r * 0.16, '#6b4c14')}`;
  return svg(1000, 640, 'L’intérieur de l’horloge : rouages, tige de la grande aiguille, marque à la craie, balancier, corde de la cloche, lucarne', `
    ${R(0, 0, 1000, 640, '#4a3d30')}${range(9, (j) => range(8, (i) => R(i * 130 - (j % 2) * 60, j * 72, 125, 67, (i + j) % 2 ? '#514335' : '#46392d')))}${R(0, 590, 1000, 50, '#6b4f36')}
    ${C(500, 170, 150, '#fdf3cf', 'opacity=".9"')}${range(12, (i) => `<path d="M${(500 + Math.sin(i * 0.5236) * 122).toFixed(1)},${(170 - Math.cos(i * 0.5236) * 122).toFixed(1)} L${(500 + Math.sin(i * 0.5236) * 142).toFixed(1)},${(170 - Math.cos(i * 0.5236) * 142).toFixed(1)}" stroke="#c9b67a" stroke-width="7"/>`)}
    ${gear(390, 260, 74)}${gear(612, 268, 60, '#c79a4a')}${gear(500, 330, 46, '#a37a30')}<path d="M500,170 L500,330" stroke="#d9b25a" stroke-width="14"/><path d="M500,170 L586,96" stroke="#d9b25a" stroke-width="12" stroke-linecap="round"/>${C(500, 170, 22, '#e6c878', 'stroke="#6b4c14" stroke-width="4"')}${[[-14, -10], [-4, -17], [8, -15], [16, -5]].map(([a, b]) => `<ellipse cx="${500 + a}" cy="${170 + b}" rx="5" ry="8" fill="#2f74c8"/>`).join('')}
    <path d="M500,340 V470" stroke="#8a6a34" stroke-width="9"/>${C(500, 470, 34, '#cfa24a', 'stroke="#6b4c14" stroke-width="6"')}<path d="M452,508 q48,12 96,0" stroke="#b9ac94" stroke-width="5" fill="none" opacity=".7"/>
    ${R(140, 262, 200, 78, '#2b2620', 'stroke="#6b4f36" stroke-width="6"')}${T(240, 292, 'Samedi 21 h :', { anchor: 'middle', size: 20, fill: '#f2f2ec', font: 'Caveat, cursive' })}${T(240, 320, 'juste à la seconde. A.', { anchor: 'middle', size: 20, fill: '#f2f2ec', font: 'Caveat, cursive' })}
    <path d="M810,0 V300" stroke="#c9a86a" stroke-width="13"/><path d="M810,300 q-16,14 0,28 q18,14 0,28 q-14,10 0,20 V560" stroke="#8a6f3c" stroke-width="14" fill="none"/>${bell(860, 70, 0.9)}
    ${R(664, 110, 74, 78, '#1b2a38', 'rx="34" stroke="#6b5a48" stroke-width="8"')}${range(3, (i) => R(676 + i * 18, 152 + (i % 2) * 6, 12, 14, '#ffd97a'))}`);
}

// La galerie nord (fouille minutée), 1000 × 640.
function rv_galerie() {
  return svg(1000, 640, 'La galerie nord : passage couvert, arcades sur le vide, charrette de paille, traces de pas dans la poussière', `
    ${R(0, 0, 1000, 640, '#6a6152')}<path d="M0,0 H1000 L700,130 H330 Z" fill="#3d372e"/><path d="M0,640 L330,400 H700 L1000,640 Z" fill="#a89d84"/>${R(330, 130, 370, 270, '#514939')}${R(440, 190, 130, 210, '#241f18')}<path d="M462,190 V400 M488,190 V400 M514,190 V400 M540,190 V400 M440,260 H570 M440,330 H570" stroke="#7b6d4c" stroke-width="5"/>
    <path d="M0,0 L330,130 V400 L0,640 Z" fill="#7d7361"/>${range(6, (i) => `<path d="M0,${90 + i * 90} L330,${172 + i * 40}" stroke="#665d4d" stroke-width="3"/>`)}<path d="M250,318 v-14" stroke="#22282c" stroke-width="6"/><path d="M250,312 q-14,14 -4,30 q8,12 2,24 M250,312 q12,10 8,26" stroke="#f7f4ea" stroke-width="4" fill="none"/>
    <path d="M1000,0 L700,130 V400 L1000,640 Z" fill="#7d7361"/><path d="M960,560 V150 Q880,40 800,170 V440 Z" fill="#a8c2cf"/><path d="M960,560 L800,440 V330 Q880,300 960,380 Z" fill="#6d8a78" opacity=".7"/>${range(4, (i) => `<ellipse cx="${840 + i * 30}" cy="${230 + i * 26}" rx="34" ry="8" fill="#fff" opacity=".4"/>`)}
    ${cart(430, 440, 1)}${straw(312, 376, 230, 40, 60)}<path d="M400,416 q30,-10 54,2 q4,16 -24,16 q-34,0 -30,-18 Z" fill="#5a2318" opacity=".85"/>
    ${range(5, (i) => { const x = 560 + i * 34, y = 520 + (i % 2) * 44 + i * 6; return `<g transform="translate(${x} ${y}) rotate(12)"><path d="M-10,-26 Q0,-36 10,-26 L8,8 H-8 Z" fill="#7b6f56"/><path d="M-8,12 H8 L7,28 H-7 Z" fill="#7b6f56"/>${C(-3.5, 17, 2, '#2a2118')}${C(3.5, 17, 2, '#2a2118')}${C(0, 23, 2, '#2a2118')}</g>`; })}
    <ellipse cx="758" cy="560" rx="19" ry="14" fill="#7b6f56"/><ellipse cx="804" cy="560" rx="19" ry="14" fill="#7b6f56"/>`);
}

// Examen du corps en appel vidéo, 1000 × 640.
function rv_body() {
  return svg(1000, 640, 'Appel vidéo : le cellier voûté, le corps d’Anselme sur une longue table', `
    ${R(0, 0, 1000, 640, '#3a3128')}<path d="M0,220 Q250,-60 500,220 Q750,-60 1000,220 V0 H0 Z" fill="#544738"/>${[90, 210, 790, 910].map((x) => `<ellipse cx="${x}" cy="150" rx="54" ry="60" fill="#7a5632" stroke="#3b2814" stroke-width="6"/><path d="M${x - 50},130 h100 M${x - 50},172 h100" stroke="#3b2814" stroke-width="5"/>`).join('')}${R(80, 220, 870, 226, '#e9e5da', 'stroke="#a79f8c" stroke-width="4" rx="10"')}
    <circle cx="170" cy="315" r="50" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/><path d="M122,306 Q118,262 170,262 Q222,262 218,306 Q196,280 170,284 Q142,280 122,306 Z" fill="#f2f2ee"/><path d="M146,300 h18 M178,300 h18" stroke="#f2f2ee" stroke-width="7"/><path d="M150,336 q20,8 40,0" stroke="#8a6a5a" stroke-width="3" fill="none"/>
    <path d="M226,280 Q240,262 330,256 L610,262 L880,300 V350 L610,398 L330,394 Q240,384 226,356 Z" fill="#5a4230" stroke="#33251a" stroke-width="4"/><path d="M226,284 q34,34 0,72" fill="none" stroke="#33251a" stroke-width="10"/><path d="M236,318 q26,40 50,32" stroke="#d9cba4" stroke-width="4" fill="none"/><path d="M270,344 v22 M270,358 h8 M270,366 h8" stroke="#aab3b8" stroke-width="5"/>${C(268, 338, 7, 'none', 'stroke="#aab3b8" stroke-width="4"')}
    ${C(318, 282, 13, '#2f74c8', 'opacity=".9"')}${R(430, 282, 62, 38, '#4a3526', 'stroke="#c9b48f" stroke-width="2" stroke-dasharray="5 4"')}<path d="M446,284 q10,16 24,6" stroke="#cfd6da" stroke-width="3" fill="none"/>${straw(460, 372, 120, 24, 22)}
    <path d="M560,276 Q620,280 640,300" stroke="#4a3526" stroke-width="34" stroke-linecap="round" fill="none"/><ellipse cx="652" cy="322" rx="24" ry="18" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="2"/>${range(5, (i) => C(640 + i * 6, 316 + (i % 2) * 9, 3.5, '#fff8e4'))}
    <path d="M700,300 Q760,360 860,340" stroke="#33251a" stroke-width="4" fill="none"/>${R(880, 296, 46, 24, '#8a6a44', 'rx="6"')}${R(880, 330, 46, 24, '#8a6a44', 'rx="6"')}
    ${R(20, 20, 330, 34, '#000', 'opacity=".6" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'Vauclare · Dr Colbert · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${lay(860, 600, 0.9, '#4a5a4e')}<circle cx="860" cy="517" r="13" fill="#c9a68c"/>`);
}

// Réalité augmentée de la cour : panorama 3000 × 1000 ; « now » (lavé) et « then » (la nuit).
function rv_ar(p = {}) {
  if (p.t === 'then') {
    const g = (s) => `<g fill="none" stroke="#ffd97a" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Panorama de la nuit superposé à la cour : paille au pied de la grille, corps sur la pierre sèche, cadran éclairé, montre dans la sacoche', `
      ${R(0, 0, 3000, 1000, '#0a1626', 'opacity=".55"')}${rain(150, 3000, 1000)}
      ${straw(500, 560, 170, 50, 40)}${g('<rect x="490" y="300" width="180" height="320" stroke-dasharray="12 10"/>')}${g('<circle cx="960" cy="600" r="90" stroke-dasharray="10 8"/>')}
      <path d="M1290,590 Q1300,520 1420,540 L1960,580 Q2000,640 1940,690 L1420,710 Q1280,700 1290,590 Z" fill="#c9bfa4" opacity=".75"/><g transform="translate(1610 660)">${lying(0, 0, 2.6)}</g>${g('<circle cx="1380" cy="620" r="78" stroke-dasharray="10 8"/><circle cx="1700" cy="620" r="78" stroke-dasharray="10 8"/>')}
      ${C(2050, 400, 180, '#ffe9a8', 'opacity=".25"')}${dial(2050, 400, 104, 5, 10)}
      ${satchel(2420, 520, 0.95)}${watch(2422, 510, 1.1)}${g('<rect x="2320" y="330" width="200" height="330" stroke-dasharray="12 10"/>')}
      ${T(1500, 200, 'PANORAMA — NUIT DU 14 AU 15/10/2028', { anchor: 'middle', size: 40, fill: '#ffd97a', weight: 700 })}`);
  }
  return svg(3000, 1000, 'La cour aujourd’hui : lavée, vide, sous un ciel gris', `
    ${R(0, 0, 3000, 1000, '#8fa1aa')}${range(9, (i) => `<ellipse cx="${200 + i * 340}" cy="${90 + (i % 3) * 60}" rx="260" ry="44" fill="#c4cfd4" opacity=".6"/>`)}${R(0, 260, 1000, 300, '#8d816a')}${R(1000, 330, 800, 230, '#978b73')}${range(5, (j) => range(14, (i) => R(i * 74 - (j % 2) * 30, 264 + j * 60, 70, 56, (i + j) % 2 ? '#958972' : '#857a64')))}
    ${R(1800, 0, 520, 600, '#9a8b6e')}${range(10, (j) => range(6, (i) => R(1804 + i * 88 - (j % 2) * 4, 4 + j * 60, 82, 55, (i + j) % 2 ? '#a39476' : '#918266')))}${R(2320, 200, 680, 400, '#8d816a')}
    ${R(0, 560, 3000, 440, '#b3a88e')}${range(16, (i) => `<path d="M${i * 200},560 L${i * 220 - 160},1000" stroke="#9d927a" stroke-width="4"/>`)}<path d="M0,690 H3000 M0,840 H3000" stroke="#9d927a" stroke-width="4"/>
    ${R(490, 300, 180, 320, '#2a241b')}${range(6, (i) => `<path d="M${505 + i * 30},300 V620" stroke="#6b5f44" stroke-width="8"/>`)}<path d="M490,420 H670 M490,520 H670" stroke="#6b5f44" stroke-width="8"/>
    <ellipse cx="960" cy="560" rx="96" ry="28" fill="#5b5344"/>${R(864, 560, 192, 110, '#7f745c')}<path d="M872,560 V430 H1048 V560" stroke="#4c3318" stroke-width="12" fill="none"/>
    <path d="M1180,600 V320 M1180,420 q-70,-30 -90,-120 M1180,390 q60,-30 80,-110" stroke="#4c3a24" stroke-width="26" fill="none"/>${range(9, (i) => C(1080 + (i * 47) % 210, 200 + (i * 61) % 150, 56, '#7f8f4a', 'opacity=".8"'))}
    ${dial(2050, 400, 104, 2, 20, '#f4efdc')}${R(2320, 330, 200, 330, '#241c12')}${R(2340, 560, 160, 16, '#8a6a44')}
    ${T(1500, 120, 'AUJOURD’HUI — 15/10/2028', { anchor: 'middle', size: 40, fill: '#26323a', weight: 700 })}`);
}

// Images du film final, 800 × 450.
function rv_frame(p = {}) {
  const k = p.k || 'coup';
  const bg = (c) => R(0, 0, 800, 450, c);
  const room = `${bg('#2b241d')}${R(0, 350, 800, 100, '#4a5359')}${lozenges(0, 352, 800, 98, 46, '#66727a')}${C(620, 170, 110, 'none', 'stroke="#15110d" stroke-width="22"')}<path d="M620,60 H760 V360" stroke="#6b767c" stroke-width="8" fill="none"/>`;
  const S = {
    facture: () => `${bg('#3a2d1f')}${range(12, (i) => jar(50 + i * 64, 110, JAM[i % 5], 1.3))}${R(0, 120, 800, 12, '#8a6a44')}${R(250, 170, 300, 260, '#fbf9f3', 'transform="rotate(-3 400 300)"')}${T(400, 220, 'FACTURE', { anchor: 'middle', size: 26, weight: 700 })}${range(4, (i) => R(290, 244 + i * 22, 220 - i * 30, 7, '#c9c3b4'))}${R(320, 350, 160, 46, 'none', 'stroke="#28458c" stroke-width="4"')}${T(400, 381, 'MARCHETTI', { anchor: 'middle', size: 21, weight: 700, fill: '#28458c' })}<path d="M600,430 L486,384" stroke="#cfd6da" stroke-width="16" stroke-linecap="round"/>`,
    cable: () => `${bg('#1d2226')}<path d="M400,0 V450" stroke="#7b868c" stroke-width="60"/><path d="M382,0 V450 M400,0 V450 M418,0 V450" stroke="#4e585e" stroke-width="5"/>${range(14, (i) => `<path d="M${i % 2 ? 430 : 370},${30 + i * 29} l${i % 2 ? 50 : -50},-${18 + i % 4 * 5}" stroke="#d5dde1" stroke-width="5"/>`)}${C(560, 240, 74, '#aab3b8', 'stroke="#4e585e" stroke-width="10"')}${T(560, 256, '1987', { anchor: 'middle', size: 44, weight: 700 })}`,
    bougie: () => `${bg('#14100c')}${C(400, 120, 230, '#ffb648', 'opacity=".14"')}${C(400, 120, 120, '#ffd97a', 'opacity=".25"')}${R(376, 140, 48, 270, '#f7efda')}<path d="M400,70 q26,34 0,62 q-26,-28 0,-62" fill="#ffc04a"/>${range(11, (i) => `<path d="M430,${140 + i * 27} h${i % 5 ? 18 : 34}" stroke="#c9a24a" stroke-width="4"/>`)}${T(490, 150, '30 cm', { size: 28, weight: 700, fill: '#ffd97a' })}`,
    coup: () => `${room}${monk(330, 380, 1.9, '#0d0a07')}<g transform="rotate(26 470 380)">${monk(470, 400, 1.7, '#1d1610')}</g><path d="M372,240 L440,150" stroke="#0d0a07" stroke-width="24" stroke-linecap="round"/>${crank(440, 140, 0.9, 30)}${lantern(560, 372, 0.9, true)}`,
    telephone: () => `${bg('#1b2430')}${C(560, 160, 120, '#fdf3cf', 'opacity=".16"')}${dial(560, 160, 74, 1, 24)}${phone(230, 210, 2.2)}<path d="M120,90 l-30,-24 M340,90 l30,-24 M230,56 v-34" stroke="#ffd97a" stroke-width="9"/>${T(400, 420, '60 20 → 60 16', { anchor: 'middle', size: 28, weight: 700, fill: '#ffd97a' })}`,
    charrette: () => `${bg('#16202b')}${range(4, (i) => `<path d="M${30 + i * 200},330 V150 Q${110 + i * 200},50 ${190 + i * 200},150 V330 Z" fill="#33485a"/>`)}${R(0, 330, 800, 120, '#4a4334')}${cart(380, 340, 1)}${straw(270, 290, 220, 24, 40)}${lying(380, 306, 1.1)}${monk(620, 380, 1.4, '#e9e4d6')}`,
    aiguille: () => `${bg('#120f16')}${C(400, 225, 220, '#fdf3cf', 'opacity=".2"')}${dial(400, 225, 180, 1, 15)}<path d="M400,225 L337,117" stroke="#8a6a34" stroke-width="8" stroke-dasharray="12 10"/><path d="M335,113 A130,130 0 1 0 530,225" stroke="#e4572e" stroke-width="9" fill="none" stroke-dasharray="16 10"/><path d="M700,460 L560,240" stroke="#2f5fa8" stroke-width="46" stroke-linecap="round"/>${range(4, (i) => `<path d="M${560 - i * 4},${236 + i * 12} l-34,${-10 + i * 5}" stroke="#2f5fa8" stroke-width="13" stroke-linecap="round"/>`)}`,
    infirmerie: () => `${bg('#26303a')}${R(480, 50, 230, 230, '#0f1720', 'stroke="#6b5a48" stroke-width="12"')}${dial(595, 165, 78, 1, 30)}${monk(200, 420, 1.9, '#0d0a07')}<path d="M240,280 L340,260" stroke="#0d0a07" stroke-width="28" stroke-linecap="round"/>${R(324, 236, 60, 46, '#f7f4ea', 'rx="14"')}${C(356, 262, 9, '#b3221a')}${lay(420, 420, 1.7, '#1b2530')}`,
    cloche: () => `${bg('#101820')}${rain(90, 800, 450)}${bell(400, 200, 3)}<path d="M400,330 V450" stroke="#c9a86a" stroke-width="12"/><path d="M170,120 q-40,80 0,160 M120,90 q-60,110 0,220 M630,120 q40,80 0,160 M680,90 q60,110 0,220" stroke="#ffd97a" stroke-width="8" fill="none"/>`,
    montre: () => `${bg('#3b3026')}${R(0, 330, 800, 120, '#8a6a44')}${satchel(400, 300, 1.9)}${watch(402, 280, 2, 4, 50)}<path d="M700,60 L500,230" stroke="#0d0a07" stroke-width="44" stroke-linecap="round"/>`,
    fin: () => `${bg('#c98f6a')}${range(6, (i) => `<ellipse cx="${80 + i * 150}" cy="${70 + (i % 3) * 50}" rx="150" ry="24" fill="#6a5560" opacity=".5"/>`)}<path d="M480,450 L500,150 L560,110 H760 L800,140 V450 Z" fill="#3c3432"/>${R(580, 70, 60, 50, '#3c3432')}${R(690, 20, 44, 100, '#3c3432')}<path d="M682,20 h60 l-30,-20 Z" fill="#3c3432"/>${dial(712, 52, 15, 6, 0)}<path d="M500,146 H440 V210 q-10,20 4,34" stroke="#22282c" stroke-width="5" fill="none"/><path d="M444,244 l-12,8 M444,244 l10,10 M444,244 v14" stroke="#22282c" stroke-width="3"/><g transform="translate(424 360) rotate(28)"><path d="M-24,-14 H24 L17,22 H-17 Z" fill="#6b4c1e"/></g>${range(5, (i) => C(380 + i * 24, 320 + (i * 37) % 90, 8, '#4a4038'))}`
  };
  return svg(800, 450, 'Reconstitution', (S[k] || S.coup)());
}

export const ROQUEVENT = { rv_plan, rv_carte, rv_pied, rv_bougie, rv_treuil, rv_economat, rv_horloge, rv_galerie, rv_body, rv_ar, rv_frame };
