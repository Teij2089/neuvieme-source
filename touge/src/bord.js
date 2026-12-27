// Ce qui borde la route : le public et ses barrières, les tunnels, le portique du départ, le village au pied du col. De l'ambiance : rien ici ne touche aux règles.
import { BARRIERES, FOULE, MAILLOTS, PANTALONS, PARAPLUIES, TETES } from '../donnees/public.js';
import { etape, hasard } from './decor.js';
import { MUR, PLACE, TOUR, W, borner, lisse } from './montagne.js';
import { ARCHE, FOULE_SOMMET, f, plein, trait } from './relief.js';
import { eclairer, melange } from './voiture.js';

const { PI, abs, atan2, cos, floor, hypot, max, min, round, sin } = Math; const RAD = PI / 180;
const ROCHE = '#a59d90'; const PIERRE = '#cbc3b4'; const MURAILLE = '#3b4150'; const LAMPE = '!#ffe6a8'; const FLASH = '!#ffffff'; const BOIS = '#8b5c3d'; const CREPI = '#efe3cd'; const TUILES = ['#8a4b3b', '#74564a', '#7b828c'];
const VOIT = 7.5; const PLANCHE = 1 / 8; // d'aussi loin, le public voit venir une voiture ; la longueur d'une planche des barrières, en cases

// ---------- Installer tout ce monde ----------
const faits = {}; const bordDe = (M) => (faits[M.col.id] ||= installer(M));
function installer(M) {
  const { col, N, H, aS } = M; const alea = hasard(col.id + 'public'); const entre = (a, b) => a + (b - a) * alea(); const gens = []; const barrieres = []; const tunnels = []; const bottes = [];
  const venir = (x, y, h, haut) => gens.push({ x, y, h, haut, c: floor(alea() * MAILLOTS.length), t: floor(alea() * TETES.length), z: entre(0.92, 1.1), ph: alea(), abri: gens.length % 5 < 2 ? 1 + (gens.length % 3) : 0 });
  // Un point au bord de la route, côté montagne : à la case t, à d mètres de la chaussée.
  const cote = (t, d) => { const p = M.lieu(t); return [...M.enTravers(p, -W - d), p.h]; }; const barrer = (a, b) => { const l = []; for (let t = a; t <= b + 1e-6; t += PLANCHE) l.push(cote(t, 0.16)); barrieres.push(l); };
  for (let n = 1; n <= N; n++) {
    const type = col.trace[n - 1]; const t = 2 * n - 1; if (type === 'T') { const l = tunnels[tunnels.length - 1]; if (l?.a === n - 1) l.a = n; else tunnels.push({ de: n, a: n }); continue; }
    if (type === 'E') {
      // Dans une épingle, sur le talus que la route contourne : des rangs de plus en plus larges.
      const p = M.lieu(t); const [x, y] = M.enTravers(p, -W); const r = hypot(x, y); const dessus = p.a + TOUR <= aS; const pente = borner(((dessus ? M.hauteur(p.a + TOUR) - MUR : H) - p.h) / max(1, r - (dessus ? M.rayon(p.a + TOUR) + W : M.plateau)), 0.2, 1.3);
      for (let j = 0, reste = FOULE.epingle; reste > 0 && j < 4; j++) { const k = min(reste, 3 + j); reste -= k; for (let i = 0; i < k; i++) { const s = (i - (k - 1) / 2) * 0.66 + entre(-0.12, 0.12); const d = 0.5 + j * 0.78 + entre(-0.1, 0.1); venir(x + p.ty * d + p.tx * s, y - p.tx * d + p.ty * s, p.h + d * pente); } }
      barrer(t - 0.75, t + 0.75); for (const d of [-0.42, -0.14, 0.14, 0.42]) { const q = M.lieu(t + d); const [x2, y2] = M.enTravers(q, W + 0.12); bottes.push({ cle: `${n}|${d}`, x: x2, y: y2, h: q.h, u: [q.tx, q.ty], ph: alea() }); } // des bottes de paille, côté ravin
    } else if (col.noms?.[n]) { for (let i = 0; i < FOULE.endroit; i++) venir(...cote(t - 0.62 + (1.24 * i) / (FOULE.endroit - 1) + entre(-0.03, 0.03), 0.42)); barrer(t - 0.75, t + 0.75); }
  }
  for (let i = 0; i < FOULE.depart; i++) venir(...cote(-1.75 + (1.95 * i) / FOULE.depart + entre(-0.03, 0.03), 0.5 + (i % 2) * 0.72)); barrer(-1.8, 0.3);
  const j = M.lieu(M.tJ); const psi = atan2(j.x, j.y); for (let i = 0; i < FOULE.sommet; i++) { const a = psi + (112 + (136 * i) / (FOULE.sommet - 1) + entre(-2, 2)) * RAD; const r = (PLACE + M.plateau) / 2 + 0.1; venir(r * sin(a), r * cos(a), H, true); }
  return { gens, barrieres, tunnels, bottes };
}

