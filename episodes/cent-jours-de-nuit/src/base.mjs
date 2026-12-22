// Cent jours de nuit — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Cent jours de nuit',
  subtitle: 'Une enquête à la station Orsel',
  tagline: 'Aucun avion avant sept semaines. L’assassin dîne avec vous ce soir.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'ORSEL-2027-CJ',
  truthCode: 'ZEPHYR-3230',
  setting: 'La station Orsel, base scientifique fictive posée sur le plateau antarctique, à 3 230 m d’altitude. Depuis début mai, le soleil ne se lève plus : la nuit dure cent jours. Par −68 °C, aucun avion ne peut se poser avant la mi-août, dans sept semaines. Le crime a lieu le soir du lundi 21 juin 2027, pendant la fête du milieu de l’hiver. L’enquête se joue le mardi 22 juin, de 14 h à 18 h, heure où la liaison satellite se coupe pour onze jours.',
  playerRole: 'Vous êtes l’équipe du camp de forage Aurore, à 3 km de la station. Le soir du crime, la brume de glace vous bloquait au camp : vous êtes les seuls hivernants hors de soupçon. La gendarmerie, à l’autre bout du monde, vous confie l’enquête par satellite. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, stations, instituts et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. Les délais de gel de la montre sont ceux du jeu.',
  secrets: ['judith_aveu', 'denis_aveu', 'Il sait, pour les carottes', 'Copie du fichier', 'collées par-dessus']
};

