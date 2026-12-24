// Grandeur nature — données générales : méta, actes, profils, lieux, suspects, chronologie, interface.
import { GENS } from '../decor/personnes.js';

export const meta = {
  title: 'Grandeur nature',
  subtitle: 'Une enquête à Merlevent, haut Jura',
  tagline: 'Tournez autour. La vérité a un autre côté.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'MERLEVENT-2033-GN',
  truthCode: 'TAMIS-0048',
  setting: 'Merlevent, 1 140 habitants, tout en haut du Jura. Derrière une vitrine de la rue du Puits, il y a le même bourg, en tout petit : les mêmes toits, les mêmes rues, la même église, avec son horloge et son coq. Une vieille dame l’a construit toute seule, en quarante ans. Chaque soir, à 22 h, elle « fait le soir » : elle allume les lampes, elle sort la bonne météo, et elle pose chaque figurine à l’endroit où se trouve la personne, en vrai. Elle ne se trompe jamais. Vendredi soir, il neigeait. À 23 h 41, quelqu’un a appelé, sans dire son nom. Blanche Aubertin était par terre, au pied de sa ville.',
  playerRole: 'Vous êtes l’équipe de garde de la section de recherches. La route de Merlevent est coupée par la neige : vous enquêtez depuis vos bureaux. Un technicien a relevé l’atelier en trois dimensions, au millimètre : vous pouvez tourner autour, vous pencher, vous approcher de tout. Le reste passe par votre téléphone de service. Chacun de vous a un rôle, et une information que lui seul connaît. Il est 13 h. À 17 h, un camion vient détruire la maquette.',
  disclaimer: 'Tous les personnages, le bourg, les sociétés et les numéros de ce jeu sont fictifs. La neige, les optiques et les escabeaux sont ceux du jeu : ce n’est ni un manuel de photographie, ni un manuel de médecine. Si un enfant est seul à sa fenêtre, en face de chez vous, laissez une lampe allumée.',
  secrets: ['aime_aveu', 'zelie_aveu', 'Combe-Noire', '172 900', 'mètres carrés volés', 'photo prise dans la maquette', 'avant tout le monde']
};

