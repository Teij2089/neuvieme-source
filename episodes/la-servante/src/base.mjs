// La Servante — données générales : méta, actes, profils, lieux, suspects, chronologie, textes d'interface et d'impression.
export const meta = {
  title: 'La Servante',
  subtitle: 'Une enquête au Théâtre de la Licorne',
  tagline: 'Dans chaque théâtre, une lampe veille toute la nuit sur la scène vide. Cette nuit-là, quelqu’un l’a éteinte.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h 30',
  age: '14 ans et +',
  salt: 'VALMAURE-1872-LS',
  truthCode: 'RIDEAU-DE-NEIGE',
  setting: 'Valmaure, ville fictive de la vallée de l’Orbe. Théâtre de la Licorne, nuit de première du samedi 21 au dimanche 22 novembre 2026.',
  playerRole: 'Vous appartenez à la police judiciaire, antenne de Montverne, saisie le dimanche 22 novembre 2026 à 9 h par le parquet pour reprendre les constatations du commissariat de Valmaure.',
  disclaimer: 'Tous les personnages, lieux, théâtres, entreprises et numéros de téléphone de ce jeu sont fictifs. Les numéros utilisés appartiennent aux plages réservées à la fiction.',
  secrets: ['VIDAL1987', 'déposé sous son nom', 'arbogast_confession', 'Simon Vidal', 'Porte-Dauphine', 'SOUFFLEUR']
};

