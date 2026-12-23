// Personne n'a sonné — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Personne n’a sonné',
  subtitle: 'Une enquête à l’hôpital de la Miséricorde',
  tagline: 'Les morts ne sonnent pas.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'MISERICORDE-2031-PS',
  truthCode: 'VEILLEUSE-1979',
  setting: 'L’hôpital de la Miséricorde, à Valdorne, un vendredi à quatre heures du matin. Au troisième étage, on parle bas. Les chambres vont de 9 à 14, mais il n’y a pas de 13 : après la 12, il y a une porte sans numéro, puis la 14. À 3 h 12, la sonnette de la chambre 12 s’allume. À 3 h 14, l’infirmière entre. La malade est morte. Le médecin a compté deux minutes. La légiste, elle, compte bien plus. L’enquête se joue la nuit du vendredi 12 décembre 2031, de 4 h à 8 h du matin : à 8 h, l’équipe de jour arrive, on lave les sols, on change les draps, et la nuit s’efface.',
  playerRole: 'Vous êtes la brigade de nuit de Valdorne. Vous êtes arrivés à 3 h 40, avec vos manteaux et votre thermos. Une juge vous a donné la nuit, et le droit d’écouter les téléphones de l’étage. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, l’hôpital, les entreprises et les numéros de ce jeu sont fictifs. Les débits, les balances et les sonnettes sont ceux du jeu : ce n’est pas un manuel de soins. Les gens qui travaillent la nuit pour que les autres dorment, eux, existent. Merci à eux.',
  secrets: ['thibaud_aveu', 'berenice_aveu', 'jamais branché', 'Carillon Services', 'CARILLON', 'clé à coder', 'relais R3']
};

