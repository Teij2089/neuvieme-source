// Sous silence — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Sous silence',
  subtitle: 'Une enquête à bord du sous-marin la Mélusine',
  tagline: 'Trente personnes, une seule coque, aucun bruit. L’assassin a retenu son souffle avec les autres.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'MELUSINE-2028-SS',
  truthCode: 'GRANDFOND-0260',
  setting: 'La Mélusine, sous-marin fictif de la Marine : soixante-quinze mètres d’acier, trente personnes à bord, trois semaines déjà sans voir le jour. Le soir du jeudi 10 février 2028, pendant l’exercice du « grand silence », personne ne parle, personne ne marche sans raison. Quelqu’un meurt. L’enquête se joue le vendredi 11 février, de 14 h à 18 h : à 18 h, un hélicoptère emporte le suspect, et le bateau replonge pour trente-quatre jours.',
  playerRole: 'Vous êtes l’équipe de plongeurs embarquée. Le soir du crime, vous étiez enfermés tous ensemble dans le caisson de décompression, sous l’œil du médecin : vous êtes les seuls à bord hors de tout soupçon. La gendarmerie maritime, à terre, vous confie l’enquête par radio. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, navires, bases et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. Le sous-marin, ses consignes et ses durées sont ceux du jeu.',
  secrets: ['gauthier_aveu', 'regis_aveu', 'Il va parler de Madec', 'IL ETAIT DANS LE SAS', 'deux gobelets']
};

