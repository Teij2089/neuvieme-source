// Illustrations de l'épisode « Hors antenne » (Radio Valcroze). Vectorielles, sobres.
// Les scènes (hr_studio, hr_secours v3, hr_bureau), le corps (hr_body) et la réalité augmentée (hr_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/hors-antenne/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const person = (x, y, s = 1, c = '#333', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/>${extra}</g>`;
const statuette = (x, y, s = 1, lying = false) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lying ? -80 : 0})"><rect x="-18" y="-6" width="36" height="12" fill="#151515" stroke="#555"/><rect x="-5" y="-60" width="10" height="54" fill="#b8902e"/><ellipse cx="0" cy="-74" rx="13" ry="18" fill="#c9a03a" stroke="#7a5a12" stroke-width="2"/><path d="M-9,-80 h18 M-9,-72 h18 M-9,-64 h18" stroke="#7a5a12" stroke-width="1.5"/></g>`;
const cup = (x, y, full = true) => `<g transform="translate(${x} ${y})"><path d="M-9,-22 L9,-22 L7,0 L-7,0 Z" fill="#f3efe6" stroke="#8b8577" stroke-width="1.5"/>${full ? '<ellipse cx="0" cy="-20" rx="8" ry="2.5" fill="#5a3b22"/>' : ''}</g>`;
const shelf = (x, y, w, h, n = 4, fill = '#5b4a39') => `${R(x, y, w, h, '#2b241d', `stroke="${fill}" stroke-width="3"`)}${Array.from({ length: n - 1 }, (_, i) => R(x, y + (i + 1) * h / n, w, 4, fill)).join('')}${Array.from({ length: n }, (_, j) => Array.from({ length: Math.floor(w / 16) }, (_, i) => R(x + 4 + i * 16, y + j * h / n + 8, 11, h / n - 12, ['#7b6b55', '#8d7b60', '#6c5d4a', '#9a8768'][(i + j) % 4])).join('')).join('')}`;

