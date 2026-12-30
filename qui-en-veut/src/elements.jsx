// Les briques communes à tous les écrans.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { CARTES, HOTE } from './jeu.js';

export const classes = (...l) => l.filter(Boolean).join(' ');
export const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const enumerer = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`);
export const points = (n) => `${n}\u00a0point${n > 1 ? 's' : ''}`;
// Une couleur par joueur, toutes lisibles avec du texte foncé.
export const COULEURS = ['#ff93b4', '#6fcdf7', '#ffc53d', '#c3a8ff', '#7fdc8f', '#ffa07a', '#59d8c4', '#a9baff', '#e6bb93', '#d9d3e6'];

const ICONES = {
  croix: 'M6 6l12 12M18 6 6 18', coche: 'M4.5 12.5l5 5L19.5 7', pause: 'M8.5 5.5v13M15.5 5.5v13',
  hote: 'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-5h6v5', echange: 'M4 8.5h15M15 4.5l4 4-4 4M20 16H5M9 12l-4 4 4 4'
};
export const Icone = ({ nom, taille = 24 }) => <svg class="icone" viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"><path d={ICONES[nom]} /></svg>;

export const Bouton = ({ sorte = 'violet', children, ...p }) => <button type="button" class={classes('bouton', sorte)} {...p}>{children}</button>;
// Le bouton qui fait avancer. Il attend un instant avant de répondre : sans cela, un double tap ouvrirait l'écran secret du joueur suivant.
export function Avancer({ inactif, sorte = 'violet', children, ...p }) {
  const [pret, setPret] = useState(false); useEffect(() => { const i = setTimeout(() => setPret(true), 450); return () => clearTimeout(i); }, []);
  return <Bouton {...p} sorte={classes(sorte, inactif && 'inactif')} disabled={!pret || inactif}>{children}</Bouton>;
}

// La commande d'un client : l'affichette fluo du marché. Un objet : une étiquette attachée à sa ficelle.
export const Commande = ({ p, petite }) => <div class={classes('commande', petite && 'petite')}><p class="genre">Le client demande</p><p class="texte">{CARTES.commandes[p.commande]}</p></div>;
export const Objet = ({ carte, note, grand, choisi, nouveau, onClick }) => {
  const dedans = <span class="corps"><span class="texte">{CARTES.objets[carte]}</span>{note && <small>{note}</small>}</span>; const c = classes('objet', grand && 'grand', choisi && 'choisi', nouveau && 'nouveau');
  return onClick ? <button type="button" class={c} aria-pressed={!!choisi} onClick={onClick}>{dedans}{choisi && <Icone nom="coche" taille={28} />}</button> : <div class={c}>{dedans}</div>;
};

// La longueur du plus long mot d'un prénom : il ne doit pas être coupé.
export const plusLong = (nom) => Math.max(...nom.split(/[\s-]/).map((m) => m.length));
export const Joueur = ({ id, nom, children }) => <><i class="pastille" style={{ background: COULEURS[id] }} aria-hidden="true">{[...nom][0].toLocaleUpperCase('fr')}</i><span class={classes('nom', plusLong(nom) > 9 && 'long')}>{nom}{id === HOTE && <small class="hote"><Icone nom="hote" taille={17} />Hôte</small>}{children}</span></>;

// Une feuille par-dessus l'écran. Échap, un tap à côté ou la croix la ferment.
export function Feuille({ titre, fermer, children }) {
  const feuille = useRef(); const sortir = useRef(); sortir.current = fermer;
  useLayoutEffect(() => {
    const avant = document.activeElement; feuille.current.focus(); const touche = (e) => { if (e.key === 'Escape') sortir.current(); }; addEventListener('keydown', touche);
    document.documentElement.classList.add('fige'); return () => { removeEventListener('keydown', touche); document.documentElement.classList.remove('fige'); avant?.focus?.(); };
  }, []);
  return (
    <div class="voile" onClick={(e) => { if (e.target === e.currentTarget) fermer(); }}>
      <section class="feuille" role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1} ref={feuille}>
        <header><h2>{titre}</h2><button type="button" class="rond" aria-label="Fermer" onClick={fermer}><Icone nom="croix" /></button></header>{children}
      </section>
    </div>
  );
}

export function Confettis() {
  const [grains] = useState(() => Array.from({ length: 80 }, (_, i) => ({ left: `${Math.random() * 100}%`, background: ['#ff7a2e', '#cdf53f', ...COULEURS][i % 12], animationDelay: `${Math.random() * 1.5}s`, animationDuration: `${2.5 + Math.random() * 2}s`, width: `${8 + Math.random() * 7}px`, height: `${9 + Math.random() * 9}px`, '--derive': `${(Math.random() - 0.5) * 160}px`, '--tours': `${360 + Math.random() * 900}deg` })));
  return calme() ? null : <div class="confettis" aria-hidden="true">{grains.map((g, i) => <i key={i} style={g} />)}</div>;
}
