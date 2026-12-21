// Neige noire — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Neige noire',
  subtitle: 'Une enquête à l’Hôtel du Grand Védrel',
  tagline: 'La tempête a coupé la route. La lumière, quelqu’un l’a coupée à la main.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'VEDREL-2027-NN',
  truthCode: 'MARQUISE-1898',
  setting: 'L’Hôtel du Grand Védrel, vieil hôtel de montagne à 1 850 m, au-dessus du village fictif de Pralcroix, dans les Alpes. Une tempête de neige a fermé l’unique route le samedi 13 février 2027 à 15 h : clients et personnel sont bloqués sur place. Le crime a lieu dans la nuit du samedi 13 au dimanche 14 février. L’enquête se joue le dimanche 14, de 14 h à 18 h, heure où la route rouvre et où chacun pourra redescendre dans la vallée.',
  playerRole: 'Vous êtes la brigade de recherches de Bourg-Vallin, montée au Grand Védrel le dimanche 14 février 2027 à 13 h 30 à bord de la dameuse de la station, la seule machine capable de passer. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, hôtels, entreprises et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction.',
  secrets: ['claire_aveu', 'bruno_aveu', 'Vas-y, maintenant', 'Société Financière du Léman', 'hospitalisée du 12 au 19 novembre']
};

