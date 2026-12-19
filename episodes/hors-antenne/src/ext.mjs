// Hors antenne — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// perquisition), labo, autopsie vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques de l'épisode : test ADN express, réalité augmentée, plan 3D, appel du commissariat,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  castaing: { pitch: 0.8, rate: 0.95 }, brunel: { pitch: 1.15, rate: 1 }, garnier: { pitch: 1, rate: 1.12 }, dupuy: { pitch: 1.25, rate: 1.08 },
  valade: { pitch: 0.9, rate: 1.1 }, benali: { pitch: 0.7, rate: 0.88 }, vernet: { pitch: 1.2, rate: 0.98 },
  rouviere: { name: 'Commissaire Anne Rouvière', pitch: 1.05, rate: 1.02 }, morel: { name: 'Dr Claire Morel', pitch: 1.1, rate: 0.98 },
  royer: { name: 'Damien Royer', pitch: 0.7, rate: 1 }, labo: { name: 'Labo de l’IML', pitch: 1, rate: 1.05 }, serveur: { name: 'Le serveur de la brasserie', pitch: 0.95, rate: 1.1 },
  avocat: { name: 'Me Hugues Delorme', pitch: 0.75, rate: 1 }, faure: { name: 'Hélène Faure (Valcroze TV)', pitch: 1.15, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'lancer les perquisitions (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez le groupe crime. Vous seul pouvez lancer une perquisition. Cette nuit, vous étiez à la radio dès 0 h 20.',
      secret: 'À **0 h 25**, quand Olivier Castaing est arrivé à la radio, prévenu par le veilleur, vous lui avez serré la main dans le hall. Il portait son manteau bleu marine, boutonné de travers : **il lui manquait le troisième bouton**. Vous l’avez noté sans y penser.' },
    { id: 'scientifique', icon: '●', name: 'Légiste', power: ['morgue'], powerText: 'entrer à l’IML, mener l’appel vidéo d’autopsie, lancer le test ADN.',
      brief: 'Vous êtes l’enquêtrice légiste. Vous seule entrez à l’IML, tenez l’appel vidéo avec le Dr Morel et pouvez lancer l’unique test ADN express.',
      secret: 'Le Dr Morel vous a dit au téléphone, sans l’écrire : **« Dans la plaie, j’ai trouvé des éclats de pierre noire, polie. Pas du bois, pas du métal peint. Cherchez un objet lourd avec une base en pierre. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêtrice', power: ['proximite'], powerText: 'recevoir les confidences des gens de la radio.',
      brief: 'Les gens de la radio vous parlent volontiers. Rachid Benali, le veilleur, vous connaît depuis l’école.',
      secret: 'Rachid Benali vous a confié ce matin, à voix basse : **« À 23 h 35, le directeur a appelé le standard. Il m’a dit : “Dites à Damien qu’il est en forme ce soir, je l’écoute à la brasserie.” En vingt-deux ans, il n’a jamais appelé le standard pour ça. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les serveurs, les opérateurs et les banques.',
      brief: 'Vous croisez les données : badges, automate de diffusion, téléphonie, banques. Ce matin, vous avez parlé à l’éditeur du logiciel de diffusion.',
      secret: 'L’éditeur du logiciel vous a confirmé : **le serveur garde chaque émission trente jours, découpée en six segments. Seul le poste PROG-2, au bureau de la programmation, permet d’insérer un fichier à la main dans la grille ; la régie technique ne le peut pas.**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Fin de la garde à vue', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant la fin de la garde à vue de Léo Garnier, à 18 h, avec des événements (appel de la commissaire, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'La garde à vue de Léo Garnier expire à 18 h. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant la fin de la garde à vue',
  end: { short: 'Garde à vue expirée', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : Léo Garnier est sorti, et le directeur a eu le temps de prendre un avocat et de préparer sa défense.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : des personnes que vous avez aidées reviennent. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' },
    { ep: 2, title: 'Épisode 2 — La Servante' },
    { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' }
  ],
  bonus: [{ if: 'ep4:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan de la radio et de Valcroze ----------
export const map = {
  title: 'Radio Valcroze et le centre-ville', w: 1000, h: 680, ill: 'hr_carte',
  places: [
    { id: 'hall', name: 'Hall d’accueil', short: 'Hall', icon: '⌂', x: 470, y: 540, sub: 'Portique, caméra, banque du veilleur', pieces: ['A05', 'A06', 'B06'],
      desc: 'Le portique à badge, la caméra au plafond, la banque d’accueil de Rachid Benali et son thermos. Une affiche de « Nuit blanche » barrée d’un crêpe noir.' },
    { id: 'regie', name: 'Régie technique', short: 'Régie', icon: '◫', x: 300, y: 560, sub: 'Console du technicien de nuit', pieces: ['A14', 'B09'],
      desc: 'Une console de quatre mètres, des vumètres, l’écran de l’automate. Le fauteuil de Léo Garnier est vide.' },
    { id: 'studioA', name: 'Studio A', short: 'Studio A', icon: '🎙', x: 470, y: 400, sub: 'Studio des directs', pieces: ['A07', 'A10'],
      desc: 'La console de l’animateur, deux micros, le fauteuil des invités, et au-dessus une verrière. La vitrine du Micro d’or est vide.' },
    { id: 'archives', name: 'Archives et réserve des disques', short: 'Archives', icon: '▤', x: 470, y: 250, sub: 'Scène du crime (réalité augmentée)', pieces: ['A01', 'A03', 'A12'],
      desc: 'Rangées de cartons, une table de consultation, et au fond la réserve des disques, sans fenêtre. Les scellés sont posés. Pointez votre téléphone pour revoir la pièce telle qu’elle était la nuit du crime (écran « Réalité augmentée »).' },
    { id: 'prog', name: 'Bureau de la programmation', short: 'Programmation', icon: '⌨', x: 650, y: 230, act: 2, sub: 'Poste PROG-2', lock: { item: 'badge', text: 'La porte est fermée. Le badge de Damien Royer ouvre les bureaux du 2e : il est dans ses poches, à l’IML.' }, pieces: ['B02', 'C02'],
      desc: 'Deux écrans, le poste PROG-2 qui pilote l’automate, une tasse de thé froide. La fenêtre donne sur le palier de secours.' },
    { id: 'bureau', name: 'Bureau du directeur', short: 'Direction', icon: '▣', x: 290, y: 230, act: 2, sub: 'Perquisition minutée', lock: { flag: 'z:insertion', text: 'Il faut un mandat : résolvez l’énigme « Le faux direct » (acte II).' }, pieces: ['B12', 'C04'],
      desc: 'Un grand bureau, la photo de la remise du Micro d’or, des classeurs. L’avocat du directeur est là, montre en main.' },
    { id: 'secours', name: 'Escalier de secours', short: 'Secours', icon: '⇵', x: 790, y: 300, act: 2, sub: 'Palier du 2e dans le noir', pieces: ['B03', 'B10'],
      desc: 'Un escalier métallique sur la façade arrière, une porte coupe-feu grise, un palier intérieur dont la lumière ne s’allume pas. Prenez votre lampe.' },
    { id: 'brasserie', name: 'Brasserie du Théâtre', short: 'Brasserie', icon: '☕', x: 860, y: 560, sub: 'Place du Théâtre', pieces: ['B07'],
      desc: 'Banquettes rouges, miroirs, une radio derrière le comptoir.',
      actions: [{ id: 'serveur', label: 'Parler au serveur de la table 12', name: 'Le serveur de la brasserie', kind: 'meet', when: { act: 2 }, sets: ['serveur'], feed: 'a parlé au serveur de la brasserie',
        lines: [L('serveur', 'Le monsieur de la table 12 ? Arrivé à 23 h 25, essoufflé, comme s’il avait couru. Il a voulu qu’on mette Radio Valcroze. Il a regardé sa montre trois fois avant que Damien Royer reprenne l’antenne. Après, il n’a presque pas touché à son assiette.')] }] },
    { id: 'hotel', name: 'Hôtel du Parc', short: 'Hôtel', icon: '⌘', x: 140, y: 600, sub: 'Chambre 21 : É. Vernet', pieces: ['B08', 'C08'],
      desc: 'Un hôtel calme près du jardin public. La réceptionniste a vu Élodie Vernet rentrer à 22 h 58, puis à 23 h 35.' },
    { id: 'domicile', name: 'Domicile d’Olivier Castaing', short: 'Tilleuls', icon: '⌂', x: 150, y: 150, act: 3, sub: '7, allée des Tilleuls', pieces: ['C05', 'C03'],
      desc: 'Une maison de ville. Sur la boîte aux lettres, deux noms : « O. Castaing » et « Studio Lumen ».' },
    { id: 'iml', name: 'IML de Valcroze', short: 'IML', icon: '✚', x: 870, y: 130, sub: 'Réservé à la Légiste', lock: { role: 'morgue', text: 'Accès réservé à la Légiste.' }, pieces: ['A02', 'A13', 'B01'],
      desc: 'Institut médico-légal. Le Dr Morel vous reçoit entre deux examens.' },
    { id: 'police', name: 'Hôtel de police', short: 'Police', icon: '★', x: 620, y: 620, sub: 'Garde à vue de Léo Garnier', pieces: ['A11', 'B04'],
      desc: 'Le bureau de la commissaire Rouvière au 3e, et au sous-sol la salle de garde à vue.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, perquisition ----------
export const scenes = [
  { id: 'studio', act: 1, place: 'studioA', title: 'Le studio A, tel qu’il a été trouvé à 23 h 46', ill: 'hr_studio', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'console', x: 500, y: 450, r: 40, zoom: 2, label: 'La console de l’animateur', text: 'La touche « Séquence 23 h » est restée allumée : flash puis magazine, lancés d’un seul geste. Aucune autre touche pressée ensuite.', sets: ['console_lancee'] },
      { id: 'verriere', x: 500, y: 70, r: 50, zoom: 2, label: 'La verrière', text: 'Une verrière au-dessus du studio. Les techniciens le savent : quand il pleut, on l’entend dans les micros, un crépitement régulier.', sets: ['verriere'] },
      { id: 'fauteuil', x: 230, y: 440, r: 36, zoom: 2, label: 'Le fauteuil des invités', text: 'Vide. Élodie Vernet y avait oublié son écharpe ; elle est revenue la chercher à 23 h 22, accompagnée du veilleur.' },
      { id: 'vitrine', x: 860, y: 230, r: 30, zoom: 2.5, label: 'La vitrine du Micro d’or', text: 'Vide depuis 16 h : une étiquette scotchée par la régie dit « Aux archives pour la photo — L. G. ».', sets: ['vitrine'] },
      { id: 'horloge', x: 860, y: 90, r: 18, zoom: 3, label: 'L’horloge du studio', text: 'Synchronisée sur l’horloge de l’automate. Elle indique, dans un coin, « ON AIR » éteint depuis 22 h 59.' }
    ] },
  { id: 'palier', act: 2, place: 'secours', dark: true, beam: 15, title: 'Le palier de secours du 2e, dans le noir', ill: 'hr_secours', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'bouton', x: 300, y: 560, r: 16, label: 'Un bouton au pied de la porte', text: 'Dans la rainure du seuil de la porte coupe-feu : un **bouton de corne** bleu nuit, quatre trous, un bout de fil arraché. Placé sous scellé « bouton ».', item: 'bouton' },
      { id: 'ampoule', x: 520, y: 90, r: 20, label: 'Le plafonnier', text: 'L’ampoule n’est pas grillée : elle est **dévissée d’un tour**. Quelqu’un voulait que ce palier reste dans le noir.', sets: ['ampoule_devissee'] },
      { id: 'traces', x: 700, y: 560, r: 30, label: 'Des traces dans la poussière', text: 'Dans la poussière grise du palier, des traces fraîches de **semelles lisses**, de la porte coupe-feu vers le couloir, puis retour.', sets: ['traces_secours'] },
      { id: 'barre', x: 220, y: 330, r: 26, label: 'La barre anti-panique', text: 'La barre de la porte coupe-feu. De l’autre côté, rien : ni poignée ni serrure. On ne peut l’ouvrir que d’ici.', sets: ['barre_interieur'] }
    ] },
  { id: 'bureau', act: 2, place: 'bureau', title: 'Perquisition — bureau du directeur', ill: 'hr_bureau', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'L’avocat d’Olivier Castaing ne vous accorde que le temps légal : 5 minutes.', closed: 'L’avocat a refermé la porte du bureau. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'agenda', x: 300, y: 390, r: 18, zoom: 3, label: 'L’agenda ouvert', text: 'Agenda ouvert au vendredi 20 novembre. À 23 h, une seule lettre, entourée deux fois : « **D.** »', sets: ['agenda_23h'] },
      { id: 'enveloppe', x: 640, y: 420, r: 16, zoom: 3, label: 'Une enveloppe dans le tiroir', text: 'Au fond du tiroir : une enveloppe kraft marquée « D. — 4 », avec **4 000 € en billets de 50**. Jamais remise.', sets: ['enveloppe_4000'] },
      { id: 'lumen', x: 160, y: 230, r: 20, zoom: 2.5, label: 'Un tampon dans le classeur', text: 'Dans un classeur, un tampon encreur « **STUDIO LUMEN SARL — Bon pour accord** ». Celui des factures payées par la radio.', sets: ['tampon_lumen'] },
      { id: 'photo', x: 800, y: 200, r: 26, zoom: 2, label: 'La photo encadrée', text: 'Juin 2019 : Olivier Castaing tend le Micro d’or à Damien Royer. Ils rient tous les deux.' },
      { id: 'corbeille', x: 900, y: 540, r: 18, zoom: 3, label: 'La corbeille', text: 'Un brouillon d’hommage, daté de samedi 9 h : « Damien était notre voix. Ce soir, la radio se tait. » Trois versions raturées.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'statuette', act: 1, name: 'Micro d’or (scellé « statuette »)', desc: 'Statuette de bronze, 2,3 kg, socle carré de marbre noir. Relevée en réalité augmentée aux archives.' },
  { id: 'tasses', act: 1, name: 'Deux gobelets', desc: 'Deux gobelets du distributeur, trouvés sur la table de consultation des archives.' },
  { id: 'badge', act: 1, name: 'Badge de Damien Royer', desc: 'Badge du personnel : hall, studios, archives, bureaux du 2e.' },
  { id: 'usb', act: 1, name: 'Clé USB de Damien Royer', desc: 'Clé USB noire trouvée dans la poche de la victime.' },
  { id: 'bouton', act: 2, name: 'Bouton de corne', desc: 'Bouton bleu nuit, quatre trous, fil arraché, trouvé au seuil de la porte coupe-feu.' }
];

export const lab = [
  { item: 'statuette', act: 1, delay: 8, title: 'Micro d’or', sets: ['fibres_socle'], result: 'Le socle a été essuyé. Sur l’arête du socle, des **fibres de laine bleu marine** ; sur le corps de la statuette, les empreintes de Léo Garnier (anciennes). Une trace de contact sous le socle peut servir au **test ADN express** (un seul test possible).' },
  { item: 'tasses', act: 1, delay: 5, title: 'Gobelets', sets: ['deux_cafes'], result: 'Deux cafés du distributeur du 2e. L’un a été bu à moitié ; **l’autre n’a pas été touché**. Royer attendait quelqu’un, qui n’a pas bu.' },
  { item: 'usb', act: 1, delay: 6, title: 'Clé USB', sets: ['usb_lumen'], result: 'Un dossier « LUMEN » : **14 factures de Studio Lumen SARL** à Radio Valcroze (2023-2025), pour 186 000 €, et un fichier texte « OC.txt » protégé (ouverture en cours : contenu remis avec l’enveloppe 3).' },
  { item: 'bouton', act: 2, delay: 5, title: 'Bouton de corne', sets: ['bouton_corne'], result: 'Corne véritable, 22 mm, quatre trous. Le fil est de la **laine bleu marine**, arrachée récemment : le bouton n’est pas là depuis longtemps.' }
];

// ---------- Autopsie en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Autopsie en direct : Damien Royer', docName: 'Dr Claire Morel, IML de Valcroze', from: 'la salle d’autopsie de l’IML', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'hr_body', w: 1000, h: 640,
    intro: [L('morel', 'Bonjour. Je vous ai en vidéo, je suis devant le corps. J’ai le temps pour quatre examens avant mon rendez-vous avec le parquet : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'La tête', key: true, sets: ['plaie_carree'], lines: [L('morel', 'Une seule plaie, côté gauche. Elle garde la marque d’une arête droite, avec un angle net : un objet lourd à base carrée. Pas une chute contre une étagère : le bord est trop régulier.')] },
      { id: 'lividites', x: 520, y: 380, label: 'Les lividités', key: true, sets: ['pas_deplace'], lines: [L('morel', 'Lividités sur le côté droit, fixées. Il est tombé là où on l’a trouvé, et personne ne l’a bougé ensuite.')] },
      { id: 'poche', x: 470, y: 300, label: 'La poche de la chemise', key: true, item: 'usb', lines: [L('morel', 'Dans la poche de chemise, boutonnée : une clé USB noire. Je vous la mets sous scellé ; envoyez-la au labo.')] },
      { id: 'pantalon', x: 600, y: 470, label: 'Les poches du pantalon', item: 'badge', lines: [L('morel', 'Poche droite : son badge du personnel. Il ouvre les bureaux du 2e, d’après l’étiquette. Je vous le confie.')] },
      { id: 'mains', x: 700, y: 330, label: 'Les mains', lines: [L('morel', 'Aucune lésion de défense. Il n’a pas vu venir le coup, ou il tournait le dos.')] },
      { id: 'estomac', x: 400, y: 420, label: 'L’estomac', lines: [L('morel', 'Un café pris très peu de temps avant la mort. Rien d’autre depuis le dîner.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'rouviere', num: '03 53 48 20 00', name: 'Commissaire Anne Rouvière',
    scripts: [
      { when: { act: 3 }, lines: [L('rouviere', 'Les banques ont répondu, le serveur aussi. Castaing a accepté un dernier entretien, filmé : profitez-en. Interrompez-le quand il ment, pas avant. Et rejouez la nuit avec vos téléphones : je veux que ça tienne devant un juge.')] },
      { when: { act: 2 }, lines: [L('rouviere', 'Donc Royer était mort à 23 h 06, et tout le monde a écouté un fantôme. Trouvez qui a lancé ce fichier, et comment l’assassin est entré. Je vous rappellerai pour un point : soyez prêts.')] },
      { lines: [L('rouviere', 'Garnier sort à 18 h, avec ou sans charges. Je ne crois pas à un technicien qui frappe sa vedette avec un trophée devant la porte de son poste. Datez la mort. Ne vous fiez pas à ce qu’on a entendu.')] }
    ] },
  { id: 'iml', num: '03 53 48 40 21', name: 'IML de Valcroze (labo)',
    scripts: [{ lines: [L('labo', 'IML, labo. Envoyez vos scellés depuis l’écran « Scellés et labo » : nous rappelons dès que le résultat tombe. Pour l’ADN express, c’est un seul test, et c’est la Légiste qui le lance.')] }] },
  { id: 'standard', num: '03 53 48 90 00', name: 'Radio Valcroze (standard)',
    scripts: [{ lines: [L('benali', 'Radio Valcroze, bonsoir… Ah, c’est vous. Je suis là jusqu’à six heures. Si vous voulez revoir le hall ou l’escalier de secours, je vous ouvre.')] }] },
  { id: 'dupuy', num: '06 39 98 72 19', name: 'Margaux Dupuy',
    scripts: [
      { when: { flag: 'z:voix' }, lines: [L('dupuy', 'Paul Arnaud… c’était le 13. Je ne l’ai même pas remarqué. Qui a pu faire ça ? Il faut être à PROG-2 pour toucher à la grille, Léo ne peut pas depuis la régie.')] },
      { lines: [L('dupuy', 'Je n’arrive pas à y croire. À 23 h 31, il parlait. Je l’ai entendu. Enfin… je crois.')] }
    ] },
  { id: 'garnier', num: '06 39 98 63 02', name: 'Léo Garnier',
    scripts: [
      { when: { flag: 'garnier_libre' }, sets: ['garnier_lumiere'], lines: [L('garnier', 'Merci. Vraiment. Je vais tout vous dire : à 23 h 15, je suis monté aux archives chercher un disque. Il y avait de la lumière sous la porte de la réserve. J’ai cru que Damien y était, je suis redescendu pour ne pas me faire prendre. Et en passant devant le bureau de la programmation, il y avait de la lumière aussi. Et quelqu’un qui parlait bas.')] },
      { lines: [L('sys', 'Le téléphone de Léo Garnier est sous scellé : il est en garde à vue. Seule la commissaire peut décider de le libérer.')] }
    ] },
  { id: 'brasserie', num: '06 39 98 45 20', name: 'Brasserie du Théâtre', act: 2,
    scripts: [{ lines: [L('serveur', 'Brasserie du Théâtre. Le monsieur de la table 12 vendredi ? Arrivé à 23 h 25, essoufflé. Passez, je vous raconterai.')] }] },
  { id: 'castaing', num: '06 39 98 10 46', name: 'Olivier Castaing',
    scripts: [{ lines: [L('castaing', 'Castaing. Je suis à la disposition de la police, évidemment. Passez par mon avocat pour la suite.')] }] },
  { id: 'brunel', num: '06 39 98 27 31', name: 'Sylvie Brunel',
    scripts: [{ lines: [L('sys', 'Messagerie : « Sylvie Brunel, programmation. Laissez un message. »')] }] },
  { id: 'royer', num: '06 39 98 51 75', name: 'Damien Royer', scripts: [{ lines: [L('sys', 'Le téléphone de Damien Royer est sous scellé.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
export const msgs = [
  { id: 'rouviere_call', act: 1, trig: { after: 3 }, kind: 'call', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    variants: [
      { if: 'ep4:solved', lines: [L('rouviere', 'Anne Rouvière. La procureure de Pontaurel m’a parlé de vous : le musée Lacombe, le train de 18 h 04. J’ai demandé qu’on vous donne cette affaire.'), L('rouviere', 'Un technicien est en garde à vue, ses empreintes sont sur l’arme. Trop simple. Vous avez jusqu’à 18 h. L’IML : 03 53 48 40 21.')] },
      { lines: [L('rouviere', 'Anne Rouvière, commissaire. Damien Royer, mort aux archives de sa radio. Un technicien est en garde à vue, ses empreintes sont sur l’arme. Trop simple.'), L('rouviere', 'Vous avez jusqu’à 18 h, fin de sa garde à vue. L’IML : 03 53 48 40 21. Moi : 03 53 48 20 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'morel', fromName: 'Dr Claire Morel (appel vidéo)', num: '03 53 48 40 21',
    text: 'Le Dr Morel vous appelle en vidéo depuis la salle d’autopsie. Elle vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', from: 'ij', fromName: 'Identité judiciaire', num: '03 53 48 20 14',
    text: 'Le scan 3D des archives fait à 0 h 40 est chargé dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour voir la pièce telle qu’elle était. Pensez à saisir ce qui doit aller au labo.' },
  { id: 'dupuy_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'dupuy', fromName: 'Margaux Dupuy', num: '06 39 98 72 19',
    text: 'Bonjour, Margaux Dupuy, la productrice. On m’a dit que vous aviez l’enregistrement de 23 h 31. Je ne l’ai écouté que d’une oreille. Si quelque chose cloche, je peux vous dire qui était invité et quand.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    text: 'La commissaire Rouvière appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'brunel_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'brunel', fromName: 'Sylvie Brunel (message vocal)', num: '06 39 98 27 31',
    lines: [L('brunel', 'Sylvie Brunel, de la programmation. On me dit que vous regardez l’automate. Il a des bugs, vous savez, il insère parfois des fichiers tout seul. Je peux vous expliquer, si vous voulez. Je suis partie tôt vendredi, je n’ai rien vu.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'castaing', from: 'rouviere', fromName: 'Salle d’audition (vidéo)', num: '03 53 48 20 00',
    text: 'Olivier Castaing est installé en salle d’audition, caméra allumée. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'castaing_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'castaing', fromName: 'Olivier Castaing (message vocal)', num: '06 39 98 10 46',
    lines: [L('castaing', 'Olivier Castaing. Je veux bien répondre à vos questions, mais je vous préviens : mon avocat arrive à 18 h. Après, ce sera par écrit.')] },
  { id: 'gav_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    text: '16 h. Mi-temps. Le juge des libertés me demande si je prolonge encore Garnier : je ne peux pas. À 18 h, il sort.' },
  { id: 'gav_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    text: '17 h 50. Dix minutes. Je veux votre accusation complète.' },
  { id: 'gav_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    text: '18 h. Garnier est sorti. Portez quand même votre accusation (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'VALCROZE TV', anchor: 'Hélène Faure', title: 'Édition spéciale : la voix de la nuit s’est tue', ill: 'df_tv', params: { head: 'LA VOIX DE LA NUIT S’EST TUE', sub: 'Mort de Damien Royer', channel: 'VALCROZE TV' },
    ticker: ['Radio Valcroze : l’animateur Damien Royer retrouvé mort', 'Un technicien en garde à vue', 'Ciel dégagé ce week-end sur l’Auvergne'],
    lines: [L('faure', 'Bonsoir. La région a perdu une voix. Damien Royer, l’animateur de « Nuit blanche », a été retrouvé mort dans les archives de Radio Valcroze.'), L('faure', 'Selon nos informations, il a parlé à l’antenne jusqu’à 23 h 44. Le technicien de nuit, dont les empreintes figurent sur l’arme, est en garde à vue. Royer était seul aux archives, assure-t-on à la radio.'), L('faure', 'Le directeur, Olivier Castaing, dînait en ville à 23 h 30 et l’écoutait. L’arme serait le Micro d’or, son trophée.')],
    claims: [
      { t: 'Damien Royer a parlé à l’antenne jusqu’à 23 h 44.', false: true, why: 'Faux : sa montre détecte la chute à 23:06:14 (A09) ; la voix de 23 h 31 reçoit l’invité du 13 (A07, A10).' },
      { t: 'Le technicien de nuit est en garde à vue.', false: false, why: 'Vrai (A11).' },
      { t: 'L’arme serait la statuette du Micro d’or.', false: false, why: 'Vrai (A01, A12).' },
      { t: 'Les empreintes du technicien prouvent qu’il a frappé.', false: true, why: 'Faux : il a porté la statuette à 16 h (A12) et il est à sa console à 23 h 06 (A14).' },
      { t: 'Le directeur dînait à la brasserie vers 23 h 30.', false: false, why: 'Vrai : à table à 23 h 25, paiement à 23 h 28 (B07).' },
      { t: 'Royer était seul aux archives.', false: true, why: 'Faux : deux gobelets sur la table (A01, A03), deux cafés à 23:01:40.' }
    ] },
  { act: 3, channel: 'VALCROZE TV', anchor: 'Hélène Faure', title: 'Édition spéciale : le faux direct', ill: 'df_tv', params: { head: 'LE FAUX DIRECT', sub: 'L’enquête bascule', channel: 'VALCROZE TV' },
    ticker: ['Radio Valcroze : la voix de 23 h 31 était un enregistrement', 'La Région annonce un contrôle des comptes de la radio', 'Le technicien libéré ?'],
    lines: [L('faure', 'Rebondissement à Radio Valcroze. La voix entendue à 23 h 31 serait celle d’une ancienne émission, programmée, nous dit-on, depuis le studio A.'), L('faure', 'Il ne pleuvait pourtant pas vendredi soir à Valcroze. La porte de secours aurait été forcée. Le journaliste Thomas Valade présentait le flash de 23 h.'), L('faure', 'La Région prévoit un contrôle des comptes de la radio. Et la romancière Élodie Vernet aurait été vue au studio A à 23 h 06.')],
    claims: [
      { t: 'L’enregistrement de 23 h 31 a été programmé depuis le studio A.', false: true, why: 'Faux : depuis le poste PROG-2, au bureau de la programmation (B02).' },
      { t: 'Il ne pleuvait pas sur Valcroze vendredi soir.', false: false, why: 'Vrai : 0,0 mm (B11).' },
      { t: 'La porte de secours a été forcée.', false: true, why: 'Faux : elle a été ouverte de l’intérieur, sans effraction (B03).' },
      { t: 'Thomas Valade présentait le flash de 23 h.', false: false, why: 'Vrai : de 23:00:00 à 23:06:30 (A10, B05).' },
      { t: 'La Région va contrôler les comptes de la radio.', false: false, why: 'Vrai : le 1er décembre (C04).' },
      { t: 'Élodie Vernet était au studio A à 23 h 06.', false: true, why: 'Faux : en taxi puis à son hôtel jusqu’à 23 h 12 (B08).' }
    ] }
];

// ---------- Trajets (frise) ----------
const EDGES = [['archives', 'prog', 1], ['archives', 'studioA', 2], ['archives', 'studioB', 2], ['studioA', 'studioB', 1], ['studioB', 'redaction', 1], ['redaction', 'hall', 2], ['hall', 'regie', 1], ['hall', 'cour', 1], ['archives', 'impasse', 3], ['prog', 'impasse', 3], ['impasse', 'ville', 5], ['hall', 'ville', 5], ['archives', 'regie', 3]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m] of edges) if (d[a] && d[b]) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la soirée ----------
const FP = [['archives', 'Archives (2e)'], ['prog', 'Bureau de la programmation (2e)'], ['studioA', 'Studio A (1er)'], ['studioB', 'Studio B (1er)'], ['redaction', 'Rédaction (1er)'], ['regie', 'Régie technique'], ['hall', 'Hall'], ['cour', 'Cour (zone fumeurs)'], ['impasse', 'Impasse du Four (escalier de secours)'], ['ville', 'En ville (taxi, hôtel, brasserie)']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['23:00', '23:04', '23:06', '23:15'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['royer', 'castaing'],
  intro: 'Vendredi 20 novembre, de 23 h 00 à 23 h 15 : où était chacun ?',
  people: [['royer', 'Damien Royer (la victime)'], ['castaing', 'Olivier Castaing'], ['brunel', 'Sylvie Brunel'], ['garnier', 'Léo Garnier'], ['valade', 'Thomas Valade'], ['dupuy', 'Margaux Dupuy'], ['benali', 'Rachid Benali'], ['vernet', 'Élodie Vernet']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: travelFor(FP.map(([id]) => id)),
  cells: {
    royer: row(['studioA', 'archives', 'archives', 'archives'], {
      '23:00': [pr('studioA', 1, 'il lance flash et magazine à 23 h du studio A (A10) ; la montre compte ses pas à partir de 22 h 58 (A09).')],
      '23:04': [pr('archives', 1, 'son badge ouvre les archives à 23:03:15 (A05).')],
      '23:06': [pr('archives', 1, 'chute brutale détectée à 23:06:14 (A09).', ['z:heure'])],
      '23:15': [pr('archives', 2, 'plus un pas après 23 h 06 (A09) ; le corps n’a pas été déplacé (B01).')]
    }),
    castaing: row(['impasse', 'archives', 'archives', 'prog'], {
      '23:00': [pr('impasse', 2, 'la porte coupe-feu, qui ne s’ouvre que de l’intérieur, s’ouvre à 23:02:10 (B03) ; aucune caméra ne le revoit (B06) ; seul chemin sans caméra : l’escalier de secours (plan 3D).', ['plan_secours'])],
      '23:04': [pr('archives', 2, 'rendez-vous « O. C. » aux archives à 23 h (B13).'), pr('archives', 3, 'deux cafés pris par Royer à 23:01:40 (C13) ; son bouton sur le palier de secours (C11).', ['castaing_bouton', 'bouton_corne'])],
      '23:06': [pr('archives', 2, 'son ADN sous le socle de l’arme (test ADN express).', ['adn_castaing']), pr('archives', 3, 'fibres bleu marine sur le socle (labo), comme son manteau (B06, C05).', ['fibres_socle'])],
      '23:15': [pr('prog', 3, 'il attend dans le bureau de Sylvie Brunel jusqu’à 23 h 19 (aveux).', ['castaing_aveu', 'brunel_aveu'])]
    }, all(() => cl('ville', 'son audition'))),
    brunel: row(['prog', 'prog', 'prog', 'prog'], {
      '23:00': [pr('prog', 1, 'entrée par le hall à 21:40, ressortie seulement à 23:52 (A05).')],
      '23:04': [pr('prog', 3, 'session PROG-2 ouverte de 21:41 à 23:49 (C02).')],
      '23:06': [pr('prog', 3, 'session PROG-2 ouverte de 21:41 à 23:49 (C02).')],
      '23:15': [pr('prog', 3, 'session PROG-2 ouverte de 21:41 à 23:49 (C02).')]
    }, all(() => cl('ville', 'son audition'))),
    garnier: row(['regie', 'regie', 'regie', 'archives'], {
      '23:00': [pr('regie', 1, 'bascule de l’antenne à 23:00:02 (A14).')],
      '23:04': [pr('regie', 1, 'contrôle de l’émetteur à 23:04:30 (A14).')],
      '23:06': [pr('regie', 1, 'bascule sur le magazine à 23:06:40 (A14).')],
      '23:15': [pr('archives', 1, 'badge aux archives à 23:15:40 (A05) ; aucune action à la console entre 23:12:05 et 23:19:20 (A14).')]
    }, all(() => cl('regie', 'son audition'))),
    valade: row(['studioB', 'studioB', 'studioB', 'redaction'], {
      '23:00': [pr('studioB', 1, 'flash en direct de 23:00:00 à 23:06:30 (A10).')],
      '23:04': [pr('studioB', 1, 'flash en direct de 23:00:00 à 23:06:30 (A10).')],
      '23:06': [pr('studioB', 2, 'à l’antenne jusqu’à 23:06:30 (B05).')]
    }, all((s) => cl(s === '23:15' ? 'redaction' : 'studioB', 'son audition'))),
    dupuy: row(['cour', 'cour', 'cour', 'redaction'], all((s) => (s === '23:15' ? [] : [pr('cour', 2, 'filmée dans la zone fumeurs de 23:00 à 23:10 (B06).')])), all((s) => cl(s === '23:15' ? 'redaction' : 'cour', 'son audition'))),
    benali: row(['hall', 'hall', 'hall', 'hall'], all(() => [pr('hall', 2, 'à la banque d’accueil, filmé, de 22:00 à 23:20 (B06).')]), all(() => cl('hall', 'son audition'))),
    vernet: row(['ville', 'ville', 'ville', 'ville'], all(() => [pr('ville', 2, 'en taxi ou à l’hôtel de 22:46 à 23:19 (B08).')]), all(() => cl('ville', 'son audition')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'nuit', act: 2, a: 'garnier', b: 'brunel', title: 'Léo Garnier face à Sylvie Brunel : le 2e étage',
    intro: 'Le technicien, sorti un instant de garde à vue, et la responsable de la programmation, face à face. L’un dit n’avoir pas quitté la régie, l’autre être partie à 22 h. Ils ne peuvent pas avoir raison tous les deux sur tout.',
    outro: 'Sylvie Brunel garde les mains à plat sur la table. Léo Garnier, lui, la regarde enfin en face.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Je n’ai pas quitté la régie de la soirée.', b: 'Moi, j’étais chez moi dès 22 h.',
        opts: [
          { t: 'Monsieur Garnier, votre badge ouvre les archives à 23:15:40 (A05), et votre console ne bouge pas de 23:12 à 23:19 (A14).', ok: true, sets: ['garnier_archives'], reply: [L('garnier', 'D’accord. Je suis monté chercher un disque. Mais à 23 h 06, j’étais en bas, la console le dit !'), L('brunel', 'Tu vois, il ment.', true)] },
          { t: 'Madame Brunel, connaissiez-vous bien Damien Royer ?', reply: [L('brunel', 'Vingt ans de travail ensemble. On ne se parlait plus beaucoup.')] },
          { t: 'Monsieur Garnier, Royer avait demandé votre renvoi.', reply: [L('garnier', 'Pour dix secondes de blanc. On ne tue pas pour ça.')] }
        ] },
      { a: 'En haut, tout était noir. Il n’y avait personne au 2e.', b: 'Puisque je vous dis que j’étais partie.',
        opts: [
          { t: 'Madame Brunel, votre badge ne repasse le portique qu’à 23:52 (A05), et la caméra du hall vous voit sortir à cette heure-là (B06).', ok: true, sets: ['brunel_tard'], reply: [L('brunel', 'J’ai… travaillé tard. Je ne voulais pas qu’on croie que…'), L('garnier', 'Il y avait de la lumière sous la porte de la programmation. Je l’ai vue en redescendant.', true)] },
          { t: 'Monsieur Garnier, aviez-vous le droit de monter aux archives ?', reply: [L('garnier', 'Pas pendant un direct. C’est pour ça que je l’ai caché.')] },
          { t: 'Madame Brunel, que pensiez-vous de « Nuit blanche » ?', reply: [L('brunel', 'Que c’était la meilleure émission de la radio. Et la plus fatigante.')] }
        ] },
      { a: 'Je n’ai jamais touché à l’automate. Je ne peux pas, depuis la régie.', b: 'L’automate a des bugs. Il insère des fichiers tout seul.',
        opts: [
          { t: 'Madame Brunel, à 23:24:10, l’automate reçoit une insertion manuelle depuis PROG-2, le poste de votre bureau (B02).', ok: true, requires: ['z:insertion'], sets: ['brunel_prog'], reply: [L('brunel', 'N’importe qui peut s’asseoir à mon poste…'), L('garnier', 'À cette heure-là ? Il n’y avait que toi au 2e.', true)] },
          { t: 'Monsieur Garnier, savez-vous programmer un fichier ?', reply: [L('garnier', 'Une urgence, un jingle, oui. Pas un segment d’archives dans la grille.')] },
          { t: 'Madame Brunel, aimiez-vous Damien Royer ?', reply: [L('brunel', 'Non. Mais ce n’est pas la question.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Hugues Delorme, avocat de la défense', bonus: 3,
  intro: 'Le juge des libertés vous accorde dix minutes. Me Hugues Delorme, avocat d’Olivier Castaing, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
  rounds: [
    { objection: '« Monsieur le juge, toute la région a entendu Damien Royer jusqu’à 23 h 44. Mon client dînait depuis 23 h 25. Fin de l’histoire. »',
      opts: [
        { t: 'La voix de 23 h 31 est l’émission du 13 novembre : l’invité du 13 (A07, A10), la pluie du 13 alors qu’il faisait sec (B11, C06) ; la montre s’arrête à 23:06:14 (A09).', ok: true, reply: [L('avocat', 'Soit. Il serait mort plus tôt. Cela ne place pas mon client aux archives.')] },
        { t: 'Le médecin du SAMU s’est trompé d’heure.', reply: [L('avocat', 'Une opinion contre une autre. Des faits, s’il vous plaît.')] },
        { t: 'Le serveur dit qu’il est arrivé essoufflé.', reply: [L('avocat', 'On a le droit de courir pour dîner.')] }
      ] },
    { objection: '« Mon client est sorti à 22 h 31, devant la caméra, et n’est jamais revenu. »',
      opts: [
        { t: 'Il avait un mobile financier.', reply: [L('avocat', 'Un mobile n’ouvre pas les portes.')] },
        { t: 'La porte coupe-feu s’ouvre de l’intérieur à 23:02:10 et 23:19:05 (B03) ; son bouton de manteau est sur le palier (C05, C11) ; il écrit « 23 h. Escalier. Ouvre. » (C09).', ok: true, reply: [L('avocat', 'Hm. Admettons qu’il soit monté. Rien ne dit qu’il ait frappé.')] },
        { t: 'Le veilleur ne l’a pas vu revenir.', reply: [L('avocat', 'Justement : il n’est pas revenu.')] }
      ] },
    { objection: '« Les empreintes sur la statuette sont celles du technicien. C’est lui que vous teniez à 2 h du matin. »',
      opts: [
        { t: 'Garnier a porté la statuette à 16 h (A12) et il est à sa console à 23:06:40 (A14) ; sous le socle, l’ADN express et les fibres bleu marine désignent l’accusé.', ok: true, reply: [L('avocat', 'L’ADN express… Je demanderai une contre-expertise.')] },
        { t: 'Garnier n’a pas de mobile.', reply: [L('avocat', 'Royer avait demandé son renvoi. C’est un mobile.')] },
        { t: 'Garnier a été libéré.', reply: [L('avocat', 'Libéré n’est pas innocenté.')] }
      ] },
    { objection: '« Et pourquoi un directeur respecté tuerait-il sa propre vedette ? »',
      opts: [
        { t: 'Ils se disputaient sur la programmation.', reply: [L('avocat', 'Comme dans toutes les radios de France.')] },
        { t: 'Royer voulait sa place.', reply: [L('avocat', 'Rien ne le montre.')] },
        { t: 'Royer le faisait chanter : 4 000 € par mois (C01, C12) contre son silence sur Studio Lumen, la société de son père, à son adresse (C03, B12), avant le contrôle de la Région (C04).', ok: true, reply: [L('avocat', 'Je… je n’ai pas d’autre question, monsieur le juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier du groupe crime de Valcroze. Avec Olivier Castaing, Sylvie Brunel, et la voix de Damien Royer.',
  witnesses: [],
  frames: [
    { t: 'Mardi 15 septembre', ill: 'hr_frame', params: { k: 'virement' }, tags: ['acc:pourquoi', 'hint:virements', 'hint:mobile'], narr: 'Premier virement de 4 000 € à Damien Royer, libellé « remboursement ». Royer a trouvé les factures de Studio Lumen dans les cartons des archives. Il ne dénonce pas : il encaisse.' },
    { t: 'Vendredi, 16 h', ill: 'hr_frame', params: { k: 'statuette' }, tags: ['hint:arme', 'hint:garnier'], narr: 'Léo Garnier porte le Micro d’or du studio A aux archives, à pleines mains, pour la photo du site. Il la pose sur l’étagère du fond.' },
    { t: '22 h 31', ill: 'hr_frame', params: { k: 'hall' }, tags: ['hint:brasserie'], narr: 'Olivier Castaing passe le portique, salue Rachid Benali, sort par la rue des Tanneurs, bien en face de la caméra du hall.' },
    { t: '22 h 52', ill: 'hr_frame', params: { k: 'sms' }, tags: ['acc:complice', 'hint:complice'], narr: 'Dans la rue, il écrit à Sylvie Brunel : « 23 h. Escalier. Ouvre. » Elle répond : « Il est déjà monté avec le carton. »' },
    { t: '23 h 00', ill: 'hr_frame', params: { k: 'studio' }, tags: ['frise:royer:23:00', 'hint:valade'], narr: 'Damien Royer lance le flash de Thomas Valade et le magazine, d’une seule touche. Il a une demi-heure. Au distributeur du 2e, il prend deux cafés.' },
    { t: '23 h 02', ill: 'hr_frame', params: { k: 'secours' }, tags: ['hint:entree', 'frise:castaing:23:00', 'frise:brunel:23:04'], narr: 'Sur le palier plongé dans le noir, Sylvie Brunel pousse la barre de la porte coupe-feu. Castaing entre. Son manteau accroche le seuil ; un bouton tombe dans la rainure.' },
    { t: '23 h 06', ill: 'hr_frame', params: { k: 'archives' }, tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'frise:castaing:23:06', 'frise:royer:23:06'], narr: 'Royer étale les factures sur la table, une par une. « Le 15, ce sera 6 000. » Castaing prend la statuette sur l’étagère. Un seul coup. Au poignet de Royer, la montre affiche : « Vous êtes tombé ? »' },
    { t: '23 h 15', ill: 'hr_frame', params: { k: 'garnier' }, tags: ['frise:garnier:23:15'], narr: 'Léo Garnier badge aux archives pour chercher un disque. De la lumière sous la porte de la réserve. Il croit que Royer y travaille, et redescend sans un bruit.' },
    { t: '23 h 19', ill: 'hr_frame', params: { k: 'escalier' }, tags: ['frise:castaing:23:15'], narr: 'Castaing ressort par la porte coupe-feu et descend l’escalier de secours. À 23 h 21, il écrit : « Passe le 13. »' },
    { t: '23 h 24', ill: 'hr_frame', params: { k: 'prog' }, tags: ['acc:mise', 'hint:insertion'], narr: 'Au poste PROG-2, Sylvie Brunel cherche l’émission du vendredi 13 et glisse son troisième segment dans la grille, à 23 h 31 et 40 secondes.' },
    { t: '23 h 31', ill: 'hr_frame', params: { k: 'pluie' }, tags: ['acc:mise', 'hint:voix'], narr: 'Sur toutes les radios de la ville : « Il pleut des cordes sur Valcroze ce soir. » Le ciel est clair. À la brasserie, Castaing a demandé qu’on monte le son.' },
    { t: 'Samedi, 17 h 40', ill: 'hr_frame', params: { k: 'fin' }, tags: ['chrono', 'acc:qui'], narr: 'Dans le couloir de l’hôtel de police, Olivier Castaing croise Léo Garnier qui sort. Aucun des deux ne dit un mot.' }
  ]
};

// =====================================================================
// Les sept mécaniques de l'épisode 5
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN express — sous le socle du Micro d’or', item: 'statuette', delay: 12, cost: 10, power: 'morgue',
    intro: 'Sous le socle du Micro d’or, essuyé en surface, l’identité judiciaire a prélevé une trace de contact. Le labo rapide de l’IML peut la comparer à **un seul profil** parmi ceux prélevés cette nuit sur le personnel présent : résultat en 12 minutes.',
    missing: 'Il faut d’abord saisir la statuette : revoyez les archives en réalité augmentée et relevez le Micro d’or au sol.',
    candidates: [
      { id: 'castaing', name: 'Olivier Castaing', sub: 'Directeur (prélèvement de 0 h 30)', match: true, sets: ['adn_castaing'], result: '**Correspondance.** La trace sous le socle est celle d’Olivier Castaing. Il a tenu la statuette par le socle, récemment, avec force.' },
      { id: 'garnier', name: 'Léo Garnier', sub: 'Technicien (garde à vue)', result: 'Pas de correspondance sous le socle. Les empreintes de Léo Garnier sont sur le corps de la statuette, pas dessous : cohérent avec un transport à pleines mains.' },
      { id: 'brunel', name: 'Sylvie Brunel', sub: 'Programmation (prélèvement de 1 h)', result: 'Pas de correspondance. Sylvie Brunel n’a pas tenu cette statuette par le socle.' },
      { id: 'valade', name: 'Thomas Valade', sub: 'Journaliste (prélèvement de 1 h)', result: 'Pas de correspondance.' },
      { id: 'benali', name: 'Rachid Benali', sub: 'Veilleur (prélèvement de 0 h 40)', result: 'Pas de correspondance.' }
    ] }
];

// 2. Réalité augmentée : la pièce telle qu'elle était au moment du crime (scan de l'identité judiciaire).
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 600.
export const ar = [
  { id: 'archives', act: 1, title: 'Réalité augmentée — les archives la nuit du crime', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Scan 3D de l’identité judiciaire — nuit du crime, 0 h 40', atShort: 'La nuit du crime',
    intro: 'Aujourd’hui, les archives ont été rangées après les relevés. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le scan de la nuit se superpose à la pièce.',
    now: { ill: 'hr_ar', params: { t: 'now' } }, then: { ill: 'hr_ar', params: { t: 'then' } },
    hot: [
      { id: 'lampe', x: 560, y: 450, r: 80, label: 'La lampe de lecture allumée', text: 'La lampe de la table de consultation brûlait encore à 0 h 40. Quelqu’un lisait des documents.' },
      { id: 'tasses', x: 900, y: 540, r: 80, key: true, label: 'Deux gobelets', text: 'Deux gobelets du distributeur, côte à côte : **un rendez-vous à deux**. Placés sous scellé « tasses ».', item: 'tasses', sets: ['deux_tasses'] },
      { id: 'carton', x: 1180, y: 520, r: 80, key: true, label: 'Le carton « Subventions 2023-2025 »', text: 'Ouvert, les factures étalées en éventail : **Studio Lumen**, encore et encore. Royer montrait quelque chose.', sets: ['carton_compta'] },
      { id: 'etagere', x: 1600, y: 420, r: 80, key: true, label: 'L’étagère du fond', text: 'La marque carrée dans la poussière : la statuette y était posée depuis 16 h, à portée de main de la table.', sets: ['etagere_vide'] },
      { id: 'socle', x: 2080, y: 580, r: 80, key: true, label: 'Le Micro d’or au sol', text: 'Couché dans l’allée de la réserve, à 40 cm de la tête de la victime, socle tourné vers la porte. Placé sous scellé « statuette ».', item: 'statuette' },
      { id: 'reserve', x: 2440, y: 470, r: 80, label: 'La porte de la réserve', text: 'Grande ouverte à 0 h 40 ; la lumière de la réserve était allumée. À 23 h 15, Léo Garnier ne l’a vue que fermée, lumière dessous.', sets: ['reserve_lumiere'] }
    ] }
];

// 3. Plan du bâtiment en 3D : étages, entrées, caméras, angles morts ; qui pouvait passer où.
export const plan3d = [
  { id: 'radio', act: 2, title: 'Radio Valcroze en 3D', w: 600, h: 400,
    intro: 'Faites tourner le bâtiment. En rouge, les caméras et ce qu’elles filment ; hachurés, les angles morts. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses badges, ses portes et ses caméras.',
    floors: [{ id: 'rdc', name: 'Rez-de-chaussée et dehors' }, { id: 'e1', name: '1er étage' }, { id: 'e2', name: '2e étage' }],
    rooms: [
      { id: 'rue', floor: 'rdc', name: 'Rue des Tanneurs', short: 'Rue', x: 200, y: 330, w: 380, h: 60 },
      { id: 'hall', floor: 'rdc', name: 'Hall d’accueil', short: 'Hall', x: 200, y: 200, w: 200, h: 110, cam: true },
      { id: 'regie', floor: 'rdc', name: 'Régie technique', short: 'Régie', x: 410, y: 200, w: 170, h: 110 },
      { id: 'cour', floor: 'rdc', name: 'Cour (zone fumeurs)', short: 'Cour', x: 200, y: 40, w: 200, h: 150, cam: true },
      { id: 'impasse', floor: 'rdc', name: 'Impasse du Four', short: 'Impasse', x: 20, y: 40, w: 160, h: 350, blind: true },
      { id: 'couloir1', floor: 'e1', name: 'Couloir du 1er', short: 'Couloir', x: 200, y: 160, w: 200, h: 80 },
      { id: 'studioA', floor: 'e1', name: 'Studio A', short: 'Studio A', x: 20, y: 40, w: 170, h: 200 },
      { id: 'studioB', floor: 'e1', name: 'Studio B', short: 'Studio B', x: 410, y: 40, w: 170, h: 110 },
      { id: 'redaction', floor: 'e1', name: 'Rédaction', short: 'Rédaction', x: 410, y: 160, w: 170, h: 150 },
      { id: 'couloir2', floor: 'e2', name: 'Couloir du 2e', short: 'Couloir', x: 200, y: 160, w: 200, h: 80 },
      { id: 'archives', floor: 'e2', name: 'Archives et réserve', short: 'Archives', x: 20, y: 40, w: 170, h: 200 },
      { id: 'prog', floor: 'e2', name: 'Bureau de la programmation', short: 'Prog.', x: 410, y: 40, w: 170, h: 110 },
      { id: 'bureau', floor: 'e2', name: 'Bureau du directeur', short: 'Direction', x: 410, y: 160, w: 170, h: 150 },
      { id: 'palier', floor: 'e2', name: 'Palier de secours', short: 'Palier', x: 200, y: 40, w: 200, h: 110, blind: true },
      { id: 'escext', floor: 'e2', name: 'Escalier de secours (extérieur)', short: 'Esc. secours', x: 20, y: 260, w: 170, h: 120, blind: true }
    ],
    doors: [
      { id: 'd_rue', floor: 'rdc', a: 'rue', b: 'hall', x: 300, y: 318, kind: 'entree', cam: true, who: 'all', label: 'Portique du hall (badge, caméra)', short: 'Entrée' },
      { id: 'd_regie', floor: 'rdc', a: 'hall', b: 'regie', x: 405, y: 255, who: 'all', label: 'Porte de la régie' },
      { id: 'd_cour', floor: 'rdc', a: 'hall', b: 'cour', x: 300, y: 195, cam: true, who: 'all', label: 'Porte de la cour (caméra)' },
      { id: 'd_esc1', floor: 'e1', a: 'hall', b: 'couloir1', x: 300, y: 235, who: 'all', label: 'Escalier intérieur (hall → 1er)' },
      { id: 'd_A', floor: 'e1', a: 'couloir1', b: 'studioA', x: 195, y: 200, who: 'all', label: 'Porte du studio A' },
      { id: 'd_B', floor: 'e1', a: 'couloir1', b: 'studioB', x: 405, y: 165, who: 'all', label: 'Porte du studio B' },
      { id: 'd_red', floor: 'e1', a: 'couloir1', b: 'redaction', x: 405, y: 215, who: 'all', label: 'Porte de la rédaction' },
      { id: 'd_esc2', floor: 'e2', a: 'couloir1', b: 'couloir2', x: 300, y: 235, who: 'all', label: 'Escalier intérieur (1er → 2e)' },
      { id: 'd_arch', floor: 'e2', a: 'couloir2', b: 'archives', x: 195, y: 200, who: ['castaing', 'castaing_aide', 'brunel', 'garnier'], label: 'Porte des archives (badge)', note: 'badge : direction, programmation, animateur, technicien' },
      { id: 'd_prog', floor: 'e2', a: 'couloir2', b: 'prog', x: 405, y: 165, who: ['castaing', 'castaing_aide', 'brunel', 'garnier'], label: 'Porte de la programmation (badge du 2e)' },
      { id: 'd_bur', floor: 'e2', a: 'couloir2', b: 'bureau', x: 405, y: 215, who: ['castaing', 'castaing_aide', 'brunel'], label: 'Porte du bureau du directeur (badge du 2e)' },
      { id: 'd_pal', floor: 'e2', a: 'couloir2', b: 'palier', x: 300, y: 158, who: 'all', label: 'Porte du palier de secours' },
      { id: 'd_cf', floor: 'e2', a: 'palier', b: 'escext', x: 200, y: 140, kind: 'secours', oneway: true, open: ['castaing_aide'], who: 'all', label: 'Porte coupe-feu', short: 'Secours', note: 'ne s’ouvre que de l’intérieur' },
      { id: 'd_escimp', floor: 'rdc', a: 'escext', b: 'impasse', x: 100, y: 330, who: 'all', label: 'Escalier de secours extérieur (2e → impasse)' }
    ],
    cams: [
      { floor: 'rdc', x: 215, y: 215, cone: 'M215,215 L400,240 L400,310 L300,330 Z' },
      { floor: 'rdc', x: 390, y: 55, cone: 'M390,55 L210,60 L210,190 L300,200 Z' }
    ],
    people: [
      { id: 'castaing', name: 'Olivier Castaing, seul' }, { id: 'castaing_aide', name: 'Olivier Castaing, si quelqu’un lui ouvre la porte coupe-feu' },
      { id: 'brunel', name: 'Sylvie Brunel' }, { id: 'garnier', name: 'Léo Garnier' }, { id: 'valade', name: 'Thomas Valade' }, { id: 'dupuy', name: 'Margaux Dupuy' }, { id: 'vernet', name: 'Élodie Vernet (visiteuse, sans badge)' }
    ],
    finds: [
      { id: 'f_seul', who: 'castaing', from: 'impasse', to: 'archives', avoid: true, none: true, sets: ['plan_seul'], label: 'Seul, le directeur ne peut pas revenir sans être filmé', text: 'Par la rue ou la cour, les caméras ; par l’impasse, la porte coupe-feu ne s’ouvre pas de l’extérieur.' },
      { id: 'f_aide', who: 'castaing_aide', from: 'impasse', to: 'archives', avoid: true, sets: ['plan_secours'], label: 'Avec quelqu’un à l’intérieur, l’escalier de secours mène aux archives sans caméra', text: 'Impasse, escalier de secours, porte coupe-feu ouverte de l’intérieur, palier, couloir du 2e, archives : aucune caméra (B03).' },
      { id: 'f_sortie', who: 'castaing', from: 'archives', to: 'impasse', avoid: true, sets: ['plan_sortie'], label: 'Pour ressortir, personne n’a besoin d’aide', text: 'La barre anti-panique s’ouvre de l’intérieur : archives → impasse en 3 minutes, sans caméra (A04).' },
      { id: 'f_vernet', who: 'vernet', from: 'rue', to: 'archives', avoid: false, none: true, sets: ['plan_vernet'], label: 'Élodie Vernet ne peut pas entrer aux archives', text: 'Sans badge, la porte des archives lui reste fermée, même accompagnée.' }
    ] }
];

// 4. Appel du commissariat : la commissaire veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commissaire', from: 'rouviere', fromName: 'Commissaire Anne Rouvière', num: '03 53 48 20 00',
    intro: [L('rouviere', 'Rouvière. Le juge m’attend dans vingt minutes et je dois lui dire quelque chose. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('rouviere', 'Bien. J’y vais. Je vous rappelle s’il y a du nouveau. Et trouvez-moi qui est entré dans ce bâtiment.')],
    questions: [
      { q: 'D’abord l’heure. Toute la ville l’a entendu jusqu’à 23 h 44. Je dis quoi au juge ?',
        opts: [
          { t: 'Qu’il est mort à 23 h 06 : la voix de 23 h 31 est un enregistrement du 13 novembre.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('rouviere', 'La montre, l’invité du 13… Ça me va. Le juge va adorer.')], fx: '+3 pts' },
          { t: 'Qu’il est mort après 23 h 44, comme le dit le médecin.', min: 15, reply: [L('rouviere', 'Vous êtes sûrs ? Le parquet va relancer toutes les auditions sur minuit. Vous perdez un quart d’heure.')], fx: 'les auditions sont relancées' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('rouviere', 'Je ne peux pas aller voir un juge avec « on ne sait pas ».')] }
        ] },
      { q: 'Garnier. Ses empreintes sont sur l’arme. Je le garde, je le libère, je le fais déférer ?',
        opts: [
          { t: 'Libérez-le, comme témoin : il est à sa console à 23 h 06 et ses empreintes datent de 16 h.', ok: true, gain: 3, sets: ['garnier_libre'], reply: [L('rouviere', 'D’accord. Il sort, et il vous doit une fière chandelle. Appelez-le : il aura peut-être des choses à vous dire, maintenant.')], fx: 'Léo Garnier devient joignable' },
          { t: 'Gardez-le jusqu’à 18 h, on ne sait jamais.', pts: 2, reply: [L('rouviere', 'Comme vous voudrez. Il ne dira plus rien à personne avant 18 h.')] },
          { t: 'Faites-le déférer : les empreintes suffisent.', pts: 8, reply: [L('rouviere', 'Vraiment ? Je n’aime pas ça. Je vais attendre votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose : le juge me signe une réquisition bancaire, une seule, tout de suite. Sur qui ?',
        opts: [
          { t: 'Sur Olivier Castaing : le carton des subventions, Studio Lumen, et un rendez-vous « O. C. » à 23 h.', ok: true, gain: 3, min: -10, sets: ['requisition_castaing'], reply: [L('rouviere', 'Le directeur… Bon. Les banques répondront avant 17 h. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur Léo Garnier.', min: 10, reply: [L('rouviere', 'Un technicien à 1 900 € par mois ? Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Thomas Valade.', min: 10, reply: [L('rouviere', 'Le journaliste ? Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['impasse', 'Impasse du Four'], ['palier', 'Palier de secours (2e)'], ['archives', 'Archives (2e)'], ['prog', 'Bureau de la programmation (2e)'], ['studioB', 'Studio B (1er)'], ['redaction', 'Rédaction (1er)'], ['hall', 'Hall'], ['brasserie', 'Brasserie du Théâtre']];
const WE = [['impasse', 'palier', 2], ['palier', 'archives', 1], ['palier', 'prog', 1], ['archives', 'prog', 1], ['archives', 'studioB', 2], ['studioB', 'redaction', 1], ['redaction', 'hall', 2], ['hall', 'brasserie', 5], ['impasse', 'brasserie', 5]];
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 22 h 58 – 23 h 30', scale: 3, start: '22:58', end: '23:30',
    intro: 'Le directeur, sa complice et le journaliste. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'castaing', name: 'Olivier Castaing' }, { id: 'brunel', name: 'Sylvie Brunel' }, { id: 'valade', name: 'Thomas Valade' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: travelFor(WP.map(([id]) => id), WE),
    starts: { castaing: 'impasse', brunel: 'prog', valade: 'studioB' },
    tests: [
      { id: 't_castaing', c: 'castaing', goal: true, sets: ['walk_castaing'], title: 'Castaing peut-il être aux archives à 23 h 04, chez Brunel à 23 h 10 et à la brasserie à 23 h 28 ?',
        need: [{ at: '23:04', place: 'archives' }, { at: '23:10', place: 'prog' }, { at: '23:28', place: 'brasserie' }],
        okText: 'Possible : l’escalier de secours lui laisse le temps du crime et d’un alibi à 23 h 28.', koText: 'Pas réalisé dans cette scène : partez de l’impasse dès 22 h 58, et quittez le 2e vers 23 h 19.' },
      { id: 't_brunel', c: 'brunel', goal: true, sets: ['walk_brunel'], title: 'Brunel peut-elle ouvrir la porte coupe-feu à 23 h 02 et être à PROG-2 à 23 h 24 ?',
        need: [{ at: '23:02', place: 'palier' }, { at: '23:24', place: 'prog' }],
        okText: 'Possible : le palier est à une minute de son bureau.', koText: 'Pas réalisé dans cette scène : allez au palier dès 22 h 58, puis revenez au bureau.' },
      { id: 't_valade', c: 'valade', goal: false, title: 'Valade peut-il être au studio B à 23 h 06 et aux archives à 23 h 07 ?',
        need: [{ at: '23:06', place: 'studioB' }, { at: '23:07', place: 'archives' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 2 minutes pour monter du studio B aux archives. Valade ne pouvait pas frapper à 23 h 06.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'castaing', act: 3, suspect: 'castaing', title: 'Interrogatoire filmé : Olivier Castaing', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Salle d’audition, caméra allumée. Le directeur répète sa version, calmement. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['castaing_aveu', 'castaing_secours', 'castaing_bouton', 'castaing_argent'],
    deck: [['bouton', 'Le bouton de corne du palier de secours'], ['C11', 'Fiche de comparaison du bouton'], ['C05', 'Photo du manteau saisi'], ['B03', 'Porte coupe-feu : 23:02 et 23:19'], ['B07', 'Ticket de la brasserie'], ['A05', 'Journal des badges'],
      ['adn_castaing', 'Résultat du test ADN express'], ['fibres_socle', 'Fibres bleu marine sur le socle (labo)'], ['A12', 'Fiche du Micro d’or'], ['C01', 'Relevé bancaire de Castaing'], ['C12', 'Brouillon de la clé USB'], ['B12', 'Facture de Studio Lumen']],
    early: [L('castaing', 'Laissez-moi finir ma phrase, s’il vous plaît. Je n’ai encore rien dit.')],
    late: [L('sys', 'Trop tard : il a déjà enchaîné, sûr de lui. Faites-le reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Je vous l’ai dit cent fois. J’ai quitté la radio à 22 h 31, par la grande porte, devant la caméra.', lie: 'Et je n’ai plus remis les pieds dans ce bâtiment de la nuit.', proof: ['bouton', 'C11'],
        bad: [L('castaing', 'Et alors ? Ça ne prouve pas que j’étais là.')] },
      { pre: 4, window: 9, pre_t: 'Cette statuette, c’est moi qui la lui ai remise, en 2019. Le plus beau jour de cette radio.', lie: 'Depuis ce soir-là, je ne l’ai jamais retouchée.', proof: ['adn_castaing', 'fibres_socle'],
        bad: [L('castaing', 'Je ne vois pas le rapport avec cette statuette.')] },
      { pre: 4, window: 9, pre_t: 'Damien et moi, on avait nos différends, comme dans toutes les radios.', lie: 'Mais il ne m’a jamais rien demandé. Jamais un euro.', proof: ['C01', 'C12'],
        bad: [L('castaing', 'Ça n’a rien à voir avec Damien et moi.')] }
    ],
    confession: [
      L('castaing', '… Il m’attendait avec deux cafés. Comme pour une réunion de service.'),
      L('castaing', 'Il a sorti les factures, une par une. Il souriait. Il a dit : « Le 15, ce sera 6 000. »'),
      L('castaing', 'J’ai vu la Région, le tribunal, le nom de mon père dans le journal. La statuette était là, sur l’étagère. Je l’ai prise. Je ne voulais pas… Je ne sais pas ce que je voulais.'),
      L('castaing', 'Après, je suis allé chez Sylvie. C’est elle qui a pensé au 13. Moi, je suis allé à la brasserie et j’ai demandé qu’on mette la radio. Je l’ai écouté parler pendant douze minutes.')
    ] }
];
