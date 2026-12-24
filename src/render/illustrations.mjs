// Illustrations vectorielles générées (aucune image externe). Lisibles en niveaux de gris.
import { ORSEL } from './illus-orsel.mjs';
import { MELUSINE } from './illus-melusine.mjs';
import { ROQUEVENT } from './illus-roquevent.mjs';
import { ORPHEA } from './illus-orphea.mjs';
import { NOCTURNE } from './illus-nocturne.mjs';
import { TORTUE } from './illus-tortue.mjs';
import { VALOMBRE } from './illus-valombre.mjs';
import { MISERICORDE } from './illus-misericorde.mjs';
import { AMARANTE } from './illus-amarante.mjs';
import { NEREE } from './illus-neree.mjs';
import { LICORNE } from './illus-licorne.mjs';
import { ENNOR } from './illus-ennor.mjs';
import { LACOMBE } from './illus-lacombe.mjs';
import { VALCROZE } from './illus-valcroze.mjs';
import { VEDREL } from './illus-vedrel.mjs';
import { MALBRUNE } from './illus-malbrune.mjs';

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const f = (n) => Math.round(n * 10) / 10;
const T = (x, y, s, opt = {}) => `<text x="${x}" y="${y}" font-family="${opt.font || 'Inter, sans-serif'}" font-size="${opt.size || 12}" fill="${opt.fill || '#111'}"${opt.anchor ? ` text-anchor="${opt.anchor}"` : ''}${opt.weight ? ` font-weight="${opt.weight}"` : ''}>${s}</text>`;

