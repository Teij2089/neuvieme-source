// Illustrations de l'épisode « Vin d'honneur » (château de Malbrune). Vectorielles, sobres.
// Les scènes (vh_regie, vh_escalier v3, vh_chai), le corps (vh_body) et la réalité augmentée (vh_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/vin-d-honneur/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const person = (x, y, s = 1, c = '#333', skin = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${skin || c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/></g>`;
const bride = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="#c99a7a"/><path d="M-14,-76 h28 L12,-40 L44,40 L-44,40 L-12,-40 Z" fill="#f6f3ec" stroke="#cfc8ba"/><path d="M-12,-100 q-22,40 -20,90" stroke="#fff" stroke-width="6" fill="none" opacity=".6"/></g>`;
// Flûte posée : (x, y) = centre du pied.
const flute = (x, y, s = 1, wine = 0.5, c = '#dfe9ec') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9,-72 L9,-72 L6,-30 Q0,-24 -6,-30 Z" fill="${c}" opacity=".45" stroke="#cfdadd" stroke-width="1.5"/>${wine ? `<path d="M-7.5,${-34 - 32 * wine} L7.5,${-34 - 32 * wine} L6,-30 Q0,-24 -6,-30 Z" fill="#e3c257"/>` : ''}<path d="M0,-26 V0" stroke="#cfdadd" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="12" ry="3.5" fill="${c}" opacity=".8"/></g>`;
const clock = (x, y, r, h, m, o = {}) => { const a = (v) => (v * Math.PI) / 180; const H = a((h % 12) * 30 + m / 2), M = a(m * 6); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.face || '#f4f1ea'}" stroke="${o.rim || '#2c2620'}" stroke-width="${r / 10}"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${x + Math.sin(a(i * 30)) * r * 0.8}" y1="${y - Math.cos(a(i * 30)) * r * 0.8}" x2="${x + Math.sin(a(i * 30)) * r * 0.9}" y2="${y - Math.cos(a(i * 30)) * r * 0.9}" stroke="#2c2620" stroke-width="${r / 25}"/>`).join('')}<path d="M${x},${y} L${x + Math.sin(H) * r * 0.5},${y - Math.cos(H) * r * 0.5}" stroke="#111" stroke-width="${r / 12}" stroke-linecap="round"/><path d="M${x},${y} L${x + Math.sin(M) * r * 0.75},${y - Math.cos(M) * r * 0.75}" stroke="#111" stroke-width="${r / 18}" stroke-linecap="round"/>`; };
const magnum = (x, y, s = 1, label = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9,-120 h18 v36 q17,12 17,34 V0 H-26 V-50 q0,-22 17,-34 Z" fill="#1f2d22" stroke="#0d140f" stroke-width="2"/>${R(-10, -124, 20, 16, '#7a1f33')}${label ? `${R(-22, -46, 44, 34, '#efe3c4', 'stroke="#a8946a"')}${T(0, -25, label, { anchor: 'middle', size: 13, weight: 700, fill: '#5a1626' })}` : ''}</g>`;
const stones = (x, y, w, h, c1, c2, bw = 60, bh = 30) => { let s = R(x, y, w, h, c1); for (let j = 0; j * bh < h; j++) { s += `<line x1="${x}" y1="${y + j * bh}" x2="${x + w}" y2="${y + j * bh}" stroke="${c2}" stroke-width="2"/>`; for (let i = 0; i * bw < w; i++) { const xx = x + i * bw + (j % 2 ? bw / 2 : 0); if (xx > x && xx < x + w) s += `<line x1="${xx}" y1="${y + j * bh}" x2="${xx}" y2="${Math.min(y + h, y + (j + 1) * bh)}" stroke="${c2}" stroke-width="2"/>`; } } return s; };

// Plan du château (pièce A04), 760 × 520.
function vh_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 11, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 12, sub, { anchor: 'middle', size: 9 }) : ''}`;
  return svg(760, 520, 'Plan du château de Malbrune : salle de bal, régie, salons, cour, passage de la chapelle, tour de l’Horloge, douves, pont', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'CHÂTEAU DE MALBRUNE — PLAN DES RÉCEPTIONS 2027', { size: 13, weight: 700 })}
    ${room(30, 60, 150, 80, 'SALON D’HONNEUR', 'téléphone fixe', '#f4f1ea')}${room(30, 150, 150, 80, 'PETIT SALON', 'photomaton', '#f4f1ea')}${room(30, 240, 150, 80, 'CUISINE', 'escalier du chai', '#f4f1ea')}
    ${room(190, 120, 190, 130, 'SALLE DE BAL', 'piste · vestiaire', '#efe6d2')}${room(190, 260, 190, 60, 'RÉGIE', 'cabine vitrée', '#e8e4dc')}
    ${room(190, 60, 340, 50, 'PASSAGE DE LA CHAPELLE', 'réservé à la famille — fermé à clé', '#e2dccf')}
    ${room(390, 120, 140, 200, 'COUR D’HONNEUR', 'porche des fumeurs', '#eef1ec')}
    <circle cx="590" cy="130" r="58" fill="#ddd" stroke="#222" stroke-width="3"/>${T(590, 122, 'TOUR DE', { anchor: 'middle', size: 11, weight: 700 })}${T(590, 136, 'L’HORLOGE', { anchor: 'middle', size: 11, weight: 700 })}${T(590, 152, 'galerie : 14 m', { anchor: 'middle', size: 9 })}
    ${[[270, 108, 24, 6], [524, 84, 12, 22], [524, 140, 12, 22], [376, 176, 8, 26], [376, 284, 8, 20], [270, 248, 26, 6], [176, 180, 8, 22]].map(([x, y, w, h]) => R(x, y, w, h, '#c22')).join('')}
    <path d="M665,50 C700,130 700,240 640,330" stroke="#8a9a6a" stroke-width="30" fill="none" opacity=".6"/>${T(690, 210, 'DOUVES SÈCHES', { size: 11, weight: 700, rot: 78, fill: '#3f4a2a' })}
    ${[[640, 60, 1], [655, 110, 2], [652, 168, 3], [646, 260, 4]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd75a" stroke="#222"/>${T(x, y + 4, n, { anchor: 'middle', size: 10, weight: 700 })}`).join('')}
    <path d="M460,320 L460,420" stroke="#999" stroke-width="12" stroke-dasharray="14 8"/>${R(430, 420, 60, 40, '#bbb', 'stroke="#222" stroke-width="2"')}${T(500, 445, 'PONT DE LA VERNELLE', { size: 11, weight: 700 })}
    <path d="M0,470 Q190,450 380,475 T760,470 L760,520 L0,520 Z" fill="#b8cfda"/>${T(560, 505, 'la Vernelle', { size: 12, fill: '#345' })}
    ${T(30, 356, 'Durées à pied :', { size: 10, weight: 700 })}${['bal ↔ régie, salons : 1 min', 'bal ↔ bas de la tour : 2 min', 'bas de la tour ↔ galerie : 2 min', 'régie ↔ galerie : 4 min', 'petit salon ↔ galerie : 5 min', 'pont ↔ galerie : 6 min'].map((s, i) => T(30, 372 + i * 14, s, { size: 9.5 })).join('')}`);
}

// Carte du château (écran Carte), 1000 × 680.
function vh_carte() {
  return svg(1000, 680, 'Le château de Malbrune sur son île, entre les deux bras de la rivière en crue', `
    ${R(0, 0, 1000, 680, '#93b2c0')}${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 173) % 960},${20 + i * 26} q20,-8 40,0 t40,0" stroke="#b9d0da" stroke-width="3" fill="none"/>`).join('')}
    <path d="M190,70 Q520,0 880,40 Q990,240 950,520 Q900,680 600,672 L60,672 Q-10,560 60,480 Q160,300 190,70 Z" fill="#b9c28f"/>
    ${R(170, 260, 480, 270, '#e6dac2', 'stroke="#6b5a48" stroke-width="5"')}<path d="M160,262 L240,170 L580,170 L660,262 Z" fill="#5c6470" stroke="#333a44" stroke-width="4"/>
    ${Array.from({ length: 7 }, (_, i) => R(195 + i * 64, 285, 24, 36, '#f7e3a0', 'stroke="#6b5a48"')).join('')}${Array.from({ length: 7 }, (_, i) => R(195 + i * 64, 395, 24, 40, '#f7e3a0', 'stroke="#6b5a48"')).join('')}
    ${R(650, 430, 110, 100, '#d8cfbd', 'stroke="#6b5a48" stroke-width="3"')}
    ${stones(740, 90, 120, 440, '#d3c6ad', '#b7a88c', 40, 26)}<path d="M728,92 L800,10 L872,92 Z" fill="#5c6470" stroke="#333a44" stroke-width="4"/>${clock(800, 215, 34, 12, 20)}
    ${R(728, 160, 144, 12, '#efe7d6', 'stroke="#6b5a48"')}<path d="M700,560 Q800,640 960,560" stroke="#75814d" stroke-width="44" fill="none"/>
    ${R(50, 530, 130, 90, '#d9e8e6', 'stroke="#5f7f7a" stroke-width="4"')}<path d="M46,532 Q115,470 184,532" fill="#cfe2df" stroke="#5f7f7a" stroke-width="4"/>
    <path d="M620,672 L640,540" stroke="#cbbf9f" stroke-width="22"/>${T(330, 656, 'chai (sous-sol)', { anchor: 'end', size: 13, fill: '#4c4a34' })}
    ${T(80, 40, 'la Vernelle, en crue', { size: 16, fill: '#21414f' })}${T(420, 240, 'CHÂTEAU DE MALBRUNE', { anchor: 'middle', size: 17, weight: 700, fill: '#eee' })}`);
}

// Le parapet (planche A03) : v1 flûte et second rond, v2 chaux frottée, 640 × 400.
function vh_galerie(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo de la face intérieure du parapet : une large bande de chaux frottée à hauteur de reins', `
    ${R(0, 0, 640, 60, '#1b222b')}${R(0, 60, 640, 34, '#efe4da')}${stones(0, 94, 640, 306, '#cbbca6', '#ead6cc', 90, 46)}
    <rect x="180" y="150" width="280" height="70" rx="30" fill="#f3e7e0" opacity=".9"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${190 + i * 22},${165 + (i % 3) * 14} h40" stroke="#d6bfb4" stroke-width="3"/>`).join('')}
    <path d="M180,240 h280 M180,232 v16 M460,232 v16" stroke="#111" stroke-width="2"/>${T(320, 262, '60 cm', { anchor: 'middle', size: 16, weight: 700 })}${T(320, 82, 'dessus du parapet : aucune trace de pied', { anchor: 'middle', size: 14 })}`);
  return svg(640, 400, 'Photo du dessus du parapet : une flûte de champagne et un second rond humide', `
    ${R(0, 0, 640, 170, '#1b222b')}<ellipse cx="320" cy="150" rx="340" ry="40" fill="#39434f" opacity=".7"/>${R(0, 170, 640, 120, '#efe4da')}${stones(0, 290, 640, 110, '#cbbca6', '#ead6cc', 90, 46)}
    ${flute(210, 240, 1.9, 0.5)}<ellipse cx="410" cy="238" rx="25" ry="8" fill="none" stroke="#a99484" stroke-width="4"/><path d="M430,222 L470,196" stroke="#111" stroke-width="2"/>${T(474, 194, 'second rond', { size: 15, weight: 700 })}
    ${R(528, 226, 60, 14, '#222', 'rx="3"')}${T(558, 262, 'téléphone', { anchor: 'middle', size: 12 })}`);
}
function vh_projecteur() {
  return svg(640, 400, 'Photo du projecteur numéro 3, verre et lampe brisés, dans l’herbe des douves', `
    ${R(0, 0, 640, 400, '#2c3426')}${stones(0, 0, 640, 130, '#595347', '#45403a', 80, 32)}${Array.from({ length: 70 }, (_, i) => `<path d="M${(i * 47) % 640},${200 + (i * 31) % 190} l${(i % 5) - 2},-16" stroke="#5e6d45" stroke-width="3"/>`).join('')}
    <g transform="translate(320 250) rotate(-12)">${R(-80, -50, 160, 90, '#33383c', 'rx="8" stroke="#111" stroke-width="4"')}<path d="M-66,-38 L-20,-38 L-34,-8 L4,-20 L-6,26 L-66,26 Z M20,-38 L66,-38 L66,26 L30,26 L44,-4 Z" fill="#aebfc4"/></g>
    ${[[230, 330], [270, 345], [420, 320], [455, 340], [380, 350]].map(([x, y]) => `<path d="M${x},${y} l14,-8 l4,12 Z" fill="#cfdadd"/>`).join('')}${R(30, 30, 60, 34, '#ffd400')}${T(60, 54, 'N° 3', { anchor: 'middle', size: 16, weight: 700 })}`);
}

// Escalier à vis : v1 les deux portes, v2 le noir (640 × 400) ; v3 pour la lampe (1000 × 640).
function vh_escalier(p = {}) {
  const v = p.v || 1;
  const door = (x, y, w, h, s) => `<path d="M${x},${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z" fill="#6b4a30" stroke="#2f2015" stroke-width="5"/><circle cx="${x + w - 16}" cy="${y + h * 0.6}" r="5" fill="#d8c27a"/>${s ? T(x + w / 2, y + h + 24, s, { anchor: 'middle', size: 14, fill: '#eee' }) : ''}`;
  if (v === 1) return svg(640, 400, 'Photo du bas de la tour : deux portes, celle de la cour et celle de la chapelle, et le départ de l’escalier', `
    ${stones(0, 0, 640, 400, '#5d574d', '#4a453d', 80, 36)}${door(60, 110, 130, 220, 'cour')}${door(480, 160, 90, 170, 'chapelle')}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${250 + i * 8},${340 - i * 40} h${170 - i * 14} v24 h-${170 - i * 14} Z" fill="${i % 2 ? '#8f8778' : '#a0988a'}" stroke="#3a352e"/>`).join('')}`);
  if (v === 2) return svg(640, 400, 'Photo de l’escalier à vis plongé dans le noir', `
    ${R(0, 0, 640, 400, '#111214')}${Array.from({ length: 9 }, (_, i) => `<path d="M320,${360 - i * 36} L${150 + i * 6},${340 - i * 38} L${150 + i * 6},${326 - i * 38} L320,${342 - i * 36} Z" fill="#24262a"/>`).join('')}${R(312, 20, 18, 350, '#2f3136')}${T(480, 60, 'pas d’éclairage', { anchor: 'middle', size: 14, fill: '#aaa' })}`);
  return svg(1000, 640, 'Escalier à vis dans le noir : meurtrière, noyau de pierre, petite porte, interrupteur', `
    ${stones(0, 0, 1000, 640, '#6d675c', '#575148', 90, 44)}
    ${Array.from({ length: 9 }, (_, i) => `<path d="M560,${620 - i * 62} L${330 + i * 14},${600 - i * 64} v-22 L560,${598 - i * 62} Z" fill="${i % 2 ? '#8b8475' : '#989182'}" stroke="#3a352e" stroke-width="2"/>`).join('')}
    ${R(560, 0, 80, 640, '#a29a8a', 'stroke="#4a453d" stroke-width="3"')}<path d="M585,330 q8,-40 22,-62" stroke="#f0dcd2" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${R(232, 320, 56, 120, '#1a1b1d', 'stroke="#46413a" stroke-width="6"')}${flute(260, 432, 0.9, 0)}
    ${door(790, 380, 120, 220, '')}${R(838, 494, 24, 14, '#c9c3b2', 'rx="3"')}
    ${R(126, 162, 28, 36, '#ddd', 'stroke="#888" rx="3"')}<circle cx="140" cy="180" r="6" fill="#aaa"/>${R(108, 206, 66, 18, '#f4f1ea')}${T(141, 219, 'mardi', { anchor: 'middle', size: 11 })}`);
}

