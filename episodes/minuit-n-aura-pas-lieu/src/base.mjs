// Minuit n'aura pas lieu — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Minuit n’aura pas lieu',
  subtitle: 'Un réveillon au palais Orphéa',
  tagline: 'Neuf cents personnes l’ont vu compter jusqu’à zéro. Neuf cents personnes se trompent.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'ORPHEA-2028-MM',
  truthCode: 'DOUZECOUPS-0417',
  setting: 'Le palais Orphéa, à Saint-Ombre, ville fictive, est la plus grande salle de bal du pays : une coupole de verre, une piste qui tourne, une lune de trois mètres qui descend du plafond à minuit. Le dimanche 31 décembre 2028, on y fête le réveillon, masqué. À 19 h 20, un homme est retrouvé mort dans sa loge. Les portes sont fermées, six cents invités sont bloqués à l’intérieur. L’enquête se joue le soir même, de 20 h à minuit : à minuit, la juge fait rouvrir les portes, et six cents masques disparaissent dans la nuit.',
  playerRole: 'Vous êtes la brigade criminelle de Saint-Ombre. Vous arrivez à 20 h : vous êtes les seuls, dans ce palais, à ne pas porter de masque. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, sociétés et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. Les machines du palais et les durées de trajet sont celles du jeu.',
  secrets: ['octave_aveu', 'heloise_aveu', 'il cuve dans sa loge', 'AUCUN GAGNANT', 'LAUZIER']
};

