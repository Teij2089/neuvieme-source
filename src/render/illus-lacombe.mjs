// Illustrations de l'épisode « La Nuit des Automates » (musée Lacombe, Sainte-Aurèle). Vectorielles, sobres.
// Les scènes à zoomer (am_escalier v3, am_photo, am_tour, am_atelier) et le corps (am_body) placent leurs détails
// aux coordonnées des points chauds déclarés dans episodes/la-nuit-des-automates/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.style ? ` font-style="${o.style}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const person = (x, y, s = 1, c = '#333', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/>${extra}</g>`;
const apron = (x, y, s = 1) => person(x, y, s, '#4b4f55', '<path d="M-16,-70 h32 l4,70 h-40 Z" fill="#9aa0a6"/><circle cx="-24" cy="-22" r="6" fill="#fff"/><circle cx="24" cy="-22" r="6" fill="#fff"/><circle cx="0" cy="-92" r="14" fill="#c99a7a"/>');
const gear = (cx, cy, r, n = 12, fill = '#b08d3c', stroke = '#6b5520') => {
  const pts = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const rr = i % 2 ? r : r * 0.86; pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r * 0.25}" fill="${stroke}"/>`;
};
const clockFace = (cx, cy, r, h, m, o = {}) => {
  const ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI - Math.PI / 2; const am = m / 60 * 2 * Math.PI - Math.PI / 2;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || '#f6f2e6'}" stroke="${o.stroke || '#222'}" stroke-width="${Math.max(1.5, r / 10)}"/>${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 2 * Math.PI; return `<line x1="${(cx + r * 0.8 * Math.cos(a)).toFixed(1)}" y1="${(cy + r * 0.8 * Math.sin(a)).toFixed(1)}" x2="${(cx + r * 0.92 * Math.cos(a)).toFixed(1)}" y2="${(cy + r * 0.92 * Math.sin(a)).toFixed(1)}" stroke="#222" stroke-width="${Math.max(1, r / 18)}"/>`; }).join('')}<line x1="${cx}" y1="${cy}" x2="${(cx + r * 0.5 * Math.cos(ah)).toFixed(1)}" y2="${(cy + r * 0.5 * Math.sin(ah)).toFixed(1)}" stroke="#111" stroke-width="${Math.max(2, r / 8)}" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${(cx + r * 0.78 * Math.cos(am)).toFixed(1)}" y2="${(cy + r * 0.78 * Math.sin(am)).toFixed(1)}" stroke="#111" stroke-width="${Math.max(1.5, r / 14)}" stroke-linecap="round"/>`;
};
const keyShape = (x, y, s = 1, down = true) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${down ? 0 : 180})"><circle cx="0" cy="34" r="12" fill="none" stroke="#8a6a1e" stroke-width="6"/><rect x="-4" y="-40" width="8" height="64" fill="#b08d3c" stroke="#6b5520" stroke-width="1.5"/><circle cx="0" cy="-46" r="12" fill="#c9a14a" stroke="#6b5520" stroke-width="2"/></g>`;

