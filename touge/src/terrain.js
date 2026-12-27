// Le col en relief : la pente en facettes, les murs, la route, les tunnels, les arbres, les rochers, la neige. Rien que des tracés, qui ne changent qu'avec le col.
// Tout est peint de haut en bas de l'écran, donc du plus loin au plus près. Le soleil est haut, à gauche : ce qui regarde à droite est dans l'ombre.
import { paysageDe } from '../donnees/paysages.js';
import { tronconNumero } from './jeu.js';
import { eclairer, melange } from './voiture.js';

const { abs, cos, sin, min, max, floor, round, ceil, PI } = Math; const RAD = PI / 180;
const f = (v) => round(v * 10) / 10; const ligne = (l) => `M${l.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}`; const plein = (l) => ligne(l) + 'Z'; const bouge = (p, x, y) => ({ ...p, x: p.x + x, y: p.y + y }); const xy = (l) => l.map(([x, y]) => ({ x, y }));
const PIERRE = '#bdb5a6'; const BITUME = '#646a74'; const BLANC = '#ffffff'; const OMBRE = 'rgba(22,38,40,.2)';

// Un hasard toujours pareil pour un même texte : le décor d'un col est identique sur tous les téléphones.
export function hasard(texte) { let a = 7; for (const c of texte) a = (a * 31 + c.charCodeAt(0)) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// Une couleur dans un dégradé en plusieurs étapes, à la hauteur k (0 : en bas, 1 : en haut).
export const etape = (l, k) => { const z = max(0, min(0.9999, k)) * (l.length - 1); const i = floor(z); return l.length < 2 ? l[0] : melange(l[i], l[i + 1], z - i); };

// ---------- Ce qui pousse et ce qui traîne sur la pente : posé en (x, y), de hauteur h ----------
const ombreRonde = (x, y, h) => `M${f(x - h * 0.12)} ${f(y)}a${f(h * 0.33)} ${f(h * 0.1)} 0 1 0 ${f(h * 0.66)} 0a${f(h * 0.33)} ${f(h * 0.1)} 0 1 0 ${f(-h * 0.66)} 0z`;
const POSES = {
  sapin(x, y, h, [clair, sombre]) {
    const etages = [[0.1, 0.27, 0.5], [0.33, 0.22, 0.44], [0.56, 0.16, 0.44]]; const cote = (s) => etages.map(([b, l, t]) => plein(xy([[x, y - h * b + h * 0.035], [x + s * h * l, y - h * b], [x, y - h * (b + t)]]))).join('');
    return [{ d: plein(xy([[x - h * 0.035, y], [x + h * 0.035, y], [x + h * 0.035, y - h * 0.16], [x - h * 0.035, y - h * 0.16]])), fond: '#5b4636' }, { d: cote(-1), fond: clair }, { d: cote(1), fond: sombre }];
  },
  erable(x, y, h, [clair, sombre]) {
    const boule = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r * 0.86)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r * 0.86)} 0 1 0 ${f(-2 * r)} 0z`;
    return [{ d: plein(xy([[x - h * 0.05, y], [x + h * 0.05, y], [x + h * 0.03, y - h * 0.4], [x - h * 0.03, y - h * 0.4]])), fond: '#54433a' }, { d: boule(x + h * 0.1, y - h * 0.5, h * 0.27) + boule(x - h * 0.05, y - h * 0.62, h * 0.29), fond: sombre }, { d: boule(x - h * 0.1, y - h * 0.68, h * 0.24) + boule(x - h * 0.16, y - h * 0.5, h * 0.16), fond: clair }];
  },
  rocher(x, y, h, c) {
    return [{ d: plein(xy([[x - h * 0.8, y], [x - h * 0.55, y - h * 0.6], [x - h * 0.05, y - h * 0.95], [x + h * 0.2, y - h * 0.4], [x + h * 0.1, y + h * 0.06]])), fond: eclairer(c, 1.12) }, { d: plein(xy([[x - h * 0.05, y - h * 0.95], [x + h * 0.55, y - h * 0.62], [x + h * 0.85, y], [x + h * 0.1, y + h * 0.06], [x + h * 0.2, y - h * 0.4]])), fond: eclairer(c, 0.72) }];
  },
  neige(x, y, h) { const l = [[-1.5, 0], [-1.1, -0.42], [-0.35, -0.36], [0.1, -0.74], [0.8, -0.5], [1.5, -0.08], [0.9, 0.2], [0.1, 0.1], [-0.6, 0.3]].map(([a, b]) => [x + a * h, y + b * h]); return [{ d: plein(xy(l.map(([a, b]) => [a + 1, b + 1.8]))), fond: 'rgba(70,96,130,.3)' }, { d: plein(xy(l)), fond: '#fbfdff' }]; }
};

// Rend : fond, ce qui est peint sous les voitures ; lumieres, ce qui brille malgré la nuit ; devant, ce qui passe devant les voitures, par petits morceaux { x, y, l, h, traces } ; nuit, la bande plongée dans le noir { haut, bas }.
export function terrain(g, col) {
  const p = paysageDe(col); const alea = hasard(col.id); const entre = (a, b) => a + (b - a) * alea(); const m = g.metre; const fond = []; const lumieres = []; const devant = [];
  const haut = g.crete; const altitude = (y) => (g.hauteur - y) / (g.hauteur - haut); const teinte = (y) => etape(p.pente, altitude(y));

  // ---------- La pente : des facettes, plus claires ou plus sombres selon leur orientation. Tout en haut, la crête ----------
  const nx = ceil(g.largeur / 50) + 1; const ny = ceil((g.hauteur - haut) / 36) + 1;
  const grille = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => ({ x: (i - 0.5) * 50 + entre(-16, 16), y: haut + j * 36 + (j ? entre(-11, 11) : entre(-13, 13)), z: alea() }))); const lots = {};
  const facette = (a, b, c) => {
    const y = (a.y + b.y + c.y) / 3; const d = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y); const gx = ((b.z - a.z) * (c.y - a.y) - (c.z - a.z) * (b.y - a.y)) / d; const gy = ((b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)) / d;
    const lumiere = max(-2, min(2, round((gx * 0.8 + gy * 0.5) * 110))); (lots[`${round(altitude(y) * 14)}|${lumiere}`] ||= []).push(plein([a, b, c]));
  };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [a, b, c, d] = [grille[j][i], grille[j][i + 1], grille[j + 1][i], grille[j + 1][i + 1]]; if ((i + j) % 2) { facette(a, b, c); facette(b, d, c); } else { facette(a, b, d); facette(a, d, c); } }
  for (const [cle, l] of Object.entries(lots)) { const [k, n] = cle.split('|').map(Number); const c = eclairer(etape(p.pente, k / 14), 1 + n * 0.035); fond.push({ d: l.join(''), fond: c, trait: c, large: 0.8 }); }

  // ---------- La route, rangée par rangée, de la plus haute à la plus basse ----------
  const type = (n) => (n >= 1 && n <= g.N ? tronconNumero(col, n).cle : '');
  for (let n = g.N + 1; n >= 0; n--) {
    const s = g.sens(n); const tourne = n <= g.N; const [de, a] = [n ? 0 : -0.7, tourne ? 1 : 1.7]; const bord = (v) => [...g.ligne(n, de, a, v), ...(tourne ? g.courbe(n, 0, 1, v) : [])];
    // Le mur de soutènement, sous le bord côté ravin ; plus haut dans l'épingle, où la route s'avance au-dessus de la pente.
    const droit = [de, ...(n ? [0.12] : []), 0.27, 0.73].flatMap((u, i, l) => g.ligne(n, u, l[i + 1] ?? a, -1).slice(i ? 1 : 0)); const face = tourne ? g.courbe(n, 0, 1, -1).filter((q) => (s > 0 ? q.cap <= 96 : q.cap >= 84)) : []; const pied = (q, i) => bouge(q, 0, i === undefined ? g.mur * (n ? min(1, 0.3 + abs(q.x - droit[0].x) / (0.17 * g.L)) : 1) : g.mur * (1 + 0.3 * sin((PI * i) / (face.length - 1)))); const dessus = [...droit, ...face]; const dessous = [...droit.map((q) => pied(q)), ...face.map(pied)];
    fond.push({ d: plein([...dessus, ...[...dessous].reverse().map((q) => bouge(q, 0.9 * m, 0.7 * m))]), fond: OMBRE }, { d: plein([...droit, ...[...droit].reverse().map((q) => pied(q))]), fond: PIERRE });
    for (let i = 0; i < face.length - 1; i++) { const c = eclairer(PIERRE, 1 - sin(((face[i].cap + face[i + 1].cap) / 2) * RAD) ** 2 * (s > 0 ? 0.36 : -0.14)); fond.push({ d: plein([face[i], face[i + 1], pied(face[i + 1], i + 1), pied(face[i], i)]), fond: c, trait: c, large: 0.6 }); }
    const lisse = (q) => abs(q.x - g.largeur / 2) < 0.24 * g.L; fond.push({ d: [0.4, 0.72].flatMap((k) => { const l = dessus.map((q, i) => bouge(q, 0, (dessous[i].y - q.y) * k)); const milieu = l.filter(lisse); return [l.slice(0, l.indexOf(milieu[0]) + 1), l.slice(l.indexOf(milieu[milieu.length - 1]))]; }).filter((l) => l.length > 1).map(ligne).join(''), trait: 'rgba(70,58,44,.22)', large: 1, tirets: '11 2.5 6 2.5' }); // les rangs de pierres, sauf derrière le nom du tronçon
    // Le bitume d'un seul morceau, ses bords, ses lignes.
    fond.push({ d: plein([...bord(-1), ...bord(1).reverse()]), fond: BITUME, trait: BITUME, large: 0.8 }, { d: ligne(dessus.map((q) => bouge(q, 0, 1))), trait: '#e3ded3', large: 2.4 });
    if (type(n) === 'tunnel') tunnel(n);
    fond.push({ d: ligne(bord(-0.9)) + ligne(bord(0.9)), trait: BLANC, large: 1.3, voile: 0.85 }, { d: ligne(bord(0)), trait: BLANC, large: 1.3, tirets: '8 9', voile: 0.55 });
    if (type(n)) fond.push({ d: ligne([g.surRangee(n, 0.5, -0.9), g.surRangee(n, 0.5, 0.9)]), trait: BLANC, large: 1.8, voile: 0.7 });
    if (tourne) for (let i = 0; i < 5; i++) { const q = g.surVirage(n, 0.06 + i * 0.085, -1.03); fond.push({ d: `M${f(q.x - 2)} ${f(q.y + 1)}v-6.5h2.6v6.5z`, fond: BLANC }, { d: `M${f(q.x + 0.6)} ${f(q.y + 1)}v-6.5h1.6v6.5z`, fond: '#aab0b6' }); } // des bornes au bord du vide
  }
  // Un tunnel, dont on a ôté le mur côté ravin : la roche surplombe la route, les voitures restent bien visibles.
  function tunnel(n) {
    const FIN = 0.72; const l = Array.from({ length: 11 }, (_, i) => (FIN * i) / 10); const place = (u) => max(0, g.ouvre(n, u)); const h = (u) => min(2 * m, place(u) - 0.35 * m); const pied = l.map((u) => g.surRangee(n, u, 1)); const voute = l.map((u, i) => bouge(pied[i], 0, -h(u)));
    const arete = l.map((u, i) => bouge(voute[i], 0, -min((i % 3 ? 1.15 : 0.8) * m, max(3, place(u) - h(u) - 1)))); const roche = melange(teinte(pied[0].y), '#8f897e', 0.75);
    fond.push({ d: plein([...voute, ...[...pied].reverse()]), fond: '#272b35' }, { d: plein([...l.map((u, i) => bouge(pied[i], 0, -h(u) * 0.42)), ...[...pied].reverse()]), fond: '#343a47' }, { d: plein([...l.map((u) => g.surRangee(n, u, -1)), ...[...pied].reverse()]), fond: 'rgba(18,20,32,.42)' });
    for (let i = 0; i < l.length - 1; i++) for (const [q, k] of [[[arete[i], arete[i + 1], voute[i]], 1.1], [[voute[i], arete[i + 1], voute[i + 1]], 0.86]]) { const c = eclairer(roche, k + entre(-0.07, 0.07)); fond.push({ d: plein(q), fond: c, trait: c, large: 0.7 }); }
    lumieres.push({ d: l.slice(1, -1).map((u, i) => { const q = bouge(pied[i + 1], 0, -h(u) * 0.7); return `M${f(q.x - 3.4)} ${f(q.y)}h6.8`; }).join(''), trait: '#ffdf8a', large: 2.4 });
    // Les deux entrées, en pierre : la moitié du fond passe derrière les voitures, l'autre devant.
    const arche = (u, k, de, a) => { const cadre = (v, H) => Array.from({ length: 8 }, (_, i) => { const z = (PI * (de + ((a - de) * i) / 7)); return bouge(g.surRangee(n, u, -v * cos(z)), 0, -H * k * m * max(0, sin(z)) ** 0.55); }); return [{ d: plein([...cadre(1.3, 2.85), ...cadre(0.97, 2.2).reverse()]), fond: de ? '#b3ab9c' : '#dbd4c6', trait: '#8b8478', large: 0.8 }]; };
    for (const [u, k] of [[0.012, 1], [FIN, 0.9]]) { fond.push(...arche(u, k, 0.5, 1)); const q = g.surRangee(n, u, -1.3); devant.push({ n, x: q.x - 2.6 * m, y: q.y - 4.6 * m, l: 5.2 * m, h: 5 * m, traces: arche(u, k, 0, 0.5) }); }
  }

  // ---------- Les arbres, les rochers, la neige : dans l'espace libre entre deux rangées, du côté où il s'ouvre ----------
  const poses = []; const ombres = []; const dansTunnel = (n, x) => { const [a, b] = [g.surRangee(n, -0.06, 1).x, g.surRangee(n, 0.8, 1).x]; return x > min(a, b) && x < max(a, b); };
  const poser = (genre, x, y, h, c) => { if (genre !== 'neige') ombres.push(ombreRonde(x, y, h)); poses.push({ y, l: POSES[genre](x, y, h, c) }); };
  for (let n = -1; n <= g.N + 1; n++) for (let i = 0; i < 9; i++) {
    const x = entre(4, g.largeur - 4); const [plafond, sol] = g.libre(n, x); const place = sol - plafond; const y0 = (plafond + sol) / 2; const k = altitude(y0); const de = entre(0, 1);
    const genre = k > p.neige && de < 0.55 ? 'neige' : k < p.arbres && de < 1 - 0.45 * k ? p.genre : de > 0.9 ? 'rocher' : null; if (!genre) continue;
    const h = genre === 'neige' ? entre(6, 11) : genre === 'rocher' ? entre(5, 9) : entre(1.5, 2.6) * m * (1 - 0.3 * k); if (place < h + 9 || (type(n) === 'tunnel' && dansTunnel(n, x))) continue; const y = entre(plafond + h + 5, sol - 3); if (poses.some((q) => Math.abs(q.y - y) < 7 && Math.abs(q.x - x) < 13)) continue;
    poser(genre, x, y, h, genre === 'rocher' ? melange(teinte(y), '#9b978f', 0.7) : p.feuillage[floor(entre(0, p.feuillage.length))]); poses[poses.length - 1].x = x;
  }
  fond.push({ d: ombres.join(''), fond: OMBRE }); for (const q of poses.sort((a, b) => a.y - b.y)) fond.push(...q.l);

  // ---------- Le départ et l'arrivée ----------
  const damier = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) { const coin = (a, b) => g.surRangee(g.N + 1, 0.03 + a * 0.024, -0.96 + b * 0.32); damier.push(plein([coin(i, j), coin(i + 1, j), coin(i + 1, j + 1), coin(i, j + 1)])); }
  const zone = (n, a, b) => plein([g.surRangee(n, a, -0.96), g.surRangee(n, b, -0.96), g.surRangee(n, b, 0.96), g.surRangee(n, a, 0.96)]); fond.push({ d: zone(g.N + 1, 0.03, 0.126), fond: BLANC }, { d: damier.join(''), fond: '#17191d' }, { d: zone(0, 0.965, 0.98), fond: BLANC });
  // La nuit tombe d'un coup, de la première rangée à la dernière. Si elle touche un bout du col, elle va jusqu'au bord.
  const nuit = col.nuit && { haut: col.nuit[1] >= g.N ? 0 : g.y(col.nuit[1]) - g.rampe - g.pas * 0.3, bas: col.nuit[0] <= 1 ? g.hauteur : g.y(col.nuit[0]) + g.pas * 0.42 };
  return { fond, lumieres, devant, nuit };
}
