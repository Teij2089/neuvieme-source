// Le dessin propre à « À tour de rôle » : le plan remis aux invités, vu de dessus, le nord en haut.
// Tracé aux mêmes mesures que la maquette (decor/chateau.js) : 1 unité de maquette = 520 points.
const n1 = (x) => Math.round(x * 10) / 10; const hash = (x, y = 0) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const ENCRE = '#3a2a1c', ROUGE = '#a3302c', EAU = '#9dbfc4', PIERRE = '#e6d8b6', HERBE = '#cdd4a4', PAPIER = '#f6ecd2', BOIS = '#e3c394', MUR = '#6d5a44';

function plan() {
  const W = 760, H = 1010, K = 520, X = (x) => n1(380 + x * K), Z = (z) => n1(462 + z * K);
  const T = (x, y, t, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-family="${o.f || 'Oswald, sans-serif'}" font-size="${o.s || 23}" font-weight="${o.w || 600}" fill="${o.c || ENCRE}" text-anchor="${o.a || 'middle'}"${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''}${o.h ? ` stroke="${o.h}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${t}</text>`;
  const R = (x0, z0, x1, z1, fill, o = '') => `<rect x="${X(x0)}" y="${Z(z0)}" width="${n1((x1 - x0) * K)}" height="${n1((z1 - z0) * K)}" fill="${fill}" ${o}/>`;
  const M = `stroke="${MUR}" stroke-width="8"`, porte = (x, z, h, c = PAPIER) => R(x - (h ? 0.024 : 0.009), z - (h ? 0.009 : 0.024), x + (h ? 0.024 : 0.009), z + (h ? 0.009 : 0.024), c);
  const pave = Array.from({ length: 90 }, (_, i) => `<ellipse cx="${X(-0.38 + hash(i, 1) * 0.98)}" cy="${Z(0.19 + hash(i, 2) * 0.29)}" rx="${n1(7 + hash(i, 3) * 5)}" ry="${n1(5 + hash(i, 4) * 3)}" fill="none" stroke="#b9a67c" stroke-width="1.2" opacity=".55"/>`).join('');
  const onde = Array.from({ length: 34 }, (_, i) => { const a = (i / 34) * 6.283, x = 380 + Math.cos(a) * (352 - (i % 2) * 14), y = 462 + Math.sin(a) * (375 - (i % 3) * 10); return x < 30 || x > 730 || (y > 760 && x < 330 && x > 190) ? '' : `<path d="M${n1(x - 13)},${n1(y)}q6.5,-6 13,0t13,0" fill="none" stroke="#6d9aa3" stroke-width="2"/>`; }).join('');
  const tour = (x, z) => `<circle cx="${X(x)}" cy="${Z(z)}" r="26" fill="${PIERRE}" ${M}/>`;
  const vis = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 6.283; return `<path d="M${n1(X(-0.36) + Math.cos(a) * 11)},${n1(Z(-0.3) + Math.sin(a) * 11)}L${n1(X(-0.36) + Math.cos(a) * 43)},${n1(Z(-0.3) + Math.sin(a) * 43)}" stroke="${MUR}" stroke-width="1.8"/>`; }).join('');
  const lits = [0.05, -0.1].map((z) => R(0.06, z - 0.018, 0.33, z + 0.018, '#c99a62', `rx="3" stroke="${MUR}" stroke-width="1.5"`)).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan du château de Vireval, vu de dessus. Au nord : la volière, la Vis (la seule tour ronde de la cour), la salle des gardes, l’armurerie et les cuisines. Au milieu : la chapelle, la cour, la grande salle, et la régie au-dessus. Au sud : le poste de secours, le pont-levis, la forge et la roulotte. La cave commence sous la salle des gardes et va jusqu’aux douves. Une caméra filme la porte de la Vis.">
<rect width="${W}" height="${H}" fill="${PAPIER}"/><rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="${ROUGE}" stroke-width="3"/><rect x="19" y="19" width="${W - 38}" height="${H - 38}" fill="none" stroke="${ROUGE}" stroke-width="1"/>
${T(380, 62, 'VIREVAL, LA NUIT CLOSE', { s: 36, c: ROUGE, w: 700 })}
<path d="M34,${Z(-0.4)}Q34,92 380,90T726,${Z(-0.4)}V${Z(0.42)}Q726,${Z(0.72)} 380,${Z(0.72)}T34,${Z(0.42)}Z" fill="${EAU}"/>${onde}
${R(-0.64, -0.58, 0.64, 0.52, HERBE, `stroke="${MUR}" stroke-width="15"`)}${R(-0.61, -0.555, 0.61, -0.505, '#d9c9a2')}
${R(-0.4, -0.18, 0.61, 0.5, PIERRE)}${pave}
${R(-0.25, -0.47, 0.01, -0.21, PIERRE, M)}${R(0.01, -0.47, 0.32, -0.21, PIERRE, M)}${R(0.32, -0.47, 0.6, -0.21, PIERRE, M)}${R(0.0, -0.18, 0.6, 0.15, BOIS, M)}${lits}
${R(0.4, -0.165, 0.585, 0.135, '#cfa06a', `stroke="${MUR}" stroke-width="2.5" stroke-dasharray="9 6"`)}
${R(-0.61, -0.1, -0.42, 0.17, PIERRE, M)}${R(-0.61, -0.46, -0.475, -0.24, BOIS, `stroke="${MUR}" stroke-width="5"`)}
${R(-0.6, 0.25, -0.38, 0.4, '#ffffff', `stroke="${ROUGE}" stroke-width="3"`)}<path d="M${X(-0.49) - 9},${Z(0.375)}h18M${X(-0.49)},${Z(0.375) - 9}v18" stroke="${ROUGE}" stroke-width="7"/>
${R(0.04, 0.22, 0.21, 0.32, '#bda587', `stroke="${MUR}" stroke-width="5"`)}${R(0.34, 0.225, 0.56, 0.31, '#8fbccb', `stroke="${MUR}" stroke-width="4" rx="10"`)}
<path d="M${X(-0.215)},${Z(-0.235)}H${X(-0.03)}V${Z(0.36)}H${X(0.52)}V${Z(0.505)}H${X(-0.115)}V${Z(-0.235)}" fill="none" stroke="#4f6d8a" stroke-width="3.5" stroke-dasharray="4 8" stroke-linecap="round"/>
${tour(-0.64, -0.58)}${tour(0.64, -0.58)}${tour(-0.64, 0.52)}${tour(0.64, 0.52)}
<circle cx="${X(-0.36)}" cy="${Z(-0.3)}" r="51" fill="${PAPIER}" ${M}/>${vis}<circle cx="${X(-0.36)}" cy="${Z(-0.3)}" r="11" fill="${MUR}"/>
${porte(-0.255, -0.3, false)}${porte(0.01, -0.33, false)}${porte(-0.07, -0.196, true)}${porte(-0.2, -0.21, true)}${porte(0.46, -0.196, true)}${porte(-0.42, 0.06, false)}
<path d="M${X(-0.03)},${Z(-0.44)}L${X(-0.235)},${Z(-0.355)}L${X(-0.235)},${Z(-0.245)}Z" fill="${ROUGE}" opacity=".17"/><rect x="${X(-0.055)}" y="${Z(-0.455)}" width="25" height="15" rx="3" fill="${ROUGE}"/>
${R(-0.275, 0.51, -0.165, 0.74, '#b98a56', `stroke="${MUR}" stroke-width="4"`)}${Array.from({ length: 8 }, (_, i) => `<path d="M${X(-0.27)},${Z(0.54 + i * 0.026)}H${X(-0.17)}" stroke="${MUR}" stroke-width="1.6"/>`).join('')}
${T(X(-0.36), Z(-0.185), 'LA VIS', { s: 25, c: ROUGE, h: PAPIER })}${T(X(-0.12), Z(-0.35), 'Salle des', { s: 22 })}${T(X(-0.12), Z(-0.305), 'gardes', { s: 22 })}${T(X(0.165), Z(-0.325), 'Armurerie')}${T(X(0.46), Z(-0.325), 'Cuisines')}
${T(X(0.195), Z(-0.015), 'Grande salle', { s: 27 })}${T(X(0.4925), Z(-0.02), 'Régie', { s: 25 })}${T(X(0.4925), Z(0.03), 'en galerie', { s: 19, w: 500 })}${T(X(-0.515), Z(0.05), 'Chapelle', { s: 20 })}${T(X(-0.542), Z(-0.345), 'Volière', { s: 18 })}
${T(X(-0.23), Z(0.06), 'La cour', { s: 30 })}${T(X(-0.49), Z(0.315), 'Secours', { s: 23, c: ROUGE })}${T(X(0.125), Z(0.283), 'Forge')}${T(X(0.45), Z(0.28), 'Roulotte', { s: 21 })}${T(X(0.27), Z(0.45), 'la cave, en dessous', { s: 21, c: '#36546f' })}
${T(X(0), Z(-0.518), 'chemin de ronde', { s: 20, w: 500 })}${T(X(-0.1), Z(0.66), 'pont-levis', { s: 24, a: 'start' })}${T(X(0.44), Z(0.62), 'les douves', { s: 24, c: '#2f5f69', f: 'Caveat, cursive', w: 700 })}
<rect x="44" y="884" width="${W - 88}" height="88" fill="#fdf7e6" stroke="${ROUGE}" stroke-width="1.5"/><rect x="64" y="901" width="25" height="15" rx="3" fill="${ROUGE}"/>${T(102, 917, 'la caméra : elle filme la porte de la Vis', { s: 22, a: 'start', w: 500 })}<path d="M62,949h32" stroke="#4f6d8a" stroke-width="3.5" stroke-dasharray="4 8" stroke-linecap="round"/>${T(102, 957, 'sous vos pieds : la cave', { s: 22, a: 'start', w: 500 })}${T(706, 957, 'Pont levé à 20 h, baissé à 7 h', { s: 22, a: 'end', c: ROUGE })}
<path d="M694,104v-52M683,66l11,-16l11,16" fill="none" stroke="${ENCRE}" stroke-width="4"/>${T(664, 92, 'N', { s: 24 })}
</svg>`;
}
export default { plan };
