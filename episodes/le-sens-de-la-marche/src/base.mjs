// Le sens de la marche — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Le sens de la marche',
  subtitle: 'Une nuit à bord du Nocturne',
  tagline: 'Tout le monde sait dans quel sens roule un train. Sauf ceux qui dormaient.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'NOCTURNE-2029-SM',
  truthCode: 'FEUTRINE-3107',
  setting: 'Le Nocturne est le dernier train de nuit de la montagne. Il relie Port-Clair à Haute-Vaire, deux villes fictives. Dans la nuit du vendredi 9 au samedi 10 février 2029, il fête un anniversaire : trente ans plus tôt, au pied de la Fourche, une avalanche a couché sa voiture 15. À 1 h 12, une congère l’arrête en pleine forêt. À 2 h 20, on trouve un homme mort dans la neige. Quarante-trois passagers, et pas une route : personne ne peut partir. L’enquête se joue la nuit même, de 3 h à 7 h : à 7 h, le chasse-neige arrive, et le train s’en va.',
  playerRole: 'Vous êtes les gendarmes du peloton de montagne. Vous arrivez à skis, à 3 h du matin, avec une mallette et une thermos. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, sociétés et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. Le train, sa ligne et les durées de trajet sont ceux du jeu.',
  secrets: ['alban_aveu', 'delphine_aveu', 'MERCI HONOR', 'Gardez la médaille', 'Nour Meskine', 'les bébés n’ont pas de billet']
};