// Plan du musée (pièce A04) ; avec { reco: true }, fond de la reconstitution jouée (1000 × 640).
function am_plan(p = {}) {
  if (p.reco) {
    const room = (x, y, w, h, fill = '#22292c') => R(x - w / 2, y - h / 2, w, h, fill, 'stroke="#55625f" stroke-width="2" rx="6"');
    return svg(1000, 640, 'Plan schématique du musée Lacombe, de la cour et des environs, pour la reconstitution', `
      ${R(0, 0, 1000, 640, '#14191a')}
      ${R(330, 60, 280, 540, '#1a2124', 'stroke="#3d4a47" stroke-width="2" stroke-dasharray="8 6"')}${T(470, 625, 'MUSÉE LACOMBE', { anchor: 'middle', size: 13, fill: '#6f807b', weight: 700 })}
      ${room(470, 120, 160, 70, '#2b2620')}${room(470, 250, 240, 60)}${room(470, 380, 260, 90)}${room(470, 540, 220, 70, '#262423')}
      ${room(760, 500, 150, 90, '#202826')}${room(170, 380, 150, 80, '#2a2220')}${room(900, 160, 150, 90, '#2a2420')}
      <path d="M470,155 L470,220 M470,280 L470,335 M470,425 L470,505 M580,540 L685,510" stroke="#56635f" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M245,380 L340,380" stroke="#56635f" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M835,470 C 900,400 920,300 900,205" stroke="#7b5a3a" stroke-width="4" fill="none" stroke-dasharray="10 6"/>${T(930, 330, 'A 39 · 35 min', { size: 12, fill: '#a5876a', rot: -70 })}`);
  }
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 12, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 12, sub, { anchor: 'middle', size: 10 }) : ''}`;
  return svg(760, 520, 'Plan du musée Lacombe : sous-sol, rez-de-chaussée, mezzanine et tour de l’horloge', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'MUSÉE LACOMBE DES AUTOMATES — COUPE ET PLAN', { size: 13, weight: 700 })}
    ${room(300, 40, 140, 70, 'TOUR DE L’HORLOGE', 'mécanisme · parquet', '#efe6d2')}
    ${R(360, 110, 20, 40, '#d9cdb4', 'stroke="#222"')}${T(390, 136, '14 marches de bois', { size: 10 })}
    ${room(160, 150, 420, 60, 'MEZZANINE (1er)', 'porte à code de la tour au bout', '#f4f1ea')}
    ${room(60, 230, 620, 130, 'GRANDE SALLE (rez-de-chaussée)', 'gala · buffet · estrade · table d’honneur', '#f6f3ea')}
    <path d="M200,355 L200,215 M180,355 L320,215" stroke="#222" stroke-width="2"/>${T(150, 300, 'escalier', { size: 10, weight: 700, anchor: 'end' })}${T(150, 313, 'de pierre', { size: 10, weight: 700, anchor: 'end' })}${T(150, 326, '(24 marches)', { size: 10, anchor: 'end' })}
    ${room(70, 320, 100, 36, 'VESTIAIRE', '', '#e7e2d6')}
    ${room(560, 380, 180, 90, 'ATELIER (sous-sol)', 'porte à code 01 / 03', '#e8e4dc')}
    ${R(540, 200, 14, 280, '#ddd', 'stroke="#222" stroke-dasharray="4 3"')}${T(530, 470, 'escalier de service', { size: 10, anchor: 'end', weight: 700 })}
    ${room(600, 480, 140, 34, 'COUR DE SERVICE', '', '#e4ebe6')}
    ${room(60, 380, 130, 50, 'LOGE DU GARDIEN', 'entrée principale', '#eee')}
    ${T(380, 505, 'Durées : salle ↔ mezzanine 1 min · mezzanine ↔ tour 1 min · atelier ↔ tour 3 min · atelier ↔ cour 1 min', { anchor: 'middle', size: 10 })}`);
}