function grainFilter(id, amount = 0.35) {
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="${amount}"/></feComponentTransfer>
    <feBlend in="SourceGraphic" mode="multiply"/>
  </filter>`;
}
const svg = (w, h, label, body, grain) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${grain ? `<defs>${grainFilter(grain, 0.45)}</defs><g filter="url(#${grain})">${body}</g>` : body}</svg>`;
const marker = (x, y, n) => `<rect x="${x}" y="${y}" width="20" height="20" fill="#eee" stroke="#000"/>${T(x + 6, y + 15, n, { size: 13, weight: 700 })}`;

// Le Grand Bassin à l'arrivée de la brigade
export function pool() {
  const tiles = [];
  for (let i = 0; i <= 16; i++) tiles.push(`<line x1="${f(60 + i * 32.5)}" y1="140" x2="${f(-60 + i * 47.5)}" y2="380" stroke="#8fa0a8" stroke-width="1"/>`);
  for (let j = 0; j < 7; j++) { const y = 140 + j * j * 5 + j * 6; tiles.push(`<line x1="${f(60 - j * 14)}" y1="${y}" x2="${f(580 + j * 14)}" y2="${y}" stroke="#8fa0a8" stroke-width="1"/>`); }
  return svg(640, 400, 'Photo du Grand Bassin éclairé, un corps flotte au centre', `
    <rect width="640" height="400" fill="#cfd4d6"/>
    <rect x="0" y="0" width="640" height="120" fill="#9aa1a4"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${40 + i * 100}" y="16" width="60" height="70" fill="#e9ecec" stroke="#666"/><circle cx="${70 + i * 100}" cy="104" r="6" fill="#fff"/>`).join('')}
    <path d="M60,140 L580,140 L700,400 L-60,400 Z" fill="#a9bcc4"/>
    ${tiles.join('')}
    <path d="M60,140 L580,140 L580,128 L60,128 Z" fill="#e8e8e8" stroke="#666"/>
    <g transform="translate(320 262) rotate(-12)">
      <ellipse cx="0" cy="6" rx="96" ry="24" fill="#5d6f77" opacity="0.5"/>
      <path d="M-86,-4 C-70,-20 -30,-22 4,-18 L56,-14 C70,-13 76,-4 76,4 C76,14 66,18 56,16 L4,20 C-30,24 -70,20 -86,6 Z" fill="#555" stroke="#222"/>
      <path d="M-20,-16 L-48,-38 L-40,-42 L-12,-20 Z M10,18 L36,40 L28,44 L4,22 Z" fill="#555" stroke="#222"/>
      <circle cx="90" cy="2" r="15" fill="#2c2c2c" stroke="#111"/>
    </g>
    <path d="M600,140 L600,400" stroke="#777" stroke-width="5"/>${T(470, 390, 'plages sèches', { size: 12 })}
    ${marker(400, 210, 1)}
    ${T(14, 115, 'Éclairage principal allumé', { size: 12, fill: '#111' })}`, 'gpool');
}

// Empreintes de sortie de la trappe, avec règle graduée
export function prints() {
  const r = rng(5);
  const step = (x, y, rot, deep) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="13" ry="28" fill="${deep ? '#8a8f93' : '#a3a8ab'}" stroke="#666"/><ellipse cy="-30" rx="11" ry="9" fill="${deep ? '#8a8f93' : '#a3a8ab'}" stroke="#666"/></g>`;
  let tracks = '';
  for (let i = 0; i < 6; i++) { tracks += step(140 + i * 70, 300 - i * 34 + (i % 2) * 14, 64, false); tracks += step(130 + i * 62, 352 - i * 30 + (i % 2) * 12, 62, true); }
  const flakes = Array.from({ length: 120 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 400)}" r="${f(0.6 + r() * 1.4)}" fill="#fff" opacity="0.8"/>`).join('');
  return svg(640, 400, 'Empreintes dans la neige devant la trappe, règle graduée plantée dans une empreinte', `
    <rect width="640" height="400" fill="#d9dcde"/>
    <rect x="0" y="0" width="640" height="90" fill="#6b6b6b"/><rect x="40" y="20" width="110" height="80" fill="#4a4a4a" stroke="#222" stroke-width="3"/>${T(48, 16, 'trappe', { size: 12, fill: '#eee' })}
    <path d="M0,92 L640,92" stroke="#888" stroke-width="3"/>
    ${tracks}
    <path d="M10,120 C200,110 400,118 630,112" stroke="#c4c8ca" stroke-width="16" fill="none"/>${T(470, 140, 'traces anciennes, comblées', { size: 11 })}
    <g transform="translate(520 170)">
      <rect x="-14" y="0" width="28" height="200" fill="#f4f1e6" stroke="#222"/>
      ${Array.from({ length: 11 }, (_, i) => `<line x1="-14" y1="${f(i * 18)}" x2="${i % 2 ? -4 : 2}" y2="${f(i * 18)}" stroke="#222"/>${i % 2 ? '' : T(4, f(i * 18 + 4), String(10 - i), { size: 10 })}`).join('')}
      <rect x="-40" y="${f(18 * 7.5)}" width="80" height="${f(18 * 2.5)}" fill="#bfc6ca" opacity="0.75" stroke="#555" stroke-dasharray="4 3"/>
      <line x1="-60" y1="${f(18 * 1)}" x2="-18" y2="${f(18 * 1)}" stroke="#111" stroke-width="2"/>${T(-118, f(18 * 1) + 4, 'sol : 9 cm', { size: 12, weight: 700 })}
      <line x1="-60" y1="${f(18 * 7.5)}" x2="-18" y2="${f(18 * 7.5)}" stroke="#111" stroke-width="2"/>${T(-150, f(18 * 7.5) + 4, 'empreinte : 2,5 cm', { size: 12, weight: 700 })}
    </g>
    ${flakes}`, 'gprints');
}

export function hatch() {
  return svg(640, 400, 'Trappe métallique de la chaufferie, serrure mécanique', `
    <rect width="640" height="400" fill="#8c8c8c"/>
    ${Array.from({ length: 10 }, (_, j) => Array.from({ length: 8 }, (_, i) => `<rect x="${(j % 2) * 40 + i * 80 - 40}" y="${j * 30}" width="80" height="30" fill="#9b9b9b" stroke="#6d6d6d"/>`).join('')).join('')}
    <rect x="180" y="80" width="280" height="220" fill="#4d5256" stroke="#222" stroke-width="6"/>
    ${Array.from({ length: 6 }, (_, i) => `<line x1="190" y1="${110 + i * 32}" x2="450" y2="${110 + i * 32}" stroke="#3a3e41" stroke-width="3"/>`).join('')}
    <rect x="400" y="170" width="34" height="48" rx="4" fill="#b9a46a" stroke="#222" stroke-width="2"/><circle cx="417" cy="188" r="6" fill="#222"/><rect x="414" y="190" width="6" height="16" fill="#222"/>
    ${T(470, 196, '← serrure à clé', { size: 13, fill: '#111', weight: 700 })}${T(470, 214, 'aucun lecteur de badge', { size: 12, fill: '#111' })}
    <rect x="0" y="300" width="640" height="100" fill="#e6e8e9"/>${marker(200, 320, 3)}`, 'ghatch');
}