// ---------- Dessiner ce qui se voit ----------
// `o` : les outils de relief.js. poser(tranche, rang dans la tranche, tracé, couleur, trait, épaisseur, bouts ronds).
// `gens` reçoit la place que chacun prend sur l'écran, { x, y (ses pieds), l, h }, en pixels.
export function border(M, V, o) {
  const { pr, rang, poser, dehors, derriere, passages, temps, nuit, gens, plus, tombe } = o; const B = bordDe(M);
  for (const l of B.barrieres) {
    const c = l[l.length >> 1]; if (derriere(...c, 2)) continue; const bas = l.map((q) => pr(q[0], q[1], q[2] + 0.3)); if (dehors(bas, 40)) continue; const haut = l.map((q) => pr(q[0], q[1], q[2] + 0.82));
    for (let i = 0; i + 1 < l.length; i++) poser(rang(bas[i][3]), 6, plein([bas[i], bas[i + 1], haut[i + 1], haut[i]]), BARRIERES[i % BARRIERES.length]);
  }
  for (const b of B.bottes) botte(b, plus.bottes?.get(b.cle), o);
  for (const r of plus.radars || []) radar(r, o);
  for (const g of B.gens) {
    const p = pr(g.x, g.y, g.h); if (dehors([p], 30) || derriere(g.x, g.y, g.h, 1.8)) continue; const k = g.haut && p[3] > 0 ? FOULE_SOMMET : rang(p[3]); // au sommet, devant le rocher et les voitures
    // Une voiture arrive : ils sautent, bras en l'air ; la nuit, les flashs partent.
    let joie = 0; let drift = false; for (const v of passages) { const z = v.f * lisse((VOIT - hypot(v.x - g.x, v.y - g.y)) / 4); if (z > joie) joie = z; if (z > 0.2 && v.derive) drift = true; } const w = p[2] * g.z; const h = w * 0.88; const x = f(p[0]); const y = f(p[1] - joie * abs(sin(temps * (8 + 2 * g.ph) + g.ph * 6.3)) * 0.42 * h); gens.push({ x: p[0], y: p[1], l: 0.55 * w, h: 1.9 * h });
    // Quelques traits : deux jambes, un corps, un point rond pour la tête, et les bras quand il les lève.
    const [j, u] = [f(0.75 * h), f(0.11 * w)]; poser(k, 6.4, `M${x - u} ${y}v${-j}m${2 * u} ${j}v${-j}`, null, PANTALONS, 0.13 * p[2]); poser(k, 6.5, `M${x} ${y - f(0.7 * h)}v${f(-0.76 * h)}`, null, MAILLOTS[g.c], 0.48 * p[2]); poser(k, 6.6, `M${x} ${y - f(1.68 * h)}h1`, null, TETES[g.t], 0.38 * p[2], 'round');
    if (g.abri && tombe > 0.15) { const [r, y0, y1] = [f(0.62 * w * min(1, tombe * 1.2)), y - f(1.25 * h), y - f(2.5 * h)]; const c = PARAPLUIES[g.abri - 1]; poser(k, 6.62, `M${x} ${y0}V${y1}`, null, '#2b2f38', 0.07 * p[2]); poser(k, 6.64, `M${x - r} ${y1 + f(0.16 * w)}a${r} ${f(0.52 * w)} 0 0 1 ${2 * r} 0q${-round(r / 3)} ${-f(0.12 * w)} ${-round((2 * r) / 3)} 0t${-round((2 * r) / 3)} 0t${-round((2 * r) / 3)} 0z`, c); }
    else if (joie > 0.2) { const leve = f(0.62 * h * min(1, joie * 1.4)); const [a, b, c] = [f(0.17 * w), f(0.36 * w), y - f(1.4 * h)]; poser(k, 6.55, `M${x - a} ${c}l${a - b} ${-leve}M${x + a} ${c}l${b - a} ${-leve}`, null, MAILLOTS[g.c], 0.14 * p[2]); }
    if (joie > 0.3 && (drift ? sin(temps * 17 + g.ph * 60) > 0.72 : nuit > 0.3 && sin(temps * 13 + g.ph * 60) > 0.86)) // en plein drift, tout le monde veut la photo, même de jour
      poser(k, 6.7, `M${x + f(0.3 * w)} ${y + f(-1.7 * h) - 70}l16 54 54 16 -54 16 -16 54 -16 -54 -54 -16 54 -16z`, FLASH);
  }
  for (const t of B.tunnels) tunnel(M, V, t, o); portique(M, V, o); village(M, V, o);
}

