// À tour de rôle — données générales : méta, actes, profils, lieux, suspects, chronologie, interface.
import { GENS } from '../decor/personnes.js';

export const meta = {
  title: 'À tour de rôle',
  subtitle: 'Une enquête au château de Vireval, la nuit de la Saint-Jean',
  tagline: 'Tout le monde jouait quelqu’un. Même l’arme.',
  version: '1.0.0', year: 2035,
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'VIREVAL-2035-TR',
  truthCode: 'VIREVAL-0700',
  setting: 'Le château de Vireval, une forteresse du quatorzième siècle, avec ses douves, son donjon rond et ses courants d’air. Une fois par an, la veille de la Saint-Jean, on y fête la « Nuit close » : à 20 h, on lève le pont-levis sur cent vingt invités et quarante bénévoles en costume, et on ne le baisse qu’à 7 h. Samedi soir, à 22 h 31, on a trouvé Aliette Sauvan en haut de la grosse tour, à côté d’une vitrine vide. Il n’y a qu’un escalier. Une caméra en filme la porte. Personne d’autre n’était monté.',
  playerRole: 'Vous êtes l’équipe de garde de la section de recherches. Le pont est levé, et il ne redescendra pas avant 7 h : de l’autre côté, il y a cent soixante témoins, et presque aucun ne porte son vrai nom. Une adjudante est sur place. Elle était en congé, elle était invitée, et elle s’était déguisée en fou du roi. Elle a relevé la tour en trois dimensions : vous pouvez tourner autour, regarder derrière, vous approcher de tout. Le reste passe par votre téléphone de service. Chacun de vous a un rôle, et une information que lui seul connaît. Il est 3 h. À 7 h, le pont descend, et tout le monde rentre chez soi avec ses habits de tous les jours.',
  disclaimer: 'Tous les personnages, le château, la ville et les numéros de ce jeu sont fictifs. Les dagues, les serrures et les piqûres sont celles du jeu : ce n’est ni un manuel d’escrime, ni un manuel de médecine. Si un enfant vous dit qu’il a entendu marcher dans le mur, écoutez-le.',
  secrets: ['come_aveu', 'sidonie_aveu', 'tu vas te couper', 'escalier de Côme', 'derrière une armoire', 'parmi les fausses', '7352', '8412']
};

