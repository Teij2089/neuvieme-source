// Illustrations de l'épisode « Sous silence » (sous-marin la Mélusine). Vectorielles, sobres.
// Les scènes (ss_elec, ss_sas v3, ss_soute), le corps (ss_body) et la réalité augmentée (ss_ar) placent leurs
// détails aux coordonnées des points chauds déclarés dans episodes/sous-silence/src/ext.mjs :
// modifier l'un oblige à modifier l'autre.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;
const R = (x, y, w, h, fill, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${o}/>`;
const C = (x, y, r, fill, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${o}/>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const person = (x, y, s = 1, c = '#333') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-92" r="14" fill="${c}"/><path d="M-20,-74 Q0,-82 20,-74 L24,-20 L14,-20 L12,40 L2,40 L0,-6 L-2,40 L-12,40 L-14,-20 L-24,-20 Z" fill="${c}"/></g>`;
const lying = (x, y, s = 1, coat = '#22314f') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-92" cy="-14" r="16" fill="#cbb6a4" stroke="#5b4a3c" stroke-width="2"/><path d="M-104,-22 a15,15 0 0 1 24,-4 Z" fill="#ddd"/><path d="M-76,-30 H10 L16,2 H-76 Z" fill="${coat}"/><path d="M10,-26 L96,-18 V0 L14,2 Z" fill="#2c3036"/>${R(94, -22, 20, 22, '#111', 'rx="5"')}</g>`;
// Corps couché en travers, vu de l'avant de la pièce : tête en haut, dos à gauche (vers l'arrière du bateau).
const across = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="6" rx="40" ry="66" fill="#000" opacity=".25"/><circle cx="4" cy="-62" r="15" fill="#cbb6a4" stroke="#5b4a3c" stroke-width="2"/><path d="M-10,-68 a15,15 0 0 1 28,-2 Z" fill="#ddd"/><path d="M-18,-48 Q4,-56 24,-46 L32,18 H-26 Z" fill="#22314f" stroke="#111a2c" stroke-width="2"/><path d="M-24,18 H31 L26,66 H-14 Z" fill="#2c3036"/>${R(-14, 64, 18, 14, '#111', 'rx="5"')}${R(8, 64, 18, 14, '#111', 'rx="5"')}<path d="M22,-38 Q40,-10 34,14" stroke="#2c3f66" stroke-width="10" fill="none" stroke-linecap="round"/>${range(8, (i) => C(-14 + (i * 7) % 16, -34 + i * 6, 1.8, '#8a979b'))}</g>`;
const screw = (x, y, a = 0, s = 1, c = '#c9cfd4') => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><circle r="5" fill="${c}" stroke="#4e565c"/><path d="M0,4 L0,18" stroke="${c}" stroke-width="4"/><path d="M-3,0 H3" stroke="#4e565c" stroke-width="1.5"/></g>`;
const pile = (x, y, n, w, h, s = 1) => range(n, (i) => { const k = (i * 37 % 100) / 100, j = (i * 61 % 100) / 100; return screw(x + k * w, y - j * h * k, i * 47, s); });
const ladder = (x, y, h, n = 9, w = 60, c = '#c3cad0') => `<path d="M${x},${y} v${h} M${x + w},${y} v${h}" stroke="${c}" stroke-width="9"/>${range(n, (i) => `<path d="M${x},${y + 16 + i * ((h - 24) / (n - 1))} h${w}" stroke="${c}" stroke-width="8"/>`)}`;
const keys = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="none" stroke="#c8a24a" stroke-width="5"/>${range(6, (i) => `<g transform="rotate(${-50 + i * 20})"><circle cy="26" r="7" fill="none" stroke="${i % 2 ? '#d8dde0' : '#c8a24a'}" stroke-width="4"/><path d="M0,33 V62 M0,54 h7 M0,61 h6" stroke="${i % 2 ? '#d8dde0' : '#c8a24a'}" stroke-width="4"/></g>`)}</g>`;
const cup = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-14,-16 H14 L11,18 H-11 Z" fill="#c4ccd2" stroke="#59636a" stroke-width="2"/><path d="M14,-10 q14,2 10,14 q-4,8 -12,6" fill="none" stroke="#8b959c" stroke-width="4"/><ellipse cx="0" cy="-16" rx="14" ry="4" fill="#4a2c18"/></g>`;
const lead = (x, y, n, flip = false, c = '#7f878d') => `<g transform="translate(${x} ${y})${flip ? ' rotate(180)' : ''}">${R(-22, -15, 44, 30, c, 'rx="7" stroke="#4a5157" stroke-width="2.5"')}${T(0, 6, n, { anchor: 'middle', size: 16, weight: 700, fill: '#2c3236' })}</g>`;
const hatch = (x, y, r) => `${C(x, y, r, '#a8b2b8', 'stroke="#4a5359" stroke-width="10"')}${range(8, (i) => C(x + Math.cos(i * 0.785) * (r - 14), y + Math.sin(i * 0.785) * (r - 14), 6, '#5d676d'))}${C(x, y, r * 0.38, '#0d2a38', 'stroke="#5d676d" stroke-width="8"')}`;
// Coulures : t = décalage horizontal par unité de descente (tan 8° ≈ 0,1405 ; l'arrière est à gauche).
const TAN8 = Math.tan(8 * Math.PI / 180);
const drips = (x, y, w, h, n = 7) => range(n, (i) => { const x0 = x + 20 + i * ((w - 40) / (n - 1)), y0 = y + (i * 23) % 40, l = h * (0.55 + ((i * 37) % 45) / 100); return `<ellipse cx="${x0}" cy="${y0}" rx="${7 + (i % 3) * 3}" ry="${6 + (i % 2) * 3}" fill="#6a3d1e"/><path d="M${x0},${y0} L${(x0 - l * TAN8).toFixed(1)},${(y0 + l).toFixed(1)}" stroke="#6a3d1e" stroke-width="${3.4 - (i % 3) * 0.6}" stroke-linecap="round"/><circle cx="${(x0 - l * TAN8).toFixed(1)}" cy="${(y0 + l).toFixed(1)}" r="3.6" fill="#6a3d1e"/>`; });

// Plan de sécurité (pièce A04), 760 × 520. L'avant est à droite.
function ss_plan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `${R(x, y, w, h, fill, 'stroke="#222" stroke-width="2"')}${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 10.5, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 12, sub, { anchor: 'middle', size: 9 }) : ''}`;
  return svg(760, 520, 'Plan de la Mélusine : pont supérieur, pont milieu, pont inférieur et soute à batteries', `
    ${R(0, 0, 760, 520, '#fff')}${T(16, 24, 'LA MÉLUSINE — PLAN DE SÉCURITÉ', { size: 13, weight: 700 })}${T(744, 24, 'AVANT →', { anchor: 'end', size: 12, weight: 700, fill: '#a11' })}${T(330, 24, '← ARRIÈRE', { size: 12, weight: 700, fill: '#a11' })}
    ${T(20, 56, 'PONT SUPÉRIEUR', { size: 11, weight: 700, fill: '#555' })}
    ${room(170, 64, 110, 60, 'LOCAL DU SAS', '20 31', '#efe6d2')}${room(286, 64, 160, 60, 'CENTRAL', '20 11', '#e6eef4')}${room(452, 64, 70, 60, 'KERLEAU', '20 15', '#eef')}${room(528, 64, 80, 60, 'SECOND', '20 14', '#eef')}${room(614, 64, 126, 60, 'ÉQUIPAGE', '20 17', '#f4f1ea')}
    ${R(170, 128, 570, 22, '#fff7d6', 'stroke="#222"')}${T(455, 143, 'coursive tribord', { anchor: 'middle', size: 10 })}
    ${T(20, 190, 'PONT MILIEU', { size: 11, weight: 700, fill: '#555' })}
    ${room(20, 198, 144, 70, 'CAISSON', '', '#e6eef4')}${room(170, 198, 150, 70, 'PC ÉLECTRIQUE', '20 24', '#efe6d2')}${room(326, 198, 110, 70, 'INFIRMERIE', '20 16', '#f4f1ea')}${room(442, 198, 166, 70, 'CAFÉTÉRIA, CUISINE', '20 18', '#f4f1ea')}${room(614, 198, 126, 70, 'TORPILLES', '', '#f2dcd6')}
    <path d="M200,124 v74" stroke="#a11" stroke-width="6" stroke-dasharray="6 4"/>${T(210, 178, 'échelle', { size: 9.5, fill: '#a11', weight: 700 })}
    <path d="M716,124 v74" stroke="#a11" stroke-width="6" stroke-dasharray="6 4"/>${T(706, 178, 'échelle', { anchor: 'end', size: 9.5, fill: '#a11', weight: 700 })}
    ${T(20, 306, 'PONT INFÉRIEUR', { size: 11, weight: 700, fill: '#555' })}
    ${room(170, 314, 100, 56, 'LOCAL GAZ', 'borne 4', '#eee')}${room(276, 314, 110, 56, 'VENTILATION', 'borne 3', '#eee')}${room(392, 314, 160, 56, 'BUANDERIE, DÉCHETS', 'borne 2', '#eee')}${room(558, 314, 182, 56, 'MAGASIN AVANT', 'borne 1', '#eee')}
    ${R(190, 384, 540, 34, '#f6e3a8', 'stroke="#222" stroke-width="2" stroke-dasharray="8 4"')}${T(460, 405, 'SOUTE À BATTERIES — tunnel de service, sur rails', { anchor: 'middle', size: 11, weight: 700 })}
    <path d="M182,268 V400 H190 M730,400 H746 V268" stroke="#8a6420" stroke-width="4" fill="none"/>${T(176, 392, 'trappe', { anchor: 'end', size: 9.5, weight: 700, fill: '#8a6420' })}${T(738, 436, 'trappe', { anchor: 'middle', size: 9.5, weight: 700, fill: '#8a6420' })}
    ${T(20, 462, 'Pendant le grand silence : en chaussettes, pas à pas, une main sur la cloison.', { size: 10.5 })}${T(20, 480, 'La soute à batteries est réservée au chef électricien.', { size: 10.5 })}
    <path d="M30,500 h60 M30,494 v12 M90,494 v12" stroke="#222"/>${T(98, 504, 'plan sans échelle', { size: 9 })}`);
}

