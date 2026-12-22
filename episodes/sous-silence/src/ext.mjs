// Sous silence — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// fouille minutée), labo, examen du corps en vidéo, journal télévisé du bord, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la major,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  gauthier: { pitch: 0.92, rate: 0.98 }, regis: { pitch: 0.7, rate: 0.88 }, elouan: { pitch: 1.08, rate: 1.06 }, salome: { pitch: 1.08, rate: 0.98 },
  marius: { pitch: 0.82, rate: 1.05 }, lorna: { pitch: 1.15, rate: 0.95 }, viviane: { pitch: 1, rate: 0.93 },
  calvez: { name: 'Major Rozenn Calvez', pitch: 1.05, rate: 1.04 }, fontanel: { name: 'Dr Émile Fontanel', pitch: 0.85, rate: 0.95 },
  kerleau: { name: 'Yvon Kerleau', pitch: 0.75, rate: 0.9 }, labo: { name: 'Laboratoire de l’infirmerie', pitch: 1, rate: 1.05 },
  madec: { name: 'Mme Jeanne Madec', pitch: 1.1, rate: 0.88 }, avocat: { name: 'Me Aliénor Dusapin', pitch: 1.05, rate: 1 },
  weber: { name: 'Jonas Weber (Télé-Mélusine)', pitch: 1.1, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'lancer les fouilles minutées (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez les plongeurs du bord. Vous seul pouvez lancer une fouille minutée. Hier soir, en sortant du caisson, vous avez croisé le commandant en second.',
      secret: 'À 23 h 15, Gauthier Vauquelin vous a proposé, avec un sourire, de porter vos bouteilles : **« N’allez pas au local du sas ce soir, il est en maintenance. »** Aucune maintenance n’était prévue. Vous venez de le vérifier.' },
    { id: 'scientifique', icon: '●', name: 'Secouriste', power: ['morgue'], powerText: 'entrer dans la chambre froide, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous êtes formé aux premiers secours. Vous seul entrez dans la chambre froide, tenez le téléphone pour le Dr Fontanel et pouvez lancer l’unique test ADN du bord.',
      secret: 'Le Dr Fontanel vous a dit au téléphone, sans l’écrire : **« Il a du café séché dans les cheveux. Et du sucre. Personne ne tombe dans une échelle avec une tasse à la main. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Confident', power: ['proximite'], powerText: 'recevoir les confidences de l’équipage.',
      brief: 'Tout le monde vous parle volontiers. Ce matin, vous avez apporté un bol de soupe à Elouan Rivoal.',
      secret: 'Elouan Rivoal vous a confié à voix basse : **« Avant la plongée, bien avant, j’ai entendu qu’on ouvrait la trappe sous le plancher, en dessous de moi. Et quelqu’un qui respirait fort. J’ai cru que je rêvais de mon frère. »**' },
    { id: 'archives', icon: '◆', name: 'Transmetteur', power: ['registres'], powerText: 'interroger les téléphones, le tableau de sécurité, les enregistreurs et la messagerie.',
      brief: 'Vous croisez les données : téléphones, portes, enregistreurs, messages. En 2024, vous étiez à la base de Roscarven, aux archives sonores.',
      secret: 'Vous savez une chose que personne d’autre ne sait ici : **en mars 2024, la bande classée « illisible » était parfaitement claire. Vous l’aviez écoutée une fois. Le lendemain, un officier de la Mélusine est venu la reprendre lui-même.**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Plongée à 18 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant la plongée, à 18 h, avec des événements (appel de la major, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 18 h, l’hélicoptère repart et le bateau replonge pour trente-quatre jours. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant la plongée',
  end: { short: 'Plongée commencée', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : l’hélicoptère était déjà reparti. La Mélusine a replongé pour trente-quatre jours, avec l’assassin à bord. Il sait ce que vous savez.' }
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
    { ep: 8, title: 'Épisode 8 — Cent jours de nuit' }
  ],
  bonus: [{ if: 'ep8:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du bateau ----------
export const map = {
  title: 'La Mélusine, en coupe', w: 1000, h: 680, ill: 'ss_carte',
  places: [
    { id: 'poste', name: 'Poste d’équipage avant', short: 'Équipage', icon: '⌂', x: 860, y: 273, sub: 'Elouan Rivoal', pieces: ['A10', 'C04'],
      desc: 'Des bannettes sur trois hauteurs, des rideaux tirés, des photos de famille. Un marin garde la porte. Elouan Rivoal attend au fond.' },
    { id: 'torpilles', name: 'Poste torpilles', short: 'Torpilles', icon: '⚑', x: 860, y: 405, sub: 'Réalité augmentée', pieces: ['A01', 'A03'],
      desc: 'L’échelle, l’établi, les vestiaires. Tout a été rangé depuis. Pointez votre téléphone pour revoir l’endroit tel qu’il était à 1 h 10 (écran « Réalité augmentée »).' },
    { id: 'carre', name: 'Chambre du commandant en second', short: 'Second', icon: '✉', x: 710, y: 273, sub: 'Gauthier Vauquelin', pieces: ['A11', 'C05', 'C07', 'C10', 'C11'],
      desc: 'Un lit tiré au cordeau, un bureau, une pile de messages à relire. Rien ne dépasse.' },
    { id: 'bureau', name: 'Bureau d’Yvon Kerleau', short: 'Kerleau', icon: '⌘', x: 590, y: 273, act: 2, sub: 'Papiers, coffre', lock: { item: 'cle', text: 'Le bureau d’Yvon Kerleau est fermé à clé. Le double est cousu dans la doublure de sa vareuse, en chambre froide.' }, pieces: ['B13', 'C01', 'C13'],
      desc: 'Un placard avec une chaise. Au mur, une photo de l’équipage de 2024. Un visage est entouré d’un trait de crayon très léger : Corentin Madec.' },
    { id: 'central', name: 'Central opérations', short: 'Central', icon: '◎', x: 465, y: 273, sub: 'Viviane Astier, Lorna Arnoux', pieces: ['A07', 'A08', 'B03', 'B04', 'B07', 'C06', 'C08'],
      desc: 'Lumière rouge, écrans verts, périscope au milieu. Le bateau pense ici. Tout ce qu’il sait est enregistré.' },
    { id: 'sas', name: 'Local du sas', short: 'Sas', icon: '▣', x: 320, y: 273, act: 2, sub: 'Dans le noir', pieces: ['A12', 'B02', 'B08', 'B09'],
      desc: 'Votre vestiaire de plongeurs. Une lourde porte ronde, un hublot, un râtelier de plombs. L’éclairage est en panne depuis jeudi soir. Prenez votre lampe.' },
    { id: 'cafeteria', name: 'Cafétéria et cuisine', short: 'Cuisine', icon: '♨', x: 700, y: 405, sub: 'Marius Le Floch', pieces: ['A06', 'A14', 'B05', 'B12'],
      desc: 'Ça sent le pain et le café. Quelqu’un a posé une tasse devant une chaise vide.',
      actions: [{ id: 'marius', label: 'Parler à Marius Le Floch', name: 'Marius Le Floch', kind: 'meet', when: { act: 1 }, sets: ['marius_cuisine'], feed: 'a parlé au cuisinier',
        lines: [L('marius', 'Yvon ? Il est passé me voir avant dix heures. Il avait mis sa belle vareuse. Je lui ai dit : « Tu vas au bal ? » Il a répondu : « Presque. J’ai rendez-vous avec quatre ans de retard. »')] }] },
    { id: 'infirmerie', name: 'Infirmerie', short: 'Infirmerie', icon: '✚', x: 545, y: 405, sub: 'Dr Benhamou', pieces: ['B06'],
      desc: 'Un lit étroit, une lampe, une armoire à pharmacie. Le microscope et la cartouche ADN sont ici.' },
    { id: 'elec', name: 'PC électrique', short: 'Électricité', icon: '⚡', x: 320, y: 405, act: 2, sub: 'Régis Falcoz', pieces: ['A13', 'C03', 'C12'],
      desc: 'Un mur de cadrans, une chaise usée, une échelle qui monte vers le local du sas. Au sol, une trappe jaune : « Batteries ».' },
    { id: 'caisson', name: 'Caisson de décompression', short: 'Caisson', icon: '◍', x: 160, y: 405, sub: 'Votre alibi', pieces: ['A05'],
      desc: 'Un gros tube blanc avec un hublot. Vous y avez passé 1 h 42, à jouer aux cartes, pendant qu’un homme mourait à vingt mètres de vous.' },
    { id: 'soute', name: 'Soute à batteries', short: 'Batteries', icon: '⚒', x: 380, y: 540, act: 2, sub: 'Fouille minutée', lock: { flag: 'z:trajet', text: 'Il faut une raison solide de fouiller : résolvez l’énigme « Sous les planchers » (acte II).' }, pieces: ['B11'],
      desc: 'Un tunnel de soixante centimètres de haut, bordé de bacs d’acide. Un petit chariot attend sur ses rails.' },
    { id: 'froide', name: 'Chambre froide', short: 'Froid', icon: '✚', x: 545, y: 540, sub: 'Réservé au Secouriste', lock: { role: 'morgue', text: 'Accès réservé au Secouriste.' }, pieces: ['A02', 'B01'],
      desc: 'Entre les caisses de légumes, un brancard et un drap blanc. Marius Le Floch a retiré toutes les provisions. Il n’a pas voulu dire pourquoi.' },
    { id: 'buanderie', name: 'Buanderie et déchets', short: 'Buanderie', icon: '≈', x: 710, y: 540, sub: 'Rondes, linge, sacs', pieces: ['A09', 'C09'],
      desc: 'Deux machines à laver, une presse à déchets, des sacs numérotés. La borne de ronde n° 2 est vissée près de la porte.' },
    { id: 'terre', name: 'À terre (par l’antenne)', short: 'À terre', icon: '★', x: 880, y: 80, sub: 'Gendarmerie, famille, archives', pieces: ['B10', 'C02'],
      desc: 'Tout ce qui est loin : la gendarmerie, les archives de Roscarven, une mère qui attend un message. Un fil invisible, jusqu’à 18 h.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, fouille minutée ----------
export const scenes = [
  { id: 'elec', act: 2, place: 'elec', title: 'Le PC électrique', ill: 'ss_elec', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'voyant', x: 640, y: 210, r: 22, zoom: 3, label: 'Le voyant du téléphone', text: 'Une petite lampe rouge, au-dessus du combiné. Elle éclaire tout le mur. Quand le central appelle, on ne peut pas la manquer. Sauf si l’on n’est pas là.', sets: ['voyant_rouge'] },
      { id: 'fil', x: 640, y: 320, r: 26, zoom: 2, label: 'Le téléphone 20 24', text: 'Un vieux combiné au bout d’un fil de cinquante centimètres. Pour parler ici, il faut être ici.', sets: ['poste_fixe'] },
      { id: 'echelle', x: 860, y: 240, r: 40, zoom: 2, label: 'L’échelle du local du sas', text: 'Sept barreaux et une trappe au plafond. Sur le troisième barreau, un fil de laine bleu marine, de la couleur d’une vareuse.', sets: ['echelle_laine'] },
      { id: 'feuille', x: 330, y: 440, r: 30, zoom: 3, label: 'La feuille des tensions', text: 'Toutes les mesures sont écrites au crayon. Celle de 22 h 30 est à l’encre, d’une main qui tremble.', sets: ['feuille_encre'] },
      { id: 'trappe', x: 170, y: 560, r: 44, zoom: 2, label: 'La trappe jaune des batteries', text: 'Fermée à clé. Une odeur piquante passe par les joints. Il y a de la peinture fraîchement rayée sur le bord.' }
    ] },
  { id: 'sas', act: 2, place: 'sas', dark: true, beam: 15, title: 'Le local du sas, dans le noir', ill: 'ss_sas', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'gobelet', x: 250, y: 560, r: 20, label: 'Un gobelet derrière le râtelier', text: 'Il a roulé là quand le nez du bateau montait. Au fond, une croûte brune et brillante : du **sucre**. Sur le bord, la marque d’une lèvre. Placé sous scellé « gobelet ».', item: 'mug' },
      { id: 'plomb', x: 330, y: 400, r: 20, label: 'Le plomb à l’envers', text: 'Le numéro 11. Vous rangez toujours les chiffres vers le haut. Dans l’angle, une **trace sombre**. Placé sous scellé « plomb ».', item: 'plomb' },
      { id: 'vis', x: 560, y: 180, r: 20, label: 'Quatre trous de vis', text: 'Aux coins de la trace claire, les filets sont encore brillants. Le panneau a été enlevé **tout récemment**, avec un tournevis, pas arraché.', sets: ['vis_fraiches'] },
      { id: 'sucre', x: 470, y: 590, r: 18, label: 'Des sachets de sucre', text: 'Deux sachets, pliés en quatre, très soigneusement. Les deux bords sont parfaitement alignés.', sets: ['sachets_plies'] },
      { id: 'rayures', x: 790, y: 300, r: 22, label: 'Des marques à l’intérieur du hublot', text: 'On les voit seulement de biais. Trois petits éclats dans la peinture, puis trois autres. Quelqu’un a frappé, un jour, **de l’autre côté**.', sets: ['coups_sas'] }
    ] },
  { id: 'soute', act: 2, place: 'soute', title: 'Fouille minutée — la soute à batteries', ill: 'ss_soute', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Les batteries doivent être rechargées avant la plongée, et la charge dégage un gaz dangereux. Le central vous laisse cinq minutes. Fouillez maintenant.', closed: 'La charge a commencé : la soute est fermée. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'chariot', x: 430, y: 430, r: 36, zoom: 2, label: 'Le chariot de visite', text: 'Une planche sur quatre roulettes. Au bout, là où l’on pose la tête, une **tache brune**, essuyée trop vite.', sets: ['chariot_tache'] },
      { id: 'tournevis', x: 700, y: 545, r: 20, zoom: 3, label: 'Un tournevis sous les rails', text: 'Dans la fente, des écailles de **peinture blanche**, comme celle du panneau du sas. Le manche est gravé « R. F. ».', sets: ['tournevis_blanc'] },
      { id: 'acide', x: 200, y: 330, r: 30, zoom: 2, label: 'Un bac qui goutte', text: 'De l’acide perle au bord du bac et tombe sur la planche. Chaque goutte laisse un petit trou rond.', sets: ['acide_gouttes'] },
      { id: 'trappe', x: 880, y: 250, r: 34, zoom: 2, label: 'La trappe avant', text: 'Elle donne juste sous l’échelle du poste torpilles. Elle s’ouvre de l’intérieur, sans bruit : **les gonds viennent d’être graissés**.', sets: ['trappe_graisse'] },
      { id: 'photo', x: 560, y: 170, r: 20, zoom: 2, label: 'Une photo scotchée', text: 'Trois hommes en uniforme rient sur un quai, en 2019 : Falcoz, Kerleau et Vauquelin. Le ruban adhésif, lui, est neuf.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'vareuse', act: 1, name: 'Vareuse d’Yvon Kerleau', desc: 'Veste de laine bleu marine, relevée en réalité augmentée au poste torpilles. Le dos est piqué de petits trous.' },
  { id: 'trousseau', act: 1, name: 'Trousseau de clés d’Yvon Kerleau', desc: 'Neuf clés et une clé de ronde, relevées sur la patère du vestiaire d’Elouan Rivoal.' },
  { id: 'cle', act: 1, name: 'Double de la clé du bureau d’Yvon Kerleau', desc: 'Petite clé plate, cousue dans la doublure de sa vareuse.' },
  { id: 'mug', act: 2, name: 'Gobelet trouvé au local du sas', desc: 'Gobelet de métal, avec une croûte de sucre au fond et une marque de lèvre sur le bord.' },
  { id: 'plomb', act: 2, name: 'Plomb de plongée n° 11', desc: 'Bloc de plomb de 9 × 6 cm et de 1,8 kg, rangé à l’envers dans votre râtelier.' }
];

export const lab = [
  { item: 'vareuse', act: 1, delay: 7, title: 'Vareuse', sets: ['vareuse_acide'], result: 'Les trous du dos sont des brûlures d’**acide de batterie**. Il n’y en a pas au poste torpilles. Sur la manche, du café, **sans sucre**.' },
  { item: 'trousseau', act: 1, delay: 5, title: 'Trousseau de clés', sets: ['cles_essuyees'], result: 'Aucune empreinte, **pas même celles d’Yvon Kerleau** : on a tout essuyé. Coincé dans l’anneau, un **fil doré**, celui des galons d’officier. Elouan Rivoal n’en porte pas.' },
  { item: 'mug', act: 2, delay: 5, title: 'Gobelet', sets: ['gobelet_sucre'], result: 'Du café **très sucré** : deux sucres. Yvon Kerleau n’en prenait jamais. Il y a de la salive sur le bord, assez pour l’unique **test ADN** du bord.' },
  { item: 'plomb', act: 2, delay: 8, title: 'Plomb n° 11', sets: ['plomb_sang'], result: 'La trace est du **sang humain**, du groupe d’Yvon Kerleau : c’est l’arme. Il a été essuyé avec un tissu blanc, dont il reste trois fibres de coton.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Yvon Kerleau', docName: 'Dr Émile Fontanel, institut médico-légal', from: 'À terre ; vous tenez le téléphone dans la chambre froide', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'ss_body', w: 1000, h: 640,
    intro: [L('fontanel', 'Bonjour. L’antenne ne tiendra pas éternellement. Vous serez mes mains. J’ai le temps pour quatre examens : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'L’arrière de la tête', key: true, sets: ['plaie_rectangle'], lines: [L('fontanel', 'Un seul coup. L’empreinte est nette : un rectangle, avec des coins arrondis. Un barreau d’échelle est rond. Une marche est longue. Ceci n’est ni l’un, ni l’autre.')] },
      { id: 'dos', x: 540, y: 390, label: 'Le dos de la vareuse', key: true, sets: ['trous_dos'], lines: [L('fontanel', 'Approchez… Des petits trous ronds, une dizaine, tous dans le dos. On dirait qu’il a été couché sur quelque chose de corrosif. Pas au pied d’une échelle.')] },
      { id: 'doublure', x: 420, y: 310, label: 'La doublure de la vareuse', key: true, item: 'cle', lines: [L('fontanel', 'Il y a une bosse, là. Coupez le fil. Une clé, avec une étiquette : « Bureau, double ». Un homme qui coud une clé dans sa veste a peur qu’on lui prenne l’autre.')] },
      { id: 'manche', x: 640, y: 300, label: 'La manche droite', key: true, sets: ['manche_cafe'], lines: [L('fontanel', 'Du café, jusqu’au coude. Il tenait une tasse, ou il était tout près. Et vous n’avez pas trouvé de tasse au poste torpilles, n’est-ce pas ?')] },
      { id: 'genou', x: 760, y: 330, label: 'Le genou droit', lines: [L('fontanel', 'Une belle prothèse, mais raide. Cet homme mettait une minute entière pour descendre une échelle. Je ne le vois pas y courir pendant une plongée.')] },
      { id: 'mains', x: 700, y: 390, label: 'Les mains', lines: [L('fontanel', 'Aucune trace de lutte. Aucune. Il tournait le dos à quelqu’un en qui il avait confiance.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'calvez', num: '03 53 48 71 00', name: 'Major Rozenn Calvez',
    scripts: [
      { when: { act: 3 }, lines: [L('calvez', 'Les archives de 2024 sont dans vos dossiers. Je vous préviens : la bande est dure à entendre. Vauquelin accepte un dernier entretien, filmé. Interrompez-le quand il ment, pas avant. Et rejouez la soirée avec vos téléphones : je veux que chaque minute tienne.')] },
      { when: { act: 2 }, lines: [L('calvez', 'Vingt-deux heures dix. Trente-sept minutes avant la plongée ! Alors ce panneau vient d’où ? Mesurez-le, et cherchez un trou de la même taille sur un mur. Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('calvez', 'Un matelot en colère, une échelle, une plongée. C’est propre, c’est simple, et je n’aime pas ça. Regardez les vis par terre. Regardez la ronde. Et trouvez-moi d’où sort ce panneau plein de café.')] }
    ] },
  { id: 'fontanel', num: '03 53 48 71 15', name: 'Dr Émile Fontanel (médecine légale)',
    scripts: [{ lines: [L('fontanel', 'Fontanel. Envoyez vos scellés au laboratoire de l’infirmerie depuis l’écran « Scellés et labo » : je guide les analyses à distance, et on vous rappelle dès que le résultat tombe. Pour l’ADN, il n’y a qu’une seule cartouche, et c’est le Secouriste qui la lance.')] }] },
  { id: 'madec', num: '03 53 48 71 62', name: 'Mme Jeanne Madec',
    scripts: [
      { when: { act: 3 }, lines: [L('madec', 'Vous avez trouvé quelque chose. Je l’entends à votre voix. Dites-moi seulement s’il était seul. … Il a frappé à la porte ? Alors il savait qu’on était là, de l’autre côté. Merci.')] },
      { lines: [L('madec', 'Jeanne Madec. Mon grand est mort sur ce bateau. Mon petit est enfermé dessus. Elouan n’a jamais poussé personne. Il demande pardon aux portes quand il se cogne.')] }
    ] },
  { id: 'elouan', num: '20 17', name: 'Elouan Rivoal',
    scripts: [
      { when: { flag: 'elouan_libre' }, sets: ['elouan_second'], lines: [L('elouan', 'Je suis sorti. Merci. Il y a une chose que je n’ai pas dite. Cette nuit, le second est allé droit à mon vestiaire. Il n’a pas cherché. Il y en a quarante, tous pareils, sans nom dessus.')] },
      { lines: [L('sys', 'Le poste d’Elouan Rivoal est débranché : il est enfermé. Seule la major peut demander qu’on le libère.')] }
    ] },
  { id: 'astier', num: '20 10', name: 'Viviane Astier',
    scripts: [{ lines: [L('viviane', 'Astier. Le bateau est à vous. Ouvrez toutes les portes. Si j’ai enfermé un innocent, je veux le savoir avant de plonger avec lui.')] }] },
  { id: 'benhamou', num: '20 16', name: 'Dr Salomé Benhamou',
    scripts: [
      { when: { flag: 'z:heure' }, lines: [L('salome', '22 h 10… À ce moment-là, je vous regardais tricher aux cartes par le hublot. Et j’ai écrit 22 h 47 sur un papier officiel. Je vais refaire ce certificat.')] },
      { lines: [L('salome', 'Infirmerie. J’ai écrit ce que tout le monde croyait. Si vous trouvez mieux, je signerai.')] }
    ] },
  { id: 'lefloch', num: '20 18', name: 'Marius Le Floch', scripts: [{ lines: [L('marius', 'Cuisine ! Passez me voir, on ne parle pas bien le ventre vide. Et apportez vos gobelets : il m’en manque deux depuis hier soir.')] }] },
  { id: 'arnoux', num: '20 12', name: 'Lorna Arnoux', scripts: [{ lines: [L('lorna', 'Sonar. Moins fort, s’il vous plaît. … Voilà. Ce bateau fait mille bruits. Les gens croient qu’on n’entend que dehors.')] }] },
  { id: 'vauquelin', num: '20 14', name: 'Gauthier Vauquelin', scripts: [{ lines: [L('gauthier', 'Vauquelin. Je suis à votre disposition. Je prépare le transfert du matelot. L’hélicoptère n’attendra pas : à 18 h, il repart, avec ou sans vos conclusions.')] }] },
  { id: 'falcoz', num: '20 24', name: 'Régis Falcoz', scripts: [{ lines: [L('regis', 'Électricité. … Oui. … Non. … J’ai des tensions à lire.')] }] },
  { id: 'kerleau', num: '20 15', name: 'Yvon Kerleau', scripts: [{ lines: [L('sys', 'Le voyant s’allume dans un bureau vide.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const CA = { from: 'calvez', fromName: 'Major Rozenn Calvez', num: '03 53 48 71 00' };
export const msgs = [
  { id: 'calvez_call', act: 1, trig: { after: 3 }, kind: 'call', ...CA,
    variants: [
      { if: 'ep8:solved', lines: [L('calvez', 'Rozenn Calvez. La capitaine Stern m’a parlé de vous : la station, la nuit polaire, la glace. Elle dit que vous travaillez bien quand personne ne peut sortir. Ça tombe bien.'), L('calvez', 'Un matelot est enfermé, les clés du mort étaient dans son vestiaire. L’hélicoptère vient à 18 h, puis le bateau replonge. Le légiste : 03 53 48 71 15.')] },
      { lines: [L('calvez', 'Rozenn Calvez, gendarmerie maritime. À l’heure du drame, vous étiez enfermés dans votre caisson : vous êtes les seuls à qui je peux faire confiance à bord. L’assassin, s’il y en a un, mange à votre table.'), L('calvez', 'Un matelot est enfermé, les clés du mort étaient dans son vestiaire. L’hélicoptère vient à 18 h, puis le bateau replonge. Le légiste : 03 53 48 71 15. Moi : 03 53 48 71 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'fontanel', fromName: 'Dr Émile Fontanel (appel vidéo)', num: '03 53 48 71 15',
    text: 'Le Dr Fontanel vous appelle en vidéo : entrez dans la chambre froide, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', from: 'viviane', fromName: 'Viviane Astier', num: '20 10',
    text: 'Le panorama du poste torpilles, filmé cette nuit à 1 h 10, est dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour voir l’endroit tel qu’il était. Relevez ce qui doit aller au labo.' },
  { id: 'madec_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'madec', fromName: 'Mme Jeanne Madec', num: '03 53 48 71 62',
    text: 'Je suis la maman d’Elouan, et de Corentin. On me dit que vous cherchez la vérité. La dernière fois, personne ne l’a cherchée. Vous pouvez m’appeler, je ne quitte pas le téléphone.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...CA,
    text: 'La major Calvez appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'regis_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'regis', fromName: 'Régis Falcoz (message vocal)', num: '20 24',
    lines: [L('regis', 'Falcoz. On me dit que vous voulez descendre aux batteries. C’est plein d’acide et de gaz, là-dessous. Un homme peut y rester. Prévenez-moi avant. Je préférerais.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'gauthier', from: 'calvez', fromName: 'Carré des officiers (vidéo)', num: '03 53 48 71 00',
    text: 'Gauthier Vauquelin est assis au carré, caméra allumée. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'gauthier_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'gauthier', fromName: 'Gauthier Vauquelin (message vocal)', num: '20 14',
    lines: [L('gauthier', 'C’est Gauthier. Je vais remettre l’éclairage du local du sas en état moi-même, avant la plongée. Et jeter ce qui traîne. Je préfère vous prévenir. À moins que quelque chose là-bas vous intéresse ?')] },
  { id: 'dive_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...CA,
    text: '16 h. Mi-temps. L’hélicoptère est confirmé : il se pose… enfin, il descend son câble à 18 h précises. Après, plus d’antenne.' },
  { id: 'dive_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...CA,
    text: '17 h 50. Dix minutes. J’entends l’hélicoptère d’ici. Il me faut votre accusation complète. Ne plongez pas sans savoir avec qui.' },
  { id: 'dive_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...CA,
    text: '18 h. L’antenne rentre. Portez quand même votre accusation : je la lirai au retour, dans trente-quatre jours (pénalité de 15 points).' }
];

// ---------- Journal du bord (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'TÉLÉ-MÉLUSINE', anchor: 'Jonas Weber', title: 'Édition spéciale : mort pendant le grand silence', ill: 'df_tv', params: { head: 'MORT AU POSTE TORPILLES', sub: 'Une chute pendant la plongée ?', channel: 'TÉLÉ-MÉLUSINE' },
    ticker: ['Antenne sortie jusqu’à 18 h : envoyez vos messages', 'Un matelot de 21 ans enfermé au poste avant', 'Menu du soir : soupe, au calme'],
    lines: [L('weber', 'Bonjour à tous les ponts. Yvon Kerleau, notre capitaine d’armes, a été retrouvé mort hier soir à 23 h 12, au pied de l’échelle du poste torpilles.'), L('weber', 'Il serait tombé, ou on l’aurait poussé, à 22 h 47, pendant la plongée rapide. Il venait de finir sa ronde de sécurité.'), L('weber', 'Ses clés étaient dans le vestiaire du matelot Elouan Rivoal, qui est le frère de Corentin Madec. Le médecin du bord, lui, était au caisson avec les plongeurs.')],
    claims: [
      { t: 'Le corps a été trouvé à 23 h 12.', false: false, why: 'Vrai : c’est l’heure de l’alerte (A01).' },
      { t: 'Kerleau est tombé pendant la plongée de 22 h 47.', false: true, why: 'Faux : les vis se sont arrêtées contre lui, aucune n’est dessous (A03). Il était déjà couché.' },
      { t: 'Il venait de finir sa ronde.', false: true, why: 'Faux : la ronde a été faite à l’envers, et bien trop vite pour lui (A09, A02).' },
      { t: 'Le bateau a plongé rapidement à 22 h 47.', false: false, why: 'Vrai : assiette −15° à 22:47:00 (A08).' },
      { t: 'Elouan Rivoal a pris les clés du mort.', false: true, why: 'Faux : son vestiaire ne ferme plus (A10), et le trousseau y est accroché bien en vue (A03). N’importe qui a pu l’y mettre.' },
      { t: 'Le médecin était au caisson avec les plongeurs.', false: false, why: 'Vrai : au levier, sans interruption, jusqu’à 23 h 02 (A05).' }
    ] },
  { act: 3, channel: 'TÉLÉ-MÉLUSINE', anchor: 'Jonas Weber', title: 'Édition spéciale : un assassin à bord', ill: 'df_tv', params: { head: 'UN ASSASSIN À BORD', sub: 'La chute ne tient plus', channel: 'TÉLÉ-MÉLUSINE' },
    ticker: ['La gendarmerie parle d’un homicide', 'Que s’est-il passé en mars 2024 ?', 'Plongée maintenue à 18 h'],
    lines: [L('weber', 'Je lis ce qu’on m’a donné. Yvon Kerleau a été tué. Et pas au poste torpilles : au local du sas, à l’autre bout du bateau.'), L('weber', 'Le chef électricien affirme n’avoir pas quitté son tableau. Il dit avoir vu passer le capitaine d’armes vers 22 h 25.'), L('weber', 'Le commandant en second répète qu’il lisait le courrier dans sa chambre. Quant à Corentin Madec, mort en 2024, le rapport officiel dit qu’il était monté sur le pont sans ordre.')],
    claims: [
      { t: 'Kerleau a été tué au local du sas.', false: false, why: 'Vrai : le seul panneau de 60 × 40 cm du bord est celui du sas (B12, B09).' },
      { t: 'Le chef électricien n’a pas quitté son tableau.', false: true, why: 'Faux : il ne répond pas au central à 22:30 ni à 22:34 (B03).' },
      { t: 'Kerleau est passé devant le PC électrique vers 22 h 25.', false: true, why: 'Faux : il était mort depuis un quart d’heure (A12, A08).' },
      { t: 'Le second lisait dans sa chambre toute la soirée.', false: true, why: 'Faux : il ne répond pas au bouton à 22:10 ni à 22:30 (B04).' },
      { t: 'Corentin Madec était monté sur le pont sans ordre.', false: true, why: 'Faux : sur la bande, il parle depuis le sas (C02).' },
      { t: 'Le corps a été déplacé.', false: false, why: 'Vrai : le légiste l’affirme (B01).' }
    ] }
];

// ---------- Trajets (frise, reconstitution), en grand silence. [a, b, aller, retour] ----------
const EDGES = [['carre', 'sas', 4], ['central', 'sas', 3], ['elec', 'sas', 1], ['carre', 'central', 1], ['cafeteria', 'sas', 5], ['cafeteria', 'carre', 1], ['poste', 'sas', 7], ['poste', 'torpilles', 1], ['poste', 'cafeteria', 2], ['caisson', 'elec', 2], ['carre', 'gaz', 3], ['gaz', 'magasin', 10], ['magasin', 'carre', 3], ['elec', 'soute', 1], ['soute', 'torpilles', 12, 6], ['elec', 'torpilles', 15, 7], ['sas', 'torpilles', 16, 8]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) { const ids = Object.keys(d); for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j]; for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  for (const [a, b, m, back = m] of EDGES) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; } // les durées mesurées priment (chariot chargé)
  return d; }

// ---------- Frise de la soirée ----------
const FP = [['carre', 'Chambre du second'], ['central', 'Central opérations'], ['sas', 'Local du sas'], ['elec', 'PC électrique'], ['caisson', 'Caisson'], ['cafeteria', 'Cuisine'], ['poste', 'Poste d’équipage avant'], ['torpilles', 'Poste torpilles'], ['soute', 'Soute à batteries'], ['gaz', 'Borne 4, local gaz'], ['magasin', 'Borne 1, magasin avant']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['22:10', '22:24', '22:36', '22:47'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
const button = (place, where) => all((s) => [pr(place, 2, `il répond au bouton de présence ${where} toutes les dix minutes (B04).`)]);
export const frise = {
  act: 2, slots: S, goal: ['kerleau', 'gauthier'],
  intro: 'Jeudi 10 février, du coup à la plongée rapide : où était chacun ?',
  people: [['kerleau', 'Yvon Kerleau (la victime)'], ['gauthier', 'Gauthier Vauquelin'], ['regis', 'Régis Falcoz'], ['elouan', 'Elouan Rivoal'], ['salome', 'Dr Salomé Benhamou'], ['marius', 'Marius Le Floch'], ['lorna', 'Lorna Arnoux'], ['viviane', 'Viviane Astier']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    kerleau: row(['sas', 'soute', 'torpilles', 'torpilles'], {
      '22:10': [pr('sas', 2, 'le panneau taché à 22 h 10 est celui du sas (A12, A08, B12).', ['z:lieu'])],
      '22:24': [pr('soute', 2, 'le corps est sur le chariot, entré dans la soute à 22:21 (B02, B11).')],
      '22:36': [pr('torpilles', 2, '22:21 + 15 minutes de chariot (B02, A04).', ['z:trajet'])],
      '22:47': [pr('torpilles', 1, 'les vis s’arrêtent contre lui (A03, A10).')]
    }),
    gauthier: row(['sas', 'gaz', 'magasin', 'carre'], {
      '22:10': [pr('sas', 2, 'sa salive est sur le gobelet du local du sas (test ADN), et il ne répond pas au bouton (B04).', ['adn_gauthier']), pr('sas', 3, 'sa chemise est éclaboussée de café sucré (C09), et il manque au bouton de 22:10 (B04).')],
      '22:24': [pr('gaz', 3, 'la chemise laissée à la borne 2 montre que c’est lui qui fait la fausse ronde (C09, A09) : borne 4 à 22:24.')],
      '22:36': [pr('magasin', 3, 'la fausse ronde finit à la borne 1 à 22:36 (A09, C09).')],
      '22:47': [pr('carre', 2, 'il répond de sa chambre à 22:40 et à 22:50 (B04).')]
    }, all(() => cl('carre', 'le journal du bord'))),
    regis: row(['elec', 'soute', 'torpilles', 'elec'], {
      '22:10': [pr('elec', 2, 'au téléphone fixe du PC électrique de 22:07:40 à 22:12:10 (B03, A07).')],
      '22:24': [pr('soute', 2, 'la trappe est ouverte (B02), et lui seul a la clé de la soute (A06, B11).')],
      '22:36': [pr('torpilles', 2, 'au bout de la soute, 15 minutes après 22:21 (B02, A04).', ['z:trajet'])],
      '22:47': [pr('elec', 2, 'il répond de nouveau au central à 22:44:10 (B03).')]
    }, all(() => cl('elec', 'son audition'))),
    elouan: row(['poste', 'poste', 'poste', 'poste'], button('poste', 'de sa bannette'), all(() => cl('poste', 'son audition'))),
    salome: row(['caisson', 'caisson', 'caisson', 'caisson'], all(() => [pr('caisson', 1, 'au levier du caisson, sous vos yeux, jusqu’à 23 h 02 (A05).')]), all(() => cl('caisson', 'son audition'))),
    marius: row(['cafeteria', 'cafeteria', 'cafeteria', 'cafeteria'], button('cafeteria', 'de la cuisine'), all(() => cl('poste', 'son audition', 2))),
    lorna: row(['central', 'central', 'central', 'central'], { '22:10': [pr('central', 1, 'sa voix est sur la bande du central (A07).')], '22:47': [pr('central', 2, 'de quart au central, jamais seule (B04).')] }, all(() => cl('central', 'son audition', 2))),
    viviane: row(['central', 'central', 'central', 'central'], { '22:10': [pr('central', 1, 'elle donne les ordres sur la bande du central (A07).')], '22:47': [pr('central', 1, 'elle ordonne la plongée rapide (A01).')] }, all(() => cl('central', 'son procès-verbal')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'ronde', act: 2, a: 'elouan', b: 'regis', title: 'Elouan Rivoal face à Régis Falcoz : l’homme qui marchait',
    intro: 'Le matelot, amené sous bonne garde, et le chef électricien. L’un est accusé d’avoir poussé Kerleau à 22 h 47. L’autre jure l’avoir vu vivant à 22 h 25. Ils ne peuvent pas avoir raison tous les deux.',
    outro: 'Régis Falcoz regarde ses mains, puis la porte. Elouan Rivoal, lui, ne le quitte plus des yeux. « Vous étiez là, en 2024. Vous aussi. »',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Je ne l’ai pas touché. Je n’ai pas bougé de ma bannette.', b: 'À 22 h 25, Kerleau était vivant. Il faisait sa ronde. Après, ça ne regarde que le petit.',
        opts: [
          { t: 'Monsieur Falcoz, cette ronde a été faite à l’envers et deux fois trop vite pour un genou raide (A09, A02). Qui avez-vous vu, exactement ?', ok: true, sets: ['regis_silhouette'], reply: [L('regis', 'Une… une silhouette. Avec une lampe.'), L('elouan', 'Kerleau, on l’entendait à cause de ses clés. Personne n’avait besoin de le voir.', true)] },
          { t: 'Monsieur Rivoal, pourquoi avez-vous changé de nom ?', reply: [L('elouan', 'Pour qu’on me laisse tranquille. Ça n’a pas marché.')] },
          { t: 'Monsieur Falcoz, depuis combien de temps connaissiez-vous Kerleau ?', reply: [L('regis', 'Vingt ans. On ne se disait plus grand-chose.')] }
        ] },
      { a: 'Je l’aurais entendu tomber. Je dors juste au-dessus.', b: 'Avec quinze degrés dans le nez, on n’entend rien.',
        opts: [
          { t: 'Monsieur Rivoal, vous avez entendu la boîte de vis (A10). Or ces vis se sont arrêtées contre un corps déjà couché (A03) : Kerleau n’est pas tombé à 22 h 47.', ok: true, requires: ['z:vis'], sets: ['corps_deja_la'], reply: [L('elouan', 'Alors… il était déjà là. En dessous de moi. Tout ce temps.', true), L('regis', '…')] },
          { t: 'Monsieur Rivoal, êtes-vous sûr de ne pas avoir dormi ?', reply: [L('elouan', 'J’ai appuyé sur le bouton toutes les dix minutes. On ne dort pas, comme ça.')] },
          { t: 'Monsieur Falcoz, avez-vous peur dans les plongées rapides ?', reply: [L('regis', 'On s’habitue. On s’habitue à tout.')] }
        ] },
      { a: 'Et vous, vous étiez où ?', b: 'À mon tableau. Je ne l’ai pas quitté de la soirée.',
        opts: [
          { t: 'Monsieur Falcoz, la trappe des batteries est ouverte de 22:21 à 22:43 (B02), et vous ne répondez pas au central à 22:30 (B03).', ok: true, requires: ['z:trajet'], sets: ['regis_absent'], reply: [L('regis', '… J’étais aux bacs.'), L('elouan', 'La soute débouche sous l’échelle. Sous MON échelle.', true)] },
          { t: 'Monsieur Falcoz, vous plaisez-vous à bord ?', reply: [L('regis', 'Ce n’est pas la question.')] },
          { t: 'Monsieur Rivoal, connaissez-vous le PC électrique ?', reply: [L('elouan', 'J’y suis allé une fois. Il m’a dit de sortir.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Aliénor Dusapin, avocate de la défense', bonus: 3,
  intro: 'Avant que l’antenne ne rentre, une juge vous accorde dix minutes par radio. Me Aliénor Dusapin, avocate de Gauthier Vauquelin, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'La juge pose son stylo : « Les preuves concordent. L’accusé montera dans l’hélicoptère. » Au-dessus de la coque, on entend déjà les pales.',
  rounds: [
    { objection: '« Madame la juge, le médecin du bord a écrit 22 h 47. À cette heure-là, mon client était dans sa chambre, et il a répondu à son bouton. »',
      opts: [
        { t: 'Le café du panneau a coulé à 8 degrés, nez en haut (A12, A14) : c’est 22 h 10 (A08). Les micros du sonar entendent le coup à 22:10:42 (C06). À 22:10, votre client ne répond pas (B04).', ok: true, reply: [L('avocat', 'Soit. 22 h 10. Un bouton oublié ne fait pas un assassin.')] },
        { t: 'Le médecin n’est pas très fiable.', reply: [L('avocat', 'C’est elle qui vous a gardés en vie dans ce caisson, je crois ?')] },
        { t: 'Il a pu appuyer sur le bouton de loin.', reply: [L('avocat', 'Ces boutons sont vissés au mur. Autre chose ?')] }
      ] },
    { objection: '« Vous dites que c’était au local du sas. Mon client n’y va jamais. »',
      opts: [
        { t: 'Il en a pourtant la clé.', reply: [L('avocat', 'Vous aussi. Vous êtes même les seuls à y aller tous les jours.')] },
        { t: 'Deux cafés, dont un avec deux sucres (B05). Le gobelet sucré était au local du sas, et sa chemise n° 4, couverte de café sucré, à la buanderie (C09, C05).', ok: true, reply: [L('avocat', 'Hm. Mon client aurait dû boire son café noir.')] },
        { t: 'Il avait l’air nerveux.', reply: [L('avocat', 'Dans un sous-marin, avec un mort à bord. Quelle surprise.')] }
      ] },
    { objection: '« Un homme seul ne traverse pas soixante mètres de sous-marin avec un corps sur le dos, sans être vu ! »',
      opts: [
        { t: 'Il n’était pas seul : appelé à 22:12:30 (C03), Régis Falcoz a tiré le corps sur le chariot des batteries, de 22:21 à 22:36 (B02, B11, A04). Sa mesure de 22:30 est inventée (C12).', ok: true, reply: [L('avocat', 'Alors jugez monsieur Falcoz… Bon. Je vous l’accorde.')] },
        { t: 'Tout le monde dormait.', reply: [L('avocat', 'Personne ne dort pendant le grand silence. Tout le monde écoute.')] },
        { t: 'Le corps a glissé pendant la plongée.', reply: [L('avocat', 'De l’arrière à l’avant, en passant par deux portes et une échelle ?')] }
      ] },
    { objection: '« Enfin, pourquoi ? Mon client est un officier exemplaire. Il allait commander ce bateau. »',
      opts: [
        { t: 'Ils ne s’entendaient pas.', reply: [L('avocat', 'Kerleau lui avait appris le métier. Tout le monde le dit.')] },
        { t: 'Il voulait la place de Kerleau.', reply: [L('avocat', 'Un commandant qui veut devenir capitaine d’armes ? Soyons sérieux.')] },
        { t: 'Justement (C07). En 2024, il a dit « Plongez » alors que Corentin Madec était dans le sas (C02), et fait refaire la feuille d’appel (C13). Kerleau allait l’écrire à la mère du garçon, à 2 h du matin (C04, B10).', ok: true, reply: [L('avocat', 'Je… Je n’ai plus de question, madame la juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
const F = (t, k, tags, narr) => ({ t, ill: 'ss_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de l’équipe de plongeurs. Avec Gauthier Vauquelin, Régis Falcoz, et la voix d’Yvon Kerleau.',
  witnesses: [],
  frames: [
    F('Mercredi 13 mars 2024', 'coups', ['acc:pourquoi', 'hint:mobile'], '« Sas vide. » « On n’attend pas. Plongez. » Derrière la porte ronde, quelqu’un frappe. Trois coups, puis trois.'),
    F('Jeudi 10 février, 20 h 10', 'message', ['acc:pourquoi', 'hint:lettres'], 'Yvon Kerleau écrit seize petites lignes à une mère. Il compte les mots. Il compte surtout les lettres.'),
    F('21 h 55', 'cafes', ['hint:alibi'], 'Deux cafés. Deux sucres dans l’un. Il se souvient toujours de ce que les gens aiment.'),
    F('22 h 10', 'coup', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'hint:arme', 'hint:lieu', 'frise:kerleau:22:10', 'frise:gauthier:22:10'], '« On signe tous les deux, et on dort enfin. » Le nez du bateau monte. Kerleau se retourne pour poser son gobelet. Un seul coup. Le café dessine une ligne penchée.'),
    F('22 h 12', 'voyant', ['acc:complice', 'hint:complice', 'frise:regis:22:10'], 'Au PC électrique, une lampe rouge s’allume sans bruit. « Il va parler de Madec. Monte. »'),
    F('22 h 21', 'chariot', ['acc:mise', 'acc:complice', 'hint:trajet', 'frise:kerleau:22:24', 'frise:regis:22:24'], 'Sous les pieds de l’équipage, un homme couché en tire un autre. Quinze minutes, dans le noir. L’acide tombe goutte à goutte.'),
    F('22 h 24', 'ronde', ['acc:mise', 'hint:ronde', 'frise:gauthier:22:24', 'frise:gauthier:22:36'], 'Gauthier Vauquelin tourne la clé d’un mort dans la mauvaise borne. En passant, il laisse sa chemise au linge sale. Impossible de la laver : c’est l’heure du silence.'),
    F('22 h 36', 'echelle', ['acc:mise', 'frise:kerleau:22:36', 'frise:regis:22:36'], 'Le corps est posé au pied de l’échelle, tout doucement. Au-dessus, un garçon de 21 ans retient son souffle.'),
    F('22 h 47', 'plongee', ['acc:quand', 'hint:vis', 'frise:kerleau:22:47'], 'La Mélusine pique du nez. Une boîte de vis se renverse, glisse… et s’arrête contre un dos.'),
    F('Vendredi, 1 h 05', 'cles', ['acc:mise', 'acc:qui'], 'Quarante vestiaires, tous pareils. Le commandant en second va droit au bon. « Commandante, venez voir. »'),
    F('Vendredi, 18 h', 'fin', ['chrono', 'acc:qui', 'hint:caisson'], 'L’hélicoptère s’éloigne. Avant de plonger, chacun dit son nom à voix haute. Cette fois, on attend que tout le monde ait répondu.')
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le gobelet du local du sas', item: 'mug', delay: 12, cost: 10, power: 'morgue',
    intro: 'L’infirmerie du bord n’a qu’une seule cartouche. Elle peut comparer la salive du gobelet à **une seule personne** : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez le local du sas à la lampe.',
    candidates: [
      { id: 'gauthier', name: 'Gauthier Vauquelin', sub: 'Commandant en second (salive prélevée à 14 h 10)', match: true, sets: ['adn_gauthier'], result: '**Correspondance.** La salive du gobelet sucré est celle de Gauthier Vauquelin. Elle a moins de vingt-quatre heures.' },
      { id: 'regis', name: 'Régis Falcoz', sub: 'Chef électricien (salive prélevée à 14 h 15)', result: `${no} Régis Falcoz n’a pas bu dans ce gobelet.` },
      { id: 'elouan', name: 'Elouan Rivoal', sub: 'Matelot torpilleur (salive prélevée à 14 h 20)', result: no },
      { id: 'marius', name: 'Marius Le Floch', sub: 'Maître coq (salive prélevée à 14 h 25)', result: `${no} Marius Le Floch prend bien deux sucres, mais ce n’était pas son café.` },
      { id: 'viviane', name: 'Viviane Astier', sub: 'Commandante (salive prélevée à 14 h 30)', result: no },
      { id: 'kerleau', name: 'Yvon Kerleau', sub: 'La victime', result: `${no} Ce n’est pas la salive de la victime : l’autre gobelet était le sien.` }
    ] }
];

// 2. Réalité augmentée : le poste torpilles tel qu'il était à 1 h 10.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 600.
export const ar = [
  { id: 'torpilles', act: 1, title: 'Réalité augmentée — le poste torpilles, cette nuit', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par Viviane Astier — vendredi 11 février, 1 h 10', atShort: 'Cette nuit',
    intro: 'Depuis cette nuit, tout a été rangé. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de 1 h 10 se superpose à la pièce.',
    now: { ill: 'ss_ar', params: { t: 'now' } }, then: { ill: 'ss_ar', params: { t: 'then' } },
    hot: [
      { id: 'etabli', x: 580, y: 440, r: 80, label: 'L’établi et la boîte vide', text: 'La boîte de vis est couchée sur l’établi, côté arrière. Elle attendait d’être rangée depuis la veille.' },
      { id: 'trappe', x: 960, y: 600, r: 80, key: true, label: 'La trappe dans le plancher', text: 'Une plaque marquée « Batteries ». Il y a des vis partout autour, mais **aucune dans la rainure** : elle n’a pas été ouverte depuis la plongée. Avant, qui sait ?', sets: ['trappe_vis'] },
      { id: 'vis', x: 1490, y: 620, r: 80, key: true, label: 'Le tas de vis', text: 'Des dizaines de vis, en vague, contre le dos du corps. Comme des cailloux derrière un barrage. Devant lui, le sol est vide.', sets: ['vis_barrage'] },
      { id: 'corps', x: 1710, y: 610, r: 80, key: true, label: 'Le corps et la vareuse', text: 'Couché en travers, sur le côté, au pied de l’échelle, comme posé. Dans le dos de la vareuse, de petits trous. Placée sous scellé « vareuse ».', item: 'vareuse' },
      { id: 'echelle', x: 2060, y: 420, r: 80, label: 'L’échelle', text: 'Neuf barreaux d’acier, brillants. Pas une trace de sang, pas un cheveu. En haut, le panneau est grand ouvert.', sets: ['echelle_propre'] },
      { id: 'vestiaire', x: 2420, y: 450, r: 80, key: true, label: 'Le vestiaire d’Elouan Rivoal', text: 'La porte ne ferme plus. Le trousseau est accroché à hauteur des yeux, à côté d’une photo de deux frères sur une plage. Placé sous scellé « trousseau ».', item: 'trousseau' }
    ] }
];

// 3. Plan du bateau en 3D : ponts, clés, trappes ; qui pouvait passer où sans être vu.
export const plan3d = [
  { id: 'bateau', act: 2, title: 'La Mélusine en 3D', w: 600, h: 400,
    intro: 'Faites tourner le bateau. En rouge, les endroits où il y avait toujours quelqu’un jeudi soir. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses trappes.',
    labels: { legend: 'toujours quelqu’un pour vous voir', avoid: 'sans passer devant un témoin', avoidShort: 'sans témoin', unseen: 'sans être vu de personne', hub: 'Tourner le bateau : trois ponts, soute à batteries, clés et trappes' },
    floors: [{ id: 'bas', name: 'Pont inférieur' }, { id: 'mil', name: 'Pont milieu' }, { id: 'haut', name: 'Pont supérieur' }],
    rooms: [
      { id: 'fond', floor: 'bas', name: 'Coursive basse (buanderie, déchets, bornes de ronde)', short: 'Coursive basse', x: 20, y: 60, w: 560, h: 90, blind: true },
      { id: 'soute', floor: 'bas', name: 'Soute à batteries', short: 'Batteries', x: 140, y: 170, w: 440, h: 60, blind: true },
      { id: 'caisson', floor: 'mil', name: 'Caisson', short: 'Caisson', x: 20, y: 60, w: 110, h: 170 },
      { id: 'elec', floor: 'mil', name: 'PC électrique', short: 'Électricité', x: 140, y: 60, w: 130, h: 170 },
      { id: 'infirmerie', floor: 'mil', name: 'Infirmerie', short: 'Infirmerie', x: 280, y: 60, w: 90, h: 170 },
      { id: 'cafeteria', floor: 'mil', name: 'Cafétéria et cuisine', short: 'Cuisine', x: 380, y: 60, w: 100, h: 170, cam: true },
      { id: 'torpilles', floor: 'mil', name: 'Poste torpilles', short: 'Torpilles', x: 490, y: 60, w: 90, h: 170 },
      { id: 'sas', floor: 'haut', name: 'Local du sas', short: 'Sas', x: 140, y: 60, w: 100, h: 110 },
      { id: 'central', floor: 'haut', name: 'Central opérations', short: 'Central', x: 250, y: 60, w: 110, h: 110, cam: true },
      { id: 'carre', floor: 'haut', name: 'Carré et chambres des officiers', short: 'Carré', x: 370, y: 60, w: 100, h: 110 },
      { id: 'poste', floor: 'haut', name: 'Poste d’équipage avant', short: 'Équipage', x: 480, y: 60, w: 100, h: 110, cam: true },
      { id: 'coursive', floor: 'haut', name: 'Coursive tribord', short: 'Coursive tribord', x: 140, y: 180, w: 440, h: 50, blind: true }
    ],
    doors: [
      { id: 'd_sas', floor: 'haut', a: 'coursive', b: 'sas', x: 190, y: 175, who: ['gauthier', 'regis'], label: 'Porte du local du sas (clé)', note: 'fermée à clé en permanence' },
      { id: 'd_cent', floor: 'haut', a: 'coursive', b: 'central', x: 305, y: 175, who: 'all', label: 'Porte du central' },
      { id: 'd_carre', floor: 'haut', a: 'coursive', b: 'carre', x: 420, y: 175, who: 'all', label: 'Porte du carré, vers la coursive tribord' },
      { id: 'd_carcen', floor: 'haut', a: 'carre', b: 'central', x: 365, y: 115, who: 'all', label: 'Porte du carré, vers le central' },
      { id: 'd_poste', floor: 'haut', a: 'coursive', b: 'poste', x: 530, y: 175, who: 'all', label: 'Porte du poste d’équipage' },
      { id: 'd_ech', floor: 'mil', a: 'elec', b: 'sas', x: 205, y: 150, who: ['regis', 'gauthier'], label: 'Échelle et trappe, du PC électrique au local du sas', note: 'sept barreaux' },
      { id: 'd_torp', floor: 'mil', a: 'torpilles', b: 'poste', x: 535, y: 150, cam: true, who: 'all', label: 'Échelle du poste torpilles, vers les bannettes' },
      { id: 'd_cais', floor: 'mil', a: 'caisson', b: 'elec', x: 135, y: 145, who: 'all', label: 'Porte du caisson' },
      { id: 'd_elinf', floor: 'mil', a: 'elec', b: 'infirmerie', x: 275, y: 145, who: 'all', label: 'Porte du PC électrique' },
      { id: 'd_infcaf', floor: 'mil', a: 'infirmerie', b: 'cafeteria', x: 375, y: 145, who: 'all', label: 'Porte de l’infirmerie' },
      { id: 'd_caftor', floor: 'mil', a: 'cafeteria', b: 'torpilles', x: 485, y: 145, cam: true, who: 'all', label: 'Porte du poste torpilles, au bout de la cafétéria' },
      { id: 'd_descente', floor: 'bas', a: 'fond', b: 'carre', x: 420, y: 65, who: 'all', label: 'Petit escalier des officiers, du carré au pont inférieur' },
      { id: 'd_caffond', floor: 'bas', a: 'fond', b: 'cafeteria', x: 330, y: 65, cam: true, who: 'all', label: 'Escalier de la cafétéria' },
      { id: 'd_soutear', floor: 'bas', a: 'elec', b: 'soute', x: 160, y: 200, kind: 'secours', short: 'Trappe arrière', who: ['regis'], label: 'Trappe arrière de la soute à batteries (clé)' },
      { id: 'd_souteav', floor: 'bas', a: 'soute', b: 'torpilles', x: 560, y: 200, kind: 'secours', short: 'Trappe avant', who: ['regis'], label: 'Trappe avant, sous l’échelle du poste torpilles', note: 'sans contact depuis janvier' }
    ],
    cams: [{ floor: 'haut', x: 305, y: 68, cone: 'M305,68 L256,164 L354,164 Z' }, { floor: 'haut', x: 530, y: 68, cone: 'M530,68 L486,164 L574,164 Z' }, { floor: 'mil', x: 430, y: 68, cone: 'M430,68 L386,222 L474,222 Z' }],
    people: [
      { id: 'gauthier', name: 'Gauthier Vauquelin' }, { id: 'regis', name: 'Régis Falcoz' }, { id: 'elouan', name: 'Elouan Rivoal' }, { id: 'marius', name: 'Marius Le Floch' }, { id: 'autre', name: 'Un autre marin (sans clé)' }
    ],
    finds: [
      { id: 'f_gauthier', who: 'gauthier', from: 'carre', to: 'sas', avoid: true, sets: ['plan_gauthier'], label: 'De sa chambre, le second rejoint le local du sas sans traverser le central', text: 'La coursive tribord longe le central sans y entrer : 4 minutes en chaussettes (A04), et la clé (A06).' },
      { id: 'f_echelle', who: 'regis', from: 'sas', to: 'elec', avoid: true, sets: ['plan_echelle'], label: 'Du local du sas au PC électrique, il n’y a qu’une échelle', text: 'Une trappe, sept barreaux, une minute (A04). Personne ne passe par là.' },
      { id: 'f_soute', who: 'regis', from: 'elec', to: 'torpilles', avoid: true, sets: ['plan_soute'], label: 'La soute à batteries mène tout droit sous l’échelle du poste torpilles', text: 'Un corps peut traverser le bateau sous les pieds de tout l’équipage : 15 minutes sur le chariot (A04, B11). C’est le seul chemin sans témoin, et une seule personne en a la clé.' },
      { id: 'f_elouan', who: 'elouan', from: 'poste', to: 'sas', avoid: false, none: true, sets: ['plan_elouan'], label: 'Elouan Rivoal ne peut pas entrer au local du sas', text: 'Il n’a que la clé de son vestiaire (A06). Même en courant, la porte reste fermée.' }
    ] }
];

// 4. Appel de la major : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la major', from: 'calvez', fromName: 'Major Rozenn Calvez', num: '03 53 48 71 00',
    intro: [L('calvez', 'Calvez. J’ai trois minutes de bonne liaison. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('calvez', 'Bien. Je m’en occupe. Et ne buvez pas de café avec n’importe qui.')],
    questions: [
      { q: 'D’abord l’heure. Le certificat dit 22 h 47, pendant la plongée rapide. J’écris quoi ?',
        opts: [
          { t: 'Qu’il a été frappé à 22 h 10 : le café du panneau a coulé quand le nez du bateau montait de 8 degrés.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('calvez', 'Un café qui donne l’heure. J’aurai tout vu. J’envoie les enregistrements du sonar à notre section audio, pour ce moment précis.')], fx: '+3 pts' },
          { t: '22 h 47, comme le certificat.', min: 15, reply: [L('calvez', 'Vous êtes sûrs ? Alors je fais revérifier tous les alibis de la plongée. Vous perdez un quart d’heure.')], fx: 'tous les alibis sont revérifiés' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('calvez', 'À 18 h, je ne vous entendrai plus. « On ne sait pas » ne tiendra pas trente-quatre jours.')] }
        ] },
      { q: 'Le petit Rivoal. Il est enfermé depuis cette nuit. Je le laisse là, ou je demande à la commandante de le libérer ?',
        opts: [
          { t: 'Libérez-le : à 22 h 10, il appuyait sur le bouton de sa bannette, et il n’a pas la clé du local du sas.', ok: true, gain: 3, sets: ['elouan_libre'], reply: [L('calvez', 'D’accord. J’appelle Astier. Et vous, appelez le petit, poste 20 17 : il aura peut-être des choses à vous dire, maintenant.')], fx: 'Elouan Rivoal devient joignable' },
          { t: 'Laissez-le enfermé jusqu’à ce soir, par prudence.', pts: 2, reply: [L('calvez', 'Comme vous voudrez. Il ne parlera plus à personne avant ce soir.')] },
          { t: 'Gardez-le : les clés étaient dans son vestiaire.', pts: 8, reply: [L('calvez', 'Vraiment ? Sa mère m’a appelée trois fois ce matin. J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose. Je peux demander à l’état-major un dossier complet, un seul, avant 18 h : carrière, rapports, archives. Sur qui ?',
        opts: [
          { t: 'Sur Gauthier Vauquelin : il manque deux fois au bouton de présence, et Kerleau voulait revenir sur un rapport de mars 2024.', ok: true, gain: 3, min: -10, sets: ['dossier_gauthier'], reply: [L('calvez', 'Le futur commandant… Bien. J’ouvre aussi les archives de 2024. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur le Dr Benhamou : elle s’est trompée d’heure.', min: 10, reply: [L('calvez', 'Elle tenait votre levier à 22 h 10 ! Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Marius Le Floch : il ment sur sa soirée.', min: 10, reply: [L('calvez', 'Le cuisinier ? Son bouton dit qu’il était à la cuisine. Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['carre', 'Chambre du second'], ['sas', 'Local du sas'], ['gaz', 'Borne 4, local gaz'], ['magasin', 'Borne 1, magasin avant'], ['elec', 'PC électrique'], ['torpilles', 'Poste torpilles'], ['poste', 'Poste d’équipage avant'], ['cafeteria', 'Cuisine']];
export const walk = [
  { id: 'soiree', act: 3, title: 'Reconstitution avec les téléphones : 22 h 00 – 22 h 50', scale: 2, start: '22:00', end: '22:50',
    intro: 'Le second, l’électricien et le matelot. Les trajets prennent le temps du plan (A04) : par la soute, 15 minutes à l’aller avec le chariot chargé, 7 au retour.',
    cast: [{ id: 'gauthier', name: 'Gauthier Vauquelin' }, { id: 'regis', name: 'Régis Falcoz' }, { id: 'elouan', name: 'Elouan Rivoal' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { gauthier: 'carre', regis: 'elec', elouan: 'poste' },
    tests: [
      { id: 't_gauthier', c: 'gauthier', goal: true, sets: ['walk_gauthier'], title: 'Gauthier Vauquelin peut-il être au local du sas à 22 h 10, dans sa chambre à 22 h 20, à la borne 4 à 22 h 24 et à la borne 1 à 22 h 36 ?',
        need: [{ at: '22:10', place: 'sas' }, { at: '22:20', place: 'carre' }, { at: '22:24', place: 'gaz' }, { at: '22:36', place: 'magasin' }],
        okText: 'Possible, et c’est pour cela que la ronde est à l’envers : la borne 4 est la plus proche de sa chambre.', koText: 'Pas réalisé dans cette scène : quittez le local du sas avant 22 h 16, votre chambre juste après 22 h 20, et la borne 4 juste après 22 h 24.' },
      { id: 't_regis', c: 'regis', goal: true, sets: ['walk_regis'], title: 'Régis Falcoz peut-il être au PC électrique à 22 h 12, au local du sas à 22 h 15, au poste torpilles à 22 h 36 et de retour au PC électrique à 22 h 44 ?',
        need: [{ at: '22:12', place: 'elec' }, { at: '22:15', place: 'sas' }, { at: '22:36', place: 'torpilles' }, { at: '22:44', place: 'elec' }],
        okText: 'Possible, à la minute près : c’est exactement le temps pendant lequel le voyant du central clignote pour rien.', koText: 'Pas réalisé dans cette scène : quittez le local du sas avant 22 h 20, puis le poste torpilles avant 22 h 37.' },
      { id: 't_elouan', c: 'elouan', goal: false, title: 'Elouan Rivoal peut-il appuyer sur son bouton à 22 h 10 et frapper au local du sas à 22 h 11 ?',
        need: [{ at: '22:10', place: 'poste' }, { at: '22:11', place: 'sas' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 7 minutes de sa bannette au local du sas, et il n’en a pas la clé. Elouan Rivoal est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'gauthier', act: 3, suspect: 'gauthier', title: 'Interrogatoire filmé : Gauthier Vauquelin', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le carré des officiers, une caméra, une chaise. Le commandant en second répète sa version, très calme. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['gauthier_aveu', 'gauthier_absent', 'gauthier_cafe', 'gauthier_madec'],
    deck: [['B04', 'Boutons de présence'], ['adn_gauthier', 'Résultat du test ADN'], ['C09', 'Registre de la buanderie'], ['C05', 'Fouille de la chambre du second'], ['C02', 'Le rapport et la bande de 2024'], ['C13', 'Feuille d’appel arrachée'], ['C03', 'Journal complet des téléphones'],
      ['A05', 'Journal de votre décompression'], ['B08', 'Fiche d’un plomb de plongée'], ['C01', 'Relevé de compte de Kerleau'], ['C12', 'Tensions des batteries'], ['A08', 'Relevé des inclinaisons'], ['C08', 'Audition de Viviane Astier']],
    early: [L('gauthier', 'Laissez-moi finir, je vous prie. C’est la moindre des politesses.')],
    late: [L('sys', 'Trop tard : il a déjà enchaîné, sûr de lui. Faites-le reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Pendant le grand silence, chacun a sa place. La mienne, c’est mon bureau. Le courrier de trente personnes, ça se respecte.', lie: 'De 21 h 30 à 22 h 45, je n’ai pas quitté ma chambre une seule minute.', proof: ['B04'],
        bad: [L('gauthier', 'Je ne vois pas le lien avec ma chambre.')] },
      { pre: 4, window: 9, pre_t: 'Yvon et moi, nous nous connaissions depuis quinze ans. Il m’a appris à marcher sans bruit.', lie: 'Mais je n’ai pas bu de café avec lui ce soir-là. Je n’en bois jamais le soir.', proof: ['adn_gauthier', 'C09', 'C05'],
        bad: [L('gauthier', 'Cela ne parle pas de café, que je sache.')] },
      { pre: 4, window: 9, pre_t: 'Quant au jeune Madec… On pense à lui, vous savez. On y pense tout le temps.', lie: 'Il était sorti sur le pont sans ordre. Personne ne pouvait savoir.', proof: ['C02', 'C13'],
        bad: [L('gauthier', 'Vous remuez des choses qui ne vous regardent pas.')] }
    ],
    confession: [
      L('gauthier', '… On avait une frégate sur nous, cette nuit-là. Une vraie. Falcoz a dit « Sas vide ». Yvon m’a dit : « Il en manque un. » J’ai pensé : si j’attends, je perds le bateau. J’ai dit : « Plongez. »'),
      L('gauthier', 'Il a frappé. Trois coups, puis trois. J’ai demandé qu’on baisse le haut-parleur.'),
      L('gauthier', 'Jeudi, Yvon avait mis deux sucres dans mon café. Il souriait. « On signe tous les deux, et on dort enfin. » Il s’est retourné pour poser son gobelet. Je n’ai même pas senti le poids du plomb.'),
      L('gauthier', 'Après, il y a eu un silence. Le plus grand que j’aie jamais entendu. Et j’ai compris qu’il allait durer.')
    ] }
];
