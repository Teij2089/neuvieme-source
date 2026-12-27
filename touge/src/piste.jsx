// L'écran de la piste : la route en lacets, les panneaux, les voitures qui avancent, et la caméra qui suit.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { ALLURES, CASES, RACCOURCI } from '../donnees/reglages.js';
import { Auto, Icone, calme, classes } from './elements.jsx';
import { carteVisible, cleT, deNuit, numero, tronconNumero } from './jeu.js';
import { M, heure } from './partie.js';
import { geometrie, ranger } from './piste.js';
import { initiale } from './textes.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { dessin } from './voiture.js';

// Le récit d'un tour, en millisecondes : on lit les choix, les voitures roulent, puis les surprises agissent.
export const DEPART = 900; export const ROULE = 1500; export const SURPRISE = DEPART + ROULE + 500; const RETOUR = 800;
const doux = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

// ---------- Le décor : il ne change qu'avec le col ----------
function Decor({ g, col }) {
  return useMemo(() => {
    const nuits = col.nuit && { haut: g.y(col.nuit[1]) - g.pas * 0.72, bas: g.y(col.nuit[0]) + g.pas * 0.36 }; const rangs = Array.from({ length: g.N }, (_, i) => i + 1); const types = Object.fromEntries(rangs.map((n) => [n, tronconNumero(col, n)]));
    // Sapins en bas, rochers plus haut, plaques de neige au sommet : on sent qu'on grimpe. Toujours du côté libre, à l'opposé du virage.
    const bord = rangs.filter((n) => n % 3 !== 2).map((n) => ({ n, haut: n / g.N, x: g.sens(n) > 0 ? 17 : g.largeur - 17, y: g.y(n) - g.pas * 0.36 }));
    const ouvre = (n, u) => g.surRangee(n, u);
    return (
      <svg class="decor" width={g.largeur} height={g.hauteur} viewBox={`0 0 ${g.largeur} ${g.hauteur}`} aria-hidden="true">
        {nuits && <g><rect class="nuit" x="0" y={nuits.haut} width={g.largeur} height={nuits.bas - nuits.haut} />{Array.from({ length: (col.nuit[1] - col.nuit[0] + 1) * 5 }, (_, i) => <circle key={i} class="etoile" cx={((i * 97) % 100) / 100 * g.largeur} cy={nuits.haut + (((i * 61) % 100) / 100) * (nuits.bas - nuits.haut)} r={i % 4 ? 0.9 : 1.5} />)}</g>}
        {bord.map(({ n, haut, x, y }) => <path key={n} class={classes(haut < 0.45 ? 'sapin' : haut < 0.8 ? 'rocher' : 'neige', deNuit(col, n) && 'sombre')} d={haut < 0.45 ? `M${x} ${y - 13}l7 11h-3.500l5 8h-7v4h-3v-4h-7l5-8h-3.500z` : haut < 0.8 ? `M${x - 10} ${y + 8}l5-11 6-2 9 13z` : `M${x - 11} ${y + 7}l8-12 4 5 3-3 8 10z`} />)}
        <path class="accotement" d={g.route} stroke-width={g.bande + 5} /><path class="bitume" d={g.route} stroke-width={g.bande} />
        {rangs.filter((n) => types[n].cle === 'tunnel').map((n) => { const [a, b] = [ouvre(n, 0.02), ouvre(n, 0.98)]; const x = Math.min(a.x, b.x); const l = Math.abs(b.x - a.x); const h = g.bande + 9; return <g key={n} class="tunnel"><rect x={x} y={a.y - h / 2} width={l} height={h} rx="9" /><rect class="dedans" x={x + 5} y={a.y - g.bande / 2 + 1} width={l - 10} height={g.bande - 2} rx="5" />{Array.from({ length: 7 }, (_, i) => <rect key={i} class="lampe" x={x + (l * (i + 0.65)) / 7.3} y={a.y - g.bande / 2 + 3.5} width="9" height="2.5" rx="1.2" />)}</g>; })}
        <path class="axe" d={g.route} />
        {rangs.map((n) => { const p = ouvre(n, 0.5); return <rect key={n} class="limite" x={p.x - 1.2} y={p.y - g.bande / 2 + 1} width="2.4" height={g.bande - 2} />; })}
        {rangs.filter((n) => types[n].lance).map((n) => [0.46, 0.96].map((u) => { const p = ouvre(n, u); const s = g.sens(n); return <path key={`${n}-${u}`} class="chevrons" d={[0, 1].map((i) => `M${p.x - s * (4 + i * 8)} ${p.y - 6}l${s * 6} 6l${-s * 6} 6`).join('')} />; }))}
        <Damier g={g} />
      </svg>
    );
  }, [g, col]);
}
// La ligne d'arrivée, en damier, et la grille de départ.
function Damier({ g }) {
  const c = g.bande / 5; const a = g.surRangee(g.N + 1, 0.06); const cases = []; for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) if ((i + k) % 2 === 0) cases.push(`M${a.x - a.sens * i * c - (a.sens > 0 ? c : 0)} ${a.y - g.bande / 2 + k * c}h${c}v${c}h${-c}z`);
  const x = Math.min(a.x, a.x - a.sens * 3 * c); const d = g.surRangee(0, 0.97);
  return <g><rect class="ligne" x={x} y={a.y - g.bande / 2} width={3 * c} height={g.bande} /><path class="damier" d={cases.join('')} /><rect class="ligne" x={d.x - 2} y={d.y - g.bande / 2 + 1} width="4" height={g.bande - 2} /></g>;
}