export const victim = {
  name: 'Honoré Arvieux', age: 64, born: '03/11/1964',
  role: 'Veilleur de nuit du Nocturne depuis quarante ans. Il cire les chaussures, sert les tisanes et réveille chaque voyageur en chuchotant son prénom. C’était sa dernière nuit avant la retraite.',
  portrait: 'Des chaussons de feutre, pour ne réveiller personne. Un gilet gris. Toujours la même berceuse, à mi-voix : « Dors, la neige veille. » Il disait : « Un bon veilleur, on ne se souvient pas de lui. On se souvient d’avoir bien dormi. »',
  discovery: 'Dans la nuit du 9 au 10 février 2029, à 1 h 12, une congère arrête le Nocturne en pleine forêt. À 2 h 20, le barman trouve Honoré Arvieux mort au pied d’un grand sapin, à quelques pas de la voie. Dans la neige, une seule suite de traces. Elle part de la voiture 15, hors service, vide, fermée à clé. On l’ouvre. Elle n’est pas vide : un passager clandestin, Ilan Meskine, 30 ans, est assis dans le noir. Il est gardé au bar. L’affaire a l’air finie. Il est 3 h, et vous n’avez pas encore enlevé vos skis.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Des chaussons de feutre', envelope: 'Enveloppe 1',
    summary: 'Des traces dans la neige, un mort aux chaussons secs et des flocons qui refusent de fondre : établir à quelle heure Honoré Arvieux a été frappé.',
    intro: 'Samedi 10 février, 3 h. Il fait moins quatorze. Les fenêtres du train sont allumées, comme un village couché. Une cheffe de bord vous ouvre, un barman vous tend un café. La capitaine Belmas suit loin derrière : « Je suis dans le chasse-neige. Il avance à six à l’heure, et il s’arrête pour les biches. Je serai là à 7 h. Trouvez-moi un nom avant. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller le bureau du veilleur.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle du coup.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Le mauvais sens', envelope: 'Enveloppe 2',
    summary: 'À 0 h 47, le Nocturne roulait encore. Honoré Arvieux n’a pas pu être frappé dehors : il l’a été à bord. Reste à trouver dans quelle voiture.',
    intro: 'Samedi, 4 h. À 0 h 47, le train filait à quatre-vingt-dix à l’heure. Personne ne se promène dans la neige à cette vitesse-là. Oubliez le grand sapin, et reprenez chacun à 0 h 47. La capitaine Belmas va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver dans quelle voiture Honoré Arvieux a été frappé.', 'Comparer le train de 1 h 40 et celui de maintenant, en réalité augmentée.', 'Fouiller le fourgon à la lampe, et lancer l’unique test ADN.', 'Répondre à l’appel de la capitaine : vos réponses ont des conséquences.'],
    gate: 'lieu'
  },
  {
    id: 3, title: 'Acte III — Onze réveils', envelope: 'Enveloppe 3',
    summary: 'Onze réveils, une médaille, un livre et une vieille feuille de route : comprendre ce que le veilleur taisait depuis trente ans, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Samedi, 5 h 30. Le jour dort encore. On a réveillé une archiviste, qui a réveillé un carton de 1999. Deux cabines ont été fouillées. Alban Montclar, « le héros de la Fourche », accepte un dernier entretien… filmé.',
    objectives: ['Lire la feuille des réveils comme Honoré Arvieux la lisait.', 'Rejouer la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 7 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Constatations, train, plan 3D, fouilles. Vous dirigez les perquisitions.' },
  { id: 'scientifique', name: 'Technicien', icon: '●', desc: 'Corps, examen en appel vidéo, traces, test ADN. Vous seul entrez à l’infirmerie.' },
  { id: 'interrogatoire', name: 'Confident', icon: '■', desc: 'Auditions et témoins. On vous parle facilement.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Registres, enregistreurs, comptes, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Confident', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Confident (■).' }, { id: 'B', name: 'Enquêteur B — Technicien et Analyste', desc: 'Pièces marquées B. Rôles : Technicien (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Train, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Constatations, train, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Technicien', desc: 'Corps, examen vidéo, traces, test ADN.' }, { id: 'interrogatoire', name: 'Confident', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Registres, enregistreurs, comptes, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'loco', name: 'Locomotive', desc: 'Le conducteur l’appelle Josiane. Quand le train roule, on ne peut ni y entrer ni en sortir. Poste 40 10.' },
  { id: 'infirmerie', name: 'Voiture 11 — infirmerie', desc: 'Une voiture de sièges, chauffée à 22 °C. On y a couché Honoré Arvieux sous une couverture.' },
  { id: 'service', name: 'Voiture 12 — compartiment de service', desc: 'La cheffe de bord y a son bureau, le poste radio fixe et le panneau des alarmes. Le reste de la voiture, ce sont des couchettes. Poste 40 12.' },
  { id: 'bar', name: 'Voiture 13 — bar', desc: 'Neuf tabourets, une lampe verte. Pour changer de bout de train, on passe forcément devant le comptoir. Poste 40 13.' },
  { id: 'cabines', name: 'Voiture 14 — cabines', desc: 'Sept cabines à un lit, et le bureau du veilleur au bout du couloir. Poste 40 14.' },
  { id: 'v15', name: 'Voiture 15 — hors service', desc: 'Une vieille voiture à compartiments, éteinte, sans chauffage. On n’y entre qu’avec une clé.' },
  { id: 'fourgon', name: 'Voiture 16 — fourgon', desc: 'L’exposition des trente ans : une vitrine, une maquette, des photos. Et une large porte sur le côté. Poste 40 16.' },
  { id: 'sapin', name: 'Grand sapin', desc: 'Dehors, à trente mètres de la voie. La neige y monte jusqu’aux genoux.' }
];

export const travel = [
  { from: 'infirmerie', to: 'service', km: 0, min: 1, mode: 'à pied, dans le train' },
  { from: 'loco', to: 'service', km: 0, min: 4, mode: 'dehors, train arrêté seulement' },
  { from: 'service', to: 'bar', km: 0, min: 2, mode: 'à pied, dans le train' },
  { from: 'bar', to: 'cabines', km: 0, min: 2, mode: 'à pied, dans le train' },
  { from: 'cabines', to: 'v15', km: 0, min: 1, mode: 'à pied, avec une clé' },
  { from: 'v15', to: 'fourgon', km: 0, min: 2, mode: 'à pied, dans le noir' },
  { from: 'fourgon', to: 'sapin', km: 0, min: 6, mode: 'dans la neige, en portant quelqu’un' },
  { from: 'sapin', to: 'fourgon', km: 0, min: 3, mode: 'dans la neige, les mains vides' },
  { from: 'bar', to: 'sapin', km: 0, min: 5, mode: 'dehors, le long de la voie' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'ilan', code: 'S1', name: 'Ilan Meskine', age: 30, role: 'Passager clandestin', portrait: P('messy', 0.55),
    bio: 'Un sac à dos, pas de billet. Il a grandi dans quatre familles d’accueil. Il répond poliment et regarde sans arrêt par la fenêtre, alors qu’il fait nuit.',
    motive: 'Sa mère est morte sur cette ligne il y a trente ans. Il était caché dans la voiture d’où partent les traces.',
    alibi: 'Dit qu’il dormait dans la voiture 15, monté tout seul, sans l’aide de personne.',
    secret: 'Honoré l’a trouvé sur le quai, sans billet. Il a reconnu son nom. Il l’a installé dans la voiture 15, avec une couverture et une thermos, et il a posé un plomb sur la porte pour que personne n’entre. Il lui a promis : « Au lever du jour, je vous raconterai votre mère. »',
    lie: 'Il affirme que personne ne l’a aidé à monter.',
    lieReason: 'Protéger Honoré : un veilleur qui cache un clandestin peut perdre sa retraite.',
    exclusion: 'Enfermé derrière un plomb intact, de 21 h 40 à 2 h 35, dans un compartiment aux fenêtres vissées.',
    exclusionPieces: ['B04'], liePieces: ['A10']
  },
  {
    id: 'delphine', code: 'S2', name: 'Delphine Lachenal', age: 44, role: 'Cheffe de bord', portrait: P('updo', 0.35),
    bio: 'Vingt ans de trains de nuit. Un chignon, un sifflet, une liste pour chaque chose. Elle se bat pour sauver la ligne, que l’on veut fermer au printemps.',
    motive: 'Honoré refusait d’être pris en photo avec M. Montclar. Or, sans l’argent de M. Montclar, la ligne ferme.',
    alibi: 'Dit qu’elle était dans son compartiment de service, à la radio, puis à ses papiers.',
    secret: 'Au moment du coup, elle est à la radio : elle n’a pas frappé. À 0 h 57, dans le fourgon, elle trouve Alban Montclar près du corps. Il parle d’une secousse, d’une mauvaise chute. Elle le croit. Une heure plus tard, pour que les traces ne partent plus du fourgon, elle fait reculer le train d’une voiture. Elle pense n’accuser personne : pour elle, la 15 est vide.',
    lie: 'Elle affirme que rien n’a sonné et que le train n’a pas bougé depuis 1 h 12.',
    lieReason: 'Sauver la ligne et ses quarante emplois, jusqu’à la signature de 9 h.',
    exclusion: 'N’a pas frappé : elle parle à la radio fixe de la voiture 12, de 0:45:10 à 0:49:00. Elle est la complice.',
    exclusionPieces: ['A07'], liePieces: ['A01']
  },
  {
    id: 'zacharie', code: 'S3', name: 'Zacharie Toussaint', age: 52, role: 'Barman du Nocturne', portrait: P('bald', 0.6, { beard: true }),
    bio: 'Il essuie toujours le même verre. Il connaît les chagrins de toute la ligne et ne les répète à personne. C’est lui qui a trouvé le corps.',
    motive: 'Il manque de l’argent dans sa caisse, et Honoré le savait.',
    alibi: 'Dit avoir fermé le bar à minuit et n’avoir vu personne.',
    secret: 'L’argent qui manque, ce sont les boissons qu’il offre, la nuit, à ceux qui pleurent. À 0 h 46, il servait un lait chaud à Clotilde Aubanel, qui dormait debout, sans la réveiller. Un peu plus tard, il a vu passer la cheffe de bord. Elle courait.',
    lie: 'Il affirme que le bar était fermé et qu’il n’a vu personne.',
    lieReason: 'Garder le secret de la dormeuse, et ne pas accuser une collègue.',
    exclusion: 'À 0:46:30, il ouvre la caisse du bar avec son empreinte, à 5 minutes du fourgon. Il n’a pas la clé.',
    exclusionPieces: ['C11', 'A06', 'A04'], liePieces: ['A01']
  },
  {
    id: 'alban', code: 'S4', name: 'Alban Montclar', age: 58, role: 'Président de la fondation La Fourche', portrait: P('default', 0.3),
    bio: '« Le héros de la Fourche » : une médaille, un livre, trois cents conférences, un marathon par an pour la bonne cause. Une belle écharpe, une belle voix. Il serre la main de tout le monde, même des enfants.',
    motive: 'Il n’a sauvé personne. En 1999, il était descendu du train avant l’avalanche. Le vrai sauveteur s’appelait Honoré Arvieux.',
    alibi: 'Dit que le veilleur lui a rendu ses souliers à 0 h 15, puis qu’il a dormi.',
    secret: 'Honoré lui donne rendez-vous dans le fourgon, à 0 h 45. Il lui dit : « Demain, il faudra dire le nom. » Il parle de Nour Meskine, morte en 1999, qui manque sur la stèle. Alban comprend : le nom du vrai sauveteur. À 0 h 47, Honoré ouvre la porte pour jeter sa rose. Alban le frappe par-derrière, avec le marteau de la vitrine.',
    lie: 'Il affirme qu’il avait ses souliers à 0 h 15 et qu’il n’est plus sorti.',
    lieReason: 'Cacher qu’il était dans le fourgon.',
    exclusion: 'Aucune : il a une clé du fourgon, ses souliers n’étaient pas prêts avant 0 h 39, et la laine de ses chaussettes est dans les bottes.',
    exclusionPieces: [], liePieces: ['A13', 'C10']
  },
  {
    id: 'hortense', code: 'S5', name: 'Hortense Desrosiers', age: 79, role: 'Institutrice à la retraite, cabine 2', portrait: P('bob', 0.25, { glasses: true }),
    bio: 'Un chapeau à plume, une canne, un crayon rouge. Elle voyage seule. Elle salue pourtant beaucoup de monde, dans ce train.',
    motive: 'Elle a écrit trois lettres au veilleur cet hiver. Il n’a répondu à aucune.',
    alibi: 'Dit qu’elle était dans son lit, et qu’elle ne connaissait pas le veilleur.',
    secret: 'Elle est l’une des rescapés de 1999. L’automne dernier, dans le noir, elle a reconnu la berceuse d’Honoré : c’était lui, leur sauveteur. Elle a retrouvé les dix autres et préparé une surprise pour sa dernière nuit. À 0 h 47, la berceuse s’est arrêtée. Elle a sonné. Personne n’est venu, et elle n’a pas osé se lever.',
    lie: 'Elle affirme qu’elle ne connaissait pas le veilleur.',
    lieReason: 'Elle a promis le silence aux dix autres. Et elle a peur qu’on ne croie pas une vieille dame contre un héros.',
    exclusion: 'À 0:47:30, elle sonne depuis la cabine 2, à 3 minutes du fourgon. Elle n’a pas la clé.',
    exclusionPieces: ['B03', 'A06', 'A04'], liePieces: ['B06']
  },
  {
    id: 'gildas', code: 'S6', name: 'Gildas Oriol', age: 38, role: 'Conducteur de la locomotive', portrait: P('beanie', 0.45),
    bio: 'Il parle à sa locomotive et l’appelle Josiane. Il mâche des réglisses quand il est inquiet. Cette nuit, il a fini le paquet.',
    motive: 'En janvier, Honoré l’a signalé : il roulait trop vite. Il a la clé de toutes les portes.',
    alibi: 'Dit qu’il conduisait, puis qu’il attendait les secours, train arrêté.',
    secret: 'À 1 h 56, la cheffe de bord lui a demandé de reculer d’une longueur de voiture. Elle a parlé de freins gelés, et de n’en rien dire. Il a obéi. C’est interdit, et il le sait.',
    lie: 'Il affirme que le train n’a pas bougé depuis 1 h 12.',
    lieReason: 'Reculer sans prévenir le régulateur peut lui coûter son métier.',
    exclusion: 'Il conduit : sa pédale est pressée à 0:46:20, 0:47:00 et 0:47:40. Train en marche, on ne quitte pas la locomotive.',
    exclusionPieces: ['B13'], liePieces: ['B05']
  },
  {
    id: 'clotilde', code: 'S7', name: 'Clotilde Aubanel', age: 33, role: 'Représentante en matelas, cabine 5', portrait: P('long', 0.5),
    bio: 'Elle vend des matelas dans toute la montagne, et dort très mal. Des cernes, un catalogue, un rire qui s’arrête trop tôt.',
    motive: 'La veste du veilleur était dans sa cabine.',
    alibi: 'Dit avoir dormi toute la nuit, d’une traite.',
    secret: 'Elle est somnambule. Cette nuit, elle s’est réveillée avec la veste d’Honoré sur les épaules, sans savoir comment. Depuis, elle a peur d’avoir tué quelqu’un en dormant.',
    lie: 'Elle affirme n’avoir pas quitté son lit.',
    lieReason: 'Elle a peur d’être coupable sans le savoir.',
    exclusion: 'Sa montre médicale la dit endormie, assise, de 0:43 à 0:56 : elle est au bar, devant un lait chaud. Elle n’a pas la clé.',
    exclusionPieces: ['C12', 'C11', 'A06'], liePieces: ['B07']
  }
];
export const culprit = 'alban';
export const accomplice = 'delphine';
export const statementNodes = { ilan: 'i1', delphine: 'd1', zacharie: 'k1', alban: 'a1', hortense: 'h1', gildas: 'g1', clotilde: 'c1' };

export const timeline = [
  { t: '10/02/1999, 0:47', what: 'Au PK 214, une avalanche couche la voiture 15. Honoré Arvieux en sort douze personnes. Alban Montclar, resté à Saint-Elme, est photographié avec le marteau et laisse croire que c’est lui.', who: ['alban', 'hortense', 'ilan'], src: ['C01', 'C04', 'C02'] },
  { t: '09/02 21:40', what: 'Honoré Arvieux cache Ilan Meskine dans la voiture 15 et pose un plomb sur la porte.', who: ['ilan'], src: ['B04'] },
  { t: '09/02 23:20', what: 'À Saint-Elme, la locomotive passe à l’autre bout : l’avant devient l’arrière.', who: ['gildas'], src: ['B10', 'A14'] },
  { t: '10/02 0:39', what: 'Honoré finit la septième paire, les souliers bordeaux d’Alban Montclar.', who: ['alban'], src: ['A08', 'A09', 'C05'] },
  { t: '10/02 0:41', what: 'Il pose sa veste sur les épaules de Clotilde Aubanel, somnambule, et part pour le fourgon.', who: ['clotilde'], src: ['C12', 'C07', 'A08'] },
  { t: '10/02 0:43', what: 'Alban Montclar le suit, en chaussettes, avec sa propre clé.', who: ['alban'], src: ['C07', 'B06', 'C05'] },
  { t: '10/02 0:47', what: 'Au PK 214, devant la stèle, Alban frappe Honoré avec le marteau de 1999. La casquette et la rose tombent du train.', who: ['alban'], src: ['A12', 'A14', 'B01', 'B08', 'C06'] },
  { t: '10/02 0:50', what: 'Delphine Lachenal efface l’alarme de la porte du fourgon, puis y court.', who: ['delphine'], src: ['C07', 'A07'] },
  { t: '10/02 0:57', what: 'Elle trouve Alban près du corps. Il parle d’un accident.', who: ['delphine', 'alban'], src: ['C07', 'A04'] },
  { t: '10/02 1:12', what: 'Une congère arrête le train.', who: ['gildas'], src: ['A14', 'A01'] },
  { t: '10/02 1:25', what: 'Alban met les bottes de secours et porte le corps au pied du grand sapin.', who: ['alban'], src: ['C07', 'A05', 'C06'] },
  { t: '10/02 1:56', what: 'Delphine fait reculer le train d’une voiture : les traces semblent partir de la 15.', who: ['delphine', 'gildas'], src: ['C08', 'B02', 'B12'] },
  { t: '10/02 2:20', what: 'Zacharie Toussaint trouve le corps.', who: ['zacharie'], src: ['A01'] },
  { t: '10/02 2:35', what: 'On ouvre la voiture 15 : Ilan Meskine est accusé.', who: ['ilan', 'delphine'], src: ['A01', 'B04'] }
];

export const ui = {
  storage: 'sm', brand: ['Le sens de', 'la marche'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Honoré Arvieux, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 7 h, quand le chasse-neige arrive.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#f2c14e" stroke-width="4"/><path d="M82,20 A 15,15 0 1 1 68,36 A 17,17 0 0 0 82,20 Z" fill="#f2c14e"/><rect x="22" y="46" width="76" height="30" rx="7" fill="none" stroke="#e6eef8" stroke-width="4"/><rect x="31" y="54" width="12" height="11" rx="2" fill="#f2c14e"/><rect x="54" y="54" width="12" height="11" rx="2" fill="none" stroke="#e6eef8" stroke-width="2.5"/><rect x="77" y="54" width="12" height="11" rx="2" fill="none" stroke="#e6eef8" stroke-width="2.5"/><circle cx="38" cy="81" r="4.5" fill="#e6eef8"/><circle cx="82" cy="81" r="4.5" fill="#e6eef8"/><path d="M52,95 H30 m7,-6 l-7,6 7,6" fill="none" stroke="#e6eef8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M68,95 H90 m-7,-6 l7,6 -7,6" fill="none" stroke="#e4572e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shortName: 'Le sens de la marche',
  description: 'Le sens de la marche — enquête policière coopérative et connectée, dans un train de nuit bloqué par la neige. Test ADN express, réalité augmentée, plan 3D, appel de la capitaine, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE NATIONALE — PELOTON DE HAUTE MONTAGNE', briefRef: 'Ordre de mission — 10/02/2029, 2 h 40',
  briefContext: 'La capitaine monte avec le chasse-neige. Elle vous joint au 03 53 48 98 00 ; le légiste répond au 03 53 48 98 15.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Honoré Arvieux avant 7 h, quand le chasse-neige arrive : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La capitaine,', briefSign: 'M. Belmas',
  hook: 'Le Nocturne, 10 février 2029. Un train de nuit, une forêt, un mètre de neige. À 1 h 12, une congère l’arrête. À 2 h 20, on trouve le veilleur de nuit mort au pied d’un sapin, en chaussons. Dans la neige, une seule suite de traces. Quarante-trois passagers, un barman, une dame à plume, un homme qui n’a pas de billet. Personne ne peut partir. À 7 h, le chasse-neige arrive, et tout le monde descend.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Honoré Arvieux, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 7 h.',
  acts: ['<b>Acte I — Des chaussons de feutre.</b> Constater, fouiller le bureau du veilleur, examen du corps en appel vidéo, dater le coup.', '<b>Acte II — Le mauvais sens.</b> Les enregistreurs, la réalité augmentée, la fouille à la lampe, l’unique test ADN, l’appel de la capitaine.', '<b>Acte III — Onze réveils.</b> Le message caché, les archives de 1999, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 7 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du train</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'photos à comparer, traces à mesurer, heure à calculer, témoignage à retourner, distance, message caché, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Dans un train, « devant » et « derrière » sont des opinions. Vérifiez-les.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du train'], ['#/plan3d', 'PLAN3D', 'Plan du train en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
