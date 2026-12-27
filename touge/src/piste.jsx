// L'écran de la piste : la montagne en relief, les voitures qui roulent tout autour, les panneaux au bord de la route, et la caméra qui tourne avec la voiture qu'on suit.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { paysageDe } from '../donnees/paysages.js';
import { ALLURES, CASES, RACCOURCI } from '../donnees/reglages.js';
import { passe } from './bord.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { hasard } from './decor.js';
import { Icone, autoSVG, calme, classes } from './elements.jsx';
import { montagnes } from './horizon.js';
import { borne, carteVisible, cleT, deNuit, ligne, montee, nomDuLieu, tronconNumero } from './jeu.js';
import { W, borner, cadrer, capDe, echelle, lisse, montagne, place, projeter, ranger } from './montagne.js';
import { M, heure } from './partie.js';
import { FIN, dessiner } from './relief.js';
import { initiale } from './textes.js';
import { calque, enSVG } from './trace.js';
import { PLONGEE, ROUTE, faisceau, peindre } from './voiture.js';

// Le récit d'un tour, en millisecondes : on lit les choix, les voitures roulent, puis les surprises agissent.
export const DEPART = 900; export const ROULE = 1500; export const SURPRISE = DEPART + ROULE + 500; const RETOUR = 800;
const { abs, cos, exp, max, min, round, sin } = Math; const RAD = Math.PI / 180; const PENCHE = cos(PLONGEE * RAD); const COUCHE = sin(PLONGEE * RAD); const ALLONGE = 1.25; // les voitures sont dessinées un peu grandes, pour rester nettes quand elles s'approchent
const px = (x) => round(x * 10) / 10; const CALQUES = ['arriere', 'avant', 'pic', 'foule', 'arche']; // relief.js

// ---------- Les montagnes au loin ----------
// Trois plans, du plus lointain au plus proche, chacun deux fois de suite pour tourner sans fin. Quand la vue tourne, ils glissent ; quand on monte, la vallée s'enfonce et l'on en voit davantage.
// large : la largeur d'un tour de crête, en largeurs d'écran ; haut : en pixels ; vite : pixels par radian ; suit : de combien il descend avec la vallée ; bas : de combien il s'y enfonce
const PLANS = [{ large: 1.5, haut: 98, vite: 540, suit: 0.6, bas: 22 }, { large: 1.8, haut: 84, vite: 450, suit: 0.78, bas: 26 }, { large: 2.1, haut: 62, vite: 380, suit: 0.92, bas: 24 }];
const Lointains = ({ col, garder }) => useMemo(() => paysageDe(col).plans.map((q, i, { length }) => {
  const l = montagnes(q, 400, 100); const { brume } = paysageDe(col); const pied = 'M0 99.500H400V180H0Z'; const voile = i === length - 1 ? 0.9 : 0.55; // au pied, chaque plan se perd dans la brume
  const d = enSVG([...l, { d: pied, fond: q.clair }, { d: l[0].d + pied, fond: `url(#voile-${i})` }]);
  return <svg key={i} class="plan" ref={garder(i)} viewBox="0 0 800 180" preserveAspectRatio="none" style={{ width: `${200 * PLANS[i].large}%`, height: `${PLANS[i].haut * 1.8}px` }} dangerouslySetInnerHTML={{ __html: `<linearGradient id="voile-${i}" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="112"><stop stop-color="${brume}" stop-opacity="0"/><stop offset=".45" stop-color="${brume}" stop-opacity="${voile}"/><stop offset="1" stop-color="${brume}"/></linearGradient>${d}<g transform="translate(400)">${d}</g>` }} />;
}), [col]);

