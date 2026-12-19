// Hors antenne — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Hors antenne',
  subtitle: 'Une enquête à Radio Valcroze',
  tagline: 'Les auditeurs l’ont entendu parler jusqu’à 23 h 44. Il était mort depuis 23 h 06.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'VALCROZE-2026-HA',
  truthCode: 'MICRO-D-OR',
  setting: 'Valcroze, ville moyenne fictive d’Auvergne. Radio Valcroze (RVZ), radio locale installée dans un ancien immeuble de trois niveaux et un sous-sol, rue des Tanneurs. La nuit du vendredi 20 au samedi 21 novembre 2026. L’enquête se joue le samedi 21, de 14 h à 18 h, heure où expire la garde à vue du technicien de nuit.',
  playerRole: 'Vous êtes le groupe crime de l’hôtel de police de Valcroze, saisi le samedi 21 novembre 2026 à 14 h par la commissaire Anne Rouvière. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, stations, entreprises et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction.',
  secrets: ['castaing_aveu', 'brunel_aveu', 'Passe le 13', '4 000 par mois', 'Marc Castaing']
};

export const victim = {
  name: 'Damien Royer', age: 51, born: '02/03/1975',
  role: 'Animateur vedette de Radio Valcroze, présentateur de « Nuit blanche », l’émission du vendredi soir (22 h – 1 h).',
  portrait: 'Voix grave, humour piquant, vingt ans d’antenne. Les auditeurs l’adoraient ; à la radio, beaucoup le craignaient. Il savait tout sur tout le monde.',
  discovery: 'Le vendredi 20 novembre 2026, à 23 h 44, l’antenne de Radio Valcroze tombe dans le silence. Le technicien de nuit monte au studio A : il est vide. À 23 h 58, Damien Royer est retrouvé sans vie dans la réserve des disques, aux archives du 2e étage, la statuette du « Micro d’or » à côté de lui. Les auditeurs l’ont entendu à l’antenne jusqu’à 23 h 44. Le médecin du SAMU situe le décès « vers minuit, après sa dernière intervention ».'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Le dernier direct', envelope: 'Enveloppe 1',
    summary: 'Tout le monde l’a entendu jusqu’à 23 h 44. Mais sa montre s’est arrêtée de compter ses pas à 23 h 06, et la voix de 23 h 31 parle d’un invité qui n’était pas là.',
    intro: 'Samedi 21 novembre, 14 h. La radio diffuse une boucle de musique. Au 2e étage, les scellés barrent la porte des archives. Léo Garnier, le technicien de nuit, est en garde à vue depuis la nuit : ses empreintes sont sur la statuette. La commissaire veut un rapport avant 18 h, heure où la garde à vue expire.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir les archives en réalité augmentée, telles qu’elles étaient la nuit du crime.', 'Répondre à l’appel vidéo de la légiste et choisir quoi examiner.', 'Établir l’heure réelle de la mort.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — La porte de secours', envelope: 'Enveloppe 2',
    summary: 'Damien Royer est mort à 23 h 06. Le « direct » de 23 h 31 était un enregistrement glissé dans l’automate. Le directeur a un alibi parfait… à partir de 23 h 28.',
    intro: 'Samedi, 15 h. L’automate de diffusion a livré son journal. La porte coupe-feu du 2e étage aussi. La commissaire Rouvière va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Comprendre qui a programmé le faux direct, et quand.', 'Tourner le plan du bâtiment en 3D : qui pouvait entrer sans être filmé ?', 'Fouiller à la lampe le palier de secours, et lancer l’unique test ADN.', 'Répondre à l’appel du commissariat : vos réponses ont des conséquences.'],
    gate: 'entree'
  },
  {
    id: 3, title: 'Acte III — Hors antenne', envelope: 'Enveloppe 3',
    summary: 'Les banques, le serveur, le manteau saisi : identifier qui a ouvert la porte, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Samedi, 16 h 45. Les réquisitions bancaires sont arrivées, le serveur a parlé, et une perquisition vient de rapporter un manteau. Le directeur de la radio a accepté un dernier entretien… filmé.',
    objectives: ['Exploiter les relevés bancaires et le journal du serveur.', 'Rejouer les trajets de la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Constatations, bâtiment, plan 3D, perquisitions. Vous dirigez les fouilles.' },
  { id: 'scientifique', name: 'Légiste', icon: '●', desc: 'Corps, autopsie en appel vidéo, analyses, test ADN. Vous seule entrez à l’IML.' },
  { id: 'interrogatoire', name: 'Enquêtrice', icon: '■', desc: 'Auditions et témoins. Les gens de la radio vous parlent.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Badges, automate de diffusion, téléphonie, banques. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Enquêtrice', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Enquêtrice (■).' }, { id: 'B', name: 'Enquêteur B — Légiste et Analyste', desc: 'Pièces marquées B. Rôles : Légiste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Bâtiment, perquisitions, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Constatations, bâtiment, plan 3D, perquisitions.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, autopsie, analyses, test ADN.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Badges, automate, téléphonie, banques.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'hall', name: 'Hall d’accueil', desc: 'Rez-de-chaussée, entrée principale rue des Tanneurs, portique à badge, caméra, banque d’accueil du veilleur.' },
  { id: 'regie', name: 'Régie technique', desc: 'Rez-de-chaussée, derrière le hall : la console qui surveille l’antenne. Poste du technicien de nuit.' },
  { id: 'studioA', name: 'Studio A', desc: '1er étage. Studio des directs, l’animateur y pilote seul sa console.' },
  { id: 'studioB', name: 'Studio B', desc: '1er étage, à côté de la rédaction : studio des flashs d’information.' },
  { id: 'archives', name: 'Archives et réserve des disques', desc: '2e étage, porte à badge. Une salle de consultation, puis la réserve des disques, sans fenêtre.' },
  { id: 'prog', name: 'Bureau de la programmation', desc: '2e étage, voisin des archives et du palier de secours. Le poste PROG-2 pilote l’automate de diffusion.' },
  { id: 'secours', name: 'Escalier de secours', desc: 'Escalier métallique extérieur, côté impasse du Four. Porte coupe-feu au 2e : barre anti-panique, elle ne s’ouvre que de l’intérieur.' },
  { id: 'impasse', name: 'Impasse du Four', desc: 'Ruelle sans caméra derrière la radio, au pied de l’escalier de secours.' },
  { id: 'brasserie', name: 'Brasserie du Théâtre', desc: 'Place du Théâtre, à 4 minutes à pied de l’impasse du Four.' }
];

