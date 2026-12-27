// Le point de départ : quel écran montrer, et ce qui flotte par-dessus (feuilles, messages, coupure de réseau).
import { render } from 'preact';
import { useErrorBoundary } from 'preact/hooks';
import { DUEL_RECUL, ESSENCE, JOUEURS_MAX, JOUEURS_MIN, PNEUS, RACCOURCI, TURBOS } from '../donnees/reglages.js';
import { RACINE } from './config.js';
import { Course } from './course.jsx';
import { Bouton, Feuille, Icone, Lien, Logo, useTic } from './elements.jsx';
import { Accueil, Bascule, Code, Deco, Depart, Garage, Invitation, ListeCols, Porte, Pseudo, Salon, Solo } from './entree.jsx';
import { M, chercher, codeAdresse, demarrer, dialogue, maj, quitter, regler, retirer, retourSalon, situation, sortir, useJeu } from './partie.js';
import { envies, garderEnvies } from './progression.js';
import { ImagePodium, Podium } from './podium.jsx';
import { installer } from './voisins.js';

const fermer = () => dialogue(null);

const Regles = () => (
  <Feuille titre="Les règles" fermer={fermer}>
    <ol class="regles">
      <li><b>Monte au sommet, puis redescends</b><p>Une seule route fait le tour de la montagne. En haut, demi-tour&nbsp;: tu la redescends en sens inverse. Le premier revenu en bas gagne. Tout le monde joue en même temps.</p></li>
      <li><b>Choisis ton allure en secret</b><p><i class="cible prudent">Prudent</i> avance peu, mais ne risque rien. <i class="cible normal">Normal</i> avance bien. <i class="cible attaque">Attaque</i> avance le plus, avec un risque de sortie de route&nbsp;: tu restes alors sur place.</p></li>
      <li><b>Surveille tes jauges</b><p>{PNEUS} crans de pneus, {ESSENCE} d’essence. Quand l’une est vide, tu passes un tour au stand et tout redevient neuf.</p></li>
    </ol>
    <h3>Sur la route</h3>
    <ul class="astuces">
      <li><Icone nom="droite" taille={20} /><span><b>Les points de ta voiture.</b> L’Accélération donne des chances d’avancer d’une case de plus en ligne droite et en tunnel, le Freinage partout ailleurs. La Tenue de route évite les sorties.</span></li>
      <li><Icone nom="pneu" taille={20} /><span><b>Les pneus et le réglage.</b> Tendres, tes pneus collent à la route mais s’usent vite&nbsp;; durs, c’est l’inverse. Ton réglage ajoute un point d’Accélération ou de Tenue de route.</span></li>
      <li><Icone nom="cone" taille={20} /><span><b>Les imprévus.</b> Ils agissent si tu t’arrêtes sur leur tronçon, en montant comme en descendant. Les rouges sont des pièges&nbsp;: en Prudent, tu les évites. Les verts t’aident.</span></li>
      <li><Icone nom="pluie" taille={20} /><span><b>La météo.</b> Quand il pleut ou qu’il neige, la route glisse pendant quelques tours&nbsp;: Attaque devient plus risquée.</span></li>
      <li><Icone nom="lune" taille={20} /><span><b>La nuit.</b> On roule aux phares&nbsp;: un imprévu reste caché tant que personne ne s’est arrêté sur son tronçon.</span></li>
      <li><Icone nom="volant" taille={20} /><span><b>Les duels.</b> Deux voitures finissent sur le même tronçon, dans le même sens&nbsp;? Chacune choisit Intérieur ou Extérieur. Même côté&nbsp;: la meilleure Tenue de route passe. Côtés différents&nbsp;: c’est l’autre. Le perdant recule {DUEL_RECUL > 1 ? `de ${DUEL_RECUL} tronçons` : 'd’un tronçon'}.</span></li>
      <li><Icone nom="turbo" taille={20} /><span><b>Le turbo.</b> {TURBOS} par course, à ajouter à une allure. Il vaut double en ligne droite et en tunnel.</span></li>
      <li><Icone nom="epingle" taille={20} /><span><b>Le Drift.</b> Une quatrième allure, dans les épingles seulement&nbsp;: plus loin que l’Attaque, bien plus risqué, et le public t’offre un turbo si tu passes.</span></li>
      <li><Icone nom="montagne" taille={20} /><span><b>Les 4x4 et les pick-ups.</b> Le gravier et la neige ne leur font rien.</span></li>
      <li><Icone nom="gyro" taille={20} /><span><b>Le mode police.</b> À allumer avant la course. Un pilote tiré au sort est la police et part derrière. Si elle finit un tour sur ton tronçon, ou devant toi, tu es rattrapé. Elle gagne si elle rattrape tout le monde&nbsp;; dès qu’un fuyard passe la ligne, tous ceux qui courent encore gagnent.</span></li>
      <li><Icone nom="cadenas" taille={20} /><span><b>La voiture mystère.</b> Gagne au moins une fois sur chaque col pour l’ouvrir.</span></li>
      <li><Icone nom="raccourci" taille={20} /><span><b>Les raccourcis.</b> {RACCOURCI.troncons} tronçons gagnés, mais 1 chance sur 3 de se perdre et de rater son tour.</span></li>
    </ul>
    <p class="aide">De {JOUEURS_MIN} à {JOUEURS_MAX} pilotes, ou seul contre les fantômes. Gratuit, sans compte.</p>
    <Bouton onClick={fermer}>Compris</Bouton>
  </Feuille>
);
// Ce qu'on peut couper : les effets qui pourraient gêner.
const Envies = () => { const v = envies(); const change = (cle) => () => { garderEnvies({ [cle]: !v[cle] }); maj(); }; return (
  <Feuille titre="Réglages" fermer={fermer}><div class="choix">
    <Bascule oui={v.vibration} change={change('vibration')} titre="Vibration de l’image">Une secousse légère, sur le gravier en Attaque</Bascule>
    <Bascule oui={v.bulles} change={change('bulles')} titre="Bulles de bruitage">Un «&nbsp;SCRIII&nbsp;» ou un «&nbsp;PSHHH&nbsp;» de temps en temps</Bascule>
  </div><Bouton onClick={fermer}>Fermer</Bouton></Feuille>); };
