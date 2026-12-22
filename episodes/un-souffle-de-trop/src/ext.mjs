// Un souffle de trop — contenu connecté : rôles, téléphone, plan, scènes, examen du corps, labo, journal, frise,
// confrontations, procès, film, chrono, mémoire, test ADN, réalité augmentée, plan 3D, appel de Céleste, reconstitution, aveu en direct.
// Même format que l'épisode 12 (voir docs/03-conception.md). Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ;
// le reste est chiffré acte par acte. La carte et les rôles ne contiennent donc aucune révélation.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  milan: { pitch: 1.04, rate: 0.98 }, wanda: { pitch: 0.86, rate: 1.06 }, selma: { pitch: 1.0, rate: 1.0 }, gustave: { pitch: 0.74, rate: 0.9 },
  ulysse: { pitch: 0.82, rate: 0.9 }, apolline: { pitch: 1.12, rate: 0.96, v: 1 }, kofi: { pitch: 0.92, rate: 1.02 },
  celeste: { name: 'Céleste (centre Clairvoix)', pitch: 1.12, rate: 0.96, v: 1 },
  remi: { name: 'Rémi Ansart (centre Clairvoix)', pitch: 0.98, rate: 1.08 },
  solveig: { name: 'Solveig Bertin, pilote', pitch: 1.02, rate: 1.04 },
  iris: { name: 'Iris Belair', pitch: 1.08, rate: 0.84 },
  labo: { name: 'Automate d’analyse', pitch: 1.0, rate: 1.05 },
  avocat: { name: 'Me Philibert Lanoue', pitch: 0.9, rate: 1.0 }, fauvel: { name: 'Ondine Fauvel (Clairvoix TV)', pitch: 1.1, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Pilote', power: ['chef'], powerText: 'lancer les sorties sur la Lune (5 minutes d’air) et diriger le plan 3D.',
      brief: 'Vous conduisez le Lièvre, et l’équipe. Vous seul pouvez lancer une sortie sur la Lune. Vous avez rapporté quarante bouteilles d’oxygène, et personne ne vous a dit bravo.',
      secret: 'Mardi soir, au vieux relais, vous avez regardé le ciel. À 21 h 05, puis à 23 h 05, une étoile l’a traversé **en clignotant**. Or, sur la Lune, il n’y a pas d’air, et les étoiles ne clignotent jamais. Vous aviez conduit toute la journée. Vous n’avez rien dit.' },
    { id: 'scientifique', icon: '●', name: 'Scientifique', power: ['morgue'], powerText: 'entrer à l’infirmerie, tenir la caméra pour le docteur, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul entrez à l’infirmerie, tenez la caméra pendant l’examen et pouvez lancer l’unique test ADN de la base.',
      secret: 'En retournant le scaphandre d’Iris pour le photographier, vous avez vu tomber quelque chose du col : **une abeille morte, sans son dard.** Vous avez bien regardé Iris Belair. Elle n’a pas une seule piqûre.' },
    { id: 'interrogatoire', icon: '■', name: 'Confident', power: ['proximite'], powerText: 'recevoir les confidences des habitants.',
      brief: 'Les gens vous parlent facilement. Dès votre retour, quelqu’un vous a pris par la manche, dans le vestiaire du sas.',
      secret: 'C’était Apolline Marelle. Elle vous a demandé, sans vous regarder : **« Quand on tue quelqu’un sans le savoir, est-ce qu’on est un assassin ? »** Sur le moment, vous avez pensé qu’elle parlait de Milan Novak.' },
    { id: 'archives', icon: '◆', name: 'Navigateur', power: ['registres'], powerText: 'interroger les filtres, les journaux, la radio et les archives.',
      brief: 'Vous croisez les données : filtres, cartes, horaires. Dans le Lièvre, c’est aussi vous qui tenez la radio.',
      secret: 'Mardi, à 20 h, vous avez suivi l’appel du soir par radio, depuis le relais. Vous avez raconté votre meilleure blague à Céleste, et **elle a ri tout de suite.** Avec Rémi, il fallait toujours attendre un peu.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'La porte du refuge se ferme à 18 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 18 h, heure où l’on éteint la base et où l’on s’enferme dans le refuge, avec des événements (appel de Céleste, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 18 h, on éteint tout, on descend dans le refuge, et la porte se ferme jusqu’au lever du soleil. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 18 h',
  end: { short: 'La porte est fermée', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : la porte du refuge s’était refermée, et Milan Novak était resté derrière. Il a fallu la rouvrir. Cela a coûté à tous une journée d’air. Personne ne s’est plaint. Sauf un.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : votre réputation est arrivée jusqu’ici. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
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
    { ep: 11, title: 'Épisode 11 — Minuit n’aura pas lieu' },
    { ep: 12, title: 'Épisode 12 — Le sens de la marche' }
  ],
  bonus: [{ if: 'ep12:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de bord' };

// ---------- Plan de la base ----------
export const map = {
  title: 'La Tortue, vue du ciel', w: 1000, h: 680, ill: 'to_map',
  places: [
    { id: 'terre', name: 'La Terre, centre Clairvoix', short: 'La Terre', icon: '◉', x: 104, y: 84, sub: 'Par radio, au 38 44', pieces: ['C01', 'C11'],
      desc: 'Une bille bleue, toute ronde, au-dessus de l’horizon. Elle est si loin qu’on la cache avec le pouce. Tout le monde a essayé. Et tout le monde a eu un peu honte.' },
    { id: 'coupole', name: 'Coupole', short: 'Coupole', icon: '◎', x: 110, y: 350, sub: 'La tête de la Tortue', pieces: ['C06'],
      desc: 'Un fauteuil, une vitre ronde, et la Terre. Au mur, une affiche. Le coussin est bien gonflé, comme neuf.' },
    { id: 'commande', name: 'Poste de commande', short: 'Commande', icon: '⚑', x: 262, y: 140, sub: 'Ulysse Santerre', pieces: ['A01', 'A13', 'B10', 'C03', 'C10'],
      desc: 'Un bureau bien rangé, un interphone, une photo de la base dans un cadre. Les crayons sont classés par taille.' },
    { id: 'cabine_u', name: 'Cabine du commandant', short: 'Cabine n° 1', icon: '⌂', x: 506, y: 610, act: 3, sub: 'Ulysse Santerre', pieces: ['C05'],
      desc: 'Un lit fait au carré, une veste sur un cintre, une boîte à boutons. Rien ne dépasse. Sur les murs, il n’y a personne.' },
    { id: 'bureau', name: 'Bureau d’Iris Belair', short: 'Bureau d’Iris', icon: '★', x: 322, y: 312, sub: 'À fouiller de très près', pieces: ['A08', 'A14', 'C04'],
      desc: 'Dans un coin du carré, derrière un rideau : une balance, une ardoise, un panier de laine. Le fauteuil a gardé la forme de quelqu’un.' },
    { id: 'boite', name: 'Boîte à ouvrage d’Iris', short: 'Boîte', icon: '⌘', x: 306, y: 442, act: 2, sub: 'Sur son bureau', lock: { item: 'cle', text: 'La boîte à ouvrage est fermée. Iris gardait la clé sur elle.' }, pieces: ['B12'],
      desc: 'Du fil, des aiguilles, un cahier. Et un petit sachet en papier, plié en quatre.',
      actions: [{ id: 'sachet', label: 'Ouvrir le petit sachet', name: 'Le sachet en papier', kind: 'meet', when: { act: 2 }, sets: ['cle_maison'], feed: 'a ouvert la boîte à ouvrage d’Iris Belair',
        lines: [L('narr', 'Dedans, une **clé de maison** toute neuve. Une clé de maison, sur la Lune. Sur le sachet, au crayon : « Deux clés, d’après la photo. Et ne me demande pas pour qui, Wanda. — Je ne demande jamais rien. W. » **Il n’en reste qu’une.**')] }] },
    { id: 'carre', name: 'Carré', short: 'Carré', icon: '☕', x: 486, y: 350, sub: 'Le cœur de la base', pieces: ['A04', 'A06', 'A07', 'A11', 'A12', 'B02', 'C02', 'C12'],
      desc: 'Une grande table, une bibliothèque, une verrière. Sous le plancher, le refuge. Au fond, une imprimante fait un bruit de vieux monsieur qui se lève.',
      actions: [{ id: 'livres', label: 'Regarder les livres', name: 'La bibliothèque du carré', kind: 'meet', when: { act: 1 }, sets: ['livres_vus'], feed: 'a regardé les livres du carré',
        lines: [L('narr', 'Douze romans policiers, lus et relus. Sur l’étagère, une étiquette : « Ne racontez pas la fin. » Le douzième se passe dans un train de nuit. Il manque la dernière page. Quelqu’un l’a remplacée par un mot : « Demandez à Iris. Elle la connaît par cœur. »')] }] },
    { id: 'radio', name: 'Cabine radio', short: 'Radio', icon: '♪', x: 254, y: 566, sub: 'Apolline Marelle', pieces: ['B07', 'C13'],
      desc: 'Un micro, un fauteuil, une couverture, douze verres et douze marguerites. La porte est si épaisse que, dehors, on n’entend rien.' },
    { id: 'infirmerie', name: 'Infirmerie', short: 'Infirmerie', icon: '✚', x: 436, y: 488, sub: 'Réservé au Scientifique', lock: { role: 'morgue', text: 'Accès réservé au Scientifique.' }, pieces: ['A02', 'B01', 'B04', 'C08'],
      desc: 'Deux lits, une armoire fermée, un damier sous un torchon. Sur le lit du fond, quelqu’un a remonté la couverture jusqu’au menton, comme pour la nuit.' },
    { id: 'cabines', name: 'Cabines', short: 'Cabines', icon: '☾', x: 598, y: 488, sub: 'Kofi Mensah', pieces: ['B11'],
      desc: 'Huit couchettes, huit rideaux. Derrière le troisième, des dessins d’enfants : des fusées, un papa très grand, une Lune qui sourit.' },
    { id: 'reserve', name: 'Réserve', short: 'Réserve', icon: '▣', x: 432, y: 214, act: 2, sub: 'À fouiller à la lampe', lock: { flag: 'z:poule', text: 'Gustave Pommier est devant la porte, les bras en croix. « Des pommes de terre ! » Trouvez d’abord qui respire là-dedans : résolvez l’énigme « Les pommes de terre ne respirent pas » (acte II).' }, pieces: [],
      desc: 'Du noir, une odeur de paille, et un petit bruit qui s’arrête dès que vous entrez.' },
    { id: 'serre', name: 'Serre', short: 'Serre', icon: '♣', x: 584, y: 214, sub: 'Gustave Pommier', pieces: ['B06', 'B09', 'C09'],
      desc: 'Il fait bon, ça sent la tomate, et ça bourdonne. Au fond, une vitre donne sur un couloir sans lumière.' },
    { id: 'couloir', name: 'Couloir technique', short: 'Couloir', icon: '⚙', x: 508, y: 84, act: 2, sub: 'Des tuyaux, des pompes, une clé', pieces: ['B08', 'B13'],
      desc: 'Étroit, froid, sans lumière. D’ici, par la vitre, on voit toute la serre. De la serre, on ne voit personne.' },
    { id: 'vestiaire', name: 'Vestiaire du sas', short: 'Vestiaire', icon: '▤', x: 662, y: 350, sub: 'Milan Novak', pieces: ['A03', 'A09', 'A10', 'B03'],
      desc: 'Des scaphandres sur des crochets, et un crochet vide. Un banc, un hublot, un pupitre avec deux boutons. Sur le bouton rouge, quelqu’un a collé un pansement.' },
    { id: 'sas', name: 'Sas', short: 'Sas', icon: '⇥', x: 838, y: 350, sub: 'La queue de la Tortue', pieces: ['A05'],
      desc: 'Une petite pièce vide, un sol lisse, trois portes. On y parle à voix basse, sans savoir pourquoi.' },
    { id: 'atelier', name: 'Atelier', short: 'Atelier', icon: '⚒', x: 726, y: 566, sub: 'Wanda Zielinski', pieces: ['B05', 'C07'],
      desc: 'Une presse, mille tiroirs, des étagères à moitié montées. Dans la tasse de café, la cuillère a rétréci.' },
    { id: 'dehors', name: 'Dehors, sur la plaine', short: 'Dehors', icon: '✶', x: 890, y: 130, act: 2, sub: 'Cinq minutes d’air', lock: { flag: 'z:module', text: 'On ne gaspille pas une bouteille sans raison. Résolvez d’abord l’énigme « Là où l’air a manqué » (acte II).' }, pieces: [],
      desc: 'Du gris jusqu’au bout du monde, un ciel noir, aucun bruit. Vos pas d’hier sont encore là. Ils y seront toujours.' },
    { id: 'lievre', name: 'Le Lièvre', short: 'Le Lièvre', icon: '⇵', x: 890, y: 566, sub: 'Votre véhicule', pieces: [],
      desc: 'Six roues, une portière qui grince, quarante bouteilles dans la remorque. Le compteur s’est arrêté à 120 kilomètres. Vous aussi, presque.',
      actions: [{ id: 'cassette', label: 'Écouter la radio de mardi soir', name: 'L’enregistreur du Lièvre', kind: 'meet', when: { act: 2 }, sets: ['lievre_radio'], feed: 'a réécouté la radio de mardi soir',
        lines: [L('narr', 'Vous aviez tout enregistré, pour la route. La voix d’Apolline Marelle lit Jules Verne. Puis un froissement de papier. « Tiens, un message du Lièvre : “Encore un chapitre ?” Il est 22 h 47. Bon. Encore un. Mais après, au lit. » On entend quelqu’un rire dans le Lièvre. C’était vous.')] }] }
  ]
};

// ---------- Scènes interactives ----------
export const scenes = [
  { id: 'bureau', act: 1, place: 'bureau', title: 'Le bureau d’Iris Belair', ill: 'to_bureau', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'ardoise', x: 236, y: 186, r: 42, zoom: 1.5, label: 'Une ardoise', text: 'Huit croix à la craie, une par habitant. En dessous, **deux autres, toutes petites**. À côté de la première, une plume dessinée. À côté de la seconde, un point d’interrogation. Puis, au crayon jaune, un cœur.', sets: ['ardoise_deux'] },
      { id: 'chrono', x: 566, y: 430, r: 24, zoom: 3, label: 'Son chronomètre', text: 'L’aiguille est arrêtée sur **0,9 seconde**. Qu’est-ce qui peut bien durer 0,9 seconde, et valoir la peine d’être mesuré ?', sets: ['chrono_09'] },
      { id: 'balance', x: 402, y: 396, r: 36, zoom: 2, label: 'Une balance de précision', text: 'Sur le plateau, une petite plume rousse. Sur la Lune, une plume ne pèse presque rien. **Iris l’a pesée quand même.** Deux fois.', sets: ['balance_plume'] },
      { id: 'manche', x: 762, y: 516, r: 24, zoom: 3, label: 'Au fond du panier de laine', text: 'Une manche tricotée, en laine jaune, finie jusqu’au dernier point. **Elle est longue comme un doigt.**', sets: ['manche_petite'] },
      { id: 'photo', x: 640, y: 176, r: 28, zoom: 3, label: 'Une photo, dans un petit cadre', text: 'Une maison, un tilleul, deux fenêtres à l’étage. L’une est ouverte. Au dos : « Pour quand on aura fini de compter. »', sets: ['photo_maison'] },
      { id: 'calendrier', x: 444, y: 170, r: 28, zoom: 2, label: 'Un calendrier', text: 'Lundi : « Jour 1000. Fête. Mettre les chaussures. » Mardi : « **Thé. Deux tasses.** » Mercredi : rien. Une page toute blanche.', sets: ['calendrier_the'] },
      { id: 'boite', x: 872, y: 372, r: 36, zoom: 1.5, label: 'Une boîte à ouvrage', text: 'Une petite serrure dorée. C’est la seule chose fermée à clé de tout le bureau. **La clé n’est nulle part.** Elle devait la garder sur elle.' }
    ] },
  { id: 'reserve', act: 2, place: 'reserve', dark: true, beam: 15, title: 'La réserve, dans le noir', ill: 'to_reserve', w: 1000, h: 640,
    hot: [
      { id: 'poule', x: 690, y: 356, r: 34, label: 'Deux yeux ronds', text: '**Une poule.** Elle porte une écharpe jaune, tricotée à sa taille. Elle vous regarde, ferme un œil, puis l’autre. Manifestement, c’est vous qui dérangez.', sets: ['poule_vue'] },
      { id: 'nid', x: 800, y: 486, r: 28, label: 'Un nid, dans un vieux casque', text: 'Deux œufs, une balle de ping-pong, un bouton blanc. Et **un mouchoir blanc, avec une petite tache rouge**. Elle ramasse tout ce qui est blanc, et elle le couve. Placé sous scellé « mouchoir ».', item: 'mouchoir' },
      { id: 'porte', x: 128, y: 420, r: 28, label: 'La porte du couloir technique', text: 'Elle ferme mal. En bas, il reste un trou grand comme la main. Une personne ne passe pas. **Une poule, si.** Par terre, trois plumes montrent le chemin.', sets: ['reserve_porte'] },
      { id: 'tabouret', x: 520, y: 470, r: 26, label: 'Un tabouret, une pelote jaune', text: 'Quelqu’un venait s’asseoir ici, dans le noir, pour tricoter. **Iris savait.** Elle n’a jamais rien dit. Elle a juste fait une écharpe de plus.', sets: ['reserve_iris'] },
      { id: 'ecuelle', x: 622, y: 556, r: 22, label: 'Une écuelle', text: 'Un nom, peint à la main : **GAGARINE**. Et en dessous, plus petit : « première poule de l’espace ».', sets: ['reserve_ecuelle'] },
      { id: 'sacs', x: 300, y: 500, r: 34, label: 'Des sacs de pommes de terre', text: 'De vraies pommes de terre. Gustave Pommier n’a pas menti sur tout.' }
    ] },
  { id: 'dehors', act: 2, place: 'dehors', title: 'Sortie sur la Lune — la plaine', ill: 'to_dehors', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Votre bouteille contient cinq minutes d’air. Pas une de plus. Regardez vite, et respirez lentement.', closed: 'Plus d’air : on rentre. Les traces, elles, vous attendront. Ici, il n’y a pas de vent pour les effacer.',
    hot: [
      { id: 'antenne', x: 690, y: 214, r: 40, zoom: 1.5, label: 'La grande antenne', text: 'Une grande assiette blanche, tournée vers la Terre. Pas une bosse, pas une rayure. **Rien ne l’a touchée.**', sets: ['antenne_intacte'] },
      { id: 'cable', x: 612, y: 452, r: 22, zoom: 4, label: 'Au pied de l’antenne', text: 'Un gros câble est couché dans la poussière, à côté de sa prise. Sur la prise, un bouchon, vissé bien droit. Rien n’est cassé, rien n’est brûlé. **On l’a débranché à la main.** Pour le remettre, il vous faudrait les outils de Wanda.', sets: ['antenne_debranchee'] },
      { id: 'balise', x: 884, y: 372, r: 26, zoom: 3, label: 'Une balise éteinte', text: 'Elle sert à guider ceux qui se posent. Le petit boîtier est ouvert : **il manque le fusible**. Pourquoi éteindre une balise, si personne ne doit arriver avant dix jours ?', sets: ['balise_fusible'] },
      { id: 'reservoir', x: 184, y: 330, r: 28, zoom: 3, label: 'Le réservoir n° 2', text: 'Un trou tout rond, gros comme un grain de riz. Personne n’était venu voir : personne n’osait. Vous découpez la plaque, à dix centimètres du joint. Placée sous scellé « plaque ».', item: 'plaque' },
      { id: 'pas', x: 446, y: 520, r: 30, zoom: 2, label: 'Des traces de pas', text: '**Une seule personne**, à l’aller et au retour, avec des bottes de taille 44. Ici, il n’y a ni pluie ni vent. Elles seront encore là dans un million d’années.', sets: ['dehors_pas'] },
      { id: 'caillou', x: 306, y: 566, r: 22, zoom: 3, label: 'Un caillou, avec une étiquette', text: '« **Josette.** Ne pas déplacer. Elle est bien là. K. M. »' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'ampoule', act: 1, name: 'Lampe du sas', desc: 'L’ampoule du plafond, dévissée d’un tour. Prélevée dans le sas.', sample: 'sas' },
  { id: 'cire', act: 1, name: 'Cire, prise sous ses ongles', desc: 'Un petit morceau jaune et souple, prélevé pendant l’examen vidéo.' },
  { id: 'cle', act: 1, name: 'Clé de la boîte à ouvrage', desc: 'Une petite clé dorée, trouvée dans la poche de son gilet, entre deux pelotes.' },
  { id: 'mouchoir', act: 2, name: 'Mouchoir du nid', desc: 'Un mouchoir blanc, bien repassé, avec une petite tache rouge. Trouvé dans la réserve, sous une poule.' },
  { id: 'plaque', act: 2, name: 'Plaque du réservoir n° 2', desc: 'Un carré de métal, avec un trou rond au milieu. Découpé dehors, à dix centimètres du joint.' }
];
export const lab = [
  { item: 'ampoule', act: 1, delay: 6, title: 'Lampe du sas', sets: ['ampoule_essuyee'], result: 'Elle marche parfaitement. Et elle est propre, trop propre : **on l’a essuyée**. On devrait y trouver au moins les doigts de la personne qui l’a installée.' },
  { item: 'cire', act: 1, delay: 9, title: 'Cire', sets: ['cire_abeille'], result: '**Cire d’abeille**, pétrie à la main, avec quelques grains de pollen de tomate. Elle est encore souple : elle date de mardi soir.' },
  { item: 'mouchoir', act: 2, delay: 8, title: 'Mouchoir', sets: ['mouchoir_dard'], result: 'Une goutte de sang, toute petite. Et, planté dans le tissu, **un dard d’abeille**. Quelqu’un s’est fait piquer mardi soir, a retiré le dard, et s’est essuyé la main. Pour savoir qui, il faut un test ADN.' },
  { item: 'plaque', act: 2, delay: 7, title: 'Plaque du réservoir', sets: ['plaque_poussiere'], result: 'Trou de 3 millimètres, percé **de dehors vers dedans**, à vingt kilomètres par seconde. C’est une poussière de l’espace. Le joint, lui, est parfait. Personne n’y est pour rien.' }
];

// ---------- Examen du corps par vidéo (la légiste guide, l'équipe choisit) ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Iris Belair', docName: 'Dr Selma Khoury, médecin de la base', from: 'l’infirmerie ; elle examine, et vous tenez la caméra', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3, ill: 'to_body', w: 1000, h: 640,
    intro: [L('selma', 'Tenez la caméra, et ne l’éteignez pas. Je suis suspecte : je veux qu’on voie mes mains. Iris a pesé mon air tous les matins, pendant mille jours. Aujourd’hui, c’est moi qui m’occupe d’elle. J’ai le temps pour quatre examens. Choisissez.')],
    zones: [
      { id: 'joue', x: 214, y: 312, label: 'La joue gauche', key: true, sets: ['joue_losanges'], lines: [L('selma', 'De petits losanges, imprimés dans la peau. Elle est tombée sur un sol grillagé. … Le sol du sas est lisse. Je n’avais pas vu. Hier, je n’ai regardé que ses yeux.')] },
      { id: 'oreilles', x: 184, y: 280, label: 'Les oreilles', key: true, sets: ['oreilles_minute'], lines: [L('selma', 'Ses tympans ont souffert, tous les deux, d’un seul coup. Autour d’elle, l’air est parti très vite. Avec un brin de laine dans un joint, il serait parti tout doucement, en sifflant.')] },
      { id: 'mains', x: 490, y: 408, label: 'Les mains', key: true, item: 'cire', lines: [L('selma', 'Sous les ongles, de la cire jaune, encore molle. Elle a pétri quelque chose, très vite, avec ses doigts. Gardez-en un morceau. … Elle avait de belles mains. Pardon. Continuons.')] },
      { id: 'poche', x: 556, y: 330, label: 'La poche de son gilet', key: true, item: 'cle', lines: [L('selma', 'Une pelote, une aiguille, un bonbon au miel. Et une petite clé dorée. Elle disait pourtant qu’une porte fermée, c’est de l’air qui s’ennuie.')] },
      { id: 'manches', x: 390, y: 240, label: 'Les manches', sets: ['manches_pollen'], lines: [L('selma', 'De la poussière jaune, jusqu’aux coudes. C’est du pollen. … Il n’y a pas trente-six endroits où en trouver, ici.')] },
      { id: 'pieds', x: 880, y: 340, label: 'Les pieds', sets: ['une_pantoufle'], lines: [L('selma', 'Une pantoufle au pied gauche, enfoncée dans la botte. Au pied droit, rien : une chaussette. Elle a toujours froid aux pieds. Elle ne serait jamais sortie comme ça. Il en manque une.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
export const contacts = [
  { id: 'clairvoix', num: '38 44', name: 'Centre Clairvoix, la Terre',
    scripts: [
      { when: { act: 3 }, sets: ['remi_joint'], lines: [L('remi', '[Deux secondes et six dixièmes.] Oui ! Je suis là ! Pardon, moi, je réponds tout de suite, mais la lumière prend son temps. Ne raccrochez pas. D’accord ? Personne ne raccroche. … Bon. Moi non plus.')] },
      { when: { act: 2 }, lines: [L('celeste', 'Clairvoix, c’est Céleste. Vous avez trouvé l’heure ? Ne me la dites pas maintenant. Je vous rappelle, je préfère être assise.')] },
      { lines: [L('sys', 'On décroche avant la fin de la première sonnerie.'), L('celeste', 'Clairvoix, c’est Céleste. Non, je ne vous attendais pas. Enfin, si. Commencez par son scaphandre. Le commandant a tout expliqué très vite, et Iris disait toujours : « Quand on va vite, on oublie de compter. »')] }
    ] },
  { id: 'cigogne', act: 3, num: '38 45', name: 'La Cigogne, vaisseau de retour',
    scripts: [{ sets: ['cigogne_jointe'], lines: [L('solveig', 'Ici la Cigogne ! Vous répondez ! Attendez, je pleure, et sans gravité, ça reste dans les yeux. … Je passe au-dessus de vous toutes les deux heures, phares allumés. Il me faut la balise. Dernier passage à 19 h 05. Après, je n’ai plus de quoi vous ramener. Combien êtes-vous ? Une poule ? … Oui. Il y a de la place pour une poule.')] }] },
  { id: 'ulysse', num: '20 02', name: 'Ulysse Santerre, poste de commande', scripts: [{ lines: [L('ulysse', 'Poste de commande. Parlez doucement, tout le monde est fatigué.')] }] },
  { id: 'apolline', num: '20 03', name: 'Apolline Marelle, cabine radio', scripts: [{ lines: [L('apolline', 'Radio-Tortue. Ce soir, je devais lire le chapitre où ils arrivent. Je ne sais pas si je vais le lire.')] }] },
  { id: 'selma', num: '20 04', name: 'Dr Selma Khoury, infirmerie',
    scripts: [{ lines: [L('selma', 'Infirmerie. Mettez vos trouvailles sous scellé, écran « Scellés et labo » : l’automate les analyse et vous prévient. Pour l’ADN, il ne reste qu’une seule cartouche. Le Scientifique décide. Pour le reste : secret médical.')] }] },
  { id: 'milan', num: '20 05', name: 'Milan Novak, vestiaire du sas',
    scripts: [
      { when: { flag: 'milan_libre' }, sets: ['milan_souffle'], lines: [L('milan', 'Vestiaire du sas. … Je me suis rappelé quelque chose. Vers 22 h 57, j’ai entendu frotter, derrière la porte du sas. Tout doucement, pendant longtemps. Comme quand on habille un enfant qui dort. J’ai cru que c’étaient les tuyaux. J’ai failli ouvrir. J’y pense tout le temps, à cette porte.')] },
      { lines: [L('sys', 'Ça sonne au vestiaire. On a demandé à Milan Novak de ne plus toucher à rien. Même pas au téléphone. Il faudrait que quelqu’un prenne sa défense.')] }
    ] },
  { id: 'wanda', num: '20 06', name: 'Wanda Zielinski, atelier', scripts: [{ lines: [L('wanda', 'Atelier. Si ça fuit, mettez le doigt dessus, j’arrive. Si ça ne fuit pas, pourquoi vous appelez ?')] }] },
  { id: 'gustave', num: '20 07', name: 'Gustave Pommier, serre', scripts: [{ lines: [L('gustave', 'La serre, bonjour. Parlez plus fort, j’ai l’oreille collée à la ruche. … Elles vont bien. Une abeille, ça ne pique que quand on la serre. Même morte, d’ailleurs. Faites attention.')], sets: ['gustave_abeille'] }] },
  { id: 'kofi', num: '20 01', name: 'Carré', scripts: [{ lines: [L('kofi', 'Le carré, Kofi à l’appareil. Tout le monde parle tout bas, alors je parle tout bas. On dirait qu’on a peur de réveiller quelqu’un.')] }] },
  { id: 'couloir', num: '20 08', name: 'Couloir technique', scripts: [{ lines: [L('sys', 'Ça sonne longtemps, dans un endroit étroit et froid. Il n’y a personne pour répondre. Mais il y a bien un téléphone.')] }] },
  { id: 'iris', num: '20 10', name: 'Iris Belair, répondeur', scripts: [{ lines: [L('iris', 'Vous êtes chez Iris. Je pèse quelque chose. Laissez-moi un message. Et respirez, je compte.'), L('sys', 'Après le signal, il y a déjà onze messages. Personne n’a rien dit. On entend seulement respirer.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const CE = { from: 'celeste', fromName: 'Céleste (centre Clairvoix)', num: '38 44' };
const RE = { from: 'remi', fromName: 'Rémi Ansart (centre Clairvoix)', num: '38 44' };
const WA = { from: 'wanda', fromName: 'Wanda Zielinski', num: '20 06' };
const GU = { from: 'gustave', fromName: 'Gustave Pommier', num: '20 07' };
const APPEL = L('celeste', 'À midi, ils ont voté pour laisser Milan derrière la porte. Il dit que l’ordre venait de moi. Je… ne peux pas vous répondre là-dessus. Cherchez. Écoutez bien tout le monde. Et faites vite, s’il vous plaît.');
export const msgs = [
  { id: 'celeste_call', act: 1, trig: { after: 3 }, kind: 'call', ...CE,
    variants: [
      { if: 'ep12:solved', lines: [L('celeste', 'Bonjour, le Lièvre. C’est Céleste. J’ai lu votre dossier : un train de nuit, de la neige, et des traces qui mentaient. Ici, il n’y a pas de neige. Mais on ment très bien quand même.'), APPEL] },
      { lines: [L('celeste', 'Bonjour, le Lièvre. C’est Céleste, du centre Clairvoix. Mardi soir, vous étiez à soixante kilomètres. Vous êtes les seuls, là-haut, qui n’ayez rien à cacher.'), APPEL] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'selma', fromName: 'Dr Selma Khoury (appel vidéo)', num: '20 04',
    text: 'Le Dr Khoury vous appelle en vidéo : entrez à l’infirmerie, et tenez la caméra pendant qu’elle examine Iris Belair. Vous choisissez quatre examens.' },
  { id: 'bureau_sms', act: 1, trig: { after: 9 }, kind: 'sms', ...GU,
    text: 'Le bureau d’Iris est dans le carré, derrière le rideau (écran « Carte », puis « Examiner »). Elle regardait tout de très près. Faites pareil. Et si vous passez devant la réserve, toussez avant. C’est pour les pommes de terre.' },
  { id: 'wanda_sms', act: 1, trig: { after: 14 }, kind: 'sms', ...WA,
    text: 'C’est Wanda. Je coupe les planches pour le refuge. Le commandant m’a dit combien il en fallait. J’en ai coupé une de plus. Elle est à la taille de Milan. On ne m’a rien demandé, je n’ai rien dit.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...GU,
    text: 'La caméra de mes tomates tournait, mardi soir. Elle prend une image toutes les dix minutes, pour qu’elles se voient grandir. Celle de 22 h 50 est dans vos téléphones : écran « Réalité augmentée ». Moi, je ne l’ai pas regardée. Je n’ai pas pu.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...CE,
    text: 'Céleste vous appelle : elle veut savoir où vous en êtes, tout de suite. Décrochez.' },
  { id: 'iris_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'iris', fromName: 'Iris Belair (message de mardi, 22 h 20)', num: '20 10',
    lines: [L('iris', 'Le Lièvre ? C’est Iris. Ne décrochez pas, vous dormez peut-être. Je voulais juste vous dire que je vous ai comptés. Vous n’êtes pas là, mais je vous compte quand même. … Je vais boire un thé avec quelqu’un. Si ça se passe bien, demain, il y aura une grande nouvelle. Rentrez doucement.')] },
  { id: 'gustave_sms', act: 2, trig: { item: 'mouchoir' }, kind: 'sms', ...GU,
    text: 'Vous l’avez vue. Elle vous a vus aussi. Elle me demande si vous êtes gentils. J’ai répondu que oui. Ne me faites pas mentir.' },
  { id: 'wanda_call', act: 2, trig: { flag: 'antenne_debranchee' }, kind: 'call', ...WA,
    lines: [L('wanda', 'Débranché ? Vous avez bien dit débranché, et pas cassé ? … Mais alors, la Terre ne nous entend plus. Alors, depuis samedi, on parle à qui ? … Ne touchez à rien. Je prends ma clé de treize, et j’arrive.')] },
  { id: 'milan_sms', act: 2, trig: { flag: 'milan_libre' }, kind: 'sms', from: 'milan', fromName: 'Milan Novak', num: '20 05',
    text: 'C’est Milan. On m’a rendu mon téléphone : le 20 05. Céleste a appelé le commandant. Elle a dit que je n’avais tué personne. Elle l’a répété deux fois. Elle avait une drôle de voix. Si vous avez une question, je suis à la porte.' },
  { id: 'remi_call', act: 3, trig: { after: 1 }, kind: 'call', ...RE,
    lines: [L('remi', 'La Tortue ? Vous êtes tous là ? … [Deux secondes et six dixièmes.] Iris ? Oh non. Pas Iris. Elle me demandait tous les soirs si j’avais bien dîné.'), L('remi', 'Céleste ? Quelle Céleste ? Nous n’avons pas de Céleste. Depuis samedi, il n’y a que moi, ici, avec un thermos. Et la Cigogne est au-dessus de vous ! Elle vous fait des appels de phares depuis hier soir. Composez le 38 45. Dernier passage à 19 h 05. Elle peut ramener tout le monde.')] },
  { id: 'crack_call', act: 3, trig: { after: 4 }, kind: 'video', crack: 'ulysse', from: 'ulysse', fromName: 'Poste de commande (vidéo)', num: '20 02',
    text: 'Ulysse Santerre accepte de répéter sa version devant une caméra. Il a mis une cravate. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'ulysse_voice', act: 3, trig: { after: 8 }, kind: 'voice', from: 'ulysse', fromName: 'Ulysse Santerre (message vocal)', num: '20 02',
    lines: [L('ulysse', 'C’est Ulysse. La petite plante du poste de commande. Il faut l’arroser le jeudi. Un demi-verre, pas plus. Au cas où, jeudi, je serais… occupé. Voilà. Un demi-verre.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...WA,
    text: '16 h. Mi-temps. J’ai fini deux étagères sur quatre. Respirez par le nez, ça consomme moins.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...WA,
    text: '17 h 50. Dans dix minutes, on me demande de fermer la porte du refuge. Il me faut votre accusation complète. Je n’ai jamais eu aussi peu envie de fermer une porte.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...WA,
    text: '18 h. J’ai fermé. Mais une porte, ça se rouvre : portez quand même votre accusation (pénalité de 15 points). Moi, je garde la main sur la poignée.' }
];

// ---------- Journal (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'RADIO-TORTUE', anchor: 'Apolline Marelle', title: 'Édition de 15 h : drame dans le sas', ill: 'df_tv', params: { head: 'DRAME DANS LE SAS', sub: 'La Tortue pleure Iris Belair', channel: 'RADIO-TORTUE' },
    ticker: ['Vote au carré : quatre voix contre deux', 'Fermeture du refuge à 18 h', 'Lever du soleil : dimanche soir'],
    lines: [
      L('apolline', 'Ici Radio-Tortue. On m’a donné un texte. Je le lis. Mardi soir, Iris Belair, notre gardienne de l’air, a mis son scaphandre toute seule, et elle est entrée dans le sas sans prévenir personne.'),
      L('apolline', 'Huit personnes respirent 336 grammes par heure. Le filtre est formel : elle a fermé son casque à 23 h 01. À 23 h 10, le sas a été vidé. À 23 h 11, un cri a été entendu.'),
      L('apolline', 'L’opérateur du sas parle d’un ordre… Il parle d’un ordre. C’était le texte. Je n’ai pas envie de mettre de la musique.')
    ],
    claims: [
      { t: 'Iris Belair a mis son scaphandre toute seule.', false: true, why: 'Faux : le loquet se ferme dans le dos, et on ne peut pas l’atteindre (A03, A08).' },
      { t: 'La base respire 336 grammes par heure.', false: true, why: 'Faux : 336, c’est la théorie. Le filtre dit 348 (A12, A14).' },
      { t: 'Le sas a été vidé à 23 h 10.', false: false, why: 'Vrai : c’est écrit dans le journal du sas (A09).' },
      { t: 'Un cri a été entendu dans le sas à 23 h 11.', false: true, why: 'Faux : il n’y avait plus d’air dans le sas (A09), donc plus de son (A08).' },
      { t: 'Le vote a donné quatre voix contre deux.', false: false, why: 'Vrai : le commandant l’a noté (A01).' },
      { t: 'Milan Novak n’a reçu aucun ordre.', false: true, why: 'Faux : le téléphone du vestiaire a tout enregistré (B03).' }
    ] },
  { act: 3, channel: 'CLAIRVOIX TV', anchor: 'Ondine Fauvel', title: 'Édition spéciale : la Tortue a répondu', ill: 'df_tv', params: { head: 'LA TORTUE A RÉPONDU', sub: 'Quatre jours de silence', channel: 'CLAIRVOIX TV' },
    ticker: ['La Cigogne : dernier passage à 19 h 05', 'Clairvoix : grand soleil, 9 degrés', 'Rémi Ansart a enfin accepté un sandwich'],
    lines: [
      L('fauvel', 'Après quatre jours de silence, la base du lac des Songes a répondu à 16 h 45 ! Au centre Clairvoix, on s’embrasse, on pleure, et on se demande pourquoi elle ne répondait plus.'),
      L('fauvel', 'Selon le commandant Santerre, une pierre aurait cassé l’antenne samedi, à midi. La base n’aurait donc jamais reçu l’ordre de rentrer.'),
      L('fauvel', 'Il assure aussi que mardi, à 22 h 41, il photographiait la Terre, et qu’il n’a rien vu passer. La Cigogne, elle, tournait déjà au-dessus de sa tête.')
    ],
    claims: [
      { t: 'La Cigogne tourne au-dessus de la base depuis mardi.', false: false, why: 'Vrai : elle est arrivée mardi, à 19 h 05 (C01, C11).' },
      { t: 'Une pierre a cassé l’antenne.', false: true, why: 'Faux : aucune trace de choc, et le câble a été débranché à la main (C07).' },
      { t: 'La base n’a jamais reçu l’ordre de rentrer.', false: true, why: 'Faux : le message est arrivé samedi à 18 h 02, avant que l’antenne soit débranchée (C01, C07).' },
      { t: 'Le dernier passage de la Cigogne est à 19 h 05.', false: false, why: 'Vrai : le journal de midi le dit (C11).' },
      { t: 'Le commandant photographiait la Terre mardi à 22 h 41.', false: true, why: 'Faux : personne ne respirait dans la coupole (C02), et sa photo montre la Terre de midi (B10, C06).' },
      { t: 'Un ordre de rentrer arrête le compte des mille jours.', false: false, why: 'Vrai : c’est l’article 8 de la convention (C03).' }
    ] }
];

// ---------- Trajets (plan A04) : [a, b, minutes] ----------
const EDGES = [
  ['carre', 'coupole', 2], ['carre', 'commande', 1], ['carre', 'radio', 1], ['carre', 'infirmerie', 1], ['carre', 'cabines', 1], ['carre', 'serre', 2], ['carre', 'vestiaire', 2],
  ['vestiaire', 'atelier', 1], ['vestiaire', 'sas', 1], ['serre', 'couloir', 1], ['couloir', 'sas', 1], ['couloir', 'atelier', 2], ['couloir', 'commande', 3]
];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) {
  const ids = Object.keys(d);
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  for (const [a, b, m, back = m] of EDGES) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}

// ---------- Frise de la nuit ----------
const S = ['22:40', '22:50', '23:00', '23:10'];
const FP = [['coupole', 'Coupole'], ['commande', 'Poste de commande'], ['carre', 'Carré'], ['radio', 'Cabine radio'], ['infirmerie', 'Infirmerie'], ['cabines', 'Cabines'], ['serre', 'Serre'], ['couloir', 'Couloir technique'], ['sas', 'Sas'], ['vestiaire', 'Vestiaire du sas'], ['atelier', 'Atelier']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['iris', 'ulysse'],
  intro: 'Mardi 21 janvier, de 22 h 40 à 23 h 10 : où était **vraiment** chacun ? Croyez les filtres. Eux, ils ne dorment jamais.',
  people: [['iris', 'Iris Belair (la victime)'], ['ulysse', 'Ulysse Santerre'], ['apolline', 'Apolline Marelle'], ['milan', 'Milan Novak'], ['wanda', 'Wanda Zielinski'], ['selma', 'Selma Khoury'], ['gustave', 'Gustave Pommier'], ['kofi', 'Kofi Mensah']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    iris: row(['serre', 'serre', 'sas', 'sas'], {
      '22:40': [pr('serre', 2, 'c’est la serre qui se vide à 22 h 44, et le filtre y compte encore une personne juste avant (B02, B13).', ['z:module'])],
      '22:50': [pr('serre', 2, 'la caméra des tomates la montre, entre deux rangs.', ['ar_iris']), pr('serre', 3, 'l’air ne revient qu’à 22:52 : la porte est encore verrouillée (C12, B08).')],
      '23:00': [pr('sas', 2, 'quelqu’un respire dans le sas pendant sept minutes, juste après la panne de lampe : on est en train de l’habiller (A09, B02).', ['z:module'])],
      '23:10': [pr('sas', 1, 'on l’y trouve à 23 h 20, et la porte du vestiaire n’a pas bougé (A09).')]
    }),
    ulysse: row(['couloir', 'couloir', 'sas', 'commande'], {
      '22:40': [pr('couloir', 2, 'quelqu’un respire derrière la vitre (B02), et le test ADN dit qui a touché Iris juste après.', ['adn_ulysse']), pr('couloir', 3, 'il n’y a que deux clés rouges (A06), et Wanda est à sa presse (C13).')],
      '22:50': [pr('couloir', 2, 'une silhouette derrière la vitre, sur la caméra des tomates, et son sang sur le mouchoir.', ['adn_ulysse']), pr('couloir', 3, 'deux clés rouges (A06), et Wanda est à sa presse (C13) : il ne reste que lui.')],
      '23:00': [pr('sas', 2, 'l’abeille du col d’Iris l’a piqué pendant qu’il l’habillait (B02, B04).', ['adn_ulysse']), pr('sas', 3, 'il faut la clé de la porte de service (A06), et Wanda est à sa presse (C13).')],
      '23:10': [pr('commande', 3, 'le filtre du poste de commande se remet à compter après 23 h 04 (C02).')]
    }, { '22:40': cl('coupole', 'son audition'), '22:50': cl('coupole', 'son audition'), '23:00': cl('coupole', 'son audition'), '23:10': cl('commande', 'son audition') }),
    apolline: row(['radio', 'radio', 'radio', 'radio'], {
      '22:40': [pr('radio', 2, 'elle lit en direct depuis 22 h 35 (B07).')],
      '22:50': [pr('radio', 2, 'elle vient de répondre à votre message, en direct, à 22 h 47 (B07).')],
      '23:00': [pr('radio', 3, 'le filtre de la cabine radio ne s’arrête pas (C02).')],
      '23:10': [pr('radio', 3, 'le filtre de la cabine radio ne s’arrête pas (C02).')]
    }, all(() => cl('radio', 'son audition', 2))),
    milan: row(['vestiaire', 'vestiaire', 'vestiaire', 'vestiaire'], all((s) => [pr('vestiaire', 1, `son empreinte est notée à ${s}:00 (A09).`)]), all(() => cl('vestiaire', 'son audition'))),
    wanda: row(['atelier', 'atelier', 'atelier', 'atelier'], {
      '22:40': [pr('atelier', 3, 'sa presse note ses deux mains toutes les 30 secondes (C13).')], '22:50': [pr('atelier', 3, 'sa presse note ses deux mains toutes les 30 secondes (C13).')],
      '23:00': [pr('atelier', 3, 'sa presse note ses deux mains toutes les 30 secondes (C13).')], '23:10': [pr('atelier', 3, 'le filtre de l’atelier compte toujours une personne (C02).')]
    }, all(() => cl('atelier', 'son audition'))),
    selma: row(['infirmerie', 'infirmerie', 'infirmerie', 'infirmerie'], all(() => [pr('infirmerie', 2, 'elle joue aux dames de 22 h 25 à 23 h 14 (B04).')]), all(() => cl('infirmerie', 'son audition'))),
    gustave: row(['infirmerie', 'infirmerie', 'infirmerie', 'infirmerie'], all(() => [pr('infirmerie', 2, 'le patient n° 3 a de la terre sous les ongles, et il joue aux dames (B04).')]), all(() => cl('cabines', 'son audition'))),
    kofi: row(['carre', 'carre', 'carre', 'carre'], {
      '22:40': [pr('carre', 3, 'il se filme sans coupure depuis 22:36 (C12).')], '22:50': [pr('carre', 3, 'il se filme sans coupure depuis 22:36 (C12).')],
      '23:00': [pr('carre', 3, 'il se filme encore, jusqu’à 23:06 (C12).')], '23:10': [pr('carre', 3, 'le filtre du carré compte toujours une personne (C02).')]
    }, all(() => cl('cabines', 'son audition')))
  }
};

// ---------- Confrontations ----------
export const confront = [
  { id: 'dames', act: 2, a: 'gustave', b: 'selma', title: 'Gustave Pommier face à Selma Khoury : la partie de dames',
    intro: 'Le jardinier et le docteur, assis côte à côte. Il regarde le plafond. Elle regarde ses chaussures. On dirait deux élèves devant le bureau du directeur. L’un dit qu’il dormait, l’autre qu’elle était seule. Ils mentent ensemble, et ils mentent très mal.',
    outro: 'Ils sortent l’un derrière l’autre. Dans le couloir, on entend : « Demain, même heure ? » Puis, plus bas : « Demain, vous dormirez. »',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Mardi soir, je dormais. Dans ma cabine. Profondément.', b: 'Et moi, j’étais seule à l’infirmerie. Profondément aussi.',
        opts: [
          { t: 'Docteur, votre registre note un patient n° 3, de 22 h 25 à 23 h 14 (B04).', ok: true, sets: ['dames_registre'], reply: [L('selma', 'Secret médical.'), L('gustave', 'C’est moi, le trois ? Je croyais que j’étais le un.', true)] },
          { t: 'Docteur, jurez-vous que vous étiez seule ?', reply: [L('selma', 'Je ne jure jamais. C’est mauvais pour la tension.')] },
          { t: 'Monsieur Pommier, de quoi avez-vous rêvé ?', reply: [L('gustave', 'De pommes de terre.')] }
        ] },
      { a: 'Un patient, ça peut être n’importe qui.', b: 'Absolument. N’importe qui.',
        opts: [
          { t: 'Montrez vos mains, tous les deux.', reply: [L('sys', 'Quatre mains disparaissent derrière deux dos.')] },
          { t: 'Il avait de la terre sous les ongles (B04). Sur la Lune, il n’y a de la terre que dans la serre.', ok: true, sets: ['dames_terre'], reply: [L('gustave', 'De la terre… J’aurais dû me laver les mains.'), L('selma', 'Je vous le répète tous les soirs, Gustave. … Oh.', true)] },
          { t: 'Alors, c’était peut-être Kofi Mensah ?', reply: [L('selma', 'Kofi ? Non. Lui, c’est de la poussière de Lune.')] }
        ] },
      { a: 'Bon. On jouait aux dames. Depuis avril, je ne dors plus. Et j’ai gagné.', b: 'Il a triché.',
        opts: [
          { t: 'Qui a gagné, finalement ?', reply: [L('gustave', 'Moi !'), L('selma', 'Lui. [Elle vous fait un clin d’œil.]')] },
          { t: 'À 22 h 44, étiez-vous tous les deux devant le damier ?', ok: true, requires: ['z:heure'], sets: ['dames_ok'], reply: [L('selma', 'Tous les deux. Il venait de me prendre trois pions. Dont un à lui.'), L('gustave', 'Vous l’aviez vu ? … Depuis quand me laissez-vous gagner ? — Depuis avril, dit-elle.', true)] },
          { t: 'Pourquoi nous l’avoir caché ?', reply: [L('selma', 'Un homme qui ne dort plus, on lui retire ses clés. Il n’aurait plus revu ses abeilles.')] }
        ] }
    ] },
  { id: 'voix', act: 3, a: 'milan', b: 'apolline', title: 'Milan Novak face à Apolline Marelle : la voix de la Terre',
    intro: 'Ils ne se sont pas parlé depuis l’automne. Il a mis une chemise propre. Elle a gardé son grand pull. Sur la table, entre eux, quelqu’un a posé une marguerite. Lui jure que la Terre l’a appelé. Elle jure que non. Ils ont raison tous les deux.',
    outro: 'Vous les laissez seuls. Derrière la porte, il y a un long silence. Bien plus long que deux secondes et six dixièmes. Puis quelqu’un tousse, et quelqu’un rit.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'La Terre m’a appelé, mardi, à 23 h 06. Je n’ai rien inventé.', b: 'Personne n’a appelé. C’est écrit dans le journal radio.',
        opts: [
          { t: 'Milan, avez-vous pu rêver ?', reply: [L('milan', 'Je voudrais bien. Dans mes rêves, je regarde dans le sas.')] },
          { t: 'Apolline, l’appel de 23 h 06 est parti de votre cabine (C13).', ok: true, requires: ['z:huit'], sets: ['apolline_voix'], reply: [L('apolline', '… Oui.'), L('milan', 'De la radio ? Mais c’était Céleste. Je connais sa voix.', true)] },
          { t: 'L’un de vous deux ment.', reply: [L('apolline', 'Ce n’est pas lui.')] }
        ] },
      { a: 'À la fin, elle a dit : « Bonne nuit, Milan. » Plus personne ne me le dit.', b: '[Elle regarde la marguerite.]',
        opts: [
          { t: 'Apolline, souhaitez-lui bonne nuit.', ok: true, sets: ['voix_reconnue'], reply: [L('apolline', 'Bonne nuit, Milan.'), L('milan', '[Il ferme les yeux.] … C’était toi. Tous les soirs, c’était toi.', true)] },
          { t: 'Milan, pourquoi avoir obéi si vite ?', reply: [L('milan', 'Parce que c’était une voix gentille.')] },
          { t: 'Apolline, qui est Céleste ?', reply: [L('apolline', 'Quelqu’un de plus courageux que moi.')] }
        ] },
      { a: 'Alors on l’a tuée à deux. Toi avec ta voix, moi avec mon doigt.', b: 'Toi, tu as obéi. C’est moi. Moi toute seule.',
        opts: [
          { t: 'Ce sera à un tribunal d’en décider.', reply: [L('milan', 'Je sais. J’ai préparé un sac.')] },
          { t: 'Vous êtes tous les deux coupables.', reply: [L('apolline', 'Merci. Au moins, vous, vous le dites.')] },
          { t: 'Ni l’un, ni l’autre. Quand le sas s’est vidé, elle ne respirait plus depuis vingt-six minutes.', ok: true, requires: ['z:heure'], sets: ['voix_libre'], reply: [L('apolline', 'On me l’a dit cet après-midi. Mais j’étais Céleste, à ce moment-là. Je n’avais pas le droit de pleurer.'), L('milan', 'Moi, j’ai le droit. [Et il le fait.]', true)] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Philibert Lanoue, avocat de la défense', bonus: 3,
  intro: 'Le tribunal siège sur la Terre, dans la cantine du centre Clairvoix, et il vous parle avec deux secondes et six dixièmes de retard. Me Philibert Lanoue s’est levé avant tout le monde, et il attend, très droit, que l’image arrive. Quatre objections : répondez avec les bonnes pièces.',
  outro: 'La juge se tait. Vous attendez. Deux secondes et six dixièmes. « Les preuves concordent », dit-elle enfin. Me Philibert Lanoue ferme son dossier. « Je n’ai rien à ajouter », dit-il. Puis, deux secondes et six dixièmes plus tard : « Bravo. »',
  rounds: [
    { objection: '« Mon client était dans la coupole. Il a une photo. Une photo ! »',
      opts: [
        { t: 'Une photo, ça ne prouve rien.', reply: [L('avocat', 'C’est ce qu’on dit toujours de celles des autres.')] },
        { t: 'Elle montre l’Afrique : c’est la Terre de midi (B10, C06). Et, mardi soir, personne ne respirait dans la coupole (C02).', ok: true, reply: [L('avocat', 'La Terre tourne ? … Oui. Bien sûr. Je le savais. Passons.')] },
        { t: 'Il avait l’air nerveux.', reply: [L('avocat', 'Il commande une base sans air. Moi aussi, j’aurais l’air nerveux.')] }
      ] },
    { objection: '« Il existe deux clés rouges. Pourquoi pas celle de Mme Zielinski ? »',
      opts: [
        { t: 'De 22:31 à 23:05, elle a les deux mains sur sa presse, toutes les 30 secondes (C13), et le filtre de l’atelier la compte sans arrêt (C02).', ok: true, reply: [L('avocat', 'Soixante-huit pièces ? Pour quoi faire ? … Des étagères. Bien. Je retire les étagères.')] },
        { t: 'Elle a pleuré.', reply: [L('avocat', 'Mon client aussi. Pour des oignons.')] },
        { t: 'Elle fait un trop bon café.', reply: [L('avocat', 'On m’a dit exactement le contraire.')] }
      ] },
    { objection: '« Qui a vidé le sas ? Milan Novak. C’est écrit. Dix fois. »',
      opts: [
        { t: 'Il a seulement obéi.', reply: [L('avocat', 'À qui ? À une dame qui n’existe pas !')] },
        { t: 'Il ne savait pas qu’elle était dedans.', reply: [L('avocat', 'Il ne savait pas. Il ne savait pas. Ce n’est pas un argument, c’est une chanson.')] },
        { t: 'Iris Belair ne respirait plus depuis vingt-six minutes (A12), et la cartouche de son scaphandre était neuve (A03).', ok: true, reply: [L('avocat', 'Vingt-six minutes… [Deux secondes et six dixièmes.] Alors ce garçon n’a vidé qu’un sas. Je retire.')] }
      ] },
    { objection: '« Mon client n’a menti que pour protéger ces gens de la peur ! »',
      opts: [
        { t: 'Il leur a caché le vaisseau qui venait les chercher (C01), et gardé le fusible de la balise dans sa boîte à boutons (C05).', ok: true, reply: [L('avocat', '[Il cherche une phrase. On attend. Elle n’arrive pas.]')] },
        { t: 'La peur, c’est mauvais pour l’air.', reply: [L('avocat', 'Ah ! Vous voyez ! Vous êtes d’accord avec lui.')] },
        { t: 'Ils avaient peur quand même.', reply: [L('avocat', 'Moins. Un peu moins. Notez : un peu moins.')] }
      ] }
  ]
};

// ---------- Film : la nuit rejouée ----------
const F = (t, k, tags, narr) => ({ t, ill: 'to_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête de l’équipage du Lièvre. Avec l’aide de tous les habitants de la Tortue, même la plus petite.', witnesses: [],
  frames: [
    F('Samedi 18 janvier, 11 h 30', 'fuite', ['hint:poule'], 'Une poussière de l’espace, grosse comme un grain de riz, traverse le réservoir n° 2. Trois semaines d’oxygène s’en vont en une jolie fumée blanche. Ce n’est la faute de personne. Personne n’ose y croire.'),
    F('Samedi 18 janvier, 18 h 02', 'message', ['acc:pourquoi', 'hint:laine'], '« On vous ramène tous à la maison. » Dans la cabine radio, un seul homme écoute. Il fait repasser le message. Il cherche ce que veut dire le dernier mot.'),
    F('Samedi 18 janvier, 18 h 20', 'antenne', ['acc:pourquoi', 'hint:voix'], 'Ulysse Santerre débranche la Terre. Il revisse le bouchon bien droit. Encore deux jours, et la base sera un village. Encore deux jours, et personne ne pourra plus lui demander de rentrer.'),
    F('Samedi 18 janvier, 20 h', 'celeste', ['acc:complice', 'hint:huit', 'hint:voix'], '« Bonsoir la Tortue, ici Clairvoix. C’est Céleste. » Au carré, tout le monde respire mieux. Derrière une porte très épaisse, Apolline Marelle a fermé les yeux, et elle invente la pluie.'),
    F('Mardi 21 janvier, 22 h 30', 'the', ['acc:ou', 'frise:iris:22:40'], 'Iris Belair a posé une thermos, deux tasses, et une lettre sous la deuxième. Elle s’assoit près de la ruche. Elle regarde la porte par où arrivent les gens.'),
    F('Mardi 21 janvier, 22 h 34', 'vitre', ['acc:qui', 'hint:photo', 'frise:ulysse:22:40'], 'Il n’est pas venu par là. Il est derrière la vitre, dans le noir, la main sur la clé rouge. Il a froid. De l’autre côté, il fait vingt-quatre degrés, et on l’attend. Il compte sept grammes.'),
    F('Mardi 21 janvier, 22 h 43', 'minute', ['acc:quand', 'acc:comment', 'hint:heure', 'hint:abeilles', 'hint:module'], 'La clé tourne. La porte se verrouille, et la maison soupire. Il reste une minute. Iris Belair prend un morceau de cire, elle ferme la ruche, et elle garde la main dessus. À 22 h 44, il n’y a plus de bruit.'),
    F('Mardi 21 janvier, 22 h 54', 'porter', ['acc:mise', 'hint:onze', 'frise:iris:22:50', 'frise:ulysse:22:50'], 'L’air est revenu. Il entre. Sur la Lune, elle ne pèse presque rien. Une abeille est restée dans son col. Même morte, elle pique. Il dira que c’était une écharde.'),
    F('Mardi 21 janvier, 22 h 57', 'sas', ['acc:mise', 'hint:verrou', 'frise:iris:23:00', 'frise:ulysse:23:00'], 'Dans le noir du sas, il lui met son scaphandre. Il fait ça bien. Il ferme le loquet, dans le dos, comme on le fait pour quelqu’un qui va sortir. Il ne lui dit pas au revoir.'),
    F('Mardi 21 janvier, 23 h 05', 'appel', ['acc:complice', 'acc:mise', 'hint:huit'], '« Le sas est vide. Fais récupérer son air. » Une minute plus tard, une voix très gentille répète la phrase. « Bonne nuit, Milan. » L’ordre de la Terre a fait vingt mètres.'),
    F('Mardi 21 janvier, 23 h 11', 'silence', ['hint:cri', 'frise:iris:23:10', 'frise:ulysse:23:10'], 'À 23 h 11, dans le sas, il n’y a plus d’air, et il n’y a pas de cri. Il n’y a rien. C’est le bruit le plus vrai de toute la nuit, et personne ne l’a raconté.'),
    F('Mercredi 22 janvier, 19 h 05', 'cigogne', ['chrono'], 'La balise est allumée. Au-dessus du lac des Songes, une étoile clignote une dernière fois. Puis elle arrête, parce qu’elle a vu quelqu’un. Et elle descend.')
  ]
};

// ==================== CONTENU CONNECTÉ ====================
// 1. Test ADN express : une seule cartouche pour toute la partie.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le mouchoir du nid', item: 'mouchoir', delay: 12, cost: 10, power: 'morgue',
    intro: 'L’automate de l’infirmerie n’a plus qu’une seule cartouche. Il peut comparer le sang du mouchoir à **une seule personne** : résultat en 12 minutes. Trois habitants se sont fait soigner la main, cette nuit-là.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez la réserve à la lampe.',
    candidates: [
      { id: 'ulysse', name: 'Ulysse Santerre', sub: 'Commandant (main droite, « une écharde »)', match: true, sets: ['adn_ulysse'], result: '**Correspondance.** C’est le sang d’Ulysse Santerre, avec un dard d’abeille planté au milieu. Ce n’était pas une écharde.' },
      { id: 'kofi', name: 'Kofi Mensah', sub: 'Géologue (main gauche, une coupure)', result: `${no} Kofi Mensah s’est bien coupé sur un caillou. Il s’appelle Bernard. Le caillou.` },
      { id: 'wanda', name: 'Wanda Zielinski', sub: 'Mécanicienne (main droite, une brûlure)', result: `${no} Une brûlure, ça ne saigne pas. Wanda Zielinski, si, mais jamais devant les gens.` },
      { id: 'gustave', name: 'Gustave Pommier', sub: 'Jardinier et apiculteur', result: `${no} Gustave Pommier n’a pas de mouchoir. Il a des manches.` },
      { id: 'milan', name: 'Milan Novak', sub: 'Opérateur du sas', result: no },
      { id: 'iris', name: 'Iris Belair', sub: 'La victime', result: `${no} Iris Belair n’avait pas une seule piqûre.` }
    ] }
];

// 2. Réalité augmentée : la serre telle qu'elle était à 22 h 50, vue par la caméra des tomates.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 500 et 2500, y = 375 et 625.
export const ar = [
  { id: 'serre', act: 2, title: 'Réalité augmentée — la serre, à 22 h 50', w: 3000, h: 1000, vw: 1000, fov: 120, at: 'Caméra des tomates — mardi 21 janvier, 22:50', atShort: 'À 22 h 50',
    intro: 'Vous êtes debout au milieu de la serre. Pointez votre téléphone (ou faites glisser), et passez d’aujourd’hui à mardi, 22 h 50. Les tomates n’ont pas bougé.',
    now: { ill: 'to_ar', params: { t: 'now' } }, then: { ill: 'to_ar', params: { t: 'then' } },
    hot: [
      { id: 'voyant', x: 640, y: 420, r: 60, key: true, label: 'Le voyant de la porte', text: 'Il est rouge : « **VIDE** ». À 22 h 50, la porte est verrouillée, et il n’y a plus d’air dans la serre.', sets: ['ar_vide'] },
      { id: 'iris', x: 1070, y: 590, r: 84, key: true, label: 'Entre deux rangs de tomates', text: 'Du jaune : c’est son gilet. Elle est couchée sur le côté, tournée vers la ruche. **On dirait qu’elle écoute.**', sets: ['ar_iris'] },
      { id: 'scaphandre', x: 1010, y: 392, r: 70, key: true, label: 'Sur le mur, un scaphandre', text: 'Le sien, avec sa doublure de laine jaune. À 22 h 50, il pend encore **à son crochet**. Aujourd’hui, le crochet est vide. Elle ne l’a donc jamais mis elle-même.', sets: ['ar_scaphandre'] },
      { id: 'ruche', x: 1420, y: 500, r: 84, key: true, label: 'La ruche', text: 'La petite porte est bouchée, avec de la cire encore brillante. Dehors, il n’y a plus d’air. **Dedans, elles vivent.**', sets: ['ar_ruche'] },
      { id: 'ballon', x: 1720, y: 410, r: 60, label: 'Le ballon du jour 1000', text: 'Il n’en reste qu’un morceau rouge, au bout d’un fil. Quand l’air s’en va, un ballon gonfle, gonfle, et éclate.', sets: ['ar_ballon'] },
      { id: 'tasses', x: 1930, y: 590, r: 64, label: 'Le banc', text: 'Une thermos fermée, deux tasses propres. Le thé n’a pas été servi. **Elle attendait quelqu’un.**', sets: ['ar_tasses'] },
      { id: 'vitre', x: 2270, y: 450, r: 90, key: true, label: 'La vitre du couloir technique', text: 'Derrière le verre, **quelqu’un est debout**. On ne voit pas son visage. On voit une veste bien boutonnée, et une main, posée à plat sur la vitre.', sets: ['ar_silhouette'] }
    ] }
];

// 3. Plan de la base en 3D : la surface, la carapace et la galerie des câbles.
const CLE = ['ulysse', 'wanda', 'gustave'];
export const plan3d = [
  { id: 'tortue', act: 2, title: 'La Tortue en 3D', w: 600, h: 400,
    intro: 'Faites tourner la base. En rouge, le carré, où Kofi Mensah se filme, et le vestiaire, où Milan Novak veille : là, on vous voit passer. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'toujours quelqu’un pour vous voir', avoid: 'sans passer devant un témoin', avoidShort: 'sans témoin', unseen: 'sans être vu de personne', hub: 'Tourner la base : pièces, portes, clés et témoins' },
    floors: [{ id: 'dehors', name: 'Dehors' }, { id: 'base', name: 'La carapace' }, { id: 'galerie', name: 'Sous le plancher : la galerie des câbles' }],
    rooms: [
      { id: 'coupole', floor: 'base', name: 'Coupole', short: 'Coupole', x: 12, y: 165, w: 78, h: 76 },
      { id: 'commande', floor: 'base', name: 'Poste de commande', short: 'Commande', x: 96, y: 66, w: 108, h: 70 },
      { id: 'radio', floor: 'base', name: 'Cabine radio', short: 'Radio', x: 96, y: 268, w: 92, h: 70 },
      { id: 'carre', floor: 'base', name: 'Carré', short: 'Carré', x: 96, y: 142, w: 322, h: 120, cam: true },
      { id: 'infirmerie', floor: 'base', name: 'Infirmerie', short: 'Infirmerie', x: 194, y: 268, w: 108, h: 70 },
      { id: 'cabines', floor: 'base', name: 'Cabines', short: 'Cabines', x: 308, y: 268, w: 110, h: 70, blind: true },
      { id: 'reserve', floor: 'base', name: 'Réserve', short: 'Réserve', x: 210, y: 66, w: 100, h: 70, blind: true },
      { id: 'serre', floor: 'base', name: 'Serre', short: 'Serre', x: 316, y: 66, w: 102, h: 70 },
      { id: 'couloir', floor: 'base', name: 'Couloir technique', short: 'Couloir technique', x: 210, y: 20, w: 378, h: 40, blind: true },
      { id: 'vestiaire', floor: 'base', name: 'Vestiaire du sas', short: 'Vestiaire', x: 424, y: 142, w: 84, h: 120, cam: true },
      { id: 'sas', floor: 'base', name: 'Sas', short: 'Sas', x: 514, y: 66, w: 74, h: 196, blind: true },
      { id: 'atelier', floor: 'base', name: 'Atelier', short: 'Atelier', x: 424, y: 268, w: 100, h: 70 },
      { id: 'galerie', floor: 'galerie', name: 'Galerie des câbles', short: 'Galerie des câbles', x: 120, y: 60, w: 390, h: 90, blind: true },
      { id: 'plaine', floor: 'dehors', name: 'La plaine', short: 'La plaine', x: 400, y: 150, w: 188, h: 120, blind: true },
      { id: 'antenne', floor: 'dehors', name: 'La grande antenne', short: 'Antenne', x: 40, y: 150, w: 120, h: 100, blind: true }
    ],
    doors: [
      { id: 'd_cou', floor: 'base', a: 'coupole', b: 'carre', x: 93, y: 202, who: 'all', label: 'Porte de la coupole' },
      { id: 'd_com', floor: 'base', a: 'commande', b: 'carre', x: 150, y: 139, who: 'all', label: 'Porte du poste de commande' },
      { id: 'd_rad', floor: 'base', a: 'radio', b: 'carre', x: 142, y: 265, who: 'all', label: 'Porte de la cabine radio', note: 'très épaisse' },
      { id: 'd_inf', floor: 'base', a: 'infirmerie', b: 'carre', x: 248, y: 265, who: 'all', label: 'Porte de l’infirmerie' },
      { id: 'd_cab', floor: 'base', a: 'cabines', b: 'carre', x: 363, y: 265, who: 'all', label: 'Porte des cabines' },
      { id: 'd_res', floor: 'base', a: 'reserve', b: 'carre', x: 260, y: 139, who: 'all', label: 'Porte de la réserve' },
      { id: 'd_ser', floor: 'base', a: 'serre', b: 'carre', x: 367, y: 139, who: 'all', label: 'Porte de la serre' },
      { id: 'd_ves', floor: 'base', a: 'carre', b: 'vestiaire', x: 421, y: 202, who: 'all', label: 'Porte du vestiaire du sas' },
      { id: 'd_ate', floor: 'base', a: 'vestiaire', b: 'atelier', x: 466, y: 265, who: 'all', label: 'Porte de l’atelier' },
      { id: 'd_vsa', floor: 'base', a: 'vestiaire', b: 'sas', x: 511, y: 202, who: [], label: 'Porte entre le vestiaire et le sas', note: 'fermée de 20:10 à 23:20' },
      { id: 'd_sco', floor: 'base', a: 'serre', b: 'couloir', x: 367, y: 63, who: CLE, label: 'Porte entre la serre et le couloir technique (clé)' },
      { id: 'd_rco', floor: 'base', a: 'reserve', b: 'couloir', x: 260, y: 63, who: CLE, label: 'Porte entre la réserve et le couloir technique (clé)', note: 'elle ferme mal, en bas' },
      { id: 'd_srv', floor: 'base', a: 'couloir', b: 'sas', x: 551, y: 63, who: CLE, label: 'Porte de service du sas (clé)' },
      { id: 'd_gco', floor: 'galerie', a: 'couloir', b: 'galerie', x: 315, y: 57, who: CLE, label: 'Échelle du couloir technique (clé)' },
      { id: 'd_gcm', floor: 'galerie', a: 'galerie', b: 'commande', x: 150, y: 153, who: CLE, label: 'Trappe du poste de commande' },
      { id: 'd_gat', floor: 'galerie', a: 'galerie', b: 'atelier', x: 470, y: 153, who: CLE, label: 'Trappe de l’atelier' },
      { id: 'd_ext', floor: 'dehors', a: 'sas', b: 'plaine', x: 560, y: 146, who: [], label: 'Grande porte du sas', note: 'fermée toute la nuit' },
      { id: 'd_ant', floor: 'dehors', a: 'plaine', b: 'antenne', x: 280, y: 200, who: 'all', label: 'Trois cents mètres de poussière', note: 'en scaphandre' }
    ],
    cams: [{ floor: 'base', x: 257, y: 252, cone: 'M257,252 L112,150 L402,150 Z' }, { floor: 'base', x: 432, y: 202, cone: 'M432,202 L504,152 L504,252 Z' }],
    people: [
      { id: 'ulysse', name: 'Ulysse Santerre' }, { id: 'wanda', name: 'Wanda Zielinski' }, { id: 'gustave', name: 'Gustave Pommier' }, { id: 'apolline', name: 'Apolline Marelle' }, { id: 'milan', name: 'Milan Novak' }
    ],
    finds: [
      { id: 'f_ulysse', who: 'ulysse', from: 'commande', to: 'couloir', avoid: true, sets: ['plan_ulysse'], label: 'Du poste de commande au couloir technique, sans croiser personne', text: 'Trois minutes par la galerie des câbles (A04), avec sa propre clé (A06). Il n’a pas besoin de traverser le carré.' },
      { id: 'f_corps', who: 'ulysse', from: 'serre', to: 'sas', avoid: true, sets: ['plan_corps'], label: 'De la serre au sas, sans témoin', text: 'Par le couloir technique, puis par la porte de service : deux minutes (A04). Milan Novak, derrière l’autre porte, ne peut rien voir.' },
      { id: 'f_gustave', who: 'gustave', from: 'infirmerie', to: 'couloir', avoid: true, none: true, sets: ['plan_gustave'], label: 'Gustave Pommier ne peut pas quitter l’infirmerie sans être vu', text: 'Il a une clé, mais il n’y a qu’un seul chemin, et il traverse le carré, où quelqu’un se filme. Et le docteur l’attend pour jouer.' },
      { id: 'f_milan', who: 'milan', from: 'vestiaire', to: 'couloir', avoid: false, none: true, sets: ['plan_milan'], label: 'Milan Novak ne peut pas entrer dans le couloir technique', text: 'Il n’a aucune clé (A06). Il ouvre et ferme la porte de la base, mais il n’a la clé de rien.' },
      { id: 'f_apolline', who: 'apolline', from: 'radio', to: 'sas', avoid: false, none: true, sets: ['plan_apolline'], label: 'Apolline Marelle ne peut pas entrer dans le sas', text: 'La porte du vestiaire est restée fermée (A09), et elle n’a pas la clé de la porte de service (A06).' }
    ] }
];

// 4. Appel de Céleste : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec Céleste', ...CE,
    intro: [L('celeste', 'C’est Céleste. J’ai trois questions. Répondez-moi franchement, même si c’est… surtout si c’est difficile. Ce que vous me dites, je le répète au commandant.')],
    outro: [L('celeste', 'Bien reçu, bien rangé. … Une dernière chose, et je ne vous ai rien dit. Iris chronométrait tout. Écoutez bien les silences. Bonne chance.')],
    questions: [
      { q: 'D’abord… l’heure. À quelle heure est-ce qu’elle a cessé de respirer ?',
        opts: [
          { t: 'À 23 h 01, comme l’a calculé le commandant.', min: 15, reply: [L('celeste', 'Il a compté avec le chiffre du manuel. Iris détestait ce chiffre. Il faut tout recompter. Vous perdez un quart d’heure.')], fx: 'il faut tout recompter' },
          { t: 'À 22 h 44. Quand le sas s’est vidé, elle ne respirait plus depuis vingt-six minutes.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('celeste', '… Plus depuis vingt-six minutes ? Quand Milan a… Alors, ce n’est pas… Répétez. S’il vous plaît. … Merci. Excusez-moi. J’ai une poussière dans la voix. Merci.')], fx: '+3 pts' },
          { t: 'À 23 h 10, quand le sas s’est vidé.', pts: 5, reply: [L('celeste', 'Non. … Je veux dire : j’espère que non. Vérifiez encore. S’il vous plaît.')] }
        ] },
      { q: 'Et ce cri ? Tout le monde en parle, ici. Enfin, là-haut. J’écris quoi ?',
        opts: [
          { t: 'Qu’il est impossible : à 23 h 11, il n’y avait plus d’air dans le sas.', ok: true, gain: 3, sets: ['chef_cri'], reply: [L('celeste', 'Impossible… Mais je l’ai répété, moi. À Kofi. Je veux dire : on me l’a répété. Je note : impossible.')], fx: '+3 pts' },
          { t: 'Que toute la base l’a entendu.', pts: 5, reply: [L('celeste', 'Toute la base l’a raconté. Ce n’est pas la même chose. Demandez à chacun de qui il le tient.')] },
          { t: 'Que Milan l’a entendu aussi, et qu’il se tait.', pts: 5, reply: [L('celeste', 'Milan ne sait pas se taire. Il tousse.')] }
        ] },
      { q: 'La dernière. À 18 h, la porte se ferme. Je dis quoi au commandant, pour Milan Novak ?',
        opts: [
          { t: 'Qu’on ne prenne aucun risque : il reste dehors.', pts: 8, reply: [L('celeste', 'Aucun risque. … D’accord. Je n’arrive pas à l’écrire, mon crayon ne marche plus. Réfléchissez encore.')] },
          { t: 'Qu’il n’a tué personne : il a obéi à un ordre, et Iris ne respirait déjà plus. Rendez-lui son téléphone.', ok: true, gain: 3, min: -10, sets: ['milan_libre'], reply: [L('celeste', 'Oui. Oui ! J’appelle tout de suite. Je vais le dire deux fois, pour être sûre. … Je vous rends dix minutes. Vous m’avez rendu beaucoup plus.')], fx: 'Milan Novak devient joignable, et vous regagnez dix minutes' },
          { t: 'Qu’il attende. On verra à 18 h.', pts: 2, reply: [L('celeste', 'À 18 h, il sera un peu tard pour voir.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['commande', 'Poste de commande'], ['carre', 'Carré'], ['infirmerie', 'Infirmerie'], ['serre', 'Serre'], ['couloir', 'Couloir technique'], ['sas', 'Sas'], ['vestiaire', 'Vestiaire du sas'], ['atelier', 'Atelier']];
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 22 h 30 – 23 h 16', scale: 2, start: '22:30', end: '23:16',
    intro: 'Le commandant, la mécanicienne et le jardinier : les trois personnes qui ont la clé du couloir technique. Les trajets prennent le temps du plan (A04) : 3 minutes du poste de commande au couloir, 2 minutes de la serre au sas.',
    cast: [{ id: 'ulysse', name: 'Ulysse Santerre' }, { id: 'wanda', name: 'Wanda Zielinski' }, { id: 'gustave', name: 'Gustave Pommier' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { ulysse: 'commande', wanda: 'atelier', gustave: 'infirmerie' },
    tests: [
      { id: 't_ulysse', c: 'ulysse', goal: true, sets: ['walk_ulysse'], title: 'Ulysse Santerre peut-il être dans le couloir à 22 h 43, dans la serre à 22 h 54, dans le sas à 23 h, et au poste de commande à 23 h 10 ?',
        need: [{ at: '22:43', place: 'couloir' }, { at: '22:54', place: 'serre' }, { at: '23:00', place: 'sas' }, { at: '23:10', place: 'commande' }],
        okText: 'Possible, et il n’a jamais traversé le carré. Il lui reste même dix minutes, au début, pour changer d’avis.', koText: 'Pas réalisé dans cette scène : soyez au couloir avant 22 h 43, dans la serre à 22 h 54, partez aussitôt vers le sas, et quittez-le vers 23 h 04.' },
      { id: 't_wanda', c: 'wanda', goal: false, title: 'Wanda Zielinski peut-elle presser une pièce à 22 h 42, tourner la clé rouge à 22 h 43, et presser la suivante à 22 h 44 ?',
        need: [{ at: '22:42', place: 'atelier' }, { at: '22:43', place: 'couloir' }, { at: '22:44', place: 'atelier' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 2 minutes à l’aller et 2 au retour, et sa presse n’a pas sauté une seule pièce. Elle faisait des étagères pour tout le monde. Wanda Zielinski est innocente.' },
      { id: 't_gustave', c: 'gustave', goal: false, title: 'Gustave Pommier peut-il prendre un pion à l’infirmerie à 22 h 41 et tourner une clé dans le couloir à 22 h 43 ?',
        need: [{ at: '22:41', place: 'infirmerie' }, { at: '22:43', place: 'couloir' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 4 minutes, il traverserait la vidéo de Kofi, et il n’a pas la clé rouge. En revanche, il a bien triché. Gustave Pommier est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'ulysse', act: 3, suspect: 'ulysse', title: 'Interrogatoire filmé : Ulysse Santerre', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le poste de commande, une caméra, une chaise. Ulysse Santerre a mis une cravate. Il parle d’une voix calme, comme on lit la météo. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['ulysse_aveu', 'ulysse_photo', 'ulysse_cri', 'ulysse_antenne'],
    deck: [['A09', 'Le journal du sas'], ['C06', 'L’affiche de la coupole'], ['B13', 'Le réservoir n° 1'], ['C07', 'Le rapport sur l’antenne'], ['adn_ulysse', 'Résultat du test ADN'], ['C02', 'Les filtres, feuille 2'], ['A08', 'Le manuel, au crayon'], ['C01', 'Le message de 18 h 02'],
      ['C05', 'Fouille de sa cabine'], ['A12', 'Le filtre général'], ['C12', 'La vidéo de Kofi Mensah'], ['B06', 'L’audition de Gustave Pommier'], ['C08', 'Une fiche sans nom']],
    early: [L('ulysse', 'Laissez-moi finir. Nous avons encore un peu de temps. Et un peu d’air.')],
    late: [L('sys', 'Trop tard : il a déjà changé de sujet, d’une voix très douce. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Le soir, je m’assois dans la coupole. C’est mon seul luxe. Il y a un fauteuil, et il y a la Terre.', lie: 'Mardi, à vingt-deux heures quarante et une, j’y étais. J’ai même pris une photo.', proof: ['C06', 'C02'],
        bad: [L('ulysse', 'C’est intéressant. Mais je vous parlais de ma photo.')] },
      { pre: 4, window: 9, pre_t: 'Vers vingt-trois heures dix, j’étais de retour à ce bureau. L’interphone du sas est là, juste devant vous.', lie: 'À vingt-trois heures onze, j’ai entendu Iris crier dans le sas.', proof: ['A09', 'A08'],
        bad: [L('ulysse', 'Je ne vois pas le rapport avec ce cri.')] },
      { pre: 4, window: 9, pre_t: 'Samedi, tout le monde avait peur. J’ai fait ce qu’il fallait pour que chacun respire.', lie: 'Une pierre avait cassé l’antenne. La Terre ne nous a plus rien dit.', proof: ['C07', 'C01', 'C05'],
        bad: [L('ulysse', 'Je préfère que nous restions sur l’antenne.')] }
    ],
    confession: [
      L('ulysse', '… Rémi avait fait mettre des couvertures. Il était si content. « On vous ramène tous à la maison. » J’ai écouté le message trois fois. J’ai pensé à la maison de Kofi, avec les dessins. À celle de Selma, avec les escaliers. Et puis j’ai cherché la mienne.'),
      L('ulysse', 'Il manquait deux jours. On ne ferme pas un village. Alors je suis sorti, et j’ai débranché la Terre. Je me suis dit : deux jours, et je rebranche. Après, c’était trop tard pour expliquer. C’est toujours après, qu’il est trop tard.'),
      L('ulysse', 'Mardi, Iris avait posé deux tasses. J’étais derrière la vitre, dans le noir, la main sur la clé. Elle regardait l’autre porte, celle par où arrivent les gens. Dix minutes. Je me disais : si j’entre, je rentre.'),
      L('ulysse', 'Elle n’a pas tapé sur la vitre. Elle s’est retournée, et elle s’est occupée des abeilles. Ses lèvres bougeaient. Au début, je n’ai pas compris. … Elle comptait. Elle nous comptait. Et elle est allée jusqu’à huit.')
    ] }
];