export const travel = [
  { from: 'archives', to: 'prog', km: 0, min: 1, mode: 'à pied (couloir du 2e)' },
  { from: 'archives', to: 'studioB', km: 0, min: 2, mode: 'à pied (escalier intérieur)' },
  { from: 'archives', to: 'studioA', km: 0, min: 2, mode: 'à pied (escalier intérieur)' },
  { from: 'archives', to: 'regie', km: 0, min: 3, mode: 'à pied (escalier intérieur)' },
  { from: 'archives', to: 'impasse', km: 0, min: 3, mode: 'à pied (palier, porte coupe-feu, escalier de secours)' },
  { from: 'impasse', to: 'brasserie', km: 0.3, min: 4, mode: 'à pied' },
  { from: 'hall', to: 'brasserie', km: 0.3, min: 4, mode: 'à pied' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'castaing', code: 'S1', name: 'Olivier Castaing', age: 46, role: 'Directeur de Radio Valcroze', portrait: P('default', 0.4, { glasses: true }),
    bio: 'Directeur de l’association qui porte la radio depuis 2018. Costume sombre, manteau bleu marine, poignée de main ferme. C’est lui qui a remis à Damien Royer le « Micro d’or » des radios locales, en 2019.',
    motive: 'Il détournait les subventions de la radio par les fausses factures d’une société écran, Studio Lumen. Damien Royer l’avait découvert et le faisait payer : 4 000 € par mois.',
    alibi: 'Dit avoir quitté la radio à 22 h 31, s’être promené en ville, puis avoir dîné à la Brasserie du Théâtre à partir de 23 h 25.',
    secret: 'Sorti par l’entrée principale à 22 h 31, il est revenu par l’escalier de secours ; Sylvie Brunel lui a ouvert la porte coupe-feu à 23 h 02. Aux archives, à 23 h 06, pendant le rendez-vous de chantage, il a frappé Damien Royer avec le Micro d’or. Il est ressorti par le même escalier à 23 h 19.',
    lie: 'Il affirme n’être jamais revenu dans le bâtiment après 22 h 31.',
    lieReason: 'Cacher sa présence aux archives à 23 h 06.',
    exclusion: 'Aucune : son alibi ne commence qu’à 23 h 28 ; la porte coupe-feu s’ouvre de l’intérieur à 23 h 02 et à 23 h 19 ; son bouton de manteau est sur le palier de secours.',
    exclusionPieces: [], liePieces: ['B03', 'C05']
  },
  {
    id: 'brunel', code: 'S2', name: 'Sylvie Brunel', age: 44, role: 'Responsable de la programmation', portrait: P('bob', 0.35),
    bio: 'Vingt ans de radio. Elle connaît l’automate de diffusion mieux que l’éditeur du logiciel. Compagne d’Olivier Castaing, ce que presque personne ne sait à la radio.',
    motive: 'Elle aimait Castaing, et Royer menaçait de tout faire tomber : la radio, son compagnon, son poste.',
    alibi: 'Dit avoir quitté la radio vers 22 h et être rentrée chez elle.',
    secret: 'Elle est restée dans son bureau du 2e. À 23 h 02, elle a ouvert la porte coupe-feu à Castaing. À 23 h 24, depuis le poste PROG-2, elle a programmé le troisième segment de l’émission du vendredi 13 novembre, diffusé à 23 h 31 comme un direct. Elle est sortie par le hall à 23 h 52.',
    lie: 'Elle affirme avoir quitté la radio vers 22 h.',
    lieReason: 'Cacher qu’elle était au 2e étage pendant le crime et qu’elle a fabriqué le faux direct.',
    exclusion: 'N’a pas frappé : elle ne quitte pas l’étage, mais aucun élément ne la place dans la réserve à 23 h 06. Elle est la complice.',
    exclusionPieces: ['C09'], liePieces: ['A05', 'C02']
  },
  {
    id: 'garnier', code: 'S3', name: 'Léo Garnier', age: 31, role: 'Technicien de nuit', portrait: P('messy', 0.5),
    bio: 'Technicien depuis quatre ans. Seul en régie technique toutes les nuits du vendredi. Placé en garde à vue à 2 h 10 : ses empreintes sont sur le Micro d’or.',
    motive: 'Royer l’humiliait à l’antenne et avait demandé son renvoi pour un « blanc » de dix secondes en octobre.',
    alibi: 'Dit ne pas avoir quitté la régie technique de la soirée, jusqu’au silence de 23 h 44.',
    secret: 'À 23 h 15, il est monté aux archives chercher un disque pour la nuit, sans prévenir personne : quitter la régie est une faute. Il a vu de la lumière sous la porte de la réserve, et il est redescendu. Ses empreintes datent de l’après-midi : il a porté la statuette du studio A aux archives à 16 h.',
    lie: 'Il affirme ne pas avoir quitté la régie technique avant 23 h 44.',
    lieReason: 'Une absence de poste vaut le renvoi, et il avait peur d’être accusé.',
    exclusion: 'À sa console de 23 h 00 à 23 h 14 (journal de la régie, actions toutes les deux minutes) : il ne peut pas être aux archives à 23 h 06. Ses empreintes datent du déplacement de 16 h.',
    exclusionPieces: ['A14', 'A12'], liePieces: ['A05']
  },
  {
    id: 'dupuy', code: 'S4', name: 'Margaux Dupuy', age: 36, role: 'Productrice de « Nuit blanche »', portrait: P('long', 0.3),
    bio: 'Elle prépare l’émission, les invités, les sujets. Elle travaille depuis la rédaction du 1er pendant le direct et parle à Royer par messagerie.',
    motive: 'Royer s’attribuait son travail et bloquait le projet d’émission qu’elle portait depuis deux ans.',
    alibi: 'Dit être sortie fumer dans la cour de 23 h 00 à 23 h 10, puis être restée à la rédaction.',
    secret: 'Elle avait déposé, la veille, une lettre de démission qu’elle n’a jamais envoyée.',
    lie: 'Aucun mensonge sur la soirée ; elle cache seulement sa démission.',
    exclusion: 'Dans la cour, zone fumeurs, de 23 h 00 à 23 h 10 : registre de la caméra de la cour.',
    exclusionPieces: ['B06'], liePieces: []
  },
  {
    id: 'valade', code: 'S5', name: 'Thomas Valade', age: 38, role: 'Journaliste, présentateur des flashs', portrait: P('default', 0.55, { beard: true }),
    bio: 'Le seul journaliste de nuit. Ancien de la presse quotidienne, il ronge son frein à la radio.',
    motive: 'Royer avait découvert qu’il avait recopié des papiers d’une agence et menaçait de le dire à l’antenne.',
    alibi: 'Dit avoir présenté le flash de 23 h en direct du studio B, puis être resté à la rédaction.',
    secret: 'Il avait effectivement recopié trois dépêches en octobre.',
    lie: 'Il affirme ne pas avoir parlé à Royer de la soirée.',
    lieReason: 'Ne pas avouer la dispute de 21 h 50 sur ses papiers recopiés.',
    exclusion: 'En direct au studio B de 23 h 00 à 23 h 06 min 30 s ; il faut 2 minutes pour gagner les archives : pas avant 23 h 08.',
    exclusionPieces: ['A10', 'B05'], liePieces: ['A08']
  },
  {
    id: 'benali', code: 'S6', name: 'Rachid Benali', age: 58, role: 'Veilleur de nuit', portrait: P('bald', 0.6),
    bio: 'Vingt-deux ans à la banque d’accueil. Il connaît chaque voix de la radio. Royer l’avait fait passer de jour à nuit, l’an dernier.',
    motive: 'La rancune d’avoir été relégué de nuit à cause d’une plaisanterie de Royer à l’antenne.',
    alibi: 'Dit ne pas avoir quitté la banque d’accueil, sauf pour accompagner l’invitée au studio A vers 23 h 20.',
    secret: 'Il a reçu à 23 h 35 un appel du directeur au standard, chose qui n’arrive jamais.',
    lie: 'Aucun mensonge.',
    exclusion: 'Au hall toute la soirée (registre de la caméra du hall), sauf de 23 h 20 à 23 h 26 avec Élodie Vernet.',
    exclusionPieces: ['B06'], liePieces: []
  },
  {
    id: 'vernet', code: 'S7', name: 'Élodie Vernet', age: 42, role: 'Romancière, invitée de l’émission', portrait: P('updo', 0.45),
    bio: 'Autrice de romans noirs, invitée ce soir-là pour son dernier livre, que Royer avait éreinté à l’antenne en septembre.',
    motive: 'Royer avait ridiculisé son livre et sa vie privée devant toute la région.',
    alibi: 'Dit être repartie en taxi à 22 h 45, puis revenue vers 23 h 20 chercher son écharpe oubliée au studio A.',
    secret: 'Pendant l’interview, Royer lui avait glissé hors antenne qu’il « savait des choses » sur son éditeur.',
    lie: 'Elle affirme que l’interview s’est passée « dans la bonne humeur ».',
    lieReason: 'Ne pas paraître avoir un compte à régler.',
    exclusion: 'En taxi puis à son hôtel de 22 h 45 à 23 h 12 (reçu du taxi), revenue à 23 h 20 accompagnée du veilleur.',
    exclusionPieces: ['B08'], liePieces: ['A08']
  }
];
export const culprit = 'castaing';
export const accomplice = 'brunel';
export const statementNodes = { castaing: 'o1', brunel: 'b1', garnier: 'g1', dupuy: 'm1', valade: 't1', benali: 'r1', vernet: 'e1' };