export const victim = {
  name: 'Philomène Garrigue', age: 74, born: '04/03/1957',
  role: 'Malade de la chambre 12, pour une hanche. Avant cela, infirmière de nuit au même étage, pendant quarante et un ans.',
  portrait: 'Une robe de chambre rouge, des lunettes au bout d’un cordon, un crayon dans le chignon. Elle ne dormait pas la nuit : elle n’avait jamais appris. Elle connaissait le bruit de chaque porte. À trois heures du matin, elle faisait sa ronde, avec sa perfusion sur roulettes, et elle remontait les couvertures des autres. « Je suis à la retraite, disait-elle. Pas en panne. »',
  discovery: 'Vendredi 12 décembre 2031, à 3 h 12, la lampe de la chambre 12 s’allume au tableau. À 3 h 14, l’infirmière de nuit, Leïla Haddadi, 33 ans, pousse la porte. Philomène Garrigue est dans son lit, bordée jusqu’au menton. Elle est morte. Elle a une blessure derrière la tête. Leïla Haddadi était seule avec elle pendant cinq minutes. Au mois d’août déjà, un malade était mort pendant sa garde. Le tableau est formel : la malade venait de sonner. Donc, elle venait de mourir.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — À 3 h 12, une morte a sonné', envelope: 'Enveloppe 1',
    summary: 'Une sonnette, un lit bien bordé, une pompe arrêtée : établir à quelle heure Philomène Garrigue est vraiment morte.',
    intro: 'Vendredi 12 décembre, 4 h du matin. Le couloir du troisième est long, et il n’y a qu’une lampe sur deux. Une voix de femme, au téléphone, un peu enrouée : « Perpétue Solers, juge de nuit. Je vous écoute depuis mon lit, avec un dossier sur les genoux et un chat sur le dossier. À 8 h, l’équipe de jour arrive, on nettoie tout, et j’envoie une voiture chercher Leïla Haddadi. Vous avez quatre heures pour me dire si je me trompe. Je me trompe souvent, vers quatre heures. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Fouiller la chambre 12, de très près.', 'Répondre à l’appel vidéo de la légiste, et examiner en 3D ce qu’elle vous confie.', 'Écouter le premier téléphone mis sur écoute, puis calculer l’heure où la pompe s’est arrêtée.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — La porte sans numéro', envelope: 'Enveloppe 2',
    summary: 'À 1 h 47, Philomène Garrigue n’était pas dans son lit. Reste à trouver où elle est morte, qui l’a ramenée, et comment une morte a pu sonner à 3 h 12.',
    intro: 'Vendredi, 5 h 15. À 1 h 47, un tuyau s’est arraché, quelque part, et la pompe s’est arrêtée. Quatre-vingt-cinq minutes plus tard, une sonnette s’est allumée. Entre les deux, quelqu’un a bordé un lit. Entre la chambre 12 et la chambre 14, il y a une porte dont personne ne vous a parlé. La vieille clé de la robe de chambre rouge tourne dedans, comme si elle n’avait jamais cessé.',
    objectives: ['Trouver où et comment Philomène Garrigue est morte.', 'Revoir la pièce sans numéro telle qu’elle était à 1 h 47, en réalité augmentée.', 'Comprendre d’où l’on a vraiment sonné, puis fouiller le bas de la trappe à linge, à la lampe.', 'Prendre en main la sonnette retrouvée, en 3D : tout est dessous.', 'Répondre à l’appel de la juge : vos réponses ont des conséquences.'],
    gate: 'poire'
  },
  {
    id: 3, title: 'Acte III — Le fil du 13', envelope: 'Enveloppe 3',
    summary: 'Une facture, un relevé de compte, soixante sonnettes et un vieux tableau : comprendre ce que Philomène Garrigue avait découvert, et ce qu’elle cherchait depuis cinquante-deux ans.',
    intro: 'Vendredi, 6 h 45. Une sonnette marquée 9 s’est fait passer pour la 12. On n’a pas seulement déplacé une morte : on l’a fait appeler à l’aide. Quelqu’un, ici, sait très bien quelles sonnettes sonnent, et lesquelles ne sonnent pas. La banque vient de répondre à la juge. Le relevé tient sur une page. Lisez-le lentement.',
    objectives: ['Analyser le relevé de compte, ligne par ligne.', 'Écouter le dernier appel de la nuit.', 'Examiner le vieux tableau de 1962 en 3D, sans oublier l’arrière.', 'Rejouer la nuit, chacun avec son téléphone.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 8 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Lieux, plan 3D, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, examen en vidéo, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur des chambres', icon: '■', desc: 'Auditions, malades, carnets et journaux. On se confie à vous, surtout la nuit.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes téléphoniques, journaux de machines, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Enquêteur des chambres', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Enquêteur des chambres (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Lieux, fouilles, et une partie des relevés. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des relevés. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur des chambres', desc: 'Auditions, malades, et une partie des relevés. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Lieux, plan 3D, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur des chambres', desc: 'Auditions, malades et carnets.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, journaux de machines, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'couloir', name: 'Couloir du troisième', desc: 'Quarante mètres, une lampe sur deux. Pas de caméra : c’est écrit dans la charte des malades.' },
  { id: 'chambre12', name: 'Chambre 12', desc: 'Un lit, une fenêtre, une petite table ronde. La malade y était depuis neuf nuits. Poste 40 12.' },
  { id: 'lingerie', name: 'Lingerie', desc: 'Une porte sans numéro, entre la 12 et la 14. Des piles de draps, un vieux radiateur de fonte.' },
  { id: 'chambre9', name: 'Chambre 9', desc: 'Vide depuis le mois d’août. Personne n’a demandé pourquoi. Tout le monde le sait.' },
  { id: 'chambre14', name: 'Chambre 14', desc: 'Edmond Maillard y a accroché un diapason à la place du thermomètre. Poste 40 14.' },
  { id: 'poste', name: 'Poste de soins', desc: 'Le tableau des sonnettes, l’armoire à pharmacie, une boîte de chocolats où il ne reste que ceux à la liqueur. Poste 40 01.' },
  { id: 'bureau', name: 'Bureau de la cadre de nuit', desc: 'Des plannings en trois couleurs, un ficus. La trappe à linge est juste devant la porte. Poste 40 02.' },
  { id: 'garde', name: 'Salle de garde', desc: 'Un canapé trop court et une machine à café qui boude. Poste 40 03.' },
  { id: 'monte', name: 'Monte-lits', desc: 'Un ascenseur assez grand pour un lit. Il note tout ce qu’il fait.' },
  { id: 'buanderie', name: 'Buanderie', desc: 'Au sous-sol. Il y fait chaud, ça sent le savon, et la radio est toujours allumée. Poste 40 05.' },
  { id: 'atelier', name: 'Atelier technique', desc: 'Au sous-sol. Des roues, des fils, un compresseur, des tiroirs étiquetés. Poste 40 06.' },
  { id: 'terrasse', name: 'Terrasse', desc: 'Sur le toit. Une caméra surveille l’hélicoptère, qui ne vient presque jamais.' },
  { id: 'pediatrie', name: 'Pavillon des enfants', desc: 'De l’autre côté de la cour. Les murs sont couverts de girafes.' }
];

export const travel = [
  { from: 'couloir', to: 'chambre12', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'lingerie', km: 0, min: 1, mode: 'à pied, avec une clé' },
  { from: 'couloir', to: 'chambre9', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'chambre14', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'poste', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'bureau', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'garde', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'terrasse', km: 0, min: 2, mode: 'par le monte-lits' },
  { from: 'couloir', to: 'atelier', km: 0, min: 4, mode: 'par l’escalier de service' },
  { from: 'atelier', to: 'buanderie', km: 0, min: 1, mode: 'à pied' },
  { from: 'couloir', to: 'pediatrie', km: 0, min: 6, mode: 'par la cour' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'leila', code: 'S1', name: 'Leïla Haddadi', age: 33, role: 'Infirmière de nuit', portrait: P('updo', 0.6),
    bio: 'Six ans de nuits. Elle marche sans bruit, elle parle aux gens endormis, et elle répond à une sonnette en quarante secondes. Depuis le mois d’août, elle ne prend plus de dessert.',
    motive: 'À 23 h 20, on l’a entendue se disputer avec Philomène Garrigue. Et elle est restée seule cinq minutes avec le corps.',
    alibi: 'Dit qu’elle était au poste de soins toute la nuit, et qu’elle y était encore quand la sonnette s’est allumée.',
    secret: 'Chaque nuit, vers 3 h, elle va s’asseoir dix minutes dans la chambre 9, vide. C’est là que Marceau Vigier est mort, le 9 août. Il a sonné, dit sa famille. Elle n’a rien entendu. Elle vient écouter, au cas où.',
    lie: 'Elle affirme qu’elle était au poste de soins quand la sonnette s’est allumée.',
    lieReason: 'Elle a peur qu’on lui retire ses nuits, si on apprend qu’elle veille une chambre vide.',
    exclusion: 'De 1 h 33 à 2 h 12, elle compte les médicaments en vidéo avec la pharmacienne de l’hôpital de Brécy. On ne la quitte pas des yeux.',
    exclusionPieces: ['B12', 'B02'], liePieces: ['A10', 'B02']
  },
  {
    id: 'thibaud', code: 'S2', name: 'Thibaud Lannoy', age: 47, role: 'Responsable technique', portrait: P('default', 0.35, { beard: true }),
    bio: 'Il répare tout : les lits, les lampes, la machine à café. Il a toujours une blague prête, et un tournevis. On l’adore. On lui dit merci dix fois par nuit.',
    motive: 'En juin, il a fait acheter soixante sonnettes neuves. Elles n’étaient pas neuves. Philomène Garrigue les testait une par une.',
    alibi: 'Dit qu’il gonflait des roues dans son atelier jusqu’à trois heures, puis qu’il a réparé la machine à café devant le docteur Peyrac.',
    secret: 'La société Carillon Services, c’est lui. Il a acheté soixante vieilles sonnettes 900 €, et il les a revendues 28 800 € à son propre hôpital. Dix-sept ne sonnent pas. Celle de la chambre 9 n’a jamais sonné.',
    lie: 'Il affirme qu’il n’a pas quitté son atelier avant trois heures, et qu’en août il était en Corse.',
    lieReason: 'Cacher l’argent des sonnettes, la mort de Marceau Vigier, et celle de Philomène Garrigue.',
    exclusion: 'Aucune : il a une clé de la lingerie, son compresseur s’est tu pendant trente-deux minutes, et ses dents sont restées dans un morceau de ruban.',
    exclusionPieces: [], liePieces: ['A13', 'C06', 'C03']
  },
  {
    id: 'berenice', code: 'S3', name: 'Bérénice Cassagne', age: 54, role: 'Cadre de nuit', portrait: P('bob', 0.45, { glasses: true }),
    bio: 'Elle dirige la nuit. Ses plannings sont des œuvres d’art, en trois couleurs. Elle n’a jamais pris un arrêt de travail, et elle n’a jamais dit « je ne sais pas ».',
    motive: 'En juin, elle a signé que les soixante sonnettes marchaient. Elle ne les avait pas testées.',
    alibi: 'Dit qu’elle était dans son bureau, au téléphone, puis avec ses plannings.',
    secret: 'À 3 h 12, c’est elle qui a appuyé. Thibaud Lannoy lui avait dit que Philomène Garrigue s’était éteinte dans son sommeil, et qu’on reprocherait encore une sonnette muette. « Il faut que ça sonne, au moins une fois. » Elle a sonné. Elle ne savait pas qu’elle couvrait un crime.',
    lie: 'Elle affirme qu’elle a testé les soixante sonnettes, et qu’elle n’a rien remarqué cette nuit.',
    lieReason: 'Si les sonnettes ne marchaient pas, alors Marceau Vigier est mort à cause de sa signature.',
    exclusion: 'N’a pas tué : de 1 h 35 à 1 h 58, elle parle avec la cellule des lits, depuis son bureau. Elle est la complice.',
    exclusionPieces: ['B12'], liePieces: ['B05', 'C08']
  },
  {
    id: 'edmond', code: 'S4', name: 'Edmond Maillard', age: 81, role: 'Malade de la chambre 14, ancien accordeur de pianos', portrait: P('bald', 0.2, { beard: true }),
    bio: 'Il a accordé des pianos pendant cinquante-huit ans. Il entend tout, et il dit à chaque chose sa note : la porte est un fa, l’ascenseur un sol un peu bas.',
    motive: 'Sa chambre touche la lingerie. Et il a dit partout que « la dame du 12 » faisait trop de bruit, la nuit, avec sa perfusion à roulettes.',
    alibi: 'Dit qu’il dormait comme une pierre, et qu’il n’a rien entendu du tout.',
    secret: 'Il est guéri depuis trois semaines. Chaque matin, il chauffe son thermomètre contre l’ampoule de sa lampe. Chez lui, il n’y a plus personne. Ici, au moins, on lui demande comment il a dormi.',
    lie: 'Il affirme qu’il a dormi toute la nuit et qu’il n’a rien entendu.',
    lieReason: 'S’il montre qu’il va bien, on le renvoie chez lui.',
    exclusion: 'La balance de son lit marque 68 kg toute la nuit, et il bouge. Il n’est pas sorti de sa chambre.',
    exclusionPieces: ['C13', 'A06'], liePieces: ['B06', 'B03']
  },
  {
    id: 'anouk', code: 'S5', name: 'Dr Anouk Peyrac', age: 29, role: 'Interne de garde', portrait: P('messy', 0.5),
    bio: 'Vingt-sept heures de garde dans les jambes, et un lacet défait. Elle a toujours quelque chose de rond dans la poche de sa blouse, et elle y met la main quand on la regarde.',
    motive: 'C’est elle qui a signé que la mort datait de 3 h 12. Et pendant près d’une heure, cette nuit, personne ne l’a trouvée.',
    alibi: 'Dit qu’elle dormait dans la salle de garde, puis qu’elle a parlé avec Thibaud Lannoy pendant qu’il réparait la machine à café.',
    secret: 'Dans sa poche, il y a un nez rouge. Quand un enfant ne dort pas, elle traverse la cour et elle fait le clown. Elle est très mauvaise. C’est pour cela que ça marche.',
    lie: 'Elle affirme qu’elle dormait dans la salle de garde de 1 h à 3 h.',
    lieReason: 'Un médecin de garde qui quitte son étage pour jongler, c’est une faute.',
    exclusion: 'De 1 h 25 à 2 h 12, elle est au pavillon des enfants, à six minutes de là, avec un nez rouge emprunté et signé.',
    exclusionPieces: ['B13', 'C13'], liePieces: ['B11', 'B13']
  },
  {
    id: 'jocelyn', code: 'S6', name: 'Jocelyn Quintin', age: 27, role: 'Brancardier de nuit', portrait: P('long', 0.45),
    bio: 'Il pousse des lits toute la nuit, et il leur parle comme à des chevaux. Il prend toujours les virages en douceur.',
    motive: 'Un lit a voyagé cette nuit-là. Déplacer les lits, c’est son métier.',
    alibi: 'Dit qu’il a descendu le lit 10 à la radio, vers 1 h 30.',
    secret: 'Il emmène les malades voir les étoiles. Quand quelqu’un ne guérira plus, il le monte sur la terrasse, dans son lit, avec trois couvertures. Cette nuit, c’était Rosemonde Carmona, 90 ans. Elle voulait revoir Orion.',
    lie: 'Il affirme que le lit 10 est allé à la radio.',
    lieReason: 'Sortir un malade sur un toit, en décembre, c’est le renvoi.',
    exclusion: 'De 1 h 33 à 2 h 02, il est filmé sur la terrasse, avec le lit 10. Le monte-lits est resté en haut avec lui.',
    exclusionPieces: ['C12', 'B04', 'A06'], liePieces: ['B14', 'A07']
  },
  {
    id: 'sidonie', code: 'S7', name: 'Sidonie Ravenel', age: 62, role: 'Lingère', portrait: P('beanie', 0.4),
    bio: 'Elle lave, elle repasse, elle plie : quatre cents draps par nuit. Elle a réponse à tout, et elle répond parfois avant la question.',
    motive: 'Elle a une clé de la lingerie, et elle dit qu’on ne touche pas à ses draps.',
    alibi: 'Dit qu’elle repassait dans la buanderie, et qu’elle a appelé un fournisseur de lessive vers 1 h 45.',
    secret: 'Elle est la Reine du Repassage, onze semaines invaincue au jeu de nuit « Les Insomniaques », sur Radio Nocturne. Elle joue depuis le téléphone de l’hôpital, entre deux piles de draps. Personne ne sait que c’est elle.',
    lie: 'Elle affirme qu’elle appelait un fournisseur de lessive, à 1 h 44 du matin.',
    lieReason: 'Jouer à la radio pendant son service, ce n’est pas très bien vu.',
    exclusion: 'De 1 h 44 à 1 h 51, elle répond en direct à la radio, depuis la buanderie. Tout Valdorne l’a entendue.',
    exclusionPieces: ['B12', 'C13'], liePieces: ['B07', 'B12']
  }
];
export const culprit = 'thibaud';
export const accomplice = 'berenice';
export const statementNodes = { leila: 'l1', thibaud: 't1', berenice: 'b1', edmond: 'e1', anouk: 'a1', jocelyn: 'j1', sidonie: 's1' };

export const timeline = [
  { t: '14/01 03:00', what: 'En 1979, la malade de la chambre 13 meurt sans que personne l’ait entendue. L’infirmière de nuit a vingt et un ans : c’est Philomène Garrigue. La chambre 13 devient une lingerie.', who: [], src: ['C11', 'B08'] },
  { t: '16/06 16:50', what: 'Bérénice Cassagne signe que les soixante sonnettes neuves marchent. Elle y passe dix minutes.', who: ['berenice'], src: ['C08'] },
  { t: '09/08 02:30', what: 'Marceau Vigier meurt dans la chambre 9. Sa sonnette n’a pas sonné. À 4 h 12, Thibaud Lannoy est à l’hôpital, alors qu’il se dit en Corse.', who: ['thibaud'], src: ['A11', 'C03'] },
  { t: '12/12 00:41', what: 'Bérénice Cassagne appelle Thibaud Lannoy : la malade du 12 a un carnet, et elle le donnera à l’inspectrice à 9 h.', who: ['berenice', 'thibaud'], src: ['B12', 'B05'] },
  { t: '12/12 01:29', what: 'Philomène Garrigue se lève. Avec sa vieille clé, elle entre dans la lingerie.', who: [], src: ['A09', 'B09'] },
  { t: '12/12 01:36', what: 'Le compresseur de l’atelier s’arrête. Thibaud Lannoy monte par l’escalier de service, pour enlever les cartons.', who: ['thibaud'], src: ['C06'] },
  { t: '12/12 01:47', what: 'Il la trouve devant les cartons, et il la pousse. Sa tête heurte le radiateur de fonte. Le tuyau de la perfusion s’arrache, et la pompe s’arrête.', who: ['thibaud'], src: ['A03', 'A12', 'B01', 'B09'] },
  { t: '12/12 01:50', what: 'Il va chercher le lit 12, il l’y couche, et il la ramène. À 1 h 56, la balance du lit la pèse de nouveau. Elle ne bougera plus.', who: ['thibaud'], src: ['A09', 'B03'] },
  { t: '12/12 02:10', what: 'De retour à l’atelier, il appelle Bérénice Cassagne. Il lui dit que la malade s’est éteinte dans son lit, et qu’il faut que ça sonne.', who: ['thibaud', 'berenice'], src: ['B12', 'C01'] },
  { t: '12/12 03:06', what: 'Il répare la machine à café, devant le docteur Peyrac.', who: ['thibaud', 'anouk'], src: ['B11', 'C13'] },
  { t: '12/12 03:12', what: 'Bérénice Cassagne appuie sur l’ancienne sonnette de la chambre 9, réglée sur le numéro 12.', who: ['berenice'], src: ['B02', 'B10'] },
  { t: '12/12 03:14', what: 'Leïla Haddadi sort de la chambre 9, court, et trouve Philomène Garrigue morte.', who: ['leila'], src: ['A10', 'B02'] },
  { t: '12/12 03:30', what: 'La sonnette tombe dans la trappe à linge.', who: ['berenice'], src: ['B10', 'C13'] }
];

export const ui = {
  storage: 'ps', brand: ['Personne', 'n’a sonné'],
  deviceCode: 'TEL',
  codeWhere: 'Le code est dans le guide de l’hôte du kit.',
  goal: 'Identifier qui a tué Philomène Garrigue, qui l’a aidé, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 8 h, quand l’équipe de jour arrive.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#7fa8e8" stroke-width="4"/><path d="M60,8 V30" stroke="#dbe6f7" stroke-width="5" stroke-linecap="round"/><path d="M46,32 h28 l5,20 q3,34 -19,40 q-22,-6 -19,-40 Z" fill="#f4f6fb" stroke="#7fa8e8" stroke-width="3"/><circle cx="60" cy="58" r="12" fill="#e25b4a" stroke="#8c2a1f" stroke-width="3"/><path d="M52,78 h16" stroke="#8aa0c4" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="#f2c25a" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 7"><path d="M28,44 q-8,14 0,30"/><path d="M92,44 q8,14 0,30"/></g></svg>',
  shortName: 'Personne n’a sonné',
  description: 'Personne n’a sonné — enquête policière coopérative et connectée, dans un hôpital, la nuit. Écoutes téléphoniques, preuves en 3D, relevé bancaire à analyser, test ADN express, réalité augmentée, plan 3D, reconstitution avec les téléphones, aveu en direct.'
};

export const print = {
  briefOrg: 'BRIGADE DE NUIT — VALDORNE', briefRef: 'Ordre de mission — 12/12/2031, 3 h 40',
  briefContext: 'Une malade est morte au troisième étage de l’hôpital de la Miséricorde. L’équipe de jour arrive à 8 h : après, l’étage sera nettoyé. La juge Perpétue Solers répond au 03 53 48 22 00, toute la nuit. Elle a autorisé l’écoute des téléphones de l’étage depuis 3 h 45. Les postes intérieurs sont sur la pièce A06.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Philomène Garrigue avant 8 h, quand l’équipe de jour arrive : qui, avec l’aide de qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La juge de nuit,', briefSign: 'Perpétue Solers',
  hook: 'Valdorne, nuit du 11 au 12 décembre 2031. Un couloir d’hôpital, une lampe sur deux, six chambres et pas de numéro 13. À 3 h 12, une malade sonne. À 3 h 14, elle est morte. L’infirmière était seule avec elle, et ce n’est pas la première fois. Tout est simple. Mais la malade avait été infirmière de nuit, elle aussi, pendant quarante et un ans. Et elle savait une chose : une sonnette, ça peut mentir.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Philomène Garrigue, <b>avec l’aide de qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 8 h.',
  acts: ['<b>Acte I — À 3 h 12, une morte a sonné.</b> Constater, fouiller la chambre 12, examen du corps en vidéo, première écoute, faire parler une pompe.', '<b>Acte II — La porte sans numéro.</b> La lingerie, la réalité augmentée, l’oreille d’un accordeur, la fouille à la lampe, la sonnette à examiner en 3D, l’unique test ADN, l’appel de la juge.', '<b>Acte III — Le fil du 13.</b> Le relevé de compte, la dernière écoute, le vieux tableau en 3D, la reconstitution avec les téléphones, l’aveu en direct : accusez avant 8 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), les <b>écoutes téléphoniques</b> (<b>ECOUTE</b>), les <b>preuves en 3D</b> (<b>OBJET3D</b>), le <b>relevé bancaire</b> (<b>RELEVE</b>), le <b>plan de l’hôpital</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'détails à relever, balance à lire, minutes à compter, heure à calculer, sonnette à suivre, ancien plan, objet à retourner en 3D, relevé bancaire, écoutes téléphoniques, réalité augmentée, plan 3D, test ADN, frise, reconstitution, aveu filmé, procès…',
  tips: ['Une machine note ce qu’on lui fait. Elle ne note pas qui le fait.', 'Prenez les objets en main : tournez-les, regardez dessous et derrière.', 'Un relevé de compte se lit deux fois : d’abord les montants, ensuite les dates.', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/taps', 'ECOUTE', 'Écoutes téléphoniques'], ['#/objs', 'OBJET3D', 'Preuves en 3D'], ['#/banks', 'RELEVE', 'Relevé bancaire (acte III)'], ['#/map', 'CARTE', 'Plan de l’hôpital'], ['#/plan3d', 'PLAN3D', 'Plan de l’hôpital en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
