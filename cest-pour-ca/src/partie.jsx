// Les écrans d'une partie, dans l'ordre d'une manche.
import { useEffect, useRef, useState } from 'preact/hooks';
import { Avancer, Bouton, COULEURS, Confettis, Detour, Feuille, Icone, Joueur, Route, Situation, classes, plusLong } from './elements.jsx';
import { CARTES, JETONS, MANCHES, SECONDES, cacherDetour, candidats, chefSuivant, classement, demarrerMinuteur, departager, distribuer, garderEgalite, joueurActuel, mancheSuivante, meneurs, ouvrirVote, passerAuVote, voirDetour, voter } from './jeu.js';
import { carillon, preparerSon } from './telephone.js';

export const nomManche = (p) => (p.departage ? 'Départage' : `Manche ${p.manche + 1} sur ${MANCHES}`);
const enumerer = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l.at(-1)}`);
const points = (n) => `${n}\u00a0point${n > 1 ? 's' : ''}`;
const texteSituation = (p) => CARTES.situations[p.situation]; const texteDetour = (p, j) => CARTES.detours[p.detours[j]];

const Ecran = ({ p, menu, classe, fond, children }) => (
  <main class={classes('ecran', classe)} style={fond && { '--fond': fond }}>
    <header class="barre"><button type="button" class="rond" aria-label="Quitter la partie" onClick={() => menu('quitter')}><Icone nom="porte" /></button><p>{nomManche(p)}</p><button type="button" class="memo" onClick={() => menu('memo')}>Mémo</button></header>{children}
  </main>
);
// Un prénom en très grand, sans jamais couper un mot : la taille suit le mot le plus long.
const Grand = ({ children }) => <b class="grand" style={{ '--lettres': plusLong(children) + 1 }}>{children}</b>;
// Le titre reçoit le focus à chaque nouvel écran, pour les lecteurs d'écran.
const Titre = ({ children }) => { const t = useRef(); useEffect(() => { t.current.focus({ preventScroll: true }); }, []); return <h1 tabIndex={-1} ref={t}>{children}</h1>; };

const DebutManche = ({ p, faire, menu }) => (
  <Ecran p={p} menu={menu} classe="debut">
    <Titre>{p.departage ? `${enumerer(p.ordre.map((j) => p.joueurs[j]))} se départagent` : 'Que s’est-il passé ?'}</Titre>
    <Situation>{texteSituation(p)}</Situation>
    <p class="ligne"><Joueur id={p.chef} nom={p.joueurs[p.chef]} chef /></p>
    <p>{p.joueurs[p.chef]} lit la situation à voix haute, et parlera en premier.{p.departage > 0 && ' Toute la table votera.'}</p>
    <footer><Avancer onClick={() => faire(distribuer)}>Distribuer les détours</Avancer></footer>
  </Ecran>
);

const Passe = ({ p, faire, menu, vote }) => {
  const j = joueurActuel(p);
  return <Ecran p={p} menu={menu} classe="passe" fond={COULEURS[j]}>
    <Titre><span>Passe le téléphone à</span> <Grand>{p.joueurs[j]}</Grand></Titre>
    <p>{vote ? `${p.joueurs[j]}, tu as ${JETONS} jetons à donner, à l’abri des regards.` : `${p.joueurs[j]}, vérifie que personne d’autre ne voit l’écran.`}</p>
    <footer><Avancer sorte="noir" onClick={() => faire(vote ? ouvrirVote : voirDetour)}>{vote ? 'Voter' : 'Voir mon détour'}</Avancer></footer>
  </Ecran>;
};

function MonDetour({ p, faire, menu }) {
  const j = joueurActuel(p); const [, tic] = useState(0); const [sonne, setSonne] = useState(false); const reste = p.fin === null ? SECONDES * 1000 : Math.max(0, Math.min(SECONDES * 1000, p.fin - Date.now())); const fini = reste === 0;
  useEffect(() => {
    if (p.fin === null || p.fin <= Date.now()) return undefined;
    const pas = setInterval(() => tic((n) => n + 1), 200); const cloche = setTimeout(() => { clearInterval(pas); tic((n) => n + 1); setSonne(true); carillon(); }, p.fin - Date.now() + 5);
    return () => { clearInterval(pas); clearTimeout(cloche); };
  }, [p.fin]);
  const s = Math.ceil(reste / 1000);
  return (
    <Ecran p={p} menu={menu} classe={classes('mon-detour', sonne && 'sonne')}>
      <Titre><span class="lu">{p.joueurs[j]}, voici ton détour</span></Titre>
      <Situation petite>{texteSituation(p)}</Situation>
      <Detour>{texteDetour(p, j)}</Detour>
      <div class={classes('minuteur', fini && 'fini', !fini && s <= 5 && 'presse')}><Route reste={reste / (SECONDES * 1000)} /><p role="timer">{fini ? 'Temps écoulé !' : <><b>{s}</b> secondes</>}</p></div>
      <p class="aide">{p.fin === null ? 'Explique la situation en une seule phrase, avec ces mots dedans.' : fini ? 'Garde ta phrase en tête. Tu la diras tout à l’heure.' : 'Une seule phrase, avec les mots du détour tels quels.'}</p>
      <footer>{p.fin === null ? <Avancer key="go" onClick={() => { preparerSon(); faire((q) => demarrerMinuteur(q, Date.now())); }}>Lancer les {SECONDES} secondes</Avancer>
        : <Avancer key="ok" sorte={fini ? 'bleu' : 'clair'} onClick={() => faire(cacherDetour)}>{fini ? 'Cacher mon détour' : 'J’ai ma phrase, cacher'}</Avancer>}</footer>
    </Ecran>
  );
}

function Lecture({ p, faire, menu }) {
  const [oubli, setOubli] = useState(null); const [vu, setVu] = useState(false); const fermer = () => { setOubli(null); setVu(false); };
  return (
    <Ecran p={p} menu={menu} classe="lecture">
      <Titre>Chacun dit sa phrase</Titre>
      <Situation petite>{texteSituation(p)}</Situation>
      <ol class="liste">{p.ordre.map((j, i) => <li key={j}><b class="rang">{i + 1}</b><Joueur id={j} nom={p.joueurs[j]} chef={j === p.chef} /><button type="button" class="revoir" aria-label={`${p.joueurs[j]} a oublié son détour`} onClick={() => setOubli(j)}>Oublié ?</button></li>)}</ol>
      <p class="aide">Une phrase chacun, dans cet ordre. On écoute, on rit, mais on ne commente pas avant le vote.</p>
      <footer><Avancer onClick={() => faire(passerAuVote)}>Tout le monde a parlé : au vote</Avancer></footer>
      {oubli !== null && <Feuille titre={`Pour ${p.joueurs[oubli]} seulement`} fermer={fermer}>{vu ? <><Detour>{texteDetour(p, oubli)}</Detour><Bouton onClick={fermer}>Cacher mon détour</Bouton></> : <><p>Passe le téléphone à {p.joueurs[oubli]} avant d’afficher sa carte.</p><Bouton sorte="noir" onClick={() => setVu(true)}>Revoir mon détour</Bouton></>}</Feuille>}
    </Ecran>
  );
}

const Jeton = ({ vide }) => <i class={classes('jeton', vide && 'vide')} aria-hidden="true" />;
function Vote({ p, faire, menu }) {
  const j = joueurActuel(p); const [choix, setChoix] = useState([]); const reste = JETONS - choix.length;
  const donner = (c) => setChoix((l) => (l.length < JETONS ? [...l, c] : l)); const reprendre = (c) => setChoix((l) => { const i = l.lastIndexOf(c); return l.filter((_, k) => k !== i); });
  return (
    <Ecran p={p} menu={menu} classe="vote">
      <Titre>{p.joueurs[j]}, donne tes {JETONS} jetons</Titre>
      <p class="reserve" role="status"><span aria-hidden="true">{Array.from({ length: JETONS }, (_, i) => <Jeton key={i} vide={i >= reste} />)}</span>{reste ? `Encore ${reste} jeton${reste > 1 ? 's' : ''} à donner` : 'Tous tes jetons sont donnés'}</p>
      <ul class="candidats">{candidats(p, j).map((c) => { const n = choix.filter((x) => x === c).length; return (
        <li key={c} class={classes(n > 0 && 'choisi')}>
          <button type="button" class="donner" disabled={!reste} aria-label={`Donner un jeton à ${p.joueurs[c]}${n ? `, qui en a ${n}` : ''}`} onClick={() => donner(c)}><Joueur id={c} nom={p.joueurs[c]}>{n > 0 && <span class="recus">{Array.from({ length: n }, (_, i) => <Jeton key={i} />)}</span>}</Joueur></button>
          {n > 0 && <button type="button" class="rond" aria-label={`Reprendre un jeton à ${p.joueurs[c]}`} onClick={() => reprendre(c)}><Icone nom="moins" /></button>}
        </li>); })}</ul>
      <p class="aide">Touche un nom pour lui donner un jeton. Les deux peuvent aller au même joueur.</p>
      <footer><Avancer inactif={reste > 0} onClick={() => faire((q) => voter(q, choix))}>Valider mon vote</Avancer></footer>
    </Ecran>
  );
}

const Tableau = ({ p }) => (
  <ol class="liste tableau">{classement(p).map((l) => <li key={l.id} class={classes(l.rang === 1 && 'tete')}><b class="rang">{l.rang}</b><Joueur id={l.id} nom={l.nom}>{l.id in p.detours && <small>{texteDetour(p, l.id)}</small>}</Joueur><span class="gain">+{l.gain}</span><b class="total">{l.points}<span class="lu"> points</span></b></li>)}</ol>
);

const Scores = ({ p, faire, menu }) => (
  <Ecran p={p} menu={menu} classe="scores">
    <Titre>Le classement</Titre><Tableau p={p} />
    <p class="aide">Sous chaque nom, le détour de la manche. À la prochaine, {p.joueurs[chefSuivant(p)]} sera chef de table.</p>
    <footer><Avancer onClick={() => faire((q) => mancheSuivante(q))}>Manche {p.manche + 2}</Avancer></footer>
  </Ecran>
);

function Fin({ p, faire, menu, rejouer, accueil }) {
  const tete = meneurs(p); const noms = enumerer(tete.map((j) => p.joueurs[j])); const total = points(p.points[tete[0]]);
  if (tete.length > 1 && !p.partage) return (
    <Ecran p={p} menu={menu} classe="fin">
      <div class="annonce"><Titre>Égalité en tête !</Titre><p>{noms} ont {total}.</p></div><Tableau p={p} />
      <footer><Avancer sorte="jaune" onClick={() => faire((q) => departager(q))}>Jouer un départage</Avancer><Bouton sorte="clair" onClick={() => faire(garderEgalite)}>Partager la victoire</Bouton></footer>
    </Ecran>
  );
  return (
    <main class="ecran fin gagne"><Confettis />
      <div class="annonce"><Titre><Grand>{noms}</Grand> <span>{tete.length > 1 ? 'gagnent ensemble !' : 'gagne la partie !'}</span></Titre><Route /><p>{tete.length > 1 ? `${total} chacun.` : `${total}. L’explication la plus tordue, c’est pour ça !`}</p></div>
      <Tableau p={p} />
      <footer><Avancer onClick={rejouer}>Rejouer ensemble</Avancer><Bouton sorte="clair" onClick={accueil}>Changer les joueurs</Bouton></footer>
    </main>
  );
}

export const Partie = (props) => {
  const { p } = props;
  switch (p.phase) {
    case 'situation': return <DebutManche {...props} />;
    case 'passe-detour': return <Passe {...props} />;
    case 'detour': return <MonDetour {...props} />;
    case 'lecture': return <Lecture {...props} />;
    case 'passe-vote': return <Passe {...props} vote />;
    case 'vote': return <Vote {...props} />;
    case 'scores': return <Scores {...props} />;
    default: return <Fin {...props} />;
  }
};
