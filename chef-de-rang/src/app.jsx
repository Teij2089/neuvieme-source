// Le point de départ : quel écran montrer, et ce qui flotte par-dessus (dialogues, messages, coupure de réseau).
import { render } from 'preact';
import { useErrorBoundary, useState } from 'preact/hooks';
import { debloque } from './acces.js';
import { RACINE } from './config.js';
import { Bouton, Dessin, Feuille, Icone, Lien, useTic } from './elements.jsx';
import { Accueil, Entrer, Invitation, Salon, Verrou } from './entree.jsx';
import { BUT, FAMILLES, NIVEAUX, ORDRE_FAMILLES, POURBOIRE } from './jeu.js';
import { Podium, Table } from './jeu.jsx';
import { M, cleEcran, codeAdresse, chercher, demarrer, dialogue, quitter, retirer, retourSalon, situation, sortir, useJeu } from './partie.js';
import { installer } from './voisins.js';

const fermer = () => dialogue(null);

const Regles = () => (
  <Feuille titre="Comment on joue&nbsp;?" fermer={fermer}>
    <p>Complète ton menu secret avec les ingrédients du marché. Le premier à {BUT}&nbsp;points met fin à la partie.</p>
    <ul class="familles">{ORDRE_FAMILLES.map((f) => <li key={f} class={'f' + f}><Dessin famille={f} />{FAMILLES[f].un}</li>)}</ul>
    <ol class="regles">
      <li><b>Le marché</b><p>Le chef de rang révèle les ingrédients&nbsp;: une carte de plus que de joueurs.</p></li>
      <li><b>Le sens du service</b><p>Il choisit le sens. Il est toujours servi en premier&nbsp;; les autres suivent.</p></li>
      <li><b>Le service</b><p>Chacun, à son tour, prend une carte. Tout le monde voit ton garde-manger, mais toi seul vois ton menu. La carte qui reste est défaussée.</p></li>
      <li><b>Les menus servis</b><p>Juste après avoir pris ta carte, si ton menu est complet, tu le sers&nbsp;: c’est obligatoire. Les cartes utilisées partent, et tu reçois un menu plus exigeant.</p>
        <ul class="bareme">{Object.values(NIVEAUX).map((n) => <li key={n.nom}><b class="plus">+{n.points}</b> {n.nom}</li>)}<li><b class="plus">+{POURBOIRE}</b> de pourboire au chef de rang, pour chaque menu servi par un autre joueur</li></ul></li>
    </ol>
    <p class="astuce"><Icone nom="toque" /><span>Le plus jeune est le premier chef de rang. Le rôle passe ensuite au joueur suivant, dans le sens des aiguilles d’une montre, à chaque manche.</span></p>
    <p class="astuce"><Icone nom="etoile" /><span>On ne sert qu’un menu par manche. Un nouveau menu déjà complet attend la manche suivante.</span></p>
    <p class="astuce"><Icone nom="couronne" /><span>La partie s’arrête à la fin de la manche où un joueur atteint {BUT}&nbsp;points. À égalité en tête, le premier servi de la dernière manche l’emporte.</span></p>
    <p class="astuce"><Icone nom="rejouer" /><span>La pioche est vide&nbsp;? La défausse est mélangée pour la refaire. S’il n’y a plus assez de cartes pour remplir le marché, les derniers ne prennent rien, et c’est la dernière manche.</span></p>
    <Bouton onClick={fermer}>Compris&nbsp;!</Bouton>
  </Feuille>
);
function Menu() {
  const { e, jeSuisHote, joueurs } = situation(); const enJeu = e.phase !== 'salon';
  return <Feuille titre="Menu" fermer={fermer}><div class="menu">
    <Bouton sorte="clair" icone="ajouter" onClick={() => dialogue('inviter')}>Inviter un joueur</Bouton>
    <Bouton sorte="clair" icone="livre" onClick={() => dialogue('regles')}>Comment on joue&nbsp;?</Bouton>
    {jeSuisHote && enJeu && <Bouton sorte="clair" icone="retour" onClick={() => dialogue('salon')}>Revenir au salon</Bouton>}
    <Bouton sorte="clair" icone="porte" onClick={() => dialogue('quitter')}>Quitter la partie</Bouton>
    {jeSuisHote && enJeu && joueurs.filter((j) => j.id !== M.id).map((j) => <Lien key={j.id} icone="croix" onClick={() => dialogue('retirer:' + j.id)}>Retirer {j.nom}</Lien>)}</div></Feuille>;
}
const Confirmer = ({ titre, oui, action, children }) => <Feuille titre={titre} fermer={fermer}><p>{children}</p><div class="actions"><Bouton onClick={action}>{oui}</Bouton><Bouton sorte="clair" onClick={fermer}>Annuler</Bouton></div></Feuille>;