// Carte (écran Carte), 1000 × 680 : le sous-marin en coupe.
function ss_carte() {
  return svg(1000, 680, 'Coupe du sous-marin la Mélusine près de la surface : trois ponts, soute à batteries, antenne dehors', `
    ${R(0, 0, 1000, 680, '#07202e')}${R(0, 0, 1000, 118, '#9fc0cf')}<path d="M0,118 Q60,104 120,118 T240,118 T360,118 T480,118 T600,118 T720,118 T840,118 T1000,118" stroke="#e8f4f8" stroke-width="5" fill="#0b3145"/>
    ${range(26, (i) => C((i * 157) % 1000, 150 + (i * 83) % 500, 2 + (i % 4), '#4f93ab', 'opacity=".35"'))}
    <path d="M760,118 L620,680 M300,118 L380,680" stroke="#1d5068" stroke-width="60" opacity=".25"/>
    <path d="M430,196 V132 H560 V196 Z" fill="#33434d" stroke="#0a1216" stroke-width="4"/><path d="M480,132 V70 M480,70 h22 M520,132 V84" stroke="#33434d" stroke-width="7"/>${C(520, 80, 6, '#e4572e')}
    <g transform="translate(0 -39.2) scale(1 1.2)"><path d="M60,370 Q60,196 250,196 H820 Q968,196 968,366 Q968,556 820,556 H250 Q60,556 60,370 Z" fill="#33434d" stroke="#0a1216" stroke-width="6"/>
    <path d="M78,370 Q80,214 254,212 H816 Q950,214 950,366 Q950,540 816,540 H254 Q78,540 78,370 Z" fill="#dfe6e8"/>
    <path d="M60,370 L10,300 V440 Z" fill="#33434d"/><path d="M14,366 h-10 M10,320 v96" stroke="#c8a24a" stroke-width="10"/>
    <path d="M96,312 H944 M96,426 H944" stroke="#59666e" stroke-width="7"/>
    <path d="M400,312 V212 M530,312 V212 M648,312 V212 M782,312 V212 M240,426 V312 M448,426 V312 M622,426 V312 M782,426 V312 M480,540 V426 M622,540 V426" stroke="#8c989f" stroke-width="4"/>
    ${R(246, 455, 230, 60, '#f0d98f', 'opacity=".8"')}${range(9, (i) => R(254 + i * 25, 470, 17, 40, '#c9a94a'))}
    ${range(12, (i) => C(140 + i * 66, 226, 5, '#e4572e', 'opacity=".75"'))}
    <path d="M286,312 v-46 M300,312 v-46 M286,280 h14 M286,294 h14" stroke="#59666e" stroke-width="3"/><path d="M906,426 V312 M922,426 V312 M906,336 h16 M906,356 h16 M906,376 h16 M906,396 h16" stroke="#59666e" stroke-width="3"/>
    </g>${T(500, 660, 'LA MÉLUSINE — COUPE', { anchor: 'middle', size: 15, weight: 700, fill: '#cfe3ec' })}${T(940, 660, 'AVANT →', { anchor: 'end', size: 13, weight: 700, fill: '#e4a38f' })}`);
}

