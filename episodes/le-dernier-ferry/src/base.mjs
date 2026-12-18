// Le Dernier Ferry — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Le Dernier Ferry',
  subtitle: 'Une enquête à la criée de Port-Ennor',
  tagline: 'À 19 h 30, le dernier ferry de la saison part pour Cork. Quelqu’un a déjà réservé sa cabine.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'PORT-ENNOR-2027-DF',
  truthCode: 'VIVIER-DE-NUIT',
  setting: 'Port-Ennor, port de pêche fictif de la côte bretonne. La criée, la nuit du vendredi 15 au samedi 16 janvier 2027. L’enquête se joue le samedi 16, de 15 h 30 au départ du ferry de 19 h 30.',
  playerRole: 'Vous êtes la brigade de recherches de Kerval, saisie le samedi 16 janvier 2027 à 15 h 30 par la procureure Solenn Le Goff. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, navires, entreprises et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction ; les identifiants de navires sont inventés.',
  secrets: ['ledu_aveu', 'bourhis_aveu', 'Je l’ai poussée', 'VIVIER', 'Cork, cabine 214', 'P-7 : identique']
};

export const victim = {
  name: 'Armelle Quéré', age: 52, born: '03/04/1974',
  role: 'Directrice de la criée de Port-Ennor depuis 2016.',
  portrait: 'Rigoureuse, respectée des patrons pêcheurs, redoutée des mareyeurs. Elle avait découvert que les pesées de la criée étaient truquées et voulait tout transmettre aux Affaires maritimes le lundi 18 janvier.',
  discovery: 'Le samedi 16 janvier 2027 à 5 h 40, Joël Penven, porteur à la criée, découvre le corps d’Armelle Quéré dans la chambre froide n° 2, assis contre une étagère, la porte refermée. La poignée intérieure de la porte a disparu. Le médecin de garde conclut à un accident : enfermée par erreur, la directrice serait morte de froid ou d’un malaise.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La chambre froide', envelope: 'Enveloppe 1',
    summary: 'Le corps dans la chambre froide 2, la poignée disparue, l’alarme de 23 h 09. La thèse de l’accident tient jusqu’au calcul de la température.',
    intro: 'Samedi 16 janvier, 15 h 30. Port-Ennor sent le gasoil et la marée. La criée est fermée, le quai désert : tout le port parle d’Armelle Quéré, morte enfermée dans une chambre froide. Le médecin de garde a signé : accident, entre 2 h et 4 h du matin. La procureure veut une réponse avant ce soir. Elle a une raison : à 19 h 30, le dernier ferry de la saison part pour l’Irlande.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Joindre le témoin qui vous a écrit avant que son bateau ne quitte le port.', 'Examiner la chambre froide (carte → Criée) et faire analyser ce qui doit l’être.', 'Dater l’ouverture de la chambre froide, et l’heure réelle de la mort.'],
    gate: 'thermo'
  },
  {
    id: 2, title: 'Acte II — Le bureau du premier', envelope: 'Enveloppe 2',
    summary: 'L’autopsie écarte l’accident : Armelle Quéré est morte dans son bureau vers 22 h 15, et quelqu’un a ouvert la chambre froide 2 à 23 h 06. La pesée truquée donne un mobile, et un mandat.',
    intro: 'Samedi, 16 h 30. L’autopsie est formelle : la tempe d’Armelle Quéré a heurté un angle droit, bien avant l’alarme. Son bureau, au premier étage de la criée, vient d’être rouvert. Quelqu’un y a fait le ménage. Pas assez.',
    objectives: ['Examiner le bureau de la directrice et envoyer ce que vous y trouvez au labo.', 'Comprendre la fraude au pesage et obtenir un mandat de perquisition.', 'Vérifier les alibis du soir : conseil municipal, belote, match, jetée, station.', 'Établir qui a ouvert la chambre froide 2 à 23 h 06.'],
    gate: 'porte'
  },
  {
    id: 3, title: 'Acte III — Le relais Centre', envelope: 'Enveloppe 3',
    summary: 'Les réquisitions téléphoniques, le monte-charge, le labo : briser les derniers alibis et désigner l’assassin, son complice, et la mise en scène.',
    intro: 'Samedi, 17 h 45. Les opérateurs ont répondu, le journal du monte-charge est arrivé, et un nom figure sur la liste des passagers du ferry de 19 h 30. Il reste peu de temps.',
    objectives: ['Exploiter les réquisitions téléphoniques et le journal du monte-charge.', 'Confronter les deux hommes qui se couvrent l’un l’autre.', 'Identifier l’ADN du verre oublié dans le bureau.', 'Porter l’accusation avant le départ du ferry.'],
    gate: null
  }
];