function Menu() {
  const { e, jeSuisHote } = situation();
  return <Feuille titre="Menu" fermer={fermer}><div class="choix">
    <Bouton sorte="clair" icone="livre" onClick={() => dialogue('regles')}>Les règles</Bouton>
    <Bouton sorte="clair" icone="reglages" onClick={() => dialogue('envies')}>Réglages</Bouton>
    {!M.solo && <Bouton sorte="clair" icone="ajouter" onClick={() => dialogue('inviter')}>Inviter un pilote</Bouton>}
    {!M.solo && jeSuisHote && e.phase !== 'salon' && <Bouton sorte="clair" icone="montagne" onClick={() => dialogue('salon')}>Arrêter la course</Bouton>}
    <Bouton sorte="clair" icone="porte" onClick={() => dialogue('quitter')}>Quitter</Bouton></div></Feuille>;
}
const Confirmer = ({ titre, oui, action, children }) => <Feuille titre={titre} fermer={fermer}><p>{children}</p><div class="choix"><Bouton onClick={action}>{oui}</Bouton><Bouton sorte="clair" onClick={fermer}>Annuler</Bouton></div></Feuille>;

function Feuilles() {
  const [quoi, id] = (M.dialogue || '').split(':');
  if (quoi === 'regles') return <Regles />; if (quoi === 'envies') return <Envies />;
  if (!M.salle || !M.id) return null;
  if (quoi === 'menu') return <Menu />;
  if (quoi === 'image') return <ImagePodium />;
  if (quoi === 'quitter') return M.solo ? <Confirmer titre="Quitter la course&nbsp;?" oui="Quitter" action={quitter}>Cette course en solo sera perdue.</Confirmer> : <Confirmer titre="Quitter la partie&nbsp;?" oui="Quitter" action={quitter}>Elle continue sans toi. Tu pourras revenir avec le code {M.code} et le même pseudo.</Confirmer>;
  if (M.solo) return null;
  if (quoi === 'inviter') return <Feuille titre="Inviter un pilote" fermer={fermer}><Invitation /></Feuille>;
  if (quoi === 'cols') return <Feuille titre="Le col" fermer={fermer}><ListeCols valeur={M.salle.reglages.col} choisir={(col) => { fermer(); regler({ col }); }} /></Feuille>;
  if (quoi === 'salon') return <Confirmer titre="Arrêter la course&nbsp;?" oui="Arrêter" action={() => { fermer(); retourSalon(); }}>La course s’arrête pour tout le monde, sans vainqueur.</Confirmer>;
  if (quoi === 'retirer' && M.salle.joueurs[id]) return <Confirmer titre={`Retirer ${M.salle.joueurs[id].nom}\u00a0?`} oui="Retirer" action={() => retirer(id)}>Ce joueur sort de la partie. Il pourra revenir avec le code.</Confirmer>;
  return null;
}