export const victim = {
  name: 'Blanche Aubertin', age: 79, born: '12/03/1953',
  role: 'Ancienne dessinatrice du cadastre. Depuis quarante ans, elle construit Merlevent au cinquantième, dans l’ancienne remise des pompiers.',
  portrait: 'Une blouse bleue, un tablier plein de colle, un chignon où elle rangeait ses crayons. Elle parlait peu. Quand elle savait quelque chose, elle ne disait rien : elle déplaçait une figurine. Tout le monde, à Merlevent, a son double de trois centimètres dans la vitrine. Il ne manquait qu’elle.',
  discovery: 'Vendredi 21 janvier 2033, à 23 h 52, les gendarmes trouvent Blanche Aubertin au pied de sa maquette. Elle a 79 ans. À côté d’elle, un escabeau en aluminium est couché. Chaque soir, elle montait dessus pour faire tomber de la fausse neige sur le bourg. Pour la brigade, c’est une chute, et c’est triste, et c’est tout. Mais une petite fille a vu un géant.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La petite église s’est éteinte', envelope: 'Enveloppe 1',
    summary: 'Un escabeau trop propre, un balai, des traces dans la neige, une horloge arrêtée : établir que Blanche Aubertin n’était pas seule, et à quelle heure exacte elle est tombée.',
    intro: 'Samedi 22 janvier 2033, 13 h. Dehors, la neige a tout arrondi. Sur votre bureau : un dossier mince, un téléphone, une lampe. Au bout du fil, la commandante Vauthier ne crie pas, et c’est toujours mauvais signe. « On me demande de signer un accident avant ce soir. À 17 h, un camion emporte la maquette à la déchetterie. Je veux bien signer. Mais une gamine de sept ans a vu un géant se pencher sur la ville, et je n’arrive pas à penser à autre chose. Vous avez quatre heures. Tournez autour. »',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Tourner autour de l’atelier, en 3D : pivotez, zoomez, penchez-vous sur la ville.', 'Prendre en main la petite église, et la regarder par-dessous.', 'Répondre à l’appel vidéo du médecin légiste, et écouter le premier téléphone.', 'Trouver l’heure exacte de la chute : c’est la clé de l’enveloppe 2.'],
    gate: 'acte2'
  },
  {
    id: 2, title: 'Acte II — Vue du belvédère', envelope: 'Enveloppe 2',
    summary: 'Quelqu’un a tenu le bras de Blanche Aubertin. Onze minutes plus tard, une belle photo du bourg part sur Internet. Reste à savoir d’où elle a été prise.',
    intro: 'Samedi, 14 h 15. 22 h 41. À cette minute, une vieille dame est tombée, et une église de quarante-huit centimètres s’est éteinte. Quelqu’un était là, avec elle. Il est entré par la cour, il est resté une demi-heure, et il n’a appelé personne. Dehors, le bourg dormait. C’est du moins ce que tout le monde dit. Sur la maquette, les figurines, elles, disent autre chose.',
    objectives: ['Regarder sous la table, à la lampe torche.', 'Prendre en main la maison du 7, rue Basse, et l’ouvrir.', 'Comparer la photo du soir avec tout ce que vous savez de cette nuit-là, puis retrouver l’endroit exact où l’appareil était posé.', 'Choisir à qui faire passer l’unique test ADN.', 'Répondre à l’appel de la commandante : vos réponses ont des conséquences.'],
    gate: 'acte3'
  },
  {
    id: 3, title: 'Acte III — Personne ne mesure sa maison', envelope: 'Enveloppe 3',
    summary: 'Un relevé de compte, un manteau bleu, une liste de surfaces cachée sous la ville : comprendre ce que Blanche Aubertin allait rendre, dimanche, et à qui.',
    intro: 'Samedi, 15 h 45. Un mètre cinquante. La photo du soir n’a pas été prise du belvédère, à une demi-heure de marche. Elle a été prise du belvédère de la table, dans l’atelier, pendant qu’une femme vivait encore, par terre, de l’autre côté. Quelqu’un a visé, réglé, attendu que l’image soit nette. Le camion a mis ses chaînes. Il sera là à 17 h.',
    objectives: ['Fouiller le bureau du secrétariat, à la mairie : cinq minutes, pas une de plus.', 'Analyser le relevé de compte, ligne par ligne.', 'Revoir l’atelier tel qu’il était à 22 h 35, grâce à la photo d’une tablette.', 'Rejouer la nuit avec les figurines, puis avec vos téléphones.', 'Interroger le coupable en vidéo, puis porter l’accusation avant 17 h.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef d’équipe', icon: '▲', desc: 'Lieux, plan en relief, fouilles. Vous autorisez les perquisitions.' },
  { id: 'scientifique', name: 'Expert scientifique', icon: '●', desc: 'Corps, neige, mesures, preuves en 3D, test ADN.' },
  { id: 'interrogatoire', name: 'Enquêteur du bourg', icon: '■', desc: 'Auditions, voisins, carnets. On vous raconte tout, même ce que vous ne demandez pas.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Écoutes, images, registres, comptes en banque.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef d’équipe et Enquêteur du bourg', desc: 'Pièces marquées A. Rôles : Chef d’équipe (▲) et Enquêteur du bourg (■).' }, { id: 'B', name: 'Enquêteur B — Expert scientifique et Analyste', desc: 'Pièces marquées B. Rôles : Expert scientifique (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef d’équipe et Analyste', desc: 'Lieux, fouilles, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, mesures, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur du bourg', desc: 'Auditions, voisins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef d’équipe', desc: 'Lieux, plan en relief, fouilles.' }, { id: 'scientifique', name: 'Expert scientifique', desc: 'Corps, examen vidéo, mesures, test ADN.' }, { id: 'interrogatoire', name: 'Enquêteur du bourg', desc: 'Auditions, voisins et carnets.' }, { id: 'archives', name: 'Analyste', desc: 'Écoutes, images, registres, comptes en banque.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

// Lieux du bourg (les identifiants sont ceux des points d'ancrage de la maquette).
export const places = [
  { id: 'place', name: 'Place de l’Église', desc: 'Le milieu du bourg. Une fontaine gelée, un banc, un sapin qu’on n’a pas eu le cœur d’enlever.' },
  { id: 'atelier', name: 'L’atelier', desc: '4, rue du Puits. Une vitrine sur la rue, une porte sur la cour, et une ville entière au milieu.' },
  { id: 'eglise', name: 'L’église', desc: 'Un clocher de 24 mètres, une horloge qui avance, un coq. Fulbert Josse a la clé.' },
  { id: 'mairie', name: 'La mairie', desc: 'Deux bureaux, un poêle, un tableau de clés. Le secrétariat est au fond.' },
  { id: 'cafe', name: 'Chez Josiane', desc: 'Le café. Ouvert jusqu’à minuit, ou jusqu’à ce que le dernier ait fini de raconter.' },
  { id: 'pharmacie', name: 'Rue du Puits', desc: 'La pharmacie et sa caméra, juste en face de la vitrine de l’atelier.' },
  { id: 'ecole', name: 'L’école', desc: 'Vingt-deux élèves, un aquarium, et une salle de peinture qui sent la térébenthine.' },
  { id: 'cimetiere', name: 'Le cimetière', desc: 'Au-dessus du bourg. On y a la plus belle vue, et personne pour en profiter.' },
  { id: 'n7', name: 'Rue Basse', desc: 'Côté pair, des maisons. Côté impair, un grand trou blanc.' },
  { id: 'naima', name: 'Chez Naïma Belhadj', desc: 'Premier étage, en face de l’atelier. Une fenêtre avec des autocollants de poissons.' },
  { id: 'ferme', name: 'Ferme des Essarts', desc: 'À quinze minutes en voiture. Un vieux monsieur qui a de la fièvre.' },
  { id: 'barriere', name: 'Barrière du Belvédère', desc: 'Elle se ferme quand la neige est annoncée. Au-delà, vingt minutes à pied.' },
  { id: 'belvedere', name: 'Le belvédère', desc: 'À 1 400 mètres du clocher. Un parapet, une table d’orientation, et tout le bourg en bas.' }
];
export const travel = [
  ...['eglise', 'mairie', 'cafe', 'pharmacie'].map((to) => ({ from: 'place', to, km: 0, min: 1, mode: 'à pied' })),
  { from: 'place', to: 'atelier', km: 0, min: 2, mode: 'à pied, par la venelle' },
  { from: 'place', to: 'ecole', km: 0, min: 3, mode: 'à pied' },
  { from: 'place', to: 'n7', km: 0, min: 3, mode: 'à pied' },
  { from: 'place', to: 'cimetiere', km: 0, min: 4, mode: 'à pied' },
  { from: 'pharmacie', to: 'naima', km: 0, min: 1, mode: 'à pied' },
  { from: 'place', to: 'barriere', km: 2, min: 5, mode: 'en voiture' },
  { from: 'barriere', to: 'belvedere', km: 1, min: 20, mode: 'à pied' },
  { from: 'place', to: 'ferme', km: 9, min: 15, mode: 'en voiture' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'genevieve', code: 'S1', name: 'Geneviève Tournier', age: 63, role: 'Maire de Merlevent', portrait: P('updo', 0.3, { glasses: true }), fig: GENS.s1,
    bio: 'Maire depuis trois mandats. Elle connaît le prix du sel de déneigement au centime près. Elle est veuve depuis six ans, et elle dit encore « nous » quand elle parle du budget.',
    motive: 'C’est elle qui a fait démolir la rue Basse. Dimanche, Blanche Aubertin devait parler, devant tout le monde, des maisons démolies.',
    alibi: 'Dit qu’elle était chez elle, sur le budget.',
    secret: 'Tous les vendredis soir, elle monte au cimetière, avec un pliant et un thermos. Elle lit à son mari le compte rendu du conseil municipal. « Il s’endormait toujours au point trois. »',
    lie: 'Elle affirme qu’elle était chez elle vendredi soir.',
    lieReason: 'Elle a peur qu’un bourg qui voit sa maire parler à une tombe ne vote plus pour elle.',
    exclusion: 'À 22 h 40, le conducteur du chasse-neige la voit au cimetière. Et les traces de la cour, à cette heure-là, sont des 43. Elle chausse du 38.',
    exclusionPieces: ['C11', 'C12'], liePieces: ['A06', 'C11']
  },
  {
    id: 'lambert', code: 'S2', name: 'Lambert Oudinot', age: 57, role: 'Géomètre-expert', portrait: P('default', 0.4, { glasses: true }), fig: GENS.s2,
    bio: 'Il a mesuré toutes les maisons, tous les champs, et un jour, par amour, un cèdre. Depuis quelque temps, il compte ses pas à voix basse, comme on dit une prière.',
    motive: 'Il a signé toutes les surfaces de la rue Basse. Si elles sont fausses, c’est lui le faussaire.',
    alibi: 'Dit qu’il était au lit à 21 h 30, avec un livre.',
    secret: 'Il perd la vue. La nuit, quand personne ne le voit, il apprend le bourg par cœur, en comptant ses pas. Il n’a pas ouvert un livre depuis l’automne.',
    lie: 'Il affirme qu’il lisait dans son lit.',
    lieReason: 'Un géomètre qui ne voit plus, ce n’est plus un géomètre.',
    exclusion: 'Il est filmé devant la pharmacie à 22 h 38 et à 22 h 44. La porte de la rue était au verrou, et ses pieds, du 42, ne sont pas dans la cour.',
    exclusionPieces: ['B09', 'A09'], liePieces: ['A06', 'B09']
  },
  {
    id: 'zelie', code: 'S3', name: 'Zélie Mercadier', age: 22, role: 'Apprentie de Blanche Aubertin', portrait: P('beanie', 0.5), fig: GENS.s3,
    bio: 'Un bonnet, un manteau jaune, de la peinture jusque dans les oreilles. Elle sait faire un géranium de deux millimètres. Elle ne sait pas dire merci sans renverser quelque chose.',
    motive: 'La veille, c’est elle qui a changé la sangle de l’escabeau. Et elle est la seule, avec la mairie, à avoir une clé de la cour.',
    alibi: 'Dit qu’elle était au café jusqu’à minuit.',
    secret: 'Dans tout Merlevent, il manquait une figurine : celle de Blanche. Zélie l’a peinte en cachette, à l’école, trois soirs de suite. À 23 h 15, elle est venue la poser. Elle a trouvé Blanche par terre, elle a cru que c’était sa sangle, et elle a tout rangé.',
    lie: 'Elle affirme qu’elle était au café, et qu’elle n’est pas passée à l’atelier.',
    lieReason: 'Elle croit qu’elle l’a tuée.',
    exclusion: 'N’a pas tué : ses pas dans la cour sont de 23 h 15, et la sangle a tenu. Mais elle a échangé les escabeaux et balayé les traces. Elle est la complice, sans l’avoir voulu.',
    exclusionPieces: ['B11', 'B14', 'A09'], liePieces: ['A06', 'B11']
  },
  {
    id: 'fulbert', code: 'S4', name: 'Fulbert Josse', age: 76, role: 'Sacristain, remonte l’horloge', portrait: P('default', 0.15, { beard: true }), fig: GENS.s4,
    bio: 'Il remonte l’horloge à la main, soixante-douze tours, tous les soirs. Il parle au coq. À 22 h, il fait cligner l’église deux fois, et il refuse de dire pourquoi.',
    motive: 'Il est le dernier à avoir « parlé » à Blanche Aubertin. On l’a vu, ces derniers jours, marcher tout seul en rond dans la sacristie.',
    alibi: 'Dit qu’il était à l’église, et qu’il remontait l’horloge.',
    secret: 'Il apprend à danser, par téléphone. Trois vendredis de suite, une valse, avec le combiné coincé sous le menton. Dimanche, après la cérémonie, il voulait inviter Blanche.',
    lie: 'Aucun mensonge : il était bien à l’église. Il a seulement oublié de dire qu’il y dansait.',
    lieReason: 'Il trouve qu’à 76 ans, cela ne se dit pas.',
    exclusion: 'De 22 h 33 à 22 h 52, il est au téléphone fixe de la sacristie.',
    exclusionPieces: ['B05'], liePieces: []
  },
  {
    id: 'aime', code: 'S5', name: 'Aimé Chastain', age: 54, role: 'Secrétaire de mairie, auteur de « La photo du soir »', portrait: P('default', 0.6, { glasses: true }), fig: GENS.s5,
    bio: 'Il écrit les arrêtés, les faire-part, et les lettres des gens qui n’osent pas. Chaque soir, il monte au belvédère et il publie une photo du bourg. Tout le monde lui dit bonne nuit sans le connaître vraiment.',
    motive: 'Il s’est occupé de tous les papiers de la rue Basse. Blanche Aubertin lui avait demandé un rendez-vous, mardi.',
    alibi: 'Dit qu’il était au belvédère de 22 h 30 à 23 h 15, pour la photo du soir. La photo est là : 22 h 52.',
    secret: 'Il tapait les actes de la rue Basse avec des surfaces trop petites. La différence partait sur le compte d’une société au nom de sa mère. 172 900 €. Il avait commencé pour lui payer une chambre avec vue.',
    lie: 'Il affirme qu’il était au belvédère, et que sa photo le prouve.',
    lieReason: 'Cacher le vol, et la mort de Blanche Aubertin.',
    exclusion: 'Aucune : ses pas, sa figurine, son sang et son appareil étaient dans l’atelier.',
    exclusionPieces: [], liePieces: ['A06', 'A07', 'C11']
  },
  {
    id: 'naima', code: 'S6', name: 'Naïma Belhadj', age: 36, role: 'Infirmière libérale', portrait: P('bob', 0.7), fig: GENS.s6,
    bio: 'Quarante patients, trois vallées, une voiture qui tousse. Elle pose des questions très douces, et on se retrouve à montrer sa langue.',
    motive: 'Sa fenêtre donne sur l’atelier. Elle a la clé des médicaments de Blanche Aubertin, et elle ment sur sa soirée.',
    alibi: 'Dit qu’elle était à la maison, avec sa fille.',
    secret: 'Elle soignait un malade à la ferme des Essarts, et Mina, 7 ans, était seule. Blanche Aubertin veillait sur la petite, depuis l’atelier : une lampe tournée vers sa fenêtre, toute la soirée.',
    lie: 'Elle affirme qu’elle n’a pas quitté sa fille.',
    lieReason: 'On enlève des enfants pour moins que cela, pense-t-elle.',
    exclusion: 'De 21 h 05 à 23 h 25, elle est à la ferme des Essarts, à quinze minutes de route.',
    exclusionPieces: ['B10', 'C11'], liePieces: ['A05', 'A08', 'B10']
  },
  {
    id: 'ernest', code: 'S7', name: 'Ernest Perrodin', age: 68, role: 'Menuisier retraité, ancien propriétaire du 7, rue Basse', portrait: P('default', 0.35, { cap: true }), fig: GENS.s7,
    bio: 'Il a fait les portes de la moitié du bourg. La sienne est chez Josiane, contre le mur, en attendant une maison.',
    motive: 'Sa maison a été démolie le 10 janvier. Dans la vitrine de Blanche Aubertin, elle est toujours debout. Certains disent qu’il voulait la lui faire enlever.',
    alibi: 'Dit qu’il était couché, à cause de ses rhumatismes.',
    secret: 'Chaque soir, il vient devant la vitrine. Sur la maquette, il y a encore de la lumière chez lui. Il regarde sa maison dix minutes, il touche sa casquette, et il s’en va.',
    lie: 'Il affirme qu’il était couché.',
    lieReason: 'Un homme de son âge, le nez contre une vitre, tous les soirs : il a sa fierté.',
    exclusion: 'De 22 h 31 à minuit, il est au café, devant cinq personnes et trois tisanes.',
    exclusionPieces: ['C12', 'A12'], liePieces: ['A06', 'A12', 'B09']
  }
];
export const culprit = 'aime';
export const accomplice = 'zelie';
export const statementNodes = { genevieve: 'g1', lambert: 'l1', zelie: 'z1', fulbert: 'f1', aime: 'a1', naima: 'b1', ernest: 'e1' };

// Visages des autres voix au téléphone (figurines).
export const figures = {
  blanche: GENS.blanche, mina: GENS.mina, vauthier: GENS.vauthier, malzac: GENS.malzac, dargent: GENS.dargent, josiane: GENS.josiane, yvette: GENS.yvette, corentin: GENS.corentin,
  renee: GENS.renee, faivre: GENS.faivre, maubert: GENS.maubert, avocat: GENS.lorrain, procureur: GENS.procureur
};

export const timeline = [
  { t: '04/10 09:00', what: 'En 2032, premier virement détourné sur la rue Basse. Six maisons, six actes aux surfaces rognées.', who: ['aime', 'lambert'], src: ['C04', 'B04', 'C05'] },
  { t: '10/01 09:00', what: 'Démolition du 7, rue Basse. Blanche Aubertin refuse de l’ôter de la maquette.', who: ['ernest'], src: ['A10'] },
  { t: '18/01 18:00', what: 'Mardi : Blanche Aubertin prévient Aimé Chastain. « Dis-le avant dimanche. »', who: ['aime'], src: ['C13'] },
  { t: '20/01 16:05', what: 'Zélie Mercadier achète et pose une sangle neuve sur l’escabeau de bois.', who: ['zelie'], src: ['B14'] },
  { t: '21/01 17:40', what: 'La clé « Atelier – cour » quitte le tableau de la mairie.', who: ['aime'], src: ['C10'] },
  { t: '21/01 21:05', what: 'Naïma Belhadj arrive à la ferme des Essarts. Mina est seule.', who: ['naima'], src: ['B10'] },
  { t: '21/01 22:00', what: 'Les deux églises se disent bonsoir. Blanche Aubertin place les figurines.', who: ['fulbert'], src: ['A11', 'A13'] },
  { t: '21/01 22:05', what: 'Il commence à neiger.', who: [], src: ['A09'] },
  { t: '21/01 22:30', what: 'Les lampadaires s’éteignent. Aimé Chastain entre par la cour. Blanche Aubertin pose sa figurine à la porte du petit atelier, et continue à neiger.', who: ['aime'], src: ['A09', 'B07', 'C08'] },
  { t: '21/01 22:41', what: 'Il lui saisit le bras. L’escabeau glisse. En tombant, elle arrache le fil de la petite église.', who: ['aime'], src: ['A14', 'A11', 'B02', 'B14'] },
  { t: '21/01 22:52', what: 'Il pose son appareil sur le belvédère de la maquette, et il prend « La photo du soir ».', who: ['aime'], src: ['A07', 'B13'] },
  { t: '21/01 22:55', what: 'Il reprend sa figurine dans la petite cour et la pose au belvédère. Le coq du clocher le pique.', who: ['aime'], src: ['C08'] },
  { t: '21/01 23:00', what: 'Il repart par la cour. Blanche Aubertin meurt vers cette heure-là.', who: ['aime'], src: ['A09', 'B02'] },
  { t: '21/01 23:12', what: 'La photo du soir est publiée, depuis l’ordinateur de la mairie.', who: ['aime'], src: ['B13'] },
  { t: '21/01 23:15', what: 'Zélie Mercadier entre par la cour. Elle range l’escabeau de bois, couche l’autre, balaie.', who: ['zelie'], src: ['A09', 'B14'] },
  { t: '21/01 23:41', what: 'Elle appelle les gendarmes depuis l’école, sans dire son nom.', who: ['zelie'], src: ['A03', 'B11'] }
];

export const ui = {
  storage: 'ns3d-gn', brand: ['Grandeur', 'nature'],
  deviceCode: 'TEL',
  codeWhere: 'Le code vous a été donné avec l’épisode.',
  goal: 'Identifier qui a fait tomber Blanche Aubertin, qui l’a aidé cette nuit-là, la manière, l’heure, le mobile et la mise en scène, avant 17 h, quand le camion viendra détruire la maquette.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#16233a" stroke="#d9b45c" stroke-width="4"/><path d="M14,84 q24,-10 46,-8 q24,2 46,10 l-4,14 q-20,14 -42,14 q-24,0 -42,-14 Z" fill="#eef2f8"/><path d="M54,78 V44 l8,-16 l8,16 V78 Z" fill="#d8c7a6"/><path d="M52,45 l10,-22 l10,22 Z" fill="#7d3b2c"/><circle cx="62" cy="52" r="4.4" fill="#ffd98a" stroke="#3b2a1c" stroke-width="1.4"/><path d="M59,78 v-9 q3,-5 6,0 v9 Z" fill="#ffb765"/><path d="M26,80 V66 l9,-8 l9,8 V80 Z M78,82 V68 l9,-8 l9,8 V82 Z" fill="#b98a5c"/><path d="M24,67 l11,-10 l11,10 M76,69 l11,-10 l11,10" fill="none" stroke="#eef2f8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M31,80 v-8 h7 v8 Z M84,82 v-8 h6 v8 Z" fill="#ffb765"/><g fill="#eef2f8"><circle cx="30" cy="36" r="2"/><circle cx="44" cy="24" r="1.6"/><circle cx="84" cy="30" r="2"/><circle cx="92" cy="48" r="1.6"/><circle cx="22" cy="52" r="1.6"/></g></svg>',
  shortName: 'Grandeur nature',
  description: 'Grandeur nature — enquête policière coopérative et connectée, en 3D. Une scène de crime à observer sous tous les angles, un bourg entier sur une table, des preuves à prendre en main, des écoutes téléphoniques, un relevé bancaire, un test ADN express et un aveu en direct.'
};