export const timeline = [
  { t: '20/11 16:00', what: 'Léo Garnier porte le Micro d’or du studio A aux archives, pour la photo du site.', who: ['garnier'], src: ['A12'] },
  { t: '20/11 21:40', what: 'Sylvie Brunel entre par le hall (badge).', who: ['brunel'], src: ['A05'] },
  { t: '20/11 21:50', what: 'Dispute entre Royer et Thomas Valade dans le couloir du 1er.', who: ['valade'], src: ['A08'] },
  { t: '20/11 22:00', what: 'Début de « Nuit blanche » en direct du studio A.', who: [], src: ['A10'] },
  { t: '20/11 22:10', what: 'Interview d’Élodie Vernet (jusqu’à 22 h 40).', who: ['vernet'], src: ['A10'] },
  { t: '20/11 22:31', what: 'Olivier Castaing sort par l’entrée principale (badge, caméra du hall).', who: ['castaing'], src: ['A05', 'B06'] },
  { t: '20/11 22:45', what: 'Élodie Vernet repart en taxi.', who: ['vernet'], src: ['B08', 'B06'] },
  { t: '20/11 23:00', what: 'Royer lance le magazine enregistré de 30 minutes. Flash de Valade au studio B. Margaux Dupuy sort fumer dans la cour.', who: ['valade', 'dupuy'], src: ['A10', 'B02', 'B06'] },
  { t: '20/11 23:01', what: 'Deux cafés au distributeur du 2e, badge de Royer.', who: [], src: ['C13'] },
  { t: '20/11 23:02', what: 'La porte coupe-feu du 2e s’ouvre de l’intérieur 30 secondes : Brunel fait entrer Castaing.', who: ['castaing', 'brunel'], src: ['B03'] },
  { t: '20/11 23:03', what: 'Royer badge aux archives ; Castaing l’y rejoint.', who: ['castaing'], src: ['A05'] },
  { t: '20/11 23:06', what: 'Castaing frappe Royer avec le Micro d’or. La montre de Royer détecte une chute brutale.', who: ['castaing'], src: ['A09', 'B01'] },
  { t: '20/11 23:15', what: 'Léo Garnier badge aux archives, voit de la lumière sous la porte de la réserve, redescend.', who: ['garnier'], src: ['A05'] },
  { t: '20/11 23:19', what: 'Castaing ressort par la porte coupe-feu et l’escalier de secours.', who: ['castaing'], src: ['B03'] },
  { t: '20/11 23:20', what: 'Élodie Vernet revient chercher son écharpe, accompagnée du veilleur.', who: ['vernet', 'benali'], src: ['B08', 'B06'] },
  { t: '20/11 23:24', what: 'Brunel programme, depuis PROG-2, le segment 3 du 13 novembre.', who: ['brunel'], src: ['B02', 'C02'] },
  { t: '20/11 23:28', what: 'Castaing paie à la Brasserie du Théâtre.', who: ['castaing'], src: ['B07'] },
  { t: '20/11 23:31', what: 'L’automate diffuse l’enregistrement du 13 novembre comme un direct.', who: ['brunel'], src: ['B02', 'A07'] },
  { t: '20/11 23:35', what: 'Castaing appelle le standard de la radio.', who: ['castaing'], src: ['B09'] },
  { t: '20/11 23:44', what: 'Fin du fichier, silence antenne.', who: [], src: ['B02'] },
  { t: '20/11 23:52', what: 'Sylvie Brunel sort par le hall.', who: ['brunel'], src: ['A05', 'B06'] },
  { t: '20/11 23:58', what: 'Garnier et Dupuy découvrent Royer dans la réserve des disques.', who: ['garnier', 'dupuy'], src: ['A01', 'A05'] },
  { t: '21/11 02:10', what: 'Léo Garnier placé en garde à vue (empreintes sur la statuette).', who: ['garnier'], src: ['A11'] }
];