// Plan des Grands Thermes (niveaux 0 et −1)
export function thermesplan() {
  const room = (x, y, w, h, label, sub = '', fill = '#f2f2f2') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#222" stroke-width="2"/>${T(x + w / 2, y + h / 2 - (sub ? 2 : -4), label, { anchor: 'middle', size: 12, weight: 700 })}${sub ? T(x + w / 2, y + h / 2 + 13, sub, { anchor: 'middle', size: 10 }) : ''}`;
  return svg(700, 520, 'Plan des Grands Thermes, niveau 0 et sous-sol', `
    <rect width="700" height="520" fill="#fff"/>
    ${T(16, 22, 'NIVEAU 0', { size: 13, weight: 700 })}
    ${room(20, 40, 150, 120, 'HALL', 'rideau sous alarme 20 h')}
    ${room(170, 40, 330, 50, 'COULOIR', '', '#e4e4e4')}
    ${room(170, 90, 110, 70, 'VESTIAIRES')}${room(280, 90, 120, 70, 'BUREAUX', '(direction à l’étage)')}${room(400, 90, 100, 70, 'ESC. SOUS-SOL', 'couloir')}
    ${room(500, 40, 180, 200, 'GRAND BASSIN', '36 °C', '#dfe8ec')}
    <rect x="494" y="54" width="12" height="26" fill="#111"/>${T(512, 112, 'porte du bassin', { size: 10 })}${T(512, 124, 'lecteur double face', { size: 10 })}
    <path d="M600,240 L600,262" stroke="#222" stroke-width="2"/>${room(560, 240, 120, 40, 'ESC. TECHNIQUE', '', '#f7f2e0')}
    <rect x="160" y="54" width="14" height="22" fill="#fff" stroke="#111"/>${T(80, 182, 'porte du personnel (badge)', { size: 10 })}<line x1="150" y1="176" x2="166" y2="76" stroke="#111"/>
    <g><circle cx="190" cy="50" r="6" fill="#111"/><path d="M190,50 L500,40 L500,90 Z" fill="#111" opacity="0.12"/>${T(196, 36, 'caméra C-3 (couloir filmé)', { size: 10, weight: 700 })}</g>
    <line x1="0" y1="300" x2="700" y2="300" stroke="#999" stroke-dasharray="6 5"/>
    ${T(16, 322, 'SOUS-SOL (−1)', { size: 13, weight: 700 })}
    ${room(470, 340, 210, 90, 'CHAUFFERIE', 'trappe extérieure côté nord', '#f7f2e0')}
    <rect x="600" y="332" width="40" height="10" fill="#111"/>${T(560, 334, 'trappe', { size: 10, weight: 700 })}
    ${room(470, 430, 100, 60, 'ATELIER 3')}
    <path d="M600,282 L600,340" stroke="#222" stroke-width="2" stroke-dasharray="3 3"/>
    <rect x="150" y="378" width="320" height="16" fill="#e4e4e4" stroke="#222"/>${T(310, 372, 'TUNNEL DE SERVICE — 140 m', { anchor: 'middle', size: 11, weight: 700 })}
    <rect x="452" y="374" width="8" height="24" fill="#555"/>${T(440, 414, 'grille', { size: 10 })}
    ${room(20, 350, 130, 80, 'GALERIE', 'DES CAPUCINS', '#ececec')}
    <line x1="150" y1="352" x2="150" y2="428" stroke="#111" stroke-width="6" stroke-dasharray="6 3"/>${T(20, 448, '« murée en 2011, accès condamné »', { size: 10 })}
    ${T(560, 512, 'Parking du personnel : 40 m au nord de la trappe ↑', { size: 10, anchor: 'middle' })}
    <g transform="translate(660 470)"><path d="M0,-16 L6,4 L0,0 L-6,4 Z" fill="#111"/>${T(-4, 18, 'N', { size: 11, weight: 700 })}</g>`);
}