export const victim = {
  name: 'Philippe Garcin', age: 58, born: '11/04/1968',
  role: 'Promoteur immobilier, gérant de Garcin Montagne Promotion. Il achetait l’Hôtel du Grand Védrel pour le transformer en résidences de luxe.',
  portrait: 'Doudoune hors de prix, sourire de vendeur, carnet de chèques toujours à portée de main. Bon skieur, mauvais perdant. Il ne signait jamais rien sans l’avoir lu trois fois.',
  discovery: 'Le samedi 13 février 2027, à 23 h 38, Julien Ancel, guide de haute montagne, descend au local à skis chercher les détecteurs d’avalanche mis en charge. Il trouve Philippe Garcin sans vie au pied de l’établi de fartage, la vieille sonnaille de bronze de l’hôtel à côté de lui. Sept minutes plus tôt, le veilleur a trouvé le coffre de la direction ouvert, 3 000 € envolés. Une cliente médecin situe le décès « entre 23 h 10 et 23 h 30 ». Le saisonnier Lucas Morand, dont un gant traînait près du coffre, est consigné dans sa chambre.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La coupure', envelope: 'Enveloppe 1',
    summary: 'Tout le monde croit à un vol qui a mal tourné à 23 h 20. Mais un message vocal s’est arrêté net, et une passe de service a ouvert le local à skis en pleine coupure de courant.',
    intro: 'Dimanche 14 février, 14 h. La dameuse vous a déposés devant l’hôtel, dans un mètre de neige fraîche. Le saisonnier Lucas Morand est consigné dans sa chambre : son gant était près du coffre. La commandante veut un rapport avant 18 h, heure où la route rouvre et où tout ce petit monde redescendra.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir le local à skis en réalité augmentée, tel qu’il était la nuit du crime.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle de la mort.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Le groupe électrogène', envelope: 'Enveloppe 2',
    summary: 'Philippe Garcin est mort à 22 h 51, pendant la coupure. La co-gérante a un alibi parfait… à partir de 23 h 02. Et le groupe électrogène, ce soir-là, n’a pas démarré tout seul.',
    intro: 'Dimanche, 15 h. L’automate du groupe électrogène a livré son journal ; le gestionnaire du réseau a répondu. La commandante Lacaze va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Comprendre pourquoi l’hôtel est resté onze minutes dans le noir.', 'Tourner l’hôtel en 3D : qui pouvait descendre au sous-sol sans être vu de la réception ?', 'Fouiller à la lampe l’escalier de service, et lancer l’unique test ADN.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'panne'
  },
  {
    id: 3, title: 'Acte III — Neige noire', envelope: 'Enveloppe 3',
    summary: 'La banque, l’hôpital, le standard interne : identifier qui a coupé le courant, rejouer la coupure avec vos téléphones et faire craquer la coupable en direct.',
    intro: 'Dimanche, 16 h 45. La banque a répondu, l’hôpital de Bourg-Vallin aussi, et une perquisition vient de rapporter une boucle d’oreille orpheline. La co-gérante a accepté un dernier entretien… filmé.',
    objectives: ['Exploiter le relevé bancaire, le bulletin d’hospitalisation et le journal du standard interne.', 'Rejouer la coupure, chacun avec son téléphone.', 'Interroger la coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Constatations, bâtiment, plan 3D, perquisitions. Vous dirigez les fouilles.' },
  { id: 'scientifique', name: 'Légiste', icon: '●', desc: 'Corps, examen en appel vidéo, analyses, test ADN. Vous seul entrez dans la glacière.' },
  { id: 'interrogatoire', name: 'Enquêtrice', icon: '■', desc: 'Auditions et témoins. Le personnel de l’hôtel vous parle.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Serrures électroniques, groupe électrogène, standard, banques. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Enquêtrice', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Enquêtrice (■).' }, { id: 'B', name: 'Enquêteur B — Légiste et Analyste', desc: 'Pièces marquées B. Rôles : Légiste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Bâtiment, perquisitions, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Constatations, bâtiment, plan 3D, perquisitions.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, examen vidéo, analyses, test ADN.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Serrures, groupe électrogène, standard, banques.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'reception', name: 'Hall et réception', desc: 'Rez-de-chaussée. Le comptoir du veilleur fait face à l’entrée, à l’ascenseur et à la porte de l’escalier de service.' },
  { id: 'bureau', name: 'Bureau de direction', desc: 'Rez-de-chaussée, derrière la réception. Bureau de Claire Revel, armoire à clés, coffre de l’hôtel. Poste téléphonique interne 4.' },
  { id: 'bar', name: 'Bar-salon', desc: 'Rez-de-chaussée. Cheminée, fauteuils de cuir, la caisse du bar.' },
  { id: 'cuisine', name: 'Cuisine', desc: 'Rez-de-chaussée, au bout de la salle à manger. Chambre froide, fourneaux au gaz.' },
  { id: 'escalier', name: 'Escalier de service', desc: 'De la porte du hall au couloir du sous-sol. Porte à serrure électronique en haut.' },
  { id: 'skis', name: 'Local à skis', desc: 'Sous-sol. Râteliers, établi de fartage, chargeurs des détecteurs d’avalanche, et au mur la vieille sonnaille de bronze de l’hôtel.' },
  { id: 'atelier', name: 'Atelier technique', desc: 'Sous-sol, à côté du local à skis. Établi de Bruno Sarrazin, séchoir à gants du personnel, poste téléphonique interne 9.' },
  { id: 'groupe', name: 'Local du groupe électrogène', desc: 'Sous-sol, au bout du couloir. Le groupe électrogène et le tableau électrique général de l’hôtel.' },
  { id: 'combles', name: 'Chambres du personnel', desc: 'Sous les combles, au 3e étage. Poste téléphonique interne 21 dans le couloir.' }
];

