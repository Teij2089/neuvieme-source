// Illustrations de l'épisode « La Servante » (Théâtre de la Licorne). Vectorielles, lisibles en niveaux de gris.
const f = (n) => Math.round(n * 10) / 10;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'Inter, sans-serif'}" font-size="${o.size || 12}" fill="${o.fill || '#111'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.style ? ` font-style="${o.style}"` : ''}>${s}</text>`;
const grain = (id, a = 0.45) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="${a}"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>`;
const svg = (w, h, label, body, g) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${g ? `<defs>${grain(g)}</defs><g filter="url(#${g})">${body}</g>` : body}</svg>`;
const marker = (x, y, n) => `<rect x="${x}" y="${y}" width="20" height="20" fill="#eee" stroke="#000"/>${T(x + 6, y + 15, n, { size: 13, weight: 700 })}`;
const planks = (x, y, w, h, step = 22, c = '#6b5a48') => Array.from({ length: Math.ceil(w / step) }, (_, i) => `<line x1="${x + i * step}" y1="${y}" x2="${x + i * step}" y2="${y + h}" stroke="${c}" stroke-width="1"/>`).join('');

// Plan de sécurité du théâtre (niveau de la scène)
export function licorneplan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#222" stroke-width="2"/>${T(x + w / 2, y + h / 2 - (sub ? 3 : -4), label, { anchor: 'middle', size: 12, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 12, sub, { anchor: 'middle', size: 10 }) : ''}`;
  const door = (x, y, w, h, label, lx, ly, anchor) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#111"/>${T(lx, ly, label, { size: 10, weight: 700, anchor })}`;
  return svg(720, 520, 'Plan du Théâtre de la Licorne : façade, foyer, salle, scène, coulisses et quai', `
    <rect width="720" height="520" fill="#fff"/>
    ${T(16, 22, 'THÉÂTRE DE LA LICORNE — NIVEAU DE LA SCÈNE', { size: 13, weight: 700 })}
    ${room(20, 60, 120, 380, 'HALL', 'sous alarme', '#ececec')}
    ${room(140, 60, 130, 160, 'FOYER', 'réception')}
    ${room(140, 220, 130, 220, 'BUREAUX', 'direction, loge 2')}
    <path d="M270,60 L430,60 L430,440 L270,440 Z" fill="#f6f1e4" stroke="#222" stroke-width="2"/>
    ${T(350, 250, 'SALLE', { anchor: 'middle', size: 13, weight: 700 })}
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${290 + i * 2},${110 + i * 34} Q350,${120 + i * 34} ${410 - i * 2},${110 + i * 34}" stroke="#c8bfa8" fill="none"/>`).join('')}
    ${room(280, 400, 140, 34, 'RÉGIE', '1er balcon', '#e4e4e4')}
    <rect x="430" y="60" width="200" height="380" fill="#efe9dc" stroke="#222" stroke-width="2"/>
    ${T(530, 84, 'SCÈNE (plateau)', { anchor: 'middle', size: 12, weight: 700 })}
    <rect x="470" y="190" width="40" height="28" fill="#fff" stroke="#111" stroke-width="2" stroke-dasharray="4 2"/>${T(490, 236, 'trappe 3', { anchor: 'middle', size: 10, weight: 700 })}
    <circle cx="560" cy="250" r="7" fill="#111"/>${T(572, 254, 'servante', { size: 10 })}
    <rect x="600" y="110" width="22" height="300" fill="#ddd" stroke="#222"/>${T(611, 104, 'escalier de fer', { size: 9, anchor: 'middle' })}${T(611, 424, '→ galerie', { size: 9, anchor: 'middle' })}
    ${room(630, 60, 80, 170, 'COULISSE', 'jardin', '#f2f2f2')}
    ${room(630, 230, 80, 210, 'QUAI', 'déchargement', '#e7e0cf')}
    ${door(706, 300, 10, 50, 'porte du quai', 700, 366, 'end')}${T(700, 378, '(clé, grince)', { size: 9, anchor: 'end' })}
    ${door(560, 436, 50, 8, 'porte des artistes (digicode)', 585, 462, 'middle')}
    ${door(428, 300, 6, 30, '', 0, 0)}${T(434, 346, 'communication', { size: 9 })}${T(434, 357, '(code régie)', { size: 9 })}
    ${door(16, 200, 8, 80, '', 0, 0)}${T(30, 300, 'portes de', { size: 10 })}${T(30, 312, 'la façade', { size: 10 })}
    <path d="M430,60 L430,440" stroke="#8a2a20" stroke-width="5"/>${T(436, 456, 'cadre de scène', { size: 9 })}
    ${T(20, 488, 'Sous le plateau : dessous de scène (−3,5 m). Au-dessus : galerie de chargement côté jardin (+5 étages) et gril.', { size: 10 })}
    ${T(20, 504, 'Place du Marché-aux-Grains ↓ (devant la façade et la porte des artistes)', { size: 10 })}`);
}

// Le dessous de scène sous la trappe 3, silhouette à la craie
export function dessous() {
  return svg(640, 400, 'Dessous de scène sous la trappe ouverte, silhouette tracée à la craie, bougie', `
    <rect width="640" height="400" fill="#3b3b3b"/>
    <rect x="0" y="0" width="640" height="70" fill="#1d1d1d"/>
    <rect x="230" y="0" width="180" height="60" fill="#7c7c7c"/>${T(320, 40, 'trappe 3 ouverte', { anchor: 'middle', size: 13, fill: '#111', weight: 700 })}
    <path d="M230,60 L120,400 L520,400 L410,60 Z" fill="#fff" opacity="0.06"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 110}" y="70" width="14" height="330" fill="#2a2a2a"/>`).join('')}
    <path d="M0,240 L640,240 L640,400 L0,400 Z" fill="#5a5a58"/>
    <g fill="none" stroke="#f2f2f2" stroke-width="3" stroke-dasharray="7 4">
      <circle cx="232" cy="300" r="22"/>
      <path d="M254,288 L380,280 Q400,282 404,300 L400,318 L260,318 Z"/>
      <path d="M380,282 L450,262 M384,316 L452,336 M300,286 L300,252 M300,316 L292,356"/>
    </g>
    <ellipse cx="226" cy="324" rx="14" ry="6" fill="#4a1d1a" opacity="0.8"/>
    <g transform="translate(180 290)"><rect x="-6" y="-36" width="12" height="36" fill="#eee"/><ellipse cx="0" cy="0" rx="16" ry="4" fill="#ddd"/></g>
    ${marker(150, 340, 1)}${marker(208, 338, 2)}
    ${T(20, 388, '1 : bougie · 2 : seule tache de sang', { size: 12, fill: '#eee' })}`, 'gdes');
}

// La bougie soufflée et sa règle graduée
export function bougie() {
  const tick = (i) => `<line x1="0" y1="${f(-i * 9)}" x2="${i % 5 ? 10 : 18}" y2="${f(-i * 9)}" stroke="#222"/>${i % 5 ? '' : T(22, f(-i * 9 + 4), String(i), { size: 10 })}`;
  return svg(480, 400, 'Bougie de cire mesurée à 12,5 centimètres à côté d’une règle graduée', `
    <rect width="480" height="400" fill="#aaa59b"/>
    <ellipse cx="190" cy="352" rx="70" ry="16" fill="#efeadf" stroke="#999"/>
    <rect x="172" y="${f(352 - 12.5 * 9)}" width="36" height="${f(12.5 * 9)}" fill="#f7f4ec" stroke="#777"/>
    <path d="M190,${f(352 - 12.5 * 9)} l0,-10" stroke="#111" stroke-width="2"/>
    <path d="M172,${f(352 - 12.5 * 9 + 8)} q-6,20 2,34" stroke="#d8d2c2" stroke-width="5" fill="none"/>
    <rect x="176" y="330" width="28" height="12" fill="#fff" stroke="#555"/>${T(190, 339, 'Licorne — 30 cm', { size: 5, anchor: 'middle' })}
    <g transform="translate(270 352)"><rect x="0" y="-${f(30 * 9 + 4)}" width="34" height="${f(30 * 9 + 8)}" fill="#f4f1e6" stroke="#222"/>${Array.from({ length: 31 }, (_, i) => tick(i)).join('')}</g>
    <line x1="210" y1="${f(352 - 12.5 * 9)}" x2="270" y2="${f(352 - 12.5 * 9)}" stroke="#111" stroke-width="2" stroke-dasharray="4 3"/>
    ${T(320, f(352 - 12.5 * 9 + 4), '12,5 cm', { size: 15, weight: 700 })}
    ${T(20, 30, 'Pièce n° 2 — bougie après extinction', { size: 13, weight: 700 })}`, 'gbou');
}

// La servante couchée sur le plateau
export function servante() {
  return svg(640, 360, 'Lampe servante couchée sur le plateau, fiche débranchée', `
    <rect width="640" height="360" fill="#2e2a26"/>
    <path d="M0,150 L640,150 L640,360 L0,360 Z" fill="#6e5c48"/>${planks(0, 150, 640, 210, 32, '#5b4b3a')}
    <g transform="translate(300 250) rotate(-78)">
      <rect x="-5" y="-150" width="10" height="150" fill="#1b1b1b"/>
      <path d="M-30,0 L30,0 L0,-12 Z" fill="#1b1b1b"/>
      <path d="M-18,-150 L18,-150 L12,-196 L-12,-196 Z" fill="none" stroke="#111" stroke-width="3"/>
      <circle cx="0" cy="-176" r="14" fill="#e8e4d8"/>
    </g>
    <path d="M300,252 C380,300 430,250 470,300 S540,320 560,300" stroke="#111" stroke-width="4" fill="none"/>
    <rect x="556" y="292" width="20" height="14" fill="#333" stroke="#000"/>
    <rect x="600" y="230" width="30" height="40" fill="#c33" stroke="#000"/>${T(596, 222, 'prise de sécurité', { size: 11, fill: '#eee', anchor: 'end' })}
    ${marker(520, 320, 3)}`, 'gserv');
}

// Façade du théâtre (photo de presse)
export function facadelicorne() {
  return svg(640, 360, 'Façade à l’italienne du Théâtre de la Licorne', `
    <rect width="640" height="360" fill="#c9c9c9"/>
    <rect x="70" y="90" width="500" height="230" fill="#e2ddd2" stroke="#555" stroke-width="2"/>
    <path d="M60,92 L580,92 L580,74 L60,74 Z" fill="#bcb5a6" stroke="#555"/>
    ${T(320, 62, 'THÉÂTRE DE LA LICORNE', { anchor: 'middle', size: 20, font: 'Libre Baskerville, serif', weight: 700 })}
    ${Array.from({ length: 5 }, (_, i) => `<path d="M${110 + i * 95},300 L${110 + i * 95},200 Q${140 + i * 95},170 ${170 + i * 95},200 L${170 + i * 95},300 Z" fill="#7a7a7a" stroke="#444"/><rect x="${118 + i * 95}" y="110" width="44" height="60" fill="#9a9a9a" stroke="#555"/>`).join('')}
    <rect x="232" y="206" width="176" height="44" fill="#f3efe4" stroke="#333"/>${T(320, 226, 'LE ROI D’HIVER', { anchor: 'middle', size: 14, font: 'Libre Baskerville, serif', weight: 700 })}${T(320, 242, 'Première le 21 novembre', { anchor: 'middle', size: 10 })}
    <rect x="0" y="320" width="640" height="40" fill="#9c9c9c"/>`, 'gfacl');
}

// La scène au lendemain de l'incendie de 1987
export function incendie() {
  const r = rng(87);
  return svg(640, 380, 'Photo ancienne : la scène calcinée, poutres effondrées', `
    <rect width="640" height="380" fill="#4a4743"/>
    <rect x="80" y="40" width="480" height="300" fill="#2b2927" stroke="#111" stroke-width="10"/>
    ${Array.from({ length: 9 }, () => `<rect x="${f(90 + r() * 440)}" y="${f(60 + r() * 120)}" width="${f(120 + r() * 160)}" height="10" fill="#1a1918" transform="rotate(${f(-25 + r() * 50)} 320 200)"/>`).join('')}
    <rect x="150" y="70" width="340" height="14" fill="#5a4c3e"/>${T(320, 64, 'la poutre de 1872', { anchor: 'middle', size: 11, fill: '#e8e0d0' })}
    <path d="M80,340 L560,340 L520,300 L120,300 Z" fill="#383532"/>
    ${Array.from({ length: 60 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 380)}" r="${f(r() * 2)}" fill="#ddd" opacity="0.3"/>`).join('')}
    ${T(16, 368, '4 mars 1987', { size: 13, fill: '#efe6d2', font: 'Courier Prime, monospace' })}`, 'ginc');
}

// Coupe de la cage de scène côté jardin
export function cintres() {
  const lvl = (y, label) => `<line x1="80" y1="${y}" x2="600" y2="${y}" stroke="#222" stroke-width="2"/>${T(606, y + 4, label, { size: 11, weight: 700 })}`;
  return svg(720, 560, 'Coupe de la cage de scène : gril, galerie de chargement, porteuse 14, plateau, trappe 3 et dessous', `
    <rect width="720" height="560" fill="#fff"/>
    ${lvl(60, 'GRIL +18 m')}${T(300, 52, 'poutre de 1872', { size: 10, anchor: 'middle' })}<rect x="240" y="56" width="120" height="8" fill="#6b5a48"/>
    <rect x="80" y="130" width="90" height="12" fill="#ddd" stroke="#222"/>${T(84, 124, 'GALERIE DE CHARGEMENT +14,5 m', { size: 11, weight: 700 })}
    <rect x="100" y="104" width="50" height="26" fill="#fff" stroke="#222"/>${T(125, 98, 'râtelier', { size: 9, anchor: 'middle' })}${Array.from({ length: 5 }, (_, i) => `<rect x="${104 + i * 9}" y="108" width="6" height="18" fill="#555"/>`).join('')}
    <rect x="180" y="70" width="26" height="380" fill="none" stroke="#999" stroke-dasharray="4 3"/>${T(193, 466, 'rails', { size: 9, anchor: 'middle' })}
    <rect x="182" y="150" width="22" height="80" fill="#555" stroke="#111"/>${T(214, 190, 'cage de la 14', { size: 10 })}${T(214, 202, '(gueuses)', { size: 10 })}
    <path d="M193,70 L193,64 L420,64 L420,330" stroke="#111" stroke-width="1.5" fill="none"/>
    <circle cx="193" cy="64" r="6" fill="#fff" stroke="#111"/><circle cx="420" cy="64" r="6" fill="#fff" stroke="#111"/>
    <rect x="330" y="330" width="180" height="8" fill="#111"/>${T(520, 338, 'porteuse 14 (position basse)', { size: 10, weight: 700 })}
    <path d="M193,230 L193,450" stroke="#111" stroke-width="1" stroke-dasharray="2 2"/>${T(200, 440, 'corde de commande et frein (plateau)', { size: 9 })}
    ${lvl(450, 'PLATEAU 0')}
    <rect x="400" y="446" width="60" height="8" fill="#fff" stroke="#111" stroke-dasharray="3 2"/>${T(430, 470, 'trappe 3', { size: 10, anchor: 'middle', weight: 700 })}
    <path d="M400,454 L460,454 L460,530 L400,530 Z" fill="#000" opacity="0.06"/>
    ${lvl(530, 'DESSOUS −3,5 m')}
    <path d="M60,130 L60,450" stroke="#555" stroke-width="2"/>${Array.from({ length: 5 }, (_, i) => `<line x1="52" y1="${450 - i * 64}" x2="68" y2="${450 - i * 64}" stroke="#555"/>`).join('')}${T(20, 300, 'escalier', { size: 9 })}${T(20, 312, 'de fer', { size: 9 })}${T(20, 324, '5 étages', { size: 9 })}`);
}

// Photos de la réception au foyer (quatre variantes)
export function foyer({ v = 1 } = {}) {
  const r = rng(v * 31 + 7);
  const guest = (x, h, shade, extra = '') => `<g transform="translate(${x} ${300 - h})"><circle cx="0" cy="0" r="14" fill="${shade}"/><rect x="-20" y="16" width="40" height="${h - 30}" rx="10" fill="${shade}"/>${extra}</g>`;
  const crowd = Array.from({ length: 6 }, (_, i) => guest(f(40 + i * 110 + r() * 30), f(120 + r() * 30), '#8a8a8a')).join('');
  let main = '';
  if (v === 1) main = guest(540, 170, '#2d3440', '<rect x="-24" y="16" width="48" height="130" rx="8" fill="#1d2430"/>') + `<rect x="560" y="120" width="60" height="180" fill="#ddd" stroke="#555"/>${T(590, 112, 'rue', { size: 10, anchor: 'middle' })}`;
  if (v === 2) main = guest(260, 160, '#4a4a4a') + guest(330, 170, '#3a3a3a', '<rect x="16" y="30" width="10" height="6" fill="#ccc"/>');
  if (v === 3) main = guest(300, 175, '#3a3a3a', '<rect x="20" y="10" width="6" height="22" fill="#eee"/>') + guest(380, 150, '#555', '<line x1="24" y1="20" x2="34" y2="140" stroke="#111" stroke-width="4"/>');
  if (v === 4) main = guest(300, 175, '#3a3a3a') + guest(370, 150, '#555', '<rect x="-34" y="30" width="30" height="22" fill="#f3efe4" stroke="#333"/><line x1="24" y1="20" x2="34" y2="140" stroke="#111" stroke-width="4"/>');
  return svg(640, 360, `Photo de la réception au foyer, cliché ${v}`, `
    <rect width="640" height="360" fill="#bdb6a8"/>
    ${Array.from({ length: 4 }, (_, i) => `<circle cx="${100 + i * 150}" cy="40" r="22" fill="#f4ecd0" opacity="0.8"/>`).join('')}
    <rect x="0" y="230" width="640" height="130" fill="#9a8e7a"/>
    <rect x="120" y="190" width="400" height="40" fill="#efe9dc" stroke="#777"/>${T(320, 214, 'buffet', { size: 11, anchor: 'middle' })}
    ${crowd}${main}`, 'gfoy' + v);
}

// Photos du téléphone
export function cahier() {
  return svg(480, 360, 'Cahier d’écolier ancien, couvert de répliques manuscrites et de corrections', `
    <rect width="480" height="360" fill="#6e6252"/>
    <rect x="70" y="30" width="340" height="300" fill="#f1ead6" stroke="#333" transform="rotate(-4 240 180)"/>
    <g transform="rotate(-4 240 180)">${Array.from({ length: 12 }, (_, i) => `<line x1="90" y1="${70 + i * 21}" x2="390" y2="${70 + i * 21}" stroke="#a9b8cc"/><path d="M96,${66 + i * 21} q40,-6 80,0 t80,0 t${60 + (i % 3) * 20},0" stroke="#333" fill="none" stroke-width="1.3"/>`).join('')}
    <path d="M320,110 l40,30 M300,200 q30,-20 70,0" stroke="#a33" stroke-width="2" fill="none"/>
    ${T(100, 56, 'mars 1987 — répétitions', { size: 11, weight: 700 })}</g>`, 'gcah');
}
export function poutre() {
  return svg(480, 360, 'Vieille poutre noircie au gril, vue d’en dessous', `
    <rect width="480" height="360" fill="#1e1c1a"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 64}" y="0" width="8" height="360" fill="#3a3a3a"/>`).join('')}
    <rect x="0" y="140" width="480" height="60" fill="#4b3b2c" stroke="#111"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 50},150 q20,8 40,0" stroke="#2c2219" fill="none"/>`).join('')}
    ${T(240, 176, '1872', { anchor: 'middle', size: 18, fill: '#c8b38a', font: 'Libre Baskerville, serif', weight: 700 })}`, 'gpou');
}
export function affiche() {
  return svg(360, 480, 'Affiche du « Roi d’hiver »', `
    <rect width="360" height="480" fill="#e9e3d4"/>
    <circle cx="180" cy="170" r="90" fill="#bbb"/><path d="M120,140 l20,-40 l20,30 l20,-40 l20,40 l20,-30 l20,40 Z" fill="#555"/>
    ${T(180, 320, 'LE ROI', { anchor: 'middle', size: 34, font: 'Libre Baskerville, serif', weight: 700 })}${T(180, 360, 'D’HIVER', { anchor: 'middle', size: 34, font: 'Libre Baskerville, serif', weight: 700 })}
    ${T(180, 400, 'texte de Gilles Arbogast', { anchor: 'middle', size: 13 })}${T(180, 420, 'mise en scène Bertrand Lescure', { anchor: 'middle', size: 13 })}
    ${T(180, 456, 'Théâtre de la Licorne · novembre 2026', { anchor: 'middle', size: 11 })}`);
}

export const LICORNE = { licorneplan, dessous, bougie, servante, facadelicorne, incendie, cintres, foyer, cahier, poutre, affiche };
