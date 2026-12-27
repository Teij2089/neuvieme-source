// LES EFFETS : flammes, fumée, étincelles, bulles… Rien que du spectacle : aucun ne touche aux règles, et tous se taisent quand le téléphone demande moins d'animations.
// Ici, des calculs et des tracés ; piste.jsx décide quand, relief.js et bord.js peignent ce qui est posé dans le décor.
import { PANCARTES } from '../donnees/pancartes.js';
import { hasard } from './decor.js';
import { DONUT, descend, ligne, montee } from './jeu.js';
import { FIN } from './relief.js';

const { PI, cos, floor, max, min, round, sin } = Math; const entre = (x, a, b) => max(a, min(b, x)); const f = (z) => round(z * FIN);

// ---------- Ce que fait une voiture à un instant du récit ----------
// z : où elle en est de sa route, de 0 (elle part) à 1 (elle arrive). ms : le temps écoulé depuis son arrivée.
//   feu : les flammes de l'Attaque        pets : une pétarade, en descente, quand on lève le pied     souffle : le turbo
//   derive : de combien elle glisse (Drift), de 0 à 1     patine : les pneus fument au départ          freins : ils fument après une longue descente
export function jeuDeScene(e, col, id, r, z, ms) {
  const rien = { feu: 0, pets: 0, souffle: 0, derive: 0, patine: 0, freins: 0 }; if (!r?.allure) return rien;
  const roule = z > 0 && z < 1; const fort = r.allure === 'attaque' || r.allure === 'drift'; const enBas = descend(col, r.de);
  return {
    feu: roule && fort && z < 0.8 ? min(1, z * 8) : 0, pets: enBas && r.allure !== 'prudent' && z > 0.68 && (z < 1 || ms < 250) ? 1 : 0, souffle: roule && r.turbo && z < 0.7 ? sin((PI * z) / 0.7) : 0,
    derive: roule && r.allure === 'drift' && z < 0.62 ? sin((PI * z) / 0.62) : 0, patine: roule && e.tour === 1 && z < 0.4 ? 1 : 0, freins: r.vers > ligne(col) * 0.72 && r.vers - r.de > 1 && z > 0.9 && ms < 1700 ? 1 : 0
  };
}
// Les vainqueurs font un donut avant le podium : à quel moment de ce donut est-on, de 0 à 1 ?
export const donut = (e, t) => (e.phase === 'recit' ? entre((t - (e.duree - DONUT)) / (DONUT - 300), 0, 1) : 0);

// ---------- Les bulles de bande dessinée ----------
// Jamais plus d'une par tour, et le plus souvent aucune : le turbo et le Drift en font une, l'Attaque une fois sur trois. La sienne passe avant celle des autres.
export const BULLES = { turbo: 'PSHHH', drift: 'SCRIII', attaque: 'VROOOM' }; export const BULLE = 850; // le temps qu'elle reste, en millisecondes
export function bulleDuTour(e, moi) {
  const l = Object.entries(e.recit || {}).sort((a, b) => (b[0] === moi) - (a[0] === moi)).map(([id, r]) => ({ id, sorte: r.issue === 'stand' ? null : r.turbo ? 'turbo' : r.allure === 'drift' ? 'drift' : r.allure === 'attaque' && (e.tour + id.charCodeAt(id.length - 1)) % 3 === 0 ? 'attaque' : null })).filter((x) => x.sorte);
  const x = l.find((y) => y.id === moi) || l.find((y) => y.sorte !== 'attaque'); return x ? { id: x.id, texte: BULLES[x.sorte] } : null;
}

// ---------- Les pancartes ----------
// À chaque course, un peu plus d'une foule sur deux en brandit une. { borne: texte }, la même sur tous les téléphones.
export function tirerPancartes(col, graine) {
  const alea = hasard(graine); const l = [...PANCARTES]; const rend = {};
  for (let n = 1; n <= montee(col); n++) if ((col.trace[n - 1] === 'E' || col.noms?.[n]) && l.length && alea() < 0.6) [rend[n]] = l.splice(floor(alea() * l.length), 1);
  return rend;
}

