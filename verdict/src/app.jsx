// Le point de départ : quel écran montrer, et ce qui flotte par-dessus (dialogues, messages, coupure de réseau).
import { render } from 'preact';
import { useErrorBoundary, useState } from 'preact/hooks';
import { debloque } from './acces.js';
import { RACINE } from './config.js';
import { Bouton, Feuille, Icone, Lien, useTic } from './elements.jsx';
import { Accueil, Entrer, Invitation, Salon, Verrou } from './entree.jsx';
import { MIN_JOUEURS, OBJECTIONS, POINTS } from './jeu.js';
import { Objection, Podium, Proces } from './proces.jsx';
import { M, cleEcran, codeAdresse, chercher, demarrer, dialogue, quitter, retirer, retourSalon, situation, sortir, useJeu } from './partie.js';
import { couperSon, muet } from './sons.js';
import { installer } from './voisins.js';

const fermer = () => dialogue(null);

const Regles = () => (
  <Feuille titre="Comment on joue&nbsp;?" fermer={fermer}>
    <p>À chaque manche, un procès ridicule. Un accusé, un juge, un procureur, un avocat, et les autres sont témoins. Les rôles tournent.</p>
    <ol class="regles">
      <li><b>L’acte d’accusation</b><p>Le juge le lit à voix haute, avec le plus grand sérieux.</p></li>
      <li><b>L’accusation</b><p>Le procureur joue un argument parmi trois, et charge l’accusé.</p></li>
      <li><b>Les témoins</b><p>Chacun a une preuve secrète. Il la présente quand le juge lui donne la parole.</p></li>
      <li><b>La défense</b><p>L’avocat joue un argument parmi trois, et sauve ce qu’il peut.</p></li>
      <li><b>Le dernier mot</b><p>L’accusé choisit sa réplique parmi trois.</p></li>
      <li><b>Le vote</b><p>Tout le monde vote, même l’accusé. À égalité, la voix du juge l’emporte.</p></li>
    </ol>
    <ul class="bareme"><li><b class="plus">+{POINTS.acquitte}</b> Acquitté&nbsp;: pour l’accusé et pour l’avocat</li><li><b class="plus">+{POINTS.condamne}</b> Coupable&nbsp;: pour le procureur</li><li><b class="plus">+{POINTS.preuve}</b> Pour chaque témoin qui a présenté sa preuve</li></ul>
    <p class="astuce"><Icone nom="juge" /><span>Le juge peut crier «&nbsp;Objection&nbsp;!&nbsp;» {OBJECTIONS}&nbsp;fois par manche. Ça ne sert à rien, sauf à faire trembler tous les téléphones.</span></p>
    <p class="astuce"><Icone nom="temoin" /><span>À {MIN_JOUEURS} joueurs, il n’y a pas de témoin&nbsp;: on passe tout de suite à la défense.</span></p>
    <p class="astuce"><Icone nom="rejouer" /><span>Quand le sablier est vide, le jeu avance tout seul. Si personne n’a choisi de carte, il en tire une au hasard.</span></p>
    <Bouton onClick={fermer}>Compris&nbsp;!</Bouton>
  </Feuille>
);
function Menu() {
  const { e, jeSuisHote, joueurs } = situation(); const enJeu = e.phase !== 'salon';
  return <Feuille titre="Menu" fermer={fermer}><div class="menu">
    <Bouton sorte="clair" icone="ajouter" onClick={() => dialogue('inviter')}>Inviter un joueur</Bouton>
    <Bouton sorte="clair" icone="livre" onClick={() => dialogue('regles')}>Comment on joue&nbsp;?</Bouton>
    <Bouton sorte="clair" icone={muet() ? 'muet' : 'son'} aria-pressed={!muet()} onClick={() => { couperSon(!muet()); dialogue('menu'); }}>{muet() ? 'Remettre le son' : 'Couper le son'}</Bouton>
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
  if (quoi === 'quitter') return <Confirmer titre="Quitter la partie&nbsp;?" oui="Quitter" action={quitter}>La partie continue sans toi. Pour revenir avec tes points, entre le code {M.code} avec le même pseudo.</Confirmer>;
  if (quoi === 'salon') return <Confirmer titre="Revenir au salon&nbsp;?" oui="Arrêter la partie" action={() => { fermer(); retourSalon(); }}>La partie en cours s’arrête pour tout le monde, et ses points sont perdus.</Confirmer>;
  if (quoi === 'retirer' && M.salle.joueurs[id]) return <Confirmer titre={`Retirer ${M.salle.joueurs[id].nom}\u00a0?`} oui="Retirer" action={() => retirer(id)}>Ce joueur sort de la salle, et sa place se libère à la fin de la manche. À moins de {MIN_JOUEURS} joueurs, la partie s’arrête là.</Confirmer>;
  return null;
}

// Le jeu est en ligne, mais sa base de données n'est pas prête : c'est à l'organisateur d'agir, pas aux joueurs.
const Panne = () => (
  <main class="ecran panne"><Icone nom="panneau" taille={72} />
    <h1>Le jeu n’est pas encore branché</h1>
    <p>{M.panne === 'absente' ? 'Sa base de données temps réel est introuvable.' : `Sa base de données existe, mais ses règles n’autorisent pas encore le chemin «\u00a0${RACINE}\u00a0».`}</p>
    <p>Tu as mis ce jeu en ligne&nbsp;? La marche à suivre est dans le fichier <a href="https://github.com/Teij2089/neuvieme-source/blob/main/verdict/README.md">verdict/README.md</a>.</p>
    <Bouton icone="rejouer" onClick={() => { M.panne = null; const c = codeAdresse(); if (c) chercher(c); else sortir(); }}>Réessayer</Bouton></main>
);
const Patiente = () => <main class="ecran panne"><Icone nom="balance" taille={84} /><p role="status">On cherche la salle {M.code}…</p><Lien icone="retour" onClick={() => sortir()}>Annuler</Lien></main>;

const Partie = () => { const { e } = situation(); return e.phase === 'salon' || !e.table ? <Salon /> : e.phase === 'podium' ? <Podium key={cleEcran(e)} /> : <Proces />; };

function Application() {
  useJeu(); useTic(500); const [ouvert, setOuvert] = useState(debloque); const [erreur, reprendre] = useErrorBoundary((e) => console.error(e));
  if (erreur) return <main class="ecran panne"><h1>Oups, l’écran s’est emmêlé</h1><p>Ta place et tes points sont gardés.</p><Bouton icone="rejouer" onClick={() => { reprendre(); location.reload(); }}>Recharger la page</Bouton></main>;
  if (!ouvert) return <Verrou ouvrir={() => { setOuvert(true); demarrer(); }} />; // rien ne se connecte avant le code d'accès
  const coupe = !!M.salle && M.coupure > 0 && Date.now() - M.coupure > 1500;
  return <>
    {coupe && <p class="coupure" role="alert">Connexion perdue. On essaie de revenir…</p>}
    {M.panne ? <Panne /> : !M.code ? <Accueil /> : M.salle === undefined ? <Patiente /> : !M.salle?.joueurs?.[M.id] || M.salle.joueurs[M.id].parti ? <Entrer /> : <Partie />}
    <Dialogues />
    <Objection />
    <div class="message" role="status">{M.message && <p>{M.message}</p>}</div>
  </>;
}

if (debloque()) demarrer();
installer();
render(<Application />, document.getElementById('app'));
