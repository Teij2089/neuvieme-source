// Dessins propres à « Grandeur nature » : le plan de Blanche Aubertin (tracé d'après les mêmes données que la maquette),
// les dessins de Mina et l'écran de sa tablette. Tout est vectoriel.
import { HOUSES, STREETS, relief } from './decor/bourg.js';

const n1 = (x) => Math.round(x * 10) / 10; const h1 = (i) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${body}</svg>`;

// ---------- Le plan du vieux bourg ----------
function plan() {
  const s = 5.3, X = (x) => n1((x + 67) * s + 14), Z = (z) => n1((z + 45) * s + 66); const W = 720, H = 604; const INK = '#4a3524', RED = '#a23a2b';
  // Courbes de niveau, tous les deux mètres
  const st = 2.5; let iso = ''; for (let L = 2; L < 20; L += 2) for (let x = -68; x < 68; x += st) for (let z = -46; z < 52; z += st) {
    const a = relief(x, z), b = relief(x + st, z), c = relief(x + st, z + st), d = relief(x, z + st); const p = []; const cut = (u, v, x1, z1, x2, z2) => { if ((u < L) !== (v < L)) { const t = (L - u) / (v - u); p.push(`${X(x1 + (x2 - x1) * t)},${Z(z1 + (z2 - z1) * t)}`); } };
    cut(a, b, x, z, x + st, z); cut(b, c, x + st, z, x + st, z + st); cut(d, c, x, z + st, x + st, z + st); cut(a, d, x, z, x, z + st); if (p.length >= 2) iso += `M${p[0]}L${p[1]}`; if (p.length === 4) iso += `M${p[2]}L${p[3]}`;
  }
  const road = (k) => STREETS.map(([pts, w]) => `<polyline points="${pts.map(([x, z]) => `${X(x)},${Z(z)}`).join(' ')}" stroke-width="${n1(w * s + k)}"/>`).join('');
  const NAMED = { mairie: 1, cafe: 1, pharmacie: 1, ecole: 1 };
  const house = (o) => { const w = o.w * s, d = o.d * s; const odd = o.no; const pub = NAMED[o.id]; return `<g transform="translate(${X(o.x)} ${Z(o.z)}) rotate(${-o.r})"><rect x="${n1(-w / 2)}" y="${n1(-d / 2)}" width="${n1(w)}" height="${n1(d)}" fill="${odd ? '#fbf6ea' : pub ? '#d9b98a' : '#ead9b8'}" stroke="${odd ? RED : INK}" stroke-width="${pub ? 2 : 1.3}"${odd ? ' stroke-dasharray="5 3"' : ''}/>${odd ? '' : `<path d="M${n1(-w / 2)},0H${n1(w / 2)}" stroke="${INK}" stroke-width=".9" opacity=".7"/><path d="${Array.from({ length: Math.floor(w / 7) }, (_, i) => `M${n1(-w / 2 + 4 + i * 7)},${n1(d * 0.08)}V${n1(d / 2 - 2)}`).join('')}" stroke="${INK}" stroke-width=".5" opacity=".45"/>`}</g>`; };
  const homes = HOUSES.filter((o) => o.id !== 'ferme').map(house).join('');
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Caveat, cursive" font-size="${o.s || 25}" font-weight="${o.w || 600}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''} stroke="#f6eedb" stroke-width="${o.h ?? 5}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const tree = (x, z) => `<g transform="translate(${X(x)} ${Z(z)})" stroke="#5d6a45" fill="#dfe3c8" stroke-width="1.1"><circle r="7"/><path d="M-4,0H4M0,-4V4" stroke-width=".8"/></g>`;
  const ax = 24, az = 5; // l'atelier
  return svg(W, H, 'Plan dessiné à la main du vieux bourg de Merlevent : la place de l’Église au milieu, la rue du Puits et l’atelier à droite, la rue Basse en bas.', `
    <rect width="${W}" height="${H}" fill="#f6eedb"/><g opacity=".5">${Array.from({ length: 60 }, (_, i) => `<circle cx="${n1(h1(i) * W)}" cy="${n1(h1(i + 99) * H)}" r="${n1(6 + h1(i + 7) * 26)}" fill="${i % 3 ? '#fbf5e6' : '#eee2c6'}" opacity=".5"/>`).join('')}</g>
    <clipPath id="pc"><rect x="14" y="66" width="692" height="524"/></clipPath>
    <g clip-path="url(#pc)"><path d="${iso}" fill="none" stroke="#b98d5b" stroke-width=".9" opacity=".62"/>
      <g fill="none" stroke="${INK}" stroke-linejoin="round" stroke-linecap="round">${road(3.2)}</g><rect x="${X(-12)}" y="${Z(-10.5)}" width="${28 * s}" height="${13 * s}" fill="#fdf9ee" stroke="${INK}" stroke-width="1.6"/>
      <g fill="none" stroke="#fdf9ee" stroke-linejoin="round" stroke-linecap="round">${road(0)}</g><rect x="${X(-11.5)}" y="${Z(-10)}" width="${27 * s}" height="${12 * s}" fill="#fdf9ee"/>
      <circle cx="${X(4)}" cy="${Z(-3)}" r="9" fill="#dbe7ea" stroke="${INK}"/><circle cx="${X(4)}" cy="${Z(-3)}" r="2.4" fill="${INK}"/>
      ${homes}
      <g transform="translate(${X(-26)} ${Z(-37.4)})"><rect x="-34" y="-20" width="68" height="40" fill="#eef0dc" stroke="${INK}" stroke-width="1.5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${-26 + (i % 6) * 10.4},${-9 + Math.floor(i / 6) * 18}v9m-3,-6h6" stroke="${INK}" stroke-width="1.3"/>`).join('')}</g>
      <g transform="translate(${X(0)} ${Z(-18)})" fill="#d9b98a" stroke="${INK}" stroke-width="2"><rect x="${-18.6 * s}" y="${-4.5 * s}" width="${18.2 * s}" height="${9 * s}"/><path d="M${-18.6 * s},${-4.3 * s}A${4.3 * s},${4.3 * s} 0 0 0 ${-18.6 * s},${4.3 * s}"/><path d="M${-22 * s},0H${-0.8 * s}" stroke-width="1"/><rect x="${-0.8 * s}" y="${-2.8 * s}" width="${5.6 * s}" height="${5.6 * s}" fill="#c99b62"/><path d="M${-0.8 * s},${-2.8 * s}L${4.8 * s},${2.8 * s}M${4.8 * s},${-2.8 * s}L${-0.8 * s},${2.8 * s}" stroke-width="1.2"/></g>
      <g transform="translate(${X(ax)} ${Z(az)})"><rect x="${5.5 * s}" y="${-4.7 * s}" width="${5.8 * s}" height="${9.4 * s}" fill="#f2ead2" stroke="${INK}" stroke-width="1.5"/><rect x="${5.9 * s}" y="${2 * s}" width="${2.8 * s}" height="${2.4 * s}" fill="#ead9b8" stroke="${INK}"/><rect x="${-5.5 * s}" y="${-4.7 * s}" width="${11 * s}" height="${9.4 * s}" fill="#e2a45f" stroke="${INK}" stroke-width="2.4"/><rect x="${-2.4 * s}" y="${-1.7 * s}" width="${4.8 * s}" height="${3.4 * s}" fill="#f6eedb" stroke="${INK}" stroke-width="1"/><g fill="${RED}" stroke="none"><rect x="${-5.9 * s}" y="${1.4 * s}" width="5" height="11"/><rect x="${5.2 * s}" y="${-0.4 * s}" width="5" height="11"/><rect x="${10.8 * s}" y="${-2.6 * s}" width="5" height="11"/></g></g>
      ${[[-34, 14], [-34, 20], [38, 13], [41, 0], [12, 1.4], [-8, 1.4], [52, 30], [57, 0], [-57, -30], [-38, -40], [8, -40], [44, -40]].map(([x, z]) => tree(x, z)).join('')}
      <g stroke="${RED}" stroke-width="1.6" fill="none"><path d="M${X(12.4)},${Z(17)}L${X(20)},${Z(12.4)}M${X(12.4)},${Z(17)}L${X(20.4)},${Z(24)}" stroke-dasharray="4 4"/><circle cx="${X(12.2)}" cy="${Z(17)}" r="4" fill="${RED}"/></g>
    </g>
    <rect x="14" y="66" width="692" height="524" fill="none" stroke="${INK}" stroke-width="2.2"/><rect x="9" y="61" width="702" height="534" fill="none" stroke="${INK}" stroke-width=".8"/>
    ${T(16, 44, 'Merlevent — le vieux bourg', { s: 38, a: 'start', w: 700 })}
    <g transform="translate(560 30)" stroke="${INK}" fill="none"><path d="M0,10H${50 * s / 2}" stroke-width="2"/>${[0, 10, 20].map((m) => `<path d="M${n1(m * s)},4V16" stroke-width="2"/>`).join('')}<path d="M0,10H${10 * s}" stroke-width="6"/></g>${T(560, 26, '0', { s: 20 })}${T(613, 26, '10', { s: 20 })}${T(672, 26, '20 m', { s: 20 })}
    <g transform="translate(524 34)" stroke="${INK}" stroke-width="2" fill="${INK}"><path d="M0,20V-14M0,-24l-7,13h14z"/></g>${T(506, 30, 'N', { s: 24 })}
    ${T(X(-8), Z(-24.4), 'Église', { s: 28 })}${T(X(-26), Z(-28.6), 'Cimetière')}${T(X(-44), Z(-26.4), 'École')}${T(X(-37), Z(-1), 'Mairie')}${T(X(-4), Z(16.6), 'Chez Josiane')}${T(X(2.2), Z(-6.4), 'Place de l’Église', { s: 22 })}
    ${T(X(29.6), Z(-1.6), 'Atelier', { s: 30, w: 700, a: 'start' })}${T(X(39.4), Z(9), 'cour', { s: 23, a: 'start', c: RED })}${T(X(39.4), Z(19), 'venelle', { s: 23, a: 'start' })}${T(X(4.6), Z(27.6), 'Pharmacie', { s: 23 })}${T(X(26), Z(22.6), 'caméra', { s: 21, c: RED, a: 'start' })}
    ${T(X(-48), Z(37.4), 'rue Basse', { s: 24, h: 0 })}${T(X(14.4), Z(9), 'rue du Puits', { s: 19, r: 90, h: 0 })}${T(X(-16.2), Z(20), 'Grande-Rue', { s: 19, r: -80, h: 0 })}
    ${HOUSES.filter((o) => o.no).map((o) => T(X(o.x), Z(o.z) + 8, String(o.no), { s: 22, h: 0, c: RED })).join('')}
    ${T(700, Z(-37.6), 'vers le belvédère →', { s: 23, a: 'end' })}${T(20, Z(-33.6), '← ferme des Essarts', { s: 23, a: 'start' })}`);
}

