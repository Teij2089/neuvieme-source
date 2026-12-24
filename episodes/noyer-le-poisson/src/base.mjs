// Noyer le poisson — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Noyer le poisson',
  subtitle: 'Une enquête au grand aquarium Le Nérée',
  tagline: 'Tout le monde l’a vue. Personne n’a compris.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'NEREE-2032-NP',
  truthCode: 'BIGORNEAU-0600',
  setting: 'Le Nérée, grand aquarium de Cap-Vermeil : neuf mètres de mer, un tunnel de verre au fond, et quarante bassins autour. Ce samedi, c’est « La Nuit sous la mer » : deux cents visiteurs en pyjama, dont soixante enfants, vont dormir dans le tunnel. À 18 h 30, Josépha Cazenave, chef plongeuse, descend pour son dernier spectacle. À 18 h 42, elle fait de grands gestes. Neptune s’écrie : « C’est dans le texte ! » Deux cents personnes applaudissent. Quatre minutes plus tard, il n’y a plus de bulles. L’enquête se joue le samedi 13 novembre 2032, de 19 h à 23 h : une alarme a fermé toutes les portes étanches, et elles ne se rouvriront que lorsque le Grand Bassin sera vide.',
  playerRole: 'Vous étiez au premier rang, en pyjama, avec un oreiller. Vous avez applaudi, comme tout le monde. Quand elle a levé le pouce, vous avez levé le pouce. À 19 h, une juge en pyjama à rayures a demandé s’il y avait, parmi les dormeurs, des gens utiles. Il y avait un plombier, une sage-femme, et vous. Elle vous a donné une lampe, quatre heures, et le droit d’écouter les téléphones de la maison. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, l’aquarium, les sociétés et les numéros de ce jeu sont fictifs. Les bouteilles, les marées et les vitres sont celles du jeu : ce n’est ni un manuel de plongée, ni un manuel de sécurité. Les signes de l’histoire ont été inventés par deux amies : ce n’est pas un cours de langue des signes. Elle, elle existe pour de vrai, et l’on peut l’apprendre à tout âge. Et sous l’eau, un pouce levé veut vraiment dire : « On remonte. »',
  secrets: ['constant_aveu', 'hippolyte_aveu', 'Abysse Contrôle', 'Menton haut', 'pince coupante', 'bassin sans eau', 'ronde de demain']
};

