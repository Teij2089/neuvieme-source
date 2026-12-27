// L'écran de la piste : la montagne en relief, les voitures qui roulent tout autour, les panneaux au bord de la route, et la caméra qui tourne avec la voiture qu'on suit.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { paysageDe } from '../donnees/paysages.js';
import { ENGINS } from '../donnees/engins.js';
import { ALLURES, CASES, RACCOURCI } from '../donnees/reglages.js';
import { bottesDe, passe } from './bord.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { hasard } from './decor.js';
import { BULLE, animer, bouffees, bulleDuTour, depanner, donut, jeuDeScene, parer, rouesArriere, salete, tirerPancartes } from './effets.js';
import { Icone, autoSVG, calme, classes } from './elements.jsx';
import { montagnes } from './horizon.js';
import { borne, carteVisible, classement, cleT, courseFinie, deNuit, estAttrape, ligne, meteo, montee, nomDuLieu, tronconNumero } from './jeu.js';
import { W, borner, cadrer, capDe, echelle, lisse, montagne, place, projeter, ranger } from './montagne.js';
import { M, heure } from './partie.js';
import { envies } from './progression.js';
import { FIN, dessiner, enneige } from './relief.js';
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
const GOMME = 30000; // ce que tiennent les traces de pneus, en millisecondes
const MAT = 38; const MAT_COURT = 22; // la hauteur du mât sous les plaques, en pixels
const OURLET = 17; // ce que le tableau de bord recouvre du bas de la scène, sur un téléphone debout (style.css)
// Où ils sont plantés : au bord de la route, côté montagne. Dans une épingle, derrière le public.
const planter = (R, col, n) => { const a = R.lieu(2 * n - 1); const foule = tronconNumero(col, n).cle === 'epingle'; const [x, y] = R.enTravers(a, -W - (foule ? 2.6 : 0.5)); return { x, y, h: a.h + (foule ? 1.8 : 0) }; };