// Une botte de paille au bord du vide. Touchée, elle s'envole en tournant, retombe dans le ravin, et ne revient qu'à la course suivante. `vol` : depuis combien de temps elle vole, de 0 à 1.
function botte(b, vol, { pr, rang, poser, dehors, derriere, peinte }) {
  if (vol >= 1) return; const v = vol || 0; const [x, y, h] = [b.x - b.u[1] * 7 * v, b.y + b.u[0] * 7 * v, b.h + 9 * v - 13 * v * v]; const p = pr(x, y, h); if (dehors([p], 20) || (!v && derriere(x, y, h, 1.2))) return;
  const a = v * 14 * (b.ph + 0.5); const [L, l, H] = [0.42, 0.26, 0.5]; const au = (u, w, z) => { const [c, s] = [cos(a), sin(a)]; const [u2, z2] = [u * c - (z - H / 2) * s, u * s + (z - H / 2) * c + H / 2]; return pr(x + b.u[0] * u2 - b.u[1] * w, y + b.u[1] * u2 + b.u[0] * w, h + z2); };
  const k = v ? rang(p[3]) + 1 : rang(p[3]); const s = au(0, l, 0)[3] > au(0, -l, 0)[3] ? 1 : -1; const c = au(L, 0, 0)[3] > au(-L, 0, 0)[3] ? 1 : -1;
  poser(k, 6.1, plein([au(-L, s * l, 0), au(L, s * l, 0), au(L, s * l, H), au(-L, s * l, H)]), peinte('#dcb04a', 0.92, 0.6)); poser(k, 6.12, plein([au(c * L, -l, 0), au(c * L, l, 0), au(c * L, l, H), au(c * L, -l, H)]), peinte('#b98d35', 0.92, 0.6)); poser(k, 6.14, plein([au(-L, -l, H), au(L, -l, H), au(L, l, H), au(-L, l, H)]), peinte('#f0cf74', 1, 0.6));
  for (const u of [-0.18, 0.18]) poser(k, 6.16, trait([au(u, s * l, 0), au(u, s * l, H), au(u, -s * l, H)]), null, '#8a6526', 0.05 * p[2]);
}
// Une cabine radar au bord de la route. `eclair` : son flash, de 1 à 0.
function radar({ x, y, h, eclair }, { pr, rang, poser, dehors, derriere, peinte }) {
  const p = pr(x, y, h); if (dehors([p], 30) || derriere(x, y, h, 1.6)) return; const k = rang(p[3]); const m = p[2]; const [X, Y] = [p[0], p[1]]; const boite = (a, b, c, d) => plein([[X + a * m, Y - b * m], [X + c * m, Y - b * m], [X + c * m, Y - d * m], [X + a * m, Y - d * m]]);
  poser(k, 6.9, boite(-0.1, 0, 0.1, 0.9), '#4b515b'); poser(k, 6.91, boite(-0.42, 0.85, 0.3, 2.1), peinte('#c9ced4', 0.98, 0.5)); poser(k, 6.92, plein([[X + 0.3 * m, Y - 0.85 * m], [X + 0.5 * m, Y - 1.0 * m], [X + 0.5 * m, Y - 2.2 * m], [X + 0.3 * m, Y - 2.1 * m]]), '#8b929b'); poser(k, 6.93, boite(-0.42, 1.95, 0.3, 2.1), '#f2c21c'); poser(k, 6.94, boite(-0.32, 1.42, 0.2, 1.8), '#1b1e25'); poser(k, 6.95, boite(-0.22, 1.05, 0.1, 1.28), '#d92b22');
  if (eclair > 0) { const r = (0.8 + 2.4 * eclair) * m; const [cx, cy] = [f(X - 0.06 * m), f(Y - 1.6 * m)]; const etoile = (R) => { const [a, b] = [f(R), f(R * 0.16)]; return `M${cx} ${cy - a}l${b} ${a - b} ${a - b} ${b} ${b - a} ${b} ${-b} ${a - b} ${-b} ${b - a} ${b - a} ${-b} ${a - b} ${-b}z`; }; poser(k, 6.97, `M${cx - f(r * 0.6)} ${cy}a${f(r * 0.6)} ${f(r * 0.6)} 0 1 0 ${2 * f(r * 0.6)} 0a${f(r * 0.6)} ${f(r * 0.6)} 0 1 0 ${-2 * f(r * 0.6)} 0`, `rgba(255,255,255,${eclair > 0.5 ? 0.45 : 0.22})`); poser(k, 6.98, etoile(r), FLASH); }
}

