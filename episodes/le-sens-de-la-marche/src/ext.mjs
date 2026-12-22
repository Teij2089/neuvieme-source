// Le sens de la marche — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// fouille minutée), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la capitaine,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  alban: { pitch: 0.82, rate: 0.94 }, delphine: { pitch: 1.1, rate: 1.05 }, ilan: { pitch: 1.02, rate: 0.95 }, zacharie: { pitch: 0.78, rate: 0.9 },
  hortense: { pitch: 1.14, rate: 0.86 }, gildas: { pitch: 0.96, rate: 1.05 }, clotilde: { pitch: 1.16, rate: 0.94 },
  belmas: { name: 'Capitaine Mireille Belmas', pitch: 1.02, rate: 1.05 }, ollivet: { name: 'Dr Lazare Ollivet', pitch: 0.86, rate: 0.96 },
  honore: { name: 'Honoré Arvieux', pitch: 0.8, rate: 0.82 }, labo: { name: 'Laboratoire de gendarmerie', pitch: 1, rate: 1.05 },
  yvonne: { name: 'Yvonne Palluau', pitch: 1.1, rate: 0.9 }, basile: { name: 'Basile Lambert, 6 ans', pitch: 1.6, rate: 1.05 },
  avocat: { name: 'Me Ferdinand Quillard', pitch: 0.92, rate: 1 }, chastel: { name: 'Violette Chastel (Altitude TV)', pitch: 1.1, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'lancer les fouilles minutées (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez le groupe. Vous seul pouvez lancer une fouille minutée. Vous avez déchaussé vos skis le premier, et un homme vous a posé une couverture sur les épaules.',
      secret: 'C’était Alban Montclar. Il vous a dit : **« Pauvre homme. Avec le bruit du train, il n’a rien dû entendre venir. »** À cette heure-là, tout le monde croyait Honoré mort dehors, dans le silence, bien après l’arrêt.' },
    { id: 'scientifique', icon: '●', name: 'Technicien', power: ['morgue'], powerText: 'entrer à l’infirmerie, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul entrez à l’infirmerie, tenez le téléphone pour le Dr Ollivet et pouvez lancer l’unique test ADN de votre mallette.',
      secret: 'En recouvrant Honoré Arvieux, vous avez senti quelque chose dans sa manche gauche : **un pétale blanc, tout frais.** Vous avez fait le tour des voitures. Il n’y a pas une seule fleur à bord.' },
    { id: 'interrogatoire', icon: '■', name: 'Confident', power: ['proximite'], powerText: 'recevoir les confidences des passagers.',
      brief: 'Les gens vous parlent facilement. En passant au bar, vous avez rendu sa ceinture au jeune homme qu’on garde. Il vous a dit merci deux fois.',
      secret: 'Ilan Meskine vous a confié, à voix basse : **« La chanson que fredonnait le veilleur, je la connaissais déjà. Je ne sais pas d’où. Personne ne me chantait rien, dans mes familles. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les enregistreurs, les portes, les comptes et les archives.',
      brief: 'Vous croisez les données : portes, sonnettes, vitesses, comptes. Avant de monter, vous avez appelé la gare de départ, Port-Clair.',
      secret: 'Hier soir, avant le départ, Honoré Arvieux a déposé un vieux sac de voyage au bureau des objets trouvés. Sur l’étiquette : **« Oublié dans le train en 1999. Son propriétaire n’ose pas le réclamer. »** L’employé n’a pas su vous dire à qui il était.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '03:00', minutes: 240, label: 'Le chasse-neige arrive à 7 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 7 h, heure où la voie est dégagée, avec des événements (appel de la capitaine, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 7 h, le chasse-neige arrive, et le train repart avec tous ses passagers. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 7 h',
  end: { short: 'Le train est reparti', label: 'Accusation après 7 h', penalty: 15, text: 'Votre accusation est arrivée après 7 h : la voie était libre, et quarante-trois passagers sont partis avec leurs valises. L’un d’eux a aidé tous les autres à descendre les leurs. On l’a trouvé formidable.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : des personnes que vous avez aidées reviennent. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' },
    { ep: 2, title: 'Épisode 2 — La Servante' },
    { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' },
    { ep: 5, title: 'Épisode 5 — Hors antenne' },
    { ep: 6, title: 'Épisode 6 — Neige noire' },
    { ep: 7, title: 'Épisode 7 — Vin d’honneur' },
    { ep: 8, title: 'Épisode 8 — Cent jours de nuit' },
    { ep: 9, title: 'Épisode 9 — Sous silence' },
    { ep: 10, title: 'Épisode 10 — La cloche a menti' },
    { ep: 11, title: 'Épisode 11 — Minuit n’aura pas lieu' }
  ],
  bonus: [{ if: 'ep11:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Carte : le train, voiture par voiture ----------
export const map = {
  title: 'Le Nocturne, voiture par voiture', w: 1000, h: 680, ill: 'nt_carte',
  places: [
    { id: 'vallee', name: 'La vallée', short: 'La vallée', icon: '⌂', x: 150, y: 72, sub: 'Archives, banque, journal', pieces: ['C01', 'C13'],
      desc: 'Tout en bas, quelques lumières. Une archiviste cherche ses pantoufles. Un banquier cherche ses lunettes. Et le chasse-neige cherche la voie.' },
    { id: 'passage', name: 'Passage à niveau n° 62', short: 'Passage n° 62', icon: '✕', x: 850, y: 72, sub: 'Yvonne Palluau, par téléphone', pieces: ['A12'],
      desc: 'Vingt-cinq kilomètres derrière vous, au PK 214. Une maisonnette, une barrière, une fenêtre allumée. Et une stèle : « Ici, un homme en sauva onze. » Quelqu’un a corrigé le dernier mot, au crayon rouge.' },
    { id: 'loco', name: 'Josiane, la locomotive', short: 'Locomotive', icon: '⚙', x: 118, y: 238, sub: 'Gildas Oriol', pieces: ['A14', 'B02', 'B05', 'B13'],
      desc: 'Une grande machine bleue, qui ronronne encore. Sur le tableau de bord, une photo de famille : Gildas, sa femme, et elle.' },
    { id: 'infirmerie', name: 'Voiture 11 — infirmerie', short: 'Infirmerie', icon: '✚', x: 372, y: 238, sub: 'Réservé au Technicien', lock: { role: 'morgue', text: 'Accès réservé au Technicien.' }, pieces: ['A02', 'A03', 'B01'],
      desc: 'Une couverture grise sur une longue banquette. Au bout dépassent deux chaussons de feutre. Quelqu’un les a remis bien droits.' },
    { id: 'service', name: 'Voiture 12 — compartiment de service', short: 'Service', icon: '☎', x: 626, y: 238, sub: 'Delphine Lachenal', pieces: ['A01', 'A04', 'A06', 'A07', 'C07', 'C08'],
      desc: 'Un poste radio, un panneau de voyants, des formulaires rangés par couleur. Au mur, une affiche : « Sauvons le Nocturne. »' },
    { id: 'bar', name: 'Voiture 13 — bar', short: 'Bar', icon: '☕', x: 880, y: 238, sub: 'Zacharie Toussaint, Ilan Meskine', pieces: ['A10', 'A11', 'C11'],
      desc: 'Neuf tabourets, une lampe verte. Une tasse de verveine attend sur le comptoir. Personne n’ose la débarrasser.',
      actions: [{ id: 'enfants', label: 'Parler à Léonie et à Basile', name: 'Léonie, 8 ans, et Basile, 6 ans', kind: 'meet', when: { act: 1 }, sets: ['enfants_lanterne'], feed: 'a parlé aux deux enfants du bar',
        lines: [L('narr', 'Ils ont chacun une moustache de chocolat. « On a fait un bonhomme de neige, dit Léonie. Devant le bar, exprès, pour que le monsieur le voie. Eh bien, il a marché. Maintenant, il est devant la voiture d’à côté. » Leur père soupire. « On n’invente pas, dit Basile. On a même vu une lanterne qui comptait les wagons. »')] }] },
    { id: 'cabines', name: 'Voiture 14 — cabines', short: 'Cabines', icon: '☾', x: 118, y: 408, sub: 'Hortense Desrosiers, Clotilde Aubanel', pieces: ['A13', 'B06', 'B07', 'B10', 'C02', 'C12'],
      desc: 'Un tapis épais, sept portes, sept veilleuses. Tout le monde y marche sur la pointe des pieds, même ceux qui n’ont personne à réveiller.' },
    { id: 'cabine7', name: 'Cabine 7, Alban Montclar', short: 'Cabine 7', icon: '★', x: 372, y: 408, act: 3, sub: 'Fouille terminée', pieces: ['C03', 'C05', 'C10'],
      desc: 'Un lit très bien fait. Trois exemplaires du même livre. Une médaille, posée sur un mouchoir.' },
    { id: 'bureau', name: 'Bureau du veilleur', short: 'Bureau', icon: '♪', x: 626, y: 408, sub: 'Au bout de la voiture 14', pieces: ['A08', 'A09', 'B03', 'B11', 'C09'],
      desc: 'Un tabouret, une brosse, une lampe pas plus grosse qu’une orange. Ça sent le cirage et la verveine.' },
    { id: 'casier', name: 'Casier d’Honoré Arvieux', short: 'Casier', icon: '⌘', x: 880, y: 408, act: 2, sub: 'Dans son bureau', lock: { item: 'cle', text: 'Le casier d’Honoré est fermé. Il gardait la clé sur lui.' }, pieces: ['C04'],
      desc: 'Une chemise propre, un rasoir, une boîte de pastilles à la menthe. Quarante ans de nuits tiennent sur deux étagères.',
      actions: [{ id: 'casier', label: 'Regarder derrière la porte', name: 'Le casier d’Honoré', kind: 'meet', when: { act: 2 }, sets: ['casier_photo'], feed: 'a ouvert le casier d’Honoré Arvieux',
        lines: [L('narr', 'Une photo de journal, jaunie, collée à l’intérieur. Février 1999. M. Montclar, une couverture sur les épaules, un petit marteau à la main. Honoré a entouré quelque chose au crayon. Pas l’homme. Le marteau. Sous la photo, une vieille feuille de route, collée par l’humidité. Vous la mettez à sécher : on la lira plus tard.')] }] },
    { id: 'v15', name: 'Voiture 15 — hors service', short: 'Voiture 15', icon: '▤', x: 118, y: 582, sub: 'Où se cachait Ilan Meskine', pieces: ['B04'],
      desc: 'Des banquettes de velours usé, un froid de cave. Dans le compartiment 4, une couverture pliée en quatre. On la plie comme ça quand on a l’habitude de ne pas être chez soi.' },
    { id: 'fourgon', name: 'Voiture 16 — fourgon', short: 'Fourgon', icon: '⚒', x: 372, y: 582, act: 2, sub: 'Dans le noir', pieces: ['B08', 'B09', 'C06'],
      desc: 'La lumière est en panne. Une vitrine, une montagne en plâtre, une grande porte sur le côté. Prenez votre lampe.' },
    { id: 'talus', name: 'Le talus, au départ des traces', short: 'Talus', icon: '⚑', x: 626, y: 582, act: 2, sub: 'Fouille minutée', lock: { flag: 'z:recul', text: 'Vous avez déjà photographié ces traces. Il vous faut une raison d’y retourner : résolvez l’énigme « Pas d’un mètre » (acte II).' }, pieces: [],
      desc: 'La voie, la neige, et une seule suite de traces. Pour l’instant, personne n’a marché dessus.' },
    { id: 'sapin', name: 'Grand sapin', short: 'Grand sapin', icon: '▲', x: 880, y: 582, sub: 'Où on l’a trouvé', pieces: ['A05', 'B12'],
      desc: 'Un très vieux sapin, les bras chargés. Dessous, la neige garde la forme d’un homme. À l’acte II, vous pourrez revoir l’endroit tel qu’il était à 1 h 40 (écran « Réalité augmentée »).' }
  ]
};

// ---------- Scènes : zoom, lampe torche, fouille minutée ----------
export const scenes = [
  { id: 'bureau', act: 1, place: 'bureau', title: 'Le bureau du veilleur', ill: 'nt_bureau', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'crochets', x: 130, y: 200, r: 36, zoom: 1.5, label: 'Deux crochets', text: 'Un pour la veste, un pour la casquette. **Ils sont vides tous les deux.** On l’a pourtant retrouvé sans l’une ni l’autre.', sets: ['crochets_vides'] },
      { id: 'roses', x: 320, y: 180, r: 28, zoom: 3, label: 'Des petits papiers, sur une épingle', text: 'Vingt-neuf reçus de fleuriste, un par an, toujours du 9 février : « **1 rose blanche** ». Il manque celui de cette année. Il doit être resté dans sa veste.', sets: ['roses_recus'] },
      { id: 'voyant', x: 548, y: 118, r: 24, zoom: 2, label: 'Le tableau des sonnettes', text: 'Sept petites lampes, une par cabine. **La 2 est encore allumée.** Personne n’est venu l’éteindre.', sets: ['voyant_2'] },
      { id: 'cirage', x: 410, y: 426, r: 30, zoom: 2, label: 'Une boîte de cirage ouverte', text: 'Sept boîtes, bien alignées. Une seule n’a pas été refermée : la **bordeaux**. Placée sous scellé « cirage ».', item: 'cirage' },
      { id: 'partition', x: 640, y: 418, r: 26, zoom: 3, label: 'Un vieux papier, sous la lampe', text: 'Les paroles d’une berceuse, à l’encre bleue, au dos d’un menu du bar de 1999. « Dors, la neige veille… » Et en bas : « **Pour vous, monsieur le veilleur. Avec lui, ça marche presque toujours. N.** »', sets: ['berceuse_n'] },
      { id: 'casier', x: 868, y: 330, r: 40, zoom: 1.5, label: 'Un casier de fer', text: 'Fermé. Aucune marque de pince : personne n’a essayé de l’ouvrir. **La clé n’est nulle part dans le bureau.** Il devait la garder sur lui.' }
    ] },
  { id: 'fourgon', act: 2, place: 'fourgon', dark: true, beam: 15, title: 'Le fourgon, dans le noir', ill: 'nt_fourgon', params: { v: 4 }, w: 1000, h: 640,
    hot: [
      { id: 'marteau', x: 262, y: 214, r: 24, label: 'Le marteau de la vitrine n° 1', text: 'Partout, de la poussière. Autour du marteau, un rond bien propre. **On ne l’a pas dépoussiéré : on l’a lavé.** Placé sous scellé « marteau ».', item: 'marteau' },
      { id: 'bottes', x: 872, y: 430, r: 26, label: 'Le placard de secours', text: 'Une corde, un gilet orange, une paire de bottes, pointure 45. **Il y a une flaque dessous.** Placées sous scellé « bottes ».', item: 'bottes' },
      { id: 'forme', x: 480, y: 540, r: 30, label: 'Le plancher', text: 'Des flocons de papier partout, tombés de la maquette. Partout, sauf au milieu : une place vide, **de la taille d’un homme**.', sets: ['fourgon_forme'] },
      { id: 'seuil', x: 672, y: 486, r: 22, label: 'Le bas de la grande porte', text: 'Une goutte brune sur le rail, et un **pétale blanc** coincé dessous. La porte a été ouverte, puis refermée. En pleine vitesse, il a dû faire un froid terrible.', sets: ['fourgon_petale'] },
      { id: 'bouteille', x: 128, y: 552, r: 22, label: 'Une bouteille, sous le banc', text: 'De l’**eau gazeuse** des cabines, vide. Pourtant, il n’y a pas un verre dans ce fourgon. Quelqu’un avait quelque chose à rincer.', sets: ['fourgon_eau'] },
      { id: 'pupitre', x: 460, y: 300, r: 24, label: 'Un pupitre, prêt pour demain', text: 'Un micro, un verre d’eau, un discours tapé en gros caractères : « Ce soir-là, je n’ai pas réfléchi. » Dans la marge, au stylo : « Ici, sourire triste. »' }
    ] },
  { id: 'talus', act: 2, place: 'talus', title: 'Fouille minutée — le talus', ill: 'nt_talus', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Le ciel se couvre. Dans cinq minutes, il va neiger, et tout sera effacé. Regardez maintenant.', closed: 'Il a neigé. Tout est blanc, tout est propre, et le talus ne se souvient plus de rien.',
    hot: [
      { id: 'echelle', x: 300, y: 432, r: 30, zoom: 2, label: 'Le départ des traces', text: 'Dans la neige tassée, trois encoches bien nettes : une échelle à **trois barreaux**. C’est celle du fourgon. La voiture 15, elle, n’a qu’un marchepied.', sets: ['talus_echelle'] },
      { id: 'porte15', x: 300, y: 230, r: 34, zoom: 2, label: 'La porte de la voiture 15', text: 'Le gel l’a cousue au wagon, tout autour. **La glace n’est pas brisée.** Personne n’est sorti par là depuis des semaines.', sets: ['talus_glace'] },
      { id: 'papier', x: 560, y: 470, r: 20, zoom: 4, label: 'Dans une empreinte', text: 'Un flocon qui n’a pas la forme des autres. Il est en **papier**. Il y en a un tous les trois pas. Ils sont tombés d’un homme qu’on portait.', sets: ['talus_papier'] },
      { id: 'neige', x: 838, y: 500, r: 34, zoom: 2, label: 'Sous le grand sapin', text: 'La neige est restée blanche. **Pas une goutte de sang.** Ici, on ne l’a pas frappé. On l’a posé, sur le dos, et on lui a croisé les mains.', sets: ['talus_propre'] },
      { id: 'carotte', x: 118, y: 560, r: 22, zoom: 3, label: 'Une moitié de carotte', text: 'Le nez du bonhomme de neige, mordu net. À côté, des pas de biche. C’est la seule agression de la nuit qui soit déjà résolue.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'flocons', act: 1, name: 'Six flocons, pris sur son épaule', desc: 'Prélevés pendant l’examen vidéo. Dans leur sachet, à 22 °C, ils ne fondent toujours pas.' },
  { id: 'cle', act: 1, name: 'Clé du casier d’Honoré Arvieux', desc: 'Une petite clé plate, trouvée dans la poche de son gilet, avec une pastille à la menthe.' },
  { id: 'cirage', act: 1, name: 'Boîte de cirage bordeaux', desc: 'La seule qu’il n’a pas refermée. Une boîte ouverte, chez lui, c’est comme une phrase sans point.' },
  { id: 'marteau', act: 2, name: 'Marteau brise-vitre de 1999', desc: 'Tête d’acier, manche gainé de cuir. Beaucoup trop propre.' },
  { id: 'bottes', act: 2, name: 'Bottes de secours, pointure 45', desc: 'Trempées dehors, humides dedans. Personne ne s’est plaint d’avoir perdu les siennes.' }
];

export const lab = [
  { item: 'flocons', act: 1, delay: 5, title: 'Flocons', sets: ['flocons_papier'], result: 'Ce n’est pas de la neige, c’est du **papier de soie**, découpé à la main. Quelqu’un a eu beaucoup de patience et de très petits ciseaux.' },
  { item: 'cirage', act: 1, delay: 7, title: 'Cirage', sets: ['cirage_bordeaux'], result: 'Même pâte que sous les ongles de la victime. C’est la **dernière couleur** qu’il a touchée. La boîte est restée ouverte près de trois heures : il l’a posée, et il n’est pas revenu.' },
  { item: 'bottes', act: 2, delay: 5, title: 'Bottes', sets: ['bottes_laine'], result: 'Neige fondue dehors, brins de **laine** dedans : on les a mises par-dessus des chaussettes, sans souliers. Et on a transpiré. Il y en a assez pour l’unique **test ADN** de votre mallette.' },
  { item: 'marteau', act: 2, delay: 8, title: 'Marteau', sets: ['marteau_sang'], result: 'Rincé à l’**eau gazeuse**. Mais il reste du sang dans la couture du cuir, et c’est le groupe d’Honoré Arvieux : c’est l’arme. Il y a aussi quelque chose de gravé **sous le cuir**. Nous continuons.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Honoré Arvieux', docName: 'Dr Lazare Ollivet, institut médico-légal', from: 'sa cuisine, dans la vallée ; vous tenez le téléphone à l’infirmerie', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'nt_body', w: 1000, h: 640,
    intro: [L('ollivet', 'Bonsoir. Excusez le pyjama. La route est coupée, vous serez mes mains. J’ai le temps pour quatre examens avant que ma connexion gèle, elle aussi : dites-moi ce que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'L’arrière de la tête', key: true, sets: ['plaie_ronde'], lines: [L('ollivet', 'Un seul coup, par-derrière. L’empreinte est ronde, comme une grosse pièce de monnaie, et il manque un petit bout au bord. Il n’a pas eu le temps d’avoir peur. Je vous le dis, parce qu’on finit toujours par me le demander.')] },
      { id: 'epaule', x: 275, y: 350, label: 'La neige de l’épaule', key: true, item: 'flocons', lines: [L('ollivet', 'Il fait vingt-deux degrés, et elle ne fond pas ? Alors, ce n’est pas de la neige. Prenez-en quelques flocons. Avec les doigts, ça ne mord pas.')] },
      { id: 'mains', x: 640, y: 400, label: 'Les mains', key: true, sets: ['mains_1999'], lines: [L('ollivet', 'Du cirage sous les ongles, de toutes les couleurs. Et regardez la paume : de petites cicatrices blanches, très anciennes. Des dizaines. Du verre. On ne se fait pas ça en cirant des souliers.')] },
      { id: 'poche', x: 400, y: 400, label: 'La poche du gilet', key: true, item: 'cle', lines: [L('ollivet', 'Une pastille à la menthe, et une petite clé plate. Il ne s’en séparait pas. Trouvez ce qu’elle ouvre.')] },
      { id: 'gilet', x: 480, y: 320, label: 'Le gilet', sets: ['gilet_plie'], lines: [L('ollivet', 'Un gros pli, en travers du ventre et du dos. Comme un drap qu’on a jeté sur une épaule. Je préfère vérifier avant de l’écrire.')] },
      { id: 'pieds', x: 850, y: 350, label: 'Les chaussons', lines: [L('ollivet', 'Du feutre. Secs. Propres. Raccommodés trois fois au même endroit. Je n’ai rien d’autre à dire sur ces chaussons, mais je les trouve très beaux.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'belmas', num: '03 53 48 98 00', name: 'Capitaine Mireille Belmas',
    scripts: [
      { when: { act: 3 }, lines: [L('belmas', 'Belmas. L’archiviste a trouvé le carton, la banque a répondu : tout est dans vos dossiers. M. Montclar accepte un dernier entretien, filmé. Il a demandé s’il y aurait du monde. Interrompez-le quand il ment, pas avant. Et rejouez la nuit avec vos téléphones.')] },
      { when: { act: 2 }, lines: [L('belmas', 'Beau travail. Alors, oubliez le sapin, et trouvez-moi la voiture. Et quand un témoin vous dit « vers l’avant », demandez-lui à quelle heure il s’est couché. Je vous rappelle bientôt pour un point : soyez prêts. … Attendez. Encore une biche.')] },
      { lines: [L('belmas', 'Belmas. On avance à six à l’heure. Un clandestin, des traces, une porte fermée : c’est trop facile, et je n’aime pas ça. Regardez ce que ce pauvre homme a aux pieds. Et mangez quelque chose.')] }
    ] },
  { id: 'ollivet', num: '03 53 48 98 15', name: 'Dr Lazare Ollivet (médecine légale)',
    scripts: [{ lines: [L('ollivet', 'Ollivet. Envoyez les photos de vos scellés depuis l’écran « Scellés et labo » : le laboratoire vous rappelle dès que le résultat tombe. Pour l’ADN, il n’y a qu’une seule cartouche dans la mallette, et c’est le Technicien qui la lance.')] }] },
  { id: 'yvonne', num: '03 53 48 98 88', name: 'Yvonne Palluau, garde-barrière',
    scripts: [
      { when: { act: 3 }, sets: ['yvonne_1999'], lines: [L('yvonne', '1999 ? J’avais quarante et un ans. On a frappé à ma porte. C’était un jeune homme en gilet gris, les mains toutes coupées. Il tenait un bébé contre lui, bien au chaud, comme un petit pain. Il m’a demandé du lait. Il a attendu que le petit ait fini, et il est reparti dans la neige. Je ne lui ai pas demandé son nom. M. Montclar, lui, avait un très beau manteau. Je m’en souviens, parce qu’il était sec.')] },
      { lines: [L('yvonne', 'Passage à niveau 62. … J’ai mis la casquette près du poêle, pour qu’elle sèche. Je me disais qu’il passerait la chercher. … Ah. Bon. Je vais la garder au chaud quand même.')] }
    ] },
  { id: 'ilan', num: '40 15', name: 'Ilan Meskine',
    scripts: [
      { when: { flag: 'ilan_libre' }, sets: ['ilan_eponge'], lines: [L('ilan', 'On m’a rendu mon sac, et ma place près de la fenêtre. Merci. J’ai repensé à quelque chose. Bien après l’arrêt, vers 1 h 36, quelqu’un est repassé devant ma porte. En chaussettes. À chaque pas, ça faisait un petit bruit d’éponge.')] },
      { lines: [L('sys', 'Ça sonne dans la voiture 15, dans le noir. M. Meskine est gardé au bar. Seule la capitaine peut le faire libérer.')] }
    ] },
  { id: 'gildas', num: '40 10', name: 'Gildas Oriol', scripts: [{ lines: [L('gildas', 'Josiane et Gildas, j’écoute. … Non, elle ne peut pas vous répondre. Elle se repose.')] }] },
  { id: 'delphine', num: '40 12', name: 'Delphine Lachenal', scripts: [{ lines: [L('delphine', 'Compartiment de service. Si c’est pour savoir quand on repart, la réponse est : pas maintenant.')] }] },
  { id: 'zacharie', num: '40 13', name: 'Zacharie Toussaint', scripts: [{ lines: [L('zacharie', 'Le bar. C’est fermé. Qu’est-ce que je vous sers ?')] }] },
  { id: 'honore', num: '40 14', name: 'Bureau du veilleur', scripts: [{ lines: [L('honore', 'Ici le veilleur. Je suis dans le couloir. Si vous n’arrivez pas à dormir, ne raccrochez pas.'), L('sys', 'C’est l’annonce du répondeur. Ensuite, quelqu’un fredonne une berceuse, très bas. Elle dure longtemps. Vous l’écoutez jusqu’au bout.')] }] },
  { id: 'fourgon', num: '40 16', name: 'Fourgon', scripts: [{ lines: [L('sys', 'Ça sonne longtemps, quelque part entre une vitrine et une montagne en plâtre. Personne ne décroche.')] }] },
  { id: 'hortense', num: '41 02', name: 'Hortense Desrosiers', scripts: [{ lines: [L('hortense', 'Allô. Parlez distinctement, et par phrases complètes.')] }] },
  { id: 'clotilde', num: '41 05', name: 'Clotilde Aubanel', scripts: [{ lines: [L('clotilde', 'Allô ? … Est-ce que je dors ? … Non ? Vous êtes sûrs ? Merci. Je préfère demander.')] }] },
  { id: 'alban', num: '41 07', name: 'Alban Montclar', scripts: [{ lines: [L('alban', 'Alban Montclar, bonsoir. Vous avez bien fait d’appeler. On n’appelle jamais assez.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const BM = { from: 'belmas', fromName: 'Capitaine Mireille Belmas', num: '03 53 48 98 00' };
export const msgs = [
  { id: 'belmas_call', act: 1, trig: { after: 3 }, kind: 'call', ...BM,
    variants: [
      { if: 'ep11:solved', lines: [L('belmas', 'Mireille Belmas. La commandante Roque m’a parlé de vous : le palais, les confettis, l’homme qui comptait sans être là. Elle dit que vous posez toujours la même question : « Vous avez vu quoi, exactement ? » Ne changez rien.'), L('belmas', 'Cette nuit, tout le monde a vu des traces. À 7 h, j’arrive avec le chasse-neige, et je perds quarante-trois témoins. Le légiste : 03 53 48 98 15.')] },
      { lines: [L('belmas', 'Mireille Belmas. Personne n’a pu quitter ce train : il y a un mètre de neige, et la première maison est à vingt-cinq kilomètres. Celui que vous cherchez vous a sans doute offert un café.'), L('belmas', 'On garde un garçon qui n’avait pas de billet. C’est une amende, pas une preuve. À 7 h, j’arrive avec le chasse-neige, et je perds quarante-trois témoins. Le légiste : 03 53 48 98 15. Moi : 03 53 48 98 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'ollivet', fromName: 'Dr Lazare Ollivet (appel vidéo)', num: '03 53 48 98 15',
    text: 'Le Dr Ollivet vous appelle en vidéo : entrez à l’infirmerie, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'bureau_sms', act: 1, trig: { after: 9 }, kind: 'sms', ...BM,
    text: 'Le bureau du veilleur est au bout de la voiture 14 (écran « Carte », puis « Examiner »). Un homme qui surveille le sommeil des autres depuis quarante ans a sûrement laissé quelque chose. Regardez de très près.' },
  { id: 'yvonne_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'yvonne', fromName: 'Yvonne Palluau', num: '03 53 48 98 88',
    text: 'Bonsoir, c’est la dame de la barrière. J’ai retrouvé mes roses des autres années : je les fais sécher dans un livre. Il y en a trente, avec celle de cette nuit. Ça ne sert sûrement à rien. Mais moi, ça m’a fait quelque chose.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...BM,
    text: 'M. Lambert, le père des deux petits, a filmé un tour complet autour de lui à 1 h 40. Le panorama est dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser), et comparez avec ce que vous voyez maintenant.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...BM,
    text: 'La capitaine Belmas appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'basile_voice', act: 2, trig: { after: 7 }, kind: 'voice', from: 'basile', fromName: 'Basile Lambert, 6 ans (message vocal)', num: '40 13',
    lines: [L('basile', 'Bonjour. C’est Basile. J’ai six ans. Mon bonhomme de neige, il a marché. Papa dit que ça n’existe pas. Vous êtes de la police : vous pouvez lui dire que si ? Merci. Au revoir. … Comment on éteint ?')] },
  { id: 'delphine_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'delphine', fromName: 'Delphine Lachenal (message vocal)', num: '40 12',
    lines: [L('delphine', 'Delphine Lachenal. On me dit que vous voulez voir le fourgon. La lumière est en panne. Il n’y a que de vieilles photos. Vous feriez mieux de… Non. Rien. Faites attention à la marche.')] },
  { id: 'ilan_sms', act: 2, trig: { flag: 'ilan_libre' }, kind: 'sms', from: 'ilan', fromName: 'Ilan Meskine', num: '40 15',
    text: 'Bonjour, c’est Ilan. On vient de me libérer. Je suis retourné dans la voiture 15 : il y a un vieux téléphone de service, le 40 15. Si vous avez une question, je ne bouge pas. J’ai l’habitude.' },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'alban', from: 'belmas', fromName: 'Voiture-bar (vidéo)', num: '03 53 48 98 00',
    text: 'Alban Montclar est assis au bar, caméra allumée, une écharpe propre autour du cou. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'alban_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'alban', fromName: 'Alban Montclar (message vocal)', num: '41 07',
    lines: [L('alban', 'C’est Alban. Je pensais à une chose. Si la cérémonie est maintenue, ce serait bien d’avoir un mot pour Honoré. Un mot simple. Je peux l’écrire. J’ai l’habitude des hommages. Je pourrais dire que… que je le connaissais à peine.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...BM,
    text: '5 h. Mi-temps. Le chasse-neige a passé le viaduc. Le conducteur veut savoir si vous avez encore du café.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...BM,
    text: '6 h 50. Je vois vos fenêtres. Dix minutes. Il me faut votre accusation complète.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...BM,
    text: '7 h. La voie est libre et le train repart. Portez quand même votre accusation : je la prends sur le quai, en courant (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'ALTITUDE TV', anchor: 'Violette Chastel', title: 'Édition spéciale : mort à bord du Nocturne', ill: 'df_tv', params: { head: 'MORT DANS LA NEIGE', sub: 'Le Nocturne est bloqué en forêt', channel: 'ALTITUDE TV' },
    ticker: ['Nocturne : quarante-trois passagers bloqués par la neige', 'Un passager clandestin gardé au bar du train', 'La signature de 9 h est maintenue, assure la fondation'],
    lines: [L('chastel', 'Drame dans la montagne. Le Nocturne est arrêté en pleine forêt depuis 1 h 12. Son veilleur de nuit, Honoré Arvieux, 64 ans, a été retrouvé mort au pied d’un sapin.'), L('chastel', 'Il serait sorti à pied pour regarder la voie. Un passager clandestin l’attendait. Les traces dans la neige partent de sa cachette, la voiture 15.'), L('chastel', 'Heureusement, un héros est à bord. Alban Montclar, qui dormait depuis 0 h 15, s’est levé pour distribuer des couvertures. « On ne réfléchit pas », nous a-t-il confié.')],
    claims: [
      { t: 'Une congère a arrêté le train à 1 h 12.', false: false, why: 'Vrai : l’enregistreur le confirme (A14).' },
      { t: 'Honoré Arvieux est sorti à pied.', false: true, why: 'Faux : ses chaussons de feutre sont secs (A03, A08).' },
      { t: 'Il a été frappé après l’arrêt du train.', false: true, why: 'Faux : sa casquette tombe au PK 214 à 0 h 47, quand le train roule encore (A12, A14).' },
      { t: 'Un homme sans billet se cachait dans la voiture 15.', false: false, why: 'Vrai : Ilan Meskine le reconnaît (A10).' },
      { t: 'Une seule personne a laissé des traces.', false: false, why: 'Vrai : les mêmes bottes, à l’aller et au retour (A05).' },
      { t: 'À 0 h 15, Alban Montclar avait récupéré ses souliers.', false: true, why: 'Faux : la septième paire n’est finie qu’à 0 h 39 (A08, A09).' }
    ] },
  { act: 3, channel: 'ALTITUDE TV', anchor: 'Violette Chastel', title: 'Édition spéciale : le fourgon des souvenirs', ill: 'df_tv', params: { head: 'LE FOURGON DES SOUVENIRS', sub: 'Que s’est-il passé à 0 h 47 ?', channel: 'ALTITUDE TV' },
    ticker: ['Honoré Arvieux aurait été frappé dans le fourgon', 'Le chasse-neige attendu à 7 h', 'Portrait : trente ans de conférences'],
    lines: [L('chastel', 'Rebondissement à bord du Nocturne : le veilleur n’est pas mort dehors. Il a été frappé dans le fourgon, au milieu des photos de l’avalanche.'), L('chastel', 'La direction de la ligne assure que le train n’a pas bougé depuis son arrêt. Le clandestin, dit-elle, a pu sortir par sa fenêtre.'), L('chastel', 'C’est dans la voiture 15, alors en tête du train, qu’Alban Montclar avait sauvé onze personnes en 1999. À 9 h, il doit signer un don de 2 millions d’euros.')],
    claims: [
      { t: 'Honoré Arvieux a été frappé dans le fourgon.', false: false, why: 'Vrai : la neige en papier ne se trouve que là (B01, B10).' },
      { t: 'Le train n’a pas bougé depuis son arrêt.', false: true, why: 'Faux : il a reculé de 26 mètres à 1 h 57 (B02, B12).' },
      { t: 'Ilan Meskine a pu sortir par sa fenêtre.', false: true, why: 'Faux : elle est vissée, et le plomb de la porte est intact (B04).' },
      { t: 'En 1999, la voiture 15 était en tête du train.', false: true, why: 'Faux : elle était la dernière (C01, C02).' },
      { t: 'Onze personnes ont été sauvées en 1999.', false: true, why: 'Faux : douze. On avait oublié un bébé (C01, C02).' },
      { t: 'Un don de 2 millions doit être signé à 9 h.', false: false, why: 'Vrai : c’est dans le journal, et sur le relevé de la banque (A11, C13).' }
    ] }
];

// ---------- Trajets (frise, reconstitution). [a, b, aller, retour] ----------
const EDGES = [['infirmerie', 'service', 1], ['loco', 'service', 4], ['service', 'bar', 2], ['bar', 'cabines', 2], ['cabines', 'v15', 1], ['v15', 'fourgon', 2], ['fourgon', 'sapin', 6, 3], ['bar', 'sapin', 5], ['fourgon', 'dehors', 1], ['dehors', 'loco', 6], ['dehors', 'service', 4], ['dehors', 'sapin', 3]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) { const ids = Object.keys(d); for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j]; for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  for (const [a, b, m, back = m] of EDGES) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; } // les durées mesurées priment (corps porté)
  return d; }

// ---------- Frise de la nuit ----------
const FP = [['loco', 'Locomotive'], ['service', 'Compartiment de service'], ['bar', 'Bar'], ['cabines', 'Cabines'], ['v15', 'Voiture 15'], ['fourgon', 'Fourgon'], ['dehors', 'Dehors, le long de la voie'], ['sapin', 'Grand sapin']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['00:47', '01:12', '01:40', '01:58'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['honore', 'alban'],
  intro: 'Samedi 10 février, de 0 h 47 à 1 h 58 : où était **vraiment** chacun ? Le train, lui aussi, a bougé.',
  people: [['honore', 'Honoré Arvieux (la victime)'], ['alban', 'Alban Montclar'], ['delphine', 'Delphine Lachenal'], ['zacharie', 'Zacharie Toussaint'], ['ilan', 'Ilan Meskine'], ['hortense', 'Hortense Desrosiers'], ['gildas', 'Gildas Oriol'], ['clotilde', 'Clotilde Aubanel']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    honore: row(['fourgon', 'fourgon', 'sapin', 'sapin'], {
      '00:47': [pr('fourgon', 2, 'il est frappé là, au PK 214, sous une neige en papier (A12, B01, B10).', ['z:lieu'])],
      '01:12': [pr('fourgon', 2, 'le train vient de s’arrêter, et ses chaussons sont secs : il n’est pas sorti seul (A03, A08).', ['z:feutre']), pr('fourgon', 3, 'la porte de côté ne se rouvre qu’à 1:25:20 (C07).')],
      '01:40': [pr('sapin', 2, 'le panorama de 1 h 40 montre une forme au pied du sapin.', ['ar_corps']), pr('sapin', 3, 'on l’a porté dehors entre 1:25 et 1:34 (C07, A05).')],
      '01:58': [pr('sapin', 1, 'c’est là que Zacharie Toussaint le trouve à 2 h 20 (A01).')]
    }),
    alban: row(['fourgon', 'fourgon', 'cabines', 'bar'], {
      '00:47': [pr('fourgon', 2, 'quatre trousseaux (A06) : Honoré est la victime, Delphine est à la radio (A07), Gildas est aux commandes (B13). Il reste lui.', ['z:lieu']), pr('fourgon', 3, 'il avait rendez-vous au fourgon à 0 h 45 (C05), et la porte 14/15 s’ouvre à 0:43 (C07).')],
      '01:12': [pr('fourgon', 2, 'c’est lui qui a porté Honoré dehors, après l’arrêt, avec les bottes du fourgon (test ADN).', ['adn_alban']), pr('fourgon', 3, 'Delphine repasse la porte 14/15 à 1:07. Lui n’en ressort qu’à 1:36 (C07).')],
      '01:40': [pr('cabines', 2, 'la lampe de la cabine 7 est allumée sur le panorama de 1 h 40.', ['ar_cabine7']), pr('cabines', 3, 'il repasse la porte 14/15 à 1:36 (C07).')],
      '01:58': [pr('bar', 1, 'il distribue des couvertures devant tout le monde (A13).')]
    }, { '00:47': cl('cabines', 'son audition'), '01:12': cl('cabines', 'son audition'), '01:40': cl('cabines', 'son audition') }),
    delphine: row(['service', 'service', 'dehors', 'loco'], {
      '00:47': [pr('service', 1, 'elle parle à la radio, sur le poste fixe de la voiture 12 (A07).')],
      '01:40': [pr('dehors', 2, 'on la voit sur le panorama, une lanterne à la main, compter les voitures.', ['ar_lanterne'])],
      '01:58': [pr('loco', 3, 'elle vient de remettre un ordre écrit au conducteur (C08).')]
    }, all(() => cl('service', 'son rapport'))),
    zacharie: row(['bar', 'bar', 'bar', 'bar'], { '00:47': [pr('bar', 3, 'il ouvre la caisse avec son empreinte à 0:46:30 (C11).')], '01:40': [pr('bar', 3, 'il sert deux chocolats à 1:33 et du thé à 1:52 (C11).')], '01:58': [pr('bar', 3, 'il sert le thé depuis 1:52 (C11).')] }, all(() => cl('bar', 'le rapport de la cheffe de bord'))),
    ilan: row(['v15', 'v15', 'v15', 'v15'], all(() => [pr('v15', 2, 'il est enfermé derrière un plomb intact, de 21 h 40 à 2 h 35 (B04).')]), all(() => cl('v15', 'son audition'))),
    hortense: row(['cabines', 'cabines', 'cabines', 'cabines'], { '00:47': [pr('cabines', 2, 'elle sonne depuis la tête de son lit à 0:47:30 (B03).')] }, all(() => cl('cabines', 'son audition', 2))),
    gildas: row(['loco', 'loco', 'loco', 'loco'], { '00:47': [pr('loco', 2, 'sa pédale est pressée à 0:46:20, 0:47:00 et 0:47:40 (B13).')], '01:12': [pr('loco', 2, 'aucun oubli de pédale jusqu’à 1:12 (B13).')], '01:58': [pr('loco', 2, 'c’est lui qui fait reculer le train, à 1:57:40 (B02).')] }, all(() => cl('loco', 'son audition', 2))),
    clotilde: row(['bar', 'cabines', 'cabines', 'cabines'], { '00:47': [pr('bar', 3, 'endormie, assise de 0:43 à 0:56 (C12), devant un lait chaud (C11).')], '01:12': [pr('cabines', 3, 'allongée depuis 0:58 (C12).')] }, all(() => cl('cabines', 'son audition', 2)))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'secousse', act: 2, a: 'ilan', b: 'delphine', title: 'Ilan Meskine face à Delphine Lachenal : la secousse',
    intro: 'Le passager sans billet et la cheffe de bord, assis de chaque côté d’une petite table du bar. L’un est accusé parce que les traces partent de sa cachette. L’autre jure que rien n’a sonné et que rien n’a bougé. Entre eux, un sucrier.',
    outro: 'Delphine Lachenal regarde Ilan Meskine pour la première fois. « On vous a donné une couverture ? » demande-t-elle. Il fait non de la tête. Elle enlève la sienne.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Vers 2 h, le train a bougé. Dans le mauvais sens.', b: 'Ce jeune homme dormait. On rêve beaucoup, en train.',
        opts: [
          { t: 'Madame, la boîte noire note la position au mètre près : à 1 h 57, ce train recule de 26 mètres (B02).', ok: true, requires: ['z:recul'], sets: ['delphine_26'], reply: [L('delphine', 'C’était… un mouvement de sécurité.'), L('ilan', 'Je n’ai pas rêvé, alors. … Merci. On me dit souvent que j’ai rêvé.', true)] },
          { t: 'Monsieur Meskine, êtes-vous sûr de l’heure ?', reply: [L('ilan', 'Non. Je n’ai pas de montre. J’ai compté les moutons. J’en étais à neuf cents.')] },
          { t: 'Madame, de quoi rêvez-vous, en train ?', reply: [L('delphine', 'De retards.')] }
        ] },
      { a: 'Je n’ai fait de mal à personne. J’étais enfermé.', b: 'Enfermé ? Les traces partent de votre voiture.',
        opts: [
          { t: 'Madame, qui avait la clé de la voiture 15 ?', reply: [L('delphine', 'Moi, entre autres. C’est mon métier, d’avoir des clés.')] },
          { t: 'Madame, c’est vous qui avez coupé le plomb de sa porte. Il était intact, et il datait de 21 h 40 (B04).', ok: true, sets: ['ilan_enferme'], reply: [L('delphine', '… Oui. Il était intact. Je l’ai bien vu.'), L('ilan', 'Il l’avait mis pour me protéger. Ça a presque marché.', true)] },
          { t: 'Monsieur Meskine, aviez-vous froid ?', reply: [L('ilan', 'Un peu. Mais on m’avait donné… Non. Rien.')] }
        ] },
      { a: 'Un peu avant une heure, j’ai entendu le vent, très fort, d’un seul coup. Comme quand on ouvre une grande porte.', b: 'Impossible. Une porte ouverte en marche, ça sonne. Et rien n’a sonné.',
        opts: [
          { t: 'Monsieur Meskine, le vent venait de quel côté ?', reply: [L('ilan', 'De derrière. Enfin, ça dépend où est derrière.')] },
          { t: 'Madame, à la minute où la casquette tombe du train (A12), quelque chose sonne trois fois près de vous, à la radio (A07). Une machine à café ne sonne pas quand on ouvre une porte.', ok: true, requires: ['z:heure'], sets: ['delphine_trois_bips'], reply: [L('delphine', 'Elle… elle est très sensible.'), L('ilan', 'Vous aussi, vous l’avez entendu, alors.', true)] },
          { t: 'Madame, votre café est-il bon ?', reply: [L('delphine', 'Non. Mais il est chaud, et il ne pose pas de questions.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Ferdinand Quillard, avocat de la défense', bonus: 3,
  intro: 'Une juge en doudoune vous accorde dix minutes, debout dans la voiture-bar. Me Ferdinand Quillard, avocat d’Alban Montclar, est monté avec le chasse-neige, en mocassins. Il va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'La juge referme son dossier : « Les preuves concordent. » Me Quillard regarde ses mocassins, qui ne sécheront pas aujourd’hui. Derrière la vitre, très loin, le ciel devient gris clair.',
  rounds: [
    { objection: '« À 0 h 15, le veilleur a rendu ses souliers à mon client. Mon client a dit merci, et il a dormi. On ne tue personne en dormant. »',
      opts: [
        { t: 'Honoré Arvieux commence à 0 h 11, quatre minutes par paire, et ne rend rien avant la dernière (A08, A09). La carte trouvée dans le soulier dit 0 h 39 (C05).', ok: true, reply: [L('avocat', 'Vingt-quatre minutes d’avance… Mon client est un homme ponctuel. Trop, peut-être.')] },
        { t: 'Personne ne dort bien dans un train.', reply: [L('avocat', 'Mon client dort partout. Il l’a écrit page 74.')] },
        { t: 'Il avait des cernes.', reply: [L('avocat', 'Il est 7 h du matin. Regardez-vous, regardez-moi.')] }
      ] },
    { objection: '« Les traces partaient de la voiture 15. Le clandestin aussi. Dois-je vraiment continuer ? »',
      opts: [
        { t: 'Il n’avait pas l’air méchant.', reply: [L('avocat', 'Mon client non plus. C’est même ce qu’il a de mieux.')] },
        { t: 'Le train a reculé de 26 mètres à 1 h 57, sur ordre écrit (B02, C08). Avant, les traces partaient du fourgon. Et Ilan Meskine était enfermé derrière un plomb intact (B04).', ok: true, reply: [L('avocat', 'On a déplacé… un train ? … Je retire le clandestin.')] },
        { t: 'Il n’a même pas de billet.', reply: [L('avocat', 'Justement. Je crois que nous sommes d’accord.')] }
      ] },
    { objection: '« Quatre personnes ont la clé de ce fourgon. Pourquoi mon client, plutôt qu’une autre ? »',
      opts: [
        { t: 'Honoré Arvieux est la victime, Delphine Lachenal est à la radio (A07), Gildas Oriol a le pied sur sa pédale (B13). Et la laine bordeaux de votre client est dans les bottes (C05, C06).', ok: true, reply: [L('avocat', 'Quatre moins trois… Oui. J’ai toujours détesté les soustractions.')] },
        { t: 'Il est le seul à porter une écharpe.', reply: [L('avocat', 'Il fait moins quatorze, madame la juge. Je plaide l’écharpe.')] },
        { t: 'Il connaît bien le fourgon.', reply: [L('avocat', 'C’est son exposition. Il serait inquiétant qu’il s’y perde.')] }
      ] },
    { objection: '« Enfin, pourquoi ? Cet homme a sauvé onze vies. On ne sauve pas onze personnes pour en tuer une. »',
      opts: [
        { t: 'Il voulait garder l’argent de la fondation.', reply: [L('avocat', 'Il allait le donner. Deux millions. À 9 h.')] },
        { t: 'Ils s’étaient disputés pour du cirage.', reply: [L('avocat', 'Du cirage ! Madame la juge, je demande qu’on nous serve un café.')] },
        { t: 'Il n’en a sauvé aucune : il était descendu à Saint-Elme (C04). Son livre recopie les erreurs du journal (C02, C03). Il a cru qu’Honoré allait donner le nom du vrai sauveteur (C09).', ok: true, reply: [L('avocat', 'Il n’était pas… dans le train ? … Madame la juge, je l’ai lu trois fois, ce livre. J’ai pleuré page 31.')] }
      ] }
  ]
};

// ---------- Film final ----------
const F = (t, k, tags, narr) => ({ t, ill: 'nt_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier du peloton de gendarmerie de haute montagne. Avec Alban Montclar, Delphine Lachenal, et une paire de chaussons de feutre.',
  witnesses: [],
  frames: [
    F('9 février 1999, 23 h 31', 'quai', ['acc:pourquoi', 'hint:mobile'], 'Saint-Elme. Deux minutes, juste le temps d’un coup de téléphone. Quand Alban se retourne, le quai est vide. Il court. Il trouve que c’est de la malchance.'),
    F('10 février 1999, 0 h 47', 'avalanche', ['acc:pourquoi', 'hint:reveils'], 'Dans le noir, un homme casse des vitres et chante, pour qu’on sache de quel côté venir. C’est une berceuse. Une jeune femme la lui a apprise le soir même. Il compte tout bas. Il va jusqu’à douze.'),
    F('21 h 40', 'plomb', ['frise:ilan:00:47', 'frise:ilan:01:12'], 'Trente ans plus tard. Une couverture, une thermos, un plomb sur la porte. « Au lever du jour, je vous raconterai votre mère. » Il a déjà choisi les mots.'),
    F('0 h 39', 'cirage', ['acc:quand', 'hint:cirage'], 'Septième paire. Honoré écrit la carte de l’homme qui porte sa médaille, avec la même application que les six autres : « Dormez bien. »'),
    F('0 h 41', 'veste', ['frise:clotilde:00:47', 'frise:zacharie:00:47'], 'Clotilde passe en dormant. Il lui pose sa veste sur les épaules. Dans le fourgon, il fera froid, mais il n’en a pas pour longtemps. Il a une rose à jeter.'),
    F('0 h 47', 'coup', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:arme', 'hint:lieu', 'hint:heure', 'hint:avant', 'frise:honore:00:47', 'frise:alban:00:47', 'frise:gildas:00:47', 'frise:hortense:00:47'], 'La porte est ouverte sur la nuit. « Demain, il faudra dire le nom. » Honoré pense à elle. Alban pense à lui. La berceuse s’arrête au milieu d’une phrase.'),
    F('0 h 57', 'main', ['acc:complice', 'hint:complice', 'frise:delphine:00:47', 'frise:alban:01:12', 'frise:honore:01:12'], 'Delphine arrive en courant. L’homme que tout le monde admire pleure, et il tient la main d’Honoré. Elle voit un accident. Elle voit quarante emplois. Elle ne regarde pas la vitrine.'),
    F('1 h 25', 'sapin', ['acc:mise', 'hint:traces', 'hint:feutre', 'frise:honore:01:40', 'frise:alban:01:40'], 'Vingt et un centimètres à l’aller, douze au retour. Sous le sapin, Alban croise les mains d’Honoré. Pour une fois, il a vraiment porté quelqu’un dans la neige.'),
    F('1 h 50', 'bonhomme', ['frise:delphine:01:40', 'frise:alban:01:58', 'frise:zacharie:01:58'], 'Devant le bar, deux enfants plantent une carotte. Plus loin, une lanterne passe de voiture en voiture. Elle compte : treize, quatorze, quinze, seize.'),
    F('1 h 57', 'recul', ['acc:mise', 'acc:complice', 'hint:recul', 'frise:delphine:01:58', 'frise:gildas:01:58', 'frise:honore:01:58'], 'Vingt-six mètres, au pas, sans un bruit. La voiture vide vient se placer devant les traces. Dans la voiture vide, quelqu’un ouvre les yeux.'),
    F('2 h 20', 'verveine', ['acc:quand'], 'La verveine est servie depuis vingt minutes. En quarante ans, Honoré n’a jamais été en retard. Zacharie prend la lampe.'),
    F('7 h', 'fin', ['chrono', 'acc:qui'], 'Onze voyageurs se lèvent sans bruit et réveillent les autres, un par un, en chuchotant leur prénom. Il en restait un, près de la fenêtre. « Ilan. C’est l’heure. »')
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — les bottes du fourgon', item: 'bottes', delay: 12, cost: 10, power: 'morgue',
    intro: 'Votre mallette ne contient qu’une seule cartouche. Elle peut comparer ce qu’on a trouvé dans les bottes à **une seule personne** : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez le fourgon à la lampe.',
    candidates: [
      { id: 'alban', name: 'Alban Montclar', sub: 'Président de fondation (salive prélevée à 4 h 10)', match: true, sets: ['adn_alban'], result: '**Correspondance.** C’est Alban Montclar qui a porté ces bottes, cette nuit, par-dessus ses chaussettes.' },
      { id: 'delphine', name: 'Delphine Lachenal', sub: 'Cheffe de bord (salive prélevée à 4 h 15)', result: `${no} Delphine Lachenal n’a jamais mis ces bottes. Elle fait du 38.` },
      { id: 'gildas', name: 'Gildas Oriol', sub: 'Conducteur (salive prélevée à 4 h 20)', result: `${no} Gildas Oriol porte les siennes. Il les a même aux pieds.` },
      { id: 'zacharie', name: 'Zacharie Toussaint', sub: 'Barman (salive prélevée à 4 h 25)', result: no },
      { id: 'ilan', name: 'Ilan Meskine', sub: 'Passager sans billet (salive prélevée à 4 h 30)', result: `${no} Ilan Meskine n’a pas porté ces bottes. Il fait du 41, comme il l’avait dit.` },
      { id: 'honore', name: 'Honoré Arvieux', sub: 'La victime', result: `${no} Honoré ne portait que des chaussons.` }
    ] }
];

// 2. Réalité augmentée : le train tel qu'il était à 1 h 40, avant le recul. Le sol ne bouge pas, les voitures si (600 px = 1 voiture).
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 500 et 2500, y = 375 et 625.
export const ar = [
  { id: 'train', act: 2, title: 'Réalité augmentée — le train, à 1 h 40', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par Robin Lambert — samedi 10 février, 1:40', atShort: 'À 1 h 40',
    intro: 'Vous êtes dans la neige, face au train. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de 1 h 40 se superpose à ce que vous voyez. Regardez les numéros des voitures.',
    now: { ill: 'nt_ar', params: { t: 'now' } }, then: { ill: 'nt_ar', params: { t: 'then' } },
    hot: [
      { id: 'bonhomme', x: 620, y: 560, r: 80, key: true, label: 'Le bonhomme de neige', text: 'À 1 h 40, il n’a pas encore de tête. Derrière lui, on voit la lampe verte du **bar**. Baissez le curseur : maintenant, derrière lui, c’est la voiture **12**. Il a pourtant bien les pieds dans la neige.', sets: ['ar_bonhomme'] },
      { id: 'enfants', x: 900, y: 600, r: 70, label: 'Deux enfants', text: 'Léonie et Basile poussent une boule plus grosse qu’eux. À cette heure-là, ce sont les deux seules personnes du train qui passent une très bonne nuit.' },
      { id: 'cabine7', x: 1330, y: 420, r: 80, key: true, label: 'Une fenêtre allumée, voiture 14', text: 'Six cabines sont éteintes. La septième, la **7**, est allumée. M. Montclar a pourtant déclaré que le bruit l’avait réveillé à 1 h 45.', sets: ['ar_cabine7'] },
      { id: 'lanterne', x: 1800, y: 540, r: 80, key: true, label: 'Une lanterne', text: 'La **cheffe de bord** longe le train, une lanterne à la main, un doigt tendu vers les voitures. Ses lèvres bougent. On dirait qu’elle compte.', sets: ['ar_lanterne'] },
      { id: 'traces', x: 2230, y: 580, r: 80, key: true, label: 'Le départ des traces', text: 'La neige n’a pas bougé, les traces non plus. Mais la voiture qui est devant n’est pas la même qu’aujourd’hui. **Lisez son numéro.**', sets: ['ar_traces'] },
      { id: 'corps', x: 2430, y: 605, r: 70, key: true, label: 'Au pied du sapin', text: 'Une forme sombre, que personne n’a remarquée. **À 1 h 40, il était déjà là.** Robin Lambert s’en est aperçu à 3 h 30, en triant ses photos. Il vous a apporté le téléphone sans dire un mot.', sets: ['ar_corps'] }
    ] }
];

// 3. Plan du train en 3D : voitures, clés, témoins ; qui pouvait passer où sans être vu.
export const plan3d = [
  { id: 'nocturne', act: 2, title: 'Le Nocturne en 3D', w: 600, h: 400,
    intro: 'Faites tourner le train. En rouge, le bar : il y avait toujours quelqu’un pour vous voir passer. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'toujours quelqu’un pour vous voir', avoid: 'sans passer devant un témoin', avoidShort: 'sans témoin', unseen: 'sans être vu de personne', hub: 'Tourner le train : voitures, portes, clés et témoins' },
    floors: [{ id: 'dehors', name: 'Dehors' }, { id: 'arriere', name: 'Voitures 14 à 16' }, { id: 'avant', name: 'Locomotive et voitures 11 à 13' }],
    rooms: [
      { id: 'loco', floor: 'avant', name: 'Locomotive', short: 'Loco', x: 20, y: 150, w: 90, h: 100 },
      { id: 'v11', floor: 'avant', name: 'Voiture 11 — infirmerie', short: 'Voiture 11', x: 120, y: 150, w: 130, h: 100 },
      { id: 'v12', floor: 'avant', name: 'Voiture 12 — couchettes', short: 'Voiture 12', x: 260, y: 150, w: 190, h: 50, blind: true },
      { id: 'service', floor: 'avant', name: 'Compartiment de service', short: 'Service', x: 320, y: 205, w: 130, h: 45 },
      { id: 'bar', floor: 'avant', name: 'Voiture 13 — bar', short: 'Bar', x: 460, y: 150, w: 120, h: 100, cam: true },
      { id: 'v14', floor: 'arriere', name: 'Couloir des cabines', short: 'Couloir 14', x: 20, y: 150, w: 230, h: 40, blind: true },
      { id: 'cab2', floor: 'arriere', name: 'Cabine 2', short: '2', x: 20, y: 195, w: 50, h: 55 },
      { id: 'cab5', floor: 'arriere', name: 'Cabine 5', short: '5', x: 75, y: 195, w: 50, h: 55 },
      { id: 'cab7', floor: 'arriere', name: 'Cabine 7', short: '7', x: 130, y: 195, w: 50, h: 55 },
      { id: 'bureau', floor: 'arriere', name: 'Bureau du veilleur', short: 'Bureau', x: 185, y: 195, w: 65, h: 55 },
      { id: 'v15', floor: 'arriere', name: 'Couloir de la voiture 15', short: 'Couloir 15', x: 260, y: 150, w: 150, h: 40, blind: true },
      { id: 'comp4', floor: 'arriere', name: 'Voiture 15 — compartiment 4', short: 'Comp. 4', x: 260, y: 195, w: 90, h: 55 },
      { id: 'fourgon', floor: 'arriere', name: 'Voiture 16 — fourgon', short: 'Fourgon', x: 420, y: 150, w: 160, h: 100 },
      { id: 'voie', floor: 'dehors', name: 'Le long de la voie', short: 'Le long de la voie', x: 20, y: 130, w: 560, h: 60, blind: true },
      { id: 'sapin', floor: 'dehors', name: 'Grand sapin', short: 'Grand sapin', x: 420, y: 220, w: 130, h: 110, blind: true }
    ],
    doors: [
      { id: 'd_loco', floor: 'avant', a: 'loco', b: 'voie', x: 65, y: 145, who: ['gildas'], label: 'Porte de la locomotive', note: 'train arrêté seulement' },
      { id: 'd_1112', floor: 'avant', a: 'v11', b: 'v12', x: 255, y: 175, who: 'all', label: 'Passage entre la 11 et la 12' },
      { id: 'd_serv', floor: 'avant', a: 'service', b: 'v12', x: 385, y: 202, who: ['delphine'], label: 'Porte du compartiment de service' },
      { id: 'd_1213', floor: 'avant', a: 'v12', b: 'bar', x: 455, y: 175, who: 'all', label: 'Passage entre la 12 et la 13' },
      { id: 'd_barx', floor: 'avant', a: 'bar', b: 'voie', x: 520, y: 145, who: 'all', label: 'Porte du bar, côté voie', note: 'train arrêté seulement' },
      { id: 'd_1314', floor: 'arriere', a: 'bar', b: 'v14', x: 14, y: 170, who: 'all', label: 'Passage entre la 13 et la 14' },
      { id: 'd_c2', floor: 'arriere', a: 'cab2', b: 'v14', x: 45, y: 192, who: 'all', label: 'Porte de la cabine 2' },
      { id: 'd_c5', floor: 'arriere', a: 'cab5', b: 'v14', x: 100, y: 192, who: 'all', label: 'Porte de la cabine 5' },
      { id: 'd_c7', floor: 'arriere', a: 'cab7', b: 'v14', x: 155, y: 192, who: 'all', label: 'Porte de la cabine 7' },
      { id: 'd_bur', floor: 'arriere', a: 'bureau', b: 'v14', x: 217, y: 192, who: 'all', label: 'Porte du bureau du veilleur' },
      { id: 'd_1415', floor: 'arriere', a: 'v14', b: 'v15', x: 255, y: 170, who: ['alban', 'delphine', 'gildas'], label: 'Porte 14/15 (clé)', note: 'elle se verrouille toute seule' },
      { id: 'd_c4', floor: 'arriere', a: 'comp4', b: 'v15', x: 305, y: 192, who: [], label: 'Compartiment 4 (plomb n° 4471)' },
      { id: 'd_15x', floor: 'arriere', a: 'v15', b: 'voie', x: 335, y: 145, who: [], label: 'Porte de la voiture 15, côté voie', note: 'cousue par le gel' },
      { id: 'd_1516', floor: 'arriere', a: 'v15', b: 'fourgon', x: 415, y: 170, who: ['alban', 'delphine', 'gildas'], label: 'Porte du fourgon (clé)' },
      { id: 'd_16x', floor: 'arriere', a: 'fourgon', b: 'voie', x: 500, y: 145, who: ['alban', 'delphine', 'gildas'], label: 'Grande porte de côté du fourgon' },
      { id: 'd_sap', floor: 'dehors', a: 'voie', b: 'sapin', x: 485, y: 205, who: 'all', label: 'La neige, jusqu’aux genoux' }
    ],
    cams: [{ floor: 'avant', x: 520, y: 240, cone: 'M520,240 L466,156 L574,156 Z' }],
    people: [
      { id: 'alban', name: 'Alban Montclar' }, { id: 'delphine', name: 'Delphine Lachenal' }, { id: 'gildas', name: 'Gildas Oriol' }, { id: 'zacharie', name: 'Zacharie Toussaint' }, { id: 'ilan', name: 'Ilan Meskine' }
    ],
    finds: [
      { id: 'f_alban', who: 'alban', from: 'cab7', to: 'fourgon', avoid: true, sets: ['plan_alban'], label: 'De sa cabine, Alban rejoint le fourgon sans croiser personne', text: 'Trois minutes (A04), deux portes, sa propre clé (A06). Le bar est de l’autre côté.' },
      { id: 'f_corps', who: 'alban', from: 'fourgon', to: 'sapin', avoid: true, sets: ['plan_corps'], label: 'Du fourgon au grand sapin, personne ne regarde', text: 'La grande porte de côté donne droit sur la neige : 6 minutes en portant quelqu’un (A04). À cette heure-là, tout le monde est aux fenêtres du bar, à admirer un bonhomme de neige.' },
      { id: 'f_delphine', who: 'delphine', from: 'service', to: 'fourgon', avoid: true, none: true, sets: ['plan_delphine'], label: 'Delphine ne peut pas aller au fourgon sans passer devant le comptoir', text: 'Il n’y a qu’un seul chemin, et il traverse le bar. Si elle y est allée, le barman l’a vue.' },
      { id: 'f_zacharie', who: 'zacharie', from: 'bar', to: 'fourgon', avoid: false, none: true, sets: ['plan_zacharie'], label: 'Zacharie Toussaint ne peut pas entrer dans le fourgon', text: 'La porte 14/15 est fermée, et il n’a que la clé du bar (A06).' },
      { id: 'f_ilan', who: 'ilan', from: 'comp4', to: 'voie', avoid: false, none: true, sets: ['plan_ilan'], label: 'Ilan Meskine ne peut pas sortir de la voiture 15', text: 'Un plomb sur la porte, des vis à la fenêtre (B04). Il a passé la nuit dans l’endroit le mieux gardé du train.' }
    ] }
];

// 4. Appel de la capitaine : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la capitaine', from: 'belmas', fromName: 'Capitaine Mireille Belmas', num: '03 53 48 98 00',
    intro: [L('belmas', 'Belmas. On est arrêtés, il y a une biche. J’ai trois questions et à peu près trois minutes. Ce que vous me dites, je le fais.')],
    outro: [L('belmas', 'Bien. Je m’en occupe. Elle s’en va. … Non. Elle revient, avec une amie.')],
    questions: [
      { q: 'D’abord l’heure. La cheffe de bord a écrit : « dehors, entre 1 h 12 et 2 h 20 ». J’écris quoi ?',
        opts: [
          { t: '0 h 47, et à bord : sa casquette est tombée au PK 214, quand le train roulait encore.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('belmas', 'Donc, pas de promenade dans la neige. Je déchire ce rapport. Il était très bien présenté, c’est dommage.')], fx: '+3 pts' },
          { t: 'Entre 1 h 12 et 2 h 20, comme dans le rapport.', min: 15, reply: [L('belmas', 'Vous êtes sûrs ? Alors je fais revérifier tous les alibis de 2 h. Vous perdez un quart d’heure.')], fx: 'tous les alibis sont revérifiés' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('belmas', 'Un train passe toujours quelque part à une heure précise. C’est même à ça qu’on le reconnaît.')] }
        ] },
      { q: 'Le garçon de la voiture 15. À 7 h, je le fais descendre entre deux gendarmes, ou je le libère ?',
        opts: [
          { t: 'Envoyez-le en bas : les traces partent de chez lui.', pts: 8, reply: [L('belmas', 'Des traces qui partent d’une porte fermée par un plomb ? J’attends votre rapport final, mais c’est noté.')] },
          { t: 'Libérez-le : il était enfermé derrière un plomb intact, de 21 h 40 à 2 h 35.', ok: true, gain: 3, sets: ['ilan_libre'], reply: [L('belmas', 'D’accord. Qu’on lui rende son sac, et qu’on lui donne quelque chose de chaud. Et vous, rappelez-le. Les gens qu’on n’accuse plus retrouvent la mémoire.')], fx: 'Ilan Meskine devient joignable' },
          { t: 'Gardez-le jusqu’à 7 h, par prudence.', pts: 2, reply: [L('belmas', 'Comme vous voudrez. Il ne dira plus rien. Il doit avoir l’habitude.')] }
        ] },
      { q: 'Dernière chose. À cette heure-ci, je peux réveiller une archiviste, une seule fois. Je lui fais ouvrir quel carton ?',
        opts: [
          { t: 'Celui de M. Oriol : il a été signalé pour excès de vitesse.', min: 10, reply: [L('belmas', 'Une amende de janvier. Elle va adorer. Il faudra refaire une demande : dix minutes de perdues.')] },
          { t: 'Celui de Mme Aubanel : elle ne sait plus ce qu’elle a fait cette nuit.', min: 10, reply: [L('belmas', 'Moi non plus, je ne sais pas toujours. Il faudra refaire une demande : dix minutes de perdues.')] },
          { t: 'Celui de 1999 : même train, même nuit, même heure, même kilomètre. Ça fait beaucoup de fois « même ».', ok: true, gain: 3, min: -10, sets: ['dossier_1999'], reply: [L('belmas', 'L’année du héros. Mon fils a son poster. … Bien. J’appelle aussi la banque de la fondation. Je vous rends dix minutes.')], fx: '+10 min' }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['service', 'Compartiment de service'], ['bar', 'Bar'], ['cabines', 'Cabines'], ['v15', 'Voiture 15'], ['fourgon', 'Fourgon'], ['sapin', 'Grand sapin']];
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 0 h 40 – 1 h 42', scale: 2, start: '00:40', end: '01:42',
    intro: 'Le héros, la cheffe de bord et le barman. Les trajets prennent le temps du plan (A04) : 3 minutes des cabines au fourgon, 6 du fourgon au grand sapin en portant quelqu’un, 3 au retour.',
    cast: [{ id: 'alban', name: 'Alban Montclar' }, { id: 'delphine', name: 'Delphine Lachenal' }, { id: 'zacharie', name: 'Zacharie Toussaint' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { alban: 'cabines', delphine: 'service', zacharie: 'bar' },
    tests: [
      { id: 't_alban', c: 'alban', goal: true, sets: ['walk_alban'], title: 'Alban Montclar peut-il être au fourgon à 0 h 47, au grand sapin à 1 h 31 et aux cabines à 1 h 40 ?',
        need: [{ at: '00:47', place: 'fourgon' }, { at: '01:31', place: 'sapin' }, { at: '01:40', place: 'cabines' }],
        okText: 'Possible, et il lui reste cinq minutes pour ouvrir un œil, bâiller, et demander ce qui se passe.', koText: 'Pas réalisé dans cette scène : soyez au fourgon avant 0 h 47, quittez-le avant 1 h 25, puis quittez le sapin entre 1 h 31 et 1 h 34.' },
      { id: 't_delphine', c: 'delphine', goal: true, sets: ['walk_delphine'], title: 'Delphine Lachenal peut-elle être à la radio à 0 h 49, au fourgon à 1 h et de retour au service à 1 h 12 ?',
        need: [{ at: '00:49', place: 'service' }, { at: '01:00', place: 'fourgon' }, { at: '01:12', place: 'service' }],
        okText: 'Possible, en courant. Elle passe deux fois devant le comptoir, et le barman l’a forcément vue.', koText: 'Pas réalisé dans cette scène : quittez le service entre 0 h 49 et 0 h 53, et le fourgon entre 1 h et 1 h 05.' },
      { id: 't_zacharie', c: 'zacharie', goal: false, title: 'Zacharie Toussaint peut-il être au bar à 0 h 46 et frapper dans le fourgon à 0 h 47 ?',
        need: [{ at: '00:46', place: 'bar' }, { at: '00:47', place: 'fourgon' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 5 minutes, et une clé qu’il n’a pas. À cette heure-là, il fait chauffer du lait. Zacharie Toussaint est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'alban', act: 3, suspect: 'alban', title: 'Interrogatoire filmé : Alban Montclar', bonus: 5, missPts: 2, missMin: 3,
    intro: 'La voiture-bar, une caméra, une chaise. Alban Montclar arrange son écharpe et vérifie de quel côté est la lumière. Il raconte sa nuit, d’une voix chaude. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['alban_aveu', 'alban_souliers', 'alban_dehors', 'alban_1999'],
    deck: [['A09', 'Les souliers de la nuit'], ['adn_alban', 'Résultat du test ADN'], ['C05', 'Fouille de la cabine 7'], ['C01', 'Le procès-verbal de 1999'], ['C06', 'Analyses du fourgon'], ['C04', 'Une vieille feuille de route'], ['A08', 'Le règlement, au crayon'], ['C02', 'La Dépêche des neiges, 1999'],
      ['A07', 'La radio du régulateur'], ['B03', 'Les sonnettes des cabines'], ['B13', 'La pédale de Josiane'], ['C11', 'La caisse du bar'], ['C12', 'La montre de Clotilde Aubanel']],
    early: [L('alban', 'Laissez-moi finir. Vous verrez, le meilleur est à la fin.')],
    late: [L('sys', 'Trop tard : il a déjà souri à la caméra, et repris. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Je me couche tôt. C’est le marathon qui veut ça. J’avais posé mes souliers bordeaux devant ma porte, comme tout le monde.', lie: 'À zéro heure quinze, le veilleur me les a rapportés. J’ai dit merci, et j’ai dormi.', proof: ['A09', 'C05', 'A08'],
        bad: [L('alban', 'C’est passionnant. Mais je vous parlais de mes souliers.')] },
      { pre: 4, window: 9, pre_t: 'Le froid, je le connais trop bien. Depuis 1999, je ne sors plus sans deux écharpes.', lie: 'Cette nuit, je n’ai pas mis un pied dehors. Pas un seul.', proof: ['adn_alban', 'C06', 'C05'],
        bad: [L('alban', 'Je ne vois pas bien le rapport avec mes pieds.')] },
      { pre: 4, window: 9, pre_t: 'Et puis cette montagne m’a assez pris. Le noir, le verre, les cris. Je les revois tous.', lie: 'J’étais dans la voiture 15, en tête du train. J’en ai sorti onze, de mes mains.', proof: ['C01', 'C04', 'C02'],
        bad: [L('alban', 'Vous n’aimez pas les belles histoires ?')] }
    ],
    confession: [
      L('alban', '… J’étais descendu téléphoner à ma mère, pour lui dire que tout allait bien. Deux minutes. Quand je me suis retourné, il n’y avait plus de train. Je suis remonté avec les secours. Il y avait un petit marteau dans la neige. Je l’ai ramassé pour le rendre.'),
      L('alban', 'Un flash est parti. Quelqu’un a crié : « C’est lui ! » On m’a mis une couverture sur les épaules. J’allais dire non. Je vous jure que j’allais dire non. Mais personne ne m’avait jamais regardé comme ça.'),
      L('alban', 'Il a ouvert la grande porte, il s’est penché avec sa rose, et il a dit : « Demain, il faudra dire le nom. » Gentiment. Comme on demande du sel. Trente ans que j’attendais cette phrase. Il me tournait le dos, il chantonnait. J’ai pris ce qui était là.'),
      L('alban', 'Le nom de la petite. Il parlait d’elle. … Trois cent quatre fois, j’ai raconté comment on porte quelqu’un dans la neige. Cette nuit, je l’ai fait pour de vrai. Ce n’est pas du tout comme je disais.')
    ] }
];