// Perquisition (C05) : v1 la jaquette, v2 l'étiquette de flûte, 640 × 400.
function vh_jaquette(p = {}) {
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo d’une petite étiquette nominative pliée en quatre', `${R(0, 0, 640, 400, '#8f9197')}<g transform="rotate(-6 320 200)">${R(170, 120, 300, 150, '#fbf7ec', 'stroke="#b9ad92" stroke-width="3"')}<path d="M320,120 V270 M170,195 H470" stroke="#d3c8ae" stroke-width="3"/>${T(320, 178, 'Diane &amp; Maxence', { anchor: 'middle', size: 18, fill: '#9a7b2f' })}${T(320, 235, 'Aurélien', { anchor: 'middle', size: 34, weight: 700, fill: '#3a2f22' })}</g>`);
  return svg(640, 400, 'Photo d’une jaquette grise dont les avant-bras sont tachés de blanc rosé', `${R(0, 0, 640, 400, '#cfc4b0')}
    <path d="M250,60 L390,60 L430,100 L420,340 L370,360 L320,200 L270,360 L220,340 L210,100 Z" fill="#7d828a" stroke="#4f545b" stroke-width="4"/><path d="M280,60 L320,170 L360,60" fill="#8f949c" stroke="#4f545b" stroke-width="3"/>
    <path d="M212,100 L110,230 L150,262 L230,170 Z M428,100 L530,230 L490,262 L410,170 Z" fill="#7d828a" stroke="#4f545b" stroke-width="4"/>
    ${[[146, 218, -52], [494, 218, 52]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="44" ry="17" transform="rotate(${a} ${x} ${y})" fill="#f4e2d9"/>`).join('')}`);
}

// Régie (scène à zoomer), 1000 × 640.
function vh_regie() {
  return svg(1000, 640, 'La régie : trois horloges, console, planning, micro, chargeur, fenêtre sur la cour', `
    ${R(0, 0, 1000, 640, '#3b3f48')}${R(0, 540, 1000, 100, '#2a2d34')}
    ${clock(380, 110, 42, 3, 5)}${T(380, 172, 'Château', { anchor: 'middle', size: 13, fill: '#eee' })}${clock(500, 110, 42, 10, 5)}${T(500, 172, 'Montréal', { anchor: 'middle', size: 13, fill: '#eee' })}${clock(620, 110, 42, 2, 5)}${T(620, 172, 'UTC', { anchor: 'middle', size: 13, fill: '#eee' })}${R(340, 178, 82, 18, '#ffe98a')}${T(381, 191, '3 h → 2 h !!!', { anchor: 'middle', size: 11, weight: 700 })}
    ${R(790, 120, 180, 200, '#1c2733', 'stroke="#c9c3b2" stroke-width="8"')}<path d="M880,130 q34,90 24,180 h-48 q-10,-90 24,-180 Z" fill="#2f4a35"/><path d="M790,300 h180" stroke="#59606b" stroke-width="10"/>
    ${R(120, 440, 760, 30, '#6b4a30')}${R(150, 470, 16, 90, '#4a3220')}${R(830, 470, 16, 90, '#4a3220')}
    ${R(400, 370, 270, 70, '#1d1f24', 'rx="8" stroke="#666" stroke-width="3"')}${Array.from({ length: 10 }, (_, i) => `${R(418 + i * 25, 384, 4, 44, '#555')}${R(413 + i * 25, 390 + (i * 17) % 30, 14, 8, ['#d44', '#4b8', '#dd4'][i % 3])}`).join('')}
    ${R(245, 350, 110, 90, '#f4f1ea', 'stroke="#aaa"')}${Array.from({ length: 6 }, (_, i) => `<line x1="255" y1="${366 + i * 12}" x2="${330 + (i % 3) * 7}" y2="${366 + i * 12}" stroke="#667" stroke-width="2"/>`).join('')}<path d="M285,402 h40" stroke="#c9b9a0" stroke-width="6"/>
    <path d="M180,300 V440 M150,440 h60" stroke="#999" stroke-width="7"/>${R(168, 268, 24, 44, '#222', 'rx="11" stroke="#888" stroke-width="2"')}${R(150, 322, 62, 18, '#ffe98a')}${T(181, 335, '2 h 38', { anchor: 'middle', size: 11, weight: 700 })}
    ${R(706, 418, 28, 22, '#111', 'rx="4"')}<circle cx="720" cy="428" r="4" fill="#5d5"/><path d="M734,430 q50,-20 60,10" stroke="#111" stroke-width="4" fill="none"/>`);
}

// Réserve du chai (perquisition), 1000 × 640.
function vh_chai() {
  return svg(1000, 640, 'Réserve du chai : magnums sans étiquette, caisses, rouleau d’étiquettes, bassine, niche vide, registre', `
    ${stones(0, 0, 1000, 640, '#6a6155', '#554d43', 100, 46)}<path d="M0,170 Q500,-90 1000,170" fill="none" stroke="#7d7365" stroke-width="26"/>${R(0, 530, 1000, 110, '#40392f')}
    ${R(110, 340, 350, 14, '#5a4028')}${Array.from({ length: 6 }, (_, i) => magnum(145 + i * 56, 338, 0.85)).join('')}${R(110, 440, 350, 14, '#5a4028')}
    ${R(120, 462, 84, 40, '#7a3b2a', 'stroke="#3a1a10" stroke-width="3"')}${T(162, 487, '1929', { anchor: 'middle', size: 13, fill: '#f0e2c0' })}${R(110, 502, 350, 14, '#5a4028')}
    <ellipse cx="520" cy="452" rx="52" ry="14" fill="#5a3418" stroke="#9a9a9a" stroke-width="5"/><path d="M468,454 q8,54 52,54 t52,-54" fill="#9a9a9a"/>${[[500, 450], [520, 454], [540, 449]].map(([x, y]) => R(x - 5, y - 5, 10, 9, '#c79a5e', 'rx="2"')).join('')}
    ${R(620, 440, 180, 90, '#8a6238', 'stroke="#4a3018" stroke-width="4"')}${T(710, 492, 'MALBRUNE', { anchor: 'middle', size: 15, weight: 700, fill: '#3a2410' })}<circle cx="700" cy="420" r="20" fill="#efe3c4" stroke="#a8946a" stroke-width="3"/><circle cx="700" cy="420" r="7" fill="#6a6155"/><path d="M719,426 h52 v-20 h-50" fill="#efe3c4" stroke="#a8946a"/>${T(746, 421, '1929', { anchor: 'middle', size: 11, weight: 700, fill: '#5a1626' })}
    <path d="M810,260 V180 A50 50 0 0 1 910 180 V260 Z" fill="#26211b" stroke="#8a7f6e" stroke-width="5"/><ellipse cx="860" cy="252" rx="24" ry="5" fill="#4a4238"/>${R(826, 268, 68, 26, '#23282a', 'stroke="#777"')}${T(860, 286, '1929', { anchor: 'middle', size: 14, fill: '#ddd' })}`);
}

// Examen du corps en appel vidéo : silhouette sous un drap, 1000 × 640.
function vh_body() {
  return svg(1000, 640, 'Appel vidéo : l’orangerie, corps sous un drap entre deux citronniers', `
    ${R(0, 0, 1000, 640, '#22302b')}${Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 110}" y1="0" x2="${60 + i * 110}" y2="200" stroke="#3b514a" stroke-width="8"/>`).join('')}<line x1="0" y1="100" x2="1000" y2="100" stroke="#3b514a" stroke-width="8"/>
    ${[[60, 210], [945, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="56" fill="#3f6a44"/>${[[-20, -10], [18, 12], [6, -28]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="8" fill="#e8cf4a"/>`).join('')}`).join('')}
    ${R(90, 230, 860, 220, '#8a979b', 'stroke="#56656a" stroke-width="4" rx="18"')}<circle cx="170" cy="318" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/><path d="M130,300 q40,-50 82,0" fill="#9a9a96"/>
    <path d="M230,268 C 380,240 640,240 850,280 L850,362 C 640,402 380,402 230,378 Z" fill="#e8ecec" stroke="#8a989c" stroke-width="3"/>${R(850, 296, 58, 52, '#2b211b', 'rx="14"')}
    <path d="M560,372 q40,26 80,0" stroke="#c9a24b" stroke-width="4" fill="none" stroke-dasharray="5 3"/>
    ${R(20, 20, 300, 34, '#000', 'opacity=".55" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'Rochebrac · Dr Vauclair · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#2e5a6a', '#c99a7a')}`);
}

// Réalité augmentée de la galerie : panorama 3000 × 1000 ; « now » (après la pluie) et « then » (cette nuit).
function vh_ar(p = {}) {
  if (p.t === 'then') {
    const g = (s) => `<g fill="none" stroke="#5ff2e0" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Panorama de la nuit superposé à la galerie de l’Horloge', `
      ${R(0, 0, 3000, 1000, '#03241f', 'opacity=".45"')}
      ${g('<circle cx="600" cy="440" r="120"/>')}${T(600, 610, 'arrêtée', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      ${R(1010, 506, 62, 30, '#111', 'rx="6" stroke="#5ff2e0" stroke-width="3"')}${R(1016, 511, 50, 20, '#bfe')}
      ${flute(1330, 540, 1.7, 0.5)}${g('<ellipse cx="1530" cy="536" rx="24" ry="8"/>')}${T(1530, 500, 'second rond', { anchor: 'middle', size: 24, fill: '#5ff2e0' })}
      ${R(1770, 575, 180, 40, '#f4e2d9', 'rx="18" opacity=".9"')}${g('<path d="M1730,548 h50 M1940,548 h50" stroke-width="16" stroke-linecap="round"/>')}
      ${g('<path d="M2300,400 h160 v130 h-160 Z"/>')}${Array.from({ length: 4 }, (_, i) => R(2315 + i * 36, 440, 22, 50, '#ffe28a')).join('')}
      ${T(1500, 250, 'PANORAMA — 31/10/2027 — 04:55', { anchor: 'middle', size: 40, fill: '#5ff2e0', weight: 700 })}`);
  }
  return svg(3000, 1000, 'La galerie de l’Horloge aujourd’hui, lavée par la pluie', `
    ${R(0, 0, 3000, 1000, '#aab4b8')}<path d="M0,430 Q800,360 1500,420 T3000,400 V560 H0 Z" fill="#7f8e78"/>
    ${stones(0, 0, 900, 1000, '#b5a88f', '#9c8f77', 120, 60)}<circle cx="600" cy="440" r="120" fill="#e9e2d0" stroke="#5a4f3c" stroke-width="12"/><circle cx="600" cy="440" r="14" fill="#5a4f3c"/><path d="M600,440 L600,340 M600,440 L650,480" stroke="#5a4f3c" stroke-width="10"/>
    ${R(900, 540, 2100, 26, '#e9ddd2')}${stones(900, 566, 2100, 200, '#c4b49c', '#dcc9bd', 120, 50)}${R(0, 766, 3000, 234, '#8b8273')}
    ${[900, 2180, 2560, 2940].map((x) => R(x, 180, 60, 386, '#b5a88f', 'stroke="#8c8069" stroke-width="4"')).join('')}${R(880, 140, 2120, 44, '#8f836c')}
    ${R(2270, 420, 220, 120, '#d8cbb0', 'stroke="#8c8069" stroke-width="4"')}${Array.from({ length: 4 }, (_, i) => R(2295 + i * 46, 450, 26, 50, '#6f7f88')).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${1050 + i * 270}" cy="${840 + (i % 3) * 34}" rx="70" ry="10" fill="#a7b2b6" opacity=".7"/>`).join('')}
    ${T(1500, 90, 'AUJOURD’HUI — après la pluie', { anchor: 'middle', size: 40, fill: '#2d3436', weight: 700 })}`);
}

// Images du film final, 800 × 450.
function vh_frame(p = {}) {
  const k = p.k || 'galerie';
  const bg = (c) => R(0, 0, 800, 450, c);
  const hall = () => `${bg('#4a3626')}${R(0, 350, 800, 100, '#8a623c')}<path d="M400,0 V60 M320,90 h160" stroke="#d8b65a" stroke-width="6"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="${320 + i * 40}" cy="80" r="9" fill="#ffe9a8"/>`).join('')}`;
  const S = {
    etiquettes: () => `${bg('#3f382f')}${R(0, 340, 800, 110, '#5a4028')}${magnum(400, 340, 1.9, '1929')}${[200, 270, 540, 610].map((x) => magnum(x, 340, 1.2)).join('')}`,
    degustation: () => `${hall()}${person(270, 390, 1.5, '#1e1e22', '#c99a7a')}${flute(318, 322, 1.2, 0.8)}${person(540, 390, 1.5, '#7d828a', '#c99a7a')}`,
    valse: () => `${hall()}${person(375, 390, 1.6, '#1d2433', '#c99a7a')}${bride(440, 390, 1.5)}${R(640, 40, 120, 80, '#111', 'stroke="#888" stroke-width="4"')}<circle cx="700" cy="72" r="16" fill="#c99a7a"/>${T(700, 112, 'Montréal', { anchor: 'middle', size: 13, fill: '#eee' })}`,
    micro: () => `${hall()}<path d="M400,210 V380 M350,382 h100" stroke="#aaa" stroke-width="8"/>${R(386, 160, 28, 60, '#222', 'rx="14" stroke="#999" stroke-width="3"')}<path d="M330,20 L470,20 L540,400 L260,400 Z" fill="#fff6d0" opacity=".16"/>`,
    galerie: () => `${bg('#141b26')}${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 131) % 800}" cy="${(i * 47) % 200}" r="1.5" fill="#fff" opacity=".6"/>`).join('')}${person(330, 330, 1.5, '#1e1e22', '#b08a70')}${person(520, 330, 1.5, '#7d828a', '#b08a70')}${stones(0, 300, 800, 150, '#8c8170', '#a59888', 90, 40)}${flute(400, 304, 1, 0.5)}${flute(440, 304, 1, 0.3)}`,
    vestiaire: () => `${bg('#4a3626')}${R(120, 90, 560, 10, '#c9a24b')}${[190, 270, 530, 610].map((x, i) => `<path d="M${x},100 l-34,30 v150 h68 v-150 Z" fill="${['#222', '#3a2a2a', '#1f2b3a', '#333'][i]}"/>`).join('')}<path d="M400,100 l-46,34 v180 h92 v-180 Z" fill="#7d828a"/><path d="M354,220 v60 M446,220 v60" stroke="#f4e2d9" stroke-width="16"/>${R(385, 130, 30, 24, '#fff')}${T(400, 147, '61', { anchor: 'middle', size: 14, weight: 700 })}`,
    regie: () => `${bg('#2b2f38')}${clock(260, 110, 48, 2, 53)}${clock(400, 110, 48, 8, 53)}${clock(540, 110, 48, 0, 53)}${R(100, 330, 600, 120, '#1d1f24')}${R(370, 312, 60, 20, '#5ff2e0', 'rx="4"')}${person(270, 380, 1.4, '#1f2b4a', '#c99a7a')}${person(550, 380, 1.4, '#111', '#c99a7a')}`,
    horloge: () => `${bg('#201a16')}${clock(400, 225, 170, 3, 0)}<path d="M560,110 A200 200 0 0 0 300,40" stroke="#c9a24b" stroke-width="10" fill="none"/><path d="M300,40 l26,-16 l-4,32 Z" fill="#c9a24b"/>`,
    message: () => `${bg('#15181d')}${R(290, 40, 220, 370, '#0b0c0e', 'rx="24" stroke="#777" stroke-width="5"')}${R(308, 80, 184, 280, '#e9eef0')}${R(322, 140, 156, 96, '#9fd3c7', 'rx="12"')}${['Rejoins-moi', 'à la tour', 'à 2 h 35.'].map((s, i) => T(400, 168 + i * 24, s, { anchor: 'middle', size: 16 })).join('')}${T(400, 108, '02:12', { anchor: 'middle', size: 18, weight: 700 })}`,
    marie: () => `${bg('#1c2430')}<ellipse cx="400" cy="250" rx="460" ry="90" fill="#59636f" opacity=".5"/>${person(400, 330, 1.6, '#1d2433', '#b08a70')}${stones(0, 320, 800, 130, '#8c8170', '#a59888', 90, 40)}${flute(560, 324, 1.1, 0.5)}${R(610, 306, 44, 16, '#111', 'rx="3" stroke="#5ff2e0" stroke-width="2"')}`,
    photomaton: () => `${bg('#5a1626')}${R(300, 20, 200, 410, '#fff')}${[0, 1, 2, 3].map((i) => `${R(314, 32 + i * 90, 172, 80, '#c9d2d6')}<g>${[345, 385, 425, 460].map((x, j) => `<circle cx="${x}" cy="${72 + i * 90 + ((i + j) % 2) * 8}" r="13" fill="#c99a7a"/>${R(x - 15, 86 + i * 90 + ((i + j) % 2) * 8, 30, 18, ['#1f2b4a', '#3a5a4a', '#7a3a4a', '#444'][j])}`).join('')}</g>`).join('')}${T(400, 416, '02:41 — n° 214', { anchor: 'middle', size: 18, weight: 700 })}`,
    fin: () => `${bg('#c9d3d6')}<path d="M0,300 Q400,270 800,300 V450 H0 Z" fill="#7fa0ae"/><path d="M80,330 Q400,210 720,330" stroke="#8c8069" stroke-width="34" fill="none"/>${stones(560, 60, 90, 190, '#d3c6ad', '#b7a88c', 45, 26)}<path d="M550,62 L605,10 L660,62 Z" fill="#5c6470"/>${clock(605, 110, 26, 12, 20)}${R(370, 210, 90, 18, '#d33')}${R(400, 210, 30, 18, '#fff')}${person(340, 262, 0.7, '#26324a')}`
  };
  return svg(800, 450, 'Reconstitution', (S[k] || S.galerie)());
}

export const MALBRUNE = { vh_plan, vh_carte, vh_galerie, vh_projecteur, vh_escalier, vh_jaquette, vh_regie, vh_chai, vh_body, vh_ar, vh_frame };