export const travel = [
  { from: 'bureau', to: 'reception', km: 0, min: 1, mode: 'à pied' },
  { from: 'bureau', to: 'bar', km: 0, min: 1, mode: 'à pied' },
  { from: 'bureau', to: 'skis', km: 0, min: 3, mode: 'à pied (hall, escalier de service, couloir du sous-sol)' },
  { from: 'cuisine', to: 'skis', km: 0, min: 3, mode: 'à pied (salle à manger, hall, escalier de service)' },
  { from: 'bar', to: 'skis', km: 0, min: 3, mode: 'à pied (hall, escalier de service)' },
  { from: 'atelier', to: 'skis', km: 0, min: 1, mode: 'à pied (couloir du sous-sol)' },
  { from: 'atelier', to: 'groupe', km: 0, min: 1, mode: 'à pied (couloir du sous-sol)' },
  { from: 'groupe', to: 'bureau', km: 0, min: 3, mode: 'à pied (escalier de service, hall)' },
  { from: 'bureau', to: 'combles', km: 0, min: 4, mode: 'à pied (hall, grand escalier jusqu’au 3e)' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'claire', code: 'S1', name: 'Claire Revel', age: 38, role: 'Co-gérante de l’hôtel', portrait: P('bob', 0.35),
    bio: 'Fille de la propriétaire, elle dirige l’hôtel avec sa mère depuis six ans. Efficace, souriante, toujours un trousseau à la main. Ce soir-là : un gilet de mohair rouge et des boucles d’oreilles en perle.',
    motive: 'Elle a imité la signature de sa mère sur une promesse de vente de l’hôtel à Philippe Garcin et a encaissé 150 000 € d’indemnité, aussitôt partis rembourser ses dettes. Garcin venait de découvrir le faux.',
    alibi: 'Dit avoir passé toute la coupure de courant au bar, à allumer des bougies, et n’être jamais descendue au sous-sol.',
    secret: 'À 22 h 44, elle appelle l’atelier : « Vas-y, maintenant. » À 22 h 47, Bruno Sarrazin coupe le courant à la main. À la lampe frontale, elle descend par l’escalier de service avec la passe n° 2, entre au local à skis à 22 h 51 et frappe Philippe Garcin avec la sonnaille, en plein message vocal. Elle remonte, perd une perle dans l’escalier, et se montre au bar à 23 h 02, quand la lumière est revenue.',
    lie: 'Elle affirme avoir passé toute la coupure au bar et n’être jamais descendue au sous-sol.',
    lieReason: 'Cacher qu’elle était au local à skis à 22 h 51.',
    exclusion: 'Aucune : son alibi au bar ne commence qu’à 23 h 02 ; la passe n° 2, sortie à son nom, ouvre le local à skis à 22:51:20 ; sa perle est dans l’escalier de service.',
    exclusionPieces: [], liePieces: ['B05', 'C10']
  },
  {
    id: 'bruno', code: 'S2', name: 'Bruno Sarrazin', age: 54, role: 'Homme d’entretien', portrait: P('bald', 0.5, { beard: true }),
    bio: 'Vingt-six ans au Grand Védrel. Il connaît chaque tuyau, chaque fusible, chaque marche. Il a appris le ski à Claire quand elle avait cinq ans.',
    motive: 'La vente de l’hôtel signait la fin de son poste et de son logement de fonction. Et il ferait tout pour Claire.',
    alibi: 'Dit que la tempête a coupé le courant à 22 h 47, que le groupe électrogène n’a pas démarré tout seul (« la sonde avait gelé ») et qu’il l’a lancé à la main à 22 h 58. Dit avoir entendu M. Garcin crier au local à skis vers 23 h 15.',
    secret: 'À 22 h 40, il met le groupe en mode manuel ; à 22 h 47, sur l’appel de Claire, il ouvre le disjoncteur général à la main. Il redonne le courant à 22 h 58. À 23 h 20, pendant la tournée du veilleur, il ouvre le coffre avec sa passe n° 3 et le code de nuit, prend 3 000 € et laisse près du coffre un gant de Lucas Morand pris au séchoir de l’atelier.',
    lie: 'Il affirme que la tempête a coupé le courant et que le groupe n’a pas démarré à cause d’une sonde gelée.',
    lieReason: 'Cacher qu’il a coupé le courant à la main, et le faux cambriolage.',
    exclusion: 'N’a pas frappé : au téléphone de l’atelier avec le veilleur de 22:50:40 à 22:52:05, il ne peut pas être au local à skis à 22:51:35. Il est le complice.',
    exclusionPieces: ['B06'], liePieces: ['A08', 'B02']
  },
  {
    id: 'lucas', code: 'S3', name: 'Lucas Morand', age: 23, role: 'Saisonnier (plonge et service)', portrait: P('messy', 0.55),
    bio: 'Sa première saison au Grand Védrel. Il fait la plonge, le service, et parfois la nuit à la réception quand le veilleur est malade : il connaît le code de nuit du coffre. Consigné dans sa chambre depuis 0 h 30.',
    motive: 'Philippe Garcin l’avait traité de voleur devant tout le restaurant, vendredi, pour une montre qu’il avait finalement retrouvée dans sa poche.',
    alibi: 'Dit avoir tenu la lampe au chef en cuisine pendant toute la coupure, puis être monté se coucher vers 23 h 05.',
    secret: 'Il a bien passé la coupure en cuisine. Mais vers 23 h 10, il est descendu discrètement reprendre au séchoir de l’atelier ses gants de ski, pour partir en randonnée à l’aube sans le dire au patron : il n’en a trouvé qu’un.',
    lie: 'Il affirme ne pas être ressorti de sa chambre après 23 h 05.',
    lieReason: 'Il comptait partir à skis à l’aube pendant son service, et il avait peur d’être accusé du vol.',
    exclusion: 'En cuisine avec le chef de 22 h 47 au retour du courant, à 3 minutes du local à skis ; à 23:22:10, il appelle la réception depuis le couloir des combles, à 4 minutes du coffre ouvert à 23:20:12.',
    exclusionPieces: ['A10', 'B09'], liePieces: ['B04']
  },
  {
    id: 'mathilde', code: 'S4', name: 'Mathilde Revel', age: 67, role: 'Propriétaire de l’hôtel', portrait: P('updo', 0.25, { glasses: true }),
    bio: 'L’hôtel était à son père. Elle y a grandi, elle y a fait ses noces, elle ne voulait pas le vendre. Opérée de la hanche à l’automne, elle se déplace avec une canne.',
    motive: 'Philippe Garcin voulait son hôtel et prétendait qu’elle avait signé : elle le détestait.',
    alibi: 'Dit avoir été bloquée dans l’ascenseur pendant toute la coupure, avec Mme Delmas.',
    secret: 'À 21 h 40, Garcin lui a montré la promesse de vente. Elle a reconnu tout de suite l’écriture de sa fille, imitant la sienne. Elle n’a rien dit, à personne.',
    lie: 'Elle affirme que M. Garcin ne lui a jamais parlé de la vente ce soir-là.',
    lieReason: 'Protéger sa fille du faux.',
    exclusion: 'Bloquée dans l’ascenseur entre le rez-de-chaussée et le 1er de 22:47:05 à 22:58:50 (journal de l’ascenseur, main courante du veilleur).',
    exclusionPieces: ['A14'], liePieces: ['B13']
  },
  {
    id: 'ines', code: 'S5', name: 'Inès Delmas', age: 31, role: 'Assistante de Philippe Garcin', portrait: P('long', 0.4),
    bio: 'Quatre ans au service de Garcin, dossiers, rendez-vous, contrats. Elle est venue avec lui négocier l’achat de l’hôtel.',
    motive: 'Garcin venait de lui annoncer qu’il la licenciait, persuadé qu’elle renseignait un promoteur concurrent.',
    alibi: 'Dit avoir été bloquée dans l’ascenseur avec Mme Revel pendant toute la coupure.',
    secret: 'Elle renseignait bien le concurrent, Alpes Horizon, depuis l’été. Elle montait chez Mme Revel pour la convaincre de ne pas vendre à Garcin.',
    lie: 'Elle affirme qu’elle montait se coucher quand l’ascenseur s’est bloqué.',
    lieReason: 'Ne pas avouer qu’elle allait voir Mme Revel en cachette de son patron.',
    exclusion: 'Bloquée dans l’ascenseur de 22:47:05 à 22:58:50 avec Mathilde Revel.',
    exclusionPieces: ['A14'], liePieces: ['C08']
  },
  {
    id: 'julien', code: 'S6', name: 'Julien Ancel', age: 44, role: 'Guide de haute montagne, client de l’hôtel', portrait: P('default', 0.45, { beard: true }),
    bio: 'Guide à Pralcroix depuis vingt ans, il dormait à l’hôtel pour emmener un groupe à l’aube. C’est lui qui a trouvé le corps.',
    motive: 'Il y a trois ans, Garcin avait racheté pour une bouchée de pain le chalet de sa famille, saisi après une faillite.',
    alibi: 'Dit avoir passé la coupure au bar, à raconter des histoires de montagne aux clients, à la lueur des bougies.',
    secret: 'Garcin lui avait demandé à 22 h 05 de l’accompagner à skis jusqu’à la vallée à l’aube. Il avait refusé, sèchement : risque d’avalanche.',
    lie: 'Il affirme ne pas connaître Philippe Garcin avant ce week-end.',
    lieReason: 'Ne pas parler du chalet de sa famille.',
    exclusion: 'Au bar pendant toute la coupure, vu par la barmaid et les clients ; il ne descend au local à skis qu’à 23 h 38.',
    exclusionPieces: ['B05', 'A13'], liePieces: ['B13']
  },
  {
    id: 'volland', code: 'S7', name: 'Patrice Volland', age: 61, role: 'Veilleur de nuit', portrait: P('default', 0.6, { glasses: true }),
    bio: 'Dix-neuf hivers à la réception du Grand Védrel. Il tient la main courante d’une écriture penchée, à l’encre bleue.',
    motive: 'La vente de l’hôtel lui coûtait sa place, à deux ans de la retraite.',
    alibi: 'Dit être resté au comptoir pendant toute la coupure, au téléphone, puis avoir fait la tournée des étages avec des lampes de 23 h 18 à 23 h 26.',
    secret: 'Pendant la coupure, il a vu une lumière blanche descendre l’escalier de service, vers 22 h 50. Il n’a pas vu qui la portait et n’a pas osé le dire.',
    lie: 'Aucun mensonge.',
    exclusion: 'Au comptoir de la réception pendant toute la coupure : il prend l’appel de l’ascenseur à 22:50:02, puis celui de l’atelier de 22:50:40 à 22:52:05.',
    exclusionPieces: ['B06'], liePieces: []
  }
];
export const culprit = 'claire';
export const accomplice = 'bruno';
export const statementNodes = { claire: 'c1', bruno: 'b1', lucas: 'l1', mathilde: 'm1', ines: 'i1', julien: 'j1', volland: 'v1' };

