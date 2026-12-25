// Un quart de tour — données générales : méta, actes, profils, lieux, suspects, chronologie, interface.
import { GENS } from '../decor/personnes.js';

export const meta = {
  title: 'Un quart de tour',
  subtitle: 'Une enquête en mer du Nord, plateforme Alcyon',
  tagline: 'Deux mille jours sans accident. Et celui-ci n’en était pas un.',
  version: '1.0.0', year: 2033,
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'ALCYON-2033-QT',
  truthCode: 'ALCYON-0112',
  setting: 'L’Alcyon, plateforme pétrolière, en mer du Nord, à soixante-quatorze kilomètres de Dunkerque. Les puits sont arrêtés, la tempête Ottilie est là, et la relève est restée à terre. D’habitude, ils sont trente et un à bord. Cette nuit, ils étaient huit. Dans le réfectoire, un compteur annonce le record de la mer du Nord : deux mille jours sans accident. Jeudi soir, à 23 h 50, dix-neuf mètres plus bas, on a trouvé Abel Kermarec, qui faisait la ronde de nuit. Ils ne sont plus que sept.',
  playerRole: 'Vous êtes l’équipe de garde de la section de recherches. Personne ne peut vous emmener sur l’Alcyon : l’hélisurface a fermé à 2 h. Vous enquêtez depuis vos bureaux. Un seul gendarme est à bord, et il a le vertige. Il a relevé la face nord en trois dimensions : vous pouvez tourner autour, vous pencher, descendre jusqu’à la mer, vous approcher de tout. Le reste passe par votre téléphone de service. Chacun de vous a un rôle, et une information que lui seul connaît. Il est 4 h. À 8 h, un hélicoptère emporte tous les témoins.',
  disclaimer: 'Tous les personnages, la plateforme, les sociétés et les numéros de ce jeu sont fictifs. Les caillebotis, les harnais et les tempêtes sont ceux du jeu : ce n’est ni un manuel de sécurité, ni un manuel de médecine. Si l’on vous demande un jour de cacher un accident, racontez-le.',
  secrets: ['blaise_aveu', 'celian_aveu', 'ne pas voir le vide', 'posée de travers', '31 mars 2034', 'le genou d’un autre', 'Il suffit d’éteindre']
};

