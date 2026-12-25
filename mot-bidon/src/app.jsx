// Le point de départ : quel écran montrer, et ce qui flotte par-dessus (dialogues, messages, coupure de réseau).
import { render } from 'preact';
import { useErrorBoundary } from 'preact/hooks';
import { RACINE } from './config.js';
import { Barre, Bouton, Feuille, Icone, Jeton, Lien, useTic } from './elements.jsx';
import { Accueil, Entrer, Invitation, Salon } from './entree.jsx';
import { CHRONO_ECLAIR, POINTS } from './jeu.js';
import { Annonce, Ecriture, Vote } from './manche.jsx';
import { M, cleEcran, codeAdresse, chercher, demarrer, dialogue, quitter, retirer, retourSalon, situation, sortir, useJeu } from './partie.js';
import { ImagePodium, Classement, Podium, Revelation } from './resultats.jsx';
import { MAX_MOTS } from './textes.js';
import { installer } from './voisins.js';

const fermer = () => dialogue(null);

const Regles = () => (
  <Feuille titre="Comment on joue&nbsp;?" fermer={fermer}>
    <ol class="regles">
      <li><b>Un mot bidon apparaît</b><p>Il n’existe pas, donc personne ne sait ce qu’il veut dire. C’est normal.</p></li>
      <li><b>Invente sa définition</b><p>{MAX_MOTS} mots maximum, avant la fin du chrono. Rien d’envoyé&nbsp;? Tu passes la manche.</p></li>
      <li><b>Vote pour la vraie</b><p>La définition officielle se cache parmi celles des joueurs. Désigne aussi la plus drôle.</p></li>
      <li><b>Marque des points</b><ul class="bareme"><li><b class="plus">+{POINTS.trouve}</b> si tu trouves la définition officielle</li><li><b class="plus">+{POINTS.bluff}</b> par joueur qui vote pour la tienne</li><li><b class="plus">+{POINTS.drole}</b> si la tienne est élue la plus drôle</li></ul></li>
    </ol>
    <p class="astuce"><Icone nom="eclair" /><span><b>Manche éclair</b>&nbsp;: une fois par partie, sans prévenir, {CHRONO_ECLAIR}&nbsp;secondes pour écrire.</span></p>
    <p class="astuce"><Icone nom="drapeau" /><span><b>Manche finale</b>&nbsp;: tous les points comptent double.</span></p>
    <Bouton onClick={fermer}>Compris&nbsp;!</Bouton>
  </Feuille>
);
function Menu() {
  const { e, jeSuisHote } = situation();
  return <Feuille titre="Menu" fermer={fermer}><div class="menu">
    <Bouton sorte="clair" icone="ajouter" onClick={() => dialogue('inviter')}>Inviter un joueur</Bouton>
    <Bouton sorte="clair" icone="livre" onClick={() => dialogue('regles')}>Comment on joue&nbsp;?</Bouton>
    {jeSuisHote && e.phase !== 'salon' && <Bouton sorte="clair" icone="reglages" onClick={() => dialogue('salon')}>Revenir au salon</Bouton>}
    <Bouton sorte="clair" icone="porte" onClick={() => dialogue('quitter')}>Quitter la partie</Bouton></div></Feuille>;
}
const Confirmer = ({ titre, oui, action, children }) => <Feuille titre={titre} fermer={fermer}><p>{children}</p><div class="actions"><Bouton onClick={action}>{oui}</Bouton><Bouton sorte="clair" onClick={fermer}>Annuler</Bouton></div></Feuille>;

function Dialogues() {
  const [quoi, id] = (M.dialogue || '').split(':');
  if (quoi === 'regles') return <Regles />;
  if (!M.salle || !M.id) return null;
  if (quoi === 'menu') return <Menu />;
  if (quoi === 'inviter') return <Feuille titre="Inviter un joueur" fermer={fermer}><Invitation /></Feuille>;
  if (quoi === 'quitter') return <Confirmer titre="Quitter la partie&nbsp;?" oui="Quitter" action={quitter}>La partie continue sans toi. Tu pourras revenir avec le code {M.code} et le même pseudo.</Confirmer>;
  if (quoi === 'salon') return <Confirmer titre="Revenir au salon&nbsp;?" oui="Arrêter la partie" action={() => { fermer(); retourSalon(); }}>La partie en cours s’arrête pour tout le monde, et ses points sont perdus.</Confirmer>;
  if (quoi === 'retirer' && M.salle.joueurs[id]) return <Confirmer titre={`Retirer ${M.salle.joueurs[id].nom}\u00a0?`} oui="Retirer" action={() => retirer(id)}>Ce joueur sort de la salle. Il pourra revenir avec le code.</Confirmer>;
  if (quoi === 'image') return <ImagePodium />;
  return null;
}

// Le jeu est en ligne, mais sa base de données n'est pas prête : c'est à l'organisateur d'agir, pas aux joueurs.
const Panne = () => (
  <main class="ecran panne"><Icone nom="panneau" taille={72} />
    <h1>Le jeu n’est pas encore branché</h1>
    <p>{M.panne === 'absente' ? 'Sa base de données temps réel n’a pas encore été créée.' : `Sa base de données existe, mais ses règles n’autorisent pas encore le chemin «\u00a0${RACINE}\u00a0».`}</p>
    <p>Tu as mis ce jeu en ligne&nbsp;? La marche à suivre tient en deux étapes, dans le fichier <a href="https://github.com/Teij2089/neuvieme-source/blob/main/mot-bidon/README.md">mot-bidon/README.md</a>.</p>
    <Bouton icone="rejouer" onClick={() => { M.panne = null; const c = codeAdresse(); if (c) chercher(c); else sortir(); }}>Réessayer</Bouton></main>
);
const Patiente = () => <main class="ecran panne"><div class="dos tourne" aria-hidden="true"><span>Mot<br />Bidon&nbsp;!</span></div><p role="status">On cherche la salle {M.code}…</p><Lien icone="retour" onClick={() => sortir()}>Annuler</Lien></main>;

const Partie = () => {
  const { e, t } = situation();
  if (e.phase === 'salon') return <Salon />;
  if (e.phase === 'ecriture') return t < e.debut + e.intro ? <Annonce /> : <Ecriture />;
  if (e.phase === 'vote') return <Vote key={cleEcran(e)} />;
  if (e.phase === 'revelation') return <Revelation key={cleEcran(e)} />;
  if (e.phase === 'classement') return <Classement key={cleEcran(e)} />;
  return <Podium key={cleEcran(e)} />;
};

function Application() {
  useJeu(); useTic(250); const [erreur, reprendre] = useErrorBoundary((e) => console.error(e));
  if (erreur) return <main class="ecran panne"><h1>Oups, l’écran s’est emmêlé</h1><p>Ta place et tes points sont gardés.</p><Bouton icone="rejouer" onClick={() => { reprendre(); location.reload(); }}>Recharger la page</Bouton></main>;
  const coupe = !!M.salle && M.coupure > 0 && Date.now() - M.coupure > 1500;
  return <>
    {coupe && <p class="coupure" role="alert">Connexion perdue. On essaie de revenir…</p>}
    {M.panne ? <Panne /> : !M.code ? <Accueil /> : M.salle === undefined ? <Patiente /> : !M.salle?.joueurs?.[M.id] || M.salle.joueurs[M.id].parti ? <Entrer /> : <Partie />}
    <Dialogues />
    <div class="message" role="status">{M.message && <p>{M.message}</p>}</div>
  </>;
}

demarrer(); installer();
render(<Application />, document.getElementById('app'));
