// Les briques communes à tous les écrans.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import QRCode from 'qrcode/lib/core/qrcode.js';
import { paysageDe } from '../donnees/paysages.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { montagnes } from './horizon.js';
import { ICONES } from './icones.js';
import { voitureDe } from './jeu.js';
import { CONTOUR, ENCRE, KANJI, LOGO } from './logo.js';
import { heure } from './partie.js';
import { initiale } from './textes.js';
import { enSVG } from './trace.js';
import { GARAGE, peindre } from './voiture.js';

// Redessine le composant à intervalle régulier, pour tout ce qui suit l'heure.
export function useTic(ms) { const [, f] = useState(0); useEffect(() => { const i = setInterval(() => f((n) => n + 1), ms); return () => clearInterval(i); }, [ms]); }
export const calme = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const classes = (...l) => l.filter(Boolean).join(' ');

export function Icone({ nom, taille = 24, ...p }) {
  const i = ICONES[nom] || ICONES.panneau;
  return <svg class={classes('icone', i.plein ? 'plein' : 'trait')} viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true" {...p}><path d={i.d} fill-rule={i.trous ? 'evenodd' : undefined} /></svg>;
}
export const Bouton = ({ sorte = 'rouge', icone, children, ...p }) => <button type="button" class={classes('bouton', sorte)} {...p}>{icone && <Icone nom={icone} />}<span>{children}</span></button>;
export const Lien = ({ icone, children, ...p }) => <button type="button" class="lien" {...p}>{icone && <Icone nom={icone} taille={20} />}<span>{children}</span></button>;
export const Entete = ({ retour, children }) => <header class="entete"><button type="button" class="rond" aria-label="Retour" onClick={retour}><Icone nom="retour" /></button><h1>{children}</h1></header>;

export const Logo = ({ taille = 88 }) => (
  <svg class="logo" viewBox="11 1 80 98" width={taille * 0.816} height={taille} aria-hidden="true">
    {LOGO.map(({ d, fond, trait, large }) => <path key={d} d={d} fill={fond || 'none'} stroke={trait} stroke-width={large} />)}<path d={CONTOUR} fill="none" stroke={ENCRE} stroke-width="3" stroke-linejoin="round" /></svg>
);

// Une voiture en volume : `metre` est le nombre de pixels par mètre ; `vue`, l'angle sous lequel on la regarde (de trois quarts avant si on ne dit rien).
export function autoSVG(voiture, couleur, vue = GARAGE, nuit = false) { const p = peindre(voiture, COULEURS_JOUEURS[couleur]?.fond || '#a9b0b9', vue, nuit); p.svg ||= enSVG(p.traces); return p; }
export function Auto({ voiture, couleur, metre, vue, ...p }) {
  const { boite: b, svg } = autoSVG(voiture, couleur, vue); const k = metre / 100;
  return <svg class="auto" width={b.l * k} height={b.h * k} viewBox={`${b.x} ${b.y} ${b.l} ${b.h}`} aria-hidden="true" {...p} dangerouslySetInnerHTML={{ __html: svg }} />;
}
// L'horizon d'un col : son ciel, ses montagnes sur trois plans, et la brume où elles se fondent.
const claire = (c, a) => `rgba(${[1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).join(', ')}, ${a})`;
export function Horizon({ col, children }) {
  const p = paysageDe(col); const plans = useMemo(() => p.plans.map((q) => enSVG(montagnes(q, 400, 100))), [p]);
  return (
    <div class={classes('horizon', p.nuit && 'nocturne')} style={{ background: `linear-gradient(${p.ciel[0]}, ${p.ciel[1]} 85%)` }} aria-hidden="true">
      {plans.map((svg, i) => <svg key={i} class={`plan plan-${i + 1}`} viewBox="0 0 400 100" preserveAspectRatio="none" dangerouslySetInnerHTML={{ __html: svg }} />)}
      <i class="brume" style={{ background: `linear-gradient(${claire(p.brume, 0)}, ${p.brume})` }} />{children}
    </div>
  );
}
export const nomAuto = (id) => { const v = voitureDe(id); return `${v.marque} ${v.modele}`; };

