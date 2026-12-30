// Les règles complètes (depuis l'accueil) et la carte Mémo (à tout moment de la partie).
import { Bouton, Feuille } from './elements.jsx';
import { JETONS, MANCHES, MAX_JOUEURS, MIN_JOUEURS, SECONDES } from './jeu.js';

const ReglesDor = () => (
  <section class="or"><h3>Les règles d’or</h3>
    <ul>
      <li>La phrase contient les mots du détour <b>tels quels</b> (accords acceptés).</li>
      <li><b>Une seule phrase.</b></li>
      <li>Pas de mime ni de musique.</li>
      <li>On peut être drôle ou crédible.</li>
      <li>On ne vote pas pour soi.</li>
      <li>On ne commente pas avant le vote.</li>
    </ul></section>
);

export const Memo = ({ fermer }) => (
  <Feuille titre="Mémo" fermer={fermer}>
    <section><h3>Une manche</h3>
      <ol class="etapes courtes">
        <li><b>Situation</b> : le chef de table la lit à tous.</li>
        <li><b>Détour</b> : chacun découvre le sien en secret.</li>
        <li><b>{SECONDES} secondes</b> pour inventer sa phrase.</li>
        <li><b>Lecture</b> à voix haute, le chef en premier.</li>
        <li><b>Vote</b> : {JETONS} jetons chacun, 1 jeton = 1 point.</li>
      </ol></section>
    <ReglesDor /><Bouton onClick={fermer}>Compris !</Bouton>
  </Feuille>
);

export const Regles = ({ fermer }) => (
  <Feuille titre="Les règles" fermer={fermer}>
    <p>De {MIN_JOUEURS} à {MAX_JOUEURS} joueurs, dès 8 ans. {MANCHES} manches, 15 à 30 minutes. Un seul téléphone, qu’on se passe.</p>
    <section><h3>Le but</h3><p>Une situation absurde est dévoilée. Invente l’explication qui plaira le plus à la table, en y glissant les mots de ton détour secret.</p></section>
    <section><h3>Une manche</h3>
      <ol class="etapes">
        <li><b>La situation.</b> Le chef de table lit la carte à voix haute. Elle est la même pour tous.</li>
        <li><b>Le détour.</b> Chacun prend le téléphone à son tour et découvre sa carte, sans la montrer.</li>
        <li><b>La préparation.</b> Tu lances le minuteur : {SECONDES} secondes pour inventer ta phrase dans ta tête. Un carillon annonce la fin.</li>
        <li><b>La lecture.</b> Chacun dit sa phrase à voix haute, dans l’ordre affiché. Le chef de table parle en premier.</li>
        <li><b>Le vote.</b> Le téléphone refait le tour. Chacun donne ses {JETONS} jetons aux autres : à deux joueurs différents, ou les deux au même. Jamais à soi-même.</li>
        <li><b>Les points.</b> 1 jeton reçu = 1 point. Le rôle de chef passe au joueur suivant.</li>
      </ol></section>
    <section><h3>Un exemple</h3><p>Situation : « Il neige dans le salon. » Détour : « lama ». Tu peux dire : « C’est parce que mon <b>lama</b> avait trop chaud et qu’il a laissé le congélateur ouvert toute la nuit. »</p></section>
    <ReglesDor />
    <section><h3>La fin</h3><p>Après {MANCHES} manches, le plus grand total gagne. En cas d’égalité en tête, vous pouvez jouer une manche de départage : seuls les ex-æquo inventent une phrase et reçoivent des points, et toute la table vote.</p></section>
    <Bouton onClick={fermer}>Compris !</Bouton>
  </Feuille>
);
