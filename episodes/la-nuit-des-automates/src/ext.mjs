// La Nuit des Automates — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes à zoomer,
// perquisition, labo, autopsie en appel vidéo, carnet codé, deuxième corps, journal télévisé, frise,
// reconstitution jouée, confrontations, procès éclair, film final.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });
// Le restaurateur chiffre en décalant chaque lettre de sept rangs (B → I).
const caesar = (s, k = 7) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k) % 26) + 65));

// ---------- Voix ----------
export const voices = {
  kessler: { pitch: 0.85, rate: 0.92 }, ambert: { pitch: 0.65, rate: 0.85 }, clemence: { pitch: 1.25, rate: 1.08 }, delattre: { pitch: 0.95, rate: 1.12 },
  sabine: { pitch: 1.1, rate: 0.85 }, yanis: { pitch: 1, rate: 1.1 }, romane: { pitch: 1.2, rate: 1.05 },
  lison: { name: 'Lison Ferrer', pitch: 1.35, rate: 1.1 }, procureure: { name: 'Agnès Delvaux', pitch: 1.05, rate: 1 }, lemaire: { name: 'Dr Hugo Lemaire', pitch: 0.8, rate: 0.95 },
  barral: { name: 'Hugo Barral (Lys TV)', pitch: 0.95, rate: 1.12 }, labo: { name: 'Labo de l’IML', pitch: 1, rate: 1.05 }, marco: { name: 'Marco Pellegrini', pitch: 0.9, rate: 1.05 },
  avocat: { name: 'Me Sylvain Ravel', pitch: 0.75, rate: 1 }, car: { name: 'Chauffeur du car', pitch: 0.8, rate: 1 }, tanguy: { name: 'Tanguy Riou', pitch: 1.15, rate: 1.15 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’enquête', power: ['chef'], powerText: 'lancer les perquisitions (5 minutes) et négocier un retour.',
      brief: 'Vous dirigez la brigade. Vous seul pouvez lancer une perquisition et négocier un retour avec l’avocat. Ce matin, vous êtes passé au musée avant tout le monde.',
      secret: 'À 8 h 15, avant l’arrivée de l’identité judiciaire, vous avez traversé le palier de la mezzanine. Dans la poussière, de part et d’autre des deux traînées, vous avez relevé **deux paires d’empreintes de chaussures différentes** : une semelle crantée de travail, pointure 44, et une semelle de ville lisse, pointure 41. **Deux personnes ont porté quelque chose de lourd depuis la porte de la tour.**' },
    { id: 'scientifique', icon: '●', name: 'Légiste', power: ['morgue'], powerText: 'entrer à l’IML, faire les prélèvements, mener l’appel vidéo d’autopsie.',
      brief: 'Vous êtes l’enquêtrice légiste. Vous seule entrez à l’IML de Pontaurel et tenez l’appel vidéo avec le Dr Lemaire ; vous choisissez ce qu’il examine.',
      secret: 'Le Dr Lemaire vous a dit au téléphone, sans l’écrire : **« Les taches de la robe sentent l’huile d’horlogerie, celle qu’on met sur les rouages. Pas de l’huile de cuisine, pas du cambouis. Faites-la analyser, mais je suis prêt à le parier. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêtrice de proximité', power: ['proximite'], powerText: 'recevoir les messages des gens de Sainte-Aurèle, qui vous connaissent.',
      brief: 'Vous êtes de Sainte-Aurèle. Les gens vous parlent volontiers. Lison Ferrer, la bénévole du vestiaire, est votre voisine de palier.',
      secret: 'Lison Ferrer vous a croisée ce matin dans l’escalier, sa valise à la main : **« Je prends le car de 15 h pour Besançon, je reviens dans un mois. Si tu as besoin de moi pour le musée, appelle-moi avant : 06 39 98 81 27. Après, dans le car, je n’aurai plus de réseau. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les opérateurs et la centrale d’accès.',
      brief: 'Vous croisez les relevés : portes à code, téléphonie, banques, registres. Ce matin, vous avez déjà appelé l’opérateur Lystel au sujet des lignes fixes de la vallée.',
      secret: 'L’opérateur Lystel vous a confirmé : **les lignes fixes du central de Pontaurel (03 53 48 51 xx) n’ont aucun renvoi d’appel actif.** Celui qui décroche un de ces fixes est forcément dans le local où se trouve le poste, à Pontaurel.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Départ du train', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant le départ du TER de 18 h 04 pour Genève, avec des événements (la bénévole du vestiaire prend son car au bout de 60 minutes…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'Le TER pour Genève part à 18 h 04. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant le départ du train',
  end: { short: 'Train parti', label: 'Train parti avant l’accusation', penalty: 15, text: 'Votre accusation est arrivée après le départ du train : il a fallu faire arrêter le suspect à la frontière, à Genève.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : des personnes que vous avez aidées, ou innocentées, reviennent. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' },
    { ep: 2, title: 'Épisode 2 — La Servante' },
    { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' }
  ],
  bonus: [{ if: 'ep3:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, reco: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Témoignage de Lison Ferrer ----------
const LISON = [
  L('lison', 'J’étais au vestiaire tout le gala, avec Romane. À 22 h 24, je suis allée chercher des cintres au pied de l’escalier : Mme Marchal parlait bas à M. Kessler, celui au **tablier gris**. Elle a dit : **« La tour, à la demie. Seuls. »** Elle avait l’air glacée.'),
  L('lison', 'Ensuite Romane ne m’a pas quittée, je le jure : de 22 h 20 à 23 h, on a rendu les manteaux ensemble. À 22 h 41, on comptait les tickets de vestiaire, elle et moi.'),
  L('lison', 'Je suis rentrée chez moi vers 23 h 40. À **23 h 58**, en sortant le chien, rue de la Cour, j’ai vu une **camionnette bordeaux** garée devant la porte de service du musée. Écrit sur le côté : **« V. Ambert — Antiquités »**. Le moteur tournait.')
];

// ---------- Plan du musée et de la ville ----------
export const map = {
  title: 'Plan du musée et de Sainte-Aurèle', w: 1000, h: 680, ill: 'am_carte',
  places: [
    { id: 'salle', name: 'Grande Salle des automates', short: 'Salle', icon: '♜', x: 470, y: 400, sub: 'Salle du gala, vestiaire, pied de l’escalier', pieces: ['A01', 'A04', 'A09', 'A10', 'A14'],
      desc: 'Les tables du gala n’ont pas été débarrassées. Au centre, le « Joueur de dames » sur son socle, sous une cloche de verre. Le vestiaire est au pied de l’escalier de pierre ; l’horloge radio-pilotée du hall est au-dessus de l’entrée.' },
    { id: 'mezzanine', name: 'Mezzanine et escalier de pierre', short: 'Mezzanine', icon: '⌒', x: 470, y: 290, sub: '24 marches, palier, porte de la tour', pieces: ['A03'],
      desc: 'Galerie vitrée qui domine la Grande Salle. L’escalier de pierre, sa rampe de fer, le palier carrelé ; au bout, la porte à code de la tour de l’horloge.' },
    { id: 'tour', name: 'Tour de l’horloge', short: 'Tour', icon: '◷', x: 470, y: 170, act: 2, sub: 'Rouverte par l’identité judiciaire', pieces: ['B07', 'B13', 'C13'],
      desc: 'Quatorze marches de bois, puis la salle du mécanisme. Le tic-tac emplit tout. Le parquet de chêne brille d’huile sous les rouages.' },
    { id: 'atelier', name: 'Atelier de restauration', short: 'Atelier', icon: '⚙', x: 660, y: 520, act: 2, sub: 'Perquisition minutée', lock: { flag: 'z:atelier', text: 'Il faut un mandat : résolvez l’énigme « Hors de l’atelier » (acte II).' }, pieces: [],
      desc: 'Sous-sol voûté. Établis, étaux, centaines de tiroirs à rouages. Une valise de cuir à moitié pleine. L’avocat de Bastien Kessler est là, montre en main.' },
    { id: 'cour', name: 'Cour de service', short: 'Cour', icon: '▭', x: 800, y: 470, sub: 'Porte à code, bouton intérieur', pieces: ['A05'],
      desc: 'Une cour pavée, une porte de service grise. La neige y a fondu par plaques : traces de pneus effacées par la pluie du matin.' },
    { id: 'loge', name: 'Loge du gardien', short: 'Loge', icon: '⌂', x: 290, y: 470, act: 2, sub: 'Fermée à clé depuis la mort du gardien', lock: { item: 'trousseau', text: 'La loge est fermée. Le trousseau du gardien est à l’IML, avec son corps.' }, pieces: [],
      desc: 'Une loge étroite, un fauteuil, une radio, la main courante ouverte sur la table.',
      actions: [{ id: 'maincourante', label: 'Lire la main courante du gardien', name: 'Main courante de Fernand Roux', kind: 'meet', when: { act: 2 }, sets: ['main_courante'], feed: 'a lu la main courante du gardien',
        lines: [L('narr', 'Main courante, samedi 20 février, de l’écriture appliquée de Fernand Roux :'), L('narr', '« 23 h 50 : fermeture porte principale. RAS. — 00 h 00 : ronde. » Le mot « ronde » est rayé. Dessous, au crayon, d’une autre encre : **« 23 h 56, cour : camionnette bordeaux. Le restaurateur ouvre. 00 h 24 : repartie. Ne rien dire. »**')] }] },
    { id: 'balancier', name: 'Café Le Balancier', short: 'Balancier', icon: '☕', x: 200, y: 300, sub: 'Place du Marché', pieces: ['B09', 'C10'],
      desc: 'Comptoir de zinc, horloge comtoise, odeur de café. Marco Pellegrini essuie des verres.',
      actions: [{ id: 'marco', label: 'Parler à Marco Pellegrini, le barman', name: 'Marco Pellegrini', kind: 'meet', act: 2, when: { act: 2 }, feed: 'a parlé au barman du Balancier',
        lines: [L('marco', 'Yanis ? Accoudé là, de dix heures vingt à onze heures dix. Il ruminait. Il m’a dit qu’il avait sonné au musée et que le vieux Roux l’avait envoyé promener.')] }] },
    { id: 'mairie', name: 'Mairie', short: 'Mairie', icon: '⚑', x: 140, y: 160, sub: 'Bureau de l’adjoint à la culture', pieces: ['B12', 'C08'],
      desc: 'Le maire vous reçoit entre deux réunions de crise. Les notes de frais de l’adjoint sont rangées dans un classeur bleu.' },
    { id: 'hotel', name: 'Hôtel des Horlogers', short: 'Hôtel', icon: '⌘', x: 130, y: 560, sub: 'Chambre 6 : C. Marchal', pieces: ['B08'],
      desc: 'Un hôtel de famille. La réceptionniste a vu Clémence Marchal rentrer à 23 h 10, en larmes.' },
    { id: 'gare', name: 'Gare de Sainte-Aurèle', short: 'Gare', icon: '🚆', x: 870, y: 150, sub: 'TER 18 h 04 pour Genève', pieces: ['C07'],
      desc: 'Deux quais, un guichet, une salle d’attente chauffée. Le car de Besançon part de la cour de la gare.',
      actions: [{ id: 'car_lison', label: 'Faire joindre Lison Ferrer dans le car (par la compagnie)', name: 'Lison Ferrer, dans le car de Besançon', kind: 'call', cost: 15, when: { notFlag: 'lison', smGte: 60 }, sets: ['lison', 'lison_late'], feed: 'a fait joindre Lison Ferrer dans le car (15 min de chrono)',
        lines: [L('car', 'Compagnie des Cars du Lys, je vous passe la passagère… On est sur la route de Besançon, ça coupe.'), ...LISON, L('lison', 'Le réseau revient… je vous rappellerai de Besançon.')] }] },
    { id: 'pontaurel', name: 'Boutique Ambert, Pontaurel', short: 'Pontaurel', icon: '⛬', x: 900, y: 610, act: 3, sub: '14, rue des Tanneurs — à 35 min', pieces: ['C05', 'C09', 'C12'],
      desc: 'Une boutique encombrée d’horloges comtoises qui ne sonnent pas toutes la même heure. La camionnette bordeaux est garée dans la cour, sous scellés.' },
    { id: 'iml', name: 'IML de Pontaurel', short: 'IML', icon: '✚', x: 760, y: 620, sub: 'Réservé à la Légiste', lock: { role: 'morgue', text: 'Accès réservé à la Légiste.' }, pieces: ['A02', 'A13', 'B01', 'B10'],
      desc: 'Institut médico-légal de Pontaurel. Le Dr Lemaire vous ouvre la salle de prélèvement ; la robe de la victime est sous scellé.' }
  ]
};

// ---------- Scènes à zoomer (photos de scène de crime) ----------
export const scenes = [
  { id: 'escalier', act: 1, place: 'mezzanine', title: 'L’escalier et le palier de la mezzanine', ill: 'am_escalier', params: { v: 3 }, w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'rampe', x: 400, y: 395, r: 22, zoom: 3, label: 'La poussière de la rampe', text: 'Sur la rampe de fer, à hauteur de la 12e marche : une fine couche de poussière grise, **intacte**. Personne ne s’y est agrippé, personne n’a heurté la rampe en tombant.', sets: ['rampe'] },
      { id: 'marches', x: 400, y: 470, r: 40, zoom: 2, label: 'Les marches de pierre', text: 'Vingt-quatre marches de pierre blonde. Ni sang, ni cheveu, ni éraflure sur les nez de marche.' },
      { id: 'trainees', x: 700, y: 175, r: 24, zoom: 3, label: 'Traînées sur le palier', text: 'Sur le carrelage du palier, **deux traînées sèches parallèles**, de la porte de la tour jusqu’au haut de l’escalier. Quelque chose de lourd a été tiré, puis porté.', sets: ['trainees'] },
      { id: 'porte', x: 860, y: 140, r: 20, zoom: 2.5, label: 'La porte de la tour', text: 'Porte à code, refermée. Sur la poignée, une trace noire et grasse, à peine visible.', sets: ['poignee_huile'] },
      { id: 'lunettes', x: 470, y: 590, r: 14, zoom: 3, label: 'Le contour du corps', text: 'Le contour tracé à la craie au pied de l’escalier : sur le dos, bras le long du corps, comme posé. Les lunettes de lecture étaient pliées dans la poche du gilet.' }
    ] },
  { id: 'galaphoto', act: 2, place: 'salle', title: 'Photo du gala LM-207 (agrandissable)', ill: 'am_photo', w: 1000, h: 640, maxZoom: 7,
    hot: [
      { id: 'silhouette', x: 742, y: 160, r: 18, zoom: 4, label: 'La silhouette sur la mezzanine', text: 'Au fond, sur la mezzanine, devant la porte de la tour : une silhouette d’homme en **tablier gris**, **gants blancs**, qui referme la porte derrière lui. Le visage est tourné.', sets: ['silhouette'] },
      { id: 'horloge', x: 120, y: 90, r: 16, zoom: 5, label: 'L’horloge du hall, dans un coin de la photo', text: 'Dans l’angle de la photo, l’horloge radio-pilotée du hall, nette en zoomant : **22 h 48**. L’appareil, lui, a écrit 22:55:10.', sets: ['horloge_photo'] },
      { id: 'estrade', x: 250, y: 420, r: 30, zoom: 2, label: 'L’estrade', text: 'Arnaud Delattre au micro, un ticket de tombola à la main. Derrière lui, le tableau des lots : il en reste quatre.' },
      { id: 'vestiaire', x: 560, y: 470, r: 26, zoom: 2.5, label: 'Le vestiaire', text: 'Au pied de l’escalier, derrière le comptoir du vestiaire : Romane Thiébaut et une jeune femme aux cheveux courts, penchées sur une boîte de tickets.' },
      { id: 'honneur', x: 120, y: 520, r: 26, zoom: 2, label: 'La table d’honneur', text: 'Le maire, et à sa droite Sabine Roche, sa canne posée contre la table.' }
    ] },
  { id: 'tour', act: 2, place: 'tour', title: 'Salle du mécanisme de l’horloge', ill: 'am_tour', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'cle', x: 812, y: 210, r: 18, zoom: 3, label: 'La clé de remontage, à l’envers', text: 'Au clou, la clé de laiton pend **anneau vers le bas**. La tête ronde est propre, trop propre : frottée. Placée sous scellé « clé ».', item: 'cle' },
      { id: 'parquet', x: 520, y: 540, r: 40, zoom: 2, label: 'Le parquet essuyé', text: 'Entre le mécanisme et la porte, une zone d’un mètre carré plus claire : le parquet a été essuyé, l’huile étalée. Les lattes font 6 cm.', sets: ['parquet_essuye'] },
      { id: 'limaille', x: 380, y: 470, r: 14, zoom: 4, label: 'De la limaille au pied du mécanisme', text: 'Un petit tas de limaille de laiton brillante, fraîche. Placée sous scellé « limaille ».', item: 'limaille' },
      { id: 'etiquette', x: 300, y: 300, r: 14, zoom: 4, label: 'Une étiquette sur la roue de rencontre', text: 'Sur une roue du mécanisme, une étiquette de l’atelier : « Huilage 20/02 — **IHZAPLU RLZZSLY** ». Le registre de remontage, juste à côté, est signé « B. Kessler » à la même date. Chaque lettre est décalée de sept rangs : B devient I, A devient H.', sets: ['decalage7'] },
      { id: 'flacon', x: 650, y: 260, r: 14, zoom: 3, label: 'Le flacon d’huile', text: 'Flacon d’huile d’horlogerie, bouchon mal revissé. Quelques gouttes ont coulé sur le parquet, sous le rouage des quarts.' }
    ] },
  { id: 'atelier', act: 2, place: 'atelier', title: 'Perquisition — atelier de restauration', ill: 'am_atelier', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'L’avocat de Bastien Kessler ne vous accorde que le temps légal : 5 minutes.', closed: 'L’avocat a refermé la porte de l’atelier. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'maillet', x: 180, y: 520, r: 18, zoom: 2.5, label: 'Un maillet sous l’établi', text: 'Sous l’établi, derrière un seau : un maillet d’horloger à tête de buis, lavé, encore humide. Placé sous scellé « maillet ».', item: 'maillet' },
      { id: 'carnet', x: 470, y: 330, r: 12, zoom: 3.5, label: 'Un carnet dans la doublure de la valise', text: 'Dans la doublure de la valise de cuir : un carnet noir, quatre pages couvertes de lettres sans suite. Placé sous scellé « carnet ».', item: 'carnet' },
      { id: 'gants', x: 640, y: 300, r: 14, zoom: 3, label: 'Des gants de coton blancs', text: 'Une paire de gants de coton blancs roulés en boule dans la corbeille, tachés de noir et de brun. Placés sous scellé « gants ».', item: 'gants' },
      { id: 'tablier', x: 860, y: 200, r: 30, zoom: 1.5, label: 'Un tablier gris', text: 'Au portemanteau, un tablier gris de restaurateur, brodé « B. K. ». Placé sous scellé « tablier ».', item: 'tablier' },
      { id: 'plans', x: 330, y: 220, r: 20, zoom: 2, label: 'Des plans du Joueur de dames', text: 'Des calques du mécanisme du « Joueur de dames », cotés au dixième de millimètre, et une **platine de laiton neuve** inachevée : on préparait une deuxième copie, ou on finissait la première.', sets: ['plans_copie'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'graisse', act: 1, name: 'Taches de la robe (scellé n° 1)', desc: 'Taches noires et grasses du flanc gauche de la robe, conservées à l’IML.', sample: 'iml', where: 'Scellé n° 1, à l’IML (prélèvement par la Légiste)' },
  { id: 'cle', act: 2, name: 'Clé de remontage', desc: 'Clé de laiton, 1,2 kg, tête ronde de 4 cm, retrouvée anneau vers le bas.' },
  { id: 'limaille', act: 2, name: 'Limaille de laiton', desc: 'Limaille fraîche au pied du mécanisme de l’horloge.' },
  { id: 'maillet', act: 2, name: 'Maillet de l’atelier', desc: 'Maillet d’horloger à tête de buis, lavé, trouvé sous l’établi.' },
  { id: 'carnet', act: 2, name: 'Carnet chiffré', desc: 'Carnet noir caché dans la doublure de la valise du restaurateur. Quatre pages chiffrées (écran « Carnet codé »).' },
  { id: 'gants', act: 2, name: 'Gants de coton blancs', desc: 'Gants roulés en boule dans la corbeille de l’atelier, tachés.' },
  { id: 'tablier', act: 2, name: 'Tablier gris « B. K. »', desc: 'Tablier de restaurateur pendu au portemanteau de l’atelier.' },
  { id: 'trousseau', act: 2, name: 'Trousseau du gardien', desc: 'Les clés de Fernand Roux, dont celle de sa loge (carte du musée).' }
];

export const lab = [
  { item: 'graisse', act: 1, delay: 5, title: 'Taches de la robe', sets: ['huile_horloge'], result: '**Huile d’horlogerie synthétique**, de la marque utilisée pour les rouages anciens. Elle ne se trouve dans le musée que dans la tour de l’horloge et à l’atelier.' },
  { item: 'cle', act: 2, delay: 7, title: 'Clé de remontage', sets: ['sang_cle'], result: 'Le laiton a été frotté, mais au creux de la tête ronde : **sang humain, profil ADN de la victime.** Diamètre de la tête : 40 mm, identique à la plaie.' },
  { item: 'limaille', act: 2, delay: 5, title: 'Limaille', sets: ['limaille_copie'], result: 'Laiton laminé moderne, même alliage que la platine arrière de l’automate exposé (copie). Rien à voir avec le laiton du XVIIIe siècle.' },
  { item: 'maillet', act: 2, delay: 8, title: 'Maillet', sets: ['sang_maillet'], result: 'Malgré le lavage, dans les fibres du buis : **sang humain, profil ADN de Fernand Roux.** La forme de la tête correspond à la blessure du gardien.' },
  { item: 'gants', act: 2, delay: 6, title: 'Gants blancs', sets: ['gants_sang'], result: 'Huile d’horlogerie, et sur l’index droit **une trace de sang de la victime, Odile Marchal.** À l’intérieur, ADN d’un seul porteur, enregistré sous le nom de Bastien Kessler (prélèvement de comparaison de ce matin).' },
  { item: 'tablier', act: 2, delay: 6, title: 'Tablier gris', sets: ['tablier_huile'], result: 'Taches d’huile d’horlogerie récentes au bas du tablier, et des fibres de laine noire, compatibles avec la robe de la victime.' }
];

// ---------- Autopsies en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Autopsie en direct : Odile Marchal', docName: 'Dr Hugo Lemaire, IML de Pontaurel', from: 'la salle d’autopsie de l’IML', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'am_body', params: { v: 1 }, w: 1000, h: 640,
    intro: [L('lemaire', 'Bonjour. Je vous ai en vidéo, je suis devant le corps. J’ai du temps pour quatre examens avant la réunion du parquet : choisissez bien ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'Le crâne', key: true, sets: ['plaie_ronde'], lines: [L('lemaire', 'Une seule plaie, au sommet du crâne. Parfaitement ronde, quatre centimètres de diamètre, l’os enfoncé. Un objet lourd, à tête ronde, de haut en bas. Ce n’est pas une marche d’escalier : une marche fait une plaie en ligne droite.')] },
      { id: 'joue', x: 215, y: 350, label: 'La joue gauche', key: true, sets: ['joue_parquet'], lines: [L('lemaire', 'Sur la joue gauche, des marques parallèles, espacées de six centimètres, imprimées après la mort. Elle est restée longtemps le visage contre un plancher à lattes étroites. Pas contre de la pierre.')] },
      { id: 'lividites', x: 520, y: 380, label: 'Les lividités (dos et flanc)', key: true, sets: ['deplace'], lines: [L('lemaire', 'Les lividités sont fixées sur le côté gauche. Elle est restée couchée sur le côté gauche une heure au moins, puis on l’a mise sur le dos. Le corps a été déplacé.')] },
      { id: 'robe', x: 440, y: 300, label: 'La robe (taches du flanc)', key: true, item: 'graisse', lines: [L('lemaire', 'Les taches noires du flanc gauche : une huile fine, minérale. Je vous mets le prélèvement de côté sous scellé n° 1 ; envoyez-le au labo.')] },
      { id: 'mains', x: 560, y: 450, label: 'Les mains', lines: [L('lemaire', 'Aucune lésion de défense, ongles propres. Elle n’a pas vu venir le coup, ou n’a pas eu le temps de lever les mains.')] },
      { id: 'genoux', x: 760, y: 330, label: 'Les genoux et les coudes', lines: [L('lemaire', 'Rien. Pas une ecchymose. Quelqu’un qui dévale vingt-quatre marches de pierre a les genoux, les coudes et les hanches couverts de bleus. Elle n’est pas tombée dans cet escalier.')] }
    ] },
  { id: 'au2', act: 2, title: 'Autopsie en direct : Fernand Roux', docName: 'Dr Hugo Lemaire, IML de Pontaurel', from: 'la salle d’examen de l’IML', power: 'morgue', limit: 3, extraCost: 10, extraPts: 3,
    ill: 'am_body', params: { v: 2 }, w: 1000, h: 640,
    intro: [L('lemaire', 'C’est encore moi. Le gardien vient d’arriver. Trois examens, pas plus : le parquet me réclame mon rapport.')],
    zones: [
      { id: 'nuque', x: 150, y: 320, label: 'L’arrière de la tête', key: true, sets: ['roux_plat'], lines: [L('lemaire', 'Une seule blessure, à l’arrière de la tête : un objet plat et lourd, assez large, en bois peut-être. Pas une chute : rien d’autre sur le corps.')] },
      { id: 'mains2', x: 560, y: 450, label: 'Les mains', key: true, sets: ['roux_buis'], lines: [L('lemaire', 'Sous les ongles de la main droite, de la sciure fine, très claire. Du buis, je dirais. Il a dû agripper un établi.')] },
      { id: 'poche', x: 470, y: 300, label: 'Les poches', item: 'trousseau', lines: [L('lemaire', 'Dans la poche de la veste, son trousseau : la clé de la loge du gardien y est. Je vous le confie, je le note au registre.')] },
      { id: 'semelles', x: 860, y: 330, label: 'Les semelles', sets: ['roux_atelier'], lines: [L('lemaire', 'Sous les semelles, de la limaille de laiton et de la sciure de buis : il a marché dans l’atelier juste avant de mourir.')] }
    ] }
];

// ---------- Carnet codé du coupable ----------
const PAGE = (id, title, plain, sets) => ({ id, title, plain, cipher: caesar(plain.replace(/\*\*/g, '')), sets });
export const cipher = [
  { id: 'carnet', act: 2, title: 'Carnet chiffré du restaurateur', item: 'carnet', key: 'decalage7', delay: 3, cost: 5,
    intro: 'Quatre pages de lettres sans suite, trouvées dans la doublure de la valise de l’atelier. Il faut la méthode de chiffrement pour les lire, puis du temps pour chaque page.',
    missing: 'Le carnet n’a pas encore été saisi : il faut perquisitionner l’atelier.',
    keyHint: 'La méthode vous manque. Cherchez comment le restaurateur signe ses étiquettes : dans la tour de l’horloge (carte → Tour → photo), ou sur l’étiquette de restauration B13.',
    pages: [
      PAGE('p1', 'Page 1 — La copie', 'Copie livrée au musée le 3 février. Original à Genève.', ['carnet_copie']),
      PAGE('p2', 'Page 2 — L’acheteur', 'Galerie Stalder. 180 000. Commission V. A. : 36 000.', ['carnet_stalder']),
      PAGE('p3', 'Page 3 — Le risque', 'Si O. ouvre le mécanisme : lui parler seul, dans la tour. Prévenir V.', ['carnet_tour']),
      PAGE('p4', 'Page 4 — Le départ', 'TER 18 h 04. Genève. Ne pas revenir.', ['carnet_train'])
    ] }
];

// ---------- Deuxième corps ----------
export const second = [
  { id: 'roux', act: 2, puzzle: 'deuxieme', title: 'Deuxième corps : Fernand Roux', a: 'Odile Marchal (samedi soir)', b: 'Fernand Roux (dimanche après-midi)',
    intro: 'Dimanche, 15 h 10. Romane Thiébaut découvre le gardien de nuit au pied de l’escalier de service de l’atelier, comme la conservatrice au pied de l’escalier de pierre. La presse parle déjà d’une « malédiction des escaliers ». Même coupable, copieur, ou vrai accident ?',
    question: 'Comparez les deux morts ligne par ligne. Les cases vides se remplissent au fil de vos découvertes (autopsie vidéo du gardien, labo, journal de l’atelier).',
    rows: [
      { label: 'Découverte', a: 'Au pied de l’escalier de pierre de la mezzanine, à 6 h 50.', b: 'Au pied de l’escalier de service de l’atelier, à 15 h 10 (B10).' },
      { label: 'Mise en scène', a: 'Une chute, sur le dos, au pied de l’escalier.', b: 'La même : une chute, sur le dos, au pied d’un escalier.' },
      { label: 'Qui connaissait cette mise en scène ?', a: 'Le meurtrier, et qui l’a aidé.', b: 'Toute la ville, depuis l’article du Courrier du Lys de 11 h 02 (A11).' },
      { label: 'Blessure', a: 'Un coup unique au sommet du crâne, objet à tête ronde de 4 cm (autopsie).', b: 'Un coup unique à l’arrière de la tête, objet plat et lourd, en bois.', flag: 'roux_plat', hint: 'Autopsie vidéo du gardien' },
      { label: 'Arme', a: 'La clé de remontage de la tour.', b: 'Le maillet de buis de l’atelier : sang du gardien.', flag: 'sang_maillet', hint: 'Faire analyser ce que la perquisition de l’atelier a trouvé' },
      { label: 'Accès au lieu', a: 'La tour : code de service 00 à 22 h 36 (A05).', b: 'L’atelier : codes 01 et 03 seulement. Code 03 à 14 h 31, un visiteur admis à 14 h 33 (B02).' },
      { label: 'Lien entre les deux morts', a: '—', b: 'Le gardien a vu « la camionnette » à minuit et donne rendez-vous au titulaire du 06 39 98 33 44 à l’atelier à 14 h 30 (B11).' },
      { label: 'Ce que le gardien savait', a: '—', b: 'Sa main courante : « 23 h 56, cour : camionnette bordeaux. Le restaurateur ouvre. »', flag: 'main_courante', hint: 'La loge du gardien est fermée : il faut sa clé' }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'lison', num: '06 39 98 81 27', name: 'Lison Ferrer',
    scripts: [
      { when: { flag: 'lison' }, lines: [L('lison', 'Je t’ai tout dit, je te jure. « La tour, à la demie. Seuls. » Romane avec moi. Et la camionnette d’Ambert à minuit moins deux. Bon courage.')] },
      { when: { smLt: 60 }, sets: ['lison'], lines: [L('lison', 'Allô ? Ah, c’est toi ! Je suis à l’arrêt du car, je fais vite.'), ...LISON, L('lison', 'Voilà. Le car arrive. Bon courage, voisine.')] },
      { lines: [L('sys', 'Messagerie : « C’est Lison, je suis sur la route, pas de réseau. » Le car de 15 h est parti : seule la compagnie des cars peut la joindre (carte → Gare).')] }
    ] },
  { id: 'procureure', num: '03 53 48 30 00', name: 'Agnès Delvaux, procureure',
    scripts: [
      { when: { act: 3 }, lines: [L('procureure', 'Vous avez la téléphonie et le péage. Faites craquer ceux qui se couvrent, rejouez la nuit, puis venez me voir avec une accusation complète. Le train n’attendra pas. Et préparez vos preuves : son avocat va tout contester.')] },
      { when: { act: 2 }, lines: [L('procureure', 'La tour, donc. Et maintenant un deuxième mort. Je veux savoir si c’est le même homme. Si l’alibi du restaurateur tombe, je vous signe un mandat pour l’atelier.')] },
      { lines: [L('procureure', 'Trouvez où elle est morte. Si ce n’est pas dans l’escalier, ce n’est pas une chute. La Légiste a l’IML et le Dr Lemaire en vidéo ; servez-vous-en.')] }
    ] },
  { id: 'labo', num: '03 53 48 40 20', name: 'IML de Pontaurel (labo)',
    scripts: [{ lines: [L('labo', 'IML de Pontaurel, labo. Envoyez vos scellés depuis l’écran « Scellés et labo » : nous rappelons dès que le résultat tombe, en cinq à neuf minutes. Les prélèvements sur les corps, c’est la Légiste.')] }] },
  { id: 'romane', num: '06 39 98 22 35', name: 'Romane Thiébaut',
    scripts: [
      { when: { act: 2 }, lines: [L('romane', 'Je suis encore à la régie. Je n’arrive pas à croire… Fernand. Si vous voulez la loge, il faut ses clés : il les gardait sur lui.')] },
      { lines: [L('romane', 'Lison ? Elle était avec moi au vestiaire toute la soirée. Je n’ai pas son numéro, elle est bénévole. Elle part aujourd’hui, je crois.')] }
    ] },
  { id: 'kessler', num: '06 39 98 33 44', name: 'Bastien Kessler',
    scripts: [{ lines: [L('sys', 'Messagerie : « Atelier Kessler, restauration d’automates. Je suis en déplacement. Laissez un message. »')] }] },
  { id: 'ambert', num: '03 53 48 51 07', name: 'V. Ambert — Antiquités (fixe)', act: 3,
    scripts: [{ lines: [L('ambert', 'Ambert Antiquités… Ah, la gendarmerie. Je vous ai tout dit. Je n’ai pas bougé de Pontaurel. Une horloge, peut-être, à vendre ? Non ? Alors bonne soirée.')] }] },
  { id: 'odile', num: '06 39 98 11 58', name: 'Odile Marchal', scripts: [{ lines: [L('sys', 'Le téléphone d’Odile Marchal est sous scellé. Il ne répond plus.')] }] },
  { id: 'roux', num: '06 39 98 44 66', name: 'Fernand Roux', scripts: [{ lines: [L('sys', 'Le téléphone de Fernand Roux est sous scellé.')] }] },
  { id: 'marco', num: '06 39 98 64 03', name: 'Café Le Balancier', act: 2,
    scripts: [{ lines: [L('marco', 'Le Balancier, j’écoute. Yanis ? Il était au comptoir de dix heures vingt à onze heures dix, je l’ai dit aux gendarmes.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie (SMS, appels, messages vocaux, appels vidéo) ----------
export const msgs = [
  { id: 'romane_sms', act: 1, trig: { after: 2 }, kind: 'sms', from: 'romane', fromName: 'Romane Thiébaut', num: '06 39 98 22 35',
    text: 'Bonjour, Romane Thiébaut, régisseuse du musée. Hier soir, Lison Ferrer, la bénévole du vestiaire, était avec moi tout le gala. Elle m’a dit avoir entendu Odile parler à quelqu’un. **Elle part aujourd’hui en car, à 15 h**, pour un mois. Je n’ai pas son numéro.' },
  { id: 'proc_call', act: 1, trig: { after: 4 }, kind: 'call', from: 'procureure', fromName: 'Agnès Delvaux, procureure', num: '03 53 48 30 00',
    variants: [
      { if: 'ep3:solved', lines: [L('procureure', 'Ici Agnès Delvaux. Ma collègue de Kerval, Solenn Le Goff, m’a parlé de votre équipe : le ferry de Port-Ennor, c’était vous. J’ai demandé qu’on vous saisisse.'), L('procureure', 'Le médecin de garde a signé « chute ». Je n’y crois pas : Odile Marchal m’avait demandé un rendez-vous lundi, « pour une affaire grave concernant les collections ». Vous avez jusqu’au soir. L’IML : 03 53 48 40 20. Moi : 03 53 48 30 00.')] },
      { if: 'ep1:solved', lines: [L('procureure', 'Ici Agnès Delvaux, procureure de Pontaurel. On m’a dit que c’est votre équipe qui a démêlé l’affaire des thermes de Vaulnay. Tant mieux.'), L('procureure', 'Le médecin de garde a signé « chute ». Je n’y crois pas : Odile Marchal m’avait demandé un rendez-vous lundi, « pour une affaire grave concernant les collections ». Vous avez jusqu’au soir. L’IML : 03 53 48 40 20. Moi : 03 53 48 30 00.')] },
      { lines: [L('procureure', 'Ici Agnès Delvaux, procureure de Pontaurel. Le médecin de garde a signé « chute ». Je n’y crois pas : Odile Marchal m’avait demandé un rendez-vous lundi, « pour une affaire grave concernant les collections ».'), L('procureure', 'Vous avez jusqu’au soir. L’IML : 03 53 48 40 20. Moi : 03 53 48 30 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'lemaire', fromName: 'Dr Hugo Lemaire (appel vidéo)', num: '03 53 48 40 20',
    text: 'Le Dr Lemaire vous appelle en vidéo depuis la salle d’autopsie. Il vous laisse choisir quatre examens.' },
  { id: 'lison_gone', act: 1, trig: { sm: 60 }, when: { chrono: true, notFlag: 'lison' }, kind: 'sms', from: 'cars', fromName: 'Cars du Lys', num: '03 53 48 77 10',
    text: '15 h 00 : le car Sainte-Aurèle → Besançon est parti. La passagère Lison Ferrer n’a plus de réseau. **La compagnie peut lui passer un appel par le chauffeur depuis la gare** (carte → Gare, 15 minutes de chrono).' },
  { id: 'iml_info', act: 1, trig: { after: 14 }, when: { notItem: 'graisse' }, to: 'scientifique', kind: 'sms', from: 'lemaire', fromName: 'Dr Hugo Lemaire', num: '03 53 48 40 20',
    text: 'Les taches de la robe (scellé n° 1) sont à l’IML. Passez les prélever (carte → IML) ou demandez-les-moi pendant l’appel vidéo, puis envoyez-les au labo : comptez 5 minutes.' },
  { id: 'roux_call', act: 2, trig: { after: 1 }, kind: 'call', from: 'romane', fromName: 'Romane Thiébaut', num: '06 39 98 22 35',
    lines: [L('romane', 'C’est Romane… Venez vite. Fernand, le gardien. Il est au pied de l’escalier de l’atelier. Il ne bouge plus. Comme Odile. Exactement comme Odile.'), L('sys', 'Un deuxième corps : ouvrez l’écran « Deuxième corps » pour comparer les deux morts.')] },
  { id: 'au2_call', act: 2, trig: { after: 5 }, to: 'scientifique', kind: 'video', autopsy: 'au2', from: 'lemaire', fromName: 'Dr Hugo Lemaire (appel vidéo)', num: '03 53 48 40 20',
    text: 'Le Dr Lemaire vous rappelle en vidéo : le corps du gardien est arrivé. Trois examens possibles.' },
  { id: 'ambert_voice', act: 2, trig: { after: 9 }, kind: 'voice', from: 'ambert', fromName: 'Victor Ambert (message vocal)', num: '03 53 48 51 07',
    lines: [L('ambert', 'Victor Ambert, antiquaire à Pontaurel. On me dit que vous posez des questions sur moi en ville. Je n’ai rien à voir avec ce musée, je n’y mets jamais les pieds. Laissez les honnêtes commerçants travailler.')] },
  { id: 'sabine_voice', act: 2, trig: { after: 13 }, kind: 'voice', from: 'sabine', fromName: 'Sabine Roche (message vocal)', num: '06 39 98 55 21',
    lines: [L('sabine', 'Sabine Roche. Je… j’ai réfléchi. Odile m’a écrit pendant le gala, je vous ai menti. « Ce n’est pas le nôtre. » Je pense qu’elle parlait de l’automate. Je vous montrerai le message.')] },
  { id: 'kessler_voice', act: 3, trig: { after: 3 }, kind: 'voice', from: 'kessler', fromName: 'Bastien Kessler (message vocal)', num: '06 39 98 33 44',
    lines: [L('kessler', 'Bastien Kessler. Mon avocat me dit que vous voulez me revoir. Je suis à votre disposition jusqu’à 17 h ; ensuite, j’ai un client à Genève, un rendez-vous pris depuis longtemps. Je reviens mardi.')] },
  { id: 'tanguy_sms', act: 3, trig: { after: 7 }, when: { mem: 'ep3:solved' }, kind: 'sms', from: 'tanguy', fromName: 'Tanguy Riou', num: '06 39 98 61 14',
    text: 'Bonjour ! Tanguy Riou, de l’Ar Vran, vous vous souvenez ? J’ai réussi le concours, je suis élève gendarme, en stage à la brigade de Pontaurel. On m’a mis sur la perquisition chez l’antiquaire. Vous m’avez donné envie. Bon courage pour ce soir.' },
  { id: 'gare_200', act: 1, trig: { sm: 200 }, when: { chrono: true }, kind: 'sms', from: 'sncf', fromName: 'SNCF — sûreté ferroviaire', num: '03 53 48 66 00',
    text: '17 h 20 : un homme correspondant au signalement de Bastien Kessler vient d’arriver en gare de Sainte-Aurèle avec une valise de cuir. Il attend en salle d’attente.' },
  { id: 'gare_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', from: 'sncf', fromName: 'SNCF — sûreté ferroviaire', num: '03 53 48 66 00',
    text: '17 h 50 : le TER 18 h 04 pour Genève est à quai. Le voyageur signalé se dirige vers le quai n° 1.' },
  { id: 'gare_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', from: 'sncf', fromName: 'SNCF — sûreté ferroviaire', num: '03 53 48 66 00',
    text: '18 h 04 : le TER est parti pour Genève. Portez quand même votre accusation : la procureure peut faire arrêter le voyageur à la frontière (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'LYS TV', anchor: 'Hugo Barral', title: 'Édition spéciale : drame au musée', ill: 'df_tv', params: { head: 'DRAME AU MUSÉE', sub: 'Sainte-Aurèle sous le choc', channel: 'LYS TV' },
    ticker: ['Sainte-Aurèle : la conservatrice du musée Lacombe retrouvée morte', 'Le « Joueur de dames » restera exposé', 'Neige : routes difficiles sur le plateau'],
    lines: [L('barral', 'Bonsoir. Édition spéciale sur Lys TV : Sainte-Aurèle est sous le choc après la mort d’Odile Marchal, conservatrice du musée Lacombe.'), L('barral', 'Un : elle a été retrouvée ce matin à 6 h 50 au pied de l’escalier de la mezzanine. Deux : selon le médecin, elle serait morte entre minuit et une heure du matin.'), L('barral', 'Trois : le gala s’était terminé à 23 h 30. Quatre : le gardien de nuit, Fernand Roux, avait fait sa ronde de minuit sans rien remarquer.'), L('barral', 'Cinq : l’adjoint à la culture, Arnaud Delattre, se serait absenté pendant la tombola. Six : la soirée célébrait le « Joueur de dames », restauré pendant un an par l’horloger Bastien Kessler. Lys TV reste mobilisée.')],
    claims: [
      { t: 'Odile Marchal a été retrouvée à 6 h 50 au pied de l’escalier de la mezzanine.', false: false, why: 'Vrai (A01, A09).' },
      { t: 'Elle serait morte entre minuit et une heure du matin.', false: true, why: 'Faux : le mémo vocal date le coup de 22 h 41 (A07) ; le médecin de garde s’est calé sur la fin du gala (A02).' },
      { t: 'Le gala s’était terminé à 23 h 30.', false: false, why: 'Vrai (A10).' },
      { t: 'Le gardien a fait sa ronde de minuit sans rien remarquer.', false: true, why: 'Faux : il a vu la camionnette dans la cour (B11) ; la tour s’ouvre à 00 h 06 et la cour à 23 h 56 (A05).' },
      { t: 'Arnaud Delattre se serait absenté pendant la tombola.', false: true, why: 'Faux : il est au micro de 22 h 35 à 22 h 50 (A10, B04).' },
      { t: 'Le « Joueur de dames » a été restauré pendant un an par Bastien Kessler.', false: false, why: 'Vrai (A14, A11).' }
    ] },
  { act: 3, channel: 'LYS TV', anchor: 'Hugo Barral', title: 'Édition spéciale : deux morts au musée', ill: 'df_tv', params: { head: 'DEUX MORTS AU MUSÉE', sub: 'L’enquête s’accélère', channel: 'LYS TV' },
    ticker: ['Musée Lacombe : la thèse de l’accident abandonnée', 'Dernier TER pour Genève à 18 h 04', 'Le maire appelle au calme'],
    lines: [L('barral', 'Bonsoir. Deux morts en deux jours au musée Lacombe. Un : selon nos informations, la conservatrice a été tuée dans la tour de l’horloge.'), L('barral', 'Deux : le gardien Fernand Roux, lui, serait mort d’une chute accidentelle dans l’escalier de l’atelier. Trois : un ancien guide du musée, Yanis Belkacem, aurait été vu entrer par la cour de service samedi soir.'), L('barral', 'Quatre : une radiographie de l’automate a été réalisée en urgence cet après-midi. Cinq : l’antiquaire Victor Ambert assure n’avoir pas quitté Pontaurel de la nuit. Six : la SNCF a signalé au parquet un billet pour Genève.')],
    claims: [
      { t: 'La conservatrice a été tuée dans la tour de l’horloge.', false: false, why: 'Vrai (B07, énigme « Le vrai lieu »).' },
      { t: 'Le gardien est mort d’une chute accidentelle.', false: true, why: 'Faux : une seule blessure à l’arrière de la tête, pas de chute (B10).' },
      { t: 'Yanis Belkacem aurait été vu entrer par la cour de service.', false: true, why: 'Faux : le gardien l’a renvoyé à 22 h 15 (A08) et la cour ne s’ouvre plus avant 23 h 56 (A05) ; il est au Balancier (B09).' },
      { t: 'Une radiographie de l’automate a été réalisée en urgence.', false: false, why: 'Vrai (C06).' },
      { t: 'Victor Ambert n’a pas quitté Pontaurel de la nuit.', false: true, why: 'Faux : péage de Pontaurel-Nord à 23 h 31 (C02), relais Sainte-Aurèle Centre à 23 h 49 (C11).' },
      { t: 'La SNCF a signalé un billet pour Genève.', false: false, why: 'Vrai (C07).' }
    ] }
];

// ---------- Trajets communs (frise et reconstitution) ----------
const EDGES = [['salle', 'mezzanine', 1], ['salle', 'vestiaire', 0], ['mezzanine', 'tour', 1], ['atelier', 'tour', 3], ['atelier', 'salle', 2], ['atelier', 'cour', 1], ['cour', 'salle', 2], ['salle', 'balancier', 3], ['balancier', 'hotel', 6], ['salle', 'hotel', 8], ['salle', 'mairie', 4], ['cour', 'pontaurel', 35]];
function travelFor(ids) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m] of EDGES) if (d[a] && d[b]) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la soirée ----------
const FP = [['tour', 'Tour de l’horloge'], ['mezzanine', 'Mezzanine'], ['salle', 'Grande Salle (buffet, estrade, table d’honneur)'], ['vestiaire', 'Vestiaire'], ['atelier', 'Atelier'], ['cour', 'Cour de service'], ['balancier', 'Café Le Balancier'], ['hotel', 'Hôtel des Horlogers'], ['pontaurel', 'Pontaurel']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['22:38', '22:41', '22:45', '22:55'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['odile', 'kessler'],
  intro: 'Samedi 20 février, de 22 h 38 à 22 h 55 : où était chacun ?',
  people: [['odile', 'Odile Marchal (la victime)'], ['kessler', 'Bastien Kessler'], ['ambert', 'Victor Ambert'], ['clemence', 'Clémence Marchal'], ['delattre', 'Arnaud Delattre'], ['sabine', 'Sabine Roche'], ['yanis', 'Yanis Belkacem'], ['romane', 'Romane Thiébaut']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: travelFor(FP.map(([id]) => id)),
  cells: {
    odile: row(['tour', 'tour', 'tour', 'tour'], {
      '22:38': [pr('tour', 1, 'elle entre dans la tour à 22 h 31 (code 01) et n’en ressort pas avec son code (A05).')],
      '22:41': [pr('tour', 1, 'son mémo vocal, enregistré dans la tour (tic-tac, A07, A12), s’arrête sur le coup de 22 h 41.', ['z:tour', 'z:memo'])],
      '22:45': [pr('tour', 2, 'elle reste couchée sur le côté gauche, sur le parquet de la tour, plus d’une heure (B01).')],
      '22:55': [pr('tour', 2, 'la tour n’est rouverte qu’à 00 h 06 ; sang effacé sur le parquet (B07, A05).')]
    }),
    kessler: row(['tour', 'tour', 'tour', 'atelier'], {
      '22:38': [pr('tour', 2, 'hors de l’atelier de 22 h 33 à 22 h 53 (B02) ; code 00 à la tour à 22 h 36 (A05) : c’est lui qui sort de la tour à 22 h 48.', ['z:sortie'])],
      '22:41': [pr('tour', 2, 'le coup de 22 h 41 est porté dans la tour ; il en sort à 22 h 48 (photo corrigée, B03).', ['z:sortie', 'gants_sang'])],
      '22:45': [pr('tour', 2, 'la silhouette en tablier gris ne sort de la tour qu’à 22 h 48 (B03 corrigée, A05).', ['z:photo'])],
      '22:55': [pr('atelier', 2, 'code 03 à l’atelier à 22 h 53 (B02).')]
    }, all(() => cl('atelier', 'son audition'))),
    ambert: row(['pontaurel', 'pontaurel', 'pontaurel', 'pontaurel'], all(() => [pr('pontaurel', 3, 'il décroche son fixe à Pontaurel à 22 h 52, sans renvoi d’appel possible (C01, C03, Analyste), à 35 min du musée.')]), all(() => cl('pontaurel', 'son audition', 3))),
    clemence: row(['salle', 'salle', 'salle', 'salle'], {
      '22:38': [pr('salle', 2, 'photo du buffet, heure corrigée 22 h 37 (B03).', ['z:photo'])],
      '22:55': [pr('salle', 2, 'photo du buffet à 22 h 52 (corrigée), taxi devant le musée à 22 h 57 (B03, B08).')]
    }, all(() => cl('salle', 'son audition'))),
    delattre: row(['salle', 'salle', 'salle', 'salle'], {
      '22:38': [pr('salle', 1, 'tombola de 22 h 35 à 22 h 50, au micro du début à la fin (A10).')],
      '22:41': [pr('salle', 1, 'tombola de 22 h 35 à 22 h 50, au micro du début à la fin (A10).')],
      '22:45': [pr('salle', 2, 'photo à l’estrade, 22 h 45 corrigée (B03, B04).')]
    }, all(() => cl('salle', 'son audition'))),
    sabine: row(['salle', 'salle', 'salle', 'salle'], all(() => [pr('salle', 3, 'à la table d’honneur, à côté du maire, de 22 h 15 à 23 h (C08).')]), all(() => cl('salle', 'son audition'))),
    yanis: row(['balancier', 'balancier', 'balancier', 'balancier'], {
      '22:38': [pr('balancier', 2, 'paiement au comptoir à 22 h 35 (B09).')],
      '22:41': [pr('balancier', 3, 'au comptoir de 22 h 20 à 23 h 10 sans sortir (C10).')],
      '22:45': [pr('balancier', 3, 'au comptoir de 22 h 20 à 23 h 10 sans sortir (C10).')],
      '22:55': [pr('balancier', 2, 'paiement au comptoir à 22 h 52 (B09).')]
    }, all(() => cl('balancier', 'son audition'))),
    romane: row(['vestiaire', 'vestiaire', 'vestiaire', 'vestiaire'], {
      '22:38': [pr('vestiaire', 2, 'photo du vestiaire, 22 h 38 corrigée (B03).', ['z:photo']), pr('vestiaire', 1, 'Lison Ferrer : avec elle de 22 h 20 à 23 h.', ['lison'])],
      '22:41': [pr('vestiaire', 2, 'photo du vestiaire, 22 h 41 corrigée (B03).', ['z:photo']), pr('vestiaire', 1, 'Lison Ferrer : elles comptaient les tickets à 22 h 41.', ['lison'])],
      '22:45': [pr('vestiaire', 1, 'Lison Ferrer : avec elle de 22 h 20 à 23 h.', ['lison'])],
      '22:55': [pr('vestiaire', 1, 'Lison Ferrer : avec elle de 22 h 20 à 23 h.', ['lison'])]
    }, all(() => cl('vestiaire', 'son audition')))
  }
};

// ---------- Reconstitution jouée (acte III) ----------
const RP = [
  ['tour', 'Tour de l’horloge', 470, 120], ['mezzanine', 'Mezzanine', 470, 250], ['salle', 'Grande Salle (pied de l’escalier)', 470, 380], ['atelier', 'Atelier (sous-sol)', 470, 540],
  ['cour', 'Cour de service', 760, 500], ['balancier', 'Café Le Balancier', 170, 380], ['pontaurel', 'Pontaurel (boutique Ambert)', 900, 160]
];
const RS = ['22:30', '22:36', '22:41', '22:45', '22:53', '23:56', '00:06', '00:24'];
const rrow = (truths, proofs = {}) => Object.fromEntries(RS.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [] }]));
export const reco = [
  { id: 'nuit', act: 3, title: 'Reconstitution jouée : la nuit du musée', ill: 'am_plan', params: { reco: true }, w: 1000, h: 640, goal: ['kessler', 'ambert', 'odile'],
    intro: 'De 22 h 30 à 00 h 24 : le restaurateur, l’antiquaire et la victime.',
    cast: [{ id: 'kessler', name: 'Bastien Kessler' }, { id: 'ambert', name: 'Victor Ambert' }, { id: 'odile', name: 'Odile Marchal' }],
    slots: RS, places: RP.map(([id, name, x, y]) => ({ id, name, x, y })), travel: travelFor(RP.map(([id]) => id)),
    cells: {
      kessler: rrow(['atelier', 'tour', 'tour', 'tour', 'atelier', 'cour', 'tour', 'cour'], {
        '22:30': [pr('atelier', 2, 'entré à l’atelier à 22 h 20, il n’en sort qu’à 22 h 33 (B02).')],
        '22:36': [pr('tour', 2, 'code 00 à la tour à 22 h 36, pendant qu’il est hors de l’atelier (A05, B02).', ['z:sortie'])],
        '22:41': [pr('tour', 2, 'le coup est porté dans la tour à 22 h 41 (A07) ; gants tachés du sang de la victime (labo).', ['z:sortie', 'gants_sang'])],
        '22:45': [pr('tour', 2, 'il ne sort de la tour qu’à 22 h 48 (photo corrigée, B03).', ['z:photo'])],
        '22:53': [pr('atelier', 2, 'code 03 à l’atelier à 22 h 53 (B02).')],
        '23:56': [pr('cour', 3, 'sorti de l’atelier à 23 h 52 (B02), il ouvre la cour de l’intérieur à 23 h 56 (A05) ; le gardien l’a vu (main courante).', ['main_courante', 'ambert_aveu', 'kessler_aveu'])],
        '00:06': [pr('tour', 3, 'code 00 à la tour à 00 h 06 (A05) ; deux pointures sur le palier (Chef d’enquête).', ['kessler_aveu', 'ambert_aveu'])],
        '00:24': [pr('cour', 3, 'il raccompagne Ambert : la cour s’ouvre de l’intérieur à 00 h 24 (A05).', ['kessler_aveu', 'ambert_aveu'])]
      }),
      ambert: rrow(['pontaurel', 'pontaurel', 'pontaurel', 'pontaurel', 'pontaurel', 'cour', 'tour', 'cour'], {
        '22:53': [pr('pontaurel', 3, 'il décroche son fixe à Pontaurel à 22 h 52 (C01, C03, C11).')],
        '23:56': [pr('cour', 3, 'péage à 23 h 31 + 24 min = 23 h 55 ; la cour s’ouvre à 23 h 56 ; Lison voit la camionnette à 23 h 58 (C02, C03, A05).', ['z:arrivee'])],
        '00:06': [pr('tour', 3, 'son mobile borne à Sainte-Aurèle jusqu’à 00 h 27 (C11) ; le sac de la victime est dans sa camionnette (C09).', ['ambert_aveu'])],
        '00:24': [pr('cour', 3, 'la cour s’ouvre de l’intérieur à 00 h 24 ; il repart avec le sac (A05, C09).', ['ambert_aveu', 'main_courante'])]
      }),
      odile: rrow(['mezzanine', 'tour', 'tour', 'tour', 'tour', 'tour', 'tour', 'salle'], {
        '22:30': [pr('mezzanine', 3, 'le maire la voit monter à la mezzanine vers 22 h 25 (C08) ; elle entre dans la tour à 22 h 31 (A05).')],
        '22:36': [pr('tour', 1, 'entrée dans la tour à 22 h 31, elle n’en ressort pas avec son code (A05).')],
        '22:41': [pr('tour', 1, 'son mémo s’arrête à 22 h 41, enregistré dans la tour (A07, A12).', ['z:tour'])],
        '22:45': [pr('tour', 2, 'lividités : couchée sur le côté gauche plus d’une heure sur le parquet de la tour (B01).')],
        '22:53': [pr('tour', 2, 'lividités : couchée sur le côté gauche plus d’une heure sur le parquet de la tour (B01).')],
        '23:56': [pr('tour', 2, 'le parquet de la tour garde sa trace (B07) ; la tour n’est rouverte qu’à 00 h 06 (A05).')],
        '00:24': [pr('salle', 1, 'retrouvée au pied de l’escalier de pierre (A01) ; traînées sur le palier et dans l’escalier de bois (A03, B07).')]
      })
    } }
];

// ---------- Confrontations ----------
export const confront = [
  { id: 'code', act: 2, a: 'kessler', b: 'romane', title: 'Kessler face à Romane Thiébaut : le code 00',
    intro: 'Le restaurateur et la régisseuse, face à face dans la régie. Tous deux connaissent le code de service. L’un des deux est entré dans la tour à 22 h 36. Ils se contredisent : à vous de choisir où appuyer.',
    outro: 'Romane Thiébaut sort de la régie, blanche. Bastien Kessler, lui, regarde l’heure.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Je n’ai pas quitté l’atelier de 22 h 20 à 23 h 30. J’emballais mes outils.', b: 'Moi, j’étais au vestiaire. Lison peut le dire.',
        opts: [
          { t: 'Monsieur Kessler, la porte de l’atelier s’ouvre de l’intérieur à 22 h 33, et votre code 03 ne revient qu’à 22 h 53 (B02).', ok: true, sets: ['kessler_sortie'], reply: [L('kessler', 'J’ai dû monter chercher un tournevis. Je ne regarde pas l’heure quand je travaille.', true), L('romane', 'Un tournevis ? Tu en as deux cents en bas, Bastien.')] },
          { t: 'Mademoiselle Thiébaut, vous vouliez le poste d’Odile Marchal.', reply: [L('romane', 'Oui. Et alors ? Je ne l’aurais pas eu comme ça.'), L('kessler', 'Tout le monde le savait.')] },
          { t: 'Monsieur Kessler, qui d’autre connaît le code 00 ?', reply: [L('kessler', 'Romane, Fernand, les guides… la moitié de la ville.')] }
        ] },
      { a: 'Romane connaît le 00 aussi. Elle montait souvent à la tour.', b: 'Je ne suis pas montée ! Pas de toute la soirée.',
        opts: [
          { t: 'Les photos du gala, heure corrigée, montrent Mme Thiébaut au vestiaire à 22 h 38 et à 22 h 41 (B03).', ok: true, requires: ['z:photo'], sets: ['romane_photos'], reply: [L('romane', 'Vous voyez ! Avec Lison, derrière le comptoir.'), L('kessler', '… Les appareils photo se trompent d’heure. Tout le monde sait ça.', true)] },
          { t: 'Mademoiselle Thiébaut, pourquoi avoir reporté la radiographie ?', reply: [L('romane', 'Parce que Bastien me l’a demandé. Je n’aurais pas dû l’écouter.')] },
          { t: 'Monsieur Kessler, où étiez-vous à 21 h 52 ?', reply: [L('kessler', 'Derrière le rideau, avec Odile, après la démonstration. Elle voulait regarder le mécanisme.')] }
        ] },
      { a: 'Une silhouette en tablier ? Il y en a dix dans ce musée.', b: 'Il n’y a que lui qui porte des gants blancs, ici. Tout le temps.',
        opts: [
          { t: 'La silhouette en tablier gris et gants blancs sort de la tour à 22 h 48 (photo corrigée de 7 minutes), pendant que vous êtes hors de l’atelier.', ok: true, requires: ['z:photo'], sets: ['kessler_photo'], reply: [L('kessler', '… Je veux parler à mon avocat.', true), L('romane', 'Bastien… C’était toi ? Dans la tour ?')] },
          { t: 'Mademoiselle Thiébaut, avez-vous des gants blancs ?', reply: [L('romane', 'Pour manipuler les collections, oui. En nitrile bleu. Pas en coton.')] },
          { t: 'Monsieur Kessler, la clé de remontage a été raccrochée à l’envers.', reply: [L('kessler', 'Quelqu’un d’autre l’a touchée. Moi, je la raccroche toujours anneau en haut.')] }
        ] }
    ] },
  { id: 'antiquaire', act: 3, a: 'kessler', b: 'ambert', title: 'Kessler face à Ambert : l’appel de 22 h 52',
    intro: 'Le restaurateur et l’antiquaire, face à face à la brigade. Ils se tutoient sans y penser. Kessler regarde la pendule du bureau : le train part à 18 h 04.',
    outro: 'Victor Ambert raconte la nuit : l’appel, la route, la cour, la tour, le sac. Bastien Kessler ne dit plus un mot.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Je n’ai appelé personne ce soir-là. J’emballais mes outils.', b: 'Je n’ai pas quitté Pontaurel. Je ne connais ce monsieur que de loin.',
        opts: [
          { t: 'À 22 h 52, monsieur Kessler, vous appelez le fixe de la boutique Ambert à Pontaurel, 2 min 30 (C01, C03).', ok: true, sets: ['kessler_appel', 'ambert_appel'], reply: [L('kessler', 'Pour un client. Un rendez-vous à Genève.', true), L('ambert', '… Oui. Un client. Pour Genève.', true)] },
          { t: 'Monsieur Ambert, vous avez déjeuné avec Arnaud Delattre en janvier.', reply: [L('ambert', 'Une estimation. C’est mon métier.'), L('kessler', 'Victor estime tout ce qui a un rouage.')] },
          { t: 'Monsieur Kessler, connaissez-vous la Galerie Stalder ?', reply: [L('kessler', 'De réputation. Comme tous les horlogers.')] }
        ] },
      { a: 'Un appel, et j’ai raccroché. Je suis redescendu.', b: 'J’ai pris l’appel, et je suis allé me coucher.',
        opts: [
          { t: 'Monsieur Ambert, votre camionnette passe le péage de Pontaurel-Nord à 23 h 31, vers Sainte-Aurèle (C02).', ok: true, sets: ['ambert_peage'], reply: [L('ambert', 'Je… j’ai fait un tour. J’avais besoin de rouler.', true), L('kessler', 'Victor, tais-toi.')] },
          { t: 'Monsieur Kessler, pourquoi raccrocher la clé à l’envers ?', reply: [L('kessler', 'Je ne l’ai pas touchée samedi soir.')] },
          { t: 'Monsieur Ambert, à quelle heure vous êtes-vous couché ?', reply: [L('ambert', 'Vers onze heures. Comme toujours.')] }
        ] },
      { a: 'Victor n’est jamais entré dans le musée. Jamais.', b: 'Je livrais une pendule, voilà. Une livraison tardive.',
        opts: [
          { t: 'À 23 h 49, vous écrivez « Dans 5 min. Cour. » (C11) ; le sac et le cahier de la conservatrice sont dans votre camionnette (C09).', ok: true, requires: ['ambert_peage'], sets: ['ambert_sac', 'ambert_aveu'], reply: [L('ambert', 'Arrête, Bastien. Arrête. Il m’a appelé à 22 h 52 : « Elle sait, et elle ne dira plus rien. » Je suis venu à minuit. Il m’a ouvert la cour. On l’a descendue de la tour jusqu’au pied du grand escalier, pour la chute. J’ai pris le sac et le cahier. Je ne l’ai jamais touchée vivante. Je voulais seulement ma commission.', true), L('kessler', '… Je veux mon avocat.')] },
          { t: 'Monsieur Kessler, aviez-vous rendez-vous avec la conservatrice ?', reply: [L('kessler', 'Non. Elle voulait me voir lundi.')] },
          { t: 'Monsieur Ambert, quelle pendule livriez-vous ?', reply: [L('ambert', 'Une comtoise. Pour… pour un particulier.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Sylvain Ravel, avocat de la défense', bonus: 3,
  intro: 'Le juge des libertés vous accorde dix minutes. Me Sylvain Ravel, avocat de Bastien Kessler, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
  rounds: [
    { objection: '« Une chute, monsieur le juge. Le médecin de garde l’a écrit noir sur blanc : chute accidentelle dans l’escalier, entre minuit et une heure. »',
      opts: [
        { t: 'Aucune trace sur les 24 marches, poussière de la rampe intacte, une seule plaie, pas une ecchymose (A01, A03, autopsie) ; le mémo s’arrête à 22 h 41 (A07).', ok: true, reply: [L('avocat', 'Soit. Ce n’est pas une chute. Cela ne désigne pas mon client.')] },
        { t: 'Mon client… pardon, l’accusé avait un mobile : 180 000 €.', reply: [L('avocat', 'Un mobile n’est pas une preuve qu’il y a eu crime. Répondez à ma question : pourquoi pas une chute ?')] },
        { t: 'Le médecin de garde est un généraliste, il s’est trompé.', reply: [L('avocat', 'C’est une opinion contre une autre. Montrez-moi des faits.')] }
      ] },
    { objection: '« Même si c’était un crime, rien ne place mon client dans cette tour. Il était à l’atelier. »',
      opts: [
        { t: 'Le Dr Lemaire, au sujet de la plaie ronde de 4 cm.', reply: [L('avocat', 'L’arme ne dit pas qui la tenait.')] },
        { t: 'Sorti de l’atelier de 22 h 33 à 22 h 53 (B02) ; la silhouette en tablier gris et gants blancs sort de la tour à 22 h 48, photo corrigée de 7 minutes (B03, B04) ; ses gants portent le sang de la victime (labo).', ok: true, reply: [L('avocat', 'Un tablier gris, des gants… Admettons qu’il soit monté.')] },
        { t: 'Lison Ferrer l’a entendu donner rendez-vous dans la tour.', reply: [L('avocat', 'Lison Ferrer a entendu la victime parler. Pas mon client répondre.')] }
      ] },
    { objection: '« La clé de remontage ? N’importe qui pouvait monter la prendre. Le code de service traînait dans toute la ville. »',
      opts: [
        { t: 'Seuls l’accusé, Romane Thiébaut et Yanis Belkacem connaissent le code 00 (A06) ; Romane est au vestiaire (B03, Lison), Yanis au Balancier (B09, C10).', ok: true, reply: [L('avocat', 'Hm. Il ne reste que lui, si l’on vous suit.')] },
        { t: 'La clé a été raccrochée à l’envers.', reply: [L('avocat', 'Par n’importe qui. Cela ne prouve rien.')] },
        { t: 'Le maire ne l’a pas vu dans la salle.', reply: [L('avocat', 'Le maire regardait la tombola, pas mon client.')] }
      ] },
    { objection: '« Et pourquoi un restaurateur respecté tuerait-il la femme qui l’a fait travailler pendant un an ? »',
      opts: [
        { t: 'La Galerie Stalder lui verse 180 000 € pour l’original (C04, C05) ; la radiographie prouve que l’automate exposé est une copie (C06) ; Odile Marchal l’avait découvert à 21 h 52 (C12).', ok: true, reply: [L('avocat', '… Je réserve ma réponse sur ce point.')] },
        { t: 'Il avait acheté un billet pour Genève.', reply: [L('avocat', 'Voyager n’est pas un mobile.')] },
        { t: 'Il ne s’entendait pas avec la conservatrice.', reply: [L('avocat', 'Personne ne s’entendait avec elle. Demandez à sa fille.')] }
      ] },
    { objection: '« Quant au gardien, un copieur a lu le journal de 11 h 02. Mon client n’a rien à voir avec cette seconde mort. »',
      opts: [
        { t: 'Le gardien lui donne rendez-vous à l’atelier à 14 h 30 (B11) ; code 03 à 14 h 31, un visiteur admis à 14 h 33 (B02) ; le maillet de l’atelier porte le sang du gardien (labo).', ok: true, reply: [L('avocat', 'Je n’ai plus de questions.')] },
        { t: 'Les deux corps étaient au pied d’un escalier.', reply: [L('avocat', 'Exactement ce qu’un copieur ferait après avoir lu la presse.')] },
        { t: 'Le gardien a été tué d’un coup à l’arrière de la tête.', reply: [L('avocat', 'Par qui ? Rien ne le dit.')] }
      ] }
  ]
};

// ---------- Film final ----------
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de la brigade de recherches de Pontaurel. Avec Bastien Kessler, Victor Ambert, Fernand Roux, et Lison Ferrer dans son propre rôle.',
  witnesses: [{ id: 'lison', flag: 'lison', late: 'lison_late', okText: 'Vous avez recueilli le témoignage de Lison Ferrer avant son départ en car.', lateText: 'Lison Ferrer était déjà dans le car : il a fallu passer par la compagnie, et 15 minutes de chrono.', missText: 'Vous n’avez jamais recueilli le témoignage de Lison Ferrer, la bénévole du vestiaire.' }],
  frames: [
    { t: 'Samedi, 21 h 52', ill: 'am_frame', params: { k: 'platine' }, tags: ['acc:pourquoi'], narr: 'Derrière le rideau, après la démonstration, Odile Marchal ouvre la platine arrière du « Joueur de dames ». Pas de poinçon. Elle referme sans un mot et écrit dans son cahier : « Ce n’est pas le Joueur. »' },
    { t: '22 h 24', ill: 'am_frame', params: { k: 'vestiaire' }, tags: ['witness:lison'], narr: 'Au pied de l’escalier, elle murmure au restaurateur : « La tour, à la demie. Seuls. » Derrière le comptoir du vestiaire, une bénévole a tout entendu.' },
    { t: '22 h 31', ill: 'am_frame', params: { k: 'tour' }, tags: ['frise:odile:22:38', 'hint:code'], narr: 'Elle entre dans la tour avec son code, 01. À 22 h 33, Kessler sort de l’atelier. À 22 h 36, la porte de la tour s’ouvre avec le code de service, 00.' },
    { t: '22 h 39', ill: 'am_frame', params: { k: 'memo' }, tags: ['hint:memo', 'acc:quand'], narr: 'Odile Marchal lance un mémo vocal. Le tic-tac du mécanisme couvre tout. « Où est l’original ? » — « Il est déjà à Genève. »' },
    { t: '22 h 41', ill: 'am_frame', params: { k: 'cle' }, tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'frise:kessler:22:41', 'frise:odile:22:41', 'hint:cle', 'hint:tour', 'reco:kessler:22:41'], narr: 'La clé de remontage est au clou. Un coup, un seul. Le téléphone tombe sur le parquet ; l’enregistrement s’arrête. Kessler essuie la clé, la raccroche — à l’envers.' },
    { t: '22 h 48', ill: 'am_frame', params: { k: 'photo' }, tags: ['hint:photo', 'hint:sortie', 'frise:kessler:22:45', 'reco:kessler:22:45'], narr: 'Il sort de la tour. En bas, un photographe cadre les lustres ; son appareil, qui avance de sept minutes, écrit 22:55:10. À 22 h 52, Kessler appelle Pontaurel ; à 22 h 53, il est de retour à l’atelier.' },
    { t: '22 h 52', ill: 'am_frame', params: { k: 'appel' }, tags: ['acc:complice', 'hint:appel', 'frise:ambert:22:55', 'reco:ambert:22:53'], narr: 'À Pontaurel, dans sa boutique pleine d’horloges, Victor Ambert décroche son fixe. « Elle sait, et elle ne dira plus rien. »' },
    { t: '23 h 31', ill: 'am_frame', params: { k: 'peage' }, tags: ['hint:arrivee', 'reco:ambert:23:56'], narr: 'La camionnette bordeaux passe le péage de Pontaurel-Nord. Vingt-quatre minutes de route enneigée.' },
    { t: '23 h 56', ill: 'am_frame', params: { k: 'cour' }, tags: ['acc:mise', 'reco:kessler:23:56', 'witness:lison'], narr: 'Kessler ouvre la cour de l’intérieur. À 23 h 58, une voisine qui promène son chien lit sur la camionnette : « V. Ambert — Antiquités ». Dans sa loge, le gardien ne dort pas.' },
    { t: '00 h 06', ill: 'am_frame', params: { k: 'escalier' }, tags: ['acc:mise', 'hint:chute', 'reco:odile:00:24', 'reco:ambert:00:06'], narr: 'Code 00 à la tour. Les deux hommes descendent le corps par l’escalier de bois, traversent le palier, le déposent au pied de l’escalier de pierre, sur le dos. Ambert emporte le sac et le cahier. À 00 h 24, la cour se referme.' },
    { t: 'Dimanche, 14 h 31', ill: 'am_frame', params: { k: 'atelier' }, tags: ['hint:deuxieme', 'search:atelier'], narr: 'Le gardien a écrit à midi : « J’ai vu la camionnette. » Kessler l’attend à l’atelier. Une heure plus tard, une deuxième « chute » au pied d’un escalier. Le maillet est lavé, le carnet glissé dans la valise.' },
    { t: 'Dimanche, 17 h 52', ill: 'am_frame', params: { k: 'gare' }, tags: ['chrono', 'acc:qui'], narr: 'Quai n° 1, gare de Sainte-Aurèle. Deux gendarmes demandent ses papiers à un homme en manteau gris, une valise de cuir à la main. Il demande s’il peut garder sa loupe.' }
  ]
};

// Fiche du témoin pour la solution imprimée.
export const printWitness = { title: 'La bénévole du vestiaire', lines: LISON,
  text: 'Lison Ferrer prend son car 60 minutes après le début (chrono). Avant : appel au 06 39 98 81 27. Après : seulement par la compagnie de cars, depuis la gare, au prix de 15 minutes de chrono. Sans chrono, elle reste joignable.' };
