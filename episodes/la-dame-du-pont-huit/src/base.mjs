// La Dame du pont huit — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'La Dame du pont huit',
  subtitle: 'Une enquête à bord du paquebot L’Amarante',
  tagline: 'En mer, personne ne peut partir.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'AMARANTE-2032-DP',
  truthCode: 'VERVEINE-0040',
  setting: 'Le paquebot de luxe L’Amarante, en pleine mer, la dernière nuit d’une croisière. Trois cents passagers en habit, deux cent dix membres d’équipage, et un gala jusqu’à une heure moins le quart. Au pont huit, cabine 812, vit une vieille dame. Elle n’est pas en croisière : elle habite ici, depuis onze ans. À 23 h 40, un mousse lui apporte sa tisane. Elle dort. Il l’a vue. À 5 h 30, on la trouve morte. L’enquête se joue le dimanche 18 avril 2032, de 6 h à 10 h du matin : à 10 h, le navire sera à quai, la passerelle descendra, et tout le monde s’en ira.',
  playerRole: 'Vous étiez en vacances. C’était un cadeau, et vous aviez même dansé. À 6 h, la commandante a frappé à votre cabine. À bord, il n’y a pas de police : il y a la mer, elle, et vous. Elle vous a donné les clés, quatre heures, et le droit d’écouter les téléphones du navire. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, le navire, les compagnies et les numéros de ce jeu sont fictifs. Les canots, les gouttes et les vitesses sont ceux du jeu : ce n’est ni un manuel de médecine, ni un manuel de marine. Les gens qui font les lits des autres au milieu de l’océan, eux, existent. Apprenez leurs prénoms.',
  secrets: ['cordelia_aveu', 'ludmila_aveu', 'Embruns Conseil', 'tirelire', 'Je sais, mes petits', 'boîte noire', 'cantatrice endormie']
};