// Un tunnel ouvert sur le vide : le rocher avance au-dessus de la voie côté montagne, éclairé par ses lampes. On voit toujours les voitures.
function tunnel(M, V, { de, a: fin }, { pr, rang, poser, face, dehors, derriere, clarte, pay, peinte, plus, temps }) {
  const pts = M.P.slice(M.indice(2 * de - 2) + 1, M.indice(2 * fin)); if (dehors(pts.map((p) => pr(p.x, p.y, p.h + 2)), 60) || [pts[0], pts[pts.length >> 1], pts[pts.length - 1]].every((p) => derriere(p.x, p.y, p.h, 3))) return;
  const coupe = (p) => { const en = (v, h) => pr(p.x - p.ty * v, p.y + p.tx * v, p.h + h); return { p, sol: en(-W, 0), mur: en(-W, 2.6), milieu: en(0.02 * W, 0), l0: en(-W, 1.5), l1: en(-W, 1.8), bas: en(-0.16 * W, 2.15), haut: en(-0.16 * W, 2.9), fond: en(-W - 1.7, 4), pied: en(-W - 1.2, 0.6) }; }; const l = pts.map(coupe);
  const z = borner(pts[0].h / M.H, 0, 1); const roche = melange(eclairer(etape(pay.pente, z), 0.98), ROCHE, 0.55); const devant = (p) => face([-p.ty, p.tx, 0]);
  for (let i = 0; i + 1 < l.length; i++) {
    const [a, b] = [l[i], l[i + 1]]; const k = rang((a.milieu[3] + a.sol[3]) / 2); poser(rang((a.milieu[3] + b.milieu[3]) / 2), 5.2, plein([a.sol, b.sol, b.milieu, a.milieu]), 'rgba(10,14,32,.42)'); // l'ombre va avec la route qu'elle recouvre
    if (devant(a.p) > -0.1) { poser(k, 5.4, plein([a.sol, b.sol, b.mur, a.mur]), MURAILLE, MURAILLE, 0.7); let feu = 0; for (const q of plus.feux || []) feu = max(feu, q.f * (1 - hypot(q.x - a.p.x, q.y - a.p.y) / 5.5)); if (feu > 0.05) poser(k, 5.45, plein([a.sol, b.sol, b.mur, a.mur]), `rgba(${plus.feux[0].c},${max(1, round(feu * 4 + sin(temps * 31) * 0.6)) * 0.17})`); const [c, d] = ['l0', 'l1'].map((z) => [0, 1].map((n) => a[z][n] + (b[z][n] - a[z][n]) / 3)); poser(k, 5.6, plein([a.l0, c, d, a.l1]), LAMPE); }
    const n2 = [-a.p.ty * 0.36, a.p.tx * 0.36, 0.93]; const c = peinte(roche, 0.66 + clarte(n2) * 0.5, 0.8); poser(k, 5.7, plein([a.haut, b.haut, b.fond, a.fond]), c, c, 0.8); if (devant(a.p) <= 0) continue; const e = peinte(PIERRE, 0.78 + clarte([-a.p.ty, a.p.tx, 0]) * 0.42, 0.7); poser(k, 5.8, plein([a.bas, b.bas, b.haut, a.haut]), e, e, 0.6);
  }
  for (const [q, s] of [[l[0], -1], [l[l.length - 1], 1]]) { const m = [s * q.p.tx, s * q.p.ty, 0]; if (face(m) <= 0) continue; const c = peinte(PIERRE, 0.74 + clarte(m) * 0.42, 0.7); poser(rang((q.milieu[3] + q.sol[3]) / 2), 5.9, plein([q.bas, q.haut, q.fond, q.pied, q.sol, q.mur]), c, c, 0.6); }
}

