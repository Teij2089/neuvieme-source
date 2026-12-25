// Les briques communes à tous les écrans.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import QRCode from 'qrcode/lib/core/qrcode.js';
import { serveur } from './base.js';
import { COULEURS } from './couleurs.js';
import { ICONES } from './icones.js';
import { estEclair, estFinale } from './jeu.js';
import { M, dialogue } from './partie.js';
import { initiale } from './textes.js';

// Redessine le composant à intervalle régulier, pour tout ce qui suit l'heure du serveur.
export function useTic(ms) { const [, f] = useState(0); useEffect(() => { const i = setInterval(() => f((n) => n + 1), ms); return () => clearInterval(i); }, [ms]); }
export const calme = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const classes = (...l) => l.filter(Boolean).join(' ');

export function Icone({ nom, taille = 24 }) {
  const i = ICONES[nom];
  return <svg class={classes('icone', i.plein ? 'plein' : 'trait')} viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"><path d={i.d} fill-rule={i.trous ? 'evenodd' : undefined} /></svg>;
}
export const Bouton = ({ sorte = 'orange', icone, children, ...p }) => <button type="button" class={classes('bouton', sorte)} {...p}>{icone && <Icone nom={icone} />}<span>{children}</span></button>;
export const Lien = ({ icone, children, ...p }) => <button type="button" class="lien" {...p}>{icone && <Icone nom={icone} taille={20} />}<span>{children}</span></button>;

const morceau = (nom) => Math.max(...nom.split(/[\s-]/).map((m) => m.length)); // la plus longue suite de lettres : elle ne doit pas être coupée
export const Nom = ({ children }) => <span class={classes('nom', children.length > 10 && 'long')} style={{ '--lettres': morceau(children) }}>{children}</span>;
// Le jeton d'un joueur : sa couleur et son initiale.
export const Jeton = ({ j, taille = '' }) => <span class={classes('jeton', taille)} style={{ background: COULEURS[j.couleur].fond, color: COULEURS[j.couleur].encre }} aria-hidden="true">{initiale(j.nom)}</span>;

export const Logo = () => (
  <h1 class="logo" aria-label="Mot Bidon !">
    <span class="logo-carte g" aria-hidden="true"><b>?</b></span><span class="logo-carte d" aria-hidden="true"><b>!</b></span>
    <span class="logo-carte c" aria-hidden="true"><i class="coin">?</i><span>Mot</span><em>Bidon&nbsp;!</em><i class="coin bas">?</i></span>
  </h1>
);

// Un mot, présenté comme une carte du jeu imprimé. La taille des lettres suit la longueur du mot.
export const CarteMot = ({ carte, petite, children }) => (
  <div class={classes('carte-mot', petite && 'petite')} style={{ '--lettres': Math.max(7, carte.mot.length) }}>
    <i class="coin" aria-hidden="true">?</i><i class="coin bas" aria-hidden="true">?</i>
    <p class="mot">{carte.mot}</p><p class="prononciation"><span class="lu">Prononciation&nbsp;: </span>[&nbsp;{carte.prononciation}&nbsp;]</p>{children}
  </div>
);
export const DosCarte = () => <div class="dos" aria-hidden="true"><span>Mot<br />Bidon&nbsp;!</span></div>;

export const Barre = ({ e, children }) => (
  <header class="barre">
    <button type="button" class="rond" aria-label="Menu" onClick={() => dialogue('menu')}><Icone nom="menu" /></button>
    <p class="barre-manche">{e?.manche ? <><b>Manche {e.manche}</b><span>/&nbsp;{e.total}</span></> : <b>Mot Bidon&nbsp;!</b>}
      {e?.manche > 0 && estEclair(e) && <span class="etiquette eclair"><Icone nom="eclair" taille={15} />Éclair</span>}
      {e?.manche > 0 && estFinale(e) && <span class="etiquette finale">Points&nbsp;×2</span>}</p>
    {children || <button type="button" class="puce-code" aria-label={`Inviter : code ${[...M.code].join(' ')}`} onClick={() => dialogue('inviter')}>{M.code}</button>}
  </header>
);
export const Entete = ({ retour, children }) => <header class="barre"><button type="button" class="rond" aria-label="Retour" onClick={retour}><Icone nom="retour" /></button><p class="barre-manche"><b>{children}</b></p></header>;