export const victim = {
  name: 'Aliette Sauvan', age: 67, born: '02/04/1968',
  role: 'Guide et archiviste du château depuis quarante ans. Elle comptait les marches.',
  portrait: 'Une robe couleur de pain d’épices, une lanterne, et des genoux qui n’avaient jamais demandé d’ascenseur. Depuis quarante ans, à chaque visite, elle faisait compter à voix haute les soixante-douze marches de la grosse tour. Il paraît que la moitié de la vallée sait compter grâce à elle, et s’arrête à soixante-douze. Elle avait toujours une craie dans la poche. Quand un enfant posait une question à laquelle elle ne savait pas répondre, elle lui donnait la craie, et elle disait : « Écris-la. On s’en occupera. »',
  discovery: 'Samedi 23 juin 2035, à 22 h 31, deux personnes montent chercher la Miséricorde de Vireval, une dague du quatorzième siècle, pour la montrer aux invités. En haut de l’escalier, la vitrine est ouverte, et vide. Derrière l’escalier, il y a Aliette Sauvan. Elle a 67 ans. Elle est morte d’un seul coup de lame. Sa lanterne est tombée à côté d’elle. Tout le château est costumé, tout le château porte une dague, et la seule caméra jure que personne ne l’a suivie.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — Le compte n’y est pas', envelope: 'Enveloppe 1',
    summary: 'Une tour, une porte, une caméra : établir qui est entré, qui est sorti, à quelle minute Aliette Sauvan est morte, et ce qu’elle avait compté avant de monter.',
    intro: 'Dimanche 24 juin 2035, 3 h du matin. Il fait doux. Sur votre bureau : un dossier mince, un téléphone, une lampe. La commandante Vauthier est au bord des douves, dans l’herbe, avec un gobelet. « Il y a six mètres d’eau entre mon enquête et moi. Le pont se lève à la main, il se baisse à la main, et le règlement de la fête dit : 7 h. Le préfet a trouvé que c’était une bonne façon de garder cent soixante témoins. Moi, j’ai une adjudante à l’intérieur, avec des grelots. On me parle d’une tour où une seule femme est entrée, et où elle a été poignardée par personne. J’ai horreur de personne. Vous avez quatre heures. Tournez autour. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Tourner autour de la Vis, en 3D : pivotez, zoomez, et surtout, passez derrière.', 'Prendre en main la lanterne d’Aliette Sauvan et le vieux rouleau de comptes.', 'Répondre à l’appel vidéo du médecin légiste, et écouter le premier téléphone.', 'Recompter le château : c’est la clé de l’enveloppe 2.'],
    gate: 'acte2'
  },
  {
    id: 2, title: 'Acte II — L’autre escalier', envelope: 'Enveloppe 2',
    summary: 'Il y a deux escaliers dans la Vis, enroulés l’un dans l’autre, et l’on peut monter dans l’un sans jamais croiser celui qui descend dans l’autre. Reste à savoir qui les a pris, et avec quel visage.',
    intro: 'Dimanche, 4 h 15. Quatre-vingt-quatre marches de trop, douze archères de trop. L’adjudante Quillard a poussé l’armoire aux rouleaux. Elle a roulé toute seule, et derrière, il y avait un trou noir, un courant d’air, et une marche. « Il y a un deuxième escalier, dit-elle. Il est dans le premier. Je sais que ce que je dis n’a pas de sens, et en plus je tinte. » Deux vis de pierre, l’une dans l’autre. Une personne qui monte, une personne qui descend, et entre les deux, quarante centimètres de mur. Des enfants avaient entendu marcher là-dedans. On leur avait répondu que c’était le vent.',
    objectives: ['Fouiller le deuxième escalier, à la lampe.', 'Retrouver d’où Lou Marchetti a photographié la tour, et ce qu’elle a vu sans le voir.', 'Comparer la salle des gardes de maintenant et celle de 21 h 55, en réalité augmentée.', 'Prendre en main le heaume, le gantelet, et un morceau de faux mur.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'acte3'
  },
  {
    id: 3, title: 'Acte III — Sous le heaume', envelope: 'Enveloppe 3',
    summary: 'La dague volée était un faux, et l’arme du crime est revenue à son clou. Trouver qui la portait à la ceinture, qui se tenait à sa place pendant ce temps-là, et pour combien.',
    intro: 'Dimanche, 5 h 45. Le ciel est gris, puis rose. Au piton 7 du râtelier, l’adjudante Quillard a décroché une dague comme les autres, et elle a mis des gants. « Elle pèse le poids d’un pot de confiture entamé. Les autres, c’est le pot plein. » Toute la soirée, la Miséricorde de Vireval s’est promenée au milieu des saucisses, à la ceinture de quelqu’un. Elle a tué, on l’a essuyée, et on l’a rendue, avec un merci. « Donc, dit la commandante, notre voleur est venu voler une chose qu’il avait déjà. Je ne sais pas si cela existe dans le code pénal. » De l’autre côté des douves, une voiture grise vient de se garer. Elle attend, elle aussi, que le pont descende.',
    objectives: ['Fouiller la roulotte bleue : cinq minutes, pas une de plus.', 'Choisir à qui faire passer l’unique test ADN.', 'Analyser un relevé de compte, ligne par ligne.', 'Rejouer la soirée, minute par minute, puis avec vos téléphones.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 7 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan en relief, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, métal, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur de banquet', icon: '■', desc: 'Auditions, petits papiers, confidences. Vous savez écouter la bouche pleine.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes, images, vieux rouleaux, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur de banquet', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur de banquet (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur de banquet', desc: 'Auditions, confidences, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan en relief, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur de banquet', desc: 'Auditions, confidences et petits papiers.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, images, vieux rouleaux, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'salle', name: 'La grande salle', desc: 'Des tables en fer à cheval, cent vingt convives, et une cheminée où l’on pourrait garer une voiture.' },
  { id: 'gardes', name: 'La salle des gardes', desc: 'Tout le monde y passe. D’un côté, la porte de la grande salle ; de l’autre, celle de la Vis. Au milieu, un chevalier qui ne parle pas.' },
  { id: 'cour', name: 'La cour', desc: 'Des pavés, des lampions, et la grosse tour tout éclairée. C’est d’ici que l’on compte les fenêtres.' },
  { id: 'vis', name: 'La Vis', desc: 'La grosse tour ronde, et son escalier de soixante-douze marches. On monte en tournant, on redescend en tournant dans l’autre sens.' },
  { id: 'chartrier', name: 'Le chartrier', desc: 'Tout en haut de la Vis : les vieux papiers du château, et la vitrine de la Miséricorde.' },
  { id: 'armurerie', name: 'L’armurerie', desc: 'Des hallebardes, des écus, un mannequin en armure. L’odeur de la cire et du vieux fer.' },
  { id: 'cave', name: 'La cave voûtée', desc: 'Des tonneaux, un robinet, un vieux placard. Il y fait frais, et la voûte répète tout ce que l’on dit.' },
  { id: 'regie', name: 'La régie', desc: 'Dans la galerie des musiciens, derrière un rideau : un pupitre, vingt curseurs, et une vue plongeante sur les assiettes.' },
  { id: 'forge', name: 'La forge', desc: 'Au fond de la cour. On y entend le marteau avant d’y voir la forgeronne.' },
  { id: 'voliere', name: 'La volière', desc: 'Trois faucons, deux buses, une chouette qui ne s’intéresse à personne. Une balance, et une grande ardoise.' },
  { id: 'chapelle', name: 'La chapelle', desc: 'Une cloche, une corde, douze bancs. Quelqu’un y a passé le balai plus souvent qu’il ne faudrait.' },
  { id: 'secours', name: 'Le poste de secours', desc: 'Une tente blanche au pied du rempart, avec une croix rouge, et une infirmière en robe de laine.' },
  { id: 'rempart', name: 'Le chemin de ronde', desc: 'Il fait le tour du château, à huit mètres au-dessus des douves. De là, on voit tout, à condition de bien se placer.' },
  { id: 'roulotte', name: 'La roulotte bleue', desc: 'Dans la basse-cour, une roulotte de théâtre, avec un petit perron et des rideaux jaunes.' }
];

// Trajets dans le château, en minutes, la nuit, en costume.
export const travel = [
  { from: 'salle', to: 'gardes', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'cave', km: 0, min: 2, mode: 'par l’escalier des cuisines' },
  { from: 'salle', to: 'regie', km: 0, min: 1, mode: 'par l’échelle des musiciens' },
  { from: 'gardes', to: 'vis', km: 0, min: 1, mode: 'par la petite porte' },
  { from: 'vis', to: 'chartrier', km: 0, min: 2, mode: 'soixante-douze marches' },
  { from: 'gardes', to: 'armurerie', km: 0, min: 1, mode: 'à pied' },
  { from: 'armurerie', to: 'cave', km: 0, min: 1, mode: 'par l’escalier de service' },
  { from: 'gardes', to: 'cour', km: 0, min: 1, mode: 'par la grande porte' },
  { from: 'gardes', to: 'forge', km: 0, min: 2, mode: 'par la cour' },
  { from: 'gardes', to: 'secours', km: 0, min: 3, mode: 'par la cour' },
  { from: 'salle', to: 'secours', km: 0, min: 3, mode: 'par la cour des cuisines' },
  { from: 'gardes', to: 'chapelle', km: 0, min: 2, mode: 'par la cour' },
  { from: 'chapelle', to: 'voliere', km: 0, min: 2, mode: 'par le verger' },
  { from: 'chapelle', to: 'rempart', km: 0, min: 2, mode: 'par l’escalier du guet' },
  { from: 'forge', to: 'roulotte', km: 0, min: 2, mode: 'par la basse-cour' }
];

const P = (hair, shade, x = {}) => ({ hair, shade, ...x });
export const suspects = [
  {
    id: 'amaury', code: 'S1', name: 'Amaury de Vireval', age: 46, role: 'Châtelain, joue le Duc', portrait: P('default', 0.7, { beard: true }), fig: GENS.s1,
    bio: 'Dix-neuvième du nom. Il a hérité d’un château, de sa toiture, et des factures de la toiture. Il fait lui-même les visites du mercredi, la plomberie, et le Duc. Il bâille beaucoup. Il dit que c’est l’altitude.',
    motive: 'La Miséricorde est assurée pour 90 000 euros. Le toit en coûte 88 000.',
    alibi: 'Dit qu’il n’a pas quitté la table du banquet.',
    secret: 'Quatre nuits par semaine, il range des cartons dans un entrepôt de la zone industrielle, sous le nom de « M. Duval ». Le toit, c’est avec cela qu’il le paie, une ardoise à la fois.',
    lie: 'Il affirme n’avoir pas quitté la table. De 22 h 02 à 22 h 24, il était dans la cour, au téléphone avec son chef d’équipe.',
    lieReason: 'Un duc ne pousse pas un transpalette. Du moins, on ne le dit pas aux invités.',
    exclusion: 'De 21 h 48 à 21 h 54, il fait son discours devant cent vingt personnes, et la bande du banquet l’a enregistré en entier.',
    exclusionPieces: ['B11', 'C12'], liePieces: ['A06', 'A12']
  },
  {
    id: 'sidonie', code: 'S2', name: 'Sidonie Maury', age: 31, role: 'Fauconnière', portrait: P('long', 0.35), fig: GENS.s2,
    bio: 'Elle parle aux oiseaux au conditionnel, et aux gens le moins possible. Elle a soigné la chouette du clocher, le faucon du préfet, et une corneille qui la suit depuis. Quand elle ne sait pas quoi faire de son bras gauche, il se lève tout seul.',
    motive: 'Le toit de sa volière s’est envolé en février. Le château n’avait pas l’argent pour le refaire.',
    alibi: 'Dit qu’elle pesait ses oiseaux, à la volière. C’est écrit sur l’ardoise.',
    secret: 'De 21 h 40 à 22 h 14, elle était dans l’armure. On lui avait demandé ce service pour un collègue malade, et l’on avait promis de ne pas oublier sa volière.',
    lie: 'Elle affirme qu’elle pesait ses oiseaux à 21 h 50. La balance, elle, dit 20 h 55.',
    lieReason: 'Elle a donné sa parole. Et depuis cette nuit, elle a peur de comprendre à quoi elle a servi.',
    exclusion: 'À 21 h 51, elle est debout sous la caméra de la salle des gardes, le poing gauche levé.',
    exclusionPieces: ['B09', 'C08', 'C11'], liePieces: ['A06', 'B12']
  },
  {
    id: 'brune', code: 'S3', name: 'Brune Chassagne', age: 43, role: 'Forgeronne', portrait: P('curly', 0.95), fig: GENS.s3,
    bio: 'Elle forge des grilles, des charnières, et des épées qui ne font de mal à personne. Elle ne ment jamais : elle tape plus fort. On sait donc très bien quand il ne faut pas insister.',
    motive: 'Elle a forgé toutes les dagues du château, et elle connaissait la vraie au dixième de millimètre.',
    alibi: 'Dit qu’elle faisait sa démonstration, à la forge.',
    secret: 'Au printemps, à la demande d’Aliette Sauvan, elle a vieilli une copie et poli la vraie Miséricorde. Six siècles de patine, enlevés en une après-midi. Elle n’en dort plus.',
    lie: 'Elle affirme qu’elle n’a rien fait de spécial avec les dagues.',
    lieReason: 'Elle avait promis de se taire. Et elle a honte d’avoir rendu neuve une chose qui avait six cents ans.',
    exclusion: 'De 21 h 45 à 22 h 10, sa démonstration est filmée sans coupure, devant trente personnes.',
    exclusionPieces: ['B11', 'C12'], liePieces: ['A06', 'B05']
  },
  {
    id: 'tristan', code: 'S4', name: 'Tristan Morvan', age: 38, role: 'Cascadeur, joue le Chevalier sans visage', portrait: P('default', 0.85), fig: GENS.s4,
    bio: 'Il est tombé de quatorze toits, de neuf chevaux et d’un hélicoptère. Il en parle volontiers. Depuis le printemps, il s’assied avec beaucoup de précautions, et il dit que c’est de la concentration.',
    motive: 'Il est le seul que la caméra voit entrer dans la Vis, deux fois, ce soir-là.',
    alibi: 'Dit qu’il n’a pas quitté l’armure de la soirée, sauf pour enlever la visière.',
    secret: 'Il a deux vertèbres cassées depuis avril. Tous les samedis, à mi-soirée, quelqu’un le remplace trente-quatre minutes, le temps d’une piqûre. S’il le dit, il perd son contrat, et son assurance.',
    lie: 'Il affirme qu’il n’a pas quitté l’armure.',
    lieReason: 'Un cascadeur qui a mal au dos, c’est un cascadeur au chômage.',
    exclusion: 'À 21 h 50, il est allongé au poste de secours, et l’infirmière a noté l’heure de la piqûre.',
    exclusionPieces: ['B10', 'C12'], liePieces: ['A06', 'B08', 'B10']
  },
  {
    id: 'come', code: 'S5', name: 'Côme Lagarde', age: 41, role: 'Régisseur, costumé en garde', portrait: P('messy', 0.75), fig: GENS.s5,
    bio: 'Les lumières, le son, les fumées, les câbles sous les tapis : c’est lui. Quand tout va bien, personne ne sait qu’il est là. Il a grandi au village. Il a eu un théâtre à lui, autrefois, pendant trois saisons. Il porte une grosse chevalière de laiton, un accessoire du dernier spectacle.',
    motive: 'Aucun, disent les autres. Aliette Sauvan l’a connu haut comme trois pommes.',
    alibi: 'Dit qu’il était à la régie. Toutes les lumières du banquet sont parties à l’heure, à la seconde près.',
    secret: 'Son théâtre a fait faillite, et c’est sa mère qui avait signé. Il devait livrer la Miséricorde à un collectionneur, dimanche, à 7 h, au bout du pont.',
    lie: 'Il affirme qu’il lançait les lumières depuis la régie. Personne n’y a touché de 21 h 36 à 22 h 06.',
    lieReason: 'À 21 h 51, il était en haut de la Vis, devant une vitrine ouverte.',
    exclusion: 'Aucune : ses deux alibis étaient tenus par quelqu’un d’autre, une machine d’abord, une amie ensuite.',
    exclusionPieces: [], liePieces: ['A06', 'C06', 'C11']
  },
  {
    id: 'edwige', code: 'S6', name: 'Edwige Lenoir', age: 58, role: 'Antiquaire, experte du château', portrait: P('updo', 0.1, { glasses: true }), fig: GENS.s6,
    bio: 'Elle peut dater une chaise en s’asseyant dessus. En 2031, c’est elle qui a signé le certificat de la Miséricorde. Elle porte une coiffe pointue d’un mètre de haut, avec un voile, et elle passe les portes de profil.',
    motive: 'Elle connaissait un acheteur. Elle avait, disait-elle, « toujours connu un acheteur ».',
    alibi: 'Dit qu’elle était à table, et que la dague de la vitrine était authentique.',
    secret: 'Le 2 juin, elle a vu que la vitrine contenait une copie. Elle l’a écrit à Aliette Sauvan, et elle a promis de se taire.',
    lie: 'Elle affirme que la dague volée était authentique.',
    lieReason: 'Elle avait donné sa parole à Aliette Sauvan. Et une experte qui certifie un faux, cela se raconte très vite.',
    exclusion: 'À 21 h 51, elle est au premier plan d’une photo du banquet. On ne voit même que sa coiffe.',
    exclusionPieces: ['C12'], liePieces: ['A06', 'B07']
  },
  {
    id: 'barnabe', code: 'S7', name: 'Barnabé Rouget', age: 70, role: 'Ancien maçon, joue le moine', portrait: P('default', 0.1), fig: GENS.s7,
    bio: 'Il a remis debout la moitié des murs du canton. Il en parle comme de cousins. Depuis l’automne, il joue le moine, il sonne la cloche, il balaie la chapelle, et il n’est jamais pressé de rentrer.',
    motive: 'Personne ne connaît mieux que lui les murs de Vireval.',
    alibi: 'Dit qu’il sonnait le couvre-feu, à la chapelle, et qu’il ne connaît pas la Vis.',
    secret: 'En juin 1979, à quatorze ans, il a muré une porte dans la Vis. On lui avait dit : « Il y a des enfants qui entrent là-dedans. » Et depuis l’hiver, il dort dans la chapelle : il n’a plus d’autre adresse.',
    lie: 'Il affirme qu’il ne connaît pas la Vis.',
    lieReason: 'S’il parle de la porte, on ira voir. Et si l’on va voir partout, on trouvera son lit.',
    exclusion: 'De 21 h 48 à 21 h 53, il sonne cent un coups de cloche, à la main, et on les entend tous.',
    exclusionPieces: ['B11', 'C12'], liePieces: ['A06', 'A10']
  }
];

export const culprit = 'come';
export const accomplice = 'sidonie';
export const statementNodes = { amaury: 'a1', sidonie: 's1', brune: 'b1', tristan: 't1', come: 'c1', edwige: 'e1', barnabe: 'r1' };

// Figurines des autres voix du dossier (appels, écoutes, répondeurs).
export const figures = {
  aliette: GENS.aliette, quillard: GENS.quillard, vauthier: GENS.vauthier, malzac: GENS.malzac, dargent: GENS.dargent, maubert: GENS.maubert, avocat: GENS.garance, procureur: GENS.procureur,
  violette: GENS.violette, perrin: GENS.perrin, lou: GENS.lou, coste: GENS.coste, melanie: GENS.melanie, kessler: GENS.kessler, odile: GENS.odile, brule: GENS.brule
};

export const timeline = [
  { t: '01/06 10:00', what: 'Juin 1979. Un apprenti de quatorze ans mure une petite porte, dans la Vis. C’est Barnabé Rouget.', who: ['barnabe'], src: ['A10'] },
  { t: '23/06 15:00', what: 'Samedi 23 juin 2001. Un petit garçon de sept ans compte quatre-vingt-quatre marches, et le dit à la guide. Elle rit.', who: ['come', 'aliette'], src: ['C05'] },
  { t: '14/04 11:00', what: 'Samedi 14 avril 2035. Aliette Sauvan fait vieillir une copie et polir la vraie Miséricorde. Elle échange les deux.', who: ['aliette', 'brune'], src: ['B05', 'B14'] },
  { t: '02/06 16:00', what: 'Samedi 2 juin 2035. Edwige Lenoir s’aperçoit que la vitrine contient une copie. Elle promet de se taire.', who: ['edwige'], src: ['B07'] },
  { t: '23/06 18:05', what: 'Côme Lagarde prend, au piton 7, la dague de son costume de garde.', who: ['come'], src: ['C03'] },
  { t: '23/06 20:00', what: 'Le pont-levis se lève. Cent soixante personnes sont enfermées jusqu’à 7 h.', who: [], src: ['A01'] },
  { t: '23/06 21:00', what: 'Douze lanternes, une à chaque archère, allumées en même temps par douze enfants.', who: ['aliette'], src: ['A05', 'A09'] },
  { t: '23/06 21:36', what: 'Côme Lagarde quitte la régie. Les lumières continuent sans lui.', who: ['come'], src: ['C06', 'C10'] },
  { t: '23/06 21:38', what: 'Le chevalier entre dans la Vis. Deux minutes plus tard, un chevalier en sort. Ce n’est pas le même.', who: ['tristan', 'sidonie'], src: ['A05', 'B09'] },
  { t: '23/06 21:43', what: 'Lou Marchetti photographie la tour. Sur l’image, il y a une lumière de trop, à la hauteur de la marche 57.', who: ['come'], src: ['B06', 'B04'] },
  { t: '23/06 21:46', what: 'Aliette Sauvan compte les lumières sur ses doigts, et elle monte.', who: ['aliette'], src: ['A05', 'A08'] },
  { t: '23/06 21:50', what: 'Tristan Morvan reçoit une piqûre dans le dos, au poste de secours.', who: ['tristan'], src: ['B10'] },
  { t: '23/06 21:51', what: 'Mort d’Aliette Sauvan. Sa lanterne tombe, et s’éteint.', who: ['aliette', 'come'], src: ['A02', 'A09'] },
  { t: '23/06 21:55', what: 'Dans la salle des gardes, une petite fille donne une pâquerette au chevalier. Il s’agenouille pour la prendre.', who: ['sidonie'], src: ['A08', 'B09'] },
  { t: '23/06 22:06', what: 'Un effet de lumière part avec trois secondes de retard. Une main est revenue sur le pupitre.', who: ['come'], src: ['C06'] },
  { t: '23/06 22:14', what: 'Tristan Morvan a repris sa place dans l’armure.', who: ['tristan', 'sidonie'], src: ['A05', 'B09'] },
  { t: '23/06 22:31', what: 'Amaury de Vireval et Edwige Lenoir montent chercher la dague. Ils trouvent une vitrine vide, et Aliette Sauvan.', who: ['amaury', 'edwige'], src: ['A03', 'A05'] },
  { t: '23/06 23:10', what: 'Les gardes rendent leurs dagues. Celle du piton 7 est la plus propre des douze.', who: ['come'], src: ['C03', 'B03'] }
];

const tours = Array.from({ length: 5 }, (_, i) => { const y = 88 - i * 13; return `<path d="M42,${y} Q60,${y - 3} 78,${y - 13}" fill="none" stroke="#e0b04a" stroke-width="3.6" stroke-linecap="round"/><path d="M42,${y - 6.5} Q60,${y - 9.5} 78,${y - 19.5}" fill="none" stroke="#7d95b8" stroke-width="3.6" stroke-linecap="round"/>`; }).join('');
export const ui = {
  storage: 'ns3d-tr', brand: ['À\u00a0tour', 'de\u00a0rôle'], globe: 'chateau', cale: true, deviceCode: 'TEL', codeWhere: 'Le code vous a été donné avec l’épisode.',
  goal: 'Identifier qui a tué Aliette Sauvan, qui l’a aidé sans le savoir, l’arme, le chemin, l’heure, le mobile et la mise en scène, avant 7 h, quand le pont-levis descendra et que tout le monde s’en ira.',
  audio: 'Enregistrements', video: null, snow: false,
  emblem: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#1b2438" stroke="#d9b25f" stroke-width="4"/><circle cx="88" cy="32" r="8" fill="#f4e6bf"/><path d="M36,98 V34 H84 V98 Z" fill="#a89c86"/><path d="M31,36 V20 H39 V26 H47 V20 H56 V26 H64 V20 H73 V26 H81 V20 H89 V36 Z" fill="#c2b69e"/><path d="M42,98 V38 H78 V98 Z" fill="#2a2620"/>${tours}<path d="M14,98 H106" stroke="#d9b25f" stroke-width="3" stroke-linecap="round"/></svg>`,
  shortName: 'À tour de rôle', description: 'À tour de rôle — enquête policière coopérative et connectée, en 3D. Un château fort la nuit d’une fête médiévale, un pont-levis levé, une tour à observer sous tous les angles, des preuves à prendre en main, des écoutes téléphoniques, un relevé bancaire, un test ADN express et un aveu en direct.'
};