// Les profils de pièces correspondent aux quatre rôles de l'épisode.
export const profiles = [
  { id: 'terrain', name: 'Cheffe d’enquête', icon: '▲', desc: 'Constatations, lieux, plan du port, perquisitions. Vous dirigez les fouilles.' },
  { id: 'scientifique', name: 'Légiste', icon: '●', desc: 'Corps, température, autopsie, analyses. Vous seule entrez à l’IML.' },
  { id: 'interrogatoire', name: 'Enquêteur de proximité', icon: '■', desc: 'Auditions et témoins. Vous connaissez le port, et l’un des suspects depuis l’enfance.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Badges, registres, relevés, téléphonie, AIS. Vous croisez les données.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Cheffe et Proximité', desc: 'Pièces marquées A. Rôles : Cheffe d’enquête (▲) et Enquêteur de proximité (■).' }, { id: 'B', name: 'Enquêteur B — Légiste et Analyste', desc: 'Pièces marquées B. Rôles : Légiste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Cheffe d’enquête et Analyste', desc: 'Lieux, perquisitions, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêteur de proximité', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Cheffe d’enquête', desc: 'Constatations, lieux, plan du port, perquisitions.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, température, autopsie, analyses, IML.' }, { id: 'interrogatoire', name: 'Enquêteur de proximité', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Badges, registres, relevés, téléphonie, AIS.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const cooling = { start: 37, plateau: 60, rate: 2, measured: 23.5, measuredAt: '06:00', room: 2.0 };

export const places = [
  { id: 'criee', name: 'Criée de Port-Ennor', desc: 'Halle de vente, chambres froides 1 et 2 (+2 °C) au rez-de-chaussée, bureau de la directrice au 1er étage, desservi par l’escalier et par le monte-charge.' },
  { id: 'bar', name: 'Bar des Marées', desc: 'Bar du port, face au quai des chalutiers. Ferme à 1 h.' },
  { id: 'ecume', name: 'Restaurant L’Écume', desc: 'Restaurant du port, à côté du bar.' },
  { id: 'jetee', name: 'Jetée et phare', desc: 'Bout de la jetée nord, sous le phare.' },
  { id: 'mairie', name: 'Mairie', desc: 'Salle du conseil municipal, place de l’Église.' },
  { id: 'hotel', name: 'Hôtel de l’Amirauté', desc: 'Hôtel du front de mer.' },
  { id: 'station', name: 'Station-service du port', desc: 'Automate 24 h/24, route de Kerval.' },
  { id: 'cinema', name: 'Cinéphare', desc: 'Cinéma de Kerval, zone du Roudour.' },
  { id: 'kerhuel', name: 'Kerhuel', desc: 'Hameau à l’intérieur des terres, domicile d’Erwan et Nadine Le Du.' }
];

export const travel = [
  { from: 'criee', to: 'bar', km: 0.2, min: 3, mode: 'à pied' },
  { from: 'criee', to: 'ecume', km: 0.25, min: 4, mode: 'à pied' },
  { from: 'criee', to: 'jetee', km: 0.6, min: 8, mode: 'à pied' },
  { from: 'bar', to: 'jetee', km: 0.45, min: 6, mode: 'à pied' },
  { from: 'criee', to: 'hotel', km: 0.5, min: 7, mode: 'à pied' },
  { from: 'criee', to: 'mairie', km: 0.8, min: 10, mode: 'à pied (4 min en voiture)' },
  { from: 'criee', to: 'station', km: 2.6, min: 6, mode: 'voiture' },
  { from: 'criee', to: 'cinema', km: 7, min: 12, mode: 'voiture' },
  { from: 'criee', to: 'kerhuel', km: 14, min: 18, mode: 'voiture' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'bourhis', code: 'S1', name: 'Loïc Bourhis', age: 47, role: 'Mareyeur, gérant de Marée Bourhis', portrait: P('messy', 0.5, { beard: true }),
    bio: 'Premier acheteur de la criée depuis dix ans, numéro d’acheteur M-07. Trente salariés, quatre camions, et une veste de quart orange « Ennor-Pro » qu’il ne quitte jamais.',
    motive: 'Armelle Quéré avait découvert que ses lots étaient pesés 12 % sous leur poids réel, et allait le dénoncer lundi aux Affaires maritimes.',
    alibi: 'Dit avoir quitté L’Écume à 20 h 50, puis joué à la belote au Bar des Marées de 21 h 15 à la fermeture, sans quitter la table.',
    secret: 'Revenu au bureau de la directrice à 22 h 08 pour une « dernière chance », il l’a poussée violemment à 22 h 14 : sa tempe a heurté l’angle du coffre. Il a appelé Erwan Le Du à 22 h 21, emporté le dossier « Pesées 2026 », et réservé le ferry pour Cork le lendemain matin.',
    lie: 'Il affirme ne pas avoir quitté la table de belote de la soirée.',
    lieReason: 'Cacher sa visite au bureau.',
    exclusion: 'Aucune : il quitte la table à 22 h 03 (reprise du match), son téléphone appelle Le Du à 22 h 21 depuis la zone de la criée (relais Centre), il revient payer une tournée à 22 h 34.',
    exclusionPieces: [], liePieces: ['B07', 'B08', 'C01', 'C10']
  },
  {
    id: 'ledu', code: 'S2', name: 'Erwan Le Du', age: 39, role: 'Peseur juré de la criée', portrait: P('beanie', 0.45),
    bio: 'Peseur juré depuis 2019, responsable des balances et des chambres froides. Conduit la Kangoo blanche de service n° 2. Endetté depuis la construction de sa maison à Kerhuel.',
    motive: 'Payé par Loïc Bourhis pour truquer les pesées : la dénonciation l’aurait envoyé en prison avec lui.',
    alibi: 'Dit avoir regardé Nantes–Rennes chez lui à Kerhuel et s’être couché après le match, sans ressortir.',
    secret: 'Appelé par Bourhis à 22 h 21, il est venu à la criée avec la Kangoo à 23 h 02, a descendu le corps par le monte-charge, l’a installé dans la chambre froide 2 avec son double des clés, a démonté la poignée intérieure et déclenché l’alarme exprès, puis a essuyé l’angle du coffre.',
    lie: 'Il affirme ne pas être sorti de chez lui de la nuit.',
    lieReason: 'Cacher sa participation à la mise en scène.',
    exclusion: 'N’a pas porté le coup : à 22 h 21, son téléphone reçoit l’appel de Bourhis au relais de Kerhuel, à 18 min de la criée ; il ne part qu’à 22 h 40. Mais il est le complice.',
    exclusionPieces: ['C01', 'C02'], liePieces: ['C01', 'C02', 'C06']
  },
  {
    id: 'herve', code: 'S3', name: 'Hervé Quéré', age: 55, role: 'Ex-mari, patron du chalutier « Kerlaz »', portrait: P('bald', 0.6, { beard: true }),
    bio: 'Divorcé d’Armelle depuis 2021. Patron du chalutier Kerlaz, en difficulté depuis que la criée a refusé ses lots mal glacés en 2026.',
    motive: 'La criée d’Armelle avait sanctionné son bateau deux fois ; le divorce s’était mal terminé.',
    alibi: 'Dit avoir été en mer toute la nuit, sur zone de pêche, à 38 milles au large.',
    secret: 'Il ignore tout de la fraude. Il a tenté d’appeler Armelle par téléphone satellite à 20 h 05 pour parler de la vente de leur maison.',
    lie: 'Aucun mensonge sur la nuit ; il cache seulement qu’il voulait vendre la maison commune sans elle.',
    lieReason: '—',
    exclusion: 'Le signal AIS du Kerlaz (MMSI 227 018 640, information de l’Analyste) le place à plus de 30 milles au large de 20 h à 4 h.',
    exclusionPieces: ['B11'], liePieces: []
  },
  {
    id: 'maelys', code: 'S4', name: 'Maëlys Cariou', age: 34, role: 'Directrice adjointe de la criée', portrait: P('long', 0.3),
    bio: 'Bras droit d’Armelle Quéré depuis trois ans, candidate à sa succession. Ambitieuse, précise, discrète.',
    motive: 'Elle prenait la direction de la criée en cas de départ d’Armelle ; elles s’étaient disputées sur la réorganisation.',
    alibi: 'Dit avoir quitté la criée à 20 h et ne plus y être revenue, puis être allée au cinéma.',
    secret: 'Revenue à 21 h 05, elle a photographié le dossier « Pesées 2026 » sur le bureau d’Armelle pour le garder « en assurance », puis est partie au cinéma.',
    lie: 'Elle affirme avoir quitté la criée à 20 h sans revenir.',
    lieReason: 'Cacher qu’elle a photographié un dossier confidentiel.',
    exclusion: 'Elle achète son billet au Cinéphare à 21 h 28 et voit la séance de 21 h 45 à 23 h 40 avec Laure Gourvès, à 12 min de la criée.',
    exclusionPieces: ['C08'], liePieces: ['A06', 'A10']
  },
  {
    id: 'morvan', code: 'S5', name: 'Gaël Morvan', age: 61, role: 'Président du comité local des pêches', portrait: P('default', 0.55, { glasses: true }),
    bio: 'Ancien patron pêcheur, élu au conseil municipal. Allié d’Armelle contre le projet de marina, mais en conflit avec elle sur les quotas.',
    motive: 'Armelle menaçait de révéler qu’il avait couvert, des années plus tôt, des pesées « arrangées » pour les petits bateaux.',
    alibi: 'Dit avoir siégé au conseil municipal de 20 h 30 à 22 h 45.',
    secret: 'Armelle lui avait confié, jeudi, avoir « une preuve sur les pesées » et un rendez-vous « de la dernière chance » vendredi soir.',
    lie: 'Il affirme qu’Armelle ne lui parlait jamais de la criée en dehors des réunions.',
    lieReason: 'Ne pas être mêlé à l’affaire de fraude.',
    exclusion: 'Le procès-verbal du conseil municipal le fait parler à 22 h 12 et voter à 22 h 31, à 10 min à pied de la criée.',
    exclusionPieces: ['B05'], liePieces: ['B04']
  },
  {
    id: 'kerdraon', code: 'S6', name: 'Patrice Kerdraon', age: 58, role: 'Gardien de nuit de la criée', portrait: P('default', 0.65),
    bio: 'Gardien de nuit depuis quinze ans. Fatigué, endetté, il dort souvent dans sa voiture sur le parking de la criée pendant son service.',
    motive: 'Armelle Quéré lui avait adressé un dernier avertissement pour des rondes non faites.',
    alibi: 'Dit avoir fait ses rondes à 22 h, minuit, 2 h et 4 h sans quitter la criée.',
    secret: 'Il est parti faire le plein à 22 h 05, est revenu dormir dans sa voiture à 22 h 24 et a vu la Kangoo blanche de la criée au portail des chambres froides vers 23 h.',
    lie: 'Il affirme avoir fait ses rondes de 22 h et de minuit.',
    lieReason: 'Ne pas perdre son emploi.',
    exclusion: 'Il paie à la station du port à 22 h 11, à 6 min en voiture de la criée : impossible d’être au bureau à 22 h 14.',
    exclusionPieces: ['B06', 'A04'], liePieces: ['A07', 'A08', 'A06']
  },
  {
    id: 'delorme', code: 'S7', name: 'Marc-Antoine Delorme', age: 50, role: 'Promoteur du projet « Ennor Marina »', portrait: P('default', 0.35, { glasses: true }),
    bio: 'Promoteur immobilier venu de Nantes. Veut transformer le quai de la criée en port de plaisance. Écharpe rouge, téléphone à l’oreille.',
    motive: 'Armelle Quéré bloquait la cession du quai ; il avait déclaré dans la presse qu’« elle ne serait pas toujours là ».',
    alibi: 'Dit avoir fumé au bout de la jetée en téléphonant à sa femme, de 22 h 05 à 23 h environ.',
    secret: 'Il avait proposé à Armelle un poste de directrice du futur port de plaisance, qu’elle avait refusé.',
    lie: 'Il affirme n’avoir jamais rencontré Armelle Quéré en tête-à-tête.',
    lieReason: 'Cacher une tentative de corruption.',
    exclusion: 'Il téléphone de 22 h 09 à 22 h 47 sous le relais « Pointe du Phare », qui ne couvre que la jetée, et Tanguy Riou le voit fumer au bout de la jetée à 22 h 15.',
    exclusionPieces: ['C12', 'B10'], liePieces: ['A15']
  }
];
export const culprit = 'bourhis';
export const accomplice = 'ledu';
export const statementNodes = { bourhis: 'b1', ledu: 'e1', herve: 'h1', maelys: 'm1', morvan: 'g1', kerdraon: 'k1', delorme: 'd1' };

export const timeline = [
  { t: '15/01 17:30', what: 'Le chalutier Kerlaz (Hervé Quéré) appareille pour une marée de nuit.', who: ['herve'], src: ['B11'] },
  { t: '15/01 19:56', what: 'Maëlys Cariou sort de la criée.', who: ['maelys'], src: ['A06'] },
  { t: '15/01 20:12', what: 'Armelle Quéré sort de la criée pour dîner.', who: [], src: ['A06'] },
  { t: '15/01 20:15', what: 'Dîner à L’Écume, Armelle Quéré et Loïc Bourhis. Dispute vers 20 h 40 ; Bourhis part à 20 h 50.', who: ['bourhis'], src: ['A16'] },
  { t: '15/01 20:30', what: 'Ouverture du conseil municipal.', who: ['morvan'], src: ['B05'] },
  { t: '15/01 21:00', what: 'Coup d’envoi de Nantes–Rennes. Erwan Le Du regarde le match chez lui, à Kerhuel.', who: ['ledu'], src: ['B08', 'C02'] },
  { t: '15/01 21:05', what: 'Maëlys Cariou revient, entre au bureau de la direction (21 h 06) et photographie le dossier « Pesées 2026 » ; sortie à 21 h 12.', who: ['maelys'], src: ['A06', 'C09'] },
  { t: '15/01 21:15', what: 'Loïc Bourhis s’installe à la table de belote du Bar des Marées.', who: ['bourhis'], src: ['B07'] },
  { t: '15/01 21:26', what: 'Armelle Quéré entre à la criée, puis au bureau (21 h 27). Elle ne ressort plus.', who: [], src: ['A06'] },
  { t: '15/01 21:28', what: 'Maëlys Cariou achète son billet au Cinéphare (séance de 21 h 45 à 23 h 40).', who: ['maelys'], src: ['C08'] },
  { t: '15/01 21:58', what: 'Patrice Kerdraon prend son service.', who: ['kerdraon'], src: ['A06'] },
  { t: '15/01 22:01', what: 'Loïc Bourhis paie une tournée par carte au Bar des Marées.', who: ['bourhis'], src: ['C10'] },
  { t: '15/01 22:03', what: 'Reprise du match : Bourhis quitte la table de belote.', who: ['bourhis'], src: ['B07', 'B08'] },
  { t: '15/01 22:05', what: 'Kerdraon sort par le portail véhicules. Delorme sort de l’hôtel de l’Amirauté.', who: ['kerdraon', 'delorme'], src: ['A06', 'B10'] },
  { t: '15/01 22:08', what: 'Tanguy Riou voit un homme en veste orange marcher vite vers la porte des mareyeurs de la criée.', who: ['bourhis'], src: ['TANGUY'] },
  { t: '15/01 22:09', what: 'Delorme téléphone à sa femme jusqu’à 22 h 47, relais « Pointe du Phare ».', who: ['delorme'], src: ['C12'] },
  { t: '15/01 22:11', what: 'Kerdraon paie à la station du port.', who: ['kerdraon'], src: ['B06'] },
  { t: '15/01 22:12', what: 'Gaël Morvan prend la parole au conseil municipal.', who: ['morvan'], src: ['B05'] },
  { t: '15/01 22:14', what: 'Dans le bureau, Bourhis pousse violemment Armelle Quéré : sa tempe heurte l’angle du coffre-fort. La pendule tombe derrière le coffre et s’arrête.', who: ['bourhis'], src: ['B01', 'BUREAU', 'LABO'] },
  { t: '15/01 22:15', what: 'Tanguy Riou voit un homme à écharpe rouge fumer au bout de la jetée.', who: ['delorme'], src: ['TANGUY'] },
  { t: '15/01 22:21', what: 'Bourhis appelle Erwan Le Du (2 min 10), relais « Centre ».', who: ['bourhis', 'ledu'], src: ['C01'] },
  { t: '15/01 22:24', what: 'Kerdraon revient sur le parking de la criée et s’endort dans sa voiture.', who: ['kerdraon'], src: ['A06', 'C11'] },
  { t: '15/01 22:31', what: 'Tanguy voit l’homme en veste orange revenir vers le bar. Morvan vote au conseil.', who: ['bourhis', 'morvan'], src: ['TANGUY', 'B05'] },
  { t: '15/01 22:34', what: 'Bourhis paie une tournée par carte au Bar des Marées.', who: ['bourhis'], src: ['C10'] },
  { t: '15/01 22:40', what: 'Second but de Nantes (82e minute) : Le Du part de chez lui.', who: ['ledu'], src: ['B08', 'C02'] },
  { t: '15/01 23:01', what: 'Delorme rentre à l’hôtel.', who: ['delorme'], src: ['B10'] },
  { t: '15/01 23:02', what: 'La Kangoo blanche de service n° 2 se gare au portail des chambres froides.', who: ['ledu'], src: ['TANGUY', 'C11'] },
  { t: '15/01 23:05', what: 'Le monte-charge descend du 1er étage au rez-de-chaussée.', who: ['ledu'], src: ['C06'] },
  { t: '15/01 23:06', what: 'Le Du ouvre la chambre froide 2 avec son double, y installe le corps, démonte la poignée intérieure (les vis tombent dehors) et laisse la porte ouverte.', who: ['ledu'], src: ['A05', 'CF2'] },
  { t: '15/01 23:09', what: 'Alarme « porte CF2 ouverte depuis 3 min » : SMS au téléphone de la directrice. Porte fermée à 23 h 10.', who: [], src: ['A05'] },
  { t: '15/01 23:12', what: 'Le monte-charge remonte ; l’angle du coffre est essuyé (luminol).', who: ['ledu'], src: ['C05', 'C06'] },
  { t: '15/01 23:40', what: 'Le Du rentre à Kerhuel.', who: ['ledu'], src: ['C01', 'C02'] },
  { t: '16/01 01:10', what: 'Bourhis rentre chez lui après la fermeture du bar.', who: ['bourhis'], src: ['C04'] },
  { t: '16/01 01:58', what: 'Première ronde réelle de Kerdraon (passe sorti de 1 h 58 à 2 h 12, puis de 3 h 57 à 4 h 09).', who: ['kerdraon'], src: ['A07'] },
  { t: '16/01 04:40', what: 'Le Kerlaz rentre au port.', who: ['herve'], src: ['B11'] },
  { t: '16/01 05:40', what: 'Joël Penven découvre le corps dans la chambre froide 2.', who: [], src: ['A01', 'A09'] },
  { t: '16/01 06:00', what: 'Le Dr Ropars mesure la température du corps : 23,5 °C, dans une chambre à 2,0 °C.', who: [], src: ['A13', 'SECRET-LEGISTE'] },
  { t: '16/01 07:30', what: 'Bourhis brûle sa veste de quart dans le poêle.', who: ['bourhis'], src: ['C04'] },
  { t: '16/01 09:12', what: 'Bourhis réserve un aller simple sur le ferry de 19 h 30 pour Cork.', who: ['bourhis'], src: ['C07', 'C13'] }
];

export const ui = {
  storage: 'df', brand: ['Le Dernier', 'Ferry'],
  deviceCode: 'TEL',
  goal: 'Identifier l’assassin d’Armelle Quéré, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant le départ du ferry de 19 h 30.',
  audio: 'Enregistrements', video: null, emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#c98a3c" stroke-width="4"/><path d="M28,70 L92,70 L84,84 L36,84 Z" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M50,70 L50,46 L72,46 L72,70 M58,46 L58,34" fill="none" stroke="#ece8e0" stroke-width="4"/><path d="M22,94 Q40,86 60,94 T98,94" fill="none" stroke="#c98a3c" stroke-width="3"/></svg>',
  shortName: 'Dernier Ferry',
  description: 'Le Dernier Ferry — enquête policière coopérative et connectée à la criée de Port-Ennor. Rôles, chrono, téléphone, carte, labo et film final.'
};

export const print = {
  briefOrg: 'PARQUET DE KERVAL — BRIGADE DE RECHERCHES', briefRef: 'Ordre de mission — 16/01/2027, 15 h 30',
  briefContext: 'Le médecin de garde conclut à un accident : la directrice de la criée serait restée enfermée dans la chambre froide 2 après une alarme de nuit. La procureure n’y croit pas : Armelle Quéré devait transmettre lundi un dossier aux Affaires maritimes, et ce dossier a disparu. Elle vous joint au 02 61 91 30 00 ; le labo de l’IML répond au 02 61 91 40 20, la capitainerie au 02 61 91 12 16.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Armelle Quéré avant 19 h 30, heure du départ du dernier ferry pour Cork. S’il s’agit d’un crime : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La procureure de la République,', briefSign: 'S. Le Goff',
  hook: 'Port-Ennor, criée, nuit du 15 au 16 janvier 2027. À l’aube, la directrice est retrouvée morte dans une chambre froide refermée, la poignée intérieure arrachée. Accident, dit le médecin. Vous avez jusqu’au départ du dernier ferry pour prouver le contraire.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Armelle Quéré, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 19 h 30.',
  acts: ['<b>Acte I — La chambre froide.</b> Constater, joindre un témoin pressé, examiner la chambre froide, calculer l’heure de la mort.', '<b>Acte II — Le bureau du premier.</b> L’autopsie, le bureau, la fraude au pesage, la perquisition minutée.', '<b>Acte III — Le relais Centre.</b> Téléphonie, monte-charge, ADN, confrontation : accusez avant le départ du ferry.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> et votre information secrète (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), la <b>carte du port</b> (<b>CARTE</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise de la soirée</b> (<b>FRISE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'courbe de température, refroidissement d’un corps, photos à zoomer, pesées, feuille de match, relais téléphoniques, AIS, frise horaire, confrontation, ADN…',
  tips: ['Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Le témoin du quai part en mer 50 minutes après le début : appelez-le vite.', 'Lancez une analyse au labo, puis continuez à enquêter pendant l’attente.', 'Une perquisition dure 5 minutes : préparez-vous à plusieurs, et fouillez la photo en zoomant.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Carte du port'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la soirée'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};
