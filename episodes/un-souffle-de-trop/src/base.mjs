// Un souffle de trop — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Un souffle de trop',
  subtitle: 'Une enquête à la base du lac des Songes',
  tagline: 'Ici, on compte l’air. Et le compte n’est pas bon.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'TORTUE-2042-US',
  truthCode: 'MARGUERITE-1998',
  setting: 'La Tortue est une petite base posée au bord du lac des Songes, sur la Lune. Vue du ciel, elle a une carapace, une tête et une queue : d’où son nom. Huit personnes y vivent, plus l’équipage du Lièvre, son véhicule. En janvier 2042, c’est la nuit, et une nuit de Lune dure quatorze jours. Samedi, un réservoir d’oxygène s’est vidé dans l’espace. Mardi soir, on a trouvé une habitante morte dans le sas. La relève n’arrivera pas avant dix jours. L’enquête se joue le mercredi 22 janvier 2042, de 14 h à 18 h, heure de la base : à 18 h, on éteint tout, et on s’enferme dans le refuge jusqu’au lever du soleil, quatre jours plus tard.',
  playerRole: 'Vous êtes l’équipage du Lièvre. Au moment des faits, vous étiez à soixante kilomètres de la base, partis chercher des bouteilles d’oxygène. Vous êtes donc les seuls que personne ne peut soupçonner. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, la base, le centre et les numéros de ce jeu sont fictifs. Le lac des Songes, lui, existe : c’est une plaine sombre, sur la face visible de la Lune. La durée de la nuit, le silence du vide et la vitesse de la lumière sont réels ; les appareils de la base et les durées de trajet sont ceux du jeu.',
  secrets: ['ulysse_aveu', 'apolline_aveu', 'BONJOUR PETIT', 'chambre d’amis', 'La Cigogne', 'la Cigogne', 'Nous n’avons pas de Céleste', 'débranché']
};