// Escalier de la mezzanine : v1 vu d'en bas, v2 le palier, v3 scène à zoomer (1000 × 640).
function am_escalier(p = {}) {
  const v = p.v || 1;
  if (v === 1) return svg(640, 400, 'Photo de l’escalier de pierre vu d’en bas : marches propres, rampe de fer', `
    ${R(0, 0, 640, 400, '#d8d2c4')}${Array.from({ length: 12 }, (_, i) => R(120 + i * 22, 360 - i * 26, 300, 26, i % 2 ? '#cfc6b2' : '#c6bca6', 'stroke="#8f8673"')).join('')}
    <path d="M110,350 L380,40" stroke="#222" stroke-width="5"/>${Array.from({ length: 10 }, (_, i) => `<line x1="${130 + i * 26}" y1="${328 - i * 30}" x2="${130 + i * 26}" y2="${360 - i * 30}" stroke="#222" stroke-width="2"/>`).join('')}
    <ellipse cx="250" cy="196" rx="30" ry="6" fill="#bbb" opacity=".7"/>${T(282, 186, '12e', { size: 11 })}
    <path d="M140,392 q40,-28 110,-10 q50,10 80,-6" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>`);
  if (v === 2) return svg(640, 400, 'Photo du palier de la mezzanine : deux traînées parallèles vers la porte de la tour', `
    ${R(0, 0, 640, 400, '#cfc9bc')}${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${200 + i * 26}" x2="640" y2="${190 + i * 26}" stroke="#b3ab9b"/>`).join('')}
    ${R(470, 40, 110, 210, '#6b6156', 'stroke="#222" stroke-width="4"')}${R(556, 140, 14, 30, '#999')}${R(490, 60, 30, 40, '#ccc', 'stroke="#333"')}
    <path d="M520,260 C430,280 300,300 120,360" stroke="#7b746a" stroke-width="5" fill="none"/><path d="M548,262 C450,292 320,320 150,385" stroke="#7b746a" stroke-width="5" fill="none"/>`);
  return svg(1000, 640, 'Scène de l’escalier de pierre et du palier de la mezzanine', `
    ${R(0, 0, 1000, 640, '#d8d2c4')}${R(600, 60, 400, 150, '#cdc6b6')}${Array.from({ length: 6 }, (_, i) => `<line x1="600" y1="${120 + i * 16}" x2="1000" y2="${118 + i * 16}" stroke="#b9b09e"/>`).join('')}
    ${Array.from({ length: 16 }, (_, i) => R(210 + i * 26, 600 - i * 27, 330, 27, i % 2 ? '#cfc6b2' : '#c6bca6', 'stroke="#8f8673"')).join('')}
    <path d="M200,600 L640,150" stroke="#222" stroke-width="6"/>${Array.from({ length: 14 }, (_, i) => `<line x1="${222 + i * 30}" y1="${560 - i * 30}" x2="${222 + i * 30}" y2="${598 - i * 30}" stroke="#222" stroke-width="2"/>`).join('')}
    <ellipse cx="400" cy="395" rx="34" ry="7" fill="#aaa" opacity=".75" transform="rotate(-46 400 395)"/>
    ${R(830, 60, 70, 150, '#6b6156', 'stroke="#222" stroke-width="4"')}${R(884, 130, 10, 22, '#999')}<circle cx="864" cy="140" r="4" fill="#111"/>${R(842, 80, 26, 30, '#ccc', 'stroke="#333"')}${T(865, 50, 'TOUR', { anchor: 'middle', size: 12, weight: 700 })}
    <path d="M830,180 C760,175 700,170 640,180" stroke="#7b746a" stroke-width="5" fill="none"/><path d="M832,196 C770,190 700,188 650,198" stroke="#7b746a" stroke-width="5" fill="none"/>
    ${R(0, 560, 1000, 80, '#bfb5a2')}<path d="M380,600 q30,-24 80,-18 q40,6 90,-4 l20,16 q-60,22 -110,14 q-50,-6 -80,8 Z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
    ${R(40, 470, 150, 90, '#b8ad97', 'stroke="#6f6656"')}${T(115, 520, 'VESTIAIRE', { anchor: 'middle', size: 13, weight: 700, fill: '#4e463a' })}`);
}

// La clé de remontage au clou, anneau vers le bas (planche A03, photo 3).
function am_cle() {
  return svg(640, 400, 'Photo de la clé de remontage de l’horloge accrochée à son clou, anneau vers le bas', `
    ${R(0, 0, 640, 400, '#c9bda3')}${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="400" stroke="#b5a88c"/>`).join('')}
    <circle cx="320" cy="70" r="7" fill="#333"/>${keyShape(320, 170, 2, true)}
    ${R(470, 300, 140, 70, '#f4f1e6', 'stroke="#333"')}${T(540, 330, 'Scellé « clé »', { anchor: 'middle', size: 13, weight: 700 })}${T(540, 350, 'à 8 h 20', { anchor: 'middle', size: 11 })}`);
}