export const victim = {
  name: 'Adrien Vasselin', age: 54, born: '02/09/1972',
  role: 'Glaciologue, directeur scientifique de l’hivernage. Il veillait sur la carotte OR-7, la plus vieille glace jamais remontée : un million et demi d’années.',
  portrait: 'Barbe grise, loupe autour du cou, carnet à élastique dans la poche. Cinq hivernages. Il relisait tout deux fois et ne laissait rien passer, surtout pas à lui-même.',
  discovery: 'Le mardi 22 juin 2027, à 0 h 25, Étienne Farel, chef de station, et Denis Cazaux, chef technique, trouvent Adrien Vasselin mort dans la neige, à trente mètres du mât n° 8 du fil de vie. Le registre le dit sorti à 22 h 20 pour changer un filtre à l’abri Zéphyr. À 22 h 40, sa voix a été entendue à la radio. Le fil était décroché. La pince de l’électronicien Théo Lambrecht, qui avait vérifié la ligne l’après-midi, traînait au pied du mât : il est consigné dans sa chambre pour négligence.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Le fil de vie', envelope: 'Enveloppe 1',
    summary: 'Tout le monde croit à un accident : un homme perdu dans la brume après 22 h 40. Mais son message radio ne décrit pas le temps qu’il faisait, et sa montre s’est figée bien avant.',
    intro: 'Mardi 22 juin, 14 h. Votre véhicule chenillé vient de rentrer du camp Aurore. Dehors, −66 °C et la nuit complète. Théo Lambrecht est consigné. La capitaine Stern, par satellite, veut un nom avant 18 h : ensuite, la liaison se coupe pour onze jours, et vous resterez seuls, enfermés avec le coupable.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir le mât n° 8 en réalité augmentée, tel qu’il était cette nuit.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle du coup.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Moins cinquante-quatre', envelope: 'Enveloppe 2',
    summary: 'Adrien Vasselin a été frappé à 21 h 34, une heure avant sa prétendue sortie. Et sa montre affichait −54 °C, alors qu’il faisait −68 °C dehors.',
    intro: 'Mardi, 15 h. Les enregistreurs de la station ont parlé. La capitaine Stern va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver le seul endroit de la station où il fait −54 °C.', 'Tourner la station en 3D : qui pouvait passer par les galeries sans être vu ?', 'Fouiller la carothèque à la lampe, et lancer l’unique test ADN.', 'Répondre à l’appel de la capitaine : vos réponses ont des conséquences.'],
    gate: 'lieu'
  },
  {
    id: 3, title: 'Acte III — La plus vieille glace du monde', envelope: 'Enveloppe 3',
    summary: 'L’interphone, les profils de glace, le carnet d’entretien d’avril : comprendre ce qu’Adrien Vasselin allait révéler, rejouer la soirée avec vos téléphones et faire craquer la coupable en direct.',
    intro: 'Mardi, 16 h 45. L’institut a ouvert ses archives, une chambre a été fouillée. La glaciologue Judith Armand accepte un dernier entretien… filmé.',
    objectives: ['Exploiter les profils de glace, l’interphone et le journal des ordinateurs.', 'Rejouer la soirée, chacun avec son téléphone.', 'Interroger la coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de raid', icon: '▲', desc: 'Constatations, bâtiment, plan 3D, fouilles. Vous dirigez les perquisitions.' },
  { id: 'scientifique', name: 'Secouriste', icon: '●', desc: 'Corps, examen en appel vidéo, glace, test ADN. Vous seul entrez dans la tente froide.' },
  { id: 'interrogatoire', name: 'Porte-parole', icon: '■', desc: 'Auditions et témoins. Les hivernants se confient à vous.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Radio, satellite, enregistreurs, ordinateurs. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de raid et Porte-parole', desc: 'Pièces marquées A. Rôles : Chef de raid (▲) et Porte-parole (■).' }, { id: 'B', name: 'Enquêteur B — Secouriste et Analyste', desc: 'Pièces marquées B. Rôles : Secouriste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de raid et Analyste', desc: 'Bâtiment, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Secouriste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Porte-parole', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de raid', desc: 'Constatations, bâtiment, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Secouriste', desc: 'Corps, examen vidéo, glace, test ADN.' }, { id: 'interrogatoire', name: 'Porte-parole', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Radio, satellite, enregistreurs, ordinateurs.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'salle', name: 'Salle commune', desc: 'Le cœur de la station. Grande table, écran de cinéma, guirlandes. Un appareil photo y prend une image toutes les huit minutes.' },
  { id: 'labo', name: 'Laboratoire de glaciologie', desc: 'À côté de la salle commune. Au fond, l’escalier qui descend aux galeries. Poste 40 06.' },
  { id: 'carotheque', name: 'Carothèque', desc: 'Une cave creusée sous la neige, où dorment les carottes de glace. −54 °C, été comme hiver. Une rampe la relie au-dehors.' },
  { id: 'centrale', name: 'Centrale électrique', desc: 'Les groupes qui tiennent la station en vie, au bout de la galerie. Poste 40 07.' },
  { id: 'garage', name: 'Garage-atelier', desc: 'À côté de la centrale. Véhicules, traîneaux, armoire à outils, un ordinateur, des radios portatives.' },
  { id: 'infirmerie', name: 'Infirmerie', desc: 'À côté de la salle commune. Poste 40 04.' },
  { id: 'bureau', name: 'Bureau du chef de station', desc: 'À l’étage. Le seul téléphone satellite. Poste 40 01.' },
  { id: 'radio', name: 'Local radio', desc: 'À l’étage. On y assure la veille quand quelqu’un est dehors. Poste 40 02.' },
  { id: 'mat8', name: 'Mât n° 8 du fil de vie', desc: 'Dehors. Une corde tendue de mât en mât, de la station à l’abri Zéphyr : on s’y attache pour ne pas se perdre.' }
];

export const travel = [
  { from: 'salle', to: 'labo', km: 0, min: 1, mode: 'à pied' },
  { from: 'labo', to: 'carotheque', km: 0, min: 3, mode: 'à pied (escalier, galerie sous la neige)' },
  { from: 'salle', to: 'carotheque', km: 0, min: 4, mode: 'à pied (laboratoire, escalier, galerie)' },
  { from: 'centrale', to: 'carotheque', km: 0, min: 4, mode: 'à pied (galerie sous la neige)' },
  { from: 'centrale', to: 'garage', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'centrale', km: 0, min: 5, mode: 'à pied (galerie)' },
  { from: 'salle', to: 'bureau', km: 0, min: 1, mode: 'à pied' },
  { from: 'carotheque', to: 'mat8', km: 0, min: 15, mode: 'dehors, par la rampe, avec un traîneau chargé' },
  { from: 'mat8', to: 'centrale', km: 0, min: 17, mode: 'dehors, puis par la porte du garage' },
  { from: 'salle', to: 'mat8', km: 0, min: 16, mode: 'par le sas principal, le long du fil' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'judith', code: 'S1', name: 'Judith Armand', age: 41, role: 'Glaciologue, responsable de la carothèque', portrait: P('bob', 0.4),
    bio: 'Elle a dirigé le forage de la carotte OR-7, qui l’a rendue célèbre. Vive, brillante, toujours pressée. Depuis lundi soir, trois doigts de sa main droite sont bandés.',
    motive: 'Une nuit d’avril, neuf sections de la carotte OR-7 ont fondu. Elle les a remplacées en secret par de la glace ordinaire, et a publié de faux résultats. Vasselin venait de le découvrir.',
    alibi: 'Dit avoir regardé le film dans la salle commune, du début à la fin, et n’être jamais descendue à la carothèque de la soirée.',
    secret: 'À 21 h 28, elle rejoint Vasselin à la carothèque. Il a sorti les fausses sections pour les montrer le lendemain à l’institut. À 21 h 34, elle le frappe avec une carotte de glace. En reposant la carotte, sa peau colle au loquet de métal gelé. À 21 h 43, elle appelle Denis Cazaux : « Il sait, pour les carottes. Viens. » Elle écrit la fausse sortie au registre à 22 h 20.',
    lie: 'Elle affirme avoir regardé tout le film et n’être pas descendue à la carothèque.',
    lieReason: 'Cacher qu’elle était à la carothèque à 21 h 34.',
    exclusion: 'Aucune : absente des photos de la salle de 21 h 26 à 21 h 42 ; elle a la clé de la carothèque ; sa peau est sur le loquet.',
    exclusionPieces: [], liePieces: ['A11', 'C10']
  },
  {
    id: 'denis', code: 'S2', name: 'Denis Cazaux', age: 49, role: 'Chef technique (centrale et véhicules)', portrait: P('bald', 0.5, { beard: true }),
    bio: 'Sept hivernages, le record de la station. Il répare tout, parle peu, et connaît la glace par cœur. C’est lui qui a retrouvé le corps, avec le chef de station.',
    motive: 'C’est son erreur qui a fait fondre les carottes : un conduit d’air chaud mal refermé, en avril. Il l’a caché, avec Judith Armand. Si Vasselin parlait, il perdait tout.',
    alibi: 'Dit être resté à la centrale toute la soirée, sans interruption, et avoir vu la lampe de M. Vasselin passer devant le garage vers 22 h 20.',
    secret: 'Au téléphone intérieur avec l’infirmerie au moment du coup, il n’a pas frappé. Mais à 21 h 58, il sort le corps de la carothèque sur un traîneau, l’abandonne au mât n° 8, décroche le fil et y laisse la pince de Théo Lambrecht. À 22 h 40, il rejoue à la radio un vieux message de Vasselin.',
    lie: 'Il affirme n’avoir pas quitté la centrale de la soirée.',
    lieReason: 'Cacher qu’il a transporté le corps et fabriqué le message radio.',
    exclusion: 'N’a pas frappé : à l’interphone de la centrale avec l’infirmerie de 21:33:10 à 21:37:00, à 4 minutes de la carothèque. Il est le complice.',
    exclusionPieces: ['B11', 'B06'], liePieces: ['A13']
  },
  {
    id: 'theo', code: 'S3', name: 'Théo Lambrecht', age: 24, role: 'Électronicien, volontaire', portrait: P('messy', 0.55),
    bio: 'Son premier hiver ici. Il s’occupe des radios, des enregistreurs et du fil de vie. Consigné dans sa chambre depuis 1 h du matin : tout le monde le croit responsable.',
    motive: 'Vasselin avait refusé de signer son rapport de stage : « travail bâclé ». Sans cette signature, son année ne comptait pas.',
    alibi: 'Dit avoir lancé le film et surveillé le projecteur jusqu’à 22 h, puis assuré la veille radio.',
    secret: 'Il s’est endormi pendant la veille radio. Il s’est réveillé à 23 h 50 et a compris que Vasselin n’était pas rentré : il aurait dû donner l’alerte à 23 h 10.',
    lie: 'Il affirme que Vasselin n’avait pas donné d’heure de retour.',
    lieReason: 'Ne pas avouer qu’il s’est endormi pendant la veille.',
    exclusion: 'Photographié au projecteur, dans la salle commune, à 21 h 26, 21 h 34 et 21 h 42 ; il n’a pas la clé de la carothèque.',
    exclusionPieces: ['B04', 'A06'], liePieces: ['A10']
  },
  {
    id: 'marianne', code: 'S4', name: 'Dr Marianne Oster', age: 46, role: 'Médecin de la station', portrait: P('updo', 0.3, { glasses: true }),
    bio: 'Elle soigne les dents, les gelures et les cafards de l’hiver. Calme, directe, insomniaque. Elle a examiné le corps la première.',
    motive: 'Vasselin voulait signaler qu’elle distribuait des somnifères sans les noter.',
    alibi: 'Dit avoir soigné la main de la cuisinière à l’infirmerie, de 21 h 25 à 21 h 50.',
    secret: 'Elle prend elle-même des somnifères depuis mai, et la moitié de la station aussi. Elle n’a rien écrit dans le registre.',
    lie: 'Elle affirme que son registre de pharmacie est à jour.',
    lieReason: 'Cacher les somnifères donnés sans trace.',
    exclusion: 'À l’infirmerie avec Awa Sarr de 21 h 25 à 21 h 50, et à l’interphone avec la centrale de 21:33:10 à 21:37:00.',
    exclusionPieces: ['B11', 'B05'], liePieces: ['B06']
  },
  {
    id: 'lorenzo', code: 'S5', name: 'Lorenzo Bassani', age: 38, role: 'Astronome', portrait: P('default', 0.45, { beard: true }),
    bio: 'Il a attendu dix ans un hiver sous le ciel le plus pur du monde. Il vit la nuit, même quand la nuit dure cent jours.',
    motive: 'Vasselin avait fait couper le chauffage de son télescope pour économiser l’électricité.',
    alibi: 'Dit être parti à l’observatoire à 21 h, et y être resté seul jusqu’à minuit.',
    secret: 'Il est resté manger devant le film jusqu’à 21 h 45, son télescope sans surveillance. Pendant ce temps, l’appareil a givré : il a perdu une observation préparée depuis des mois.',
    lie: 'Il affirme être parti à l’observatoire dès 21 h.',
    lieReason: 'Cacher à son équipe que le télescope était sans surveillance.',
    exclusion: 'Photographié dans la salle commune, une assiette à la main, à 21 h 26, 21 h 34 et 21 h 42.',
    exclusionPieces: ['B04'], liePieces: ['B07']
  },
  {
    id: 'etienne', code: 'S6', name: 'Étienne Farel', age: 58, role: 'Chef de station', portrait: P('default', 0.25, { glasses: true }),
    bio: 'Ancien marin, un quart de siècle de pôles. C’est son dernier hivernage. Il représente la loi à la station, jusqu’à votre arrivée.',
    motive: 'Vasselin avait demandé son remplacement : trop fatigué, trop d’alcool.',
    alibi: 'Dit avoir été au téléphone satellite avec l’institut, dans son bureau, pendant une bonne vingtaine de minutes.',
    secret: 'Pendant cet appel, l’institut lui a annoncé que Vasselin prendrait sa place dès le mois d’août.',
    lie: 'Il affirme que l’appel portait sur la météo et le prochain avion.',
    lieReason: 'Ne pas avouer qu’il venait de perdre son poste à cause de la victime.',
    exclusion: 'Au téléphone satellite, dans son bureau, de 21:22 à 21:46 (heure de la station).',
    exclusionPieces: ['A09'], liePieces: ['C08']
  },
  {
    id: 'awa', code: 'S7', name: 'Awa Sarr', age: 43, role: 'Cuisinière', portrait: P('long', 0.7),
    bio: 'Elle fait tenir la station debout : du pain chaud chaque matin et un repas de fête pour la Midwinter. Tout le monde lui parle.',
    motive: 'En mars, Vasselin avait refusé qu’elle prenne le dernier avion pour enterrer son père.',
    alibi: 'Dit s’être brûlé la main à 21 h 20 en flambant l’omelette norvégienne, et avoir été soignée à l’infirmerie.',
    secret: 'Elle a entendu Judith Armand poser une étrange question, un peu avant l’alerte. Elle ne l’a dit qu’à une personne.',
    lie: 'Aucun mensonge.',
    lieReason: 'Elle n’a rien à cacher.',
    exclusion: 'À l’infirmerie de 21 h 25 à 21 h 50 ; la centrale l’entend crier à l’interphone vers 21 h 35.',
    exclusionPieces: ['B06', 'B11'], liePieces: []
  }
];
export const culprit = 'judith';
export const accomplice = 'denis';
export const statementNodes = { judith: 'j1', denis: 'd1', theo: 't1', marianne: 'm1', lorenzo: 'l1', etienne: 'e1', awa: 'a1' };

export const timeline = [
  { t: '09/04/2027', what: 'Un conduit d’air chaud mal refermé réchauffe la carothèque pendant six heures : neuf sections de la carotte OR-7 fondent.', who: ['denis', 'judith'], src: ['C13'] },
  { t: '11/04/2027', what: 'Judith Armand sort neuf sections du vieux forage OR-3 et les range à la place, sous de fausses étiquettes.', who: ['judith'], src: ['C07'] },
  { t: '14/06 22:38', what: 'Vasselin change le filtre de l’abri Zéphyr et envoie un message radio, enregistré.', who: [], src: ['A14', 'C06'] },
  { t: '21/06 16:10', what: 'Théo Lambrecht vérifie le fil de vie ; il rend sa pince à 17:05.', who: ['theo'], src: ['A10', 'A12'] },
  { t: '21/06 19:00', what: 'La brume de glace tombe ; tout se couvre de givre.', who: [], src: ['A08'] },
  { t: '21/06 21:12', what: 'Vasselin quitte la fête. Il ouvre la carothèque à 21 h 16.', who: [], src: ['B02', 'B04'] },
  { t: '21/06 21:22', what: 'Étienne Farel appelle l’institut par satellite, jusqu’à 21 h 46.', who: ['etienne'], src: ['A09'] },
  { t: '21/06 21:25', what: 'Awa Sarr, brûlée à la main, est soignée par le Dr Oster.', who: ['awa', 'marianne'], src: ['B05', 'B06'] },
  { t: '21/06 21:28', what: 'Judith Armand entre à la carothèque.', who: ['judith'], src: ['B02'] },
  { t: '21/06 21:34', what: 'Elle frappe Vasselin avec une carotte de glace. Le bracelet de la montre casse.', who: ['judith'], src: ['A05', 'B01'] },
  { t: '21/06 21:43', what: 'Appel intérieur du laboratoire de glaciologie vers la centrale, 45 secondes.', who: ['judith', 'denis'], src: ['C03'] },
  { t: '21/06 21:50', what: 'Judith Armand réapparaît dans la salle commune, des gants aux mains.', who: ['judith'], src: ['B04'] },
  { t: '21/06 21:52', what: 'La montre, au sol à −54 °C, se fige.', who: [], src: ['A05'] },
  { t: '21/06 21:58', what: 'Denis Cazaux ouvre la carothèque et sort le corps par la rampe à 22 h 02.', who: ['denis'], src: ['B02'] },
  { t: '21/06 22:20', what: 'Judith Armand écrit la fausse sortie de Vasselin au registre.', who: ['judith'], src: ['A14', 'C11'] },
  { t: '21/06 22:34', what: 'De retour à la centrale, Denis Cazaux coupe enfin une alarme qui sonne depuis 22 h 15.', who: ['denis'], src: ['B03'] },
  { t: '21/06 22:40', what: 'Il rejoue à la radio le message du 14 juin.', who: ['denis'], src: ['A07', 'C12', 'C06'] },
  { t: '21/06 23:05', what: 'Judith Armand fait bander trois doigts : « le plat de l’omelette ».', who: ['judith', 'marianne'], src: ['C09'] },
  { t: '21/06 23:50', what: 'Théo Lambrecht donne l’alerte.', who: ['theo'], src: ['A10'] },
  { t: '22/06 00:25', what: 'Le corps est retrouvé près du mât n° 8.', who: ['etienne', 'denis'], src: ['A01'] }
];

export const ui = {
  storage: 'cj', brand: ['Cent jours', 'de nuit'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est imprimé dans le guide de l’hôte de ton kit.',
  goal: 'Identifier qui a tué Adrien Vasselin, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, coupure de la liaison satellite.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#5fd0b0" stroke-width="4"/><path d="M20,48 Q40,22 60,44 T100,36" fill="none" stroke="#5fd0b0" stroke-width="5" opacity=".8"/><path d="M14,84 Q60,74 106,84" fill="none" stroke="#ece8e0" stroke-width="4"/><rect x="44" y="58" width="32" height="16" rx="3" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M50,74 v8 M70,74 v8" stroke="#ece8e0" stroke-width="4"/><circle cx="52" cy="66" r="2.5" fill="#f4c542"/><circle cx="60" cy="66" r="2.5" fill="#f4c542"/><circle cx="68" cy="66" r="2.5" fill="#f4c542"/></svg>',
  shortName: 'Cent jours de nuit',
  description: 'Cent jours de nuit — enquête policière coopérative et connectée à la station Orsel, coupée du monde par l’hiver antarctique. Test ADN express, réalité augmentée, plan 3D, appel de la capitaine, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE NATIONALE — SECTION DE RECHERCHES DES TERRES LOINTAINES', briefRef: 'Transmis par satellite — 22/06/2027, 14 h 00 (heure de la station)',
  briefContext: 'Adrien Vasselin, glaciologue, a été retrouvé mort dehors, près du fil de vie, dans la nuit polaire. Tout le monde parle d’un accident ; un jeune électronicien est consigné. La capitaine n’y croit qu’à moitié. Elle vous joint au 03 53 48 62 00 ; le légiste répond au 03 53 48 62 15.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Adrien Vasselin avant 18 h, heure où la liaison satellite se coupe pour onze jours : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La capitaine,', briefSign: 'N. Stern',
  hook: 'Station Orsel, plateau antarctique, 21 juin 2027, fête du milieu de l’hiver. Dehors, −68 °C et la nuit depuis sept semaines. À 0 h 25, on trouve un savant mort au bout du fil de vie. Aucun avion avant la mi-août. Vous avez jusqu’à 18 h, puis la liaison satellite se coupe.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Adrien Vasselin, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — Le fil de vie.</b> Constater, revoir le mât n° 8 en réalité augmentée, examen du corps en appel vidéo, dater le coup.', '<b>Acte II — Moins cinquante-quatre.</b> Les enregistreurs, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la capitaine.', '<b>Acte III — La plus vieille glace du monde.</b> Profils de glace, interphone, reconstitution avec les téléphones, aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan de la station</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'message radio, fuseaux horaires, montre gelée, trajets dans la nuit, photos automatiques, profils de glace, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Regardez toujours dans quelle heure un appareil parle : heure de la station, ou temps universel (TU).', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan de la station'], ['#/plan3d', 'PLAN3D', 'Plan de la station en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