// ---------- Ce qui tombe du ciel ----------
// Un carreau de gouttes ou de flocons, deux fois l'un sur l'autre : en glissant d'un carreau, il recommence sans qu'on le voie.
const tombe = { pluie: (x, y, a) => `M${px(x)} ${px(y)}v${px(7 + 13 * a)}`, neige: (x, y, a) => { const r = px(1.3 + 1.7 * a * a); return `M${px(x)} ${px(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; } }; const carreaux = {};
const carreau = (sorte, i) => (carreaux[sorte + i] ||= (() => { const alea = hasard(sorte + i); return Array.from({ length: sorte === 'pluie' ? 105 : 62 }, () => { const [x, y, a] = [alea() * 400, alea() * 400, alea()]; return tombe[sorte](x, y, a) + tombe[sorte](x, y + 400, a); }).join(''); })());
const Ciel = ({ sorte }) => sorte && <div key={sorte} class={classes('tombe', sorte)} aria-hidden="true">{[0, 1].map((i) => <svg key={i} viewBox="0 0 400 800" preserveAspectRatio="xMidYMin slice"><path d={carreau(sorte, i)} /></svg>)}</div>;

// ---------- Les panneaux : les endroits connus du col, et ce que chaque tronçon réserve ----------
// En entier pour les tronçons tout proches ; plus loin, un simple pictogramme. Un mât planté au bord de la route, et les plaques au-dessus.
function Poteaux({ col, e, garder }) {
  return Array.from({ length: montee(col) }, (_, i) => i + 1).map((n) => {
    const nom = nomDuLieu(col, n); const carte = carteVisible(e, n); const raccourci = e.raccourcis?.[cleT(n)]; if (!nom && !carte && !raccourci) return null;
    return (
      <div key={n} class={classes('poteau', !carte && !raccourci && 'sans-carte')} ref={garder(n)}>
        <i class="mat" />
        <div class="plaques">
          {nom && <b class="lieu-dit">{nom}</b>}
          {raccourci ? <span class="carte raccourci"><Icone nom="raccourci" taille={16} /><b>Raccourci</b></span> : carte === 'cachee' ? <span class="carte cachee"><Icone nom="lune" taille={13} />?</span> : carte && <span class={classes('carte', carte.bon ? 'bonne' : 'mauvaise')}><Icone nom={carte.icone} taille={16} /><b>{carte.nom}</b></span>}
        </div>
      </div>
    );
  });
}
const MAT = 38; const MAT_COURT = 22; // la hauteur du mât sous les plaques, en pixels
const OURLET = 17; // ce que le tableau de bord recouvre du bas de la scène, sur un téléphone debout (style.css)
// Où ils sont plantés : au bord de la route, côté montagne. Dans une épingle, derrière le public.
const planter = (R, col, n) => { const a = R.lieu(2 * n - 1); const foule = tronconNumero(col, n).cle === 'epingle'; const [x, y] = R.enTravers(a, -W - (foule ? 2.6 : 0.5)); return { x, y, h: a.h + (foule ? 1.8 : 0) }; };

// ---------- Où chaque choix mènerait la voiture : la case est peinte aux couleurs de l'allure, avec ce qu'on avance ----------
const PEINTURE = { prudent: { fond: '!#ffffff', cadre: '!#17191d' }, normal: { fond: '!#17191d', cadre: '!#ffffff' }, attaque: { fond: '!#d42a22', cadre: '!#ffffff' }, raccourci: { fond: '!#dfe2da', cadre: '!#17191d' } }; // « ! » : la nuit ne l'assombrit pas
function peindreCases(cibles, col) {
  const arrivee = ligne(col); const cases = {}; for (const c of cibles) if (!c.eteinte) (cases[min(c.pos, arrivee)] ||= []).push(c);
  return Object.entries(cases).flatMap(([cle, l]) => {
    const pos = Number(cle); const [debut, large] = pos < arrivee ? [pos - 0.95, 0.9 / l.length] : [pos - 0.8, 0.74]; const moitie = abs(pos - 0.5 - (arrivee - 1) / 2) < 3.6; // près du sommet, on repasse au même endroit dans l'autre sens : seulement la voie où l'on roule
    return l.map((c, i) => ({ cle: c.cle, avance: c.avance, moitie, de: debut + i * large, a: debut + (i + 0.95) * large, ...PEINTURE[c.cle] }));
  });
}
// Où s'écrit « +2 » dans sa case : au milieu si rien ne le cache, sinon là où une voiture, un panneau ou le public le gêne le moins. `boite(s, u)` : la place qu'il prendrait à l'écran, s le long de la case (0 à 1), u en travers ; null si on ne peut pas l'y voir.
const EN_LONG = [0.5, 0.36, 0.64, 0.25, 0.75, 0.16, 0.84]; const EN_TRAVERS = [0, 0.34, -0.34];
function ouEcrire(boite, genes, travers, avant) {
  let mieux = null;
  for (const s of EN_LONG) for (const u of travers) {
    const b = boite(s, u); if (!b) continue; let cout = 0.5 * abs(s - 0.5) + 0.3 * abs(u - travers[0]) - (avant && avant.s === s && avant.u === u ? 0.12 : 0);
    for (const g of genes) { const x = min(b.x + b.l / 2, g.x + g.l / 2) - max(b.x - b.l / 2, g.x - g.l / 2); const y = min(b.y, g.y) - max(b.y - b.h, g.y - g.h); if (x > 0 && y > 0) cout += (x * y) / (b.l * b.h); } if (!mieux || cout < mieux.cout) mieux = { s, u, cout };
  }
  return mieux || avant || { s: 0.5, u: travers[0] };
}

// ---------- Les voitures ----------
// Montre une voiture sous l'angle `cap`, à quelques degrés près : la même vue ressert d'une fois sur l'autre.
const CRAN = 6; const crans = (cap) => (((round(cap / CRAN) * CRAN + 180) % 360) + 360) % 360 - 180;
function tourner(svg, j, cap, metre, nuit) {
  const c = crans(cap); const cle = `${j.voiture}|${j.couleur}|${c}|${metre}|${nuit}`; if (svg.vue === cle) return; svg.vue = cle; const k = metre / 100; const { boite: b, svg: dedans } = autoSVG(j.voiture, j.couleur, [c, PLONGEE], nuit); let phares = '';
  if (nuit) { const f = faisceau(c); const id = `phares-${j.id}`; phares = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f.de[0]}" y1="${f.de[1]}" x2="${f.a[0]}" y2="${f.a[1]}"><stop stop-color="#ffedb0" stop-opacity=".8"/><stop offset="1" stop-color="#ffedb0" stop-opacity="0"/></linearGradient><path d="${f.d}" fill="url(#${id})"/>`; }
  svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.l} ${b.h}`); svg.setAttribute('width', b.l * k); svg.setAttribute('height', b.h * k); svg.style.left = `${b.x * k}px`; svg.style.top = `${b.y * k}px`; svg.innerHTML = phares + dedans;
}
const hautDe = (j) => -peindre(j.voiture, COULEURS_JOUEURS[j.couleur].fond, ROUTE).boite.y / 100; // jusqu'où monte une voiture, en mètres

export function Piste({ sit, cibles, suivi, ciel }) {
  const { s, e, col } = sit; const pay = paysageDe(col); const R = useMemo(() => montagne(col), [col]); const [dim, setDim] = useState(null);
  const cadre = useRef(); const el = useRef({ plans: {}, autos: {}, noms: {}, poteaux: {}, marques: {} }).current; const garder = (ou, cle) => (x) => { if (x) el[ou][cle] = x; else delete el[ou][cle]; }; const uni = (nom) => (x) => { el[nom] = x; };
  // Le cadre : sa taille, et ce que le haut de l'écran en recouvre.
  useLayoutEffect(() => {
    const mesurer = () => { const c = cadre.current; if (!c) return; const [r, q] = [c.getBoundingClientRect(), c.closest('.course')?.querySelector('.profil')?.getBoundingClientRect()]; const haut = q && q.left < r.right - 1 ? max(0, round(q.bottom - r.top)) : 0; const [l, h] = [round(r.width), round(r.height)]; setDim((d) => (d && d.l === l && d.h === h && d.haut === haut ? d : { l, h, haut, m: echelle(l, h - haut) })); };
    mesurer(); const guet = typeof ResizeObserver === 'function' ? new ResizeObserver(mesurer) : null; guet?.observe(cadre.current); addEventListener('resize', mesurer); return () => { guet?.disconnect(); removeEventListener('resize', mesurer); };
  }, []);
  const joueurs = Object.entries(s.joueurs).map(([id, j]) => ({ id, ...j })).filter((j) => e.pilotes?.[j.id] && !j.parti).sort((a, b) => (a.id === M.id) - (b.id === M.id) || a.arrivee - b.arrivee); const peintes = peindreCases(cibles, col);

  // Pendant qu'on réfléchit, le jeu prépare une à une toutes les vues des voitures : elles tournent ensuite sans à-coups, même sur un vieux téléphone.
  const modeles = joueurs.map((j) => `${j.voiture}|${j.couleur}`).join(' ');
  useEffect(() => {
    const vues = (pay.nuit ? [true] : col.nuit ? [false, true] : [false]).flatMap((nuit) => modeles.split(' ').filter(Boolean).flatMap((m) => { const [voiture, couleur] = m.split('|'); return Array.from({ length: 360 / CRAN }, (_, i) => () => autoSVG(voiture, Number(couleur), [crans(i * CRAN), PLONGEE], nuit)); }));
    const horloge = setInterval(() => { const t = performance.now(); while (vues.length && performance.now() - t < 5) vues.shift()(); if (!vues.length) clearInterval(horloge); }, 30); return () => clearInterval(horloge);
  }, [modeles]);

  // ---------- L'animation : elle ne tourne que lorsque quelque chose bouge ----------
  const memoire = useRef({ vues: {}, tailles: {}, montes: {}, marques: {}, cam: { p: null, tourne: 0, leve: 0, nuit: null, force: 0, ciel: null }, doigt: { tourne: 0, leve: 0 } }).current; const etat = useRef(); etat.current = { e, joueurs, suivi, peintes, ciel }; const relancer = useRef(() => {});
  useEffect(() => {
    if (!dim) return undefined; const { l, h, haut, m } = dim; const { vues, cam, doigt } = memoire; el.calques ||= Object.fromEntries(CALQUES.map((x) => [x, calque(el[x])])); const metre = round(m * ALLONGE); const total = 2 * R.fin; const plantes = {}; let im = 0; let avant = 0;
    const ici = (id) => etat.current.e.pilotes[id].pos; const serrer = (pos) => ranger(R, [...etat.current.joueurs].sort((a, b) => a.arrivee - b.arrivee).map((j) => [j.id, pos(j.id)]));
    const recit = e.phase === 'recit' ? e.recit : null; const etapes = recit ? ['de', 'vers', 'fin'].map((k) => serrer((id) => recit[id]?.[k] ?? ici(id))) : null; const repos = serrer(ici); const t0 = performance.now(); Object.assign(doigt, { tourne: 0, leve: 0 });
    const melanger = (a, b, k) => ({ p: a.p + (b.p - a.p) * k, voie: a.voie + (b.voie - a.voie) * k });
    // Où est une voiture à cet instant : { p, voie, agite, roule, fini }.
    const placer = (id, maintenant) => {
      if (recit?.[id] && !calme()) {
        const r = recit[id]; const t = heure() - e.debut; const [a, b, c] = etapes.map((x) => x[id]); const k = lisse((t - DEPART) / ROULE); const z = lisse((t - SURPRISE) / RETOUR); const p = k < 1 ? melanger(a, b, k) : melanger(b, c, z);
        if (r.issue === 'sortie' && t > DEPART) p.agite = min(1, (t - DEPART) / 700); return { ...p, roule: (k > 0 && k < 1 && a.p !== b.p) || (z > 0 && z < 1 && b.p !== c.p), fini: t > SURPRISE + RETOUR + 100 };
      }
      const but = repos[id]; const v = vues[id]; if (!v || calme()) return { ...but, fini: true }; v.depart ||= { p: v.p, voie: v.voie }; const k = lisse((maintenant - t0) / 900); return { ...melanger(v.depart, but, k), fini: k >= 1 };
    };
    const image = (maintenant) => {
      im = 0; if (!cadre.current) return; // l'écran a changé entre deux images
      const dt = min(60, maintenant - (avant || maintenant)); avant = maintenant; let bouge = false; const { joueurs: la, suivi: qui, peintes: cases, ciel: voulu } = etat.current; const t = heure() - e.debut;
      const suivre = (cle, but, tau, assez = 0.002) => { const reste = but - (cam[cle] ?? but); if (cam[cle] == null || calme() || abs(reste) < assez) cam[cle] = but; else { cam[cle] += reste * (1 - exp(-dt / tau)); bouge = true; } return cam[cle]; };

      // Les voitures, sur la route. Le public salue celles qui roulent, puis se calme.
      const passages = [];
      for (const j of la) {
        if (!repos[j.id]) continue; const p = placer(j.id, maintenant); if (!p.fini) bouge = true; const v = (vues[j.id] ||= { elan: 0 }); v.elan = p.roule ? 1 : v.elan < 0.04 || calme() ? 0 : v.elan * exp(-dt / 320); if (v.elan) bouge = true;
        // Une sortie de route : la voiture part de travers et finit dans l'herbe, côté montagne ; contre le mur dans un tunnel, sur la chaussée là où se tient le public.
        let { voie } = p; v.travers = 0;
        if (p.agite) { const n = max(1, Math.ceil(p.p / CASES)); const cle = tronconNumero(col, n).cle; const jusque = cle === 'epingle' || nomDuLieu(col, n) ? 0.35 : cle === 'tunnel' ? 0.6 : 1.3; v.travers = sin(p.agite * 9) * (1 - p.agite) * 30 + p.agite * 24; voie += ((p.p < R.fin ? -jusque : jusque) - voie) * lisse(p.agite); }
        Object.assign(v, { p: p.p, voie, lieu: place(R, p.p, voie) }); if (v.elan) passages.push({ x: v.lieu.x, y: v.lieu.y, f: v.elan });
      }

      // La caméra suit une voiture. Un doigt la fait tourner autour de la montagne ; pendant le « 3, 2, 1 », elle en fait le tour et s'approche.
      const but = vues[qui]?.p ?? cam.p ?? 0; const p = suivre('p', but, 70, 0.003); const intro = e.intro && e.phase === 'choix' && !calme() ? 1 - lisse(t / (e.intro - 150)) : 0; if (intro) bouge = true;
      const V = cadrer(R, { l, h, haut, p, tourne: suivre('tourne', doigt.tourne, 90) - 2.6 * intro, leve: suivre('leve', doigt.leve, 90, 0.02), zoom: 1 - 0.46 * intro }); const pr = projeter(V);
      const nuit = round(suivre('nuit', pay.nuit || deNuit(col, borner(Math.ceil(p / CASES), 1, 2 * R.N)) ? 1 : 0, 380, 0.03) * 12) / 12; if (voulu) cam.ciel = voulu; const force = round(suivre('force', voulu ? 1 : 0, 450, 0.03) * 10) / 10;
      const sale = passages.length > 0; const cle = [V.phi, V.h0, V.m, V.cy, l, nuit, force && cam.ciel, force, cases.map((c) => c.cle + c.de)].join(); let D = memoire.dessin;
      if (sale || memoire.sale || memoire.cle !== cle || memoire.R !== R) {
        D = memoire.dessin = dessiner(R, V, { nuit, ciel: cam.ciel, force, passages, temps: maintenant / 1000, cibles: cases }); Object.assign(memoire, { cle, R, sale }); for (const x of CALQUES) el.calques[x](D[x]);
        PLANS.forEach((q, i) => { const large = q.large * l; const x = (((V.phi * q.vite) % large) + large) % large; const y = haut * 0.55 * (1 - q.suit) + D.bas * q.suit + q.bas - q.haut; if (el.plans[i]) el.plans[i].style.transform = `translate3d(${px(x - large)}px, ${px(y)}px, 0)`; }); el.brume.style.transform = `translate3d(0, ${px(D.bas)}px, 0)`; el.tombee.style.opacity = pay.nuit ? 0 : nuit; el.gris.style.opacity = cam.ciel ? force : 0; if (el.tombe) el.tombe.style.opacity = force;
      }

      // Les voitures, sur l'écran : à l'échelle, dans la pente, devant ou derrière le rocher, ou cachées par la montagne.
      for (const j of la) {
        const v = vues[j.id]; const auto = el.autos[j.id]; if (!v?.lieu || !auto) continue; const c = v.lieu; const q = pr(c.x, c.y, c.h); const cap = capDe(V, c); const F = q[3]; const nom = el.noms[j.id];
        const cachee = q[0] < -40 || q[0] > l + 40 || (F < 0 && !c.haut && [-1.5, 0, 1.5].filter((d) => D.cache(c.x + c.tx * d, c.y + c.ty * d, c.h + 0.7)).length > 1); auto.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) skewY(${round(-Math.atan(c.pente * PENCHE * cos(cap * RAD)) * 1000) / 1000}rad) scale(${round((q[2] / metre) * 1000) / 1000})`;
        auto.style.zIndex = round((c.haut ? 1000 : F >= 0 ? 1100 : 500) + F * 10); auto.classList.toggle('loin', cachee); tourner(auto.firstChild, j, cap + v.travers * (abs(cap) > 90 ? -1 : 1), metre, nuit > 0.5); const y = q[1] - hautDe(j) * q[2] * 0.94; v.nom = cachee ? null : { x: q[0], y, l: j.id === M.id ? 34 : 18, h: 19 }; const [co, si] = [abs(cos(cap * RAD)), abs(sin(cap * RAD))]; const creux = (0.85 * co + 2.05 * si) * COUCHE * q[2]; v.boite = cachee ? null : { x: q[0], y: q[1] + creux, l: (4.1 * co + 1.7 * si) * q[2], h: 2 * creux + 1.1 * q[2] }; if (nom) { nom.style.transform = `translate(${px(q[0])}px, ${px(y)}px)`; nom.classList.toggle('loin', cachee); }
      }
      // Les panneaux tremblent quand une voiture passe. Aucun ne sort de l'écran, et celui qui en gênerait un autre monte au-dessus.
      const ou = Math.ceil(p / CASES); const proches = [-1, 0, 1, 2, 3].map((d) => borne(col, borner(ou + d, 1, 2 * R.N))); const poses = sale ? [] : la.filter((j) => vues[j.id]?.nom).map((j) => vues[j.id].nom); const { tailles, montes } = memoire;
      const plantesDevant = Object.entries(el.poteaux).map(([cle, poteau]) => { const n = Number(cle); const lieu = (plantes[n] ||= planter(R, col, n)); return { n, poteau, ...lieu, q: pr(lieu.x, lieu.y, lieu.h) }; }).sort((a, b) => b.q[3] - a.q[3]);
      for (const { n, poteau, x, y, h: z, q } of plantesDevant) {
        const [mat, plaques] = poteau.children; const court = !proches.includes(n) || (!nomDuLieu(col, n) && carteVisible(e, n) === 'cachee'); const cachee = q[3] < 1 || q[0] < 0 || q[0] > l || q[1] < haut || q[1] - (court ? MAT_COURT : MAT) > h - (haut ? OURLET : 2) || D.cache(x, y, z + 1); poteau.classList.toggle('court', court); poteau.classList.toggle('loin', cachee); if (cachee) { delete montes[n]; continue; }
        const [lp, hp] = (tailles[n + (court ? 'c' : '')] ||= [plaques.offsetWidth, plaques.offsetHeight]); const X = borner(q[0], lp / 2 + 5, l - lp / 2 - 5); const bas = q[1] - (court ? MAT_COURT : MAT); let but = 0;
        for (let k = 0; k < 4; k++) { const g = poses.find((b) => abs(b.x - X) < (b.l + lp) / 2 + 4 && bas - but > b.y - b.h - 4 && bas - but - hp < b.y + 4); if (!g) break; but = bas - g.y + g.h + 5; } poses.push({ x: X, y: bas - but, l: lp, h: hp });
        const m0 = montes[n] ?? but; const monte = (montes[n] = calme() || abs(but - m0) < 0.6 ? but : m0 + (but - m0) * (1 - exp(-dt / 70))); if (monte !== but) bouge = true;
        const f = passe(x, y, passages); poteau.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) rotate(${f ? px(sin(maintenant / 45 + n) * 5 * f) : 0}deg)`; plaques.style.transform = `translate(-50%, 0) translate(${px(X - q[0])}px, ${px(bas - q[1] - monte)}px)`; mat.style.height = `${px(q[1] - bas + monte + 4)}px`;
      }
      // Ce qui est peint sur la route : couché, à l'échelle de l'endroit.
      const genes = cases.length ? [...poses, ...la.map((j) => vues[j.id]?.boite).filter(Boolean), ...D.gens] : [];
      for (const c of cases) {
        const marque = el.marques[c.cle]; if (!marque) continue; const au = (s, u) => { const b = place(R, c.de + (c.a - c.de) * s, u); const q = pr(b.x, b.y, b.h); return { b, q, k: (q[2] / 11) * (c.moitie ? 0.62 : 1) }; };
        const boite = (s, u) => { const { b, q: [x, y, , F], k } = au(s, u); const g = { x, y: y + 8 * k, l: 30 * k, h: 16 * k }; return x < g.l / 2 + 2 || x > l - g.l / 2 - 2 || g.y - g.h < haut || g.y > h - (haut ? OURLET : 2) || (F < 0 && D.cache(b.x, b.y, b.h + 0.2)) ? null : g; };
        const deja = memoire.marques[c.cle]?.de === c.de ? memoire.marques[c.cle] : null; const vise = ouEcrire(boite, genes, c.moitie ? [0.5] : EN_TRAVERS, deja?.vise); const va = deja && !calme() ? 1 - exp(-dt / 80) : 1; const [s, u] = ['s', 'u'].map((x) => (deja || vise)[x] + (vise[x] - (deja || vise)[x]) * va); memoire.marques[c.cle] = { de: c.de, vise, s, u }; if (abs(s - vise.s) + abs(u - vise.u) > 0.01) bouge = true;
        const { b, q, k } = au(s, u); marque.classList.toggle('loin', q[3] < -1 && !b.haut); marque.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) translate(-50%, -50%) scale(${px(k * 100) / 100}, ${px(k * 62) / 100})`;
      }
      if (bouge) im = requestAnimationFrame(image); else for (const v of Object.values(vues)) v.depart = null;
    };
    relancer.current = () => { if (!im) { avant = 0; im = requestAnimationFrame(image); } }; for (const v of Object.values(vues)) v.depart = null; image(performance.now()); relancer.current();
    return () => { cancelAnimationFrame(im); im = -1; };
  }, [R, dim, e.phase, e.tour, e.partie, suivi, joueurs.length]);
  useEffect(() => { memoire.tailles = {}; relancer.current(); }, [cibles.map((c) => c.cle + c.pos + c.avance + c.eteinte).join(), ciel, e.vus, e.partie, col]);

  // Un doigt qui glisse, ou les flèches du clavier : la montagne tourne, la vue monte ou descend.
  const tirer = (dx, dy) => { const { doigt, cam } = memoire; const t = cam.p <= R.fin ? cam.p : 2 * R.fin - cam.p; const la = R.lieu(borner(t, 0, R.fin)).h; doigt.tourne -= dx / (16 * dim.m); doigt.leve = borner(doigt.leve + dy / dim.m, -la, R.H - la); relancer.current(); };
  const prise = useRef(null); const lacher = () => { prise.current = null; }; const poser = (ev) => { prise.current = [ev.clientX, ev.clientY]; try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch { /* sans capture, le doigt compte tant qu'il reste sur la piste */ } }; const glisser = (ev) => { const a = prise.current; if (!a) return; prise.current = [ev.clientX, ev.clientY]; tirer(ev.clientX - a[0], ev.clientY - a[1]); };
  const FLECHES = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] }; const touche = (ev) => { const d = FLECHES[ev.key]; if (d) { ev.preventDefault(); tirer(...d); } };

  const montre = e.phase === 'recit' ? e.recit : null; const boite = dim ? `0 0 ${dim.l * FIN} ${dim.h * FIN}` : undefined; const Calque = (nom) => <svg key={nom} class={`relief ${nom}`} ref={uni(nom)} viewBox={boite} aria-hidden="true" />;
  return (
    <div class="piste" ref={cadre} tabIndex={0} role="group" aria-label="La piste" style={{ background: `linear-gradient(${pay.ciel[0]}, ${pay.ciel[1]} 62%)` }} onPointerDown={poser} onPointerMove={glisser} onPointerUp={lacher} onPointerCancel={lacher} onKeyDown={touche}>
      <Lointains col={col} garder={(i) => garder('plans', i)} /><i class="brume" ref={uni('brume')} style={{ background: `linear-gradient(transparent, ${pay.brume})` }} /><i class="gris" ref={uni('gris')} /><i class="tombee" ref={uni('tombee')} />
      {Calque('arriere')}
      <div class="autos">
        {CALQUES.slice(1).map(Calque)}<Poteaux col={col} e={e} garder={(n) => garder('poteaux', n)} />
        {peintes.map((c) => <b key={c.cle} class={`marque ${c.cle}`} ref={garder('marques', c.cle)}>+{c.avance}</b>)}
        {joueurs.map((j) => <div key={j.id} class={classes('voiture', j.id === M.id && 'moi')} ref={garder('autos', j.id)}><svg class="auto" aria-hidden="true" /></div>)}
      </div>
      <div ref={uni('tombe')}><Ciel sorte={ciel || memoire.cam.ciel} /></div>
      <div class="noms">{joueurs.map((j, i) => {
        // Côte à côte, les allures dévoilées se chevaucheraient : une sur deux monte d'un étage.
        const etage = montre && joueurs.slice(0, i).filter((x) => montre[x.id]?.allure && abs(montre[x.id].de - montre[j.id]?.de) < 2).length % 2 ? 23 : 0; const c = COULEURS_JOUEURS[j.couleur]; const p = e.pilotes[j.id]; const r = montre?.[j.id]; const moi = j.id === M.id;
        return (
          <div key={j.id} class={classes('nomme', moi && 'moi')} ref={garder('noms', j.id)}>
            {r?.allure && <span class={classes('cible', r.allure, 'devoile')} style={{ bottom: `${etage}px`, animationDuration: `${DEPART + 500}ms` }}>{r.allure === 'raccourci' ? RACCOURCI.nom : ALLURES[r.allure].nom}{r.turbo && <Icone nom="turbo" taille={13} />}</span>}
            <span class="nom-auto" style={{ background: moi ? '#17191d' : c.fond, color: moi ? '#fff' : c.encre }}>{moi ? 'Toi' : initiale(j.nom)}{(p.stand || r?.issue === 'stand') && <Icone nom="stand" taille={11} />}</span>
          </div>
        );
      })}</div>
    </div>
  );
}