// Le portique du départ, qui sert aussi d'arrivée : une arche à damier, et le même damier peint sur la route.
function portique(M, V, { pr, rang, poser, face, dehors, clarte, peinte }) {
  const p = M.lieu(0); const en = (v, h, d = 0) => pr(p.x - p.ty * v + p.tx * d, p.y + p.tx * v + p.ty * d, p.h + h); const X = W + 0.75; if (dehors([en(-X, 0), en(X, 0), en(X, 5)], 30)) return;
  const damier = (n, r, au) => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < r; j++) if ((i + j) % 2) s += plein([au(i / n, j / r), au((i + 1) / n, j / r), au((i + 1) / n, (j + 1) / r), au(i / n, (j + 1) / r)]); return s; }; const sol = (u, w) => en(-W + 2 * W * u, 0, -0.5 + w); const route = rang(en(0, 0)[3]);
  poser(route, 5.1, plein([sol(0, 0), sol(1, 0), sol(1, 1), sol(0, 1)]), '#f4f5f6'); poser(route, 5.15, damier(8, 2, sol), '#1b1e23');
  // Une boîte posée en travers de la route : ses faces tournées vers nous.
  const sens = { v: [-p.ty, p.tx, 0], d: [p.tx, p.ty, 0], h: [0, 0, 1] }; const boite = (k, couche, [v0, v1], [h0, h1], d, couleur, carreaux) => {
    const cote = (n, s, au, nb) => { const N = sens[n].map((z) => z * s); if (face(N) <= 0.01) return; const c = peinte(couleur, 0.74 + clarte(N) * 0.42, 0.5, 40); poser(k, couche, plein([au(0, 0), au(1, 0), au(1, 1), au(0, 1)]), c, c, 0.5); if (carreaux && nb) poser(k, couche + 0.01, damier(nb, 3, au), '#1b1e23'); };
    for (const s of [-1, 1]) { cote('d', s, (u, w) => en(v0 + (v1 - v0) * u, h0 + (h1 - h0) * w, s * d), 11); cote('v', s, (u, w) => en(s < 0 ? v0 : v1, h0 + (h1 - h0) * w, -d + 2 * d * u), 3); } cote('h', 1, (u, w) => en(v0 + (v1 - v0) * u, h1, -d + 2 * d * w));
  };
  // Vu de devant, les voitures passent dessous : le pied du ravin et la banderole sont devant elles.
  const devant = en(0, 0)[3] > 0; const [loin, pres] = devant ? [-1, 1] : [1, -1]; const pied = (s, k, couche) => boite(k, couche, s < 0 ? [-X, -X + 0.6] : [X - 0.6, X], [0, 3.5], 0.42, '#d92b22'); pied(loin, devant ? rang(en(loin * X, 0)[3]) : route, 6.8); const k = devant ? ARCHE : route; pied(pres, k, 6.82); boite(k, 6.85, [-X - 0.12, X + 0.12], [3.35, 4.7], 0.66, '#f7f8f9', true);
}

