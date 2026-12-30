// Les briques communes à tous les écrans.
import { useEffect, useRef, useState } from 'preact/hooks';

export const classes = (...l) => l.filter(Boolean).join(' ');
export const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Une couleur par joueur, toutes lisibles avec du texte noir. Le jaune n'y est pas : c'est celui des détours.
export const COULEURS = ['#ff8f6b', '#62c9f5', '#8fdd6d', '#cbaaff', '#ff9fc8', '#4fd8ba', '#ffb340', '#a9baff', '#d3e052', '#e6bb93'];

const ICONES = {
  croix: 'M6 6l12 12M18 6 6 18', coche: 'M4.500 12.500l5 5L19.500 7', moins: 'M5 12h14', aide: 'M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.100-1.500 2.300M12 18.300v.1',
  chef: 'M3.500 18.500h17M4.500 15 3.300 7.500l5 3.700L12 5l3.700 6.200 5-3.700L19.500 15z', porte: 'M14 4H5v16h9M10 12h10.500M17 8.500l3.500 3.500-3.500 3.500'
};
export const Icone = ({ nom, taille = 24 }) => <svg class="icone" viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"><path d={ICONES[nom]} /></svg>;

export const Bouton = ({ sorte = 'bleu', children, ...p }) => <button type="button" class={classes('bouton', sorte)} {...p}>{children}</button>;
// Le bouton qui fait avancer. Il attend un instant avant de répondre : sans cela, un double tap ouvrirait l'écran secret du joueur suivant.
export function Avancer({ inactif, children, ...p }) {
  const [pret, setPret] = useState(false); useEffect(() => { const i = setTimeout(() => setPret(true), 450); return () => clearTimeout(i); }, []);
  return <Bouton {...p} sorte={classes(p.sorte || 'bleu', inactif && 'inactif')} disabled={!pret || inactif}>{children}</Bouton>;
}

// La route qui fait un détour : c'est le dessin du jeu. Elle sert de titre, de minuteur et d'icône.
export const TRACE = 'M10 58C62 58 104 74 146 60C198 42 192 9 160 10C127 11 126 48 178 60C222 69 252 56 292 42';
export const Route = ({ reste, children }) => (
  <svg class="route" viewBox="0 0 320 84" aria-hidden="true">
    <path class="fond" d={TRACE} />
    <path class="avance" d={TRACE} pathLength="100" stroke-dasharray="100 100" stroke-dashoffset={reste === undefined ? 0 : 100 - reste * 100} />
    <path class="pointe" d="M282 31l14 9.500-9 14" />{children}
  </svg>
);

export const Situation = ({ children, petite }) => <div class={classes('panneau situation', petite && 'petite')}><p class="genre">Situation</p><p class="texte">{children}</p></div>;
export const Detour = ({ children, petite }) => <div class={classes('panneau detour', petite && 'petite')}><p class="genre">Ton détour</p><p class="texte">{children}</p></div>;
// La longueur du plus long mot d'un prénom : il ne doit pas être coupé.
export const plusLong = (nom) => Math.max(...nom.split(/[\s-]/).map((m) => m.length));
export const Joueur = ({ id, nom, chef, children }) => <><i class="pastille" style={{ background: COULEURS[id] }} aria-hidden="true">{[...nom][0].toLocaleUpperCase('fr')}</i><span class={classes('nom', plusLong(nom) > 9 && 'long')}>{nom}{chef && <small class="chef"><Icone nom="chef" taille={16} />Chef de table</small>}{children}</span></>;

// Une feuille par-dessus l'écran. Échap, un tap à côté ou la croix la ferment.
export function Feuille({ titre, fermer, children }) {
  const feuille = useRef();
  useEffect(() => {
    const avant = document.activeElement; feuille.current.focus(); const touche = (e) => { if (e.key === 'Escape') fermer(); }; addEventListener('keydown', touche);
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
  const [grains] = useState(() => Array.from({ length: 80 }, (_, i) => ({ left: `${Math.random() * 100}%`, background: ['#ffd21a', '#1646c9', ...COULEURS][i % 12], animationDelay: `${Math.random() * 1.500}s`, animationDuration: `${2.500 + Math.random() * 2}s`, width: `${8 + Math.random() * 7}px`, height: `${9 + Math.random() * 9}px`, '--derive': `${(Math.random() - 0.5) * 160}px`, '--tours': `${360 + Math.random() * 900}deg` })));
  return calme() ? null : <div class="confettis" aria-hidden="true">{grains.map((g, i) => <i key={i} style={g} />)}</div>;
}