// Poste torpilles (planche A03), 640 × 400. L'avant est à droite.
function ss_torpilles(p = {}) {
  const v = p.v || 1;
  if (v === 3) return svg(640, 400, 'Photo du vestiaire d’Elouan Rivoal : le trousseau de clés pend à la patère, à côté d’une photo de deux frères', `
    ${R(0, 0, 640, 400, '#55626a')}${range(4, (i) => R(20 + i * 156, 20, 144, 370, '#7f8d95', 'stroke="#333d43" stroke-width="4"'))}
    ${R(176, 20, 144, 370, '#2a3238', 'stroke="#333d43" stroke-width="4"')}<path d="M176,20 L96,44 V398 L176,390 Z" fill="#94a2aa" stroke="#333d43" stroke-width="4"/><path d="M168,196 l-14,10 l12,8" stroke="#e4572e" stroke-width="4" fill="none"/>
    ${R(190, 60, 116, 6, '#8c989f')}${C(224, 72, 6, '#c9cfd4')}${keys(224, 96, 1)}
    ${R(256, 84, 48, 60, '#f4f1ea', 'stroke="#aaa"')}${R(260, 88, 40, 34, '#9fc9de')}${R(260, 110, 40, 12, '#e4cf9a')}${person(272, 116, 0.22, '#345')}${person(288, 116, 0.19, '#a43')}
    <path d="M196,230 q50,-26 104,0 V360 H196 Z" fill="#22314f"/>${T(350, 70, 'serrure cassée', { size: 16, fill: '#ffd9cf', weight: 700 })}`);
  if (v === 2) return svg(640, 400, 'Photo rapprochée du sol : les vis sont en tas contre le dos du corps, rien dessous, rien devant', `
    ${R(0, 0, 640, 400, '#6d7a81')}${range(9, (i) => `<path d="M${i * 80},0 V400" stroke="#5c686f" stroke-width="2"/>`)}
    <path d="M330,40 Q300,200 330,372 L470,372 Q500,200 470,40 Z" fill="#22314f" stroke="#121b2e" stroke-width="5"/>${range(10, (i) => C(346 + (i * 29) % 40, 90 + i * 26, 4, '#6d7a81'))}${T(404, 214, 'le corps', { anchor: 'middle', size: 18, weight: 700, fill: '#e6ebf2' })}
    ${pile(120, 330, 46, 196, 250, 1.1)}${range(26, (i) => screw(268 + (i * 17) % 46, 70 + i * 11.4, i * 53, 1.1))}
    <path d="M60,380 H250 M236,370 L252,380 L236,390" stroke="#ffd400" stroke-width="4" fill="none"/>${T(60, 368, 'vers l’avant', { size: 16, weight: 700, fill: '#ffe680' })}${T(560, 210, 'rien', { anchor: 'middle', size: 20, weight: 700, fill: '#e8edf0' })}`);
  return svg(640, 400, 'Photo du poste torpilles : échelle, panneau ouvert, corps au pied de l’échelle, établi renversé à gauche', `
    ${R(0, 0, 640, 400, '#4d5a62')}${R(0, 236, 640, 164, '#7b878d')}${range(2, (i) => `${C(560, 110 + i * 110, 44, '#a8b2b8', 'stroke="#39444a" stroke-width="8"')}${C(560, 110 + i * 110, 22, '#33434d')}`)}
    ${R(360, 0, 110, 14, '#101518')}${R(470, 0, 12, 60, '#94a2aa', 'transform="rotate(24 470 0)"')}${ladder(384, 6, 250)}
    ${R(30, 196, 170, 16, '#8a6a44')}${R(42, 212, 12, 100, '#5a4430')}${R(178, 212, 12, 100, '#5a4430')}<g transform="rotate(86 176 186)">${R(150, 172, 44, 26, '#c22', 'stroke="#611" stroke-width="3"')}</g>
    ${range(34, (i) => screw(284 + (i * 29) % 100, 262 + (i * 47) % 112, i * 43, 0.7))}${range(24, (i) => screw(366 + (i * 13) % 26, 266 + i * 4.6, i * 57, 0.7))}${across(424, 316, 0.95)}
    ${T(20, 30, '← ARRIÈRE', { size: 14, fill: '#fff', weight: 700 })}${T(620, 390, 'AVANT →', { anchor: 'end', size: 14, fill: '#111', weight: 700 })}`);
}

