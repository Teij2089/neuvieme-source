// Le point de départ : quel écran montrer, et la partie gardée dans le téléphone à chaque étape.
import { render } from 'preact';
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { Accueil, MiseEnPlace } from './accueil.jsx';
import { Bouton, Feuille } from './elements.jsx';
import { nouvellePartie, rejouer, reprendre, terminee, valable } from './jeu.js';
import { ecrire, lire } from './memoire.js';
import { Partie, Points, nomCommande } from './partie.jsx';
import { Guide, Regles } from './regles.jsx';
import { garderAllume } from './telephone.js';
import { installer } from './voisins.js';

function Application() {
  const [garde, setGarde] = useState(() => { const p = lire('partie'); return valable(p) && !terminee(p) ? reprendre(p) : null; }); // une partie interrompue, proposée à l'accueil
  const [p, setP] = useState(null); const [place, setPlace] = useState(false); const [feuille, setFeuille] = useState(null); const fermer = () => setFeuille(null);
  const poser = (q) => { ecrire('partie', q); setP(q); };
  const quitter = () => { setGarde(p && !terminee(p) ? reprendre(p) : null); setP(null); setPlace(false); fermer(); };
  const retourPause = () => setFeuille(p ? 'pause' : null); // les règles ouvertes pendant la pause ramènent à la pause
  useEffect(() => garderAllume(!!p), [!!p]);
  const ecran = p ? [p.numero, p.departage, p.phase, p.tour, p.partage].join('-') : place ? 'place' : 'accueil'; useLayoutEffect(() => scrollTo(0, 0), [ecran]);
  return <>
    {p ? <Partie key={ecran} p={p} faire={(f) => poser(f(p))} pause={() => setFeuille('pause')} rejouer={() => poser(rejouer(p))} accueil={quitter} />
      : place ? <MiseEnPlace retour={() => setPlace(false)} commencer={(noms, mode) => poser(nouvellePartie(noms, { mode }))} />
        : <Accueil enCours={garde && nomCommande(garde).toLowerCase()} reprendre={() => poser(garde)} jouer={() => setPlace(true)} ouvrir={setFeuille} />}
    {feuille === 'regles' && <Regles key="regles" fermer={retourPause} />}
    {feuille === 'guide' && <Guide key="guide" fermer={retourPause} />}
    {feuille === 'pause' && <Feuille key="pause" titre="Pause" fermer={fermer}>
      <Points p={p} /><Bouton onClick={fermer}>Continuer à jouer</Bouton>
      <div class="duo"><Bouton sorte="discret" onClick={() => setFeuille('regles')}>Règles</Bouton><Bouton sorte="discret" onClick={() => setFeuille('guide')}>Guide de l’hôte</Bouton></div>
      <Bouton sorte="discret" onClick={quitter}>Quitter la partie</Bouton><p class="aide">Si tu quittes, la partie reste gardée dans ce téléphone. Tu pourras la reprendre depuis l’accueil.</p>
    </Feuille>}
  </>;
}

installer();
render(<Application />, document.getElementById('app'));
