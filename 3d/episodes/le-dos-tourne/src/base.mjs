// Le dos tourné — données générales : méta, actes, profils, lieux, suspects, chronologie, interface.
import { GENS } from '../decor/personnes.js';

export const meta = {
  title: 'Le dos tourné',
  subtitle: 'Une enquête au Comptoir Saint-Éloi, banque de Corvanne',
  tagline: 'Son métier, c’était de ne pas regarder.',
  version: '1.0.0', year: 2034,
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'COMPTOIR-2034-DT',
  truthCode: 'COMPTOIR-0830',
  setting: 'Le Comptoir Saint-Éloi, une banque de 1911, à Corvanne, à une heure de Paris. Du marbre, du laiton, une pendule sans chiffres, et un tube qui avale les billets pour les recracher à l’autre bout de la maison. Jeudi soir, on la fermait pour toujours. À 20 h 10, les sept derniers trinquaient dans le hall, devant l’écran de la caméra : au sous-sol, le couloir des coffres était vide. Une image plus tard, il ne l’était plus. Edmée Escoffier y était couchée. Personne ne l’avait vue entrer, et personne ne l’avait vue tomber.',
  playerRole: 'Vous êtes l’équipe de garde de la section de recherches. Personne ne peut plus entrer au Comptoir : quand l’alarme sonne, la porte de la rue se bloque, et seule la minuterie de la porte forte peut la rouvrir, à 8 h 30. Une brigadière est passée par le toit, hier soir, avant le verglas. Elle est seule là-bas, avec sept témoins, et elle se perd dans les couloirs. Mais elle a relevé le sous-sol en trois dimensions : vous pouvez tourner autour, vous pencher, vous approcher de tout. Le reste passe par votre téléphone de service. Chacun de vous a un rôle, et une information que lui seul connaît. Il est 4 h 30. À 8 h 30, tout s’ouvre : les témoins s’en vont, et 214 clients descendent au sous-sol.',
  disclaimer: 'Tous les personnages, la banque, la ville et les numéros de ce jeu sont fictifs. Les portes fortes, les alarmes et les minuteries sont celles du jeu : ce n’est ni un manuel de serrurerie, ni un manuel de médecine. Si vous devez de l’argent à quelqu’un, dites-le-lui. Et si vous le lui avez rendu, dites-le-lui aussi.',
  secrets: ['augustin_aveu', 'ismael_aveu', 'Vous pouvez respirer', 'montée comme une porte', 'derrière la glace', 'revient sur ses pas', 'lue dans un miroir', '1081']
};