export function facade() {
  return svg(640, 360, 'Façade des Grands Thermes', `
    <rect width="640" height="360" fill="#cfcfcf"/>
    <rect x="60" y="110" width="520" height="210" fill="#e3e0d8" stroke="#555" stroke-width="2"/>
    <path d="M40,112 L320,36 L600,112 Z" fill="#bdb8ad" stroke="#555" stroke-width="2"/>
    ${T(320, 96, 'GRANDS THERMES · 1876', { anchor: 'middle', size: 18, font: 'Libre Baskerville, serif', weight: 700 })}
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${92 + i * 70}" y="140" width="22" height="170" fill="#d4d0c6" stroke="#777"/><path d="M${120 + i * 70},150 h30 v60 h-30 Z" fill="#8c8c8c" stroke="#555"/>`).join('')}
    <path d="M285,320 L285,250 Q320,214 355,250 L355,320 Z" fill="#6f6f6f" stroke="#444"/>
    <rect x="0" y="320" width="640" height="40" fill="#9a9a9a"/>`, 'gfac');
}

export function oldphoto() {
  return svg(480, 360, 'Ancienne photo : un homme casqué dans une galerie souterraine', `
    <rect width="480" height="360" fill="#5b5245"/>
    <path d="M0,360 L0,120 Q240,-20 480,120 L480,360 Z" fill="#3d362d"/>
    <ellipse cx="300" cy="300" rx="120" ry="26" fill="#7a5a3c" opacity="0.8"/>${T(250, 336, 'eau couleur rouille', { size: 12, fill: '#e8dcc8' })}
    <g transform="translate(170 140)"><path d="M-28,10 Q0,-22 28,10 Z" fill="#d8c070" stroke="#222"/><rect x="-6" y="2" width="12" height="8" fill="#fff"/><circle cx="0" cy="26" r="18" fill="#b89a80"/><rect x="-30" y="44" width="60" height="100" rx="12" fill="#2f3a44"/><rect x="26" y="60" width="14" height="70" fill="#2f3a44" transform="rotate(-30 30 60)"/><rect x="-24" y="144" width="18" height="60" fill="#2b2b2b"/><rect x="6" y="144" width="18" height="60" fill="#2b2b2b"/></g>
    <path d="M176,128 L360,240" stroke="#fff6c8" stroke-width="18" opacity="0.15"/>
    ${T(16, 344, '14/12/2010', { size: 14, fill: '#f0e6cf', font: 'Courier Prime, monospace' })}`, 'gold');
}

export function wall() {
  return svg(480, 360, 'Mur de briques au fond d’un tunnel, avec une ouverture récente', `
    <rect width="480" height="360" fill="#2a2a2a"/>
    ${Array.from({ length: 14 }, (_, j) => Array.from({ length: 9 }, (_, i) => `<rect x="${(j % 2) * 30 + i * 60 - 30}" y="${j * 26}" width="58" height="24" fill="#7a4a3a" stroke="#3b241c"/>`).join('')).join('')}
    <path d="M190,360 L190,150 Q240,120 290,150 L290,360 Z" fill="#0d0d0d"/>
    <path d="M200,350 Q240,330 280,350" stroke="#8a5a2a" stroke-width="6" fill="none"/>
    ${T(16, 344, '10/01/2026', { size: 14, fill: '#eee', font: 'Courier Prime, monospace' })}`, 'gwall');
}

export function lifeguard() {
  return svg(480, 360, 'Photo prise de loin : un maître-nageur au bord d’un bassin', `
    <rect width="480" height="360" fill="#b6c4ca"/>
    <rect x="0" y="230" width="480" height="130" fill="#7f9aa6"/>
    <g transform="translate(260 120)"><circle cx="0" cy="0" r="18" fill="#c9a88e"/><path d="M-18,-6 Q0,-28 18,-6" fill="#3a3a3a"/><rect x="-24" y="20" width="48" height="70" rx="10" fill="#e33" opacity="0.8"/>${T(-18, 60, 'MNS', { size: 12, fill: '#fff', weight: 700 })}<rect x="-20" y="90" width="16" height="22" fill="#223"/><rect x="4" y="90" width="16" height="22" fill="#223"/></g>
    <rect x="0" y="0" width="70" height="360" fill="#333" opacity="0.6"/>`, 'glife');
}

// Relevé du parking du personnel (vue de dessus)
export function parking() {
  const spot = (i, x, y) => `<rect x="${x}" y="${y}" width="60" height="110" fill="none" stroke="#333" stroke-width="2"/>${T(x + 30, y + 128, String(i), { anchor: 'middle', size: 12, weight: 700 })}`;
  let spots = '';
  for (let i = 0; i < 8; i++) spots += spot(i + 1, 40 + i * 70, 40);
  for (let i = 0; i < 8; i++) spots += spot(i + 9, 40 + i * 70, 230);
  const step = (x, y, deep) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="${deep ? '#8a8f93' : '#a3a8ab'}"/>`;
  let fp = '';
  for (let i = 0; i < 9; i++) fp += step(470 + i * 2, 470 - i * 14, true) + step(500 + i * 6, 470 - i * 14, false);
  return svg(640, 500, 'Vue de dessus du parking du personnel : emplacement 14 moins enneigé', `
    <rect width="640" height="500" fill="#ececec"/>
    ${spots}
    <rect x="113" y="48" width="44" height="94" rx="10" fill="#cfcfcf" stroke="#333"/>${T(135, 100, 'Volvo', { anchor: 'middle', size: 10 })}
    <rect x="433" y="232" width="54" height="106" fill="#c7cdd1" stroke="#111" stroke-width="2" stroke-dasharray="5 3"/>${T(460, 288, '5 cm', { anchor: 'middle', size: 13, weight: 700 })}
    <line x1="425" y1="232" x2="425" y2="338" stroke="#111"/>${T(380, 290, '4,9 m', { size: 11 })}
    <line x1="433" y1="350" x2="487" y2="350" stroke="#111"/>${T(440, 366, '1,9 m', { size: 11 })}
    ${fp}
    ${T(520, 340, 'pas 45 →', { size: 10 })}${T(530, 400, 'pas 42 vers', { size: 10 })}${T(530, 412, 'la rue des Thermes', { size: 10 })}
    <rect x="440" y="470" width="120" height="24" fill="#555"/>${T(500, 487, 'trappe (40 m)', { anchor: 'middle', size: 11, fill: '#fff' })}
    ${T(16, 22, 'Neige partout ailleurs : 9 cm', { size: 12, weight: 700 })}
    <path d="M600,200 L640,200" stroke="#111" stroke-width="3"/>${T(560, 194, 'sortie →', { size: 11 })}`);
}