// Le panneau du local à déchets (planche A12), 640 × 400.
function ss_panneau(p = {}) {
  const board = (x, y, w, h) => `${R(x, y, w, h, '#f6f4ee', 'rx="4" stroke="#9aa0a4" stroke-width="3"')}${[[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].map(([a, b]) => C(x + a, y + b, 5, '#333')).join('')}${range(6, (i) => R(x + 50, y + 80 + i * 26, w - 150 - (i % 3) * 40, 5, '#dcdad2'))}`;
  if ((p.v || 1) === 2) return svg(640, 400, 'Gros plan : les coulures de café s’écartent de 8 degrés vers l’arrière', `
    ${R(0, 0, 640, 400, '#f6f4ee')}<path d="M400,30 V370" stroke="#b02a1a" stroke-width="2.5" stroke-dasharray="9 6"/>${T(410, 366, 'bord du panneau : 0°', { size: 14, fill: '#b02a1a', weight: 700 })}
    <ellipse cx="400" cy="46" rx="26" ry="18" fill="#6a3d1e"/><path d="M400,46 L${(400 - 290 * TAN8).toFixed(1)},336" stroke="#6a3d1e" stroke-width="10" stroke-linecap="round"/><circle cx="${(400 - 290 * TAN8).toFixed(1)}" cy="336" r="9" fill="#6a3d1e"/>
    <ellipse cx="180" cy="60" rx="18" ry="12" fill="#6a3d1e"/><path d="M180,60 L${(180 - 220 * TAN8).toFixed(1)},280" stroke="#6a3d1e" stroke-width="7" stroke-linecap="round"/><ellipse cx="560" cy="80" rx="14" ry="10" fill="#6a3d1e"/><path d="M560,80 L${(560 - 180 * TAN8).toFixed(1)},260" stroke="#6a3d1e" stroke-width="6" stroke-linecap="round"/>
    <path d="M400,290 A244,244 0 0 1 ${(400 - 244 * Math.sin(8 * Math.PI / 180)).toFixed(1)},${(46 + 244 * Math.cos(8 * Math.PI / 180)).toFixed(1)}" stroke="#124" stroke-width="3" fill="none"/>${T(318, 300, '8°', { anchor: 'middle', size: 34, weight: 700, fill: '#124' })}
    ${T(20, 384, '← arrière', { size: 16, weight: 700 })}${T(620, 30, 'avant →', { anchor: 'end', size: 16, weight: 700 })}`);
  return svg(640, 400, 'Photo d’un panneau blanc éclaboussé de café, percé de quatre trous de vis, gravé HAUT et AVANT', `
    ${R(0, 0, 640, 400, '#39434a')}<path d="M40,350 Q320,400 600,346 V400 H40 Z" fill="#20272c"/>${board(80, 26, 480, 320)}
    ${drips(140, 62, 340, 200, 8)}${T(320, 334, 'HAUT ↑        AVANT →', { anchor: 'middle', size: 15, weight: 700, fill: '#666' })}
    <path d="M80,366 H560 M80,358 v16 M560,358 v16" stroke="#ffd400" stroke-width="3"/>${T(320, 388, '60 cm', { anchor: 'middle', size: 16, weight: 700, fill: '#ffe27a' })}<path d="M584,26 V346 M576,26 h16 M576,346 h16" stroke="#ffd400" stroke-width="3"/>${T(608, 190, '40 cm', { anchor: 'middle', size: 16, weight: 700, fill: '#ffe27a', rot: 90 })}`);
}

// Local du sas : v1 la trace claire, v2 le râtelier (planche B09, 640 × 400), v3 pour la lampe (1000 × 640).
function ss_sas(p = {}) {
  const v = p.v || 1;
  if (v === 1) return svg(640, 400, 'Photo du local du sas : à gauche de la porte ronde, une trace claire rectangulaire avec quatre trous de vis', `
    ${R(0, 0, 640, 400, '#6f7f88')}${R(0, 340, 640, 60, '#4a565d')}${hatch(470, 190, 130)}${T(470, 356, 'SAS', { anchor: 'middle', size: 18, weight: 700, fill: '#fff' })}
    ${R(60, 80, 252, 168, '#a9b6bd', 'stroke="#87959d" stroke-dasharray="6 4"')}${[[72, 92], [300, 92], [72, 236], [300, 236]].map(([x, y]) => C(x, y, 5, '#1d2529')).join('')}<path d="M60,266 H312 M60,259 v14 M312,259 v14" stroke="#ffd400" stroke-width="2"/>${T(186, 290, '60 × 40 cm', { anchor: 'middle', size: 17, weight: 700, fill: '#ffe680' })}
    ${T(20, 32, 'éclairage en panne : photo au flash', { size: 14, fill: '#e6edf0' })}`);
  if (v === 2) return svg(640, 400, 'Photo du râtelier : seize plombs numérotés, l’un d’eux est à l’envers', `
    ${R(0, 0, 640, 400, '#4a565d')}${range(2, (r) => R(30, 170 + r * 150, 580, 14, '#8a6a44'))}
    ${range(16, (i) => { const x = 68 + (i % 8) * 72, y = 132 + Math.floor(i / 8) * 150; return `<g transform="translate(${x} ${y}) scale(1.35)">${lead(0, 0, i === 10 ? '' : i + 1)}</g>${i === 10 ? '<path d="M' + (x - 9) + ',' + (y + 4) + ' h18" stroke="#5b6369" stroke-width="3"/>' : ''}`; })}
    ${C(212, 282, 48, 'none', 'stroke="#ffd400" stroke-width="4"')}${T(212, 372, 'à l’envers', { anchor: 'middle', size: 17, weight: 700, fill: '#ffe680' })}`);
  return svg(1000, 640, 'Le local du sas dans le noir : porte ronde à hublot, trace claire du panneau, râtelier de plombs, combinaisons', `
    ${R(0, 0, 1000, 640, '#6f7f88')}${R(0, 520, 1000, 120, '#4f5b62')}${range(11, (i) => `<path d="M${i * 100},520 L${i * 110 - 50},640" stroke="#414b51" stroke-width="2"/>`)}
    ${R(374, 88, 272, 184, '#a9b6bd')}<path d="M390,100 h240 M390,258 h240" stroke="#9aa8b0" stroke-width="2"/>${[[390, 104], [630, 104], [390, 256], [630, 256]].map(([x, y]) => C(x, y, 6, '#1d2529', 'stroke="#e6d28a" stroke-width="2"')).join('')}${T(510, 184, '', {})}
    ${hatch(820, 300, 160)}<path d="M770,286 l7,8 M782,280 l5,9 M795,278 l4,9 M776,312 l7,6 M788,317 l6,7 M802,318 l5,8" stroke="#eef4f6" stroke-width="4"/>${T(820, 492, 'SAS', { anchor: 'middle', size: 20, weight: 700, fill: '#20282d' })}
    ${R(60, 330, 340, 12, '#8a6a44')}${R(60, 420, 340, 12, '#8a6a44')}${range(12, (i) => { const x = 90 + (i % 6) * 48, y = 312 + Math.floor(i / 6) * 90; return i === 11 ? `${lead(x, y - 2, '', true)}<path d="M${x - 18},${y - 12} q8,-4 12,4 q-2,10 -12,8 Z" fill="#6d1f1a"/>` : i === 5 ? '' : lead(x, y, i < 5 ? i + 1 : i); })}
    ${R(60, 432, 14, 100, '#5a4430')}${R(386, 432, 14, 100, '#5a4430')}<g transform="translate(250 560) rotate(96)">${cup(0, 0, 1.1)}</g>
    ${R(456, 582, 14, 11, '#fff', 'stroke="#888" transform="rotate(-6 463 588)"')}${R(473, 586, 14, 11, '#fff', 'stroke="#888"')}
    ${range(2, (i) => `<path d="M${120 + i * 110},70 q40,-20 80,0 l12,150 h-24 l-10,50 h-36 l-10,-50 h-24 Z" fill="#1b2226" stroke="#0c1012" stroke-width="3"/>`)}
    ${R(590, 440, 40, 70, '#222', 'rx="6"')}${T(610, 432, '20 31', { anchor: 'middle', size: 13, fill: '#e6edf0' })}`);
}