function Dialogues() {
  const [quoi, id] = (M.dialogue || '').split(':');
  if (quoi === 'regles') return <Regles />;
  if (!M.salle || !M.id) return null;
  if (quoi === 'menu') return <Menu />;
  if (quoi === 'inviter') return <Feuille titre="Inviter un joueur" fermer={fermer}><Invitation /></Feuille>;
  if (quoi === 'quitter') return <Confirmer titre="Quitter la partie&nbsp;?" oui="Quitter" action={quitter}>Ta place est gardée jusqu’à la fin de la manche&nbsp;: reviens avec le code {M.code} et le même pseudo. Ensuite, la partie continue sans toi.</Confirmer>;
  if (quoi === 'salon') return <Confirmer titre="Revenir au salon&nbsp;?" oui="Arrêter la partie" action={() => { fermer(); retourSalon(); }}>La partie en cours s’arrête pour tout le monde, et ses points sont perdus.</Confirmer>;
  if (quoi === 'retirer' && M.salle.joueurs[id]) return <Confirmer titre={`Retirer ${M.salle.joueurs[id].nom}\u00a0?`} oui="Retirer" action={() => retirer(id)}>Ce joueur sort de la salle. À la fin de la manche, sa place se libère et ses cartes partent à la défausse. À moins de trois joueurs, la partie s’arrête.</Confirmer>;
  return null;
}

// Le jeu est en ligne, mais sa base de données n'est pas prête : c'est à l'organisateur d'agir, pas aux joueurs.
const Panne = () => (
  <main class="ecran panne"><Icone nom="panneau" taille={72} />
    <h1>Le jeu n’est pas encore branché</h1>
    <p>{M.panne === 'absente' ? 'Sa base de données temps réel est introuvable.' : `Sa base de données existe, mais ses règles n’autorisent pas encore le chemin «\u00a0${RACINE}\u00a0».`}</p>
    <p>Tu as mis ce jeu en ligne&nbsp;? La marche à suivre est dans le fichier <a href="https://github.com/Teij2089/neuvieme-source/blob/main/chef-de-rang/README.md">chef-de-rang/README.md</a>.</p>
    <Bouton icone="rejouer" onClick={() => { M.panne = null; const c = codeAdresse(); if (c) chercher(c); else sortir(); }}>Réessayer</Bouton></main>
);
const Patiente = () => <main class="ecran panne"><Icone nom="toque" taille={84} /><p role="status">On cherche la salle {M.code}…</p><Lien icone="retour" onClick={() => sortir()}>Annuler</Lien></main>;

const Partie = () => { const { e } = situation(); return e.phase === 'salon' || !e.places ? <Salon /> : e.phase === 'podium' ? <Podium key={cleEcran(e)} /> : <Table />; };

function Application() {
  useJeu(); useTic(500); const [ouvert, setOuvert] = useState(debloque); const [erreur, reprendre] = useErrorBoundary((e) => console.error(e));
  if (erreur) return <main class="ecran panne"><h1>Oups, l’écran s’est emmêlé</h1><p>Ta place et tes points sont gardés.</p><Bouton icone="rejouer" onClick={() => { reprendre(); location.reload(); }}>Recharger la page</Bouton></main>;
  if (!ouvert) return <Verrou ouvrir={() => { setOuvert(true); demarrer(); }} />; // rien ne se connecte avant le code d'accès
  const coupe = !!M.salle && M.coupure > 0 && Date.now() - M.coupure > 1500;
  return <>
    {coupe && <p class="coupure" role="alert">Connexion perdue. On essaie de revenir…</p>}
    {M.panne ? <Panne /> : !M.code ? <Accueil /> : M.salle === undefined ? <Patiente /> : !M.salle?.joueurs?.[M.id] || M.salle.joueurs[M.id].parti ? <Entrer /> : <Partie />}
    <Dialogues />
    <div class="message" role="status">{M.message && <p>{M.message}</p>}</div>
  </>;
}

if (debloque()) demarrer();
installer();
render(<Application />, document.getElementById('app'));
