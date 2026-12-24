// Noyer le poisson — interrogatoires, accusation et solution.
import { SUS } from './puzzles.mjs';
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  colin: {
    mood: 40, intro: 'Colin Abadie est assis sur la première marche de l’accueil, dans une combinaison de plongée toute sèche. Personne ne lui a dit qu’il pouvait l’enlever. Il fait et défait un nœud, sur un bout de ficelle.',
    nodes: [
      N('n1', 1, 'Racontez-nous cette bouteille.', 'On l’a remplie à deux. L’aiguille montait, et elle comptait tout haut, pour m’apprendre. À 200, elle a dit : « Voilà. De quoi rêver une heure vingt. » J’ai attaché l’étiquette avec un nœud de chaise. C’est elle qui me l’avait montré.'),
      N('n2', 1, 'Vous étiez vraiment au local, tout l’après-midi ?', 'Oui. … Non. … Oui. [Il cache ses doigts sous ses genoux.] Vous pouvez demander à… Non. Il n’y avait personne pour me voir. Écrivez : oui.', 10),
      N('n3', 1, 'Pourquoi n’avez-vous pas plongé ?', '[Très long silence.] Tout le monde criait : « Saute ! » Elle, tout en bas, elle me regardait. Elle a fait un geste. Et je n’ai pas sauté. Je ne saurai jamais si c’est ce qu’elle voulait.', 5),
      N('n4', 2, 'On a échangé les bouteilles. Ce n’était pas la vôtre.', 'La 6819 ? … Mais elle est à la retraite. Je lui passais un chiffon tous les vendredis. [Il écrit les deux numéros sur sa main, l’un sous l’autre.] Alors j’ai vu les bons chiffres. Dans le mauvais ordre.', -10, { requires: { flags: ['z:numero'] }, sets: ['colin_sait'] })
    ],
    presents: [
      Pr('A08', 1, 'Son petit livre. J’en ai recopié deux pages dans mon téléphone, pour les apprendre dans le bus. « Aie peur, mais respire. » Celle-là, je n’ai pas eu besoin de la recopier.', { sets: ['colin_livre'] }),
      Pr('A09', 1, 'Les vieilles, sur l’étagère du bas. Elle leur disait bonjour, le matin, en entrant : « Bonjour, mesdames. » Au début, j’ai cru qu’elle me parlait.', { sets: ['colin_etagere'] }),
      Pr('B02', 2, '[Il regarde la deuxième image, longtemps.] Ce geste-là, sous le menton. C’est celui qu’elle m’a fait. Je sais d’où il vient. Mais si je vous le dis, il faut que je vous dise le reste.', { sets: ['colin_geste'] }),
      Pr('C12', 3, '[Il se regarde flotter.] Neuf secondes ? Elle m’avait dit sept. Pour que je ne prenne pas la grosse tête. … Je ne sais pas nager. Voilà. Un apprenti plongeur qui ne sait pas nager. Elle l’avait deviné le premier jour. Neuf semaines qu’elle m’apprenait, avec des brassards, et une raie qui s’appelle Monique. J’ai menti, parce qu’on ne garde pas quelqu’un comme moi. Elle, elle me gardait.', { contradiction: true, requiresAsked: 'n1', sets: ['colin_nage'], confession: 'partielle', mood: 20 }),
      Pr('C09', 3, 'Elle lui proposait des leçons. À lui. [Il commence à rire, et cela finit autrement.] Elle avait même pensé aux brassards.', { sets: ['colin_lettre'], mood: -10 })
    ],
    tooEarly: '« Je ne sais pas. C’est ma faute, mais je ne sais pas comment. »',
    default: '« Pardon. Cela ne me dit rien. »'
  },
  esther: {
    mood: 45, intro: 'Esther Rivoire est à sa table à dessin, au milieu des crayons de couleur. Elle vous montre la chaise d’en face, celle qui est dans la lumière. Elle pose deux carnets : un pour elle, un pour vous. Puis elle attend que vous la regardiez.',
    nodes: [
      N('e1', 1, 'Pourquoi avez-vous tiré l’alarme ?', '[Elle écrit.] « Par erreur. Excusez-moi. » [Elle souligne « erreur », deux fois. La mine casse.]'),
      N('e2', 1, 'Vous étiez amies ?', '[Elle écrit longtemps.] « Depuis mes douze ans. C’est la première personne qui m’a demandé : “Tu peux répéter ?” D’habitude, c’est moi qui le demande. »'),
      N('e3', 1, 'On vous a vues vous disputer, samedi matin.', '[Elle sourit, pour la première fois.] « Elle racontait un mérou. Il devenait plus gros à chaque fois. »', -5),
      N('e4', 2, '(Écrire sur le carnet : « Vous aviez bien lu. »)', '[Elle lit. Elle vous regarde. Vous lui montrez la photo du hublot, l’eau, la girafe. Elle relit la phrase. Elle met ses deux mains devant sa bouche, comme pour ne pas parler trop fort.]', -15, { requires: { flags: ['z:vitre'] }, sets: ['esther_sait'] })
    ],
    presents: [
      Pr('A08', 1, '« C’est moi qui ai fait les dessins. Elle trouvait que je lui faisais un trop grand nez. Je les ai tous refaits. J’ai agrandi le nez. »', { sets: ['esther_livre'] }),
      Pr('A03', 1, '[Elle pose un doigt sur elle-même, sur la quatrième photo.] « Je me suis retournée. Elle faisait encore un signe. Je ne l’ai pas compris. En vingt-trois ans, c’est le seul. »', { sets: ['esther_signe'] }),
      Pr('B02', 2, '[Ses mains refont les gestes, toutes seules.] « DANGER. VITRE. Un nombre. DEHORS. » [Elle pose le crayon. Elle le reprend.] « Je n’ai pas tiré l’alarme par erreur. Je l’ai tirée parce qu’elle me l’a demandé. Et puis quelqu’un m’a écrit que je m’étais trompée. J’ai cru un carnet plutôt que mes yeux. »', { contradiction: true, requiresAsked: 'e1', sets: ['esther_alarme'], confession: 'partielle', mood: 20 }),
      Pr('B09', 2, '[Elle regarde l’eau. Puis elle montre un endroit, sous la vitre cassée, et dessine très vite une petite fille endormie.] « Là. Elle avait déjà mis son oreiller. »', { sets: ['esther_tunnel'] }),
      Pr('C07', 3, '[Vous lui montrez la phrase du capitaine. Puis vous la lui montrez une deuxième fois, comme il l’a demandé. Elle lit : « L’alarme n’a rien changé pour elle. Elle a tout changé pour deux cents personnes. » Elle vous rend la feuille. Elle la reprend.] « Je peux la garder ? »', { sets: ['esther_libre'], mood: -20 })
    ],
    tooEarly: '[Elle écrit :] « Je ne sais pas. Et ce que je sais, je n’en suis plus sûre. »',
    default: '[Elle secoue la tête, et vous tend un crayon.]'
  },
  albane: {
    mood: 55, intro: 'Dans la salle des abysses, il fait noir. Une petite lampe rouge, un bassin haut comme une maison, et quelque chose de très vieux qui passe derrière la vitre. Le docteur Albane Falguière parle tout bas. « Il a le sommeil léger. »',
    nodes: [
      N('a1', 1, 'Où étiez-vous, à cinq heures ?', 'Ici. Je donnais à manger à Mathusalem. Il mange à heure fixe. Il fait tout à heure fixe.'),
      N('a2', 1, 'Quel âge a-t-il ?', 'Quatre cents millions d’années, si l’on compte la famille. Lui… [Elle hésite.] Lui, il fait plus jeune.'),
      N('a3', 1, 'Josépha Cazenave plongeait-elle dans ce bassin ?', 'Tous les mardis, pour nettoyer la vitre. Elle le voyait de tout près. Elle ne m’a jamais posé de question. C’était sa façon d’être gentille.', -5),
      N('a4', 2, 'Qui vous a envoyé le plongeur de secours ?', 'Constant Verdeil. Je voulais une lampe, il m’a donné un homme. Il m’a dit : « Ce soir, il ne servira à rien. » Je l’ai remercié. Vous vous rendez compte ? Je lui ai dit merci.', 5, { sets: ['albane_ghislain'] })
    ],
    presents: [
      Pr('A07', 1, 'Vous m’avez écoutée. [Elle allume la lumière. C’est la première fois depuis deux ans.] Il est mort un dimanche. Il y avait une classe de maternelle, derrière la vitre, avec des dessins de lui. J’ai tendu un drap, et j’ai dit : « Il fait la sieste. » Après, je n’ai plus jamais trouvé la bonne phrase.', { contradiction: true, requiresAsked: 'a1', sets: ['albane_robot'], confession: 'partielle', mood: 20 }),
      Pr('B11', 2, 'Le petit clic ? C’est la quarante et unième seconde. Monsieur Bruyère appelle cela « le prix du charme ».', { sets: ['albane_clic'] }),
      Pr('C13', 3, 'Son œil gauche… me filmait ? Depuis deux ans ? [Elle regarde le poisson. Il passe. Clic.] Alors personne au monde ne m’a vue pleurer aussi souvent que lui.', { sets: ['albane_oeil'], mood: -10 })
    ],
    tooEarly: '« Je ne peux pas encore vous répondre. Lui non plus. »',
    default: '« Cela ne concerne pas les grands fonds. »'
  },
  constant: {
    mood: 70, intro: 'Constant Verdeil vous reçoit debout. Derrière lui, des classeurs bleus, quatre écrans, et un seul tableau : un voilier, vu de très loin. Il aligne trois crayons. « Posez toutes les questions que vous voulez. J’ai une réponse pour chacune. »',
    nodes: [
      N('c1', 1, 'Et à cinq heures, vous faisiez quoi ?', 'Ma ronde. Six bornes, six bips. À pied. C’est excellent pour le cœur. Vous pouvez vérifier : tout est dans l’ordinateur.'),
      N('c2', 1, 'Vous plongez, vous aussi ?', 'Moi ? Non. [Il fait un pas en arrière, loin de la vitre.] À chacun son métier. Le mien, c’est que l’eau reste à sa place.'),
      N('c3', 1, 'Comment va votre pouce ?', 'Très bien, merci. C’est du papier. Le papier est sournois.', 5),
      N('c4', 2, 'Vous aviez approuvé le dernier spectacle ?', 'Je signe quarante papiers par jour. Si je les lisais, je n’aurais pas le temps de les signer. [Il remet un crayon bien droit. Il l’était déjà.]', 10),
      N('c5', 3, 'C’est fini, monsieur Verdeil.', '[Vous posez le trousseau sur la table. Les six rondelles font leur bruit de dominos. Il les regarde.] Je n’ai jamais mis la tête sous l’eau. Pas une fois. En vingt-deux ans. Au début, je voulais seulement que personne ne le sache. Alors j’ai inventé des plongeurs. Ils étaient très bien, mes plongeurs : toujours à l’heure, jamais inquiets. Et elle, elle allait allumer une lumière blanche, et tout le monde aurait vu que je n’étais jamais allé voir. J’ai changé une bouteille. J’ai écrit une page. … Elle pouvait remonter, vous savez ? Je l’ai vue regarder la Bulle. Et elle est partie de l’autre côté. Je me repasse les images, et je ne comprends pas.', 0, { requires: { flags: ['constant_ronde', 'constant_pouce', 'constant_abysse'] }, sets: ['constant_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A12', 1, 'Un grand coup sourd ? L’arrosage automatique. Je l’ai déjà dit à la radio. Je peux le mettre par écrit, si cela vous rassure.', { sets: ['constant_arrosage'] }),
      Pr('B09', 2, 'Une petite infiltration. [Il aligne un crayon.] L’essentiel, c’est que les procédures ont fonctionné.', { sets: ['constant_fuite'] }),
      Pr('B10', 2, 'Une enfant qui joue avec du matériel, derrière une corde. Il faudra mettre une corde devant la corde.', { sets: ['constant_corde'] }),
      Pr('C06', 3, 'Trente-deux secondes… L’ordinateur se sera trompé. [L’ordinateur ne se trompe jamais. C’est lui qui le répète, depuis vingt ans.]', { contradiction: true, requiresAsked: 'c1', sets: ['constant_ronde'], mood: 20 }),
      Pr('C08', 3, 'Un crabe ? Quel crabe ? [Personne n’avait parlé d’un crabe.]', { contradiction: true, requiresAsked: 'c3', sets: ['constant_pouce'], mood: 20 }),
      Pr('C03', 3, 'C’est mon compte, oui. [Il lit toutes les lignes, jusqu’en bas. Il s’arrête sur les cinq euros.] J’avais demandé combien donnaient les autres. On m’a répondu : « Ce que tu veux. » C’est très imprécis.', { contradiction: true, requiresAsked: 'c1', sets: ['constant_abysse'], mood: 20 }),
      Pr('C09', 3, '« J’ai des brassards. » [Il replie la lettre, exactement dans ses plis.] Elle écrivait gros. Comme si j’étais loin.', { sets: ['constant_lettre'], mood: 10 })
    ],
    tooEarly: '« Ce point sera traité dans le rapport. »',
    default: '« Tout est sous contrôle. »'
  },
  fantine: {
    mood: 50, intro: 'Fantine Ollivier est à genoux devant un bac, la joue contre la vitre. De l’autre côté, un œil doré vous regarde. « Ne parlez pas trop fort. Il comprend presque tout. Surtout ce qui se mange. »',
    nodes: [
      N('f1', 1, 'Vos poulpes étaient tous là, cet après-midi ?', 'Tous. Arsène n’a pas quitté son bac. Regardez : vingt-quatre cadenas. [Elle les compte. Elle en trouve vingt-trois. Elle recompte.]'),
      N('f2', 1, 'C’est vous qui l’avez remontée.', 'Dans l’eau, elle ne pesait rien. C’est l’eau qui porte. C’est quand on sort que c’est lourd.', -5),
      N('f3', 1, 'Que sait-il ouvrir, votre Arsène ?', 'Les bocaux, les robinets, les sacs à main. Une fois, une voiture. [Elle s’arrête.] Pas les bouteilles de plongée. Je crois. Je ne sais pas.', 10),
      N('f4', 2, 'Arsène n’a rien ouvert. On a échangé les bouteilles.', 'C’est sûr ? C’est bien sûr ? [Elle colle son front contre la vitre. En face, un bras se pose, ventouse par ventouse.] Tu entends ? Ce n’est pas toi, gros bêta.', -15, { requires: { flags: ['z:numero'] }, sets: ['fantine_soulagee'] })
    ],
    presents: [
      Pr('A05', 1, 'Une flaque ? Ce n’est pas un poulpe. Un poulpe, cela ne fait pas une flaque. Cela fait une route.', { sets: ['fantine_flaque'] }),
      Pr('B03', 2, 'Dix minutes. J’ai arrêté la mer pendant dix minutes. … Un poulpe qui sort, on appelle cela un accident, et on l’envoie ailleurs. Josépha, elle, l’appelait « l’Artiste ». Elle a trouvé sa trace mouillée dans le couloir, un matin. Elle l’a essuyée, et elle n’a rien dit.', { contradiction: true, requiresAsked: 'f1', sets: ['fantine_mer'], confession: 'partielle', mood: 20 }),
      Pr('B13', 2, 'Mado a gardé le ticket ! [Elle rit un peu.] Il aime les cornichons, et il déteste le vinaigre. Allez comprendre.', { sets: ['fantine_ticket'], mood: -5 }),
      Pr('C08', 3, 'Il a goûté le pouce de M. Verdeil, et il est devenu tout blanc ? … Arsène goûte tout le monde. Il ne devient blanc que lorsqu’il a peur.', { sets: ['fantine_blanc'] })
    ],
    tooEarly: '« Je ne sais pas. Lui, il sait peut-être. Il ne le dira pas. »',
    default: '« Ce n’est pas à nous. »'
  },
  hippolyte: {
    mood: 60, intro: 'Neptune est assis devant son miroir, le trident sur les genoux. Autour du miroir, il y a des ampoules, et des dizaines de petits papiers. « Entrez, mortels ! … Pardon. C’est l’habitude. Asseyez-vous. Je m’appelle Hippolyte. C’est écrit ici. »',
    nodes: [
      N('h1', 1, '« C’est dans le texte. » Quel texte ?', 'J’ai improvisé. Cela s’appelle le métier. [Il ne regarde pas ses genoux. Il fait très attention à ne pas les regarder.]'),
      N('h2', 1, 'Vous la connaissiez bien ?', 'Douze ans de spectacle. Elle dedans, moi devant. Quand je perdais une phrase, elle me la soufflait avec les doigts, à travers la vitre. Elle n’a jamais dit aux autres que je les perdais toutes.', -5),
      N('h3', 1, 'Vous avez vu qu’elle ne jouait plus ?', 'J’avais… les yeux ailleurs. [Il tire sur sa barbe.] On croit toujours qu’un dieu voit tout.', 10),
      N('h4', 2, 'Cette page, quelqu’un vous l’a donnée.', '[Il enlève sa barbe. Dessous, il y a un vieux monsieur.] Elle était imprimée en grosses lettres. Quelqu’un avait pensé à faire de grosses lettres, pour moi. J’ai trouvé cela gentil.', -5, { requires: { flags: ['z:page'] }, sets: ['hippolyte_page'] }),
      N('h5', 3, 'Qui vous a donné la page ?', 'Constant Verdeil. À 17 h 40, dans ma loge. « C’est une idée de Josépha. Une surprise, pour ses adieux. Surtout, ne dites rien à Tiago. » Je l’ai écrit tout de suite, pour ne pas l’oublier. Et j’ai oublié où. [Il cherche autour du miroir. Il décolle un petit papier : « Verdeil. Page. Surprise. »] Je l’ai fait applaudir. J’ai même demandé que l’on applaudisse plus fort.', 0, { requires: { flags: ['hippolyte_voix'] }, sets: ['hippolyte_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A12', 1, 'Tiago écrit tout. C’est un scribe. A-t-il écrit que j’étais bon ? … Non. Ne me le dites pas.', { sets: ['hippolyte_tiago'] }),
      Pr('B12', 2, '[Il tient les deux pages. Ses mains tremblent, mais pas sa voix.] Oui, je lis. Je lis tout. Depuis deux ans, les mots s’en vont, et ils ne disent pas au revoir. Alors j’ai des coquillages, des manches, des barbes. Un comédien qui lit, on le renvoie. Elle le savait. Et vous voyez, je n’ai pas improvisé.', { contradiction: true, requiresAsked: 'h1', sets: ['hippolyte_lit'], confession: 'partielle', mood: 20 }),
      Pr('C01', 3, 'C’est ma voix. [Il écoute jusqu’au bout.] « Avec votre mémoire, qui vous croira ? » … Il a raison. C’est pour cela qu’il m’a choisi.', { contradiction: true, requiresAsked: 'h1', sets: ['hippolyte_voix'], mood: 15 }),
      Pr('C05', 3, 'Au dos ? [Il retourne la page.] Je n’ai lu que l’endroit. On ne retourne jamais ce qu’on vous donne. On a tort.', { sets: ['hippolyte_dos'] })
    ],
    tooEarly: '« Les dieux réfléchissent. »',
    default: '« Cela ne figure pas dans mon texte. »'
  },
  seraphin: {
    mood: 40, intro: 'Séraphin Delahaye est assis sous la baleine, sur un pliant, un thermos vide sur les genoux. Il regarde le gros bathyscaphe jaune comme on regarde sa maison. « Bonsoir. Et bonsoir à vous. » Le deuxième bonsoir est pour un poisson, juste derrière votre épaule.',
    nodes: [
      N('s1', 1, 'Où étiez-vous, cet après-midi ?', 'Rentré chez moi. À cinq heures. Je suis un homme d’habitudes. [Ce soir, tout le monde est en pantoufles. Les siennes sont les seules à être usées.]'),
      N('s2', 1, 'Vous venez vraiment tous les jours ?', 'Depuis vingt ans. On avait mis mon écluse en automatique. On m’a offert une montre. Elle est très exacte. Elle ne sert à rien.'),
      N('s3', 1, 'Et Josépha Cazenave ?', 'À la fermeture, elle me faisait bonsoir, à travers la vitre. Elle ne m’a jamais demandé pourquoi j’étais toujours le dernier à partir.', -5),
      N('s4', 2, 'Ce plouf, vous l’avez entendu d’où ?', 'D’un endroit où l’on entend très bien. C’est tout en fer. [Il se mord la lèvre.] Je ne peux pas en dire plus. On me prendrait… Non. Rien.', 10, { sets: ['seraphin_fer'] })
    ],
    presents: [
      Pr('A04', 1, 'Il est bien fait, ce plan. Il lui manque une chose : de quel endroit on entend tout. Moi, je le sais. Enfin, on me l’a dit.', { sets: ['seraphin_plan'] }),
      Pr('@cle', 2, '[Il tient la petite clé dans le creux de sa main. Il lit l’étiquette : « Soupe ».] C’était elle ? … Tous les soirs, il y a un thermos, devant le hublot. Je croyais que quelqu’un l’oubliait. Onze mois. Poireaux, le lundi. Je n’ai jamais dit merci. Je ne savais pas à qui.', { sets: ['seraphin_soupe'], mood: -15 }),
      Pr('C11', 3, 'Neuf dessins ! [Il en choisit un.] Celui-ci m’a fait un très beau nez. … Voilà. J’habite ici. Dans le bathyscaphe, depuis onze mois. C’est petit, mais on a la mer tout autour. De là, j’ai entendu le plouf, et les six petits « ding ». J’ai eu peur qu’on me mette dehors. Alors j’ai menti.', { contradiction: true, requiresAsked: 's1', sets: ['seraphin_maison'], confession: 'partielle', mood: 20 }),
      Pr('C13', 3, 'La porte vitrée, oui. Il venait des marées. J’ai vu sa manche, par le hublot : elle était plus foncée que l’autre. Elle gouttait.', { sets: ['seraphin_manche'] })
    ],
    tooEarly: '« Attendons que l’eau monte. »',
    default: '« Moi, vous savez, je ne connais que les portes. »'
  }
};

export const accusation = {
  intro: 'Samedi, 22 h 50. Dans le Grand Bassin, l’eau vous arriverait aux chevilles. Dans le hall, deux cents personnes en pyjama se sont levées, leur couverture sur les épaules. Derrière les portes étanches, on voit tourner des lumières bleues. Colin Abadie a refait ses lacets tout seul, avec des nœuds de chaise. Édith Aubertin pose la main sur le gros bouton vert. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Josépha Cazenave ?', points: 30, choices: SUS, answer: 'constant' },
    { id: 'complice', text: 'Qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'hippolyte' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['alarme', 'L’alarme a bloqué la Bulle, et l’a empêchée de remonter'], ['echange', 'On avait remplacé sa bouteille pleine par une vieille bouteille presque vide'], ['oubli', 'On avait oublié de remplir sa bouteille'], ['robinet', 'On a fermé son robinet pendant le spectacle']], answer: 'echange' },
    { id: 'ou', text: 'Où a-t-on préparé le crime ?', points: 10, choices: [['labo', 'Au laboratoire'], ['local', 'Dans le local des bouteilles'], ['loge', 'Dans la loge de Neptune'], ['passerelle', 'Sur la passerelle du Grand Bassin'], ['raies', 'Au bassin des raies']], answer: 'local' },
    { id: 'quand', text: 'À quelle heure a-t-on caché la vraie bouteille ?', points: 10, choices: [['t1620', '16 h 20'], ['t1700', '17 h 00'], ['t1710', '17 h 10'], ['t1740', '17 h 40'], ['t1842', '18 h 42']], answer: 't1710' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['controles', 'Pour cacher de fausses inspections du tunnel, payées 8 400 € par mois'], ['maquette', 'Pour cacher la mort d’un poisson célèbre'], ['place', 'Pour prendre sa place de chef plongeuse'], ['poulpe', 'Pour cacher l’évasion d’un poulpe'], ['retraite', 'Pour ne pas payer sa retraite']], answer: 'controles' },
    { id: 'mise', text: 'Comment a-t-on trompé deux cents témoins ?', points: 15, choices: [['fumee', 'On a troublé l’eau avec un rideau de bulles'], ['page', 'On a donné à Neptune une fausse dernière page : tout le monde a cru que cela faisait partie du spectacle'], ['photo', 'On a retouché la photo d’une enfant'], ['voix', 'On a imité la voix de Josépha Cazenave au micro']], answer: 'page' }
  ]
};

export const solution = {
  summary: 'Constant Verdeil, directeur technique et sécurité, a tué Josépha Cazenave. Le samedi 13 novembre 2032, peu après 17 h, dans le local des bouteilles, il a remplacé sa bouteille pleine, la 6189, par une vieille bouteille presque vide, la 6819. À 17 h 10, il cachait la vraie au bassin des marées. Depuis trois ans, il facturait chaque mois 8 400 € d’inspections du tunnel qui n’avaient jamais eu lieu. À 18 h 55, elle devait montrer à tout le monde la fissure de la vitre 17. Hippolyte Lormond, Neptune, a fait applaudir ses signes de détresse, en lisant une fausse page qu’il croyait écrite par elle.',
  how: 'Une bouteille de 40 bars tient 16 minutes (A09). Constant Verdeil a collé l’aiguille sur 200 (C04, C05), et il a coupé le fil du micro aux trois quarts, pour que personne ne l’entende (A05, A12). Il a envoyé le plongeur de secours tenir une lampe au laboratoire (B11).',
  why: 'Abysse Contrôle n’a jamais eu de plongeurs : un tampon, un répondeur, une boîte postale (C02, C03, C05). 24 vitres à 350 € : 8 400 €, qui arrivaient chaque mois sur son compte (A04, C02, C03). Le 12 mai, ses plongeurs ont « inspecté » un bassin vide (C07, C11). Josépha Cazenave l’avait prévenu (C09).',
  when: '17 h 10 : l’étiquette est mouillée jusqu’au trait 140 (B10). La mer part de 200 cm à 16 h, descend d’un centimètre par minute (B04), et s’arrête dix minutes (B03) : 60 + 10 = 70 minutes.',
  staging: 'À 17 h 34, il imprime une nouvelle dernière page, au dos d’un de ses papiers (C06, C05). À 17 h 40, il la donne à Hippolyte Lormond (B12, C01). Deux cents personnes croient que « c’est dans le texte ». Il écrit ensuite à Esther Rivoire que son alarme était une erreur (B06), et il accuse Colin Abadie (A01). À 23 h, il voulait descendre le premier dans le bassin vide, pour y remettre la bouteille 6189, vidée (A13).',
  twist: 'Josépha Cazenave pouvait se sauver. À 18 h 42, quand elle a tiré la tige, elle savait qu’il lui restait quatre minutes, et que la Bulle était à trois. Elle a vu la fissure courir sur la vitre 17, au-dessus de deux cents personnes qui l’applaudissaient. Alors elle est restée, et elle a répété cinq fois la même phrase, jusqu’à ce que quelqu’un la lise. Puis le tunnel s’est vidé. Il lui restait une minute. Elle a regardé tout en haut, et elle l’a donnée à un garçon qui ne savait pas nager, et à qui l’on criait de sauter : « Menton haut. »',
  chain: [
    'La bouteille 6189 était pleine à 16 h 50, avec deux signatures et une étiquette (A05, A09, A10). À 18 h 28, l’étiquette n’est plus là (A12) : ce n’est plus la même bouteille.',
    'De 18 h 30 à 18 h 46, il y a 16 minutes (A12, A14). À 80 minutes pour 200 bars (A09), la bouteille en contenait 40.',
    'Sur la photo de Prune, les bulles montent vers les palmes : la plongeuse a la tête en bas (A03, A08, A14). 6189 se lit 6819, une ancienne bouteille de 40 bars (A09).',
    'Pour entrer dans le local, il faut un badge bleu ou le passe général (A06). Colin Abadie et Josépha Cazenave étaient au bassin des raies de 17 h à 17 h 20 (C12, B01) : le local était vide.',
    'La vraie bouteille dort dans les algues du bassin des marées (B10). L’étiquette, la vitesse de la mer et la pause de Fantine Ollivier donnent 17 h 10 (B04, B03).',
    'Le crabe a pincé celui qui la cachait : du sang sur l’étiquette. Constant Verdeil est soigné à 17 h 18, le pouce pincé, la manche mouillée (C08). Le test ADN le confirme.',
    'Sa ronde de cinq heures tient en trente-deux secondes (C06) : il a dévissé les six bornes, et il les porte sur son trousseau (C05). Séraphin Delahaye a entendu les six « ding » (B14).',
    'La page lue par Neptune annonce, dès 17 h 40, la minute de l’air dur et celle de la dernière bulle (B12). Elle est imprimée au dos d’une ronde signée Verdeil (C05), et la voix de l’écoute n° 3 le confirme (C01).',
    'Abysse Contrôle, c’est lui : les virements de 8 400 €, le tampon et la boîte postale sont sur son compte (C02, C03), et l’inspection du 12 mai est impossible (C07, C11).',
    'De 18 h 41 à 18 h 46, il a regardé la scène en plein écran (C06). Il n’a appelé personne.'
  ],
  eliminations: [
    { suspect: 'colin', pieces: ['C12', 'B01'], reason: 'De 17 h 01 à 17 h 20, il apprend à nager au bassin des raies, devant une webcam.' },
    { suspect: 'esther', pieces: ['C13', 'C11', 'A06'], reason: 'Elle ne quitte pas la table à dessin de 17 h à 17 h 30, et elle n’a pas de badge.' },
    { suspect: 'albane', pieces: ['C13', 'A07'], reason: 'De 17 h à 17 h 15, elle a les deux bras dans un poisson, dont l’œil est une caméra.' },
    { suspect: 'fantine', pieces: ['B13', 'C13'], reason: 'De 17 h 05 à 17 h 25, elle est à la buvette, avec un poulpe et six témoins.' },
    { suspect: 'seraphin', pieces: ['C11', 'C13', 'A06'], reason: 'Il est au hublot du bathyscaphe, sur neuf dessins d’enfants, et il n’a pas de badge.' },
    { suspect: 'hippolyte', pieces: ['C13', 'A06', 'C01'], reason: 'Il n’a pas tué : à 17 h 10, il répète, et la régie l’enregistre. Mais c’est lui qui a fait applaudir. Il est le complice, sans l’avoir su.' }
  ],
  redHerrings: [
    { what: 'L’apprenti qui n’a pas plongé', resolution: 'Colin Abadie ne sait pas nager. Josépha Cazenave lui apprenait, en secret, depuis neuf semaines.' },
    { what: 'La « fausse » alarme', resolution: 'Esther Rivoire avait bien lu. Elle a sauvé deux cents personnes.' },
    { what: 'La dispute du samedi matin', resolution: 'Une histoire de mérou, racontée avec de grands gestes.' },
    { what: 'Le poulpe qui ouvre tout', resolution: 'Arsène était à la buvette. Il n’a ouvert qu’un bocal de cornichons.' },
    { what: 'Le poisson que personne n’a le droit de nourrir', resolution: 'Mathusalem marche à piles. Le vrai est mort il y a deux ans, un dimanche.' },
    { what: 'Le monsieur au hublot', resolution: 'Séraphin Delahaye habite dans le bathyscaphe. Josépha Cazenave lui apportait sa soupe.' },
    { what: '« C’est dans le texte »', resolution: 'C’était vrai. Mais ce n’était pas son texte à elle.' },
    { what: 'La mer en retard', resolution: 'Fantine Ollivier l’avait arrêtée dix minutes, pour qu’un poulpe ait le temps de sortir.' }
  ],
  epilogue: [
    'À 23 h, les portes se sont ouvertes, et Constant Verdeil a demandé à descendre le premier dans le bassin. On l’a laissé descendre. Il s’est arrêté au bas de l’échelle. Il restait un doigt d’eau, sur le sable. Il n’a pas pu avancer. Les policiers avaient des bottes : ils sont allés le chercher. Hippolyte Lormond, lui, est allé voir les deux cents dormeurs, un par un. Il leur a demandé pardon. Il n’avait pas de papier. À partir du trentième, il connaissait la phrase par cœur.',
    'Le lundi, le docteur Falguière a dit la vérité à une classe de maternelle. Un petit garçon a levé la main : « On peut voir les piles ? » C’est devenu la salle la plus visitée du Nérée. Arsène n’a plus de cadenas. Il sort, et il rentre. Le bathyscaphe a une boîte aux lettres : Séraphin Delahaye est gardien de nuit, il fait la ronde à pied, en vingt-cinq minutes, et il dit bonsoir à chaque borne. Le soir, il trouve toujours un thermos devant le hublot. Et Prune a reçu une lettre de sa grand-mère, sur du vrai papier de juge : « Tu as compté juste. Ce n’était pas ta faute. C’était ton témoignage. »',
    'Ce samedi-là, avant de partir, personne n’a osé applaudir. Alors Esther Rivoire est montée sur une caisse, elle a levé les mains, et elle les a agitées en l’air. Deux cents personnes en pyjama ont levé les mains. Cela ne faisait aucun bruit. On aurait dit des algues. Au printemps, on a rempli le Grand Bassin. Colin Abadie est descendu le premier, sans chaussures de plomb. Derrière la vitre 17, toute neuve, Esther l’attendait. Il a coulé un peu. Elle a posé sa main à plat, sous son menton. Il a relevé la tête.'
  ]
};