// Le chrono : un anneau qui se vide, calé sur l'heure du serveur, donc le même sur tous les téléphones.
export function Chrono({ fin, duree, sorte }) {
  useTic(200); const reste = Math.min(duree, Math.max(0, fin - serveur())); const s = Math.ceil(reste / 1000); const tour = 2 * Math.PI * 25;
  return (
    <div class={classes('chrono', sorte, s <= 10 && 'presse')} role="timer" aria-label={`${s} secondes`}>
      <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" /><circle class="reste" cx="30" cy="30" r="25" stroke-dasharray={tour} stroke-dashoffset={tour * (1 - reste / duree)} transform="rotate(-90 30 30)" /></svg><b>{s}</b>
    </div>
  );
}

// Qui a fini, qui est encore attendu.
export const Attendus = ({ joueurs, fini }) => (
  <ul class="attendus">{joueurs.map((j) => <li key={j.id} class={fini(j.id) ? 'fini' : ''}><Jeton j={j} /><Nom>{j.nom}</Nom><span class="lu">{fini(j.id) ? ' a fini' : ' réfléchit encore'}</span>{fini(j.id) && <i class="ok"><Icone nom="coche" taille={13} /></i>}</li>)}</ul>
);

// Le QR code est dessiné ici, sans passer par un site extérieur. Bordure blanche de quatre cases : les appareils photo en ont besoin.
export function CodeQR({ texte }) {
  const [n, d] = useMemo(() => {
    const { modules } = QRCode.create(texte, { errorCorrectionLevel: 'M' }); const cote = modules.size; let trace = '';
    for (let y = 0; y < cote; y++) for (let x = 0; x < cote; x++) if (modules.get(y, x)) { let l = 1; while (x + l < cote && modules.get(y, x + l)) l++; trace += `M${x + 4} ${y + 4}h${l}v1h-${l}z`; x += l - 1; }
    return [cote, trace];
  }, [texte]);
  return <svg class="qr" viewBox={`0 0 ${n + 8} ${n + 8}`} shape-rendering="crispEdges" role="img" aria-label="QR code pour rejoindre la salle"><path fill="#fff" d={`M0 0h${n + 8}v${n + 8}H0z`} /><path fill="#1c2b4a" d={d} /></svg>;
}
export const TuilesCode = ({ code }) => <p class="tuiles" aria-label={`Code de la salle : ${[...code].join(' ')}`}>{[...code].map((l, i) => <b key={i} aria-hidden="true">{l}</b>)}</p>;

// Une feuille qui monte du bas de l'écran. Échap, un tap à côté ou la croix la ferment.
export function Feuille({ titre, fermer, children, large }) {
  const feuille = useRef(); const avant = useRef();
  useEffect(() => {
    avant.current = document.activeElement; feuille.current?.focus();
    const touche = (ev) => { if (ev.key === 'Escape') fermer(); }; addEventListener('keydown', touche);
    return () => { removeEventListener('keydown', touche); avant.current?.focus?.(); };
  }, []);
  return (
    <div class="voile" onClick={(ev) => { if (ev.target === ev.currentTarget) fermer(); }}>
      <section class={classes('feuille', large && 'large')} role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1} ref={feuille}>
        <header><h2>{titre}</h2><button type="button" class="rond" aria-label="Fermer" onClick={fermer}><Icone nom="croix" /></button></header>{children}
      </section>
    </div>
  );
}

// Un nombre qui défile jusqu'à sa valeur.
export function useCompteur(depart, arrivee, lance, duree = 900) {
  const [v, setV] = useState(lance === 'fini' ? arrivee : depart);
  useEffect(() => {
    if (lance === 'fini' || calme()) { setV(arrivee); return undefined; } if (!lance) return undefined;
    const t0 = performance.now(); let im = 0;
    const pas = (t) => { const x = Math.min(1, (t - t0) / duree); setV(Math.round(depart + (arrivee - depart) * x)); if (x < 1) im = requestAnimationFrame(pas); };
    im = requestAnimationFrame(pas); return () => cancelAnimationFrame(im);
  }, [lance, depart, arrivee]);
  return v;
}

export function Confettis({ n = 70 }) {
  const [grains] = useState(() => Array.from({ length: n }, (_, i) => ({
    left: `${Math.random() * 100}%`, background: ['#e85b45', '#f6b93b', '#1c2b4a', '#2e9e7b', '#f08db8', '#4cc6d6'][i % 6], animationDelay: `${Math.random() * 1.6}s`, animationDuration: `${2.6 + Math.random() * 2.2}s`,
    '--derive': `${(Math.random() - 0.5) * 160}px`, '--tour': `${360 + Math.random() * 900}deg`, width: `${7 + Math.random() * 7}px`, height: `${9 + Math.random() * 9}px`
  })));
  return calme() ? null : <div class="confettis" aria-hidden="true">{grains.map((g, i) => <i key={i} style={g} />)}</div>;
}
