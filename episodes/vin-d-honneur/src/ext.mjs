// Vin d'honneur — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// perquisition), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la capitaine,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
// La frise et la reconstitution sont en temps universel (UTC) : c'est la seule horloge qui ne recule pas cette nuit-là.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  aurelien: { pitch: 0.95, rate: 1.05 }, solene: { pitch: 1.15, rate: 1.12 }, maxence: { pitch: 1, rate: 1 }, diane: { pitch: 1.1, rate: 1 },
  hugues: { pitch: 0.75, rate: 0.85 }, beatrice: { pitch: 1, rate: 0.92 }, gaspard: { pitch: 0.7, rate: 0.9 },
  belaid: { name: 'Capitaine Nora Belaïd', pitch: 1.05, rate: 1.05 }, vauclair: { name: 'Dr Étienne Vauclair', pitch: 0.85, rate: 0.98 },
  thevenet: { name: 'Armand Thévenet', pitch: 0.8, rate: 0.95 }, labo: { name: 'Laboratoire mobile', pitch: 1, rate: 1.05 }, capucine: { name: 'Capucine Vial', pitch: 1.25, rate: 1.1 },
  odette: { name: 'Odette Gagnon', pitch: 1.2, rate: 0.88 }, lamarque: { name: 'Adjudant Pierre Lamarque', pitch: 0.9, rate: 1 }, enzo: { name: 'Enzo Marchetti (DJ)', pitch: 1, rate: 1.15 },
  ventes: { name: 'Salle des ventes de Rochebrac', pitch: 1.05, rate: 1 },
  avocat: { name: 'Me Jérôme Daubrac', pitch: 0.9, rate: 1 }, estrade: { name: 'Marion Estrade (Vernelle TV)', pitch: 1.15, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'lancer les perquisitions (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez la brigade de recherches. Vous seul pouvez lancer une perquisition. Sur le bateau des pompiers, vous avez longuement parlé à l’adjudant Lamarque.',
      secret: 'Pierre Lamarque vous a confié sur le bateau, sans l’écrire : **« Sur les photos du dîner, Aurélien de Malbrune porte une jaquette grise. À 4 h 30, quand il nous a accueillis, il était en blazer bleu. Je lui ai demandé s’il avait eu froid. Il a rougi. »**' },
    { id: 'scientifique', icon: '●', name: 'Légiste', power: ['morgue'], powerText: 'entrer dans l’orangerie, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous êtes l’enquêteur légiste. Vous seul entrez dans l’orangerie, tenez le téléphone pour le Dr Vauclair et pouvez lancer l’unique test ADN express, arrivé par le bateau.',
      secret: 'Le Dr Vauclair vous a dit au téléphone, sans l’écrire : **« Sous l’ongle de l’index droit, il y a un brin de laine grise. Il a dû se raccrocher à une manche, une seconde. Il portait, lui, un costume noir. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêtrice', power: ['proximite'], powerText: 'recevoir les confidences des invités et du personnel.',
      brief: 'Les invités vous parlent volontiers. L’hôtesse du vestiaire est une ancienne camarade de lycée.',
      secret: 'L’hôtesse du vestiaire vous a glissé, à voix basse : **« Solène et Aurélien ? Ils sont ensemble depuis deux ans. Il ne l’a pas dit à sa famille. Elle organise le mariage de sa sœur, et elle dîne en cuisine. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger l’alarme, le Wi-Fi, les opérateurs et les banques.',
      brief: 'Vous croisez les données : alarme, éclairages, Wi-Fi, banques. Ce matin, vous avez parlé à l’installateur de l’alarme.',
      secret: 'L’installateur vous a confirmé : **la petite porte du passage de la chapelle a gardé un vieux contact, oublié de tous et relié à rien. Sa mémoire interne indique deux ouvertures cette nuit : 00 h 35 et 00 h 45, en temps universel.**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Réouverture du pont', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant la réouverture du pont, à 18 h, avec des événements (appel de la capitaine, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'Le pont rouvre à 18 h : ensuite, les cent invités pourront rentrer chez eux. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant la réouverture du pont',
  end: { short: 'Pont rouvert', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : le pont a rouvert, les invités sont partis, et le gérant du domaine a eu le temps de prendre un avocat et de préparer sa défense.' }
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
    { ep: 6, title: 'Épisode 6 — Neige noire' }
  ],
  bonus: [{ if: 'ep6:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du château ----------
export const map = {
  title: 'Le château de Malbrune', w: 1000, h: 680, ill: 'vh_carte',
  places: [
    { id: 'salle', name: 'Salle de bal', short: 'Bal', icon: '♫', x: 420, y: 470, sub: 'Piste, tables, vestiaire', pieces: ['A06', 'A07', 'B09', 'C13'],
      desc: 'Les nappes sont tachées, les ballons descendent. Sur l’estrade, une valise de disques. À l’entrée, le vestiaire et ses souches numérotées.' },
    { id: 'regie', name: 'Régie', short: 'Régie', icon: '◉', x: 560, y: 350, act: 2, sub: 'Cabine vitrée', pieces: ['B06', 'C03'],
      desc: 'Une cabine de verre au fond de la salle de bal : console, planning, trois horloges. Une porte donne droit sur la cour.' },
    { id: 'photo', name: 'Petit salon (photomaton)', short: 'Photos', icon: '▣', x: 240, y: 470, sub: 'La borne à photos', pieces: ['B05', 'B07'],
      desc: 'Un rideau rouge, des perruques, des cadres dorés. Des bandes de photos traînent partout, avec la même heure deux fois.' },
    { id: 'honneur', name: 'Salon d’honneur', short: 'Honneur', icon: '♜', x: 240, y: 330, sub: 'Portraits, téléphone fixe', pieces: ['B03', 'C08'],
      desc: 'Dix-sept ancêtres en habit, un chien endormi, un téléphone à cadran.' },
    { id: 'cour', name: 'Cour d’honneur', short: 'Cour', icon: '✦', x: 620, y: 560, sub: 'Porche des fumeurs', pieces: ['A04', 'A14'],
      desc: 'Des pavés luisants, un porche, un cendrier plein. D’ici, on voit la porte de la tour comme au théâtre.',
      actions: [{ id: 'capucine', label: 'Parler à Capucine Vial, sous le porche', name: 'Capucine Vial', kind: 'meet', when: { act: 1 }, sets: ['capucine_cour'], feed: 'a parlé à la demoiselle d’honneur',
        lines: [L('capucine', 'La nuit la plus longue de ma vie, et je ne parle pas que de l’heure en plus. J’ai fumé sous ce porche jusqu’au froid. On voit passer tout le monde, d’ici. Demandez-moi une heure, mais dites-moi laquelle : l’ancienne ou la nouvelle ?')] }] },
    { id: 'galerie', name: 'Galerie de l’Horloge', short: 'Galerie', icon: '◷', x: 800, y: 130, sub: 'Scène du crime (réalité augmentée)', pieces: ['A01', 'A03', 'B08', 'B11'],
      desc: 'Une galerie ouverte derrière le cadran, à quatorze mètres. La pluie de ce matin a tout lavé. Pointez votre téléphone pour la revoir telle qu’elle était cette nuit (écran « Réalité augmentée »).' },
    { id: 'tour', name: 'Tour de l’Horloge, escalier à vis', short: 'Escalier', icon: '⇵', x: 800, y: 320, act: 2, sub: 'Dans le noir', pieces: ['A05', 'B10'],
      desc: 'Soixante et onze marches usées, pas une ampoule. Prenez votre lampe.' },
    { id: 'douves', name: 'Douves sèches', short: 'Douves', icon: '▽', x: 860, y: 600, sub: 'Projecteur n° 3', pieces: ['A12', 'A13'],
      desc: 'Un fossé d’herbe mouillée. Trois projecteurs intacts, un brisé.' },
    { id: 'chai', name: 'Réserve du chai', short: 'Chai', icon: '♦', x: 420, y: 610, act: 2, sub: 'Perquisition minutée', lock: { flag: 'z:borne', text: 'Il faut un mandat : résolvez l’énigme « Le téléphone qui marche » (acte II).' }, pieces: ['C02', 'C11'],
      desc: 'Une cave voûtée, une porte de fer. Aurélien de Malbrune cherche la clé un peu trop longtemps.' },
    { id: 'chambre5', name: 'Chambre 5 (Armand Thévenet)', short: 'Ch. 5', icon: '⌘', x: 340, y: 200, act: 2, sub: 'Carnet, papiers', lock: { item: 'cle5', text: 'La chambre 5 est fermée à clé. La clé est dans la poche d’Armand Thévenet, dans l’orangerie.' }, pieces: ['B12', 'B13', 'C04'],
      desc: 'Un lit intact, un manteau sur la chaise, un carnet de moleskine et trois verres de dégustation dans leur étui.' },
    { id: 'appartement', name: 'Appartement d’Aurélien de Malbrune', short: 'Aurélien', icon: '⌂', x: 540, y: 200, act: 3, sub: 'Perquisition', pieces: ['C05', 'C12'],
      desc: 'Une chambre d’enfant devenue bureau. Une armoire normande, un peu décollée du mur.' },
    { id: 'orangerie', name: 'Orangerie', short: 'Orangerie', icon: '✚', x: 100, y: 580, sub: 'Réservé au Légiste', lock: { role: 'morgue', text: 'Accès réservé au Légiste.' }, pieces: ['A02', 'B01'],
      desc: 'Des citronniers en caisse, une verrière embuée. Le corps repose sous un drap.' },
    { id: 'rochebrac', name: 'Rochebrac (par téléphone)', short: 'Rochebrac', icon: '★', x: 100, y: 120, sub: 'Opérateur, presse, banque', pieces: ['A09', 'A11', 'C01'],
      desc: 'La brigade, l’hôpital, la salle des ventes : tout ce qui est de l’autre côté de l’eau.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, perquisition ----------
export const scenes = [
  { id: 'regie', act: 2, place: 'regie', title: 'La régie', ill: 'vh_regie', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'horloges', x: 500, y: 110, r: 30, zoom: 2, label: 'Les trois horloges', text: 'Trois cadrans, trois étiquettes : « Château », « Montréal », « UTC ». Sous le premier, un papier collé : « À 3 h → 2 h !!! ». Ici, personne ne pouvait oublier l’heure en trop.', sets: ['trois_horloges'] },
      { id: 'planning', x: 300, y: 400, r: 26, zoom: 3, label: 'Le planning de Solène Carpentier', text: 'Au crayon, à côté de « 2 h 40 », le second : **« A. au photomaton, avec du monde »**. La ligne a été gommée ; le creux se lit encore.', sets: ['planning_gomme'] },
      { id: 'chargeur', x: 720, y: 430, r: 18, zoom: 3, label: 'Un chargeur branché', text: 'Un vieux modèle à prise ronde, celui du téléphone d’Armand Thévenet. Personne à la régie n’a un appareil de ce genre.', sets: ['chargeur_regie'] },
      { id: 'fenetre', x: 880, y: 220, r: 50, zoom: 2, label: 'La fenêtre sur la cour', text: 'D’ici, on voit les pavés, mais pas la porte de la tour : un cyprès la cache.', sets: ['cypres'] },
      { id: 'micro', x: 180, y: 300, r: 24, zoom: 2, label: 'Le micro', text: 'Une étiquette : « Toast Aurélien, 2 h 38 ». Il attend toujours sur son pied.' }
    ] },
  { id: 'escalier', act: 2, place: 'tour', dark: true, beam: 15, title: 'L’escalier à vis, dans le noir', ill: 'vh_escalier', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'flute', x: 260, y: 400, r: 18, label: 'Un reflet dans une meurtrière', text: 'Poussée au fond d’une meurtrière : **une flûte de champagne**, vide. Au pied, un reste de colle : l’étiquette nominative a été arrachée. Placée sous scellé « seconde flûte ».', item: 'flute2' },
      { id: 'chaux', x: 600, y: 300, r: 18, label: 'Une trace claire sur le noyau de pierre', text: 'À hauteur de coude, une traînée de chaux rosée. Quelqu’un est redescendu les manches blanches.', sets: ['chaux_escalier'] },
      { id: 'chapelle', x: 850, y: 500, r: 26, label: 'La petite porte de la chapelle', text: 'Le verrou est ouvert, sans trace d’effraction. Il ne s’ouvre qu’avec la clé de la famille.', sets: ['verrou_chapelle'] },
      { id: 'interrupteur', x: 140, y: 180, r: 20, label: 'Un interrupteur', text: 'On l’enfonce : rien. Une étiquette de la main du gardien : « Ampoules mardi ».' }
    ] },
  { id: 'chai', act: 2, place: 'chai', title: 'Perquisition — la réserve du chai', ill: 'vh_chai', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Aurélien de Malbrune a appelé un avocat. Vous avez le temps légal : 5 minutes.', closed: 'L’avocat, au téléphone, a exigé la fin de la perquisition. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'rouleau', x: 700, y: 420, r: 22, zoom: 3, label: 'Un rouleau derrière les caisses', text: '**Un rouleau d’étiquettes « Château Malbrune 1929 »**, neuves. Quarante-huit restent collées sur la bande.', sets: ['rouleau_1929'] },
      { id: 'magnums', x: 280, y: 330, r: 40, zoom: 2, label: 'Des magnums sans étiquette', text: 'Une trentaine de magnums nus. Sur le bouchon de l’un d’eux, on lit à la loupe : 2009.', sets: ['magnums_2009'] },
      { id: 'the', x: 520, y: 460, r: 16, zoom: 3, label: 'Une bassine de thé froid', text: 'Des bouchons neufs y trempent. Ils ont déjà un siècle de couleur.', sets: ['bouchons_the'] },
      { id: 'niche', x: 860, y: 200, r: 30, zoom: 2, label: 'Une niche vide', text: 'Une ardoise : « 1929 — la dernière. Pour les noces d’une petite-fille. » La poussière dessine encore la bouteille.' },
      { id: 'registre', x: 160, y: 480, r: 18, zoom: 3, label: 'Le registre de cave', text: 'À la page « 1929 », de la main de Hugues de Malbrune : « Reste 1 ». La ligne date de mars.', sets: ['registre_un'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'telephone', act: 1, name: 'Téléphone d’Armand Thévenet', desc: 'Portable à l’ancienne, posé sur le parapet de la galerie. Relevé en réalité augmentée.' },
  { id: 'flute', act: 1, name: 'Flûte du parapet', desc: 'Flûte de champagne étiquetée « A. Thévenet », restée sur le parapet.' },
  { id: 'cle5', act: 1, name: 'Clé de la chambre 5', desc: 'Clé à médaille de cuivre, trouvée dans la poche d’Armand Thévenet.' },
  { id: 'flute2', act: 2, name: 'Seconde flûte', desc: 'Flûte de champagne cachée dans une meurtrière de l’escalier à vis, étiquette arrachée.' }
];

export const lab = [
  { item: 'telephone', act: 1, delay: 8, title: 'Téléphone', sets: ['tel_essuye'], result: 'L’écran a été **essuyé avec soin**. Il ne reste pas une empreinte, pas même celles de son propriétaire. On n’essuie pas son propre téléphone avant de tomber.' },
  { item: 'flute', act: 1, delay: 6, title: 'Flûte du parapet', sets: ['flute_seule'], result: 'Empreintes et salive d’Armand Thévenet, et de lui seul. Sur le parapet, à trente centimètres, le même vin a laissé un **second rond**.' },
  { item: 'flute2', act: 2, delay: 5, title: 'Seconde flûte', sets: ['flute_levres'], result: 'Même vin, même série. L’étiquette a été arrachée. Sur le bord, une trace de lèvres exploitable pour le **test ADN express** (un seul test possible). Sur le pied, de la chaux rosée.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Armand Thévenet', docName: 'Dr Étienne Vauclair, hôpital de Rochebrac', from: 'Rochebrac ; vous tenez le téléphone dans l’orangerie', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'vh_body', w: 1000, h: 640,
    intro: [L('vauclair', 'Bonjour. Je vous vois, et lui aussi, entre deux citronniers. Le pont est sous l’eau, alors vous serez mes mains. J’ai le temps pour quatre examens avant le parquet : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'dos', x: 520, y: 320, label: 'Le dos de la veste', key: true, sets: ['chaux_reins'], lines: [L('vauclair', 'De la chaux rosée, en bande, au niveau des reins. Pas aux genoux, pas aux mains. Il était adossé au parapet. Il n’est pas monté dessus.')] },
      { id: 'position', x: 700, y: 330, label: 'Le sens de la chute', key: true, sets: ['chute_arriere'], lines: [L('vauclair', 'Il est tombé en arrière. Quand on saute ou qu’on se penche, on part face au vide. Lui regardait quelqu’un.')] },
      { id: 'poche', x: 430, y: 300, label: 'Les poches', key: true, item: 'cle5', lines: [L('vauclair', 'Une clé à médaille de cuivre, chambre 5. Je vous la confie : sa chambre n’a pas encore été ouverte.')] },
      { id: 'montre', x: 600, y: 370, label: 'La chaîne de la montre', lines: [L('vauclair', 'La montre est au scellé, il reste la chaîne. Elle s’est arrêtée dans la chute. Quant à savoir de quel 2 h 40 elle parle, je suis médecin, pas horloger.')] },
      { id: 'visage', x: 170, y: 310, label: 'Le visage', lines: [L('vauclair', 'Rien de particulier. Il avait peu bu : je sens à peine le vin, et on m’a dit que vous étiez à un mariage.')] },
      { id: 'chaussures', x: 880, y: 330, label: 'Les chaussures', lines: [L('vauclair', 'Semelles de cuir, propres. Aucune trace de chaux dessous. Il n’a pas posé le pied sur ce parapet.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'belaid', num: '03 53 48 40 00', name: 'Capitaine Nora Belaïd',
    scripts: [
      { when: { act: 3 }, lines: [L('belaid', 'La banque et le laboratoire ont répondu. Le gérant du domaine a accepté un dernier entretien, filmé : profitez-en, interrompez-le quand il ment, pas avant. Et rejouez la nuit avec vos téléphones, en temps universel : je veux que ça tienne devant un juge.')] },
      { when: { act: 2 }, lines: [L('belaid', 'Donc il est mort une heure plus tôt, et son téléphone a écrit au marié après. Trouvez qui le portait. Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('belaid', 'Un marié qui donne rendez-vous à son parrain pour le pousser, avec un message pour preuve et une montre pour heure ? Trop commode. Datez la chute. Et méfiez-vous des horloges.')] }
    ] },
  { id: 'vauclair', num: '03 53 48 60 12', name: 'Dr Étienne Vauclair (médecine légale)',
    scripts: [{ lines: [L('vauclair', 'Vauclair. Envoyez vos scellés au laboratoire mobile depuis l’écran « Scellés et labo » : il est arrivé par le bateau, nous rappelons dès que le résultat tombe. Pour l’ADN express, c’est un seul test, et c’est le Légiste qui le lance.')] }] },
  { id: 'chateau', num: '03 53 48 88 00', name: 'Château de Malbrune (téléphone fixe)',
    scripts: [{ lines: [L('hugues', 'Malbrune, j’écoute… Ah, la gendarmerie. Je suis sous le portrait de mon grand-père. Il avait horreur du téléphone. Que puis-je pour vous ?')] }] },
  { id: 'capucine', num: '06 39 98 43 77', name: 'Capucine Vial',
    scripts: [
      { when: { flag: 'z:sursis' }, lines: [L('capucine', 'Solène dit qu’elle a vu Armand à 2 h 20 ? La nouvelle heure ? J’étais sous le porche. Il n’est passé personne en costume. Je vous dirai qui est passé, mais je veux signer un papier.')] },
      { lines: [L('capucine', 'Capucine, la demoiselle d’honneur. J’ai une bande de photomaton avec Béatrice : on fait la grimace. Elle ne riait pas, en fait. Elle regardait la porte.')] }
    ] },
  { id: 'maxence', num: '06 39 98 47 09', name: 'Maxence Thibault',
    scripts: [
      { when: { flag: 'maxence_libre' }, sets: ['maxence_verre'], lines: [L('maxence', 'Merci. Je peux enfin tenir la main de ma femme. Il faut que je vous dise : là-haut, il n’y avait que son téléphone et un verre. Le téléphone était posé bien droit, l’écran vers moi. Comme si on voulait que je le trouve.')] },
      { lines: [L('sys', 'Le téléphone de Maxence Thibault est confié à la gendarmerie : il est consigné au 1er étage. Seule la capitaine peut décider de le laisser libre.')] }
    ] },
  { id: 'odette', num: '06 39 98 91 05', name: 'Odette Gagnon (Montréal)',
    scripts: [{ lines: [L('odette', 'Allô ? Ici, c’est encore le matin. J’ai regardé toute la valse, monsieur. Il ne l’a pas lâchée une seconde. Et le grand frère qui devait parler, celui en gris, on ne l’a pas vu du tout. Il est revenu à la fin, en bleu.')], sets: ['odette_bleu'] }] },
  { id: 'enzo', num: '06 39 98 26 90', name: 'Enzo Marchetti (DJ)',
    scripts: [{ lines: [L('enzo', 'Enzo. J’ai noté toute la nuit sur la feuille de régie, minute par minute. Attention : j’écris l’heure que je vois au mur, donc il y a deux fois 2 h 40 sur ma feuille.')] }] },
  { id: 'ventes', num: '03 53 48 51 40', name: 'Salle des ventes de Rochebrac',
    scripts: [
      { when: { act: 2 }, lines: [L('ventes', 'Nous avons un message de M. Thévenet, samedi à 18 h 52 : « Ne vendez plus un seul Malbrune. Je vous écris mardi. » Il avait la voix d’un homme triste, pas d’un homme en colère.')] },
      { lines: [L('sys', 'Messagerie : « La salle des ventes est fermée le dimanche. En cas d’urgence, rappelez plus tard. »')] }
    ] },
  { id: 'lamarque', num: '06 39 98 70 31', name: 'Adjudant Pierre Lamarque',
    scripts: [{ lines: [L('lamarque', 'Lamarque. Le panorama est dans vos téléphones. J’ai consigné le marié parce que tout le désignait. À la réflexion, c’est ce qui aurait dû m’alerter.')] }] },
  { id: 'beatrice', num: '06 39 98 85 41', name: 'Béatrice Thévenet',
    scripts: [{ lines: [L('beatrice', 'Béatrice Thévenet. Je suis dans la chambre 9. Je garde sa montre sur les photos, vous me la rendrez ? Elle retardait toujours. Pas cette nuit.')] }] },
  { id: 'aurelien', num: '06 39 98 11 27', name: 'Aurélien de Malbrune',
    scripts: [{ lines: [L('aurelien', 'Aurélien de Malbrune. Je m’occupe des invités, il faut bien que quelqu’un le fasse. J’ai ma bande de photomaton, si vous voulez la photocopier.')] }] },
  { id: 'solene', num: '06 39 98 34 52', name: 'Solène Carpentier',
    scripts: [{ lines: [L('sys', 'Messagerie : « Solène Carpentier, réceptions et mariages. Je suis en événement. Je vous rappelle dans la minute. »')] }] },
  { id: 'thevenet', num: '06 39 98 09 74', name: 'Armand Thévenet', scripts: [{ lines: [L('sys', 'Le téléphone d’Armand Thévenet est sous scellé.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
export const msgs = [
  { id: 'belaid_call', act: 1, trig: { after: 3 }, kind: 'call', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    variants: [
      { if: 'ep6:solved', lines: [L('belaid', 'Nora Belaïd. La commandante Lacaze, à Bourg-Vallin, m’a parlé de vous : l’hôtel dans la neige, la coupure de courant. Vous avez l’habitude des endroits dont on ne sort pas.'), L('belaid', 'Un marié est consigné, il avait rendez-vous avec le mort. Trop simple. Vous avez jusqu’à 18 h, la réouverture du pont. Le légiste : 03 53 48 60 12.')] },
      { lines: [L('belaid', 'Nora Belaïd, je commande la brigade de Rochebrac. Armand Thévenet, expert en vins, tombé d’une tour en plein mariage. Le marié est consigné, il avait rendez-vous avec lui. Trop simple.'), L('belaid', 'Vous avez jusqu’à 18 h, la réouverture du pont. Le légiste : 03 53 48 60 12. Moi : 03 53 48 40 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'vauclair', fromName: 'Dr Étienne Vauclair (appel vidéo)', num: '03 53 48 60 12',
    text: 'Le Dr Vauclair vous appelle en vidéo : allez à l’orangerie, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', from: 'lamarque', fromName: 'Adjudant Pierre Lamarque', num: '06 39 98 70 31',
    text: 'Le panorama de la galerie filmé cette nuit à 4 h 55 est chargé dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour voir la galerie telle qu’elle était, avant la pluie. Pensez à saisir ce qui doit aller au labo.' },
  { id: 'odette_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'odette', fromName: 'Odette Gagnon', num: '06 39 98 91 05',
    text: 'Bonjour c’est Odette la grand-mère de Maxence. On me dit qu’on le garde enfermé. C’est une erreur. À 20 h 40 il dansait je l’ai vu. Appelez-moi, je ne dors plus.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    text: 'La capitaine Belaïd appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'solene_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'solene', fromName: 'Solène Carpentier (message vocal)', num: '06 39 98 34 52',
    lines: [L('solene', 'Solène Carpentier. On me dit que vous regardez le Wi-Fi. Ces bornes sont de vraies passoires, vous savez. Je l’ai vu dans la cour, M. Thévenet. Je l’ai vu comme je vous vois.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'aurelien', from: 'belaid', fromName: 'Salon d’honneur (vidéo)', num: '03 53 48 40 00',
    text: 'Aurélien de Malbrune est installé au salon d’honneur, caméra allumée. Il accepte de répéter sa version. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'aurelien_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'aurelien', fromName: 'Aurélien de Malbrune (message vocal)', num: '06 39 98 11 27',
    lines: [L('aurelien', 'Aurélien de Malbrune. Je répondrai à tout, mais mon avocat attend de l’autre côté du pont. À 18 h, il traverse. Après, ce sera avec lui.')] },
  { id: 'pont_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    text: '16 h. Mi-temps. La Vernelle baisse : le pont rouvre à 18 h. Après, je ne pourrai retenir personne sur cette île.' },
  { id: 'pont_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    text: '17 h 50. Les pompiers retirent les barrières. Dix minutes. Je veux votre accusation complète.' },
  { id: 'pont_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    text: '18 h. Le pont est ouvert, les premières voitures passent. Portez quand même votre accusation (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'VERNELLE TV', anchor: 'Marion Estrade', title: 'Édition spéciale : drame au château de Malbrune', ill: 'df_tv', params: { head: 'DRAME À MALBRUNE', sub: 'Un expert en vins tombe de la tour', channel: 'VERNELLE TV' },
    ticker: ['Crue : le pont de la Vernelle rouvrira à 18 h', 'Le marié entendu par les gendarmes', 'Heure d’hiver : avez-vous reculé vos montres ?'],
    lines: [L('estrade', 'Bonjour. Au château de Malbrune, la noce a tourné au drame. L’expert en vins Armand Thévenet est tombé de la tour de l’Horloge, à quatorze mètres de haut.'), L('estrade', 'Selon nos informations, il serait mort après le changement d’heure. Un témoin l’a vu, bien vivant, traverser la cour vers 2 h 20. Le marié, avec qui il avait rendez-vous, dansait encore un peu plus tôt, en direct pour sa grand-mère.'), L('estrade', 'Le message envoyé par la victime au marié est au cœur de l’enquête. L’île, elle, est toujours coupée du monde.')],
    claims: [
      { t: 'Armand Thévenet est mort après le changement d’heure.', false: true, why: 'Faux : le projecteur brisé par la chute s’éteint à 00:40:22 UTC, avant le changement d’heure (A14).' },
      { t: 'Il est tombé de la tour de l’Horloge.', false: false, why: 'Vrai : le corps est à la verticale de la galerie et n’a pas été déplacé (A01, B01).' },
      { t: 'Il a traversé la cour vers 2 h 20, bien vivant.', false: true, why: 'Faux : il était mort depuis quarante minutes (A14, A08).' },
      { t: 'Le marié dansait en direct pour sa grand-mère.', false: false, why: 'Vrai : sans interruption de 00:30:40 à 00:47:10 UTC (B09, A07).' },
      { t: 'La victime a envoyé elle-même le message au marié.', false: true, why: 'Faux : le message part à 01:12:30 UTC de la régie, après sa mort (A09, B02).' },
      { t: 'L’île est coupée du monde.', false: false, why: 'Vrai : pont fermé depuis samedi 22 h 15 (A11).' }
    ] },
  { act: 3, channel: 'VERNELLE TV', anchor: 'Marion Estrade', title: 'Édition spéciale : l’heure de trop', ill: 'df_tv', params: { head: 'L’HEURE DE TROP', sub: 'L’enquête bascule', channel: 'VERNELLE TV' },
    ticker: ['Malbrune : la victime serait morte une heure plus tôt', 'Des magnums de 1929 examinés au laboratoire', 'Le marié mis hors de cause ?'],
    lines: [L('estrade', 'Rebondissement à Malbrune. Armand Thévenet serait mort une heure plus tôt qu’on ne le croyait, au premier passage de deux heures quarante.'), L('estrade', 'Le frère de la mariée, Aurélien de Malbrune, assure qu’il était au photomaton à l’heure de la chute. L’organisatrice, elle, n’aurait pas quitté la régie de deux à trois heures.'), L('estrade', 'Douze magnums de 1929 ont été vendus en juin pour 216 000 €. Le domaine l’assure : ils sont authentiques. La victime s’apprêtait à écrire à la salle des ventes.')],
    claims: [
      { t: 'La mort date du premier passage de 2 h 40.', false: false, why: 'Vrai : 00:40:22 UTC (A14, A12).' },
      { t: 'Aurélien de Malbrune était au photomaton à l’heure de la chute.', false: true, why: 'Faux : sa bande n° 214 date du second 2 h 41 (B07) ; il manque son toast (B06).' },
      { t: 'L’organisatrice n’a pas quitté la régie.', false: true, why: 'Faux : régie vide à 2 h 22 (B06) ; elle est vue dans la cour (C07).' },
      { t: 'Douze magnums ont été vendus 216 000 €.', false: false, why: 'Vrai : facture et relevé (B12, C01).' },
      { t: 'Ces magnums de 1929 sont authentiques.', false: true, why: 'Faux : vin postérieur à 1945 (C02), étiquette postérieure à 1972 (C11).' },
      { t: 'La victime allait écrire à la salle des ventes.', false: false, why: 'Vrai : sa lettre était prête (C04, B13).' }
    ] }
];

// ---------- Trajets (frise, reconstitution) ----------
const EDGES = [['salle', 'regie', 1], ['salle', 'photo', 1], ['salle', 'honneur', 1], ['salle', 'cuisine', 1], ['salle', 'cour', 1], ['salle', 'chapelle', 1], ['regie', 'cour', 1], ['cour', 'tour', 1], ['chapelle', 'tour', 1], ['tour', 'galerie', 2], ['cour', 'pont', 3], ['cour', 'douves', 2]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m] of edges) if (d[a] && d[b]) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la nuit (UTC) ----------
const FP = [['salle', 'Salle de bal'], ['regie', 'Régie'], ['photo', 'Petit salon (photomaton)'], ['honneur', 'Salon d’honneur'], ['cuisine', 'Cuisine'], ['cour', 'Cour d’honneur'], ['chapelle', 'Passage de la chapelle'], ['tour', 'Tour de l’Horloge (bas)'], ['galerie', 'Galerie de l’Horloge'], ['douves', 'Douves sèches'], ['pont', 'Pont de la Vernelle']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['00:31', '00:40', '00:53', '01:41'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['thevenet', 'aurelien'],
  intro: 'La nuit en temps universel (UTC), la seule horloge qui ne recule pas. 00 h 40 UTC est le premier 2 h 40, 01 h 41 UTC le second 2 h 41. Où était chacun ?',
  people: [['thevenet', 'Armand Thévenet (la victime)'], ['aurelien', 'Aurélien de Malbrune'], ['solene', 'Solène Carpentier'], ['maxence', 'Maxence Thibault'], ['diane', 'Diane de Malbrune'], ['hugues', 'Hugues de Malbrune'], ['beatrice', 'Béatrice Thévenet'], ['gaspard', 'Gaspard Roussel']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: travelFor(FP.map(([id]) => id)),
  cells: {
    thevenet: row(['tour', 'galerie', 'douves', 'douves'], {
      '00:31': [pr('tour', 2, 'la porte de la tour s’ouvre à 00:31:05 (A05) et son téléphone s’y accroche à 00:31:20 (B02).')],
      '00:40': [pr('galerie', 1, 'il tombe de la galerie : le projecteur n° 3 se brise à 00:40:22 (A14, A01).', ['z:heure'])],
      '00:53': [pr('douves', 2, 'le corps n’a pas été déplacé (B01) ; seul son téléphone voyage (B02).')],
      '01:41': [pr('douves', 2, 'le corps n’a pas été déplacé (B01).')]
    }),
    aurelien: row(['salle', 'galerie', 'regie', 'photo'], {
      '00:31': [pr('salle', 2, 'au début de la valse, il confirme son toast au DJ (B06).')],
      '00:40': [pr('galerie', 3, 'la chaux du parapet est sur sa jaquette (C09), déposée au vestiaire six minutes plus tard (C13).'), pr('galerie', 2, 'son ADN sur la seconde flûte (test ADN express).', ['adn_aurelien'])],
      '00:53': [pr('regie', 2, 'à 2 h 53 (été), il parle à Solène à la régie (B06).')],
      '01:41': [pr('photo', 2, 'bande n° 214, 02:41 à l’heure d’hiver (B07).')]
    }, { '00:31': cl('salle', 'son audition', 3), '00:40': cl('photo', 'La Dépêche (A11)'), '00:53': cl('salle', 'son audition', 3), '01:41': cl('photo', 'La Dépêche (A11)') }),
    solene: row(['regie', 'regie', 'regie', 'regie'], {
      '00:31': [pr('regie', 1, 'à côté du DJ, de la valse jusqu’à l’annonce (A10).')],
      '00:40': [pr('regie', 1, 'à côté du DJ, de la valse jusqu’à l’annonce (A10).')],
      '00:53': [pr('regie', 1, 'à côté du DJ, de la valse jusqu’à l’annonce (A10).')]
    }, all(() => cl('regie', 'son audition'))),
    maxence: row(['salle', 'salle', 'salle', 'galerie'], {
      '00:31': [pr('salle', 2, 'à l’image sans interruption de 00:30:40 à 00:47:10 (B09).')],
      '00:40': [pr('salle', 1, 'il valse sous les yeux d’Odette Gagnon, à 20 h 40 à Montréal (A07).'), pr('salle', 2, 'à l’image sans interruption de 00:30:40 à 00:47:10 (B09).')],
      '01:41': [pr('galerie', 1, 'troisième passage dans la tour, de 01:36:20 à 01:46:50 (A05) ; il l’avoue.', ['maxence_galerie'])]
    }, { '00:31': cl('salle', 'son audition'), '00:40': cl('salle', 'son audition'), '01:41': cl('tour', 'son audition', 2) }),
    diane: row(['salle', 'salle', 'salle', 'salle'], {
      '00:31': [pr('salle', 2, 'à l’image sans interruption de 00:30:40 à 00:47:10 (B09).')],
      '00:40': [pr('salle', 1, 'elle valse sous les yeux d’Odette Gagnon (A07).'), pr('salle', 2, 'à l’image sans interruption de 00:30:40 à 00:47:10 (B09).')]
    }, all(() => cl('salle', 'son audition'))),
    hugues: row(['honneur', 'honneur', 'salle', 'salle'], {
      '00:31': [pr('honneur', 2, 'au téléphone fixe avec la préfecture de 00:28 à 00:47 (B03).')],
      '00:40': [pr('honneur', 2, 'au téléphone fixe avec la préfecture de 00:28 à 00:47 (B03).')]
    }, { '00:31': cl('honneur', 'son audition'), '00:40': cl('honneur', 'son audition') }),
    beatrice: row(['photo', 'photo', 'photo', 'photo'], {
      '00:31': [pr('photo', 2, 'au photomaton pendant la valse (B05).')],
      '00:40': [pr('photo', 2, 'bandes n° 187 (02:37) et n° 189 (02:41), avant le changement d’heure (B07).')],
      '00:53': [pr('photo', 2, 'elle y reste jusqu’au changement d’heure (B05).')],
      '01:41': [pr('photo', 2, 'elle voit Aurélien arriver avec toute une bande (B05).')]
    }, all(() => cl('photo', 'son audition', 2))),
    gaspard: row(['pont', 'pont', 'pont', 'cuisine'], {
      '00:31': [pr('pont', 2, 'avec les pompiers de 00:25 à 00:58 (B03).')],
      '00:40': [pr('pont', 2, 'sur la photo de l’échelle de crue à 00:41 (B03).')],
      '00:53': [pr('pont', 2, 'avec les pompiers de 00:25 à 00:58 (B03).')]
    }, all((s) => cl(s === '01:41' ? 'cuisine' : 'pont', 'son audition')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'rendezvous', act: 2, a: 'maxence', b: 'solene', title: 'Maxence Thibault face à Solène Carpentier : le rendez-vous',
    intro: 'Le marié, sorti un instant de sa chambre, et l’organisatrice, face à face. L’un a reçu un message, l’autre a vu passer celui qui l’aurait écrit. Ils ne peuvent pas avoir raison tous les deux sur tout.',
    outro: 'Solène Carpentier regarde sa montre, par réflexe. Maxence Thibault, lui, la regarde enfin en face.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'Je suis allé jusqu’à la porte de la tour. Je ne suis pas monté.', b: 'Un serveur l’a vu sortir. Tout le monde le sait.',
        opts: [
          { t: 'Monsieur Thibault, la porte de la tour s’ouvre à 01:36:20 et à 01:46:50 UTC : dix minutes. C’est long, pour une porte (A05).', ok: true, sets: ['maxence_galerie'], reply: [L('maxence', 'D’accord. Je suis monté. Il n’y avait personne. Son téléphone était posé là, tout seul !'), L('solene', 'Vous voyez, il ment.', true)] },
          { t: 'Madame Carpentier, depuis combien de temps travaillez-vous ici ?', reply: [L('solene', 'Trois ans. Soixante-quatre mariages. Aucun mort.')] },
          { t: 'Monsieur Thibault, vous héritez de votre parrain.', reply: [L('maxence', 'Je n’en savais rien. J’aurais préféré qu’il soit au dessert.')] }
        ] },
      { a: 'Ce message ne lui ressemblait pas. Il m’appelait « filleul ».', b: 'Il l’a envoyé à 2 h 12. Je l’ai vu passer à 2 h 20, le téléphone à la main.',
        opts: [
          { t: 'Madame Carpentier, à cette heure-là, Armand Thévenet était mort depuis plus d’une demi-heure : il tombe à 00:40:22 UTC (A14).', ok: true, requires: ['z:heure'], sets: ['solene_mort'], reply: [L('solene', 'Alors… j’ai dû confondre avec un autre invité.'), L('maxence', 'Vous étiez sûre de vous, ce matin. Vous étiez sûre, et on m’a enfermé.', true)] },
          { t: 'Monsieur Thibault, pourquoi « filleul » ?', reply: [L('maxence', 'Parce que je l’étais. Il disait que c’était le seul titre qu’il ait jamais donné sans se tromper.')] },
          { t: 'Madame Carpentier, le brouillard était-il épais ?', reply: [L('solene', 'Dans les douves, oui. Dans la cour, on y voyait très bien.')] }
        ] },
      { a: 'Alors qui avait son téléphone ?', b: 'Je n’ai pas quitté la régie. Je ne peux pas vous aider.',
        opts: [
          { t: 'Madame Carpentier, le téléphone est à la régie de 00:53:10 à 01:12:30 UTC, et le message en part. Vous y étiez seule (B02, B06).', ok: true, requires: ['z:borne'], sets: ['solene_tel'], reply: [L('solene', 'Je veux un avocat.'), L('maxence', 'C’est vous qui m’avez écrit. C’est vous.', true)] },
          { t: 'Monsieur Thibault, avez-vous touché à ce téléphone ?', reply: [L('maxence', 'Non. Je n’ai pas osé.')] },
          { t: 'Madame Carpentier, combien de téléphones avez-vous ?', reply: [L('solene', 'Deux. Un pour les clients, un pour les problèmes.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Jérôme Daubrac, avocat de la défense', bonus: 3,
  intro: 'Le juge des libertés, joint en visioconférence, vous accorde dix minutes. Me Jérôme Daubrac, avocat d’Aurélien de Malbrune, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
  rounds: [
    { objection: '« Monsieur le juge, la montre de la victime s’est arrêtée à 2 h 40. À 2 h 41, mon client était au photomaton, avec cinq témoins. L’affaire est close. »',
      opts: [
        { t: 'Il a été 2 h 40 deux fois : la chute brise le projecteur à 00:40:22 UTC (A14), et la bande n° 214 est postérieure au changement d’heure, donc de 01 h 41 UTC (B07).', ok: true, reply: [L('avocat', 'Soit. C’était le premier 2 h 40. Cela ne place pas mon client en haut de cette tour.')] },
        { t: 'Les cinq témoins avaient bu.', reply: [L('avocat', 'La machine, elle, était sobre.')] },
        { t: 'La montre retardait.', reply: [L('avocat', 'Prouvez-le. L’horloger dit le contraire.')] }
      ] },
    { objection: '« Personne n’a vu mon client traverser la cour ni entrer dans la tour. »',
      opts: [
        { t: 'Il connaît bien le château.', reply: [L('avocat', 'Il y est né. Ce n’est pas un crime.')] },
        { t: 'Il est passé par la chapelle, dont il a la clé (A06, C08) ; sa jaquette porte la chaux du parapet (C09) et il s’en débarrasse six minutes après la chute (C13).', ok: true, reply: [L('avocat', 'Hm. Admettons qu’il soit monté. Un homme peut tomber tout seul.')] },
        { t: 'Il y avait du brouillard.', reply: [L('avocat', 'Alors personne ne sait rien, et vous non plus.')] }
      ] },
    { objection: '« La victime avait bu. Le parapet était bas. C’est un accident. »',
      opts: [
        { t: 'Aucune trace d’escalade sur la chaux tendre (A01), une chute en arrière, dos au vide (B01), et une seconde flûte emportée (A03, B08).', ok: true, reply: [L('avocat', 'Et le message ? Il l’a bien envoyé, ce message !'), L('narr', 'Le juge lève les yeux : « À 01:12 UTC, maître ? Trente-deux minutes après sa mort ? »')] },
        { t: 'Le parapet mesure plus d’un mètre.', reply: [L('avocat', 'On tombe de moins haut que cela.')] },
        { t: 'Il ne buvait jamais.', reply: [L('avocat', 'Un expert en vins ?')] }
      ] },
    { objection: '« Et pourquoi mon client aurait-il tué l’homme qui a fait la réputation de ses vins ? »',
      opts: [
        { t: 'Ils s’étaient disputés.', reply: [L('avocat', 'C’est le marié qui s’est disputé avec lui.')] },
        { t: 'Il convoitait l’héritage.', reply: [L('avocat', 'Il n’hérite de rien.')] },
        { t: 'Il vendait de faux « 1929 » (C02, C11), étiquettes commandées en mai (C12), 216 000 € encaissés (C01) ; Thévenet portait plainte mardi (C04).', ok: true, reply: [L('avocat', 'Je… je n’ai pas d’autre question, monsieur le juge.')] }
      ] }
  ]
};

// ---------- Film final ----------
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de la brigade de recherches de Rochebrac. Avec Aurélien de Malbrune, Solène Carpentier, et la montre d’Armand Thévenet.',
  witnesses: [],
  frames: [
    { t: 'Printemps 2027', ill: 'vh_frame', params: { k: 'etiquettes' }, tags: ['acc:pourquoi', 'hint:etiquette', 'hint:mobile'], narr: 'Dans la réserve du chai, Aurélien de Malbrune colle une étiquette neuve sur un magnum de 2009. Elle dit « 1929 ». Elle dit aussi « 24615 ».' },
    { t: 'Samedi, 18 h 30', ill: 'vh_frame', params: { k: 'degustation' }, tags: ['acc:pourquoi', 'hint:mobile'], narr: 'Au vin d’honneur, Armand Thévenet lève son verre, sent, goûte. Il repose le verre. Il regarde Aurélien, qui sourit.' },
    { t: '2 h 31, heure d’été', ill: 'vh_frame', params: { k: 'valse' }, tags: ['hint:montreal', 'frise:thevenet:00:31', 'frise:maxence:00:40', 'frise:diane:00:40'], narr: 'La valse commence. À Montréal, une vieille dame en robe du soir ne cligne pas des yeux. Dans la tour, Armand Thévenet monte, deux flûtes à la main.' },
    { t: '2 h 38, heure d’été', ill: 'vh_frame', params: { k: 'micro' }, tags: ['hint:alibi', 'frise:aurelien:00:31'], narr: 'Le DJ tend le micro. Personne ne le prend. Le maître de cérémonie est passé par la chapelle.' },
    { t: '2 h 40, heure d’été', ill: 'vh_frame', params: { k: 'galerie' }, tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'hint:chute', 'hint:montre', 'frise:aurelien:00:40', 'frise:thevenet:00:40'], narr: '« Dis-le toi-même, et je dirai que tu m’as aidé. — Donnez-moi un an. — Mardi. » Il s’adosse au parapet. Deux mains en avant. En bas, un projecteur s’éteint.' },
    { t: '2 h 46, heure d’été', ill: 'vh_frame', params: { k: 'vestiaire' }, tags: ['hint:alibi'], narr: 'Au vestiaire, une jaquette grise aux manches blanches. « Surtout, ne brossez pas. » Il repart en blazer bleu.' },
    { t: '2 h 53, heure d’été', ill: 'vh_frame', params: { k: 'regie' }, tags: ['acc:complice', 'hint:borne', 'hint:complice', 'frise:aurelien:00:53'], narr: 'À la régie, il pose sur la console un téléphone qui n’est pas le sien. Solène Carpentier regarde les trois horloges.' },
    { t: '3 h → 2 h', ill: 'vh_frame', params: { k: 'horloge' }, tags: ['acc:mise', 'acc:quand', 'hint:montre', 'hint:sursis'], narr: 'Les cent invités comptent à rebours. Les aiguilles reculent. Armand Thévenet vient de gagner une heure de vie, sur le papier.' },
    { t: '2 h 12, heure d’hiver', ill: 'vh_frame', params: { k: 'message' }, tags: ['acc:mise', 'acc:complice', 'hint:borne', 'hint:complice', 'hint:sursis'], narr: '1-9-2-9. L’écran s’ouvre. « Rejoins-moi à la tour à 2 h 35. » Elle n’écrit pas « filleul ». Elle ne pouvait pas savoir.' },
    { t: '2 h 36, heure d’hiver', ill: 'vh_frame', params: { k: 'marie' }, tags: ['acc:mise', 'frise:maxence:01:41'], narr: 'Le marié monte les soixante et onze marches. En haut, un verre, un téléphone, du brouillard. Il appelle son parrain.' },
    { t: '2 h 41, heure d’hiver', ill: 'vh_frame', params: { k: 'photomaton' }, tags: ['hint:photomaton', 'frise:aurelien:01:41', 'acc:quand'], narr: '« Quelle heure est-il ? Tout le monde regarde l’heure ! » Quatre éclairs. Bande n° 214. Un alibi parfait, pour la mauvaise heure.' },
    { t: 'Dimanche, 17 h 50', ill: 'vh_frame', params: { k: 'fin' }, tags: ['chrono', 'acc:qui'], narr: 'L’eau est redescendue. Les pompiers retirent la dernière barrière. En haut de la tour, l’horloge est arrêtée. Personne n’ose demander l’heure.' }
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN express — la seconde flûte', item: 'flute2', delay: 12, cost: 10, power: 'morgue',
    intro: 'Sur le bord de la seconde flûte, le laboratoire mobile a relevé une trace de lèvres. L’appareil arrivé par le bateau peut la comparer à **un seul profil** parmi ceux prélevés ce matin : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver la seconde flûte : fouillez à la lampe l’escalier à vis de la tour (carte → Tour de l’Horloge).',
    candidates: [
      { id: 'aurelien', name: 'Aurélien de Malbrune', sub: 'Gérant du domaine (prélèvement de 14 h 10)', match: true, sets: ['adn_aurelien'], result: '**Correspondance.** La trace sur la seconde flûte est celle d’Aurélien de Malbrune. Il a bu avec Armand Thévenet, et il a caché son verre dans la tour.' },
      { id: 'maxence', name: 'Maxence Thibault', sub: 'Marié (prélèvement de 14 h 05)', result: 'Pas de correspondance. Maxence Thibault n’a pas bu dans cette flûte.' },
      { id: 'solene', name: 'Solène Carpentier', sub: 'Organisatrice (prélèvement de 14 h 25)', result: 'Pas de correspondance.' },
      { id: 'beatrice', name: 'Béatrice Thévenet', sub: 'Épouse séparée (prélèvement de 14 h 15)', result: 'Pas de correspondance.' },
      { id: 'hugues', name: 'Hugues de Malbrune', sub: 'Châtelain (prélèvement de 14 h)', result: 'Pas de correspondance.' }
    ] }
];

// 2. Réalité augmentée : la galerie telle qu'elle était la nuit du crime (panorama de 4 h 55).
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 600.
export const ar = [
  { id: 'galerie', act: 1, title: 'Réalité augmentée — la galerie de l’Horloge cette nuit', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par l’adjudant Lamarque — cette nuit, 4 h 55', atShort: 'Cette nuit',
    intro: 'La pluie du matin a lavé la galerie. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de la nuit se superpose au décor.',
    now: { ill: 'vh_ar', params: { t: 'now' } }, then: { ill: 'vh_ar', params: { t: 'then' } },
    hot: [
      { id: 'cadran', x: 600, y: 440, r: 90, label: 'Le dos du cadran', text: 'L’horloge est arrêtée depuis minuit passé, pour ne pas sonner deux fois deux heures. Elle ne dira rien.' },
      { id: 'telephone', x: 1040, y: 520, r: 80, key: true, label: 'Le téléphone sur le parapet', text: 'Posé bien droit, l’écran vers l’escalier. Un homme qui tombe ne range pas son téléphone. Placé sous scellé « téléphone ».', item: 'telephone' },
      { id: 'flute', x: 1330, y: 500, r: 70, key: true, label: 'La flûte de champagne', text: 'À demi pleine, étiquetée « A. Thévenet ». Placée sous scellé « flûte ».', item: 'flute' },
      { id: 'rond', x: 1530, y: 530, r: 70, key: true, label: 'Un second rond humide', text: 'Même taille que le premier, à trente centimètres. Une autre flûte était là : quelqu’un l’a emportée.', sets: ['second_rond'] },
      { id: 'frottement', x: 1860, y: 590, r: 90, key: true, label: 'La chaux frottée', text: 'Une bande lissée sur soixante centimètres, à hauteur de reins. De part et d’autre, **deux marques d’avant-bras** : quelqu’un s’est appuyé là pour regarder en bas.', sets: ['avant_bras'] },
      { id: 'vide', x: 2380, y: 480, r: 80, label: 'La vue sur la fête', text: 'Entre deux créneaux, les fenêtres de la salle de bal. D’ici, on pouvait voir tourner les mariés.' }
    ] }
];

// 3. Plan du château en 3D : cour surveillée par les fumeurs, passage de la chapelle, clés de famille.
export const plan3d = [
  { id: 'chateau', act: 2, title: 'Le château de Malbrune en 3D', w: 600, h: 400,
    intro: 'Faites tourner le château. En rouge, ce que voient les fumeurs sous le porche. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses portes et ses clés.',
    labels: { legend: 'visible depuis le porche des fumeurs', avoid: 'sans traverser la cour, sous les yeux des fumeurs', avoidShort: 'sans être vu de la cour', unseen: 'sans être vu de la cour', hub: 'Tourner le château : salle de bal, cour, chapelle, tour, clés de famille' },
    floors: [{ id: 'ss', name: 'Sous-sol et douves' }, { id: 'rdc', name: 'Rez-de-chaussée' }, { id: 'haut', name: 'Étage et galerie' }],
    rooms: [
      { id: 'chai', floor: 'ss', name: 'Réserve du chai', short: 'Chai', x: 20, y: 200, w: 200, h: 120 },
      { id: 'douves', floor: 'ss', name: 'Douves sèches', short: 'Douves', x: 470, y: 40, w: 110, h: 320 },
      { id: 'honneur', floor: 'rdc', name: 'Salon d’honneur', short: 'Honneur', x: 20, y: 40, w: 130, h: 110 },
      { id: 'photo', floor: 'rdc', name: 'Petit salon (photomaton)', short: 'Photos', x: 20, y: 160, w: 130, h: 100 },
      { id: 'cuisine', floor: 'rdc', name: 'Cuisine', short: 'Cuisine', x: 20, y: 270, w: 130, h: 100 },
      { id: 'salle', floor: 'rdc', name: 'Salle de bal', short: 'Bal', x: 160, y: 130, w: 160, h: 150 },
      { id: 'regie', floor: 'rdc', name: 'Régie', short: 'Régie', x: 160, y: 290, w: 160, h: 80 },
      { id: 'chapelle', floor: 'rdc', name: 'Passage de la chapelle', short: 'Chapelle', x: 160, y: 40, w: 290, h: 80, blind: true },
      { id: 'cour', floor: 'rdc', name: 'Cour d’honneur', short: 'Cour', x: 330, y: 130, w: 120, h: 240, cam: true },
      { id: 'tour', floor: 'rdc', name: 'Tour de l’Horloge (bas)', short: 'Tour', x: 460, y: 60, w: 110, h: 130 },
      { id: 'chambres', floor: 'haut', name: 'Chambres', short: 'Chambres', x: 20, y: 130, w: 300, h: 150 },
      { id: 'galerie', floor: 'haut', name: 'Galerie de l’Horloge', short: 'Galerie', x: 460, y: 60, w: 110, h: 130 }
    ],
    doors: [
      { id: 'd_honneur', floor: 'rdc', a: 'salle', b: 'honneur', x: 155, y: 140, who: 'all', label: 'Porte du salon d’honneur' },
      { id: 'd_photo', floor: 'rdc', a: 'salle', b: 'photo', x: 155, y: 210, who: 'all', label: 'Porte du petit salon' },
      { id: 'd_cuis', floor: 'rdc', a: 'salle', b: 'cuisine', x: 155, y: 275, who: 'all', label: 'Porte de la cuisine' },
      { id: 'd_regie', floor: 'rdc', a: 'salle', b: 'regie', x: 240, y: 285, who: 'all', label: 'Porte vitrée de la régie' },
      { id: 'd_cour', floor: 'rdc', a: 'salle', b: 'cour', x: 325, y: 205, kind: 'entree', short: 'Cour', who: 'all', label: 'Grande porte de la salle de bal' },
      { id: 'd_rcour', floor: 'rdc', a: 'regie', b: 'cour', x: 325, y: 330, who: 'all', label: 'Porte de service de la régie' },
      { id: 'd_chap', floor: 'rdc', a: 'salle', b: 'chapelle', x: 240, y: 125, who: ['aurelien', 'hugues'], label: 'Porte du passage de la chapelle (clé de famille)' },
      { id: 'd_chtour', floor: 'rdc', a: 'chapelle', b: 'tour', x: 455, y: 85, who: ['aurelien', 'hugues'], label: 'Petite porte de la tour, côté chapelle (clé de famille)', note: 'trouvée ouverte au matin' },
      { id: 'd_tour', floor: 'rdc', a: 'cour', b: 'tour', x: 455, y: 160, kind: 'entree', short: 'Tour', cam: true, who: 'all', label: 'Porte de la tour, côté cour', note: 'ouverte par Armand Thévenet avec la clé du gardien' },
      { id: 'd_vis', floor: 'haut', a: 'tour', b: 'galerie', x: 515, y: 125, who: 'all', label: 'Escalier à vis (71 marches)' },
      { id: 'd_etage', floor: 'haut', a: 'salle', b: 'chambres', x: 240, y: 205, who: 'all', label: 'Grand escalier' },
      { id: 'd_chai', floor: 'ss', a: 'cuisine', b: 'chai', x: 100, y: 260, who: ['aurelien', 'hugues'], label: 'Porte de fer du chai (clé de famille)' },
      { id: 'd_douves', floor: 'ss', a: 'cour', b: 'douves', x: 465, y: 300, who: 'all', label: 'Escalier des douves' }
    ],
    cams: [
      { floor: 'rdc', x: 390, y: 360, cone: 'M390,360 L335,135 L448,135 Z' }
    ],
    people: [
      { id: 'aurelien', name: 'Aurélien de Malbrune (clés de famille)' }, { id: 'hugues', name: 'Hugues de Malbrune (clés de famille)' },
      { id: 'solene', name: 'Solène Carpentier' }, { id: 'maxence', name: 'Maxence Thibault' }, { id: 'beatrice', name: 'Béatrice Thévenet' }
    ],
    finds: [
      { id: 'f_aller', who: 'aurelien', from: 'salle', to: 'galerie', avoid: true, sets: ['plan_chapelle'], label: 'Avec la clé de famille, on rejoint la galerie sans traverser la cour', text: 'Salle de bal, passage de la chapelle, tour, escalier à vis : 4 minutes (A04), et les fumeurs ne voient personne.' },
      { id: 'f_retour', who: 'aurelien', from: 'galerie', to: 'regie', avoid: true, sets: ['plan_retour'], label: 'Et de la galerie à la régie, le même chemin suffit', text: 'Tour, chapelle, salle de bal, régie : le trajet exact du téléphone d’Armand Thévenet (B02).' },
      { id: 'f_maxence', who: 'maxence', from: 'salle', to: 'galerie', avoid: true, none: true, sets: ['plan_maxence'], label: 'Sans la clé de famille, il faut traverser la cour', text: 'Maxence Thibault, comme tous les invités, ne peut entrer dans la tour que sous les yeux des fumeurs.' },
      { id: 'f_solene', who: 'solene', from: 'regie', to: 'galerie', avoid: false, sets: ['plan_solene'], label: 'De la régie à la galerie, Solène Carpentier passe par la cour', text: 'Régie, cour, tour, galerie : 4 minutes (A04). Quelqu’un, sous le porche, a pu la voir.' }
    ] }
];

// 4. Appel de la capitaine : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la capitaine', from: 'belaid', fromName: 'Capitaine Nora Belaïd', num: '03 53 48 40 00',
    intro: [L('belaid', 'Belaïd. Le procureur m’attend dans vingt minutes et je dois lui dire quelque chose. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('belaid', 'Bien. J’y vais. Je vous rappelle s’il y a du nouveau. Et trouvez-moi qui a promené ce téléphone.')],
    questions: [
      { q: 'D’abord l’heure. La montre dit 2 h 40, le message part à 2 h 12, un témoin le voit à 2 h 20. Je dis quoi au procureur ?',
        opts: [
          { t: 'Qu’il est tombé au premier 2 h 40, à l’heure d’été : 00 h 40 UTC. Le message est parti après sa mort.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('belaid', 'Un mort qui écrit… Ça me va. Et votre témoin de 2 h 20 devient intéressant.')], fx: '+3 pts' },
          { t: 'Qu’il est mort à 2 h 40, heure d’hiver, comme le dit le médecin.', min: 15, reply: [L('belaid', 'Vous êtes sûrs ? Le parquet va relancer toutes les auditions sur cette heure-là. Vous perdez un quart d’heure.')], fx: 'les auditions sont relancées' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('belaid', 'Je ne peux pas aller voir un procureur avec « on ne sait pas ».')] }
        ] },
      { q: 'Le marié. Il est consigné dans sa chambre depuis l’aube. Je le laisse où il est, je le libère, je prépare la garde à vue ?',
        opts: [
          { t: 'Libérez-le : à 00 h 40 UTC, il valse en direct devant sa grand-mère, sans interruption.', ok: true, gain: 3, sets: ['maxence_libre'], reply: [L('belaid', 'D’accord. Il descend rejoindre sa femme, et il vous doit une danse. Appelez-le : il aura peut-être des choses à vous dire, maintenant.')], fx: 'Maxence Thibault devient joignable' },
          { t: 'Laissez-le consigné jusqu’à 18 h, on ne sait jamais.', pts: 2, reply: [L('belaid', 'Comme vous voudrez. Il ne dira plus rien à personne avant 18 h.')] },
          { t: 'Garde à vue à la réouverture : le rendez-vous et l’héritage suffisent.', pts: 8, reply: [L('belaid', 'Vraiment ? Je n’aime pas ça. J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose : le procureur me signe une réquisition bancaire, une seule, tout de suite. Sur qui ?',
        opts: [
          { t: 'Sur Aurélien de Malbrune : il manque son toast deux minutes avant la chute, et les 216 000 € des magnums sont partis sur un compte …7730.', ok: true, gain: 3, min: -10, sets: ['requisition_aurelien'], reply: [L('belaid', 'Le fils de la maison… Bon. La banque répondra avant 17 h. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur Béatrice Thévenet.', min: 10, reply: [L('belaid', 'La veuve ? Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Maxence Thibault.', min: 10, reply: [L('belaid', 'Un professeur de musique ? Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps (UTC).
const WP = FP.filter(([id]) => !['douves', 'cuisine', 'honneur'].includes(id));
export const walk = [
  { id: 'premiere', act: 3, title: 'Reconstitution avec les téléphones : 00 h 30 – 00 h 56 UTC', scale: 3, start: '00:30', end: '00:56',
    intro: 'Le premier 2 h 40, rejoué en temps universel. Le frère de la mariée, l’organisatrice et l’épouse séparée. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'aurelien', name: 'Aurélien de Malbrune' }, { id: 'solene', name: 'Solène Carpentier' }, { id: 'beatrice', name: 'Béatrice Thévenet' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: travelFor(WP.map(([id]) => id)),
    starts: { aurelien: 'salle', solene: 'regie', beatrice: 'photo' },
    tests: [
      { id: 't_aurelien', c: 'aurelien', goal: true, sets: ['walk_aurelien'], title: 'Aurélien de Malbrune peut-il être sur la galerie à 00 h 40, au vestiaire de la salle de bal à 00 h 46 et à la régie à 00 h 53 ?',
        need: [{ at: '00:40', place: 'galerie' }, { at: '00:46', place: 'salle' }, { at: '00:53', place: 'regie' }],
        okText: 'Possible : quatre minutes pour monter, quatre pour redescendre, et une jaquette à déposer en route.', koText: 'Pas réalisé dans cette scène : quittez la salle de bal avant 00 h 36, et redescendez de la galerie avant 00 h 42.' },
      { id: 't_solene', c: 'solene', goal: false, title: 'Solène Carpentier peut-elle être à la régie à 00 h 38, avec le DJ, et sur la galerie à 00 h 40 ?',
        need: [{ at: '00:38', place: 'regie' }, { at: '00:40', place: 'galerie' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 4 minutes de la régie à la galerie. Solène Carpentier n’a pas poussé.' },
      { id: 't_beatrice', c: 'beatrice', goal: false, title: 'Béatrice Thévenet peut-elle poser au photomaton à 00 h 37, être sur la galerie à 00 h 40 et reposer à 00 h 41 ?',
        need: [{ at: '00:37', place: 'photo' }, { at: '00:40', place: 'galerie' }, { at: '00:41', place: 'photo' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 5 minutes du petit salon à la galerie, et autant pour revenir.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'aurelien', act: 3, suspect: 'aurelien', title: 'Interrogatoire filmé : Aurélien de Malbrune', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Salon d’honneur, caméra allumée, dix-sept ancêtres au mur. Le gérant du domaine répète sa version, avec élégance. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['aurelien_aveu', 'aurelien_tour', 'aurelien_heure', 'aurelien_vin'],
    deck: [['B07', 'Journal du photomaton'], ['B06', 'Feuille de régie du DJ'], ['A11', 'Article de La Dépêche'], ['C05', 'La jaquette derrière l’armoire'], ['C09', 'Fiche de comparaison de la chaux'], ['C13', 'Carnet du vestiaire'],
      ['adn_aurelien', 'Résultat du test ADN express'], ['A12', 'Examen de la montre'], ['C01', 'Relevé du compte …7730'], ['C02', 'Analyse du magnum « 1929 »'], ['C11', 'Expertise de l’étiquette'], ['C12', 'Lettre de l’imprimeur']],
    early: [L('aurelien', 'Laissez-moi finir, je vous prie. Je n’ai encore rien dit.')],
    late: [L('sys', 'Trop tard : il a déjà enchaîné, sûr de lui. Faites-le reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'La montre d’Armand s’est arrêtée à 2 h 40. Tout le monde le sait, maintenant.', lie: 'À 2 h 40, j’étais au photomaton. Ma bande le prouve.', proof: ['B07', 'B06'],
        bad: [L('aurelien', 'Et alors ? Ma bande dit 2 h 41.')] },
      { pre: 4, window: 9, pre_t: 'La tour était en travaux. Nous l’avions fermée aux invités.', lie: 'Je n’y ai pas mis les pieds de toute la nuit.', proof: ['C09', 'C05', 'C13', 'adn_aurelien'],
        bad: [L('aurelien', 'Je ne vois pas le rapport avec la tour.')] },
      { pre: 4, window: 9, pre_t: 'Armand aimait nos vins. Il en avait certifié le plus grand.', lie: 'Mes 1929 sont authentiques. Jusqu’à la dernière goutte.', proof: ['C02', 'C11', 'C12'],
        bad: [L('aurelien', 'Cela n’a rien à voir avec mes vins.')] }
    ],
    confession: [
      L('aurelien', '… Il avait apporté deux flûtes. Il voulait qu’on trinque avant de parler. Il m’a dit : « Tu as du talent. Tu aurais pu faire un grand 2009. »'),
      L('aurelien', 'Le domaine devait 165 000 €. Mon père croyait que je l’avais sauvé. Ma sœur se mariait. Je lui ai demandé un an. Il a dit : « Mardi. »'),
      L('aurelien', 'On voyait la valse, d’en haut. Il s’est adossé pour la regarder par-dessus son épaule. Je n’ai pas réfléchi. J’ai poussé. J’ai ramassé son téléphone, parce qu’il était là.'),
      L('aurelien', 'Solène a regardé l’horloge. À trois heures, tout le monde a applaudi. Moi aussi. J’applaudissais une heure de plus.')
    ] }
];
