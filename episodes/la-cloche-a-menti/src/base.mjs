// La cloche a menti — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'La cloche a menti',
  subtitle: 'Une enquête au monastère de Roquevent',
  tagline: 'Là-haut, personne n’a de montre. Tout le monde croit la cloche. Quelqu’un l’a compris.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'ROQUEVENT-2028-CM',
  truthCode: 'DERNIERPANIER-0148',
  setting: 'Le monastère de Roquevent, lieu fictif, est posé au sommet d’un rocher de cent quarante mètres. Ni route, ni escalier : on monte dans un panier d’osier, au bout d’un câble. Le samedi 14 octobre 2028, la tempête bloque le panier en haut. Douze personnes passent la nuit sur le rocher. Au matin, elles ne sont plus que onze. L’enquête se joue le dimanche 15 octobre, de 14 h à 18 h : à 18 h, le vent revient, et le dernier panier descend.',
  playerRole: 'Vous êtes la brigade de recherches de Vauclare. Pendant la nuit du crime, vous étiez dans la vallée : vous êtes les seuls, sur ce rocher, à être hors de cause. Une accalmie permet de vous hisser là-haut à 13 h 40. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, communautés et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. Les usages du monastère et les durées de trajet sont ceux du jeu.',
  secrets: ['come_aveu', 'ambroise_aveu', 'il est tombé du châssis', 'LE CABLE EST VIEUX', 'ALTÉA']
};

