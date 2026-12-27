// L'horizon : les montagnes au loin, sur plusieurs plans (couleurs et lignes de crête dans donnees/paysages.js). Chaque sommet a sa face au soleil, sa face à l'ombre et, s'il est haut, sa neige.
const f = (v) => Math.round(v * 10) / 10;

// Un plan de montagnes, dessiné dans un cadre de l sur h.
export function montagnes({ crete, clair, ombre, neige }, l, h) {
  const X = (x) => f((x * l) / 400); const Y = (y) => f(h - (y * h) / 100); const chemin = (p) => 'M' + p.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L') + 'Z'; const n = crete.length;
  const hauteur = (x) => { const i = Math.max(1, crete.findIndex((p) => p[0] >= x)); const [a, b] = [crete[i - 1], crete[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); };
  const pics = crete.map((p, i) => ({ i, x: p[0], y: p[1] })).filter(({ i, y }) => i > 0 && i < n - 1 && y >= crete[i - 1][1] && y > crete[i + 1][1]);
  const creux = (i, sens) => { let k = i; while (k + sens >= 0 && k + sens < n && crete[k + sens][1] <= crete[k][1]) k += sens; return k; };
  // L'arête qui descend du sommet, en zigzag : elle sépare la face claire de la face sombre.
  const arete = ({ x, y }) => [[x + 3, y * 0.82], [x - 4, y * 0.62], [x + 6, y * 0.4], [x - 1, 0]];
  const traces = [{ d: chemin([[0, 0], ...crete, [400, 0]]), fond: clair }, { d: pics.map((p) => { const k = creux(p.i, 1); return chemin([...crete.slice(p.i, k + 1), [crete[k][0] + 5, 0], ...arete(p).reverse()]); }).join(''), fond: ombre }];
  if (neige !== undefined) {
    const hauts = pics.filter((p) => p.y > neige + 4); const bout = (p, sens) => { const k = creux(p.i, sens); let i = p.i; while (i !== k && crete[i][1] > neige) i += sens; const [a, b] = [crete[i - sens], crete[i]]; const t = b[1] > neige ? 1 : (a[1] - neige) / (a[1] - b[1]); const bord = []; for (let j = p.i + sens; j !== i; j += sens) bord.push(crete[j]); return { bord, fin: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] }; };
    const cote = (p, sens) => { const { bord, fin } = bout(p, sens); const d = fin[0] - p.x; const bas = (k, z) => [p.x + d * k, Math.min(hauteur(p.x + d * k), neige) + z]; return chemin([[p.x, p.y], ...bord, fin, bas(0.8, -7), bas(0.62, 1), bas(0.4, -9), bas(0.2, -1), [p.x - 1, neige - 6]]); };
    traces.push({ d: hauts.map((p) => cote(p, -1)).join(''), fond: '#ffffff', voile: 0.92 }, { d: hauts.map((p) => cote(p, 1)).join(''), fond: '#d3deeb', voile: 0.92 });
  }
  return traces;
}
