// Le point de départ : quel écran montrer, et la partie gardée dans le téléphone à chaque étape.
import { render } from 'preact';
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { Accueil } from './accueil.jsx';
import { Bouton, Feuille } from './elements.jsx';
import { meneurs, nouvellePartie, rejouer, reprendre, valable } from './jeu.js';
import { ecrire, lire } from './memoire.js';
import { Partie, nomManche } from './partie.jsx';
import { Memo, Regles } from './regles.jsx';
import { garderAllume } from './telephone.js';
import { installer } from './voisins.js';

const terminee = (p) => p.phase === 'fin' && (p.partage || meneurs(p).length === 1);

function Application() {
  const [garde, setGarde] = useState(() => { const p = lire('partie'); return valable(p) && !terminee(p) ? reprendre(p) : null; }); // une partie interrompue, proposée à l'accueil
  const [p, setP] = useState(null); const [feuille, setFeuille] = useState(null); const fermer = () => setFeuille(null);
  const poser = (q) => { ecrire('partie', q); setP(q); };
  const quitter = () => { setGarde(p && !terminee(p) ? reprendre(p) : null); setP(null); fermer(); };
  useEffect(() => garderAllume(!!p), [!!p]);
  const ecran = p ? [p.manche, p.departage, p.phase, p.tour, p.partage].join('-') : 'accueil'; useLayoutEffect(() => scrollTo(0, 0), [ecran]);
  return <>
    {p ? <Partie key={ecran} p={p} faire={(f) => poser(f(p))} menu={setFeuille} rejouer={() => poser(rejouer(p))} accueil={quitter} />
      : <Accueil enCours={garde && nomManche(garde).toLowerCase()} reprendre={() => poser(garde)} commencer={(noms) => poser(nouvellePartie(noms))} regles={() => setFeuille('regles')} />}
    {feuille === 'regles' && <Regles fermer={fermer} />}
    {feuille === 'memo' && <Memo fermer={fermer} />}
    {feuille === 'quitter' && <Feuille titre="Quitter la partie ?" fermer={fermer}><p>Elle reste gardée dans ce téléphone. Tu pourras la reprendre depuis l’accueil.</p><Bouton onClick={quitter}>Quitter</Bouton><Bouton sorte="clair" onClick={fermer}>Continuer à jouer</Bouton></Feuille>}
  </>;
}

installer();
render(<Application />, document.getElementById('app'));