// Chambre du second (planche C05), 640 × 400.
function ss_chambre(p = {}) {
  const L = ['Ici, tout va.', 'La mer dort.', 'Eau tiède.', 'Toux passée.', 'Appétit correct.', 'Insomnie, un peu.', 'Travail habituel.', 'Dos douloureux.', 'Ail partout.', 'Nuits longues.', 'Silence demain.', 'Lettre bientôt.', 'Excusez mon silence.', 'Soyez patiente.', 'Attendez-moi.', 'Sincèrement.'];
  if ((p.v || 1) === 2) return svg(640, 400, 'Photo d’une armoire : cinq chemises blanches numérotées, la quatrième manque', `
    ${R(0, 0, 640, 400, '#3a3029')}${R(30, 20, 580, 370, '#6b563f', 'stroke="#2a221c" stroke-width="8"')}<path d="M50,60 H590" stroke="#c3cad0" stroke-width="8"/>
    ${range(6, (i) => { const x = 98 + i * 89; return i === 3 ? `<path d="M${x},60 v14 l-34,22 h68 l-34,-22" stroke="#c3cad0" stroke-width="4" fill="none"/>${T(x, 250, '?', { anchor: 'middle', size: 54, weight: 700, fill: '#e8b04a' })}` : `<path d="M${x},60 v14" stroke="#c3cad0" stroke-width="4"/><path d="M${x - 10},76 L${x - 38},98 V330 H${x + 38} V98 L${x + 10},76 L${x},92 Z" fill="#f7f7f4" stroke="#b9bdbf" stroke-width="2"/>${R(x - 22, 104, 12, 5, '#c8a24a')}${T(x, 316, i + 1, { anchor: 'middle', size: 20, weight: 700, fill: '#456' })}`; })}`);
  return svg(640, 400, 'Photo du message imprimé : la première lettre de chaque ligne est entourée en rouge', `
    ${R(0, 0, 640, 400, '#4a3a2a')}${R(20, 14, 600, 372, '#fbf9f3', 'transform="rotate(-1 320 200)" stroke="#c9c3b4"')}
    ${L.map((t, i) => { const x = 64 + Math.floor(i / 8) * 290, y = 62 + (i % 8) * 42; return `${C(x + 8, y - 7, 15, 'none', 'stroke="#d02a1a" stroke-width="3"')}${T(x, y, t, { size: 21, font: 'Courier Prime, monospace' })}`; }).join('')}`);
}

// Le PC électrique (scène à zoomer), 1000 × 640.
function ss_elec() {
  return svg(1000, 640, 'Le PC électrique : mur de cadrans, téléphone et voyant rouge, feuille des tensions, échelle vers le local du sas, trappe jaune', `
    ${R(0, 0, 1000, 640, '#53616a')}${R(0, 500, 1000, 140, '#3b464d')}
    ${R(50, 60, 500, 330, '#a9b4ba', 'stroke="#39444a" stroke-width="6" rx="8"')}${range(15, (i) => { const x = 105 + (i % 5) * 98, y = 118 + Math.floor(i / 5) * 98; return `${C(x, y, 36, '#f4f6f7', 'stroke="#333" stroke-width="4"')}<path d="M${x},${y} L${x + Math.cos(-2.2 + (i % 4) * 0.5) * 27},${y + Math.sin(-2.2 + (i % 4) * 0.5) * 27}" stroke="#c22" stroke-width="3"/>${T(x, y + 24, 'V', { anchor: 'middle', size: 11 })}`; })}
    ${R(60, 402, 480, 90, '#7d8b93', 'stroke="#39444a" stroke-width="4"')}${R(290, 410, 84, 66, '#fbf9f3', 'stroke="#999" transform="rotate(-3 330 440)"')}${T(330, 426, 'TENSIONS', { anchor: 'middle', size: 9, weight: 700 })}${T(306, 440, '21 h 30  50,3', { size: 7.5, fill: '#777' })}${T(306, 450, '22 h      50,1', { size: 7.5, fill: '#777' })}${T(306, 461, '22 h 30  49,9', { size: 8.5, fill: '#1430b0', weight: 700 })}${T(306, 471, '23 h      49,6', { size: 7.5, fill: '#777' })}
    ${R(598, 170, 84, 220, '#2a3136', 'rx="8" stroke="#0e1214" stroke-width="4"')}${C(640, 210, 17, '#e33', 'stroke="#ffb0a0" stroke-width="4"')}${C(640, 210, 60, '#e33', 'opacity=".12"')}${T(640, 256, 'APPEL', { anchor: 'middle', size: 12, fill: '#eee', weight: 700 })}
    ${R(618, 274, 24, 92, '#5b666d', 'rx="10"')}<path d="M630,366 q-8,40 18,34 q22,-6 14,-50" stroke="#111" stroke-width="5" fill="none"/>${T(662, 330, '20 24', { anchor: 'middle', size: 11, fill: '#eee' })}
    ${R(800, 0, 120, 26, '#0e1214')}${ladder(824, 10, 490, 7, 72)}<path d="M846,238 q14,-8 24,4 q-10,10 -20,4" stroke="#22314f" stroke-width="4" fill="none"/>${T(860, 60, '', {})}${R(934, 40, 56, 40, '#f4f1ea')}${T(962, 58, 'SAS', { anchor: 'middle', size: 13, weight: 700 })}${T(962, 73, '↑', { anchor: 'middle', size: 13, weight: 700 })}
    <path d="M70,600 L110,516 H290 L262,600 Z" fill="#e6bf3a" stroke="#6b5410" stroke-width="5"/>${T(182, 566, 'BATTERIES', { anchor: 'middle', size: 18, weight: 700 })}<path d="M118,524 h50" stroke="#fff6cf" stroke-width="3"/>
    ${R(430, 470, 100, 16, '#5a4430', 'rx="6"')}<path d="M446,486 L436,590 M514,486 L526,590" stroke="#2c2118" stroke-width="9"/>`);
}

