// La cloche a menti — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// fouille minutée), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la capitaine,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  come: { pitch: 0.98, rate: 1.02 }, ambroise: { pitch: 0.68, rate: 0.86 }, nino: { pitch: 1.08, rate: 1.1 }, agnes: { pitch: 1.05, rate: 0.93 },
  severin: { pitch: 0.95, rate: 1.1 }, bertille: { pitch: 1.12, rate: 1 }, simon: { pitch: 0.8, rate: 0.96 },
  ribes: { name: 'Capitaine Nadège Ribes', pitch: 1.05, rate: 1.05 }, colbert: { name: 'Dr Yannis Colbert', pitch: 0.88, rate: 0.98 },
  corbier: { name: 'Anselme Corbier', pitch: 0.75, rate: 0.9 }, labo: { name: 'Laboratoire de Vauclare', pitch: 1, rate: 1.05 },
  diarra: { name: 'Fatou Diarra', pitch: 1.1, rate: 1 }, avocat: { name: 'Me Perrine Achard', pitch: 1.05, rate: 1 },
  roy: { name: 'Clémence Roy (TV Causses)', pitch: 1.1, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de brigade', power: ['chef'], powerText: 'lancer les fouilles minutées (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez la brigade. Vous seul pouvez lancer une fouille minutée. Vous êtes sorti du panier le premier, et quelqu’un vous attendait.',
      secret: 'À votre arrivée, frère Côme vous a pris par le bras, très gentiment : **« Ne perdez pas votre temps dans la chambre du treuil, il n’y a que de la graisse. Venez plutôt voir la sacoche. »** Personne ne lui avait parlé de la chambre du treuil.' },
    { id: 'scientifique', icon: '●', name: 'Technicien', power: ['morgue'], powerText: 'entrer dans le cellier, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul entrez dans le cellier, tenez le téléphone pour le Dr Colbert et pouvez lancer l’unique test ADN de votre mallette.',
      secret: 'Le Dr Colbert vous a dit au téléphone, sans l’écrire : **« Les semelles de ses sandales sont propres. Pas de boue, pas d’eau. Cet homme n’a jamais traversé cette cour à pied. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Confident', power: ['proximite'], powerText: 'recevoir les confidences des habitants.',
      brief: 'Tout le monde vous parle volontiers. En arrivant, vous avez apporté un sandwich à Nino Tellier.',
      secret: 'Nino Tellier vous a confié, la bouche pleine : **« Vendredi, Anselme regardait le panier. Il a dit : « Mercredi, personne ne montera. J’y veillerai. » J’ai cru qu’il parlait du vent. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les téléphones, le tableau de sécurité, les enregistreurs et les comptes.',
      brief: 'Vous croisez les données : téléphones, portes, comptes, horloges. Cette nuit, vous étiez de garde au standard de la gendarmerie, dans la vallée.',
      secret: 'C’est vous qui avez décroché quand le père prieur a appelé. Il écrit qu’il a téléphoné « aussitôt », juste après 3 h 30. **Or votre standard a noté l’appel à 4 h 16.** Et il avait l’air vraiment essoufflé.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Dernier panier à 18 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant le retour du vent, à 18 h, avec des événements (appel de la capitaine, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 18 h, le vent revient pour trois jours et le dernier panier descend. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant le dernier panier',
  end: { short: 'Dernier panier parti', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : le vent est revenu. Vous voilà sur le rocher pour trois jours, avec l’assassin. Il sait ce que vous savez. Et il fait très bien la cuisine.' }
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
    { ep: 9, title: 'Épisode 9 — Sous silence' }
  ],
  bonus: [{ if: 'ep9:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du monastère ----------
export const map = {
  title: 'Roquevent, vu d’en haut', w: 1000, h: 680, ill: 'rv_carte',
  places: [
    { id: 'treuil', name: 'Chambre du treuil', short: 'Treuil', icon: '⚙', x: 170, y: 250, act: 2, sub: 'Dans le noir', pieces: ['B02', 'B08', 'B09', 'C02', 'C13'],
      desc: 'Une grande roue de fer, un câble, et un trou carré dans le plancher : cent quarante mètres de vide. L’ampoule est brisée. Prenez votre lampe.' },
    { id: 'galerie', name: 'Galerie nord', short: 'Galerie', icon: '⚒', x: 420, y: 120, act: 2, sub: 'Fouille minutée', lock: { flag: 'z:trajet', text: 'Il faut une raison solide de fouiller : résolvez l’énigme « Au pas, à droite » (acte II).' }, pieces: ['B11', 'C12'],
      desc: 'Un passage couvert au bord de la falaise. D’un côté le mur, de l’autre des arcades ouvertes sur le vide. Ça sent la chèvre.' },
    { id: 'pied', name: 'Cour, au pied du clocher', short: 'Cour', icon: '⚑', x: 700, y: 165, sub: 'Réalité augmentée', pieces: ['A01', 'A03', 'A12'],
      desc: 'De la pierre nue, un puits, un vieux tilleul. Tout a été lavé depuis. Pointez votre téléphone pour revoir l’endroit tel qu’il était cette nuit (écran « Réalité augmentée »).' },
    { id: 'clocher', name: 'Clocher et atelier', short: 'Clocher', icon: '◷', x: 860, y: 215, act: 2, sub: 'L’horloge', pieces: ['A14', 'C06'],
      desc: 'En bas, un établi couvert de ressorts. En haut, une horloge grande comme une armoire, et une corde qui disparaît dans le plafond.' },
    { id: 'armoire', name: 'Armoire d’Anselme Corbier', short: 'Armoire', icon: '⌘', x: 880, y: 370, act: 2, sub: 'Papiers', lock: { item: 'cle', text: 'L’armoire d’Anselme est fermée. Il portait la clé autour du cou.' }, pieces: ['B13', 'C04'],
      desc: 'Une chemise de rechange, trois livres, et une boîte de poussière étiquetée « saint Luc ». Tout ce que possédait un homme de 71 ans.' },
    { id: 'chapelle', name: 'Chapelle', short: 'Chapelle', icon: '✝', x: 640, y: 330, sub: 'Bertille Sorano', pieces: ['A08', 'A09', 'B07'],
      desc: 'Douze saints peints sur les murs. Neuf ont retrouvé leur visage. Sur le toit, une petite station météo tourne encore.' },
    { id: 'infirmerie', name: 'Infirmerie', short: 'Infirmerie', icon: '✚', x: 460, y: 285, sub: 'Dr Brandt, frère Placide', pieces: ['A02', 'A05', 'A07', 'B06', 'B10', 'C09'],
      desc: 'Deux lits, un poêle, une fenêtre pleine de lune : le cadran du clocher. Frère Placide sourit en dormant.' },
    { id: 'dortoir', name: 'Dortoir et cloître', short: 'Cloître', icon: '⌂', x: 330, y: 390, sub: 'Père Ambroise', pieces: ['A13', 'B04'],
      desc: 'Une galerie d’arcades autour d’un carré d’herbe. Au-dessus, douze cellules, douze ardoises, douze gobelets de bois.' },
    { id: 'economat', name: 'Économat', short: 'Économat', icon: '✉', x: 160, y: 440, sub: 'Côme Daubrée', pieces: ['A11', 'C01', 'C05', 'C07', 'C10', 'C11'],
      desc: 'Deux cents pots de confiture, un ordinateur, un poêle. Les étiquettes sont écrites à la main, avec un petit dessin pour chaque fruit.' },
    { id: 'fournil', name: 'Fournil et atelier de Simon', short: 'Fournil', icon: '♨', x: 340, y: 540, sub: 'Simon Carrère, frère Ignace', pieces: ['B05'],
      desc: 'Le four est chaud. Deux petits verres sèchent à côté du pain. L’atelier du mécanicien est juste derrière.',
      actions: [{ id: 'ignace', label: 'Parler à frère Ignace', name: 'Frère Ignace', kind: 'meet', when: { act: 1 }, sets: ['ignace_bougie'], feed: 'a parlé au boulanger',
        lines: [L('narr', 'Frère Ignace pose une miche dans vos mains : « Anselme est passé à minuit prendre un quignon. Il en a pris deux. J’ai demandé : tu as faim ? Il a dit : non, c’est pour quelqu’un qui va avoir une dure nuit. »')] }] },
    { id: 'porterie', name: 'Porterie et hôtellerie', short: 'Porterie', icon: '▣', x: 570, y: 520, sub: 'Séverin Maupas', pieces: ['A04', 'A06', 'B03', 'B12', 'C03', 'C08'],
      desc: 'Une boîte pleine de téléphones, un tableau de clés, un vieil ordinateur sous une housse. À l’étage, les chambres des invités.' },
    { id: 'biblio', name: 'Bibliothèque', short: 'Bibliothèque', icon: '☰', x: 740, y: 465, sub: 'Nino Tellier', pieces: ['A10'],
      desc: 'Six mille livres et un garçon enfermé. Il a rangé par taille tous ceux qu’on lui a laissés à portée de main.' },
    { id: 'cellier', name: 'Cellier', short: 'Cellier', icon: '✚', x: 480, y: 625, sub: 'Réservé au Technicien', lock: { role: 'morgue', text: 'Accès réservé au Technicien.' }, pieces: ['B01'],
      desc: 'Une voûte, des tonneaux, un drap blanc sur une longue table. Quelqu’un a posé dessus une petite cloche de verre et un brin de tilleul.' },
    { id: 'vallee', name: 'Vauclare, dans la vallée', short: 'Vallée', icon: '★', x: 880, y: 610, sub: 'Gendarmerie, banque, fabricant', pieces: [],
      desc: 'Cent quarante mètres plus bas : des toits minuscules, une camionnette bleue, la capitaine Ribes qui regarde le ciel.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, fouille minutée ----------
export const scenes = [
  { id: 'horloge', act: 2, place: 'clocher', title: 'L’horloge du clocher', ill: 'rv_horloge', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'aiguille', x: 500, y: 170, r: 30, zoom: 3, label: 'La tige de la grande aiguille', text: 'Tout est couvert d’une huile dorée, sauf à un endroit : une **trace de doigts bleue**. De la graisse de câble. Quelqu’un a poussé l’aiguille à la main, avec des mains sales.', sets: ['aiguille_bleue'] },
      { id: 'craie', x: 250, y: 300, r: 26, zoom: 3, label: 'Une marque à la craie', text: '« Samedi 21 h : juste à la seconde. A. » Anselme notait son réglage tous les soirs. L’horloge ne retardait pas.', sets: ['horloge_juste'] },
      { id: 'balancier', x: 500, y: 470, r: 34, zoom: 2, label: 'Le balancier', text: 'Il n’a jamais cessé de battre : la poussière autour est intacte. L’horloge ne s’est pas arrêtée. **On l’a reculée.**', sets: ['balancier_intact'] },
      { id: 'corde', x: 810, y: 330, r: 26, zoom: 2, label: 'La corde de la grosse cloche', text: 'Le nœud du bas est mouillé et serré. Une corde à laquelle un homme se raccroche en tombant s’effiloche. Celle-ci a été tirée **par quelqu’un qui sait**.', sets: ['corde_nette'] },
      { id: 'hublot', x: 700, y: 150, r: 24, zoom: 2, label: 'La petite lucarne', text: 'Elle donne sur les fenêtres de l’hôtellerie. De là-bas, on doit très bien voir l’ombre de celui qui se tient ici.' }
    ] },
  { id: 'treuil', act: 2, place: 'treuil', dark: true, beam: 15, title: 'La chambre du treuil, dans le noir', ill: 'rv_treuil', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'fil', x: 560, y: 250, r: 20, label: 'Un fil cassé du câble', text: 'Quatorze fils dépassent, comme des épines. L’un d’eux est **rouge au bout**. Placé sous scellé « fil ».', item: 'fil' },
      { id: 'manivelle', x: 180, y: 260, r: 22, label: 'La manivelle de secours', text: 'Brillante, sans une trace de graisse. Dans l’angle de la tête, là où le chiffon ne passe pas, une **ligne sombre**. Placée sous scellé « manivelle ».', item: 'manivelle' },
      { id: 'plomb', x: 690, y: 330, r: 18, label: 'Le plomb du câble', text: 'Un petit disque scellé, propre comme un sou neuf : quelqu’un l’a frotté récemment pour lire la date. **1987**.', sets: ['plomb_1987'] },
      { id: 'cire', x: 400, y: 560, r: 20, label: 'Une tache de cire', text: 'De la cire blanche, écrasée entre les losanges de la tôle. Et un éclat de vitre de lanterne.', sets: ['cire_treuil'] },
      { id: 'quignon', x: 840, y: 540, r: 20, label: 'Deux quignons de pain', text: 'Posés côte à côte sur un mouchoir propre. Un seul est entamé. **Il en avait apporté un pour l’autre.**', sets: ['deux_pains'] }
    ] },
  { id: 'galerie', act: 2, place: 'galerie', title: 'Fouille minutée — la galerie nord', ill: 'rv_galerie', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Le vent remonte par les arcades : dans cinq minutes, le passage sera trop dangereux. Fouillez maintenant.', closed: 'Le vent est revenu dans la galerie : la grille est fermée. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'charrette', x: 430, y: 430, r: 36, zoom: 2, label: 'La charrette', text: 'De la paille propre dessus. Dessous, de la paille plus ancienne, avec une **tache brune**. On a retourné la litière.', sets: ['charrette_tache'] },
      { id: 'pas', x: 620, y: 580, r: 26, zoom: 3, label: 'Des traces de pas', text: 'Une seule personne. Dans chaque talon, **trois petits points** en triangle : des clous.', sets: ['pas_trois_clous'] },
      { id: 'laine', x: 250, y: 330, r: 22, zoom: 3, label: 'De la laine sur un clou', text: 'Un fil de laine blanche, à hauteur d’épaule. Les frères portent du brun. **Seul le prieur porte du blanc.**', sets: ['laine_blanche'] },
      { id: 'genoux', x: 780, y: 560, r: 26, zoom: 2, label: 'Deux ronds dans la poussière', text: 'Deux marques, côte à côte, au milieu du trajet. Celui qui poussait la charrette s’est arrêté **pour s’agenouiller**.', sets: ['pause_genoux'] },
      { id: 'vide', x: 880, y: 230, r: 34, zoom: 2, label: 'Une arcade ouverte', text: 'Cent quarante mètres. Il aurait suffi de pousser. Il ne l’a pas fait.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'coule', act: 1, name: 'Capuchon d’Anselme Corbier', desc: 'Laine brune, relevé en réalité augmentée au pied du clocher. Une tache bleue à l’épaule, des brins jaunes dans le dos.' },
  { id: 'montre', act: 1, name: 'Montre d’argent d’Anselme Corbier', desc: 'Montre de poche, gravée « A. C. 1979 », relevée dans la sacoche de Nino Tellier.' },
  { id: 'cle', act: 1, name: 'Clé de l’armoire d’Anselme Corbier', desc: 'Petite clé de fer, portée autour du cou, au bout d’une ficelle.' },
  { id: 'fil', act: 2, name: 'Fil cassé du câble', desc: 'Trois centimètres d’acier, fins comme une aiguille, avec du sang séché au bout.' },
  { id: 'manivelle', act: 2, name: 'Manivelle de secours', desc: 'Barre d’acier de 45 cm, tête à six côtés de 4 cm, 3,2 kg. Essuyée.' }
];

export const lab = [
  { item: 'coule', act: 1, delay: 7, title: 'Capuchon', sets: ['coule_graisse'], result: 'La tache est une **graisse bleue pour câble d’acier**. Les brins sont de la **paille**. Il n’y a ni l’une ni l’autre dans la cour du clocher. Le dos est **sec** : il n’a pas plu entre lui et la pierre.' },
  { item: 'montre', act: 1, delay: 5, title: 'Montre d’argent', sets: ['montre_juste'], result: 'Aucune empreinte, **pas même celles d’Anselme** : on l’a essuyée. Elle marche. Elle est **exactement à l’heure**. C’était la seule, sur le rocher, à pouvoir contredire la cloche.' },
  { item: 'fil', act: 2, delay: 5, title: 'Fil du câble', sets: ['fil_sang'], result: 'Du **sang humain**, frais de moins de vingt-quatre heures. **Ce n’est pas le groupe d’Anselme Corbier** : c’est celui de quelqu’un qui s’est coupé là. Il y en a assez pour l’unique **test ADN** de votre mallette.' },
  { item: 'manivelle', act: 2, delay: 8, title: 'Manivelle de secours', sets: ['manivelle_sang'], result: 'Dans l’angle de la tête, du sang du groupe d’Anselme Corbier : c’est l’arme. Elle a été essuyée avec un linge qui sentait… la **confiture de figue**.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Anselme Corbier', docName: 'Dr Yannis Colbert, institut médico-légal', from: 'Dans la vallée ; vous tenez le téléphone dans le cellier', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'rv_body', w: 1000, h: 640,
    intro: [L('colbert', 'Bonjour. J’ai le vertige, alors c’est vous qui serez là-haut, et moi en bas. J’ai le temps pour quatre examens : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'L’arrière de la tête', key: true, sets: ['plaie_hexagone'], lines: [L('colbert', 'Un seul coup. L’empreinte est nette : six côtés, comme un gros écrou. Le sol d’une cour n’a pas six côtés.')] },
      { id: 'cou', x: 270, y: 350, label: 'Le cou', key: true, item: 'cle', lines: [L('colbert', 'Une ficelle, et une clé au bout. Usée comme un galet. Il la touchait souvent. Trouvez ce qu’elle ouvre.')] },
      { id: 'dos', x: 520, y: 390, label: 'Le dos de l’habit', key: true, sets: ['paille_dos'], lines: [L('colbert', 'De la paille, plein le dos. Et une trace bleue à l’épaule. Il a voyagé, votre homme. Couché.')] },
      { id: 'mains', x: 640, y: 320, label: 'Les mains', key: true, sets: ['mains_cire'], lines: [L('colbert', 'De la cire sur les doigts. Pas de brûlure de corde. S’il s’était raccroché à une cloche de deux tonnes, il n’aurait plus de paumes.')] },
      { id: 'jambes', x: 760, y: 380, label: 'Les jambes', lines: [L('colbert', 'Pas une fracture. Quinze mètres de chute, et pas une fracture ? J’ai vu des miracles, mais jamais chez les morts.')] },
      { id: 'poche', x: 460, y: 300, label: 'La poche', lines: [L('colbert', 'Un quignon de pain ? Non, des miettes. Et une chaîne de montre, coupée. Quelqu’un était pressé.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'ribes', num: '03 53 48 81 00', name: 'Capitaine Nadège Ribes',
    scripts: [
      { when: { act: 3 }, lines: [L('ribes', 'La banque et le fabricant ont répondu : c’est dans vos dossiers. Ce panier… Je ne vous dis pas ce que je pense. Côme Daubrée accepte un dernier entretien, filmé. Interrompez-le quand il ment, pas avant. Et rejouez la nuit avec vos téléphones, en heure exacte.')] },
      { when: { act: 2 }, lines: [L('ribes', 'Une heure vingt. Une heure avant leur fameux coup de cloche ! Maintenant, trouvez-moi ces losanges. Et chaque fois qu’on vous donne une heure, demandez : quelle horloge ? Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('ribes', 'Un petit voleur, une montre volée, un vieux monsieur en bas d’un clocher. C’est trop facile. Regardez sous le corps. Comptez les psaumes. Et ne vous penchez pas.')] }
    ] },
  { id: 'colbert', num: '03 53 48 81 15', name: 'Dr Yannis Colbert (médecine légale)',
    scripts: [{ lines: [L('colbert', 'Colbert. Envoyez les photos de vos scellés depuis l’écran « Scellés et labo » : le laboratoire vous rappelle dès que le résultat tombe. Pour l’ADN, il n’y a qu’une seule cartouche dans la mallette, et c’est le Technicien qui la lance.')] }] },
  { id: 'diarra', num: '03 53 48 81 62', name: 'Fatou Diarra, éducatrice de Nino',
    scripts: [
      { when: { act: 3 }, lines: [L('diarra', 'Alors ce n’est pas lui. Je le savais, mais je voulais l’entendre. Vous savez qu’Anselme m’avait écrit ? Il demandait comment on fait pour adopter quelqu’un de 22 ans.')] },
      { lines: [L('diarra', 'Fatou Diarra. Nino a volé des autoradios, des vélos, un distributeur entier, une fois. Mais cette montre, il me l’a dessinée dans une lettre. On ne dessine pas ce qu’on veut voler. On dessine ce qu’on admire.')] }
    ] },
  { id: 'nino', num: '60 13', name: 'Nino Tellier',
    scripts: [
      { when: { flag: 'nino_libre' }, sets: ['nino_montre'], lines: [L('nino', 'Je suis sorti. Merci. J’ai pensé à un truc. La montre d’Anselme, elle donne la vraie heure. Si on recule le clocher et qu’on lui laisse sa montre, n’importe qui voit que ça colle pas. Moi, si je voulais tricher sur l’heure, c’est la première chose que j’enlèverais.')] },
      { lines: [L('sys', 'Ça sonne dans une chambre vide de l’hôtellerie : Nino Tellier est enfermé à la bibliothèque. Seule la capitaine peut demander qu’on le libère.')] }
    ] },
  { id: 'ambroise', num: '60 10', name: 'Père Ambroise', scripts: [{ lines: [L('ambroise', 'La maison vous est ouverte. Toutes les portes. … Presque toutes. La galerie nord est dangereuse. Demandez-moi avant.')] }] },
  { id: 'brandt', num: '60 16', name: 'Dr Agnès Brandt',
    scripts: [
      { when: { flag: 'z:retard' }, lines: [L('agnes', 'Quarante minutes… Alors toutes mes heures sont fausses depuis 1 h du matin. Le certificat, le registre, tout. Corrigez-les. Et corrigez aussi ce que j’ai dit sur ceux qui sont venus me voir.')] },
      { lines: [L('agnes', 'Infirmerie. Parlez doucement. J’ai une feuille de soins, une pompe et un vieux monsieur qui réclame la suite de son histoire.')] }
    ] },
  { id: 'come', num: '60 14', name: 'Côme Daubrée', scripts: [{ lines: [L('come', 'Économat ! Avez-vous mangé ? Je vous fais porter du pain et de la confiture. Si, si. On enquête mal le ventre vide.')] }] },
  { id: 'severin', num: '60 11', name: 'Séverin Maupas', scripts: [{ lines: [L('severin', 'Porterie, bonjour. Les visites sont suspendues. … Ah, c’est vous. Article 12 : on ne court pas dans le cloître. Je dis ça comme ça.')] }] },
  { id: 'simon', num: '60 21', name: 'Simon Carrère', scripts: [{ lines: [L('simon', 'Atelier. Le vent remonte. À 18 h, je coupe tout. Qui veut descendre descend avant.')] }] },
  { id: 'corbier', num: '60 15', name: 'Anselme Corbier', scripts: [{ lines: [L('sys', 'Ça sonne dans un clocher vide. Derrière la sonnerie, on entend l’horloge battre.')] }] },
  { id: 'treuil', num: '60 20', name: 'Chambre du treuil', scripts: [{ lines: [L('sys', 'Ça sonne longtemps. Un vieux téléphone mural, dans le noir, au bord du vide.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const RI = { from: 'ribes', fromName: 'Capitaine Nadège Ribes', num: '03 53 48 81 00' };
export const msgs = [
  { id: 'ribes_call', act: 1, trig: { after: 3 }, kind: 'call', ...RI,
    variants: [
      { if: 'ep9:solved', lines: [L('ribes', 'Nadège Ribes. La major Calvez m’a parlé de vous : le sous-marin, le café qui penche. Elle dit que vous savez faire parler les objets. Tant mieux : là-haut, les gens parlent peu.'), L('ribes', 'Un garçon est enfermé, la montre du mort était dans sa sacoche. Dernier panier à 18 h, après c’est trois jours de tempête. Le légiste : 03 53 48 81 15.')] },
      { lines: [L('ribes', 'Nadège Ribes. Personne n’a pu monter, personne n’a pu descendre : s’il y a un assassin, il vous a dit bonjour en arrivant.'), L('ribes', 'Un garçon est enfermé, la montre du mort était dans sa sacoche. Dernier panier à 18 h, après c’est trois jours de tempête. Le légiste : 03 53 48 81 15. Moi : 03 53 48 81 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'colbert', fromName: 'Dr Yannis Colbert (appel vidéo)', num: '03 53 48 81 15',
    text: 'Le Dr Colbert vous appelle en vidéo : entrez dans le cellier, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', ...RI,
    text: 'Le prieur a filmé la cour cette nuit, à ma demande, avant qu’on déplace le corps. Le panorama est dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour revoir l’endroit tel qu’il était. Relevez ce qui doit aller au labo.' },
  { id: 'diarra_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'diarra', fromName: 'Fatou Diarra', num: '03 53 48 81 62',
    text: 'Bonjour, je suis l’éducatrice de Nino Tellier. On me dit qu’il est enfermé. Il répare tout ce qu’il touche, vous savez. Même les gens. Vous pouvez m’appeler.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...RI,
    text: 'La capitaine Ribes appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'ambroise_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'ambroise', fromName: 'Père Ambroise (message vocal)', num: '60 10',
    lines: [L('ambroise', 'Ambroise Vidalenc. On me dit que vous vous intéressez à la galerie nord. Le vent y est traître. Il n’y a rien là-bas que de la paille. Je préférerais… Enfin. Vous ferez comme vous devez.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'come', from: 'ribes', fromName: 'Économat (vidéo)', num: '03 53 48 81 00',
    text: 'Côme Daubrée est assis à l’économat, caméra allumée. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'come_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'come', fromName: 'Côme Daubrée (message vocal)', num: '60 14',
    lines: [L('come', 'C’est Côme. Je vous ai préparé un panier pour la descente. Des confitures. Un pot chacun. Dites… À 18 h, vous allez vraiment tous descendre ? Ensemble ? Ce serait mieux… un par un. Peut-être. Ou demain. Voilà. C’est tout.')] },
  { id: 'wind_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...RI,
    text: '16 h. Mi-temps. Météo confirmée : le vent revient à 18 h précises. Après, plus personne ne bouge pendant trois jours.' },
  { id: 'wind_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...RI,
    text: '17 h 50. Dix minutes. Je vois le ciel arriver. Il me faut votre accusation complète.' },
  { id: 'wind_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...RI,
    text: '18 h. Le vent est là. Portez quand même votre accusation : je la prends par téléphone (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'TV CAUSSES', anchor: 'Clémence Roy', title: 'Édition spéciale : mort à Roquevent', ill: 'df_tv', params: { head: 'MORT À ROQUEVENT', sub: 'Le sonneur tombe du clocher', channel: 'TV CAUSSES' },
    ticker: ['Tempête : retour du vent prévu à 18 h', 'Un jeune homme enfermé à la bibliothèque du monastère', 'Saint-Luc : 120 pèlerins attendus mercredi'],
    lines: [L('roy', 'Drame au monastère de Roquevent. Frère Anselme, 71 ans, a été retrouvé mort cette nuit au pied du clocher.'), L('roy', 'Il serait tombé à 2 h 20, en se raccrochant à la corde de la grosse cloche. Toute la communauté l’a entendue sonner une fois, puis la pluie s’est mise à tomber.'), L('roy', 'Sa montre était dans la sacoche de son apprenti, Nino Tellier. Le jeune homme avait déjà été condamné pour vol. Depuis samedi soir, personne n’a pu monter ni descendre.')],
    claims: [
      { t: 'La grosse cloche a sonné un coup dans la nuit.', false: false, why: 'Vrai : tous l’ont entendue, y compris Nino (A01, A10).' },
      { t: 'Anselme est tombé au moment du coup de cloche.', false: true, why: 'Faux : la pierre est sèche sous lui, et il pleuvait déjà depuis longtemps (A03, A10).' },
      { t: 'La pluie a commencé après le coup de cloche.', false: true, why: 'Faux : au coup de cloche, il pleuvait déjà depuis trois quarts d’heure (A10).' },
      { t: 'La montre était dans la sacoche de l’apprenti.', false: false, why: 'Vrai : mais la sacoche était dans un atelier ouvert à tous (A03, A10).' },
      { t: 'Nino Tellier a volé cette montre.', false: true, why: 'Faux : rien ne le montre. L’atelier ne ferme pas (A06), et la montre est posée bien en vue (A03).' },
      { t: 'Le médecin a noté 2 h 20 comme heure du décès.', false: false, why: 'Vrai : mais sans aucune mesure, seulement à cause de la cloche (A02).' }
    ] },
  { act: 3, channel: 'TV CAUSSES', anchor: 'Clémence Roy', title: 'Édition spéciale : un meurtre au monastère', ill: 'df_tv', params: { head: 'UN MEURTRE AU MONASTÈRE', sub: 'La chute ne tient plus', channel: 'TV CAUSSES' },
    ticker: ['La gendarmerie parle d’un homicide', 'La fête de mercredi est-elle maintenue ?', 'Dernier panier à 18 h'],
    lines: [L('roy', 'Coup de théâtre à Roquevent : frère Anselme a été tué, et pas dans la cour. Il a été frappé dans la chambre du treuil, à l’autre bout du monastère.'), L('roy', 'Le père prieur affirme qu’il a quitté l’infirmerie vers 2 h pour aller se coucher. Le frère cellérier, blessé à la main, y était depuis 1 h 30, d’après le docteur.'), L('roy', 'Le monastère assure que la fête de mercredi aura lieu, et que le panier est parfaitement sûr. L’hôtelier jure que la cloche, elle, est toujours juste.')],
    claims: [
      { t: 'Anselme a été tué dans la chambre du treuil.', false: false, why: 'Vrai : c’est le seul sol à losanges (A12, B12, B09).' },
      { t: 'Le prieur a quitté l’infirmerie vers 2 h.', false: true, why: 'Faux : il est sorti après un appel, un peu avant 1 h 30 (B06).' },
      { t: 'Le cellérier était à l’infirmerie depuis 1 h 30.', false: true, why: 'Faux : c’est l’heure du cadran. Il est arrivé à 2 h 10, heure exacte (B06, A05).' },
      { t: 'La cloche est toujours juste.', false: true, why: 'Faux : cette nuit-là, elle a retardé de quarante minutes (A05, A09).' },
      { t: 'Les invités étaient enfermés à l’hôtellerie.', false: false, why: 'Vrai : ni porte, ni fenêtre, de 22 h 02 à 5 h 31 (B02).' },
      { t: 'Le corps a été déplacé.', false: false, why: 'Vrai : le légiste l’affirme (B01).' }
    ] }
];

// ---------- Trajets (frise, reconstitution). [a, b, aller, retour] ----------
const EDGES = [['treuil', 'clocher', 6], ['infirmerie', 'treuil', 5], ['clocher', 'infirmerie', 5], ['dortoir', 'treuil', 4], ['dortoir', 'clocher', 4], ['dortoir', 'infirmerie', 2], ['chapelle', 'treuil', 4], ['fournil', 'treuil', 5], ['fournil', 'dortoir', 2], ['porterie', 'treuil', 6], ['porterie', 'dortoir', 3], ['hotellerie', 'treuil', 7], ['hotellerie', 'porterie', 1], ['treuil', 'galerie', 1], ['clocher', 'pied', 1], ['treuil', 'pied', 18, 9]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) { const ids = Object.keys(d); for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j]; for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  for (const [a, b, m, back = m] of EDGES) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; } // les durées mesurées priment (charrette chargée)
  return d; }

// ---------- Frise de la nuit (heure exacte) ----------
const FP = [['treuil', 'Chambre du treuil'], ['galerie', 'Galerie nord'], ['pied', 'Pied du clocher'], ['clocher', 'Clocher'], ['infirmerie', 'Infirmerie'], ['dortoir', 'Dortoir'], ['hotellerie', 'Hôtellerie'], ['porterie', 'Porterie'], ['fournil', 'Fournil'], ['chapelle', 'Chapelle']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['01:20', '01:48', '02:10', '03:00'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
const locked = () => all(() => [pr('hotellerie', 2, 'ni la porte ni les fenêtres de l’hôtellerie n’ont bougé de 22 h 02 à 5 h 31 (B02).')]);
export const frise = {
  act: 2, slots: S, goal: ['corbier', 'come'],
  intro: 'Nuit du 14 au 15 octobre, **en heure exacte**, pas en heure du clocher : où était chacun ?',
  people: [['corbier', 'Anselme Corbier (la victime)'], ['come', 'Côme Daubrée'], ['ambroise', 'Ambroise Vidalenc'], ['nino', 'Nino Tellier'], ['agnes', 'Agnès Brandt'], ['severin', 'Séverin Maupas'], ['bertille', 'Bertille Sorano'], ['simon', 'Simon Carrère']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    corbier: row(['treuil', 'galerie', 'pied', 'pied'], {
      '01:20': [pr('treuil', 2, 'sa bougie s’est éteinte à 1 h 20 (A12, A14) sur la tôle à losanges du treuil (B12).', ['z:lieu'])],
      '01:48': [pr('galerie', 2, 'le corps est sur la charrette, partie à 1:39 pour 18 minutes (B02, A04, B11).')],
      '02:10': [pr('pied', 2, '1:39 + 18 minutes : il est au pied du clocher depuis 1:57 (B02, A04).', ['z:trajet'])],
      '03:00': [pr('pied', 1, 'la pierre est sèche sous lui : il est là depuis avant la pluie de 2:15 (A03, A08).')]
    }),
    come: row(['treuil', 'clocher', 'infirmerie', 'infirmerie'], {
      '01:20': [pr('treuil', 2, 'son sang est sur le câble (test ADN), et son lit est vide au tour de 1 h (B04).', ['adn_come']), pr('treuil', 3, 'coupure faite par un fil, graisse bleue dans la plaie (C09), lit vide au tour de 1 h (B04).')],
      '01:48': [pr('clocher', 3, 'il sort du treuil à 1:36 (B02), et la montre et l’aiguille le mènent au clocher (C08, A05), à 6 minutes.')],
      '02:10': [pr('infirmerie', 2, '1 h 30 au cadran, plus quarante minutes (B06, A05).', ['z:alibi'])],
      '03:00': [pr('infirmerie', 2, 'il ne quitte plus l’infirmerie jusqu’à la découverte (B06).')]
    }, { '01:20': cl('dortoir', 'la feuille du monastère'), '01:48': cl('infirmerie', 'la feuille du monastère'), '02:10': cl('infirmerie', 'la feuille du monastère'), '03:00': cl('infirmerie', 'la feuille du monastère') }),
    ambroise: row(['infirmerie', 'galerie', 'galerie', 'clocher'], {
      '01:20': [pr('infirmerie', 1, 'sa voix est sur la bande de l’infirmerie, de 1:19:50 à 1:21:40 (A07).')],
      '01:48': [pr('galerie', 2, 'lui seul a la clé de la grille (A06, B11), et la charrette roule depuis 1:39 (B02).')],
      '02:10': [pr('galerie', 3, 'il ramène la charrette vide : retour à pas longs dans la poussière (C12), 9 minutes après 1:57 (A04).')],
      '03:00': [pr('clocher', 3, 'appelé à 2:52 (C03), il n’est plus dans son lit (B04), et la cloche est tirée à 3:00 (C06).')]
    }, { '01:20': cl('infirmerie', 'son audition'), '01:48': cl('infirmerie', 'son audition'), '02:10': cl('dortoir', 'son audition'), '03:00': cl('dortoir', 'son audition') }),
    nino: row(['hotellerie', 'hotellerie', 'hotellerie', 'hotellerie'], locked(), all(() => cl('hotellerie', 'son audition'))),
    agnes: row(['infirmerie', 'infirmerie', 'infirmerie', 'infirmerie'], { '01:20': [pr('infirmerie', 1, 'sa voix est sur la bande de l’infirmerie (A07).')], '02:10': [pr('infirmerie', 2, 'elle soigne Côme (B06).')] }, all(() => cl('infirmerie', 'son audition', 2))),
    severin: row(['porterie', 'porterie', 'porterie', 'porterie'], all(() => [pr('porterie', 2, 'il joue aux échecs sur l’ordinateur de la porterie, sans pause, de 1:16 à 3:41 (B03).')]), all(() => cl('dortoir', 'son audition', 3))),
    bertille: row(['hotellerie', 'hotellerie', 'hotellerie', 'hotellerie'], locked(), all(() => cl('hotellerie', 'son audition', 2))),
    simon: row(['dortoir', 'fournil', 'fournil', 'dortoir'], { '01:20': [pr('dortoir', 2, 'il fait le tour du dortoir avec frère Ignace, de 1 h 15 à 1 h 25 (B04).')], '03:00': [pr('dortoir', 2, 'tour de 2 h au clocher : dortoir de 2 h 15 à 2 h 25, soit de 2:55 à 3:05 en heure exacte (B04, A05).')] }, all(() => cl('fournil', 'son audition (atelier, contre le fournil)', 2)))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'cloche', act: 2, a: 'nino', b: 'ambroise', title: 'Nino Tellier face au père Ambroise : le coup de cloche',
    intro: 'L’apprenti, sorti de la bibliothèque, et le prieur. L’un est accusé d’avoir poussé Anselme à 2 h 20. L’autre jure qu’il était dans son lit. Entre eux, une corde.',
    outro: 'Le père Ambroise joint les mains. Elles tremblent. Nino Tellier le regarde longtemps. « Vous m’avez enfermé, et vous saviez. »',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'J’étais enfermé. Je l’ai pas touché.', b: 'À 2 h 20, Anselme s’est raccroché à la corde. Nous l’avons tous entendu.',
        opts: [
          { t: 'Mon père, la pierre est sèche sous le corps, et il pleuvait déjà quand la cloche a sonné (A03, A10). Anselme était déjà mort. Qui a sonné ?', ok: true, requires: ['z:pluie'], sets: ['ambroise_corde'], reply: [L('ambroise', 'Le vent… Le vent, peut-être.'), L('nino', 'Deux tonnes de bronze ? Le vent fait « dong » une fois et rentre se coucher ?', true)] },
          { t: 'Nino, pourquoi aviez-vous volé des vélos ?', reply: [L('nino', 'Pour rouler.')] },
          { t: 'Mon père, dormez-vous bien d’habitude ?', reply: [L('ambroise', 'À mon âge, on somnole en attendant.')] }
        ] },
      { a: 'Les invités, on les enferme. Vous le savez, c’est votre règle.', b: 'Une serrure ne t’a jamais arrêté, mon garçon.',
        opts: [
          { t: 'Mon père, le tableau de sécurité est formel : ni la porte ni les fenêtres de l’hôtellerie n’ont bougé de 22 h 02 à 5 h 31 (B02).', ok: true, sets: ['nino_enferme'], reply: [L('ambroise', '… Je ne savais pas que le boîtier notait les fenêtres.'), L('nino', 'Moi si. J’ai changé la pile en juin.', true)] },
          { t: 'Nino, sauriez-vous ouvrir cette serrure ?', reply: [L('nino', 'En douze secondes. Mais je l’ai pas fait.')] },
          { t: 'Mon père, pourquoi enfermer vos invités ?', reply: [L('ambroise', 'Le vide, mon enfant. Le vide.')] }
        ] },
      { a: 'Et vous, vous étiez où ?', b: 'À l’infirmerie jusqu’à 2 h. Puis dans mon lit.',
        opts: [
          { t: 'Mon père, le docteur vous a vu sortir après un appel, un peu avant 1 h 30 (B06). Et au tour de 2 h, votre lit était vide (B04).', ok: true, requires: ['z:trajet'], sets: ['ambroise_absent'], reply: [L('ambroise', 'Je… On m’a appelé.'), L('nino', 'Qui ? Qui vous a appelé ?', true)] },
          { t: 'Mon père, que lisiez-vous à frère Placide ?', reply: [L('ambroise', 'L’histoire de trois bergers. Je peux vous la prêter.')] },
          { t: 'Nino, connaissez-vous l’infirmerie ?', reply: [L('nino', 'J’y ai réparé le poêle. Le vieux m’a appelé « docteur ».')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Perrine Achard, avocate de la défense', bonus: 3,
  intro: 'Avant que le vent ne coupe la liaison, une juge vous accorde dix minutes en vidéo. Me Perrine Achard, avocate de Côme Daubrée, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'La juge pose son stylo : « Les preuves concordent. L’accusé sera descendu dès que possible. » Elle hésite. « Par un autre moyen que ce panier. »',
  rounds: [
    { objection: '« Madame la juge, mon client était à l’infirmerie de 1 h 30 à 3 h 30. Le docteur l’a noté. Le coup de cloche est de 2 h 20. L’affaire est close. »',
      opts: [
        { t: 'Le cadran retardait de quarante minutes (A05, A09). Votre client est arrivé à 2 h 10, et le coup a été porté à 1 h 20 (A12, A14), confirmé par les capteurs : 1:20:42 (C06).', ok: true, reply: [L('avocat', 'Une horloge qui recule… Bien. Mais cela ne dit pas qui l’a touchée.')] },
        { t: 'Le docteur s’était assoupie.', reply: [L('avocat', 'Elle a lu l’heure à l’arrivée de mon client. Les yeux bien ouverts.')] },
        { t: 'Le docteur connaissait la victime.', reply: [L('avocat', 'Et alors ? Elle n’en mentira que moins.')] }
      ] },
    { objection: '« Mon client s’est coupé avec un verre, dans sa cellule. Un accident domestique. »',
      opts: [
        { t: 'Il avait l’air de mentir.', reply: [L('avocat', 'L’air ? Notez, madame la greffière : l’air.')] },
        { t: 'Il n’y a pas de verre dans les cellules (B12, C05). La coupure est celle d’un fil, avec de la graisse bleue dedans (C09) : elle n’existe que dans la chambre du treuil (B05).', ok: true, reply: [L('avocat', 'Hm. Un gobelet de bois. Évidemment.')] },
        { t: 'Il n’avait pas mal.', reply: [L('avocat', 'Quatre points de suture. Essayez.')] }
      ] },
    { objection: '« Un homme blessé à la main ne pousse pas un corps sur une charrette pendant dix-huit minutes ! »',
      opts: [
        { t: 'Il ne l’a pas poussé : appelé à 1:24:40 (C03), le père Ambroise a traversé la galerie nord, de 1:39 à 1:57 (B02, A04). Il est le seul à en avoir la clé (B11), et ses sandales ont trois clous (C12).', ok: true, reply: [L('avocat', 'Le prieur… Soit. Je vous l’accorde, et je n’en suis pas fière.')] },
        { t: 'Il est plus fort qu’il n’en a l’air.', reply: [L('avocat', 'Il porte des pots de confiture, madame la juge.')] },
        { t: 'La charrette roule toute seule, ça descend.', reply: [L('avocat', 'Le plan montre une galerie plate. Autre chose ?')] }
      ] },
    { objection: '« Enfin, pourquoi ? Mon client est l’homme le plus aimé de cette maison. Même la victime mangeait sa confiture. »',
      opts: [
        { t: 'Il voulait la montre en argent.', reply: [L('avocat', 'Un cellérier qui vole une montre pour la rendre deux heures après ?')] },
        { t: 'Il était jaloux du sonneur.', reply: [L('avocat', 'De ses horaires, peut-être ?')] },
        { t: 'Il a perdu les 148 000 € du câble (C01) et fabriqué la facture (C07, C11). Le câble date de 1987 (C02). Anselme lui laissait jusqu’à dimanche 9 h pour l’avouer, avant de faire monter 120 personnes (C04).', ok: true, reply: [L('avocat', 'Cent vingt… Je n’ai plus de question, madame la juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
const F = (t, k, tags, narr) => ({ t, ill: 'rv_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de la brigade de recherches de Vauclare. Avec Côme Daubrée, Ambroise Vidalenc, et la bougie d’Anselme Corbier.',
  witnesses: [],
  frames: [
    F('Vendredi 14 avril, 22 h 14', 'facture', ['acc:pourquoi', 'hint:mobile'], 'Un homme gentil taille une gomme au couteau à beurre. Il se dit qu’il remboursera. Il y croit presque.'),
    F('Samedi 7 octobre', 'cable', ['acc:pourquoi', 'hint:lettres'], 'Anselme brosse le câble. Sous la graisse, une date : 1987. Il compte les fils cassés, puis il recompte.'),
    F('Samedi 14 octobre, 21 h', 'bougie', ['hint:heure'], 'Trente centimètres de cire. Trois par heure. Une bougie, ça ne sait pas mentir.'),
    F('1 h 20', 'coup', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:arme', 'hint:lieu', 'frise:corbier:01:20', 'frise:come:01:20'], '« Tu vas le dire demain, et je serai assis à côté de toi. » Anselme se penche pour montrer le plomb. Un seul coup. La lanterne tombe. Il reste dix-sept centimètres.'),
    F('1 h 24', 'telephone', ['acc:complice', 'hint:complice', 'frise:ambroise:01:20'], 'À l’infirmerie, le téléphone coupe une histoire de bergers. « Mon père, il est tombé. Venez. Si on l’apprend, ils ferment la maison. »'),
    F('1 h 39', 'charrette', ['acc:mise', 'acc:complice', 'hint:trajet', 'frise:corbier:01:48', 'frise:ambroise:01:48', 'frise:ambroise:02:10'], 'Dix-huit minutes au bord du vide, au pas, à droite. À mi-chemin, le prieur s’arrête et s’agenouille.'),
    F('1 h 55', 'aiguille', ['acc:mise', 'hint:retard', 'hint:veille', 'frise:come:01:48'], 'Une main bleue de graisse pousse la grande aiguille à l’envers. En face, derrière une vitre, une femme pose son verre et se recouche.'),
    F('2 h 10', 'infirmerie', ['acc:qui', 'hint:alibi', 'frise:come:02:10'], '« Une heure et demie, docteur, je suis désolé. » Dehors, la première goutte de pluie hésite encore.'),
    F('3 h', 'cloche', ['acc:mise', 'acc:quand', 'hint:pluie', 'frise:ambroise:03:00', 'frise:corbier:03:00'], 'Un coup, un seul. Onze personnes l’entendent. Une seule sait pourquoi. Une autre a demandé qu’on le sonne.'),
    F('Avant 5 h', 'montre', ['acc:mise', 'acc:qui'], 'L’horloge est remise à l’heure. La montre, elle, n’en avait pas besoin. Il redescend en pleurant. Il pleure vraiment.'),
    F('Dimanche, 18 h', 'fin', ['chrono', 'acc:qui'], 'Le panier descend, chargé de pierres. À mi-hauteur, un bruit de harpe. Là-haut, onze personnes et une brigade regardent un bout de câble se balancer dans le vent.')
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le fil du câble', item: 'fil', delay: 12, cost: 10, power: 'morgue',
    intro: 'Votre mallette ne contient qu’une seule cartouche. Elle peut comparer le sang du fil à **une seule personne** : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez la chambre du treuil à la lampe.',
    candidates: [
      { id: 'come', name: 'Côme Daubrée', sub: 'Frère cellérier (salive prélevée à 14 h 10)', match: true, sets: ['adn_come'], result: '**Correspondance.** Le sang du fil est celui de Côme Daubrée. Il a moins de vingt-quatre heures.' },
      { id: 'ambroise', name: 'Ambroise Vidalenc', sub: 'Prieur (salive prélevée à 14 h 15)', result: `${no} Ce n’est pas Ambroise Vidalenc qui s’est coupé ici.` },
      { id: 'simon', name: 'Simon Carrère', sub: 'Mécanicien (salive prélevée à 14 h 20)', result: `${no} Simon Carrère a bien des coupures aux mains, mais aucune ne vient de ce fil.` },
      { id: 'nino', name: 'Nino Tellier', sub: 'Apprenti (salive prélevée à 14 h 25)', result: no },
      { id: 'severin', name: 'Séverin Maupas', sub: 'Frère hôtelier (salive prélevée à 14 h 30)', result: no },
      { id: 'corbier', name: 'Anselme Corbier', sub: 'La victime', result: `${no} Ce n’est pas le sang de la victime. Quelqu’un d’autre s’est blessé.` }
    ] }
];

// 2. Réalité augmentée : la cour telle qu'elle était dans la nuit.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 620.
export const ar = [
  { id: 'cour', act: 1, title: 'Réalité augmentée — la cour du clocher, cette nuit', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par le père prieur, à la demande de la gendarmerie — dimanche 15 octobre, avant l’aube', atShort: 'Cette nuit',
    intro: 'Depuis cette nuit, tout a été lavé et rangé. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de la nuit se superpose à la cour.',
    now: { ill: 'rv_ar', params: { t: 'now' } }, then: { ill: 'rv_ar', params: { t: 'then' } },
    hot: [
      { id: 'grille', x: 580, y: 440, r: 80, key: true, label: 'La grille de la galerie nord', text: 'Fermée à clé. Mais au pied de la grille, dans une flaque, flottent des **brins de paille**. Quelqu’un est passé par là avant la pluie.', sets: ['grille_paille'] },
      { id: 'puits', x: 960, y: 600, r: 80, label: 'Le puits', text: 'La margelle est trempée. Un seau, une chaîne. Il ne manque rien, et rien n’a été jeté dedans.' },
      { id: 'capuchon', x: 1380, y: 620, r: 80, key: true, label: 'Le capuchon', text: 'Une tache **bleue** à l’épaule, et de la paille plein le dos. Placé sous scellé « capuchon ».', item: 'coule' },
      { id: 'pierre', x: 1700, y: 620, r: 80, key: true, label: 'Le bord du corps', text: 'La cour brille de pluie. Mais une ligne claire suit le bord du corps : **dessous, c’est sec**.', sets: ['pierre_seche'] },
      { id: 'cadran', x: 2050, y: 400, r: 80, label: 'Le cadran du clocher', text: 'Grand comme une roue de moulin, éclairé par-derrière. De la cour, de l’infirmerie et de l’hôtellerie, on ne voit que lui.', sets: ['cadran_vu'] },
      { id: 'atelier', x: 2420, y: 500, r: 80, key: true, label: 'La porte de l’atelier', text: 'Grande ouverte. Il n’y a même pas de serrure. Sur l’établi, la sacoche, et la montre posée dessus. Placée sous scellé « montre ».', item: 'montre' }
    ] }
];

// 3. Plan du monastère en 3D : étages, clés ; qui pouvait passer où sans être vu.
export const plan3d = [
  { id: 'monastere', act: 2, title: 'Roquevent en 3D', w: 600, h: 400,
    intro: 'Faites tourner le monastère. En rouge, les endroits où il y avait toujours quelqu’un cette nuit-là. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'toujours quelqu’un pour vous voir', avoid: 'sans passer devant un témoin', avoidShort: 'sans témoin', unseen: 'sans être vu de personne', hub: 'Tourner le monastère : trois niveaux, galerie nord, clés et portes' },
    floors: [{ id: 'bas', name: 'Rez-de-chaussée' }, { id: 'mil', name: 'Premier étage' }, { id: 'haut', name: 'Haut du clocher' }],
    rooms: [
      { id: 'galerie', floor: 'bas', name: 'Galerie nord', short: 'Galerie nord', x: 130, y: 20, w: 330, h: 45, blind: true },
      { id: 'treuil', floor: 'bas', name: 'Chambre du treuil', short: 'Treuil', x: 20, y: 20, w: 100, h: 120 },
      { id: 'cour', floor: 'bas', name: 'Cour du clocher', short: 'Cour', x: 470, y: 20, w: 110, h: 130 },
      { id: 'cloitre', floor: 'bas', name: 'Cloître', short: 'Cloître', x: 200, y: 160, w: 200, h: 100, blind: true },
      { id: 'infirmerie', floor: 'bas', name: 'Infirmerie', short: 'Infirmerie', x: 200, y: 75, w: 120, h: 75, cam: true },
      { id: 'chapelle', floor: 'bas', name: 'Chapelle', short: 'Chapelle', x: 330, y: 75, w: 130, h: 75, cam: true },
      { id: 'atelier', floor: 'bas', name: 'Atelier, bas du clocher', short: 'Atelier', x: 470, y: 160, w: 110, h: 100 },
      { id: 'fournil', floor: 'bas', name: 'Fournil', short: 'Fournil', x: 200, y: 270, w: 120, h: 90, cam: true },
      { id: 'porterie', floor: 'bas', name: 'Porterie', short: 'Porterie', x: 330, y: 270, w: 130, h: 90 },
      { id: 'dortoir', floor: 'mil', name: 'Dortoir des frères', short: 'Dortoir', x: 60, y: 160, w: 340, h: 100 },
      { id: 'hotellerie', floor: 'mil', name: 'Hôtellerie', short: 'Hôtellerie', x: 330, y: 270, w: 250, h: 90 },
      { id: 'horloge', floor: 'haut', name: 'Horloge et corde de la cloche', short: 'Horloge', x: 470, y: 160, w: 110, h: 100 }
    ],
    doors: [
      { id: 'd_treuil', floor: 'bas', a: 'treuil', b: 'cloitre', x: 160, y: 150, who: ['come', 'ambroise', 'simon'], label: 'Porte du treuil, côté cloître (clé)', note: 'fermée à clé en permanence' },
      { id: 'd_galtr', floor: 'bas', a: 'treuil', b: 'galerie', x: 125, y: 42, kind: 'secours', short: 'Grille ouest', who: ['ambroise'], label: 'Porte de la galerie nord, côté treuil (clé unique)' },
      { id: 'd_galco', floor: 'bas', a: 'galerie', b: 'cour', x: 465, y: 42, kind: 'secours', short: 'Grille est', who: ['ambroise'], label: 'Grille de la galerie nord, côté cour (clé unique)' },
      { id: 'd_inf', floor: 'bas', a: 'infirmerie', b: 'cloitre', x: 260, y: 155, who: 'all', label: 'Porte de l’infirmerie' },
      { id: 'd_chap', floor: 'bas', a: 'chapelle', b: 'cloitre', x: 370, y: 155, who: 'all', label: 'Porte de la chapelle' },
      { id: 'd_four', floor: 'bas', a: 'fournil', b: 'cloitre', x: 260, y: 265, who: 'all', label: 'Porte du fournil' },
      { id: 'd_port', floor: 'bas', a: 'porterie', b: 'cloitre', x: 370, y: 265, who: 'all', label: 'Porte de la porterie' },
      { id: 'd_atel', floor: 'bas', a: 'atelier', b: 'cloitre', x: 435, y: 210, who: 'all', label: 'Passage du cloître à l’atelier', note: 'jamais fermé' },
      { id: 'd_cour', floor: 'bas', a: 'atelier', b: 'cour', x: 525, y: 155, who: 'all', label: 'Porte de l’atelier, vers la cour', note: 'pas de serrure' },
      { id: 'd_dort', floor: 'mil', a: 'dortoir', b: 'cloitre', x: 220, y: 210, who: 'all', label: 'Escalier du dortoir' },
      { id: 'd_hot', floor: 'mil', a: 'hotellerie', b: 'porterie', x: 395, y: 315, who: ['severin'], label: 'Porte de l’hôtellerie (clé de l’hôtelier)', note: 'fermée de 22 h 02 à 5 h 31' },
      { id: 'd_horl', floor: 'haut', a: 'horloge', b: 'atelier', x: 525, y: 210, who: 'all', label: 'Escalier du clocher', note: 'quarante marches' }
    ],
    cams: [{ floor: 'bas', x: 260, y: 80, cone: 'M260,80 L206,146 L314,146 Z' }, { floor: 'bas', x: 395, y: 80, cone: 'M395,80 L336,146 L454,146 Z' }, { floor: 'bas', x: 260, y: 355, cone: 'M260,355 L206,276 L314,276 Z' }],
    people: [
      { id: 'come', name: 'Côme Daubrée' }, { id: 'ambroise', name: 'Ambroise Vidalenc' }, { id: 'simon', name: 'Simon Carrère' }, { id: 'severin', name: 'Séverin Maupas' }, { id: 'nino', name: 'Nino Tellier' }
    ],
    finds: [
      { id: 'f_come', who: 'come', from: 'dortoir', to: 'treuil', avoid: true, sets: ['plan_come'], label: 'De sa cellule, Côme rejoint la chambre du treuil sans croiser personne', text: 'Le cloître est noir, et tout le monde est à l’abri : 4 minutes (A04), et la clé (A06).' },
      { id: 'f_horloge', who: 'come', from: 'treuil', to: 'horloge', avoid: true, sets: ['plan_horloge'], label: 'De la chambre du treuil à l’horloge, aucune porte fermée', text: 'Par le cloître et l’atelier : 6 minutes (A04). N’importe qui peut monter à l’horloge.' },
      { id: 'f_galerie', who: 'ambroise', from: 'treuil', to: 'cour', avoid: true, sets: ['plan_galerie'], label: 'La galerie nord mène tout droit au pied du clocher', text: 'Un corps peut traverser le monastère sans passer sous une seule fenêtre : 18 minutes à la charrette (A04, B11). Une seule personne a la clé.' },
      { id: 'f_nino', who: 'nino', from: 'hotellerie', to: 'treuil', avoid: false, none: true, sets: ['plan_nino'], label: 'Nino Tellier ne peut pas atteindre la chambre du treuil', text: 'Deux portes fermées, aucune clé (A06). Et la première n’a pas bougé de la nuit (B02).' }
    ] }
];

// 4. Appel de la capitaine : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la capitaine', from: 'ribes', fromName: 'Capitaine Nadège Ribes', num: '03 53 48 81 00',
    intro: [L('ribes', 'Ribes. Je suis au pied du rocher, j’ai le vent dans l’oreille. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('ribes', 'Bien. Je m’en occupe. Et reculez un peu du bord, je vous vois d’ici.')],
    questions: [
      { q: 'D’abord l’heure. Tout le monde me parle d’un coup de cloche à 2 h 20. J’écris quoi ?',
        opts: [
          { t: 'Qu’il a été frappé à 1 h 20 : la bougie s’est éteinte à 17 cm. Et l’horloge du clocher a retardé de quarante minutes.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('ribes', 'Une bougie plus fiable qu’un clocher. J’adore ce métier. J’envoie quelqu’un lire les capteurs de la falaise, pour cette minute-là.')], fx: '+3 pts' },
          { t: '2 h 20, au coup de cloche.', min: 15, reply: [L('ribes', 'Vous êtes sûrs ? Alors je fais revérifier tous les alibis de 2 h 20. Vous perdez un quart d’heure.')], fx: 'tous les alibis sont revérifiés' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('ribes', 'Là-haut, personne ne sait jamais l’heure. J’attendais mieux de vous.')] }
        ] },
      { q: 'Le petit Tellier. Il est enfermé depuis l’aube. Je le laisse là, ou je dis au prieur de le libérer ?',
        opts: [
          { t: 'Libérez-le : l’hôtellerie n’a pas bougé de 22 h 02 à 5 h 31, et il n’a aucune clé.', ok: true, gain: 3, sets: ['nino_libre'], reply: [L('ribes', 'D’accord. J’appelle le prieur. Et vous, appelez le petit, poste 60 13 : il aura peut-être une idée, maintenant.')], fx: 'Nino Tellier devient joignable' },
          { t: 'Laissez-le enfermé jusqu’à ce soir, par prudence.', pts: 2, reply: [L('ribes', 'Comme vous voudrez. Il ne parlera plus à personne avant ce soir.')] },
          { t: 'Gardez-le : la montre était dans sa sacoche.', pts: 8, reply: [L('ribes', 'Dans un atelier sans serrure ? J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose. Je peux demander à la banque un dossier complet, un seul, avant 18 h. Sur qui ?',
        opts: [
          { t: 'Sur Côme Daubrée : son alibi commence à 2 h 10, pas à 1 h 30, et c’est lui qui a mis le mécanicien en congé la semaine du câble.', ok: true, gain: 3, min: -10, sets: ['dossier_come'], reply: [L('ribes', 'Le monsieur aux confitures ? Bien. J’appelle aussi le fabricant du câble. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur le Dr Brandt : elle s’est trompée d’heure.', min: 10, reply: [L('ribes', 'Sa voix est sur la bande de 1 h 20 ! Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Séverin Maupas : son lit était vide.', min: 10, reply: [L('ribes', 'Il jouait aux échecs, votre moine. Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['treuil', 'Chambre du treuil'], ['clocher', 'Clocher'], ['pied', 'Pied du clocher'], ['infirmerie', 'Infirmerie'], ['dortoir', 'Dortoir'], ['porterie', 'Porterie']];
const WE = EDGES.filter(([a, b]) => !(a === 'clocher' && b === 'pied')); // la reconstitution garde la charrette et le cloître séparés
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 1 h 15 – 2 h 15', scale: 2, start: '01:15', end: '02:15',
    intro: 'Le cellérier, le prieur et l’hôtelier, **en heure exacte**. Les trajets prennent le temps du plan (A04) : par la galerie nord, 18 minutes à l’aller avec la charrette chargée, 9 au retour.',
    cast: [{ id: 'come', name: 'Côme Daubrée' }, { id: 'ambroise', name: 'Ambroise Vidalenc' }, { id: 'severin', name: 'Séverin Maupas' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id), WE)),
    starts: { come: 'treuil', ambroise: 'infirmerie', severin: 'porterie' },
    tests: [
      { id: 't_come', c: 'come', goal: true, sets: ['walk_come'], title: 'Côme Daubrée peut-il être dans la chambre du treuil à 1 h 36, au clocher à 1 h 55 et à l’infirmerie à 2 h 10 ?',
        need: [{ at: '01:36', place: 'treuil' }, { at: '01:55', place: 'clocher' }, { at: '02:10', place: 'infirmerie' }],
        okText: 'Possible, et il lui reste treize minutes au clocher : largement assez pour une aiguille et une montre.', koText: 'Pas réalisé dans cette scène : quittez le treuil juste après 1 h 36, et le clocher avant 2 h 05.' },
      { id: 't_ambroise', c: 'ambroise', goal: true, sets: ['walk_ambroise'], title: 'Ambroise Vidalenc peut-il être à l’infirmerie à 1 h 25, dans la chambre du treuil à 1 h 31, au pied du clocher à 1 h 57 et de retour au treuil à 2 h 08 ?',
        need: [{ at: '01:25', place: 'infirmerie' }, { at: '01:31', place: 'treuil' }, { at: '01:57', place: 'pied' }, { at: '02:08', place: 'treuil' }],
        okText: 'Possible, à la minute près : le corps est à terre dix-huit minutes avant la pluie.', koText: 'Pas réalisé dans cette scène : quittez l’infirmerie juste après 1 h 25, le treuil avant 1 h 39 et la cour avant 1 h 59.' },
      { id: 't_severin', c: 'severin', goal: false, title: 'Séverin Maupas peut-il jouer un coup à la porterie à 1 h 19 et frapper dans la chambre du treuil à 1 h 20 ?',
        need: [{ at: '01:19', place: 'porterie' }, { at: '01:20', place: 'treuil' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 6 minutes, et il rejoue un coup à 1 h 21. Séverin Maupas est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'come', act: 3, suspect: 'come', title: 'Interrogatoire filmé : Côme Daubrée', bonus: 5, missPts: 2, missMin: 3,
    intro: 'L’économat, une caméra, une chaise. Le frère cellérier répète sa version en souriant. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['come_aveu', 'come_absent', 'come_coupure', 'come_cable'],
    deck: [['B04', 'Feuille des tours de vent'], ['adn_come', 'Résultat du test ADN'], ['C09', 'Registre des soins'], ['B12', 'Guide de l’hôte'], ['C05', 'Fouille chez frère Côme'], ['C02', 'Le certificat et le câble'], ['C07', 'La facture et le démenti'], ['C13', 'Page arrachée du carnet'],
      ['A08', 'Relevé de la station météo'], ['B11', 'Fiche de la charrette'], ['C12', 'Empreintes de la galerie nord'], ['B03', 'Partie d’échecs en ligne'], ['A07', 'Bande de l’infirmerie']],
    early: [L('come', 'Attendez, attendez, je n’ai pas fini. Un biscuit ?')],
    late: [L('sys', 'Trop tard : il a déjà enchaîné, tout sourire. Faites-le reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Les nuits de vent, je mets ma couverture sur la tête. Je suis un peureux, tout le monde le sait.', lie: 'À une heure du matin, je dormais dans mon lit, comme un enfant.', proof: ['B04'],
        bad: [L('come', 'C’est intéressant, mais je ne vois pas le rapport avec mon lit.')] },
      { pre: 4, window: 9, pre_t: 'Je me suis levé pour boire. Je suis maladroit, vous savez. Il y a toujours quelque chose qui tombe.', lie: 'Mon verre s’est cassé dans ma main. C’est comme ça que je me suis coupé.', proof: ['adn_come', 'C09', 'B12', 'C05'],
        bad: [L('come', 'Cela ne parle pas de ma main, il me semble.')] },
      { pre: 4, window: 9, pre_t: 'Mercredi, ils seront cent vingt. Des familles. Des petits. Je leur ai fait des sablés.', lie: 'Et ils monteront sans crainte : notre câble est neuf depuis avril.', proof: ['C02', 'C07', 'C13'],
        bad: [L('come', 'Vous n’aimez pas les sablés ?')] }
    ],
    confession: [
      L('come', '… C’était pour la maison. On m’avait dit : le double en six mois. J’ai pensé au câble, et au toit, et à une chambre chauffée pour Placide. En septembre, il restait trois cent dix euros.'),
      L('come', 'J’avais écrit une lettre. Je l’ai relue, et j’ai fait de la confiture. J’en ai fait beaucoup, cet automne.'),
      L('come', 'Anselme avait apporté deux morceaux de pain. Il a dit : « Tu vas le dire demain, et je serai assis à côté de toi. » Si seulement il avait crié. On peut répondre à quelqu’un qui crie.'),
      L('come', 'Ce matin, je vous ai regardés monter. Tous, dans le panier. Je comptais les tours de roue. J’ai prié pour que le câble tienne. Et j’ai prié pour qu’il casse. Voilà ce que je suis devenu.')
    ] }
];