export function poster() {
  return svg(360, 480, 'Affiche de la Nuit du Jazz au Kursaal', `
    <rect width="360" height="480" fill="#1c1c1c"/>
    <circle cx="180" cy="170" r="110" fill="#c9a24a"/>
    <path d="M150,90 Q190,80 196,140 L200,240 Q196,270 170,262 Q156,256 166,240 L180,230 L176,140 Q172,110 150,104 Z" fill="#1c1c1c"/>
    ${T(180, 330, 'NUIT DU JAZZ', { anchor: 'middle', size: 34, fill: '#f2ead8', font: 'Oswald, sans-serif', weight: 700 })}
    ${T(180, 362, 'KURSAAL DE VAULNAY', { anchor: 'middle', size: 16, fill: '#f2ead8', font: 'Oswald, sans-serif' })}
    ${T(180, 394, 'Samedi 7 février · 23 h – 0 h 30', { anchor: 'middle', size: 14, fill: '#c9a24a' })}
    ${T(180, 424, 'CÉRAUD QUINTET', { anchor: 'middle', size: 18, fill: '#f2ead8', font: 'Oswald, sans-serif', weight: 700 })}
    ${T(180, 448, 'J. Marsac, sax · L. Bréhal, contrebasse', { anchor: 'middle', size: 12, fill: '#ddd' })}`);
}