export const victim = {
  name: 'Célestine Quéméner', age: 84, born: '14/02/1948',
  role: 'Passagère perpétuelle de la cabine 812. Avant cela, caissière pendant quarante ans dans un grand magasin.',
  portrait: 'Un gilet bleu à grosses poches, des cheveux tout blancs, des lunettes qu’elle cherchait sur son propre nez. Elle connaissait les 210 prénoms de l’équipage, et presque tous leurs anniversaires. Elle tricotait mal, et beaucoup : tout le monde, à bord, possède une écharpe trop courte. Elle ne disait jamais « le bateau ». Elle disait « la maison ».',
  discovery: 'Dimanche 18 avril 2032, à 5 h 30, Nilo Sarmento, 26 ans, garçon de cabine, ouvre la porte de la 812 avec le thé du matin. Célestine Quéméner est dans son lit, la couverture jusqu’au menton. Elle est morte. C’est le cœur. Elle avait pourtant des gouttes, et elle les gardait toujours sur elle. On les a retrouvées dans le chariot de Nilo. Un mousse l’a vue dormir à 23 h 40, dans sa cabine : elle est donc morte ensuite, au pont huit. Et au pont huit, cette nuit-là, il n’y avait que Nilo.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La tisane de 23 h 40', envelope: 'Enveloppe 1',
    summary: 'Une tisane disparue, un tapis de la mauvaise couleur, quarante-deux marches : établir dans quelle cabine le mousse est vraiment entré.',
    intro: 'Dimanche 18 avril, 6 h du matin. Le navire ronronne. Dans les couloirs, il reste des serpentins, et une chaussure de bal toute seule. Au téléphone, une voix calme : « Priscille Boavela, commandante. Je suis désolée pour vos vacances. À 10 h, nous serons à quai : la passerelle descendra, cinq cents personnes partiront dans cinq cents directions, et la police du port emmènera Nilo Sarmento. C’est un garçon qui plie des serviettes en forme de cygne. J’aimerais que vous me disiez si je dois le laisser partir. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller la cabine 812, et prendre en main ce que vous y trouvez, en 3D.', 'Répondre à l’appel vidéo du médecin de bord.', 'Écouter le premier téléphone mis sur écoute, puis trouver la vraie cabine.'],
    gate: 'cabine'
  },
  {
    id: 2, title: 'Acte II — Vingt milles à l’heure', envelope: 'Enveloppe 2',
    summary: 'Désiré est entré dans la 712, un pont trop bas. Reste à savoir qui dormait là, où était Célestine Quéméner, et à quelle heure elle est morte.',
    intro: 'Dimanche, 7 h 15. La 712 est la jumelle de la 812 : même lit, même lampe, même bureau. Elle est vide depuis le départ, et il y a une tasse froide sur le bureau. Le mousse n’a pas menti. Il a bien vu une vieille dame endormie. Ce n’était pas elle. Dehors, devant la fenêtre, un gros canot orange se balance doucement, comme quelqu’un qui sait quelque chose.',
    objectives: ['Revoir la cabine 712 telle qu’elle était à 23 h 40, en réalité augmentée.', 'Trouver le canot de Célestine Quéméner, et le fouiller à la lampe.', 'Prendre en main sa boîte de biscuits, en 3D, sans oublier le couvercle.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.', 'Transformer des milles marins en minutes, pour connaître l’heure de sa mort.'],
    gate: 'loch'
  },
  {
    id: 3, title: 'Acte III — Trois euros', envelope: 'Enveloppe 3',
    summary: 'Un relevé de compte, un micro oublié, une tirelire en bois : comprendre ce que Célestine Quéméner avait compté, et pour qui.',
    intro: 'Dimanche, 8 h 45. À l’horizon, il y a une ligne grise : la terre. À 22 h 50, pendant qu’une cantatrice cherchait son contre-ut, une vieille dame cherchait ses gouttes. Quelqu’un les avait dans la main. La banque a répondu par satellite. Et au réfectoire de l’équipage, pont trois, personne ne veut vous parler d’une certaine tirelire.',
    objectives: ['Analyser le relevé de compte, ligne par ligne.', 'Écouter le dernier appel de la nuit.', 'Examiner la tirelire de l’équipage en 3D, et la retourner.', 'Rejouer la soirée, chacun avec son téléphone.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 10 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan 3D, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, examen en vidéo, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur des cabines', icon: '■', desc: 'Auditions, passagers, carnets et journaux. On se confie à vous, surtout en pleine mer.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes téléphoniques, journaux de machines, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur des cabines', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur des cabines (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des relevés. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des relevés. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur des cabines', desc: 'Auditions, passagers, et une partie des relevés. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur des cabines', desc: 'Auditions, passagers et carnets.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, journaux de machines, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'escalier', name: 'Escalier de service', desc: '21 marches entre deux ponts. Il sent la peinture fraîche et le pain. Pas de caméra.' },
  { id: 'c812', name: 'Cabine 812', desc: 'Pont 8. Un lit, un bureau, onze carnets, et la mer dans la fenêtre. Poste 78 12.' },
  { id: 'c814', name: 'Cabine 814', desc: 'Pont 8. Un baron, un bocal de haricots secs. Poste 78 14.' },
  { id: 'office', name: 'Office du pont 8', desc: 'Du linge, un chariot, des serviettes qui ont l’air d’avoir été des cygnes. Poste 70 07.' },
  { id: 'c712', name: 'Cabine 712', desc: 'Pont 7. La même que la 812, avec un canot devant la fenêtre. Vide depuis le départ.' },
  { id: 'canot', name: 'Promenade et canots', desc: 'Pont 7. Du sel, du vent, et cinq gros canots orange, chacun sous sa bâche.' },
  { id: 'salon', name: 'Grand Salon', desc: 'Pont 5. Une scène, un rideau rouge, trois cents chaises dorées. Ici eut lieu le gala.' },
  { id: 'loge', name: 'Loges', desc: 'Pont 5. Des perruques, des bouquets, du miel. Poste 70 03.' },
  { id: 'bureau', name: 'Bureau de l’hôtel', desc: 'Pont 5. Le bureau de la directrice hôtelière. Des affiches, des rubans. Poste 70 02.' },
  { id: 'cuisine', name: 'Cuisines', desc: 'Pont 5. On y chante. Le chef compte les tasses. Poste 70 06.' },
  { id: 'galerie', name: 'Galerie photo', desc: 'Pont 5. Des milliers de sourires, sous l’œil d’une caméra. Poste 70 08.' },
  { id: 'infirmerie', name: 'Infirmerie', desc: 'Pont 4. Des seaux, des citrons, et la seconde caméra du bord. Poste 70 05.' },
  { id: 'machines', name: 'Salle des machines', desc: 'Pont 3. Il y fait chaud. Une pompe y caquette. Poste 70 04.' },
  { id: 'passerelle', name: 'Passerelle', desc: 'Pont 10. Une grande vitre et beaucoup de silence. Poste 70 01.' }
];

export const travel = [
  ...['salon', 'loge', 'bureau', 'cuisine', 'galerie', 'infirmerie'].map((to) => ({ from: 'escalier', to, km: 0, min: 1, mode: 'à pied' })),
  { from: 'escalier', to: 'c712', km: 0, min: 2, mode: 'à pied, avec un passe' },
  { from: 'escalier', to: 'canot', km: 0, min: 2, mode: 'par la promenade' },
  { from: 'escalier', to: 'machines', km: 0, min: 2, mode: 'à pied' },
  ...['c812', 'c814', 'office'].map((to) => ({ from: 'escalier', to, km: 0, min: 3, mode: 'à pied' })),
  { from: 'escalier', to: 'passerelle', km: 0, min: 5, mode: 'à pied' },
  { from: 'c712', to: 'canot', km: 0, min: 1, mode: 'par la promenade' },
  { from: 'canot', to: 'c812', km: 0, min: 4, mode: 'par l’ascenseur' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'nilo', code: 'S1', name: 'Nilo Sarmento', age: 26, role: 'Garçon de cabine du pont 8', portrait: P('default', 0.6),
    bio: 'Quarante cabines par jour, et un cygne en serviette sur chaque lit. Il frappe toujours deux fois. Il parle portugais aux plantes vertes.',
    motive: 'Les gouttes de Célestine Quéméner étaient dans son chariot. Et on l’a entendu dire : « Elle va tout découvrir. »',
    alibi: 'Dit qu’il a plié des serviettes à l’office du pont 8, toute la soirée, tout seul.',
    secret: 'Il cache sa grand-mère à bord. Amélia, 79 ans, n’avait jamais vu la mer. Elle dort dans sa couchette, il dort par terre. Elle a eu le mal de mer dès le premier soir, et elle trouve cela merveilleux.',
    lie: 'Il affirme qu’il était à l’office du pont 8 pendant tout le gala.',
    lieReason: 'S’il dit où il était, on trouvera sa grand-mère, et on lui fera payer un billet de luxe.',
    exclusion: 'De 22 h 42 à 23 h 08, il est filmé à l’infirmerie, avec un seau et une très vieille dame.',
    exclusionPieces: ['C12'], liePieces: ['A10', 'C12']
  },
  {
    id: 'cordelia', code: 'S2', name: 'Cordélia Mornay', age: 47, role: 'Directrice hôtelière et présentatrice du gala', portrait: P('bob', 0.4),
    bio: 'Elle dirige les cabines, les cuisines et la fête. Elle connaît une blague pour chaque silence. Quand elle entre quelque part, on a envie d’applaudir.',
    motive: 'L’argent du service de l’équipage passe par elle, et par elle seule. Célestine Quéméner devait annoncer « des chiffres », dimanche à 9 h.',
    alibi: 'Dit qu’elle n’a pas quitté le Grand Salon : sur scène, ou derrière le rideau pendant l’air de Ludmila Orsini.',
    secret: 'Embruns Conseil, c’est elle. Depuis deux ans, elle prend 3 € sur les 14 € de chaque passager, chaque nuit : 7 200 € par croisière. Elle les prend à des gens qui, eux, donnent quarante centimes par jour pour garder une vieille dame à bord.',
    lie: 'Elle affirme qu’elle n’a pas quitté le Grand Salon, et que tout l’argent est reversé.',
    lieReason: 'Cacher le vol, et la mort de Célestine Quéméner.',
    exclusion: 'Aucune : son micro était sur la promenade du pont 7, sa robe est tachée d’orange, et un de ses ongles est resté dans le canot.',
    exclusionPieces: [], liePieces: ['A13', 'C10', 'C06']
  },
  {
    id: 'ludmila', code: 'S3', name: 'Ludmila Orsini', age: 58, role: 'Cantatrice, vedette du gala', portrait: P('updo', 0.5),
    bio: 'Elle a chanté devant deux reines et un incendie. Elle voyage avec seize perruques, un pot de miel, et la certitude qu’on ne l’a jamais assez applaudie.',
    motive: 'Pendant une heure, cette nuit, personne ne l’a vue. Et il lui manque une perruque blanche.',
    alibi: 'Dit qu’elle a chanté de 22 h 36 à 23 h 04, puis qu’elle s’est reposé la voix dans sa loge.',
    secret: 'La vieille dame endormie, à 23 h 40, c’était elle. Cordélia Mornay lui avait parlé d’une farce : laisser Célestine sortir voir les étoiles sans qu’on la gronde. Elle a mis la perruque, changé les numéros, et ronflé juste. Elle ne savait pas que Célestine était déjà morte.',
    lie: 'Elle affirme qu’elle était dans sa loge entre 23 h 04 et 0 h 10.',
    lieReason: 'Elle a compris trop tard à quoi avait servi son plus beau rôle.',
    exclusion: 'N’a pas tué : à 22 h 50, elle chante devant trois cents personnes. Elle est la complice.',
    exclusionPieces: ['C13', 'A11'], liePieces: ['B11', 'B10']
  },
  {
    id: 'aymeric', code: 'S4', name: 'Aymeric de Saint-Fiacre', age: 68, role: 'Baron, passager de la 814', portrait: P('default', 0.15, { beard: true }),
    bio: 'Un monocle, une canne, des manières exquises. Il baise la main des dames et celle du chef cuisinier. Il ne commande jamais rien au bar.',
    motive: 'Il doit 47 000 € à la victime, sa voisine, perdus à la belote.',
    alibi: 'Dit qu’il a perdu une fortune au casino, avec beaucoup d’élégance.',
    secret: 'Il n’est pas baron. Il s’appelle Aymé Fiacre, il était facteur, et il a gagné sa croisière avec des mots croisés. Il s’ennuyait tellement chez les riches qu’il est descendu faire la vaisselle. Les dettes de belote se paient en haricots.',
    lie: 'Il affirme qu’il était au casino pendant le gala.',
    lieReason: 'Il a peur qu’on rie de lui, en haut, et qu’on ne veuille plus de lui, en bas.',
    exclusion: 'De 22 h 15 à 0 h 30, il fait la plonge en cuisine, devant six témoins.',
    exclusionPieces: ['C13', 'A07'], liePieces: ['B14', 'A07']
  },
  {
    id: 'emilien', code: 'S5', name: 'Émilien Vallon', age: 31, role: 'Lieutenant de quart', portrait: P('messy', 0.45),
    bio: 'Il conduit cent quatre-vingts mètres de bateau avec deux doigts. Il a le mal de terre : à quai, il s’accroche aux lampadaires.',
    motive: 'Il a menti sur la vitesse du navire, et il a éteint les lumières de la promenade, juste au mauvais moment.',
    alibi: 'Dit qu’il était à la passerelle, et qu’il n’y a rien eu à signaler.',
    secret: 'À 22 h 30, une baleine et son petit nageaient devant le navire. Il a ralenti, éteint les lumières, et il n’a prévenu personne. Il a une photo, très floue. Il la montre à la fin de chaque journée à lui-même.',
    lie: 'Il affirme que le navire a gardé une vitesse constante de vingt nœuds.',
    lieReason: 'Ralentir sans réveiller la commandante, c’est une faute.',
    exclusion: 'Il est resté à la passerelle de 20 h à 4 h, avec un homme de barre.',
    exclusionPieces: ['C13', 'B03'], liePieces: ['B05', 'B12']
  },
  {
    id: 'ursule', code: 'S6', name: 'Ursule Ferreira', age: 55, role: 'Chef mécanicienne', portrait: P('beanie', 0.4),
    bio: 'Elle écoute les moteurs avec un tournevis contre l’oreille. Elle n’a pas vu un coucher de soleil depuis 2024, et elle s’en porte bien.',
    motive: 'Elle cache quelque chose de vivant dans la salle des machines, et Célestine Quéméner y descendait tous les jeudis.',
    alibi: 'Dit qu’elle était dans la salle des machines, et que ce bruit est une pompe.',
    secret: 'La pompe est une poule. Elle s’appelle Turbine. Elle devait finir en bouillon, au départ ; Ursule Ferreira l’a échangée contre une clé de douze. Depuis, le chef trouve un œuf chaque matin devant sa porte, et ne pose pas de questions.',
    lie: 'Elle affirme qu’il n’y a aucun animal dans la salle des machines.',
    lieReason: 'Les animaux sont interdits à bord, et le chef tient encore à son bouillon.',
    exclusion: 'La porte étanche des machines est restée fermée de 22 h 20 à 23 h 40. Elle était derrière.',
    exclusionPieces: ['C13'], liePieces: ['B07', 'B03']
  },
  {
    id: 'gwenaelle', code: 'S7', name: 'Gwenaëlle Quéméner', age: 52, role: 'Nièce de la victime', portrait: P('long', 0.4, { glasses: true }),
    bio: 'Elle prend tout au sérieux, même les menus. Elle a onze ans de cartes postales dans son sac, et elle n’a répondu à aucune.',
    motive: 'Elle voulait ramener sa tante à terre, de force s’il le fallait. Elles se sont disputées devant tout le restaurant.',
    alibi: 'Dit qu’elle dormait dans sa cabine à dix heures et demie, avec un thé.',
    secret: 'Elle a vendu son appartement. Elle voulait demander à sa tante si elle pouvait rester à bord avec elle. Elle n’a pas su le dire. Alors, elle est allée acheter toutes ses photos.',
    lie: 'Elle affirme qu’elle dormait pendant le gala.',
    lieReason: 'Elle a honte d’avoir mis onze ans, et de n’avoir trouvé que des photos.',
    exclusion: 'De 22 h 20 à 23 h 15, elle est filmée à la galerie photo.',
    exclusionPieces: ['B13', 'C13'], liePieces: ['B06', 'B13']
  }
];
export const culprit = 'cordelia';
export const accomplice = 'ludmila';
export const statementNodes = { nilo: 'n1', cordelia: 'c1', ludmila: 'l1', aymeric: 'a1', emilien: 'e1', ursule: 'u1', gwenaelle: 'g1' };

export const timeline = [
  { t: '01/05 10:00', what: 'En 2021, Célestine Quéméner s’installe à bord de L’Amarante, pour toujours.', who: ['gwenaelle'], src: ['C11'] },
  { t: '05/03 09:00', what: 'En 2029, elle n’a plus d’argent. L’équipage paie sa cabine en secret : 40 centimes par jour et par personne.', who: ['nilo', 'cordelia'], src: ['C08', 'C04'] },
  { t: '17/04 21:41', what: 'Célestine Quéméner sort de la 812, et elle éteint la lampe. Elle va dans son bureau : le canot 14.', who: [], src: ['A12', 'B02', 'B08'] },
  { t: '17/04 22:36', what: 'Ludmila Orsini commence son air. Une minute plus tard, Cordélia Mornay quitte le salon.', who: ['ludmila', 'cordelia'], src: ['A11', 'C06'] },
  { t: '17/04 22:40', what: 'Cordélia Mornay entre dans le canot. La promenade est dans le noir : le navire laisse passer une baleine.', who: ['cordelia', 'emilien'], src: ['B04', 'B03', 'C06'] },
  { t: '17/04 22:50', what: 'Célestine Quéméner a une crise. Cordélia Mornay a pris ses gouttes, et elle les garde. La vieille dame cherche dans la trousse de secours. Il n’y en a pas.', who: ['cordelia'], src: ['B04', 'B12', 'B01'] },
  { t: '17/04 23:04', what: 'Cordélia Mornay remonte sur scène. Entre deux portes, elle demande à Ludmila Orsini de jouer une farce.', who: ['cordelia', 'ludmila'], src: ['C06', 'C01'] },
  { t: '17/04 23:22', what: 'Ludmila Orsini entre dans la 712, avec le passe de Cordélia Mornay. Elle accroche le numéro 812 sur la porte.', who: ['ludmila'], src: ['B02', 'A05'] },
  { t: '17/04 23:40', what: 'Le mousse Désiré pose la tisane dans la 712. Il croit être au pont 8. Il voit une vieille dame dormir.', who: ['ludmila'], src: ['A14', 'B10'] },
  { t: '18/04 00:48', what: 'Le gala est fini. Cordélia Mornay va chercher le corps dans le canot, avec un fauteuil roulant.', who: ['cordelia'], src: ['B04', 'C13'] },
  { t: '18/04 00:55', what: 'Elle ouvre la 812, couche Célestine Quéméner, allume la couverture chauffante, et cache les gouttes dans le chariot de Nilo Sarmento.', who: ['cordelia'], src: ['B02', 'A12', 'B14'] },
  { t: '18/04 01:05', what: 'Elle s’assoit à la table de la commandante, un peu essoufflée.', who: ['cordelia'], src: ['C13'] },
  { t: '18/04 05:30', what: 'Nilo Sarmento apporte le thé du matin.', who: ['nilo'], src: ['A01', 'B02'] }
];

export const ui = {
  storage: 'dp', brand: ['La Dame', 'du pont huit'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Célestine Quéméner, qui l’a aidé, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 10 h, quand le navire sera à quai.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#12304a" stroke="#d9b45c" stroke-width="4"/><path d="M38,40 h46 v12 h8 l-4,10 H30 Z" fill="#f4efe2"/><path d="M50,40 v-14 h10 v14 M68,40 v-14 h10 v14" fill="#c8402f"/><path d="M18,62 H102 L90,84 H32 Z" fill="#f4efe2" stroke="#d9b45c" stroke-width="2"/><g fill="#d9b45c"><circle cx="40" cy="71" r="3.4"/><circle cx="54" cy="71" r="3.4"/><circle cx="68" cy="71" r="3.4"/><circle cx="82" cy="71" r="3.4"/></g><path d="M12,92 q12,-9 24,0 t24,0 t24,0 t24,0" fill="none" stroke="#7fc4d8" stroke-width="5" stroke-linecap="round"/><path d="M42,47 h6 M54,47 h6 M66,47 h6" stroke="#e8842c" stroke-width="5" stroke-linecap="round"/></svg>',
  shortName: 'La Dame du pont huit',
  description: 'La Dame du pont huit — enquête policière coopérative et connectée, sur un paquebot de luxe en pleine mer. Écoutes téléphoniques, preuves en 3D, relevé bancaire à analyser, test ADN express, réalité augmentée, plan 3D, reconstitution avec les téléphones, aveu en direct.'
};

export const print = {
  briefOrg: 'PAQUEBOT L’AMARANTE — PASSERELLE', briefRef: 'Lettre de la commandante — 18/04/2032, 6 h',
  briefContext: 'Une passagère est morte au pont 8. Le navire est à quai à 10 h : après, les passagers s’en vont, et les cabines sont nettoyées. La commandante Priscille Boavela répond au 70 00, à toute heure. En mer, elle est la seule autorité : elle vous permet d’écouter les téléphones du bord depuis 6 h. Les postes sont sur la pièce A06.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Célestine Quéméner avant 10 h, quand la passerelle descendra : qui, avec l’aide de qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La commandante,', briefSign: 'Priscille Boavela',
  hook: 'En mer, nuit du 17 au 18 avril 2032. Un paquebot blanc, trois cents passagers en habit, un orchestre. Au pont huit vit une vieille dame qui connaît les prénoms de tout l’équipage. À 23 h 40, on lui apporte sa tisane : elle dort. Au matin, elle est morte, et ses gouttes sont dans le chariot d’un garçon de cabine. Tout est simple. Trop. Et la dame du pont huit savait très, très bien compter.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Célestine Quéméner, <b>avec l’aide de qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 10 h.',
  acts: ['<b>Acte I — La tisane de 23 h 40.</b> Constater, fouiller la cabine 812, examen du corps en vidéo, première écoute, compter des marches.', '<b>Acte II — Vingt milles à l’heure.</b> La réalité augmentée, une fouille à la lampe, une boîte de biscuits en 3D, l’unique test ADN, l’appel de la commandante, des milles à changer en minutes.', '<b>Acte III — Trois euros.</b> Le relevé de compte, la dernière écoute, la tirelire en 3D, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 10 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), les <b>écoutes téléphoniques</b> (<b>ECOUTE</b>), les <b>preuves en 3D</b> (<b>OBJET3D</b>), le <b>relevé bancaire</b> (<b>RELEVE</b>), le <b>plan du navire</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'détails à relever, fenêtre à reconnaître, marches à compter, rôle à attribuer, cachette à trouver, milles à changer en minutes, objet à retourner en 3D, relevé bancaire, écoutes téléphoniques, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Un témoin peut être parfaitement sincère, et se tromper quand même.', 'Prenez les objets en main : tournez-les, regardez dessous et derrière.', 'Un relevé de compte se lit deux fois : d’abord les montants, ensuite les dates.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/taps', 'ECOUTE', 'Écoutes téléphoniques'], ['#/objs', 'OBJET3D', 'Preuves en 3D'], ['#/banks', 'RELEVE', 'Relevé bancaire (acte III)'], ['#/map', 'CARTE', 'Plan du navire'], ['#/plan3d', 'PLAN3D', 'Plan du navire en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