// Plan de la radio (pièce A04), 760 × 520.
function hr_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 11, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 11, sub, { anchor: 'middle', size: 9 }) : ''}`;
  const cam = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#d33"/>${T(x + 10, y + 4, 'caméra', { size: 9, fill: '#b22' })}`;
  return svg(760, 520, 'Plan de Radio Valcroze : rez-de-chaussée, 1er et 2e étage, escalier de secours', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'RADIO VALCROZE — PLAN D’ÉVACUATION (3 NIVEAUX)', { size: 13, weight: 700 })}
    ${T(20, 56, '2e ÉTAGE', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 64, 170, 90, 'ARCHIVES', 'réserve des disques · badge', '#efe6d2')}${room(200, 64, 150, 90, 'PALIER DE SECOURS', 'pas d’éclairage', '#e6e6e6')}${room(360, 64, 150, 44, 'PROGRAMMATION', 'poste PROG-2', '#eef')}${room(360, 110, 150, 44, 'DIRECTION', '', '#eef')}
    <path d="M200,108 h-8" stroke="#c22" stroke-width="5"/>${T(560, 92, 'porte coupe-feu (barre anti-panique,', { size: 10 })}${T(560, 106, 'ne s’ouvre que de l’intérieur)', { size: 10 })}<path d="M556,96 C 400,40 260,70 200,104" stroke="#c22" fill="none" stroke-dasharray="4 3"/>
    ${T(20, 186, '1er ÉTAGE', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 194, 170, 90, 'STUDIO A', 'directs · verrière', '#f4f1ea')}${room(200, 194, 150, 90, 'COULOIR', 'escalier intérieur', '#f8f8f8')}${room(360, 194, 150, 44, 'STUDIO B', 'flashs', '#f4f1ea')}${room(360, 240, 150, 44, 'RÉDACTION', '', '#f4f1ea')}
    ${T(20, 316, 'REZ-DE-CHAUSSÉE', { size: 11, weight: 700, fill: '#555' })}
    ${room(200, 324, 150, 90, 'HALL', 'portique à badge · veilleur', '#f6f3ea')}${room(360, 324, 150, 90, 'RÉGIE TECHNIQUE', 'console du technicien', '#e8e4dc')}${room(200, 420, 150, 40, 'COUR (fumeurs)', '', '#e4ebe6')}
    ${cam(214, 340)}${cam(214, 432)}
    ${R(30, 324, 150, 136, '#fafafa', 'stroke="#222" stroke-dasharray="6 4"')}${T(105, 384, 'IMPASSE DU FOUR', { anchor: 'middle', size: 10, weight: 700 })}${T(105, 398, 'aucune caméra', { anchor: 'middle', size: 9 })}
    <path d="M190,150 L120,320" stroke="#444" stroke-width="6" stroke-dasharray="10 5"/>${T(130, 240, 'escalier de secours', { size: 10, weight: 700, rot: -66 })}
    ${R(200, 470, 310, 30, '#eee', 'stroke="#222"')}${T(355, 490, 'RUE DES TANNEURS — entrée principale', { anchor: 'middle', size: 10, weight: 700 })}
    ${T(560, 340, 'Durées à pied :', { size: 10, weight: 700 })}${['archives ↔ programmation 1 min', 'archives ↔ studios 2 min', 'archives ↔ régie 3 min', 'archives ↔ impasse 3 min', 'impasse ↔ brasserie 5 min', 'hall ↔ brasserie 5 min'].map((s, i) => T(560, 356 + i * 15, s, { size: 10 })).join('')}`);
}

// Carte de Valcroze (écran Carte), 1000 × 680.
function hr_carte() {
  return svg(1000, 680, 'Carte du centre de Valcroze : Radio Valcroze, brasserie, hôtel, hôtel de police, IML', `
    ${R(0, 0, 1000, 680, '#e9e6df')}
    <path d="M0,470 L1000,470 M0,600 L1000,640 M560,0 L600,680 M180,0 L220,680" stroke="#fff" stroke-width="26"/>
    <path d="M0,470 L1000,470 M0,600 L1000,640 M560,0 L600,680 M180,0 L220,680" stroke="#d8d3c8" stroke-width="2"/>
    ${R(250, 170, 480, 410, '#d6d0c4', 'stroke="#8f887a" stroke-width="3" rx="6"')}${T(490, 195, 'RADIO VALCROZE', { anchor: 'middle', size: 14, weight: 700, fill: '#6a6356' })}
    ${R(740, 200, 80, 220, '#cfc9bc', 'stroke="#8f887a" stroke-dasharray="6 4"')}${T(780, 440, 'impasse du Four', { anchor: 'middle', size: 11, fill: '#6a6356' })}
    ${R(800, 510, 130, 90, '#e2d2c3', 'stroke="#8f887a" rx="6"')}${R(80, 560, 130, 80, '#d9e2d3', 'stroke="#8f887a" rx="6"')}${R(80, 100, 150, 100, '#dfe0e8', 'stroke="#8f887a" rx="6"')}
    ${R(820, 80, 110, 90, '#e8dede', 'stroke="#8f887a" rx="6"')}${R(560, 590, 130, 70, '#dde3ea', 'stroke="#8f887a" rx="6"')}
    ${T(500, 488, 'rue des Tanneurs', { size: 12, fill: '#7a7468' })}${T(865, 660, 'place du Théâtre', { anchor: 'middle', size: 12, fill: '#7a7468' })}`);
}

// Archives : v1 salle de consultation, v2 étagère du fond (planche A03), 640 × 400.
function hr_archives(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo de l’étagère du fond des archives : marque carrée dans la poussière', `
    ${R(0, 0, 640, 400, '#3a3128')}${shelf(60, 40, 520, 320, 4)}${R(250, 196, 140, 70, '#6e6659')}<rect x="292" y="232" width="56" height="30" fill="none" stroke="#d9d2c2" stroke-width="3" stroke-dasharray="5 3"/>${T(320, 290, 'marque carrée, 9 cm', { anchor: 'middle', size: 13, fill: '#f2ead8' })}`);
  return svg(640, 400, 'Photo de la salle de consultation des archives : deux gobelets, carton ouvert, lampe allumée', `
    ${R(0, 0, 640, 400, '#40372d')}${shelf(20, 20, 160, 260, 4)}${R(470, 30, 150, 300, '#1d1914', 'stroke="#6a5a48" stroke-width="4"')}${T(545, 190, 'RÉSERVE', { anchor: 'middle', size: 13, fill: '#a99', weight: 700 })}
    ${R(160, 250, 300, 18, '#7a5d3f')}${R(170, 268, 10, 110, '#5a4430')}${R(440, 268, 10, 110, '#5a4430')}
    <path d="M220,250 L220,170 L250,150" stroke="#222" stroke-width="4" fill="none"/><path d="M236,140 L272,160 L256,176 Z" fill="#e8d27a"/><circle cx="262" cy="168" r="40" fill="#ffe9a0" opacity=".25"/>
    ${cup(300, 250)}${cup(330, 250)}
    ${R(360, 210, 80, 40, '#a8885e', 'stroke="#6b5434"')}${T(400, 234, 'SUBVENTIONS', { anchor: 'middle', size: 9, weight: 700 })}${Array.from({ length: 4 }, (_, i) => `<rect x="${352 + i * 14}" y="${236 - i * 4}" width="34" height="44" fill="#fbf8ef" stroke="#999" transform="rotate(${-20 + i * 12} ${369 + i * 14} 258)"/>`).join('')}`);
}

function hr_statuette() {
  return svg(640, 400, 'Photo du Micro d’or couché au sol de la réserve', `${R(0, 0, 640, 400, '#2e2924')}${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${60 + i * 46}" x2="640" y2="${50 + i * 46}" stroke="#3b342d"/>`).join('')}${statuette(330, 230, 2.4, true)}${R(30, 30, 120, 24, '#ffd400')}${T(90, 47, 'SCELLÉ 1', { anchor: 'middle', size: 13, weight: 700 })}`);
}