export const timeline = [
  { t: '20/11/2026', what: 'Philippe Garcin verse 150 000 € d’indemnité d’immobilisation pour la promesse de vente, sur le compte de Claire Revel.', who: ['claire'], src: ['C01'] },
  { t: '13/02 15:00', what: 'La route du Védrel est fermée : risque d’avalanche.', who: [], src: ['A11'] },
  { t: '13/02 17:55', what: 'Claire Revel sort la passe de service n° 2 de l’armoire à clés.', who: ['claire'], src: ['C13'] },
  { t: '13/02 21:40', what: 'Garcin montre la promesse de vente à Mathilde Revel.', who: ['mathilde'], src: ['B13'] },
  { t: '13/02 22:05', what: 'Au bar, Garcin demande à Julien Ancel de le descendre à skis à l’aube ; refus.', who: ['julien'], src: ['A13'] },
  { t: '13/02 22:31', what: 'Garcin entre au local à skis avec sa carte de chambre.', who: [], src: ['A05'] },
  { t: '13/02 22:40', what: 'Le groupe électrogène passe en mode manuel (action au tableau).', who: ['bruno'], src: ['B02'] },
  { t: '13/02 22:44', what: 'Appel interne du bureau de direction (poste 4) vers l’atelier (poste 9), 18 secondes.', who: ['claire', 'bruno'], src: ['C03'] },
  { t: '13/02 22:47', what: 'Disjoncteur général ouvert à la main : tout l’hôtel dans le noir. L’ascenseur se bloque avec Mathilde Revel et Inès Delmas.', who: ['bruno', 'mathilde', 'ines'], src: ['B02', 'A14'] },
  { t: '13/02 22:49', what: 'Garcin, à la frontale, laisse un message vocal à son avocat. Passe n° 2 à la porte de l’escalier de service.', who: ['claire'], src: ['A07', 'A05'] },
  { t: '13/02 22:51', what: 'Passe n° 2 au local à skis. Claire Revel frappe Garcin avec la sonnaille. Le message s’arrête.', who: ['claire'], src: ['A05', 'A07', 'A09'] },
  { t: '13/02 22:58', what: 'Bruno Sarrazin démarre le groupe à la main ; le courant revient.', who: ['bruno'], src: ['B02'] },
  { t: '13/02 23:02', what: 'Claire Revel se montre au bar et encaisse sa première commande.', who: ['claire'], src: ['B07'] },
  { t: '13/02 23:18', what: 'Le veilleur part distribuer des lampes dans les étages.', who: ['volland'], src: ['B06'] },
  { t: '13/02 23:20', what: 'Passe n° 3 au bureau de direction ; coffre ouvert avec le code de nuit ; 3 000 € disparaissent.', who: ['bruno'], src: ['A05', 'B08'] },
  { t: '13/02 23:22', what: 'Lucas Morand appelle la réception depuis les combles ; pas de réponse.', who: ['lucas'], src: ['B09'] },
  { t: '13/02 23:31', what: 'Le veilleur trouve le coffre ouvert et un gant au nom de Lucas Morand.', who: ['volland'], src: ['B06'] },
  { t: '13/02 23:38', what: 'Julien Ancel découvre le corps au local à skis.', who: ['julien'], src: ['A01'] },
  { t: '14/02 00:30', what: 'Lucas Morand est consigné dans sa chambre.', who: ['lucas'], src: ['A11'] }
];