// ---------- Les panneaux : le type de chaque tronçon, et ce qu'il réserve ----------
function Panneaux({ g, col, e, ici }) {
  const rangs = Array.from({ length: g.N }, (_, i) => i + 1);
  return rangs.map((n) => {
    const t = tronconNumero(col, n); const carte = carteVisible(e, n); const nuit = deNuit(col, n); const style = { top: `${g.y(n) - g.pas * 0.49}px`, left: `${g.x0 + 7}px`, right: `${g.x0 + 7}px` };
    return (
      <div key={n} class={classes('panneau', nuit && 'nocturne', n === ici && 'ici')} style={style}>
        <span class="type"><Icone nom={t.cle} taille={18} />{t.nom}</span>
        {e.raccourcis?.[cleT(n)] ? <span class="carte raccourci"><Icone nom="raccourci" taille={16} /><b>Raccourci</b></span>
          : carte === 'cachee' ? <span class="carte cachee"><Icone nom="lune" taille={14} /><b>?</b></span>
            : carte && <span class={classes('carte', carte.bon ? 'bonne' : 'mauvaise')}><Icone nom={carte.icone} taille={16} /><b>{carte.nom}</b></span>}
      </div>
    );
  });
}

// Où chaque choix mènerait la voiture : la case est peinte aux couleurs de l'allure, avec son nom.
function Cibles({ g, cibles }) {
  const cases = {}; for (const c of cibles) if (!c.eteinte) (cases[Math.min(c.pos, g.N * CASES + 1)] ||= []).push(c);
  return <svg class="cibles" width={g.largeur} height={g.hauteur} viewBox={`0 0 ${g.largeur} ${g.hauteur}`} aria-hidden="true">{Object.entries(cases).flatMap(([cle, l]) => {
    const pos = Number(cle); const n = numero(pos); const fin = n > g.N; const de = fin ? 0.2 : (pos - 1) % CASES / CASES + 0.02; const large = (fin ? 0.6 : 1 / CASES - 0.04) / l.length;
    return l.map((c, i) => {
      const [a, b] = [de + i * large + (i ? 0.01 : 0), de + (i + 1) * large]; const u = l.length > 1 || fin ? (a + b) / 2 : a + large * 0.72; const p = g.surRangee(n, u); const d = g.rangee(n, a, b);
      return <g key={`${cle}-${c.cle}`} class={classes('peinte', c.cle)}><path class="bord" d={d} stroke-width={g.bande - 3} /><path class="fond" d={d} stroke-width={g.bande - 8} /><text x={p.x} y={p.y} dy=".35em" transform={`rotate(${(p.angle * 180) / Math.PI} ${p.x} ${p.y})`}>{c.nom}</text></g>;
    });
  })}</svg>;
}

