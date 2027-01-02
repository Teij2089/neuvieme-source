// Les briques communes à tous les écrans.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import QRCode from 'qrcode/lib/core/qrcode.js';
import { COULEURS } from './couleurs.js';
import { ICONES } from './icones.js';
import { serveur } from './base.js';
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
export const Bouton = ({ sorte = 'plein', icone, children, ...p }) => <button type="button" class={classes('bouton', sorte)} {...p}>{icone && <Icone nom={icone} />}<span>{children}</span></button>;
export const Lien = ({ icone, children, ...p }) => <button type="button" class="lien" {...p}>{icone && <Icone nom={icone} taille={20} />}<span>{children}</span></button>;

const morceau = (nom) => Math.max(...nom.split(/[\s-]/).map((m) => m.length)); // la plus longue suite de lettres : elle ne doit pas être coupée
export const Nom = ({ children }) => <span class={classes('nom', children.length > 10 && 'long')} style={{ '--lettres': morceau(children) }}>{children}</span>;
// Le jeton d'un joueur : sa couleur et son initiale.
export const Jeton = ({ j, taille = '' }) => <span class={classes('jeton', taille)} style={{ background: COULEURS[j.couleur].fond, color: COULEURS[j.couleur].encre }} aria-hidden="true">{initiale(j.nom)}</span>;

// Une carte du jeu : son titre, son texte. Avec onClick, c'est un bouton que l'on choisit.
export function Carte({ titre, sorte, choisie, children, ...p }) {
  const c = classes('carte', sorte, choisie && 'choisie'); const dedans = <>{titre && <small>{titre}</small>}<b>{children}</b>{choisie && <i class="ok"><Icone nom="coche" taille={16} /></i>}</>;
  return p.onClick ? <button type="button" class={c} aria-pressed={choisie} {...p}>{dedans}</button> : <div class={c} {...p}>{dedans}</div>;
}

// Le sablier : un anneau qui se vide, calé sur l'heure du serveur, donc le même sur tous les téléphones.
export function Chrono({ fin, duree }) {
  useTic(200); const reste = Math.min(duree, Math.max(0, fin - serveur())); const s = Math.ceil(reste / 1000); const tour = 2 * Math.PI * 25;
  return (
    <div class={classes('chrono', s <= 10 && 'presse')} role="timer" aria-label={`${s} secondes`}>
      <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" /><circle class="reste" cx="30" cy="30" r="25" stroke-dasharray={tour} stroke-dashoffset={tour * (1 - reste / duree)} transform="rotate(-90 30 30)" /></svg><b>{s}</b>
    </div>
  );
}

export const Logo = () => (
  <h1 class="logo" aria-label="Le Verdict"><Icone nom="balance" taille={76} /><span aria-hidden="true"><small>Le</small> Verdict</span></h1>
);

export const Barre = ({ titre, children }) => (
  <header class="barre">
    <button type="button" class="rond" aria-label="Menu" onClick={() => dialogue('menu')}><Icone nom="menu" /></button>
    <p class="barre-titre">{titre}</p>
    {children || <button type="button" class="puce-code" aria-label={`Inviter : code ${[...M.code].join(' ')}`} onClick={() => dialogue('inviter')}>{M.code}</button>}
  </header>
);
export const Entete = ({ retour, children }) => <header class="barre"><button type="button" class="rond" aria-label="Retour" onClick={retour}><Icone nom="retour" /></button><p class="barre-titre">{children}</p></header>;

// Le QR code est dessiné ici, sans passer par un site extérieur. Bordure blanche de quatre cases : les appareils photo en ont besoin.
export function CodeQR({ texte }) {
  const [n, d] = useMemo(() => {
    const { modules } = QRCode.create(texte, { errorCorrectionLevel: 'M' }); const cote = modules.size; let trace = '';
    for (let y = 0; y < cote; y++) for (let x = 0; x < cote; x++) if (modules.get(y, x)) { let l = 1; while (x + l < cote && modules.get(y, x + l)) l++; trace += `M${x + 4} ${y + 4}h${l}v1h-${l}z`; x += l - 1; }
    return [cote, trace];
  }, [texte]);
  return <svg class="qr" viewBox={`0 0 ${n + 8} ${n + 8}`} shape-rendering="crispEdges" role="img" aria-label="QR code pour rejoindre la salle"><path fill="#fff" d={`M0 0h${n + 8}v${n + 8}H0z`} /><path fill="#21170f" d={d} /></svg>;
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

export function Confettis({ n = 70 }) {
  const [grains] = useState(() => Array.from({ length: n }, (_, i) => ({
    left: `${Math.random() * 100}%`, background: ['#e8b64a', '#d8392f', '#2f9e6e', '#fbf1da', '#8a5cc9', '#4cc6d6'][i % 6], animationDelay: `${Math.random() * 1.6}s`, animationDuration: `${2.6 + Math.random() * 2.2}s`,
    '--derive': `${(Math.random() - 0.5) * 160}px`, '--tour': `${360 + Math.random() * 900}deg`, width: `${7 + Math.random() * 7}px`, height: `${9 + Math.random() * 9}px`
  })));
  return calme() ? null : <div class="confettis" aria-hidden="true">{grains.map((g, i) => <i key={i} style={g} />)}</div>;
}