export const ui = {
  storage: 'nn', brand: ['Neige', 'noire'],
  deviceCode: 'TEL',
  goal: 'Identifier qui a tué Philippe Garcin, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, réouverture de la route.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#7fb2d9" stroke-width="4"/><path d="M22,86 L48,44 L60,62 L72,40 L98,86 Z" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linejoin="round"/><path d="M60,20 v22 M49,26 l22,10 M71,26 l-22,10" stroke="#7fb2d9" stroke-width="3" stroke-linecap="round"/><path d="M30,96 h60" stroke="#ece8e0" stroke-width="3"/></svg>',
  shortName: 'Neige noire',
  description: 'Neige noire — enquête policière coopérative et connectée à l’Hôtel du Grand Védrel, coupé du monde par la tempête. Test ADN express, réalité augmentée, plan 3D, appel de la commandante, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE BOURG-VALLIN', briefRef: 'Note de saisine — 14/02/2027, 14 h 00',
  briefContext: 'Philippe Garcin, promoteur immobilier, a été retrouvé mort au local à skis de l’Hôtel du Grand Védrel à 23 h 38, pendant la tempête. Le coffre de l’hôtel a été vidé vers 23 h 20 ; un saisonnier est consigné. La commandante n’y croit qu’à moitié. Elle vous joint au 03 53 48 30 00 ; le légiste répond au 03 53 48 50 12.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Philippe Garcin avant 18 h, heure où la route rouvre : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La commandante de compagnie,', briefSign: 'S. Lacaze',
  hook: 'Pralcroix, Hôtel du Grand Védrel, nuit du 13 au 14 février 2027. La tempête a fermé la route. À 22 h 47, l’hôtel plonge dans le noir. À 23 h 38, on trouve un promoteur mort au local à skis. Vous avez jusqu’à la réouverture de la route, à 18 h.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Philippe Garcin, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — La coupure.</b> Constater, revoir le local à skis en réalité augmentée, examen du corps en appel vidéo, dater la mort.', '<b>Acte II — Le groupe électrogène.</b> L’automate du groupe, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la commandante.', '<b>Acte III — Neige noire.</b> Banque, hôpital, standard interne, reconstitution avec les téléphones, aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan de l’hôtel</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'message vocal, serrures électroniques, automate du groupe électrogène, journal d’ascenseur, réalité augmentée, plan 3D, test ADN, relevé bancaire, frise, reconstitution, aveu filmé, procès…',
  tips: ['Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Quand la commandante appelle, réfléchissez avant de répondre : chaque réponse a des conséquences.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan de l’hôtel'], ['#/plan3d', 'PLAN3D', 'Plan de l’hôtel en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la coupure'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