export const victim = {
  name: 'Iris Belair', age: 62, born: '14/03/1979',
  role: 'Gardienne de l’air de la Tortue. Elle pesait ce que chacun respire, chronométrait les silences et tricotait pour tout le monde.',
  portrait: 'Des pantoufles jaunes, un chronomètre autour du cou, une pelote dans chaque poche. Tous les matins, elle pesait les filtres et annonçait le total à voix haute, comme on donne la météo. Quand on lui demandait pourquoi elle recommençait chaque jour, elle répondait : « On compte tout le monde. »',
  discovery: 'Mardi 21 janvier 2042, à 23 h 10, l’opérateur du sas, Milan Novak, 28 ans, vide l’air du sas. Il le croit vide. À 23 h 20, on ouvre. Iris Belair est assise par terre, dans son scaphandre, morte. Milan jure qu’il a obéi à un ordre de la Terre. Le journal radio dit que la Terre n’a pas appelé. Mercredi à midi, l’équipage a voté : à 18 h, quand la porte du refuge se fermera, Milan Novak restera de l’autre côté. Vous rentrez à 13 h 40, avec les bouteilles. Personne ne vous regarde dans les yeux.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Un cri dans le vide', envelope: 'Enveloppe 1',
    summary: 'Un scaphandre bien fermé, un sas sans air, et un cri que quelqu’un jure avoir entendu : établir à quelle heure Iris Belair a cessé de respirer.',
    intro: 'Mercredi 22 janvier, 14 h. Dehors, il fait moins cent soixante-dix. La Terre est pleine, et elle éclaire la plaine comme un lampadaire. Dans la base, on parle tout bas et on respire le moins possible. Une voix vous appelle de très loin. C’est Céleste, du centre Clairvoix : « Vous étiez à soixante kilomètres. Vous êtes les seuls à qui je peux confier ça. Trouvez ce qui s’est passé avant 18 h. S’il vous plaît. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller le bureau d’Iris Belair, de très près.', 'Répondre à l’appel vidéo du docteur et choisir quoi examiner.', 'Calculer à quelle heure Iris Belair a cessé de respirer.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Quelqu’un respire en trop', envelope: 'Enveloppe 2',
    summary: 'À 22 h 44, Iris Belair ne respirait plus. Le sas, lui, ne s’est vidé que vingt-six minutes plus tard. Reste à trouver où elle était, et qui respirait près d’elle.',
    intro: 'Mercredi, 15 h 15. À 22 h 44, le sas était encore plein d’air, et Iris Belair était déjà morte. Milan Novak n’a tué personne. Mais quelqu’un l’a laissé le croire. Ici, chaque pièce a son filtre, et chaque filtre a une mémoire. Céleste va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver dans quelle pièce Iris Belair est morte.', 'Revoir la serre telle qu’elle était à 22 h 50, en réalité augmentée.', 'Fouiller la réserve à la lampe, sortir cinq minutes sur la Lune, et lancer l’unique test ADN.', 'Répondre à l’appel de Céleste : vos réponses ont des conséquences.'],
    gate: 'voix'
  },
  {
    id: 3, title: 'Acte III — Deux secondes et six dixièmes', envelope: 'Enveloppe 3',
    summary: 'Un message que personne n’a lu, une petite couverture jaune et une photo de la Terre : comprendre ce qu’on cachait à la base depuis samedi, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Mercredi, 16 h 45. Wanda Zielinski a rebranché la grande antenne. Vous appelez la Terre, la vraie. « Vous nous entendez ? » Et vous attendez. Deux secondes et six dixièmes. C’est long. C’est le plus beau silence de votre vie. Puis une voix d’homme, toute cassée : « La Tortue ? Oh, la Tortue ! Ici Rémi Ansart. On vous appelle depuis samedi ! »',
    objectives: ['Écouter le dernier vrai message de la Terre.', 'Trouver qui parlait à la place de Céleste.', 'Rejouer la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Pilote', icon: '▲', desc: 'Lieux, plan 3D, fouilles. Vous lancez les sorties sur la Lune.' },
  { id: 'scientifique', name: 'Scientifique', icon: '●', desc: 'Corps, examen en vidéo, analyses, test ADN. Vous seul entrez à l’infirmerie.' },
  { id: 'interrogatoire', name: 'Confident', icon: '■', desc: 'Auditions, témoins et carnets. On vous parle facilement.' },
  { id: 'archives', name: 'Navigateur', icon: '◆', desc: 'Filtres, journaux, radio, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Pilote et Confident', desc: 'Pièces marquées A. Rôles : Pilote (▲) et Confident (■).' }, { id: 'B', name: 'Enquêteur B — Scientifique et Navigateur', desc: 'Pièces marquées B. Rôles : Scientifique (●) et Navigateur (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Pilote et Navigateur', desc: 'Lieux, fouilles, et une partie des relevés. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Scientifique', desc: 'Corps, analyses, et une partie des relevés. Rôle ●.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins, et une partie des relevés. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Pilote', desc: 'Lieux, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Scientifique', desc: 'Corps, examen vidéo, analyses, test ADN.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins et carnets.' }, { id: 'archives', name: 'Navigateur', desc: 'Filtres, journaux, radio, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'carre', name: 'Carré', desc: 'Le cœur de la base : une grande table, une bibliothèque, une verrière. On le traverse pour aller presque partout. Le refuge est juste dessous. Poste 20 01.' },
  { id: 'coupole', name: 'Coupole', desc: 'La tête de la Tortue. Un fauteuil, une vitre ronde, et la Terre.' },
  { id: 'commande', name: 'Poste de commande', desc: 'Le bureau du commandant. L’interphone du sas arrive ici. Poste 20 02.' },
  { id: 'radio', name: 'Cabine radio', desc: 'Un micro, un fauteuil, une porte très épaisse. Poste 20 03.' },
  { id: 'infirmerie', name: 'Infirmerie', desc: 'Deux lits, une armoire fermée, un damier. Poste 20 04.' },
  { id: 'cabines', name: 'Cabines', desc: 'Huit couchettes, huit rideaux, et beaucoup de dessins d’enfants dans la troisième.' },
  { id: 'serre', name: 'Serre', desc: 'Des tomates, des marguerites, une ruche. Il y fait bon. Une vitre donne sur le couloir technique. Poste 20 07.' },
  { id: 'reserve', name: 'Réserve', desc: 'Des sacs, des seaux, des pommes de terre. Il y fait noir.' },
  { id: 'couloir', name: 'Couloir technique', desc: 'Un passage étroit derrière les pièces, avec les tuyaux, les pompes et le panneau rouge. On n’y entre qu’avec une clé. Poste 20 08.' },
  { id: 'vestiaire', name: 'Vestiaire du sas', desc: 'Les scaphandres, les commandes du sas, un hublot. Poste 20 05.' },
  { id: 'atelier', name: 'Atelier', desc: 'Une presse, mille tiroirs, un café qui a déjà débouché un évier. Poste 20 06.' },
  { id: 'sas', name: 'Sas', desc: 'La queue de la Tortue. Deux portes intérieures, et la grande porte, qui donne sur la Lune.' },
  { id: 'antenne', name: 'Dehors, la grande antenne', desc: 'À trois cents mètres de la base. Rien ne bouge, rien ne fait de bruit.' }
];

export const travel = [
  { from: 'carre', to: 'coupole', km: 0, min: 2, mode: 'à pied' },
  { from: 'carre', to: 'commande', km: 0, min: 1, mode: 'à pied' },
  { from: 'carre', to: 'radio', km: 0, min: 1, mode: 'à pied' },
  { from: 'carre', to: 'infirmerie', km: 0, min: 1, mode: 'à pied' },
  { from: 'carre', to: 'cabines', km: 0, min: 1, mode: 'à pied' },
  { from: 'carre', to: 'serre', km: 0, min: 2, mode: 'à pied' },
  { from: 'carre', to: 'vestiaire', km: 0, min: 2, mode: 'à pied' },
  { from: 'carre', to: 'reserve', km: 0, min: 2, mode: 'à pied' },
  { from: 'vestiaire', to: 'atelier', km: 0, min: 1, mode: 'à pied' },
  { from: 'vestiaire', to: 'sas', km: 0, min: 1, mode: 'à pied' },
  { from: 'serre', to: 'couloir', km: 0, min: 1, mode: 'avec une clé' },
  { from: 'couloir', to: 'sas', km: 0, min: 1, mode: 'par la porte de service, avec une clé' },
  { from: 'couloir', to: 'reserve', km: 0, min: 1, mode: 'avec une clé' },
  { from: 'couloir', to: 'atelier', km: 0, min: 2, mode: 'avec une clé' },
  { from: 'couloir', to: 'commande', km: 0, min: 3, mode: 'par la galerie des câbles, avec une clé' },
  { from: 'sas', to: 'antenne', km: 0, min: 6, mode: 'dehors, en scaphandre' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'milan', code: 'S1', name: 'Milan Novak', age: 28, role: 'Opérateur du sas', portrait: P('messy', 0.5),
    bio: 'Il ouvre et ferme la porte de la base. « Je suis portier, dit-il. À trois cent quatre-vingt mille kilomètres de chez moi, mais portier. » Il rougit vite, et il a toujours quelque chose dans les poches.',
    motive: 'C’est lui qui a vidé le sas. L’ordre qu’il dit avoir reçu n’apparaît nulle part.',
    alibi: 'Dit qu’il n’a pas quitté le vestiaire du sas de la soirée, et qu’il a obéi à la Terre.',
    secret: 'À l’automne, Apolline et lui se sont aimés trois semaines. Puis elle n’a plus voulu le voir, sans lui dire pourquoi. Depuis, chaque soir, il coupe une marguerite dans la serre et la pose devant la porte de la radio. Il ne sait pas qu’elle attend un enfant de lui.',
    lie: 'Il affirme qu’il n’est pas allé dans la serre mardi.',
    lieReason: 'Il y a volé une marguerite, et il ne veut pas dire pour qui.',
    exclusion: 'Toutes les dix minutes, son empreinte le place au vestiaire : 22 h 40, 22 h 50, 23 h, 23 h 10. Il n’a ni la clé du couloir technique, ni la clé rouge.',
    exclusionPieces: ['A09', 'A06', 'B02'], liePieces: ['A10', 'B06']
  },
  {
    id: 'wanda', code: 'S2', name: 'Wanda Zielinski', age: 55, role: 'Mécanicienne', portrait: P('beanie', 0.4),
    bio: 'Elle répare tout, même ce qui marche. Elle parle aux machines comme à des cousines, et aux gens comme à des machines. Depuis samedi, elle ne finit plus ses phrases.',
    motive: 'Elle a la clé rouge et celle du couloir technique. Et Iris lui avait posé des questions sur le réservoir n° 2.',
    alibi: 'Dit qu’elle travaillait seule à l’atelier.',
    secret: 'Jeudi, elle a changé un joint du réservoir n° 2. Samedi, il s’est vidé. Elle est sûre d’avoir condamné tout le monde. Elle a aussi vu le réservoir n° 1 se remplir tout seul, mardi à 22 h 44, et elle n’a rien dit : elle a cru à une deuxième erreur.',
    lie: 'Elle affirme qu’elle n’a pas touché au réservoir n° 2, et que le n° 1 n’a pas bougé mardi soir.',
    lieReason: 'Elle croit que la fuite est sa faute.',
    exclusion: 'De 22:31 à 23:05, elle fabrique 68 pièces à la presse, une toutes les 30 secondes, les deux mains sur les boutons.',
    exclusionPieces: ['C13', 'C02'], liePieces: ['B05']
  },
  {
    id: 'selma', code: 'S3', name: 'Selma Khoury', age: 47, role: 'Médecin de la base', portrait: P('updo', 0.6, { glasses: true }),
    bio: 'Elle soigne huit personnes et garde huit secrets. Elle répond « secret médical » même quand on lui demande l’heure. Aux dames, elle ne perd jamais. Sauf exprès.',
    motive: 'Dimanche, elle s’est disputée avec Iris, qui savait quelque chose sur l’une de ses patientes.',
    alibi: 'Dit qu’elle était seule à l’infirmerie.',
    secret: 'Elle n’était pas seule. Gustave ne dort plus depuis la mort de sa femme, au printemps. Chaque nuit, elle lui prescrit une partie de dames. Elle sait aussi qu’à la base, quelqu’un respire pour deux.',
    lie: 'Elle affirme qu’elle était seule, et que personne n’est malade.',
    lieReason: 'Le secret médical. Elle le garde même en dormant.',
    exclusion: 'De 22 h 25 à 23 h 14, elle joue aux dames avec un patient. Le filtre de l’infirmerie compte bien deux personnes. Elle n’a pas la clé du couloir technique.',
    exclusionPieces: ['B04', 'C02', 'A06'], liePieces: ['A02', 'B04']
  },
  {
    id: 'gustave', code: 'S4', name: 'Gustave Pommier', age: 63, role: 'Jardinier et apiculteur', portrait: P('bald', 0.2, { beard: true }),
    bio: 'Il fait pousser des tomates sur la Lune, et il leur demande pardon quand il les cueille. Il parle aussi à ses abeilles. Et, d’après Kofi, à un sac de pommes de terre.',
    motive: 'Il cache quelque chose dans la réserve. Iris l’avait découvert.',
    alibi: 'Dit qu’il dormait dans sa cabine.',
    secret: 'Il est arrivé sur la Lune avec un œuf dans une chaussette. L’œuf a éclos. La poule s’appelle Gagarine, et elle vit dans la réserve depuis juillet. Et il ne dormait pas : il ne dort plus. Il jouait aux dames à l’infirmerie.',
    lie: 'Il affirme qu’il dormait, et qu’il n’y a que des pommes de terre dans la réserve.',
    lieReason: 'Il a peur pour sa poule : quand l’air manque, on commence toujours par les poules.',
    exclusion: 'De 22 h 25 à 23 h 14, il joue aux dames à l’infirmerie. Il a la clé du couloir technique, mais pas la clé rouge.',
    exclusionPieces: ['B04', 'C02', 'A06'], liePieces: ['B06']
  },
  {
    id: 'ulysse', code: 'S5', name: 'Ulysse Santerre', age: 58, role: 'Commandant de la base', portrait: P('default', 0.25, { beard: true }),
    bio: 'Une voix calme, une chemise repassée, un mot pour chacun. Il commande la Tortue depuis le premier jour. Il n’est pas rentré sur Terre depuis quatorze ans. « Je n’ai pas eu le temps », dit-il.',
    motive: 'Samedi, la Terre a donné l’ordre de rentrer. S’il obéissait avant le jour 1000, la base fermait pour toujours. Il a débranché l’antenne et caché le message. Iris l’avait compris.',
    alibi: 'Dit qu’il regardait la Terre depuis la coupole, de 22 h 30 à 23 h 05, photo à l’appui.',
    secret: 'Iris lui donne rendez-vous dans la serre, à 22 h 30 : elle veut qu’il dise la vérité. Il reste dix minutes derrière la vitre du couloir technique. Puis il tourne la clé rouge. La serre se vide de son air. À 22 h 44, Iris ne respire plus. Il l’habille d’un scaphandre, la porte dans le sas, et fait donner à Milan l’ordre de le vider.',
    lie: 'Il affirme qu’il était dans la coupole, qu’il a entendu un cri à 23 h 11, et qu’une pierre a cassé l’antenne.',
    lieReason: 'Cacher l’ordre de retour, l’antenne, et les dix minutes derrière la vitre.',
    exclusion: 'Aucune : il a la clé rouge et celle du couloir technique, personne ne respirait dans la coupole, et sa photo a été prise dix heures plus tôt.',
    exclusionPieces: [], liePieces: ['A13', 'B10', 'C10']
  },
  {
    id: 'apolline', code: 'S6', name: 'Apolline Marelle', age: 34, role: 'Opératrice radio', portrait: P('long', 0.45),
    bio: 'La voix de Radio-Tortue. Chaque soir, elle lit un chapitre de Jules Verne, et toute la base fait semblant de ne pas attendre la suite. Depuis l’automne, elle porte des pulls très larges.',
    motive: 'Elle était seule à la radio à 23 h 06. Elle est la seule à pouvoir dire si la Terre a appelé.',
    alibi: 'Dit qu’elle lisait en direct, puis qu’elle rangeait. Et que personne n’a appelé.',
    secret: 'Céleste, c’est elle. Samedi, Ulysse lui a dit que la liaison avec la Terre était morte, et que la peur « respire deux fois plus vite ». Il lui a demandé de jouer la Terre, le temps que le soleil se lève. Mardi à 23 h 05, il lui a demandé de faire vider le sas. Elle ignorait tout du reste. Depuis, elle croit qu’elle a tué Iris. Elle attend un enfant.',
    lie: 'Elle affirme que personne n’a appelé à 23 h 06.',
    lieReason: 'Dire la vérité, ce serait dire à tous que la Terre ne répond plus.',
    exclusion: 'N’a pas tué : de 22 h 35 à 22 h 55, elle lit en direct, et elle répond à votre message à 22 h 47. Elle est la complice, sans l’avoir su.',
    exclusionPieces: ['B07', 'C02', 'A06'], liePieces: ['B07', 'A07']
  },
  {
    id: 'kofi', code: 'S7', name: 'Kofi Mensah', age: 41, role: 'Géologue', portrait: P('default', 0.75, { glasses: true }),
    bio: 'Il ramasse des cailloux et leur donne des prénoms. Il a deux filles, onze et huit ans, et leurs dessins partout. Depuis hier, il regarde beaucoup le ciel, et il change de sujet quand on lui demande pourquoi.',
    motive: 'Il voulait une part d’air de plus, « au cas où ». Iris avait dit non : la même pour tout le monde.',
    alibi: 'Dit qu’il dormait dans sa cabine.',
    secret: 'Il se filmait, au carré, pour ses filles. Il a peur de ne pas rentrer. Et depuis mardi soir, toutes les deux heures, il voit une étoile clignoter. Or, sur la Lune, les étoiles ne clignotent pas. Il croit qu’il perd la tête.',
    lie: 'Il affirme qu’il dormait, et qu’il n’a rien vu.',
    lieReason: 'Un géologue qui a des visions ne sort plus. Et un père ne veut pas qu’on voie sa vidéo.',
    exclusion: 'De 22:36 à 23:06, il se filme au carré, sans coupure. Il n’a pas la clé du couloir technique.',
    exclusionPieces: ['C12', 'C02', 'A06'], liePieces: ['B11']
  }
];
export const culprit = 'ulysse';
export const accomplice = 'apolline';
export const statementNodes = { milan: 'm1', wanda: 'w1', selma: 's1', gustave: 'g1', ulysse: 'u1', apolline: 'a1', kofi: 'k1' };

export const timeline = [
  { t: '18/01 11:30', what: 'Une poussière de l’espace perce le réservoir n° 2. La Terre est prévenue.', who: ['wanda'], src: ['A11', 'B12'] },
  { t: '18/01 18:02', what: 'La Terre ordonne le retour et envoie un vaisseau, la Cigogne. Ulysse Santerre est seul à la radio. Il ne dit rien à personne.', who: ['ulysse'], src: ['C01', 'C13'] },
  { t: '18/01 18:20', what: 'Il débranche la grande antenne et retire le fusible de la balise.', who: ['ulysse'], src: ['C07', 'C05'] },
  { t: '18/01 20:00', what: 'Première apparition de « Céleste » : Apolline Marelle, à la demande d’Ulysse, joue la voix de la Terre.', who: ['apolline', 'ulysse'], src: ['B12', 'C13'] },
  { t: '20/01 23:59', what: 'Fin du millième jour. D’après la convention, on ne peut plus fermer la base.', who: ['ulysse'], src: ['A11', 'C03'] },
  { t: '21/01 19:05', what: 'La Cigogne passe au-dessus de la base. Sans balise, elle ne peut pas se poser. Elle repassera toutes les deux heures.', who: ['kofi'], src: ['C01', 'C11'] },
  { t: '21/01 22:30', what: 'Iris Belair attend Ulysse dans la serre, avec une thermos et deux tasses.', who: ['ulysse'], src: ['C05', 'B09', 'C09'] },
  { t: '21/01 22:34', what: 'Ulysse arrive par le couloir technique. Il reste dix minutes derrière la vitre.', who: ['ulysse'], src: ['B02'] },
  { t: '21/01 22:44', what: 'Il a tourné la clé rouge : la serre s’est vidée en une minute. Iris a fermé la ruche. Elle ne respire plus.', who: ['ulysse'], src: ['A12', 'B01', 'B02', 'B08', 'B13'] },
  { t: '21/01 22:54', what: 'Il remet l’air et entre. Une abeille le pique à la main droite.', who: ['ulysse'], src: ['B13', 'B04'] },
  { t: '21/01 22:57', what: 'Dans le sas, il dévisse la lampe, puis enfile à Iris son scaphandre.', who: ['ulysse'], src: ['A09', 'A05', 'A03', 'B02'] },
  { t: '21/01 23:05', what: 'Du couloir technique, il téléphone à Apolline : « Le sas est vide. Fais récupérer son air. »', who: ['ulysse', 'apolline'], src: ['C13'] },
  { t: '21/01 23:06', what: '« Céleste » donne l’ordre à Milan Novak, qui vide le sas à 23 h 10.', who: ['apolline', 'milan'], src: ['B03', 'A09'] },
  { t: '21/01 23:14', what: 'Ulysse donne l’alerte. Il dit avoir entendu un cri.', who: ['ulysse'], src: ['A01', 'A13'] },
  { t: '22/01 12:00', what: 'Vote au carré : quatre voix contre deux. Milan n’entrera pas dans le refuge.', who: ['milan'], src: ['A01'] }
];

export const ui = {
  storage: 'us', brand: ['Un souffle', 'de\u00a0trop'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Iris Belair, qui l’a aidé, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, quand la porte du refuge se ferme.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#8fc7ff" stroke-width="4"/><g fill="#e6eef8"><ellipse cx="33" cy="52" rx="9" ry="7" transform="rotate(35 33 52)"/><ellipse cx="33" cy="82" rx="9" ry="7" transform="rotate(-35 33 82)"/><ellipse cx="77" cy="52" rx="9" ry="7" transform="rotate(-35 77 52)"/><ellipse cx="77" cy="82" rx="9" ry="7" transform="rotate(35 77 82)"/><circle cx="24" cy="67" r="8"/><path d="M80,64 L98,67 L80,70 Z"/></g><ellipse cx="55" cy="67" rx="27" ry="22" fill="#16203f" stroke="#e6eef8" stroke-width="4"/><path d="M55,52 L66,59 V75 L55,82 L44,75 V59 Z M55,52 V45 M66,59 L74,54 M66,75 L74,80 M55,82 V89 M44,75 L36,80 M44,59 L36,54" fill="none" stroke="#ffd24a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="86" cy="30" r="13" fill="#3d86c6"/><path d="M78,26 q6,-7 11,-3 q-2,7 -8,7 z M88,34 q6,-3 9,-1 q-2,7 -7,8 z" fill="#8ed0a0"/></svg>',
  shortName: 'Un souffle de trop',
  description: 'Un souffle de trop — enquête policière coopérative et connectée, dans une base lunaire où l’air est compté. Test ADN express, réalité augmentée, plan 3D, appel de la Terre, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'CENTRE CLAIRVOIX — BASE DU LAC DES SONGES', briefRef: 'Ordre de mission — 22/01/2042, 13 h 45',
  briefContext: 'La convention de la base est claire : en cas de mort suspecte, l’enquête revient à ceux qui étaient dehors. Clairvoix répond au 38 44, comme les 384 400 km qui vous séparent de la Terre. Les postes intérieurs sont sur la pièce A06.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Iris Belair avant 18 h, quand la porte du refuge se ferme : qui, avec l’aide de qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'Pour le centre Clairvoix,', briefSign: 'Céleste',
  hook: 'Lac des Songes, sur la Lune, 22 janvier 2042. Huit habitants, une nuit de quatorze jours, un réservoir vide. Mardi soir, la gardienne de l’air est morte dans un sas. Le portier dit que la Terre lui a donné un ordre. La Terre dit que non. Un cri a été entendu, là où il n’y avait pas d’air pour crier. Personne ne peut sortir, personne ne viendra. À 18 h, la porte du refuge se ferme. Et quelqu’un, à la base, respire en trop.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Iris Belair, <b>avec l’aide de qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — Un cri dans le vide.</b> Constater, fouiller le bureau de la victime, examen du corps en vidéo, dater le dernier souffle.', '<b>Acte II — Quelqu’un respire en trop.</b> Les filtres, la réalité augmentée, la fouille à la lampe, la sortie sur la Lune, l’unique test ADN, l’appel de Céleste.', '<b>Acte III — Deux secondes et six dixièmes.</b> Le vrai message, la couverture, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de bord</b> (<b>TEL</b>), le <b>plan de la base</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'détails à relever, son impossible, poids sur la Lune, heure à calculer, filtres à comparer, message tricoté, photo truquée, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Sur la Lune, tout pèse six fois moins. Sauf les preuves.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de bord'], ['#/map', 'CARTE', 'Plan de la base'], ['#/plan3d', 'PLAN3D', 'Plan de la base en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
