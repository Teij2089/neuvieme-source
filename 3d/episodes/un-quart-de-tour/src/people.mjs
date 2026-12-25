// Un quart de tour — interrogatoires, accusation, solution.
import { SUS } from './puzzles.mjs';
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });
const TIC = { tell: true }; // la figurine porte la main à sa visière : la phrase est arrangée

export const interrogations = {
  hermance: {
    mood: 35, intro: 'Hermance Ryckewaert est debout à la passerelle, les deux mains sur le pupitre. Derrière elle, la vitre est noire, et la vitre tremble. « Posez vos questions. Je préfère celles qui font mal : on perd moins de temps. »',
    nodes: [
      N('h1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'Couchée à 22 h 30. Je me lève à 5 h. À mon âge, on ne fait plus la fête : on signe des papiers pour ceux qui la font.'),
      N('h2', 1, 'Qui garde la clé du compteur ?', 'Moi. Elle est au tableau, sous la mienne. [Un tiroir. Un autre tiroir.] … Hier, à 18 h, Abel est venu me demander une aspirine. Il n’a jamais mal à la tête. J’ai dû me lever pour aller la chercher.', 5, { sets: ['hermance_cle'] }),
      N('h3', 1, 'Votre premier rapport fait dix lignes.', 'On me l’a dicté, de terre. Je n’ai changé qu’un mot. Ils avaient mis : « le rondier ». J’ai mis : « Abel ».', 5, { sets: ['hermance_rapport'] }),
      N('h4', 2, 'La fermeture est signée. Depuis quand le savez-vous ?', 'Depuis le 30 novembre. Le soir même, l’équipage m’a appris la chanson qu’ils avaient écrite, pour fêter les deux mille jours. Il y a six couplets. [Un temps.] J’ai chanté les six.', -5, { requires: { flags: ['ecoute_hermance'] }, sets: ['hermance_fermeture'] }),
      N('h5', 3, 'De quoi avez-vous le plus honte, cette nuit ?', 'J’étais en réunion. J’ai entendu le do. J’ai entendu le mi. J’ai regardé le plancher, et j’ai pensé : tiens. Et puis j’ai fini ma phrase. [Un long silence.] C’est écrit au mur du réfectoire, depuis cinq ans. « Levez-vous. » J’ai fini ma phrase.', -20, { requires: { flags: ['hermance_reunion'] }, sets: ['hermance_deux'] })
    ],
    presents: [
      Pr('A11', 1, 'Katell a oublié une ligne ? En quatre ans, elle n’en a jamais oublié une. [Elle range un stylo qui était déjà rangé.] Elle aura eu froid aux pieds.', { sets: ['hermance_katell'] }),
      Pr('A10', 1, '« J’espère qu’elle est rouillée. » J’étais contente de ma phrase. On devrait toujours relire les gens heureux.'),
      Pr('B13', 2, 'Ah. [Elle enlève ses lunettes.] On m’a interdit de dire que cette réunion existait. Alors j’ai dit que je dormais. C’est un mensonge très mal choisi : ici, tout le monde sait que je ne dors pas.', { contradiction: true, requiresAsked: 'h1', sets: ['hermance_reunion'] }),
      Pr('B14', 2, '« Alors on s’arrange, et on ne l’écrit pas. » C’est ma main. C’est ce que l’on fait de mieux, à bord : on s’arrange. J’en ai été fière pendant trente et un ans. Jusqu’à cette nuit.', { sets: ['hermance_arrange'] }),
      Pr('C06', 3, 'Le règlement ? C’est Blaise qui l’a relu, mot par mot. Il le récite aux nouveaux, le premier soir, avant le dessert. L’article 3, il le fait en prenant ma voix. [Elle s’arrête.] L’article 3.', { mood: 15, sets: ['hermance_reglement'] }),
      Pr('C03', 3, 'Le 14 octobre. On ne m’a rien dit, à moi. Ils ont eu raison de se méfier : je l’aurais envoyée, cette fiche. … Je crois. Ne me demandez pas de le jurer.', { mood: 10, sets: ['hermance_octobre'] }),
      Pr('C07', 3, '« Il serait dommage de gâcher le moment. » Je la connais par cœur. Un écrivain, ce monsieur Delobel. J’ai trouvé cinquante-trois places. Il m’en reste neuf. La neuvième, c’est la mienne. Celle-là, je ne la cherche pas beaucoup.', { mood: -5, sets: ['hermance_neuf'] })
    ],
    tooEarly: '« Je vous répondrai quand vous aurez de quoi m’y obliger. Ce n’est pas contre vous. »',
    default: '« Je n’ai rien à dire là-dessus. Et vous savez maintenant ce que valent mes “rien à dire”. »'
  },

  blaise: {
    mood: 20, intro: 'Blaise Deswarte est au réfectoire, le dos à la fenêtre. Il a une voix grave et chaude, la voix de quelqu’un qui a passé sa vie à défendre les autres. Avant de répondre, il vous demande si vous avez pensé à manger.',
    nodes: [
      N('b1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'Dans mon lit. J’ai entendu les trois : do, mi, sol. J’ai regardé l’heure, et je me suis endormi. [Il touche la visière de sa casquette.] C’est tous les soirs pareil. C’est ma berceuse, vous savez.', 0, TIC),
      N('b2', 1, 'Parlez-nous de votre accident, en 2028.', 'Une attache rouillée. Une minute avant, il y avait un sol, une minute après, il n’y en avait plus. Abel tapait du pied au-dessus de ma tête. Il disait : « Compte avec moi. » J’ai compté jusqu’à deux mille quatre cent soixante. Je me souviens du chiffre.', -5),
      N('b3', 1, 'Vous sortez, parfois ?', 'Moi ? Jamais. Demandez aux autres. [Vous n’avez pas eu besoin de demander : ils l’avaient déjà dit, tous les six.] Je travaille dedans. Je suis devenu un électricien d’intérieur. [La visière.]', 5, { ...TIC, sets: ['blaise_jamais'] }),
      N('b4', 2, 'Qui se sert du tableau électrique de l’atelier ?', 'Tout le monde. Un tableau, c’est comme un frigo : chacun l’ouvre, et personne ne se souvient de l’avoir fermé. [La visière.]', 5, { ...TIC, requires: { seen: ['B09'] }, sets: ['blaise_tableau'] }),
      N('b5', 2, 'Une plaque tournée d’un quart de tour. Qui saurait faire cela ?', 'N’importe qui. On la soulève, on la repose, elle entre toute seule. On croit qu’elle est bien. On remonte, on est content. Et elle n’est pas bien du tout. … [Il s’aperçoit qu’il parle depuis longtemps.] Enfin, j’imagine.', 10, { ...TIC, requires: { flags: ['z:quart'] }, sets: ['blaise_imagine'] }),
      N('b6', 3, 'Vous avez éteint pour ne pas voir le vide.', '… Je lui ai demandé un jour. Un seul : vendredi. Il m’a dit : « Justement, Blaise. Vendredi, ce sera un vrai chiffre avec un faux dedans. » Il me souriait. [Il pose sa casquette sur la table.] Je ne l’ai pas poussé. J’ai tourné une plaque. Un quart de tour. Et puis je suis remonté, et j’ai attendu que le sol ne vienne pas.', 0, { requires: { flags: ['z:noir', 'z:compteur', 'blaise_eteindre', 'labo_harnais'] }, sets: ['blaise_aveu'] })
    ],
    presents: [
      Pr('A06', 1, 'Les autres en ont entendu deux ? C’est le vent. Il mange les aigus. Moi, j’écoute mieux que les autres. J’ai mes raisons. [La visière.]', { ...TIC, sets: ['blaise_trois'] }),
      Pr('A13', 1, '« Si un soir vous ne l’entendez pas, levez-vous. » [Il ne regarde pas la feuille. Il la récite.] C’est bien écrit, hein ? Il était drôle. On ne l’a pas assez dit.', { mood: 10, sets: ['blaise_feuille'] }),
      Pr('B05', 2, 'Il en manque quatre ? Cela roule, ces petites choses-là. Regardez sous l’établi. [La visière.] On perd tout, dans cet atelier.', { ...TIC }),
      Pr('B08', 2, '[Il regarde longtemps.] C’est elle ? … Je ne l’avais jamais vue de dessus. Moi, je l’ai connue par en dessous.', { mood: 15, sets: ['blaise_dessous'] }),
      Pr('B14', 2, 'Vous voyez ? Ils barrent mon nom, et ils font le travail à ma place. Ce n’est pas de la pitié. C’est de l’amitié, avec un trait dessus.', { mood: -5, sets: ['blaise_barre'] }),
      Pr('C02', 3, 'Un visiteur, sûrement. — Il n’y a eu aucun visiteur depuis le 3 novembre. — … Alors quelqu’un de prudent. [Il touche sa visière, et il regarde sa main, comme si elle ne l’avait pas prévenu.]', { ...TIC, contradiction: true, requiresAsked: 'b3', sets: ['blaise_harnais'] }),
      Pr('C01', 3, '« Il suffit d’éteindre. » C’est Abel qui me l’a dit. — Abel Kermarec ne jouait jamais dans le noir. C’est écrit dans la note de service. — … [Sa main monte vers la visière. Il la rattrape avec l’autre.]', { ...TIC, mood: 25, sets: ['blaise_eteindre'] }),
      Pr('C04', 3, 'C’est son genou. J’ai tout payé : c’est moi qui l’avais cassé. J’aurais payé les deux, s’il avait fallu. Mercredi, il m’a rendu l’argent. Il m’a dit : « Garde-le, on va en avoir besoin. » « On », il a dit.', { mood: 10, sets: ['blaise_genou'] }),
      Pr('C03', 3, 'J’ai fermé les yeux, j’ai tenu la rambarde, et j’y suis allé. J’ai changé la lampe. J’ai reposé la plaque en cherchant les bords avec les doigts. Et j’ai remonté l’escalier en courant, tellement j’étais fier. J’étais sorti. Vous comprenez ? J’étais sorti.', { mood: 15, sets: ['blaise_octobre'] }),
      Pr('C05', 3, '« Pas moi tout seul : lui et moi. » [Il relit.] Il l’avait écrit ? … Il ne m’avait pas dit qu’il l’avait écrit.', { mood: 25, sets: ['blaise_discours'] })
    ],
    tooEarly: '« Pas maintenant. Posez-moi une question sur les autres. Sur les autres, je réponds toujours. »',
    default: '« Je ne sais pas. Mais si l’un des gars a fait une bêtise, dites-le-moi d’abord. Je lui trouverai un avocat. »'
  },

  oumou: {
    mood: 30, intro: 'Oumou Cissé vous répond en faisant autre chose : elle roule une bande, elle ferme un flacon, elle éteint une lampe. « Je vous écoute. J’écoute mieux quand j’ai les mains occupées. »',
    nodes: [
      N('o1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'À l’infirmerie. Seule. Je comptais des pansements. Il y en a deux cent douze. [Elle a répondu avant la fin de la question.]'),
      N('o2', 1, 'Abel Kermarec était-il en bonne santé ?', 'Il allait très bien, pour un homme qui allait mal. … Je suis infirmière. Demandez-le-moi autrement, je vous répondrai autrement.', 5, { sets: ['oumou_sante'] }),
      N('o3', 1, 'Qu’y a-t-il dans votre armoire fermée à clé ?', 'Des médicaments, et ce que les gens me racontent. Je n’ai qu’une clé pour les deux.', 5, { sets: ['oumou_armoire'] }),
      N('o4', 2, 'Comment vont-ils, tous les deux ?', 'Très bien. Juste avant que l’on commence, il y a eu un coup, dans le métal. Le lit a bougé. J’ai dit : « C’est une vague. » Et j’ai posé la sonde. À 22 h 55, on regardait une main. Une toute petite main. … J’ai dit : « C’est une vague. »', -10, { requires: { flags: ['oumou_echo'] }, sets: ['oumou_vague'] }),
      N('o5', 3, 'Pourquoi ne pas l’avoir envoyée, cette fiche ?', 'Ils étaient deux à me le demander, et l’un des deux saignait. Il m’a dit : « Oumou, si tu écris “genou”, soixante-deux personnes vont boiter. » C’est une très belle phrase. J’aurais dû me méfier. Les belles phrases, c’est fait pour passer devant les vraies.', -15, { requires: { flags: ['oumou_fiche'] }, sets: ['oumou_pourquoi'] })
    ],
    presents: [
      Pr('A02', 1, 'Une genouillère. [Du pied, elle ferme la porte.] Elle est à lui, et elle n’est pas dans mon registre. C’est tout ce que vous aurez de moi avant le petit déjeuner.', { mood: 10, sets: ['oumou_genou'] }),
      Pr('B10', 2, '« Grippe, 37,1. » C’est la grippe la plus courageuse de ma carrière. Elle a marché dès le lundi.', { mood: 10, sets: ['oumou_grippe'] }),
      Pr('B11', 2, '« K. A. » [Elle pose sa bande.] Ce n’est pas mon secret. Je l’ai gardé comme s’il était à moi. … Oui, nous étions deux. Et même trois. Dites-le avec soin, s’il vous plaît.', { contradiction: true, requiresAsked: 'o1', sets: ['oumou_echo'] }),
      Pr('B02', 2, '« Personne, à bord, n’aurait pu le sauver. Dites-le-lui de ma part. » [Elle lit la ligne deux fois. Puis elle s’assied sur le lit, pour la première fois de la nuit.] Il ne me connaît même pas.', { mood: -25, sets: ['oumou_merci'] }),
      Pr('C03', 3, 'Derrière les compresses. C’est la première fois que je range quelque chose pour qu’on ne le trouve pas. C’est aussi la première fois que je remplis une fiche en espérant que quelqu’un la lise.', { mood: 10, sets: ['oumou_fiche'] }),
      Pr('C04', 3, 'Il payait tout. Chaque soir, il me demandait : « Il a eu mal ? » Si je disais oui, il ajoutait une séance. Il n’a jamais demandé si, lui, quelqu’un pouvait l’aider.', { sets: ['oumou_payait'] })
    ],
    tooEarly: '« Je ne peux pas vous répondre. Et je ne peux pas vous dire pourquoi. Vous voyez, c’est déjà beaucoup. »',
    default: '« Secret médical. … Non, je plaisante. Je ne sais pas, tout simplement. »'
  },

  mirko: {
    mood: 30, intro: 'Mirko Lazarevic remplit toute l’image. Il parle si doucement que l’on monte le son, puis qu’on le regrette, à cause du vent. Il tient ses deux poches fermées.',
    nodes: [
      N('m1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'Dans ma cabine. Avec un livre. … C’est un livre sur les oiseaux. Vous n’avez pas demandé, mais je préfère le dire.'),
      N('m2', 1, 'Pourquoi avez-vous des miettes dans les poches ?', 'C’est pour plus tard. — Plus tard, c’est quand ? — C’est toutes les vingt minutes. [Il regarde l’heure, et il se tait.]', 5, { sets: ['mirko_miettes'] }),
      N('m3', 1, 'Jeudi midi, vous vous êtes fâché avec Abel Kermarec.', 'La nuit, un oiseau voit une lumière au milieu de rien. Il tourne autour. Il tourne jusqu’à ce qu’il tombe. Je voulais que l’on éteigne la coursive. J’ai crié. Je ne crie jamais, alors je l’ai mal fait. Le soir, Abel m’a laissé du pain devant ma porte. Coupé très petit.', 0, { sets: ['mirko_dispute'] }),
      N('m4', 2, 'Qui est là-haut, avec vous ?', 'Soixante grammes. Une grive. Elle s’est posée mercredi sur ma vitre, et elle n’est pas repartie. Il lui faut de la chaleur, des miettes, et que personne ne parle fort. On s’entend très bien.', -15, { requires: { flags: ['mirko_grue'] }, sets: ['mirko_grive'] }),
      N('m5', 3, 'De là-haut, qu’avez-vous vu, jeudi soir ?', 'À 22 h 52, la coursive s’est éteinte. J’ai été content. [Il cherche ses mots.] J’ai cru que c’était Abel. J’ai cru qu’il avait éteint pour moi. Pour les oiseaux. Je me suis dit : demain matin, je lui dirai merci.', -10, { requires: { flags: ['mirko_grue'] }, sets: ['mirko_merci'] })
    ],
    presents: [
      Pr('A07', 1, 'Je suis arrivé après la photo. J’avais une porte à fermer. Une petite porte, pour qu’il n’y ait pas de courant d’air.', { sets: ['mirko_porte'] }),
      Pr('B12', 2, 'Cent dix-huit kilos. C’est un siège honnête. … J’ai dit : « dans ma cabine ». Un grutier en a deux. J’ai pensé que si vous demandiez laquelle, je vous le dirais. Vous n’avez pas demandé.', { contradiction: true, requiresAsked: 'm1', sets: ['mirko_grue'] }),
      Pr('B06', 2, 'Elle s’appelle Soixante. C’est ma fille qui a choisi. À l’école, elle a dit à tout le monde que son père avait un oiseau. Maintenant, il faut que ce soit vrai.', { mood: -5, sets: ['mirko_soixante'] }),
      Pr('B07', 2, '« Je leur demande de se réconcilier. » C’était fait. Avec du pain. Je ne l’ai dit à personne : je croyais qu’on avait le temps.', { mood: -5, sets: ['mirko_pain'] }),
      Pr('C11', 3, 'Mon manteau, oui. Il faisait quatre degrés. Je sais bien que cela ne sert à rien. [Un temps.] Cela sert quand même.', { mood: -10, sets: ['mirko_manteau'] }),
      Pr('C08', 3, 'Quand la coursive est allumée, je vois tout : les plaques, les gens, la mer en dessous. Quand on l’éteint, je ne vois plus qu’une bande noire. On dirait qu’on pourrait marcher dessus.', { sets: ['mirko_noir'] })
    ],
    tooEarly: '« Doucement. Elle dort. … Je veux dire : il est tard. »',
    default: '« Je ne sais pas. Je regarde surtout en bas, et surtout les crochets. »'
  },

  dagny: {
    mood: 15, intro: 'Dagny Haugen a posé une chaise devant le téléphone, pour vous. Elle n’a pas l’air de trouver cela bizarre. Derrière elle, le four est ouvert, et il est froid.',
    nodes: [
      N('d1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'Dans ma cuisine. Avec un gâteau. Il est sous un torchon, maintenant. On ne jette pas un gâteau parce qu’il est triste.'),
      N('d2', 1, '« Il a manqué le sol. » Que voulez-vous dire ?', 'Il joue le do. Il joue le mi. Et après, il y a… [Elle cherche.] Comment dites-vous, quand la musique a un trou ? — Un silence. — Alors, il y a eu un silence. Je suis restée devant le four, avec mes gants. Je me suis dit : il fait durer.', 0, { sets: ['dagny_silence'] }),
      N('d3', 1, 'De quoi avez-vous parlé, au dernier repas ?', 'De morue. … C’est tout. De morue. [Elle regarde un crochet, au mur. Il y a deux tabliers.]', 5, { sets: ['dagny_morue'] }),
      N('d4', 2, 'Il vous apprenait à danser ?', 'Le dimanche, à 15 heures, entre le four et l’évier. Je danse en sabots, je n’ai pas autre chose. Il comptait en français, je comptais en norvégien, et nos pieds tombaient ensemble. Personne ne le savait. Le dimanche, Mirko ronfle.', -10, { requires: { flags: ['dagny_sabots'] }, sets: ['dagny_danse'] }),
      N('d5', 3, 'Vous vouliez lui dire quelque chose.', 'J’avais préparé la phrase, en français. J’ai mis trois semaines. C’était pour après le gâteau. « Au printemps, venez voir mon île. » [Elle attend.] … Elle est correcte ? — Elle est parfaite. — Bon. Alors, ce n’était pas la phrase.', -15, { requires: { flags: ['dagny_ile'] }, sets: ['dagny_phrase'] })
    ],
    presents: [
      Pr('A08', 1, 'Le petit gendarme a corrigé sa correction. Il est venu me le dire, à quatre pattes. C’est un garçon bien élevé.', { mood: -5 }),
      Pr('A13', 1, 'Cette feuille, je la connais. C’est avec elle que j’ai appris à lire le français. Le premier mot que j’ai su, c’est « bruit ». Le deuxième, « danseur ». Il n’est pas sur la feuille. Je l’ai demandé.', { mood: -5, sets: ['dagny_feuille'] }),
      Pr('@chaussure', 1, 'Le fer. Il m’en a vissé un aussi. Sous le sabot gauche. [Elle lève le pied. C’est vrai.] Le droit, c’était pour plus tard. Quand je saurais tourner.', { sets: ['dagny_sabots'] }),
      Pr('B03', 2, 'Trois cent soixante-dix. Moi, je n’ai pas de machine. À 5 h, quand le petit gendarme a tapé, j’ai posé mon couteau et j’ai dit : « Celle-là ment. » Il a noté : « La cuisinière est fatiguée. »', { sets: ['dagny_ment'] }),
      Pr('B13', 2, 'Oui, j’ai porté une assiette à la cheffe. Il restait un seul morceau qui n’était pas noir. Dans une nuit comme celle-là, on le donne à celle qui travaille. Vous ne m’avez pas demandé si elle dormait.', { sets: ['dagny_assiette'] }),
      Pr('C05', 3, '« Ne coupez pas encore le gâteau. » Il savait donc que je ferais un gâteau. … C’était une surprise. [Elle plie le papier dans l’autre sens, puis elle le remet comme avant.]', { mood: 10, sets: ['dagny_ile'] }),
      Pr('C09', 3, 'Quand on est remontés, il disait deux mille. Quelqu’un était resté en haut pour le tourner. Je n’ai rien demandé. Chez moi, quand on ne demande pas, c’est que l’on sait.', { mood: 15, sets: ['dagny_compteur'] })
    ],
    tooEarly: '« Vous allez plus vite que mon français. Attendez-moi. »',
    default: '« Je ne connais pas ce mot. Et si je le connaissais, je dirais la même chose. »'
  },

  katell: {
    mood: 35, intro: 'Katell Abalain vous répond comme on répond à un navire : des phrases courtes, très nettes, et à la fin de chacune, un petit silence pour vous laisser la place.',
    nodes: [
      N('k1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'À la radio. Sans bouger. J’avais le casque sur les oreilles. … Terminé.'),
      N('k2', 1, 'Une alarme a sonné, à la passerelle ?', 'Affirmatif. Une alarme « choc ». Arrêtée à 23 h 10. Par gros temps, elle sonne pour un rien. — À quelle heure a-t-elle commencé ? — … Vous êtes brouillé. Je vous reçois très mal.', 10, { sets: ['katell_alarme'] }),
      N('k3', 1, 'Vous parliez avec Abel Kermarec ?', 'Tous les soirs. Après sa ronde, il passait devant la vitre, il mettait sa main en forme de micro, et il disait : « Alcyon, Alcyon, ici Abel. Rien à signaler. » Je répondais : « Bien reçu, Abel. » [Elle remet son casque.] C’est idiot. Il était à un mètre.', -5, { sets: ['katell_abel'] }),
      N('k4', 2, 'Que s’est-il passé, à votre retour ?', 'L’alarme sonnait. Elle sonnait depuis vingt-trois minutes, dans une pièce vide. Je l’ai arrêtée, et j’ai écrit : « Rien à signaler. » [Un souffle, dans le micro.] En quatre ans, c’est la seule phrase fausse de ce cahier.', -10, { requires: { flags: ['katell_infirmerie'] }, sets: ['katell_rien'] }),
      N('k5', 3, 'Vous allez le dire à la cheffe ?', 'Elle le sait. Elle a vu mon fauteuil vide, et elle n’a rien dit, pour ne pas me gêner. Moi, je l’ai vue à son bureau, et je n’ai rien dit non plus. Ici, on se tait par gentillesse. [Un silence.] Cela fait beaucoup de silences, pour une seule nuit.', -10, { requires: { flags: ['katell_infirmerie'] }, sets: ['katell_silences'] })
    ],
    presents: [
      Pr('A11', 1, 'Entre 22 h 30 et 23 h 10 ? Il manque… deux lignes. C’est l’encre. … C’est moi. J’ai oublié. … Je n’oublie jamais. Passez à la question suivante, à vous.', { mood: 10, sets: ['katell_trou'] }),
      Pr('A03', 1, 'Le capitaine Marzin voit tout. En juin, il m’a appelée sur le canal de détresse pour me dire que j’avais changé de lunettes. Il était à deux milles.', { mood: -5 }),
      Pr('B11', 2, '… Bien reçu. [Elle enlève son casque. On entend sa vraie voix, qui est plus jeune.] Douze semaines. À bord, enceinte, on n’a plus le droit de rester. Je voulais finir la nuit. Une nuit de plus, c’était tout.', { contradiction: true, requiresAsked: 'k1', sets: ['katell_infirmerie'] }),
      Pr('B01', 2, '« Fermée. » … La semaine dernière, le port de Concarneau m’a écrit pour me souhaiter la bienvenue. J’ai répondu qu’ils se trompaient de Katell. [Elle regarde vers le bureau de la cheffe.] Ils ne se trompaient pas.', { mood: 5, sets: ['katell_port'] }),
      Pr('C12', 3, '« Lui, il ne peut pas. » Moi aussi, je l’ai dit. On l’a tous dit. Personne n’a dit : « Je l’ai vu dans son lit. » Négatif. Personne.', { mood: 10, sets: ['katell_personne'] })
    ],
    tooEarly: '« Message incomplet. Recommencez quand vous aurez tout. À vous. »',
    default: '« Rien à signaler. … Non. Attendez. Cette fois, c’est vrai. »'
  },

  celian: {
    mood: 40, intro: 'Célian Ferracci vous répond en marchant. Derrière lui, on voit passer la salle à manger, puis le couloir, puis de nouveau la salle à manger. Il a de la peinture verte jusqu’au coude.',
    nodes: [
      N('c1', 1, 'Où étiez-vous, hier soir, de 22 h 30 à 23 h 30 ?', 'J’ai pris une douche. Et à 23 h 05, j’ai croisé Abel, à la borne 2. Il était assis sur son tabouret. Il m’a dit : « Bonne nuit, petit. » Il le dit tous les soirs. … Il le disait.'),
      N('c2', 1, 'Sur la coursive, à 21 h 40, où aviez-vous posé votre pot de peinture ?', 'Par terre, sur la plaque du milieu. Quinze kilos, plus moi. Elle n’a pas bougé d’un poil. Pourquoi ?', 0, { sets: ['celian_pot'] }),
      N('c3', 1, 'Pourquoi courez-vous tout le temps ?', 'C’est pour me réchauffer. C’est long, le tour, quand il… [Il s’arrête net.] Le tour de la question. Je voulais dire : le tour de la question.', 15, { sets: ['celian_tour'] }),
      N('c4', 2, 'Depuis quand faites-vous ses trois quarts ?', 'Depuis le 17 octobre. Il badgeait la première borne, il me lançait le badge, et je partais dans l’autre sens. Il disait : « Fais-moi mes trois quarts, je m’occupe de la musique. » Il m’attendait à la borne 2, avec le thermos. J’avais droit au premier gobelet.', -10, { requires: { flags: ['celian_badge'] }, sets: ['celian_troisquarts'] }),
      N('c5', 3, 'Vous comprenez ce que ce badge a changé ?', 'Dix-huit minutes. J’ai badgé la 3. J’ai badgé la 2. La machine a écrit : « Bonne nuit, Abel », et moi, j’ai répondu bonne nuit. [Il ne marche plus.] Sans moi, il serait mort au travail. Avec moi, il est mort pour rien. C’est moi qui ai fini sa ronde. C’est moi qui l’ai rayé.', -20, { requires: { flags: ['celian_badge', 'z:service'] }, sets: ['celian_aveu'] })
    ],
    presents: [
      Pr('A05', 1, 'À l’envers ? C’est… C’est pour avoir le vent dans le dos. — Des deux côtés ? — … Il tourne, le vent.', { mood: 10, sets: ['celian_vent'] }),
      Pr('A12', 1, 'Vous avez écouté Ange ? [Il s’assied par terre, d’un coup.] D’accord. Le tabouret était vide. Il y avait sa couverture, pliée, et le thermos, encore chaud. J’ai attendu cinq minutes. J’ai pensé : il est rentré sans moi. J’avais son badge dans la poche. Je l’ai toujours.', { contradiction: true, requiresAsked: 'c1', sets: ['celian_badge'] }),
      Pr('B03', 2, 'La 17 ? Je suis passé dessus, jeudi, à 23 h 10, pour rentrer. Elle n’a pas sonné comme d’habitude. [Il regarde ses pieds.] J’ai pensé que c’était moi.', { mood: 10, sets: ['celian_fausse'] }),
      Pr('B05', 2, 'Dimanche, sous moi, l’attache a fait « clac ». Je suis descendu de dix centimètres. J’ai ri, moi. Abel, il était tout blanc. Il n’a pas dit un mot. Il est allé commander.', { sets: ['celian_attache'] }),
      Pr('B08', 2, 'La goutte, c’est ma peinture. « Vert Alcyon. » J’en ai fait tomber une sur chaque plaque, j’en étais malade. Abel m’a dit : « Laisse, petit. Comme ça, on saura que tu es passé. »', { mood: 10, sets: ['celian_goutte'] }),
      Pr('C03', 3, 'J’étais en congé. C’était ma lampe. Il y est allé pour me rendre service. [Un temps.] C’est fou, quand même. Sur ce bateau, tout le monde a tout fait pour quelqu’un.', { mood: 10, sets: ['celian_conge'] }),
      Pr('C06', 3, '« Hors service, un accident relève de la vie privée. » Blaise me l’a lu, la première fois que j’ai mangé ici. Il faisait des voix. J’ai tellement ri.', { mood: 10, sets: ['celian_reglement'] })
    ],
    tooEarly: '« Je ne peux pas. J’ai promis. Et celui à qui j’ai promis… Je ne peux pas. »',
    default: '« Je ne sais pas ! Je peins ! »'
  }
};

export const accusation = {
  intro: 'Vendredi, 7 h 50. D’un seul coup, le vent s’arrête. À la radio, le pilote annonce dix minutes. Sur l’hélisurface, sept personnes attendent avec sept petits sacs, et personne ne regarde personne. La commandante Vauthier est au bout du fil. « Je vous écoute. Un seul nom. » Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a fait tomber Abel Kermarec ?', points: 30, choices: SUS, answer: 'blaise' },
    { id: 'complice', text: 'Sans le savoir, qui a aidé {qui}, cette nuit-là ?', points: 15, choices: [['aucun', 'Personne'], ...SUS], answer: 'celian' },
    { id: 'comment', text: 'Comment est-il tombé ?', points: 10, choices: [['rafale', 'Une rafale l’a poussé, pendant qu’il regardait la mer'], ['rouille', 'Une attache rouillée a cassé sous son poids'], ['quart', 'On avait enlevé les attaches d’une plaque, et on l’avait tournée d’un quart de tour'], ['dos', 'On l’a poussé dans le dos, dans le noir']], answer: 'quart' },
    { id: 'ou', text: 'D’où est-il tombé ?', points: 10, choices: [['lisse', 'De la lisse jaune, sur le pont principal'], ['nord', 'De la coursive nord, plaque 17'], ['borne', 'De la borne 2, à la fin de la ronde'], ['helisurface', 'De l’hélisurface'], ['echelle', 'De l’échelle de la grue']], answer: 'nord' },
    { id: 'quand', text: 'À quelle heure du bord est-il tombé ?', points: 10, choices: [['t2147', '21 h 47'], ['t2247', '22 h 47'], ['t2252', '22 h 52'], ['t2305', '23 h 05'], ['t2312', '23 h 12']], answer: 't2247' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['oiseaux', 'Pour que l’on éteigne la coursive, à cause des oiseaux'], ['fiche', 'Pour cacher une fausse grippe dans un registre'], ['compteur', 'Pour l’empêcher de remettre le compteur à zéro, avant les 2 000 jours'], ['argent', 'Pour ne plus lui verser 300 euros par mois'], ['enfant', 'Pour cacher un enfant à naître']], answer: 'compteur' },
    { id: 'mise', text: 'Comment a-t-on fait croire à un malheur privé ?', points: 15, choices: [['badge', 'On a fabriqué un deuxième badge à son nom'], ['plaque', 'On a remplacé la plaque tombée, et accroché le casque au pont principal'], ['horloge', 'On a avancé toutes les horloges du bord'], ['corps', 'On a transporté le corps sur le pont inférieur']], answer: 'plaque' }
  ]
};

export const solution = {
  summary: 'Blaise Deswarte, électricien et délégué du personnel, a tué Abel Kermarec le jeudi 8 décembre 2033, à 22 h 47. Il ne l’a pas touché. Il a enlevé les quatre attaches de la plaque 17, il l’a tournée d’un quart de tour, et il est allé attendre que la troisième note ne vienne pas. À minuit, Abel Kermarec devait remettre le compteur à zéro, et raconter l’accident d’octobre, qu’ils cachaient ensemble. Blaise Deswarte voulait sauver soixante-deux emplois. Ils étaient perdus depuis huit jours. Célian Ferracci, le peintre, a fini la ronde avec le badge d’un mort : sans le savoir, il a changé un accident du travail en malheur privé.',
  how: 'Chaque soir, de 21 h 50 à 22 h 10, Abel Kermarec se fait soigner le genou (B10). Jeudi, à 21 h 52, Blaise Deswarte coupe le circuit 4 (B09), met un harnais (C02) et descend sur la coursive. Il enlève les quatre attaches de la plaque 17 et la repose d’un quart de tour (B08) : elle a l’air en place, et elle ne porte plus rien (B04). À 22 h 47, Abel Kermarec joue le do, puis le mi, et pose le pied sur le sol.',
  why: 'Le 14 octobre, Blaise Deswarte est sorti sur la coursive, les yeux fermés, pour rendre service. Il a reposé la plaque 15 de travers, et la jambe d’Abel Kermarec y est passée (C03). Ils l’ont caché, pour les 2 000 jours et pour les cinq ans promis (C06, A10). Le 6 décembre, Abel Kermarec a décidé de le dire (C03, C05). Blaise Deswarte ne savait pas que la fermeture était déjà signée (C07).',
  when: '22 h 47. Le capteur note 21 h 47 en temps universel (A09) ; en décembre, on ajoute une heure (A11). Le gâteau de Dagny Haugen est d’accord : au four à 22 h 05, plus 42 minutes (A08).',
  staging: 'À 22 h 52, il éteint une deuxième fois (B09). Il bouche le trou avec la plaque 151, prise au plancher de l’atelier (B04), et quatre attaches neuves (B05). La troisième est à l’envers : il travaille à tâtons (C08). À 23 h 12, il accroche le casque à la lisse du pont principal, avec une perche, sans s’approcher du bord (C10, C08). À minuit, pendant que tous les autres sont en bas, il tourne le compteur (C09, C11). Le badge, lui, avait déjà fini la ronde, à 23 h 05, dans la poche de Célian Ferracci (A05, A12).',
  twist: 'On croyait qu’il avait éteint pour ne pas être vu. Il avait éteint pour ne pas voir le vide. Tout l’équipage vous donnait son vertige comme une preuve d’innocence : c’était sa signature, au bas de chaque geste. Le noir, le harnais, la perche. Et les trois notes étaient pour lui. Depuis cinq ans, chaque soir, à l’heure exacte de sa chute, un homme tapait du pied sur la plaque 17 pour lui dire qu’il y avait un sol. Il l’a tué avec la note qui le faisait dormir. Voilà pourquoi il jurait en avoir entendu trois : s’il disait deux, Abel était mort.',
  chain: [
    'Deux personnes font la ronde avec un seul badge (A05, A04). À 23 h 05, Célian Ferracci n’a trouvé qu’un tabouret vide (A12).',
    'La chute a duré une seconde et demie : onze mètres. C’est la hauteur de la coursive, pas celle du pont principal (A09, A01).',
    'Il est tombé à 22 h 47, entre le mi et le sol, sur la plaque 17 (A09, A11, A08, A13).',
    'Sous les ongles, de la peinture verte encore molle (A02, B02). La lisse du pont est jaune, et personne n’a touché son sel (A14).',
    'La plaque que l’on trouve à la place de la 17 est fausse : 370 Hz, pas de rouille, pas de goutte, des attaches neuves (B03, B05). Dessous, elle porte le numéro 151 : elle vient de l’atelier (B04).',
    'La vraie plaque 17 a été dévissée à la clé et tournée d’un quart de tour (B08, B04). C’est un piège.',
    'La coursive a été éteinte deux fois, à la main, depuis l’atelier (B09). À 22 h 52, six personnes sur sept étaient ailleurs (C12).',
    'Personne ne pouvait voir la plaque 17 (C08). Il n’a donc pas éteint pour se cacher. Le harnais jamais décroché (C02), la perche de 2,40 m (C08) : il avait peur du vide (B14).',
    'La doublure du harnais, réglé pour quelqu’un de large, le confirme : le test ADN répond Blaise Deswarte.',
    'Il connaissait le règlement par cœur (C06), il savait qu’Abel Kermarec allait tout dire à minuit (C03), et il était seul devant le compteur quand il est passé à 2 000 (C11).'
  ],
  eliminations: [
    { suspect: 'hermance', pieces: ['B13', 'B01'], reason: 'De 22 h 31 à 23 h 09, elle ne quitte pas l’image d’une réunion vidéo. Et elle savait que les 2 000 jours ne sauveraient rien.' },
    { suspect: 'oumou', pieces: ['B11'], reason: 'À 22 h 52, sa main tient la sonde de l’appareil d’échographie, qui enregistre sans s’arrêter.' },
    { suspect: 'mirko', pieces: ['B12', 'B06'], reason: 'De 21 h 34 à 23 h 21, il n’a pas quitté le siège de la grue. Sa photo de 22 h 55 a été prise de là-haut.' },
    { suspect: 'dagny', pieces: ['B13'], reason: 'À 22 h 52, elle entre dans l’image, à la passerelle, avec le dernier morceau de gâteau.' },
    { suspect: 'katell', pieces: ['B11'], reason: 'À 22 h 52, elle est allongée à l’infirmerie, et elle écoute un cœur.' },
    { suspect: 'celian', pieces: ['A05', 'B09', 'C12'], reason: 'Il n’a pas tué : à 22 h 53, il badge la borne 3, à cinq minutes de l’atelier. Mais il a fini la ronde d’un mort. Il est le complice, sans l’avoir su.' }
  ],
  redHerrings: [
    { what: 'Le casque sur la lisse jaune', resolution: 'Accroché à 23 h 12, au bout d’une perche, vingt-cinq minutes après la chute.' },
    { what: 'La « grippe » du 14 octobre', resolution: 'Un genou cassé, écrit autrement, par amitié.' },
    { what: 'L’alarme arrêtée à 23 h 10', resolution: 'Elle a sonné vingt-trois minutes dans une pièce vide. Katell Abalain était à l’infirmerie, avec quelqu’un de cinquante-quatre millimètres.' },
    { what: '« Couchée à 22 h 30 »', resolution: 'Hermance Ryckewaert apprenait à se taire, en vidéo, avec le siège.' },
    { what: 'La dispute de jeudi midi', resolution: 'Elle était finie le soir même. Avec du pain coupé très petit.' },
    { what: 'Les miettes de Mirko', resolution: 'Une toutes les vingt minutes, pour soixante grammes de grive.' },
    { what: 'Les virements de 300 euros', resolution: 'Blaise Deswarte payait un genou qu’il avait cassé. Mercredi, Abel Kermarec lui a rendu son argent : il ne voulait plus se taire.' },
    { what: 'Le gâteau brûlé', resolution: 'Il attendait une note.' }
  ],
  epilogue: [
    'L’hélicoptère s’est posé à 8 h 04. Pour le rejoindre, il faut traverser le pont, au petit jour, avec la mer des deux côtés. Blaise Deswarte s’est arrêté à la porte. Il n’avait pas vu la mer depuis cinq ans. Personne ne disait rien. Alors le gendarme Prigent, qui était vert, lui a tendu son bras. « Moi non plus, je n’aime pas cela. Ne regardez pas en bas. Regardez-moi : j’ai l’air plus malade que vous. » Ils ont traversé comme deux très vieux messieurs. Derrière eux, dans le réfectoire, quelqu’un a tapé du pied, trois fois. On n’a jamais su qui. Blaise Deswarte a fermé les yeux, et il a compté.',
    'Avant de partir, Hermance Ryckewaert a rassemblé tout le monde devant le compteur. Elle avait la petite clé. Elle leur a dit la fermeture, le 30 novembre, la chanson, tout. Elle leur a dit octobre. Puis elle a donné un quart de tour, vers la gauche, et le chiffre est tombé à zéro avec un bruit de tiroir. Personne n’a applaudi. Mais Célian Ferracci a sorti le badge de sa poche, il l’a posé dessous, et il a dit : « Fin de service. » Sur la fiche d’Abel Kermarec, on a corrigé un mot. Il y avait « privé ». Il y a « au travail ». Les neuf places, la cheffe les a trouvées en trois semaines. La dernière, c’était la sienne.',
    'Le 31 mars 2034, au soir, on a éteint l’Alcyon, une rangée de lampes après l’autre. Le compteur disait 112. C’est le seul nombre juste qu’il ait jamais affiché aussi longtemps. Mirko Lazarevic est monté une dernière fois dans sa grue, avec une boîte percée de petits trous. Soixante pesait soixante et onze grammes. Elle a fait un tour, elle n’a rien trouvé à regarder, et elle est partie tout droit. À Bømlo, au printemps, il y a une maison rouge au bord de l’eau. Devant la porte, il y a une plaque de métal, un peu tordue, avec une goutte de peinture verte. Elle repose dans le bon sens. Dagny Haugen n’a pas mis de sonnette. Quand quelqu’un vient la voir, elle le sait toujours. La plaque fait sol.'
  ]
};
