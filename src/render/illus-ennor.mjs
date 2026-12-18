// Illustrations de l'épisode « Le Dernier Ferry » (criée de Port-Ennor). Vectorielles.
// Les scènes à zoomer (df_cf2, df_bureau, df_entrepot, df_box) placent leurs détails aux coordonnées des points
// chauds déclarés dans episodes/le-dernier-ferry/src/ext.mjs : modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.style ? ` font-style="${o.style}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const person = (x, y, s = 1, c = '#333', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/>${extra}</g>`;

// Plan de la criée (pièce A04)
function df_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 12, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 12, sub, { anchor: 'middle', size: 10 }) : ''}`;
  const door = (x, y, w, h, label, lx, ly, anchor) => `${R(x, y, w, h, '#111')}${T(lx, ly, label, { size: 10, weight: 700, anchor })}`;
  return svg(760, 520, 'Plan de la criée de Port-Ennor : halle, chambres froides, quai, parking, bureau à l’étage', `
    ${R(0, 0, 760, 520, '#fff')}
    ${T(16, 24, 'CRIÉE DE PORT-ENNOR — REZ-DE-CHAUSSÉE', { size: 13, weight: 700 })}
    ${R(0, 400, 760, 120, '#dde7ee')}${T(380, 500, 'BASSIN — QUAI DES CHALUTIERS', { anchor: 'middle', size: 12, weight: 700, fill: '#355' })}
    ${R(40, 60, 470, 330, '#f6f3ea', 'stroke="#222" stroke-width="2"')}${T(200, 230, 'HALLE DE VENTE', { anchor: 'middle', size: 14, weight: 700 })}${T(200, 248, '(tapis de pesée, balance n° 1)', { anchor: 'middle', size: 10 })}
    ${room(510, 60, 110, 130, 'CF 1', '+2 °C', '#e4eef4')}${room(510, 190, 110, 130, 'CF 2', '+2 °C', '#e4eef4')}
    ${room(510, 320, 110, 70, 'QUAI', 'chargement', '#ece7da')}
    ${room(40, 60, 90, 70, 'LOGE', 'armoire à clés')}
    ${R(450, 70, 40, 40, '#ddd', 'stroke="#222" stroke-width="2"')}${T(470, 94, 'MC', { anchor: 'middle', size: 10, weight: 700 })}${T(470, 124, 'monte-charge', { anchor: 'middle', size: 9 })}
    ${R(620, 60, 130, 330, '#eee', 'stroke="#999" stroke-dasharray="5 3"')}${T(685, 160, 'PARKING', { anchor: 'middle', size: 12, weight: 700 })}${T(685, 176, 'du personnel', { anchor: 'middle', size: 10 })}
    ${door(616, 225, 8, 60, '', 0, 0)}${T(690, 250, 'portail des', { anchor: 'middle', size: 10, weight: 700 })}${T(690, 263, 'chambres froides', { anchor: 'middle', size: 10, weight: 700 })}${T(690, 276, '(clé)', { anchor: 'middle', size: 9 })}
    ${door(210, 386, 60, 8, 'porte des mareyeurs (sans badge, jusqu’à 23 h)', 240, 416, 'middle')}
    ${door(36, 200, 8, 60, '', 0, 0)}${T(30, 196, 'porte principale', { size: 10, weight: 700, anchor: 'end', rot: -90 })}
    ${door(620, 380, 70, 8, 'portail véhicules (badge)', 655, 374, 'middle')}
    ${R(560, 440, 190, 70, '#fff', 'stroke="#222" stroke-width="1.5"')}${T(570, 458, '1er ÉTAGE (au-dessus de la halle)', { size: 10, weight: 700 })}${T(570, 474, 'bureau de la direction, vitre sur la halle', { size: 10 })}${T(570, 490, 'escalier : 2 min · monte-charge : 1 min', { size: 10 })}${T(570, 504, 'jusqu’aux chambres froides', { size: 10 })}
    <path d="M300,40 l0,-14 l-6,8 m6,-8 l6,8" stroke="#111" fill="none"/>${T(312, 36, 'N', { size: 11, weight: 700 })}`);
}

// Planche A03 — trois photos
function df_porte() {
  return svg(360, 260, 'Face intérieure de la porte de la chambre froide : platine de poignée vide, quatre trous de vis', `
    ${R(0, 0, 360, 260, '#cfd6da')}${R(60, 10, 240, 250, '#e9edef', 'stroke="#8a969c" stroke-width="3"')}
    ${R(80, 30, 200, 210, 'none', 'stroke="#b8c2c7" stroke-width="2"')}
    ${R(140, 100, 80, 60, '#d9dee0', 'stroke="#555" stroke-width="2" rx="6"')}
    ${[[154, 114], [206, 114], [154, 146], [206, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#333"/><circle cx="${x}" cy="${y}" r="2.5" fill="#888"/>`).join('')}
    ${T(180, 188, 'platine vide', { anchor: 'middle', size: 11, weight: 700 })}${T(12, 250, 'Photo 1', { size: 11, weight: 700 })}`);
}
function df_etagere() {
  return svg(360, 260, 'Angle arrondi de l’étagère inox, sans trace', `
    ${R(0, 0, 360, 260, '#dfe4e6')}
    <path d="M40,80 L290,80 Q320,80 320,110 L320,130 L40,130 Z" fill="#c5ccd0" stroke="#7b868c" stroke-width="2"/>
    <path d="M40,180 L290,180 Q320,180 320,210 L320,230 L40,230 Z" fill="#c5ccd0" stroke="#7b868c" stroke-width="2"/>
    <circle cx="300" cy="100" r="26" fill="none" stroke="#c00" stroke-width="2" stroke-dasharray="4 3"/>${T(250, 60, 'angle arrondi R 1,5 cm', { size: 11, weight: 700 })}
    ${T(12, 250, 'Photo 2', { size: 11, weight: 700 })}`);
}
function df_thermo() {
  const a = (2 / 20) * 240 - 120; const rad = (a - 90) * Math.PI / 180;
  return svg(360, 260, 'Thermomètre mural à aiguille indiquant 2,0 °C', `
    ${R(0, 0, 360, 260, '#e3e7e9')}<circle cx="180" cy="125" r="95" fill="#fff" stroke="#333" stroke-width="5"/>
    ${Array.from({ length: 11 }, (_, i) => { const t = ((i * 2 - 0) / 20) * 240 - 120 - 90; const r1 = 78, r2 = 88; const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180); return `<line x1="${180 + c * r1}" y1="${125 + s * r1}" x2="${180 + c * r2}" y2="${125 + s * r2}" stroke="#111" stroke-width="2"/>${T(180 + c * 64, 129 + s * 64, String(i * 2 - 0), { anchor: 'middle', size: 10 })}`; }).join('')}
    <line x1="180" y1="125" x2="${180 + Math.cos(rad) * 72}" y2="${125 + Math.sin(rad) * 72}" stroke="#b00" stroke-width="4"/><circle cx="180" cy="125" r="6" fill="#111"/>
    ${T(180, 175, '°C', { anchor: 'middle', size: 13, weight: 700 })}${T(12, 250, 'Photo 3', { size: 11, weight: 700 })}`);
}

// Carte interactive du port (fond ; les lieux sont posés par l'application)
function df_carte() {
  const r = rng(7);
  return svg(1000, 680, 'Carte du port de Port-Ennor', `
    ${R(0, 0, 1000, 680, '#ebe6d8')}
    <path d="M0,0 L600,0 L600,100 L430,140 L420,280 L340,290 L260,300 L240,380 L200,470 L0,500 Z" fill="#bcd3e0"/>
    ${Array.from({ length: 40 }, () => { const x = r() * 380, y = r() * 440; return `<path d="M${x},${y} q6,-4 12,0 t12,0" stroke="#9bb9c9" fill="none"/>`; }).join('')}
    <path d="M262,300 L135,140" stroke="#9b958a" stroke-width="16" stroke-linecap="round"/><circle cx="150" cy="150" r="14" fill="#fff" stroke="#b33" stroke-width="5"/>
    ${R(230, 218, 190, 26, '#cfc8b6', 'stroke="#9b958a"')}
    <path d="M176,236 l60,-10 l12,8 l-12,8 l-60,4 Z" fill="#3c5a78"/>
    ${[[350, 372], [372, 392], [330, 410]].map(([x, y], i) => `<path d="M${x},${y} l44,-6 l8,6 l-8,6 l-44,4 Z" fill="${['#2f6fa3', '#a33', '#3a7'][i]}"/>`).join('')}
    ${R(420, 290, 120, 90, '#d9d2c2', 'stroke="#8b846f" stroke-width="2"')}${R(600, 150, 110, 70, '#d9d2c2', 'stroke="#8b846f" stroke-width="2"')}
    <path d="M420,470 L1000,470 M560,100 L560,680 M780,120 L780,680 M420,380 L1000,560" stroke="#fff" stroke-width="10" fill="none"/>
    <path d="M420,470 L1000,470 M560,100 L560,680 M780,120 L780,680 M420,380 L1000,560" stroke="#d2cab5" stroke-width="1" fill="none"/>
    ${R(260, 520, 160, 90, '#e0d8c6', 'stroke="#9b958a" stroke-dasharray="6 3"')}${T(340, 625, 'chantier naval', { anchor: 'middle', size: 12, style: 'italic', fill: '#665' })}
    <path d="M40,650 L140,650" stroke="#665" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#665"/></marker></defs>
    ${T(40, 670, 'vers Kerval (IML, cinéma) — 12 à 15 min', { size: 11, fill: '#665' })}
    ${T(980, 40, 'N ↑', { anchor: 'end', size: 14, weight: 700, fill: '#665' })}${T(60, 40, 'Avant-port', { size: 14, style: 'italic', fill: '#3c6075' })}`);
}

// Scène à zoomer : chambre froide n° 2 (points chauds : vis 176,598 · platine 262,312 · étagère 700,360 · silhouette 690,500 · thermo 878,128 · givre 470,600)
function df_cf2() {
  const r = rng(3);
  return svg(1000, 640, 'Chambre froide n° 2, vue depuis le couloir : porte ouverte, étagères, palette', `
    ${R(0, 0, 1000, 640, '#2b3338')}
    ${R(0, 0, 340, 640, '#5a5f60')}${R(0, 560, 340, 80, '#6e706a')}
    <path d="M200,110 L330,80 L330,600 L200,570 Z" fill="#dfe5e8" stroke="#8a969c" stroke-width="3"/>
    ${R(242, 296, 42, 34, '#cfd5d8', 'stroke="#555" stroke-width="1.5" rx="3"')}${[[249, 303], [277, 303], [249, 323], [277, 323]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#222"/>`).join('')}
    ${R(110, 560, 140, 22, '#9b7a4e', 'stroke="#5b4a30"')}${R(110, 586, 140, 8, '#9b7a4e')}${[118, 172, 226].map((x) => R(x, 582, 16, 22, '#7d6140')).join('')}
    ${R(120, 520, 60, 40, '#c8c8c8', 'stroke="#888"')}${R(186, 528, 56, 32, '#c8c8c8', 'stroke="#888"')}
    ${[[167, 599], [173, 601], [180, 597], [186, 600]].map(([x, y]) => `<g><circle cx="${x}" cy="${y}" r="2.4" fill="#d6d6d6" stroke="#333" stroke-width=".6"/><path d="M${x - 1.5},${y} h3 M${x},${y - 1.5} v3" stroke="#333" stroke-width=".5"/></g>`).join('')}
    ${R(340, 60, 620, 540, '#cfdbe1')}${R(340, 560, 620, 80, '#e9f0f3')}
    ${Array.from({ length: 60 }, () => `<circle cx="${340 + r() * 620}" cy="${565 + r() * 70}" r="${1 + r() * 2}" fill="#fff" opacity=".8"/>`).join('')}
    <path d="M420,640 L470,580 M480,640 L520,580" stroke="#9fb3bc" stroke-width="5"/>
    ${[200, 330, 450].map((y) => `<path d="M560,${y} L690,${y} Q710,${y} 710,${y + 12} L710,${y + 20} L560,${y + 20} Z" fill="#b9c3c8" stroke="#7b868c" stroke-width="2"/>`).join('')}
    ${R(560, 200, 6, 380, '#8e999f')}${R(704, 200, 6, 380, '#8e999f')}
    ${[[580, 170], [630, 175], [590, 300], [650, 305], [600, 420]].map(([x, y]) => R(x, y, 40, 30, '#e8eef0', 'stroke="#9aa"')).join('')}
    <path d="M640,470 q50,-30 90,0 l20,70 l-110,10 Z M668,440 a18,18 0 1,1 0.1,0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 4"/>
    ${R(840, 80, 76, 96, '#eee', 'stroke="#666"')}<circle cx="878" cy="128" r="16" fill="#fff" stroke="#222" stroke-width="2"/><line x1="878" y1="128" x2="872" y2="116" stroke="#b00" stroke-width="2"/>
    ${T(878, 168, 'CF 2', { anchor: 'middle', size: 10, weight: 700 })}
    ${R(0, 0, 1000, 640, 'none', 'stroke="#000" stroke-width="2"')}`);
}

// Scène à zoomer : bureau de la directrice (agenda 298,352 · verre 418,330 · eau 484,318 · chemise 566,348 · coin du coffre 742,336 · clou 840,160 · pendule 868,552)
function df_bureau() {
  return svg(1000, 640, 'Bureau de la directrice de la criée : bureau, coffre-fort anthracite, vitre sur la halle', `
    ${R(0, 0, 1000, 640, '#d8d0bf')}${R(0, 600, 1000, 40, '#9d8e74')}${R(0, 590, 1000, 10, '#7a6c55')}
    ${R(60, 60, 380, 200, '#9db4c0', 'stroke="#555" stroke-width="6"')}${T(250, 170, 'vitre sur la halle', { anchor: 'middle', size: 14, fill: '#3d5560', style: 'italic' })}
    ${R(240, 360, 400, 18, '#6b4f36')}${R(250, 378, 20, 222, '#5a412b')}${R(610, 378, 20, 222, '#5a412b')}${R(480, 378, 130, 120, '#5f4530')}
    ${R(276, 338, 50, 22, '#f4efe2', 'stroke="#555"')}<line x1="301" y1="338" x2="301" y2="360" stroke="#555"/><path d="M282,346 h14 M282,352 h10 M306,346 h12" stroke="#b00" stroke-width="1"/>
    <ellipse cx="430" cy="356" rx="30" ry="5" fill="#c9a86a" opacity=".55"/><path d="M402,344 L426,330 L432,338 L408,352 Z" fill="#e7eef2" stroke="#666"/>
    ${R(476, 302, 16, 30, '#e7eef2', 'stroke="#666"')}<path d="M478,306 h6" stroke="#c33" stroke-width="2"/>
    ${R(540, 342, 54, 18, '#b22', 'stroke="#611"')}${T(567, 355, 'PESÉES', { anchor: 'middle', size: 7, fill: '#fff', weight: 700 })}
    ${R(640, 336, 110, 254, '#3c4146', 'stroke="#1e2124" stroke-width="3"')}${R(656, 360, 78, 90, '#33383c', 'stroke="#222"')}<circle cx="695" cy="404" r="16" fill="#6a7076" stroke="#222" stroke-width="2"/>
    <path d="M738,336 L750,336 L750,348 Z" fill="#9aa1a6"/><circle cx="744" cy="342" r="3" fill="#5a2c22" opacity=".55"/>
    <circle cx="840" cy="160" r="3" fill="#333"/><circle cx="840" cy="188" r="30" fill="none" stroke="#c9bfa7" stroke-width="5"/>
    ${R(752, 520, 148, 70, '#c9bfa7')}${R(890, 0, 110, 600, '#cbc2ae')}
    <g transform="rotate(-25 868 560)"><circle cx="868" cy="560" r="20" fill="#f4f1e8" stroke="#333" stroke-width="3"/><line x1="868" y1="560" x2="868" y2="545" stroke="#111" stroke-width="2"/><line x1="868" y1="560" x2="874" y2="562" stroke="#111" stroke-width="2"/><path d="M855,548 L880,572" stroke="#999"/></g>
    ${R(0, 0, 1000, 640, 'none', 'stroke="#000" stroke-width="2"')}`);
}

// Scène minutée : bureau de l'entrepôt Marée Bourhis (resa 292,290 · gobelet 384,336 · carnet 470,360 · clé 760,214 · veste 884,330)
function df_entrepot() {
  return svg(1000, 640, 'Bureau vitré de l’entrepôt Marée Bourhis : imprimante, bureau, tableau des clés, portemanteau', `
    ${R(0, 0, 1000, 640, '#c9d1d4')}${R(0, 560, 1000, 80, '#7b8486')}
    ${R(0, 0, 1000, 120, '#8fa3ad')}${T(500, 70, 'MARÉE BOURHIS', { anchor: 'middle', size: 30, weight: 700, fill: '#e8eef0' })}
    ${R(240, 300, 110, 50, '#444', 'rx="4"')}${R(256, 276, 76, 26, '#f6f6f6', 'stroke="#999"')}<path d="M264,284 h48 M264,291 h36" stroke="#777"/>
    ${R(200, 350, 340, 16, '#7a6248')}${R(210, 366, 18, 194, '#5d4b37')}${R(512, 366, 18, 194, '#5d4b37')}${R(430, 366, 90, 60, '#6a5640')}
    <path d="M376,322 L392,322 L390,350 L378,350 Z" fill="#f0f0f0" stroke="#777"/>${T(384, 340, 'LOÏC', { anchor: 'middle', size: 4.5, weight: 700 })}
    ${R(440, 352, 70, 22, '#5a4734', 'stroke="#3a2d20"')}${R(458, 354, 22, 14, '#111')}
    ${R(690, 150, 150, 110, '#e9e2cf', 'stroke="#6b5a40" stroke-width="3"')}${T(765, 172, 'CLÉS CAMIONS', { anchor: 'middle', size: 10, weight: 700 })}
    ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${708 + i * 26}" cy="${196}" r="3" fill="#333"/><path d="M${708 + i * 26},199 l0,16" stroke="#888" stroke-width="3"/>`).join('')}
    <circle cx="760" cy="214" r="3" fill="#333"/><path d="M760,217 l0,12" stroke="#b8a04a" stroke-width="3"/>${R(754, 228, 12, 8, '#f2d23a')}
    ${[[708, 232], [734, 232], [786, 232], [812, 232]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#333"/>`).join('')}
    <path d="M884,240 L884,560" stroke="#444" stroke-width="6"/><path d="M856,280 L912,280 L924,420 L844,420 Z" fill="#f07a1a" stroke="#a84d0a" stroke-width="2"/><path d="M856,330 h68 M852,370 h72" stroke="#e9f04a" stroke-width="6"/>
    ${R(0, 0, 1000, 640, 'none', 'stroke="#000" stroke-width="2"')}`);
}

// Box 14 du chantier naval (dossier 520,290 · bidon 720,500)
function df_box() {
  return svg(1000, 640, 'Box de tôle : étagère bâchée, bidon et chiffons', `
    ${R(0, 0, 1000, 640, '#6f7377')}${Array.from({ length: 20 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="560" stroke="#5e6266"/>`).join('')}${R(0, 560, 1000, 80, '#4c4a46')}
    ${R(380, 220, 300, 12, '#8a7a5a')}${R(380, 330, 300, 12, '#8a7a5a')}${R(380, 220, 10, 340, '#6a5a3a')}${R(670, 220, 10, 340, '#6a5a3a')}
    <path d="M390,140 L670,150 L660,220 L470,230 L460,250 Q440,240 400,232 Z" fill="#3b6b4b" opacity=".9"/>
    ${R(480, 270, 90, 60, '#f1ede2', 'stroke="#777"')}${R(486, 266, 78, 6, '#b22')}<ellipse cx="540" cy="306" rx="10" ry="6" fill="#c9a86a" opacity=".6"/>
    ${R(690, 450, 60, 100, '#a8322a', 'rx="6"')}${R(710, 438, 20, 14, '#333')}<path d="M760,560 q20,-30 50,-10 q20,-20 40,10 Z" fill="#bdb7a8"/>
    ${R(0, 0, 1000, 640, 'none', 'stroke="#000" stroke-width="2"')}`);
}

// Plateau du journal télévisé
function df_tv(p = {}) {
  const ch = p.channel || 'ENNOR TV';
  return svg(800, 450, `Plateau du journal télévisé de ${ch}`, `
    <defs><linearGradient id="tvbg" x1="0" x2="1"><stop offset="0" stop-color="#0d2a4a"/><stop offset="1" stop-color="#1d5a8a"/></linearGradient></defs>
    ${R(0, 0, 800, 450, 'url(#tvbg)')}${Array.from({ length: 9 }, (_, i) => `<circle cx="${560 + (i % 3) * 60}" cy="${80 + Math.floor(i / 3) * 60}" r="20" fill="#2f78b5" opacity=".35"/>`).join('')}
    ${R(470, 50, 270, 170, '#0b1d33', 'stroke="#7fb3dd" stroke-width="2"')}<path d="M480,190 L560,120 L610,160 L660,100 L730,190 Z" fill="#4d7ea8"/><circle cx="700" cy="80" r="14" fill="#f2c04a"/>
    ${person(260, 330, 1.6, '#1b1b22', '<path d="M-8,-74 L0,-50 L8,-74" fill="#d33"/>')}<circle cx="260" cy="182" r="20" fill="#d8b49a"/>
    ${R(100, 300, 330, 70, '#e8e8ec')}${R(100, 300, 330, 6, '#c22')}
    ${R(0, 290, 800, 54, '#c22')}${T(20, 325, p.head || 'ÉDITION SPÉCIALE', { size: 26, weight: 700, fill: '#fff' })}
    ${R(0, 344, 800, 34, '#fff')}${T(20, 367, p.sub || '', { size: 16, fill: '#111' })}
    ${R(670, 18, 112, 30, '#c22', 'rx="4"')}${T(726, 39, ch, { anchor: 'middle', size: 14, weight: 700, fill: '#fff' })}
    ${R(20, 18, 64, 24, '#000', 'opacity=".5" rx="3"')}${T(52, 35, '● DIRECT', { anchor: 'middle', size: 11, weight: 700, fill: '#f55' })}`);
}

// Plans du film final (reconstitution)
const NIGHT = '#16202b';
function df_frame(p = {}) {
  const k = p.k || 'quai';
  const sky = (c = NIGHT) => R(0, 0, 800, 450, c);
  const water = R(0, 330, 800, 120, '#0f2536') + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 70},${360 + (i % 3) * 25} q15,-6 30,0" stroke="#2c5677" fill="none"/>`).join('');
  const orange = (x, y, s = 1) => person(x, y, s, '#e8741c', `<path d="M-20,-50 h40 M-22,-30 h44" stroke="#eef25a" stroke-width="5"/><circle cx="0" cy="-92" r="14" fill="#c99a7a"/>`);
  const woman = (x, y, s = 1) => person(x, y, s, '#58606a', '<circle cx="0" cy="-92" r="14" fill="#c99a7a"/><path d="M-14,-98 q14,-22 28,0 l0,14 q-14,-8 -28,0 Z" fill="#6b4a2f"/>');
  const scenes = {
    ecume: () => `${sky('#3a2a20')}${R(0, 300, 800, 150, '#5b4232')}${R(220, 230, 360, 20, '#f2ece0')}${R(250, 250, 10, 90, '#3a2a20')}${R(540, 250, 10, 90, '#3a2a20')}${woman(300, 300)}${orange(520, 300)}<circle cx="400" cy="220" r="10" fill="#f6d36a"/>${R(600, 60, 160, 120, '#24384a', 'stroke="#000" stroke-width="6"')}`,
    bureau: () => `${sky('#2a2f36')}${R(60, 60, 300, 160, '#1b3240', 'stroke="#000" stroke-width="6"')}${R(200, 300, 400, 16, '#6b4f36')}${R(560, 236, 90, 180, '#3c4146')}${p.who === 'maelys' ? woman(420, 300) : woman(400, 300)}<circle cx="700" cy="120" r="24" fill="#f4f1e8" stroke="#333" stroke-width="3"/>`,
    bar: () => `${sky('#2a1d1a')}${R(0, 300, 800, 150, '#3b2a22')}${R(80, 60, 260, 150, '#123', 'stroke="#000" stroke-width="6"')}<circle cx="210" cy="135" r="30" fill="#3a7" opacity=".7"/>${R(420, 260, 300, 18, '#6b4f36')}${person(470, 300, 0.9, '#444')}${person(560, 300, 0.9, '#4a4a55')}${orange(680, 310, 1)}${R(740, 120, 50, 200, '#000')}`,
    quai: () => `${sky()}${water}<path d="M0,330 L800,330" stroke="#555" stroke-width="6"/>${R(520, 160, 220, 170, '#cfc8b6')}${T(630, 150, 'CRIÉE', { anchor: 'middle', size: 18, weight: 700, fill: '#ddd' })}${R(600, 250, 40, 80, '#222')}${orange(560, 330, 0.8)}<path d="M40,300 L300,300 L280,330 L60,330 Z" fill="#2f6fa3"/>${person(170, 300, 0.55, '#222')}<circle cx="182" cy="248" r="3" fill="#f55"/>`,
    coffre: () => `${sky('#20262c')}${R(0, 380, 800, 70, '#5b4f3e')}${R(460, 170, 150, 230, '#3c4146', 'stroke="#111" stroke-width="3"')}<path d="M600,170 l10,0 l0,10 Z" fill="#a33"/>${orange(380, 380, 1.1)}<g transform="rotate(-38 520 380)">${woman(520, 380, 1)}</g><circle cx="650" cy="380" r="18" fill="#f4f1e8" stroke="#333" stroke-width="3"/>${T(650, 420, '22:14', { anchor: 'middle', size: 14, fill: '#eee', weight: 700 })}`,
    appel: () => `${sky()}${R(0, 0, 400, 450, '#1e2a33')}${R(400, 0, 400, 450, '#24302a')}<line x1="400" y1="0" x2="400" y2="450" stroke="#000" stroke-width="6"/>${orange(200, 380, 1.2)}<rect x="214" y="208" width="14" height="24" fill="#9cf" rx="2"/>${person(600, 380, 1.2, '#4a5a4a', '<path d="M-14,-104 q14,-14 28,0 l0,6 h-28 Z" fill="#222"/>')}<rect x="614" y="208" width="14" height="24" fill="#9cf" rx="2"/>${T(200, 40, 'Relais Centre', { anchor: 'middle', size: 16, fill: '#ccc' })}${T(600, 40, 'Relais Kerhuel', { anchor: 'middle', size: 16, fill: '#ccc' })}`,
    kangoo: () => `${sky()}${R(0, 330, 800, 120, '#2c2f33')}${R(100, 120, 560, 210, '#bfc6c9')}${R(420, 200, 70, 130, '#556')}${T(455, 190, 'CF', { anchor: 'middle', size: 14, fill: '#333', weight: 700 })}<path d="M180,330 L180,270 Q190,240 230,240 L330,240 L360,270 L380,270 L380,330 Z" fill="#f3f3f3" stroke="#333" stroke-width="3"/><circle cx="215" cy="335" r="16" fill="#111"/><circle cx="345" cy="335" r="16" fill="#111"/>${T(280, 300, 'CRIÉE', { anchor: 'middle', size: 11, fill: '#258', weight: 700 })}<path d="M380,280 L520,250 L520,310 Z" fill="#ffd" opacity=".35"/>${R(640, 300, 120, 30, '#34495e')}`,
    cf2: () => `${R(0, 0, 800, 450, '#cfdbe1')}${R(0, 380, 800, 70, '#e9f0f3')}${R(500, 120, 12, 300, '#8e999f')}${R(500, 180, 200, 18, '#b9c3c8')}${R(500, 290, 200, 18, '#b9c3c8')}${woman(600, 400, 0.9)}${person(260, 400, 1.1, '#4a5a4a', '<path d="M-14,-104 q14,-14 28,0 l0,6 h-28 Z" fill="#222"/>')}${R(60, 60, 130, 360, '#dfe5e8', 'stroke="#8a969c" stroke-width="3"')}<circle cx="120" cy="420" r="3" fill="#555"/>${T(720, 40, '23:09 ALARME', { anchor: 'end', size: 16, fill: '#b00', weight: 700 })}`,
    ferry: () => `${sky('#8aa4b8')}${water}<path d="M120,330 L680,330 L640,380 L160,380 Z" fill="#fff" stroke="#334" stroke-width="3"/>${R(260, 250, 300, 80, '#f4f4f4', 'stroke="#334" stroke-width="2"')}${Array.from({ length: 8 }, (_, i) => R(280 + i * 34, 270, 20, 14, '#5c7a99')).join('')}${R(420, 200, 40, 50, '#c22')}${T(400, 362, 'ROSCANVEL', { anchor: 'middle', size: 18, fill: '#223', weight: 700 })}`,
    terminal: () => `${sky('#5c6f80')}${water}<path d="M0,330 L800,330" stroke="#444" stroke-width="8"/><path d="M300,330 L520,240 L540,250 L320,330 Z" fill="#aaa" stroke="#333" stroke-width="2"/>${orange(430, 290, 0.9)}${person(520, 250, 0.8, '#1d2a44')}${person(560, 250, 0.8, '#1d2a44')}${R(380, 270, 24, 20, '#5a3d24')}${R(560, 80, 240, 250, '#fff', 'stroke="#334" stroke-width="3"')}`
  };
  return svg(800, 450, 'Reconstitution', (scenes[k] || scenes.quai)());
}

// Fond de carte générique (épisodes 1 et 2) : relief ou rivière, routes entre les lieux posés par l'application.
function gen_town(p = {}) {
  const r = rng(p.seed || 5); const pts = p.pts || [];
  const bg = p.theme === 'snow' ? '#eef2f5' : '#ece6d6';
  const deco = p.theme === 'snow'
    ? Array.from({ length: 26 }, () => { const x = r() * 1000, y = r() * 680; return `<path d="M${x},${y + 30} l26,-46 l26,46 Z" fill="#dfe6ec"/><path d="M${x + 18},${y - 2} l8,-14 l8,14 Z" fill="#fff"/>`; }).join('')
    : `<path d="M0,520 C200,470 330,600 520,560 C700,520 820,600 1000,560 L1000,620 C820,660 700,580 520,620 C330,660 200,530 0,580 Z" fill="#b9d0dc"/>`;
  const roads = pts.slice(1).map(([x, y]) => `<path d="M${pts[0][0]},${pts[0][1]} Q${(pts[0][0] + x) / 2 + 40},${(pts[0][1] + y) / 2 - 30} ${x},${y}" stroke="#fff" stroke-width="9" fill="none"/><path d="M${pts[0][0]},${pts[0][1]} Q${(pts[0][0] + x) / 2 + 40},${(pts[0][1] + y) / 2 - 30} ${x},${y}" stroke="#cfc6b2" stroke-width="1" fill="none"/>`).join('');
  return svg(1000, 680, p.label || 'Plan des lieux', `${R(0, 0, 1000, 680, bg)}${deco}${roads}${T(980, 40, 'N ↑', { anchor: 'end', size: 14, weight: 700, fill: '#665' })}${T(24, 660, p.label || '', { size: 13, style: 'italic', fill: '#665' })}`);
}

export const ENNOR = { gen_town,  df_plan, df_porte, df_etagere, df_thermo, df_carte, df_cf2, df_bureau, df_entrepot, df_box, df_tv, df_frame };