export const victim = {
  name: 'Edmée Escoffier', age: 62, born: '09/06/1972',
  role: 'Préposée aux coffres depuis trente et un ans. Elle tournait la première clé, puis elle tournait le dos.',
  portrait: 'Un gilet vert, des lunettes rouges, et un trousseau que l’on entendait avant elle. Pour ouvrir un casier, il faut deux clés : celle de la banque et celle du client. Elle donnait son tour de clé, puis elle se mettait face au mur, et elle attendait. En trente et un ans, elle n’a jamais vu ce qu’il y avait dans un seul casier. « Mais j’ai des oreilles, disait-elle. L’or ne fait pas le même bruit que les lettres. » Elle écrivait de tout petits billets, que le tube pneumatique montait au guichet. Ils finissaient presque toujours par la même phrase : « Rien à signaler. La collègue non plus. » Or, au sous-sol, elle travaillait seule.',
  discovery: 'Jeudi 30 novembre 2034, à 20 h 10, sept personnes trinquent dans le hall du Comptoir Saint-Éloi, devant l’écran de la caméra. Le couloir des coffres est vide. À l’image suivante, Edmée Escoffier y est couchée. Elle a 62 ans. Pour le groupe Proxima, c’est un malaise : la porte forte est fermée, rien ne manque, et les sept témoins étaient ensemble. Mais dans le panier du guichet 3, il y a une petite navette de laiton, arrivée par le tube, une heure plus tôt. Dedans, cinq mots : « La collègue s’est retournée. »'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Quelqu’un au bout du couloir', envelope: 'Enveloppe 1',
    summary: 'Un couloir vide, et une image plus tard, une femme au milieu : établir ce que la caméra a vu, qui a passé le sas, et à quelle minute Edmée Escoffier a dit bonsoir pour la dernière fois.',
    intro: 'Vendredi 1er décembre 2034, 4 h 30 du matin. Il gèle. Sur votre bureau : un dossier mince, un téléphone, une lampe. La commandante Vauthier a dormi dans son manteau. « J’ai passé la nuit devant une porte. Trois serruriers, un ingénieur, et un monsieur de Paris qui l’a écoutée avec un stéthoscope. Elle s’ouvrira à 8 h 30, et pas avant. Le groupe Proxima m’explique que c’est un malaise. Sept personnes regardaient l’écran, elles ont le même alibi, et il est excellent. C’est cela qui m’ennuie. Je n’ai jamais vu un malaise arriver entre deux images. Vous avez quatre heures. Tournez autour. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Tourner autour du couloir des coffres, en 3D : pivotez, zoomez, passez derrière.', 'Prendre en main la navette du tube et le trousseau d’Edmée Escoffier.', 'Répondre à l’appel vidéo du médecin légiste, et écouter le premier téléphone.', 'Trouver la minute exacte de son dernier bonsoir : c’est la clé de l’enveloppe 2.'],
    gate: 'acte2'
  },
  {
    id: 2, title: 'Acte II — Ce que la caméra regardait', envelope: 'Enveloppe 2',
    summary: 'Edmée Escoffier est morte une heure avant d’apparaître à l’écran. Pendant soixante-quatorze minutes, la caméra a filmé un couloir vide. Mais lequel ?',
    intro: 'Vendredi, 5 h 45. 19 h 06. À cette minute, Edmée Escoffier a dit : « Bonsoir, collègue. » Et quelqu’un a frappé. Pendant plus d’une heure, la caméra a continué d’envoyer ses images, une toutes les trente secondes, et l’on n’y voyait personne. Personne n’a coupé le courant, personne n’a touché à l’objectif. Elle était allumée, elle regardait, et elle n’a rien vu. La brigadière Lafourcade a refait le tour du couloir. Cette fois, elle a trouvé quatre côtés, et elle en est très fière. « Il y a quand même quelque chose qui ne va pas, là-dedans. C’est comme quand on entre chez soi et que quelqu’un a bougé un meuble. »',
    objectives: ['Regarder dans la salle des coffres, à la lampe, par le conduit d’aération.', 'Comparer le couloir de maintenant et celui de 19 h 05, en réalité augmentée.', 'Refaire la photo de Farah Nasri : retrouver d’où elle a été prise.', 'Prendre en main la blouse grise, et chercher à qui était « la collègue ».', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'acte3'
  },
  {
    id: 3, title: 'Acte III — L’heure des comptes', envelope: 'Enveloppe 3',
    summary: 'Six casiers forcés, et rien de volé : comprendre ce que quelqu’un était venu chercher, ce qu’il croyait savoir, et ce qu’Edmée Escoffier savait depuis neuf ans.',
    intro: 'Vendredi, 7 h 15. 1081. La trappe s’ouvre sans un bruit : quelqu’un l’a graissée. À l’intérieur du coffre, il fait douze degrés, et cela sent le métal et le vieux papier. Six portes pendent, tordues au pied-de-biche. Dans chaque casier, la cassette est à sa place, fermée, et la poussière est intacte sur le couvercle. « Un voleur qui force six casiers et qui n’ouvre pas une seule boîte, dit la commandante, ce n’est pas un voleur. C’est quelqu’un qui veut que l’on croie à un voleur. » Dehors, dans le noir, sur la place, les premiers clients font déjà la queue.',
    objectives: ['Fouiller la salle des coffres : cinq minutes, pas une de plus, la trappe se referme.', 'Choisir à qui faire passer l’unique test ADN.', 'Analyser le livret d’Edmée Escoffier, ligne par ligne.', 'Rejouer la soirée, minute par minute, puis avec vos téléphones.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 8 h 30.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan en relief, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, métal, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur de guichet', icon: '■', desc: 'Auditions, clients, petits papiers. On vous raconte tout, à condition que vous ayez l’air d’attendre votre tour.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes, images, registres, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur de guichet', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur de guichet (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur de guichet', desc: 'Auditions, clients, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan en relief, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur de guichet', desc: 'Auditions, clients et petits papiers.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, images, registres, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'hall', name: 'Le hall', desc: 'Du marbre, une pendule sans chiffres, un très grand miroir et un fauteuil rouge. Au milieu du sol, un rectangle de verre qui s’allume le soir.' },
  { id: 'guichets', name: 'Les guichets', desc: 'Trois guichets de laiton, chacun avec sa grille et son panier. Le tube pneumatique y crache les billets du sous-sol.' },
  { id: 'conseil', name: 'Le bureau des conseillers', desc: 'Quatre bureaux, une seule plante, et elle va très bien. On y vient pour un prêt, on repart avec un café.' },
  { id: 'galerie', name: 'La galerie', desc: 'Un balcon intérieur qui fait le tour du hall. On y voit tout le monde, et personne ne lève la tête.' },
  { id: 'direction', name: 'Le bureau de la direction', desc: 'Des dossiers rangés par taille, un téléphone fixe, et une plaque à laquelle il manque déjà une vis.' },
  { id: 'balcon', name: 'Le balcon de l’enseigne', desc: 'Sur la rue, derrière les grandes lettres lumineuses. On y accède par une fenêtre qui ne devrait pas s’ouvrir.' },
  { id: 'archives', name: 'Les archives', desc: 'Cent vingt-trois ans de registres. Une station du tube, condamnée depuis 1998.' },
  { id: 'verriere', name: 'La passerelle de la verrière', desc: 'Un chemin de fer étroit, sous le toit de verre, au-dessus des lustres. On y monte pour changer les ampoules, ou pour attendre quelqu’un.' },
  { id: 'atelier', name: 'L’atelier de l’horloger', desc: 'Au sous-sol, avant le sas. Des ressorts, des clés minuscules, et des étiquettes auxquelles il ne manque que l’écriture.' },
  { id: 'sas', name: 'Le sas', desc: 'Deux portes, une personne à la fois, un badge. La nuit, il prend quatre minutes, et il ne s’excuse pas.' },
  { id: 'couloir', name: 'Le couloir des coffres', desc: 'Il fait le tour de la salle des coffres. Quatre côtés, quatre coins, quatre grandes glaces, et un plafond de verre.' },
  { id: 'loge', name: 'Le bureau d’Edmée', desc: 'Une niche, en face de la porte forte : une lampe verte, une chaise, une station du tube, et le mur qu’elle regardait.' },
  { id: 'coffre', name: 'La salle des coffres', desc: 'Deux cent quarante casiers numérotés, derrière une porte ronde de quatre tonnes. Il y fait douze degrés, été comme hiver.' }
];

// Trajets dans la banque, en minutes, la nuit.
export const travel = [
  { from: 'hall', to: 'guichets', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'conseil', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'galerie', km: 0, min: 1, mode: 'par le grand escalier' },
  { from: 'hall', to: 'sas', km: 0, min: 1, mode: 'par l’escalier de marbre' },
  { from: 'hall', to: 'atelier', km: 0, min: 2, mode: 'par l’escalier de marbre' },
  { from: 'galerie', to: 'direction', km: 0, min: 1, mode: 'à pied' },
  { from: 'galerie', to: 'balcon', km: 0, min: 1, mode: 'par la fenêtre' },
  { from: 'galerie', to: 'archives', km: 0, min: 2, mode: 'à pied' },
  { from: 'galerie', to: 'verriere', km: 0, min: 2, mode: 'par l’échelle de fer' },
  { from: 'atelier', to: 'sas', km: 0, min: 1, mode: 'à pied' },
  { from: 'sas', to: 'couloir', km: 0, min: 4, mode: 'le temps que le sas se décide' },
  { from: 'couloir', to: 'loge', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'coffre', km: 0, min: 1, mode: 'par la trappe de secours' }
];

const P = (hair, shade, x = {}) => ({ hair, shade, ...x });
export const suspects = [
  {
    id: 'benedicte', code: 'S1', name: 'Bénédicte Castellan', age: 49, role: 'Directrice du Comptoir', portrait: P('updo', 0.6), fig: GENS.s1,
    bio: 'Elle dirige le Comptoir depuis onze ans. Elle lit tout avant de signer, et elle relit après. C’est elle qui a signé la fermeture. Au repas de Noël, elle imite tout le monde, et les clients se reconnaissent.',
    motive: 'Depuis le jour où elle a signé la fermeture, Edmée Escoffier ne lui parlait plus que par le tube.',
    alibi: 'Dit qu’elle rangeait son bureau, seule, porte fermée.',
    secret: 'Les 41 lettres et les 11 appels de clients en colère contre la fermeture, c’est elle. Le jour, elle obéit. Le soir, elle proteste, avec une autre voix.',
    lie: 'Elle affirme qu’elle rangeait ses papiers. À 19 h 02, elle laissait un message au journal, avec la voix d’une dame de quatre-vingt-quatre ans.',
    lieReason: 'Une directrice qui écrit contre sa propre banque, c’est une directrice que l’on renvoie.',
    exclusion: 'De 19 h 02 à 19 h 09, le répondeur du journal enregistre sa voix sans interruption.',
    exclusionPieces: ['B11'], liePieces: ['A06', 'B11']
  },
  {
    id: 'augustin', code: 'S2', name: 'Augustin Bonnefoy', age: 58, role: 'Conseiller', portrait: P('default', 0.3, { glasses: true }), fig: GENS.s2,
    bio: 'Trente-deux ans de maison. La moitié de Corvanne lui doit son toit, et l’autre moitié son café du matin. Il appelle tout le monde « collègue » : les employés, les clients, le facteur. Il ne dit jamais non. Il dit : « On va regarder. »',
    motive: 'Aucun, disent les autres. Edmée Escoffier et lui, c’est trente et un ans de cafés.',
    alibi: 'Dit qu’il était dans le hall. À 19 h 10, il apportait un verre d’eau à Mme Desormeaux. Elle le confirme.',
    secret: 'Depuis 2026, il prêtait l’argent des casiers dormants aux gens que l’ordinateur refusait. Six prêts, 9 300 euros. Il croyait que personne n’avait jamais remboursé, et il n’osait pas le demander.',
    lie: 'Il affirme qu’à 19 h 10, il était auprès de Mme Desormeaux. Le verre d’eau est vrai. L’heure ne l’est pas.',
    lieReason: 'À 19 h 06, il était au sous-sol, de l’autre côté d’une glace.',
    exclusion: 'Aucune : son seul témoin a lu l’heure à l’envers.',
    exclusionPieces: [], liePieces: ['A06', 'C09', 'C13']
  },
  {
    id: 'ismael', code: 'S3', name: 'Ismaël Diop', age: 21, role: 'Alternant', portrait: P('curly', 0.95), fig: GENS.s3,
    bio: 'Il apprend le métier depuis quatorze mois, dans une banque qui ferme. Le soir, il enregistre des bruits : les portes, les tampons, le tube. « Tout le monde garde des photos, dit-il. Personne ne garde les bruits. » Il porte une blouse grise, trop grande pour lui.',
    motive: 'Jeudi soir, le sas n’a noté qu’un seul badge : le sien.',
    alibi: 'Dit qu’il était au guichet 3, avec son enregistreur, et que son badge n’a pas quitté sa poche.',
    secret: 'Il a prêté sa blouse, et le badge était accroché dessus. Il sait très bien à qui. Il se tait : c’est cet homme-là qui lui a trouvé ce travail.',
    lie: 'Il affirme que son badge n’a pas quitté sa poche.',
    lieReason: 'Prêter son badge, c’est le renvoi. Dire à qui, ce serait pire.',
    exclusion: 'À 19 h 06, sa voix est au guichet 3, sur son propre enregistrement, juste après le choc.',
    exclusionPieces: ['A09'], liePieces: ['A06', 'A11', 'A12']
  },
  {
    id: 'rodrigue', code: 'S4', name: 'Rodrigue Chabert', age: 45, role: 'Serrurier et horloger', portrait: P('messy', 0.8, { beard: true }), fig: GENS.s4,
    bio: 'Il s’occupe de la pendule du hall, des 240 serrures et des trois minuteries de la porte forte. Il comprend toutes les mécaniques, sauf les formulaires. Devant un papier, il dit qu’il a oublié ses lunettes. Il n’en porte pas.',
    motive: 'C’est lui qui a réglé la porte forte, et c’est sa mallette que l’on a retrouvée au sous-sol, à quinze pas du corps.',
    alibi: 'Dit qu’il était en haut d’une échelle, dans le hall, à s’occuper de la pendule. Il jure que rien ne manque dans sa mallette.',
    secret: 'Il ne sait pas lire. Depuis septembre, une inconnue lui envoie des billets doux par le tube. Edmée Escoffier les lui lisait, et elle écrivait ses réponses.',
    lie: 'Il affirme que rien ne manque dans sa mallette. Il y manque une pièce.',
    lieReason: 'Il a signé la liste sans pouvoir la lire, et il n’a pas osé le dire.',
    exclusion: 'De 19 h 05 à 19 h 08, la pendule du hall ne bat plus : il tient le balancier dans sa main.',
    exclusionPieces: ['A09', 'C12'], liePieces: ['A06', 'B01', 'B05']
  },
  {
    id: 'marguerite', code: 'S5', name: 'Marguerite Desormeaux', age: 81, role: 'Cliente, casier 7', portrait: P('bun', 0.05, { glasses: true }), fig: GENS.s5,
    bio: 'Elle loue le casier 7 depuis l’automne 1979. Chaque jeudi, elle descend le voir, elle reste cinq minutes avec lui, puis elle remonte faire la sieste dans le fauteuil rouge. On ne la réveille pas. On ferme autour d’elle.',
    motive: 'Jeudi après-midi, elle était seule au sous-sol avec Edmée Escoffier. Elles ont parlé longtemps, et tout bas.',
    alibi: 'Dit qu’elle dormait dans le fauteuil rouge. Elle se souvient d’un verre d’eau, à 19 h 10.',
    secret: 'Dans la nuit du 14 juillet 1979, à vingt-six ans, elle est entrée ici avec deux garçons, par la cave du voisin. Ils n’ont rien pris : ils se sont enfuis devant un gardien. Dans le casier 7, il y a une cagoule et une lettre d’excuses.',
    lie: 'Elle affirme qu’elle n’a jamais fait le tour du couloir.',
    lieReason: 'Elle l’a fait une fois. En courant.',
    exclusion: 'Elle ronfle dans le hall, d’un bout à l’autre de l’enregistrement d’Ismaël Diop.',
    exclusionPieces: ['A09', 'C12'], liePieces: ['A08', 'A10', 'C13']
  },
  {
    id: 'farah', code: 'S6', name: 'Farah Nasri', age: 34, role: 'Guichetière, guichet 3', portrait: P('long', 0.9), fig: GENS.s6,
    bio: 'Elle connaît par cœur les codes de carte que les clients oublient, et elle ne devrait pas. C’est dans son panier que tombent les billets d’Edmée Escoffier. Elle les garde tous, dans une boîte à biscuits.',
    motive: 'Le dernier billet est tombé dans son panier. Elle dit qu’elle ne l’a pas ouvert.',
    alibi: 'Dit qu’elle était aux archives, seule, à fermer des cartons.',
    secret: 'Elle attendait Rodrigue Chabert sur la passerelle de la verrière : les billets doux du tube, c’est elle. Et elle a accepté un poste chez Proxima. Quand elle a lu que la collègue s’était retournée, elle a cru que l’on parlait d’elle.',
    lie: 'Elle affirme qu’elle était aux archives, et qu’elle n’a pas ouvert la navette.',
    lieReason: 'Elle avait honte. Deux fois.',
    exclusion: 'Sa photo de 19 h 07 a été prise trois étages au-dessus du couloir.',
    exclusionPieces: ['B06', 'C12'], liePieces: ['A06', 'B06']
  },
  {
    id: 'cyprien', code: 'S7', name: 'Cyprien Montfort', age: 44, role: 'Délégué aux fermetures, groupe Proxima', portrait: P('default', 0.7), fig: GENS.s7,
    bio: 'C’est l’homme qui éteint la lumière. En six ans, il a fermé trente et une agences. Il est poli, il a une mallette, et il range toujours un tournevis avec ses stylos.',
    motive: 'Vendredi matin, il devait ouvrir les casiers dormants. Seule Edmée Escoffier savait lesquels.',
    alibi: 'Dit qu’il téléphonait au siège, dans la galerie.',
    secret: 'Dans chaque agence qu’il ferme, il démonte une lettre de l’enseigne, et il l’emporte. Sur le mur de son jardin, on lit : ENTREZ D NC. Il lui manque un O.',
    lie: 'Il affirme qu’il était au téléphone. Il était sur le balcon, un tournevis à la main.',
    lieReason: 'Quand on ferme une banque, on ne vole pas son enseigne. Du moins, on ne le dit pas.',
    exclusion: 'À 19 h 08, sur la façade, la sixième lettre de l’enseigne s’éteint : il est en train de la dévisser.',
    exclusionPieces: ['B12', 'C12'], liePieces: ['A06', 'B12']
  }
];

export const culprit = 'augustin';
export const accomplice = 'ismael';
export const statementNodes = { benedicte: 'b1', augustin: 'a1', ismael: 'i1', rodrigue: 'r1', marguerite: 'm1', farah: 'f1', cyprien: 'c1' };

// Figurines des autres voix du dossier (appels, écoutes, répondeurs).
export const figures = {
  edmee: GENS.edmee, lafourcade: GENS.lafourcade, vauthier: GENS.vauthier, malzac: GENS.malzac, dargent: GENS.dargent, maubert: GENS.maubert, avocat: GENS.berthier, procureur: GENS.procureur,
  aissata: GENS.aissata, lucienne: GENS.lucienne, pauline: GENS.pauline, gaston: GENS.gaston, santos: GENS.santos, lilas: GENS.lilas, samir: GENS.samir, kenza: GENS.kenza, valois: GENS.valois,
  suzanne: GENS.suzanne, rossignol: GENS.rossignol, haddou: GENS.haddou, vanier: GENS.vanier
};

export const timeline = [
  { t: '14/07 23:40', what: 'Samedi 14 juillet 1979. Trois voleurs entrent par la cave voisine, et s’enfuient devant un gardien. La banque n’en avait pas.', who: ['marguerite'], src: ['A10', 'C13'] },
  { t: '12/11 20:15', what: 'Mercredi 12 novembre 2025. Un employé reste enfermé dans la salle des coffres. À 2 h 31, il rabat une glace, pour voir. C’est Augustin Bonnefoy.', who: ['augustin'], src: ['B10', 'C11'] },
  { t: '12/03 11:00', what: 'Jeudi 12 mars 2026. L’ordinateur refuse 2 400 euros à Gaston Ribeiro. Quatre jours plus tard, Augustin Bonnefoy « inventorie » le casier 88.', who: ['augustin'], src: ['C03', 'C06'] },
  { t: '07/11 10:20', what: 'Mardi 7 novembre 2034. Edmée Escoffier remet les 750 euros de Suzanne Rey dans le casier 203. Les six ont tout rendu, et lui ont fait promettre le silence.', who: ['edmee'], src: ['C04', 'C06', 'C07'] },
  { t: '30/11 16:50', what: 'Augustin Bonnefoy apporte un verre d’eau à Marguerite Desormeaux. Elle regarde l’heure dans le grand miroir.', who: ['augustin', 'marguerite'], src: ['C09', 'C10', 'C13'] },
  { t: '30/11 17:40', what: 'Farah Nasri envoie un billet à l’atelier. Rodrigue Chabert ne peut pas le lire, et ne trouve personne pour le lui lire.', who: ['farah', 'rodrigue'], src: ['B09'] },
  { t: '30/11 18:30', what: 'La porte forte se ferme. Trois mouvements réglés sur quatorze heures. Rodrigue Chabert laisse sa mallette au sous-sol.', who: ['rodrigue', 'benedicte', 'edmee'], src: ['A13', 'B05'] },
  { t: '30/11 18:42', what: 'Ismaël Diop poursuit un homme de dos dans le couloir des coffres.', who: ['ismael'], src: ['A05', 'A08'] },
  { t: '30/11 18:50', what: 'Ismaël Diop prête sa blouse grise. Le badge est accroché dessus.', who: ['ismael', 'augustin'], src: ['A12', 'B08'] },
  { t: '30/11 18:55', what: 'Le badge d’Ismaël Diop sort du sas, au sous-sol. Une demi-minute plus tard, sa voix enregistre « les bruits de la banque », au guichet 3.', who: ['augustin', 'ismael'], src: ['A11', 'A09'] },
  { t: '30/11 18:56', what: 'Le mot NORD disparaît de l’écran.', who: ['augustin'], src: ['A05'] },
  { t: '30/11 19:02', what: 'Bénédicte Castellan téléphone au journal, avec la voix d’une veuve de quatre-vingt-quatre ans.', who: ['benedicte'], src: ['B11'] },
  { t: '30/11 19:04', what: 'Dernier billet d’Edmée Escoffier : « La collègue s’est retournée. »', who: ['edmee'], src: ['A13', 'B09'] },
  { t: '30/11 19:06', what: '« Bonsoir, collègue. » La mort d’Edmée Escoffier, au coin nord-ouest du couloir.', who: ['edmee', 'augustin'], src: ['A09', 'A07', 'B02'] },
  { t: '30/11 19:07', what: 'Farah Nasri photographie le plancher de verre, depuis la passerelle de la verrière.', who: ['farah'], src: ['B06'] },
  { t: '30/11 19:08', what: 'La sixième lettre de l’enseigne s’éteint, dans les mains de Cyprien Montfort.', who: ['cyprien'], src: ['B12'] },
  { t: '30/11 19:10', what: 'Augustin Bonnefoy accroche à la glace un mouvement de minuterie, réglé sur une heure.', who: ['augustin'], src: ['C08'] },
  { t: '30/11 19:15', what: 'Le badge d’Ismaël Diop remonte. Deux minutes plus tard, la blouse est rendue.', who: ['augustin', 'ismael'], src: ['A11', 'A12'] },
  { t: '30/11 20:10', what: 'La glace revient en place. Devant sept témoins, Edmée Escoffier apparaît à l’écran.', who: [], src: ['A03', 'A05', 'C08'] },
  { t: '30/11 20:12', what: 'Alarme. La rue se bloque, le sas s’ouvre. Augustin Bonnefoy descend le premier.', who: ['augustin'], src: ['A11', 'A03'] },
  { t: '30/11 20:17', what: 'Une navette part du sous-sol vers une station condamnée depuis 1998.', who: ['augustin'], src: ['B09'] },
  { t: '30/11 21:05', what: 'La brigadière Lafourcade entre par la verrière. Le corps sort par le même chemin à 22 h 40. Puis le toit gèle.', who: [], src: ['A01'] }
];

export const ui = {
  storage: 'ns3d-dt', brand: ['Le\u00a0dos', 'tourné'], globe: 'coffre', cale: true, deviceCode: 'TEL', codeWhere: 'Le code vous a été donné avec l’épisode.',
  goal: 'Identifier qui a tué Edmée Escoffier, qui l’a aidé sans le savoir, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 8 h 30, quand la porte forte s’ouvrira et que tout le monde entrera.',
  audio: 'Enregistrements', video: null, snow: false,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#1d2b2a" stroke="#d9b25f" stroke-width="4"/><circle cx="60" cy="60" r="45" fill="#8e979b"/><circle cx="60" cy="60" r="45" fill="none" stroke="#5c6569" stroke-width="3"/><g fill="#5c6569"><circle cx="60" cy="20.5" r="3.2"/><circle cx="88" cy="32" r="3.2"/><circle cx="99.5" cy="60" r="3.2"/><circle cx="88" cy="88" r="3.2"/><circle cx="60" cy="99.5" r="3.2"/><circle cx="32" cy="88" r="3.2"/><circle cx="20.5" cy="60" r="3.2"/><circle cx="32" cy="32" r="3.2"/></g><rect x="38" y="30" width="44" height="60" rx="3" fill="#efe2c8" stroke="#d9b25f" stroke-width="4"/><path d="M45,90 V80 Q45,60 60,60 Q75,60 75,80 V90 Z" fill="#1f6b57"/><path d="M60,62 V90" stroke="#134437" stroke-width="2"/><path d="M48,52 Q46,37 60,37 Q74,37 72,52 Q70,58 60,58 Q50,58 48,52 Z" fill="#cfcac0"/><path d="M55,58 Q60,61 65,58" fill="none" stroke="#a7a298" stroke-width="2"/><path d="M42,86 L50,33 M46,88 L52,48" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></svg>',
  shortName: 'Le dos tourné', description: 'Le dos tourné — enquête policière coopérative et connectée, en 3D. Une banque de 1911 et sa salle des coffres, une porte à minuterie, une scène de crime à observer sous tous les angles, des preuves à prendre en main, des écoutes téléphoniques, un relevé bancaire, un test ADN express et un aveu en direct.'
};