export function concert() {
  const r = rng(11);
  return svg(640, 400, 'Photo du concert : une saxophoniste et un contrebassiste sur scène', `
    <rect width="640" height="400" fill="#141414"/>
    <path d="M120,0 L220,400 L420,400 L520,0 Z" fill="#fff" opacity="0.07"/>
    <rect x="0" y="320" width="640" height="80" fill="#2a2a2a"/>
    <g transform="translate(250 150)"><circle cx="0" cy="0" r="22" fill="#c8a68c"/><path d="M-22,-4 Q0,-34 22,-4 L26,40 L-26,40 Z" fill="#1d1d1d"/><rect x="-28" y="24" width="56" height="110" rx="12" fill="#6a1f2a"/>
      <path d="M8,30 Q30,40 26,100 Q24,130 0,124 Q-10,120 -2,110 L10,100 Q12,60 0,40 Z" fill="#d8b24a" stroke="#6a5212"/><rect x="-22" y="134" width="18" height="60" fill="#222"/><rect x="4" y="134" width="18" height="60" fill="#222"/></g>
    <g transform="translate(420 120)"><circle cx="0" cy="0" r="22" fill="#b89a80"/><path d="M-22,-8 Q0,-30 22,-8 Z" fill="#2b2b2b"/><rect x="-26" y="24" width="52" height="120" rx="12" fill="#2d3946"/>
      <path d="M40,-40 L44,200" stroke="#6b4a2a" stroke-width="4"/><path d="M30,60 Q60,40 70,90 Q74,120 60,150 Q66,190 44,210 Q20,190 26,150 Q14,120 18,90 Q22,60 30,60 Z" fill="#7a4a24" stroke="#3a2210"/><rect x="-22" y="144" width="18" height="60" fill="#222"/><rect x="4" y="144" width="18" height="60" fill="#222"/></g>
    ${Array.from({ length: 40 }, () => `<circle cx="${f(r() * 640)}" cy="${f(360 + r() * 40)}" r="${f(6 + r() * 8)}" fill="#0a0a0a"/>`).join('')}
    <rect x="410" y="370" width="222" height="24" fill="#000" opacity="0.6"/>${T(622, 387, '07/02/2026 23:10:41', { anchor: 'end', size: 15, fill: '#ffb84d', font: 'Courier Prime, monospace' })}`, 'gconc');
}