// Carte du musée et de la ville (écran « Carte »), 1000 × 680.
function am_carte() {
  const blk = (x, y, w, h, fill = '#2a3133') => R(x, y, w, h, fill, 'stroke="#46524f" stroke-width="2" rx="4"');
  return svg(1000, 680, 'Carte de Sainte-Aurèle : musée Lacombe, place du Marché, mairie, gare, route de Pontaurel', `
    ${R(0, 0, 1000, 680, '#161c1e')}
    <path d="M0,250 L1000,230" stroke="#2f3a3c" stroke-width="40"/><path d="M330,0 L360,680" stroke="#2f3a3c" stroke-width="34"/><path d="M600,680 L1000,520" stroke="#2f3a3c" stroke-width="30"/>
    <path d="M0,620 C200,600 400,660 1000,600" stroke="#1f3a4a" stroke-width="26" fill="none"/>${T(60, 650, 'LE LYS', { size: 12, fill: '#3e6b84', weight: 700 })}
    ${R(380, 120, 330, 460, '#1d2426', 'stroke="#58665f" stroke-width="3" stroke-dasharray="10 6" rx="8"')}${T(545, 110, 'MUSÉE LACOMBE', { anchor: 'middle', size: 14, fill: '#a99a6e', weight: 700 })}
    ${blk(400, 140, 140, 60, '#2c2722')}${blk(400, 260, 140, 60)}${blk(400, 350, 140, 100, '#262d2f')}${blk(590, 480, 120, 80, '#272524')}${blk(240, 440, 110, 60)}${blk(740, 430, 130, 80, '#222a28')}
    ${R(120, 260, 200, 120, '#20282a', 'stroke="#3a4644" stroke-width="2"')}${T(220, 400, 'Place du Marché', { anchor: 'middle', size: 12, fill: '#7d8c88' })}
    ${blk(80, 120, 120, 80)}${blk(70, 520, 120, 80)}${blk(800, 100, 160, 100, '#262c30')}<path d="M780,210 L990,210" stroke="#555" stroke-width="3" stroke-dasharray="14 6"/>
    ${blk(700, 590, 120, 60, '#2a2228')}${blk(840, 570, 130, 80, '#2c2620')}${T(905, 665, '→ Pontaurel (A39)', { anchor: 'middle', size: 11, fill: '#a5876a' })}`);
}

