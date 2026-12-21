// Neige noire — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// perquisition), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la commandante,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  claire: { pitch: 1.15, rate: 1.05 }, bruno: { pitch: 0.75, rate: 0.92 }, lucas: { pitch: 1, rate: 1.12 }, mathilde: { pitch: 1.05, rate: 0.85 },
  ines: { pitch: 1.2, rate: 1.08 }, julien: { pitch: 0.85, rate: 1 }, volland: { pitch: 0.8, rate: 0.9 },
  lacaze: { name: 'Commandante Sophie Lacaze', pitch: 1.05, rate: 1.02 }, lemaitre: { name: 'Dr Paul Lemaître', pitch: 0.85, rate: 0.98 },
  garcin: { name: 'Philippe Garcin', pitch: 0.8, rate: 1.05 }, labo: { name: 'Laboratoire mobile', pitch: 1, rate: 1.05 }, lea: { name: 'Léa Fontaine (barmaid)', pitch: 1.25, rate: 1.1 },
  faivre: { name: 'Me Bertrand Faivre', pitch: 0.9, rate: 1 }, vidal: { name: 'MDL-chef Romain Vidal', pitch: 0.95, rate: 1.05 },
  avocat: { name: 'Me Anne Vasseur', pitch: 1.1, rate: 1 }, collet: { name: 'Sandrine Collet (Cimes TV)', pitch: 1.15, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'lancer les perquisitions (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez la brigade de recherches. Vous seul pouvez lancer une perquisition. Ce matin, depuis la vallée, vous avez longuement parlé au MDL-chef Vidal.',
      secret: 'Romain Vidal vous a confié au téléphone, sans l’écrire : **« À 23 h 45, quand j’ai réuni tout le monde au salon, Claire Revel ne portait qu’une seule boucle d’oreille, une perle, à l’oreille gauche. Au dîner, elle en avait deux. »**' },
    { id: 'scientifique', icon: '●', name: 'Légiste', power: ['morgue'], powerText: 'entrer dans la glacière, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous êtes l’enquêteur légiste. Vous seul entrez dans la glacière, tenez le téléphone pour le Dr Lemaître et pouvez lancer l’unique test ADN express, monté avec la dameuse.',
      secret: 'Le Dr Lemaître vous a dit au téléphone, sans l’écrire : **« Au bord de la plaie, dans les cheveux, il y a des paillettes de vert-de-gris. Ce qui a frappé est un très vieux bronze. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêtrice', power: ['proximite'], powerText: 'recevoir les confidences du personnel de l’hôtel.',
      brief: 'Le personnel vous parle volontiers. Léa Fontaine, la barmaid, a fait la saison d’été avec votre sœur.',
      secret: 'Léa Fontaine vous a confié ce matin, à voix basse : **« Quand Claire est arrivée au bar, elle m’a soufflé : “Il gèle, en bas.” Sur le moment, je n’ai pas compris. Son bureau n’est pas en bas. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les serrures, les automates, les opérateurs et les banques.',
      brief: 'Vous croisez les données : serrures, groupe électrogène, standard, banques. Ce matin, vous avez parlé au fabricant du groupe électrogène.',
      secret: 'Le fabricant vous a confirmé : **en mode AUTO, ce groupe démarre en dix secondes même par moins trente, et une sonde de température ne peut pas l’en empêcher. Seul le passage en mode MANUEL, au tableau, bloque le démarrage.**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Réouverture de la route', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant la réouverture de la route, à 18 h, avec des événements (appel de la commandante, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'Le chasse-neige ouvre la route à 18 h : ensuite, chacun pourra redescendre. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant la réouverture de la route',
  end: { short: 'Route rouverte', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : la route a rouvert, les clients sont redescendus, et la co-gérante a eu le temps de prendre un avocat et de préparer sa défense.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : des personnes que vous avez aidées reviennent. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' },
    { ep: 2, title: 'Épisode 2 — La Servante' },
    { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' },
    { ep: 5, title: 'Épisode 5 — Hors antenne' }
  ],
  bonus: [{ if: 'ep5:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan de l'hôtel ----------
export const map = {
  title: 'L’Hôtel du Grand Védrel', w: 1000, h: 680, ill: 'nn_carte',
  places: [
    { id: 'reception', name: 'Hall et réception', short: 'Réception', icon: '⌂', x: 470, y: 560, sub: 'Comptoir du veilleur, ascenseur', pieces: ['A06', 'A14', 'B06', 'B09'],
      desc: 'Le comptoir de bois sombre, la main courante ouverte, la clé de l’ascenseur sur son crochet. En face, à quatre mètres, la porte de l’escalier de service.' },
    { id: 'bar', name: 'Bar-salon', short: 'Bar', icon: '☕', x: 250, y: 540, sub: 'Cheminée, caisse du bar', pieces: ['B05', 'B07'],
      desc: 'Fauteuils de cuir, cheminée, bougies à moitié consumées sur toutes les tables.',
      actions: [{ id: 'lea', label: 'Parler à Léa Fontaine, la barmaid', name: 'Léa Fontaine', kind: 'meet', when: { act: 1 }, sets: ['lea_bar'], feed: 'a parlé à la barmaid',
        lines: [L('lea', 'Pendant le noir ? On était une dizaine, M. Ancel racontait ses crevasses. La patronne, non : elle est arrivée après, quand la lumière est revenue. Avec une frontale. Elle a ouvert la caisse comme si de rien n’était.')] }] },
    { id: 'bureau', name: 'Bureau de direction', short: 'Bureau', icon: '▣', x: 680, y: 540, sub: 'Coffre, armoire à clés', pieces: ['B08', 'C13'],
      desc: 'Un bureau de chêne, l’armoire à clés vitrée, le coffre encore ouvert sous scellé. Le poste téléphonique n° 4.' },
    { id: 'cuisine', name: 'Cuisine', short: 'Cuisine', icon: '♨', x: 140, y: 400, sub: 'Chef Raymond Pujol', pieces: ['A10'],
      desc: 'Des marmites qui fument, le chef qui jure. Une lampe torche est restée posée sur l’étagère des épices.' },
    { id: 'skis', name: 'Local à skis', short: 'Skis', icon: '⛷', x: 470, y: 250, sub: 'Scène du crime (réalité augmentée)', pieces: ['A01', 'A03', 'A12'],
      desc: 'Râteliers, établi de fartage, un crochet vide au mur. Les clients ont repris leurs skis ce matin : tout a bougé. Pointez votre téléphone pour revoir la pièce telle qu’elle était la nuit du crime (écran « Réalité augmentée »).' },
    { id: 'escalier', name: 'Escalier de service', short: 'Escalier', icon: '⇵', x: 620, y: 360, act: 2, sub: 'Dans le noir', pieces: ['B10'],
      desc: 'Un escalier de béton du hall au sous-sol. La lumière ne s’allume plus depuis la nuit. Prenez votre lampe.' },
    { id: 'groupe', name: 'Local du groupe électrogène', short: 'Groupe', icon: '⚡', x: 290, y: 230, act: 2, sub: 'Tableau général', pieces: ['B02', 'B11'],
      desc: 'Le groupe électrogène ronronne. Sur le mur, le tableau général et son sélecteur AUTO / MANUEL.' },
    { id: 'atelier', name: 'Atelier technique', short: 'Atelier', icon: '⚒', x: 760, y: 230, act: 2, sub: 'Perquisition minutée', lock: { flag: 'z:manuel', text: 'Il faut un mandat : résolvez l’énigme « Le sélecteur » (acte II).' }, pieces: ['A08', 'B04'],
      desc: 'Établi, étaux, séchoir à gants du personnel, poste téléphonique n° 9. Bruno Sarrazin vous regarde entrer, sans un mot.' },
    { id: 'chambre7', name: 'Chambre 7 (Philippe Garcin)', short: 'Ch. 7', icon: '⌘', x: 860, y: 420, act: 2, sub: 'Serviette, carnet', lock: { item: 'cle7', text: 'La chambre 7 est fermée à clé. La clé est dans la poche de Philippe Garcin, dans la glacière.' }, pieces: ['B12', 'B13'],
      desc: 'Une valise ouverte, une serviette de cuir, un carnet sur la table de nuit, les chaussures de ski alignées.' },
    { id: 'appartement', name: 'Logement de Claire Revel', short: 'Claire', icon: '⌂', x: 840, y: 100, act: 3, sub: 'Perquisition', pieces: ['C05', 'C12'],
      desc: 'Deux pièces mansardées au 2e, une coupelle de bijoux sur la commode, un gilet rouge sur une chaise.' },
    { id: 'combles', name: 'Combles (chambres du personnel)', short: 'Combles', icon: '⌂', x: 470, y: 90, sub: 'Chambre de Lucas Morand', pieces: ['B04'],
      desc: 'Un couloir étroit sous le toit, le poste téléphonique n° 21 au mur. Dans sa chambre, Lucas Morand attend, un sac de randonnée prêt.' },
    { id: 'glaciere', name: 'Ancienne glacière', short: 'Glacière', icon: '✚', x: 140, y: 120, sub: 'Réservé au Légiste', lock: { role: 'morgue', text: 'Accès réservé au Légiste.' }, pieces: ['A02', 'B01'],
      desc: 'Une cave voûtée, glaciale, où l’on gardait la glace du lac autrefois. Le corps repose sous un drap.' },
    { id: 'vallee', name: 'Bourg-Vallin (par téléphone)', short: 'Vallée', icon: '★', x: 880, y: 620, sub: 'Opérateur, presse, hôpital', pieces: ['A09', 'A11', 'C02'],
      desc: 'La compagnie de gendarmerie, l’hôpital, la banque : tout ce qui est en bas, au bout de la route fermée.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, perquisition ----------
export const scenes = [
  { id: 'groupe', act: 2, place: 'groupe', title: 'Le local du groupe électrogène', ill: 'nn_groupe', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'selecteur', x: 640, y: 300, r: 22, zoom: 3, label: 'Le sélecteur AUTO / MANUEL', text: 'Un gros bouton rotatif. On ne le tourne pas par accident : il faut le pousser, puis le tourner d’un quart de tour.', sets: ['selecteur_dur'] },
      { id: 'disjoncteur', x: 800, y: 260, r: 30, zoom: 2, label: 'La manette du disjoncteur général', text: 'Une manette rouge, à hauteur d’homme, marquée « COUPURE GÉNÉRALE ». Elle a été baissée, puis relevée.', sets: ['manette'] },
      { id: 'thermometre', x: 160, y: 140, r: 20, zoom: 3, label: 'Le thermomètre du local', text: 'Il marque 12 °C. Le minimum de la nuit, sur l’aiguille noire : 11 °C. Rien, ici, n’a pu geler.', sets: ['local_chaud'] },
      { id: 'groupe', x: 330, y: 420, r: 60, zoom: 2, label: 'Le groupe électrogène', text: 'Un moteur de la taille d’une voiture. Quand il tourne, on ne s’entend plus parler.' },
      { id: 'casque', x: 880, y: 470, r: 18, zoom: 3, label: 'Le casque antibruit', text: 'Accroché à un clou, étiqueté « B. S. ». À côté, une lampe frontale, pile neuve.' }
    ] },
  { id: 'escalier', act: 2, place: 'escalier', dark: true, beam: 15, title: 'L’escalier de service, dans le noir', ill: 'nn_escalier', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'perle', x: 420, y: 520, r: 16, label: 'Un éclat blanc sur une marche', text: 'Coincée contre la contremarche : une **perle blanche sur un crochet d’or tordu**, comme arraché. Placée sous scellé « perle ».', item: 'perle' },
      { id: 'fibre', x: 720, y: 300, r: 18, label: 'Un fil rouge sur la rampe', text: 'Accrochée à une écharde de la rampe en bois, une fibre de laine rouge, très fine et duveteuse : du mohair.', sets: ['fibre_rampe'] },
      { id: 'hublot', x: 860, y: 110, r: 24, label: 'Le hublot de la porte du haut', text: 'Par le hublot, on voit le comptoir de la réception, en plein. Avec la lumière, personne ne passe cette porte sans être vu.', sets: ['hublot'] },
      { id: 'interrupteur', x: 160, y: 300, r: 20, label: 'L’interrupteur de la minuterie', text: 'On l’enfonce : rien. La minuterie a sauté au retour du courant, à 22 h 58, et personne ne l’a réarmée.', sets: ['minuterie'] }
    ] },
  { id: 'atelier', act: 2, place: 'atelier', title: 'Perquisition — l’atelier technique', ill: 'nn_atelier', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Bruno Sarrazin a appelé un avocat par téléphone. Vous avez le temps légal : 5 minutes.', closed: 'L’avocat, au téléphone, a exigé la fin de la perquisition. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'sechoir', x: 180, y: 300, r: 30, zoom: 2, label: 'Le séchoir à gants', text: 'Six paires de gants sur les tiges. Une étiquette « L. MORAND » sur une tige **vide** : la paire n’est plus là.', sets: ['sechoir_vide'] },
      { id: 'boite', x: 620, y: 440, r: 16, zoom: 3, label: 'Une boîte de fusibles sous l’établi', text: 'Sous les fusibles : **soixante billets de 50 €**, 3 000 €, encore entourés de la bande du coffre.', sets: ['billets_atelier'] },
      { id: 'telephone', x: 840, y: 250, r: 18, zoom: 3, label: 'Le poste téléphonique n° 9', text: 'Touche « bis » : le dernier numéro composé de ce poste est le **4**, le bureau de direction.', sets: ['bis_poste4'] },
      { id: 'photo', x: 420, y: 150, r: 24, zoom: 2, label: 'Une photo punaisée', text: 'Un homme jeune et barbu tient par la main une fillette en combinaison rouge, sur la piste. Au dos : « Bruno et Claire, 1993 ».' },
      { id: 'cahier', x: 330, y: 430, r: 18, zoom: 3, label: 'Le cahier d’entretien', text: 'Ouvert à la page du 12 février : « Essai du groupe OK, 9 s. Sonde OK. » Même écriture que la main courante du matériel.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'sonnaille', act: 1, name: 'Grande sonnaille (scellé « sonnaille »)', desc: 'Sonnaille de bronze de 2,6 kg, collier de cuir clouté. Relevée en réalité augmentée au local à skis.' },
  { id: 'telephone', act: 1, name: 'Téléphone de Philippe Garcin', desc: 'Portable trouvé au sol du local à skis, écran fissuré.' },
  { id: 'cle7', act: 1, name: 'Clé de la chambre 7', desc: 'Clé à pompon de bois, trouvée dans la poche de Philippe Garcin.' },
  { id: 'perle', act: 2, name: 'Perle', desc: 'Perle blanche sur un crochet d’or tordu, trouvée dans l’escalier de service.' }
];

export const lab = [
  { item: 'sonnaille', act: 1, delay: 8, title: 'Sonnaille', sets: ['fibres_sangle'], result: 'Le bronze a été essuyé. Pris dans les clous du **collier de cuir**, des **fibres de mohair rouge** ; sur le cuir, une trace de contact exploitable pour le **test ADN express** (un seul test possible).' },
  { item: 'telephone', act: 1, delay: 6, title: 'Téléphone', sets: ['tel_message'], result: 'Dernier appel : 22:49 vers Me Faivre, renvoyé sur sa messagerie. L’appel s’est coupé quand le téléphone a heurté le sol : l’écran s’est fissuré à la même seconde.' },
  { item: 'perle', act: 2, delay: 5, title: 'Perle', sets: ['perle_arrachee'], result: 'Perle de culture de 8 mm, crochet d’or 18 carats, tordu et ouvert : **arrachée**, pas décrochée. Une fibre de mohair rouge est coincée dans le crochet.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Philippe Garcin', docName: 'Dr Paul Lemaître, hôpital de Bourg-Vallin', from: 'Bourg-Vallin ; vous tenez le téléphone dans la glacière', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'nn_body', w: 1000, h: 640,
    intro: [L('lemaitre', 'Bonjour. Je vous vois, et lui aussi. La route est fermée, alors c’est vous qui serez mes mains. J’ai le temps pour quatre examens avant le parquet : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'La tête', key: true, sets: ['plaie_ronde'], lines: [L('lemaitre', 'Un seul coup, côté droit, porté de face. La plaie dessine un arc de cercle, avec un bord épais : un objet lourd, métallique, arrondi. Pas un ski, pas un piolet.')] },
      { id: 'lividites', x: 520, y: 380, label: 'Les lividités', key: true, sets: ['pas_deplace'], lines: [L('lemaitre', 'Lividités sur le côté gauche, fixées. Il est tombé là où on l’a trouvé, et personne ne l’a bougé avant la glacière.')] },
      { id: 'poche', x: 470, y: 300, label: 'Les poches de la doudoune', key: true, item: 'cle7', lines: [L('lemaitre', 'Poche droite : une clé à pompon de bois, chambre 7. Je vous la confie : sa chambre n’a pas encore été ouverte.')] },
      { id: 'frontale', x: 120, y: 240, label: 'La lampe frontale', lines: [L('lemaitre', 'Elle était encore allumée en arrivant ici. Il l’avait mise parce qu’il faisait noir : on ne se met pas une frontale dans une pièce éclairée.')] },
      { id: 'mains', x: 700, y: 330, label: 'Les mains', lines: [L('lemaitre', 'Aucune lésion de défense. Du fart sur les doigts de la main droite : il fartait ses skis quand on est entré.')] },
      { id: 'montre', x: 760, y: 360, label: 'La montre', lines: [L('lemaitre', 'Une montre mécanique, intacte. Elle n’a rien enregistré, elle. Ne cherchez pas l’heure ici.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'lacaze', num: '03 53 48 30 00', name: 'Commandante Sophie Lacaze',
    scripts: [
      { when: { act: 3 }, lines: [L('lacaze', 'La banque et l’hôpital ont répondu. La co-gérante a accepté un dernier entretien, filmé : profitez-en, interrompez-la quand elle ment, pas avant. Et rejouez la coupure avec vos téléphones : je veux que ça tienne devant un juge.')] },
      { when: { act: 2 }, lines: [L('lacaze', 'Donc il est mort pendant la coupure, et tout le monde nous parle d’un vol à 23 h 20. Trouvez pourquoi l’hôtel était dans le noir. Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('lacaze', 'Un saisonnier qui vole 3 000 € et tue un client au passage, avec un gant oublié devant le coffre ? Trop commode. Datez la mort. Ne vous fiez pas à ce qu’on vous raconte.')] }
    ] },
  { id: 'lemaitre', num: '03 53 48 50 12', name: 'Dr Paul Lemaître (médecine légale)',
    scripts: [{ lines: [L('lemaitre', 'Lemaître. Envoyez vos scellés au laboratoire mobile depuis l’écran « Scellés et labo » : il est monté avec la dameuse, nous rappelons dès que le résultat tombe. Pour l’ADN express, c’est un seul test, et c’est le Légiste qui le lance.')] }] },
  { id: 'standard', num: '03 53 48 77 00', name: 'Hôtel du Grand Védrel (réception)',
    scripts: [{ lines: [L('volland', 'Grand Védrel, réception… Ah, c’est vous. Je reste au comptoir jusqu’à la route. Si vous voulez revoir l’escalier de service, je vous ouvre.')] }] },
  { id: 'lea', num: '06 39 98 29 16', name: 'Léa Fontaine',
    scripts: [
      { when: { flag: 'z:alibi' }, lines: [L('lea', 'Vous avez compris, pour la caisse ? Elle ne peut pas s’ouvrir sans courant. Avant 23 h, personne n’a rien servi. Et elle n’était pas là.')] },
      { lines: [L('lea', 'Léa, au bar. Je n’arrive pas à dormir. Pendant le noir, on était une dizaine autour de M. Ancel. Venez me voir, je vous dirai qui était là, et qui n’y était pas.')] }
    ] },
  { id: 'lucas', num: '06 39 98 58 41', name: 'Lucas Morand',
    scripts: [
      { when: { flag: 'lucas_libre' }, sets: ['lucas_sechoir'], lines: [L('lucas', 'Merci. Vraiment. Je vais tout vous dire : à 23 h 10, je suis descendu à l’atelier reprendre mes gants. Il n’en restait qu’un sur le séchoir. Bruno était assis à côté du téléphone, la main dessus, comme s’il attendait un appel. Il m’a dit de remonter vite. Il ne m’a jamais parlé comme ça.')] },
      { lines: [L('sys', 'Le téléphone de Lucas Morand est confié à la gendarmerie : il est consigné dans sa chambre. Seule la commandante peut décider de le laisser libre.')] }
    ] },
  { id: 'faivre', num: '06 39 98 12 90', name: 'Me Bertrand Faivre',
    scripts: [
      { when: { act: 2 }, lines: [L('faivre', 'Faivre. Philippe soupçonnait que la signature avait été imitée par quelqu’un de la maison, quelqu’un qui avait accès aux comptes. Il ne m’a pas donné de nom au téléphone. Il voulait l’entendre de la bouche de la mère.')] },
      { lines: [L('faivre', 'Bertrand Faivre. J’ai écouté son message à 7 h, j’ai appelé la gendarmerie aussitôt. « C’est toi ? »… Philippe ne tutoyait presque personne. Il vouvoyait son assistante après quatre ans. Il tutoyait les gens qu’il avait connus enfants, ou de très vieux amis.')] }
    ] },
  { id: 'vidal', num: '06 39 98 70 04', name: 'MDL-chef Romain Vidal',
    scripts: [{ lines: [L('vidal', 'Vidal. J’ai fait ce que j’ai pu, seul, cette nuit. Le panorama est dans vos téléphones. Si c’était à refaire, j’aurais interrogé le technicien plus longtemps : ses « cris de 23 h 15 », je n’y ai jamais vraiment cru.')] }] },
  { id: 'claire', num: '06 39 98 14 62', name: 'Claire Revel',
    scripts: [{ lines: [L('claire', 'Claire Revel. Je suis à votre disposition, bien sûr. Je suis au bureau, ou au bar. L’hôtel doit continuer de tourner.')] }] },
  { id: 'bruno', num: '06 39 98 23 07', name: 'Bruno Sarrazin',
    scripts: [{ lines: [L('sys', 'Messagerie : « Bruno, entretien du Grand Védrel. Laissez un message, je rappelle. »')] }] },
  { id: 'garcin', num: '06 39 98 40 58', name: 'Philippe Garcin', scripts: [{ lines: [L('sys', 'Le téléphone de Philippe Garcin est sous scellé.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
export const msgs = [
  { id: 'lacaze_call', act: 1, trig: { after: 3 }, kind: 'call', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    variants: [
      { if: 'ep5:solved', lines: [L('lacaze', 'Sophie Lacaze. La commissaire Rouvière, à Valcroze, m’a parlé de vous : le faux direct de Radio Valcroze. J’ai demandé qu’on vous fasse monter avec la dameuse.'), L('lacaze', 'Un saisonnier est consigné, son gant était près du coffre. Trop simple. Vous avez jusqu’à 18 h, la réouverture de la route. Le légiste : 03 53 48 50 12.')] },
      { lines: [L('lacaze', 'Sophie Lacaze, commandante de compagnie. Philippe Garcin, promoteur, mort au local à skis d’un hôtel coupé du monde. Un saisonnier est consigné, son gant était près du coffre. Trop simple.'), L('lacaze', 'Vous avez jusqu’à 18 h, la réouverture de la route. Le légiste : 03 53 48 50 12. Moi : 03 53 48 30 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'lemaitre', fromName: 'Dr Paul Lemaître (appel vidéo)', num: '03 53 48 50 12',
    text: 'Le Dr Lemaître vous appelle en vidéo : descendez à la glacière, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', from: 'vidal', fromName: 'MDL-chef Romain Vidal', num: '06 39 98 70 04',
    text: 'Le panorama du local à skis filmé cette nuit à 23 h 55 est chargé dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour voir la pièce telle qu’elle était. Pensez à saisir ce qui doit aller au labo.' },
  { id: 'faivre_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'faivre', fromName: 'Me Bertrand Faivre', num: '06 39 98 12 90',
    text: 'Bonjour, Bertrand Faivre, l’avocat de Philippe Garcin. Son dernier message est sur ma messagerie : il vous a été transmis. Appelez-moi si vous voulez savoir qui il tutoyait.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    text: 'La commandante Lacaze appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'bruno_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'bruno', fromName: 'Bruno Sarrazin (message vocal)', num: '06 39 98 23 07',
    lines: [L('bruno', 'Bruno Sarrazin, l’entretien. On me dit que vous regardez le groupe. Il a ses caprices, vous savez, par grand froid. Je peux vous expliquer, si vous voulez. Ne touchez pas au tableau sans moi.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'claire', from: 'lacaze', fromName: 'Salle de réunion (vidéo)', num: '03 53 48 30 00',
    text: 'Claire Revel est installée dans la salle de réunion de l’hôtel, caméra allumée. Elle accepte de répéter sa version. Écoutez, et interrompez-la avec la bonne preuve au bon moment.' },
  { id: 'claire_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'claire', fromName: 'Claire Revel (message vocal)', num: '06 39 98 14 62',
    lines: [L('claire', 'Claire Revel. Je veux bien répondre à vos questions, mais mon avocate monte avec le chasse-neige à 18 h. Après, ce sera en sa présence.')] },
  { id: 'route_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    text: '16 h. Mi-temps. La DDE confirme : le chasse-neige passe à 18 h. Après, je ne pourrai retenir personne là-haut.' },
  { id: 'route_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    text: '17 h 50. J’entends le chasse-neige dans les lacets. Dix minutes. Je veux votre accusation complète.' },
  { id: 'route_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    text: '18 h. La route est ouverte, les premières voitures descendent. Portez quand même votre accusation (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'CIMES TV', anchor: 'Sandrine Collet', title: 'Édition spéciale : drame au Grand Védrel', ill: 'df_tv', params: { head: 'DRAME AU GRAND VÉDREL', sub: 'Un promoteur retrouvé mort', channel: 'CIMES TV' },
    ticker: ['Tempête : la route du Védrel rouvrira à 18 h', 'Un saisonnier soupçonné', 'Risque d’avalanche 4 sur 5'],
    lines: [L('collet', 'Bonsoir. Au-dessus de Pralcroix, l’Hôtel du Grand Védrel est coupé du monde depuis samedi. Le promoteur Philippe Garcin y a été retrouvé mort, au local à skis.'), L('collet', 'Selon nos informations, la tempête a privé l’hôtel d’électricité pendant une dizaine de minutes. Le coffre de l’hôtel a été vidé vers 23 h 20, et un saisonnier, dont un gant a été retrouvé sur place, est consigné.'), L('collet', 'Un employé aurait entendu la victime crier vers 23 h 15. L’arme serait une ancienne sonnaille de l’hôtel.')],
    claims: [
      { t: 'La tempête a privé l’hôtel d’électricité.', false: true, why: 'Faux : la ligne était sous tension (B03) ; le disjoncteur a été ouvert à la main (B02).' },
      { t: 'Le coffre a été vidé vers 23 h 20.', false: false, why: 'Vrai : ouvert au code de nuit à 23:20:12 (B08).' },
      { t: 'La victime criait encore vers 23 h 15.', false: true, why: 'Faux : il est frappé à 22 h 51, en plein message vocal (A07, A09).' },
      { t: 'L’arme serait une ancienne sonnaille.', false: false, why: 'Vrai (A01, A12).' },
      { t: 'Le gant du saisonnier prouve qu’il a ouvert le coffre.', false: true, why: 'Faux : il est aux combles à 23:22:10, à 4 minutes du coffre (B09, A04).' },
      { t: 'L’hôtel est coupé du monde depuis samedi.', false: false, why: 'Vrai : route fermée depuis 15 h (A11).' }
    ] },
  { act: 3, channel: 'CIMES TV', anchor: 'Sandrine Collet', title: 'Édition spéciale : la coupure', ill: 'df_tv', params: { head: 'LA COUPURE', sub: 'L’enquête bascule', channel: 'CIMES TV' },
    ticker: ['Grand Védrel : la coupure de courant n’était pas due à la tempête', 'La vente de l’hôtel en question', 'Le saisonnier mis hors de cause ?'],
    lines: [L('collet', 'Rebondissement au Grand Védrel. La coupure de courant de samedi soir aurait été provoquée de l’intérieur, depuis le tableau électrique.'), L('collet', 'Le groupe électrogène, nous dit-on, serait tombé en panne à cause du froid. La promesse de vente de l’hôtel aurait été signée par la propriétaire en novembre.'), L('collet', 'La co-gérante, Claire Revel, assure avoir passé la coupure au bar, avec les clients. Le saisonnier, lui, était en cuisine.')],
    claims: [
      { t: 'La coupure a été provoquée de l’intérieur.', false: false, why: 'Vrai : commande manuelle au tableau à 22:47:05 (B02, B03).' },
      { t: 'Le groupe est tombé en panne à cause du froid.', false: true, why: 'Faux : mis en manuel à 22:40:12 (B02) ; essai OK la veille, local chauffé (B11).' },
      { t: 'La propriétaire a signé la promesse en novembre.', false: true, why: 'Faux : elle était alitée à l’hôpital le 15 novembre (C02) ; la signature est imitée (C11).' },
      { t: 'Claire Revel était au bar pendant la coupure.', false: true, why: 'Faux : elle n’arrive qu’au retour de la lumière (B05), caisse ouverte à 23:01:50 (B07).' },
      { t: 'Le saisonnier était en cuisine pendant la coupure.', false: false, why: 'Vrai : avec le chef (A10).' },
      { t: 'La vente de l’hôtel est en question.', false: false, why: 'Vrai : plainte pour faux prévue (C04).' }
    ] }
];

// ---------- Trajets (frise, reconstitution) ----------
const EDGES = [['bureau', 'hall', 1], ['bureau', 'bar', 1], ['hall', 'bar', 1], ['hall', 'cuisine', 1], ['hall', 'escalier', 1], ['escalier', 'skis', 1], ['skis', 'atelier', 1], ['atelier', 'groupe', 1], ['groupe', 'escalier', 1], ['hall', 'etages', 2], ['etages', 'combles', 1], ['ascenseur', 'hall', 1], ['ascenseur', 'etages', 1]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m] of edges) if (d[a] && d[b]) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la coupure ----------
const FP = [['bureau', 'Bureau de direction'], ['hall', 'Hall et réception'], ['bar', 'Bar-salon'], ['cuisine', 'Cuisine'], ['escalier', 'Escalier de service'], ['skis', 'Local à skis'], ['atelier', 'Atelier technique'], ['groupe', 'Local du groupe électrogène'], ['ascenseur', 'Ascenseur'], ['etages', 'Étages (chambres, appartement)'], ['combles', 'Combles (personnel)']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['22:47', '22:51', '22:58', '23:20'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['garcin', 'claire'],
  intro: 'Samedi 13 février, de la coupure au vol du coffre : où était chacun ?',
  people: [['garcin', 'Philippe Garcin (la victime)'], ['claire', 'Claire Revel'], ['bruno', 'Bruno Sarrazin'], ['lucas', 'Lucas Morand'], ['mathilde', 'Mathilde Revel'], ['ines', 'Inès Delmas'], ['julien', 'Julien Ancel'], ['volland', 'Patrice Volland']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: travelFor(FP.map(([id]) => id)),
  cells: {
    garcin: row(['skis', 'skis', 'skis', 'skis'], {
      '22:47': [pr('skis', 1, 'sa carte de chambre ouvre le local à skis à 22:31:10 (A05).')],
      '22:51': [pr('skis', 1, 'il parle « depuis le local à skis » jusqu’au coup, message de 22:49:10 à 22:51:40 (A07, A09).', ['z:heure'])],
      '22:58': [pr('skis', 2, 'le corps n’a pas été déplacé (B01).')],
      '23:20': [pr('skis', 2, 'le corps n’a pas été déplacé (B01).')]
    }),
    claire: row(['bureau', 'skis', 'bureau', 'bar'], {
      '22:47': [pr('bureau', 3, 'le poste 4 du bureau de direction appelle l’atelier à 22:44:50 (C03).')],
      '22:51': [pr('skis', 3, 'la passe n° 2, sortie à son nom (C13), ouvre le local à skis à 22:51:20 (A05).'), pr('skis', 2, 'son ADN sur le collier de la sonnaille (test ADN express).', ['adn_claire'])],
      '22:58': [pr('bureau', 3, 'l’atelier rappelle le bureau de direction à 22:59:30 (C03) ; elle décroche (aveux).', ['bruno_aveu'])],
      '23:20': [pr('bar', 2, 'elle sert au bar à partir de 23:02 (B07, B05).')]
    }, all(() => cl('bar', 'son audition'))),
    bruno: row(['groupe', 'atelier', 'groupe', 'bureau'], {
      '22:47': [pr('groupe', 2, 'disjoncteur ouvert à la main au tableau à 22:47:05 (B02) ; sa carte au local du groupe à 22:39:40 (A05).')],
      '22:51': [pr('atelier', 2, 'au téléphone du poste 9, à l’atelier, de 22:50:40 à 22:52:05 (B06, B09).')],
      '22:58': [pr('groupe', 2, 'démarrage manuel du groupe au tableau à 22:58:30 (B02).')],
      '23:20': [pr('bureau', 3, 'la passe n° 3, la sienne (C13), ouvre le bureau de direction à 23:19:40 (A05).')]
    }, all((s) => cl(s === '23:20' ? 'atelier' : s === '22:51' ? 'atelier' : 'groupe', 'son audition'))),
    lucas: row(['cuisine', 'cuisine', 'cuisine', 'combles'], {
      '22:47': [pr('cuisine', 1, 'il tient la lampe au chef pendant toute la coupure (A10).')],
      '22:51': [pr('cuisine', 1, 'il tient la lampe au chef pendant toute la coupure (A10).')],
      '22:58': [pr('cuisine', 1, 'il tient la lampe au chef jusqu’au retour du courant (A10).')],
      '23:20': [pr('combles', 2, 'il appelle la réception du poste 21 des combles à 23:22:10 (B09).')]
    }, all((s) => cl(s === '23:20' ? 'combles' : 'cuisine', 'son audition'))),
    mathilde: row(['ascenseur', 'ascenseur', 'ascenseur', 'etages'], { '22:47': [pr('ascenseur', 1, 'cabine bloquée de 22:47:05 à 22:58:50 (A14).')], '22:51': [pr('ascenseur', 1, 'cabine bloquée de 22:47:05 à 22:58:50 (A14).')], '22:58': [pr('ascenseur', 1, 'cabine bloquée jusqu’à 22:58:50 (A14).')] }, all((s) => cl(s === '23:20' ? 'etages' : 'ascenseur', 'son audition'))),
    ines: row(['ascenseur', 'ascenseur', 'ascenseur', 'etages'], { '22:47': [pr('ascenseur', 1, 'cabine bloquée de 22:47:05 à 22:58:50 (A14).')], '22:51': [pr('ascenseur', 1, 'cabine bloquée de 22:47:05 à 22:58:50 (A14).')], '22:58': [pr('ascenseur', 1, 'cabine bloquée jusqu’à 22:58:50 (A14).')] }, all((s) => cl(s === '23:20' ? 'etages' : 'ascenseur', 'son audition'))),
    julien: row(['bar', 'bar', 'bar', 'bar'], { '22:47': [pr('bar', 2, 'au bar devant une dizaine de clients pendant toute la coupure (B05).')], '22:51': [pr('bar', 2, 'au bar devant une dizaine de clients pendant toute la coupure (B05).')], '22:58': [pr('bar', 2, 'au bar devant une dizaine de clients pendant toute la coupure (B05).')] }, all(() => cl('bar', 'son audition'))),
    volland: row(['hall', 'hall', 'hall', 'etages'], { '22:47': [pr('hall', 2, 'au comptoir pendant la coupure (B06).')], '22:51': [pr('hall', 2, 'au comptoir, au téléphone avec l’atelier (B06, B09).')], '22:58': [pr('hall', 2, 'au comptoir, courant revenu (B06).')], '23:20': [pr('etages', 2, 'tournée des lampes dans les étages de 23:18 à 23:26 (B06).')] }, all((s) => cl(s === '23:20' ? 'etages' : 'hall', 'son audition')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'gant', act: 2, a: 'lucas', b: 'bruno', title: 'Lucas Morand face à Bruno Sarrazin : le gant',
    intro: 'Le saisonnier, sorti un instant de sa chambre, et l’homme d’entretien, face à face. L’un a perdu un gant, l’autre l’a vu « traîner ». Ils ne peuvent pas avoir raison tous les deux sur tout.',
    outro: 'Bruno Sarrazin regarde ses mains noires de graisse. Lucas Morand, lui, le regarde enfin en face.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Après 23 h 05, je ne suis plus sorti de ma chambre.', b: 'Le petit connaît le code du coffre, tout le monde le sait.',
        opts: [
          { t: 'Monsieur Morand, votre carte ouvre l’escalier de service à 23:09:50 et l’atelier à 23:10:30 (A05).', ok: true, sets: ['lucas_atelier'], reply: [L('lucas', 'D’accord. Je suis descendu chercher mes gants pour partir à l’aube. Il n’en restait qu’un !'), L('bruno', 'Vous voyez, il ment.', true)] },
          { t: 'Monsieur Sarrazin, depuis combien de temps travaillez-vous ici ?', reply: [L('bruno', 'Vingt-six ans. J’ai vu naître cette maison une deuxième fois.')] },
          { t: 'Monsieur Morand, M. Garcin vous avait humilié.', reply: [L('lucas', 'Pour une montre qu’il avait dans la poche. On ne tue pas pour ça.')] }
        ] },
      { a: 'Mon gant, je l’avais laissé au séchoir de l’atelier, avec l’autre.', b: 'Le séchoir, c’est pour tout le personnel. Je n’y fais pas attention.',
        opts: [
          { t: 'Monsieur Sarrazin, le coffre s’ouvre à 23:20:12 ; le poste des combles appelle à 23:22:10 ; il faut 4 minutes entre les deux (B08, B09, A04).', ok: true, requires: ['z:coffre'], sets: ['lucas_combles'], reply: [L('bruno', 'Il a pu courir…'), L('lucas', 'Quatre étages en deux minutes ? Et toi, Bruno, à 23 h 20, tu étais où ?', true)] },
          { t: 'Monsieur Morand, pourquoi partir à l’aube ?', reply: [L('lucas', 'Pour skier une fois avant la fin de la saison. Je n’ai jamais le temps.')] },
          { t: 'Monsieur Sarrazin, aimez-vous les clients de l’hôtel ?', reply: [L('bruno', 'Je répare ce qu’ils cassent. On ne me demande pas de les aimer.')] }
        ] },
      { a: 'Pendant le noir, j’étais en cuisine avec le chef.', b: 'Moi, j’étais au tableau, à me battre avec ce groupe qui ne voulait pas démarrer.',
        opts: [
          { t: 'Monsieur Sarrazin, le disjoncteur s’ouvre par commande manuelle à 22:47:05, avec le réseau présent, et le groupe est en mode manuel depuis 22:40:12 (B02).', ok: true, requires: ['z:manuel'], sets: ['bruno_groupe'], reply: [L('bruno', 'Ce journal se trompe.'), L('lucas', 'Tu fais l’essai du groupe tous les mois, Bruno. Tu me l’as montré la semaine dernière.', true)] },
          { t: 'Monsieur Morand, le chef criait beaucoup ?', reply: [L('lucas', 'Toutes les trente secondes. C’est son alibi et le mien.')] },
          { t: 'Monsieur Sarrazin, le groupe fait beaucoup de bruit ?', reply: [L('bruno', 'Assez pour réveiller tout le sous-sol.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Anne Vasseur, avocate de la défense', bonus: 3,
  intro: 'Le juge des libertés, joint en visioconférence, vous accorde dix minutes. Me Anne Vasseur, avocate de Claire Revel, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
  rounds: [
    { objection: '« Monsieur le juge, un employé a entendu la victime crier à 23 h 15, et un médecin situe la mort après 23 h 10. Ma cliente servait au bar depuis 23 h 02. »',
      opts: [
        { t: 'Le message vocal s’interrompt sur un coup à 22:51 : appel commencé à 22:49:10, 2 min 30 s (A07, A09) ; la serrure bipe à 22:51:20, sans bruit de groupe (C06).', ok: true, reply: [L('avocat', 'Soit. Il serait mort plus tôt. Cela ne place pas ma cliente au sous-sol.')] },
        { t: 'Le médecin était en vacances.', reply: [L('avocat', 'Un médecin reste un médecin.')] },
        { t: 'Le saisonnier a un alibi.', reply: [L('avocat', 'Tant mieux pour lui. Et alors ?')] }
      ] },
    { objection: '« Ma cliente était au bar pendant toute la coupure, avec ses clients. »',
      opts: [
        { t: 'Elle avait des dettes.', reply: [L('avocat', 'Des dettes n’ouvrent pas les portes.')] },
        { t: 'La barmaid ne la voit arriver qu’au retour de la lumière (B05) ; la passe n° 2, sortie à son nom (C13), ouvre le local à skis à 22:51:20 (A05) ; sa perle est dans l’escalier de service (C09).', ok: true, reply: [L('avocat', 'Hm. Admettons qu’elle soit descendue. Rien ne dit qu’elle ait frappé.')] },
        { t: 'Le veilleur a vu une lumière.', reply: [L('avocat', 'Une lumière. Pas un visage.')] }
      ] },
    { objection: '« N’importe qui a pu décrocher cette sonnaille. Le local à skis est ouvert à tous les clients. »',
      opts: [
        { t: 'Sur le collier de la sonnaille, l’ADN express et les fibres de mohair rouge de son gilet (C05) désignent l’accusée ; Lucas Morand est en cuisine (A10).', ok: true, reply: [L('avocat', 'L’ADN express… Je demanderai une contre-expertise.')] },
        { t: 'Les clients ne sortent pas la nuit.', reply: [L('avocat', 'M. Ancel est bien descendu à 23 h 38.')] },
        { t: 'La sonnaille est trop lourde pour un client.', reply: [L('avocat', '2,6 kg ? Un enfant la soulève.')] }
      ] },
    { objection: '« Et pourquoi la fille de la maison tuerait-elle l’homme qui rachetait l’hôtel, au prix fort ? »',
      opts: [
        { t: 'Elle ne voulait pas vendre.', reply: [L('avocat', 'Elle a signé une promesse, au contraire.')] },
        { t: 'Il l’avait humiliée.', reply: [L('avocat', 'Rien ne le montre.')] },
        { t: 'Elle avait imité la signature de sa mère, alitée à l’hôpital (C02, C11), et encaissé 150 000 € (C01, B12) ; Garcin allait porter plainte pour faux (C04, A07).', ok: true, reply: [L('avocat', 'Je… je n’ai pas d’autre question, monsieur le juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de la brigade de recherches de Bourg-Vallin. Avec Claire Revel, Bruno Sarrazin, et la voix de Philippe Garcin.',
  witnesses: [],
  frames: [
    { t: 'Dimanche 15 novembre 2026', ill: 'nn_frame', params: { k: 'signature' }, tags: ['acc:pourquoi', 'hint:signature', 'hint:mobile'], narr: 'Mathilde Revel est alitée à Bourg-Vallin, une hanche neuve. Au bureau du Grand Védrel, sa fille s’applique sur une signature qui n’est pas la sienne.' },
    { t: 'Samedi, 21 h 40', ill: 'nn_frame', params: { k: 'salon' }, tags: ['hint:message'], narr: 'Philippe Garcin pose la promesse devant Mathilde Revel. Elle regarde la signature, longtemps. « Je n’ai jamais signé ça. » Elle ne dit pas qui l’a fait.' },
    { t: '22 h 40', ill: 'nn_frame', params: { k: 'tableau' }, tags: ['hint:manuel', 'acc:complice'], narr: 'Au sous-sol, Bruno Sarrazin pousse le sélecteur du groupe électrogène et le tourne d’un quart de tour : MANUEL.' },
    { t: '22 h 44', ill: 'nn_frame', params: { k: 'appel' }, tags: ['acc:complice', 'hint:complice'], narr: 'Au bureau de direction, Claire Revel décroche le poste 4 et compose le 9. Dix-huit secondes : « Vas-y, maintenant. »' },
    { t: '22 h 47', ill: 'nn_frame', params: { k: 'noir' }, tags: ['acc:mise', 'hint:panne', 'frise:bruno:22:47'], narr: 'La manette rouge descend. Tout l’hôtel plonge dans le noir. Dans l’ascenseur, Mathilde Revel et Inès Delmas restent suspendues entre deux étages.' },
    { t: '22 h 49', ill: 'nn_frame', params: { k: 'escalier' }, tags: ['frise:claire:22:47', 'hint:alibi'], narr: 'Une lampe frontale passe la porte de l’escalier de service. Au comptoir, le veilleur ne voit qu’une lumière qui descend.' },
    { t: '22 h 51', ill: 'nn_frame', params: { k: 'skis' }, tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'hint:arme', 'frise:claire:22:51', 'frise:garcin:22:51'], narr: 'Garcin parle à la messagerie de son avocat, à la frontale. Un bip. « Ah… c’est toi ? » La sonnaille est au-dessus de l’établi. Un seul coup.' },
    { t: '22 h 52', ill: 'nn_frame', params: { k: 'perle' }, tags: ['frise:claire:22:58'], narr: 'Dans l’escalier, en remontant, la rampe accroche un gilet de mohair rouge. Une perle tombe sur une marche.' },
    { t: '22 h 58', ill: 'nn_frame', params: { k: 'lumiere' }, tags: ['frise:bruno:22:58', 'hint:saisonnier'], narr: 'Le groupe démarre. La lumière revient. En cuisine, Lucas Morand pose enfin la lampe du chef.' },
    { t: '23 h 02', ill: 'nn_frame', params: { k: 'bar' }, tags: ['frise:claire:23:20', 'hint:alibi'], narr: 'Claire Revel entre au bar, une frontale à la main, ouvre la caisse et sert deux génépis.' },
    { t: '23 h 20', ill: 'nn_frame', params: { k: 'coffre' }, tags: ['acc:mise', 'hint:coffre', 'frise:bruno:23:20'], narr: 'Le veilleur distribue des lampes dans les étages. Bruno Sarrazin entre au bureau avec sa passe, tape le code de nuit, prend 3 000 € et laisse un gant noir étiqueté « L. MORAND ».' },
    { t: 'Dimanche, 17 h 50', ill: 'nn_frame', params: { k: 'fin' }, tags: ['chrono', 'acc:qui'], narr: 'Le chasse-neige monte dans les lacets. Au 2e étage, une porte reste fermée. Mathilde Revel n’ouvre pas à sa fille.' }
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN express — le collier de la sonnaille', item: 'sonnaille', delay: 12, cost: 10, power: 'morgue',
    intro: 'Sur le collier de cuir de la sonnaille, le laboratoire mobile a relevé une trace de contact. L’appareil monté avec la dameuse peut la comparer à **un seul profil** parmi ceux prélevés ce matin : résultat en 12 minutes.',
    missing: 'Il faut d’abord saisir la sonnaille : revoyez le local à skis en réalité augmentée et relevez-la au sol.',
    candidates: [
      { id: 'claire', name: 'Claire Revel', sub: 'Co-gérante (prélèvement de 14 h 10)', match: true, sets: ['adn_claire'], result: '**Correspondance.** La trace sur le collier de cuir est celle de Claire Revel. Elle a tenu la sonnaille par le collier, récemment, avec force.' },
      { id: 'bruno', name: 'Bruno Sarrazin', sub: 'Entretien (prélèvement de 14 h 05)', result: 'Pas de correspondance. Bruno Sarrazin n’a pas tenu ce collier.' },
      { id: 'lucas', name: 'Lucas Morand', sub: 'Saisonnier (prélèvement de 14 h 25)', result: 'Pas de correspondance.' },
      { id: 'julien', name: 'Julien Ancel', sub: 'Guide, a trouvé le corps (prélèvement de 14 h 15)', result: 'Pas de correspondance. Julien Ancel a touché le cou de la victime, pas la sonnaille.' },
      { id: 'volland', name: 'Patrice Volland', sub: 'Veilleur (prélèvement de 14 h)', result: 'Pas de correspondance.' }
    ] }
];

// 2. Réalité augmentée : le local à skis tel qu'il était la nuit du crime (panorama de 23 h 55).
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 600.
export const ar = [
  { id: 'skis', act: 1, title: 'Réalité augmentée — le local à skis la nuit du crime', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par le MDL-chef Vidal — nuit du crime, 23 h 55', atShort: 'La nuit du crime',
    intro: 'Ce matin, les clients ont repris leurs skis : tout a bougé. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de la nuit se superpose à la pièce.',
    now: { ill: 'nn_ar', params: { t: 'now' } }, then: { ill: 'nn_ar', params: { t: 'then' } },
    hot: [
      { id: 'dva', x: 580, y: 440, r: 80, label: 'Les détecteurs d’avalanche', text: 'Quatre détecteurs en charge sur l’étagère : ceux de Julien Ancel, qui descendra les chercher à 23 h 38.' },
      { id: 'etabli', x: 960, y: 520, r: 80, key: true, label: 'L’établi de fartage', text: 'Un ski de randonnée, le fart à moitié étalé, le fer débranché. Garcin préparait sa descente de l’aube, à la frontale.', sets: ['fart_inacheve'] },
      { id: 'crochet', x: 1260, y: 420, r: 80, key: true, label: 'Le crochet vide', text: 'Au-dessus de l’établi, à 1,60 m : le crochet de la sonnaille, vide. Il suffisait de tendre le bras.', sets: ['crochet_vide'] },
      { id: 'telephone', x: 1640, y: 580, r: 80, key: true, label: 'Le téléphone au sol', text: 'L’écran fissuré, à un mètre de la main droite. Placé sous scellé « téléphone ».', item: 'telephone' },
      { id: 'sonnaille', x: 2040, y: 560, r: 80, key: true, label: 'La sonnaille au sol', text: 'Couchée sur le flanc à 40 cm de la tête, collier de cuir déroulé. Placée sous scellé « sonnaille ».', item: 'sonnaille' },
      { id: 'porte', x: 2420, y: 470, r: 60, label: 'La porte intérieure', text: 'Son lecteur électronique clignote vert : il tourne sur pile. La porte extérieure, derrière, est murée de neige.', sets: ['lecteur_pile'] }
    ] }
];

// 3. Plan de l'hôtel en 3D : étages, portes de service, cartes et passes ; qui pouvait passer où sans être vu de la réception.
export const plan3d = [
  { id: 'hotel', act: 2, title: 'L’Hôtel du Grand Védrel en 3D', w: 600, h: 400,
    intro: 'Faites tourner l’hôtel. En rouge, ce que le veilleur voit depuis son comptoir. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses cartes, ses passes et ses portes.',
    labels: { legend: 'visible depuis le comptoir de la réception', avoid: 'sans passer sous les yeux du veilleur', avoidShort: 'sans être vu de la réception', unseen: 'sans être vu de la réception', hub: 'Tourner l’hôtel : sous-sol, portes de service, cartes et passes, regard du veilleur' },
    floors: [{ id: 'ss', name: 'Sous-sol' }, { id: 'rdc', name: 'Rez-de-chaussée' }, { id: 'et', name: 'Étages et combles' }],
    rooms: [
      { id: 'skis', floor: 'ss', name: 'Local à skis', short: 'Skis', x: 20, y: 40, w: 170, h: 200 },
      { id: 'couloir', floor: 'ss', name: 'Couloir du sous-sol', short: 'Couloir', x: 200, y: 160, w: 200, h: 80 },
      { id: 'atelier', floor: 'ss', name: 'Atelier technique', short: 'Atelier', x: 410, y: 40, w: 170, h: 110 },
      { id: 'groupe', floor: 'ss', name: 'Local du groupe électrogène', short: 'Groupe', x: 410, y: 160, w: 170, h: 150 },
      { id: 'escalier', floor: 'ss', name: 'Escalier de service', short: 'Esc. service', x: 200, y: 260, w: 200, h: 120, blind: true },
      { id: 'hall', floor: 'rdc', name: 'Hall et réception', short: 'Hall', x: 200, y: 200, w: 200, h: 110, cam: true },
      { id: 'bureau', floor: 'rdc', name: 'Bureau de direction', short: 'Bureau', x: 410, y: 200, w: 170, h: 110 },
      { id: 'bar', floor: 'rdc', name: 'Bar-salon', short: 'Bar', x: 20, y: 200, w: 170, h: 110 },
      { id: 'salle', floor: 'rdc', name: 'Salle à manger', short: 'Salle', x: 200, y: 40, w: 200, h: 150 },
      { id: 'cuisine', floor: 'rdc', name: 'Cuisine', short: 'Cuisine', x: 20, y: 40, w: 170, h: 150 },
      { id: 'palier', floor: 'et', name: 'Paliers des étages', short: 'Paliers', x: 200, y: 160, w: 200, h: 80 },
      { id: 'chambres', floor: 'et', name: 'Chambres des clients', short: 'Chambres', x: 20, y: 40, w: 170, h: 200 },
      { id: 'combles', floor: 'et', name: 'Combles (personnel)', short: 'Combles', x: 410, y: 40, w: 170, h: 110 },
      { id: 'appart', floor: 'et', name: 'Appartements Revel', short: 'Revel', x: 410, y: 160, w: 170, h: 150 }
    ],
    doors: [
      { id: 'd_bureau', floor: 'rdc', a: 'hall', b: 'bureau', x: 405, y: 255, who: ['claire', 'claire_noir', 'bruno'], label: 'Porte du bureau de direction (carte de direction ou passe)' },
      { id: 'd_bar', floor: 'rdc', a: 'hall', b: 'bar', x: 195, y: 255, who: 'all', label: 'Porte du bar' },
      { id: 'd_bbar', floor: 'rdc', a: 'bureau', b: 'bar', x: 300, y: 318, who: ['claire', 'claire_noir'], label: 'Couloir de service bureau → bar (derrière le comptoir du bar)', note: 'ne passe pas dans le hall' },
      { id: 'd_salle', floor: 'rdc', a: 'hall', b: 'salle', x: 300, y: 195, who: 'all', label: 'Porte de la salle à manger' },
      { id: 'd_cuis', floor: 'rdc', a: 'salle', b: 'cuisine', x: 195, y: 115, who: ['claire', 'claire_noir', 'lucas'], label: 'Porte de la cuisine' },
      { id: 'd_serv', floor: 'rdc', a: 'hall', b: 'escalier', x: 300, y: 312, kind: 'entree', short: 'Service', cam: true, who: ['claire', 'bruno', 'lucas', 'julien'], label: 'Porte de l’escalier de service, en face du comptoir', note: 'passe, carte du personnel ou carte de chambre' },
      { id: 'd_serv_noir', floor: 'rdc', a: 'bureau', b: 'escalier', x: 400, y: 318, who: ['claire_noir'], label: 'À travers le hall plongé dans le noir, jusqu’à la porte de l’escalier de service (22 h 47 – 22 h 58)', note: 'le veilleur ne voit qu’une lumière' },
      { id: 'd_ss', floor: 'ss', a: 'escalier', b: 'couloir', x: 300, y: 250, who: 'all', label: 'Bas de l’escalier de service' },
      { id: 'd_skis', floor: 'ss', a: 'couloir', b: 'skis', x: 195, y: 200, who: ['claire', 'claire_noir', 'bruno', 'julien'], label: 'Porte du local à skis (carte de chambre ou passe)', note: 'la carte du personnel ne l’ouvre pas' },
      { id: 'd_atel', floor: 'ss', a: 'couloir', b: 'atelier', x: 405, y: 165, who: ['claire', 'claire_noir', 'bruno', 'lucas'], label: 'Porte de l’atelier technique' },
      { id: 'd_grp', floor: 'ss', a: 'couloir', b: 'groupe', x: 405, y: 215, who: ['claire', 'claire_noir', 'bruno'], label: 'Porte du local du groupe électrogène' },
      { id: 'd_ext', floor: 'ss', a: 'skis', b: 'couloir', x: 100, y: 245, kind: 'secours', short: 'Extérieur', who: [], label: 'Porte extérieure du local à skis', note: 'murée par la neige' },
      { id: 'd_etg', floor: 'et', a: 'hall', b: 'palier', x: 300, y: 245, cam: true, who: 'all', label: 'Grand escalier (hall → étages), devant le comptoir' },
      { id: 'd_ch', floor: 'et', a: 'palier', b: 'chambres', x: 195, y: 200, who: 'all', label: 'Couloir des chambres' },
      { id: 'd_cb', floor: 'et', a: 'palier', b: 'combles', x: 405, y: 120, who: ['claire', 'claire_noir', 'bruno', 'lucas'], label: 'Escalier des combles (personnel)' },
      { id: 'd_ap', floor: 'et', a: 'palier', b: 'appart', x: 405, y: 215, who: ['claire', 'claire_noir'], label: 'Porte des appartements Revel' }
    ],
    cams: [
      { floor: 'rdc', x: 300, y: 300, cone: 'M300,300 L205,215 L395,215 Z' }
    ],
    people: [
      { id: 'claire', name: 'Claire Revel, lumière allumée' }, { id: 'claire_noir', name: 'Claire Revel, pendant la coupure (dans le noir)' },
      { id: 'bruno', name: 'Bruno Sarrazin' }, { id: 'lucas', name: 'Lucas Morand' }, { id: 'julien', name: 'Julien Ancel (client)' }
    ],
    finds: [
      { id: 'f_jour', who: 'claire', from: 'bureau', to: 'skis', avoid: true, none: true, sets: ['plan_jour'], label: 'Lumière allumée, personne ne descend au sous-sol sans être vu', text: 'La seule porte du sous-sol est en face du comptoir : le veilleur voit qui la passe.' },
      { id: 'f_noir', who: 'claire_noir', from: 'bureau', to: 'skis', avoid: true, sets: ['plan_noir'], label: 'Pendant la coupure, le bureau mène au local à skis sans être vu', text: 'Hall dans le noir, escalier de service, couloir, local à skis : 3 minutes (A04), et le veilleur ne voit qu’une lumière.' },
      { id: 'f_retour', who: 'claire_noir', from: 'skis', to: 'bar', avoid: true, sets: ['plan_retour'], label: 'Et pour réapparaître au bar, le couloir de service suffit', text: 'Escalier, hall dans le noir, bureau, couloir de service derrière le bar : on entre au bar comme si l’on venait du bureau.' },
      { id: 'f_lucas', who: 'lucas', from: 'cuisine', to: 'skis', avoid: false, none: true, sets: ['plan_lucas'], label: 'La carte de Lucas Morand n’ouvre pas le local à skis', text: 'Elle ouvre l’escalier de service et l’atelier, pas le local à skis : il lui aurait fallu une passe.' }
    ] }
];

// 4. Appel de la commandante : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', from: 'lacaze', fromName: 'Commandante Sophie Lacaze', num: '03 53 48 30 00',
    intro: [L('lacaze', 'Lacaze. Le procureur m’attend dans vingt minutes et je dois lui dire quelque chose. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('lacaze', 'Bien. J’y vais. Je vous rappelle s’il y a du nouveau. Et trouvez-moi qui a éteint cet hôtel.')],
    questions: [
      { q: 'D’abord l’heure. La médecin dit entre 23 h 10 et 23 h 30, le technicien a entendu crier à 23 h 15. Je dis quoi au procureur ?',
        opts: [
          { t: 'Qu’il a été frappé à 22 h 51, pendant la coupure, en plein message vocal à son avocat.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('lacaze', 'Le message vocal… Ça me va. Et les cris de 23 h 15 deviennent intéressants.')], fx: '+3 pts' },
          { t: 'Qu’il est mort vers 23 h 15, comme le disent la médecin et le technicien.', min: 15, reply: [L('lacaze', 'Vous êtes sûrs ? Le parquet va relancer toutes les auditions sur 23 h 15. Vous perdez un quart d’heure.')], fx: 'les auditions sont relancées' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('lacaze', 'Je ne peux pas aller voir un procureur avec « on ne sait pas ».')] }
        ] },
      { q: 'Le saisonnier. Son gant était devant le coffre. Je le laisse consigné, je le libère, je le fais placer en garde à vue quand la route rouvre ?',
        opts: [
          { t: 'Libérez-le : il est en cuisine pendant la coupure et aux combles à 23 h 22, à 4 minutes du coffre.', ok: true, gain: 3, sets: ['lucas_libre'], reply: [L('lacaze', 'D’accord. Il sort de sa chambre, et il vous doit une fière chandelle. Appelez-le : il aura peut-être des choses à vous dire, maintenant.')], fx: 'Lucas Morand devient joignable' },
          { t: 'Laissez-le consigné jusqu’à 18 h, on ne sait jamais.', pts: 2, reply: [L('lacaze', 'Comme vous voudrez. Il ne dira plus rien à personne avant 18 h.')] },
          { t: 'Garde à vue à la réouverture : le gant et le code suffisent.', pts: 8, reply: [L('lacaze', 'Vraiment ? Je n’aime pas ça. J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose : le procureur me signe une réquisition bancaire, une seule, tout de suite. Sur qui ?',
        opts: [
          { t: 'Sur Claire Revel : elle ment sur la coupure, et l’indemnité de Garcin est partie sur un compte …4471 qui n’est pas celui de l’hôtel.', ok: true, gain: 3, min: -10, sets: ['requisition_claire'], reply: [L('lacaze', 'La fille de la maison… Bon. La banque répondra avant 17 h. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur Lucas Morand.', min: 10, reply: [L('lacaze', 'Un saisonnier payé au SMIC ? Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Julien Ancel.', min: 10, reply: [L('lacaze', 'Le guide ? Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['bureau', 'Bureau de direction'], ['hall', 'Hall et réception'], ['escalier', 'Escalier de service'], ['skis', 'Local à skis'], ['atelier', 'Atelier technique'], ['groupe', 'Local du groupe électrogène'], ['bar', 'Bar-salon'], ['cuisine', 'Cuisine'], ['etages', 'Étages'], ['combles', 'Combles (personnel)']];
export const walk = [
  { id: 'coupure', act: 3, title: 'Reconstitution avec les téléphones : 22 h 44 – 23 h 22', scale: 3, start: '22:44', end: '23:22',
    intro: 'La co-gérante, l’homme d’entretien et le saisonnier. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'claire', name: 'Claire Revel' }, { id: 'bruno', name: 'Bruno Sarrazin' }, { id: 'lucas', name: 'Lucas Morand' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: travelFor(WP.map(([id]) => id)),
    starts: { claire: 'bureau', bruno: 'groupe', lucas: 'cuisine' },
    tests: [
      { id: 't_claire', c: 'claire', goal: true, sets: ['walk_claire'], title: 'Claire Revel peut-elle passer l’escalier de service à 22 h 49, être au local à skis à 22 h 51 et au bar à 23 h 02 ?',
        need: [{ at: '22:49', place: 'escalier' }, { at: '22:51', place: 'skis' }, { at: '23:02', place: 'bar' }],
        okText: 'Possible : trois minutes pour descendre, trois pour remonter, et elle ouvre la caisse à 23 h 02.', koText: 'Pas réalisé dans cette scène : quittez le bureau dès 22 h 46, et remontez du local à skis avant 22 h 59.' },
      { id: 't_bruno', c: 'bruno', goal: true, sets: ['walk_bruno'], title: 'Bruno Sarrazin peut-il téléphoner de l’atelier à 22 h 51, démarrer le groupe à 22 h 58, rappeler de l’atelier à 23 h 15 et ouvrir le coffre à 23 h 20 ?',
        need: [{ at: '22:51', place: 'atelier' }, { at: '22:58', place: 'groupe' }, { at: '23:15', place: 'atelier' }, { at: '23:20', place: 'bureau' }],
        okText: 'Possible : l’atelier est à 4 minutes du bureau.', koText: 'Pas réalisé dans cette scène : partez de l’atelier dès 23 h 15 vers le bureau.' },
      { id: 't_lucas', c: 'lucas', goal: false, title: 'Lucas Morand peut-il quitter le chef à 22 h 50 et frapper au local à skis à 22 h 51 ?',
        need: [{ at: '22:50', place: 'cuisine' }, { at: '22:51', place: 'skis' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 3 minutes de la cuisine au local à skis. Lucas Morand ne pouvait pas frapper à 22 h 51.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'claire', act: 3, suspect: 'claire', title: 'Interrogatoire filmé : Claire Revel', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Salle de réunion de l’hôtel, caméra allumée. La co-gérante répète sa version, calmement. Elle va mentir trois fois : interrompez-la pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['claire_aveu', 'claire_escalier', 'claire_perle', 'claire_argent'],
    deck: [['perle', 'La perle de l’escalier de service'], ['C09', 'Fiche de comparaison de la perle'], ['C13', 'Cahier de sortie des passes'], ['C05', 'Photo de la boucle restante'], ['B05', 'Audition de la barmaid'], ['A05', 'Journal des serrures'],
      ['adn_claire', 'Résultat du test ADN express'], ['fibres_sangle', 'Fibres de mohair rouge sur le collier (labo)'], ['A12', 'Fiche de la sonnaille'], ['C01', 'Relevé de compte de Claire Revel'], ['C02', 'Bulletin de l’hôpital'], ['C11', 'Expertise de la signature'], ['B12', 'Promesse de vente']],
    early: [L('claire', 'Laissez-moi finir, s’il vous plaît. Je n’ai encore rien dit.')],
    late: [L('sys', 'Trop tard : elle a déjà enchaîné, sûre d’elle. Faites-la reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Je vous l’ai dit. Quand tout s’est éteint, j’étais au bar, avec nos clients. J’ai allumé des bougies.', lie: 'Je ne suis pas descendue au sous-sol de toute la soirée.', proof: ['perle', 'C09', 'C13'],
        bad: [L('claire', 'Et alors ? Ça ne prouve pas que j’étais en bas.')] },
      { pre: 4, window: 9, pre_t: 'La Marquise, c’est mon grand-père qui l’a accrochée là, en 1962.', lie: 'Je n’y ai jamais touché, pas même pour l’épousseter.', proof: ['adn_claire', 'fibres_sangle'],
        bad: [L('claire', 'Je ne vois pas le rapport avec cette sonnaille.')] },
      { pre: 4, window: 9, pre_t: 'Maman a signé cette promesse. Elle voulait enfin se reposer.', lie: 'Et cet argent, c’est l’hôtel qui l’a reçu, pas moi.', proof: ['C01', 'C02', 'C11'],
        bad: [L('claire', 'Ça n’a rien à voir avec maman et moi.')] }
    ],
    confession: [
      L('claire', '… Il fartait ses skis. Il parlait au téléphone, à la frontale. Il a dit : « c’est toi ? », comme quand j’avais dix ans et qu’il venait skier ici avec mon père.'),
      L('claire', 'En novembre, maman était à l’hôpital. Je devais 138 000 €. J’ai pris un stylo, je me suis appliquée. Je croyais qu’elle ne saurait jamais.'),
      L('claire', 'Samedi soir, il l’a vue. Il savait. Lundi, il portait plainte. J’ai appelé Bruno : « Vas-y, maintenant. » La sonnaille était au-dessus de l’établi. Je l’ai décrochée.'),
      L('claire', 'Après, je suis remontée dans le noir. Quand la lumière est revenue, j’ai ouvert la caisse du bar. J’ai servi deux génépis. Je ne sais pas comment.')
    ] }
];
