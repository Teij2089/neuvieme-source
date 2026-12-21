// Illustrations de l'épisode « Neige noire » (Hôtel du Grand Védrel). Vectorielles, sobres.
// Les scènes (nn_groupe, nn_escalier v3, nn_atelier), le corps (nn_body) et la réalité augmentée (nn_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/neige-noire/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const person = (x, y, s = 1, c = '#333', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/>${extra}</g>`;
const bell = (x, y, s = 1, lying = false) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lying ? -75 : 0})"><path d="M-6,-58 q6,-10 12,0" fill="none" stroke="#5a3a1e" stroke-width="5"/><path d="M-24,0 Q-26,-40 -12,-52 L12,-52 Q26,-40 24,0 Z" fill="#8a6a2e" stroke="#4d3a14" stroke-width="3"/><rect x="-27" y="-4" width="54" height="7" rx="3" fill="#6d5220"/><path d="M-14,-40 q14,6 28,0" stroke="#b9974a" stroke-width="2" fill="none"/></g>`;
const skis = (x, y, n = 6) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * 22}" y="${y}" width="9" height="${150 + (i % 3) * 14}" rx="4" fill="${['#c33', '#246', '#ddd', '#3a3', '#e90', '#555'][i % 6]}" stroke="#222"/>`).join('');
const snow = (w, h, n = 60, seed = 7) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 97 + seed * 13) % w}" cy="${(i * 53 + seed * 31) % h}" r="${1.4 + (i % 3) * 0.6}" fill="#fff" opacity=".8"/>`).join('');

// Plan de l'hôtel (pièce A04), 760 × 520.
function nn_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 11, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 11, sub, { anchor: 'middle', size: 9 }) : ''}`;
  return svg(760, 520, 'Plan de l’Hôtel du Grand Védrel : sous-sol, rez-de-chaussée, étages', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'HÔTEL DU GRAND VÉDREL — PLAN D’ÉVACUATION', { size: 13, weight: 700 })}
    ${T(20, 56, 'ÉTAGES', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 64, 170, 70, 'CHAMBRES 1 À 14', '1er et 2e', '#eef')}${room(200, 64, 150, 70, 'APPARTEMENTS REVEL', '2e', '#eef')}${room(360, 64, 150, 70, 'COMBLES', 'personnel · poste 21', '#eef')}
    ${T(20, 166, 'REZ-DE-CHAUSSÉE', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 174, 130, 90, 'BAR-SALON', 'poste 31', '#f4f1ea')}${room(160, 174, 170, 90, 'HALL ET RÉCEPTION', 'comptoir · poste 1', '#f6f3ea')}${room(340, 174, 130, 90, 'BUREAU', 'direction · coffre · poste 4', '#efe6d2')}${room(480, 174, 130, 90, 'SALLE À MANGER', '', '#f4f1ea')}${room(620, 174, 120, 90, 'CUISINE', 'poste 30', '#f4f1ea')}
    ${R(228, 252, 34, 12, '#c22')}${T(245, 284, 'porte de l’escalier de service', { anchor: 'middle', size: 9, fill: '#a11' })}${R(190, 236, 30, 22, '#888')}${T(205, 251, 'asc.', { anchor: 'middle', size: 8, fill: '#fff' })}
    ${T(20, 316, 'SOUS-SOL', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 324, 170, 110, 'LOCAL À SKIS', 'établi · sonnaille', '#e6e6e6')}${room(200, 324, 120, 110, 'ESCALIER DE SERVICE', '', '#ddd')}${room(330, 324, 140, 52, 'ATELIER', 'poste 9 · séchoir', '#e8e4dc')}${room(330, 382, 140, 52, 'GROUPE ÉLECTROGÈNE', 'tableau général', '#e8e4dc')}${room(480, 324, 130, 110, 'CHAUFFERIE', '', '#e8e4dc')}
    ${R(20, 440, 170, 14, '#fff', 'stroke="#222" stroke-dasharray="5 3"')}${T(105, 472, 'porte extérieure (murée par la neige)', { anchor: 'middle', size: 9 })}
    ${T(630, 340, 'Durées à pied :', { size: 10, weight: 700 })}${['bureau ↔ hall 1 min', 'bureau ↔ bar 1 min', 'bureau ↔ skis 3 min', 'cuisine ↔ skis 3 min', 'atelier ↔ skis 1 min', 'groupe ↔ bureau 3 min', 'bureau ↔ combles 4 min'].map((s, i) => T(630, 356 + i * 15, s, { size: 9.5 })).join('')}`);
}