export const ui = {
  storage: 'ha', brand: ['Hors', 'antenne'],
  deviceCode: 'TEL',
  goal: 'Identifier l’assassin de Damien Royer, sa complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, fin de la garde à vue.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#d94b3d" stroke-width="4"/><rect x="48" y="26" width="24" height="44" rx="12" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M38,58 q0,24 22,24 q22,0 22,-24 M60,82 v12 M46,94 h28" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linecap="round"/><path d="M20,40 q-8,20 0,40 M100,40 q8,20 0,40" fill="none" stroke="#d94b3d" stroke-width="3"/></svg>',
  shortName: 'Hors antenne',
  description: 'Hors antenne — enquête policière coopérative et connectée à Radio Valcroze. Test ADN express, réalité augmentée, plan 3D, appel du commissariat, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'HÔTEL DE POLICE DE VALCROZE — GROUPE CRIME', briefRef: 'Note de saisine — 21/11/2026, 14 h 00',
  briefContext: 'Damien Royer, animateur de Radio Valcroze, a été retrouvé mort aux archives de la radio à 23 h 58. Les auditeurs l’ont entendu jusqu’à 23 h 44. Le technicien de nuit est en garde à vue : ses empreintes sont sur l’arme. La commissaire n’est pas convaincue. Elle vous joint au 03 53 48 20 00 ; l’IML répond au 03 53 48 40 21.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Damien Royer avant 18 h, fin de la garde à vue de Léo Garnier : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La commissaire divisionnaire,', briefSign: 'A. Rouvière',
  hook: 'Valcroze, Radio Valcroze, nuit du 20 au 21 novembre 2026. L’animateur vedette parle à l’antenne jusqu’à 23 h 44, puis plus rien. On le retrouve aux archives. Un technicien est en garde à vue. Vous avez jusqu’à 18 h pour trouver la vérité.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Damien Royer, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — Le dernier direct.</b> Constater, revoir les archives en réalité augmentée, autopsie en appel vidéo, dater la mort.', '<b>Acte II — La porte de secours.</b> L’automate, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la commissaire.', '<b>Acte III — Hors antenne.</b> Banques, serveur, reconstitution avec les téléphones, aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan de la radio</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'montre connectée, journal d’automate de diffusion, porte coupe-feu, badges, réalité augmentée, plan 3D, test ADN, relevés bancaires, frise, reconstitution, aveu filmé, procès…',
  tips: ['Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Quand la commissaire appelle, réfléchissez avant de répondre : chaque réponse a des conséquences.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan de la radio'], ['#/plan3d', 'PLAN3D', 'Plan du bâtiment en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
