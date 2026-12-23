// En double aveugle — contenu connecté : rôles, téléphone, plan, scènes, examen du corps, labo, journal, frise,
// confrontations, procès, film, chrono, mémoire, test ADN, réalité augmentée, plan 3D, appel de la procureure, reconstitution, aveu en direct.
// Même format que l'épisode 13 (voir docs/03-conception.md). Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ;
// le reste est chiffré acte par acte. La carte et les rôles ne contiennent donc aucune révélation.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  sacha: { pitch: 1.06, rate: 1.0 }, felicie: { pitch: 1.0, rate: 1.0 }, leandre: { pitch: 0.76, rate: 0.92 }, gisele: { pitch: 1.08, rate: 0.98 },
  quentin: { pitch: 0.86, rate: 0.92 }, noemie: { pitch: 1.14, rate: 1.02 }, tancrede: { pitch: 0.94, rate: 1.1 },
  constance: { name: 'Constance Valcombe, procureure', pitch: 0.96, rate: 1.08 },
  aude: { name: 'Dr Aude Sénéchal, légiste', pitch: 1.02, rate: 0.96 },
  hopital: { name: 'Hôpital de Montcerny', pitch: 1.06, rate: 1.04 },
  barnabe: { name: 'Barnabé Cordier', pitch: 0.9, rate: 0.86 },
  labo: { name: 'Automate d’analyse', pitch: 1.0, rate: 1.05 },
  avocat: { name: 'Me Anatole Ferréol', pitch: 0.88, rate: 1.0 }, vasseur: { name: 'Honorine Vasseur (Montcerny TV)', pitch: 1.1, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de mission', power: ['chef'], powerText: 'autoriser l’entrée dans la zone stérile (5 minutes) et diriger le plan 3D.',
      brief: 'Vous avez choisi la date de cette inspection. Vous avez dit à votre équipe : « Ce sera tranquille, on sera couchés à une heure. » Personne ne vous le rappelle. Pas encore.',
      secret: 'À 23 h 38, quand l’alarme a sonné, vous avez cherché un interrupteur dans le couloir arrière. Votre main s’est posée sur la boîte rouge du mur. **Le petit plomb qui la ferme brillait comme un sou neuf.** Tout le reste était couvert de poussière.' },
    { id: 'scientifique', icon: '●', name: 'Biologiste', power: ['morgue'], powerText: 'entrer dans la chambre tiède, tenir la caméra pour la légiste, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul entrez dans la chambre tiède, tenez la caméra pendant l’examen et pouvez lancer l’unique test ADN du laboratoire.',
      secret: 'En vous penchant sur Barnabé Cordier, vous avez senti une odeur, sur sa manche gauche. **Une odeur de poire.** Vous connaissez cette odeur. Vous avez été opéré des amygdales, à sept ans. C’est la dernière chose que vous avez sentie avant de dormir.' },
    { id: 'interrogatoire', icon: '■', name: 'Médiateur', power: ['proximite'], powerText: 'recevoir les confidences du personnel.',
      brief: 'Les gens vous parlent facilement. Vous n’étiez pas là depuis dix minutes que quelqu’un vous apportait déjà un chocolat.',
      secret: 'C’était Noémie Valmy. Elle vous a tendu la tasse, et elle a demandé, très bas : **« Est-ce qu’un service peut devenir grave après, quand on l’a déjà rendu ? »** Vous avez répondu que cela dépendait du service. Elle a renversé le chocolat.' },
    { id: 'archives', icon: '◆', name: 'Contrôleur', power: ['registres'], powerText: 'interroger les badges, les journaux, les courbes et les archives.',
      brief: 'Vous croisez les données : badges, horaires, numéros. C’est aussi vous qui ouvrez le courrier de l’Agence.',
      secret: 'Cette inspection n’est pas un hasard. Il y a trois semaines, l’Agence a reçu une lettre sans signature. Une écriture tremblée, comme de la main gauche. Une seule ligne : **« Deux malades ont échangé leur santé. Regardez les courbes. »**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '02:00', minutes: 240, label: 'Les portes s’ouvrent à 6 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 6 h, heure où les portes s’ouvrent et où les médicaments partent au feu, avec des événements (appel de la procureure, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 6 h, les portes s’ouvrent, un camion emporte les 212 boîtes, et la police emmène Sacha Rozier. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 6 h',
  end: { short: 'Les portes sont ouvertes', label: 'Accusation après 6 h', penalty: 15, text: 'Votre accusation est arrivée après 6 h : le camion était déjà parti. Léandre Dubreuil a couru derrière, au bruit du moteur. Il l’a rattrapé au feu rouge. On a sauvé les boîtes, mais pas toutes les vitres du laboratoire, ni les genoux de Léandre.' }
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
    { ep: 12, title: 'Épisode 12 — Le sens de la marche' },
    { ep: 13, title: 'Épisode 13 — Un souffle de trop' }
  ],
  bonus: [{ if: 'ep13:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du laboratoire ----------
export const map = {
  title: 'Le laboratoire Valombre, la nuit', w: 1000, h: 680, ill: 'da_map',
  places: [
    { id: 'direction', name: 'Bureau de la directrice', short: 'Directrice', icon: '⚑', x: 92, y: 176, sub: 'Félicie Boissière', pieces: ['A01', 'B11', 'C07'],
      desc: 'Des dossiers, une bouilloire, un canapé. Il y a une brosse à dents dans le pot à crayons.' },
    { id: 'pharmacien', name: 'Bureau de Barnabé Cordier', short: 'Barnabé', icon: '★', x: 232, y: 98, sub: 'À fouiller de très près', pieces: ['A08', 'A14', 'C09'],
      desc: 'Une étiquette sur la lampe : « Lampe ». Une étiquette sur la chaise : « Chaise. Fatiguée. » Une étiquette sur la porte : « Entrez, je vous en prie. »' },
    { id: 'armoire', name: 'Armoire aux étiquettes', short: 'Armoire', icon: '⌘', x: 236, y: 226, act: 2, sub: 'Dans le bureau de Barnabé', lock: { item: 'cle', text: 'L’armoire est fermée à clé. Barnabé Cordier gardait la clé sur lui.' }, pieces: ['C03'],
      desc: 'Des centaines de petites étiquettes, bien alignées. Tout en bas, une enveloppe scellée, avec un gros cachet rouge. Et une petite boîte à biscuits.',
      actions: [{ id: 'biscuits', label: 'Ouvrir la boîte à biscuits', name: 'La boîte à biscuits', kind: 'meet', when: { act: 2 }, sets: ['boite_anniv'], feed: 'a ouvert la boîte à biscuits de Barnabé Cordier',
        lines: [L('narr', 'Pas de biscuits. **212 petites étiquettes**, une par malade. Sur chacune, un numéro et une date d’anniversaire. Derrière la n° 117 : « Aime le piano. Ne pas lui dire que je le sais. » Derrière la n° 118 : « 71 ans aujourd’hui ! Lui faire remettre une boîte neuve, bien droite. »')] }] },
    { id: 'hall', name: 'Hall d’accueil', short: 'Hall', icon: '⌂', x: 110, y: 340, sub: 'Léandre Dubreuil', pieces: ['A04', 'A06', 'A07', 'A11', 'B03', 'B06', 'C12', 'C13'],
      desc: 'Un comptoir, une caméra, une plante qui a soif. Sur les boutons de l’ascenseur, de petits points en relief. Ils sont neufs.',
      actions: [{ id: 'plante', label: 'Arroser la plante', name: 'La plante du hall', kind: 'meet', when: { act: 1 }, sets: ['plante_arrosee'], feed: 'a arrosé la plante du hall',
        lines: [L('narr', 'Sur le pot, une étiquette : « Plante. **Ne boit que si on lui dit bonjour.** B. C. » Vous vous sentez un peu ridicule. Vous dites bonjour quand même. Derrière son comptoir, Léandre Dubreuil répond : « Bonjour ! »')] }] },
    { id: 'reception', name: 'Réception des échantillons', short: 'Réception', icon: '▤', x: 373, y: 191, sub: 'Noémie Valmy', pieces: ['A05', 'B04', 'B05', 'C06'],
      desc: 'Un comptoir, une machine qui lit les tubes, un tiroir dans le mur. Six tasses de chocolat vides, bien rangées.' },
    { id: 'quai', name: 'Quai de livraison', short: 'Quai', icon: '▣', x: 161, y: 498, sub: 'Sacha Rozier', pieces: ['A10', 'B13'],
      desc: 'Quatre caisses de glace qui fument, une grille, un courant d’air. Sur la buée de la vitre, quelqu’un a dessiné un soleil.' },
    { id: 'couloir', name: 'Couloir arrière', short: 'Couloir', icon: '⇥', x: 724, y: 414, sub: 'Pas de caméra', pieces: ['B10'],
      desc: 'Un long couloir blanc. Au mur, une boîte rouge. Au sol, une grille d’aération. On entend tout de très loin, et on ne voit personne.' },
    { id: 'medecin', name: 'Bureau du médecin', short: 'Médecin', icon: '✚', x: 365, y: 484, sub: 'Dr Quentin Kerloch', pieces: ['A13', 'C04', 'C05', 'C08', 'C10'],
      desc: 'Une table d’examen, un téléphone, un fauteuil pour les malades. Ça sent le cirage. Au mur, 212 petites cases, et 212 croix.' },
    { id: 'donnees', name: 'Salle des données', short: 'Données', icon: '◆', x: 543, y: 484, sub: 'Tancrède Lorme', pieces: ['B14', 'C02'],
      desc: 'Douze écrans, 212 courbes, un vélo qui n’avance pas. Sur la porte : « Silence, elles montent. »' },
    { id: 'sas', name: 'Sas d’habillage', short: 'Sas', icon: '⚙', x: 566, y: 340, sub: 'La seule porte de la zone', pieces: ['A03', 'A09', 'A12', 'B02', 'B09', 'B12'],
      desc: 'Des sabots en rang, un distributeur de blouses, une borne à badges. Au crochet, un parapluie étiqueté : « Parapluie. Inutile ici. »' },
    { id: 'etuve', name: 'Chambre tiède', short: 'Chambre tiède', icon: '◎', x: 746, y: 136, sub: 'Réservée au Biologiste', lock: { role: 'morgue', text: 'Accès réservé au Biologiste.' }, pieces: ['A02', 'B01', 'B08'],
      desc: 'Il y fait 37 degrés, et on a tout de suite sommeil. Quelqu’un a posé une couverture sur lui. Personne ne dit qui.' },
    { id: 'preparation', name: 'Salle de préparation', short: 'Préparation', icon: '✶', x: 566, y: 191, act: 2, sub: 'Cinq minutes, pas une de plus', lock: { flag: 'z:passe', text: 'La zone stérile est condamnée. Pour y entrer, il faut une bonne raison : résolvez d’abord l’énigme « Douze grammes » (acte II).' }, pieces: [],
      desc: 'Un sol bleu ciel, des hottes, un grand congélateur qui ronronne. Tout y est propre. Presque tout.' },
    { id: 'technique', name: 'Salle des machines', short: 'Machines', icon: '♪', x: 454, y: 614, sub: 'Gisèle Castan', pieces: ['B07', 'C01'],
      desc: 'Au sous-sol, trois ventilateurs grands comme des portes. Sur la quatrième marche de l’escalier, il y a un coussin.' },
    { id: 'grille', name: 'Sous la grille d’aération', short: 'Sous la grille', icon: '☾', x: 650, y: 614, act: 2, sub: 'À fouiller à la lampe', lock: { flag: 'z:arme', text: 'Il n’y a pas de lumière, et vous ne savez pas encore quoi chercher. Résolvez d’abord l’énigme « Une goutte sur la manche » (acte II).' }, pieces: [],
      desc: 'Un recoin noir, juste sous le couloir arrière. Tout ce qu’on perd là-haut finit ici.' },
    { id: 'dehors', name: 'Derrière la vitre', short: 'La police', icon: '◉', x: 908, y: 498, sub: 'La procureure et ses policiers', pieces: ['C11'],
      desc: 'Des gyrophares sans bruit, une dame en manteau rouge, un thermos. Elle vous regarde travailler comme on regarde un aquarium.',
      actions: [{ id: 'signe', label: 'Faire un signe à la vitre', name: 'À travers la vitre', kind: 'meet', when: { act: 2 }, sets: ['police_signe'], feed: 'a fait un signe à la procureure',
        lines: [L('narr', 'La procureure Valcombe écrit quelque chose sur son carnet, et colle la page contre la vitre. « **Un chauffeur de camion demande s’il peut avoir un autre dessin.** Vous comprenez ? » Vous faites non de la tête. Elle hausse les épaules, et elle souligne « dessin ».')] }] }
  ]
};

// ---------- Scènes interactives ----------
export const scenes = [
  { id: 'bureau', act: 1, place: 'pharmacien', title: 'Le bureau de Barnabé Cordier', ill: 'da_bureau', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'tableau', x: 250, y: 160, r: 44, zoom: 1.5, label: 'Un tableau blanc', text: '« Essai Matin : jour 312. Il reste 70 jours. **212 personnes attendent.** » En dessous, un calcul, refait douze fois, et entouré : « 212 − 2 = 210. Cela suffit ! »', sets: ['tableau_210'] },
      { id: 'agenda', x: 560, y: 432, r: 28, zoom: 3, label: 'Son agenda', text: 'Vendredi 15 novembre : « Avant 8 h : lui dire, assis tous les deux. **Commencer par la bonne nouvelle.** Prévoir deux chaises, et des mouchoirs. »', sets: ['agenda_nouvelle'] },
      { id: 'plaque', x: 716, y: 424, r: 32, zoom: 2.5, label: 'Une plaque à puits', text: 'Une plaque de laboratoire, avec ses rangées et ses numéros. Dans chaque puits, il a collé **une lettre minuscule**. C’est le jeu qu’il a fait publier dans « La Pipette ».', sets: ['plaque_vue'] },
      { id: 'carnet', x: 404, y: 446, r: 26, zoom: 3, label: 'Un soleil, collé sur un carnet', text: 'Une étiquette blanche, avec un petit soleil au feutre jaune. Au milieu, un numéro : 14. Ce n’est pas Barnabé qui l’a dessiné : **ses ronds à lui sont faits à la règle**. Placée sous scellé « soleil ».', item: 'soleil' },
      { id: 'corbeille', x: 886, y: 548, r: 30, zoom: 2, label: 'La corbeille à papier', text: 'Onze brouillons d’étiquettes. « Je sais, pour… » « Ne vous inquiétez pas, mais… » « Monsieur, c’est grave et ce n’est pas grave. » **Il a cherché ses mots longtemps.**', sets: ['corbeille_brouillons'] },
      { id: 'photo', x: 640, y: 168, r: 28, zoom: 3, label: 'Une photo, dans un cadre', text: 'Tout le personnel, à Noël. Sur chaque personne, une minuscule étiquette avec son nom. Sur lui-même, il a écrit : « **L’autre.** »', sets: ['photo_noel'] },
      { id: 'chaises', x: 160, y: 500, r: 36, zoom: 1.5, label: 'Deux chaises', text: 'Deux chaises, face à face, déjà installées. Entre les deux, une boîte de mouchoirs, avec une étiquette : « **Au cas où. Pour tous les deux.** »', sets: ['deux_chaises'] }
    ] },
  { id: 'grille', act: 2, place: 'grille', dark: true, beam: 15, title: 'Sous la grille, dans le noir', ill: 'da_grille', w: 1000, h: 640,
    hot: [
      { id: 'seringue', x: 560, y: 498, r: 30, label: 'Une seringue', text: 'Une petite seringue vide, sans son capuchon. Sur l’étiquette : « Trousse du sas — **narcoline** ». Elle est tombée d’en haut. Placée sous scellé « seringue ».', item: 'seringue' },
      { id: 'plomb', x: 690, y: 556, r: 24, label: 'Une bille grise', text: 'Un vieux plomb coupé en deux. On lit encore son numéro : **3 118**. Placé sous scellé « plomb ».', item: 'plomb' },
      { id: 'grille', x: 590, y: 96, r: 40, label: 'La grille, au plafond', text: 'Au-dessus de votre tête, un carré de lumière : **c’est le couloir arrière**. On voit très bien les chaussures des gens qui passent.', sets: ['grille_vue'] },
      { id: 'marche', x: 196, y: 452, r: 34, label: 'La quatrième marche', text: 'Un coussin, et une étiquette : « **Place réservée. Balcon.** B. C. » À côté, un programme écrit à la main : « Ce soir : La Traviata, pour trois moteurs et un pharmacien. »', sets: ['marche_balcon'] },
      { id: 'micro', x: 356, y: 300, r: 26, label: 'Un petit micro', text: 'On l’a tourné contre le mur, et on a mis une chaussette dessus. Mais **le voyant est vert**. Il n’est pas du tout en panne.', sets: ['micro_vert'] },
      { id: 'dentier', x: 836, y: 486, r: 24, label: 'Une boîte « objets trouvés »', text: 'Quatre stylos, une boucle d’oreille, onze pièces de monnaie, un dentier. Une étiquette : « **À qui de droit. Surtout le dentier.** »', sets: ['objets_trouves'] }
    ] },
  { id: 'zone', act: 2, place: 'preparation', title: 'La zone stérile — cinq minutes', ill: 'da_sterile', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Blouse, masque, gants, sabots. La procureure vous donne cinq minutes, parce que l’air de la zone doit rester propre. Touchez avec les yeux.', closed: 'Le voyant passe au rouge : on sort. Vous pourrez revenir trois minutes, avec une blouse neuve.',
    hot: [
      { id: 'poubelle', x: 116, y: 520, r: 36, zoom: 2, label: 'La poubelle du sas', text: 'Des blouses froissées. Vous cherchez la **n° 2 857**, la dernière avant 23 h. Elle est roulée en boule, et dedans, il y a un masque. Il est encore un peu humide. Placé sous scellé « masque ».', item: 'masque' },
      { id: 'capuchon', x: 470, y: 584, r: 20, zoom: 4, label: 'Sous le chariot', text: 'Un tout petit capuchon de plastique, celui d’une aiguille. **C’est donc ici qu’on a piqué Barnabé Cordier**, et pas dans la chambre tiède.', sets: ['zone_capuchon'] },
      { id: 'hotte', x: 520, y: 330, r: 40, zoom: 1.5, label: 'La table de préparation', text: 'Onze flacons pleins, bien alignés. Le douzième est à moitié vide. Barnabé Cordier finissait toujours ses rangées. **On l’a arrêté au milieu d’un geste.**', sets: ['zone_douzieme'] },
      { id: 'tablette', x: 336, y: 300, r: 26, zoom: 3, label: 'La tablette', text: 'Le dernier message est encore affiché. Le clavier est réglé sur MAJUSCULES : c’est comme cela que Barnabé le laissait. **Quelqu’un a dû enlever le réglage pour écrire en minuscules.**', sets: ['zone_minuscules'] },
      { id: 'congelateur', x: 716, y: 318, r: 40, zoom: 1.5, label: 'Le grand congélateur', text: 'Moins quatre-vingts degrés. Des centaines de tubes, tous en plastique. Sur la porte : « Un tube, ça ne se laisse pas attendre. »', sets: ['zone_plastique'] },
      { id: 'sol', x: 800, y: 566, r: 34, zoom: 2, label: 'Le sol, près de la porte', text: 'Le sol est bleu. Deux longues marques claires vont de la table jusqu’à la porte de la chambre tiède. **On a tiré quelqu’un par les bras.**', sets: ['zone_traces'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'soleil', act: 1, name: 'Étiquette au soleil', desc: 'Un petit soleil au feutre jaune, avec un numéro au milieu. Trouvée sur le carnet de Barnabé Cordier.' },
  { id: 'poudre', act: 1, name: 'Poudre des talons', desc: 'Un peu de bleu, gratté sous les sabots de Barnabé Cordier pendant l’examen vidéo.' },
  { id: 'cle', act: 1, name: 'Clé de l’armoire', desc: 'Une petite clé, trouvée dans la doublure de sa ceinture. Une étiquette : « Clé. »' },
  { id: 'seringue', act: 2, name: 'Seringue vide', desc: 'Trouvée sous la grille du couloir arrière, dans le noir.' },
  { id: 'plomb', act: 2, name: 'Vieux plomb coupé', desc: 'Le plomb n° 3 118, celui de la boîte rouge. Trouvé sous la grille.' },
  { id: 'masque', act: 2, name: 'Masque de la blouse n° 2 857', desc: 'Un masque jeté dans la poubelle du sas. Quelqu’un a respiré dedans.' }
];
export const lab = [
  { item: 'soleil', act: 1, delay: 6, title: 'Étiquette au soleil', sets: ['soleil_feutre'], result: 'Feutre jaune pour enfants, sans danger. **Ce n’est pas l’écriture de Barnabé Cordier.** L’encre part à l’eau, mais elle tient plusieurs jours sur les doigts.' },
  { item: 'poudre', act: 1, delay: 8, title: 'Poudre des talons', sets: ['poudre_bleue'], result: 'De la peinture de sol, **bleu ciel**. Le sol de la chambre tiède est blanc. Celui du sas aussi. Dans la zone, une seule pièce a un sol bleu.' },
  { item: 'seringue', act: 2, delay: 7, title: 'Seringue', sets: ['seringue_narco'], result: 'Restes de **narcoline**, odeur de poire. C’est bien celle qui manque dans la trousse. Pas d’empreintes : on portait des gants.' },
  { item: 'plomb', act: 2, delay: 5, title: 'Plomb', sets: ['plomb_neuf'], result: 'Coupé **avec une clé**, d’un coup sec. La cassure est toute fraîche : elle date de jeudi soir. Sur les bords, un peu de cirage noir.' },
  { item: 'masque', act: 2, delay: 9, title: 'Masque', sets: ['masque_salive'], result: 'De la salive, en quantité. On a parlé, là-dedans, pendant plusieurs minutes. **Il y a de quoi faire un test ADN.**' }
];

// ---------- Examen du corps par vidéo (la légiste guide, l'équipe choisit) ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Barnabé Cordier', docName: 'Dr Aude Sénéchal, légiste', from: 'sa voiture, garée devant la vitre ; vous tenez la caméra', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3, ill: 'da_body', w: 1000, h: 640,
    intro: [L('aude', 'Bonsoir. Je suis à douze mètres de vous, dans ma voiture, avec le chauffage. On ne me laisse pas entrer. Vous serez donc mes mains. Tenez la caméra bien droite, et ne vous évanouissez pas : je ne pourrais pas vous rattraper. J’ai le temps pour quatre examens. Choisissez.')],
    zones: [
      { id: 'cou', x: 250, y: 318, label: 'Le cou', key: true, sets: ['cou_marque'], lines: [L('aude', 'Une petite marque rouge, sur la nuque, comme un fil qu’on a tiré. C’est là qu’il portait son cordon. On ne le lui a pas arraché : on l’a passé par-dessus sa tête, avec soin.')] },
      { id: 'epaule', x: 330, y: 250, label: 'L’épaule gauche', key: true, sets: ['epaule_point'], lines: [L('aude', 'Approchez. Encore. … Un point rouge. Un moustique, en novembre ? Hum. J’envoie une goutte de sang à l’analyse. Vous aurez la réponse à trois heures. Ne me demandez rien avant, je déteste deviner.')] },
      { id: 'talons', x: 872, y: 380, label: 'Les sabots', key: true, item: 'poudre', lines: [L('aude', 'Du bleu, sous les talons. Seulement sous les talons. On ne marche pas comme ça. On se fait tirer comme ça. Grattez-m’en un peu, et gardez-le.')] },
      { id: 'ceinture', x: 540, y: 392, label: 'La ceinture', key: true, item: 'cle', lines: [L('aude', 'Une étiqueteuse, un crayon, et une petite clé cousue dans la doublure. Elle a une étiquette : « Clé. » … Je crois que je l’aurais bien aimé, cet homme.')] },
      { id: 'main', x: 474, y: 452, label: 'La main droite', sets: ['main_froide'], lines: [L('aude', 'Le bout des doigts est un peu blanc. Une trace de froid, très légère, à travers le gant. Juste avant de mourir, il tenait quelque chose de glacé. Un tube, par exemple.')] },
      { id: 'front', x: 128, y: 318, label: 'Le front', sets: ['front_tiede'], lines: [L('aude', 'Tiède. Vous aussi, vous êtes tiède. Et l’étagère derrière lui, touchez-la. … Tiède. Voilà. Ne perdez pas un examen là-dessus. Ah. C’est fait.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
export const contacts = [
  { id: 'procureure', num: '03 53 48 14 00', name: 'Constance Valcombe, procureure',
    scripts: [
      { when: { act: 3 }, sets: ['proc_code'], lines: [L('constance', 'Valcombe. Vous avez ouvert le code ? Ne me dites pas qui a quoi. Je ne veux pas savoir. Il y a déjà eu assez de gens qui ont voulu savoir.')] },
      { when: { act: 2 }, lines: [L('constance', 'Valcombe. Vous avez l’heure ? Gardez-la au chaud. Enfin… pas trop au chaud. Je vous rappelle dans quelques minutes.')] },
      { lines: [L('sys', 'De l’autre côté de la vitre, une dame en manteau rouge décroche. Elle vous regarde.'), L('constance', 'Valcombe. Oui, je vous vois. Non, je ne peux pas entrer. Commencez par ce qui est trop simple. Dans ce dossier, il n’y a que ça.')] }
    ] },
  { id: 'legiste', num: '03 53 48 14 12', name: 'Dr Aude Sénéchal, légiste',
    scripts: [{ lines: [L('aude', 'Sénéchal. Mettez vos trouvailles sous scellé, écran « Scellés et labo » : l’automate les analyse et vous prévient. Pour l’ADN, il ne reste qu’une seule cartouche. C’est votre Biologiste qui décide. Moi, je garde le chauffage.')] }] },
  { id: 'hopital', act: 3, num: '03 53 48 14 30', name: 'Hôpital de Montcerny',
    scripts: [{ sets: ['hopital_musique'], lines: [L('hopital', 'Le docteur Kerloch ? Oui ! Jeudi, vingt-huit minutes de musique. C’était une valse. Toujours la même. À la douzième fois, j’ai raccroché dans ma tête. Quand il est revenu, il était essoufflé. Et il m’a demandé des nouvelles d’un malade qui était sorti le lundi.')] }] },
  { id: 'leandre', num: '30 01', name: 'Léandre Dubreuil, hall', scripts: [{ lines: [L('leandre', 'Accueil, bonsoir. Je vous reconnais, vous respirez comme quelqu’un qui a monté un escalier.')] }] },
  { id: 'felicie', num: '30 02', name: 'Félicie Boissière, directrice', scripts: [{ lines: [L('felicie', 'Boissière. Je suis au bureau. … Oui, encore. J’aime mon travail.')] }] },
  { id: 'quentin', num: '30 03', name: 'Dr Quentin Kerloch, médecin', scripts: [{ lines: [L('quentin', 'Docteur Kerloch. Si c’est pour un malaise, allongez-vous. Si c’est pour une question, écrivez-la. J’y répondrai à tête reposée.')] }] },
  { id: 'noemie', num: '30 04', name: 'Noémie Valmy, réception', scripts: [{ lines: [L('noemie', 'Réception, bonsoir ! Je peux vous aider ? … J’aimerais vraiment vous aider.')] }] },
  { id: 'sacha', num: '30 05', name: 'Sacha Rozier, quai',
    scripts: [
      { when: { flag: 'sacha_libre' }, sets: ['sacha_souvenir'], lines: [L('sacha', 'C’est Sacha. Pardon de décrocher. Je me suis rappelé quelque chose. Quand je suis entré, à 23 h 14, le sas sentait le cirage. Je me suis dit : « Tiens, quelqu’un a de belles chaussures. » On n’a pas le droit d’entrer en chaussures. Il a dû les garder sous les sabots. Ou à la main.')] },
      { lines: [L('sys', 'Ça sonne sur le quai. On a demandé à Sacha Rozier de ne plus toucher au téléphone. On l’entend dire « pardon » à la sonnerie. Il faudrait que quelqu’un prenne sa défense.')] }
    ] },
  { id: 'tancrede', num: '30 06', name: 'Tancrède Lorme, salle des données', scripts: [{ lines: [L('tancrede', '[Un bruit de pédales.] Données. Je vous écoute. Je vous préviens, je suis en côte.')] }] },
  { id: 'gisele', num: '30 07', name: 'Gisèle Castan, salle des machines', scripts: [{ lines: [L('gisele', 'Machines ! Parlez fort ! … Non, je ne chantais pas ! Pourquoi vous demandez ça ? Vous n’avez rien demandé ? Alors c’est très bien.')] }] },
  { id: 'zone', num: '30 08', name: 'Salle de préparation', scripts: [{ lines: [L('sys', 'Ça sonne dans une pièce bleue où il n’y a personne. Au bout de dix sonneries, une voix d’automate annonce : « Votre appel est important. Température : moins quatre-vingts degrés. »')] }] },
  { id: 'barnabe', num: '30 10', name: 'Barnabé Cordier, répondeur', scripts: [{ lines: [L('barnabe', 'Vous êtes bien sur le répondeur de monsieur Cordier. Ceci est un bip. Je vous préviens, pour qu’il ne vous surprenne pas.'), L('sys', 'Bip. Il y a un seul message, laissé jeudi à 23 h 52. C’est la voix de Noémie Valmy. Elle dit : « Monsieur Cordier ? Rappelez-moi. S’il vous plaît. Rappelez-moi. »')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const CO = { from: 'constance', fromName: 'Constance Valcombe, procureure', num: '03 53 48 14 00' };
const LE = { from: 'leandre', fromName: 'Léandre Dubreuil', num: '30 01' };
const GI = { from: 'gisele', fromName: 'Gisèle Castan', num: '30 07' };
const NO = { from: 'noemie', fromName: 'Noémie Valmy', num: '30 04' };
const APPEL = L('constance', 'Je résume. Un homme sort à 23 h 10. Il revient sans que personne ne le voie. Il meurt en moins d’un quart d’heure, sans une trace. Et le seul coupable possible est un garçon qui s’excuse auprès des meubles. C’est trop bien rangé. Dérangez-moi tout ça.');
export const msgs = [
  { id: 'proc_call', act: 1, trig: { after: 3 }, kind: 'call', ...CO,
    variants: [
      { if: 'ep13:solved', lines: [L('constance', 'Constance Valcombe. On me dit que vous avez déjà enquêté dans un endroit où il n’y avait pas d’air. Ici, il y en a. Mais il est filtré, compté, et payé très cher.'), APPEL] },
      { lines: [L('constance', 'Constance Valcombe. Je suis derrière la vitre, à côté du thermos. Vous êtes les seuls, là-dedans, qui n’étiez pas là à l’heure du crime. Profitez-en.'), APPEL] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'aude', fromName: 'Dr Aude Sénéchal (appel vidéo)', num: '03 53 48 14 12',
    text: 'La légiste vous appelle en vidéo : entrez dans la chambre tiède, et tenez la caméra pendant qu’elle examine Barnabé Cordier. Vous choisissez quatre examens.' },
  { id: 'bureau_sms', act: 1, trig: { after: 9 }, kind: 'sms', ...LE,
    text: 'C’est Léandre. Je dicte ce message à mon téléphone virgule c’est plus pratique point. Le bureau de monsieur Cordier est ouvert (écran « Carte », puis « Examiner »). Regardez bien toutes les étiquettes. Moi, je les ai toutes… lues.' },
  { id: 'gisele_sms', act: 1, trig: { after: 14 }, kind: 'sms', ...GI,
    text: 'C’est Gisèle. J’ai baissé un peu le ventilateur n° 2, il fait moins froid dans le hall. Ne descendez pas tout de suite, je range. Il n’y a rien à ranger. Je range quand même.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', from: 'tancrede', fromName: 'Tancrède Lorme', num: '30 06',
    text: 'La hotte de la salle de préparation prend une photo par heure, pour surveiller la poussière. Celle de 23 h 00 est dans vos téléphones : écran « Réalité augmentée ». Je n’ai rien remarqué. Je n’ai pas le droit.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...CO,
    text: 'La procureure vous appelle : elle veut savoir où vous en êtes, tout de suite. Décrochez.' },
  { id: 'barnabe_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'barnabe', fromName: 'Barnabé Cordier (message programmé, jeudi, 21 h)', num: '30 10',
    lines: [L('barnabe', 'Madame, monsieur de l’Agence. Je ne sais pas encore quand vous viendrez, mais vous viendrez : à la place de monsieur Lorme, j’aurais écrit aussi. Je programme ce message pour que le premier qui branche un téléphone de l’Agence le reçoive. Soyez gentils avec tout le monde, ici. Ils ont tous quelque chose à cacher, et c’est presque toujours quelque chose de joli.')] },
  { id: 'noemie_sms', act: 2, trig: { item: 'masque' }, kind: 'sms', ...NO,
    text: 'Vous êtes entrés dans la zone ? Est-ce que ses affaires sont toujours là ? Sa tasse est la bleue. Il ne faut pas la laver avec les autres. C’est écrit dessus.' },
  { id: 'gisele_voice', act: 2, trig: { item: 'seringue' }, kind: 'voice', ...GI, fromName: 'Gisèle Castan (message vocal)',
    lines: [L('gisele', 'Vous l’avez ramassée sous la grille ? Alors c’était ça, le bruit. … Jeudi, j’étais en train de… de travailler, et j’ai entendu tomber quelque chose. Je n’ai pas regardé. J’étais au milieu d’une phrase. Je veux dire : au milieu d’un moteur.')] },
  { id: 'sacha_sms', act: 2, trig: { flag: 'sacha_libre' }, kind: 'sms', from: 'sacha', fromName: 'Sacha Rozier', num: '30 05',
    text: 'C’est Sacha. On m’a rendu mon téléphone : le 30 05. La procureure m’a fait un signe à travers la vitre, avec le pouce. Je lui ai répondu pardon. Si vous avez une question, je suis sur le quai. Je range la glace. Elle est déjà rangée.' },
  { id: 'soleil_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...CO,
    text: 'Je viens d’appeler la malade 14, une dame de 80 ans. Je lui ai demandé si elle avait remarqué quelque chose d’anormal dans ses boîtes. Elle m’a dit : « Le soleil. Ne le faites pas enlever, surtout. » C’est quoi, cette histoire de soleil ?' },
  { id: 'crack_call', act: 3, trig: { after: 4 }, kind: 'video', crack: 'quentin', from: 'quentin', fromName: 'Bureau du médecin (vidéo)', num: '30 03',
    text: 'Le docteur Kerloch accepte de répéter sa version devant une caméra. Il a ciré ses souliers. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'quentin_voice', act: 3, trig: { after: 8 }, kind: 'voice', from: 'quentin', fromName: 'Dr Quentin Kerloch (message vocal)', num: '30 03',
    lines: [L('quentin', 'C’est le docteur Kerloch. Lundi, c’est le jour des boîtes. Il faut que quelqu’un les donne. Si je suis… retenu. La 117 habite au quatrième, l’ascenseur est en panne. Il ne faut pas qu’elle porte la sienne. Voilà. C’est tout. C’est une remarque médicale.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '4 h. Mi-temps. Le camion vient d’arriver. Le chauffeur demande où il peut se garer. Je lui ai dit : loin.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '5 h 50. Dans dix minutes, les portes s’ouvrent. Il me faut votre accusation complète. Le chauffeur a démarré son moteur. J’ai fait semblant de ne pas trouver ses papiers.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '6 h. Les portes sont ouvertes. J’ai laissé partir le camion, mais lentement. Portez quand même votre accusation (pénalité de 15 points). Vite.' }
];

// ---------- Journal (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'MONTCERNY TV', anchor: 'Honorine Vasseur', title: 'Édition de 3 h : drame au laboratoire', ill: 'df_tv', params: { head: 'DRAME AU LABORATOIRE', sub: 'Un pharmacien mort en zone stérile', channel: 'MONTCERNY TV' },
    ticker: ['Laboratoire Valombre : personne n’entre, personne ne sort', 'Ouverture des portes à 6 h', 'Montcerny : brouillard, 3 degrés'],
    lines: [
      L('vasseur', 'Il est trois heures. Un pharmacien, Barnabé Cordier, a été retrouvé mort dans la zone stérile du laboratoire Valombre. Il était sorti à 23 h 10, sous les yeux de deux témoins.'),
      L('vasseur', 'D’après nos informations, il serait revenu quelques minutes plus tard, sans badge. À 23 h 41, son corps était encore chaud : il venait donc de mourir.'),
      L('vasseur', 'Un seul homme se trouvait avec lui, un préparateur de nuit. Les deux hommes s’étaient disputés. À 6 h, tous les médicaments de l’essai seront brûlés.')
    ],
    claims: [
      { t: 'Barnabé Cordier est revenu dans la zone derrière Sacha Rozier.', false: true, why: 'Faux : après 23 h, une seule blouse est sortie du distributeur (A12).' },
      { t: 'Son corps était chaud, donc il venait de mourir.', false: true, why: 'Faux : la pièce est à 37 degrés, et rien n’y refroidit (A05, A08).' },
      { t: 'Le badge de Barnabé Cordier a été présenté à une borne à 23 h 10.', false: false, why: 'Vrai : c’est écrit sur l’écran de la porte (A09).' },
      { t: 'Deux témoins ont vu Barnabé Cordier sortir.', false: true, why: 'Faux : l’un a salué un bip (B03), l’autre décrit un gilet resté au sous-sol (B05, B07).' },
      { t: 'Les médicaments seront brûlés à 6 h, si l’on ne sait rien.', false: false, why: 'Vrai : la directrice l’a dit à la procureure (A07).' },
      { t: 'Barnabé Cordier travaillait encore à 23 h 29.', false: true, why: 'Faux : le rapport a pris le chiffre du verre. Le tube est en plastique : 22 h 52 (A03, A08).' }
    ] },
  { act: 3, channel: 'MONTCERNY TV', anchor: 'Honorine Vasseur', title: 'Édition de 5 h : le docteur parle', ill: 'df_tv', params: { head: 'LE DOCTEUR PARLE', sub: '« J’étais au téléphone »', channel: 'MONTCERNY TV' },
    ticker: ['212 malades attendent des nouvelles', 'Le camion est arrivé devant le laboratoire', 'Conservatoire : une élève a rejoué mercredi'],
    lines: [
      L('vasseur', 'Le docteur Kerloch, médecin de l’essai, nous a répondu à travers la vitre. Il était au téléphone avec l’hôpital, sans interruption, de 22 h 36 à 23 h 08.'),
      L('vasseur', 'Selon lui, le badge de secours ne sert jamais, et seule la directrice y a accès. Il rappelle que toutes les courbes de l’essai sont normales.'),
      L('vasseur', 'On nous signale enfin une boîte A et une boîte B. Le vrai médicament serait dans la boîte A. C’est logique : A, c’est la première lettre.')
    ],
    claims: [
      { t: 'Le docteur a parlé à l’hôpital sans interruption.', false: true, why: 'Faux : l’hôpital a écouté de la musique de 22 h 38 à 23 h 06 (C13).' },
      { t: 'Le badge de secours est entré dans la zone jeudi soir.', false: false, why: 'Vrai : de 22 h 41 à 23 h 04 (B02).' },
      { t: 'Seule la directrice a une clé de la boîte rouge.', false: true, why: 'Faux : le médecin a la deuxième (A06, B11).' },
      { t: 'Toutes les courbes sont normales.', false: true, why: 'Faux : 117 et 118 se croisent deux fois (C02).' },
      { t: 'Une jeune malade a rejoué du piano mercredi.', false: false, why: 'Vrai : c’est dans « Le Montcernois » (C11).' },
      { t: 'Le vrai médicament est dans la boîte A.', false: true, why: 'Faux : c’est la B. Barnabé Cordier l’a choisi exprès (C03).' }
    ] }
];

// ---------- Trajets (plan A04) : [a, b, minutes, retour] ----------
const EDGES = [
  ['hall', 'direction', 1], ['hall', 'reception', 1], ['hall', 'couloir', 1], ['hall', 'quai', 2],
  ['couloir', 'medecin', 1], ['couloir', 'donnees', 1], ['couloir', 'technique', 2], ['couloir', 'sas', 1],
  ['sas', 'preparation', 2, 1], ['preparation', 'etuve', 1]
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
const FP = [['hall', 'Hall d’accueil'], ['direction', 'Bureau de la directrice'], ['reception', 'Réception'], ['quai', 'Quai de livraison'], ['couloir', 'Couloir arrière'], ['medecin', 'Bureau du médecin'], ['donnees', 'Salle des données'], ['technique', 'Salle des machines'], ['sas', 'Sas'], ['preparation', 'Salle de préparation'], ['etuve', 'Chambre tiède']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['barnabe', 'quentin'],
  intro: 'Jeudi 14 novembre, de 22 h 40 à 23 h 10 : où était **vraiment** chacun ? Suivez les gens, pas les badges.',
  people: [['barnabe', 'Barnabé Cordier (la victime)'], ['quentin', 'Dr Quentin Kerloch'], ['noemie', 'Noémie Valmy'], ['sacha', 'Sacha Rozier'], ['felicie', 'Félicie Boissière'], ['leandre', 'Léandre Dubreuil'], ['gisele', 'Gisèle Castan'], ['tancrede', 'Tancrède Lorme']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    barnabe: row(['preparation', 'preparation', 'etuve', 'etuve'], {
      '22:40': [pr('preparation', 2, 'il est entré à 22 h 05 et n’en est jamais ressorti : il porte encore la blouse n° 2 855 (B02, B09).')],
      '22:50': [pr('preparation', 2, 'à 22 h 52, il sort un tube du froid (A03, A08).')],
      '23:00': [pr('etuve', 2, 'la porte de la chambre tiède s’est ouverte à 22 h 56, pendant deux minutes (B08).')],
      '23:10': [pr('etuve', 2, 'la chambre tiède ne se rouvre pas avant 23 h 38 : il y est déjà. Seul son badge est « sorti » (B08, B04).')]
    }, { '23:10': cl('reception', 'le rapport et les deux témoins') }),
    quentin: row(['couloir', 'preparation', 'preparation', 'medecin'], {
      '22:40': [pr('couloir', 2, 'le badge 00 entre dans la zone à 22 h 41 (B02), et le test ADN dit qui portait le masque.', ['adn_quentin']), pr('couloir', 3, 'le badge 00 sort de la boîte rouge juste avant 22 h 41, avec sa clé (B02, C07).')],
      '22:50': [pr('preparation', 2, 'son souffle est dans le masque de la blouse n° 2 857.', ['adn_quentin']), pr('preparation', 3, 'le badge 00 est dans la zone (B02), et l’hôpital écoute de la musique (C13).')],
      '23:00': [pr('preparation', 2, 'le message de 23 h 01 part de la tablette (B12), et son masque dit qu’il est là.', ['adn_quentin']), pr('preparation', 3, 'le message de 23 h 01 part de la tablette (B12), et le badge 00 est encore dans la zone (B02).')],
      '23:10': [pr('medecin', 3, 'il a repris l’hôpital à 23 h 06, sur le poste 30 03, et raccroché à 23 h 08 (C13).')]
    }, { '22:40': cl('medecin', 'son audition'), '22:50': cl('medecin', 'son audition'), '23:00': cl('medecin', 'son audition') }),
    noemie: row(['reception', 'reception', 'reception', 'reception'], {
      '22:40': [pr('reception', 3, 'elle lit un tube toutes les deux minutes, avec son badge (C13).')], '22:50': [pr('reception', 3, 'elle lit un tube toutes les deux minutes, avec son badge (C13).')],
      '23:00': [pr('reception', 3, 'elle lit un tube toutes les deux minutes, avec son badge (C13).')], '23:10': [pr('reception', 3, 'personne d’autre n’est entré à la réception (C12), et le badge y est présenté.')]
    }, all(() => cl('reception', 'son audition', 2))),
    sacha: row(['quai', 'quai', 'quai', 'quai'], {
      '22:40': [pr('quai', 3, 'la caméra le voit partir à 22:33 et revenir à 23:12 (C12).')], '22:50': [pr('quai', 2, 'il signe le bon de livraison à 22:49 (B13).')],
      '23:00': [pr('quai', 3, 'la caméra le voit partir à 22:33 et revenir à 23:12 (C12).')], '23:10': [pr('quai', 3, 'la caméra ne le voit revenir qu’à 23:12 (C12).')]
    }, all(() => cl('quai', 'son interrogatoire'))),
    felicie: row(['direction', 'direction', 'direction', 'direction'], all(() => [pr('direction', 3, 'elle parle à neuf personnes, en vidéo, et sa porte ne s’ouvre pas (C13, C12).')]), all(() => cl('direction', 'son audition', 2))),
    leandre: row(['quai', 'quai', 'hall', 'hall'], {
      '22:40': [pr('quai', 3, 'il part vers le quai à 22:38, en longeant le mur (C12).')], '22:50': [pr('quai', 2, 'il ouvre la grille du quai à 22:49 (B13).')],
      '23:00': [pr('hall', 3, 'il revient au comptoir à 22:58 (C12).')], '23:10': [pr('hall', 2, 'il salue un bip, au micro du comptoir (B03).')]
    }, all((s) => cl(s < '23:00' ? 'quai' : 'hall', 'son audition', 2))),
    gisele: row(['technique', 'technique', 'technique', 'technique'], {
      '22:40': [pr('technique', 3, 'elle chante, de 22:40 à 23:08 (C01).')], '22:50': [pr('technique', 3, 'elle chante, de 22:40 à 23:08 (C01).')], '23:00': [pr('technique', 3, 'elle chante, de 22:40 à 23:08 (C01).')],
      '23:10': [pr('technique', 3, 'elle vient de saluer ses moteurs, à 23:08 (C01). Personne ne l’a vue monter.')]
    }, all(() => cl('technique', 'son audition', 2))),
    tancrede: row(['donnees', 'donnees', 'donnees', 'donnees'], all(() => [pr('donnees', 3, 'la porte de la salle des données ne s’ouvre pas de 21:12 à 23:41 (C13).')]), all(() => cl('donnees', 'son audition', 2)))
  }
};

// ---------- Confrontations ----------
const TOT = 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).';
export const confront = [
  { id: 'bonsoir', act: 2, a: 'leandre', b: 'noemie', title: 'Léandre Dubreuil face à Noémie Valmy : qui a vu monsieur Cordier ?',
    intro: 'Les deux témoins de 23 h 10, assis côte à côte. Ils se connaissent bien : elle lui porte son café tous les soirs, et elle pose toujours la tasse au même endroit. Elle n’a jamais dit pourquoi. Lui non plus.',
    outro: 'Il se lève, et il cherche la porte. Elle lui prend le bras, sans rien dire, comme si c’était elle qui avait besoin d’aide.',
    tooEarly: TOT,
    rounds: [
      { a: 'Je l’ai vu ! Il était en blouse, avec son masque.', b: 'Je l’ai vu aussi. Avec son gilet vert, bien fermé.',
        opts: [
          { t: 'L’un de vous porte des lunettes ?', reply: [L('leandre', 'Je les ai laissées… quelque part.'), L('noemie', '[Elle ferme les yeux.]')] },
          { t: 'Une blouse, ou un gilet vert ? On ne porte pas les deux (B05, B06).', ok: true, sets: ['bonsoir_gilet'], reply: [L('leandre', 'Un gilet ? Ah, oui. Un gilet. Par-dessus la blouse.'), L('noemie', 'Non… Il n’avait pas de blouse.', true)] },
          { t: 'Vous êtes sûrs que c’était jeudi ?', reply: [L('leandre', 'Le jeudi, il y a de la mus… Oui. C’était jeudi.')] }
        ] },
      { a: 'En tout cas, je lui ai dit bonsoir.', b: 'Oui, ça, c’est vrai. Je l’ai entendu.',
        opts: [
          { t: 'Et lui, qu’a-t-il répondu ? Au micro, il n’y a rien (B03).', ok: true, sets: ['bonsoir_silence'], reply: [L('noemie', 'Rien. … Il n’a rien répondu.'), L('leandre', 'Il répond toujours, d’habitude. « Bonsoir, monsieur Dubreuil. » Il est le seul à dire monsieur.', true)] },
          { t: 'C’était un beau bonsoir ?', reply: [L('leandre', 'Un très beau bonsoir. J’y mets toujours du cœur.')] },
          { t: 'Vous dites bonsoir à tout le monde ?', reply: [L('leandre', 'À tout ce qui fait bip.')] }
        ] },
      { a: 'Bon. J’ai peut-être mal regardé.', b: 'Moi aussi.',
        opts: [
          { t: 'Vous mentez tous les deux !', reply: [L('noemie', '[Elle pleure. Léandre lui tend un mouchoir. Il le tend à la lampe.]')] },
          { t: 'Il était mort depuis dix-huit minutes. Aucun de vous n’a pu le voir.', ok: true, requires: ['z:heure'], sets: ['bonsoir_ok'], reply: [L('leandre', 'Mort ? … Alors, à qui est-ce que j’ai souhaité bonne nuit ?'), L('noemie', 'Dix-huit minutes… Mais il m’a écrit à 23 h 01 !', true)] },
          { t: 'Ce n’est pas grave.', reply: [L('noemie', 'Si. Je crois que si.')] }
        ] }
    ] },
  { id: 'service', act: 3, a: 'sacha', b: 'noemie', title: 'Sacha Rozier face à Noémie Valmy : le service rendu',
    intro: 'Il a de l’encre jaune sur les doigts. Elle a une main sur la poche de sa blouse, comme si quelque chose allait s’en échapper. On l’accuse depuis 23 h 38. Elle sait depuis 23 h 38 que ce n’est pas lui.',
    outro: 'Elle pose le badge sur la table. Il est tout petit. Sacha le tourne, pour que la photo soit dans le bon sens. « Il aurait détesté ça, dit-il. Être posé de travers. »',
    tooEarly: TOT,
    rounds: [
      { a: 'La machine dit qu’il est sorti, puis revenu. Moi, je n’ai vu personne. Je commence à croire la machine.', b: 'Les machines… ça se trompe.',
        opts: [
          { t: 'Celle-ci ne s’est pas trompée. On lui a présenté un badge sans personne autour (B04, B12).', ok: true, requires: ['z:sortie'], sets: ['service_badge'], reply: [L('sacha', 'Sans personne ? Mais qui ferait ça ?'), L('noemie', '… Quelqu’un qui veut rendre service.', true)] },
          { t: 'Sacha, êtes-vous sûr d’avoir été seul ?', reply: [L('sacha', 'J’étais sûr. Maintenant, je suis fatigué.')] },
          { t: 'Il faudrait changer cette machine.', reply: [L('noemie', 'Oui ! Voilà ! Il faudrait la changer.')] }
        ] },
      { a: 'Noémie, si tu sais quelque chose… Je risque la prison. Pardon d’insister.', b: '[Elle serre sa poche.]',
        opts: [
          { t: 'Videz vos poches, tous les deux.', reply: [L('sacha', '[Il sort un feutre jaune. Il devient rouge.]'), L('noemie', '[Elle sort un ticket de cantine.]')] },
          { t: 'Noémie, pourquoi votre machine s’arrête-t-elle de 23 h 07 à 23 h 13 (C13) ?', ok: true, sets: ['service_pause'], reply: [L('noemie', 'Parce que j’étais à la borne. Avec son badge. Il me l’avait demandé, Sacha ! Il avait les mains pleines !'), L('sacha', '… C’est toi qui l’as fait sortir.', true)] },
          { t: 'Vous le laissez accuser depuis cinq heures.', reply: [L('noemie', 'Je sais. J’ai compté chaque minute.')] }
        ] },
      { a: 'Pourquoi tu ne l’as pas dit ?', b: 'Parce qu’il était mort, et que je l’avais aidé à avoir l’air vivant.',
        opts: [
          { t: 'Vous êtes complice d’un meurtre.', reply: [L('sacha', 'Ne lui dites pas ça. Pas comme ça.')] },
          { t: 'Vous auriez dû réfléchir.', reply: [L('noemie', 'On m’a toujours dit que je réfléchissais trop. La seule fois où je ne l’ai pas fait…')] },
          { t: 'Le message n’était pas de lui. Il vous vouvoyait, et il écrivait en majuscules (B12). On s’est servi de vous.', ok: true, sets: ['service_libre'], reply: [L('noemie', '« Stp. » Il n’aurait jamais écrit « stp ».'), L('sacha', 'Il aurait écrit : « MADEMOISELLE VALMY, SI CELA NE VOUS DÉRANGE PAS. » [Ils rient, tous les deux, et puis ils ne rient plus.]', true)] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Anatole Ferréol, avocat de la défense', bonus: 3,
  intro: 'Le tribunal de Montcerny siège dans le hall du laboratoire, entre la plante et la machine à café. Me Anatole Ferréol a posé son dossier sur le comptoir de Léandre Dubreuil, qui l’a salué trois fois. Quatre objections : répondez avec les bonnes pièces.',
  outro: 'La juge referme le dossier. « Les preuves concordent. » Me Anatole Ferréol range ses lunettes. En passant devant la plante, il se penche et lit l’étiquette. Il hésite. Il regarde autour de lui. Puis on l’entend dire, tout bas : « Bonjour. »',
  rounds: [
    { objection: '« Mon client était au téléphone. Trente-deux minutes. C’est sur la facture ! »',
      opts: [
        { t: 'Les factures mentent.', reply: [L('avocat', 'Dites cela à ma compagnie d’électricité.')] },
        { t: 'Vingt-huit de ces trente-deux minutes, c’était de la musique (C13).', ok: true, reply: [L('avocat', 'De la musique ? … Quelle musique ? Une valse ? Oh. Je retire. Je connais cette valse.')] },
        { t: 'Il aurait pu téléphoner en marchant.', reply: [L('avocat', 'Avec un poste fixe ? Et un très long fil, alors.')] }
      ] },
    { objection: '« Il y a deux clés de la boîte rouge. Pourquoi pas celle de Mme Boissière ? »',
      opts: [
        { t: 'Elle est trop occupée.', reply: [L('avocat', 'On trouve toujours un quart d’heure pour ce qui compte.')] },
        { t: 'Elle a l’air honnête.', reply: [L('avocat', 'Tout le monde a l’air honnête, sous des néons.')] },
        { t: 'Sa clé n’a pas quitté le coffre depuis mars, et il y a du plomb frais sur celle du docteur (C07).', ok: true, reply: [L('avocat', 'De la poussière sur l’une, du plomb sur l’autre. … J’aurais préféré l’inverse.')] }
      ] },
    { objection: '« Barnabé Cordier est sorti à 23 h 10 ! Deux témoins ! Une machine ! »',
      opts: [
        { t: 'C’est son badge qui est sorti : 12 grammes, par le tiroir (B04, A06). La porte de la zone, elle, est restée fermée (B02).', ok: true, reply: [L('avocat', 'Douze grammes. C’est peu, pour un témoin principal. Je n’insiste pas.')] },
        { t: 'Les témoins étaient fatigués.', reply: [L('avocat', 'Moi aussi, et je suis très fiable.')] },
        { t: 'Il est peut-être sorti deux fois.', reply: [L('avocat', 'Vous m’aidez beaucoup. Continuez.')] }
      ] },
    { objection: '« Mon client ne connaît les malades que par leur numéro. Pourquoi aurait-il touché à deux boîtes ? »',
      opts: [
        { t: 'Par erreur, sans doute.', reply: [L('avocat', 'Merci. Pas d’autre question. … C’est à moi de le dire ? Alors je le dis.')] },
        { t: 'Le numéro d’urgence de la malade 117, c’est son portable (C08, A06). Et il a noté les deux lettres dans son agenda (C05).', ok: true, reply: [L('avocat', '[Il relit la fiche. Il regarde son client. Il range son stylo.] J’ai une fille aussi. Je n’ai plus d’objection.')] },
        { t: 'Il n’aime pas le chiffre 118.', reply: [L('avocat', 'C’est noté. Au crayon.')] }
      ] }
  ]
};

// ---------- Film : la nuit rejouée ----------
const F = (t, k, tags, narr) => ({ t, ill: 'da_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête de l’équipe d’inspection. Les étiquettes sont de Barnabé Cordier. Les soleils sont de Sacha Rozier.', witnesses: [],
  frames: [
    F('Lundi 2 septembre, 8 h', 'echange', ['acc:pourquoi', 'hint:courbes'], 'Le docteur Kerloch décolle deux étiquettes, et il les recolle à l’envers. 117 devient 118. Il est sûr de lui : A, c’est la première lettre, donc c’est la meilleure. Il vient de prendre à sa fille ce qu’il croit lui donner.'),
    F('Lundi 21 octobre, 8 h', 'repare', ['acc:pourquoi', 'hint:courbes'], 'Barnabé Cordier remet chaque chose à sa place, bien droite. Il ne dit rien à personne. Dans une cuisine de Montcerny, quelques jours plus tard, une jeune fille ouvre un pot de confiture. Toute seule.'),
    F('Jeudi 14 novembre, 18 h', 'etiquette', ['acc:pourquoi', 'hint:plaque'], 'Une étiquette, recto et verso. Devant : « Je sais, pour 117. » Derrière, trois mots en code. Le docteur lit le devant. Il froisse le tout. Le dos tombe dans la corbeille sans avoir été lu.'),
    F('Jeudi 14 novembre, 22 h 40', 'boite', ['acc:qui', 'hint:secours', 'hint:blouses', 'frise:quentin:22:40'], 'À l’hôpital, une infirmière écoute une valse. Dans le couloir arrière, une clé tourne dans une boîte rouge. Le badge n° 00 n’a pas de nom, pas de photo. C’est le badge de personne.'),
    F('Jeudi 14 novembre, 22 h 43', 'visite', ['acc:qui', 'acc:ou', 'hint:secours', 'frise:barnabe:22:40', 'frise:quentin:22:50'], '« Ah, monsieur le docteur. Vous êtes en avance. » Sous son masque, Barnabé sourit. On ne voit pas un sourire, sous un masque. Il montre le douzième flacon : il finit, et il est à lui.'),
    F('Jeudi 14 novembre, 22 h 52', 'piqure', ['acc:quand', 'acc:comment', 'acc:ou', 'hint:heure', 'hint:arme', 'frise:barnabe:22:50'], 'Il sort un tube du froid. « Avez-vous lu le dos ? » demande-t-il. Il n’a pas le temps d’entendre la réponse. Le tube reste sur la table. Moins quatre-vingts. Moins soixante-dix-huit. Il commence à compter les minutes, tout seul.'),
    F('Jeudi 14 novembre, 22 h 56', 'etuve', ['acc:mise', 'hint:details', 'hint:chaud', 'frise:barnabe:23:00'], 'La chambre tiède reste ouverte deux minutes. Les petites cellules n’aiment pas ça. Deux lignes bleues s’arrêtent au pied des étagères. Ici, rien ne refroidit : ni le café, ni les gens.'),
    F('Jeudi 14 novembre, 23 h 01', 'tablette', ['acc:mise', 'acc:complice', 'hint:passe', 'hint:sortie', 'frise:quentin:23:00'], '« Passe-le à ta borne stp. » Il signe « B.C. ». Il a oublié les majuscules, et le « mademoiselle ». Il a oublié que Barnabé Cordier était poli.'),
    F('Jeudi 14 novembre, 23 h 03', 'tiroir', ['acc:mise', 'hint:passe'], 'Le tiroir se referme sur douze grammes. Il a bien plié le cordon. Il fait toujours tout avec soin. Dans une minute, il aura retiré sa blouse, et il aura oublié son masque dedans.'),
    F('Jeudi 14 novembre, 23 h 05', 'grille', ['acc:comment', 'hint:arme'], 'Deux petits bruits, sous une grille. En bas, une dame chante La Traviata pour trois moteurs. Elle croit qu’on lui jette des tomates. Elle reprend au début. C’est la seule qui ait entendu tomber la preuve.'),
    F('Jeudi 14 novembre, 23 h 10', 'bip', ['acc:complice', 'hint:vu', 'hint:sortie', 'frise:barnabe:23:10', 'frise:quentin:23:10'], 'Bip. « Bonsoir, monsieur Cordier ! » dit Léandre Dubreuil. Devant la borne, il n’y a que Noémie Valmy, un badge à la main, contente d’avoir rendu service. C’est la dernière fois de la nuit qu’elle sourit.'),
    F('Vendredi 15 novembre, 6 h', 'matin', ['chrono'], 'Les portes s’ouvrent. Le camion repart à vide. Sur un chariot, 212 boîtes blanches attendent lundi. Dehors, il fait encore nuit. Dedans, sous les couvercles, il y a 212 soleils.')
  ]
};

// ==================== CONTENU CONNECTÉ ====================
// 1. Test ADN express : une seule cartouche pour toute la partie.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le masque du sas', item: 'masque', delay: 12, cost: 10, power: 'morgue',
    intro: 'L’automate du laboratoire n’a plus qu’une seule cartouche. Il peut comparer la salive du masque à **une seule personne** : résultat en 12 minutes. Le masque était roulé dans la blouse n° 2 857.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez la zone stérile.',
    candidates: [
      { id: 'quentin', name: 'Dr Quentin Kerloch', sub: 'Médecin (a une clé de la boîte rouge)', match: true, sets: ['adn_quentin'], result: '**Correspondance.** C’est la salive du docteur Kerloch. Il a parlé dans ce masque pendant plusieurs minutes. Dans une zone où, dit-il, il n’avait jamais mis un pied.' },
      { id: 'felicie', name: 'Félicie Boissière', sub: 'Directrice (a une clé de la boîte rouge)', result: `${no} Félicie Boissière a parlé toute la soirée, mais à neuf messieurs, et sans masque.` },
      { id: 'sacha', name: 'Sacha Rozier', sub: 'Préparateur de nuit', result: `${no} Sacha Rozier demande pardon pour le dérangement.` },
      { id: 'noemie', name: 'Noémie Valmy', sub: 'Technicienne de réception', result: `${no} L’automate signale en revanche une trace de chocolat sur l’échantillon de référence.` },
      { id: 'gisele', name: 'Gisèle Castan', sub: 'Technicienne de l’air', result: `${no} Gisèle Castan a une voix qui aurait percé le masque.` },
      { id: 'barnabe', name: 'Barnabé Cordier', sub: 'La victime', result: `${no} Barnabé Cordier porte toujours le sien. Il y a collé une étiquette : « Masque ».` }
    ] }
];

// 2. Réalité augmentée : la salle de préparation telle qu'elle était à 23 h, vue par la caméra de la hotte.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 500 et 2500, y = 375 et 625.
export const ar = [
  { id: 'preparation', act: 2, title: 'Réalité augmentée — la salle de préparation, à 23 h', w: 3000, h: 1000, vw: 1000, fov: 120, at: 'Caméra de la hotte — jeudi 14 novembre, 23:00', atShort: 'À 23 h',
    intro: 'Vous êtes debout au milieu de la salle de préparation. Pointez votre téléphone (ou faites glisser), et passez d’aujourd’hui à jeudi, 23 h. Les étiquettes n’ont pas bougé.',
    now: { ill: 'da_ar', params: { t: 'now' } }, then: { ill: 'da_ar', params: { t: 'then' } },
    hot: [
      { id: 'tiroir', x: 620, y: 470, r: 66, key: true, label: 'Le tiroir de passage', text: 'Il est ouvert, et vide. À 23 h, rien n’est encore parti vers la réception. Dans trois minutes, il pèsera **douze grammes**.', sets: ['ar_tiroir'] },
      { id: 'silhouette', x: 960, y: 480, r: 96, key: true, label: 'Devant la tablette', text: '**Quelqu’un tape un message.** Blouse, masque, charlotte : on ne voit pas son visage. Dans son dos, un numéro : 2 857. Et sous le bord des sabots, quelque chose brille : du cuir noir, bien ciré.', sets: ['ar_silhouette'] },
      { id: 'badge', x: 1190, y: 580, r: 52, key: true, label: 'Sur la table, un badge', text: 'Un badge avec une photo : des lunettes épaisses. **Il est posé là, sans son propriétaire**, le cordon bien plié.', sets: ['ar_badge'] },
      { id: 'tube', x: 1440, y: 560, r: 52, key: true, label: 'Un tube, tout seul', text: 'Son étiquette-thermomètre marque **−64 °C**. Il était à −80 huit minutes plus tôt. Deux degrés par minute : le compte est bon.', sets: ['ar_tube'] },
      { id: 'congelateur', x: 1760, y: 470, r: 90, label: 'Le congélateur', text: 'La porte est bien fermée. Il l’a refermée avant de se retourner. Il ne perdait jamais un degré.', sets: ['ar_congel'] },
      { id: 'hublot', x: 2130, y: 440, r: 84, key: true, label: 'Le hublot de la chambre tiède', text: 'Derrière la vitre ronde, on devine une épaule, et une paire de lunettes épaisses. **À 23 h, il est déjà là.** Dix minutes avant de « sortir ».', sets: ['ar_hublot'] },
      { id: 'etiquette', x: 2430, y: 520, r: 60, label: 'Une étiquette, au mur', text: '« Ici, on se lave les mains. On ne s’en lave pas les mains. B. C. »', sets: ['ar_mur'] }
    ] }
];

// 3. Plan du laboratoire en 3D : le rez-de-chaussée et le sous-sol.
const Z = ['sacha', 'gisele', 'noemie', 'quentin'];
export const plan3d = [
  { id: 'valombre', act: 2, title: 'Le laboratoire en 3D', w: 600, h: 400,
    intro: 'Faites tourner le bâtiment. En rouge, le hall, filmé par une caméra. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses badges et ses portes. Le badge de secours est compté pour ceux qui ont une clé de la boîte rouge, et qui étaient libres de s’en servir.',
    labels: { legend: 'filmé par la caméra du hall', avoid: 'sans passer devant la caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé', hub: 'Tourner le laboratoire : pièces, portes, badges et caméra' },
    floors: [{ id: 'sous', name: 'Sous-sol' }, { id: 'rdc', name: 'Rez-de-chaussée' }],
    rooms: [
      { id: 'hall', floor: 'rdc', name: 'Hall d’accueil', short: 'Hall', x: 12, y: 150, w: 150, h: 130, cam: true },
      { id: 'direction', floor: 'rdc', name: 'Bureau de la directrice', short: 'Directrice', x: 12, y: 60, w: 72, h: 84 },
      { id: 'pharmacien', floor: 'rdc', name: 'Bureau de Barnabé Cordier', short: 'Barnabé', x: 90, y: 60, w: 72, h: 84 },
      { id: 'quai', floor: 'rdc', name: 'Quai de livraison', short: 'Quai', x: 12, y: 286, w: 150, h: 74 },
      { id: 'reception', floor: 'rdc', name: 'Réception des échantillons', short: 'Réception', x: 168, y: 60, w: 98, h: 186 },
      { id: 'preparation', floor: 'rdc', name: 'Salle de préparation', short: 'Préparation', x: 272, y: 60, w: 130, h: 130, blind: true },
      { id: 'etuve', floor: 'rdc', name: 'Chambre tiède', short: 'Chambre tiède', x: 408, y: 60, w: 130, h: 60, blind: true },
      { id: 'remplissage', floor: 'rdc', name: 'Salle de remplissage', short: 'Remplissage', x: 408, y: 126, w: 130, h: 120, blind: true },
      { id: 'sas', floor: 'rdc', name: 'Sas d’habillage', short: 'Sas', x: 272, y: 196, w: 130, h: 50, blind: true },
      { id: 'couloir', floor: 'rdc', name: 'Couloir arrière', short: 'Couloir arrière', x: 168, y: 252, w: 370, h: 34, blind: true },
      { id: 'medecin', floor: 'rdc', name: 'Bureau du médecin', short: 'Médecin', x: 168, y: 292, w: 90, h: 68 },
      { id: 'donnees', floor: 'rdc', name: 'Salle des données', short: 'Données', x: 264, y: 292, w: 118, h: 68 },
      { id: 'escalier', floor: 'rdc', name: 'Escalier', short: 'Escalier', x: 388, y: 292, w: 60, h: 68, blind: true },
      { id: 'technique', floor: 'sous', name: 'Salle des machines', short: 'Machines', x: 168, y: 230, w: 280, h: 130, blind: true }
    ],
    doors: [
      { id: 'd_dir', floor: 'rdc', a: 'direction', b: 'hall', x: 48, y: 147, who: 'all', label: 'Porte de la directrice' },
      { id: 'd_pha', floor: 'rdc', a: 'pharmacien', b: 'hall', x: 126, y: 147, who: 'all', label: 'Porte de Barnabé Cordier' },
      { id: 'd_qua', floor: 'rdc', a: 'quai', b: 'hall', x: 87, y: 283, who: 'all', label: 'Porte du quai' },
      { id: 'd_rec', floor: 'rdc', a: 'hall', b: 'reception', x: 165, y: 200, who: 'all', label: 'Porte de la réception' },
      { id: 'd_cou', floor: 'rdc', a: 'hall', b: 'couloir', x: 165, y: 268, who: 'all', label: 'Porte du couloir arrière' },
      { id: 'd_med', floor: 'rdc', a: 'couloir', b: 'medecin', x: 213, y: 289, who: 'all', label: 'Porte du médecin' },
      { id: 'd_don', floor: 'rdc', a: 'couloir', b: 'donnees', x: 323, y: 289, who: ['tancrede'], label: 'Porte de la salle des données (badge D)' },
      { id: 'd_esc', floor: 'rdc', a: 'couloir', b: 'escalier', x: 418, y: 289, who: 'all', label: 'Porte de l’escalier' },
      { id: 'd_tec', floor: 'sous', a: 'escalier', b: 'technique', x: 418, y: 326, who: 'all', label: 'Escalier du sous-sol' },
      { id: 'd_sas', floor: 'rdc', a: 'couloir', b: 'sas', x: 337, y: 249, who: Z, label: 'Porte du sas (badge Z)', note: 'ou badge de secours n° 00' },
      { id: 'd_pre', floor: 'rdc', a: 'sas', b: 'preparation', x: 337, y: 193, who: Z, label: 'Porte de la salle de préparation' },
      { id: 'd_rem', floor: 'rdc', a: 'sas', b: 'remplissage', x: 405, y: 221, who: Z, label: 'Porte de la salle de remplissage' },
      { id: 'd_prr', floor: 'rdc', a: 'preparation', b: 'remplissage', x: 405, y: 158, who: Z, label: 'Porte entre les deux salles' },
      { id: 'd_etu', floor: 'rdc', a: 'preparation', b: 'etuve', x: 405, y: 90, who: Z, label: 'Porte de la chambre tiède' },
      { id: 'd_tir', floor: 'rdc', a: 'reception', b: 'preparation', x: 269, y: 120, who: [], label: 'Tiroir de passage', note: 'trente centimètres de large : un badge y passe, pas une personne' }
    ],
    cams: [{ floor: 'rdc', x: 20, y: 160, cone: 'M20,160 L158,170 L158,276 L40,276 Z' }],
    people: [
      { id: 'quentin', name: 'Dr Quentin Kerloch' }, { id: 'felicie', name: 'Félicie Boissière' }, { id: 'sacha', name: 'Sacha Rozier' }, { id: 'noemie', name: 'Noémie Valmy' }, { id: 'gisele', name: 'Gisèle Castan' }, { id: 'tancrede', name: 'Tancrède Lorme' }
    ],
    finds: [
      { id: 'f_quentin', who: 'quentin', from: 'medecin', to: 'preparation', avoid: true, sets: ['plan_quentin'], label: 'Du bureau du médecin à la salle de préparation, sans caméra', text: 'Quatre minutes par le couloir arrière (A04). Il passe devant la boîte rouge, et il en a la clé (A06). La caméra du hall ne voit rien.' },
      { id: 'f_felicie', who: 'felicie', from: 'direction', to: 'couloir', avoid: true, none: true, sets: ['plan_felicie'], label: 'Félicie Boissière ne peut pas quitter son bureau sans être filmée', text: 'Sa seule porte donne sur le hall, juste sous la caméra. Elle a une clé de la boîte rouge, mais il faudrait d’abord sortir.' },
      { id: 'f_sacha', who: 'sacha', from: 'quai', to: 'preparation', avoid: true, none: true, sets: ['plan_sacha'], label: 'Sacha Rozier ne peut pas revenir du quai sans être filmé', text: 'Il faut traverser le hall. Il faut aussi six minutes (A04), et un camion l’attendait.' },
      { id: 'f_tiroir', who: 'noemie', from: 'reception', to: 'preparation', avoid: true, none: true, sets: ['plan_tiroir'], label: 'Le tiroir ne laisse passer personne', text: 'Trente centimètres de large (A04). Pour un tube ou un badge, c’est parfait. Pour Noémie Valmy, il faut faire le tour, par le hall.' },
      { id: 'f_tancrede', who: 'tancrede', from: 'donnees', to: 'sas', avoid: false, none: true, sets: ['plan_tancrede'], label: 'Tancrède Lorme ne peut pas entrer dans la zone', text: 'Son badge n’ouvre que la salle des données (A06). Il vit au milieu des malades, et il n’a jamais vu une boîte.' }
    ] }
];

// 4. Appel de la procureure : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la procureure', ...CO,
    intro: [L('constance', 'Valcombe. J’ai trois questions, un policier qui veut des menottes, et un café froid. Allez-y, je vous regarde à travers la vitre.')],
    outro: [L('constance', 'Bien. Continuez. … Une chose encore. Un homme qui étiquette tout ne laisse rien au hasard. S’il a donné quelque chose à quelqu’un, regardez aussi derrière.')],
    questions: [
      { q: 'L’heure. À quelle heure cet homme a-t-il cessé de travailler ?',
        opts: [
          { t: 'Vers 23 h 29, comme dans le rapport.', min: 15, reply: [L('constance', 'Avec le chiffre du verre ? J’ai un tube dans ma voiture, la légiste m’en a prêté un. Il est en plastique. Recommencez. Vous perdez un quart d’heure.')], fx: 'il faut tout recompter' },
          { t: 'À 22 h 52. Le tube est resté quarante-six minutes sur la table.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('constance', '22 h 52. Donc, à 23 h 10, c’est un mort qui sort. Et à 23 h 14, un innocent qui entre. … Là, ça devient intéressant.')], fx: '+3 pts' },
          { t: 'À 23 h 10, quand il est sorti.', pts: 5, reply: [L('constance', 'Il est sorti, il est revenu, il est mort, et son tube l’attendait ? Vérifiez.')] }
        ] },
      { q: 'La chaleur. On me dit que le corps était à 37 degrés. Qu’est-ce que j’en fais ?',
        opts: [
          { t: 'Rien : la pièce est à 37 degrés aussi.', ok: true, gain: 3, sets: ['chef_chaleur'], reply: [L('constance', 'Rien. J’aime beaucoup ce mot. Et le docteur ne l’a pas remarqué ? Un docteur ? … Je note.')], fx: '+3 pts' },
          { t: 'La mort datait de quelques minutes.', pts: 5, reply: [L('constance', 'Posez un café dans cette pièce, et rappelez-moi demain. Il sera encore bon.')] },
          { t: 'Il avait de la fièvre.', pts: 5, reply: [L('constance', 'Moi aussi, je commence.')] }
        ] },
      { q: 'La dernière. Mon policier demande s’il peut mettre Sacha Rozier contre la vitre, bien en vue. Je lui dis quoi ?',
        opts: [
          { t: 'Oui, par prudence.', pts: 8, reply: [L('constance', 'Par prudence. … Il vient de demander pardon à la vitre. Réfléchissez encore.')] },
          { t: 'Non : à 22 h 52, il était sur le quai. Rendez-lui son téléphone.', ok: true, gain: 3, min: -10, sets: ['sacha_libre'], reply: [L('constance', 'Sur le quai, avec un camion et une signature. Voilà un alibi qui pèse cent vingt kilos. Je range les menottes, et je vous rends dix minutes.')], fx: 'Sacha Rozier devient joignable, et vous regagnez dix minutes' },
          { t: 'On verra à 6 h.', pts: 2, reply: [L('constance', 'À 6 h, je l’emmène. C’est maintenant, qu’il faut voir.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['hall', 'Hall d’accueil'], ['direction', 'Bureau de la directrice'], ['quai', 'Quai de livraison'], ['couloir', 'Couloir arrière'], ['medecin', 'Bureau du médecin'], ['sas', 'Sas d’habillage'], ['preparation', 'Salle de préparation'], ['etuve', 'Chambre tiède']];
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 22 h 36 – 23 h 12', scale: 2, start: '22:36', end: '23:12',
    intro: 'Le médecin et la directrice, qui ont chacun une clé de la boîte rouge, et Sacha Rozier, que tout le monde accuse. Les trajets prennent le temps du plan (A04) : 2 minutes pour mettre la blouse et entrer, 1 minute pour ressortir.',
    cast: [{ id: 'quentin', name: 'Dr Quentin Kerloch' }, { id: 'felicie', name: 'Félicie Boissière' }, { id: 'sacha', name: 'Sacha Rozier' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { quentin: 'medecin', felicie: 'direction', sacha: 'quai' },
    tests: [
      { id: 't_quentin', c: 'quentin', goal: true, sets: ['walk_quentin'], title: 'Le docteur Kerloch peut-il être au sas à 22 h 41, dans la salle de préparation à 22 h 52, au sas à 23 h 04, et de retour dans son bureau avant la fin de l’appel, à 23 h 08 ?',
        need: [{ at: '22:41', place: 'sas' }, { at: '22:52', place: 'preparation' }, { at: '23:04', place: 'sas' }, { at: '23:08', place: 'medecin' }],
        okText: 'Possible, et sans traverser le hall. Il lui reste huit minutes, entre 22 h 43 et 22 h 52, pour parler avec Barnabé Cordier. Huit minutes pour poser une question.', koText: 'Pas réalisé dans cette scène : soyez au sas avant 22 h 41, dans la salle de préparation à 22 h 52, quittez-la vers 23 h 02, attendez 23 h 04 dans le sas, et rentrez tout droit.' },
      { id: 't_felicie', c: 'felicie', goal: false, title: 'Félicie Boissière peut-elle dire « Pas onze » dans son bureau à 22 h 52 et revenir de la salle de préparation à 22 h 53 ?',
        need: [{ at: '22:50', place: 'direction' }, { at: '22:52', place: 'preparation' }, { at: '22:53', place: 'direction' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 5 minutes à l’aller, 4 au retour, et elle parle toutes les minutes. À 22 h 52, elle défendait dix semaines d’essai. Félicie Boissière est innocente.' },
      { id: 't_sacha', c: 'sacha', goal: false, title: 'Sacha Rozier peut-il signer un bon sur le quai à 22 h 49 et être dans la salle de préparation à 22 h 52 ?',
        need: [{ at: '22:49', place: 'quai' }, { at: '22:52', place: 'preparation' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 6 minutes, et il venait de promettre un dessin au chauffeur. Sacha Rozier est innocent. Il va sûrement s’en excuser.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'quentin', act: 3, suspect: 'quentin', title: 'Interrogatoire filmé : Dr Quentin Kerloch', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le bureau du médecin, une caméra, le fauteuil des malades. Cette fois, c’est lui qui s’y assoit. Il parle d’une voix douce, comme on annonce une bonne nouvelle. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['quentin_aveu', 'quentin_attente', 'quentin_cle', 'quentin_fille'],
    deck: [['A12', 'Le compteur de blouses'], ['C08', 'La fiche de la malade 117'], ['B13', 'Le bon de livraison'], ['C13', 'Les autres machines'], ['adn_quentin', 'Résultat du test ADN'], ['B08', 'La notice de la chambre tiède'], ['C07', 'Les deux clés'], ['C01', 'Le micro des machines'],
      ['C05', 'Fouille de son bureau'], ['B03', 'Le micro du comptoir'], ['C12', 'La caméra du hall'], ['B07', 'L’audition de Gisèle Castan'], ['A11', '« La Pipette »']],
    early: [L('quentin', 'Laissez-moi finir. On écoute toujours un malade jusqu’au bout.')],
    late: [L('sys', 'Trop tard : il a déjà changé de sujet, en souriant. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Jeudi soir, un malade m’inquiétait. J’ai appelé l’hôpital depuis ce bureau, à vingt-deux heures trente-six.', lie: 'Nous avons parlé jusqu’à vingt-trois heures huit. Sans nous arrêter.', proof: ['C13'],
        bad: [L('quentin', 'C’est intéressant. Mais je vous parlais de l’hôpital.')] },
      { pre: 4, window: 9, pre_t: 'Un médecin ne doit pas approcher les médicaments. C’est la règle, et je la trouve bonne.', lie: 'Avant vingt-trois heures quarante et une, je n’étais jamais entré dans cette zone.', proof: ['C07', 'adn_quentin'],
        bad: [L('quentin', 'Je ne vois pas ce que cela dit de moi, ni de la zone.')] },
      { pre: 4, window: 9, pre_t: 'J’ai deux cent douze malades. Je les soigne tous de la même façon.', lie: 'La malade 117, pour moi, c’est un numéro. Rien de plus.', proof: ['C08', 'C05'],
        bad: [L('quentin', 'Ce n’est pas le sujet. Je vous parle de mes malades.')] }
    ],
    confession: [
      L('quentin', '… Elle m’a dit : « Papa, je n’arrive plus à boutonner mon manteau. » C’était en août. Il faisait trente degrés. Elle s’entraînait déjà pour l’hiver. Et moi, j’avais le remède dans la maison, et pas le droit de demander si elle l’avait.'),
      L('quentin', 'Une page dépassait. Trente secondes. J’ai lu « B », et j’ai su qu’elle n’avait rien. Alors j’ai échangé. Deux étiquettes. Je me suis dit : ce n’est pas voler, c’est ranger autrement. L’autre, le 118, je n’ai pas voulu savoir son nom.'),
      L('quentin', 'Jeudi, j’ai reçu le mot. « Je sais, pour 117. » J’ai pensé : ils vont arrêter l’essai, et elle n’aura plus rien, au moment où elle recommence à jouer. Je n’ai pas dormi, je n’ai pas réfléchi. J’ai ciré mes souliers. Je cire mes souliers quand j’ai peur.'),
      L('quentin', 'Il m’a demandé si j’avais lu le dos. Deux fois. Je croyais qu’il se moquait. … Vous l’avez, vous, cette étiquette ? Tournez-la. S’il vous plaît. Lisez-la-moi. [On la lui lit. Il ne dit rien. Puis, tout bas.] Il l’avait déjà sauvée. Il voulait juste me le dire.')
    ] }
];
