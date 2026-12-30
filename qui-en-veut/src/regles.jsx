// Les règles et le guide de l'hôte, depuis l'accueil et pendant la pause.
import { Bouton, Feuille } from './elements.jsx';
import { MAIN, MAX_JOUEURS, MIN_JOUEURS, MODES, POINTS } from './jeu.js';

const ReglesDor = () => (
  <section class="or"><h3>Les règles d’or</h3>
    <ul>
      <li>Les mains restent cachées : on ne montre que la carte proposée.</li>
      <li>On n’échange plus dès que quelqu’un a dit « Vendu ! ».</li>
      <li>La carte vendue est montrée à tous, et l’hôte vérifie.</li>
      <li>L’hôte tranche les correspondances douteuses avec bon sens.</li>
    </ul></section>
);

export const Regles = ({ fermer }) => (
  <Feuille titre="Les règles" fermer={fermer}>
    <p>De {MIN_JOUEURS} à {MAX_JOUEURS} joueurs, dès 8 ans. {MODES.competition.commandes} commandes, 15 à 20 minutes. Un seul téléphone, qu’on se passe.</p>
    <section><h3>Le but</h3><p>Marquer le plus de points en obtenant et en vendant les objets réclamés par les clients.</p></section>
    <section><h3>Au départ</h3><p>Chaque joueur reçoit {MAIN} objets, qu’il est seul à voir. Le reste forme la pioche.</p></section>
    <section><h3>Une commande</h3>
      <ol class="etapes">
        <li><b>Le client.</b> La commande est révélée et lue à voix haute.</li>
        <li><b>Le marchandage.</b> Tu proposes une carte de ta main à un autre joueur. Il refuse, ou il accepte et te donne une carte de sa main en retour.</li>
        <li><b>« Vendu ! »</b> Tu viens de recevoir, dans un échange fait pendant cette commande, un objet qui correspond ? Dis « Vendu ! » et pose cet objet.</li>
        <li><b>La vérification.</b> L’hôte valide ou refuse la vente.</li>
      </ol></section>
    <section><h3>Un échange</h3><p>C’est toujours <b>un objet contre un objet</b>, entre deux joueurs, avec l’accord des deux. Les échanges s’enchaînent tant que personne n’a dit « Vendu ! ».</p></section>
    <section><h3>La vente est valide</h3><p>Tu marques <b>{POINTS} points</b>. La carte vendue est écartée, tu pioches un objet, et on passe à la commande suivante.</p></section>
    <section><h3>La vente est refusée</h3><p>Une vente sans échange n’est pas valable, un mauvais objet non plus. La carte posée est écartée, tu pioches un objet et tu ne peux plus dire « Vendu ! » pour cette commande. Les échanges continuent pour les autres.</p></section>
    <section><h3>La pioche est vide</h3><p>Les cartes écartées sont remélangées pour former une nouvelle pioche.</p></section>
    <ReglesDor />
    <section><h3>La fin</h3><p>Après {MODES.competition.commandes} commandes, le plus de points gagne. En cas d’égalité : victoire partagée, ou commande de départage entre les ex-æquo.</p></section>
    <section><h3>En équipe</h3><p>En mode coopératif, vous jouez {MODES.cooperatif.commandes} commandes ensemble. Chaque vente valide rapporte {POINTS} points à l’équipe, une vente refusée 0. À la fin :</p>
      <ul class="bareme"><li><b>12 points</b> boutique de rêve</li><li><b>10 points ou plus</b> boutique bien tenue</li><li><b>Sinon</b> la boutique doit encore travailler</li></ul></section>
    <Bouton onClick={fermer}>Compris !</Bouton>
  </Feuille>
);

export const Guide = ({ fermer }) => (
  <Feuille titre="Guide de l’hôte" fermer={fermer}>
    <p>L’hôte est le premier joueur de la liste. Il joue comme les autres, et il a trois tâches en plus.</p>
    <section><h3>Lire</h3><p>Lis chaque commande à voix haute, puis lance les échanges. Quand le téléphone n’est à personne, pose-le au milieu de la table.</p></section>
    <section><h3>Vérifier une vente</h3><p>Dès que quelqu’un dit « Vendu ! », plus personne n’échange. Le téléphone montre l’objet posé à toute la table. Vérifie trois choses :</p>
      <ol class="etapes">
        <li><b>L’échange.</b> Il a bien été fait pendant cette commande : un objet contre un objet, avec l’accord des deux joueurs.</li>
        <li><b>L’objet.</b> C’est bien celui que le vendeur a reçu dans cet échange. Le téléphone ne propose que ceux-là et rappelle qui l’a donné.</li>
        <li><b>La correspondance.</b> L’objet répond à la demande du client. En cas de doute, tranche avec bon sens.</li>
      </ol></section>
    <section><h3>Décider</h3>
      <ul class="bareme"><li><b>Vente valide</b> {POINTS} points, puis commande suivante</li><li><b>Vente refusée</b> carte écartée, et le joueur ne peut plus vendre pendant cette commande</li></ul>
      <p>Dans les deux cas, le vendeur pioche un objet, en secret.</p></section>
    <section><h3>Débloquer</h3><p>Plus personne n’a d’idée ? Touche « Personne ne peut vendre » : on passe à la commande suivante, sans point.</p></section>
    <ReglesDor /><Bouton onClick={fermer}>Compris !</Bouton>
  </Feuille>
);