export const victim = {
  name: 'Anselme Corbier', age: 71, born: '03/04/1957',
  role: 'Frère sonneur et horloger de Roquevent. Depuis trente-huit ans, il remontait l’horloge, sonnait la cloche et graissait le treuil du panier.',
  portrait: 'Des mains énormes, des sourcils blancs, une montre d’argent dans la poche : la seule montre du monastère. Il disait : « Je ne prie pas très bien, mais je donne l’heure à ceux qui prient. »',
  discovery: 'Dans la nuit du samedi 14 au dimanche 15 octobre 2028, à 3 h 30 au clocher, frère Luc trouve Anselme Corbier mort dans la cour, au pied du clocher. À 2 h 20, en pleine tempête, tout le monde avait entendu la grosse cloche sonner un coup, un seul : on pense qu’il est tombé à ce moment-là, en se raccrochant à la corde. Puis la montre d’argent du mort est retrouvée dans la sacoche de son apprenti, Nino Tellier, 22 ans, déjà condamné pour vol. Nino est enfermé dans la bibliothèque. On l’accuse d’avoir poussé le vieil homme pour le voler.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La nuit du vent', envelope: 'Enveloppe 1',
    summary: 'Un vieil homme serait tombé du clocher à 2 h 20, au coup de cloche. Mais la pierre sèche sous son corps, une veillée trop longue et une bougie couchée racontent autre chose.',
    intro: 'Dimanche 15 octobre, 14 h. Le panier vous a déposés sur le rocher, les jambes molles. Onze personnes vous attendent sous le porche, sans un mot. Nino Tellier est enfermé dans la bibliothèque. La capitaine Ribes, dans la vallée, veut un nom avant 18 h : après, le vent se lève pour trois jours, et personne ne descendra plus.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir la cour du clocher en réalité augmentée, telle qu’elle était cette nuit.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle du coup.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Quarante minutes', envelope: 'Enveloppe 2',
    summary: 'Anselme Corbier a été frappé à 1 h 20. Ensuite, quelqu’un a retardé l’horloge du clocher de quarante minutes : tous les témoins sont sincères, et tous se trompent d’heure.',
    intro: 'Dimanche, 15 h. La cloche a menti. Reprenez chaque témoignage, et demandez-vous : cette heure-là vient-elle du clocher, ou d’une vraie horloge ? La capitaine Ribes va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver l’endroit où Anselme Corbier a été frappé.', 'Tourner le monastère en 3D : qui pouvait passer sans être vu ?', 'Fouiller la chambre du treuil à la lampe, et lancer l’unique test ADN.', 'Répondre à l’appel de la capitaine : vos réponses ont des conséquences.'],
    gate: 'lieu'
  },
  {
    id: 3, title: 'Acte III — Un fil', envelope: 'Enveloppe 3',
    summary: 'Un message en chiffres, une facture trop belle, un registre à la page arrachée : comprendre ce que le sonneur avait découvert, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Dimanche, 16 h 45. La banque et le fabricant ont répondu, une cellule et un bureau ont été fouillés. Le frère cellérier, Côme Daubrée, accepte un dernier entretien… filmé.',
    objectives: ['Déchiffrer le dernier message d’Anselme Corbier.', 'Rejouer la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de brigade', icon: '▲', desc: 'Constatations, monastère, plan 3D, fouilles. Vous dirigez les perquisitions.' },
  { id: 'scientifique', name: 'Technicien', icon: '●', desc: 'Corps, examen en appel vidéo, traces, test ADN. Vous seul entrez dans le cellier.' },
  { id: 'interrogatoire', name: 'Confident', icon: '■', desc: 'Auditions et témoins. On vous parle facilement.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Registres, enregistreurs, comptes, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de brigade et Confident', desc: 'Pièces marquées A. Rôles : Chef de brigade (▲) et Confident (■).' }, { id: 'B', name: 'Enquêteur B — Technicien et Analyste', desc: 'Pièces marquées B. Rôles : Technicien (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de brigade et Analyste', desc: 'Monastère, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de brigade', desc: 'Constatations, monastère, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, examen vidéo, traces, test ADN.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Registres, enregistreurs, comptes, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'treuil', name: 'Chambre du treuil', desc: 'Au bord du vide. Le câble y passe dans une grande roue de fer. Une porte donne sur le cloître, l’autre sur la galerie nord. Fermée à clé. Poste 60 20.' },
  { id: 'clocher', name: 'Clocher', desc: 'L’atelier de l’horloger est en bas, l’horloge et la corde de la cloche juste au-dessus. Il ne ferme pas à clé. Poste 60 15.' },
  { id: 'pied', name: 'Cour, au pied du clocher', desc: 'De la pierre nue, un puits, un vieux tilleul. Le corps y a été trouvé.' },
  { id: 'galerie', name: 'Galerie nord', desc: 'Un vieux passage couvert, le long du vide, de la chambre du treuil à la cour. On n’y passe plus que pour les chèvres.' },
  { id: 'infirmerie', name: 'Infirmerie', desc: 'Deux lits, un poêle, une fenêtre face au cadran du clocher. Frère Placide, 89 ans, y est soigné. Poste 60 16.' },
  { id: 'dortoir', name: 'Dortoir', desc: 'Les cellules des frères, au-dessus du cloître. Un lit, une table, un gobelet de bois.' },
  { id: 'hotellerie', name: 'Hôtellerie', desc: 'Les chambres des invités, au-dessus de la porterie. Fermée à clé chaque nuit.' },
  { id: 'porterie', name: 'Porterie', desc: 'L’entrée du monastère. On y dépose montres et téléphones. Le seul ordinateur relié au monde y dort sous une housse. Poste 60 11.' },
  { id: 'fournil', name: 'Fournil', desc: 'Le four à pain, chaud toute la nuit.' },
  { id: 'chapelle', name: 'Chapelle', desc: 'Les nuits de tempête, deux frères y veillent jusqu’au matin.' }
];

export const travel = [
  { from: 'treuil', to: 'clocher', km: 0, min: 6, mode: 'à pied, par le cloître' },
  { from: 'treuil', to: 'pied', km: 0, min: 18, mode: 'par la galerie nord, charrette chargée' },
  { from: 'pied', to: 'treuil', km: 0, min: 9, mode: 'par la galerie nord, charrette vide' },
  { from: 'infirmerie', to: 'treuil', km: 0, min: 5, mode: 'à pied' },
  { from: 'clocher', to: 'infirmerie', km: 0, min: 5, mode: 'à pied' },
  { from: 'dortoir', to: 'treuil', km: 0, min: 4, mode: 'à pied' },
  { from: 'chapelle', to: 'treuil', km: 0, min: 4, mode: 'à pied' },
  { from: 'fournil', to: 'treuil', km: 0, min: 5, mode: 'à pied' },
  { from: 'porterie', to: 'treuil', km: 0, min: 6, mode: 'à pied' },
  { from: 'hotellerie', to: 'treuil', km: 0, min: 7, mode: 'à pied' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'come', code: 'S1', name: 'Côme Daubrée', age: 52, role: 'Frère cellérier : il tient les comptes, les achats et les confitures', portrait: P('default', 0.35, { glasses: true }),
    bio: 'Rond, drôle, généreux. Il fait trente sortes de confitures et connaît le prénom de chaque pèlerin. Avant d’entrer au monastère, il travaillait dans une banque.',
    motive: 'En mars, il a placé et perdu les 148 000 € donnés pour changer le câble du panier. Il a fabriqué une fausse facture. Anselme avait découvert que le câble n’avait jamais été changé.',
    alibi: 'Dit qu’il dormait dans sa cellule, qu’il s’est coupé avec un verre, et qu’il était à l’infirmerie de 1 h 30 à 3 h 30.',
    secret: 'À 1 h 11, il rejoint Anselme dans la chambre du treuil. Anselme lui montre le câble usé et lui laisse jusqu’au matin pour avouer. Côme attrape la manivelle et frappe, à 1 h 20. Il se coupe sur un fil cassé du câble. Il appelle le prieur et lui dit qu’Anselme est tombé. Puis il court au clocher et recule l’horloge de quarante minutes.',
    lie: 'Il affirme qu’il dormait dans sa cellule et qu’un verre brisé l’a réveillé.',
    lieReason: 'Cacher qu’il était dans la chambre du treuil, et d’où vient sa coupure.',
    exclusion: 'Aucune : son lit est vide au tour de 1 h, il a la clé du treuil, et son sang est sur le câble.',
    exclusionPieces: [], liePieces: ['A11', 'C10']
  },
  {
    id: 'ambroise', code: 'S2', name: 'Ambroise Vidalenc', age: 67, role: 'Père prieur, supérieur de la communauté', portrait: P('bald', 0.45, { beard: true }),
    bio: 'Grand, lent, écouté. Il dirige Roquevent depuis vingt ans et répète qu’il en sera le dernier prieur ou le sauveur.',
    motive: 'Il a signé sans regarder le certificat du câble. Si le panier est interdit, le monastère ferme.',
    alibi: 'Dit avoir lu pour frère Placide jusqu’à 2 h, puis s’être couché. Il aurait entendu le coup de cloche depuis son lit.',
    secret: 'Au chevet de frère Placide au moment du coup, il n’a pas frappé. Côme l’a appelé et lui a parlé d’un accident. Il l’a cru. Pour sauver la maison, il a porté le corps dans la cour sur la charrette des chèvres. Puis il a sonné un coup de cloche, à l’heure dite par Côme, « pour qu’on le trouve ».',
    lie: 'Il affirme avoir quitté l’infirmerie à 2 h pour se coucher.',
    lieReason: 'Cacher qu’il a déplacé le corps.',
    exclusion: 'N’a pas frappé : sa voix est enregistrée à l’infirmerie, sans coupure, de 1:19:50 à 1:21:40. Il est le complice.',
    exclusionPieces: ['A07'], liePieces: ['A13']
  },
  {
    id: 'nino', code: 'S3', name: 'Nino Tellier', age: 22, role: 'Apprenti horloger, invité au monastère depuis huit mois', portrait: P('messy', 0.55),
    bio: 'Condamné deux fois pour vol. Un juge l’a envoyé ici au lieu de la prison. Il démonte tout, remonte presque tout, et parle à l’horloge. Il est enfermé depuis 5 h 40 du matin.',
    motive: 'La montre d’argent du mort était dans sa sacoche.',
    alibi: 'Dit avoir dormi à l’hôtellerie, enfermé à clé comme chaque nuit.',
    secret: 'Le samedi après-midi, il a crié sur Anselme, jeté ses outils et annoncé qu’il partait. Il avait peur de s’attacher.',
    lie: 'Il affirme n’avoir jamais eu un mot plus haut que l’autre avec Anselme.',
    lieReason: 'Il a honte, et il sait que cette dispute l’accuse.',
    exclusion: 'Enfermé à l’hôtellerie : ni la porte ni les fenêtres n’ont bougé de 22 h 02 à 5 h 31.',
    exclusionPieces: ['B02', 'A06'], liePieces: ['A10']
  },
  {
    id: 'agnes', code: 'S4', name: 'Agnès Brandt', age: 69, role: 'Médecin à la retraite, volontaire à l’infirmerie', portrait: P('bob', 0.3),
    bio: 'Elle monte chaque automne passer un mois à Roquevent, « pour l’air ». Elle veille frère Placide et a examiné le corps la première.',
    motive: 'Elle a beaucoup insisté pour revenir cette année, sans dire pourquoi.',
    alibi: 'Dit avoir passé toute la nuit à l’infirmerie, au chevet de frère Placide.',
    secret: 'En 1979, elle était fiancée à Anselme. Il a choisi le monastère. Depuis vingt ans, elle monte chaque automne pour entendre sa cloche.',
    lie: 'Elle affirme avoir à peine connu Anselme.',
    lieReason: 'C’est leur secret, et le dernier qu’elle partage avec lui.',
    exclusion: 'Sa voix est enregistrée à l’infirmerie au moment du coup ; elle n’a pas la clé du treuil.',
    exclusionPieces: ['A07', 'A06'], liePieces: ['B06']
  },
  {
    id: 'severin', code: 'S5', name: 'Séverin Maupas', age: 44, role: 'Frère hôtelier : il accueille les invités et garde la porterie', portrait: P('beanie', 0.45),
    bio: 'Maigre, vif, les yeux cernés. Il range les téléphones des visiteurs dans une boîte et récite le règlement par cœur.',
    motive: 'Anselme avait promis de dénoncer « celui qui ne dort pas la nuit ».',
    alibi: 'Dit avoir dormi dans sa cellule toute la nuit.',
    secret: 'La nuit, il joue aux échecs en ligne sur l’ordinateur de la porterie. Il a vu que la cloche et l’écran ne donnaient pas la même heure. Il n’a rien dit : il aurait fallu avouer.',
    lie: 'Il affirme avoir dormi dans sa cellule.',
    lieReason: 'Cacher ses parties d’échecs, interdites par la règle.',
    exclusion: 'Il joue en direct sur l’ordinateur de la porterie, à 6 minutes du treuil, à 1 h 19 et à 1 h 21 ; il n’a pas la clé.',
    exclusionPieces: ['B03', 'A06'], liePieces: ['C08']
  },
  {
    id: 'bertille', code: 'S6', name: 'Bertille Sorano', age: 38, role: 'Restauratrice des peintures de la chapelle', portrait: P('updo', 0.4),
    bio: 'De la couleur jusqu’aux coudes. Depuis juin, elle rend leur visage à douze saints effacés. Elle dort mal quand le vent souffle.',
    motive: 'Elle se plaignait de la cloche : ses vibrations font tomber les peintures.',
    alibi: 'Dit avoir dormi à l’hôtellerie, enfermée à clé.',
    secret: 'De sa fenêtre, elle a vu une lumière dans le clocher, et la grande aiguille du cadran qui reculait. Elle avait bu deux verres de liqueur : elle a cru rêver.',
    lie: 'Elle affirme n’avoir rien vu de la nuit.',
    lieReason: 'Elle pense que personne ne la croira.',
    exclusion: 'Enfermée à l’hôtellerie : ni la porte ni les fenêtres n’ont bougé de 22 h 02 à 5 h 31.',
    exclusionPieces: ['B02', 'A06'], liePieces: ['B07']
  },
  {
    id: 'simon', code: 'S7', name: 'Simon Carrère', age: 47, role: 'Mécanicien, responsable du treuil', portrait: P('default', 0.55, { beard: true }),
    bio: 'Il loge à l’année dans son atelier. Il dit que le panier est plus sûr qu’une voiture. Lui-même ne le prend presque jamais.',
    motive: 'Il est responsable du câble. S’il y a un défaut, c’est sa faute.',
    alibi: 'Dit avoir dormi dans son atelier.',
    secret: 'Il a peur du vent. Il a passé la nuit au fournil avec frère Ignace, à boire de la liqueur, puis l’a suivi dans ses tours de garde. En avril, on l’avait envoyé en congé la semaine où le câble devait être changé.',
    lie: 'Il affirme avoir dormi dans son atelier.',
    lieReason: 'Il était de service, et il avait bu.',
    exclusion: 'Avec frère Ignace, au dortoir, pendant le tour de 1 h : ils ne se quittent pas de 1 h 15 à 1 h 25.',
    exclusionPieces: ['B04'], liePieces: ['B05']
  }
];
export const culprit = 'come';
export const accomplice = 'ambroise';
export const statementNodes = { come: 'c1', ambroise: 'a1', nino: 'n1', agnes: 'd1', severin: 's1', bertille: 'b1', simon: 'm1' };

export const timeline = [
  { t: '20/03/2028', what: 'Côme Daubrée place les 148 000 € du câble. Il perd tout en six mois.', who: ['come'], src: ['C01'] },
  { t: '14/04/2028', what: 'Il fabrique une fausse facture. Le vieux câble reste en place.', who: ['come'], src: ['C11', 'C07', 'C02'] },
  { t: '14/10 17:32', what: 'La tempête arrive. Le panier est bloqué en haut : douze personnes sur le rocher.', who: [], src: ['B02'] },
  { t: '14/10 21:00', what: 'Anselme Corbier allume la bougie de veille.', who: [], src: ['A14'] },
  { t: '14/10 22:02', what: 'Séverin Maupas ferme l’hôtellerie à clé. Nino Tellier et Bertille Sorano sont dedans.', who: ['severin', 'nino', 'bertille'], src: ['B02'] },
  { t: '15/10 01:02', what: 'Anselme entre dans la chambre du treuil, sa lanterne à la main.', who: [], src: ['B02'] },
  { t: '15/10 01:11', what: 'Côme Daubrée le rejoint.', who: ['come'], src: ['B02'] },
  { t: '15/10 01:20', what: 'Côme frappe Anselme avec la manivelle de secours. La lanterne tombe, la bougie s’éteint.', who: ['come'], src: ['A12', 'B01', 'C06'] },
  { t: '15/10 01:24', what: 'Appel de la chambre du treuil à l’infirmerie, 25 secondes.', who: ['come', 'ambroise'], src: ['C03'] },
  { t: '15/10 01:39', what: 'Ambroise Vidalenc emporte le corps sur la charrette, par la galerie nord.', who: ['ambroise'], src: ['B02', 'B11', 'C12'] },
  { t: '15/10 01:55', what: 'Au clocher, Côme recule l’horloge de quarante minutes.', who: ['come'], src: ['A05', 'A09'] },
  { t: '15/10 01:57', what: 'Le corps est déposé au pied du clocher.', who: ['ambroise'], src: ['A04', 'B02'] },
  { t: '15/10 02:10', what: 'Côme arrive à l’infirmerie, la main coupée. Le cadran indique 1 h 30.', who: ['come', 'agnes'], src: ['B06', 'A05', 'C09'] },
  { t: '15/10 02:15', what: 'La pluie commence.', who: [], src: ['A08'] },
  { t: '15/10 03:00', what: 'Ambroise sonne un coup de cloche. Le cadran indique 2 h 20.', who: ['ambroise'], src: ['C06', 'A01'] },
  { t: '15/10 04:10', what: 'Frère Luc trouve le corps. Le cadran indique 3 h 30.', who: [], src: ['A01'] },
  { t: '15/10 05:00', what: 'Côme remet l’horloge à l’heure et « trouve » la montre d’Anselme dans la sacoche de Nino.', who: ['come', 'nino'], src: ['A01', 'A05'] }
];

export const ui = {
  storage: 'cm', brand: ['La cloche', 'a menti'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Anselme Corbier, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, heure du dernier panier.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M60,24 V32 M36,82 Q42,74 42,56 Q42,34 60,34 Q78,34 78,56 Q78,74 84,82 Z" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="90" r="6" fill="#e4572e"/><path d="M60,60 V46 M60,60 L70,66" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/><path d="M96,48 A 38,38 0 0 0 80,28 M80,28 l2,12 M80,28 l12,1" fill="none" stroke="#e4572e" stroke-width="4" stroke-linecap="round"/></svg>',
  shortName: 'La cloche a menti',
  description: 'La cloche a menti — enquête policière coopérative et connectée au monastère de Roquevent, perché et coupé du monde. Test ADN express, réalité augmentée, plan 3D, appel de la capitaine, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE VAUCLARE', briefRef: 'Ordre de mission — 15/10/2028, 13 h 15',
  briefContext: 'La capitaine n’y croit qu’à moitié. Elle vous joint au 03 53 48 81 00 ; le légiste répond au 03 53 48 81 15.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Anselme Corbier avant 18 h, heure du dernier panier : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La capitaine,', briefSign: 'N. Ribes',
  hook: 'Monastère de Roquevent, 14 octobre 2028. Cent quarante mètres de vide, un panier au bout d’un câble, une tempête. Là-haut, douze personnes et une seule horloge. Au milieu de la nuit, la cloche sonne un coup, un seul. Au matin, le sonneur est mort. Personne n’a pu monter, personne n’a pu descendre. Vous avez jusqu’à 18 h.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Anselme Corbier, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — La nuit du vent.</b> Constater, revoir la cour en réalité augmentée, examen du corps en appel vidéo, dater le coup.', '<b>Acte II — Quarante minutes.</b> Les enregistreurs, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la capitaine.', '<b>Acte III — Un fil.</b> Le message chiffré, les comptes, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du monastère</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'horloge faussée, bougie graduée, psaumes comptés, pierre sèche, trajets, message en chiffres, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Une heure donnée par un témoin ne vaut que ce que vaut son horloge.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du monastère'], ['#/plan3d', 'PLAN3D', 'Plan du monastère en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