// Photo du gala LM-207 (scène à zoomer), 1000 × 640.
function am_photo() {
  const guest = (x, y, s = 0.6, c = '#2b2b30') => person(x, y, s, c, '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/>');
  return svg(1000, 640, 'Photo du gala prise de la Grande Salle vers la mezzanine', `
    ${R(0, 0, 1000, 640, '#2a2420')}${R(0, 0, 1000, 230, '#3a322b')}
    ${R(380, 120, 620, 90, '#4a4036', 'stroke="#1c1814" stroke-width="3"')}${Array.from({ length: 8 }, (_, i) => R(400 + i * 72, 130, 50, 60, '#5d7180', 'opacity=".55"')).join('')}${T(690, 225, 'MEZZANINE', { anchor: 'middle', size: 12, fill: '#c9b68e', weight: 700 })}
    ${R(720, 100, 46, 110, '#2a241e', 'stroke="#111" stroke-width="3"')}${apron(742, 196, 0.62)}
    ${R(60, 40, 120, 110, '#3d342c', 'stroke="#111" stroke-width="2"')}${clockFace(120, 90, 30, 22, 48)}
    ${Array.from({ length: 3 }, (_, i) => `<circle cx="${300 + i * 220}" cy="40" r="22" fill="#f2d27a" opacity=".9"/><line x1="${300 + i * 220}" y1="0" x2="${300 + i * 220}" y2="18" stroke="#999"/>`).join('')}
    ${R(140, 430, 230, 40, '#5a3f2b')}${guest(250, 420, 0.75, '#1d1d24')}<rect x="262" y="330" width="6" height="22" fill="#222"/>
    ${R(480, 470, 170, 40, '#6b5440')}${guest(530, 470, 0.6, '#3c4a5c')}${guest(590, 470, 0.6, '#4a3c3c')}
    ${R(40, 520, 200, 30, '#f0ebe0')}${guest(80, 520, 0.6, '#222')}${guest(150, 520, 0.6, '#5a4a5c')}<line x1="175" y1="520" x2="190" y2="470" stroke="#d8c8a0" stroke-width="3"/>
    ${Array.from({ length: 9 }, (_, i) => guest(680 + (i % 3) * 90, 600 + Math.floor(i / 3) * 0, 0.55 + (i % 2) * 0.05, ['#222', '#333a44', '#4a3a3a'][i % 3])).join('')}
    ${T(980, 630, 'LM-207 · 22:55:10', { anchor: 'end', size: 14, fill: '#f6a623', weight: 700, font: 'Courier Prime, monospace' })}`);
}