// La soute à batteries (fouille minutée), 1000 × 640.
function ss_soute() {
  return svg(1000, 640, 'La soute à batteries : tunnel bas, bacs d’acide, chariot sur rails, tournevis, trappe avant, photo scotchée', `
    ${R(0, 0, 1000, 640, '#3c4449')}<path d="M0,0 H1000 V110 L760,170 H240 L0,110 Z" fill="#2c3337"/><path d="M0,640 L240,430 H760 L1000,640 Z" fill="#5d686e"/>
    ${R(240, 150, 520, 280, '#4a5359')}${range(5, (i) => R(20 + i * 46, 250 - i * -6, 40, 200 - i * 12, '#c9a94a', 'stroke="#5d4c14" stroke-width="4"'))}${range(4, (i) => R(770 + i * 52, 330 + i * 4, 44, 130 + i * 10, '#c9a94a', 'stroke="#5d4c14" stroke-width="4"'))}
    <path d="M188,300 q14,-10 26,4 l-4,26 h-20 Z" fill="#e8f0c0" stroke="#7c8a30" stroke-width="2"/><path d="M200,336 q7,14 0,20 q-8,-6 0,-20" fill="#d7ea6a"/><path d="M206,366 q5,10 0,14 q-6,-4 0,-14" fill="#d7ea6a"/>
    <path d="M300,640 L420,430 M700,640 L580,430" stroke="#c3cad0" stroke-width="10"/>${range(5, (i) => `<path d="M${410 - i * 26},${450 + i * 42} H${590 + i * 26}" stroke="#3a4247" stroke-width="6"/>`)}
    <path d="M372,410 H628 L650,470 H350 Z" fill="#a9743c" stroke="#5a3a18" stroke-width="5"/>${range(4, (i) => C(380 + i * 80, 482, 11, '#22282c', 'stroke="#8c989f" stroke-width="3"'))}<path d="M404,424 q30,-10 52,4 q4,18 -22,18 q-34,2 -30,-22 Z" fill="#5a2318" opacity=".85"/>${range(9, (i) => C(500 + (i * 31) % 110, 424 + (i * 17) % 34, 3.5, '#2a1a0c'))}
    <g transform="translate(700 545) rotate(24)">${R(-34, -6, 32, 12, '#d9a43a', 'rx="4"')}<path d="M-2,0 H30" stroke="#d8dde0" stroke-width="5"/>${R(26, -4, 8, 8, '#fff')}${T(-18, 4, 'R. F.', { anchor: 'middle', size: 8, weight: 700 })}</g>
    ${R(836, 200, 90, 100, '#94a2aa', 'stroke="#22292d" stroke-width="6"')}${C(850, 214, 6, '#e8dc8a')}${C(850, 286, 6, '#e8dc8a')}${R(896, 240, 18, 24, '#22292d')}${T(880, 192, 'TRAPPE AVANT', { anchor: 'middle', size: 12, fill: '#fff', weight: 700 })}
    ${R(532, 148, 58, 44, '#f4f1ea', 'stroke="#aaa"')}${R(536, 152, 50, 32, '#9fc9de')}${range(3, (i) => person(547 + i * 14, 182, 0.24, ['#22314f', '#333', '#44506a'][i]))}${R(550, 143, 22, 9, '#f3e9b8')}
    ${range(4, (i) => C(290 + i * 105 + (i > 1 ? 105 : 0), 162, 7, '#e33', 'opacity=".9"'))}`);
}

// Examen du corps en appel vidéo, 1000 × 640.
function ss_body() {
  return svg(1000, 640, 'Appel vidéo : la chambre froide, le corps sur un brancard', `
    ${R(0, 0, 1000, 640, '#2a3a42')}${range(3, (r) => `${R(0, 60 + r * 60, 1000, 8, '#5d6f78')}${range(7, (i) => R(30 + i * 140, 24 + r * 60, 90, 34, ['#7d8f58', '#a9743c', '#8c989f'][(i + r) % 3], 'rx="4" opacity=".55"'))}`)}${R(90, 220, 860, 220, '#8a979b', 'stroke="#56656a" stroke-width="4" rx="18"')}
    <circle cx="170" cy="315" r="48" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="3"/><path d="M126,300 Q170,246 214,300 Q170,274 126,300 Z" fill="#e6e6e2"/><path d="M146,334 q24,-10 48,0 q-24,14 -48,0" fill="#f0f0ec"/>
    <path d="M230,262 C 340,240 480,240 600,256 L600,382 C 480,396 340,396 230,378 Z" fill="#22314f" stroke="#111a2c" stroke-width="3"/><path d="M280,290 V356 M280,300 h6 M280,325 h6 M280,350 h6" stroke="#c8a24a" stroke-width="5"/>${R(396, 294, 48, 34, '#2c3f66', 'stroke="#c9d2e0" stroke-width="2" stroke-dasharray="5 4"')}${range(9, (i) => C(500 + (i * 23) % 80, 372 + (i * 11) % 22, 4, '#8a979b'))}
    <path d="M588,282 Q650,280 700,318 L700,372" stroke="#22314f" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M616,284 q24,-4 48,18 q-20,10 -44,2 Z" fill="#6a3d1e" opacity=".9"/><ellipse cx="700" cy="392" rx="17" ry="14" fill="#cbb6a4" stroke="#6b5a4c" stroke-width="2"/>
    <path d="M600,262 C 640,256 660,258 672,268 L716,270 C 780,268 820,280 840,290 L840,356 C 800,372 740,372 730,366 L728,316 Q690,270 600,268 Z" fill="#2c3036" stroke="#15181b" stroke-width="3"/><ellipse cx="764" cy="330" rx="26" ry="20" fill="#59636a" opacity=".7"/>
    ${R(836, 288, 60, 34, '#111', 'rx="12"')}${R(836, 328, 60, 34, '#111', 'rx="12"')}
    ${R(20, 20, 330, 34, '#000', 'opacity=".6" rx="6"')}<circle cx="40" cy="37" r="7" fill="#e33"/>${T(56, 43, 'Antenne · Dr Fontanel · EN DIRECT', { size: 13, fill: '#eee' })}
    ${R(760, 470, 200, 140, '#0e1315', 'stroke="#445" rx="8"')}${person(860, 600, 0.9, '#4a5a4e')}<circle cx="860" cy="517" r="13" fill="#c9a68c"/>`);
}