// ---------- La saleté ----------
// De quoi, et combien, de 0 (propre) à 3. Neige s'il en est tombé, boue s'il a plu, sinon la poussière du pays (`terre`, dans paysages.js).
export function salete(e, col, pay, pos) {
  const n = min(3, floor((3.4 * pos) / ligne(col))); const [, ciel, de] = /^([a-z]+)(\d+)a/.exec(e.imprevus?.t0 || '') || []; const tombe = ciel && e.tour > Number(de); return n > 0 ? { n, couleur: tombe ? (ciel === 'neige' ? '#e9f0f7' : '#5b452f') : pay.terre } : null;
}

// ---------- Sur une voiture : dans son propre dessin, en centimètres ----------
const p2 = ([x, y]) => `${round(x)} ${round(y)}`; const forme = (d, fond, plus = '') => `<path d="${d}" fill="${fond}"${plus}/>`;
const flamme = ([x, y], [u, v], long, large, fond) => { const [a, b] = [-v * large, u * large]; return forme(`M${p2([x + a, y + b])}Q${p2([x + u * long * 0.5 + a * 1.5, y + v * long * 0.5 + b * 1.5])} ${p2([x + u * long, y + v * long])}Q${p2([x + u * long * 0.5 - a * 1.5, y + v * long * 0.5 - b * 1.5])} ${p2([x - a, y - b])}Z`, fond); };
// Ce qui ne bouge pas d'une image à l'autre : la saleté, les essuie-glaces et le gyrophare, qui s'animent tout seuls.
export function parer(R, { sale, essuie, gyro, calme }) {
  let s = ''; if (sale) s += `<g opacity="${sale.n > 2 ? 0.8 : 0.7}">${forme(R.boue[sale.n - 1], sale.couleur)}${sale.n > 1 ? forme(R.eclats, sale.couleur) : ''}</g>`;
  const anime = (nom, valeurs, duree) => (calme ? '' : `<animate attributeName="${nom}" values="${valeurs.join(';')}" dur="${duree}s" repeatCount="indefinite"/>`);
  if (essuie && R.essuie) for (const { pivot, bouts } of R.essuie) { const l = bouts.map((b) => `M${p2(pivot)}L${p2(b)}`); s += `<path d="${l[0]}" fill="none" stroke="#f1f3f5" stroke-width="6" stroke-linecap="round">${anime('d', [l[0], l[1], l[2], l[1], l[0]], 1.1)}</path>`; }
  if (gyro) { const [a, b] = gyro === 'police' ? ['#2f7bff', '#ff3a30'] : ['#ffa21a', '#ffa21a']; const feu = (d, c, v) => `<path d="${d}" fill="${c}">${anime('opacity', v, 0.8)}</path>`; const [x, y] = R.toit; const halo = (c, v) => `<circle cx="${x}" cy="${y}" r="95" fill="${c}" opacity="0">${anime('opacity', v, 0.8)}</circle>`; s += forme(R.gyro.socle, '#15171c') + feu(R.gyro.a, a, [1, 1, 0.25, 0.25, 1]) + feu(R.gyro.b, b, [0.25, 0.25, 1, 1, 0.25]) + halo(a, [0.32, 0, 0, 0, 0.32]) + halo(b, [0, 0, 0.32, 0, 0]); }
  return s;
}
// Ce qui change à chaque image. Rend { dessous, dessus } : les flammes passent derrière la voiture quand elle vient vers nous.
export function animer(R, arriere, { feu, pets, souffle, sombre }, ms) {
  let flammes = ''; let dessus = ''; let dessous = ''; const [u0, v0] = R.recul; const n = Math.hypot(u0, v0) || 1; const [u, v] = [u0 / n, v0 / n];
  if (feu || (pets && sin(ms / 38) > 0.1)) R.pots.forEach((p, i) => {
    const vif = 0.75 + 0.25 * sin(ms / 23 + i * 2) + 0.15 * sin(ms / 11); const long = max(48, (feu ? 125 * feu : 62) * vif * (0.45 + 0.55 * min(1, n / 80))); const [c1, c2, c3] = R.courant ? ['#2fa8ff', '#9be6ff', '#ffffff'] : ['#ff5a1a', '#ffab1f', '#fff3b0'];
    flammes += flamme(p, [u, v], long, feu ? 16 : 12, c1) + flamme(p, [u, v], long * 0.68, 10, c2) + flamme(p, [u, v], long * 0.36, 5.5, c3);
  });
  if (flammes && sombre) { const [x, y] = R.pots[0]; dessous += `<ellipse cx="${round(x + u * 60)}" cy="${round(y + v * 60 + 12)}" rx="150" ry="70" fill="${R.courant ? '#4fb8ff' : '#ff8a2a'}" opacity="${(0.2 + 0.06 * sin(ms / 30)).toFixed(2)}"/>`; }
  if (souffle) { let d = ''; for (const [i, p] of [R.toit, ...R.moyeux, ...R.roues].entries()) { const o = (ms / 3 + i * 47) % 90; const [x, y] = [p[0] + u * (90 + o), p[1] + v * (90 + o) + (i % 2 ? 14 : -14)]; d += `M${p2([x, y])}L${p2([x + u * 130, y + v * 130])}`; } dessous += `<path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${(0.8 * souffle).toFixed(2)}"/>`; }
  if (arriere) dessus += flammes; else dessous += flammes; return { dessous, dessus };
}

