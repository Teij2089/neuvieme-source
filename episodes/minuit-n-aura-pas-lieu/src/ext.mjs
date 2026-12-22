// Minuit n'aura pas lieu — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// fouille minutée), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la commandante,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  octave: { pitch: 0.72, rate: 0.92 }, heloise: { pitch: 1.05, rate: 1.1 }, casimir: { pitch: 0.82, rate: 0.88 }, idriss: { pitch: 1.05, rate: 1.12 },
  solange: { pitch: 1.12, rate: 0.88 }, margot: { pitch: 1.18, rate: 1.12 }, gaspard: { pitch: 1.02, rate: 1.06 },
  roque: { name: 'Commandante Sybille Roque', pitch: 1, rate: 1.04 }, delcourt: { name: 'Dr Nathan Delcourt', pitch: 0.88, rate: 0.98 },
  beaudoin: { name: 'Achille Beaudoin', pitch: 0.75, rate: 0.85 }, labo: { name: 'Laboratoire de Saint-Ombre', pitch: 1, rate: 1.05 },
  garance: { name: 'Paulette Garance', pitch: 1.12, rate: 0.95 }, avocat: { name: 'Me Hector Vannier', pitch: 0.9, rate: 1 },
  ferrand: { name: 'Lila Ferrand (TV Ombre)', pitch: 1.1, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'lancer les fouilles minutées (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez le groupe. Vous seul pouvez lancer une fouille minutée. Vous êtes entré le premier dans le palais, et quelqu’un vous a serré la main. La gauche.',
      secret: 'Octave Delorme vous a accueilli, les yeux rouges : **« On ne devrait pas mourir d’un coup de clé, un soir de fête. »** À cette heure-là, tout le monde parlait d’un coup de canne. Personne n’avait parlé d’une clé.' },
    { id: 'scientifique', icon: '●', name: 'Technicien', power: ['morgue'], powerText: 'entrer au poste de secours, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul entrez au poste de secours, tenez le téléphone pour le Dr Delcourt et pouvez lancer l’unique test ADN de votre mallette.',
      secret: 'Le Dr Delcourt vous a dit au téléphone, sans l’écrire : **« Il avait une pastille pour la voix dans la bouche. À moitié fondue. Pour un homme qui ne parle jamais, c’est curieux. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Confident', power: ['proximite'], powerText: 'recevoir les confidences des gens du palais.',
      brief: 'Tout le monde vous parle volontiers. En arrivant, vous avez apporté une carotte au lapin Dimanche.',
      secret: 'Casimir Lentz vous a confié, à voix basse : **« À midi, Achille m’a dit : “Ce soir, j’ouvre la bouche.” J’ai cru qu’il allait chez le dentiste. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les téléphones, les automates, les enregistreurs et les comptes.',
      brief: 'Vous croisez les données : téléphones, portes, comptes, mesures. Il y a dix jours, vous teniez l’accueil du commissariat.',
      secret: 'Un grand monsieur est venu à votre guichet. Il ne parlait pas. Il a posé six enveloppes devant vous et il a écrit : **« Comment on retrouve des gens qui n’existent pas ? »** Vous lui avez dit de repasser après les fêtes. Vous venez de reconnaître son visage.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '20:00', minutes: 240, label: 'Les portes s’ouvrent à minuit', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant minuit, heure où les portes s’ouvrent, avec des événements (appel de la commandante, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À minuit, la juge rouvre les portes et six cents masques s’en vont. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant minuit',
  end: { short: 'Les portes sont ouvertes', label: 'Accusation après minuit', penalty: 15, text: 'Votre accusation est arrivée après minuit : les portes sont ouvertes. Six cents personnes ont enlevé leur masque et sont parties en même temps. L’une d’elles a tenu la porte aux autres, avec une très belle voix.' }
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
    { ep: 10, title: 'Épisode 10 — La cloche a menti' }
  ],
  bonus: [{ if: 'ep10:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du palais (en coupe) ----------
export const map = {
  title: 'Le palais Orphéa, en coupe', w: 1000, h: 680, ill: 'or_carte',
  places: [
    { id: 'coupole', name: 'Coupole', short: 'Coupole', icon: '☾', x: 500, y: 70, sub: 'Idriss Benhaddou', pieces: ['B05', 'B13'],
      desc: 'Vingt-deux mètres de vide, des échelles, et une lune de trois mètres emballée dans un drap. Quelqu’un a écrit dessus : « NE PAS REGARDER ».' },
    { id: 'bureau', name: 'Bureau de la direction', short: 'Direction', icon: '✉', x: 290, y: 175, sub: 'Héloïse Vautrin', pieces: ['A07', 'A13'],
      desc: 'Trois téléphones, une pile de factures, une baie vitrée au-dessus de la salle. D’ici, on voit tout. De loin.' },
    { id: 'regie', name: 'Régie', short: 'Régie', icon: '☰', x: 730, y: 175, sub: 'Firmin Aubry, régisseur', pieces: ['A04', 'A06', 'A09', 'B02', 'B04', 'C03'],
      desc: 'Des boutons, des horloges, des crayons bien taillés. Firmin Aubry note tout, même l’heure à laquelle vous entrez.',
      actions: [{ id: 'aubry', label: 'Parler à Firmin Aubry', name: 'Firmin Aubry', kind: 'meet', when: { act: 1 }, sets: ['aubry_miel'], feed: 'a parlé au régisseur',
        lines: [L('narr', 'Firmin Aubry pose son crayon : « Octave et Achille, je les ai toujours connus ensemble. L’un oubliait ses clés, l’autre les ramassait. L’un parlait, l’autre souriait. Ce soir, Octave m’a demandé trois fois l’heure. Il ne demande jamais l’heure. Il la dit. »')] }] },
    { id: 'loge_octave', name: 'Loge d’Octave Delorme', short: 'Loge d’Octave', icon: '♪', x: 420, y: 290, act: 3, sub: 'Fouille terminée', pieces: ['C05', 'C09', 'C10', 'C11', 'C13'],
      desc: 'Du miel, du thym, vingt-deux ans d’affiches. Sur toutes, il y a deux hommes. Sur aucune, on ne voit le visage du second.' },
    { id: 'couloir', name: 'Couloir des loges', short: 'Couloir', icon: '⚒', x: 625, y: 290, act: 2, sub: 'Fouille minutée', lock: { flag: 'z:trajet', text: 'Il faut une raison solide de fouiller : résolvez l’énigme « La malle voyage » (acte II).' }, pieces: ['B11'],
      desc: 'Un tapis usé, des patères, la porte du monte-charge. Et une grosse malle marquée C. L., que personne n’a osé ouvrir.' },
    { id: 'loge', name: 'Loge d’Achille Beaudoin', short: 'Loge d’Achille', icon: '★', x: 830, y: 290, sub: 'Où on l’a trouvé', pieces: ['A01', 'A02', 'A12', 'A14'],
      desc: 'Une petite pièce très bien rangée. Quarante œillets séchés dans un cadre, un par réveillon. Il reste une place.' },
    { id: 'salon', name: 'Salon bleu', short: 'Salon bleu', icon: '♠', x: 265, y: 420, sub: 'Casimir Lentz', pieces: ['A10', 'B03'],
      desc: 'Quarante fauteuils, une scène grande comme un tapis. Un magicien y attend, un lapin sur les genoux.' },
    { id: 'scene', name: 'Grande scène', short: 'Scène', icon: '⚑', x: 500, y: 420, sub: 'Réalité augmentée', pieces: ['A03', 'B12'],
      desc: 'Une arche graduée pour mesurer les enfants, un micro, deux ronds de lumière. Pointez votre téléphone pour revoir l’endroit tel qu’il était à 19 h (écran « Réalité augmentée »).' },
    { id: 'casier', name: 'Casier d’Achille Beaudoin', short: 'Casier', icon: '⌘', x: 700, y: 420, act: 2, sub: 'En coulisses', lock: { item: 'cle', text: 'Le casier d’Achille est fermé. Il portait la clé autour du cou, avec le Rebours.' }, pieces: ['C04'],
      desc: 'Une écharpe, une petite cuillère, un paquet d’enveloppes retenu par un élastique. Quelqu’un a déjà essayé de forcer la porte.' },
    { id: 'infirmerie', name: 'Poste de secours', short: 'Secours', icon: '✚', x: 880, y: 420, sub: 'Réservé au Technicien', lock: { role: 'morgue', text: 'Accès réservé au Technicien.' }, pieces: ['B01'],
      desc: 'Un drap blanc sur une longue table. Au pied, un chapeau étoilé, posé bien droit. L’infirmier n’a pas osé le ranger.' },
    { id: 'cuisines', name: 'Cuisines', short: 'Cuisines', icon: '♨', x: 270, y: 580, sub: 'Margot Estève', pieces: ['A08', 'B07'],
      desc: 'Un gâteau de douze étages, gardé comme un coffre-fort. Ça sent la framboise. Et un peu le carton.' },
    { id: 'dessous', name: 'Dessous de piste', short: 'Sous la piste', icon: '⚙', x: 500, y: 580, act: 2, sub: 'Dans le noir', pieces: ['B08', 'B09'],
      desc: 'Un tambour de bois grand comme un manège, arrêté net. Un pilier, un mur d’outils, un engrenage. Les ampoules sont mortes. Prenez votre lampe.' },
    { id: 'costumes', name: 'Réserve des costumes', short: 'Costumes', icon: '✂', x: 730, y: 580, sub: 'Solange Mirabel', pieces: ['A05', 'B06', 'B10', 'C06', 'C12'],
      desc: 'Huit cents habits alignés dans la pénombre. On dirait une foule qui attend qu’on lui dise d’entrer.' },
    { id: 'guichet', name: 'Guichet de la tombola', short: 'Guichet', icon: '▣', x: 95, y: 470, sub: 'Gaspard Vautrin', pieces: ['C08'],
      desc: 'Un kiosque de verre, tout seul sur l’esplanade gelée. Au-dessus, en ampoules : « ET SI C’ÉTAIT VOUS ? »' },
    { id: 'ville', name: 'Saint-Ombre', short: 'La ville', icon: '⌂', x: 95, y: 260, sub: 'Commissariat, banque, imprimeur', pieces: ['A11', 'C01', 'C02', 'C07'],
      desc: 'Des fenêtres allumées, des gens qui se dépêchent, un bouquet à la main. Eux aussi, ils attendent minuit.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, fouille minutée ----------
export const scenes = [
  { id: 'loge', act: 1, place: 'loge', title: 'La loge de Monsieur Minuit', ill: 'or_scene_loge', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'miroir', x: 500, y: 180, r: 30, zoom: 3, label: 'Une petite carte, au coin du miroir', text: '« **Bonsoir. Je m’appelle Achille.** » La même phrase, écrite douze fois, de plus en plus droite. On dirait un homme qui apprend une langue.', sets: ['carte_miroir'] },
      { id: 'tapis', x: 560, y: 560, r: 30, zoom: 2, label: 'Le tapis', text: 'Une seule tache, à peine plus grande qu’une pièce. Un homme frappé ici en aurait laissé dix fois plus. **On l’a posé là après.**', sets: ['tapis_propre'] },
      { id: 'roues', x: 860, y: 520, r: 28, zoom: 3, label: 'Des traces de roues, à la porte', text: 'Deux lignes fines dans la poussière, et quelques **brins rouges**. La malle est venue jusqu’ici. Elle n’est pas repartie.', sets: ['roues_loge'] },
      { id: 'cartes', x: 250, y: 350, r: 28, zoom: 3, label: 'Six cartes de vœux', text: 'Six enveloppes, six noms, le même tampon sur chacune : « Inconnu à cette adresse ». Il a gardé les timbres.', sets: ['six_cartes'] },
      { id: 'pancarte', x: 880, y: 250, r: 26, zoom: 2, label: 'La pancarte de la porte', text: '« Ne pas déranger. » Elle est accrochée **dehors**. Achille, lui, laissait toujours sa porte ouverte.' }
    ] },
  { id: 'dessous', act: 2, place: 'dessous', dark: true, beam: 15, title: 'Sous la piste, dans le noir', ill: 'or_dessous', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'gant', x: 690, y: 260, r: 20, label: 'Un bout de tissu dans l’engrenage', text: 'Un morceau de gant blanc, coincé entre deux dents. Il est **rouge sur un bord**. Placé sous scellé « lambeau ».', item: 'lambeau' },
      { id: 'cle', x: 850, y: 200, r: 24, label: 'La clé à croissant', text: 'Pointes à gauche, alors que sa silhouette peinte regarde à droite. Dans le creux du croissant, une **ligne sombre**. Placée sous scellé « clé à croissant ».', item: 'croissant' },
      { id: 'planche', x: 330, y: 300, r: 22, label: 'Le bord de la planche 24', text: 'Une demi-tache. L’autre moitié est sur le pilier, juste en face… quand la **planche 24** est devant. Le reste du temps, les deux moitiés ne se rencontrent jamais.', sets: ['planche_vue'] },
      { id: 'verre', x: 420, y: 560, r: 20, label: 'Des éclats de verre', text: 'Un verre de montre, très fin, dans la sciure rouge. C’est celui du Rebours. **Il s’est cassé ici.**', sets: ['verre_rebours'] },
      { id: 'papier', x: 150, y: 540, r: 20, label: 'Une boule de papier', text: 'Un coin de page, froissé : « …et je voudrais dire merci à mon ami, qui… » Une seule faute, corrigée **à l’encre violette**.', sets: ['papier_violet'] }
    ] },
  { id: 'malle', act: 2, place: 'couloir', title: 'Fouille minutée — la malle des Indes', ill: 'or_malle', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'La directrice a obtenu cinq minutes : après, on rouvre le couloir pour évacuer les loges. Fouillez maintenant.', closed: 'Le couloir a été rouvert et cent personnes y sont passées. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'clous', x: 420, y: 360, r: 34, zoom: 2, label: 'Le fond de la malle', text: 'Du cuir rouge, des rangées de petits clous. Au milieu, une tache brune encore collante, et **un brin de velours noir**.', sets: ['malle_tache'] },
      { id: 'roue', x: 250, y: 560, r: 26, zoom: 3, label: 'Une roulette', text: 'De la **sciure rouge** est tassée dans l’axe. Cette malle a roulé là où il y en a : sous la piste.', sets: ['malle_sciure'] },
      { id: 'cadran', x: 830, y: 190, r: 26, zoom: 3, label: 'L’écran du monte-charge', text: '« Dernier voyage : 18:35. Charge : 121 kg. » En dessous, à la main : « **Interdit aux personnes.** » Celui qui a envoyé la malle est monté par l’escalier.', sets: ['monte_charge_vu'] },
      { id: 'poignee', x: 600, y: 300, r: 24, zoom: 3, label: 'La poignée', text: 'Cuivre poli, essuyé. Dessous, là où on n’essuie pas, une **trace de doigts brune et grasse** : du sang et du cambouis. Main droite.', sets: ['poignee_droite'] },
      { id: 'tapis2', x: 130, y: 460, r: 30, zoom: 2, label: 'Le bout du couloir', text: 'Un confetti d’or, un seul, tombé près de l’escalier de service. Il mène à la réserve des costumes, et au bureau.', sets: ['confetti_escalier'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'confetti', act: 1, name: 'Poignée de confettis d’or', desc: 'Relevée en réalité augmentée, au bord de la grande scène. Elle ne veut plus quitter vos doigts.' },
  { id: 'oeillet', act: 1, name: 'Œillet tombé sur la scène', desc: 'Une fleur noire, relevée en réalité augmentée, à l’endroit où Monsieur Minuit a salué.' },
  { id: 'cle', act: 1, name: 'Clé du casier d’Achille Beaudoin', desc: 'Petite clé de laiton, portée autour du cou, sur la même chaîne que le Rebours.' },
  { id: 'lambeau', act: 2, name: 'Lambeau de gant blanc', desc: 'Trois centimètres de coton fin, arrachés par un engrenage, avec du sang séché.' },
  { id: 'croissant', act: 2, name: 'Clé à croissant', desc: 'Barre d’acier de 55 cm, croissant de 5 cm d’ouverture, 2,8 kg. Essuyée.' }
];

export const lab = [
  { item: 'confetti', act: 1, delay: 5, title: 'Confettis d’or', sets: ['confetti_colle'], result: 'Papier doré, dos légèrement collant. Sur du velours, **aucun brossage ne les enlève tous** : il en reste toujours. Sur le costume de la victime, nous n’en trouvons **pas un seul**.' },
  { item: 'oeillet', act: 1, delay: 7, title: 'Œillet', sets: ['oeillet_soie'], result: 'Ce n’est pas une fleur : c’est de la **soie**. À la boutonnière de la victime, il y a un œillet **frais**. Celui-ci vient d’un autre costume.' },
  { item: 'lambeau', act: 2, delay: 5, title: 'Lambeau de gant', sets: ['lambeau_sang'], result: 'Du **sang humain**, versé ce soir. **Ce n’est pas le groupe d’Achille Beaudoin** : c’est celui de quelqu’un que la machine a mordu. Il y en a assez pour l’unique **test ADN** de votre mallette.' },
  { item: 'croissant', act: 2, delay: 8, title: 'Clé à croissant', sets: ['croissant_sang'], result: 'Dans le creux, du sang du groupe d’Achille Beaudoin : c’est l’arme. Elle a été essuyée avec un tissu qui sentait… le **miel et le thym**.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Achille Beaudoin', docName: 'Dr Nathan Delcourt, institut médico-légal', from: 'Bloqué de l’autre côté de la ville ; vous tenez le téléphone au poste de secours', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'or_body', w: 1000, h: 640,
    intro: [L('delcourt', 'Bonsoir. Je suis dans un taxi, derrière un défilé de fanfares. Vous serez mes mains. J’ai le temps pour quatre examens : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'L’arrière de la tête', key: true, sets: ['plaie_croissant'], lines: [L('delcourt', 'Un seul coup. L’empreinte est courbe, avec deux pointes. Comme une lune. Le pommeau d’une canne est rond : il ne fait pas ça.')] },
      { id: 'cou', x: 275, y: 350, label: 'Le cou', key: true, item: 'cle', lines: [L('delcourt', 'Une chaîne, une mécanique cassée, et une petite clé derrière. Bien cachée sous le col. Trouvez ce qu’elle ouvre.')] },
      { id: 'main', x: 640, y: 400, label: 'La main gauche', key: true, sets: ['doigt_bois'], lines: [L('delcourt', 'Le petit doigt n’est pas à lui. C’est du bois. Joli travail. Essayez de le plier ? Non. Rien à faire.')] },
      { id: 'peau', x: 480, y: 330, label: 'La température', key: true, sets: ['corps_froid'], lines: [L('delcourt', 'Trop froid. Beaucoup trop froid pour un homme mort après 19 h. Je dirais entre 18 h et 18 h 45. Ne me demandez pas mieux. Trouvez-moi mieux.')] },
      { id: 'pieds', x: 850, y: 350, label: 'Les bottes', lines: [L('delcourt', 'De la poudre rouge sous les semelles. Il y en a aussi dans le dos. On ne marche pas sur le dos, en général.')] },
      { id: 'poche', x: 400, y: 380, label: 'La poche', lines: [L('delcourt', 'Une petite cuillère, avec du glaçage. Je crois que c’est le seul vol de sa vie.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'roque', num: '03 53 48 97 00', name: 'Commandante Sybille Roque',
    scripts: [
      { when: { act: 3 }, lines: [L('roque', 'La banque et l’imprimeur ont répondu : c’est dans vos dossiers. Je ne vous dis pas ce que je pense, je serais grossière. Octave Delorme accepte un dernier entretien, filmé. Interrompez-le quand il ment, pas avant. Et rejouez la soirée avec vos téléphones.')] },
      { when: { act: 2 }, lines: [L('roque', '18 h 24. Et à 19 h, neuf cents personnes ont applaudi un mort. Maintenant, trouvez-moi l’endroit. Et chaque fois qu’on vous dit « je l’ai vu », demandez : vous avez vu quoi ? Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('roque', 'Un magicien, une canne, du sang. C’est trop facile. Regardez les mains de Monsieur Minuit. Regardez-les bien. Et ne buvez rien.')] }
    ] },
  { id: 'delcourt', num: '03 53 48 97 15', name: 'Dr Nathan Delcourt (médecine légale)',
    scripts: [{ lines: [L('delcourt', 'Delcourt. Envoyez les photos de vos scellés depuis l’écran « Scellés et labo » : le laboratoire vous rappelle dès que le résultat tombe. Pour l’ADN, il n’y a qu’une seule cartouche dans la mallette, et c’est le Technicien qui la lance.')] }] },
  { id: 'garance', num: '03 53 48 97 62', name: 'Paulette Garance, foyer des Tilleuls',
    scripts: [
      { when: { act: 3 }, lines: [L('garance', 'Quatre mille euros par an, oui. On nous disait : « C’est une petite année. » Six petites années de suite. On a mis des seaux sous le toit. Achille venait les vider. Il connaissait leur place par cœur.')] },
      { lines: [L('garance', 'Paulette Garance, foyer des Tilleuls. Achille a grandi ici. Il parlait, vous savez. Très peu. Mais aux petits, le soir, il disait des noms d’étoiles. Depuis un mois, il s’entraînait à dire « bonsoir ». Je n’ai pas demandé pourquoi. J’aurais dû.')] }
    ] },
  { id: 'casimir', num: '71 31', name: 'Casimir Lentz',
    scripts: [
      { when: { flag: 'casimir_libre' }, sets: ['casimir_masque'], lines: [L('casimir', 'On m’a rendu mon lapin et ma liberté. Merci. Un secret de métier, en échange : quand tout le monde regarde le masque, personne ne regarde l’homme. Demandez-vous qui, ici, peut donner un ordre à dix-huit heures trente et être obéi une demi-heure après.')] },
      { lines: [L('sys', 'Un agent décroche au Salon bleu : M. Lentz est gardé, il n’a pas droit au téléphone. Seule la commandante peut le faire libérer.')] }
    ] },
  { id: 'heloise', num: '71 01', name: 'Héloïse Vautrin', scripts: [{ lines: [L('heloise', 'Direction. Si c’est pour un remboursement, c’est non. Si c’est la police, c’est… oui, je vous écoute. Vite.')] }] },
  { id: 'octave', num: '71 05', name: 'Octave Delorme', scripts: [{ lines: [L('octave', 'Octave Delorme à l’appareil. Pardonnez ma voix, elle s’est un peu brisée ce soir. Avez-vous de quoi boire chaud ? Je fais un miel-thym tout à fait correct.')] }] },
  { id: 'beaudoin', num: '71 06', name: 'Achille Beaudoin', scripts: [{ lines: [L('sys', 'Un répondeur se déclenche. Un long silence. On entend quelqu’un respirer, hésiter, puis raccrocher. C’est son annonce d’accueil.')] }] },
  { id: 'dessous', num: '71 12', name: 'Dessous de piste', scripts: [{ lines: [L('sys', 'Ça sonne longtemps. Un vieux téléphone mural, dans le noir, à trois pas d’un engrenage.')] }] },
  { id: 'solange', num: '71 14', name: 'Solange Mirabel', scripts: [{ lines: [L('solange', 'Atelier de couture. Ne quittez pas, j’ai une aiguille dans la bouche. … Voilà. Vous étiez ?')] }] },
  { id: 'margot', num: '71 16', name: 'Margot Estève', scripts: [{ lines: [L('margot', 'Cuisines ! Le gâteau va très bien, merci, au revoir !')] }] },
  { id: 'idriss', num: '71 20', name: 'Idriss Benhaddou', scripts: [{ lines: [L('idriss', 'Coupole. Dites, si on ouvrait à minuit moins une, ce serait possible ? Non ? Pour rien. Je demandais.')] }] },
  { id: 'gaspard', num: '71 40', name: 'Gaspard Vautrin', scripts: [{ lines: [L('gaspard', 'Tombola, bonsoir ! C’est suspendu. Mais gardez votre billet. On ne sait jamais. … Enfin, moi, je le garde.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const RQ = { from: 'roque', fromName: 'Commandante Sybille Roque', num: '03 53 48 97 00' };
export const msgs = [
  { id: 'roque_call', act: 1, trig: { after: 3 }, kind: 'call', ...RQ,
    variants: [
      { if: 'ep10:solved', lines: [L('roque', 'Sybille Roque. La capitaine Ribes m’a parlé de vous : le monastère, la cloche, la confiture. Elle dit que vous ne croyez jamais une horloge. Bien. Ce soir, ne croyez pas vos yeux non plus.'), L('roque', 'Un magicien est gardé au Salon bleu, sa canne est pleine de sang. À minuit, la juge rouvre les portes, et je perds six cents témoins. Le légiste : 03 53 48 97 15.')] },
      { lines: [L('roque', 'Sybille Roque. Personne n’est sorti depuis 19 h 40 : s’il y a un assassin, il est dans la salle, et il porte un masque. Comme tout le monde.'), L('roque', 'Un magicien est gardé au Salon bleu, sa canne est pleine de sang. À minuit, la juge rouvre les portes, et je perds six cents témoins. Le légiste : 03 53 48 97 15. Moi : 03 53 48 97 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'delcourt', fromName: 'Dr Nathan Delcourt (appel vidéo)', num: '03 53 48 97 15',
    text: 'Le Dr Delcourt vous appelle en vidéo : entrez au poste de secours, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', ...RQ,
    text: 'Un père de famille a filmé toute la scène à 19 h, sur 360 degrés. Le panorama est dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour revoir l’endroit tel qu’il était. Relevez ce qui doit aller au labo.' },
  { id: 'garance_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'garance', fromName: 'Paulette Garance', num: '03 53 48 97 62',
    text: 'Bonsoir, je dirige le foyer des Tilleuls. Les petits ont vu Achille à 19 h. Ils me disent : « Il n’a pas compté comme d’habitude. » Je ne sais pas si ça compte. Vous pouvez m’appeler.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...RQ,
    text: 'La commandante Roque appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'heloise_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'heloise', fromName: 'Héloïse Vautrin (message vocal)', num: '71 01',
    lines: [L('heloise', 'Héloïse Vautrin. On me dit que vous voulez voir la réserve des costumes. Il n’y a que des costumes. Je… Prenez soin des plumes. Et si vous voyez Casimir, dites-lui que… Non. Rien.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'octave', from: 'roque', fromName: 'Grande scène (vidéo)', num: '03 53 48 97 00',
    text: 'Octave Delorme est assis sur la grande scène, caméra allumée, salle vide. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'octave_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'octave', fromName: 'Octave Delorme (message vocal)', num: '71 05',
    lines: [L('octave', 'C’est Octave. Je me demandais… Pour le grand minuit, il faudra bien que quelqu’un compte. Je peux le faire. Avec la voix. Tout seul. Les gens ont besoin que quelqu’un leur dise que tout va bien. C’est ce que je fais. C’est tout ce que je fais.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...RQ,
    text: '22 h. Mi-temps. La juge confirme : ouverture des portes à minuit pile. Un pirate a demandé à sortir pour fumer. J’ai dit non au pirate.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...RQ,
    text: '23 h 50. Dix minutes. Ils ont remis leurs manteaux par-dessus leurs costumes. Il me faut votre accusation complète.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...RQ,
    text: 'Minuit. Les portes sont ouvertes. Portez quand même votre accusation : je la prends dans la rue, en courant (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'TV OMBRE', anchor: 'Lila Ferrand', title: 'Édition spéciale : mort au palais Orphéa', ill: 'df_tv', params: { head: 'MORT AU PALAIS', sub: 'Monsieur Minuit s’est tu', channel: 'TV OMBRE' },
    ticker: ['Palais Orphéa : portes fermées jusqu’à minuit', 'Un magicien gardé au Salon bleu', 'Tombola : le gros lot de 60 000 € est suspendu'],
    lines: [L('ferrand', 'Drame au palais Orphéa. Achille Beaudoin, 68 ans, le célèbre Monsieur Minuit, a été retrouvé mort dans sa loge à 19 h 20.'), L('ferrand', 'À 19 h, il comptait encore pour les enfants, devant neuf cents personnes. Il a quitté la scène à 19 h 05. Il aurait été frappé dans le quart d’heure qui a suivi.'), L('ferrand', 'Le magicien Casimir Lentz était agenouillé près de lui. Sa canne serait l’arme du crime. À notre micro, la directrice salue « un dernier petit minuit parfait ».')],
    claims: [
      { t: 'Neuf cents personnes ont vu le costume de Monsieur Minuit à 19 h.', false: false, why: 'Vrai : elles ont vu le costume (A01, A03). Pas le visage.' },
      { t: 'Achille Beaudoin comptait encore à 19 h.', false: true, why: 'Faux : ce soir, c’est un doigt de bois qui se serait plié (A03, A14).' },
      { t: 'Il a été frappé entre 19 h 05 et 19 h 20.', false: true, why: 'Faux : le Rebours s’est arrêté à 18 h 24 (A12, A14).' },
      { t: 'Casimir Lentz était agenouillé près du corps.', false: false, why: 'Vrai : il dit avoir voulu le relever (A01, A10).' },
      { t: 'Ce petit minuit était parfait.', false: true, why: 'Faux : mauvais doigt, et treize centimètres de moins (A03, A05).' },
      { t: 'Le corps a été trouvé à 19 h 20.', false: false, why: 'Vrai : par la costumière (A01).' }
    ] },
  { act: 3, channel: 'TV OMBRE', anchor: 'Lila Ferrand', title: 'Édition spéciale : le mort qui comptait', ill: 'df_tv', params: { head: 'LE MORT QUI COMPTAIT', sub: 'Qui était sous le masque ?', channel: 'TV OMBRE' },
    ticker: ['Le crime aurait eu lieu sous la piste de danse', 'Grand minuit : qui comptera ?', 'Ouverture des portes à minuit'],
    lines: [L('ferrand', 'Coup de théâtre au palais : Achille Beaudoin n’est pas mort dans sa loge. Il a été frappé sous la piste de danse, avant le spectacle.'), L('ferrand', 'Le mécanicien assure qu’il était à son poste, sous la piste, et qu’il n’a vu personne. La malle du magicien, elle, n’aurait jamais quitté le Salon bleu.'), L('ferrand', 'Le maître de cérémonie, Octave Delorme, blessé à la main par un bouchon de champagne, rappelle que la tombola a déjà fait six heureux. Le tirage de minuit est suspendu.')],
    claims: [
      { t: 'Achille Beaudoin a été frappé sous la piste.', false: false, why: 'Vrai : sciure rouge, et sang sur la planche 24 (B09, B12).' },
      { t: 'Le mécanicien était à son poste, sous la piste.', false: true, why: 'Faux : il était attaché dans la coupole (B13).' },
      { t: 'La malle n’a jamais quitté le Salon bleu.', false: true, why: 'Faux : elle était sous la piste depuis 17 h 30, et elle en sort à 18:33 (B11, B02).' },
      { t: 'Octave Delorme s’est blessé avec un bouchon de champagne.', false: true, why: 'Faux : aucune bouteille n’est ouverte avant 20 h (A09), et la plaie a des dents (C09).' },
      { t: 'La tombola a fait six heureux.', false: true, why: 'Faux : les six gagnants n’existent pas (C02).' },
      { t: 'Le coup a été porté avant le spectacle.', false: false, why: 'Vrai : à 18 h 24 (A12, A14).' }
    ] }
];

// ---------- Trajets (frise, reconstitution). [a, b, aller, retour] ----------
const EDGES = [['dessous', 'loges', 9, 4], ['dessous', 'couloir', 2], ['couloir', 'loges', 7, 3], ['dessous', 'scene', 3], ['loges', 'scene', 3], ['bureau', 'dessous', 5], ['bureau', 'costumes', 4], ['bureau', 'scene', 5], ['costumes', 'scene', 3], ['cuisines', 'dessous', 2], ['cuisines', 'couloir', 1], ['salon', 'dessous', 4], ['coupole', 'dessous', 12], ['guichet', 'dessous', 8]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) { const ids = Object.keys(d); for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j]; for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  for (const [a, b, m, back = m] of EDGES) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; } // les durées mesurées priment (malle chargée)
  return d; }

// ---------- Frise de la soirée ----------
const FP = [['dessous', 'Dessous de piste'], ['couloir', 'Couloir de service'], ['loges', 'Couloir des loges'], ['scene', 'Grande scène'], ['bureau', 'Bureau de la direction'], ['costumes', 'Réserve des costumes'], ['cuisines', 'Cuisines'], ['salon', 'Salon bleu'], ['coupole', 'Coupole'], ['guichet', 'Guichet']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['18:24', '18:38', '18:46', '19:00'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['beaudoin', 'octave'],
  intro: 'Dimanche 31 décembre, de 18 h 24 à 19 h : où était **vraiment** chacun ? Placez les personnes, pas les costumes.',
  people: [['beaudoin', 'Achille Beaudoin (la victime)'], ['octave', 'Octave Delorme'], ['heloise', 'Héloïse Vautrin'], ['casimir', 'Casimir Lentz'], ['idriss', 'Idriss Benhaddou'], ['solange', 'Solange Mirabel'], ['margot', 'Margot Estève'], ['gaspard', 'Gaspard Vautrin']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    beaudoin: row(['dessous', 'couloir', 'loges', 'loges'], {
      '18:24': [pr('dessous', 2, 'le Rebours s’est brisé à 18 h 24 (A12, A14), et son sang est sur la planche 24 (B09, B12).', ['z:lieu'])],
      '18:38': [pr('couloir', 2, 'il est dans la malle, sortie à 18:33 et pas encore livrée devant la loge (B02, A04).', ['z:poids'])],
      '18:46': [pr('loges', 2, '18:33 + 9 minutes : la malle est devant sa loge depuis 18:42 (B02, A04).', ['z:trajet'])],
      '19:00': [pr('loges', 1, 'pas un confetti sur son costume (A12, A09) : il n’est pas en scène.', ['z:confettis'])]
    }),
    octave: row(['dessous', 'couloir', 'loges', 'scene'], {
      '18:24': [pr('dessous', 2, 'son sang est dans l’engrenage (test ADN), et sa loge est vide à 18:15 et à 18:30 (B04).', ['adn_octave']), pr('dessous', 3, 'main mordue par un engrenage (C09), sciure rouge sur sa chemise (C05), loge vide (B04).')],
      '18:38': [pr('couloir', 2, 'la malle roule de 18:33 à 18:42 (B02, A04), sa loge est vide à 18:30, et il arrive en courant à 18:45 (B04).', ['z:trajet'])],
      '18:46': [pr('loges', 2, 'il arrive en courant à 18:45 et change de chemise (B04).')],
      '19:00': [pr('scene', 1, 'il anime la scène depuis 18:50, des confettis plein la barbe (A09).')]
    }, { '18:24': cl('loges', 'L’Écho de Saint-Ombre'), '18:38': cl('loges', 'L’Écho de Saint-Ombre'), '18:46': cl('loges', 'L’Écho de Saint-Ombre'), '19:00': cl('scene', 'L’Écho de Saint-Ombre') }),
    heloise: row(['bureau', 'bureau', 'bureau', 'scene'], {
      '18:24': [pr('bureau', 1, 'en direct à la radio, sur la ligne fixe de son bureau (A07).')],
      '19:00': [pr('scene', 3, '1 m 71 sous le chapeau (A03, A05, C12), et deux longs cheveux roux dedans (C06).')]
    }, all(() => cl('bureau', 'son audition'))),
    casimir: row(['salon', 'salon', 'salon', 'salon'], { '18:24': [pr('salon', 2, 'filmé en scène, sans interruption, de 18:10 à 18:40 (B03).')], '18:38': [pr('salon', 2, 'filmé en scène jusqu’à 18:40 (B03).')] }, all(() => cl('salon', 'la conduite de la soirée et ses déclarations'))),
    idriss: row(['coupole', 'coupole', 'coupole', 'coupole'], all(() => [pr('coupole', 2, 'son harnais est accroché à 22 m de haut, de 18:05 à 19:12 (B13).')]), all(() => cl('dessous', 'son audition', 2))),
    solange: row(['salon', 'costumes', 'costumes', 'scene'], { '18:24': [pr('salon', 2, 'avec le régisseur, autour d’une robe, de 18:18 à 18:29 (B04, B03).')] }, { '18:24': cl('salon', 'la feuille du régisseur', 2) }),
    margot: row(['cuisines', 'cuisines', 'cuisines', 'cuisines'], Object.fromEntries(S.slice(0, 3).map((s) => [s, [pr('cuisines', 1, 'présente sur les 51 images de sa caméra, de 18:00 à 18:50 (A08).')]])), all(() => cl('cuisines', 'son audition', 2))),
    gaspard: row(['guichet', 'guichet', 'guichet', 'guichet'], { '18:24': [pr('guichet', 3, 'il vend des billets à 18:21:40 et à 18:26:05, à 8 minutes de là (C08, A04).')] }, all(() => cl('guichet', 'ses déclarations')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'masque', act: 2, a: 'casimir', b: 'heloise', title: 'Casimir Lentz face à Héloïse Vautrin : le petit minuit',
    intro: 'Le magicien et la directrice, assis face à face sur la scène vide. L’un est accusé d’avoir tué Achille après 19 h 05. L’autre jure qu’il était « parfait » à 19 h. Entre eux, un lapin.',
    outro: 'Héloïse Vautrin se lève trop vite. Casimir Lentz la regarde, comme on regarde une carte qu’on vient de reconnaître. « Vous avez beaucoup de talent, madame. Je parle de ce soir. »',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Quand je l’ai pris dans mes bras, il était froid.', b: 'C’est absurde. À 19 h, je l’ai vu compter. Nous l’avons tous vu.',
        opts: [
          { t: 'Madame, il est tombé 12 kg de confettis à 19 h (A09), et la victime n’en a pas un seul sur elle (A12). Qui avez-vous vu ?', ok: true, requires: ['z:confettis'], sets: ['heloise_confetti'], reply: [L('heloise', 'J’ai vu… Monsieur Minuit.'), L('casimir', 'Ce n’est pas la même chose, madame. C’est même tout mon métier.', true)] },
          { t: 'Monsieur Lentz, votre lapin a-t-il vu quelque chose ?', reply: [L('casimir', 'Il était dans mon chapeau. Mauvaise vue.')] },
          { t: 'Madame, aimez-vous les confettis ?', reply: [L('heloise', 'Pas le 1er janvier.')] }
        ] },
      { a: 'Ma malle, je l’avais rangée sous la piste. Je ne l’ai pas montée.', b: 'Votre malle, votre canne, vos manchettes. Que voulez-vous de plus ?',
        opts: [
          { t: 'Madame, la malle sort de sous la piste à 18:33 (B02). À cette heure-là, M. Lentz est filmé en scène, devant quarante personnes (B03).', ok: true, sets: ['casimir_filme'], reply: [L('heloise', '… Je ne savais pas qu’on filmait le Salon bleu.'), L('casimir', 'Moi non plus. J’aurais fait moins de fautes.', true)] },
          { t: 'Monsieur Lentz, à quoi sert cette malle ?', reply: [L('casimir', 'À faire applaudir. Elle est très forte.')] },
          { t: 'Madame, qui a payé cette malle ?', reply: [L('heloise', 'Personne, je crois. On a perdu la facture en 1998.')] }
        ] },
      { a: 'Pour remplacer un homme, il suffit d’un costume.', b: 'Je n’ai pas quitté mon bureau de 18 h à 19 h 25.',
        opts: [
          { t: 'Madame, le Monsieur Minuit de 19 h mesurait treize centimètres de trop peu (A03, A05). Il existe un second costume, et la réserve n’a que deux clés, dont la vôtre (B06).', ok: true, requires: ['z:taille'], sets: ['heloise_deux_cles'], reply: [L('heloise', 'J’ai la clé de tout, ici. Cela ne prouve rien.'), L('casimir', 'Elle a raison. Il faudrait un cheveu.', true)] },
          { t: 'Madame, combien de marches jusqu’à votre bureau ?', reply: [L('heloise', 'Quarante-quatre. Je les compte quand je suis en colère.')] },
          { t: 'Monsieur Lentz, avez-vous déjà porté ce costume ?', reply: [L('casimir', 'Une fois, en 1996. J’ai compté jusqu’à onze.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Hector Vannier, avocat de la défense', bonus: 3,
  intro: 'Une juge en robe du soir vous accorde dix minutes, debout dans le vestiaire. Me Hector Vannier, avocat d’Octave Delorme, porte encore son costume de homard. Il va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'La juge referme son dossier : « Les preuves concordent. » Me Vannier enlève lentement ses pinces. Au-dessus de vos têtes, l’orchestre accorde ses violons.',
  rounds: [
    { objection: '« Madame la juge, à 19 h, neuf cents personnes ont vu la victime vivante. À 19 h 05, mon client était en scène. L’affaire est close. »',
      opts: [
        { t: 'Elles ont vu un costume. La victime n’a pas un confetti sur elle (A12, A09), le doigt plié est en bois (A03, A14), et le Rebours s’est arrêté à 18 h 24, comme la planche 24 (B09, B12).', ok: true, reply: [L('avocat', 'Un costume vide de monsieur Beaudoin… Bien. Mais cela ne met pas mon client dessous.')] },
        { t: 'La salle était dans le noir.', reply: [L('avocat', 'Avec deux projecteurs sur la scène ? Allons.')] },
        { t: 'Les spectateurs avaient bu.', reply: [L('avocat', 'Trois cents enfants, madame la juge. Au jus de pomme.')] }
      ] },
    { objection: '« À 18 h 24, mon client chauffait sa voix dans sa loge. Il s’est blessé plus tard, avec un bouchon de champagne. »',
      opts: [
        { t: 'Il avait l’air nerveux.', reply: [L('avocat', 'Avant d’entrer en scène ? Quel mystère.')] },
        { t: 'Sa loge était vide à 18:15 et à 18:30 (B04). Aucune bouteille n’est ouverte avant 20 h (A09). Et sa plaie a des dents d’engrenage, avec du cambouis dedans (C09).', ok: true, reply: [L('avocat', 'Hm. Un bouchon à dents. Je retire le bouchon.')] },
        { t: 'Personne ne l’a entendu chanter.', reply: [L('avocat', 'Les murs sont épais. Il en est d’ailleurs très vexé.')] }
      ] },
    { objection: '« Et la malle ? La canne ? Tout appartient au magicien. Et si c’était lui, tout simplement ? »',
      opts: [
        { t: 'La malle quitte le dessous de piste à 18:33 (B02, A08). M. Lentz est alors filmé en scène (B03), et il n’a pas la clé (A06). Le pommeau de la canne ne correspond pas à la blessure (B01).', ok: true, reply: [L('avocat', 'Le magicien n’a donc aucun truc. C’est presque triste.')] },
        { t: 'Il a pleuré.', reply: [L('avocat', 'Les magiciens pleurent très bien. Des mouchoirs entiers.')] },
        { t: 'Son lapin est gentil.', reply: [L('avocat', 'Je demande qu’on entende le lapin.')] }
      ] },
    { objection: '« Enfin, pourquoi ? C’était son ami. Vingt-deux ans côte à côte. On ne tue pas la moitié de soi-même. »',
      opts: [
        { t: 'Il voulait compter à sa place.', reply: [L('avocat', 'Il a fait compter quelqu’un d’autre. Vous vous contredisez.')] },
        { t: 'Ils s’étaient disputés pour un costume.', reply: [L('avocat', 'J’en porte un de homard, et je n’ai tué personne.')] },
        { t: 'Il a inventé six gagnants (C02, C07) et gardé 360 000 € (C01). Achille allait le dire à minuit, et il lui a demandé de relire son discours (C04).', ok: true, reply: [L('avocat', 'Il lui a demandé… à lui ? … Je n’ai plus de question, madame la juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
const F = (t, k, tags, narr) => ({ t, ill: 'or_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La soirée rejouée',
  credits: 'D’après le dossier de la brigade criminelle de Saint-Ombre. Avec Octave Delorme, Héloïse Vautrin, et le petit doigt droit d’Achille Beaudoin.',
  witnesses: [],
  frames: [
    F('Janvier 2023', 'cheque', ['acc:pourquoi', 'hint:mobile'], 'Le vrai gagnant n’est jamais venu. Octave a attendu jusqu’en mars. Puis il a inventé un nom. C’était facile. Il a toujours su raconter les gens.'),
    F('Lundi 18 décembre', 'cartes', ['acc:pourquoi', 'hint:danses'], 'Six cartes de vœux, six retours. Achille n’a pas de colère. Il a de la peine pour six personnes qui n’ont jamais existé.'),
    F('18 h 16', 'discours', ['hint:heure'], '« Relis-moi. Tu sais parler, toi. » Au-dessus d’eux, six cents personnes valsent. Octave corrige une faute.'),
    F('18 h 24', 'coup', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:arme', 'hint:lieu', 'frise:beaudoin:18:24', 'frise:octave:18:24'], 'Achille dit « bonsoir » au pilier. Un seul coup. La planche 24 passe. Le Rebours s’arrête : il restait cinq heures et trente-six minutes.'),
    F('18 h 27', 'telephone', ['acc:complice', 'hint:complice', 'frise:heloise:18:24'], 'La machine lui a mordu la main. Il décroche de l’autre. « Héloïse ? Achille a bu. Mets le costume. Personne ne le saura. »'),
    F('18 h 33', 'malle', ['acc:mise', 'hint:trajet', 'hint:poids', 'frise:beaudoin:18:38', 'frise:octave:18:38'], 'Une malle faite pour faire disparaître les gens passe devant un gâteau en carton. La caméra du gâteau n’en perd rien.'),
    F('18 h 46', 'main', ['acc:qui', 'frise:octave:18:46', 'frise:beaudoin:18:46'], '« Est-ce que ça se verra, de la salle ? » On lui met un gant neuf. Quatre minutes plus tard, il fait rire neuf cents personnes.'),
    F('19 h', 'minuit', ['acc:mise', 'acc:complice', 'acc:quand', 'hint:confettis', 'hint:doigts', 'hint:taille', 'frise:heloise:19:00', 'frise:octave:19:00', 'frise:beaudoin:19:00'], 'Neuf ! Un petit doigt gauche se plie. Il pleut de l’or. Trois cents enfants crient. Une petite fille, au premier rang, fronce les sourcils.'),
    F('19 h 14', 'coulisses', ['acc:complice'], 'Pendant la chanson enregistrée, vingt secondes de téléphone. « Il est mort. Si tu parles, c’est toi, dans le costume. »'),
    F('19 h 20', 'loge', ['acc:mise', 'acc:qui'], 'Casimir pousse la porte. Il venait dire qu’il arrêtait. Il prend son ami dans ses bras, et il comprend, au froid, qu’il est en retard.'),
    F('Minuit', 'fin', ['chrono', 'acc:qui'], 'Dix doigts qui tremblent se lèvent sous la lune. « Bonsoir. Je m’appelle Achille », lit le magicien. Et toute la ville compte avec lui.')
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le lambeau de gant', item: 'lambeau', delay: 12, cost: 10, power: 'morgue',
    intro: 'Votre mallette ne contient qu’une seule cartouche. Elle peut comparer le sang du gant à **une seule personne** : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez le dessous de piste à la lampe.',
    candidates: [
      { id: 'octave', name: 'Octave Delorme', sub: 'Maître de cérémonie (salive prélevée à 20 h 10)', match: true, sets: ['adn_octave'], result: '**Correspondance.** Le sang du gant est celui d’Octave Delorme. Il a été versé ce soir.' },
      { id: 'heloise', name: 'Héloïse Vautrin', sub: 'Directrice (salive prélevée à 20 h 15)', result: `${no} Ce n’est pas Héloïse Vautrin que la machine a mordue.` },
      { id: 'idriss', name: 'Idriss Benhaddou', sub: 'Mécanicien (salive prélevée à 20 h 20)', result: `${no} Idriss Benhaddou a bien des cicatrices aux mains, mais aucune de ce soir.` },
      { id: 'casimir', name: 'Casimir Lentz', sub: 'Magicien (salive prélevée à 20 h 25)', result: `${no} Ses gants, d’ailleurs, sont intacts.` },
      { id: 'solange', name: 'Solange Mirabel', sub: 'Costumière (salive prélevée à 20 h 30)', result: no },
      { id: 'beaudoin', name: 'Achille Beaudoin', sub: 'La victime', result: `${no} Ce n’est pas le sang de la victime. Quelqu’un d’autre s’est blessé.` }
    ] }
];

// 2. Réalité augmentée : la grande scène telle qu'elle était à 19 h.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 620.
export const ar = [
  { id: 'scene', act: 1, title: 'Réalité augmentée — la grande scène, à 19 h', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par un spectateur — dimanche 31 décembre, 19:00:00', atShort: 'À 19 h',
    intro: 'La scène est vide, maintenant. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de 19 h se superpose à la salle.',
    now: { ill: 'or_ar', params: { t: 'now' } }, then: { ill: 'or_ar', params: { t: 'then' } },
    hot: [
      { id: 'or', x: 580, y: 600, r: 80, key: true, label: 'Le bord de la scène', text: 'Il pleut de l’or. Vous en ramassez une poignée : ça **colle aux doigts, au velours, à tout**. Placé sous scellé « confettis ».', item: 'confetti' },
      { id: 'enfants', x: 960, y: 580, r: 80, label: 'Le premier rang', text: 'Trois cents bouches ouvertes. Une seule petite fille ne crie pas. Elle regarde les mains de Monsieur Minuit, puis les siennes, puis encore les siennes.', sets: ['petite_fille'] },
      { id: 'mains', x: 1380, y: 420, r: 80, key: true, label: 'Les mains de Monsieur Minuit', text: '« Neuf ! » Neuf doigts levés, un doigt replié : le **petit doigt de la main gauche**. Le gant fait un joli pli. Un gant qui a un vrai doigt dedans.', sets: ['ar_doigt'] },
      { id: 'fleur', x: 1720, y: 610, r: 80, key: true, label: 'Une fleur tombée', text: 'Un œillet noir a glissé de la boutonnière. Il n’a pas d’odeur, et **pas un pétale abîmé**. Placé sous scellé « œillet ».', item: 'oeillet' },
      { id: 'arche', x: 2050, y: 420, r: 80, key: true, label: 'L’arche graduée', text: 'Elle sert à mesurer les enfants : « Combien tu as grandi cette année ? » Les traits montent jusqu’à 2 m 20. Ce soir, elle a aussi mesuré **quelqu’un d’autre**.', sets: ['ar_arche'] },
      { id: 'micro', x: 2420, y: 500, r: 80, label: 'Le maître de cérémonie', text: 'Octave Delorme rit, la barbe pleine d’or. Il tient le micro de la main **gauche**. L’autre est derrière son dos.', sets: ['ar_micro'] }
    ] }
];

// 3. Plan du palais en 3D : étages, clés ; qui pouvait passer où sans être vu.
export const plan3d = [
  { id: 'palais', act: 2, title: 'Le palais Orphéa en 3D', w: 600, h: 400,
    intro: 'Faites tourner le palais. En rouge, les endroits où il y avait toujours quelqu’un ce soir-là. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'toujours quelqu’un pour vous voir', avoid: 'sans passer devant un témoin', avoidShort: 'sans témoin', unseen: 'sans être vu de personne', hub: 'Tourner le palais : quatre niveaux, couloir de service, clés et portes' },
    floors: [{ id: 'sous', name: 'Niveau −1' }, { id: 'rdc', name: 'Rez-de-chaussée' }, { id: 'etage', name: 'Premier étage' }, { id: 'haut', name: 'Deuxième étage' }],
    rooms: [
      { id: 'dessous', floor: 'sous', name: 'Dessous de piste', short: 'Sous la piste', x: 20, y: 60, w: 180, h: 200 },
      { id: 'service', floor: 'sous', name: 'Couloir et escalier de service', short: 'Couloir de service', x: 210, y: 60, w: 360, h: 60, blind: true },
      { id: 'cuisines', floor: 'sous', name: 'Cuisines', short: 'Cuisines', x: 210, y: 130, w: 170, h: 130, cam: true },
      { id: 'costumes', floor: 'sous', name: 'Réserve des costumes', short: 'Costumes', x: 390, y: 130, w: 180, h: 130 },
      { id: 'salon', floor: 'rdc', name: 'Salon bleu', short: 'Salon bleu', x: 20, y: 60, w: 120, h: 200, cam: true },
      { id: 'piste', floor: 'rdc', name: 'Piste de danse', short: 'Piste', x: 150, y: 60, w: 190, h: 200, cam: true },
      { id: 'scene', floor: 'rdc', name: 'Grande scène', short: 'Scène', x: 350, y: 60, w: 110, h: 200, cam: true },
      { id: 'coulisses', floor: 'rdc', name: 'Coulisses', short: 'Coulisses', x: 470, y: 60, w: 100, h: 200, blind: true },
      { id: 'hall', floor: 'rdc', name: 'Hall d’entrée', short: 'Hall', x: 150, y: 270, w: 190, h: 90, cam: true },
      { id: 'loges', floor: 'etage', name: 'Couloir des loges', short: 'Couloir des loges', x: 210, y: 60, w: 360, h: 60, blind: true },
      { id: 'loge_o', floor: 'etage', name: 'Loge d’Octave Delorme', short: 'Loge d’Octave', x: 210, y: 130, w: 170, h: 130 },
      { id: 'loge_a', floor: 'etage', name: 'Loge d’Achille Beaudoin', short: 'Loge d’Achille', x: 390, y: 130, w: 180, h: 130 },
      { id: 'bureau', floor: 'haut', name: 'Bureau de la direction', short: 'Direction', x: 390, y: 60, w: 180, h: 110 },
      { id: 'coupole', floor: 'haut', name: 'Échelles de la coupole', short: 'Coupole', x: 150, y: 60, w: 190, h: 200 }
    ],
    doors: [
      { id: 'd_dess', floor: 'sous', a: 'dessous', b: 'service', x: 205, y: 90, who: ['octave', 'heloise', 'idriss'], label: 'Porte du dessous de piste (clé)', note: 'fermée à clé en permanence' },
      { id: 'd_cuis', floor: 'sous', a: 'cuisines', b: 'service', x: 295, y: 125, who: 'all', label: 'Porte des cuisines', note: 'ouverte' },
      { id: 'd_cost', floor: 'sous', a: 'costumes', b: 'service', x: 480, y: 125, who: ['heloise', 'solange'], label: 'Porte de la réserve des costumes (clé)' },
      { id: 'd_coul', floor: 'rdc', a: 'coulisses', b: 'service', x: 540, y: 90, who: 'all', label: 'Escalier de service, vers les coulisses' },
      { id: 'd_scen', floor: 'rdc', a: 'scene', b: 'coulisses', x: 465, y: 160, who: 'all', label: 'Rideau de la scène' },
      { id: 'd_pist', floor: 'rdc', a: 'piste', b: 'scene', x: 345, y: 160, who: 'all', label: 'Marches de la scène' },
      { id: 'd_salo', floor: 'rdc', a: 'salon', b: 'piste', x: 145, y: 160, who: 'all', label: 'Porte du Salon bleu' },
      { id: 'd_hall', floor: 'rdc', a: 'hall', b: 'piste', x: 245, y: 265, who: 'all', label: 'Portes de la salle' },
      { id: 'd_loge', floor: 'etage', a: 'loges', b: 'service', x: 540, y: 90, who: 'all', label: 'Escalier de service, vers les loges', note: 'le public ne le voit jamais' },
      { id: 'd_lo', floor: 'etage', a: 'loge_o', b: 'loges', x: 295, y: 125, who: ['octave', 'solange'], label: 'Porte de la loge d’Octave (clé)' },
      { id: 'd_la', floor: 'etage', a: 'loge_a', b: 'loges', x: 480, y: 125, who: 'all', label: 'Porte de la loge d’Achille', note: 'il ne la fermait jamais' },
      { id: 'd_bur', floor: 'haut', a: 'bureau', b: 'loges', x: 540, y: 90, who: ['heloise'], label: 'Porte du bureau (clé), par l’escalier de service' },
      { id: 'd_coup', floor: 'haut', a: 'coupole', b: 'loges', x: 335, y: 90, who: ['idriss'], label: 'Échelles de la coupole (clé)' }
    ],
    cams: [{ floor: 'sous', x: 295, y: 250, cone: 'M295,250 L216,136 L374,136 Z' }, { floor: 'rdc', x: 80, y: 250, cone: 'M80,250 L26,70 L134,70 Z' }, { floor: 'rdc', x: 245, y: 70, cone: 'M245,70 L156,254 L334,254 Z' }],
    people: [
      { id: 'octave', name: 'Octave Delorme' }, { id: 'heloise', name: 'Héloïse Vautrin' }, { id: 'casimir', name: 'Casimir Lentz' }, { id: 'idriss', name: 'Idriss Benhaddou' }, { id: 'solange', name: 'Solange Mirabel' }
    ],
    finds: [
      { id: 'f_octave', who: 'octave', from: 'loge_o', to: 'dessous', avoid: true, sets: ['plan_octave'], label: 'De sa loge, Octave rejoint le dessous de piste sans croiser personne', text: 'Par l’escalier de service : 4 minutes (A04), et la clé (A06).' },
      { id: 'f_malle', who: 'octave', from: 'dessous', to: 'loge_a', avoid: true, sets: ['plan_malle'], label: 'Du dessous de piste à la loge d’Achille, le public ne voit rien', text: 'Le couloir de service, puis le monte-charge : 9 minutes avec la malle (A04). Personne n’y passe. Il n’y a que l’œil d’une petite caméra posée devant un gâteau (A08).' },
      { id: 'f_heloise', who: 'heloise', from: 'bureau', to: 'costumes', avoid: true, sets: ['plan_heloise'], label: 'Le bureau de la direction mène tout droit à la réserve des costumes', text: 'Quatre minutes par l’escalier de service (A04). Elles ne sont que deux à avoir la clé (A06).' },
      { id: 'f_casimir', who: 'casimir', from: 'salon', to: 'dessous', avoid: false, none: true, sets: ['plan_casimir'], label: 'Casimir Lentz ne peut pas atteindre le dessous de piste', text: 'Une porte fermée, aucune clé (A06). À 17 h 30, c’est Idriss qui lui avait ouvert pour ranger sa malle.' }
    ] }
];

// 4. Appel de la commandante : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', from: 'roque', fromName: 'Commandante Sybille Roque', num: '03 53 48 97 00',
    intro: [L('roque', 'Roque. Je suis devant les portes, avec une juge en robe longue et six cents personnes de l’autre côté. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('roque', 'Bien. Je m’en occupe. Si un Napoléon vous propose du champagne, c’est non.')],
    questions: [
      { q: 'D’abord l’heure. La patrouille a écrit « entre 19 h 05 et 19 h 20 ». J’écris quoi ?',
        opts: [
          { t: '18 h 24 : le Rebours s’est brisé à 5 h 36 de minuit. À 19 h, quelqu’un d’autre portait le costume.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('roque', 'Neuf cents témoins, et pas un seul de bon. J’adore les réveillons. Je fais saisir le costume de secours.')], fx: '+3 pts' },
          { t: 'Entre 19 h 05 et 19 h 20, comme la patrouille.', min: 15, reply: [L('roque', 'Vous êtes sûrs ? Alors je fais revérifier tous les alibis de 19 h 05. Vous perdez un quart d’heure.')], fx: 'tous les alibis sont revérifiés' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('roque', 'Il avait une pendule autour du cou. J’attendais mieux de vous.')] }
        ] },
      { q: 'Le magicien. Il est gardé depuis 19 h 40. Je l’envoie au commissariat, ou je le libère ?',
        opts: [
          { t: 'Libérez-le : à 18 h 24, il est filmé en scène devant quarante personnes, et il n’a pas la clé.', ok: true, gain: 3, sets: ['casimir_libre'], reply: [L('roque', 'D’accord. Je lui fais rendre son lapin. Et vous, appelez-le, poste 71 31 : il aura peut-être une idée, maintenant.')], fx: 'Casimir Lentz devient joignable' },
          { t: 'Gardez-le jusqu’à minuit, par prudence.', pts: 2, reply: [L('roque', 'Comme vous voudrez. Il ne parlera plus à personne avant minuit. Le lapin non plus.')] },
          { t: 'Envoyez-le : sa canne était pleine de sang.', pts: 8, reply: [L('roque', 'Une canne posée bien proprement contre le corps ? J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose. Un soir de réveillon, je peux réveiller un banquier, un seul. Pour vérifier les comptes de qui ?',
        opts: [
          { t: 'D’Octave Delorme : il a la clé du dessous de piste, sa loge était vide, et c’est lui qui tient l’argent de la tombola.', ok: true, gain: 3, min: -10, sets: ['dossier_octave'], reply: [L('roque', 'La grande voix ? Bien. J’appelle aussi l’imprimeur des billets. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'De Gaspard Vautrin : il a des dettes.', min: 10, reply: [L('roque', 'Il vend des billets dans le froid, votre neveu. Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'De Margot Estève : elle cache quelque chose.', min: 10, reply: [L('roque', 'Un gâteau, d’après mes informations. Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['dessous', 'Dessous de piste'], ['loges', 'Couloir des loges'], ['scene', 'Grande scène'], ['bureau', 'Bureau de la direction'], ['costumes', 'Réserve des costumes'], ['salon', 'Salon bleu']];
export const walk = [
  { id: 'soir', act: 3, title: 'Reconstitution avec les téléphones : 18 h 20 – 19 h 05', scale: 2, start: '18:20', end: '19:05',
    intro: 'Le maître de cérémonie, la directrice et le magicien. Les trajets prennent le temps du plan (A04) : 9 minutes du dessous de piste aux loges avec la malle chargée, 4 au retour.',
    cast: [{ id: 'octave', name: 'Octave Delorme' }, { id: 'heloise', name: 'Héloïse Vautrin' }, { id: 'casimir', name: 'Casimir Lentz' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { octave: 'dessous', heloise: 'bureau', casimir: 'salon' },
    tests: [
      { id: 't_octave', c: 'octave', goal: true, sets: ['walk_octave'], title: 'Octave Delorme peut-il être au dessous de piste à 18 h 33, aux loges à 18 h 45 et en scène à 18 h 50 ?',
        need: [{ at: '18:33', place: 'dessous' }, { at: '18:45', place: 'loges' }, { at: '18:50', place: 'scene' }],
        okText: 'Possible, avec trois minutes devant la loge : le temps d’allonger un corps, de tacher une canne et d’accrocher une pancarte.', koText: 'Pas réalisé dans cette scène : quittez le dessous de piste juste après 18 h 33, et les loges avant 18 h 47.' },
      { id: 't_heloise', c: 'heloise', goal: true, sets: ['walk_heloise'], title: 'Héloïse Vautrin peut-elle être au bureau à 18 h 28, à la réserve des costumes à 18 h 36, et en scène à 18 h 56 ?',
        need: [{ at: '18:28', place: 'bureau' }, { at: '18:36', place: 'costumes' }, { at: '18:56', place: 'scene' }],
        okText: 'Possible, et sans se presser : il lui reste un bon quart d’heure pour bourrer des bottes de papier journal.', koText: 'Pas réalisé dans cette scène : quittez le bureau entre 18 h 28 et 18 h 32, et la réserve entre 18 h 36 et 18 h 53.' },
      { id: 't_casimir', c: 'casimir', goal: false, title: 'Casimir Lentz peut-il être en scène au Salon bleu à 18 h 23 et frapper au dessous de piste à 18 h 24 ?',
        need: [{ at: '18:23', place: 'salon' }, { at: '18:24', place: 'dessous' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 4 minutes, et à 18 h 25 il est encore filmé en scène. Casimir Lentz est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'octave', act: 3, suspect: 'octave', title: 'Interrogatoire filmé : Octave Delorme', bonus: 5, missPts: 2, missMin: 3,
    intro: 'La grande scène, une caméra, une chaise, neuf cents fauteuils vides. Le maître de cérémonie répète sa version, de sa plus belle voix. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['octave_aveu', 'octave_absent', 'octave_main', 'octave_argent'],
    deck: [['B04', 'Feuille d’appel du régisseur'], ['adn_octave', 'Résultat du test ADN'], ['C09', 'Registre du poste de secours'], ['A09', 'Conduite de la soirée'], ['C05', 'Fouille de la loge d’Octave'], ['C01', 'Relevé du compte « Tombola »'], ['C02', 'Les six gagnants'], ['C07', 'La facture de l’imprimeur'], ['C11', 'Tablette d’Octave'],
      ['A07', 'En direct sur Radio Ombre'], ['B03', 'Film du Salon bleu'], ['B13', 'Ligne de vie de la coupole'], ['A08', 'La caméra du gâteau']],
    early: [L('octave', 'Laissez-moi finir ma phrase. On ne coupe pas une phrase en deux.')],
    late: [L('sys', 'Trop tard : il a déjà enchaîné, avec un beau silence au bon endroit. Faites-le reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Avant un spectacle, je ne vois personne. Du miel, du thym, et mes gammes. Tout le monde vous le dira.', lie: 'De dix-huit heures à dix-huit heures cinquante, je n’ai pas quitté ma loge.', proof: ['B04'],
        bad: [L('octave', 'C’est très intéressant. Mais cela ne parle pas de ma loge.')] },
      { pre: 4, window: 9, pre_t: 'Vous regardez mon gant. Oui, il y a un bandage dessous. Je suis si maladroit, sans Achille.', lie: 'Un bouchon de champagne m’a sauté dans la main. Voilà toute l’histoire.', proof: ['adn_octave', 'C09', 'A09', 'C05'],
        bad: [L('octave', 'Je ne vois pas le rapport avec ma main.')] },
      { pre: 4, window: 9, pre_t: 'La tombola, c’est notre plus belle œuvre. Des gens simples, qui repartent les larmes aux yeux.', lie: 'Six gagnants en six ans. J’ai remis chaque chèque moi-même.', proof: ['C01', 'C02', 'C07', 'C11'],
        bad: [L('octave', 'Vous n’aimez pas les histoires qui finissent bien ?')] }
    ],
    confession: [
      L('octave', '… La première année, le gagnant n’est pas venu. J’ai mis l’argent de côté pour lui. En mars, j’ai payé mon loyer avec. J’ai inventé un nom, pour que la salle applaudisse quelqu’un. Ils ont applaudi si fort.'),
      L('octave', 'Achille m’a tendu ses feuilles. Il était fier. Il m’a dit : « Il y a un voleur chez nous, Octave. Tu m’aideras à le trouver ? » Il n’a pas pensé à moi une seule seconde. C’est ça que je n’ai pas supporté.'),
      L('octave', 'Il s’est tourné vers le pilier et il a dit : « Bonsoir. Je m’appelle Achille. » Vingt-deux ans que je parlais à sa place. C’était la première fois que j’entendais sa voix. Elle était belle. Elle était bien plus belle que la mienne.'),
      L('octave', 'À dix-neuf heures, j’ai crié « neuf » avec les enfants. J’ai regardé le costume, et j’ai oublié. Pendant neuf secondes, je vous jure, j’ai cru qu’il était revenu.')
    ] }
];