// ---------- Où chaque choix mènerait la voiture : la case est peinte aux couleurs de l'allure, avec ce qu'on avance ----------
const PEINTURE = { prudent: { fond: '!#ffffff', cadre: '!#17191d' }, normal: { fond: '!#17191d', cadre: '!#ffffff' }, attaque: { fond: '!#d42a22', cadre: '!#ffffff' }, drift: { fond: '!#6a2bb8', cadre: '!#ffffff' }, raccourci: { fond: '!#dfe2da', cadre: '!#17191d' } }; // « ! » : la nuit ne l'assombrit pas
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
// tenue : ce qu'elle porte en ce moment, { phares, sale, essuie, gyro }. Rend ses repères (voiture.js), pour les flammes.
function tourner(svg, j, cap, metre, nuit, tenue = {}) {
  const c = crans(cap); const phares = nuit || !!tenue.phares; const { sale, essuie, gyro } = tenue; const cle = `${j.voiture}|${j.couleur}|${c}|${metre}|${nuit}|${phares}|${sale ? sale.n + sale.couleur : ''}|${!!essuie}|${gyro || ''}`; if (svg.vue === cle) return svg; svg.vue = cle; const k = metre / 100; const { boite: b, svg: dedans, reperes } = autoSVG(j.voiture, j.couleur, [c, PLONGEE], nuit, phares); let rayons = '';
  if (phares) { const f = faisceau(c); const id = `phares-${j.id}`; rayons = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f.de[0]}" y1="${f.de[1]}" x2="${f.a[0]}" y2="${f.a[1]}"><stop stop-color="#ffedb0" stop-opacity=".8"/><stop offset="1" stop-color="#ffedb0" stop-opacity="0"/></linearGradient><path d="${f.d}" fill="url(#${id})"/>`; }
  svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.l} ${b.h}`); svg.setAttribute('width', b.l * k); svg.setAttribute('height', b.h * k); svg.style.left = `${b.x * k}px`; svg.style.top = `${b.y * k}px`; svg.innerHTML = `<g></g>${rayons}${dedans}${parer(reperes, { sale, essuie, gyro, calme: calme() })}<g></g>`; svg.reperes = reperes; svg.arriere = c > 0 && c < 180; svg.feux = ['', '']; return svg;
}
// Les flammes et les traits de vitesse, dessous et dessus : on n'y touche que s'ils ont changé.
function enflammer(svg, jeu, ms) { const { dessous, dessus } = jeu.feu || jeu.pets || jeu.souffle ? animer(svg.reperes, svg.arriere, jeu, ms) : { dessous: '', dessus: '' }; for (const [i, x, g] of [[0, dessous, svg.firstChild], [1, dessus, svg.lastChild]]) if (svg.feux[i] !== x) { svg.feux[i] = x; g.innerHTML = x; } }
const hautDe = (j) => -peindre(j.voiture, COULEURS_JOUEURS[j.couleur].fond, ROUTE).boite.y / 100; // jusqu'où monte une voiture, en mètres

export function Piste({ sit, cibles, suivi, ciel }) {
  const { s, e, col } = sit; const pay = paysageDe(col); const R = useMemo(() => montagne(col), [col]); const [dim, setDim] = useState(null);
  const cadre = useRef(); const el = useRef({ plans: {}, autos: {}, noms: {}, poteaux: {}, marques: {}, engins: {}, pancartes: {} }).current; const garder = (ou, cle) => (x) => { if (x) el[ou][cle] = x; else delete el[ou][cle]; }; const uni = (nom) => (x) => { el[nom] = x; };
  // Le cadre : sa taille, et ce que le haut de l'écran en recouvre.
  useLayoutEffect(() => {
    const mesurer = () => { const c = cadre.current; if (!c) return; const [r, q] = [c.getBoundingClientRect(), c.closest('.course')?.querySelector('.profil')?.getBoundingClientRect()]; const haut = q && q.left < r.right - 1 ? max(0, round(q.bottom - r.top)) : 0; const [l, h] = [round(r.width), round(r.height)]; setDim((d) => (d && d.l === l && d.h === h && d.haut === haut ? d : { l, h, haut, m: echelle(l, h - haut) })); };
    mesurer(); const guet = typeof ResizeObserver === 'function' ? new ResizeObserver(mesurer) : null; guet?.observe(cadre.current); addEventListener('resize', mesurer); return () => { guet?.disconnect(); removeEventListener('resize', mesurer); };
  }, []);
  const joueurs = Object.entries(s.joueurs).map(([id, j]) => ({ id, ...j })).filter((j) => e.pilotes?.[j.id] && !j.parti).sort((a, b) => (a.id === M.id) - (b.id === M.id) || a.arrivee - b.arrivee); const peintes = peindreCases(cibles, col);

  const pancartes = useMemo(() => tirerPancartes(col, `${s.cree}${e.partie}`), [col, s.cree, e.partie]);
  // Les engins qui peuvent se montrer : un camion par carte « Camion » connue, une dépanneuse par sortie de route.
  const bornes = Array.from({ length: montee(col) }, (_, i) => i + 1); const quiArrive = e.phase === 'recit' ? e.recit || {} : {};
  const engins = [...bornes.filter((n) => carteVisible(e, n)?.id === 'camion').map((n) => ({ cle: `camion-${n}`, sorte: 'camion', n })), ...joueurs.filter((j) => quiArrive[j.id]?.issue === 'sortie').map((j) => ({ cle: `depanneuse-${j.id}`, sorte: 'depanneuse', pour: j.id }))];

  // Pendant qu'on réfléchit, le jeu prépare une à une toutes les vues des voitures : elles tournent ensuite sans à-coups, même sur un vieux téléphone.
  const modeles = joueurs.map((j) => `${j.voiture}|${j.couleur}`).join(' ');
  useEffect(() => {
    const vues = (pay.nuit ? [[true, true]] : [[false, false], ...(col.trace.includes('T') ? [[false, true]] : []), ...(col.nuit ? [[true, true]] : [])]).flatMap(([nuit, phares]) => modeles.split(' ').filter(Boolean).flatMap((m) => { const [voiture, couleur] = m.split('|'); return Array.from({ length: 360 / CRAN }, (_, i) => () => autoSVG(voiture, Number(couleur), [crans(i * CRAN), PLONGEE], nuit, phares)); }));
    const horloge = setInterval(() => { const t = performance.now(); while (vues.length && performance.now() - t < 5) vues.shift()(); if (!vues.length) clearInterval(horloge); }, 30); return () => clearInterval(horloge);
  }, [modeles]);

  // ---------- L'animation : elle ne tourne que lorsque quelque chose bouge ----------
  const memoire = useRef({ vues: {}, tailles: {}, montes: {}, marques: {}, traces: [], bottes: new Map(), secoues: new Set(), eclairs: {}, bouffees: bouffees(), version: 0, zoom: 0, cam: { p: null, tourne: 0, leve: 0, nuit: null, force: 0, ciel: null }, doigt: { tourne: 0, leve: 0 } }).current; const etat = useRef(); etat.current = { e, joueurs, suivi, peintes, ciel, engins }; const relancer = useRef(() => {});
  // À chaque course, la route est propre, les bottes de paille sont à leur place et les sapins ont retrouvé leur neige.
  useEffect(() => { Object.assign(memoire, { traces: [], bottes: new Map(), secoues: new Set(), eclairs: {}, version: memoire.version + 1 }); memoire.bouffees.vider(); }, [e.partie, col]);
  // Un choix d'Attaque ou de Drift : la vue s'approche un instant de la voiture. En solo, le récit part aussitôt ; à plusieurs, dès qu'on a validé.
  const lance = cibles.find((c) => c.choisie)?.cle || (s.solo && e.phase === 'recit' ? e.recit?.[M.id]?.allure : null);
  useEffect(() => { if ((lance === 'attaque' || lance === 'drift') && !calme()) { memoire.zoom = performance.now(); relancer.current(); } }, [lance, e.tour, e.partie]);
  useEffect(() => {
    if (!dim) return undefined; const { l, h, haut, m } = dim; const { vues, cam, doigt } = memoire; el.calques ||= Object.fromEntries(CALQUES.map((x) => [x, calque(el[x])])); el.voile ||= calque(el.fumee); const metre = round(m * ALLONGE); const total = 2 * R.fin; const plantes = {}; let im = 0; let avant = 0;
    const ici = (id) => etat.current.e.pilotes[id].pos; const serrer = (pos) => ranger(R, [...etat.current.joueurs].sort((a, b) => a.arrivee - b.arrivee).map((j) => [j.id, pos(j.id)]));
    const recit = e.phase === 'recit' ? e.recit : null; const etapes = recit ? ['de', 'vers', 'fin'].map((k) => serrer((id) => recit[id]?.[k] ?? ici(id))) : null; const repos = serrer(ici); const t0 = performance.now(); Object.assign(doigt, { tourne: 0, leve: 0 });
    const radars = bornes.filter((n) => carteVisible(e, n)?.id === 'radar').map((n) => { const a = R.lieu(2 * n - 1.5); const [x, y] = R.enTravers(a, -W - 0.6); return { n, x, y, h: a.h }; }); const pal = paysageDe(col); const sapins = [...R.arbres.entries()]; const bottes = bottesDe(R); const recuit = recit && !calme() ? recit : null;
    const vainqueurs = recuit && courseFinie(s) ? classement(s).filter((j) => j.gagne && (j.id === e.police || j.pos >= ligne(col))).map((j) => j.id) : []; const bulle = recuit && envies().bulles ? bulleDuTour(e, M.id) : null; const tremble = recuit && envies().vibration && recuit[M.id]?.allure === 'attaque' && recuit[M.id].imprevu === 'gravier' && !recuit[M.id].evite;
    const melanger = (a, b, k) => ({ p: a.p + (b.p - a.p) * k, voie: a.voie + (b.voie - a.voie) * k });
    // Où est une voiture à cet instant : { p, voie, agite, roule, fini }.
    const placer = (id, maintenant) => {
      if (recit?.[id] && !calme()) {
        const r = recit[id]; const t = heure() - e.debut; const [a, b, c] = etapes.map((x) => x[id]); const k = lisse((t - DEPART) / ROULE); const z = lisse((t - SURPRISE) / RETOUR); const p = k < 1 ? melanger(a, b, k) : melanger(b, c, z);
        if (r.issue === 'sortie' && t > DEPART) p.agite = depanner(t - DEPART).dehors; return { ...p, roule: (k > 0 && k < 1 && a.p !== b.p) || (z > 0 && z < 1 && b.p !== c.p), fini: t > SURPRISE + RETOUR + 100, jeu: jeuDeScene(e, col, id, r, (t - DEPART) / ROULE, t - DEPART - ROULE) };
      }
      const but = repos[id]; const v = vues[id]; if (!v || calme()) return { ...but, fini: true }; v.depart ||= { p: v.p, voie: v.voie }; const k = lisse((maintenant - t0) / 900); return { ...melanger(v.depart, but, k), fini: k >= 1 };
    };
    const image = (maintenant) => {
      im = 0; if (!cadre.current) return; // l'écran a changé entre deux images
      const dt = min(60, maintenant - (avant || maintenant)); avant = maintenant; let bouge = false; const { joueurs: la, suivi, peintes: cases, ciel: voulu, engins: lesEngins } = etat.current; const t = heure() - e.debut; const fete = vainqueurs.length ? donut(e, t) : 0; const qui = fete ? (vainqueurs.includes(M.id) ? M.id : vainqueurs[0]) : suivi; const feux = []; const { bouffees: nuages } = memoire; const pluie = etat.current.ciel; if (recuit && t < e.duree) bouge = true;
      const suivre = (cle, but, tau, assez = 0.002) => { const reste = but - (cam[cle] ?? but); if (cam[cle] == null || calme() || abs(reste) < assez) cam[cle] = but; else { cam[cle] += reste * (1 - exp(-dt / tau)); bouge = true; } return cam[cle]; };

      // Les voitures, sur la route. Le public salue celles qui roulent, puis se calme.
      const passages = [];
      for (const j of la) {
        if (!repos[j.id]) continue; const p = placer(j.id, maintenant); if (!p.fini) bouge = true; const v = (vues[j.id] ||= { elan: 0 }); v.elan = p.roule ? 1 : v.elan < 0.04 || calme() ? 0 : v.elan * exp(-dt / 320); if (v.elan) bouge = true;
        // Une sortie de route : la voiture part de travers et finit dans l'herbe, côté montagne ; contre le mur dans un tunnel, sur la chaussée là où se tient le public.
        let { voie } = p; v.travers = 0;
        if (p.agite) { const n = max(1, Math.ceil(p.p / CASES)); const cle = tronconNumero(col, n).cle; const jusque = cle === 'epingle' || nomDuLieu(col, n) ? 0.35 : cle === 'tunnel' ? 0.6 : 1.3; v.travers = sin(p.agite * 9) * (1 - p.agite) * 30 + p.agite * 24; voie += ((p.p < R.fin ? -jusque : jusque) - voie) * lisse(p.agite); }
        if (p.agite && recuit) { const z = p.agite; if (t - DEPART < 700 && v.lieu && maintenant - (v.souffle || 0) > 40) { v.souffle = maintenant; nuages.jeter('fumee', v.lieu.x, v.lieu.y, v.lieu.h, maintenant, 0.6); } if (z < 1 && t - DEPART > 900) v.travers = z * 24; }
        // Le Drift : la voiture glisse de travers et s'écarte vers le ravin.
        const jeu = (v.jeu = p.jeu || {}); if (jeu.derive && !p.agite) { v.travers = -34 * jeu.derive; voie += (p.p < R.fin ? 0.42 : -0.3) * jeu.derive; } const avantP = v.p; Object.assign(v, { p: p.p, voie, lieu: place(R, p.p, voie) });
        // Le vainqueur, avant le podium : deux tours sur lui-même, dans un nuage de fumée.
        const danse = fete > 0 && fete < 1 && vainqueurs.includes(j.id); if (danse) v.travers = 720 * lisse(fete); const c = v.lieu; const souterrain = tronconNumero(col, max(1, Math.ceil(p.p / CASES))).cle === 'tunnel'; v.phares = souterrain && p.p > 0;
        const cache = memoire.dessin && v.nom === null; const roues = (jeu.derive > 0.15 || jeu.patine || danse) && !calme() ? rouesArriere(c, v.travers) : null;
        if (roues) { // de la gomme sur la route, de la fumée au-dessus
          v.trait ||= roues.map((q) => { const l = { l: [q], ne: maintenant }; memoire.traces.push(l); return l; }); v.trait.forEach((l, i) => { const d = l.l[l.l.length - 1]; if (Math.hypot(d[0] - roues[i][0], d[1] - roues[i][1]) > 0.35) { l.l.push(roues[i]); l.ne = maintenant; } });
          if (!cache && maintenant - (v.souffle || 0) > 45) { v.souffle = maintenant; for (const q of roues) nuages.jeter('fumee', ...q, maintenant, 0.25); }
        } else v.trait = null;
        if (jeu.freins && !cache && maintenant - (v.souffle || 0) > 110) { v.souffle = maintenant; for (const q of rouesArriere(c)) nuages.jeter('freins', q[0], q[1], q[2] + 0.2, maintenant, 0.12); }
        if (jeu.feu && souterrain) feux.push({ x: c.x, y: c.y, f: jeu.feu, c: autoSVG(j.voiture, j.couleur, ROUTE).reperes.courant ? '90,190,255' : '255,140,48' });
        if (v.elan && !calme()) {
          for (const b of bottes) if (!memoire.bottes.has(b.cle) && Math.hypot(b.x - c.x, b.y - c.y) < 1.05 && abs(b.h - c.h) < 1) { memoire.bottes.set(b.cle, maintenant); for (let i = 0; i < 7; i++) nuages.jeter('paille', b.x, b.y, b.h + 0.5, maintenant, 0.7); }
          if (jeu.feu) for (const [n, a] of sapins) if (!memoire.secoues.has(n) && abs(a.x - c.x) < 4.6 && abs(a.y - c.y) < 4.6 && abs(a.h - c.h) < 3 && enneige(R, a, pluie === 'neige' ? 1 : 0)) { memoire.secoues.add(n); for (let i = 0; i < 8; i++) nuages.jeter('neige', a.x, a.y, a.h + a.haut * (0.4 + Math.random() * 0.5), maintenant, 0.5); }
          // Le radar : son flash part quand une Attaque lui passe devant.
          if (recuit?.[j.id]?.allure === 'attaque' && avantP != null) for (const r of radars) for (const q of [2 * r.n - 1.5, total - 2 * r.n + 1.5]) if (avantP < q && p.p >= q) memoire.eclairs[r.n] = maintenant;
        }
        if (v.elan) passages.push({ x: c.x, y: c.y, f: v.elan, derive: jeu.derive > 0.1 });
      }

      // La caméra suit une voiture. Un doigt la fait tourner autour de la montagne ; pendant le « 3, 2, 1 », elle en fait le tour et s'approche.
      const but = vues[qui]?.p ?? cam.p ?? 0; const p = suivre('p', but, fete && qui !== suivi ? 240 : 70, 0.003); const intro = e.intro && e.phase === 'choix' && !calme() ? 1 - lisse(t / (e.intro - 150)) : 0; if (intro) bouge = true;
      const z0 = (maintenant - memoire.zoom) / 1000; const gros = z0 > 0 && z0 < 1 ? 0.3 * sin(Math.PI * lisse(z0)) : 0; if (gros) bouge = true;
      const V = cadrer(R, { l, h, haut, p, tourne: suivre('tourne', doigt.tourne, 90) - 2.6 * intro, leve: suivre('leve', doigt.leve, 90, 0.02), zoom: (1 - 0.46 * intro) * (1 + gros) }); if (gros && vues[qui]?.lieu) { const c = vues[qui].lieu; const [x, y] = projeter(V)(c.x, c.y, c.h); const milieu = [l / 2, haut + (h - haut) * 0.55]; V.cx += (milieu[0] - x) * gros * 1.6; V.cy += (milieu[1] - y) * gros * 1.6; } const pr = projeter(V);
      const nuit = round(suivre('nuit', pay.nuit || deNuit(col, borner(Math.ceil(p / CASES), 1, 2 * R.N)) ? 1 : 0, 380, 0.03) * 12) / 12; if (voulu) cam.ciel = voulu; const force = round(suivre('force', voulu ? 1 : 0, 450, 0.03) * 10) / 10;
      // Ce que les effets ont laissé dans le décor. Les traces de gomme pâlissent en une demi-minute, de cran en cran.
      memoire.traces = memoire.traces.filter((q) => maintenant - q.ne < GOMME); const traces = memoire.traces.filter((q) => q.l.length > 1).map((q) => ({ l: q.l, k: 4 - Math.floor((4 * (maintenant - q.ne)) / GOMME) }));
      const envol = new Map([...memoire.bottes].map(([k, ne]) => [k, min(1, (maintenant - ne) / 1300)])); let vif = [...envol.values()].some((z) => z < 1); if (recuit) for (const r of radars) if (t > SURPRISE - 150 && t < SURPRISE + 250 && Object.values(recuit).some((x) => x.imprevu === 'radar' && !x.evite && borne(col, Math.ceil(x.vers / CASES)) === r.n)) memoire.eclairs[r.n] ||= maintenant;
      const flashs = radars.map((r) => ({ ...r, eclair: memoire.eclairs[r.n] ? max(0, 1 - (maintenant - memoire.eclairs[r.n]) / 420) : 0 })); if (flashs.some((r) => r.eclair > 0)) vif = true; if (vif) bouge = true;
      const sale = passages.length > 0 || vif; const cle = [V.phi, V.h0, V.m, V.cx, V.cy, memoire.version, memoire.secoues.size, radars.length, traces.map((q) => q.k + q.l.length), l, nuit, force && cam.ciel, force, cases.map((c) => c.cle + c.de)].join(); let D = memoire.dessin;
      if (sale || memoire.sale || memoire.cle !== cle || memoire.R !== R) {
        D = memoire.dessin = dessiner(R, V, { nuit, ciel: cam.ciel, force, passages, temps: maintenant / 1000, cibles: cases, plus: { traces, feux, bottes: envol, secoues: memoire.secoues, radars: flashs } }); Object.assign(memoire, { cle, R, sale }); for (const x of CALQUES) el.calques[x](D[x]);
        PLANS.forEach((q, i) => { const large = q.large * l; const x = (((V.phi * q.vite) % large) + large) % large; const y = haut * 0.55 * (1 - q.suit) + D.bas * q.suit + q.bas - q.haut; if (el.plans[i]) el.plans[i].style.transform = `translate3d(${px(x - large)}px, ${px(y)}px, 0)`; }); el.brume.style.transform = `translate3d(0, ${px(D.bas)}px, 0)`; el.tombee.style.opacity = pay.nuit ? 0 : nuit; el.gris.style.opacity = cam.ciel ? force : 0; if (el.tombe) el.tombe.style.opacity = force;
      }

      // Les voitures, sur l'écran : à l'échelle, dans la pente, devant ou derrière le rocher, ou cachées par la montagne.
      for (const j of la) {
        const v = vues[j.id]; const auto = el.autos[j.id]; if (!v?.lieu || !auto) continue; const c = v.lieu; const q = pr(c.x, c.y, c.h); const cap = capDe(V, c); const F = q[3]; const nom = el.noms[j.id];
        const cachee = q[0] < -40 || q[0] > l + 40 || (F < 0 && !c.haut && [-1.5, 0, 1.5].filter((d) => D.cache(c.x + c.tx * d, c.y + c.ty * d, c.h + 0.7)).length > 1); auto.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) skewY(${round(-Math.atan(c.pente * PENCHE * cos(cap * RAD)) * 1000) / 1000}rad) scale(${round((q[2] / metre) * 1000) / 1000})`;
        auto.style.zIndex = round((c.haut ? 1000 : F >= 0 ? 1100 : 500) + F * 10); auto.classList.toggle('loin', cachee); const sombre = nuit > 0.5; const svg = tourner(auto.firstChild, j, cap + v.travers * (abs(cap) > 90 ? -1 : 1), metre, sombre, { phares: v.phares, sale: salete(e, col, pal, v.p), essuie: pluie === 'pluie', gyro: j.id === e.police ? 'police' : null }); auto.classList.toggle('attrape', estAttrape(e, j.id) && !recit); enflammer(svg, { ...v.jeu, sombre: sombre || v.phares }, maintenant); const y = q[1] - hautDe(j) * q[2] * 0.94; v.nom = cachee ? null : { x: q[0], y, l: j.id === M.id ? 34 : 18, h: 19 }; const [co, si] = [abs(cos(cap * RAD)), abs(sin(cap * RAD))]; const creux = (0.85 * co + 2.05 * si) * COUCHE * q[2]; v.boite = cachee ? null : { x: q[0], y: q[1] + creux, l: (4.1 * co + 1.7 * si) * q[2], h: 2 * creux + 1.1 * q[2] }; if (nom) { nom.style.transform = `translate(${px(q[0])}px, ${px(y)}px)`; nom.classList.toggle('loin', cachee); }
      }
      // Le camion d'en face et la dépanneuse.
      for (const g of lesEngins) {
        const auto = el.engins[g.cle]; if (!auto) continue; let lieu = null; let voile = 1; let retourne = false;
        if (g.sorte === 'depanneuse') { const v = vues[g.pour]; const d = depanner(t - DEPART); if (v && recuit && d.visible) lieu = place(R, max(-6, v.p + d.devant / R.L0), 0.5); }
        else {
          // Au repos, il attend son tour au bord de la route ; quand il tombe sur une voiture, il lui arrive en face et pile devant elle.
          const x = recuit && Object.entries(recuit).find(([, r]) => r.imprevu === 'camion' && !r.evite && borne(col, Math.ceil(r.vers / CASES)) === g.n)?.[1]; retourne = true;
          if (x && t > SURPRISE - 1100) { const but = etapes[1]; const id = Object.keys(recuit).find((k) => recuit[k] === x); lieu = place(R, but[id].p + (16 - 9.2 * lisse((t - SURPRISE + 1100) / 1000)) / R.L0, 0.5); }
          else { lieu = place(R, 2 * g.n - 1, -0.62); if (la.some((j) => vues[j.id]?.lieu && Math.hypot(vues[j.id].lieu.x - lieu.x, vues[j.id].lieu.y - lieu.y) < 6 && abs(vues[j.id].lieu.h - lieu.h) < 2)) voile = 0; }
        }
        if (!lieu) { auto.classList.add('loin'); continue; } const q = pr(lieu.x, lieu.y, lieu.h); const face = retourne ? { ...lieu, tx: -lieu.tx, ty: -lieu.ty, pente: -lieu.pente } : lieu; const cap = capDe(V, face);
        const cachee = !voile || q[0] < -60 || q[0] > l + 60 || (q[3] < 0 && !lieu.haut && D.cache(lieu.x, lieu.y, lieu.h + 1)); auto.classList.toggle('loin', cachee); if (cachee) continue;
        auto.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) skewY(${round(-Math.atan(face.pente * PENCHE * cos(cap * RAD)) * 1000) / 1000}rad) scale(${round((q[2] / metre) * (g.sorte === 'camion' ? 0.82 : 0.9) * 1000) / 1000})`; auto.style.zIndex = round((lieu.haut ? 1000 : q[3] >= 0 ? 1100 : 500) + q[3] * 10);
        tourner(auto.firstChild, { id: g.cle, voiture: g.sorte, couleur: ENGINS[g.sorte].peinture }, cap, metre, nuit > 0.5, { gyro: ENGINS[g.sorte].gyro ? 'orange' : null });
      }
      // La fumée, par-dessus tout ce qui roule.
      if (nuages.vives() || memoire.fumait) { memoire.fumait = nuages.vives(); el.voile(nuages.tracer(pr, maintenant, nuit > 0.5)); if (memoire.fumait) bouge = true; }
      // Une bulle, au-dessus de la voiture ; et la vue qui tremble à peine, sur le gravier.
      if (el.bulle) { const n = bulle && vues[bulle.id]?.nom; const u = t - DEPART - 180; const visible = !!n && u > 0 && u < BULLE; if (visible) { el.bulle.textContent = bulle.texte; el.bulle.style.transform = `translate(${px(borner(n.x + 34, 45, l - 45))}px, ${px(max(haut + 30, n.y - 26))}px) translate(-50%, -100%) rotate(-7deg) scale(${px(0.6 + 0.4 * min(1, u / 120))})`; } el.bulle.style.opacity = visible ? min(1, (BULLE - u) / 250) : 0; }
      cadre.current.classList.toggle('tremble', !!tremble && t > DEPART + ROULE - 450 && t < DEPART + ROULE + 350);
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
      // Les pancartes du public : seulement tout près, et s'il y a la place.
      for (const [cle, x] of Object.entries(el.pancartes)) {
        const n = Number(cle); const a = (plantes[`p${n}`] ||= (() => { const q = R.lieu(2 * n - 0.45); const [x2, y2] = R.enTravers(q, -W - 1.1); return { x: x2, y: y2, h: q.h + 0.4 }; })()); const q = pr(a.x, a.y, a.h); const [lx, hx] = (tailles[`p${n}`] ||= [x.firstChild.offsetWidth, x.firstChild.offsetHeight]); const b = { x: q[0], y: q[1] - 12, l: lx, h: hx };
        const libre = proches.includes(n) && q[3] > 0 && b.x > lx / 2 + 3 && b.x < l - lx / 2 - 3 && b.y - hx > haut && q[1] < h - (haut ? OURLET : 2) && !D.cache(a.x, a.y, a.h + 1) && ![...poses, ...la.map((j) => vues[j.id]?.boite).filter(Boolean)].some((g) => abs(g.x - b.x) < (g.l + lx) / 2 + 3 && b.y > g.y - g.h - 3 && b.y - hx < g.y + 3);
        x.classList.toggle('loin', !libre); if (!libre) continue; poses.push(b); const joie = passe(a.x, a.y, passages); x.style.transform = `translate(${px(q[0])}px, ${px(q[1] - 5 * joie * abs(sin(maintenant / 130 + n)))}px) rotate(${px(-3 + (n % 3) * 3 + 4 * joie * sin(maintenant / 160 + n))}deg)`;
      }
      // Ce qui est peint sur la route : couché, à l'échelle de l'endroit.
      const genes = cases.length ? [...poses, ...la.map((j) => vues[j.id]?.boite).filter(Boolean), ...D.gens] : [];
      for (const c of cases) {
        const marque = el.marques[c.cle]; if (!marque) continue; const au = (s, u) => { const b = place(R, c.de + (c.a - c.de) * s, u); const q = pr(b.x, b.y, b.h); return { b, q, k: (q[2] / 11) * (c.moitie ? 0.62 : 1) }; };
        const boite = (s, u) => { const { b, q: [x, y, , F], k } = au(s, u); const g = { x, y: y + 8 * k, l: 30 * k, h: 16 * k }; return x < g.l / 2 + 2 || x > l - g.l / 2 - 2 || g.y - g.h < haut || g.y > h - (haut ? OURLET : 2) || (F < 0 && D.cache(b.x, b.y, b.h + 0.2)) ? null : g; };
        const deja = memoire.marques[c.cle]?.de === c.de ? memoire.marques[c.cle] : null; const vise = ouEcrire(boite, genes, c.moitie ? [0.5] : EN_TRAVERS, deja?.vise); const va = deja && !calme() ? 1 - exp(-dt / 80) : 1; const [s, u] = ['s', 'u'].map((x) => (deja || vise)[x] + (vise[x] - (deja || vise)[x]) * va); memoire.marques[c.cle] = { de: c.de, vise, s, u }; if (abs(s - vise.s) + abs(u - vise.u) > 0.01) bouge = true;
        const { b, q, k } = au(s, u); marque.classList.toggle('loin', q[3] < -1 && !b.haut); marque.style.transform = `translate(${px(q[0])}px, ${px(q[1])}px) translate(-50%, -50%) scale(${px(k * 100) / 100}, ${px(k * 62) / 100})`;
      }
      clearTimeout(memoire.reveil); if (bouge) im = requestAnimationFrame(image); else { for (const v of Object.values(vues)) v.depart = null; if (memoire.traces.length) memoire.reveil = setTimeout(() => relancer.current(), GOMME / 5); } // les traces pâlissent même quand rien ne bouge
    };
    relancer.current = () => { if (!im) { avant = 0; im = requestAnimationFrame(image); } }; for (const v of Object.values(vues)) v.depart = null; image(performance.now()); relancer.current();
    return () => { cancelAnimationFrame(im); clearTimeout(memoire.reveil); im = -1; };
  }, [R, dim, e.phase, e.tour, e.partie, e.debut, suivi, joueurs.length]);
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
        {Object.entries(pancartes).map(([n, texte]) => <div key={`${e.partie}-${n}`} class="pancarte loin" aria-hidden="true" ref={garder('pancartes', n)}><b>{texte}</b></div>)}
        {engins.map((g) => <div key={g.cle} class={`voiture engin-route ${g.sorte} loin`} ref={garder('engins', g.cle)}><svg class="auto" aria-hidden="true" /></div>)}
        {joueurs.map((j) => <div key={j.id} class={classes('voiture', j.id === M.id && 'moi')} ref={garder('autos', j.id)}><svg class="auto" aria-hidden="true" /></div>)}
        {Calque('fumee')}
      </div>
      <div ref={uni('tombe')}><Ciel sorte={ciel || memoire.cam.ciel} /></div>
      <b class="bulle" aria-hidden="true" ref={uni('bulle')} />
      <div class="noms">{joueurs.map((j, i) => {
        // Côte à côte, les allures dévoilées se chevaucheraient : une sur deux monte d'un étage.
        const etage = montre && joueurs.slice(0, i).filter((x) => montre[x.id]?.allure && abs(montre[x.id].de - montre[j.id]?.de) < 2).length % 2 ? 23 : 0; const c = COULEURS_JOUEURS[j.couleur]; const p = e.pilotes[j.id]; const r = montre?.[j.id]; const moi = j.id === M.id;
        return (
          <div key={j.id} class={classes('nomme', moi && 'moi')} ref={garder('noms', j.id)}>
            {r?.allure && <span class={classes('cible', r.allure, 'devoile')} style={{ bottom: `${etage}px`, animationDuration: `${DEPART + 500}ms` }}>{r.allure === 'raccourci' ? RACCOURCI.nom : ALLURES[r.allure].nom}{r.turbo && <Icone nom="turbo" taille={13} />}</span>}
            <span class={classes('nom-auto', j.id === e.police && 'gendarme')} style={{ background: moi ? '#17191d' : c.fond, color: moi ? '#fff' : c.encre }}>{moi ? 'Toi' : initiale(j.nom)}{j.id === e.police && <Icone nom="gyro" taille={12} />}{(p.stand || r?.issue === 'stand') && <Icone nom="stand" taille={11} />}</span>
          </div>
        );
      })}</div>
    </div>
  );
}