export function Piste({ sit, cibles, suivi }) {
  const { s, e, col } = sit; const cadre = useRef(); const autos = useRef({}); const [dim, setDim] = useState(null);
  useLayoutEffect(() => {
    const mesurer = () => { const l = cadre.current?.clientWidth; const pas = Math.round(Math.min(88, Math.max(66, innerHeight * 0.115))); setDim((d) => (d && d.l === l && d.pas === pas ? d : { l, pas })); };
    mesurer(); addEventListener('resize', mesurer); return () => removeEventListener('resize', mesurer);
  }, []);
  const g = useMemo(() => dim && geometrie(col, dim.l, dim.pas), [col, dim]); const metre = dim ? Math.min(15, Math.max(11, dim.l / 29)) : 13;
  const joueurs = Object.entries(s.joueurs).map(([id, j]) => ({ id, ...j })).filter((j) => e.pilotes?.[j.id] && !j.parti).sort((a, b) => (a.id === M.id) - (b.id === M.id) || a.arrivee - b.arrivee);

  // ---------- L'animation : elle ne tourne que lorsque quelque chose bouge ----------
  const memoireVues = useRef({}); const etat = useRef(); etat.current = { g, e, joueurs, suivi, metre };
  useEffect(() => {
    if (!g) return undefined; const vues = memoireVues.current; const boite = cadre.current; let im = 0; let avant = 0; let libre = false; let cam = null;
    const lacher = () => { libre = true; }; for (const nom of ['pointerdown', 'wheel', 'touchstart']) boite.addEventListener(nom, lacher, { passive: true });
    const ici = (id) => { const { e: etape } = etat.current; return etape.pilotes[id].pos; };
    const serrer = (pos) => ranger(g, etat.current.joueurs.map((j) => [j.id, pos(j.id)]), 4.4 * metre);
    const recit = e.phase === 'recit' ? e.recit : null; const etapes = recit ? ['de', 'vers', 'fin'].map((k) => { const pos = (id) => recit[id]?.[k] ?? ici(id); return { pos, ecarts: serrer(pos) }; }) : null; const repos = { pos: ici, ecarts: serrer(ici) }; const t0 = performance.now();
    // Où dessiner une voiture à cet instant : { pos, ecart, agite }.
    const placer = (id, maintenant) => {
      if (recit?.[id] && !calme()) {
        const r = recit[id]; const t = heure() - e.debut; const [a, b, c] = etapes; const k = doux((t - DEPART) / ROULE); const k2 = doux((t - SURPRISE) / RETOUR);
        const p = { pos: r.de + (r.vers - r.de) * k + (r.fin - r.vers) * k2, ecart: a.ecarts[id] + (b.ecarts[id] - a.ecarts[id]) * k + (c.ecarts[id] - b.ecarts[id]) * k2 };
        if (r.issue === 'sortie' && t > DEPART) p.agite = Math.min(1, (t - DEPART) / 700); return { ...p, fini: t > SURPRISE + RETOUR + 100 };
      }
      const but = { pos: repos.pos(id), ecart: repos.ecarts[id] }; const v = vues[id]; if (!v || calme()) return { ...but, fini: true };
      v.depart ||= { pos: v.pos, ecart: v.ecart }; const k = doux((maintenant - t0) / 900); return { pos: v.depart.pos + (but.pos - v.depart.pos) * k, ecart: v.depart.ecart + (but.ecart - v.depart.ecart) * k, fini: k >= 1 };
    };
    const image = (maintenant) => {
      const dt = Math.min(60, maintenant - (avant || maintenant)); avant = maintenant; let fini = true;
      for (const j of etat.current.joueurs) {
        const el = autos.current[j.id]; const p = placer(j.id, maintenant); if (!p.fini) fini = false; const l = g.lieu(p.pos, p.ecart); const d = p.agite ? Math.sin(p.agite * 9) * (1 - p.agite) * 0.5 + p.agite * 0.32 : 0;
        vues[j.id] = { pos: p.pos, ecart: p.ecart, depart: vues[j.id]?.depart, y: l.y }; if (!el) continue;
        el.style.transform = `translate(${l.x}px, ${l.y + g.bande * 0.31 + (p.agite || 0) * g.bande * 0.32}px)`; el.firstChild.style.transform = `rotate(${l.angle + d * Math.sign(l.sens || 1)}rad) scaleX(${l.sens})`;
      }
      // La caméra garde la voiture suivie dans le bas de l'écran, pour voir loin devant. Un doigt sur la piste la libère.
      const y = vues[etat.current.suivi]?.y ?? g.y(0); const but = Math.max(0, Math.min(g.hauteur - boite.clientHeight, y - boite.clientHeight * 0.72)); cam ??= boite.dataset.pret ? boite.scrollTop : but; boite.dataset.pret = 'oui';
      if (!libre) { const reste = but - cam; cam = Math.abs(reste) < 0.6 || calme() ? but : cam + reste * (1 - Math.exp(-dt / 140)); boite.scrollTop = Math.round(cam); if (cam !== but) fini = false; }
      if (!fini) im = requestAnimationFrame(image); else for (const j of etat.current.joueurs) if (vues[j.id]) vues[j.id].depart = null;
    };
    for (const id of Object.keys(vues)) vues[id].depart = null; image(performance.now()); im = requestAnimationFrame(image);
    return () => { cancelAnimationFrame(im); for (const nom of ['pointerdown', 'wheel', 'touchstart']) boite.removeEventListener(nom, lacher); };
  }, [g, e.phase, e.tour, e.partie, suivi, joueurs.length]);

  const montre = e.phase === 'recit' ? e.recit : null;
  return (
    <div class="piste" ref={cadre} tabIndex={0} role="group" aria-label="La piste">
      {g && <div class="route" style={{ height: `${g.hauteur}px` }}>
        <Decor g={g} col={col} /><Panneaux g={g} col={col} e={e} ici={numero(e.pilotes?.[M.id]?.pos || 0)} />
        <div class="panneau borne" style={{ top: `${g.y(g.N + 1) - g.pas * 0.5}px`, left: `${g.x0 + 7}px`, right: `${g.x0 + 7}px` }}><span class="type"><Icone nom="damier" taille={18} />Arrivée</span></div>
        <Cibles g={g} cibles={cibles} />
        {joueurs.map((j, i) => {
          // Côte à côte, les allures dévoilées se chevaucheraient : une sur deux monte d'un étage.
          const etage = montre && joueurs.slice(0, i).filter((x) => montre[x.id]?.de === montre[j.id]?.de && montre[x.id]?.allure).length % 2 ? 23 : 0; const c = COULEURS_JOUEURS[j.couleur]; const p = e.pilotes[j.id]; const r = montre?.[j.id]; const nuit = deNuit(col, numero(p.pos));
          return (
            <div key={j.id} class={classes('voiture', j.id === M.id && 'moi', nuit && 'phares')} ref={(el) => { if (el) autos.current[j.id] = el; else delete autos.current[j.id]; }}>
              <div class="corps">{nuit && <i class="faisceau" style={{ left: `${(dessin(j.voiture).boite.l * metre) / 200 - 3}px`, bottom: `${metre * 0.42}px` }} />}<Auto voiture={j.voiture} couleur={j.couleur} metre={metre} cerne={2.6} /></div>
              {r?.allure && <span class={classes('cible', r.allure, 'devoile')} style={{ bottom: `${(dessin(j.voiture).boite.h * metre) / 100 + 1 + etage}px`, animationDuration: `${DEPART + 500}ms` }}>{r.allure === 'raccourci' ? RACCOURCI.nom : ALLURES[r.allure].nom}{r.turbo && <Icone nom="turbo" taille={13} />}</span>}
              <span class="nom-auto" style={{ background: j.id === M.id ? '#17191d' : c.fond, color: j.id === M.id ? '#fff' : c.encre, bottom: `${(dessin(j.voiture).boite.h * metre) / 100 + 1}px` }}>{j.id === M.id ? 'Toi' : initiale(j.nom)}{(p.stand || r?.issue === 'stand') && <Icone nom="stand" taille={11} />}</span>
            </div>
          );
        })}
      </div>}
    </div>
  );
}
