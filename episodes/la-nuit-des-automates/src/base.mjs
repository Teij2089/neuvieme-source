// La Nuit des Automates — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'La Nuit des Automates',
  subtitle: 'Une enquête au musée Lacombe de Sainte-Aurèle',
  tagline: 'À 18 h 04, le dernier train part pour Genève. Quelqu’un a déjà son billet.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'SAINTE-AURELE-2027-NA',
  truthCode: 'ROUE-DE-RENCONTRE',
  setting: 'Sainte-Aurèle-sur-Lys, petite ville horlogère fictive du Jura. Le musée Lacombe des automates, la nuit du samedi 20 au dimanche 21 février 2027. L’enquête se joue le dimanche 21, de 14 h au départ du train de 18 h 04 pour Genève.',
  playerRole: 'Vous êtes la brigade de recherches de Pontaurel, saisie le dimanche 21 février 2027 à 14 h par la procureure Agnès Delvaux. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, œuvres, entreprises et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction.',
  secrets: ['kessler_aveu', 'ambert_aveu', 'Galerie Stalder', '180 000', 'Si O. ouvre le mécanisme', 'IHZAPLU']
};

export const victim = {
  name: 'Odile Marchal', age: 58, born: '11/06/1968',
  role: 'Conservatrice du musée Lacombe des automates depuis 2009.',
  portrait: 'Exigeante, passionnée, connue de tous les horlogers de la vallée. Elle avait fait revenir au musée, après un an de restauration, le « Joueur de dames », automate de 1774 et fierté de la ville.',
  discovery: 'Le dimanche 21 février 2027 à 6 h 50, Josiane Petit, agente d’entretien, découvre Odile Marchal sans vie au pied de l’escalier de pierre qui monte à la mezzanine du musée. Le médecin de garde conclut à une chute accidentelle dans l’escalier, après la soirée de gala, entre minuit et une heure du matin.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — L’escalier', envelope: 'Enveloppe 1',
    summary: 'Une chute dans l’escalier, dit le médecin. Mais l’escalier est trop propre, la robe sent l’huile d’horlogerie, et le téléphone de la victime a enregistré ses dernières minutes.',
    intro: 'Dimanche 21 février, 14 h. La neige tient sur les toits de Sainte-Aurèle. Le musée Lacombe est fermé au public ; dans la Grande Salle, les tables du gala de la veille n’ont pas été débarrassées. Le médecin de garde a signé : chute accidentelle. La procureure n’y croit pas, et elle vous donne jusqu’au soir.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Joindre la bénévole du vestiaire avant qu’elle ne prenne son car.', 'Répondre à l’appel vidéo du médecin légiste et choisir quoi examiner.', 'Établir où Odile Marchal est vraiment morte.'],
    gate: 'tour'
  },
  {
    id: 2, title: 'Acte II — La tour de l’horloge', envelope: 'Enveloppe 2',
    summary: 'Odile Marchal est morte dans la tour de l’horloge vers 22 h 41. Un second corps est découvert pendant l’enquête : celui du gardien. Les photos du gala, l’atelier et un carnet chiffré désignent un homme.',
    intro: 'Dimanche, 15 h. La tour de l’horloge vient d’être rouverte par l’identité judiciaire. Au même moment, la régisseuse appelle la brigade, la voix blanche : on vient de retrouver Fernand Roux, le gardien de nuit, au pied de l’escalier de l’atelier.',
    objectives: ['Examiner la tour de l’horloge et envoyer au labo ce qui doit l’être.', 'Comprendre la mort du gardien : même coupable, copieur ou accident ?', 'Corriger l’heure des photos du gala et perquisitionner l’atelier (5 minutes).', 'Déchiffrer le carnet saisi, page après page.'],
    gate: 'sortie'
  },
  {
    id: 3, title: 'Acte III — L’antiquaire', envelope: 'Enveloppe 3',
    summary: 'Les réquisitions téléphoniques, le péage, la radiographie de l’automate : identifier le complice, rejouer la nuit et accuser avant le train de 18 h 04.',
    intro: 'Dimanche, 16 h 45. Les opérateurs ont répondu, la radiographie de l’automate est arrivée, et un billet de train au nom d’un suspect vient d’être signalé par la SNCF. Il reste peu de temps.',
    objectives: ['Exploiter les relevés téléphoniques et le ticket de péage.', 'Confronter les deux hommes qui se couvrent.', 'Rejouer la nuit avec la reconstitution : qui était où, et est-ce physiquement possible ?', 'Porter l’accusation avant le départ du train, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’enquête', icon: '▲', desc: 'Constatations, lieux, plan du musée, perquisitions. Vous dirigez les fouilles.' },
  { id: 'scientifique', name: 'Légiste', icon: '●', desc: 'Corps, autopsies en appel vidéo, analyses. Vous seule entrez à l’IML.' },
  { id: 'interrogatoire', name: 'Enquêtrice de proximité', icon: '■', desc: 'Auditions et témoins. Vous connaissez la ville, et la bénévole du vestiaire.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Journaux des portes, codes, téléphonie, registres. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef et Proximité', desc: 'Pièces marquées A. Rôles : Chef d’enquête (▲) et Enquêtrice de proximité (■).' }, { id: 'B', name: 'Enquêteur B — Légiste et Analyste', desc: 'Pièces marquées B. Rôles : Légiste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’enquête et Analyste', desc: 'Lieux, perquisitions, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêtrice de proximité', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’enquête', desc: 'Constatations, lieux, plan du musée, perquisitions.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, autopsies, analyses, IML.' }, { id: 'interrogatoire', name: 'Enquêtrice de proximité', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Journaux des portes, codes, téléphonie, registres.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

// Appareil du photographe : 7 minutes d'avance (vérifié sur l'horloge radio-pilotée du hall).
export const camera = { offset: 7, calib: { exif: '19:09', real: '19:02' }, silhouette: '22:55:10' };

export const places = [
  { id: 'salle', name: 'Grande Salle des automates', desc: 'Rez-de-chaussée du musée : salle du gala, buffet, table d’honneur, estrade. Le vestiaire est au pied de l’escalier de la mezzanine.' },
  { id: 'mezzanine', name: 'Mezzanine', desc: 'Galerie vitrée au 1er étage, au-dessus de la Grande Salle, desservie par l’escalier de pierre (24 marches). Au bout : la porte à code de la tour.' },
  { id: 'tour', name: 'Tour de l’horloge', desc: 'Salle du mécanisme de l’horloge monumentale, au-dessus de la mezzanine (14 marches de bois). Parquet de chêne à lattes étroites.' },
  { id: 'atelier', name: 'Atelier de restauration', desc: 'Sous-sol du musée, porte à code. Escalier de service vers la cour et vers la mezzanine.' },
  { id: 'cour', name: 'Cour de service', desc: 'À l’arrière du musée. Porte de service à code, qui s’ouvre sans code de l’intérieur.' },
  { id: 'balancier', name: 'Café Le Balancier', desc: 'Place du Marché, en face du musée.' },
  { id: 'gare', name: 'Gare de Sainte-Aurèle', desc: 'TER pour Genève.' },
  { id: 'pontaurel', name: 'Pontaurel', desc: 'Ville voisine, domicile et boutique de Victor Ambert, antiquaire.' }
];

export const travel = [
  { from: 'salle', to: 'mezzanine', km: 0, min: 1, mode: 'à pied (escalier de pierre)' },
  { from: 'mezzanine', to: 'tour', km: 0, min: 1, mode: 'à pied (escalier de bois)' },
  { from: 'atelier', to: 'tour', km: 0, min: 3, mode: 'à pied (escalier de service, mezzanine)' },
  { from: 'atelier', to: 'salle', km: 0, min: 2, mode: 'à pied' },
  { from: 'atelier', to: 'cour', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'balancier', km: 0.2, min: 3, mode: 'à pied' },
  { from: 'salle', to: 'gare', km: 0.7, min: 8, mode: 'à pied' },
  { from: 'pontaurel', to: 'cour', km: 24, min: 24, mode: 'voiture (depuis le péage de Pontaurel-Nord)' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'kessler', code: 'S1', name: 'Bastien Kessler', age: 44, role: 'Restaurateur d’automates', portrait: P('messy', 0.45, { glasses: true }),
    bio: 'Horloger formé à Genève, il a restauré le « Joueur de dames » pendant un an dans l’atelier du sous-sol. Tablier gris, gants de coton blancs, voix douce. Personne ne connaît mieux l’automate que lui.',
    motive: 'Il avait vendu l’original du « Joueur de dames » à un collectionneur de Genève et rendu au musée une copie. Odile Marchal venait de s’en apercevoir.',
    alibi: 'Dit avoir emballé ses outils dans l’atelier de 22 h 20 à 23 h 30, sans en sortir.',
    secret: 'Convoqué par Odile Marchal dans la tour à 22 h 30, il y est entré à 22 h 36 avec le code de service. Il l’a frappée à 22 h 41 avec la clé de remontage de l’horloge. Il a appelé Victor Ambert à 22 h 52. Le dimanche, le gardien l’a fait chanter : il l’a retrouvé à l’atelier à 14 h 30.',
    lie: 'Il affirme ne pas avoir quitté l’atelier de 22 h 20 à 23 h 30.',
    lieReason: 'Cacher sa présence dans la tour.',
    exclusion: 'Aucune : il sort de l’atelier à 22 h 33 et n’y revient qu’à 22 h 53 ; la photo de 22 h 48 le montre sortant de la tour.',
    exclusionPieces: [], liePieces: ['B02', 'B03']
  },
  {
    id: 'ambert', code: 'S2', name: 'Victor Ambert', age: 61, role: 'Antiquaire à Pontaurel', portrait: P('bald', 0.6, { beard: true }),
    bio: 'Antiquaire spécialisé en horlogerie ancienne, boutique rue des Tanneurs à Pontaurel. Camionnette bordeaux à son nom. Courtier discret des collectionneurs suisses.',
    motive: 'Intermédiaire de la vente de l’original à Genève : la découverte de la copie le menait droit en prison.',
    alibi: 'Dit être resté chez lui à Pontaurel toute la nuit.',
    secret: 'Appelé par Kessler à 22 h 52 sur son fixe, il est venu au musée par la porte de la cour à 23 h 56. Il a aidé à descendre le corps de la tour au pied de l’escalier de la mezzanine, puis emporté le sac et le cahier de restauration de la conservatrice.',
    lie: 'Il affirme ne pas avoir quitté Pontaurel de la nuit.',
    lieReason: 'Cacher sa participation à la mise en scène.',
    exclusion: 'N’a pas porté le coup : à 22 h 52, il décroche son téléphone fixe à Pontaurel, à 24 minutes du musée. Mais il est le complice.',
    exclusionPieces: ['C01', 'C03'], liePieces: ['C02', 'C11']
  },
  {
    id: 'clemence', code: 'S3', name: 'Clémence Marchal', age: 29, role: 'Fille de la victime', portrait: P('long', 0.3),
    bio: 'Graphiste à Lyon, criblée de dettes depuis la faillite de son studio. Héritière de sa mère, avec qui elle ne s’entendait plus.',
    motive: 'L’héritage, et une dispute publique avec sa mère à 21 h 10, au buffet, à propos d’argent.',
    alibi: 'Dit être restée au buffet jusqu’à 22 h 50, puis avoir pris un taxi pour l’hôtel.',
    secret: 'Elle était venue demander à sa mère de garantir un prêt. Sa mère avait refusé.',
    lie: 'Elle affirme ne pas s’être disputée avec sa mère.',
    lieReason: 'Ne pas fournir de mobile.',
    exclusion: 'Les photos du gala (heure corrigée) la montrent au buffet à 22 h 37 et 22 h 45 ; taxi pris devant le musée à 22 h 57.',
    exclusionPieces: ['B03', 'B08'], liePieces: ['A10']
  },
  {
    id: 'delattre', code: 'S4', name: 'Arnaud Delattre', age: 50, role: 'Adjoint au maire, chargé de la culture', portrait: P('default', 0.35, { glasses: true }),
    bio: 'Élu ambitieux, il veut vendre le bâtiment du musée à un groupe hôtelier et installer les collections dans l’ancienne halle.',
    motive: 'Odile Marchal bloquait la vente du bâtiment.',
    alibi: 'Dit avoir animé le tirage de la tombola sur l’estrade, de 22 h 35 à 22 h 50.',
    secret: 'Il avait déjeuné en janvier avec Victor Ambert, qui lui proposait d’« estimer » les collections avant la vente.',
    lie: 'Il affirme n’avoir jamais rencontré Victor Ambert.',
    lieReason: 'Cacher qu’il préparait la vente dans le dos de la conservatrice.',
    exclusion: 'Sur l’estrade de 22 h 35 à 22 h 50, devant quatre-vingts invités (programme, photos corrigées, audition du maire).',
    exclusionPieces: ['A10', 'C08'], liePieces: ['B12']
  },
  {
    id: 'sabine', code: 'S5', name: 'Sabine Roche', age: 67, role: 'Présidente des Amis du musée', portrait: P('updo', 0.55),
    bio: 'Mécène historique du musée. Marche avec une canne depuis une opération de la hanche. Préside l’association qui finance les restaurations.',
    motive: 'Odile Marchal voulait faire contrôler les comptes de l’association, où il manque 8 000 €.',
    alibi: 'Dit être restée à la table d’honneur, à côté du maire, de 22 h 15 à 23 h.',
    secret: 'Odile lui a envoyé à 21 h 58 un SMS sur l’automate. Sabine n’a rien dit, pour protéger la réputation du musée.',
    lie: 'Elle affirme n’avoir reçu aucun message d’Odile pendant la soirée.',
    lieReason: 'Protéger le musée d’un scandale.',
    exclusion: 'À la table d’honneur à côté du maire de 22 h 15 à 23 h (photos corrigées, audition du maire).',
    exclusionPieces: ['C08', 'B03'], liePieces: ['B06']
  },
  {
    id: 'yanis', code: 'S6', name: 'Yanis Belkacem', age: 26, role: 'Guide-conférencier, licencié la semaine précédente', portrait: P('default', 0.5),
    bio: 'Guide du musée pendant trois ans, renvoyé par Odile Marchal le 12 février pour des visites « privées » non déclarées. Il connaissait le code de service.',
    motive: 'La rancune, et une audience aux prud’hommes en mars.',
    alibi: 'Dit ne pas être venu au musée de la soirée, et avoir passé la soirée au café Le Balancier.',
    secret: 'Il est venu à 22 h 15 à la porte de la cour, demander au gardien de le laisser entrer pour parler à Odile. Le gardien l’a renvoyé.',
    lie: 'Il affirme ne pas s’être approché du musée de la soirée.',
    lieReason: 'Ne pas paraître rôder.',
    exclusion: 'Au café Le Balancier de 22 h 20 à 23 h 10, paiements à 22 h 35 et 22 h 52 ; la porte de la cour ne s’ouvre plus avant 23 h 56.',
    exclusionPieces: ['B09', 'C10'], liePieces: ['A08']
  },
  {
    id: 'romane', code: 'S7', name: 'Romane Thiébaut', age: 35, role: 'Régisseuse des collections', portrait: P('bob', 0.4),
    bio: 'Régisseuse depuis cinq ans, candidate à la succession d’Odile Marchal, qui lui a refusé une promotion en décembre. Elle connaît le code de service.',
    motive: 'Prendre la place de la conservatrice.',
    alibi: 'Dit avoir tenu le vestiaire avec Lison Ferrer de 22 h 20 à 23 h.',
    secret: 'En janvier, Odile lui avait demandé de commander une radiographie du « Joueur de dames ». Kessler avait fait repousser l’examen à mars.',
    lie: 'Elle affirme qu’Odile n’avait aucun doute sur l’automate.',
    lieReason: 'Ne pas être mêlée à une affaire qu’elle n’a pas signalée.',
    exclusion: 'Au vestiaire avec Lison Ferrer à 22 h 36 et 22 h 41 (témoignage, photo corrigée de 22 h 38).',
    exclusionPieces: ['B03'], liePieces: ['B05']
  }
];
export const culprit = 'kessler';
export const accomplice = 'ambert';
export const statementNodes = { kessler: 'k1', ambert: 'v1', clemence: 'c1', delattre: 'd1', sabine: 's1', yanis: 'y1', romane: 'r1' };

export const timeline = [
  { t: '20/02 19:00', what: 'Ouverture du gala « Le retour du Joueur de dames ».', who: [], src: ['A10'] },
  { t: '20/02 21:10', what: 'Dispute entre Odile Marchal et sa fille Clémence au buffet.', who: ['clemence'], src: ['A09'] },
  { t: '20/02 21:30', what: 'Démonstration du « Joueur de dames » par Odile Marchal et Bastien Kessler.', who: ['kessler'], src: ['A10'] },
  { t: '20/02 21:52', what: 'Odile Marchal ouvre la platine arrière de l’automate : le poinçon « JBL 1774 » manque.', who: [], src: ['C12'] },
  { t: '20/02 21:58', what: 'SMS d’Odile à Sabine Roche : « Ce n’est pas le nôtre. »', who: ['sabine'], src: ['B06'] },
  { t: '20/02 22:15', what: 'Yanis Belkacem se présente à la porte de la cour ; le gardien le renvoie.', who: ['yanis'], src: ['A08'] },
  { t: '20/02 22:20', what: 'Kessler rentre à l’atelier (code 03). Yanis s’installe au Balancier. Romane rejoint Lison au vestiaire.', who: ['kessler', 'yanis', 'romane'], src: ['B02', 'C10'] },
  { t: '20/02 22:24', what: 'Lison entend Odile dire à Kessler : « La tour, à la demie. Seuls. »', who: ['kessler'], src: ['LISON'] },
  { t: '20/02 22:31', what: 'Odile entre dans la tour (code 01).', who: [], src: ['A05'] },
  { t: '20/02 22:33', what: 'Kessler sort de l’atelier.', who: ['kessler'], src: ['B02'] },
  { t: '20/02 22:35', what: 'Tirage de la tombola par Arnaud Delattre. Yanis paie au Balancier.', who: ['delattre', 'yanis'], src: ['A10', 'B09'] },
  { t: '20/02 22:36', what: 'Quelqu’un entre dans la tour avec le code de service 00.', who: ['kessler'], src: ['A05'] },
  { t: '20/02 22:39', what: 'Odile lance un mémo vocal sur son téléphone (1 min 52 s).', who: [], src: ['A07'] },
  { t: '20/02 22:41', what: 'Kessler frappe Odile Marchal avec la clé de remontage. Le téléphone tombe ; l’enregistrement s’arrête.', who: ['kessler'], src: ['A07', 'B01', 'LABO'] },
  { t: '20/02 22:48', what: 'Kessler sort de la tour, photographié depuis la salle (heure de l’appareil : 22:55:10).', who: ['kessler'], src: ['A05', 'B03'] },
  { t: '20/02 22:52', what: 'Kessler appelle le fixe de Victor Ambert à Pontaurel (2 min 30).', who: ['kessler', 'ambert'], src: ['C01'] },
  { t: '20/02 22:53', what: 'Kessler rentre à l’atelier.', who: ['kessler'], src: ['B02'] },
  { t: '20/02 22:57', what: 'Clémence Marchal prend un taxi devant le musée.', who: ['clemence'], src: ['B08'] },
  { t: '20/02 23:30', what: 'Fin du gala. Le gardien ferme à 23 h 50 et s’endort dans sa loge.', who: [], src: ['A10', 'A08'] },
  { t: '20/02 23:31', what: 'Ambert passe le péage de Pontaurel-Nord.', who: ['ambert'], src: ['C02'] },
  { t: '20/02 23:56', what: 'La porte de la cour est ouverte de l’intérieur. Lison voit la camionnette bordeaux à 23 h 58.', who: ['ambert', 'kessler'], src: ['A05', 'LISON'] },
  { t: '21/02 00:06', what: 'Code 00 à la porte de la tour. Les deux hommes descendent le corps au pied de l’escalier de la mezzanine.', who: ['kessler', 'ambert'], src: ['A05'] },
  { t: '21/02 00:24', what: 'Ambert repart par la cour avec le sac de la conservatrice.', who: ['ambert'], src: ['A05', 'C09'] },
  { t: '21/02 06:50', what: 'Josiane Petit découvre le corps.', who: [], src: ['A01', 'A09'] },
  { t: '21/02 10:12', what: 'Kessler achète un billet de TER 18 h 04 pour Genève.', who: ['kessler'], src: ['C07'] },
  { t: '21/02 12:40', what: 'Le gardien Fernand Roux envoie un SMS à Kessler.', who: ['kessler'], src: ['B11'] },
  { t: '21/02 14:31', what: 'Code 03 à l’atelier, puis code 04 (gardien) à 14 h 33.', who: ['kessler'], src: ['B02'] },
  { t: '21/02 15:10', what: 'Romane Thiébaut découvre le gardien au pied de l’escalier de l’atelier.', who: ['romane'], src: ['B10'] }
];

export const ui = {
  storage: 'na', brand: ['La Nuit des', 'Automates'],
  deviceCode: 'TEL',
  goal: 'Identifier l’assassin d’Odile Marchal, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant le départ du train de 18 h 04.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#c9a14a" stroke-width="4"/><circle cx="60" cy="60" r="30" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M60,60 L60,38 M60,60 L76,68" stroke="#ece8e0" stroke-width="4" stroke-linecap="round"/><g fill="#c9a14a">' + Array.from({ length: 12 }, (_, i) => `<circle cx="${60 + 42 * Math.cos(i * Math.PI / 6)}" cy="${60 + 42 * Math.sin(i * Math.PI / 6)}" r="3"/>`).join('') + '</g></svg>',
  shortName: 'Nuit des Automates',
  description: 'La Nuit des Automates — enquête policière coopérative et connectée au musée Lacombe. Rôles, chrono, téléphone, autopsie vidéo, carnet codé, reconstitution, procès éclair.'
};

export const print = {
  briefOrg: 'PARQUET DE PONTAUREL — BRIGADE DE RECHERCHES', briefRef: 'Ordre de mission — 21/02/2027, 14 h 00',
  briefContext: 'Le médecin de garde conclut à une chute accidentelle dans l’escalier de la mezzanine, après la soirée de gala. La procureure n’y croit pas : la conservatrice avait demandé à la voir lundi « pour une affaire grave concernant les collections ». Elle vous joint au 03 53 48 30 00 ; l’IML de Pontaurel répond au 03 53 48 40 20.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Odile Marchal avant 18 h 04, heure du dernier train pour Genève. S’il s’agit d’un crime : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La procureure de la République,', briefSign: 'A. Delvaux',
  hook: 'Sainte-Aurèle, musée Lacombe, nuit du 20 au 21 février 2027. Au matin du gala, la conservatrice est retrouvée au pied de l’escalier de la mezzanine. Une chute, dit le médecin. Vous avez jusqu’au dernier train pour Genève pour prouver le contraire.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Odile Marchal, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h 04.',
  acts: ['<b>Acte I — L’escalier.</b> Constater, joindre une témoin pressée, écouter le mémo vocal, autopsie en appel vidéo.', '<b>Acte II — La tour de l’horloge.</b> La tour, le second corps, les photos du gala, la perquisition de l’atelier, le carnet chiffré.', '<b>Acte III — L’antiquaire.</b> Téléphonie, péage, confrontation, reconstitution jouée : accusez avant le train, puis défendez vos preuves au procès.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du musée</b> (<b>CARTE</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution jouée</b> (<b>RECO</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'mémo vocal, journal des portes à code, décalage d’horloge d’un appareil photo, carnet chiffré, autopsie, radiographie, péage, relevés téléphoniques, frise, reconstitution, procès…',
  tips: ['Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'La bénévole du vestiaire prend son car 60 minutes après le début : appelez-la vite.', 'Pendant l’autopsie vidéo, le médecin n’a le temps que pour quatre examens : choisissez.', 'Une perquisition dure 5 minutes : préparez-vous à plusieurs, et fouillez la photo en zoomant.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du musée'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/reco', 'RECO', 'Reconstitution jouée'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