// Carte de l'hôtel (écran Carte), 1000 × 680.
function nn_carte() {
  return svg(1000, 680, 'Coupe de l’Hôtel du Grand Védrel dans la neige, de la glacière aux combles', `
    ${R(0, 0, 1000, 680, '#dfe6ee')}${snow(1000, 680, 120, 3)}
    <path d="M0,640 Q500,600 1000,650 L1000,680 L0,680 Z" fill="#fff"/>
    <path d="M200,170 L500,40 L800,170 Z" fill="#6b4a36" stroke="#3b2a1e" stroke-width="4"/>
    ${R(200, 170, 600, 330, '#e9dcc6', 'stroke="#6b5a48" stroke-width="4"')}${R(200, 330, 600, 4, '#6b5a48')}
    ${R(80, 500, 840, 120, '#c9c2b6', 'stroke="#6b5a48" stroke-width="4"')}${T(500, 640, 'SOUS-SOL', { anchor: 'middle', size: 13, weight: 700, fill: '#6a6356' })}
    ${T(500, 165, 'HÔTEL DU GRAND VÉDREL — 1 850 m', { anchor: 'middle', size: 15, weight: 700, fill: '#3b2a1e' })}
    ${R(60, 70, 160, 110, '#b9c3cc', 'stroke="#6b7a88" rx="30"')}${T(140, 200, 'glacière', { anchor: 'middle', size: 11, fill: '#555' })}
    ${R(760, 60, 160, 80, '#efe6d2', 'stroke="#8f887a"')}${R(800, 380, 120, 80, '#efe6d2', 'stroke="#8f887a"')}
    <path d="M940,600 C 960,560 990,540 1000,520" stroke="#888" stroke-width="10" fill="none" stroke-dasharray="20 10"/>${T(930, 660, 'route fermée →', { anchor: 'end', size: 12, fill: '#7a7468' })}`);
}