export const victim = {
  name: 'Abel Kermarec', age: 63, born: '02/02/1970',
  role: 'Rondier de nuit. Avant, il a dansé les claquettes pendant vingt ans, dans tous les casinos de la côte.',
  portrait: 'Un ciré jaune, une barbe blanche, et le pas le plus léger du bord. Sous sa chaussure droite, il avait gardé un fer de claquettes : on l’entendait venir, et personne ne s’en plaignait. Il disait bonsoir aux manomètres. À la même heure, chaque soir, il jouait trois notes avec son pied, sur trois plaques de la coursive. Do, mi, sol. À bord, cela voulait dire : tout va bien, dormez.',
  discovery: 'Jeudi 8 décembre 2033, à 23 h 50, la cheffe de plateforme et le grutier trouvent Abel Kermarec sur le pont inférieur, face contre terre. Il a 63 ans. Son casque est accroché dix-neuf mètres plus haut, à la lisse du pont principal. Pour la Compagnie, il a fini sa ronde, il s’est penché pour regarder la mer, et c’est un malheur privé. Le compteur, lui, n’a pas bougé. Mais la cuisinière répète une phrase que personne ne comprend : « Il a manqué le sol. »'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Deux mille jours', envelope: 'Enveloppe 1',
    summary: 'Un casque sur une rambarde, une ronde terminée, un gâteau brûlé : établir d’où Abel Kermarec est tombé, et à quelle minute exacte.',
    intro: 'Vendredi 9 décembre 2033, 4 h du matin. Dehors, la tempête fait le tour du bâtiment et essaie toutes les fenêtres. Sur votre bureau : un dossier mince, un téléphone, une lampe. La commandante Vauthier n’a pas dormi. « La Compagnie m’envoie un rapport déjà écrit. Il est très bien écrit, et c’est ce qui me gêne. Un homme finit sa ronde, il se penche, il tombe. À 8 h, le vent baisse pendant vingt minutes, un hélicoptère se pose, et mes sept témoins rentrent chez eux avec un avocat. À bord, j’ai un seul gendarme, et il a le vertige. Vous avez quatre heures. Tournez autour. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Tourner autour de la plateforme, en 3D : pivotez, zoomez, descendez jusqu’à la mer.', 'Prendre en main le casque et la chaussure d’Abel Kermarec, et regarder dessous.', 'Répondre à l’appel vidéo du médecin légiste, et écouter le premier téléphone.', 'Trouver l’heure exacte de la chute : c’est la clé de l’enveloppe 2.'],
    gate: 'acte2'
  },
  {
    id: 2, title: 'Acte II — La ronde d’un mort', envelope: 'Enveloppe 2',
    summary: 'Abel Kermarec est tombé de la coursive, entre deux notes. Son badge, lui, a continué sa ronde. Et la plaque qui a cédé est toujours à sa place.',
    intro: 'Vendredi, 5 h 15. 22 h 47. À cette minute, un homme est tombé de la coursive nord. Pourtant, à 22 h 53, son badge passait au sud ; à 23 h 05, il passait à l’est. Un mort a fini sa ronde. Et quand le gendarme Prigent rampe jusqu’à l’endroit de la chute, il ne trouve pas de trou. La plaque est là, bien droite, bien vissée. Sur l’Alcyon, tout tient. Ce sont les histoires qui bougent.',
    objectives: ['Passer sous la coursive, à la lampe torche, et lire les numéros des plaques.', 'Comparer la coursive de 21 h 40 et celle de maintenant, en réalité augmentée.', 'Refaire la photo de la grive : retrouver d’où elle a été prise.', 'Prendre en main la plaque remontée du fond, et l’examiner comme un corps.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'acte3'
  },
  {
    id: 3, title: 'Acte III — Éteindre la lumière', envelope: 'Enveloppe 3',
    summary: 'Un harnais, une perche, un compteur : comprendre pourquoi quelqu’un a coupé la lumière, et ce qu’Abel Kermarec voulait faire à minuit.',
    intro: 'Vendredi, 6 h 45. 151. La plaque que l’on a mise à la place de la 17 ne vient pas de la coursive. Elle vient de l’atelier de bord, à l’intérieur, là où il ne pleut jamais. Quelqu’un l’a portée jusque-là dans le noir, et l’a vissée sans rien voir. Ce n’est plus un accident. Reste à savoir qui, reste à savoir pourquoi. Et reste cette petite chose qui empêche la commandante de dormir : quand on a peur d’être vu, on éteint. Mais là-bas, à cette heure-là, il n’y avait personne pour regarder.',
    objectives: ['Fouiller l’atelier de bord : cinq minutes, pas une de plus.', 'Choisir à qui faire passer l’unique test ADN.', 'Analyser le relevé de compte, ligne par ligne.', 'Rejouer la nuit, minute par minute, puis avec vos téléphones.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 8 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan en relief, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, métal, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur de bord', icon: '■', desc: 'Auditions, équipage, carnets. La nuit, on vous raconte tout, même ce que vous ne demandez pas.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes, images, registres, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur de bord', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur de bord (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur de bord', desc: 'Auditions, équipage, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan en relief, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur de bord', desc: 'Auditions, équipage et carnets.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, images, registres, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'refectoire', name: 'Le réfectoire', desc: 'Pont principal. Une grande table, un four, un compteur. On y règle sa montre sur le gâteau.' },
  { id: 'cabines', name: 'Les cabines', desc: 'Pont principal, côté nord. Une rangée de hublots, juste au-dessus de la coursive.' },
  { id: 'infirmerie', name: 'L’infirmerie', desc: 'Un lit, un hublot, une armoire fermée à clé, un appareil d’échographie qui sert surtout aux genoux.' },
  { id: 'passerelle', name: 'La passerelle', desc: 'La salle de commandement, à trente-huit mètres. La radio, les écrans, le bureau de la cheffe.' },
  { id: 'atelier', name: 'L’atelier de bord', desc: 'Un établi, un tableau électrique, des perches, des pots de peinture. Trois personnes s’en servent, personne ne le range.' },
  { id: 'pont', name: 'Le pont nord', desc: 'Le bord du pont principal, à trente et un mètres. Une lisse jaune, du sel, et beaucoup de mer.' },
  { id: 'coursive', name: 'La coursive nord', desc: 'Un chemin de métal à claire-voie, suspendu à vingt-trois mètres. On voit la mer entre ses pieds.' },
  { id: 'borne3', name: 'La borne 3', desc: 'Le coin sud-est de la coursive. L’opposé de tout.' },
  { id: 'inferieur', name: 'Le pont inférieur', desc: 'À douze mètres au-dessus de l’eau. Les grosses vagues y montent quand même.' },
  { id: 'grue', name: 'La cabine de la grue', desc: 'Cinquante-deux mètres, une échelle, un siège, une vitre. Interdite quand le vent dépasse quarante-cinq nœuds.' },
  { id: 'machines', name: 'La salle des machines', desc: 'Chaude, bruyante, et la seule pièce du bord où l’on n’entend pas la tempête.' },
  { id: 'forage', name: 'Le module de forage', desc: 'À l’arrêt depuis une semaine. On dirait un manège fermé.' },
  { id: 'helisurface', name: 'L’hélisurface', desc: 'Un grand H, un filet, une manche à air qui n’en peut plus. Fermée depuis 2 h.' }
];

// Trajets du bord, en minutes, par gros temps.
export const travel = [
  { from: 'refectoire', to: 'cabines', km: 0, min: 1, mode: 'à pied' },
  { from: 'refectoire', to: 'infirmerie', km: 0, min: 1, mode: 'à pied' },
  { from: 'refectoire', to: 'passerelle', km: 0, min: 2, mode: 'par l’escalier intérieur' },
  { from: 'refectoire', to: 'pont', km: 0, min: 1, mode: 'par la porte nord' },
  { from: 'refectoire', to: 'atelier', km: 0, min: 1, mode: 'à pied' },
  { from: 'refectoire', to: 'machines', km: 0, min: 2, mode: 'à pied' },
  { from: 'atelier', to: 'coursive', km: 0, min: 2, mode: 'par l’escalier A' },
  { from: 'coursive', to: 'inferieur', km: 0, min: 2, mode: 'par l’escalier A' },
  { from: 'coursive', to: 'borne3', km: 0, min: 3, mode: 'par la coursive' },
  { from: 'machines', to: 'borne3', km: 0, min: 2, mode: 'par l’escalier B' },
  { from: 'machines', to: 'forage', km: 0, min: 2, mode: 'à pied' },
  { from: 'passerelle', to: 'helisurface', km: 0, min: 2, mode: 'par l’échelle' },
  { from: 'pont', to: 'grue', km: 0, min: 6, mode: 'par l’échelle de la grue' }
];

const P = (hair, shade, x = {}) => ({ hair, shade, ...x });
export const suspects = [
  {
    id: 'hermance', code: 'S1', name: 'Hermance Ryckewaert', age: 57, role: 'Cheffe de plateforme', portrait: P('bob', 0.25, { glasses: true }), fig: GENS.s1,
    bio: 'Trente et un ans de mer. Elle connaît le prénom des soixante-deux employés, et celui de leurs enfants. À bord, tout le monde l’appelle « patron ». Elle n’a jamais corrigé.',
    motive: 'Un accident du travail, et le record de sa plateforme s’envole. C’est elle qui a signé le premier rapport, en dix lignes.',
    alibi: 'Dit qu’elle s’est couchée à 22 h 30.',
    secret: 'La fermeture de l’Alcyon est signée depuis le 30 novembre, et elle n’a le droit de le dire à personne. Depuis, la nuit, elle téléphone à tous les ports pour trouver une place à chacun. Il lui en reste neuf à caser.',
    lie: 'Elle affirme qu’elle dormait. Elle était en réunion vidéo avec le siège, de 22 h 31 à 23 h 09.',
    lieReason: 'La réunion parlait de la fermeture.',
    exclusion: 'Elle est à l’image, à la passerelle, quand on éteint la coursive depuis l’atelier.',
    exclusionPieces: ['B13'], liePieces: ['A06', 'B13', 'B01']
  },
  {
    id: 'blaise', code: 'S2', name: 'Blaise Deswarte', age: 56, role: 'Électricien, délégué du personnel', portrait: P('default', 0.4, { beard: true }), fig: GENS.s2,
    bio: 'C’est lui qui a négocié les cinq ans promis par la Compagnie. On l’appelle « le frère de tout le monde ». Le dernier accident de l’Alcyon, il y a deux mille jours, c’était le sien. Un homme lui a sauvé la vie : Abel Kermarec.',
    motive: 'Aucun, disent les autres. Ils le disent tous, et avant qu’on le demande.',
    alibi: 'Dit qu’il était dans son lit. Il a entendu les trois notes, il a regardé l’heure, et il s’est endormi.',
    secret: 'Depuis sa chute de 2028, il a le vertige, et tout le bord le couvre. En octobre, il a quand même voulu réparer une lampe dehors, les yeux fermés. Il a remis une plaque à l’envers, et Abel Kermarec y a laissé un genou. Ils l’ont caché, pour le compteur.',
    lie: 'Il affirme avoir entendu trois notes. Il n’y en a eu que deux.',
    lieReason: 'Il savait que la troisième manquerait. Il n’a pas pu le dire.',
    exclusion: 'Aucune : son vertige explique la lumière éteinte, le harnais et la perche. Il ne l’innocente pas, il le signe.',
    exclusionPieces: [], liePieces: ['A06', 'C01', 'C02']
  },
  {
    id: 'oumou', code: 'S3', name: 'Oumou Cissé', age: 38, role: 'Infirmière de bord', portrait: P('updo', 0.95), fig: GENS.s3,
    bio: 'Elle soigne les doigts écrasés, le mal de mer et le mal du pays. Elle a une armoire fermée à clé, et une oreille toujours ouverte.',
    motive: 'Son registre dit qu’Abel Kermarec allait très bien. Le médecin légiste dit le contraire.',
    alibi: 'Dit qu’elle comptait des pansements, seule, à l’infirmerie.',
    secret: 'Elle faisait une échographie à Katell Abalain. Et le 14 octobre, elle a écrit « grippe » à la place de « genou », parce que deux hommes le lui demandaient, dont le blessé.',
    lie: 'Elle affirme qu’elle était seule.',
    lieReason: 'Garder le secret de Katell Abalain.',
    exclusion: 'De 22 h 49 à 22 h 58, l’appareil enregistre sans s’arrêter, et c’est sa main qui le tient.',
    exclusionPieces: ['B11'], liePieces: ['A06', 'B10', 'B11']
  },
  {
    id: 'mirko', code: 'S4', name: 'Mirko Lazarevic', age: 46, role: 'Grutier', portrait: P('messy', 0.8, { beard: true }), fig: GENS.s4,
    bio: 'Deux mètres, et une voix de berceuse. Il a toujours des miettes dans les poches, et il ne dit jamais pourquoi.',
    motive: 'Jeudi midi, il s’est fâché avec Abel Kermarec. Il voulait qu’on éteigne la coursive nord, la nuit. Abel ne voulait pas.',
    alibi: 'Dit qu’il était dans sa cabine, avec un livre.',
    secret: 'Il soigne une grive tombée d’épuisement, dans la cabine de la grue, interdite par ce vent. Elle pèse soixante grammes. Il a eu peur qu’on l’oblige à la laisser.',
    lie: 'Il affirme qu’il était dans sa cabine. Il a oublié de dire laquelle.',
    lieReason: 'Monter dans la grue par ce vent, c’est le renvoi.',
    exclusion: 'Le siège de la grue est occupé de 21 h 34 à 23 h 21, et la photo de 22 h 55 a été prise de là-haut.',
    exclusionPieces: ['B12', 'B06'], liePieces: ['A06', 'B12']
  },
  {
    id: 'dagny', code: 'S5', name: 'Dagny Haugen', age: 61, role: 'Cuisinière', portrait: P('braid', 0.1), fig: GENS.s5,
    bio: 'Elle vient de l’île de Bømlo, en Norvège. Elle parle un français très exact, avec des trous dedans. À bord, on règle sa montre sur son four.',
    motive: 'Elle a servi à Abel Kermarec son dernier repas. Elle refuse de dire de quoi ils ont parlé.',
    alibi: 'Dit qu’elle était à la cuisine, avec un gâteau.',
    secret: 'Elle aimait Abel Kermarec. Le dimanche, il lui apprenait les claquettes, en sabots, entre le four et l’évier. Au printemps, elle voulait lui montrer son île. Elle ne le lui avait pas encore dit.',
    lie: 'Aucun mensonge : elle a dit la vérité dès la première minute. Personne ne l’a comprise.',
    lieReason: 'Elle n’a rien à cacher, sauf un chagrin.',
    exclusion: 'À 22 h 52, elle entre dans l’image de la réunion vidéo, avec une assiette.',
    exclusionPieces: ['B13'], liePieces: []
  },
  {
    id: 'katell', code: 'S6', name: 'Katell Abalain', age: 29, role: 'Opératrice radio', portrait: P('curly', 0.5, { glasses: true }), fig: GENS.s6,
    bio: 'Un casque sur les oreilles, et la voix qui rassure tous les bateaux du secteur. Elle tient le cahier de la radio, et elle n’y fait jamais de rature.',
    motive: 'Jeudi soir, une alarme a sonné à la passerelle. Elle l’a arrêtée très tard, et elle n’en a parlé à personne.',
    alibi: 'Dit qu’elle n’a pas quitté la radio de toute la soirée.',
    secret: 'Elle attend un enfant. De 22 h 40 à 23 h 10, elle était à l’infirmerie, à écouter un cœur.',
    lie: 'Elle affirme qu’elle était à la radio.',
    lieReason: 'Enceinte, on n’a plus le droit de rester à bord.',
    exclusion: 'De 22 h 49 à 22 h 58, elle est allongée sous l’appareil d’échographie, qui enregistre sans s’arrêter.',
    exclusionPieces: ['B11'], liePieces: ['A06', 'A11']
  },
  {
    id: 'celian', code: 'S7', name: 'Célian Ferracci', age: 23, role: 'Peintre', portrait: P('messy', 0.95), fig: GENS.s7,
    bio: 'Sur une plateforme, le métal rouille plus vite qu’on ne le peint : il a du travail jusqu’à la retraite. Il a vingt-trois ans. Il court partout, même à l’arrêt.',
    motive: 'Il est le dernier à dire qu’il a vu Abel Kermarec vivant.',
    alibi: 'Dit qu’il a croisé Abel Kermarec à 23 h 05, à la borne 2, et qu’ils se sont dit bonne nuit.',
    secret: 'Depuis octobre, il fait les trois quarts de la ronde d’Abel Kermarec, avec son badge. À 23 h 05, il n’a croisé personne. Il a fini la ronde d’un mort.',
    lie: 'Il affirme avoir vu Abel Kermarec à 23 h 05.',
    lieReason: 'Cacher le badge, et le genou.',
    exclusion: 'À 22 h 53, il badge la borne 3, à cinq minutes de l’atelier. On a éteint la coursive depuis l’atelier à 22 h 52.',
    exclusionPieces: ['A05', 'B09'], liePieces: ['A06', 'A12']
  }
];

export const culprit = 'blaise';
export const accomplice = 'celian';
export const statementNodes = { hermance: 'h1', blaise: 'b1', oumou: 'o1', mirko: 'm1', dagny: 'd1', katell: 'k1', celian: 'c1' };

// Figurines des autres voix du dossier (appels, écoutes, répondeurs).
export const figures = {
  abel: GENS.abel, prigent: GENS.prigent, vauthier: GENS.vauthier, malzac: GENS.malzac, dargent: GENS.dargent, marzin: GENS.marzin,
  delobel: GENS.delobel, mariepaule: GENS.mariepaule, ange: GENS.ange, jelena: GENS.jelena, maubert: GENS.maubert, avocat: GENS.plouvier, procureur: GENS.procureur,
  delattre: GENS.delattre, lestienne: GENS.lestienne, pilote: GENS.pilote
};

export const timeline = [
  { t: '18/06 22:47', what: 'Dimanche 18 juin 2028. Une plaque cède sous Blaise Deswarte. Il reste pendu 41 minutes. Le compteur repart de zéro.', who: ['blaise', 'abel'], src: ['A10', 'C13'] },
  { t: '14/10 22:47', what: 'Vendredi 14 octobre 2033. Abel Kermarec se blesse au genou. Le registre dit « grippe ».', who: ['abel', 'oumou'], src: ['B10', 'C03'] },
  { t: '30/11 17:00', what: 'Le siège signe la fermeture de l’Alcyon. Seule la cheffe est prévenue.', who: ['hermance'], src: ['B01', 'C07'] },
  { t: '04/12 11:20', what: 'Une attache rouillée casse sous Célian Ferracci. Abel Kermarec commande quarante attaches neuves.', who: ['celian', 'abel'], src: ['B05'] },
  { t: '06/12 21:55', what: 'Abel Kermarec annonce qu’il remettra le compteur à zéro, jeudi, à minuit.', who: ['abel'], src: ['C03'] },
  { t: '08/12 21:34', what: 'Mirko Lazarevic s’assied dans la cabine de la grue. Il n’en bouge plus avant 23 h 21.', who: ['mirko'], src: ['B12'] },
  { t: '08/12 21:40', what: 'Célian Ferracci repeint la rambarde verte. Il pose son pot sur la plaque 17 : elle tient.', who: ['celian'], src: ['A06'] },
  { t: '08/12 21:52', what: 'Première coupure de la coursive nord, à la main, depuis l’atelier. Dix-sept minutes de noir.', who: [], src: ['A03', 'B09'] },
  { t: '08/12 22:05', what: 'Dagny Haugen met le gâteau au four, pour quarante-deux minutes.', who: ['dagny'], src: ['A08'] },
  { t: '08/12 22:30', what: 'Abel Kermarec badge la borne 1.', who: ['abel'], src: ['A05'] },
  { t: '08/12 22:31', what: 'Hermance Ryckewaert entre en réunion vidéo avec le siège.', who: ['hermance'], src: ['B13'] },
  { t: '08/12 22:47', what: 'Do, mi. La chute d’Abel Kermarec, depuis la coursive nord.', who: ['abel'], src: ['A09', 'A08'] },
  { t: '08/12 22:49', what: 'À l’infirmerie, Oumou Cissé et Katell Abalain écoutent un cœur, pendant neuf minutes.', who: ['oumou', 'katell'], src: ['B11'] },
  { t: '08/12 22:52', what: 'Deuxième coupure de la coursive nord. Dagny Haugen entre à la passerelle avec une assiette.', who: ['dagny', 'hermance'], src: ['B09', 'B13'] },
  { t: '08/12 22:53', what: 'Le badge d’Abel Kermarec passe à la borne 3. Dans la main de Célian Ferracci.', who: ['celian'], src: ['A05'] },
  { t: '08/12 22:55', what: 'Mirko Lazarevic photographie une grive. Derrière elle, la coursive nord est noire.', who: ['mirko'], src: ['B06'] },
  { t: '08/12 23:05', what: 'Borne 2. Le badge a fini la ronde.', who: ['celian'], src: ['A05'] },
  { t: '08/12 23:12', what: 'La porte du pont nord s’ouvre. Un casque se retrouve sur la lisse.', who: [], src: ['C10', 'A14'] },
  { t: '08/12 23:24', what: 'Photo de groupe devant le compteur : 1 999.', who: ['katell'], src: ['A07'] },
  { t: '08/12 23:31', what: 'Le navire La Sterne signale quelque chose de jaune, sur le pont inférieur.', who: ['katell'], src: ['A03'] },
  { t: '08/12 23:50', what: 'Hermance Ryckewaert et Mirko Lazarevic trouvent le corps.', who: ['hermance', 'mirko'], src: ['A01'] },
  { t: '09/12 00:00', what: 'Tout le monde est en bas, sauf un. Au réfectoire, quelqu’un tourne le compteur : 2 000.', who: [], src: ['C09', 'C11'] },
  { t: '09/12 01:40', what: 'L’hélicoptère dépose le gendarme Prigent et emporte le corps. L’hélisurface ferme à 2 h.', who: [], src: ['A01'] }
];

export const ui = {
  storage: 'ns3d-qt', brand: ['Un\u00a0quart', 'de\u00a0tour'], globe: 'plateforme', cale: true, deviceCode: 'TEL', codeWhere: 'Le code vous a été donné avec l’épisode.',
  goal: 'Identifier qui a fait tomber Abel Kermarec, qui l’a aidé sans le savoir, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 8 h, quand l’hélicoptère emportera tous les témoins.',
  audio: 'Enregistrements', video: null, snow: false,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#0f2130" stroke="#e8b23a" stroke-width="4"/><path d="M8,84 q13,-7 26,0 t26,0 t26,0 t26,0 l-7,14 q-18,16 -45,16 q-27,0 -45,-16 Z" fill="#2f6f86"/><path d="M8,84 q13,-7 26,0 t26,0 t26,0 t26,0" fill="none" stroke="#cfe6ea" stroke-width="2.4"/><path d="M34,54 V86 M86,54 V86 M34,70 L86,56 M34,56 L86,70" fill="none" stroke="#c9d2d6" stroke-width="3.4"/><rect x="26" y="46" width="68" height="8" rx="2" fill="#d8dfe2"/><rect x="30" y="34" width="26" height="12" fill="#f2efe6"/><path d="M34,38 h4 v4 h-4 Z M42,38 h4 v4 h-4 Z M50,38 h4 v4 h-4 Z" fill="#ffc765"/><path d="M66,46 L72,16 L78,46 M68,36 h8 M70,27 h4" fill="none" stroke="#e8b23a" stroke-width="3"/><path d="M84,46 V28 L102,20" fill="none" stroke="#d0573a" stroke-width="3.4" stroke-linecap="round"/><g transform="rotate(14 60 94)"><rect x="50" y="85" width="20" height="17" rx="1.5" fill="#0f2130" stroke="#e8b23a" stroke-width="2.4"/><path d="M55,85 V102 M60,85 V102 M65,85 V102" stroke="#e8b23a" stroke-width="2"/></g></svg>',
  shortName: 'Un quart de tour', description: 'Un quart de tour — enquête policière coopérative et connectée, en 3D. Une plateforme pétrolière dans la tempête, une scène de crime à observer sous tous les angles, des preuves à prendre en main, des écoutes téléphoniques, un relevé bancaire, un test ADN express et un aveu en direct.'
};