// ---------- Les dessins de Mina, 7 ans ----------
const CRAYON = `<filter id="cr" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="7" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.4 2.55" result="m"/><feComposite in="b" in2="m" operator="in"/></filter>`;
let uid = 0;
// Un coloriage : un zigzag serré, qui dépasse un peu.
const scrib = (x, y, w, h, c, o = {}) => { const gap = o.gap || 7, a = o.a ?? -24, id = `k${uid++}`; const R = Math.hypot(w, h) / 2 + 6; let d = ''; let k = 0; for (let t = -R; t < R; t += gap) { const j = (h1(k + x) - 0.5) * 7; d += `${k ? 'L' : 'M'}${n1(k % 2 ? R + j : -R + j)},${n1(t)}`; k++; } const shape = o.path ? `<path d="${o.path}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`; return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})"><path transform="translate(${n1(x + w / 2)} ${n1(y + h / 2)}) rotate(${a})" d="${d}" fill="none" stroke="${c}" stroke-width="${o.sw || gap * 0.86}" stroke-linejoin="round" opacity="${o.op || 0.92}"/></g>`; };
const line = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const word = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Caveat, 'Comic Sans MS', cursive" font-size="${o.s || 38}" font-weight="700" fill="${o.c || '#3b3a8c'}"${o.h ? ` stroke="${o.h}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"` : ''} text-anchor="${o.a || 'middle'}" transform="rotate(${o.r || 0} ${x} ${y})">${t}</text>`;
function maison(x, y, w, h, c, roof, lit = true) { return `${scrib(x, y, w, h, c)}${line(`M${x},${y}V${y + h}H${x + w}V${y}Z`, '#3a2b22', 4)}${scrib(x - 6, y - h * 0.62, w + 12, h * 0.62, roof, { path: `M${x - 6},${y}L${x + w / 2},${y - h * 0.62}L${x + w + 6},${y}Z`, a: 20 })}${line(`M${x - 6},${y}L${x + w / 2},${y - h * 0.62}L${x + w + 6},${y}Z`, '#3a2b22', 4)}<rect x="${x + w * 0.3}" y="${y + h * 0.28}" width="${w * 0.34}" height="${h * 0.34}" fill="${lit ? '#f7cf3c' : '#2b2b33'}" stroke="#3a2b22" stroke-width="3"/>`; }
function eglise(x, y, on) { const c = on ? '#f7cf3c' : '#23232b'; return `${scrib(x - 62, y - 62, 66, 62, '#b7a58c')}${line(`M${x - 62},${y - 62}V${y}H${x}`, '#3a2b22', 4)}${line(`M${x - 68},${y - 62}L${x - 34},${y - 92}L${x},${y - 72}`, '#3a2b22', 4)}${scrib(x, y - 130, 44, 130, '#c9b89c', { a: 60 })}${line(`M${x},${y}V${y - 130}H${x + 44}V${y}Z`, '#3a2b22', 5)}${scrib(x - 6, y - 190, 56, 60, '#5a6e8c', { path: `M${x - 6},${y - 130}L${x + 22},${y - 192}L${x + 50},${y - 130}Z`, a: 70 })}${line(`M${x - 6},${y - 130}L${x + 22},${y - 192}L${x + 50},${y - 130}Z`, '#3a2b22', 5)}<circle cx="${x + 22}" cy="${y - 96}" r="14" fill="${on ? '#fff3b8' : '#4a4a55'}" stroke="#3a2b22" stroke-width="4"/><path d="M${x + 22},${y - 104}V${y - 96}H${x + 29}" stroke="#3a2b22" stroke-width="3" fill="none"/><rect x="${x + 12}" y="${y - 66}" width="20" height="30" rx="9" fill="${c}" stroke="#3a2b22" stroke-width="4"/><rect x="${x - 46}" y="${y - 40}" width="15" height="24" rx="7" fill="${c}" stroke="#3a2b22" stroke-width="3"/>${line(`M${x + 14},${y - 200}q8,-12 16,0l8,-7`, '#d8a21c', 5)}`; }
function dessin({ v = 1 } = {}) {
  uid = v * 1000; const W = 620, H = 440;
  const ciel = scrib(-20, -30, 660, 330, '#2f3f8f', { gap: 15, sw: 10, a: -14, op: 0.6 }) + scrib(-20, -30, 660, 210, '#26306f', { gap: 21, sw: 8, a: 12, op: 0.34 });
  const etoile = (x, y, r, c = '#f7cf3c', w = 4) => line(Array.from({ length: 4 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${n1(x - Math.cos(a) * r)},${n1(y - Math.sin(a) * r)}L${n1(x + Math.cos(a) * r)},${n1(y + Math.sin(a) * r)}`; }).join(''), c, w);
  const neige = Array.from({ length: 34 }, (_, i) => `<circle cx="${n1(h1(i + v) * W)}" cy="${n1(h1(i + 50) * 290)}" r="${n1(3.4 + h1(i + 9) * 3)}" fill="#fff"/>`).join('');
  const main = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} 1)">${line('M0,0L20,-12M2,2L26,-1M2,4L25,10M0,6L18,20M-4,2L4,-18', '#1f1c22', 7)}</g>`;
  let body, mots; const NUIT = '#232c66';
  if (v === 1) body = `${ciel}${neige}
    ${scrib(-10, 352, 640, 100, '#e9eef6', { gap: 12, sw: 13, a: 4, op: 1 })}
    ${scrib(250, 26, 360, 330, '#3b3440', { path: 'M612,360C612,190 560,92 470,86C392,84 330,120 300,176C330,196 372,186 404,190C452,214 474,280 478,360Z', gap: 9, a: -40, op: 0.96 })}${line('M612,360C612,190 560,92 470,86C392,84 330,120 300,176', '#1f1c22', 7)}
    ${scrib(236, 128, 104, 100, '#e8b48c', { path: 'M288,128a50,48 0 1 0 1,0Z', a: 10 })}${line('M288,128a50,48 0 1 0 1,0', '#1f1c22', 6)}<circle cx="268" cy="172" r="5.5" fill="#1f1c22"/><circle cx="300" cy="170" r="5.5" fill="#1f1c22"/>${line('M278,196a9,11 0 1 0 1,0', '#a02f2f', 6)}
    ${line('M356,190C300,250 250,262 206,254', '#3b3440', 24)}${line('M430,220C404,292 372,300 344,304', '#3b3440', 24)}${main(200, 250, -1, 0)}${main(338, 306, -1, -8)}
    ${maison(22, 312, 66, 56, '#e07a3a', '#a03a2e')}${eglise(196, 372, false)}${maison(268, 330, 54, 44, '#5fa06a', '#7a4a86')}${maison(342, 338, 48, 38, '#d8a21c', '#a03a2e')}${maison(406, 334, 58, 44, '#5d8fc2', '#7d4b30')}
    ${line('M150,84C170,114 190,140 206,166M206,166l-16,-5M206,166l2,-17', '#fff4c4', 6)}`, mots = word(478, 58, 'LE GÉAN', { c: '#fff4c4', s: 56, r: -4, h: NUIT }) + word(142, 66, 'l’église étinte', { c: '#fff4c4', s: 40, r: -5, h: NUIT });
  else body = `${ciel}${neige}
    ${scrib(-10, 352, 640, 100, '#e9eef6', { gap: 12, sw: 13, a: 4, op: 1 })}
    ${scrib(360, 150, 280, 230, '#8d8fa8', { path: 'M352,372L470,196L506,216L640,372Z', a: 58, gap: 9 })}${line('M352,372L470,196L506,216L640,372', '#3a2b22', 6)}${scrib(430, 190, 100, 60, '#fff', { path: 'M432,252L470,196L506,216L534,250L512,240L494,256L472,238L452,256Z', a: 20, gap: 6, op: 1 })}
    ${scrib(6, 60, 220, 310, '#3b3440', { path: 'M10,372C4,250 20,170 70,142C130,128 176,166 184,232C190,300 188,340 190,372Z', gap: 9, a: 40, op: 0.96 })}${line('M10,372C4,250 20,170 70,142C130,128 176,166 184,232C190,300 188,340 190,372', '#1f1c22', 7)}
    ${scrib(64, 50, 100, 100, '#e8b48c', { path: 'M114,50a48,46 0 1 0 1,0Z', a: 10 })}${line('M114,50a48,46 0 1 0 1,0', '#1f1c22', 6)}<circle cx="104" cy="90" r="5" fill="#1f1c22"/><circle cx="134" cy="90" r="5" fill="#1f1c22"/>${line('M104,116q14,10 28,0', '#a02f2f', 5)}
    ${line('M166,196C250,176 350,160 432,176', '#3b3440', 24)}${main(442, 176, 1, -8)}
    ${line(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; const r = i % 2 ? 26 : 46; return `M${n1(488 + Math.cos(a) * 12)},${n1(152 + Math.sin(a) * 12)}L${n1(488 + Math.cos(a) * r)},${n1(152 + Math.sin(a) * r)}`; }).join(''), '#ffe05a', 8)}<circle cx="488" cy="152" r="14" fill="#fff6b0" stroke="#e8b01c" stroke-width="5"/>
    ${maison(206, 326, 52, 46, '#e07a3a', '#a03a2e')}${eglise(330, 374, false)}
    ${line('M308,84c-12,-16 -32,0 0,24c32,-24 12,-40 0,-24', '#ff7f9a', 5)}`, mots = word(500, 66, 'une étoile', { c: '#fff4c4', s: 50, r: 3, h: NUIT }) + word(300, 62, 'mon veu', { c: '#ffb3c1', s: 42, r: -6, h: NUIT });
  return svg(W, H, v === 1 ? 'Dessin d’enfant : un géant se penche sur un bourg, les bras écartés. L’église est noire, les maisons sont éclairées.' : 'Dessin d’enfant : le géant tend le bras vers une montagne et y pose une étoile qui brille.', `<defs>${CRAYON}</defs><rect width="${W}" height="${H}" fill="#fbf8f0"/><g filter="url(#cr)">${body}</g>${mots}${word(604, 428, 'Mina', { c: '#b03060', s: 34, a: 'end', r: -4 })}<path d="M0,0H${W}V${H}H0Z" fill="none" stroke="#d8cfbd" stroke-width="3"/>`);
}

// ---------- La tablette de Mina ----------
function tablette() {
  const W = 620, H = 430; const t = (x, y, s, txt, o = {}) => `<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="${s}" font-weight="${o.w || 500}" fill="${o.c || '#eaf4f7'}" text-anchor="${o.a || 'start'}">${txt}</text>`;
  const fish = (x, y, s, c, d = 1) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})"><path d="M-34,0C-20,-24 14,-26 34,0C14,26 -20,24 -34,0Z" fill="${c}"/><path d="M-30,0L-56,-18V18Z" fill="${c}" opacity=".85"/><circle cx="18" cy="-5" r="5.4" fill="#fff"/><circle cx="19.4" cy="-5" r="2.6" fill="#10222c"/><path d="M-6,-14q-8,14 0,28M6,-17q-8,17 0,34" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M24,7q5,3 8,-1" fill="none" stroke="#10222c" stroke-width="2.4"/></g>`;
  const row = (y, k, v) => `<g transform="translate(42 ${y})"><rect width="536" height="38" rx="10" fill="#ffffff" opacity=".09"/>${t(16, 26, 20, k, { c: '#bfd9e2' })}${t(520, 26, 22, v, { a: 'end', w: 700 })}</g>`;
  return svg(W, H, 'Écran d’une tablette d’enfant, à la fin d’un dessin animé. Film lancé à 21 h 30, durée 1 h 08, une pause de 3 minutes.', `
    <defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6f8c"/><stop offset="1" stop-color="#0d2f4a"/></linearGradient></defs>
    <rect width="${W}" height="${H}" rx="26" fill="#f08a5d"/><rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="18" fill="#161a20"/><rect x="26" y="26" width="${W - 52}" height="${H - 52}" rx="8" fill="url(#tb)"/>
    <g opacity=".5">${Array.from({ length: 16 }, (_, i) => `<circle cx="${n1(50 + h1(i) * 520)}" cy="${n1(50 + h1(i + 30) * 170)}" r="${n1(3 + h1(i + 60) * 7)}" fill="none" stroke="#d6f1f7" stroke-width="2"/>`).join('')}</g>
    ${fish(130, 98, 1.15, '#f6b73c')}${fish(502, 130, 0.9, '#e8637a', -1)}${fish(430, 74, 0.5, '#8fd19e', -1)}<path d="M60,226c10,-30 -8,-38 6,-70M78,226c-6,-22 12,-34 4,-56M560,226c-12,-26 8,-44 -4,-72" fill="none" stroke="#3fae7e" stroke-width="7" stroke-linecap="round"/>
    ${t(310, 134, 74, 'FIN', { a: 'middle', w: 800, c: '#fff' })}${t(310, 172, 21, 'Le Petit Sous-marin de mamie Odile', { a: 'middle', w: 600 })}
    <rect x="42" y="196" width="536" height="9" rx="4.5" fill="#fff" opacity=".25"/><rect x="42" y="196" width="536" height="9" rx="4.5" fill="#f6b73c"/><circle cx="578" cy="200.5" r="9" fill="#fff"/>
    ${row(222, 'Film lancé, vendredi', '21 h 30')}${row(266, 'Durée du film', '1 h 08')}${row(310, 'Pause', '3 min')}
    ${t(310, 376, 17, 'Vu jusqu’au bout  ★ ★ ★ ★ ★', { a: 'middle', c: '#bfd9e2' })}`);
}

export default { plan, dessin, tablette };