export const victim = {
  name: 'Josépha Cazenave', age: 62, born: '08/06/1970',
  role: 'Chef plongeuse du Nérée. Le reste du temps, elle apprenait à nager à toute la ville.',
  portrait: 'Des épaules de déménageur, des cheveux gris coupés court, une voix qu’on entendait sous l’eau. En trente-huit ans, elle avait appris à nager à onze cents enfants, à deux maires et à un curé. Elle ne disait jamais « N’aie pas peur ». Elle disait : « Aie peur, mais respire. » Lundi, elle devait prendre sa retraite. Elle avait acheté un chapeau de paille.',
  discovery: 'Samedi 13 novembre 2032, 18 h 30. Josépha Cazenave descend au fond du Grand Bassin, avec ses chaussures de plomb, pour « Le Rêve de Neptune ». À 18 h 42, elle agite les bras devant le tunnel. Neptune annonce qu’elle fait semblant de manquer d’air. On rit, on applaudit. À 18 h 45, quelqu’un tire l’alarme, pour rien, dit-on. À 18 h 46, la dernière bulle. La soigneuse Fantine Ollivier la remonte à 18 h 58, sans bouteille, au bout d’une corde. Il est trop tard. Colin Abadie, 19 ans, avait rempli la bouteille. On lui avait crié de plonger. Il n’a pas plongé.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — « C’est dans le texte »', envelope: 'Enveloppe 1',
    summary: 'Une bouteille vide trop tôt, un pouce levé, une photo prise par une enfant : établir quelle bouteille Josépha Cazenave portait vraiment sur le dos.',
    intro: 'Samedi 13 novembre, 19 h. Dans le grand hall, deux cents personnes en pyjama sont assises par terre, sous des couvertures. On leur sert du chocolat chaud. Personne ne parle fort. Derrière la vitre de l’accueil, une dame en pyjama à rayures raccroche un téléphone. « Édith Aubertin, juge. Je dormais ici ce soir, avec ma petite-fille. À 23 h, le bassin sera vide, les portes s’ouvriront, et la police emmènera Colin Abadie. Il a dix-neuf ans, et il répète que c’est sa faute. En vingt ans de métier, j’ai appris une chose : les gens qui disent “c’est ma faute” ont rarement tué quelqu’un. Trouvez-moi celui qui ne le dit pas. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller le local des bouteilles, et prendre en main le masque de Josépha Cazenave, en 3D.', 'Répondre à l’appel vidéo du docteur Puech. Elle est vétérinaire. Ce soir, elle fera de son mieux.', 'Écouter le premier téléphone mis sur écoute, puis trouver le vrai numéro de la bouteille.'],
    gate: 'numero'
  },
  {
    id: 2, title: 'Acte II — Marée basse', envelope: 'Enveloppe 2',
    summary: 'On a échangé les bouteilles. Reste à savoir ce que Josépha Cazenave voulait dire, où l’on a caché la bonne bouteille, et à quelle heure.',
    intro: 'Samedi, 20 h 15. Quelqu’un a enfin essuyé le hublot de la porte étanche. De l’autre côté, dans le tunnel où deux cents personnes devaient dormir, il y a cinquante centimètres d’eau noire. Des oreillers flottent. Une girafe en peluche tourne lentement sur elle-même. Le capteur dit : 18 h 52. Le dernier enfant était sorti à 18 h 48. L’alarme n’était pas fausse. Et Josépha Cazenave, derrière la vitre, ne jouait pas la comédie. Elle vous parlait. À vous.',
    objectives: ['Revoir le tunnel tel qu’il était à 18 h 45, en réalité augmentée.', 'Traduire les signes de Josépha Cazenave.', 'Trouver le trésor de Prune, à la lampe, sans se faire pincer.', 'Répondre à l’appel de la juge : vos réponses ont des conséquences.', 'Lire l’heure sur une étiquette mouillée.'],
    gate: 'maree'
  },
  {
    id: 3, title: 'Acte III — Rien à signaler', envelope: 'Enveloppe 3',
    summary: 'Une ronde trop rapide, une société sans plongeurs, un relevé de compte : comprendre ce que Josépha Cazenave allait montrer, et à qui cela faisait peur.',
    intro: 'Samedi, 21 h 45. Dans le Grand Bassin, il ne reste pas trois mètres d’eau. On voit maintenant le fond : du sable, un trapèze, et deux chaussures de plomb, couchées l’une contre l’autre devant la dix-septième vitre. À 17 h 10, pendant que la mer descendait avec dix minutes de retard, quelqu’un cachait une bouteille pleine, et se faisait pincer par un crabe. La banque a répondu. Et tout le monde, ce soir, vous a dit : « C’est ma faute. » Tout le monde, sauf une personne.',
    objectives: ['Analyser le relevé de compte, ligne par ligne.', 'Écouter le dernier appel de la soirée.', 'Prendre en main la vieille bouteille, en 3D, et comprendre ce que Josépha Cazenave savait.', 'Rejouer la fin de l’après-midi, chacun avec son téléphone.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 23 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan 3D, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, examen en vidéo, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur des coulisses', icon: '■', desc: 'Auditions, visiteurs, carnets et journaux. On se confie à vous, surtout en pyjama.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes téléphoniques, registres, films de téléphones, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur des coulisses', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur des coulisses (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des relevés. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des relevés. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur des coulisses', desc: 'Auditions, visiteurs, et une partie des relevés. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur des coulisses', desc: 'Auditions, visiteurs et carnets.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, registres, films, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'couloir', name: 'Couloir de service', desc: 'Il relie tout. Il est long, il goutte, et il n’a pas de caméra.' },
  { id: 'hall', name: 'Grand hall', desc: 'L’accueil, l’atelier de dessin, un squelette de baleine au plafond. Ce soir, deux cents pyjamas. Filmé. Poste 50 00.' },
  { id: 'bathyscaphe', name: 'Bathyscaphe', desc: 'Une grosse boule jaune de 1961, posée au milieu du hall. Personne n’est descendu dedans depuis longtemps. Poste 50 09, décoratif.' },
  { id: 'local', name: 'Local des bouteilles', desc: 'Des crochets, des tuyaux, une odeur de caoutchouc. Le royaume de Josépha et de Colin. Badge bleu. Poste 50 02.' },
  { id: 'marees', name: 'Bassin des marées', desc: 'Des rochers, des algues, et une vraie mer qui monte et qui descend, à l’heure. Un crabe y règne : Roger.' },
  { id: 'raies', name: 'Bassin des raies', desc: 'De l’eau tiède, un mètre vingt de fond, onze raies. Une webcam publique y tourne jour et nuit.' },
  { id: 'tunnel', name: 'Tunnel', desc: 'Au fond du Grand Bassin. Vingt-quatre vitres, neuf mètres de mer au-dessus de la tête.' },
  { id: 'passerelle', name: 'Passerelle du Grand Bassin', desc: 'Tout en haut. C’est d’ici que l’on descend la Bulle, avec un treuil. D’ici, on ne voit que des reflets.' },
  { id: 'machinerie', name: 'Machinerie', desc: 'Des pompes, des vannes, et la grosse horloge qui commande la mer. Badge bleu.' },
  { id: 'labo', name: 'Laboratoire et salle des abysses', desc: 'Il y fait noir. Un très vieux poisson tourne en rond, toujours dans le même sens. Badge bleu. Poste 50 04.' },
  { id: 'poulpes', name: 'Poulpes', desc: 'Six bacs, six couvercles, vingt-quatre cadenas. Poste 50 06.' },
  { id: 'loge', name: 'Loge de Neptune', desc: 'Un trident, trois barbes, des photos de Limoges. Poste 50 03.' },
  { id: 'regie', name: 'Régie son', desc: 'Des boutons, un casque, et Tiago, qui entend tout. Poste 50 08.' },
  { id: 'buvette', name: 'Buvette', desc: 'On y sert des frites en forme de poisson. Poste 50 07.' },
  { id: 'clinique', name: 'Clinique des tortues', desc: 'Une balance, des couvertures, un aquarium d’eau douce. C’est là qu’elle repose. Poste 50 05.' },
  { id: 'bureau', name: 'Bureau de la sécurité', desc: 'Des écrans, des classeurs, un tampon. Tout est parfaitement rangé. Poste 50 01.' }
];

export const travel = [
  ...['local', 'bureau'].map((to) => ({ from: 'couloir', to, km: 0, min: 1, mode: 'à pied' })),
  ...['hall', 'tunnel', 'machinerie', 'labo', 'loge', 'regie', 'clinique', 'marees'].map((to) => ({ from: 'couloir', to, km: 0, min: 2, mode: 'à pied' })),
  ...['raies', 'passerelle', 'buvette', 'poulpes'].map((to) => ({ from: 'couloir', to, km: 0, min: 3, mode: 'à pied' })),
  { from: 'marees', to: 'hall', km: 0, min: 2, mode: 'par la porte vitrée' },
  { from: 'hall', to: 'bathyscaphe', km: 0, min: 1, mode: 'par l’échelle' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'colin', code: 'S1', name: 'Colin Abadie', age: 19, role: 'Apprenti plongeur', portrait: P('messy', 0.5),
    bio: 'Il vient d’un village de montagne où la mer est une photo, à la mairie. Il remplit les bouteilles, il compte les masques, et il dessine un petit poisson à côté de sa signature. Oui, il s’appelle Colin. Oui, on lui a déjà fait la blague.',
    motive: 'C’est lui qui a rempli la bouteille. Et quand on lui a crié de plonger, il n’a pas plongé.',
    alibi: 'Dit qu’il n’a pas quitté le local des bouteilles de tout l’après-midi.',
    secret: 'Il ne sait pas nager. Josépha Cazenave l’avait deviné le premier jour. Depuis neuf semaines, à cinq heures, elle lui apprenait en cachette, au bassin des raies, avec des brassards d’enfant.',
    lie: 'Il affirme qu’il n’a pas quitté le local des bouteilles.',
    lieReason: 'On ne garde pas un apprenti plongeur qui ne sait pas nager. Et il croit que la bouteille s’est vidée pendant qu’il apprenait à flotter.',
    exclusion: 'De 17 h à 17 h 20, la webcam du bassin des raies le filme, avec des brassards.',
    exclusionPieces: ['C12'], liePieces: ['A10', 'C12']
  },
  {
    id: 'esther', code: 'S2', name: 'Esther Rivoire', age: 35, role: 'Illustratrice, animatrice de l’atelier de dessin', portrait: P('bob', 0.35, { glasses: true }),
    bio: 'Elle dessine les poissons du Nérée mieux que les photographes. Elle est sourde. Elle parle avec les mains, avec un carnet, et avec un sourcil. Josépha Cazenave et elle bavardaient à travers la vitre : pour une fois, c’étaient les autres qui n’entendaient rien.',
    motive: 'Samedi matin, on l’a vue se disputer avec la victime. Et c’est elle qui a tiré l’alarme.',
    alibi: 'Dit qu’elle animait son atelier, dans le grand hall, et qu’elle a tiré l’alarme par erreur.',
    secret: 'Elle ne s’est pas trompée : elle a lu les signes de Josépha Cazenave, et elle a sauvé deux cents personnes. Mais on lui a écrit, sur son propre carnet, que le tunnel était parfait, et que son alarme avait bloqué la Bulle. Elle a cru qu’elle avait mal lu. Elle a cru qu’elle avait tué son amie.',
    lie: 'Elle affirme qu’elle a tiré l’alarme par erreur.',
    lieReason: 'On lui a répété que le tunnel n’avait rien. Elle doute de ses propres yeux.',
    exclusion: 'De 17 h à 17 h 30, elle est filmée dans le grand hall, au milieu de douze enfants.',
    exclusionPieces: ['C13', 'C11'], liePieces: ['B06', 'B02']
  },
  {
    id: 'albane', code: 'S3', name: 'Dr Albane Falguière', age: 38, role: 'Biologiste, spécialiste du cœlacanthe', portrait: P('updo', 0.25, { glasses: true }),
    bio: 'Elle a écrit trois livres sur un seul poisson. Elle veille sur Mathusalem, le dernier cœlacanthe au monde à vivre dans un aquarium. Elle ne laisse personne le nourrir.',
    motive: 'Josépha Cazenave plongeait partout, et voyait tout. Elle savait forcément quelque chose, sur Mathusalem.',
    alibi: 'Dit qu’elle donnait à manger à Mathusalem.',
    secret: 'Mathusalem ne mange pas : il marche à piles. Le vrai est mort il y a deux ans, un dimanche. Une classe de maternelle attendait derrière la vitre. Elle a tendu un drap, et elle a téléphoné à un fabricant de maquettes.',
    lie: 'Elle affirme que Mathusalem est vivant, et qu’elle le nourrissait.',
    lieReason: 'Elle n’a pas su le dire à une classe de maternelle. Ensuite, c’était trop tard.',
    exclusion: 'De 17 h à 17 h 15, elle a les deux bras dans le poisson. L’œil du poisson est une caméra : il a tout filmé.',
    exclusionPieces: ['C13', 'A07'], liePieces: ['B11', 'A07']
  },
  {
    id: 'constant', code: 'S4', name: 'Constant Verdeil', age: 51, role: 'Directeur technique et sécurité', portrait: P('default', 0.35),
    bio: 'Une chemise repassée, un trousseau de clés, une réponse à tout. Il a inventé les portes étanches, les plans d’évacuation et la file d’attente. Sa phrase préférée : « Tout est sous contrôle. »',
    motive: 'Il répond de tout ce qui est en verre, en fer ou en ordre. Un accident, un soir pareil, c’est sa place qu’il joue.',
    alibi: 'Dit qu’il faisait sa ronde de cinq heures : six bornes, six bips. C’est dans l’ordinateur.',
    secret: 'Abysse Contrôle, c’est lui : un tampon, un répondeur, une boîte postale. Depuis trois ans, il facture chaque mois 8 400 € d’inspections du tunnel que personne n’a jamais faites. Il ne dépense presque rien. Il voulait seulement qu’on le laisse tranquille.',
    lie: 'Il affirme qu’il faisait sa ronde, et qu’il n’a jamais mis les pieds au bassin des marées.',
    lieReason: 'Cacher les fausses inspections, et la mort de Josépha Cazenave.',
    exclusion: 'Aucune : son sang est sur l’étiquette, les six bornes de sa ronde sont accrochées à son trousseau, et la fausse page est écrite au dos d’un de ses papiers.',
    exclusionPieces: [], liePieces: ['A13', 'C10', 'C06']
  },
  {
    id: 'fantine', code: 'S5', name: 'Fantine Ollivier', age: 44, role: 'Soigneuse, responsable des poulpes', portrait: P('long', 0.45),
    bio: 'Elle plonge sans bouteille, et elle a des marques de ventouses jusqu’au coude. Son préféré s’appelle Arsène. Il ouvre les bocaux, les robinets et les sacs à main.',
    motive: 'Elle a un badge bleu, et elle cache quelque chose qui a huit bras.',
    alibi: 'Dit qu’elle n’a pas quitté les poulpes, et que les poulpes n’ont pas quitté leurs bacs.',
    secret: 'Arsène s’est évadé à 16 h 15, par un tuyau. Pour le sortir de là, elle a arrêté la mer pendant dix minutes. Ensuite, elle l’a emmené à la buvette, dans un seau à champagne. Elle a peur que ce soit lui qui ait ouvert la bouteille.',
    lie: 'Elle affirme qu’Arsène n’a jamais quitté son bac.',
    lieReason: 'Un poulpe qui tue quelqu’un, on ne le garde pas.',
    exclusion: 'De 17 h 05 à 17 h 25, elle est à la buvette, avec un poulpe, un bocal de cornichons et six témoins.',
    exclusionPieces: ['B13', 'C13'], liePieces: ['B07', 'B03']
  },
  {
    id: 'hippolyte', code: 'S6', name: 'Hippolyte Lormond', age: 74, role: 'Comédien, voix de Neptune', portrait: P('bald', 0.15, { beard: true }),
    bio: 'Il a joué Shakespeare, une fois, à Limoges. Depuis douze ans, il est Neptune : une barbe, un trident, une voix qui fait trembler les vitres. Il connaît tous ses textes par cœur. C’est ce qu’il dit.',
    motive: 'Pendant qu’elle étouffait, il faisait applaudir la salle.',
    alibi: 'Dit qu’il répétait avec le régisseur, puis qu’il a improvisé.',
    secret: 'Sa mémoire s’en va. Il lit tout, caché derrière un grand coquillage. À 17 h 40, Constant Verdeil lui a donné une nouvelle dernière page : « Une surprise de Josépha, pour ses adieux. » Il l’a lue mot pour mot, avec beaucoup de talent.',
    lie: 'Il affirme qu’il a improvisé.',
    lieReason: 'Il a honte de lire, et il commence à comprendre ce qu’il a lu.',
    exclusion: 'N’a pas tué : à 17 h 10, il répète, et la régie l’enregistre. Il n’a pas de badge bleu. Il est le complice, sans le savoir.',
    exclusionPieces: ['C13', 'A06'], liePieces: ['B05', 'B12']
  },
  {
    id: 'seraphin', code: 'S7', name: 'Séraphin Delahaye', age: 78, role: 'Abonné n° 1, éclusier à la retraite', portrait: P('default', 0.1, { glasses: true }),
    bio: 'Quarante ans d’écluse. Carte d’abonné n° 1. Il vient tous les jours depuis vingt ans, il s’assoit devant le Grand Bassin, et il dit bonsoir aux poissons, un par un.',
    motive: 'Il connaît toutes les portes, tous les horaires, et il ment sur l’endroit où il dort.',
    alibi: 'Dit qu’il était rentré chez lui, et qu’il est revenu pour le spectacle.',
    secret: 'Chez lui, c’est ici : il habite dans le bathyscaphe du hall depuis onze mois. Chaque soir, un thermos de soupe l’attend devant le hublot. Il croit que quelqu’un l’oublie là.',
    lie: 'Il affirme qu’il était rentré chez lui à cinq heures.',
    lieReason: 'S’il dit d’où il a entendu, on lui prendra sa maison.',
    exclusion: 'De 17 h à 17 h 30, douze enfants dessinent le bathyscaphe. Sur neuf dessins, il y a un monsieur au hublot.',
    exclusionPieces: ['C11', 'C13'], liePieces: ['B14']
  }
];
export const culprit = 'constant';
export const accomplice = 'hippolyte';
export const statementNodes = { colin: 'n1', esther: 'e1', albane: 'a1', constant: 'c1', fantine: 'f1', hippolyte: 'h1', seraphin: 's1' };

export const timeline = [
  { t: '12/05 09:00', what: 'Abysse Contrôle facture une inspection sous-marine du tunnel. Ce jour-là, le Grand Bassin est vide : on le repeint.', who: ['constant'], src: ['C07', 'C11'] },
  { t: '12/11 18:00', what: 'Josépha Cazenave remet la conduite de son dernier spectacle : « Final. Vitre 17. Lumière blanche. » Constant Verdeil doit l’approuver.', who: ['constant'], src: ['B12', 'C09'] },
  { t: '13/11 16:20', what: 'Fantine Ollivier arrête la mer pendant dix minutes, pour sortir Arsène d’un tuyau.', who: ['fantine'], src: ['B03', 'B04'] },
  { t: '13/11 16:50', what: 'Colin Abadie et Josépha Cazenave remplissent la bouteille 6189. 200 bars, vérifiés à deux. Une étiquette, un petit poisson.', who: ['colin'], src: ['A09'] },
  { t: '13/11 17:00', what: 'Josépha Cazenave donne à Colin Abadie sa neuvième leçon de natation. Le local des bouteilles est vide.', who: ['colin'], src: ['C12', 'B01'] },
  { t: '13/11 17:05', what: 'Constant Verdeil accroche une vieille bouteille presque vide à la place de la bonne, et il coupe le fil du micro aux trois quarts.', who: ['constant'], src: ['A05', 'A09', 'C04'] },
  { t: '13/11 17:10', what: 'Il cache la bouteille 6189 au bassin des marées. Roger, le crabe, lui pince le pouce.', who: ['constant'], src: ['B10', 'B04', 'B03', 'C08'] },
  { t: '13/11 17:40', what: 'Il donne à Hippolyte Lormond une nouvelle dernière page : la mort de Josépha Cazenave y est annoncée, à la minute près.', who: ['constant', 'hippolyte'], src: ['B12', 'C01', 'C05'] },
  { t: '13/11 18:30', what: 'Josépha Cazenave plonge. Il y a seize minutes d’air dans sa bouteille.', who: [], src: ['A12', 'A03'] },
  { t: '13/11 18:42', what: 'L’air devient dur. Elle tire la tige : encore quatre minutes. La fissure de la vitre 17 s’agrandit devant elle. Elle fait signe à deux cents personnes de partir. Neptune les fait applaudir.', who: ['hippolyte'], src: ['A12', 'B02', 'C04'] },
  { t: '13/11 18:45', what: 'Esther Rivoire comprend, et tire l’alarme.', who: ['esther'], src: ['B06', 'A12'] },
  { t: '13/11 18:46', what: 'La dernière bulle.', who: [], src: ['A12'] },
  { t: '13/11 18:52', what: 'La vitre 17 cède. Il y a cinquante centimètres d’eau dans un tunnel vide.', who: [], src: ['B09'] }
];

export const ui = {
  storage: 'np', brand: ['Noyer', 'le poisson'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Josépha Cazenave, qui l’a aidé, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 23 h, quand les portes étanches se rouvriront.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#0d3b52" stroke="#e2b04a" stroke-width="4"/><path d="M20,78 q10,-7 20,0 t20,0 t20,0 t20,0" fill="none" stroke="#5fc0cf" stroke-width="4" stroke-linecap="round"/><path d="M30,60 Q48,38 74,56 L88,46 Q85,60 88,74 L74,64 Q48,82 30,60 Z" fill="#f2784b" stroke="#fff4e4" stroke-width="3" stroke-linejoin="round"/><circle cx="43" cy="57" r="3.6" fill="#0d3b52"/><g fill="none" stroke="#dff5f7" stroke-width="3"><circle cx="28" cy="42" r="5"/><circle cx="36" cy="28" r="3.6"/><circle cx="27" cy="19" r="2.4"/></g><path d="M52,92 v-8 h16 v8 M60,84 v-5" fill="none" stroke="#e2b04a" stroke-width="3" stroke-linecap="round"/></svg>',
  shortName: 'Noyer le poisson',
  description: 'Noyer le poisson — enquête policière coopérative et connectée, dans un aquarium géant fermé par ses portes étanches. Écoutes téléphoniques, preuves en 3D, relevé bancaire à analyser, test ADN express, réalité augmentée, plan 3D, reconstitution avec les téléphones, aveu en direct.'
};

export const print = {
  briefOrg: 'GRAND AQUARIUM LE NÉRÉE — ACCUEIL', briefRef: 'Lettre de la juge Aubertin — 13/11/2032, 19 h, au dos d’un menu enfant',
  briefContext: 'La chef plongeuse est morte pendant le spectacle, devant deux cents personnes. Les portes étanches sont fermées jusqu’à 23 h : personne ne sort, personne n’entre. Ensuite, tout le monde s’en ira, et le tunnel sera démonté. La juge Édith Aubertin s’est installée à l’accueil : elle répond au 50 00. Elle vous permet d’écouter les téléphones de la maison jusqu’à 23 h. Les postes sont sur la pièce A06.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Josépha Cazenave avant 23 h, quand les portes se rouvriront : qui, avec l’aide de qui, comment, où, quand, pourquoi, et comment on a trompé deux cents témoins.',
  briefSignTitle: 'La juge, en pyjama,', briefSign: 'Édith Aubertin',
  hook: 'Cap-Vermeil, samedi 13 novembre 2032. Deux cents personnes en pyjama vont dormir au fond d’un aquarium géant, dans un tunnel de verre. Derrière la vitre, une plongeuse agite les bras. « C’est dans le texte ! » dit Neptune. On applaudit. Elle lève le pouce. On lève le pouce. Quatre minutes plus tard, elle est morte. Vous étiez là. Vous avez tout vu. Il va falloir, maintenant, regarder.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Josépha Cazenave, <b>avec l’aide de qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 23 h.',
  acts: ['<b>Acte I — « C’est dans le texte ».</b> Constater, fouiller le local des bouteilles, examen du corps en vidéo, première écoute, une photo d’enfant à regarder autrement.', '<b>Acte II — Marée basse.</b> La réalité augmentée, une fouille à la lampe, une bouteille en 3D, l’unique test ADN, l’appel de la juge, une heure écrite par la mer.', '<b>Acte III — Rien à signaler.</b> Le relevé de compte, la dernière écoute, la vieille bouteille en 3D, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 23 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), les <b>écoutes téléphoniques</b> (<b>ECOUTE</b>), les <b>preuves en 3D</b> (<b>OBJET3D</b>), le <b>relevé bancaire</b> (<b>RELEVE</b>), le <b>plan de l’aquarium</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'détails à relever, signe à comprendre, air à compter, photo à retourner, signes à traduire, cachette à trouver, marée à lire, date impossible, écoutes téléphoniques, preuves en 3D, relevé bancaire, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Deux cents personnes peuvent regarder la même chose, et ne rien voir.', 'Demandez-vous toujours où est le haut.', 'Prenez les objets en main : tournez-les, regardez derrière, et de très près.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/taps', 'ECOUTE', 'Écoutes téléphoniques'], ['#/objs', 'OBJET3D', 'Preuves en 3D'], ['#/banks', 'RELEVE', 'Relevé bancaire (acte III)'], ['#/map', 'CARTE', 'Plan de l’aquarium'], ['#/plan3d', 'PLAN3D', 'Plan de l’aquarium en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la journée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
