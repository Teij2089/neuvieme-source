// L'écran de la piste : le col en relief, les panneaux, les voitures qui avancent et tournent, et la caméra qui suit.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { paysageDe } from '../donnees/paysages.js';
import { ALLURES, CASES, RACCOURCI } from '../donnees/reglages.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { Icone, autoSVG, calme, classes } from './elements.jsx';
import { ICONES } from './icones.js';
import { carteVisible, cleT, deNuit, numero, tronconNumero } from './jeu.js';
import { M, heure } from './partie.js';
import { ONDULE, echelle, geometrie, ranger } from './piste.js';
import { terrain } from './terrain.js';
import { initiale } from './textes.js';
import { enSVG } from './trace.js';
import { PLONGEE, ROUTE, faisceau, peindre } from './voiture.js';

// Le récit d'un tour, en millisecondes : on lit les choix, les voitures roulent, puis les surprises agissent.
export const DEPART = 900; export const ROULE = 1500; export const SURPRISE = DEPART + ROULE + 500; const RETOUR = 800;
const doux = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x)); const RAD = Math.PI / 180; const SOL = 14; // ce que le tableau de bord recouvre, en bas de la piste

// ---------- Le col : il ne change pas pendant la course ----------
function Relief({ g, col, vue }) {
  return useMemo(() => {
    const { fond, lumieres, nuit } = vue; const noir = paysageDe(col).nuit ? 0.34 : 0.66; const bord = nuit && Math.min(0.3, 46 / (nuit.bas - nuit.haut)); const taille = Math.min(17, g.mur * 0.8); const rangs = Array.from({ length: g.N + 1 }, (_, i) => i);
    // Le nom de chaque tronçon, peint sur le mur qui porte sa route. Tous commencent au même endroit : on les lit en colonne.
    const debut = g.largeur / 2 - taille * 2.9; const u = (n, x) => ((g.sens(n) > 0 ? x : g.largeur - x) - g.bord - g.x0 - g.W * Math.sin(g.cap * RAD)) / g.L; const bas = (q) => [q.x, q.y + g.mur * 0.52 + taille * 0.35];
    const nom = (n) => {
      const t = n ? tronconNumero(col, n) : { cle: 'droite', nom: 'Départ' }; const k = taille / 21; const [x, y] = bas(g.surRangee(n, u(n, debut + 12 * k), -1)); const l = Array.from({ length: 13 }, (_, i) => bas(g.surRangee(n, u(n, debut + 27 * k + i * taille * 0.5), -1))); const pente = Math.atan((l[12][1] - l[0][1]) / (l[12][0] - l[0][0])) / RAD;
      return <g key={n} class={classes('mur', deNuit(col, n || 1) && 'sombre')}><path class="trait-mur" transform={`translate(${debut} ${y - 20 * k}) scale(${k})`} d={ICONES[t.cle].d} />
        {ONDULE[t.cle] ? <><path id={`mur-${n}`} fill="none" d={`M${l.map((q) => q.join(' ')).join('L')}`} /><text font-size={taille}><textPath href={`#mur-${n}`}>{t.nom}</textPath></text></> : <text font-size={taille} transform={`translate(${l[0].join(' ')}) skewY(${pente})`}>{t.nom}</text>}</g>;
    };
    return (
      <svg class="relief" width={g.largeur} height={g.hauteur} viewBox={`0 0 ${g.largeur} ${g.hauteur}`} aria-hidden="true">
        <g dangerouslySetInnerHTML={{ __html: enSVG(fond) }} />
        {nuit && <><defs><linearGradient id="nuit" x2="0" y2="1">{[[0, nuit.haut ? 0 : 1], [bord, 1], [1 - bord, 1], [1, nuit.bas < g.hauteur ? 0 : 1]].map(([o, a]) => <stop key={o} offset={o} stop-color="#0c1334" stop-opacity={a * noir} />)}</linearGradient></defs><rect class="nuit" x="0" y={nuit.haut} width={g.largeur} height={nuit.bas - nuit.haut} fill="url(#nuit)" /></>}
        <g dangerouslySetInnerHTML={{ __html: enSVG(lumieres) }} />{rangs.map(nom)}
      </svg>
    );
  }, [g, col, vue]);
}
// Ce qui passe devant les voitures : l'entrée des tunnels.
const Devant = ({ vue, col }) => useMemo(() => vue.devant.map(({ n, x, y, l, h, traces }) => <svg key={`${x}|${y}`} class={classes('devant', deNuit(col, n) && 'sombre')} style={{ left: `${x}px`, top: `${y}px` }} width={l} height={h} viewBox={`${x} ${y} ${l} ${h}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: enSVG(traces) }} />), [vue]);

// ---------- Les panneaux : ce que chaque tronçon réserve, planté au bord de la route ----------
function Panneaux({ g, col, e }) {
  const pente = Math.atan(g.rampe / g.L) / RAD; const pied = Math.round(g.mur * 1.35); const haut = 23;
  const poser = (n, dans, sorte, taille = haut) => { const s = g.sens(n); const y = g.surRangee(n, 0, 1).y + ((g.x0 - 10) * g.rampe) / g.L; return <div key={n} class={classes('panneau', sorte)} style={{ [s > 0 ? 'left' : 'right']: `${g.bord + 10}px`, top: `${y - pied - taille}px`, height: `${taille}px`, '--pied': `${pied}px`, transformOrigin: `${s > 0 ? 0 : 100}% 100%`, transform: `skewY(${-s * pente}deg)` }}>{dans}</div>; };
  return [...Array.from({ length: g.N }, (_, i) => i + 1).map((n) => {
    const carte = carteVisible(e, n); if (e.raccourcis?.[cleT(n)]) return poser(n, <><Icone nom="raccourci" taille={16} /><b>Raccourci</b></>, 'carte raccourci');
    if (carte === 'cachee') return poser(n, <><Icone nom="lune" taille={14} /><b>?</b></>, 'carte cachee');
    return carte && poser(n, <><Icone nom={carte.icone} taille={16} /><b>{carte.nom}</b></>, classes('carte', carte.bon ? 'bonne' : 'mauvaise', deNuit(col, n) && 'sombre'));
  }), poser(g.N + 1, <><Icone nom="damier" taille={18} /><b>Arrivée</b></>, 'borne', 28)];
}

// Où chaque choix mènerait la voiture : la case est peinte aux couleurs de l'allure, avec son nom.
function Cibles({ g, cibles }) {
  const cases = {}; for (const c of cibles) if (!c.eteinte) (cases[Math.min(c.pos, g.N * CASES + 1)] ||= []).push(c);
  return <svg class="cibles" width={g.largeur} height={g.hauteur} viewBox={`0 0 ${g.largeur} ${g.hauteur}`} aria-hidden="true">{Object.entries(cases).flatMap(([cle, l]) => {
    const pos = Number(cle); const n = numero(pos); const fin = n > g.N; const de = fin ? 0.15 : (pos - 1) % CASES / CASES + 0.025; const large = (fin ? 0.84 : 1 / CASES - 0.05) / l.length; const chemin = (a, b, v) => `M${[...g.ligne(n, a, b, -v), ...g.ligne(n, a, b, v).reverse()].map((p) => `${p.x} ${p.y}`).join('L')}Z`;
    return l.map((c, i) => {
      // Le nom tient toujours dans sa case ; s'il y est seul, il se met au bout, devant la voiture qui s'y trouverait.
      const [a, b] = [de + i * large + (i ? 0.015 : 0), de + (i + 1) * large]; const signes = c.nom.length * 0.43; const taille = Math.min(17, g.metre * 1.26, ((b - a) * g.L - 11) / signes); const u = l.length > 1 || fin ? (a + b) / 2 : Math.min(a + large * 0.76, b - ((signes * taille) / 2 + 8) / g.L);
      const p = g.surRangee(n, u); const [q, r] = [g.surRangee(n, u - 0.07), g.surRangee(n, u + 0.07)];
      return <g key={`${cle}-${c.cle}`} class={classes('peinte', c.cle)}><path class="bord" d={chemin(a, b, 0.93)} /><path class="fond" d={chemin(a + 0.012, b - 0.012, 0.78)} /><text font-size={taille} transform={`translate(${p.x} ${p.y}) skewY(${Math.atan((r.y - q.y) / (r.x - q.x)) / RAD})`} dy=".35em">{c.nom}</text></g>;
    });
  })}</svg>;
}

// ---------- Les voitures ----------
// Montre une voiture sous l'angle `cap`, à quelques degrés près : la même vue ressert d'une fois sur l'autre.
const CRAN = 6;
function tourner(svg, j, cap, metre, nuit) {
  const c = Math.round(cap / CRAN) * CRAN; const cle = [j.voiture, j.couleur, c, metre, nuit].join('|'); if (svg.dataset.vue === cle) return; svg.dataset.vue = cle; const k = metre / 100; const { boite: b, svg: dedans } = autoSVG(j.voiture, j.couleur, [c, PLONGEE], nuit); let phares = '';
  if (nuit) { const f = faisceau(c); const id = `phares-${j.id}`; phares = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f.de[0]}" y1="${f.de[1]}" x2="${f.a[0]}" y2="${f.a[1]}"><stop stop-color="#ffedb0" stop-opacity=".8"/><stop offset="1" stop-color="#ffedb0" stop-opacity="0"/></linearGradient><path d="${f.d}" fill="url(#${id})"/>`; }
  svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.l} ${b.h}`); svg.setAttribute('width', b.l * k); svg.setAttribute('height', b.h * k); svg.style.left = `${b.x * k}px`; svg.style.top = `${b.y * k}px`; svg.innerHTML = phares + dedans;
}
const hautDe = (j, metre) => (-peindre(j.voiture, COULEURS_JOUEURS[j.couleur].fond, ROUTE).boite.y * metre) / 100 - 3;

export function Piste({ sit, cibles, suivi }) {
  const { s, e, col } = sit; const cadre = useRef(); const autos = useRef({}); const noms = useRef({}); const [dim, setDim] = useState(null);
  useLayoutEffect(() => {
    const mesurer = () => { const l = cadre.current?.clientWidth; const { pas, metre } = echelle(l, innerHeight); setDim((d) => (d && d.l === l && d.pas === pas ? d : { l, pas, metre })); };
    mesurer(); addEventListener('resize', mesurer); return () => removeEventListener('resize', mesurer);
  }, []);
  const metre = dim?.metre; const g = useMemo(() => dim && geometrie(col, dim.l, dim.pas, dim.metre), [col, dim]); const vue = useMemo(() => g && terrain(g, col), [g]);
  const joueurs = Object.entries(s.joueurs).map(([id, j]) => ({ id, ...j })).filter((j) => e.pilotes?.[j.id] && !j.parti).sort((a, b) => (a.id === M.id) - (b.id === M.id) || a.arrivee - b.arrivee);

  // Pendant qu'on réfléchit, le jeu prépare une à une toutes les vues des voitures : elles tournent ensuite sans à-coups, même sur un vieux téléphone.
  const modeles = joueurs.map((j) => `${j.voiture}|${j.couleur}`).join(' ');
  useEffect(() => {
    const vues = modeles.split(' ').filter(Boolean).flatMap((m) => { const [voiture, couleur] = m.split('|'); return (col.nuit ? [false, true] : [false]).flatMap((nuit) => Array.from({ length: 180 / CRAN + 1 }, (_, i) => () => autoSVG(voiture, Number(couleur), [i * CRAN, PLONGEE], nuit))); });
    const horloge = setInterval(() => { const f = vues.shift(); if (f) f(); else clearInterval(horloge); }, 30); return () => clearInterval(horloge);
  }, [modeles]);

  // ---------- L'animation : elle ne tourne que lorsque quelque chose bouge ----------
  const memoireVues = useRef({}); const etat = useRef(); etat.current = { e, joueurs, suivi };
  useEffect(() => {
    if (!g) return undefined; const vues = memoireVues.current; const boite = cadre.current; let im = 0; let avant = 0; let libre = false; let cam = null;
    const lacher = () => { libre = true; }; for (const nom of ['pointerdown', 'wheel', 'touchstart']) boite.addEventListener(nom, lacher, { passive: true });
    const ici = (id) => etat.current.e.pilotes[id].pos; const serrer = (pos) => ranger(g, etat.current.joueurs.map((j) => [j.id, pos(j.id)]), 4.4 * metre);
    const recit = e.phase === 'recit' ? e.recit : null; const etapes = recit ? ['de', 'vers', 'fin'].map((k) => serrer((id) => recit[id]?.[k] ?? ici(id))) : null; const repos = serrer(ici); const t0 = performance.now();
    const entre = (a, b, k) => a + (b - a) * k; const melanger = (a, b, k) => ({ pos: entre(a.pos, b.pos, k), ecart: entre(a.ecart, b.ecart, k), voie: entre(a.voie, b.voie, k) });
    // Où dessiner une voiture à cet instant : { pos, ecart, voie, agite, fini }.
    const placer = (id, maintenant) => {
      if (recit?.[id] && !calme()) {
        const r = recit[id]; const t = heure() - e.debut; const [a, b, c] = ['de', 'vers', 'fin'].map((k, i) => ({ pos: r[k], ...etapes[i][id] })); const k = doux((t - DEPART) / ROULE); const p = k < 1 ? melanger(a, b, k) : melanger(b, c, doux((t - SURPRISE) / RETOUR));
        if (r.issue === 'sortie' && t > DEPART) p.agite = Math.min(1, (t - DEPART) / 700); return { ...p, fini: t > SURPRISE + RETOUR + 100 };
      }
      const but = { pos: ici(id), ...repos[id] }; const v = vues[id]; if (!v || calme()) return { ...but, fini: true };
      v.depart ||= { pos: v.pos, ecart: v.ecart, voie: v.voie }; const k = doux((maintenant - t0) / 900); return { ...melanger(v.depart, but, k), fini: k >= 1 };
    };
    const image = (maintenant) => {
      const dt = Math.min(60, maintenant - (avant || maintenant)); avant = maintenant; let fini = true;
      for (const j of etat.current.joueurs) {
        if (!repos[j.id]) continue; // un pilote qui vient d'arriver : l'animation repart avec lui dans un instant
        const p = placer(j.id, maintenant); if (!p.fini) fini = false; let { voie } = p; let ecart = 0;
        // Une sortie de route : la voiture part de travers et finit dans l'herbe, côté montagne.
        if (p.agite) { ecart = (Math.sin(p.agite * 9) * (1 - p.agite) * 30 + p.agite * 24) * RAD; const n = numero(Math.max(1, Math.round(p.pos))); voie = entre(voie, n <= g.N && tronconNumero(col, n).cle === 'tunnel' ? 0.7 : 1.62, doux(p.agite)); }
        const l = g.lieu(p.pos, p.ecart, voie); vues[j.id] = { pos: p.pos, ecart: p.ecart, voie, depart: vues[j.id]?.depart, y: l.y };
        const el = autos.current[j.id]; const nom = noms.current[j.id]; const ou = `translate(${Math.round(l.x * 10) / 10}px, ${Math.round(l.y * 10) / 10}px)`;
        if (el) { el.style.transform = ou; el.style.zIndex = Math.round(l.y); tourner(el.firstChild, j, l.cap + (ecart / RAD) * (l.cap > 90 ? -1 : 1), metre, deNuit(col, Math.min(g.N, Math.max(1, l.n)))); } if (nom) nom.style.transform = ou;
      }
      // La caméra garde la voiture suivie dans le bas de l'écran, pour voir loin devant. Un doigt sur la piste la libère.
      const y = vues[etat.current.suivi]?.y ?? g.y(0); const but = Math.max(0, Math.min(g.hauteur - boite.clientHeight, y - (boite.clientHeight - SOL) * 0.74)); cam ??= boite.dataset.pret ? boite.scrollTop : but; boite.dataset.pret = 'oui';
      if (!libre) { const reste = but - cam; cam = Math.abs(reste) < 0.6 || calme() ? but : cam + reste * (1 - Math.exp(-dt / 140)); boite.scrollTop = Math.round(cam); if (cam !== but) fini = false; }
      if (!fini) im = requestAnimationFrame(image); else for (const j of etat.current.joueurs) if (vues[j.id]) vues[j.id].depart = null;
    };
    for (const id of Object.keys(vues)) vues[id].depart = null; image(performance.now()); im = requestAnimationFrame(image);
    return () => { cancelAnimationFrame(im); for (const nom of ['pointerdown', 'wheel', 'touchstart']) boite.removeEventListener(nom, lacher); };
  }, [g, e.phase, e.tour, e.partie, suivi, joueurs.length]);

  const montre = e.phase === 'recit' ? e.recit : null; const garder = (ou, id) => (el) => { if (el) ou.current[id] = el; else delete ou.current[id]; };
  return (
    <div class="piste" ref={cadre} tabIndex={0} role="group" aria-label="La piste">
      {g && <div class="route" style={{ height: `${g.hauteur}px` }}>
        <Relief g={g} col={col} vue={vue} /><Cibles g={g} cibles={cibles} /><Panneaux g={g} col={col} e={e} />
        <div class="autos">{joueurs.map((j) => <div key={j.id} class={classes('voiture', j.id === M.id && 'moi')} ref={garder(autos, j.id)}><svg class="auto" aria-hidden="true" /></div>)}</div>
        <Devant vue={vue} col={col} />
        <div class="noms">{joueurs.map((j, i) => {
          // Côte à côte, les allures dévoilées se chevaucheraient : une sur deux monte d'un étage.
          const etage = montre && joueurs.slice(0, i).filter((x) => montre[x.id]?.de === montre[j.id]?.de && montre[x.id]?.allure).length % 2 ? 23 : 0; const c = COULEURS_JOUEURS[j.couleur]; const p = e.pilotes[j.id]; const r = montre?.[j.id]; const bas = hautDe(j, metre); const moi = j.id === M.id;
          return (
            <div key={j.id} class={classes('nomme', moi && 'moi')} ref={garder(noms, j.id)}>
              {r?.allure && <span class={classes('cible', r.allure, 'devoile')} style={{ bottom: `${bas + etage}px`, animationDuration: `${DEPART + 500}ms` }}>{r.allure === 'raccourci' ? RACCOURCI.nom : ALLURES[r.allure].nom}{r.turbo && <Icone nom="turbo" taille={13} />}</span>}
              <span class="nom-auto" style={{ background: moi ? '#17191d' : c.fond, color: moi ? '#fff' : c.encre, bottom: `${bas}px` }}>{moi ? 'Toi' : initiale(j.nom)}{(p.stand || r?.issue === 'stand') && <Icone nom="stand" taille={11} />}</span>
            </div>
          );
        })}</div>
      </div>}
    </div>
  );
}