// Le jeu est en ligne, mais sa base de données n'est pas prête : c'est à l'organisateur d'agir, pas aux joueurs.
const Panne = () => (
  <main class="ecran arret"><Icone nom="panneau" taille={64} />
    <h1>Le multijoueur n’est pas encore branché</h1>
    <p>{M.panne === 'absente' ? 'Sa base de données temps réel n’a pas encore été créée.' : `Sa base de données existe, mais ses règles n’autorisent pas encore le chemin «\u00a0${RACINE}\u00a0».`}</p>
    <p>Tu as mis ce jeu en ligne&nbsp;? La marche à suivre est dans le fichier <a href="https://github.com/Teij2089/neuvieme-source/blob/main/touge/README.md">touge/README.md</a>. En attendant, le mode solo marche.</p>
    <Bouton icone="rejouer" onClick={() => { M.panne = null; const c = codeAdresse(); if (c) chercher(c); else sortir(); }}>Retour</Bouton></main>
);
const Patiente = () => <main class="ecran arret"><Logo taille={110} /><p role="status">On cherche la partie {M.code}…</p><Lien icone="retour" onClick={() => sortir()}>Annuler</Lien></main>;

const VUES = { accueil: Accueil, code: Code, pseudo: Pseudo, solo: Solo, garage: Garage, deco: Deco, depart: Depart }; const AVANT = { garage: Garage, deco: Deco, depart: Depart };
function Ecran() {
  if (M.panne) return <Panne />;
  if (M.code && M.salle === undefined) return <Patiente />;
  if (M.salle && M.id && M.salle.joueurs?.[M.id] && !M.salle.joueurs[M.id].parti) {
    const { phase, partie } = M.salle.etat;
    const Avant = AVANT[M.vue]; if (Avant) return <Avant />;
    return phase === 'salon' ? <Salon /> : phase === 'podium' ? <Podium key={partie} /> : <Course key={partie} />;
  }
  if (M.code) { const Entrer = AVANT[M.vue] || Pseudo; return <Porte entrer={<Entrer />} />; }
  const Vue = VUES[M.vue] || Accueil; return <Vue />;
}

function Application() {
  useJeu(); useTic(500); const [erreur, reprendre] = useErrorBoundary((e) => console.error(e));
  if (erreur) return <main class="ecran arret"><h1>Oups, l’écran a calé</h1><p>Ta place dans la course est gardée.</p><Bouton icone="rejouer" onClick={() => { reprendre(); location.reload(); }}>Recharger la page</Bouton></main>;
  const coupe = !!M.salle && !M.solo && M.coupure > 0 && Date.now() - M.coupure > 1500;
  return <>
    {coupe && <p class="coupure" role="alert">Connexion perdue. On essaie de revenir…</p>}
    <Ecran /><Feuilles />
    <div class="annonce" role="status">{M.message && <p>{M.message}</p>}</div>
  </>;
}

demarrer(); installer();
render(<Application />, document.getElementById('app'));