// Le jeton d'un joueur : sa couleur et son initiale.
export const Jeton = ({ j, taille = '' }) => <span class={classes('jeton', taille)} style={{ background: COULEURS_JOUEURS[j.couleur].fond, color: COULEURS_JOUEURS[j.couleur].encre }} aria-hidden="true">{initiale(j.nom)}</span>;
export const Nom = ({ children }) => <span class="nom">{children}</span>;

// Une note de 1 à 5, en points.
export const Note = ({ n }) => <span class="note" role="img" aria-label={`${n} sur 5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} class={i <= n ? 'oui' : ''} />)}</span>;
export const NOTES = [['acceleration', 'Accélération'], ['tenue', 'Tenue de route'], ['freinage', 'Freinage']];
export const Notes = ({ voiture }) => { const v = voitureDe(voiture); return <dl class="notes">{NOTES.map(([cle, nom]) => <div key={cle}><dt>{nom}</dt><dd><Note n={v[cle]} /></dd></div>)}</dl>; };

// Le chrono : un anneau qui se vide, calé sur l'heure du serveur, donc le même sur tous les téléphones.
export function Chrono({ fin, duree }) {
  useTic(250); const reste = Math.min(duree, Math.max(0, fin - heure())); const s = Math.ceil(reste / 1000); const tour = 2 * Math.PI * 20;
  return (
    <div class={classes('chrono', s <= 10 && 'presse')} role="timer" aria-label={`${s} secondes`}>
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" /><circle class="reste" cx="24" cy="24" r="20" stroke-dasharray={tour} stroke-dashoffset={tour * (1 - reste / duree)} transform="rotate(-90 24 24)" /></svg><b>{s}</b></div>
  );
}

// Le QR code est dessiné ici, sans passer par un site extérieur. Bordure blanche de quatre cases : les appareils photo en ont besoin.
export function CodeQR({ texte }) {
  const [n, d] = useMemo(() => {
    const { modules } = QRCode.create(texte, { errorCorrectionLevel: 'M' }); const cote = modules.size; let trace = '';
    for (let y = 0; y < cote; y++) for (let x = 0; x < cote; x++) if (modules.get(y, x)) { let l = 1; while (x + l < cote && modules.get(y, x + l)) l++; trace += `M${x + 4} ${y + 4}h${l}v1h-${l}z`; x += l - 1; }
    return [cote, trace];
  }, [texte]);
  return <svg class="qr" viewBox={`0 0 ${n + 8} ${n + 8}`} shape-rendering="crispEdges" role="img" aria-label="QR code pour rejoindre la partie"><path fill="#fff" d={`M0 0h${n + 8}v${n + 8}H0z`} /><path fill={ENCRE} d={d} /></svg>;
}
// Le code de la partie, sur une plaque d'immatriculation.
export const Kanji = ({ taille = 18 }) => <svg viewBox="24 13 44 42" width={taille} height={taille} aria-hidden="true"><path d={KANJI} fill="none" stroke="currentColor" stroke-width="4.4" /></svg>;
export const Plaque = ({ code }) => <p class="plaque" aria-label={`Code de la partie : ${[...code].join(' ')}`}><i aria-hidden="true"><Kanji /></i><b aria-hidden="true">{code}</b><i aria-hidden="true" /></p>;

// Une feuille qui monte du bas de l'écran. Échap, un tap à côté ou la croix la ferment.
export function Feuille({ titre, fermer, children }) {
  const feuille = useRef(); const avant = useRef();
  useLayoutEffect(() => {
    avant.current = document.activeElement; feuille.current?.focus();
    const touche = (ev) => { if (ev.key === 'Escape') fermer(); }; addEventListener('keydown', touche);
    return () => { removeEventListener('keydown', touche); avant.current?.focus?.(); };
  }, []);
  return (
    <div class="voile" onClick={(ev) => { if (ev.target === ev.currentTarget) fermer(); }}>
      <section class="feuille" role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1} ref={feuille}>
        <header><h2>{titre}</h2><button type="button" class="rond" aria-label="Fermer" onClick={fermer}><Icone nom="croix" /></button></header>{children}
      </section>
    </div>
  );
}