export const victim = {
  name: 'Achille Beaudoin', age: 68, born: '12/05/1960',
  role: 'Monsieur Minuit. Depuis quarante ans, sous un masque de lune et un chapeau étoilé, il compte sur ses doigts les dernières secondes de l’année. Sans jamais dire un mot.',
  portrait: 'Un ancien acrobate, très grand, très doux. Il a grandi au foyer des Tilleuls, chez les enfants sans parents. Il lui manquait un doigt. Il disait : « On m’a confié minuit. Je fais attention de ne pas le casser. »',
  discovery: 'Le dimanche 31 décembre 2028, à 19 h, Monsieur Minuit offre aux enfants de la ville leur « petit minuit » : neuf cents personnes le voient compter jusqu’à zéro, sous une pluie de confettis d’or. Il quitte la scène à 19 h 05. À 19 h 20, il est retrouvé mort dans sa loge, le crâne fendu. Un homme est agenouillé près de lui, du sang sur les manchettes : Casimir Lentz, 63 ans, magicien. Sa canne est tachée. Les portes du palais sont fermées aussitôt. Lentz est gardé au Salon bleu, et tout le monde a déjà compris. Enfin, tout le monde le croit.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Le petit minuit', envelope: 'Enveloppe 1',
    summary: 'Neuf cents témoins ont vu la victime vivante à 19 h. Mais un doigt qui se plie, treize centimètres qui manquent et un costume sans un seul confetti racontent autre chose.',
    intro: 'Dimanche 31 décembre, 20 h. On vous ouvre une porte de côté. Derrière, un orchestre joue très doucement pour des gens qui n’osent plus danser. Casimir Lentz est gardé au Salon bleu. La commandante Roque est claire : « La juge rouvre les portes à minuit. Tant que je n’ai pas un nom, pour moi, minuit n’aura pas lieu. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir la scène en réalité augmentée, telle qu’elle était à 19 h.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle du coup.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Sous la piste', envelope: 'Enveloppe 2',
    summary: 'Achille Beaudoin a été frappé à 18 h 24. À 19 h, ce n’était pas lui sur la scène : quelqu’un portait le costume de secours, et tous les alibis sont à refaire.',
    intro: 'Dimanche, 21 h. Il était mort depuis trente-six minutes quand la salle l’a applaudi. Oubliez 19 h : reprenez chacun à 18 h 24. La commandante Roque va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver l’endroit où Achille Beaudoin a été frappé.', 'Tourner le palais en 3D : qui pouvait passer sans être vu ?', 'Fouiller le dessous de piste à la lampe, et lancer l’unique test ADN.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'lieu'
  },
  {
    id: 3, title: 'Acte III — Le discours', envelope: 'Enveloppe 3',
    summary: 'Un programme de danses qui cache deux mots, six gagnants introuvables, un discours jamais prononcé : comprendre ce que le muet allait dire, rejouer la soirée avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Dimanche, 22 h 45. La banque et l’imprimeur ont répondu, deux loges et un casier ont été fouillés. Le maître de cérémonie, Octave Delorme, accepte un dernier entretien… filmé.',
    objectives: ['Déchiffrer le programme de danses d’Achille Beaudoin.', 'Rejouer la soirée, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant minuit, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Constatations, palais, plan 3D, fouilles. Vous dirigez les perquisitions.' },
  { id: 'scientifique', name: 'Technicien', icon: '●', desc: 'Corps, examen en appel vidéo, traces, test ADN. Vous seul entrez à l’infirmerie.' },
  { id: 'interrogatoire', name: 'Confident', icon: '■', desc: 'Auditions et témoins. On vous parle facilement.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Registres, enregistreurs, comptes, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Confident', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Confident (■).' }, { id: 'B', name: 'Enquêteur B — Technicien et Analyste', desc: 'Pièces marquées B. Rôles : Technicien (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Palais, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Constatations, palais, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, examen vidéo, traces, test ADN.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Registres, enregistreurs, comptes, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'dessous', name: 'Dessous de piste', desc: 'Sous la piste de danse, au niveau −1. Un tambour de bois de soixante planches y tourne lentement, contre un pilier. Bruyant, sombre, fermé à clé. Poste 71 12.' },
  { id: 'loges', name: 'Couloir des loges', desc: 'Au premier étage. La loge d’Achille Beaudoin, puis celle d’Octave Delorme. Postes 71 06 et 71 05.' },
  { id: 'scene', name: 'Grande scène', desc: 'Au rez-de-chaussée, au bout de la piste. C’est là que Monsieur Minuit compte. Coulisses : poste 71 08.' },
  { id: 'costumes', name: 'Réserve des costumes', desc: 'Au niveau −1. Huit cents habits, et le costume de secours de Monsieur Minuit. Fermée à clé. Poste 71 14.' },
  { id: 'cuisines', name: 'Cuisines', desc: 'Au niveau −1, le long du couloir de service. Poste 71 16.' },
  { id: 'salon', name: 'Salon bleu', desc: 'Un petit théâtre de quarante places, au rez-de-chaussée. Poste 71 31.' },
  { id: 'bureau', name: 'Bureau de la direction', desc: 'Au deuxième étage. Une baie vitrée donne sur la salle. Poste 71 01.' },
  { id: 'coupole', name: 'Coupole', desc: 'À vingt-deux mètres du sol. On y accroche la lune qui descend à minuit. Poste 71 20.' },
  { id: 'guichet', name: 'Guichet de la tombola', desc: 'Un kiosque sur l’esplanade, devant le palais. Poste 71 40.' }
];

export const travel = [
  { from: 'dessous', to: 'loges', km: 0, min: 9, mode: 'par le monte-charge, malle chargée' },
  { from: 'loges', to: 'dessous', km: 0, min: 4, mode: 'à pied, par l’escalier de service' },
  { from: 'dessous', to: 'scene', km: 0, min: 3, mode: 'à pied' },
  { from: 'loges', to: 'scene', km: 0, min: 3, mode: 'à pied' },
  { from: 'bureau', to: 'dessous', km: 0, min: 5, mode: 'à pied' },
  { from: 'bureau', to: 'costumes', km: 0, min: 4, mode: 'à pied, par l’escalier de service' },
  { from: 'bureau', to: 'scene', km: 0, min: 5, mode: 'à pied' },
  { from: 'costumes', to: 'scene', km: 0, min: 3, mode: 'à pied' },
  { from: 'cuisines', to: 'dessous', km: 0, min: 2, mode: 'à pied' },
  { from: 'salon', to: 'dessous', km: 0, min: 4, mode: 'à pied' },
  { from: 'coupole', to: 'dessous', km: 0, min: 12, mode: 'par les échelles' },
  { from: 'guichet', to: 'dessous', km: 0, min: 8, mode: 'à pied' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'octave', code: 'S1', name: 'Octave Delorme', age: 61, role: 'Maître de cérémonie, trésorier de la tombola', portrait: P('default', 0.3, { beard: true }),
    bio: 'La plus belle voix de la ville. Depuis vingt-deux ans, il parle pour Monsieur Minuit, qui se tait. On les appelle « les deux moitiés d’un seul homme ».',
    motive: 'Depuis six ans, il invente les gagnants de la tombola et garde les 60 000 € du gros lot. Achille allait révéler, à minuit, que ces gagnants n’existent pas.',
    alibi: 'Dit qu’il chauffait sa voix dans sa loge jusqu’à 18 h 50, puis qu’il était en scène devant neuf cents personnes jusqu’à 19 h 30.',
    secret: 'À 18 h 16, il rejoint Achille sous la piste. Achille répète son discours, et lui demande de le relire, à lui, son ami : il ne se doute de rien. À 18 h 24, Octave le frappe avec la clé à croissant. Il se blesse la main dans l’engrenage en la raccrochant. Il appelle la directrice, puis emporte le corps dans la malle du magicien jusqu’à la loge.',
    lie: 'Il affirme qu’il était dans sa loge de 18 h à 18 h 50.',
    lieReason: 'Cacher qu’il était sous la piste.',
    exclusion: 'Aucune : sa loge est vide à 18 h 15 et à 18 h 30, il a la clé du dessous de piste, et son sang est dans l’engrenage.',
    exclusionPieces: [], liePieces: ['A11', 'C10']
  },
  {
    id: 'heloise', code: 'S2', name: 'Héloïse Vautrin', age: 49, role: 'Directrice du palais Orphéa', portrait: P('long', 0.35),
    bio: 'De grands cheveux roux, une voix qui porte, trois téléphones. Le palais appartient à sa famille depuis 1925. Elle en paie les dettes depuis dix ans.',
    motive: 'Sans ce réveillon, le palais ferme. Elle ne supporte aucun retard, aucun scandale.',
    alibi: 'Dit ne pas avoir quitté son bureau de 18 h à 19 h 25.',
    secret: 'En direct à la radio au moment du coup, elle n’a pas frappé. Octave l’a appelée : Achille, disait-il, avait bu et dormait. Trois cents enfants attendaient. Elle a mis le costume de secours et a compté à sa place. Quand elle a su la vérité, elle s’est tue.',
    lie: 'Elle affirme n’avoir pas quitté son bureau.',
    lieReason: 'Cacher qu’elle a joué Monsieur Minuit à 19 h.',
    exclusion: 'N’a pas frappé : elle est en direct à la radio, depuis le poste fixe de son bureau, de 18:22:50 à 18:25:40. Elle est la complice.',
    exclusionPieces: ['A07'], liePieces: ['A13']
  },
  {
    id: 'casimir', code: 'S3', name: 'Casimir Lentz', age: 63, role: 'Magicien, au palais depuis trente ans', portrait: P('bald', 0.5, { glasses: true }),
    bio: 'Des gants blancs, une canne à pommeau rond, un lapin nommé Dimanche. Il a débuté le même soir qu’Achille. Il est gardé au Salon bleu depuis 19 h 40.',
    motive: 'Trouvé près du corps, du sang sur les manchettes. Sa canne et sa malle étaient là.',
    alibi: 'Dit qu’il rangeait ses affaires au Salon bleu avant de monter voir Achille.',
    secret: 'Ses mains tremblent. Il ne réussit plus ses tours. Achille le savait et l’aidait en secret. À 19 h 20, il montait lui dire que ce spectacle était le dernier.',
    lie: 'Il affirme que son numéro s’est passé comme toujours.',
    lieReason: 'Il a peur qu’on lui retire la scène.',
    exclusion: 'Au moment du coup, il est en scène au Salon bleu, filmé, devant quarante personnes. Il n’a pas la clé.',
    exclusionPieces: ['B03', 'A06'], liePieces: ['A10']
  },
  {
    id: 'idriss', code: 'S4', name: 'Idriss Benhaddou', age: 29, role: 'Mécanicien de la piste et de la lune', portrait: P('messy', 0.6),
    bio: 'Il parle aux moteurs et sifflote dans les échafaudages. C’est lui qui fait tourner la piste et descendre la lune. Ce soir, il a l’air de cacher une bombe. Ou une bague.',
    motive: 'Il a la clé du dessous de piste, et il devait s’y trouver à l’heure du coup.',
    alibi: 'Dit être resté à son poste, sous la piste, et n’avoir vu personne.',
    secret: 'Il était dans la coupole. Il accrochait à la lune une banderole pour demander sa fiancée en mariage, à minuit, devant tout le monde.',
    lie: 'Il affirme être resté sous la piste.',
    lieReason: 'Il avait quitté son poste sans prévenir, et il tient à sa surprise.',
    exclusion: 'Attaché dans la coupole de 18:05 à 19:12, à douze minutes du dessous de piste.',
    exclusionPieces: ['B13'], liePieces: ['B05']
  },
  {
    id: 'solange', code: 'S5', name: 'Solange Mirabel', age: 71, role: 'Costumière et habilleuse', portrait: P('bob', 0.3, { glasses: true }),
    bio: 'Un mètre ruban autour du cou, des épingles plein les lèvres. Elle a cousu tous les costumes de Monsieur Minuit. C’est elle qui a ouvert la porte de la loge.',
    motive: 'Elle garde la réserve des costumes, et elle seule habillait Achille.',
    alibi: 'Dit qu’elle recousait la robe d’une chanteuse au Salon bleu.',
    secret: 'À 18 h 50, elle a vu que le costume de secours n’était plus à sa place. Elle a cru l’avoir égaré : elle oublie tout, depuis quelques mois, et n’en a parlé à personne.',
    lie: 'Elle affirme que les deux costumes étaient à leur place.',
    lieReason: 'Elle a peur de perdre la mémoire, et son métier avec.',
    exclusion: 'Au Salon bleu avec le régisseur, de 18 h 18 à 18 h 29, à tenir une fermeture cassée. Elle n’a pas la clé du dessous de piste.',
    exclusionPieces: ['B04', 'A06'], liePieces: ['B06']
  },
  {
    id: 'margot', code: 'S6', name: 'Margot Estève', age: 36, role: 'Cheffe pâtissière', portrait: P('updo', 0.45),
    bio: 'De la farine jusqu’aux sourcils. Elle a promis un gâteau de douze étages et n’a pas dormi depuis trois jours. Elle rit trop fort quand on lui en parle.',
    motive: 'Les cuisines sont à deux minutes du dessous de piste.',
    alibi: 'Dit être restée devant son gâteau toute la soirée.',
    secret: 'Le vrai gâteau s’est effondré à 17 h 10. Sous le glaçage, il n’y a plus que du carton. Elle a caché les images de sa caméra pour qu’on ne le voie pas. Or on y voit autre chose.',
    lie: 'Elle affirme n’avoir vu passer personne dans le couloir.',
    lieReason: 'Dire la vérité, c’était montrer les images, et donc le carton.',
    exclusion: 'Présente sur chaque image de la caméra du gâteau, une par minute, de 18 h à 18 h 50. Elle n’a pas la clé.',
    exclusionPieces: ['A08', 'A06'], liePieces: ['B07']
  },
  {
    id: 'gaspard', code: 'S7', name: 'Gaspard Vautrin', age: 27, role: 'Vendeur des billets de tombola, neveu de la directrice', portrait: P('beanie', 0.4),
    bio: 'Un sourire, un bonnet, une dette. Il vend les billets dans un kiosque glacé, sur l’esplanade, et rêve tout haut de ce qu’on ferait avec 60 000 €.',
    motive: 'Il a besoin d’argent, et l’argent de la tombola lui passe entre les mains.',
    alibi: 'Dit être resté au guichet jusqu’à 19 h 30.',
    secret: 'Il a acheté quarante billets avec ses dernières économies, pour rembourser ses dettes. Il ne pouvait pas gagner : personne ne le pouvait.',
    lie: 'Il affirme n’avoir jamais acheté un seul billet.',
    lieReason: 'Il a honte d’avoir recommencé à jouer.',
    exclusion: 'Il vend des billets au kiosque à 18:21:40 et à 18:26:05, à 8 minutes du dessous de piste.',
    exclusionPieces: ['C08', 'A04'], liePieces: ['A11']
  }
];
export const culprit = 'octave';
export const accomplice = 'heloise';
export const statementNodes = { octave: 'o1', heloise: 'h1', casimir: 'k1', idriss: 'i1', solange: 's1', margot: 'm1', gaspard: 'g1' };

export const timeline = [
  { t: '2022 – 2027', what: 'Octave Delorme invente chaque année le gagnant de la tombola et garde 60 000 €.', who: ['octave'], src: ['C01', 'C02', 'C07'] },
  { t: '18/12/2028', what: 'Six cartes de vœux envoyées aux gagnants par Achille lui reviennent : adresses inconnues.', who: [], src: ['C13'] },
  { t: '31/12 17:52', what: 'Achille appelle Octave : il veut lui faire relire un discours.', who: ['octave'], src: ['C03', 'C04'] },
  { t: '31/12 18:00', what: 'La piste se met à tourner, planche 0 devant le pilier.', who: [], src: ['B02', 'B12'] },
  { t: '31/12 18:12', what: 'Achille descend répéter sous la piste, en costume.', who: [], src: ['B02'] },
  { t: '31/12 18:16', what: 'Octave le rejoint.', who: ['octave'], src: ['B02', 'B04'] },
  { t: '31/12 18:24', what: 'Octave frappe Achille avec la clé à croissant. Le Rebours s’arrête à 5 h 36 de minuit.', who: ['octave'], src: ['A12', 'A14', 'B01', 'B09'] },
  { t: '31/12 18:27', what: 'Appel du dessous de piste au bureau de la directrice, 40 secondes.', who: ['octave', 'heloise'], src: ['C03'] },
  { t: '31/12 18:32', what: 'Héloïse Vautrin prend le costume de secours à la réserve.', who: ['heloise'], src: ['C06', 'C12'] },
  { t: '31/12 18:33', what: 'Octave emporte le corps dans la malle de Casimir Lentz.', who: ['octave'], src: ['B02', 'A08', 'B11'] },
  { t: '31/12 18:42', what: 'La malle arrive devant la loge d’Achille.', who: ['octave'], src: ['B02', 'A04'] },
  { t: '31/12 18:46', what: 'Octave se fait soigner la main, puis monte en scène.', who: ['octave'], src: ['C09', 'B04', 'A09'] },
  { t: '31/12 19:00', what: 'Héloïse, dans le costume de secours, compte pour les enfants. Achille est mort depuis trente-six minutes.', who: ['heloise', 'octave'], src: ['A03', 'A09', 'C06', 'C12'] },
  { t: '31/12 19:14', what: 'Second appel, des coulisses au bureau : Octave demande à Héloïse de se taire.', who: ['octave', 'heloise'], src: ['C03'] },
  { t: '31/12 19:20', what: 'Solange Mirabel trouve Casimir Lentz agenouillé près du corps.', who: ['solange', 'casimir'], src: ['A01'] }
];

export const ui = {
  storage: 'mm', brand: ['Minuit n’aura', 'pas lieu'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Achille Beaudoin, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant minuit, heure où les portes s’ouvrent.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M38,48 H82 M44,48 V22 H76 V48" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linejoin="round"/><path d="M60,26 l2.6,6 6.4,.6 -4.8,4.2 1.4,6.2 -5.6,-3.3 -5.6,3.3 1.4,-6.2 -4.8,-4.2 6.4,-.6 Z" fill="#d9a441"/><path d="M78,54 A 26,26 0 1 1 52,92 A 28,28 0 0 0 78,54 Z" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linejoin="round"/><circle cx="58" cy="70" r="3.5" fill="#e4572e"/><path d="M56,84 h12" stroke="#e4572e" stroke-width="4" stroke-linecap="round"/></svg>',
  shortName: 'Minuit n’aura pas lieu',
  description: 'Minuit n’aura pas lieu — enquête policière coopérative et connectée, un soir de réveillon masqué au palais Orphéa. Test ADN express, réalité augmentée, plan 3D, appel de la commandante, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'POLICE NATIONALE — BRIGADE CRIMINELLE DE SAINT-OMBRE', briefRef: 'Ordre de mission — 31/12/2028, 19 h 50',
  briefContext: 'La commandante n’aime pas les affaires trop simples. Elle vous joint au 03 53 48 97 00 ; le légiste répond au 03 53 48 97 15.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Achille Beaudoin avant minuit, heure où les portes s’ouvrent : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La commandante,', briefSign: 'S. Roque',
  hook: 'Palais Orphéa, 31 décembre 2028. Une coupole de verre, une piste qui tourne, six cents masques. À 19 h, un homme muet sous un masque de lune compte jusqu’à zéro devant neuf cents personnes. À 19 h 20, il est mort. Les portes sont fermées : l’assassin est à l’intérieur, et il a peut-être une coupe à la main. À minuit, tout le monde rentre chez soi.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Achille Beaudoin, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant minuit.',
  acts: ['<b>Acte I — Le petit minuit.</b> Constater, revoir la scène en réalité augmentée, examen du corps en appel vidéo, dater le coup.', '<b>Acte II — Sous la piste.</b> Les enregistreurs, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la commandante.', '<b>Acte III — Le discours.</b> Le message caché, les comptes, la reconstitution avec les téléphones, l’aveu en direct : accusez avant minuit.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du palais</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'photos à comparer, mesure sur image, compte à rebours, confettis, pesée, trajets, message caché, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Neuf cents personnes ont vu un costume. Demandez-vous qui était dedans.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du palais'], ['#/plan3d', 'PLAN3D', 'Plan du palais en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