// Réalité augmentée du poste torpilles : panorama 3000 × 1000 ; « now » (rangé) et « then » (panorama de 1 h 10).
function ss_ar(p = {}) {
  if (p.t === 'then') {
    const g = (s) => `<g fill="none" stroke="#5ff2e0" stroke-width="5" opacity=".95">${s}</g>`;
    return svg(3000, 1000, 'Panorama de la nuit superposé à la pièce : boîte renversée, trappe, vis, corps, échelle, trousseau de clés', `
      ${R(0, 0, 3000, 1000, '#03241f', 'opacity=".45"')}
      <g transform="rotate(84 590 440)">${R(556, 416, 70, 46, '#c22', 'stroke="#5ff2e0" stroke-width="4"')}</g>${g('<circle cx="580" cy="440" r="66" stroke-dasharray="10 8"/>')}
      ${range(30, (i) => screw(690 + i * 19, 640 + (i * 37) % 60, i * 41, 1.3))}<path d="M880,570 H1050 L1036,630 H866 Z" fill="none" stroke="#5ff2e0" stroke-width="6"/>${T(958, 610, 'BATTERIES', { anchor: 'middle', size: 24, weight: 700, fill: '#5ff2e0' })}
      ${range(70, (i) => screw(1400 + ((i * 53) % 210), 640 + (((i * 53) % 210) / 210) * (((i * 29) % 100) - 50) * 2.4, i * 47, 1.5))}${g('<ellipse cx="1500" cy="625" rx="130" ry="130" stroke-dasharray="10 8"/>')}
      ${across(1700, 625, 2)}${g('<ellipse cx="1710" cy="625" rx="110" ry="170" stroke-dasharray="12 10"/>')}
      ${g('<path d="M2020,110 V590 M2110,110 V590"/>')}${g(range(9, (i) => `<path d="M2020,${140 + i * 54} h90"/>`))}${T(2065, 90, 'panneau ouvert', { anchor: 'middle', size: 26, fill: '#5ff2e0' })}
      ${R(2330, 300, 190, 420, '#0c2a26', 'opacity=".7"')}${keys(2410, 420, 1.7)}${R(2446, 380, 66, 80, '#f4f1ea')}${R(2452, 386, 54, 46, '#9fc9de')}${person(2468, 428, 0.3, '#345')}${person(2490, 428, 0.26, '#a43')}${g('<rect x="2326" y="296" width="198" height="428" stroke-dasharray="12 10"/>')}
      ${T(1500, 120, 'PANORAMA — 11/02/2028 — 01:10', { anchor: 'middle', size: 40, fill: '#5ff2e0', weight: 700 })}`);
  }
  return svg(3000, 1000, 'Le poste torpilles aujourd’hui : rangé, propre, échelle fermée', `
    ${R(0, 0, 3000, 1000, '#4d5a62')}${R(0, 500, 3000, 500, '#7b878d')}${range(15, (i) => `<path d="M${i * 210},500 L${i * 230 - 150},1000" stroke="#6a767c" stroke-width="4"/>`)}<path d="M0,90 H3000 M0,130 H3000" stroke="#39444a" stroke-width="16"/>${range(12, (i) => C(130 + i * 250, 180, 14, '#e4572e', 'opacity=".8"'))}
    ${R(380, 480, 400, 26, '#8a6a44')}${R(410, 506, 22, 180, '#5a4430')}${R(730, 506, 22, 180, '#5a4430')}${R(560, 440, 70, 42, '#c22', 'stroke="#611" stroke-width="4"')}
    <path d="M880,570 H1050 L1036,630 H866 Z" fill="#6a767c" stroke="#39444a" stroke-width="4"/>
    ${range(2, (r) => range(2, (i) => `${C(1330 + i * 260, 240 + r * 180, 72, '#a8b2b8', 'stroke="#39444a" stroke-width="14"')}${C(1330 + i * 260, 240 + r * 180, 34, '#33434d')}`))}
    ${R(1980, 60, 170, 24, '#22292d')}${ladder(2020, 84, 500, 9, 90)}
    ${range(4, (i) => R(2230 + i * 190 - (i > 0 ? 90 : 90), 280, 180, 440, '#7f8d95', 'stroke="#333d43" stroke-width="8"'))}
    ${T(1500, 120, 'AUJOURD’HUI — 11/02/2028', { anchor: 'middle', size: 40, fill: '#e6e6e6', weight: 700 })}`);
}