// Escalier de secours : v1 vu de l'impasse, v2 palier (planche B10, 640 × 400), v3 palier pour la lampe (1000 × 640).
function hr_secours(p = {}) {
  const v = p.v || 1;
  if (v === 1) return svg(640, 400, 'Photo de l’escalier de secours métallique vu de l’impasse du Four', `
    ${R(0, 0, 640, 400, '#b9b4aa')}${R(330, 0, 310, 400, '#8d8679')}${Array.from({ length: 3 }, (_, i) => R(360 + i * 90, 40 + (i % 2) * 120, 50, 70, '#4c5560')).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<line x1="${120 + i * 20}" y1="${380 - i * 34}" x2="${170 + i * 20}" y2="${380 - i * 34}" stroke="#333" stroke-width="5"/>`).join('')}<path d="M110,390 L310,40 M170,390 L360,50" stroke="#333" stroke-width="4"/>
    ${R(300, 20, 40, 70, '#777', 'stroke="#333" stroke-width="3"')}${T(320, 110, 'porte coupe-feu', { anchor: 'middle', size: 12 })}${T(80, 390, 'IMPASSE DU FOUR', { size: 13, weight: 700, fill: '#333' })}`);
  if (v === 2) return svg(640, 400, 'Photo du palier de secours du 2e dans la pénombre', `
    ${R(0, 0, 640, 400, '#1b1b1d')}${R(80, 60, 160, 300, '#4a4d52', 'stroke="#777" stroke-width="3"')}${R(90, 190, 140, 14, '#b7b9bc')}<circle cx="330" cy="40" r="16" fill="#444"/>${T(360, 46, 'éclairage hors service', { size: 13, fill: '#ccc' })}
    <path d="M250,360 L640,330" stroke="#333" stroke-width="2"/>${T(400, 380, 'vers le couloir du 2e →', { size: 13, fill: '#aaa' })}`);
  return svg(1000, 640, 'Palier de secours du 2e étage, dans le noir : porte coupe-feu, plafonnier, sol poussiéreux', `
    ${R(0, 0, 1000, 640, '#5d5a54')}${R(0, 470, 1000, 170, '#7b776e')}${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 137) % 1000}" cy="${490 + (i * 53) % 140}" r="2" fill="#8d897f"/>`).join('')}
    ${R(110, 120, 240, 380, '#6f747b', 'stroke="#3d4045" stroke-width="6"')}${R(130, 315, 200, 26, '#c8cacc', 'stroke="#555" stroke-width="2"')}${T(230, 160, 'SORTIE DE SECOURS', { anchor: 'middle', size: 16, weight: 700, fill: '#e8f5e8' })}
    ${R(110, 498, 240, 10, '#3d4045')}
    <g transform="translate(300 560)"><circle r="11" fill="#1f2a44" stroke="#0b1020" stroke-width="2"/><circle cx="-3" cy="-3" r="1.8" fill="#aab"/><circle cx="3" cy="-3" r="1.8" fill="#aab"/><circle cx="-3" cy="3" r="1.8" fill="#aab"/><circle cx="3" cy="3" r="1.8" fill="#aab"/><path d="M8,6 q12,8 22,4" stroke="#1f2a44" stroke-width="2" fill="none"/></g>
    <path d="M520,0 L520,70" stroke="#333" stroke-width="3"/><ellipse cx="520" cy="86" rx="22" ry="14" fill="#ddd" stroke="#888"/><path d="M506,84 q14,22 28,0" fill="#f6f2d8" stroke="#999" transform="rotate(14 520 86)"/>
    ${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${600 + i * 40}" cy="${548 + (i % 2) * 22}" rx="13" ry="6" fill="#4f4c46" transform="rotate(-8 ${600 + i * 40} ${548 + (i % 2) * 22})"/>`).join('')}
    ${R(820, 120, 150, 380, '#625f59', 'stroke="#46433e" stroke-width="4"')}${T(895, 300, 'couloir', { anchor: 'middle', size: 14, fill: '#cfc9bd' })}`);
}

// Studio A (scène à zoomer), 1000 × 640.
function hr_studio() {
  return svg(1000, 640, 'Studio A : console de l’animateur, fauteuil invité vide, vitrine vide, verrière', `
    ${R(0, 0, 1000, 640, '#2a2f36')}${R(0, 0, 1000, 140, '#3b434d')}${Array.from({ length: 8 }, (_, i) => `<path d="M${250 + i * 70},10 L${260 + i * 70},130" stroke="#5a6672" stroke-width="3"/>`).join('')}${R(250, 10, 500, 120, '#6f8497', 'opacity=".35"')}${T(500, 78, 'VERRIÈRE', { anchor: 'middle', size: 14, fill: '#cfe0ee', weight: 700 })}
    ${R(0, 500, 1000, 140, '#22262b')}
    ${R(320, 400, 360, 90, '#16191d', 'stroke="#555" stroke-width="3" rx="8"')}${Array.from({ length: 12 }, (_, i) => R(340 + i * 28, 416, 14, 40, '#333')).join('')}${R(470, 456, 60, 22, '#e2473b', 'rx="4"')}${T(500, 472, 'SÉQ. 23 h', { anchor: 'middle', size: 10, fill: '#fff', weight: 700 })}
    <path d="M520,400 L520,320 L500,300" stroke="#888" stroke-width="5" fill="none"/>${R(492, 282, 22, 30, '#444', 'rx="8"')}
    <path d="M170,500 L170,420 Q230,380 290,420 L290,500 Z" fill="#6b3a3a"/>${R(160, 470, 140, 40, '#5a3030', 'rx="10"')}
    ${R(810, 160, 100, 140, '#1c2a33', 'stroke="#9bb" stroke-width="3"')}${R(835, 238, 50, 14, '#fff8d0')}${T(860, 248, 'archives', { anchor: 'middle', size: 9 })}
    <circle cx="860" cy="90" r="22" fill="#111" stroke="#ccc" stroke-width="2"/><path d="M860,90 L860,74 M860,90 L872,96" stroke="#e33" stroke-width="3"/>
    ${R(60, 170, 120, 40, '#111', 'rx="6"')}${T(120, 196, 'ON AIR', { anchor: 'middle', size: 16, fill: '#533', weight: 700 })}`);
}

// Bureau du directeur (perquisition), 1000 × 640.
function hr_bureau() {
  return svg(1000, 640, 'Bureau du directeur : agenda ouvert, tiroir, classeurs, photo encadrée, corbeille', `
    ${R(0, 0, 1000, 640, '#3d3a36')}${R(0, 470, 1000, 170, '#2e2b27')}
    ${R(80, 140, 170, 300, '#4c3f30', 'stroke="#2b231a" stroke-width="4"')}${Array.from({ length: 5 }, (_, i) => R(92 + i * 30, 160, 24, 120, ['#3a5a8a', '#8a3a3a', '#3a7a5a', '#8a7a3a', '#5a3a8a'][i])).join('')}<rect x="140" y="215" width="40" height="30" fill="#222"/><circle cx="160" cy="230" r="8" fill="#a33"/>
    ${R(200, 380, 600, 30, '#6a4a2e')}${R(220, 410, 20, 90, '#4a321e')}${R(760, 410, 20, 90, '#4a321e')}${R(580, 410, 160, 50, '#5a3e26', 'stroke="#3a2614" stroke-width="2"')}${R(612, 410, 56, 22, '#c9b38a')}${T(640, 426, 'D. — 4', { anchor: 'middle', size: 10, weight: 700 })}
    ${R(260, 360, 90, 22, '#f4efe2', 'stroke="#888"')}<line x1="305" y1="360" x2="305" y2="382" stroke="#888"/><circle cx="300" cy="371" r="7" fill="none" stroke="#b22" stroke-width="2"/>
    ${R(740, 150, 120, 100, '#222', 'stroke="#b89a5a" stroke-width="6"')}${person(780, 240, 0.55, '#334')}${person(825, 240, 0.55, '#433')}${statuette(803, 186, 0.6)}
    <path d="M880,520 L920,520 L912,580 L888,580 Z" fill="#555"/><path d="M890,520 q10,-16 22,-4" fill="#f4efe2" stroke="#999"/>`);
}

// Appel vidéo d'autopsie, 1000 × 640.
function hr_body() {
  return svg(1000, 640, 'Appel vidéo : table d’autopsie, corps sous un drap', `
    ${R(0, 0, 1000, 640, '#1c2326')}${R(90, 220, 860, 220, '#9aa7ab', 'stroke="#56656a" stroke-width="4" rx="18"')}
    <circle cx="170" cy="315" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/>
    <path d="M230,265 C 380,240 640,240 900,280 L900,360 C 640,400 380,400 230,375 Z" fill="#e8ecec" stroke="#8a989c" stroke-width="3"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${300 + i * 90},262 q10,60 0,124" stroke="#c9d0d1" stroke-width="2" fill="none"/>`).join('')}
    <path d="M690,300 C720,320 730,340 700,350" stroke="#cbb6a4" stroke-width="16" stroke-linecap="round" fill="none"/>
    ${R(20, 20, 250, 34, '#000', 'opacity=".55" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'IML · Dr Morel · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#2e5a6a', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/><rect x="-14" y="-90" width="28" height="10" fill="#9cd" opacity=".8"/>')}`);
}

// Réalité augmentée des archives : panorama 3000 × 1000 ; « now » (rangé, aujourd'hui) et « then » (scan de la nuit).
function hr_ar(p = {}) {
  const then = p.t === 'then';
  if (then) {
    // Calque de la nuit : contours lumineux façon scan, fond transparent.
    const g = (s) => `<g fill="none" stroke="#5ff2e0" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Scan 3D de la nuit du crime superposé aux archives', `
      ${R(0, 0, 3000, 1000, '#03241f', 'opacity=".45"')}
      ${g(`<path d="M520,450 L560,380 L600,400"/><circle cx="560" cy="450" r="70" stroke-dasharray="8 6"/>`)}
      <circle cx="560" cy="450" r="60" fill="#fff3b0" opacity=".35"/>
      ${g('<path d="M880,560 L920,560 L916,520 L884,520 Z"/><path d="M930,560 L970,560 L966,520 L934,520 Z"/>')}${cup(900, 560)}${cup(950, 560)}
      ${g('<rect x="1110" y="470" width="140" height="80"/>')}${Array.from({ length: 5 }, (_, i) => `<rect x="${1090 + i * 30}" y="${500 - i * 6}" width="50" height="70" fill="#fbf8ef" stroke="#5ff2e0" stroke-width="3" transform="rotate(${-24 + i * 12} ${1115 + i * 30} 535)"/>`).join('')}
      ${g('<rect x="1560" y="390" width="80" height="50"/><path d="M1540,445 h120"/>')}${T(1600, 380, 'statuette ici', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      ${statuette(2080, 600, 2.2, true)}${g('<ellipse cx="2080" cy="590" rx="110" ry="50" stroke-dasharray="10 8"/>')}
      ${g('<path d="M2180,640 C2260,600 2360,620 2420,660" stroke-dasharray="14 10"/>')}${T(2300, 700, 'contour de la victime', { anchor: 'middle', size: 24, fill: '#5ff2e0' })}
      ${g('<rect x="2380" y="300" width="130" height="340"/>')}<rect x="2380" y="300" width="130" height="340" fill="#fff6c8" opacity=".25"/>
      ${T(1500, 120, 'SCAN IJ — 21/11/2026 — 00:40', { anchor: 'middle', size: 40, fill: '#5ff2e0', weight: 700 })}`);
  }
  return svg(3000, 1000, 'Les archives aujourd’hui, rangées après les relevés', `
    ${R(0, 0, 3000, 1000, '#4a4036')}${R(0, 700, 3000, 300, '#3a322a')}
    ${shelf(40, 160, 400, 520, 5)}${shelf(1380, 160, 460, 520, 5)}${shelf(2600, 160, 380, 520, 5)}
    ${R(700, 600, 700, 26, '#7a5d3f')}${R(720, 626, 14, 160, '#5a4430')}${R(1366, 626, 14, 160, '#5a4430')}
    <path d="M540,600 L540,430 L590,400" stroke="#222" stroke-width="8" fill="none"/><path d="M570,385 L630,410 L605,435 Z" fill="#9c8f6a"/>
    ${R(1560, 395, 80, 40, '#6c5d4a')}
    ${R(1900, 200, 460, 560, '#2a241e', 'stroke="#6a5a48" stroke-width="6"')}${T(2130, 480, 'RÉSERVE DES DISQUES', { anchor: 'middle', size: 30, fill: '#8a7a68', weight: 700 })}
    ${R(2380, 300, 130, 340, '#1d1914', 'stroke="#6a5a48" stroke-width="6"')}${R(2300, 820, 260, 40, '#ffd400', 'opacity=".8"')}${T(2430, 848, 'SCELLÉS — NE PAS ENTRER', { anchor: 'middle', size: 22, weight: 700 })}
    ${T(1500, 120, 'AUJOURD’HUI — 21/11/2026', { anchor: 'middle', size: 40, fill: '#d9cfbf', weight: 700 })}`);
}

// Manteau saisi (planche C05), 640 × 400.
function hr_manteau(p = {}) {
  if (p.shoes) return svg(640, 400, 'Photo de chaussures de ville à semelle lisse, poussière grise', `${R(0, 0, 640, 400, '#d8d4cc')}<path d="M120,260 q20,-60 120,-50 q60,6 90,40 l10,30 h-220 Z" fill="#2a1d14"/><path d="M340,270 q20,-60 120,-50 q60,6 90,40 l10,30 h-220 Z" fill="#2a1d14"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${130 + (i * 37) % 420}" cy="${270 + (i * 13) % 20}" r="2.5" fill="#9b968c"/>`).join('')}`);
  return svg(640, 400, 'Photo d’un manteau bleu marine auquel il manque le troisième bouton', `
    ${R(0, 0, 640, 400, '#d8d4cc')}<path d="M220,40 L420,40 L470,380 L170,380 Z" fill="#1d2744"/><path d="M320,40 L320,380" stroke="#141b31" stroke-width="3"/>
    <path d="M270,40 L320,120 L370,40" fill="#141b31"/>
    ${[130, 190].map((y) => `<circle cx="330" cy="${y}" r="10" fill="#4a3826" stroke="#2a1e12" stroke-width="2"/>`).join('')}<path d="M330,250 l6,8 l-4,6" stroke="#2c3a66" stroke-width="2" fill="none"/>${T(360, 256, '← bouton manquant', { size: 14, fill: '#b22', weight: 700 })}
    ${[310].map((y) => `<circle cx="330" cy="${y}" r="10" fill="#4a3826" stroke="#2a1e12" stroke-width="2" opacity=".0"/>`).join('')}`);
}

// Images du film final, 800 × 450.
function hr_frame(p = {}) {
  const k = p.k || 'archives';
  const bg = (c) => R(0, 0, 800, 450, c);
  const scenes = {
    virement: () => `${bg('#20262c')}${R(240, 80, 320, 290, '#f4f1ea', 'rx="10"')}${T(400, 130, 'VIREMENT', { anchor: 'middle', size: 22, weight: 700 })}${T(400, 190, 'D. ROYER', { anchor: 'middle', size: 20 })}${T(400, 250, '4 000,00 €', { anchor: 'middle', size: 34, weight: 700, fill: '#a22' })}${T(400, 310, '« remboursement »', { anchor: 'middle', size: 16 })}`,
    statuette: () => `${bg('#3a3128')}${shelf(80, 60, 640, 330, 3)}${statuette(400, 270, 1.6)}${person(250, 400, 1.2, '#2b3a46')}`,
    hall: () => `${bg('#2c2f33')}${R(300, 120, 200, 260, '#495056')}${R(360, 200, 80, 180, '#1b1f22')}${person(420, 400, 1.3, '#1d2744')}<circle cx="120" cy="60" r="16" fill="#d33"/>${T(145, 66, 'CAM HALL 22:31', { size: 16, fill: '#eee' })}`,
    sms: () => `${bg('#111')}${R(300, 40, 200, 370, '#222', 'rx="24" stroke="#555" stroke-width="4"')}${R(320, 140, 160, 60, '#2e7d4f', 'rx="12"')}${T(400, 176, '23 h. Escalier. Ouvre.', { anchor: 'middle', size: 13, fill: '#fff' })}`,
    studio: () => `${bg('#2a2f36')}${R(220, 260, 360, 90, '#16191d', 'rx="8"')}${R(370, 300, 60, 22, '#e2473b')}${person(400, 250, 1.1, '#5a4a3a')}${cup(600, 330)}${cup(630, 330)}`,
    secours: () => `${bg('#121214')}${R(120, 60, 200, 330, '#4a4d52')}${R(130, 220, 180, 16, '#b7b9bc')}${person(240, 400, 1.2, '#3b3b44')}${person(380, 400, 1.2, '#1d2744')}<circle cx="300" cy="392" r="6" fill="#4a3826"/>`,
    archives: () => `${bg('#2f2820')}${shelf(560, 60, 200, 300, 4)}${R(140, 260, 380, 16, '#7a5d3f')}${cup(260, 260)}${cup(290, 260)}${person(220, 420, 1.3, '#5a4a3a')}${person(430, 420, 1.3, '#1d2744')}${T(400, 40, 'Vous êtes tombé ?', { anchor: 'middle', size: 18, fill: '#5ff2e0' })}`,
    garnier: () => `${bg('#2f2820')}${R(300, 90, 200, 300, '#1d1914', 'stroke="#6a5a48" stroke-width="4"')}${R(300, 384, 200, 6, '#ffe9a0')}${person(560, 400, 1.2, '#2b3a46')}`,
    escalier: () => `${bg('#8d8679')}${Array.from({ length: 10 }, (_, i) => `<line x1="${200 + i * 26}" y1="${420 - i * 36}" x2="${260 + i * 26}" y2="${420 - i * 36}" stroke="#333" stroke-width="5"/>`).join('')}${person(330, 300, 1, '#1d2744')}`,
    prog: () => `${bg('#22252b')}${R(250, 90, 300, 190, '#0e1a26', 'stroke="#456" stroke-width="4"')}${T(400, 170, 'NB_2026-11-13_seg3.wav', { anchor: 'middle', size: 16, fill: '#9fe' })}${T(400, 210, 'Insertion à 23:31:40', { anchor: 'middle', size: 14, fill: '#9fe' })}${person(400, 430, 1.2, '#4a3a5a')}`,
    pluie: () => `${bg('#0d1a2c')}<circle cx="650" cy="90" r="40" fill="#f4f1d0"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${(i * 53) % 260}" r="1.6" fill="#fff"/>`).join('')}${R(240, 280, 320, 120, '#333', 'rx="16"')}${T(400, 350, '« Il pleut des cordes… »', { anchor: 'middle', size: 20, fill: '#eee' })}`,
    fin: () => `${bg('#2c2f33')}${R(0, 300, 800, 150, '#3a3e43')}${person(300, 400, 1.2, '#1d2744')}${person(520, 400, 1.2, '#2b3a46')}`
  };
  return svg(800, 450, 'Reconstitution', (scenes[k] || scenes.archives)());
}

export const VALCROZE = { hr_plan, hr_carte, hr_archives, hr_statuette, hr_secours, hr_studio, hr_bureau, hr_body, hr_ar, hr_manteau, hr_frame };
