// En double aveugle — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'En double aveugle',
  subtitle: 'Une enquête au laboratoire Valombre',
  tagline: 'Un badge, ce n’est pas une personne.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'VALOMBRE-2030-DA',
  truthCode: 'ETIQUETTE-1971',
  setting: 'Le laboratoire Valombre, à Montcerny, fabrique un médicament contre la maladie de Sorgue, qui endort les mains, puis les bras. 212 malades l’essaient depuis janvier : l’essai Matin. La moitié reçoit le vrai médicament, l’autre moitié une copie sans rien dedans, et personne ne sait qui a quoi. Ni les malades, ni les médecins. Cela s’appelle un essai « en double aveugle ». Jeudi soir, le pharmacien qui gardait ce secret a été trouvé mort dans la zone stérile. L’alarme a tout verrouillé. L’enquête se joue la nuit du vendredi 15 novembre 2030, de 2 h à 6 h du matin : à 6 h, les portes s’ouvrent, et les médicaments partent au feu.',
  playerRole: 'Vous êtes l’équipe d’inspection de l’Agence du médicament. Vous êtes arrivés par surprise, jeudi, à 23 h 31, quelques minutes avant l’alarme. Les portes se sont fermées derrière vous. Vous êtes donc les seuls, dans ce bâtiment, que personne ne peut soupçonner. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, le laboratoire, la maladie, le médicament et les numéros de ce jeu sont fictifs. Les essais en double aveugle, eux, existent : c’est grâce à eux, et aux malades qui acceptent de ne pas savoir, qu’on trouve de vrais médicaments. Les appareils, les poids et les températures sont ceux du jeu.',
  secrets: ['quentin_aveu', 'noemie_aveu', 'YSE VA', 'Ysé', 'Aumont', 'remis les boîtes', 'gilet vert, bien fermé']
};