export const victim = {
  name: 'Bertrand Lescure', age: 63, born: '14/06/1963',
  role: 'Directeur du Théâtre de la Licorne depuis 2009, metteur en scène, ancien comédien de la troupe.',
  portrait: 'Exigeant, charmeur, superstitieux comme un vieux machiniste. Entré à la Licorne comme jeune comédien en 1985, il en a pris la direction vingt-quatre ans plus tard. Depuis quelques jours, il répétait à qui voulait l’entendre que « ce texte a une histoire ».',
  discovery: 'Le dimanche 22 novembre 2026 à 6 h 50, Odile Ferrand, agente d’entretien, découvre le corps de Bertrand Lescure dans le dessous de scène du Théâtre de la Licorne, sous la trappe 3 restée ouverte. Une bougie brûle encore à côté de lui. Sur le plateau, la servante, la lampe qui veille sur la scène vide, est débranchée.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — La trappe 3', envelope: 'Enveloppe 1',
    summary: 'Découverte du corps sous la trappe 3. Pour le commissariat, Bertrand Lescure est tombé dans le noir après la coupure de courant. Les constatations montrent un corps déplacé et une bougie allumée à 1 h 50.',
    intro: 'Dimanche 22 novembre, 9 h. Le Théâtre de la Licorne a joué sa plus belle première depuis vingt ans. Ce matin, son directeur est mort dans le dessous de scène, sous une trappe ouverte, à côté d’une bougie. Le commissariat de Valmaure parle d’une chute dans le noir. Le parquet de Montverne veut en être sûr.',
    objectives: ['Prendre connaissance des pièces de l’enveloppe 1.', 'Déverrouiller le téléphone de la victime.', 'Entendre les premiers témoins et relever leurs mensonges.', 'Établir si Bertrand Lescure est vraiment mort à l’endroit où on l’a trouvé, et à quelle heure la bougie a été allumée.'],
    gate: 'acte2'
  },
  {
    id: 2, title: 'Acte II — Les cintres', envelope: 'Enveloppe 2',
    summary: 'L’autopsie écarte la chute. L’enregistrement de la piste HF 4 date le coup à 23 h 41. Le corps est descendu par la porteuse 14, et les responsables sont revenus par la porte du quai. Le texte de la pièce n’est pas de celui qu’on croit.',
    intro: 'Lundi 23 novembre, 8 h. L’autopsie est arrivée dans la nuit, et avec elle une clé USB : l’ingénieure du son avait laissé tourner son enregistreur. Quelque part au-dessus de la scène, quelqu’un a menti.',
    objectives: ['Comprendre comment et quand Bertrand Lescure est mort.', 'Déterminer comment son corps est descendu jusqu’au dessous de scène.', 'Trouver par où les responsables de la mise en scène sont revenus.', 'Découvrir qui a vraiment écrit « Le Roi d’hiver ».'],
    gate: 'acte3'
  },
  {
    id: 3, title: 'Acte III — Le cahier du souffleur', envelope: 'Enveloppe 3',
    summary: 'L’arme, la messagerie, le cahier du souffleur : vérifier chaque alibi, et désigner l’assassin et son complice.',
    intro: 'Lundi 23 novembre, 14 h. Une gueuse ensanglantée vient d’être retrouvée dans la benne du quai. La conférence de presse que Bertrand Lescure avait prévue à 11 h n’a pas eu lieu. Vous avez jusqu’à ce soir pour dire ce qu’il voulait révéler, et qui l’en a empêché.',
    objectives: ['Exploiter la perquisition du quai et les analyses de l’arme.', 'Ouvrir l’ordinateur de la victime.', 'Briser les alibis qui doivent l’être, confirmer les autres.', 'Désigner l’assassin, son complice, l’arme, le lieu, l’heure, le mobile et la mise en scène.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Terrain', icon: '▲', desc: 'Lieux, plans, cintres, accès, perquisitions et photographies. Vous savez qui est passé où, et par où.' },
  { id: 'scientifique', name: 'Scientifique', icon: '●', desc: 'Corps, analyses, téléphone, enregistrements et relevés techniques. Vous savez ce que disent les preuves matérielles.' },
  { id: 'interrogatoire', name: 'Interrogatoire', icon: '■', desc: 'Auditions et témoignages. Vous savez ce que disent les gens — et ce qu’ils taisent.' },
  { id: 'archives', name: 'Archives', icon: '◆', desc: 'Registres, presse, courriers, programmes et vieux papiers. Vous savez ce que le théâtre a écrit, et oublié.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces du dossier.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A', desc: 'Pièces marquées A : une moitié du terrain, du labo, des auditions et des archives.' }, { id: 'B', name: 'Enquêteur B', desc: 'Pièces marquées B : l’autre moitié.' }] },
  3: { players: [{ id: 'terrain', name: 'Enquêteur Terrain', desc: 'Lieux, plans, cintres, perquisitions, et une partie des archives.' }, { id: 'scientifique', name: 'Enquêteur Scientifique', desc: 'Corps, analyses, téléphone, enregistrements, et une partie des archives.' }, { id: 'interrogatoire', name: 'Enquêteur Interrogatoire', desc: 'Auditions, témoignages, et une partie des archives.' }] },
  4: { players: [{ id: 'terrain', name: 'Enquêteur Terrain', desc: 'Lieux, plans, cintres, accès, perquisitions, photographies.' }, { id: 'scientifique', name: 'Enquêteur Scientifique', desc: 'Corps, autopsie, analyses, téléphone, enregistrements.' }, { id: 'interrogatoire', name: 'Enquêteur Interrogatoire', desc: 'Auditions et témoignages.' }, { id: 'archives', name: 'Enquêteur Archives', desc: 'Registres, presse, courriers, programmes, contrats.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const candle = { length: 30, rate: 3.5, stub: 12.5, out: '06:50' };

export const places = [
  { id: 'licorne', name: 'Théâtre de la Licorne', desc: 'Théâtre à l’italienne de 1872, place du Marché-aux-Grains. Brûlé le 3 mars 1987, rouvert en 1989. Cage de scène de 21 m, cintres à contrepoids, dessous à 3,5 m sous le plateau.' },
  { id: 'cenacle', name: 'Bar Le Cénacle', desc: 'Bar des artistes, rue Haute, 300 m du théâtre. Ferme à 1 h.' },
  { id: 'moderne', name: 'Bar Le Moderne', desc: 'Bar musical, quai de l’Orbe, 600 m du théâtre. Ferme à 2 h.' },
  { id: 'liondor', name: 'Hôtel du Lion d’Or', desc: 'Hôtel, place de la République, 450 m du théâtre. Veilleur de nuit.' },
  { id: 'tanneurs', name: '12, rue des Tanneurs', desc: 'Appartement de Stéphane Kerboul, 3,1 km du théâtre.' },
  { id: 'villa', name: 'Villa Lescure', desc: 'Domicile des Lescure, chemin des Clos, 2 km du théâtre.' },
  { id: 'peage', name: 'Péage de Montverne-Nord', desc: 'Barrière de péage de l’autoroute, 38 km du théâtre.' }
];

export const travel = [
  { from: 'licorne', to: 'cenacle', km: 0.3, min: 4, mode: 'à pied' },
  { from: 'licorne', to: 'moderne', km: 0.6, min: 7, mode: 'à pied' },
  { from: 'licorne', to: 'liondor', km: 0.45, min: 6, mode: 'à pied' },
  { from: 'cenacle', to: 'liondor', km: 0.3, min: 4, mode: 'à pied' },
  { from: 'licorne', to: 'tanneurs', km: 3.1, min: 9, mode: 'voiture' },
  { from: 'licorne', to: 'villa', km: 2, min: 6, mode: 'voiture' },
  { from: 'licorne', to: 'peage', km: 38, min: 30, mode: 'voiture' },
  { from: 'foyer', to: 'galerie', km: 0, min: 5, mode: 'à pied, par la porte de communication et l’escalier de service' },
  { from: 'regie', to: 'galerie', km: 0, min: 4, mode: 'à pied, par la porte de communication et l’escalier de service' },
  { from: 'artistes', to: 'galerie', km: 0, min: 3, mode: 'à pied, par l’escalier de fer' },
  { from: 'plateau', to: 'galerie', km: 0, min: 3, mode: 'à pied, par l’escalier de fer' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'arbogast', code: 'S1', name: 'Gilles Arbogast', age: 63, role: 'Auteur du « Roi d’hiver »', portrait: P('default', 0.45, { glasses: true }),
    bio: 'Ancien secrétaire de la troupe de la Licorne, devenu professeur de lettres à Montverne. « Le Roi d’hiver », sa première pièce, écrite « en deux hivers », est promise à une reprise parisienne et à un prix.',
    motive: 'Bertrand Lescure savait que « Le Roi d’hiver » était l’œuvre de Simon Vidal, mort dans l’incendie de 1987, et allait le révéler le lundi 23 novembre.',
    alibi: 'Dit être resté au foyer jusqu’à 0 h 15, puis au Cénacle, puis rentré à l’hôtel du Lion d’Or vers 1 h 15.',
    secret: 'Il a tué Bertrand Lescure à 23 h 41 sur la galerie de chargement, puis maquillé le crime avec Raphaël Duroc entre 1 h 35 et 2 h 08.',
    lie: 'Il affirme ne pas avoir parlé à Bertrand Lescure après le discours, puis être rentré à l’hôtel à 1 h 15.',
    lieReason: 'Cacher son rendez-vous au gril, le meurtre et son retour au théâtre.',
    exclusion: 'Aucune : il quitte le foyer à 23 h 18, appelle la victime à 23 h 24, entre avec le code 09 à 23 h 31, appelle Duroc à 23 h 44 ; son téléphone est au théâtre de 1 h 35 à 2 h 08 ; il rentre à l’hôtel à 2 h 20.',
    exclusionPieces: [], liePieces: ['A11', 'B08', 'A14', 'C04', 'C05']
  },
  {
    id: 'duroc', code: 'S2', name: 'Raphaël Duroc', age: 52, role: 'Régisseur général du théâtre', portrait: P('beanie', 0.55, { beard: true }),
    bio: 'Vingt ans de régie à la Licorne. Tient les clés, les plannings, la console lumière et le tableau électrique. Endetté depuis la faillite de sa société de location de matériel.',
    motive: 'Gilles Arbogast lui a obtenu la régie générale de la reprise parisienne. Si la vérité éclate lundi, il n’y aura pas de reprise.',
    alibi: 'Dit avoir été seul en régie jusqu’à la fermeture, puis au Cénacle, puis rentré chez lui à 1 h 10.',
    secret: 'Rappelé par Arbogast à 23 h 44, il l’a aidé à descendre le corps par la porteuse 14 et à maquiller la scène, en rentrant par la porte du quai avec sa clé.',
    lie: 'Il affirme être rentré chez lui à 1 h 10 et ne pas être revenu au théâtre.',
    lieReason: 'Cacher sa participation à la mise en scène.',
    exclusion: 'N’a pas porté le coup : il enregistre la console lumière en régie à 23 h 40 et à 23 h 43, à 4 min de la galerie. Mais il est le complice.',
    exclusionPieces: ['B09', 'A04'], liePieces: ['B07', 'C05', 'C15']
  },
  {
    id: 'claire', code: 'S3', name: 'Claire Lescure', age: 58, role: 'Épouse de la victime', portrait: P('bob', 0.35),
    bio: 'Restauratrice de tableaux. Mariée à Bertrand depuis trente ans. Le couple vivait séparément depuis le printemps.',
    motive: 'Bertrand avait demandé le divorce et menaçait de révéler sa liaison avec Stéphane Kerboul.',
    alibi: 'Dit être rentrée directement après le discours et ne plus avoir eu de nouvelles de son mari.',
    secret: 'Elle a pris un taxi à 23 h 33 pour rejoindre Stéphane Kerboul chez lui, rue des Tanneurs.',
    lie: 'Elle affirme n’avoir eu aucune nouvelle de son mari après le discours.',
    lieReason: 'Cacher sa liaison et où elle a passé la nuit.',
    exclusion: 'À 23 h 41, elle est dans un taxi entre le théâtre (prise en charge 23 h 33) et la rue des Tanneurs (dépose 23 h 45).',
    exclusionPieces: ['C09', 'C11'], liePieces: ['A09', 'A14']
  },
  {
    id: 'ines', code: 'S4', name: 'Inès Varenne', age: 34, role: 'Comédienne, rôle de Sélène', portrait: P('long', 0.3),
    bio: 'Comédienne permanente de la Licorne depuis six ans. Révélée par le rôle de Sélène, la fille du Roi.',
    motive: 'Bertrand Lescure l’a écartée de la reprise parisienne au profit d’une actrice connue, et le lui a fait savoir par son agent.',
    alibi: 'Dit avoir quitté le théâtre à 23 h 15 avec Malo Guérin, sans jamais y revenir.',
    secret: 'Revenue à 23 h 22, elle a glissé une lettre de démission sous la porte du bureau de Lescure, puis est ressortie à 23 h 24.',
    lie: 'Elle affirme n’être jamais revenue au théâtre après 23 h 15.',
    lieReason: 'Ne pas avoir à expliquer sa lettre rageuse, écrite le soir même.',
    exclusion: 'Elle apparaît dans le direct vidéo du Moderne, à 7 min à pied, de 23 h 32 à 23 h 58.',
    exclusionPieces: ['C10', 'C16'], liePieces: ['A12', 'A06']
  },
  {
    id: 'malo', code: 'S5', name: 'Malo Guérin', age: 41, role: 'Machiniste-cintrier', portrait: P('messy', 0.5),
    bio: 'Responsable des cintres et des trappes. Connaît chaque porteuse par son numéro et chaque gueuse par son poids.',
    motive: 'Lescure lui a adressé un avertissement après l’incident de la porteuse 14 et menaçait de le licencier.',
    alibi: 'Dit avoir quitté le théâtre à 23 h 15 et passé la nuit au Moderne jusqu’à la fermeture.',
    secret: 'Il a signé la feuille de contrôle de 23 h sans vérifier la porteuse 14, pressé de rejoindre le Moderne.',
    lie: 'Il affirme n’avoir jamais eu de problème avec Bertrand Lescure.',
    lieReason: 'Ne pas être soupçonné, la mise en scène semblant accuser sa négligence.',
    exclusion: 'Il est dans le direct vidéo du Moderne de 23 h 32 à 23 h 58 et y paie par carte à 1 h 47, pendant la descente du corps.',
    exclusionPieces: ['C10', 'C16'], liePieces: ['A10', 'B13']
  },
  {
    id: 'kerboul', code: 'S6', name: 'Stéphane Kerboul', age: 61, role: 'Président de l’association du théâtre', portrait: P('bald', 0.55, { glasses: true }),
    bio: 'Notable de Valmaure, ancien banquier. Préside le conseil d’administration de l’association qui gère la Licorne.',
    motive: 'Lescure avait inscrit sa révocation à l’ordre du jour du conseil du lundi 23 novembre ; il était aussi l’amant de Claire Lescure.',
    alibi: 'Dit être resté à la réception jusqu’à 0 h 15, puis rentré seul chez lui.',
    secret: 'Claire Lescure l’attendait chez lui depuis 23 h 45.',
    lie: 'Il affirme ne connaître Claire Lescure que comme l’épouse du directeur.',
    lieReason: 'Cacher sa liaison avec la femme de la victime.',
    exclusion: 'Il est photographié au foyer à 23 h 40 et à 23 h 42, à 5 min de la galerie.',
    exclusionPieces: ['C08', 'A04'], liePieces: ['B17', 'C09', 'C11']
  },
  {
    id: 'corvin', code: 'S7', name: 'Jean-Baptiste Corvin', age: 79, role: 'Ancien souffleur, archiviste bénévole', portrait: P('default', 0.7, { beard: true, glasses: true }),
    bio: 'Souffleur de la Licorne de 1968 à 2004, il veille aujourd’hui sur les archives du théâtre. Marche avec une canne depuis une opération de la hanche.',
    motive: 'Il reprochait à Lescure de vouloir transformer la mémoire de son ami Simon en « coup de communication ».',
    alibi: 'Dit être resté au foyer jusqu’à la fin de la réception.',
    secret: 'C’est lui qui a reconnu le texte et remis à Lescure son cahier du souffleur de 1987.',
    lie: 'Il affirme n’avoir jamais lu ce texte avant les répétitions.',
    lieReason: 'Il a peur de Gilles Arbogast et se reproche d’avoir gardé le silence trente-neuf ans.',
    exclusion: 'Il est photographié au foyer à 23 h 40 et à 23 h 42 ; il ne peut d’ailleurs pas monter les cinq étages de l’escalier de fer.',
    exclusionPieces: ['C08', 'A04'], liePieces: ['B17', 'C03', 'C12']
  },
  {
    id: 'sorel', code: 'S8', name: 'Mathilde Sorel', age: 47, role: 'Adjointe au maire, chargée de la culture', portrait: P('updo', 0.4),
    bio: 'Adjointe à la culture de Valmaure, en campagne pour les municipales. Représentait la ville à la première.',
    motive: 'Lescure bloquait la vente de la parcelle du quai, que la mairie avait promise à un promoteur.',
    alibi: 'Dit être restée à la réception jusqu’à minuit.',
    secret: 'Elle a quitté la réception à 23 h 26 pour retrouver le promoteur à Montverne, en toute discrétion.',
    lie: 'Elle affirme être restée à la réception jusqu’à minuit.',
    lieReason: 'Cacher un rendez-vous compromettant en pleine campagne.',
    exclusion: 'Partie du foyer à 23 h 26, elle passe le péage de Montverne-Nord, à 30 min de route, à 23 h 58 : venue de la galerie à 23 h 41, elle n’aurait pu y être avant 0 h 14.',
    exclusionPieces: ['C09', 'A04'], liePieces: ['B17', 'C08']
  }
];
export const culprit = 'arbogast';
export const accomplice = 'duroc';
export const statementNodes = { arbogast: 'g1', duroc: 'r1', claire: 'c1', ines: 'i1', malo: 'm1', kerboul: 'k1', corvin: 'j1', sorel: 's1' };

export const timeline = [
  { t: '03/03/1987 16:20', what: 'Incendie du Théâtre de la Licorne pendant une répétition. Simon Vidal, 29 ans, auteur de la troupe, meurt dans les loges.', who: [], src: ['A13', 'B10'] },
  { t: '04/03/1987', what: 'Gilles Arbogast, secrétaire de la troupe, garde le manuscrit du « Roi d’hiver ». Jean-Baptiste Corvin garde son cahier du souffleur.', who: ['arbogast', 'corvin'], src: ['B10', 'C12'] },
  { t: '09/11 10:40', what: 'Corvin écrit à Lescure : il a reconnu chaque réplique et lui apporte le cahier du souffleur.', who: ['corvin'], src: ['C03'] },
  { t: '12/11 18:30', what: 'Incident de la porteuse 14 en répétition ; avertissement écrit à Malo Guérin le lendemain.', who: ['malo'], src: ['B13'] },
  { t: '19/11 21:02', what: 'Lescure écrit à Arbogast : « Tu me le diras toi-même, samedi, au gril. »', who: ['arbogast'], src: ['C03', 'A14'] },
  { t: '21/11 19:15', what: 'Piles neuves dans les émetteurs HF (autonomie 6 h 40).', who: [], src: ['B05'] },
  { t: '21/11 19:30', what: 'Lancement de l’enregistreur multipiste (timecode 00:00:00).', who: [], src: ['B05', 'B06'] },
  { t: '21/11 23:05', what: 'Discours de Lescure sur scène, micro HF 4 à la ceinture.', who: [], src: ['A16'] },
  { t: '21/11 23:18', what: 'Arbogast quitte le foyer par la rue.', who: ['arbogast'], src: ['C08'] },
  { t: '21/11 23:22', what: 'Inès Varenne revient (code 04), glisse sa lettre sous la porte du bureau, ressort à 23 h 24.', who: ['ines'], src: ['A06', 'B14'] },
  { t: '21/11 23:24', what: 'Arbogast appelle Lescure (1 min 10).', who: ['arbogast'], src: ['A14', 'C05'] },
  { t: '21/11 23:26', what: 'Mathilde Sorel quitte la réception.', who: ['sorel'], src: ['C08'] },
  { t: '21/11 23:31', what: 'Entrée par la porte des artistes avec le code invités 09 (Arbogast).', who: ['arbogast'], src: ['A06', 'B08'] },
  { t: '21/11 23:33', what: 'Claire Lescure prend un taxi pour la rue des Tanneurs (dépose 23 h 45).', who: ['claire'], src: ['C09'] },
  { t: '21/11 23:38', what: 'SMS de Lescure à Claire depuis l’escalier du gril ; elle répond à 23 h 40.', who: ['claire'], src: ['A14'] },
  { t: '21/11 23:39', what: 'Lescure atteint la galerie de chargement (+5 étages).', who: [], src: ['A14'] },
  { t: '21/11 23:40', what: 'Duroc enregistre la console lumière en régie (puis à 23 h 43). Photos du foyer : Kerboul et Corvin (23 h 40 et 23 h 42).', who: ['duroc', 'kerboul', 'corvin'], src: ['B09', 'C08'] },
  { t: '21/11 23:41', what: 'Arbogast frappe Lescure avec une gueuse sur la galerie de chargement, côté jardin (timecode 04:11:07).', who: ['arbogast'], src: ['B06', 'B01', 'C02'] },
  { t: '21/11 23:44', what: 'Arbogast appelle Duroc (1 min 52).', who: ['arbogast', 'duroc'], src: ['C05'] },
  { t: '21/11 23:58', what: 'Mathilde Sorel passe le péage de Montverne-Nord.', who: ['sorel'], src: ['C09'] },
  { t: '22/11 00:28', what: 'Duroc arme l’alarme de la façade, puis coupe le courant général à 0 h 29.', who: ['duroc'], src: ['B09'] },
  { t: '22/11 00:31', what: 'Arbogast et Duroc sortent par la porte des artistes.', who: ['arbogast', 'duroc'], src: ['A06', 'B07'] },
  { t: '22/11 00:41', what: 'Arbogast et Duroc au Cénacle jusqu’à la fermeture (1 h).', who: ['arbogast', 'duroc'], src: ['C15'] },
  { t: '22/11 01:35', what: 'Retour par la porte du quai (clé de Duroc) : grincement enregistré.', who: ['arbogast', 'duroc'], src: ['B06', 'A15'] },
  { t: '22/11 01:40', what: 'Six gueuses ajoutées à la cage de la porteuse 14 ; le corps est descendu jusqu’au plateau (1 h 40 – 1 h 48), puis glissé par la trappe 3 (1 h 49).', who: ['arbogast', 'duroc'], src: ['B03', 'B04', 'A14'] },
  { t: '22/11 01:47', what: 'Malo Guérin paie par carte au Moderne.', who: ['malo'], src: ['C10'] },
  { t: '22/11 01:50', what: 'Une bougie neuve de 30 cm est allumée à côté du corps ; la servante est débranchée.', who: ['arbogast', 'duroc'], src: ['A01', 'A07', 'A08'] },
  { t: '22/11 01:55', what: 'Fin de la pile de l’émetteur HF 4 (timecode 06:25:00).', who: [], src: ['B05', 'B06'] },
  { t: '22/11 02:20', what: 'Arbogast rentre au Lion d’Or, manteau couvert de poussière grise.', who: ['arbogast'], src: ['C04'] },
  { t: '22/11 06:50', what: 'Odile Ferrand découvre le corps et souffle la bougie (il en reste 12,5 cm).', who: [], src: ['A08', 'A01'] }
];

export const ui = {
  storage: 'ls', brand: ['La', 'Servante'],
  device: 'Téléphone de la victime', deviceShort: 'Téléphone', deviceModel: 'Orca 12', battery: '9 %', deviceCode: 'TELEPHONE', syncedWith: 'relié au',
  healthCols: ['Heure', 'Niveau (étages par rapport au plateau)', 'Pas (cumul du jour)'],
  healthTitle: 'Activité (baromètre et podomètre du téléphone)',
  mail: 'Ordinateur de la victime', mailMachine: 'Ordinateur portable de Bertrand Lescure — bureau de direction.', mailNotYet: 'L’ordinateur de Bertrand Lescure n’a pas encore été exploité. Disponible à l’acte III.',
  goal: 'Identifier l’assassin de Bertrand Lescure, son complice, l’arme, le lieu, l’heure, le mobile et la mise en scène.',
  audio: 'Enregistrements', video: null, emblem: '',
  shortName: 'La Servante',
  description: 'La Servante — enquête policière coopérative et connectée au Théâtre de la Licorne. Application compagnon du dossier imprimé.'
};

export const print = {
  briefOrg: 'PARQUET DE MONTVERNE — POLICE JUDICIAIRE', briefRef: 'Ordre de mission — 22/11/2026, 8 h 30',
  briefContext: 'Le commissariat de Valmaure conclut à une chute accidentelle : après la coupure de courant, le directeur serait tombé dans le noir par une trappe restée ouverte. Le procureur n’y croit qu’à moitié : Bertrand Lescure avait convoqué la presse le lundi 23 à 11 h, « pour rendre à quelqu’un ce qui lui appartient ».',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Bertrand Lescure. S’il s’agit d’un crime : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'Le procureur de la République,', briefSign: 'A. Delorme',
  hook: 'Valmaure, Théâtre de la Licorne, nuit de première du 21 au 22 novembre 2026. À l’aube, le directeur gît sous une trappe ouverte, à côté d’une bougie. La servante, la lampe qui veille toute la nuit sur la scène, a été débranchée. Le parquet vous confie le dossier.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Bertrand Lescure, <b>avec qui</b>, <b>avec quoi</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b>.',
  acts: ['<b>Acte I — La trappe 3.</b> Constater, interroger, déverrouiller le téléphone de la victime, calculer l’heure de la bougie.', '<b>Acte II — Les cintres.</b> L’autopsie et un enregistrement oublié bousculent la thèse de l’accident.', '<b>Acte III — Le cahier du souffleur.</b> Une arme, une messagerie, un texte volé : vérifiez chaque alibi et désignez les coupables.'],
  appScreens: 'On y trouve aussi le <b>téléphone</b> de la victime (code <b>TELEPHONE</b>), son <b>ordinateur</b> à l’acte III (<b>MAIL</b>), les <b>enregistrements</b> (<b>AUD</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'codes, calcul de combustion, timecode, contrepoids, plan d’accès, recoupement de relevés, mot de passe, chiffre, photos horodatées, contradictions…',
  tips: ['Notez les heures et recoupez-les avec les durées du plan.', 'Une bougie est une horloge. Un enregistrement aussi.', 'Une pièce vous paraît anodine ? Elle servira plus tard.', 'Avant d’accuser, vérifiez que chaque autre suspect est écarté par une pièce précise.'],
  sealedDevice: 'APRÈS AVOIR DÉVERROUILLÉ LE TÉLÉPHONE', sealedDeviceHelp: 'trouvez d’abord le code (énigme « Le code du téléphone »)',
  screens: [['#/tablet', 'TELEPHONE', 'Téléphone de la victime'], ['#/mail', 'MAIL', 'Ordinateur de la victime'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/audio', 'AUD', 'Enregistrements'], ['#/accuse', 'ACC', 'Accusation finale'], ['#/z/acte2', 'ENV2', 'Verrou de l’acte I'], ['#/z/acte3', 'ENV3', 'Verrou de l’acte II']]
};