export const victim = {
  name: 'Yvon Kerleau', age: 56, born: '04/05/1971',
  role: 'Capitaine d’armes de la Mélusine : le policier du bord. Il tenait la discipline, les clés, et faisait chaque nuit une ronde de sécurité.',
  portrait: 'Moustache blanche, genou raide, trousseau de clés à la ceinture. On l’entendait arriver de loin. Trente ans sous la mer, et la réputation de ne jamais mentir. Sauf une fois.',
  discovery: 'Le jeudi 10 février 2028, à 23 h 12, le matelot Elouan Rivoal trouve le corps d’Yvon Kerleau au pied de l’échelle du poste torpilles. À 22 h 47, le bateau avait plongé d’un coup, nez en bas : tout le monde pense à une chute. Puis, à 1 h 05, le trousseau de clés du mort est retrouvé dans le vestiaire du matelot, dont on découvre le secret : son frère est mort à bord, quatre ans plus tôt, et c’est Kerleau qui avait signé le rapport. Elouan Rivoal est enfermé. On l’accuse d’avoir poussé Kerleau.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Grand silence', envelope: 'Enveloppe 1',
    summary: 'Un homme aurait été poussé dans une échelle à 22 h 47, quand le bateau a plongé. Mais des vis renversées, une ronde faite à l’envers et du café séché racontent autre chose.',
    intro: 'Vendredi 11 février, 14 h. La Mélusine est remontée près de la surface, l’antenne dehors. Elouan Rivoal est enfermé au poste avant. La major Calvez, à terre, veut un nom avant 18 h : un hélicoptère viendra chercher le suspect, puis le bateau replongera pour trente-quatre jours. Si vous vous trompez, vous plongez avec l’assassin.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir le poste torpilles en réalité augmentée, tel qu’il était cette nuit.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle du coup.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Plus huit degrés', envelope: 'Enveloppe 2',
    summary: 'Yvon Kerleau a été frappé à 22 h 10, quand le nez du bateau montait. Trente-sept minutes plus tard, il n’a pas pu tomber dans une échelle. Reste à savoir d’où vient le panneau taché de café.',
    intro: 'Vendredi, 15 h. Le tableau de sécurité du bateau a parlé. La major Calvez va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver l’endroit d’où vient le panneau taché.', 'Tourner le sous-marin en 3D : qui pouvait passer sans être vu ?', 'Fouiller le local du sas à la lampe, et lancer l’unique test ADN.', 'Répondre à l’appel de la major : vos réponses ont des conséquences.'],
    gate: 'lieu'
  },
  {
    id: 3, title: 'Acte III — Seize lettres', envelope: 'Enveloppe 3',
    summary: 'Un message anodin, une vieille bande, un rapport à trois signatures : comprendre ce qu’Yvon Kerleau allait dire, rejouer la soirée avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Vendredi, 16 h 45. La gendarmerie a envoyé les archives de 2024, une chambre d’officier a été fouillée. Le commandant en second, Gauthier Vauquelin, accepte un dernier entretien… filmé.',
    objectives: ['Lire le message d’Yvon Kerleau comme il voulait qu’on le lise.', 'Rejouer la soirée, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Constatations, bateau, plan 3D, fouilles. Vous dirigez les perquisitions.' },
  { id: 'scientifique', name: 'Secouriste', icon: '●', desc: 'Corps, examen en appel vidéo, traces, test ADN. Vous seul entrez dans la chambre froide.' },
  { id: 'interrogatoire', name: 'Confident', icon: '■', desc: 'Auditions et témoins. L’équipage se confie à vous.' },
  { id: 'archives', name: 'Transmetteur', icon: '◆', desc: 'Registres, enregistreurs, messagerie, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Confident', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Confident (■).' }, { id: 'B', name: 'Enquêteur B — Secouriste et Transmetteur', desc: 'Pièces marquées B. Rôles : Secouriste (●) et Transmetteur (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Transmetteur', desc: 'Bateau, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Secouriste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Constatations, bateau, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Secouriste', desc: 'Corps, examen vidéo, traces, test ADN.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Transmetteur', desc: 'Registres, enregistreurs, messagerie, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'central', name: 'Central opérations', desc: 'Le cerveau du bateau, au pont supérieur. Barre, périscope, sonar. Six personnes y veillent en permanence. Poste 20 11.' },
  { id: 'carre', name: 'Chambre du commandant en second', desc: 'Au pont supérieur, derrière le carré des officiers. Le courrier du bord y est relu avant l’envoi. Poste 20 14.' },
  { id: 'sas', name: 'Local du sas', desc: 'Au pont supérieur, vers l’arrière. C’est par là que les plongeurs sortent en mer. Fermé à clé. Poste 20 31.' },
  { id: 'elec', name: 'PC électrique', desc: 'Au pont milieu, juste sous le local du sas : une échelle les relie. Poste 20 24.' },
  { id: 'soute', name: 'Soute à batteries', desc: 'Un tunnel bas, sous les planchers, du PC électrique au poste torpilles. On y circule couché sur un chariot.' },
  { id: 'torpilles', name: 'Poste torpilles', desc: 'Tout à l’avant, au pont milieu. Le corps y a été trouvé, au pied de l’échelle.' },
  { id: 'poste', name: 'Poste d’équipage avant', desc: 'Des bannettes sur trois hauteurs, juste au-dessus du poste torpilles. Poste 20 17.' },
  { id: 'cafeteria', name: 'Cafétéria et cuisine', desc: 'Au pont milieu. Le seul endroit du bord qui sent bon. Poste 20 18.' },
  { id: 'caisson', name: 'Caisson de décompression', desc: 'À l’arrière. Un gros tube d’acier à hublot, où les plongeurs attendent des heures après une plongée.' }
];

export const travel = [
  { from: 'carre', to: 'sas', km: 0, min: 4, mode: 'en silence, par la coursive tribord' },
  { from: 'central', to: 'sas', km: 0, min: 3, mode: 'en silence' },
  { from: 'elec', to: 'sas', km: 0, min: 1, mode: 'par l’échelle' },
  { from: 'elec', to: 'torpilles', km: 0, min: 15, mode: 'par la soute à batteries, chariot chargé' },
  { from: 'torpilles', to: 'elec', km: 0, min: 7, mode: 'par la soute à batteries, chariot vide' },
  { from: 'carre', to: 'central', km: 0, min: 1, mode: 'en silence' },
  { from: 'cafeteria', to: 'sas', km: 0, min: 5, mode: 'en silence' },
  { from: 'poste', to: 'sas', km: 0, min: 7, mode: 'en silence' },
  { from: 'poste', to: 'torpilles', km: 0, min: 1, mode: 'par l’échelle' },
  { from: 'caisson', to: 'elec', km: 0, min: 2, mode: 'en silence' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'gauthier', code: 'S1', name: 'Gauthier Vauquelin', age: 41, role: 'Capitaine de corvette, commandant en second', portrait: P('default', 0.35, { glasses: true }),
    bio: 'Brillant, courtois, chemise toujours repassée. Le 1er avril, il doit prendre le commandement de la Mélusine. C’est lui qui relit tout le courrier du bord avant l’envoi.',
    motive: 'En mars 2024, il a donné l’ordre de plonger alors que le jeune Corentin Madec était encore dans le sas. Il a fait écrire un faux rapport. Kerleau allait dire la vérité à la mère du garçon.',
    alibi: 'Dit être resté dans sa chambre, à relire le courrier, de 21 h 30 à 22 h 45, sans en bouger.',
    secret: 'À 22 h 06, il rejoint Kerleau au local du sas. Kerleau a apporté deux cafés et lui demande de signer la vérité avec lui. À 22 h 10, Vauquelin le frappe avec un plomb de plongée. Il appelle Régis Falcoz au téléphone : « Il va parler de Madec. Monte. » Il prend les clés, change de chemise, fait la ronde du mort à l’envers, puis laisse le trousseau dans le vestiaire d’Elouan Rivoal.',
    lie: 'Il affirme n’avoir pas quitté sa chambre de 21 h 30 à 22 h 45.',
    lieReason: 'Cacher qu’il était au local du sas à 22 h 10.',
    exclusion: 'Aucune : il ne répond pas au bouton de présence à 22 h 10 et à 22 h 30 ; il a la clé du local du sas ; sa salive est sur le deuxième gobelet.',
    exclusionPieces: [], liePieces: ['A11', 'C10']
  },
  {
    id: 'regis', code: 'S2', name: 'Régis Falcoz', age: 51, role: 'Maître principal, chef électricien', portrait: P('bald', 0.5, { beard: true }),
    bio: 'Vingt-huit ans de sous-marins. Il connaît chaque câble et parle peu. En 2024, c’est lui qui tenait le tableau du sas.',
    motive: 'En mars 2024, il a annoncé « sas vide » sans vérifier. Il a signé le faux rapport avec les deux autres.',
    alibi: 'Dit n’avoir pas quitté le PC électrique de 20 h à minuit, et avoir vu Kerleau faire sa ronde vers 22 h 25.',
    secret: 'Au téléphone avec le central au moment du coup, il n’a pas frappé. Mais il descend le corps par l’échelle, dévisse le panneau taché, et tire le corps sur le chariot des batteries jusqu’au poste torpilles. À 22 h 36, il le pose au pied de l’échelle.',
    lie: 'Il affirme n’avoir pas quitté le PC électrique.',
    lieReason: 'Cacher qu’il a transporté le corps.',
    exclusion: 'N’a pas frappé : au téléphone avec le central, sans interruption, de 22:07:40 à 22:12:10. Il est le complice.',
    exclusionPieces: ['B03', 'A07'], liePieces: ['A13']
  },
  {
    id: 'elouan', code: 'S3', name: 'Elouan Rivoal', age: 21, role: 'Matelot torpilleur', portrait: P('messy', 0.55),
    bio: 'Son premier embarquement. Il porte le nom de jeune fille de sa mère pour que personne ne sache qu’il est le frère de Corentin Madec, mort à bord en 2024. Il est enfermé depuis 1 h du matin.',
    motive: 'Le rapport signé par Kerleau disait que son frère était mort par sa propre faute.',
    alibi: 'Dit être resté dans sa bannette, au poste avant, jusqu’à la fin du silence.',
    secret: 'Le soir même, à 20 h 30, Kerleau lui a dit : « Ton frère n’a pas désobéi. » Elouan a crié, l’a traité de lâche, et n’a pas voulu écouter la suite.',
    lie: 'Il affirme n’avoir jamais parlé à Kerleau en dehors du service.',
    lieReason: 'Il a honte de la dispute, et il sait qu’elle l’accuse.',
    exclusion: 'Il répond au bouton de présence de sa bannette à 22 h 10 ; le local du sas est à 7 minutes, et il n’en a pas la clé.',
    exclusionPieces: ['B04', 'A06'], liePieces: ['A10']
  },
  {
    id: 'salome', code: 'S4', name: 'Dr Salomé Benhamou', age: 39, role: 'Médecin du bord', portrait: P('bob', 0.3),
    bio: 'Elle soigne tout, du mal de dents au mal du pays. C’est elle qui surveillait votre caisson, et elle qui a examiné le corps la première.',
    motive: 'Kerleau avait signalé qu’elle dormait pendant ses gardes.',
    alibi: 'Dit être restée au pupitre du caisson pendant toute votre décompression.',
    secret: 'Kerleau était gravement malade. Elle le savait et avait accepté de se taire pour qu’il fasse une dernière mission.',
    lie: 'Elle affirme que Kerleau était en bonne santé.',
    lieReason: 'Protéger le secret d’un patient, et cacher qu’elle l’a laissé embarquer.',
    exclusion: 'Au pupitre de votre caisson, sous vos yeux, de 21 h 20 à 23 h 02, sans lâcher le levier.',
    exclusionPieces: ['A05'], liePieces: ['B06']
  },
  {
    id: 'marius', code: 'S5', name: 'Marius Le Floch', age: 45, role: 'Maître coq', portrait: P('beanie', 0.45, { beard: true }),
    bio: 'Il fait du pain chaque nuit et connaît les goûts de chacun. À bord, dit-il, le commandant dirige le bateau, et lui le moral.',
    motive: 'Kerleau voulait le débarquer à la fin de la mission, à cause d’un petit trafic d’alcool.',
    alibi: 'Dit avoir dormi dans sa bannette, au poste avant, de 22 h à 23 h.',
    secret: 'Il était dans sa cuisine : il profitait du silence pour surveiller un petit alambic caché derrière le four.',
    lie: 'Il affirme avoir dormi dans sa bannette.',
    lieReason: 'Cacher l’alambic.',
    exclusion: 'Il répond au bouton de présence de la cuisine à 22 h 10 ; il n’a pas la clé du local du sas.',
    exclusionPieces: ['B04', 'A06'], liePieces: ['B05']
  },
  {
    id: 'lorna', code: 'S6', name: 'Lorna Arnoux', age: 33, role: 'Analyste sonar, « l’oreille d’or »', portrait: P('updo', 0.4),
    bio: 'Elle reconnaît un cargo à dix milles au bruit de son hélice. Pendant le grand silence, c’est elle que tout le bateau protège.',
    motive: 'Kerleau avait demandé qu’elle repasse une visite médicale de l’oreille.',
    alibi: 'Dit avoir gardé le casque sur les oreilles, au central, toute la soirée.',
    secret: 'À 22 h 10, elle a entendu un choc à l’intérieur du bateau. Elle l’a écrit, puis rayé. Elle perd l’ouïe depuis un an, et n’a plus confiance dans ce qu’elle entend.',
    lie: 'Elle affirme n’avoir rien entendu d’anormal.',
    lieReason: 'Avouer un doute, ce serait avouer que son oreille faiblit.',
    exclusion: 'Au sonar, au milieu du central ; sa voix est sur la bande de 22 h 10.',
    exclusionPieces: ['A07'], liePieces: ['B07']
  },
  {
    id: 'viviane', code: 'S7', name: 'Viviane Astier', age: 47, role: 'Capitaine de frégate, commandante de la Mélusine', portrait: P('long', 0.25),
    bio: 'Première femme à commander la Mélusine. Elle quittera le bateau en avril. En 2024, elle était à terre, en congé, la nuit où Corentin Madec est mort.',
    motive: 'Si la vérité de 2024 éclatait, sa fin de commandement serait salie.',
    alibi: 'Dit avoir dirigé l’exercice depuis le central, sans en sortir.',
    secret: 'Kerleau lui avait demandé un entretien le matin même. Elle a répondu : « Après l’exercice. »',
    lie: 'Elle affirme que Kerleau ne lui avait rien demandé.',
    lieReason: 'Elle se reproche de ne pas l’avoir écouté.',
    exclusion: 'Au central, devant six personnes ; sa voix donne les ordres sur la bande de 22 h 10.',
    exclusionPieces: ['A07'], liePieces: ['C08']
  }
];
export const culprit = 'gauthier';
export const accomplice = 'regis';
export const statementNodes = { gauthier: 'g1', regis: 'r1', elouan: 'e1', salome: 's1', marius: 'm1', lorna: 'l1', viviane: 'v1' };

export const timeline = [
  { t: '13/03/2024', what: 'De nuit, Gauthier Vauquelin ordonne la plongée alors que Corentin Madec est encore dans le sas. Trois hommes signent un faux rapport.', who: ['gauthier', 'regis'], src: ['C02', 'C13'] },
  { t: '10/02 20:10', what: 'Yvon Kerleau dépose un message pour la mère de Corentin. Le second le bloque à 21 h 24.', who: ['gauthier'], src: ['B10', 'C11'] },
  { t: '10/02 20:30', what: 'Kerleau parle à Elouan Rivoal, qui se met en colère.', who: ['elouan'], src: ['A13'] },
  { t: '10/02 21:00', what: 'Début du grand silence.', who: [], src: ['A14'] },
  { t: '10/02 21:20', what: 'Les plongeurs entrent au caisson, surveillés par le Dr Benhamou jusqu’à 23 h 02.', who: ['salome'], src: ['A05'] },
  { t: '10/02 22:02', what: 'Kerleau ouvre le local du sas, deux cafés à la main.', who: [], src: ['B02', 'B05'] },
  { t: '10/02 22:06', what: 'Gauthier Vauquelin le rejoint.', who: ['gauthier'], src: ['B02'] },
  { t: '10/02 22:10', what: 'Le nez du bateau monte de 8 degrés. Vauquelin frappe Kerleau avec un plomb de plongée. Le café éclabousse un panneau.', who: ['gauthier'], src: ['A08', 'A12', 'B01'] },
  { t: '10/02 22:12', what: 'Appel du local du sas vers le PC électrique, 20 secondes.', who: ['gauthier', 'regis'], src: ['C03'] },
  { t: '10/02 22:14', what: 'Régis Falcoz monte au local du sas par l’échelle et descend le corps.', who: ['regis'], src: ['B02'] },
  { t: '10/02 22:21', what: 'Il ouvre la soute à batteries et tire le corps vers l’avant.', who: ['regis'], src: ['B02', 'B11'] },
  { t: '10/02 22:24', what: 'Vauquelin commence la ronde du mort, à l’envers.', who: ['gauthier'], src: ['A09'] },
  { t: '10/02 22:32', what: 'Au passage, il laisse sa chemise tachée à la buanderie.', who: ['gauthier'], src: ['A09', 'C09'] },
  { t: '10/02 22:36', what: 'Le corps est posé au pied de l’échelle du poste torpilles.', who: ['regis'], src: ['A04', 'C06'] },
  { t: '10/02 22:44', what: 'Falcoz, de retour, répond enfin au central.', who: ['regis'], src: ['B03'] },
  { t: '10/02 22:47', what: 'Plongée rapide, nez en bas. Une boîte de vis se renverse et glisse jusqu’au corps.', who: ['viviane'], src: ['A08', 'A03'] },
  { t: '10/02 22:52', what: 'Falcoz dépose le panneau au local à déchets.', who: ['regis'], src: ['A12'] },
  { t: '10/02 23:12', what: 'Elouan Rivoal trouve le corps.', who: ['elouan'], src: ['A01'] },
  { t: '11/02 01:05', what: 'Vauquelin « trouve » les clés dans le vestiaire d’Elouan Rivoal.', who: ['gauthier', 'elouan'], src: ['A01'] }
];

export const ui = {
  storage: 'ss', brand: ['Sous', 'silence'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Yvon Kerleau, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, heure de la plongée.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#4fb3d9" stroke-width="4"/><path d="M18,34 Q28,26 38,34 T58,34 T78,34 T102,34" fill="none" stroke="#4fb3d9" stroke-width="4" opacity=".8"/><path d="M24,72 Q24,58 44,58 H82 Q98,58 98,72 Q98,86 82,86 H44 Q24,86 24,72 Z" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M56,58 V46 H70 V58 M66,46 V38 H74" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M24,72 L12,62 V82 Z" fill="#ece8e0"/><circle cx="50" cy="72" r="4" fill="#e4572e"/><circle cx="66" cy="72" r="4" fill="#e4572e"/><circle cx="82" cy="72" r="4" fill="#e4572e"/></svg>',
  shortName: 'Sous silence',
  description: 'Sous silence — enquête policière coopérative et connectée à bord du sous-marin la Mélusine, coupé du monde. Test ADN express, réalité augmentée, plan 3D, appel de la major, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE MARITIME — SECTION DE RECHERCHES DE ROSCARVEN', briefRef: 'Transmis par radio — 11/02/2028, 14 h 00 (heure du bord)',
  briefContext: 'Yvon Kerleau, capitaine d’armes de la Mélusine, a été retrouvé mort au pied d’une échelle après une plongée rapide. Ses clés étaient dans le vestiaire d’un matelot de 21 ans, enfermé depuis. La major n’y croit qu’à moitié. Elle vous joint au 03 53 48 71 00 ; le légiste répond au 03 53 48 71 15.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Yvon Kerleau avant 18 h, heure où l’hélicoptère repart et où le bateau replonge pour trente-quatre jours : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La major,', briefSign: 'R. Calvez',
  hook: 'Sous-marin la Mélusine, quelque part en mer, 10 février 2028. C’est l’heure du « grand silence » : lumières rouges, machines au ralenti, trente personnes qui retiennent leur souffle. À 23 h 12, on trouve un homme mort au pied d’une échelle. Personne n’a pu monter à bord, personne n’a pu en descendre. Vous avez jusqu’à 18 h.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Yvon Kerleau, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — Grand silence.</b> Constater, revoir le poste torpilles en réalité augmentée, examen du corps en appel vidéo, dater le coup.', '<b>Acte II — Plus huit degrés.</b> Les enregistreurs, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la major.', '<b>Acte III — Seize lettres.</b> Le message, les archives de 2024, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du bateau</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'inclinaison du bateau, ronde à l’envers, paliers de décompression, trajets en silence, boutons de présence, message caché, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Un liquide coule toujours droit vers le bas. C’est le bateau qui penche.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du bateau'], ['#/plan3d', 'PLAN3D', 'Plan du bateau en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