// Local à skis : v1 l'établi et le crochet vide, v2 la porte et son lecteur (planche A03), 640 × 400.
function nn_skis(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo de la porte intérieure du local à skis et de son lecteur électronique', `
    ${R(0, 0, 640, 400, '#4a4d52')}${R(200, 40, 220, 340, '#7a6a55', 'stroke="#3a2f22" stroke-width="6"')}<circle cx="390" cy="220" r="8" fill="#ccc"/>
    ${R(440, 180, 40, 60, '#222', 'rx="6"')}<circle cx="460" cy="200" r="6" fill="#3c3"/>${T(500, 214, 'lecteur sur pile', { size: 13, fill: '#eee' })}
    ${R(40, 60, 120, 300, '#f4f7fa')}${T(100, 390, 'porte extérieure : neige', { anchor: 'middle', size: 12, fill: '#ddd' })}`);
  return svg(640, 400, 'Photo de l’établi de fartage : ski à moitié farté, crochet vide au mur', `
    ${R(0, 0, 640, 400, '#55575c')}${skis(20, 120, 6)}${R(180, 250, 420, 22, '#7a5d3f')}${R(195, 272, 12, 110, '#5a4430')}${R(570, 272, 12, 110, '#5a4430')}
    ${R(220, 236, 340, 14, '#e8e8e8', 'rx="6" stroke="#999"')}${R(380, 236, 180, 14, '#8ab', 'opacity=".7" rx="6"')}${R(240, 212, 60, 20, '#d22', 'rx="4"')}
    <path d="M400,90 q0,-20 14,-20" stroke="#ccc" stroke-width="5" fill="none"/>${R(390, 86, 30, 6, '#aaa')}${T(430, 80, 'crochet vide', { size: 14, fill: '#fff', weight: 700 })}`);
}

function nn_sonnaille() {
  return svg(640, 400, 'Photo de la grande sonnaille de bronze couchée au sol du local à skis', `${R(0, 0, 640, 400, '#6b6b6b')}${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${60 + i * 46}" x2="640" y2="${50 + i * 46}" stroke="#777"/>`).join('')}${bell(320, 260, 2.6, true)}<path d="M380,300 C440,330 500,320 560,350" stroke="#5a3a1e" stroke-width="10" fill="none"/>${R(30, 30, 140, 24, '#ffd400')}${T(100, 47, 'SCELLÉ 1', { anchor: 'middle', size: 13, weight: 700 })}`);
}

// Escalier de service : v1 porte vue du comptoir, v2 escalier dans le noir (planche B10, 640 × 400), v3 pour la lampe (1000 × 640).
function nn_escalier(p = {}) {
  const v = p.v || 1;
  if (v === 1) return svg(640, 400, 'Photo de la porte de l’escalier de service vue depuis le comptoir de la réception', `
    ${R(0, 0, 640, 400, '#e9dcc6')}${R(0, 300, 640, 100, '#7a5d3f')}${R(250, 60, 140, 240, '#8a7a66', 'stroke="#3a2f22" stroke-width="5"')}<circle cx="320" cy="110" r="22" fill="#cfe0ee" stroke="#555" stroke-width="3"/>${T(320, 200, 'SERVICE', { anchor: 'middle', size: 16, weight: 700, fill: '#eee' })}
    ${R(0, 340, 640, 60, '#4a3220')}${T(20, 384, 'comptoir de la réception, à 4 m', { size: 14, fill: '#f2ead8' })}`);
  if (v === 2) return svg(640, 400, 'Photo de l’escalier de service vers le sous-sol, dans le noir', `
    ${R(0, 0, 640, 400, '#18191b')}${Array.from({ length: 8 }, (_, i) => `<line x1="${150 + i * 30}" y1="${80 + i * 38}" x2="${450 + i * 30}" y2="${80 + i * 38}" stroke="#333" stroke-width="6"/>`).join('')}<path d="M140,60 L380,380" stroke="#5a4430" stroke-width="6"/>${T(340, 40, 'éclairage hors service', { size: 13, fill: '#bbb' })}`);
  return svg(1000, 640, 'Escalier de service dans le noir : marches de béton, rampe de bois, porte à hublot en haut', `
    ${R(0, 0, 1000, 640, '#6a6660')}${Array.from({ length: 10 }, (_, i) => `${R(200 + i * 60, 560 - i * 48, 700 - i * 60, 14, '#8a857c')}${R(200 + i * 60, 574 - i * 48, 700 - i * 60, 34, '#77726a')}`).join('')}
    <path d="M140,560 L700,240" stroke="#7a5d3f" stroke-width="12"/><path d="M140,560 L140,600 M700,240 L700,290" stroke="#5a4430" stroke-width="8"/>
    <g transform="translate(420 520)"><circle r="8" fill="#f8f6ee" stroke="#bbb" stroke-width="1.5"/><path d="M6,-4 q10,-10 4,-20" stroke="#c9a23a" stroke-width="2.5" fill="none"/></g>
    <path d="M716,292 q10,6 6,16" stroke="#c33" stroke-width="2" fill="none"/>
    ${R(800, 20, 140, 220, '#8a7a66', 'stroke="#3a2f22" stroke-width="5"')}<circle cx="860" cy="110" r="22" fill="#cfe0ee" stroke="#555" stroke-width="3"/>
    ${R(146, 286, 28, 28, '#ddd', 'stroke="#888" rx="3"')}<circle cx="160" cy="300" r="6" fill="#aaa"/>`);
}

// Perquisition (C05) : v1 la boucle seule, v2 frontale sur le gilet, 640 × 400.
function nn_perle(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo d’une lampe frontale posée sur un gilet de mohair rouge', `${R(0, 0, 640, 400, '#d8d4cc')}<path d="M140,80 L500,80 L540,360 L100,360 Z" fill="#b5262b"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${120 + (i * 37) % 400},${100 + (i * 23) % 250} l6,4" stroke="#d14a4f" stroke-width="2"/>`).join('')}<ellipse cx="320" cy="210" rx="110" ry="40" fill="none" stroke="#222" stroke-width="10"/>${R(280, 180, 80, 50, '#333', 'rx="10"')}<circle cx="320" cy="205" r="16" fill="#eef"/>`);
  return svg(640, 400, 'Photo d’une coupelle contenant une seule boucle d’oreille en perle', `${R(0, 0, 640, 400, '#c9b79a')}<ellipse cx="320" cy="220" rx="170" ry="70" fill="#f1ece2" stroke="#a89c86" stroke-width="4"/><circle cx="300" cy="215" r="14" fill="#fbfaf4" stroke="#ccc" stroke-width="2"/><path d="M308,204 q12,-16 2,-30" stroke="#c9a23a" stroke-width="3" fill="none"/>${T(320, 340, 'une seule boucle', { anchor: 'middle', size: 16, fill: '#5a3e26', weight: 700 })}`);
}

// Local du groupe électrogène (scène à zoomer), 1000 × 640.
function nn_groupe() {
  return svg(1000, 640, 'Local du groupe électrogène : moteur, tableau général avec sélecteur et manette, thermomètre, casque', `
    ${R(0, 0, 1000, 640, '#4d5056')}${R(0, 520, 1000, 120, '#3a3c40')}
    ${R(120, 300, 420, 220, '#c8a232', 'stroke="#6b5418" stroke-width="6" rx="12"')}${R(150, 330, 160, 90, '#333', 'rx="6"')}${Array.from({ length: 8 }, (_, i) => R(330 + i * 22, 340, 12, 150, '#a8871f')).join('')}${T(330, 500, 'GROUPE 80 kVA', { anchor: 'middle', size: 16, weight: 700, fill: '#3b2f0a' })}
    ${R(580, 160, 320, 260, '#bfc3c8', 'stroke="#666" stroke-width="4"')}${T(740, 190, 'TABLEAU GÉNÉRAL', { anchor: 'middle', size: 16, weight: 700 })}
    <circle cx="640" cy="300" r="20" fill="#222" stroke="#999" stroke-width="3"/><path d="M640,300 L640,284" stroke="#fff" stroke-width="5"/>${T(610, 340, 'AUTO', { size: 12 })}${T(648, 340, 'MAN.', { size: 12 })}
    ${R(780, 230, 40, 70, '#444', 'rx="4"')}${R(788, 250, 24, 28, '#d22', 'rx="3"')}${T(800, 320, 'COUPURE GÉNÉRALE', { anchor: 'middle', size: 11, weight: 700 })}
    ${R(140, 100, 40, 80, '#eee', 'stroke="#888" rx="18"')}<path d="M160,170 L160,118" stroke="#c22" stroke-width="5"/>${T(160, 200, '12 °C', { anchor: 'middle', size: 13, fill: '#eee' })}
    <path d="M860,440 q20,-30 40,0" stroke="#e2a400" stroke-width="10" fill="none"/>${R(852, 440, 18, 36, '#e2a400', 'rx="6"')}${R(890, 440, 18, 36, '#e2a400', 'rx="6"')}`);
}

// Atelier technique (perquisition), 1000 × 640.
function nn_atelier() {
  return svg(1000, 640, 'Atelier technique : séchoir à gants, établi, boîte de fusibles, téléphone mural, photo punaisée, cahier', `
    ${R(0, 0, 1000, 640, '#5a5650')}${R(0, 500, 1000, 140, '#3f3c38')}
    ${R(110, 200, 140, 220, '#6f6a62', 'stroke="#333" stroke-width="4"')}${Array.from({ length: 6 }, (_, i) => `<path d="M${130 + (i % 3) * 40},${230 + Math.floor(i / 3) * 90} l0,40" stroke="#aaa" stroke-width="4"/>${i === 4 ? '' : R(122 + (i % 3) * 40, 238 + Math.floor(i / 3) * 90, 18, 30, ['#222', '#335', '#533', '#222', '#353', '#444'][i], 'rx="5"')}`).join('')}${R(160, 322, 40, 10, '#fff')}
    ${R(260, 400, 560, 26, '#7a5d3f')}${R(280, 426, 14, 90, '#5a4430')}${R(790, 426, 14, 90, '#5a4430')}${R(600, 428, 40, 26, '#333', 'rx="3"')}${R(300, 380, 60, 20, '#e8e2d0', 'stroke="#888"')}
    ${R(390, 110, 60, 80, '#eee', 'stroke="#aaa"')}${person(410, 180, 0.35, '#335')}${person(432, 180, 0.22, '#c22')}
    ${R(815, 210, 50, 80, '#222', 'rx="6"')}${R(824, 220, 32, 30, '#556')}`);
}

// Examen du corps en appel vidéo, 1000 × 640.
function nn_body() {
  return svg(1000, 640, 'Appel vidéo : la glacière voûtée, corps sous un drap', `
    ${R(0, 0, 1000, 640, '#1c2326')}<path d="M0,140 Q500,-40 1000,140" fill="none" stroke="#3a4448" stroke-width="20"/>${R(90, 220, 860, 220, '#8a979b', 'stroke="#56656a" stroke-width="4" rx="18"')}
    <circle cx="170" cy="315" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/>${R(110, 228, 60, 18, '#333', 'rx="8"')}<circle cx="122" cy="238" r="8" fill="#eef"/>
    <path d="M230,265 C 380,240 640,240 900,280 L900,360 C 640,400 380,400 230,375 Z" fill="#e8ecec" stroke="#8a989c" stroke-width="3"/>
    <path d="M690,300 C720,320 730,340 700,350" stroke="#cbb6a4" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="760" cy="360" r="10" fill="#bbb" stroke="#555"/>
    ${R(20, 20, 300, 34, '#000', 'opacity=".55" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'Bourg-Vallin · Dr Lemaître · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#2e5a6a', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/>')}`);
}

// Réalité augmentée du local à skis : panorama 3000 × 1000 ; « now » (rangé, aujourd'hui) et « then » (panorama de la nuit).
function nn_ar(p = {}) {
  if (p.t === 'then') {
    const g = (s) => `<g fill="none" stroke="#5ff2e0" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Panorama de la nuit du crime superposé au local à skis', `
      ${R(0, 0, 3000, 1000, '#03241f', 'opacity=".45"')}
      ${g('<rect x="500" y="400" width="160" height="80"/>')}${Array.from({ length: 4 }, (_, i) => R(515 + i * 36, 420, 22, 50, '#e2a400', 'rx="5"')).join('')}
      ${g('<rect x="820" y="500" width="280" height="40"/>')}${R(840, 488, 240, 12, '#e8e8e8', 'rx="6"')}${R(960, 488, 120, 12, '#8ab', 'rx="6"')}
      ${g('<path d="M1240,400 q0,-30 20,-30 M1230,420 h60"/>')}${T(1260, 350, 'crochet vide', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      ${R(1600, 570, 80, 30, '#222', 'rx="6" stroke="#5ff2e0" stroke-width="3"')}<path d="M1610,575 l60,20" stroke="#ccc" stroke-width="2"/>
      ${bell(2040, 590, 2.2, true)}${g('<ellipse cx="2040" cy="570" rx="110" ry="50" stroke-dasharray="10 8"/>')}
      ${g('<path d="M2140,640 C2220,600 2300,620 2360,660" stroke-dasharray="14 10"/>')}${T(2250, 700, 'contour de la victime', { anchor: 'middle', size: 24, fill: '#5ff2e0' })}
      ${g('<rect x="2370" y="300" width="110" height="340"/>')}<circle cx="2450" cy="470" r="10" fill="#3c3"/>
      ${T(1500, 120, 'PANORAMA — 13/02/2027 — 23:55', { anchor: 'middle', size: 40, fill: '#5ff2e0', weight: 700 })}`);
  }
  return svg(3000, 1000, 'Le local à skis aujourd’hui, après le passage des clients', `
    ${R(0, 0, 3000, 1000, '#55575c')}${R(0, 700, 3000, 300, '#45474b')}
    ${skis(80, 360, 14)}${skis(1500, 360, 8)}${skis(2600, 360, 12)}
    ${R(500, 400, 160, 80, '#3a3c40')}${R(800, 540, 320, 26, '#7a5d3f')}${R(820, 566, 14, 150, '#5a4430')}${R(1086, 566, 14, 150, '#5a4430')}
    <path d="M1250,400 q0,-30 20,-30" stroke="#ccc" stroke-width="8" fill="none"/>
    ${R(2370, 300, 110, 340, '#7a6a55', 'stroke="#3a2f22" stroke-width="6"')}${R(2300, 820, 260, 40, '#ffd400', 'opacity=".8"')}${T(2430, 848, 'SCELLÉS', { anchor: 'middle', size: 22, weight: 700 })}
    ${T(1500, 120, 'AUJOURD’HUI — 14/02/2027', { anchor: 'middle', size: 40, fill: '#e6e6e6', weight: 700 })}`);
}

// Images du film final, 800 × 450.
function nn_frame(p = {}) {
  const k = p.k || 'skis';
  const bg = (c) => R(0, 0, 800, 450, c);
  const S = {
    signature: () => `${bg('#2a2620')}${R(220, 70, 360, 300, '#f4f1ea', 'rx="6"')}${T(400, 120, 'PROMESSE DE VENTE', { anchor: 'middle', size: 18, weight: 700 })}<path d="M300,300 q30,-40 60,0 t60,0 t60,-10" stroke="#124" stroke-width="3" fill="none"/>${T(400, 340, '« M. Revel »', { anchor: 'middle', size: 16 })}`,
    salon: () => `${bg('#3a2e24')}${R(0, 320, 800, 130, '#2a2018')}${person(300, 400, 1.2, '#445')}${person(500, 400, 1.1, '#6a5a6a')}${R(360, 300, 80, 50, '#f4f1ea')}`,
    tableau: () => `${bg('#4d5056')}${R(250, 80, 300, 260, '#bfc3c8', 'stroke="#666" stroke-width="4"')}<circle cx="330" cy="210" r="26" fill="#222" stroke="#999" stroke-width="3"/><path d="M330,210 L350,210" stroke="#fff" stroke-width="6"/>${T(400, 380, 'MANUEL', { anchor: 'middle', size: 24, fill: '#fff', weight: 700 })}`,
    appel: () => `${bg('#2a2620')}${R(300, 120, 200, 200, '#333', 'rx="16"')}${T(400, 230, 'Poste 4 → 9', { anchor: 'middle', size: 22, fill: '#9fe' })}${T(400, 270, '0:18', { anchor: 'middle', size: 18, fill: '#9fe' })}`,
    noir: () => `${bg('#050506')}${T(400, 230, '22:47:05', { anchor: 'middle', size: 40, fill: '#333', weight: 700 })}`,
    escalier: () => `${bg('#0b0b0c')}<circle cx="400" cy="180" r="70" fill="#fff8e0" opacity=".18"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${250 + i * 25}" y1="${180 + i * 34}" x2="${520 + i * 25}" y2="${180 + i * 34}" stroke="#222" stroke-width="6"/>`).join('')}<circle cx="400" cy="180" r="8" fill="#fff"/>`,
    skis: () => `${bg('#202224')}${skis(40, 150, 6)}${R(300, 300, 360, 16, '#7a5d3f')}${person(420, 420, 1.3, '#334')}<circle cx="420" cy="290" r="40" fill="#fff8e0" opacity=".2"/>${bell(620, 150, 1)}`,
    perle: () => `${bg('#111')}${Array.from({ length: 7 }, (_, i) => `<line x1="${200 + i * 30}" y1="${120 + i * 40}" x2="${520 + i * 30}" y2="${120 + i * 40}" stroke="#333" stroke-width="6"/>`).join('')}<circle cx="420" cy="330" r="10" fill="#fbfaf4"/><path d="M180,360 L560,120" stroke="#b5262b" stroke-width="4" opacity=".7"/>`,
    lumiere: () => `${bg('#e8e0cc')}${R(0, 330, 800, 120, '#c9b79a')}${person(300, 420, 1.2, '#445')}${person(420, 420, 1.1, '#fff', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/>')}`,
    bar: () => `${bg('#3a2a1e')}${R(0, 300, 800, 150, '#5a3a22')}${Array.from({ length: 6 }, (_, i) => `<rect x="${120 + i * 100}" y="270" width="10" height="30" fill="#f4f1ea"/><circle cx="${125 + i * 100}" cy="262" r="6" fill="#fd8"/>`).join('')}${person(400, 420, 1.2, '#b5262b')}`,
    coffre: () => `${bg('#2a2620')}${R(300, 100, 200, 240, '#333', 'stroke="#777" stroke-width="5"')}${R(300, 100, 80, 240, '#555')}${person(560, 420, 1.2, '#3b3b44')}<path d="M330,380 q20,-10 40,0 l-4,20 h-32 Z" fill="#111"/>`,
    fin: () => `${bg('#dfe6ee')}${snow(800, 450, 80, 5)}${R(0, 330, 800, 120, '#fff')}${R(560, 250, 160, 90, '#e2a400', 'rx="10"')}${T(640, 300, 'CHASSE-NEIGE', { anchor: 'middle', size: 13, weight: 700 })}`
  };
  return svg(800, 450, 'Reconstitution', (S[k] || S.skis)());
}

export const VEDREL = { nn_plan, nn_carte, nn_skis, nn_sonnaille, nn_escalier, nn_perle, nn_groupe, nn_atelier, nn_body, nn_ar, nn_frame };