// ---------- Fumée, poussière, neige : des bouffées posées dans le monde, qui montent ou retombent, puis s'effacent ----------
const SORTES = { fumee: { vie: 900, r: [0.28, 1.15], monte: 0.9, voile: 0.55, jour: '244,246,248', nuit: '150,160,188' }, freins: { vie: 1100, r: [0.1, 0.5], monte: 1.1, voile: 0.4, jour: '232,236,240', nuit: '150,160,188' }, neige: { vie: 900, r: [0.13, 0.1], monte: -2.4, voile: 0.95, jour: '255,255,255', nuit: '205,216,238' }, paille: { vie: 1100, r: [0.09, 0.07], monte: -0.6, voile: 1, jour: '226,184,74', nuit: '140,116,70' } };
export function bouffees() {
  let l = [];
  return {
    jeter(sorte, x, y, h, t, eparpille = 0.3) { if (l.length > 150) l.shift(); const a = () => (Math.random() - 0.5) * 2 * eparpille; l.push({ sorte, x: x + a(), y: y + a(), h: h + Math.abs(a()) * 0.5, vx: a() * 1.6, vy: a() * 1.6, t }); },
    vives: () => l.length > 0, vider() { l = []; },
    tracer(pr, t, nuit) {
      l = l.filter((b) => t - b.t < SORTES[b.sorte].vie); const lots = {};
      for (const b of l) { const S = SORTES[b.sorte]; const k = max(0, (t - b.t) / S.vie); const s = (t - b.t) / 1000; const [x, y, m] = pr(b.x + b.vx * s, b.y + b.vy * s, max(0, b.h + S.monte * s)); const r = f((S.r[0] + (S.r[1] - S.r[0]) * k) * m); const cran = 1 + floor((1 - k) * 3.99); const ordre = Object.keys(SORTES).indexOf(b.sorte) * 5 + cran; const lot = (lots[ordre] ||= { ordre, d: '', fond: `rgba(${nuit ? S.nuit : S.jour},${((S.voile * cran) / 4).toFixed(2)})` }); lot.d += `M${f(x) - r} ${f(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; }
      return Object.values(lots).sort((a, b) => a.ordre - b.ordre);
    }
  };
}
// Où sont les roues arrière d'une voiture posée en `c`, tournée de `travers` degrés : pour ses traces et sa fumée.
export function rouesArriere(c, travers = 0) { const a = (travers * PI) / 180; const [tx, ty] = [c.tx * cos(a) - c.ty * sin(a), c.ty * cos(a) + c.tx * sin(a)]; return [-0.8, 0.8].map((v) => [c.x - tx * 1.5 - ty * v, c.y - ty * 1.5 + tx * v, c.h]); }

// ---------- La dépanneuse ----------
// Elle arrive par-derrière, se range devant la voiture, la ramène sur la route, puis s'en va. t : le temps depuis la sortie de route. Rend sa place par rapport à la voiture, en mètres, si on la voit, et de combien la voiture est encore dans le décor.
export function depanner(t) {
  const u = (a, b) => { const z = entre((t - a) / (b - a), 0, 1); return z * z * (3 - 2 * z); };
  return { devant: -15 + 20.5 * u(700, 1500) + 16 * u(2550, 3500), visible: t > 700 && t < 3300, dehors: entre(t / 700, 0, 1) * (1 - u(1650, 2450)) };
}