export const victim = {
  name: 'Barnabé Cordier', age: 59, born: '22/06/1971',
  role: 'Pharmacien de l’essai Matin. Il était le seul à garder le code : la liste qui dit quel malade reçoit le vrai médicament.',
  portrait: 'Des lunettes très épaisses, un gilet vert, une étiqueteuse à la ceinture. Il collait des étiquettes sur tout : les portes, les tiroirs, son sandwich (« Sandwich de B. C. Ne pas analyser »). Quand on se moquait, il répondait : « Une étiquette, c’est une promesse. » Il appelait tout le monde monsieur ou mademoiselle. Il connaissait par cœur les 212 numéros, et il souhaitait leur anniversaire aux boîtes.',
  discovery: 'Jeudi 14 novembre 2030, à 23 h 38, le préparateur de nuit, Sacha Rozier, 31 ans, ouvre la chambre tiède de la zone stérile. Barnabé Cordier est assis par terre, contre les étagères. Il est mort. Son corps est encore chaud. La machine de la porte dit qu’il était sorti à 23 h 10. Elle dit aussi que, depuis 23 h 14, il n’y avait qu’une seule personne dans la zone : Sacha Rozier. L’alarme a tout fermé. Personne ne peut entrer, personne ne peut sortir. La police attend dehors, derrière la vitre, avec un thermos.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Trente-sept degrés', envelope: 'Enveloppe 1',
    summary: 'Un corps encore chaud, un badge qui est sorti sans revenir, et un tube oublié sur une table : établir à quelle heure Barnabé Cordier a vraiment cessé de travailler.',
    intro: 'Vendredi 15 novembre, 2 h du matin. Les couloirs sont blancs, les portes sont rouges, et tout le monde parle bas. Au téléphone, une voix de femme, très réveillée : « Constance Valcombe, procureure de nuit. Mes policiers sont devant la vitre. Vous, vous êtes derrière. Alors, l’enquête, c’est vous. À 6 h, les portes s’ouvrent, un camion vient brûler tous les médicaments de l’essai, et j’emmène Sacha Rozier. Sauf si vous me donnez une bonne raison de ne pas le faire. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller le bureau de Barnabé Cordier, de très près.', 'Répondre à l’appel vidéo de la légiste et choisir quoi examiner.', 'Calculer à quelle heure le tube est sorti du congélateur.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — Un badge n’est pas une personne', envelope: 'Enveloppe 2',
    summary: 'À 22 h 52, Barnabé Cordier a sorti un tube du froid, et il ne l’a jamais rangé. Son badge, lui, est sorti dix-huit minutes plus tard. Reste à trouver qui l’a porté, et qui était avec lui.',
    intro: 'Vendredi, 3 h 15. À 22 h 52, Sacha Rozier était sur le quai, à l’autre bout du bâtiment. Il n’a tué personne. Mais alors, qui est sorti à 23 h 10, avec le badge d’un mort ? Vous avez obtenu le journal complet de la porte. La procureure va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Trouver comment Barnabé Cordier est mort, et qui l’a vraiment vu sortir.', 'Revoir la salle de préparation telle qu’elle était à 23 h, en réalité augmentée.', 'Fouiller la salle des machines à la lampe, entrer cinq minutes dans la zone stérile, et lancer l’unique test ADN.', 'Répondre à l’appel de la procureure : vos réponses ont des conséquences.'],
    gate: 'secours'
  },
  {
    id: 3, title: 'Acte III — En double aveugle', envelope: 'Enveloppe 3',
    summary: 'Deux courbes qui se croisent, deux boîtes qui ont changé de nom, et une étiquette que personne n’a su lire : comprendre ce que Barnabé Cordier voulait dire, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Vendredi, 4 h 45. Un badge que personne ne porte jamais est entré dans la zone, jeudi, à 22 h 41. Le règlement est clair : quand le gardien du code meurt, l’inspection a le droit d’ouvrir l’enveloppe. Vous l’ouvrez à quatre mains. C’est une simple feuille. 212 lignes, et deux lettres. Il y a des gens qui auraient donné très cher pour la lire. Il y en a un qui l’a lue de travers.',
    objectives: ['Lire le code, et suivre les malades 117 et 118.', 'Trouver qui a présenté le badge du mort.', 'Rejouer la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 6 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de mission', icon: '▲', desc: 'Lieux, plan 3D, fouilles. Vous autorisez les entrées dans la zone stérile.' },
  { id: 'scientifique', name: 'Biologiste', icon: '●', desc: 'Corps, examen en vidéo, analyses, test ADN. Vous seul entrez dans la chambre tiède.' },
  { id: 'interrogatoire', name: 'Médiateur', icon: '■', desc: 'Auditions, témoins et carnets. On vous parle facilement.' },
  { id: 'archives', name: 'Contrôleur', icon: '◆', desc: 'Badges, journaux, courbes, archives. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de mission et Médiateur', desc: 'Pièces marquées A. Rôles : Chef de mission (▲) et Médiateur (■).' }, { id: 'B', name: 'Enquêteur B — Biologiste et Contrôleur', desc: 'Pièces marquées B. Rôles : Biologiste (●) et Contrôleur (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de mission et Contrôleur', desc: 'Lieux, fouilles, et une partie des relevés. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Biologiste', desc: 'Corps, analyses, et une partie des relevés. Rôle ●.' }, { id: 'interrogatoire', name: 'Médiateur', desc: 'Auditions, témoins, et une partie des relevés. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de mission', desc: 'Lieux, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Biologiste', desc: 'Corps, examen vidéo, analyses, test ADN.' }, { id: 'interrogatoire', name: 'Médiateur', desc: 'Auditions, témoins et carnets.' }, { id: 'archives', name: 'Contrôleur', desc: 'Badges, journaux, courbes, archives.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'hall', name: 'Hall d’accueil', desc: 'La grande porte vitrée, un comptoir, une plante qui a soif. Une caméra filme tout. Poste 30 01.' },
  { id: 'direction', name: 'Bureau de la directrice', desc: 'Un canapé, une bouilloire, beaucoup de dossiers. Sa seule porte donne sur le hall. Poste 30 02.' },
  { id: 'pharmacien', name: 'Bureau de Barnabé Cordier', desc: 'Tout y porte une étiquette. Même la fenêtre : « Fenêtre ». Poste 30 10.' },
  { id: 'reception', name: 'Réception des échantillons', desc: 'Un comptoir, une machine qui lit les tubes, et un tiroir dans le mur, qui communique avec la zone stérile. Poste 30 04.' },
  { id: 'quai', name: 'Quai de livraison', desc: 'Des palettes, une grille, un froid de novembre. Poste 30 05.' },
  { id: 'couloir', name: 'Couloir arrière', desc: 'Un long couloir blanc, sans caméra. Au mur, une boîte rouge. Au sol, une grille d’aération.' },
  { id: 'medecin', name: 'Bureau du médecin', desc: 'Une table d’examen, un téléphone, un grand calendrier. Il donne sur le couloir arrière. Poste 30 03.' },
  { id: 'donnees', name: 'Salle des données', desc: 'Des écrans, des courbes, un vélo d’appartement. Une porte à badge. Poste 30 06.' },
  { id: 'technique', name: 'Salle des machines', desc: 'Au sous-sol : les ventilateurs qui font l’air de la zone. Ça souffle, ça vibre, et parfois, ça chante. Poste 30 07.' },
  { id: 'sas', name: 'Sas d’habillage', desc: 'On y met une blouse, un masque, des gants, et on badge. C’est la seule porte de la zone stérile.' },
  { id: 'preparation', name: 'Salle de préparation', desc: 'Zone stérile. Des hottes, des tubes, un sol bleu ciel. Le grand congélateur ronronne à moins quatre-vingts. Poste 30 08.' },
  { id: 'etuve', name: 'Chambre tiède', desc: 'Zone stérile. Une petite pièce où il fait 37 degrés, jour et nuit. Les cellules s’y croient dans un ventre.' },
  { id: 'remplissage', name: 'Salle de remplissage', desc: 'Zone stérile. Une machine y remplit les flacons, un par un, avec un petit bruit de baiser.' }
];

export const travel = [
  { from: 'hall', to: 'direction', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'pharmacien', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'reception', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'couloir', km: 0, min: 1, mode: 'à pied' },
  { from: 'hall', to: 'quai', km: 0, min: 2, mode: 'à pied' },
  { from: 'couloir', to: 'medecin', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'donnees', km: 0, min: 1, mode: 'à pied, avec un badge' },
  { from: 'couloir', to: 'technique', km: 0, min: 2, mode: 'par l’escalier' },
  { from: 'couloir', to: 'sas', km: 0, min: 1, mode: 'à pied' },
  { from: 'sas', to: 'preparation', km: 0, min: 2, mode: 'le temps de mettre la blouse' },
  { from: 'sas', to: 'remplissage', km: 0, min: 2, mode: 'le temps de mettre la blouse' },
  { from: 'preparation', to: 'etuve', km: 0, min: 1, mode: 'dans la zone' },
  { from: 'preparation', to: 'remplissage', km: 0, min: 1, mode: 'dans la zone' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'sacha', code: 'S1', name: 'Sacha Rozier', age: 31, role: 'Préparateur de nuit', portrait: P('messy', 0.45),
    bio: 'La nuit, il remplit les flacons et il prépare les boîtes. Il a de l’encre jaune sur les doigts, et il la cache quand on le regarde. Il s’excuse souvent, même auprès des portes.',
    motive: 'Jeudi, à 22 h 25, on l’a entendu se disputer avec Barnabé Cordier. Et il était seul dans la zone quand on a trouvé le corps.',
    alibi: 'Dit qu’il a rangé de la glace sur le quai, puis qu’il est revenu travailler à 23 h 14.',
    secret: 'Sur chaque boîte, avant de la fermer, il dessine un petit soleil sous le couvercle, avec le numéro du malade au milieu. C’est interdit : une boîte de l’essai doit être toute blanche. « Ils ne savent pas si le médicament est vrai. Le soleil, lui, il est vrai. »',
    lie: 'Il affirme qu’il n’écrit jamais rien sur les boîtes, et que la dispute portait sur le ménage.',
    lieReason: 'Un dessin sur une boîte, c’est un renvoi. Et peut-être un essai à recommencer.',
    exclusion: 'À 22 h 49, il signe un bon de livraison sur le quai, à six minutes de la salle de préparation. Sa sortie de la zone est notée à 22 h 31, sa rentrée à 23 h 14.',
    exclusionPieces: ['B02', 'B13', 'C12'], liePieces: ['A10', 'C06']
  },
  {
    id: 'felicie', code: 'S2', name: 'Félicie Boissière', age: 57, role: 'Directrice du laboratoire', portrait: P('bob', 0.3, { glasses: true }),
    bio: 'Elle connaît le prix de chaque flacon, et le prénom de chaque femme de ménage. Toujours la première arrivée, toujours la dernière partie. Le même manteau depuis trois hivers.',
    motive: 'Si l’essai s’arrête, le laboratoire ferme. Et elle a une clé de la boîte rouge.',
    alibi: 'Dit qu’elle était en réunion vidéo, dans son bureau, puis qu’elle allait rentrer chez elle.',
    secret: 'Elle n’a plus de chez elle. En mai, l’argent manquait pour finir l’essai : elle a vendu sa maison. Depuis, elle dort sur le canapé de son bureau et se lave dans les vestiaires. Elle n’en a parlé à personne.',
    lie: 'Elle affirme qu’elle rentre chez elle tous les soirs.',
    lieReason: 'Un laboratoire dont la directrice dort sur un canapé, ça n’inspire pas confiance.',
    exclusion: 'De 22 h 30 à 23 h 20, elle parle à neuf personnes, en vidéo, et la réunion est enregistrée. La porte de son bureau ne s’ouvre pas. Sa clé de la boîte rouge n’a pas quitté le coffre.',
    exclusionPieces: ['C13', 'C12', 'C07'], liePieces: ['B11', 'B06']
  },
  {
    id: 'leandre', code: 'S3', name: 'Léandre Dubreuil', age: 64, role: 'Gardien de nuit', portrait: P('bald', 0.25, { beard: true }),
    bio: 'Vingt-neuf ans de rondes. Il connaît le bâtiment les yeux fermés, et il en est très fier. Il salue tout le monde par son nom avant même qu’on ait tourné le coin du couloir.',
    motive: 'En octobre, Barnabé Cordier lui a conseillé d’arrêter les rondes. Il l’a très mal pris.',
    alibi: 'Dit qu’il a fait sa ronde, puis qu’il était à son comptoir, et qu’il a vu Barnabé Cordier sortir.',
    secret: 'Il devient aveugle. Depuis deux ans, il ne voit plus que des taches. Il reconnaît les gens à leurs pas. Il lui manque dix mois pour la retraite. Barnabé lui collait des étiquettes en relief sur les boutons de l’ascenseur.',
    lie: 'Il affirme qu’il a vu Barnabé Cordier sortir à 23 h 10, « comme je vous vois ».',
    lieReason: 'Un gardien qui ne voit pas, on le remplace.',
    exclusion: 'À 22 h 49, il ouvre la grille du quai, avec Sacha. À 22 h 58, la caméra du hall le voit revenir. Il n’a pas de badge pour la zone, ni de clé de la boîte rouge.',
    exclusionPieces: ['B13', 'C12', 'A06'], liePieces: ['B06', 'B03']
  },
  {
    id: 'gisele', code: 'S4', name: 'Gisèle Castan', age: 49, role: 'Technicienne de l’air', portrait: P('updo', 0.55),
    bio: 'Elle fait tourner les ventilateurs, et elle sait à l’oreille lequel est enrhumé. Elle recoud les boutons de tout le laboratoire. Elle rougit si on lui demande ce qu’elle fait, seule, le soir, au sous-sol.',
    motive: 'Elle a un badge pour la zone. Et le micro de sa salle, dit-elle, est tombé en panne ce soir-là. Quel hasard.',
    alibi: 'Dit qu’elle était seule dans la salle des machines, et que personne ne peut le confirmer.',
    secret: 'Elle chante. De l’opéra, au milieu des ventilateurs, là où personne n’entend. Le micro qui surveille les moteurs a tout enregistré. Une seule personne le savait : Barnabé, qui descendait parfois s’asseoir dans l’escalier.',
    lie: 'Elle affirme que le micro de la salle des machines est en panne.',
    lieReason: 'Elle préfère être suspecte que ridicule.',
    exclusion: 'Le micro marchait très bien : elle chante, sans s’arrêter, de 22 h 40 à 23 h 08.',
    exclusionPieces: ['C01', 'B02'], liePieces: ['B07']
  },
  {
    id: 'quentin', code: 'S5', name: 'Dr Quentin Kerloch', age: 52, role: 'Médecin de l’essai', portrait: P('default', 0.35),
    bio: 'Il reçoit les 212 malades chaque mois, et il n’a jamais eu une minute de retard. Des souliers de cuir bien cirés, une voix qui rassure. Il n’a pas le droit d’approcher les médicaments : c’est la règle.',
    motive: 'En août, il a lu en cachette une page du code. Il a échangé deux boîtes, pour que sa fille reçoive le vrai médicament. Barnabé Cordier s’en était aperçu.',
    alibi: 'Dit qu’il était au téléphone avec l’hôpital, dans son bureau, de 22 h 36 à 23 h 08.',
    secret: 'La malade 117 s’appelle Ysé Aumont. Elle a 19 ans, elle jouait du piano, et c’est sa fille. En lisant le code à l’envers, il lui a donné sept semaines de faux médicament. Barnabé a remis les boîtes à leur place, sans rien dire. Le 14 novembre, Quentin Kerloch a tué l’homme qui avait sauvé sa fille.',
    lie: 'Il affirme qu’il n’est jamais entré dans la zone, et qu’il ne connaît les malades que par leur numéro.',
    lieReason: 'Cacher l’échange des boîtes, et ce qu’il a fait pour le cacher.',
    exclusion: 'Aucune : il a l’autre clé de la boîte rouge, il a mis l’hôpital en attente pendant vingt-huit minutes, et son souffle est resté dans un masque.',
    exclusionPieces: [], liePieces: ['A13', 'C13', 'C10']
  },
  {
    id: 'noemie', code: 'S6', name: 'Noémie Valmy', age: 27, role: 'Technicienne de réception', portrait: P('long', 0.4),
    bio: 'Elle reçoit les tubes, les lit, les range. Elle rend service à tout le monde, toujours, avant même qu’on lui demande. Depuis cette nuit, elle ne lâche plus la poignée d’un certain tiroir.',
    motive: 'Son bureau est le plus proche de la zone. Et elle dit être la dernière à avoir vu Barnabé Cordier vivant.',
    alibi: 'Dit qu’elle lisait des tubes à la réception, et qu’elle a vu Barnabé Cordier passer à 23 h 10.',
    secret: 'À 23 h 01, un message signé de Barnabé lui a demandé de présenter son badge à la borne, à sa place. Prêter un badge est interdit. Elle l’a fait, pour rendre service. Puis on a trouvé le corps. Le badge est au fond de son tiroir. Elle n’ose plus ni le rendre, ni le jeter.',
    lie: 'Elle affirme qu’elle a vu Barnabé Cordier sortir, en gilet vert.',
    lieReason: 'Avouer pour le badge, ce serait avouer qu’elle a fait sortir un mort.',
    exclusion: 'N’a pas tué : de 22 h 31 à 23 h 07, elle lit un tube toutes les deux minutes, avec son badge. Elle est la complice, sans l’avoir su.',
    exclusionPieces: ['C13', 'B02', 'C12'], liePieces: ['B05', 'B07']
  },
  {
    id: 'tancrede', code: 'S7', name: 'Tancrède Lorme', age: 38, role: 'Statisticien de l’essai', portrait: P('beanie', 0.6, { glasses: true }),
    bio: 'Il parle peu aux gens et beaucoup aux nombres. Pour lui, les 212 malades sont 212 courbes, et il leur dit bonjour chaque matin, à voix basse, dans l’ordre.',
    motive: 'Il sait que quelque chose cloche dans l’essai, et il ne le dit pas.',
    alibi: 'Dit qu’il calculait dans la salle des données, et que tout est normal.',
    secret: 'En octobre, il a vu deux courbes se croiser, puis se recroiser. Un statisticien ne doit jamais deviner qui reçoit quoi : c’est la règle de l’aveugle. Alors, au lieu de parler, il a envoyé une lettre sans signature à l’Agence du médicament. C’est lui qui vous a fait venir.',
    lie: 'Il affirme que toutes les courbes sont normales.',
    lieReason: 'S’il dit ce qu’il a vu, l’essai n’est plus en aveugle, et tout est à recommencer.',
    exclusion: 'La salle des données a sa propre porte à badge : il y entre à 21 h 12, et il n’en sort qu’à 23 h 41.',
    exclusionPieces: ['C13', 'A06'], liePieces: ['B14', 'C02']
  }
];
export const culprit = 'quentin';
export const accomplice = 'noemie';
export const statementNodes = { sacha: 's1', felicie: 'f1', leandre: 'l1', gisele: 'g1', quentin: 'q1', noemie: 'n1', tancrede: 't1' };

export const timeline = [
  { t: '02/09 08:00', what: 'Le Dr Kerloch, qui a mal lu une page du code, échange les étiquettes des boîtes 117 et 118. Il croit donner le vrai médicament à sa fille. Il lui donne la copie.', who: ['quentin'], src: ['C02', 'C05', 'C06'] },
  { t: '21/10 08:00', what: 'Barnabé Cordier s’en aperçoit, et remet les bonnes boîtes aux bons malades. Il n’en parle à personne.', who: [], src: ['A14', 'C02', 'C09'] },
  { t: '14/11 18:00', what: 'Il donne une étiquette au Dr Kerloch : « Je sais, pour 117. Passez me voir demain, avant 8 h. » Au dos, il y a une bonne nouvelle, que le docteur ne sait pas lire.', who: ['quentin'], src: ['C04', 'C05'] },
  { t: '14/11 22:05', what: 'Barnabé Cordier entre dans la zone stérile, avec la blouse n° 2 855.', who: [], src: ['B02', 'B09'] },
  { t: '14/11 22:36', what: 'Le Dr Kerloch appelle l’hôpital. À 22 h 38, il met l’hôpital en attente, avec de la musique.', who: ['quentin'], src: ['C13'] },
  { t: '14/11 22:41', what: 'Il entre dans la zone avec le badge de secours, pris dans la boîte rouge.', who: ['quentin'], src: ['B02', 'B10', 'C07'] },
  { t: '14/11 22:52', what: 'Salle de préparation : une piqûre à travers la manche. Barnabé Cordier s’endort, et ne se réveille pas. Le tube qu’il venait de sortir reste sur la table.', who: ['quentin'], src: ['A03', 'A08', 'B01', 'B09'] },
  { t: '14/11 22:56', what: 'Le Dr Kerloch installe le corps dans la chambre tiède, à 37 degrés, pour qu’il ne refroidisse pas.', who: ['quentin'], src: ['B08', 'A03'] },
  { t: '14/11 23:01', what: 'Sur la tablette de la zone, il écrit à Noémie Valmy, en signant du nom du mort. À 23 h 03, il lui envoie le badge par le tiroir.', who: ['quentin'], src: ['B12', 'B04'] },
  { t: '14/11 23:04', what: 'Il sort de la zone. Dans le couloir arrière, il laisse tomber la seringue et le vieux plomb dans la grille d’aération.', who: ['quentin'], src: ['B02', 'B03', 'C01'] },
  { t: '14/11 23:10', what: 'Noémie Valmy présente le badge de Barnabé à la borne de la réception. Le mort est « sorti ».', who: ['noemie'], src: ['B02', 'C13'] },
  { t: '14/11 23:14', what: 'Sacha Rozier rentre dans la zone. La machine dit qu’il y est seul.', who: ['sacha'], src: ['A09', 'B02'] },
  { t: '14/11 23:31', what: 'L’inspection arrive par surprise.', who: [], src: ['C12'] },
  { t: '14/11 23:38', what: 'Sacha ouvre la chambre tiède et donne l’alarme. Tout se verrouille jusqu’à 6 h.', who: ['sacha'], src: ['A09', 'B08'] }
];

export const ui = {
  storage: 'da', brand: ['En double', 'aveugle'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Barnabé Cordier, qui l’a aidé, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 6 h, quand les portes s’ouvrent.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#7fd6c8" stroke-width="4"/><path d="M44,16 L60,38 L76,16" fill="none" stroke="#e6eef2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="53" y="32" width="14" height="10" rx="3" fill="#9fb2bd"/><rect x="32" y="40" width="56" height="62" rx="7" fill="#f3f7f8" stroke="#7fd6c8" stroke-width="3"/><circle cx="60" cy="60" r="11" fill="none" stroke="#17323a" stroke-width="3"/><path d="M54,60 h12 M41,82 h38 M41,91 h24" stroke="#17323a" stroke-width="4" stroke-linecap="round"/><g stroke="#f2b632" stroke-width="3" stroke-linecap="round"><path d="M60,44 v-1 M71,49 l1,-1 M49,49 l-1,-1 M76,60 h1 M44,60 h-1 M71,71 l1,1 M49,71 l-1,1"/></g></svg>',
  shortName: 'En double aveugle',
  description: 'En double aveugle — enquête policière coopérative et connectée, dans un laboratoire verrouillé pour la nuit. Test ADN express, réalité augmentée, plan 3D, appel de la procureure, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'AGENCE DU MÉDICAMENT — INSPECTION DE NUIT', briefRef: 'Ordre de mission — 15/11/2030, 1 h 45',
  briefContext: 'Le laboratoire Valombre est verrouillé jusqu’à 6 h. La police ne peut pas entrer : la procureure confie l’enquête à ceux qui sont à l’intérieur, et qui sont arrivés après les faits. Constance Valcombe répond au 03 53 48 14 00, toute la nuit. Les postes intérieurs sont sur la pièce A06.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Barnabé Cordier avant 6 h, quand les portes s’ouvrent : qui, avec l’aide de qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La procureure de nuit,', briefSign: 'Constance Valcombe',
  hook: 'Montcerny, nuit du 14 au 15 novembre 2030. Un laboratoire, 212 malades qui attendent, et une zone stérile où l’on n’entre qu’avec un badge. Le pharmacien est mort dedans. La machine jure qu’il était sorti. Deux témoins l’ont vu passer. Son corps est encore chaud, et une seule personne était avec lui. Tout est clair. Trop clair. À 6 h, les portes s’ouvrent, on brûle les médicaments, et on emmène un innocent.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Barnabé Cordier, <b>avec l’aide de qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 6 h.',
  acts: ['<b>Acte I — Trente-sept degrés.</b> Constater, fouiller le bureau de la victime, examen du corps en vidéo, faire parler un tube oublié.', '<b>Acte II — Un badge n’est pas une personne.</b> Le journal de la porte, la réalité augmentée, la fouille à la lampe, l’entrée dans la zone stérile, l’unique test ADN, l’appel de la procureure.', '<b>Acte III — En double aveugle.</b> Le code, les deux courbes, l’étiquette, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 6 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du laboratoire</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'détails à relever, fausse chaleur, blouses à compter, heure à calculer, témoins à écouter, badge à suivre, courbes à croiser, message codé, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Une machine ne ment pas. Mais elle ne sait pas toujours de quoi elle parle.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du laboratoire'], ['#/plan3d', 'PLAN3D', 'Plan du laboratoire en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