// Vignettes de vidéosurveillance du couloir du Grand Bassin (caméra C-3)
export function cctv({ t = '00:00:00', cam = 'C-3', scene: sc = 'corridor-man' } = {}) {
  const r = rng(sc.length * 97 + 13);
  const porthole = sc === 'corridor-light';
  const person = (fill, extra) => `<g transform="translate(300 140)"><circle cx="0" cy="0" r="18" fill="${fill}"/><rect x="-22" y="20" width="44" height="82" rx="10" fill="#3a3a3a"/><rect x="-18" y="102" width="14" height="60" fill="#2a2a2a"/><rect x="4" y="102" width="14" height="60" fill="#2a2a2a"/>${extra || ''}</g>`;
  let body = `<rect width="640" height="360" fill="#8f8f8f"/><path d="M0,360 L220,150 L420,150 L640,360 Z" fill="#6f6f6f"/>
    <rect x="220" y="50" width="200" height="100" fill="#a4a4a4" stroke="#555"/>
    <rect x="470" y="80" width="90" height="210" fill="#5d5d5d" stroke="#333"/><circle cx="515" cy="130" r="22" fill="${porthole ? '#fff' : '#3d4a55'}" stroke="#222" stroke-width="4"/>${porthole ? '<circle cx="515" cy="130" r="60" fill="#fff" opacity="0.25"/>' : ''}
    <text x="476" y="74" font-family="Inter" font-size="12">BASSIN</text>
    <rect x="80" y="90" width="80" height="200" fill="#5d5d5d" stroke="#333"/><text x="84" y="84" font-family="Inter" font-size="12">SOUS-SOL ↓</text>`;
  if (sc === 'corridor-lamp') body += `<g transform="translate(-120 0)">${person('#3a3a3a', '<path d="M-16,-12 q16,-14 32,0 l0,20 l-32,0 Z" fill="#2b2b2b"/><rect x="-46" y="50" width="26" height="18" fill="#d9d9d9" stroke="#000"/><path d="M-46,59 L-110,40 L-110,80 Z" fill="#fff" opacity="0.3"/>')}</g>`;
  if (sc === 'corridor-man') body += `<g transform="translate(120 0)">${person('#4a4a4a', '<path d="M-18,-6 Q0,-26 18,-6" fill="#222"/>')}</g>`;
  const noise = Array.from({ length: 140 }, () => `<rect x="${f(r() * 640)}" y="${f(r() * 360)}" width="2" height="2" fill="#fff" opacity="${f(r() * 0.5)}"/>`).join('');
  const id = 'gc' + sc.replace(/\W/g, '');
  return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vignette de vidéosurveillance ${cam} à ${t}">
  <defs>${grainFilter(id, 0.55)}</defs>
  <g filter="url(#${id})">${body}${noise}</g>
  <rect x="0" y="0" width="640" height="30" fill="#000" opacity="0.7"/>
  <text x="12" y="21" font-family="Courier Prime, monospace" font-size="16" fill="#fff">${cam}</text>
  <text x="628" y="21" text-anchor="end" font-family="Courier Prime, monospace" font-size="16" fill="#fff">${t}</text>
  <circle cx="300" cy="15" r="5" fill="#fff"/><text x="310" y="20" font-family="Courier Prime, monospace" font-size="13" fill="#fff">REC</text>
  </svg>`;
}

// Portraits stylisés (silhouettes de fiches signalétiques)
export function portrait(p = {}, name = '') {
  const g = Math.round(60 + (p.shade || 0.4) * 80);
  const skin = `rgb(${g + 60},${g + 52},${g + 46})`;
  let hair = '';
  switch (p.hair) {
    case 'bob': hair = '<path d="M62,70 Q100,20 138,70 L142,120 L124,118 L122,78 Q100,62 78,78 L76,118 L58,120 Z" fill="#2a2a2a"/>'; break;
    case 'beanie': hair = '<path d="M64,66 Q100,18 136,66 L136,74 L64,74 Z" fill="#555"/><rect x="62" y="68" width="76" height="12" rx="4" fill="#444"/>'; break;
    case 'long': hair = '<path d="M60,72 Q100,16 140,72 L148,170 L126,168 L122,80 Q100,64 78,80 L74,168 L52,170 Z" fill="#1f1f1f"/>'; break;
    case 'messy': hair = '<path d="M64,70 L70,44 L84,56 L92,34 L104,52 L116,36 L122,56 L136,48 L136,74 Q100,56 64,74 Z" fill="#3a3a3a"/>'; break;
    case 'updo': hair = '<circle cx="100" cy="38" r="18" fill="#2d2d2d"/><path d="M64,76 Q100,30 136,76 Q100,58 64,76 Z" fill="#2d2d2d"/>'; break;
    case 'bald': hair = '<path d="M66,84 Q64,70 70,66 M134,84 Q136,70 130,66" stroke="#888" stroke-width="6" fill="none"/>'; break;
    default: hair = '<path d="M66,74 Q100,34 134,74 Q100,60 66,74 Z" fill="#3b3b3b"/>';
  }
  const beard = p.beard ? '<path d="M74,110 Q100,150 126,110 Q124,132 100,138 Q76,132 74,110 Z" fill="#9a9a9a"/>' : '';
  const glasses = p.glasses ? '<g fill="none" stroke="#111" stroke-width="3"><circle cx="86" cy="94" r="10"/><circle cx="114" cy="94" r="10"/><line x1="96" y1="94" x2="104" y2="94"/></g>' : '';
  return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait de ${name}">
  <rect width="200" height="220" fill="#d9d9d9"/>
  ${Array.from({ length: 5 }, (_, i) => `<line x1="0" x2="200" y1="${40 + i * 40}" y2="${40 + i * 40}" stroke="#bbb"/><text x="4" y="${36 + i * 40}" font-family="Inter" font-size="9" fill="#888">${190 - i * 10}</text>`).join('')}
  <path d="M30,220 Q34,160 100,154 Q166,160 170,220 Z" fill="#3a3a3a"/>
  <rect x="88" y="128" width="24" height="30" fill="${skin}"/>
  <ellipse cx="100" cy="96" rx="36" ry="44" fill="${skin}" stroke="#333"/>
  ${hair}${beard}${glasses}
  <rect x="40" y="176" width="120" height="30" fill="#111"/><text x="100" y="196" text-anchor="middle" font-family="Courier Prime, monospace" font-size="12" fill="#fff">${(name.split(' ').pop() || '').toUpperCase()}</text>
  </svg>`;
}

const ILL = { pool, prints, hatch, thermesplan, facade, oldphoto, wall, lifeguard, parking, poster, concert, ...LICORNE, ...ENNOR, ...LACOMBE, ...VALCROZE, ...VEDREL, ...MALBRUNE };
export const ILLUSTRATIONS = Object.keys(ILL);
export function illustration(id, params = {}) {
  if (id === 'cctv') return cctv(params);
  const fn = ILL[id] || ORSEL[id] || MELUSINE[id] || ROQUEVENT[id] || ORPHEA[id] || NOCTURNE[id] || TORTUE[id] || VALOMBRE[id] || MISERICORDE[id] || AMARANTE[id] || NEREE[id];
  if (!fn) throw new Error('Illustration inconnue : ' + id);
  return fn(params);
}