// Images du film final, 800 × 450.
function ss_frame(p = {}) {
  const k = p.k || 'coup';
  const bg = (c) => R(0, 0, 800, 450, c);
  const red = `${bg('#2a1012')}${range(6, (i) => C(80 + i * 130, 30, 9, '#ff5a3c'))}<path d="M0,60 H800" stroke="#4a1c1c" stroke-width="10"/>${R(0, 380, 800, 70, '#1a0a0b')}`;
  const S = {
    coups: () => `${bg('#0b1c26')}${hatch(400, 225, 180)}${T(130, 160, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#cfe3ec' })}${T(130, 230, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#cfe3ec' })}${T(130, 300, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#cfe3ec' })}${T(670, 160, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#7fa6b6' })}${T(670, 230, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#7fa6b6' })}${T(670, 300, 'TOC', { anchor: 'middle', size: 34, weight: 700, fill: '#7fa6b6' })}`,
    message: () => `${bg('#3a2f25')}${R(240, 30, 320, 390, '#fbf9f3', 'transform="rotate(-2 400 225)"')}${range(16, (i) => `${T(286, 66 + i * 22, 'ILETAITDANSLESAS'[i], { size: 18, weight: 700, font: 'Courier Prime, monospace' })}${R(306, 60 + i * 22, 90 + (i * 37) % 70, 5, '#c9c3b4')}`)}<path d="M640,430 L566,330" stroke="#22314f" stroke-width="14"/>`,
    cafes: () => `${red}${R(140, 300, 520, 22, '#8a6a44')}<g transform="translate(310 262)">${cup(0, 0, 2.2)}</g><g transform="translate(490 262)">${cup(0, 0, 2.2)}</g>${R(530, 284, 26, 18, '#fff', 'transform="rotate(-12 540 290)"')}${R(560, 286, 26, 18, '#fff', 'transform="rotate(8 570 290)"')}`,
    coup: () => `${red}<g transform="rotate(-8 400 225)">${R(470, 70, 210, 140, '#f6f4ee', 'stroke="#999" stroke-width="3"')}${drips(490, 86, 180, 84, 6)}</g>${person(330, 390, 1.5, '#0d0607')}${person(500, 390, 1.5, '#160a0c')}<g transform="translate(392 214) rotate(-28)">${lead(0, 0, '11')}</g>${cup(570, 372, 1, 80)}`,
    voyant: () => `${bg('#14181b')}${C(400, 170, 160, '#e33', 'opacity=".16"')}${C(400, 170, 90, '#e33', 'opacity=".3"')}${C(400, 170, 36, '#ff4a34')}${R(370, 250, 60, 150, '#2d353a', 'rx="20"')}${T(400, 430, '20 31 → 20 24', { anchor: 'middle', size: 22, weight: 700, fill: '#ffb0a0' })}`,
    chariot: () => `${bg('#1c2226')}${R(0, 90, 800, 16, '#3a4247')}${range(10, (i) => R(14 + i * 80, 120, 64, 110, '#8a7434', 'stroke="#3d3312" stroke-width="4"'))}<path d="M0,372 H800" stroke="#8c989f" stroke-width="8"/>${R(330, 336, 280, 14, '#a9743c')}${C(370, 358, 12, '#8c989f')}${C(570, 358, 12, '#8c989f')}${lying(470, 334, 1.15)}<g transform="translate(200 356)">${lying(0, 0, 1.15, '#4a4030')}</g>${range(3, (i) => `<path d="M${430 + i * 60},${244 + i * 14} q6,12 0,18 q-7,-6 0,-18" fill="#d7ea6a"/>`)}`,
    ronde: () => `${red}${R(500, 120, 120, 150, '#8c989f', 'rx="10" stroke="#333" stroke-width="5"')}${C(560, 190, 22, '#222')}${T(560, 254, '4', { anchor: 'middle', size: 30, weight: 700 })}${person(400, 390, 1.5, '#0d0607')}<path d="M430,250 L540,192" stroke="#0d0607" stroke-width="20" stroke-linecap="round"/>${T(130, 200, '4 → 1', { anchor: 'middle', size: 54, weight: 700, fill: '#ff9a84' })}`,
    echelle: () => `${red}${ladder(360, 60, 320, 9, 80, '#a08a8a')}${across(410, 372, 0.9)}${R(120, 60, 200, 46, '#4a2a2a')}${C(160, 76, 14, '#cbb6a4')}${R(176, 70, 130, 24, '#6b4a4a', 'rx="8"')}`,
    plongee: () => `${bg('#06202e')}${range(30, (i) => C((i * 131) % 800, (i * 67) % 450, 2 + (i % 4), '#4f93ab', 'opacity=".5"'))}<g transform="rotate(15 400 225)"><path d="M130,225 Q130,150 220,150 H590 Q690,150 690,225 Q690,300 590,300 H220 Q130,300 130,225 Z" fill="#33434d" stroke="#0a1216" stroke-width="6"/>${R(370, 96, 90, 56, '#33434d')}<path d="M130,225 L80,180 V270 Z" fill="#33434d"/>${range(7, (i) => C(210 + i * 62, 210, 9, '#e4572e'))}</g>${T(690, 90, '−15°', { anchor: 'middle', size: 40, weight: 700, fill: '#cfe3ec' })}`,
    cles: () => `${bg('#39444a')}${range(8, (i) => R(10 + i * 99, 30, 90, 390, '#7f8d95', 'stroke="#333d43" stroke-width="4"'))}${R(406, 30, 90, 390, '#161c20')}${keys(451, 150, 1.6)}${person(250, 440, 1.7, '#12191d')}<path d="M284,270 L410,180" stroke="#12191d" stroke-width="22" stroke-linecap="round"/>`,
    fin: () => `${bg('#f0b98a')}${C(620, 170, 46, '#fff2cf')}<path d="M0,280 Q60,266 120,280 T240,280 T360,280 T480,280 T600,280 T720,280 T840,280 V450 H0 Z" fill="#12445c"/><path d="M180,280 Q200,236 280,236 H470 Q540,240 560,280 Z" fill="#26343c"/>${R(330, 180, 70, 58, '#26343c')}<path d="M352,180 V130" stroke="#26343c" stroke-width="6"/><g transform="translate(170 100)"><ellipse rx="34" ry="16" fill="#26343c"/><path d="M30,0 L84,-10 M-60,-24 H60 M0,-24 V-14" stroke="#26343c" stroke-width="6"/></g>`
  };
  return svg(800, 450, 'Reconstitution', (S[k] || S.coup)());
}

export const MELUSINE = { ss_plan, ss_carte, ss_torpilles, ss_panneau, ss_sas, ss_chambre, ss_elec, ss_soute, ss_body, ss_ar, ss_frame };