// Le village : quelques chalets le long de la route qui arrive de la vallée. La nuit, leurs fenêtres s'allument.
function village(M, V, { pr, rang, poser, face, dehors, derriere, clarte, nuit, peinte }) {
  for (const c of M.village) {
    if (dehors([pr(c.x, c.y, 0)], 60) || derriere(c.x, c.y, 0, 3)) continue; const [cc, ss] = [cos(c.a), sin(c.a)]; const [L, l, h, t] = [c.l / 2, c.l * 0.38, 1.9, 1.7]; const au = (u, v, z) => [c.x + u * cc - v * ss, c.y + u * ss + v * cc, z]; const vers = (u, v, z) => [u * cc - v * ss, u * ss + v * cc, z]; const k = rang(pr(c.x, c.y, 0)[3]);
    const mur = (rg, n, couleur, pts, plus) => { if (face(n) <= 0.01) return; const z = peinte(couleur, 0.72 + clarte(n) * 0.46, 0.6, 16); poser(k, rg, plein(pts.map((q) => pr(...au(...q)))), z, z, 0.5); plus?.(); }; const fenetre = nuit > 0.4 ? '!#ffd58a' : '#4a5563';
    for (const s of [-1, 1]) {
      mur(6.1, vers(0, s, 0), CREPI, [[-L, s * l, 0], [L, s * l, 0], [L, s * l, h], [-L, s * l, h]], () => { for (const u of [-0.5, 0.18]) poser(k, 6.2, plein([[u * L, s * l, 0.8], [(u + 0.32) * L, s * l, 0.8], [(u + 0.32) * L, s * l, 1.45], [u * L, s * l, 1.45]].map((q) => pr(...au(...q)))), fenetre); });
      mur(6.1, vers(s, 0, 0), BOIS, [[s * L, -l, 0], [s * L, l, 0], [s * L, l, h], [s * L, 0, h + t], [s * L, -l, h]]);
      const m = hypot(l + 0.4, t); mur(6.3, vers(0, (s * t) / m, (l + 0.4) / m), TUILES[c.t], [[-L - 0.35, s * (l + 0.4), h - 0.35], [L + 0.35, s * (l + 0.4), h - 0.35], [L + 0.35, 0, h + t], [-L - 0.35, 0, h + t]]);
    }
  }
}
// À quel point le public d'un endroit est debout : pour les panneaux, qui bougent avec lui.
export const passe = (x, y, passages) => passages.reduce((m, v) => max(m, v.f * lisse((VOIT - hypot(v.x - x, v.y - y)) / 4)), 0);
export const bottesDe = (M) => bordDe(M).bottes;