// Salle du mécanisme de l'horloge (scène à zoomer), 1000 × 640.
function am_tour() {
  return svg(1000, 640, 'Salle du mécanisme de l’horloge : rouages, clé de remontage, parquet huilé', `
    ${R(0, 0, 1000, 640, '#3b3127')}${R(0, 430, 1000, 210, '#6e5236')}${Array.from({ length: 34 }, (_, i) => `<line x1="${i * 30}" y1="430" x2="${i * 30 - 60}" y2="640" stroke="#5b432c" stroke-width="2"/>`).join('')}
    <ellipse cx="520" cy="540" rx="80" ry="34" fill="#8a6a47" opacity=".7"/>
    ${R(220, 170, 460, 260, 'none', 'stroke="#2a2118" stroke-width="10"')}${gear(300, 300, 50)}${gear(400, 250, 70, 18)}${gear(520, 320, 60, 14)}${gear(600, 240, 38, 10)}
    ${R(282, 290, 36, 20, '#f2ecd8', 'stroke="#333"')}
    <line x1="450" y1="430" x2="450" y2="600" stroke="#2a2118" stroke-width="6"/><circle cx="450" cy="600" r="26" fill="#b08d3c" stroke="#6b5520" stroke-width="3"/>
    <circle cx="812" cy="140" r="5" fill="#111"/>${keyShape(812, 210, 1.2, true)}
    ${R(636, 236, 26, 44, '#3c5a3a', 'stroke="#111" rx="4"')}${R(642, 226, 14, 12, '#222')}<ellipse cx="650" cy="452" rx="30" ry="6" fill="#2b1f14" opacity=".8"/>
    <ellipse cx="380" cy="470" rx="22" ry="6" fill="#d8b860"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${366 + (i * 7) % 28}" cy="${466 + (i * 3) % 8}" r="1.6" fill="#f3d888"/>`).join('')}
    ${R(870, 230, 100, 200, '#2a221a', 'stroke="#111" stroke-width="3"')}${T(920, 220, 'porte', { anchor: 'middle', size: 12, fill: '#b9a27a' })}`);
}

// Atelier de restauration (perquisition minutée), 1000 × 640.
function am_atelier() {
  return svg(1000, 640, 'Atelier de restauration en sous-sol : établi, valise, corbeille, portemanteau', `
    ${R(0, 0, 1000, 640, '#2f2c28')}<path d="M0,120 Q500,0 1000,120" fill="#3a3630"/>${R(0, 470, 1000, 170, '#3e3a33')}
    ${R(60, 400, 520, 30, '#7a5a3a', 'stroke="#3a2a1a" stroke-width="3"')}${R(80, 430, 16, 120, '#5a4028')}${R(540, 430, 16, 120, '#5a4028')}
    ${Array.from({ length: 24 }, (_, i) => R(60 + (i % 12) * 42, 60 + Math.floor(i / 12) * 40, 36, 32, '#4a3e30', 'stroke="#1e1a14"')).join('')}
    ${R(280, 190, 110, 60, '#efe9d6', 'stroke="#555"')}<circle cx="330" cy="220" r="18" fill="none" stroke="#557" stroke-width="1.5"/><circle cx="355" cy="225" r="10" fill="none" stroke="#557"/>${R(250, 370, 70, 30, '#c9a14a', 'stroke="#6b5520"')}
    ${R(150, 500, 50, 50, '#555', 'stroke="#222"')}<rect x="168" y="512" width="44" height="14" fill="#c8a36a" stroke="#6b4a24"/><rect x="186" y="526" width="8" height="34" fill="#8a6a3a"/>
    ${R(410, 300, 130, 90, '#6b3f22', 'stroke="#2a160a" stroke-width="3" rx="6"')}${R(440, 290, 70, 14, '#3a2012', 'rx="6"')}${R(458, 322, 24, 18, '#111')}
    <path d="M610,320 L670,320 L660,400 L620,400 Z" fill="#555" stroke="#222"/><circle cx="632" cy="306" r="10" fill="#f2f2f2"/><circle cx="650" cy="300" r="10" fill="#ece8e0"/>
    <line x1="860" y1="90" x2="860" y2="460" stroke="#2a2118" stroke-width="8"/><line x1="820" y1="110" x2="900" y2="110" stroke="#2a2118" stroke-width="8"/>
    <path d="M830,120 L890,120 L905,300 L815,300 Z" fill="#9aa0a6" stroke="#555"/>${T(860, 200, 'B. K.', { anchor: 'middle', size: 13, fill: '#333', weight: 700 })}`);
}

// Corps sous drap, vu du dessus en appel vidéo (sobre). v1 : la conservatrice ; v2 : le gardien.
function am_body(p = {}) {
  const v = p.v || 1;
  return svg(1000, 640, v === 1 ? 'Appel vidéo : table d’autopsie, corps sous un drap' : 'Appel vidéo : table d’examen, corps du gardien sous un drap', `
    ${R(0, 0, 1000, 640, '#1c2326')}${R(90, 220, 860, 220, '#9aa7ab', 'stroke="#56656a" stroke-width="4" rx="18"')}
    <circle cx="${v === 1 ? 175 : 160}" cy="315" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/>
    <path d="M230,265 C 380,240 640,240 900,280 L900,360 C 640,400 380,400 230,375 Z" fill="${v === 1 ? '#e8ecec' : '#e2e6e3'}" stroke="#8a989c" stroke-width="3"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${300 + i * 90},262 q10,60 0,124" stroke="#c9d0d1" stroke-width="2" fill="none"/>`).join('')}
    <path d="M520,388 C540,430 580,450 600,450" stroke="#cbb6a4" stroke-width="18" stroke-linecap="round" fill="none"/>
    ${R(20, 20, 210, 34, '#000', 'opacity=".55" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, v === 1 ? 'IML · Dr Lemaire · EN DIRECT' : 'IML · examen n° 2 · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#2e5a6a', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/><rect x="-14" y="-90" width="28" height="10" fill="#9cd" opacity=".8"/>')}`);
}

// Images du film final.
const NIGHT = '#141a22';
function am_frame(p = {}) {
  const k = p.k || 'tour';
  const sky = (c = NIGHT) => R(0, 0, 800, 450, c);
  const woman = (x, y, s = 1) => person(x, y, s, '#2b2b30', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/><path d="M-14,-100 q14,-16 28,0 l0,8 q-14,-6 -28,0 Z" fill="#888"/>');
  const bald = (x, y, s = 1) => person(x, y, s, '#5a2a2e', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/>');
  const mech = `${gear(560, 200, 70, 16)}${gear(660, 150, 44, 10)}${gear(640, 280, 50, 12)}`;
  const scenes = {
    platine: () => `${sky('#2a2420')}${R(0, 0, 800, 450, '#3a2a28')}${R(80, 0, 40, 450, '#6a1f22')}${R(300, 170, 200, 200, '#b08d3c', 'stroke="#6b5520" stroke-width="5"')}${gear(400, 270, 60, 14, '#c9a14a')}${woman(620, 400, 1.1)}${T(400, 150, 'pas de poinçon', { anchor: 'middle', size: 18, fill: '#f2e6c8', style: 'italic' })}`,
    vestiaire: () => `${sky('#2a2420')}${R(0, 320, 800, 130, '#3e3128')}${Array.from({ length: 9 }, (_, i) => R(40 + i * 30, 120, 18, 150, ['#333', '#553', '#335'][i % 3])).join('')}${R(20, 260, 320, 40, '#6b5440')}${person(160, 260, 0.8, '#444')}${woman(520, 400, 1)}${apron(640, 400, 1)}<path d="M480,250 q40,-30 90,0" stroke="#ccc" stroke-dasharray="4 4" fill="none"/>`,
    tour: () => `${sky('#2a2118')}${R(0, 360, 800, 90, '#6e5236')}${mech}${woman(280, 380, 1)}${R(80, 120, 90, 240, '#2a221a', 'stroke="#111" stroke-width="3"')}${T(125, 110, '22:31', { anchor: 'middle', size: 18, fill: '#e6d3a0', weight: 700 })}`,
    memo: () => `${sky('#2a2118')}${R(0, 360, 800, 90, '#6e5236')}${mech}${woman(260, 380, 1)}<rect x="276" y="300" width="14" height="24" fill="#9cf" rx="2"/>${apron(420, 380, 1)}${T(260, 60, '● REC 22:39:12', { size: 18, fill: '#e33', weight: 700, font: 'Courier Prime, monospace' })}`,
    cle: () => `${sky('#241c15')}${R(0, 360, 800, 90, '#6e5236')}${mech}<circle cx="300" cy="90" r="5" fill="#111"/>${keyShape(300, 160, 1.3, true)}<rect x="360" y="400" width="30" height="16" fill="#9cf" rx="2" transform="rotate(-20 375 408)"/>${T(520, 60, '22:41', { size: 22, fill: '#e6d3a0', weight: 700 })}`,
    photo: () => `${sky('#2a2420')}${R(0, 200, 800, 250, '#3a2f27')}${R(420, 40, 380, 120, '#4a4036')}${R(560, 50, 40, 100, '#2a241e')}${apron(580, 150, 0.6)}${person(200, 400, 1.1, '#333', '<rect x="-30" y="-80" width="40" height="28" fill="#111"/>')}${T(40, 430, '22:55:10 → 22:48', { size: 18, fill: '#f6a623', weight: 700, font: 'Courier Prime, monospace' })}`,
    appel: () => `${sky()}${R(0, 0, 400, 450, '#232a2c')}${R(400, 0, 400, 450, '#2c2420')}<line x1="400" y1="0" x2="400" y2="450" stroke="#000" stroke-width="6"/>${apron(200, 380, 1.1)}<rect x="214" y="216" width="14" height="24" fill="#9cf" rx="2"/>${bald(600, 380, 1.1)}${R(640, 250, 40, 24, '#ddd')}${Array.from({ length: 3 }, (_, i) => clockFace(500 + i * 100, 90, 26, 22, 52 + i * 3)).join('')}${T(200, 40, 'Sainte-Aurèle', { anchor: 'middle', size: 16, fill: '#ccc' })}${T(600, 40, 'Pontaurel', { anchor: 'middle', size: 16, fill: '#ccc' })}`,
    peage: () => `${sky()}${R(0, 300, 800, 150, '#2c2f33')}${R(100, 140, 600, 30, '#c9c9c9')}${Array.from({ length: 5 }, (_, i) => R(130 + i * 120, 170, 20, 130, '#888')).join('')}<path d="M300,330 L300,270 Q310,240 350,240 L470,240 L500,270 L520,270 L520,330 Z" fill="#6a1f2e" stroke="#222" stroke-width="3"/><circle cx="335" cy="335" r="16" fill="#111"/><circle cx="485" cy="335" r="16" fill="#111"/>${T(400, 300, 'V. AMBERT', { anchor: 'middle', size: 12, fill: '#f2e6c8', weight: 700 })}${T(400, 120, 'PONTAUREL-NORD 23:31', { anchor: 'middle', size: 18, fill: '#eee', weight: 700 })}`,
    cour: () => `${sky()}${R(0, 330, 800, 120, '#2a2c2e')}${R(80, 100, 360, 230, '#3a3a38')}${R(220, 200, 70, 130, '#555', 'stroke="#222" stroke-width="3"')}<path d="M480,330 L480,270 Q490,240 530,240 L650,240 L680,270 L700,270 L700,330 Z" fill="#6a1f2e" stroke="#222" stroke-width="3"/><circle cx="515" cy="335" r="16" fill="#111"/><circle cx="665" cy="335" r="16" fill="#111"/>${apron(250, 330, 0.8)}${person(760, 330, 0.5, '#4a5a6a')}<circle cx="790" cy="345" r="6" fill="#777"/>${T(400, 50, '23:56', { anchor: 'middle', size: 22, fill: '#e6d3a0', weight: 700 })}`,
    escalier: () => `${sky('#2a2620')}${Array.from({ length: 10 }, (_, i) => R(160 + i * 30, 420 - i * 30, 260, 30, i % 2 ? '#7d7564' : '#6e6656')).join('')}${apron(560, 200, 0.8)}${bald(660, 200, 0.8)}${R(580, 170, 80, 14, '#cfd3d3', 'opacity=".8"')}${T(400, 50, '00:06', { anchor: 'middle', size: 22, fill: '#e6d3a0', weight: 700 })}`,
    atelier: () => `${sky('#2f2c28')}${R(0, 360, 800, 90, '#3e3a33')}${R(80, 300, 400, 24, '#7a5a3a')}${apron(300, 380, 1)}${person(560, 380, 1, '#2d3a4a', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/><path d="M-14,-104 q14,-12 28,0 l0,6 h-28 Z" fill="#223"/>')}${R(620, 270, 100, 70, '#6b3f22', 'rx="6"')}${T(400, 60, 'Dimanche 14:31', { anchor: 'middle', size: 20, fill: '#e6d3a0', weight: 700 })}`,
    gare: () => `${sky('#506070')}${R(0, 340, 800, 110, '#3a3a3a')}<path d="M0,380 L800,380 M0,410 L800,410" stroke="#999" stroke-width="4"/>${R(380, 180, 420, 150, '#c5c9c2', 'stroke="#333" stroke-width="3"')}${Array.from({ length: 5 }, (_, i) => R(400 + i * 78, 200, 56, 40, '#5c7a99')).join('')}${apron(250, 340, 0.9)}${R(272, 300, 34, 26, '#6b3f22')}${person(160, 340, 0.85, '#1d2a44')}${person(110, 340, 0.85, '#1d2a44')}${T(600, 160, 'TER 18:04 GENÈVE', { anchor: 'middle', size: 18, fill: '#fff', weight: 700 })}`
  };
  return svg(800, 450, 'Reconstitution', (scenes[k] || scenes.tour)());
}

export const LACOMBE = { am_plan, am_escalier, am_cle, am_carte, am_photo, am_tour, am_atelier, am_body, am_frame };
