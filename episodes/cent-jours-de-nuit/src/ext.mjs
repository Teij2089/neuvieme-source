// Cent jours de nuit — extensions de jeu : voix, rôles, chrono, mémoire, téléphone, carte, scènes (zoom, lampe torche,
// fouille minutée), labo, examen du corps en vidéo, journal télévisé, frise, confrontation, procès éclair, film final,
// et les sept mécaniques : test ADN express, réalité augmentée, plan 3D, appel de la capitaine,
// reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  judith: { pitch: 1.12, rate: 1.06 }, denis: { pitch: 0.75, rate: 0.9 }, theo: { pitch: 1.05, rate: 1.1 }, marianne: { pitch: 1, rate: 0.98 },
  lorenzo: { pitch: 0.9, rate: 1.05 }, etienne: { pitch: 0.8, rate: 0.9 }, awa: { pitch: 1.15, rate: 1 },
  stern: { name: 'Capitaine Nora Stern', pitch: 1.05, rate: 1.03 }, rochebrune: { name: 'Dr Samuel Rochebrune', pitch: 0.85, rate: 0.97 },
  vasselin: { name: 'Adrien Vasselin', pitch: 0.8, rate: 0.98 }, labo: { name: 'Laboratoire de la station', pitch: 1, rate: 1.05 },
  dumarais: { name: 'Pr Colette Dumarais', pitch: 1.1, rate: 0.92 }, avocat: { name: 'Me Paul Ricordi', pitch: 0.95, rate: 1 },
  ferriere: { name: 'Maud Ferrière (Planète Info)', pitch: 1.15, rate: 1.1 }, narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles : chacun une information que lui seul connaît ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de raid', power: ['chef'], powerText: 'lancer les fouilles minutées (5 minutes) et diriger le plan 3D.',
      brief: 'Vous dirigez l’équipe du camp Aurore. Vous seul pouvez lancer une fouille minutée. En rentrant, vous avez pris un café avec Étienne Farel, seul à seul.',
      secret: 'Étienne Farel vous a confié, sans l’écrire : **« On n’y voyait pas à quarante mètres. Pourtant, Denis a marché droit au mât n° 8, sans hésiter une seconde. Je me suis dit : quel flair. »**' },
    { id: 'scientifique', icon: '●', name: 'Secouriste', power: ['morgue'], powerText: 'entrer dans la tente froide, tenir l’appel vidéo avec le légiste, lancer le test ADN.',
      brief: 'Vous êtes formé aux premiers secours. Vous seul entrez dans la tente froide, tenez le téléphone pour le Dr Rochebrune et pouvez lancer l’unique test ADN de la station.',
      secret: 'Le Dr Rochebrune vous a dit au téléphone, sans l’écrire : **« Dans la plaie, il y a des éclats de glace pleins de petites bulles d’air. Ce n’est pas de la neige tassée. C’est un morceau de glacier. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Porte-parole', power: ['proximite'], powerText: 'recevoir les confidences des hivernants.',
      brief: 'Tout le monde vous parle volontiers. Awa Sarr vous garde toujours le premier pain du matin.',
      secret: 'Awa Sarr vous a confié à voix basse : **« Hier, à 23 h 45, Judith m’a demandé : “Ils l’ont retrouvé ?” Mais personne ne le cherchait encore. Théo n’a donné l’alerte que cinq minutes plus tard. »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger la radio, le satellite, les enregistreurs et les ordinateurs.',
      brief: 'Vous croisez les données : radio, satellite, portes, ordinateurs. Vous connaissez par cœur le relais radio de la station.',
      secret: 'Vous savez une chose que personne d’autre ne sait ici : **le relais radio ajoute un petit bip au début de chaque message. Dans celui de 22 h 40, vous avez entendu deux bips de suite. Comme si un message en contenait un autre.**' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '14:00', minutes: 240, label: 'Coupure du satellite', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant la coupure de la liaison satellite, à 18 h, avec des événements (appel de la capitaine, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'La liaison satellite se coupe à 18 h, pour onze jours. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant la coupure du satellite',
  end: { short: 'Liaison coupée', label: 'Accusation après 18 h', penalty: 15, text: 'Votre accusation est arrivée après 18 h : la liaison était coupée. La capitaine ne la lira que dans onze jours. D’ici là, vous vivez tous ensemble, et la coupable sait ce que vous savez.' }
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

// ---------- Plan de la station ----------
export const map = {
  title: 'La station Orsel', w: 1000, h: 680, ill: 'cj_carte',
  places: [
    { id: 'salle', name: 'Salle commune', short: 'Salle', icon: '⌂', x: 440, y: 330, sub: 'Appareil photo, film, buffet', pieces: ['A06', 'A11', 'B04', 'C03'],
      desc: 'Des guirlandes, un gâteau entamé, l’écran encore déroulé. Au mur, l’appareil photo qui se déclenche toutes les huit minutes. Il voit toute la salle.' },
    { id: 'cuisine', name: 'Cuisine', short: 'Cuisine', icon: '♨', x: 580, y: 330, sub: 'Awa Sarr', pieces: ['B05'],
      desc: 'Ça sent le pain chaud. Le plat de l’omelette est encore par terre, là où il est tombé.',
      actions: [{ id: 'awa', label: 'Parler à Awa Sarr', name: 'Awa Sarr', kind: 'meet', when: { act: 1 }, sets: ['awa_cuisine'], feed: 'a parlé à la cuisinière',
        lines: [L('awa', 'Adrien ? Il a mangé vite, il a pris une part de gâteau dans une serviette et il est parti avant le film. Il a dit : « Je descends voir mes vieilles dames. » Il appelait sa glace comme ça. Dehors ? Non, il n’a pas parlé d’aller dehors.')] }] },
    { id: 'infirmerie', name: 'Infirmerie', short: 'Infirmerie', icon: '✚', x: 300, y: 330, sub: 'Dr Oster', pieces: ['B06', 'B11', 'C09'],
      desc: 'Un lit, une lampe, une armoire à pharmacie à deux cadenas. Le radiateur fait un bruit de vieux train.' },
    { id: 'sas', name: 'Sas principal', short: 'Sas', icon: '⇥', x: 170, y: 350, sub: 'Registre des sorties', pieces: ['A04', 'A14', 'C11'],
      desc: 'Des parkas, des bottes, une double porte. Le registre des sorties est ouvert sur une tablette, un crayon attaché à une ficelle.' },
    { id: 'labo', name: 'Laboratoire de glaciologie', short: 'Labo', icon: '❄', x: 710, y: 330, sub: 'Judith Armand', pieces: ['A05', 'B08', 'C02', 'C10'],
      desc: 'Des scies fines, des écrans, une grande photo de la carotte OR-7. Au fond, un escalier descend vers les galeries. L’interphone est juste à côté.' },
    { id: 'bureau', name: 'Bureau du chef et local radio', short: 'Radio', icon: '☏', x: 440, y: 190, sub: 'Satellite, enregistreur', pieces: ['A07', 'A08', 'A09', 'C06', 'C08'],
      desc: 'Deux petites pièces à l’étage. D’un côté le téléphone satellite, de l’autre la radio et son enregistreur, qui garde tout.' },
    { id: 'chambres', name: 'Chambres', short: 'Chambres', icon: '⌂', x: 290, y: 190, sub: 'Théo Lambrecht, Judith Armand', pieces: ['A10', 'C05'],
      desc: 'Un couloir étroit, des portes fines. On entend tout. Dans la première chambre, Théo Lambrecht attend.' },
    { id: 'vasselin', name: 'Bureau d’Adrien Vasselin', short: 'Vasselin', icon: '⌘', x: 600, y: 190, act: 2, sub: 'Carnet, ordinateur', lock: { item: 'cle', text: 'Le bureau d’Adrien Vasselin est fermé à clé. La clé est dans sa poche, sous la tente froide.' }, pieces: ['B10', 'B13', 'C04'],
      desc: 'Des livres empilés, une loupe de rechange, un carnet à élastique. Sur le mur, un calendrier : le 22 juin, 10 h, est entouré deux fois.' },
    { id: 'carotheque', name: 'Carothèque', short: 'Carothèque', icon: '▥', x: 720, y: 530, act: 2, sub: 'Dans le noir, −54 °C', pieces: ['B02', 'B09', 'B12', 'C07'],
      desc: 'Une cave longue, creusée sous la neige. Des centaines de carottes de glace dorment sur des étagères. Pas de lumière : elle abîme la glace. Prenez votre lampe.' },
    { id: 'centrale', name: 'Centrale électrique', short: 'Centrale', icon: '⚡', x: 420, y: 530, act: 2, sub: 'Alarme, interphone', pieces: ['A13', 'B03'],
      desc: 'Trois groupes électrogènes ronflent derrière une vitre. Sans eux, la station gèle en une journée.' },
    { id: 'garage', name: 'Garage-atelier', short: 'Garage', icon: '⚒', x: 240, y: 530, act: 2, sub: 'Fouille minutée', lock: { flag: 'z:trajet', text: 'Il faut une raison solide de fouiller : résolvez l’énigme « L’alarme dans le vide » (acte II).' }, pieces: ['A12', 'C12', 'C13'],
      desc: 'Un chenillard, deux traîneaux, une armoire à outils, un ordinateur couvert de graisse. Denis Cazaux vous suit des yeux.' },
    { id: 'mat8', name: 'Mât n° 8 du fil de vie', short: 'Mât n° 8', icon: '⚑', x: 90, y: 160, sub: 'Dehors (réalité augmentée)', pieces: ['A01', 'A03'],
      desc: 'Une corde, des mâts, et la nuit. Le vent a tout effacé depuis. Pointez votre téléphone pour revoir l’endroit tel qu’il était à 0 h 40 (écran « Réalité augmentée »).' },
    { id: 'tente', name: 'Tente froide', short: 'Tente', icon: '✚', x: 90, y: 480, sub: 'Réservé au Secouriste', lock: { role: 'morgue', text: 'Accès réservé au Secouriste.' }, pieces: ['A02', 'B01'],
      desc: 'Une tente de toile raide de gel, à dix pas du sas. Le corps d’Adrien Vasselin y repose sous un drap.' },
    { id: 'observatoire', name: 'Observatoire', short: 'Étoiles', icon: '✦', x: 880, y: 150, sub: 'Lorenzo Bassani', pieces: ['B07'],
      desc: 'Une petite coupole, à huit minutes du sas. Le miroir du télescope est couvert de givre.' },
    { id: 'monde', name: 'Le reste du monde (par satellite)', short: 'Satellite', icon: '★', x: 880, y: 620, sub: 'Institut, gendarmerie, presse', pieces: ['A11', 'C01'],
      desc: 'Tout ce qui est loin : la gendarmerie, l’institut, les familles. Un fil invisible, jusqu’à 18 h.' }
  ]
};

// ---------- Scènes : zoom, lampe torche, fouille minutée ----------
export const scenes = [
  { id: 'centrale', act: 2, place: 'centrale', title: 'La centrale électrique', ill: 'cj_centrale', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'alarme', x: 640, y: 250, r: 24, zoom: 3, label: 'Le bouton d’arrêt de l’alarme', text: 'Un gros bouton rouge, sur l’armoire. La sirène est juste au-dessus : impossible de ne pas l’entendre, sauf si l’on n’est pas là.', sets: ['alarme_forte'] },
      { id: 'interphone', x: 830, y: 280, r: 24, zoom: 2, label: 'L’interphone 40 07', text: 'Un vieux combiné vissé au mur, avec un fil court. Pour parler ici, il faut être ici.', sets: ['poste_fixe'] },
      { id: 'ardoise', x: 170, y: 170, r: 30, zoom: 2, label: 'L’ardoise des rondes', text: 'Des croix à la craie toutes les demi-heures, y compris à 22 h et à 22 h 30. L’automate, lui, n’a rien enregistré à ces heures-là.', sets: ['ardoise_fausse'] },
      { id: 'groupe', x: 340, y: 430, r: 60, zoom: 2, label: 'Le groupe n° 1', text: 'Il ronfle jour et nuit. Le bruit passe à travers la cloison du garage.' },
      { id: 'parka', x: 900, y: 470, r: 22, zoom: 3, label: 'Une parka sur une patère', text: 'Étiquette « D. C. ». Le col et la capuche sont raides : du givre a fondu, puis regelé près de la porte.' }
    ] },
  { id: 'carotheque', act: 2, place: 'carotheque', dark: true, beam: 15, title: 'La carothèque, dans le noir', ill: 'cj_carotheque', params: { v: 3 }, w: 1000, h: 640,
    hot: [
      { id: 'carotte', x: 420, y: 470, r: 20, label: 'Une carotte mal rangée', text: 'La section 815. Elle n’est pas droite dans sa gouttière. À un bout, sous le givre, une **tache sombre**. Placée sous scellé « carotte ».', item: 'carotte' },
      { id: 'peau', x: 760, y: 330, r: 16, label: 'Quelque chose sur un loquet', text: 'Collés au métal gelé du loquet : trois petits lambeaux clairs et un **fil de soie blanche**. De la peau. Quelqu’un a tiré trop vite. Placée sous scellé « peau ».', item: 'peau' },
      { id: 'etiquette', x: 250, y: 200, r: 20, label: 'Des étiquettes trop neuves', text: 'De 812 à 820, neuf étiquettes « OR-7 » toutes blanches, **collées par-dessus** d’autres. En grattant un coin, on lit : « OR-3 — 402 ».', sets: ['etiquettes_double'] },
      { id: 'thermometre', x: 130, y: 120, r: 20, label: 'Le thermomètre', text: 'Un gros cadran : −54 °C. L’aiguille n’a presque pas bougé de tout l’hiver. Sauf une fois, en avril.', sets: ['froid_54'] },
      { id: 'trainee', x: 560, y: 590, r: 24, label: 'Une traînée sur le sol', text: 'La poussière de glace est balayée en ligne droite, de l’étagère jusqu’à la porte de la rampe. On a tiré quelque chose de lourd.', sets: ['trainee_sol'] }
    ] },
  { id: 'atelier', act: 2, place: 'garage', title: 'Fouille minutée — le garage-atelier', ill: 'cj_atelier', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'Denis Cazaux doit relancer un groupe dans cinq minutes, et il aura besoin du garage. Fouillez maintenant : 5 minutes.', closed: 'Denis Cazaux est revenu et a refermé le garage. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'traineau', x: 260, y: 450, r: 34, zoom: 2, label: 'Le traîneau n° 2', text: 'Écart entre les patins : **60 cm**. Des éclats de glace sont pris dans les sangles, et une sangle est tachée de brun.', sets: ['traineau_tache'] },
      { id: 'armoire', x: 520, y: 220, r: 26, zoom: 2, label: 'L’armoire à outils', text: 'Une place vide : la pince n° 4. L’armoire ferme à clé, et la serrure est intacte. On l’a ouverte **avec la clé**.', sets: ['armoire_cle'] },
      { id: 'radio', x: 700, y: 390, r: 16, zoom: 3, label: 'Une radio portative près de l’ordinateur', text: 'Réglée sur le **canal 6**, celui de la veille. Le micro est tourné vers le haut-parleur de l’ordinateur.', sets: ['radio_canal6'] },
      { id: 'hublot', x: 880, y: 160, r: 26, zoom: 2, label: 'Le hublot du garage', text: 'Il est couvert d’un doigt de glace, à l’intérieur comme à l’extérieur. On ne voit pas une lampe à travers. On ne voit rien.', sets: ['hublot_givre'] },
      { id: 'photo', x: 420, y: 130, r: 20, zoom: 2, label: 'Une photo aimantée', text: 'Quatre hivernants autour d’un gâteau, en 2019. Denis Cazaux et Adrien Vasselin se tiennent par l’épaule.' }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'montre', act: 1, name: 'Montre d’Adrien Vasselin', desc: 'Montre numérique au bracelet cassé, relevée en réalité augmentée au mât n° 8. Gardée au froid pour ne pas la réveiller.' },
  { id: 'pince', act: 1, name: 'Pince multifonction n° 4', desc: 'La pince de Théo Lambrecht, relevée au pied du mât n° 8.' },
  { id: 'cle', act: 1, name: 'Clé du bureau d’Adrien Vasselin', desc: 'Petite clé plate, trouvée dans sa poche.' },
  { id: 'carotte', act: 2, name: 'Section 815 de la carotte OR-7', desc: 'Cylindre de glace de 10 cm de diamètre et 7,2 kg, mal rangé, taché à un bout.' },
  { id: 'peau', act: 2, name: 'Lambeaux de peau (loquet)', desc: 'Trois petits lambeaux de peau et un fil de soie, relevés sur un loquet gelé de la carothèque.' }
];

export const lab = [
  { item: 'montre', act: 1, delay: 5, title: 'Montre', sets: ['montre_choc'], result: 'Le bracelet a cédé **d’un seul coup**, tiré vers l’arrière. Pas une goutte de neige fondue sous le verre : la montre n’a jamais été portée dehors cette nuit-là. Elle s’est figée au sec, à l’abri du vent.' },
  { item: 'pince', act: 1, delay: 7, title: 'Pince n° 4', sets: ['pince_gazole'], result: 'Aucune empreinte : elle a été tenue avec des gants. Dans la charnière, du **gazole frais**. Théo Lambrecht ne touche jamais au gazole ; on n’en trouve qu’à la centrale et au garage.' },
  { item: 'carotte', act: 2, delay: 8, title: 'Section 815', sets: ['carotte_sang', 'carotte_fausse'], result: 'La tache est du **sang humain**, du groupe d’Adrien Vasselin : c’est l’arme. Autre surprise : la glace est **pleine de bulles d’air**. Une glace remontée de 2 640 m n’en a pas une seule.' },
  { item: 'peau', act: 2, delay: 5, title: 'Lambeaux de peau', sets: ['peau_doigts'], result: 'Peau du bout de **trois doigts, main droite**, arrachée par du métal gelé. Le fil vient d’un sous-gant de soie. Il y a assez de matière pour l’unique **test ADN** de la station.' }
];

// ---------- Examen du corps en appel vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Adrien Vasselin', docName: 'Dr Samuel Rochebrune, institut médico-légal', from: 'À 15 000 km ; vous tenez le téléphone sous la tente froide', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'cj_body', w: 1000, h: 640,
    intro: [L('rochebrune', 'Bonjour. L’image saute un peu, mais je vous vois. Vous serez mes mains. J’ai de la liaison pour quatre examens : dites-moi ce que vous voulez que je regarde.')],
    zones: [
      { id: 'tete', x: 170, y: 300, label: 'L’arrière de la tête', key: true, sets: ['plaie_cylindre'], lines: [L('rochebrune', 'Un seul coup, venu de derrière. L’empreinte est en creux, régulière, arrondie comme une bouteille. Un homme qui tombe ne se fait pas ça.')] },
      { id: 'main', x: 720, y: 330, label: 'La main gauche, nue', key: true, sets: ['main_sans_gelure'], lines: [L('rochebrune', 'Pas une gelure. Pas une. Cette main n’a jamais eu froid du vivant de cet homme. Il n’est pas mort de froid, et il n’est pas mort dehors.')] },
      { id: 'poche', x: 470, y: 310, label: 'Les poches de la parka', key: true, item: 'cle', lines: [L('rochebrune', 'Poche intérieure : une petite clé plate, étiquette « Bureau A. V. ». Gardez-la. Un homme qui ferme son bureau à clé a quelque chose à protéger.')] },
      { id: 'dos', x: 540, y: 390, label: 'Le dos', key: true, sets: ['corps_deplace'], lines: [L('rochebrune', 'Le sang s’est posé sur le côté droit. Or vous l’avez trouvé sur le dos. On l’a bougé, une demi-heure après, peut-être moins.')] },
      { id: 'bottes', x: 850, y: 320, label: 'Les bottes', lines: [L('rochebrune', 'Les semelles sont propres, sans neige tassée. Curieux, pour quelqu’un qui aurait marché un quart d’heure dehors.')] },
      { id: 'parka', x: 360, y: 300, label: 'La fermeture de la parka', lines: [L('rochebrune', 'Elle est fermée de travers, un cran trop haut. Je ne connais pas un seul polaire qui sortirait comme ça.')] }
    ] }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'stern', num: '03 53 48 62 00', name: 'Capitaine Nora Stern',
    scripts: [
      { when: { act: 3 }, lines: [L('stern', 'L’institut a ouvert ses archives. Judith Armand accepte un dernier entretien, filmé. Interrompez-la quand elle ment, pas avant. Et rejouez la soirée avec vos téléphones : je veux que chaque minute tienne.')] },
      { when: { act: 2 }, lines: [L('stern', 'Vingt et une heures trente-quatre. Une heure avant qu’il soit censé sortir ! Trouvez où il fait −54 °C dans cette station. Je vous rappelle pour un point : soyez prêts.')] },
      { lines: [L('stern', 'Un gamin oublie un mousqueton, un savant se perd. Tout le monde ici s’en contenterait. Pas moi. Écoutez bien ce message radio, et regardez la montre. Tous les détails comptent.')] }
    ] },
  { id: 'rochebrune', num: '03 53 48 62 15', name: 'Dr Samuel Rochebrune (médecine légale)',
    scripts: [{ lines: [L('rochebrune', 'Rochebrune. Envoyez vos scellés au laboratoire de la station depuis l’écran « Scellés et labo » : je guide les analyses à distance, et on vous rappelle dès que le résultat tombe. Pour l’ADN, il n’y a qu’une seule cartouche, et c’est le Secouriste qui la lance.')] }] },
  { id: 'dumarais', num: '03 53 48 62 40', name: 'Pr Colette Dumarais (institut des glaces)',
    scripts: [
      { when: { act: 3 }, lines: [L('dumarais', 'Si ces résultats sont faux, il faudra tout rendre. L’argent, la prime, l’article. Mais ce n’est pas cela qui me réveille la nuit. Adrien voulait lui laisser une chance.')] },
      { lines: [L('dumarais', 'Colette Dumarais. Adrien devait me parler ce matin à 10 h. J’ai attendu devant l’écran pendant vingt minutes. Il n’avait jamais été en retard de sa vie.')] }
    ] },
  { id: 'theo', num: '40 12', name: 'Théo Lambrecht',
    scripts: [
      { when: { flag: 'theo_libre' }, sets: ['theo_denis'], lines: [L('theo', 'Je suis dehors. Enfin, dans le couloir. Merci. Il y a un truc que je n’ai dit à personne. Quand j’ai donné l’alerte, Denis est arrivé le premier. Il avait déjà sa parka. Et ses bottes étaient mouillées.')] },
      { lines: [L('sys', 'Le poste de Théo Lambrecht est débranché : il est consigné dans sa chambre. Seule la capitaine peut décider de le laisser libre.')] }
    ] },
  { id: 'farel', num: '40 01', name: 'Étienne Farel',
    scripts: [{ lines: [L('etienne', 'Farel. La station est à vous. Ouvrez toutes les portes que vous voudrez. Si j’ai enfermé un innocent, j’aimerais le savoir avant ce soir.')] }] },
  { id: 'oster', num: '40 04', name: 'Dr Marianne Oster',
    scripts: [
      { when: { flag: 'z:heure' }, lines: [L('marianne', '21 h 34… J’étais au téléphone avec Denis, le radiateur était glacé. Le fil de l’interphone de la centrale est court comme mon bras : il était forcément là-bas.')] },
      { lines: [L('marianne', 'Infirmerie. J’ai écrit ce que tout le monde croyait. Je suis généraliste, pas légiste. Si vous trouvez mieux, je serai la première soulagée.')] }
    ] },
  { id: 'awa', num: '40 05', name: 'Awa Sarr', scripts: [{ lines: [L('awa', 'La cuisine ! Passez me voir, on ne parle pas bien le ventre vide. Et il reste du gâteau. Personne n’y a retouché.')] }] },
  { id: 'judith', num: '40 06', name: 'Judith Armand', scripts: [{ lines: [L('judith', 'Laboratoire. Je suis occupée, mais je vous écoute. Si c’est pour visiter la carothèque : pas de lumière, pas de souffle sur la glace, et mettez des gants.')] }] },
  { id: 'denis', num: '40 07', name: 'Denis Cazaux', scripts: [{ lines: [L('denis', 'Centrale. … Quoi ? Parlez plus fort. … Non, je n’ai rien à ajouter.')] }] },
  { id: 'lorenzo', num: '40 09', name: 'Lorenzo Bassani', scripts: [{ lines: [L('lorenzo', 'Observatoire. Hier soir, il n’y avait pas une étoile. De la brume jusqu’aux genoux, jusqu’aux yeux, partout. Celui qui dit avoir vu une lampe a de meilleurs yeux que mon télescope.')] }] },
  { id: 'vasselin', num: '40 10', name: 'Adrien Vasselin', scripts: [{ lines: [L('sys', 'Le poste d’Adrien Vasselin sonne dans un bureau vide.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const ST = { from: 'stern', fromName: 'Capitaine Nora Stern', num: '03 53 48 62 00' };
export const msgs = [
  { id: 'stern_call', act: 1, trig: { after: 3 }, kind: 'call', ...ST,
    variants: [
      { if: 'ep6:solved', lines: [L('stern', 'Nora Stern. La commandante Lacaze m’a parlé de vous : l’hôtel sous la neige, la coupure de courant. Elle dit que vous n’aimez pas les coupables trop faciles. Tant mieux.'), L('stern', 'Un jeune électronicien est consigné, sa pince était près du corps. Vous avez jusqu’à 18 h : après, plus de satellite. Le légiste : 03 53 48 62 15.')] },
      { lines: [L('stern', 'Nora Stern, gendarmerie. Je suis à quinze mille kilomètres, et le premier avion est dans sept semaines. Vous êtes les seuls à pouvoir enquêter, et l’assassin, s’il y en a un, dîne avec vous ce soir.'), L('stern', 'Un jeune électronicien est consigné, sa pince était près du corps. Vous avez jusqu’à 18 h : après, plus de satellite. Le légiste : 03 53 48 62 15. Moi : 03 53 48 62 00.')] }
    ] },
  { id: 'au1_call', act: 1, trig: { after: 6 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'rochebrune', fromName: 'Dr Samuel Rochebrune (appel vidéo)', num: '03 53 48 62 15',
    text: 'Le Dr Rochebrune vous appelle en vidéo : entrez sous la tente froide, il examinera le corps à travers votre téléphone. Il vous laisse choisir quatre examens.' },
  { id: 'ar_sms', act: 1, trig: { after: 9 }, kind: 'sms', from: 'etienne', fromName: 'Étienne Farel', num: '40 01',
    text: 'Le panorama du mât n° 8, filmé cette nuit à 0 h 40, est dans vos téléphones : écran « Réalité augmentée ». Pointez le téléphone (ou faites glisser) pour voir l’endroit tel qu’il était. Relevez ce qui doit aller au labo.' },
  { id: 'dumarais_sms', act: 1, trig: { after: 14 }, kind: 'sms', from: 'dumarais', fromName: 'Pr Colette Dumarais', num: '03 53 48 62 40',
    text: 'Colette Dumarais, directrice de l’institut. Adrien voulait me parler ce matin, de quelque chose de grave. Il ne m’a pas dit quoi. Trouvez-le, s’il vous plaît. Vous pouvez m’appeler jusqu’à 18 h.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...ST,
    text: 'La capitaine Stern appelle : elle veut un point d’étape, tout de suite. Décrochez.' },
  { id: 'denis_voice', act: 2, trig: { after: 10 }, kind: 'voice', from: 'denis', fromName: 'Denis Cazaux (message vocal)', num: '40 07',
    lines: [L('denis', 'Denis, à la centrale. On me dit que vous descendez dans les galeries. Prévenez-moi avant. Il y a des câbles, on se perd vite, et je n’ai pas envie d’aller chercher quelqu’un d’autre cette semaine.')] },
  { id: 'crack_call', act: 3, trig: { after: 3 }, kind: 'video', crack: 'judith', from: 'stern', fromName: 'Laboratoire (vidéo)', num: '03 53 48 62 00',
    text: 'Judith Armand est assise au laboratoire, caméra allumée. Elle accepte de répéter sa version. Écoutez, et interrompez-la avec la bonne preuve au bon moment.' },
  { id: 'judith_voice', act: 3, trig: { after: 6 }, kind: 'voice', from: 'judith', fromName: 'Judith Armand (message vocal)', num: '40 06',
    lines: [L('judith', 'C’est Judith. Je vais redescendre à la carothèque pour tout ranger, cette glace ne peut pas rester comme ça. Je préfère vous prévenir. À moins que vous ayez une raison de m’en empêcher ?')] },
  { id: 'sat_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...ST,
    text: '16 h. Mi-temps. L’opérateur confirme : le satellite sera coupé à 18 h précises, pour onze jours. Je ne pourrai plus rien pour vous.' },
  { id: 'sat_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...ST,
    text: '17 h 50. Dix minutes. Je veux votre accusation complète. Ne me laissez pas onze jours sans savoir avec qui vous dormez.' },
  { id: 'sat_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...ST,
    text: '18 h. Dernier message avant la coup… Portez quand même votre accusation : je la lirai au retour de la liaison (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'PLANÈTE INFO', anchor: 'Maud Ferrière', title: 'Édition spéciale : mort dans la nuit polaire', ill: 'df_tv', params: { head: 'MORT À LA STATION ORSEL', sub: 'Un savant perdu dans la brume', channel: 'PLANÈTE INFO' },
    ticker: ['Antarctique : aucun avion avant la mi-août', 'Un électronicien de 24 ans consigné', 'Record de froid : −68 °C lundi soir'],
    lines: [L('ferriere', 'Bonjour. À la station Orsel, au cœur de l’Antarctique, le glaciologue Adrien Vasselin est mort lundi soir. Le fil de vie, cette corde qui guide les hommes dans la nuit, était décroché.'), L('ferriere', 'À 22 h 40, il avait envoyé un dernier message à la radio. Il était alors à l’abri Zéphyr. Il se serait perdu en rentrant.'), L('ferriere', 'La ligne avait été vérifiée l’après-midi par un jeune électronicien, qui aurait mal refermé un mousqueton et oublié sa pince. Il faisait alors −68 °C.')],
    claims: [
      { t: 'Le fil de vie était décroché.', false: false, why: 'Vrai : entre les mâts n° 7 et n° 8 (A01).' },
      { t: 'Vasselin a envoyé un message de l’abri Zéphyr à 22 h 40.', false: true, why: 'Faux : le temps décrit est celui du 14 juin (A07, A08). C’est un vieux message rejoué.' },
      { t: 'Il s’est perdu en rentrant.', false: true, why: 'Faux : la montre a quitté son bras à 21 h 34 (A05).' },
      { t: 'L’électronicien a mal refermé un mousqueton.', false: true, why: 'Faux : le mousqueton n’a pas de givre (A03), il a été ouvert dans la soirée (A08).' },
      { t: 'Il faisait −68 °C lundi soir.', false: false, why: 'Vrai : relevé de 22:30 (A08).' },
      { t: 'La pince était rangée au garage en fin d’après-midi.', false: false, why: 'Vrai : rendue à 17:05 (A12).' }
    ] },
  { act: 3, channel: 'PLANÈTE INFO', anchor: 'Maud Ferrière', title: 'Édition spéciale : l’ombre d’un crime', ill: 'df_tv', params: { head: 'L’OMBRE D’UN CRIME', sub: 'L’accident ne tient plus', channel: 'PLANÈTE INFO' },
    ticker: ['Station Orsel : la gendarmerie parle d’un homicide', 'La plus vieille glace du monde au cœur de l’enquête ?', 'Liaison satellite coupée ce soir à 18 h'],
    lines: [L('ferriere', 'Coup de théâtre à la station Orsel : Adrien Vasselin aurait été tué. Et il ne serait pas mort dehors, mais sous la neige, dans la cave où l’on garde les carottes de glace.'), L('ferriere', 'Le chef technique affirme n’avoir pas quitté la centrale de la soirée. Il dit avoir vu passer la lampe du savant vers 22 h 20.'), L('ferriere', 'La glaciologue Judith Armand, dont la découverte a fait le tour du monde, répète qu’elle regardait un film avec les autres. Elle s’est brûlé la main en cuisine ce soir-là.')],
    claims: [
      { t: 'Vasselin est mort dans la carothèque.', false: false, why: 'Vrai : il y fait −54 °C (B02), la température figée sur la montre (A05).' },
      { t: 'Le chef technique n’a pas quitté la centrale.', false: true, why: 'Faux : une alarme y a sonné dans le vide de 22:15 à 22:34:40 (B03).' },
      { t: 'La lampe du savant est passée vers 22 h 20.', false: true, why: 'Faux : elle était éteinte dans sa poche (A01), et on ne voyait pas à 40 m (A08).' },
      { t: 'Judith Armand regardait le film avec les autres.', false: true, why: 'Faux : elle n’est sur aucune photo de 21:26 à 21:42 (B04).' },
      { t: 'Elle s’est brûlé la main en cuisine.', false: true, why: 'Faux : personne d’autre n’a touché le plat (B05) ; la peau est arrachée par le froid (C09).' },
      { t: 'Le corps a été déplacé.', false: false, why: 'Vrai : le légiste l’affirme (B01).' }
    ] }
];

// ---------- Trajets (frise, reconstitution) ----------
const EDGES = [['salle', 'labo', 1], ['salle', 'radio', 1], ['salle', 'bureau', 1], ['salle', 'infirmerie', 1], ['salle', 'cuisine', 1], ['salle', 'sas', 1], ['labo', 'carotheque', 3], ['centrale', 'carotheque', 4], ['centrale', 'garage', 1], ['salle', 'centrale', 5], ['carotheque', 'dehors', 15], ['dehors', 'centrale', 17], ['dehors', 'sas', 15], ['observatoire', 'sas', 8]];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m] of edges) if (d[a] && d[b]) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la soirée ----------
const FP = [['salle', 'Salle commune'], ['cuisine', 'Cuisine'], ['infirmerie', 'Infirmerie'], ['labo', 'Laboratoire de glaciologie'], ['sas', 'Sas principal'], ['bureau', 'Bureau du chef'], ['radio', 'Local radio'], ['carotheque', 'Carothèque'], ['centrale', 'Centrale électrique'], ['garage', 'Garage-atelier'], ['dehors', 'Dehors, mât n° 8'], ['observatoire', 'Observatoire']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['21:34', '21:58', '22:20', '22:40'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
const photo = (when) => pr('salle', 2, `sur la photo automatique de ${when} (B04).`);
export const frise = {
  act: 2, slots: S, goal: ['vasselin', 'judith'],
  intro: 'Lundi 21 juin, du coup au faux message radio : où était chacun ?',
  people: [['vasselin', 'Adrien Vasselin (la victime)'], ['judith', 'Judith Armand'], ['denis', 'Denis Cazaux'], ['theo', 'Théo Lambrecht'], ['marianne', 'Marianne Oster'], ['lorenzo', 'Lorenzo Bassani'], ['etienne', 'Étienne Farel'], ['awa', 'Awa Sarr']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: travelFor(FP.map(([id]) => id)),
  cells: {
    vasselin: row(['carotheque', 'carotheque', 'dehors', 'dehors'], {
      '21:34': [pr('carotheque', 2, 'sa montre quitte son bras à 21 h 34 dans un air à −54 °C (A05, B02).', ['z:lieu'])],
      '21:58': [pr('carotheque', 2, 'la porte de la rampe ne s’ouvre qu’à 22 h 00 min 40 s (B02).')],
      '22:20': [pr('dehors', 2, 'sorti par la rampe à 22 h 02 (B02), 15 minutes jusqu’au mât n° 8 (A04).')],
      '22:40': [pr('dehors', 2, 'le corps est au mât n° 8, où on le trouve à 0 h 25 (A01).')]
    }),
    judith: row(['carotheque', 'salle', 'sas', 'salle'], {
      '21:34': [pr('carotheque', 2, 'sa peau sur le loquet gelé (test ADN).', ['adn_judith']), pr('carotheque', 3, 'son sous-gant déchiré (C05) et ses doigts arrachés par le froid (C09) ; absente des photos (B04).')],
      '21:58': [photo('21:58')],
      '22:20': [pr('sas', 3, 'c’est elle qui écrit la ligne de 22:20 au registre (C11) ; absente de la photo de 22:22 (B04).')],
      '22:40': [pr('salle', 2, 'elle coupe le gâteau sur la photo de 22:38 (B04).')]
    }, all(() => cl('salle', 'son audition'))),
    denis: row(['centrale', 'carotheque', 'dehors', 'garage'], {
      '21:34': [pr('centrale', 2, 'à l’interphone de la centrale de 21:33:10 à 21:37:00 (B11, B06).')],
      '21:58': [pr('carotheque', 3, 'prévenu à 21:43 (C03), il entre à 21 h 58, heure de la station (B02), avec sa clé (A06).')],
      '22:20': [pr('dehors', 2, 'l’alarme sonne dans une centrale vide (B03), le temps du trajet avec le traîneau (A04).', ['z:trajet'])],
      '22:40': [pr('garage', 3, 'il joue le message sur l’ordinateur du garage à 22:40 (C12).')]
    }, all(() => cl('centrale', 'son audition'))),
    theo: row(['salle', 'salle', 'radio', 'radio'], { '21:34': [photo('21:34')], '21:58': [photo('21:58')], '22:40': [pr('radio', 1, 'il répond au message de 22:40 depuis le local radio (A07).')] }, all((s) => cl(s < '22:00' ? 'salle' : 'radio', 'son audition'))),
    marianne: row(['infirmerie', 'salle', 'salle', 'salle'], { '21:34': [pr('infirmerie', 2, 'à l’interphone de l’infirmerie (B11), avec Awa Sarr (B05).')], '21:58': [photo('21:58')], '22:20': [photo('22:22')], '22:40': [photo('22:38')] }, all((s) => cl(s === '21:34' ? 'infirmerie' : 'salle', 'son audition'))),
    lorenzo: row(['salle', 'observatoire', 'observatoire', 'observatoire'], { '21:34': [photo('21:34')] }, all(() => cl('observatoire', 'son audition'))),
    etienne: row(['bureau', 'salle', 'salle', 'salle'], { '21:34': [pr('bureau', 1, 'au téléphone satellite de 13:22 à 13:46 TU, soit 21 h 22 à 21 h 46 (A09, A08).')], '21:58': [photo('21:58')], '22:20': [photo('22:22')], '22:40': [photo('22:38')] }, all((s) => cl(s === '21:34' ? 'bureau' : 'salle', 'son audition'))),
    awa: row(['infirmerie', 'salle', 'salle', 'salle'], { '21:34': [pr('infirmerie', 2, 'soignée à l’infirmerie de 21 h 25 à 21 h 50 (B05, B06).')], '21:58': [photo('21:58')], '22:20': [photo('22:22')], '22:40': [photo('22:38')] }, all((s) => cl(s === '21:34' ? 'infirmerie' : 'salle', 'son audition')))
  }
};

// ---------- Confrontation ----------
export const confront = [
  { id: 'pince', act: 2, a: 'theo', b: 'denis', title: 'Théo Lambrecht face à Denis Cazaux : la pince',
    intro: 'Le jeune électronicien, sorti un instant de sa chambre, et le chef technique. L’un a tout perdu cette nuit pour une pince. L’autre l’a ramassée. Ils ne peuvent pas avoir raison tous les deux.',
    outro: 'Denis Cazaux fixe ses bottes. Pour la première fois depuis la nuit, Théo Lambrecht relève la tête.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'J’ai rendu ma pince à 17 h. Je ne l’ai jamais reprise.', b: 'Le petit perd tout. Il l’aura oubliée au mât, c’est tout.',
        opts: [
          { t: 'Monsieur Cazaux, votre propre cahier note la pince n° 4 rendue à 17:05, et tous les outils présents à 18:00 (A12).', ok: true, sets: ['denis_armoire'], reply: [L('denis', 'J’ai dû mal compter.'), L('theo', 'Tu ne comptes jamais mal, Denis. C’est toi qui m’as appris à remplir ce cahier.', true)] },
          { t: 'Monsieur Lambrecht, êtes-vous souvent distrait ?', reply: [L('theo', 'Au début, oui. Plus depuis mai. On n’a pas le droit, ici.')] },
          { t: 'Monsieur Cazaux, combien d’hivers avez-vous passés ici ?', reply: [L('denis', 'Sept. Je n’avais jamais perdu personne.')] }
        ] },
      { a: 'Tous les mousquetons étaient fermés. Je les ai touchés un par un.', b: 'Un mousqueton mal fermé, avec le vent, ça s’ouvre tout seul.',
        opts: [
          { t: 'Monsieur Cazaux, il y avait trois nœuds de vent (A08), et le mousqueton n’a pas de givre (A03) : on l’a ouvert à la main, en pleine soirée.', ok: true, requires: ['z:fil'], sets: ['fil_main'], reply: [L('denis', 'Trois nœuds, trois nœuds… Ça peut suffire.'), L('theo', 'Même à quarante, il n’aurait pas bougé.', true)] },
          { t: 'Monsieur Lambrecht, pourquoi n’avez-vous pas donné l’alerte plus tôt ?', reply: [L('theo', 'Je… J’aurais dû. Je sais.')] },
          { t: 'Monsieur Cazaux, qui a installé cette ligne ?', reply: [L('denis', 'Moi. En 2016. Chaque mât.')] }
        ] },
      { a: 'Quand j’ai donné l’alerte, tu avais déjà ta parka sur le dos.', b: 'J’étais à la centrale. J’y suis resté toute la soirée.',
        opts: [
          { t: 'Monsieur Cazaux, une alarme a sonné à la centrale de 22:15 à 22:34:40 sans que personne ne l’arrête (B03).', ok: true, requires: ['z:trajet'], sets: ['denis_absent'], reply: [L('denis', '… Je n’ai pas entendu.'), L('theo', 'On l’entend jusqu’aux chambres, Denis.', true)] },
          { t: 'Monsieur Lambrecht, en êtes-vous certain ?', reply: [L('theo', 'Oui. Elle dégoulinait.')] },
          { t: 'Monsieur Cazaux, que faisiez-vous à la centrale ?', reply: [L('denis', 'Je gardais tout le monde en vie. Comme chaque nuit.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Paul Ricordi, avocat de la défense', bonus: 3,
  intro: 'Avant la coupure, une juge vous accorde dix minutes par satellite. Me Paul Ricordi, avocat de Judith Armand, va contester chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'La juge regarde l’horloge : « Les preuves concordent. L’accusée restera sous votre garde jusqu’au premier avion. » L’image se fige, puis disparaît.',
  rounds: [
    { objection: '« Madame la juge, la victime a parlé à la radio à 22 h 40. Ma cliente coupait alors un gâteau devant quatre témoins. »',
      opts: [
        { t: 'La voix décrit le temps du 14 juin (A07, A08) : c’est le même enregistrement (C06), rejoué depuis la session de Denis Cazaux (C12). La montre, elle, a quitté le bras de la victime à 21 h 34 (A05).', ok: true, reply: [L('avocat', 'Soit. Il était déjà mort. Cela ne dit pas qui l’a frappé.')] },
        { t: 'Le gâteau n’était pas bon.', reply: [L('avocat', 'Je vous demande pardon ?')] },
        { t: 'Un témoin peut se tromper d’heure.', reply: [L('avocat', 'Il y a une photo, à 22 h 38. Les photos se trompent rarement.')] }
      ] },
    { objection: '« Trois personnes ont la clé de cette cave. Rien ne prouve que ma cliente y soit descendue ce soir-là. »',
      opts: [
        { t: 'Elle avait l’air pâle.', reply: [L('avocat', 'Au bout de sept semaines de nuit, qui ne l’est pas ?')] },
        { t: 'Sa peau est restée sur le loquet : sous-gant déchiré (C05), doigts arrachés par le froid (C09). Elle manque sur les photos de 21:26 à 21:42 (B04), et Cazaux est au téléphone à 21 h 34 (B11).', ok: true, reply: [L('avocat', 'Hm. Elle y travaille tous les jours, après tout.')] },
        { t: 'Elle dit elle-même qu’elle aime cette glace.', reply: [L('avocat', 'Ce n’est pas encore un crime.')] }
      ] },
    { objection: '« Et l’arme ? Où est l’arme ? On ne condamne pas quelqu’un avec une arme invisible. »',
      opts: [
        { t: 'Elle a dû fondre.', reply: [L('avocat', 'À −54 °C ? Vous plaisantez.')] },
        { t: 'La pince de Théo Lambrecht.', reply: [L('avocat', 'Vous innocentez ce garçon, puis vous utilisez sa pince ?')] },
        { t: 'Un cylindre lisse de 10 cm (B01) : une carotte de glace (B08), remise sur son étagère. À −54 °C, elle n’a pas fondu.', ok: true, reply: [L('avocat', 'Une carotte de glace… J’aurai tout entendu.')] }
      ] },
    { objection: '« Enfin, pourquoi ? Ma cliente est célèbre. Elle a trouvé la plus vieille glace du monde. »',
      opts: [
        { t: 'Cette glace a fondu le 9 avril (C13). Elle l’a remplacée (C07, C02) et a inventé des résultats payés 2 400 000 € (C01). Vasselin allait le dire le lendemain à 10 h (C04, B13).', ok: true, reply: [L('avocat', 'Je… Je n’ai plus de question, madame la juge.')] },
        { t: 'Elle voulait devenir directrice.', reply: [L('avocat', 'Rien dans le dossier ne le montre.')] },
        { t: 'Ils se disputaient sans arrêt.', reply: [L('avocat', 'Comme tous les gens enfermés ensemble.')] }
      ] }
  ]
};

// ---------- Film final ----------
const F = (t, k, tags, narr) => ({ t, ill: 'cj_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de l’équipe du camp Aurore. Avec Judith Armand, Denis Cazaux, et la voix d’Adrien Vasselin.',
  witnesses: [],
  frames: [
    F('Vendredi 9 avril 2027', 'fonte', ['acc:pourquoi', 'hint:mobile'], 'Un volet mal refermé. L’air chaud coule dans la carothèque pendant six heures. Au matin, un million et demi d’années font une flaque.'),
    F('Dimanche 11 avril', 'etiquettes', ['acc:pourquoi', 'hint:jumelles'], 'Judith Armand descend seule. Neuf vieilles carottes sans valeur, neuf étiquettes neuves. Elle appuie du pouce sur la dernière.'),
    F('Lundi 21 juin, 21 h 16', 'attente', ['frise:vasselin:21:34', 'hint:lieu'], 'La fête commence. Adrien Vasselin descend voir ses vieilles dames. Il pose deux sections côte à côte, comme deux jumelles.'),
    F('21 h 34', 'coup', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'hint:arme', 'frise:judith:21:34'], '« Tu as jusqu’à demain dix heures. » Il se retourne pour ranger. Elle a la glace dans les mains. Un seul coup. La montre glisse sur le sol gelé.'),
    F('21 h 37', 'loquet', ['acc:qui', 'hint:alibi'], 'Elle repose la carotte à sa place et referme la gouttière. Ses doigts restent collés au métal. Elle tire.'),
    F('21 h 43', 'appel', ['acc:complice', 'hint:complice', 'frise:denis:21:34'], 'L’interphone sonne à la centrale. « Il sait, pour les carottes. Viens. »'),
    F('21 h 50', 'salle', ['frise:judith:21:58', 'hint:alibi'], 'Dans le noir de la salle, le film continue. Judith Armand s’assoit au bout du rang, des gants aux mains.'),
    F('22 h 02', 'rampe', ['frise:denis:21:58', 'frise:vasselin:21:58', 'acc:mise', 'hint:trajet'], 'La porte de la rampe s’ouvre sur la nuit. Denis Cazaux tire un traîneau dans la brume. Il connaît le chemin par cœur.'),
    F('22 h 17', 'mat', ['acc:mise', 'hint:fil', 'frise:denis:22:20', 'frise:vasselin:22:20', 'frise:vasselin:22:40'], 'Au mât n° 8, il pose son ami dans la neige. Il décroche le fil et laisse tomber la pince du petit.'),
    F('22 h 20', 'registre', ['acc:mise', 'frise:judith:22:20'], 'Au sas, personne. Judith Armand prend le crayon et fait partir un mort : « 22:20, abri Zéphyr. »'),
    F('22 h 40', 'radio', ['acc:mise', 'hint:message', 'frise:denis:22:40', 'frise:judith:22:40'], 'Un ordinateur, une radio posée devant. La voix d’Adrien Vasselin parle d’un ciel clair. Théo répond : « À tout à l’heure. »'),
    F('Mardi, 18 h', 'fin', ['chrono', 'acc:qui', 'hint:satellite'], 'Le satellite se tait. Autour de la table, deux chaises vides. Dehors, la nuit dure encore sept semaines.')
  ]
};

// =====================================================================
// Les sept mécaniques
// =====================================================================

// 1. Test ADN express : un seul test, résultat après un vrai délai.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — la peau du loquet', item: 'peau', delay: 12, cost: 10, power: 'morgue',
    intro: 'Le laboratoire de biologie de la station n’a plus qu’une seule cartouche. Elle peut comparer la peau trouvée sur le loquet à **une seule personne** : résultat en 12 minutes.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez la carothèque à la lampe.',
    candidates: [
      { id: 'judith', name: 'Judith Armand', sub: 'Glaciologue (salive prélevée à 14 h 10)', match: true, sets: ['adn_judith'], result: '**Correspondance.** La peau collée au loquet de la section 815 est celle de Judith Armand. La plaie est fraîche : moins de vingt-quatre heures.' },
      { id: 'denis', name: 'Denis Cazaux', sub: 'Chef technique (salive prélevée à 14 h 15)', result: `${no} Denis Cazaux n’a pas laissé sa peau sur ce loquet.` },
      { id: 'theo', name: 'Théo Lambrecht', sub: 'Électronicien (salive prélevée à 14 h 20)', result: no },
      { id: 'awa', name: 'Awa Sarr', sub: 'Cuisinière, brûlée à la main (salive prélevée à 14 h 25)', result: `${no} La brûlure d’Awa Sarr vient bien de sa cuisine.` },
      { id: 'lorenzo', name: 'Lorenzo Bassani', sub: 'Astronome (salive prélevée à 14 h 30)', result: no },
      { id: 'vasselin', name: 'Adrien Vasselin', sub: 'La victime', result: `${no} Ce n’est pas la peau de la victime : ses deux mains sont intactes.` }
    ] }
];

// 2. Réalité augmentée : le mât n° 8 tel qu'il était à 0 h 40.
//    Panorama 3000 × 1000, fenêtre de 1000 : les détails sont placés entre x = 520 et 2480, y = 400 et 600.
export const ar = [
  { id: 'mat8', act: 1, title: 'Réalité augmentée — le mât n° 8, cette nuit', w: 3000, h: 1000, vw: 1000, fov: 120,
    at: 'Panorama filmé par Étienne Farel — mardi 22 juin, 0 h 40', atShort: 'Cette nuit',
    intro: 'Depuis cette nuit, le vent a tout effacé. Pointez votre téléphone autour de vous (ou faites glisser) et montez le curseur : le panorama de 0 h 40 se superpose à la neige.',
    now: { ill: 'cj_ar', params: { t: 'now' } }, then: { ill: 'cj_ar', params: { t: 'then' } },
    hot: [
      { id: 'mat7', x: 580, y: 440, r: 80, label: 'Le mât n° 7', text: 'Couvert de givre du haut en bas, mousqueton compris. Ici, personne n’a touché à rien.' },
      { id: 'mousqueton', x: 980, y: 460, r: 80, key: true, label: 'Le mousqueton décroché', text: 'Il pend au bout de la corde, brillant comme un sou neuf. Pas un grain de givre, alors que tout le reste en est couvert.', sets: ['mousqueton_nu'] },
      { id: 'pince', x: 1320, y: 580, r: 80, key: true, label: 'La pince au sol', text: 'Posée bien à plat au pied du mât, le chiffre 4 vers le haut. On dirait qu’elle attend qu’on la trouve. Placée sous scellé « pince ».', item: 'pince' },
      { id: 'patins', x: 1700, y: 590, r: 80, key: true, label: 'Deux traces parallèles', text: 'Deux rubans lisses, à 60 cm l’un de l’autre. Ils arrivent du côté des galeries, pas du côté du sas.', sets: ['traces_patins'] },
      { id: 'corps', x: 2060, y: 560, r: 80, key: true, label: 'Le corps et la montre', text: 'Sur le dos, les bras le long du corps, comme posé. La montre dépasse d’une poche. Placée sous scellé « montre ».', item: 'montre' },
      { id: 'station', x: 2420, y: 420, r: 60, label: 'La direction de la station', text: 'Du gris, rien que du gris. D’ici, on ne voit pas une seule lumière.', sets: ['aucune_lumiere'] }
    ] }
];

// 3. Plan de la station en 3D : étages, clés, galeries ; qui pouvait passer où sans être vu de la salle commune.
export const plan3d = [
  { id: 'station', act: 2, title: 'La station Orsel en 3D', w: 600, h: 400,
    intro: 'Faites tourner la station. En rouge, ce que voit l’appareil photo de la salle commune. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'visible sur les photos de la salle commune', avoid: 'sans passer devant l’appareil photo', avoidShort: 'sans être photographié', unseen: 'sans être vu de la salle commune', hub: 'Tourner la station : étage, niveau principal, galeries sous la neige, clés et portes' },
    floors: [{ id: 'gal', name: 'Galeries sous la neige' }, { id: 'bas', name: 'Niveau principal' }, { id: 'haut', name: 'Étage' }],
    rooms: [
      { id: 'garage', floor: 'gal', name: 'Garage-atelier', short: 'Garage', x: 20, y: 40, w: 150, h: 130 },
      { id: 'centrale', floor: 'gal', name: 'Centrale électrique', short: 'Centrale', x: 180, y: 40, w: 150, h: 130 },
      { id: 'galerie', floor: 'gal', name: 'Galerie sous la neige', short: 'Galerie', x: 180, y: 180, w: 400, h: 60, blind: true },
      { id: 'carotheque', floor: 'gal', name: 'Carothèque', short: 'Carothèque', x: 340, y: 40, w: 240, h: 130 },
      { id: 'dehors', floor: 'gal', name: 'Dehors (rampe, fil de vie)', short: 'Dehors', x: 20, y: 260, w: 560, h: 120, blind: true },
      { id: 'salle', floor: 'bas', name: 'Salle commune', short: 'Salle', x: 200, y: 140, w: 200, h: 130, cam: true },
      { id: 'cuisine', floor: 'bas', name: 'Cuisine', short: 'Cuisine', x: 200, y: 20, w: 200, h: 110 },
      { id: 'labo', floor: 'bas', name: 'Laboratoire de glaciologie', short: 'Labo', x: 410, y: 140, w: 170, h: 130 },
      { id: 'infirmerie', floor: 'bas', name: 'Infirmerie', short: 'Infirmerie', x: 20, y: 140, w: 170, h: 130 },
      { id: 'sas', floor: 'bas', name: 'Sas principal', short: 'Sas', x: 200, y: 280, w: 200, h: 90 },
      { id: 'palier', floor: 'haut', name: 'Couloir de l’étage', short: 'Couloir', x: 200, y: 160, w: 200, h: 70 },
      { id: 'bureau', floor: 'haut', name: 'Bureau du chef de station', short: 'Bureau', x: 20, y: 40, w: 170, h: 190 },
      { id: 'radio', floor: 'haut', name: 'Local radio', short: 'Radio', x: 200, y: 40, w: 200, h: 110 },
      { id: 'chambres', floor: 'haut', name: 'Chambres et bureau de M. Vasselin', short: 'Chambres', x: 410, y: 40, w: 170, h: 190 }
    ],
    doors: [
      { id: 'd_cuis', floor: 'bas', a: 'salle', b: 'cuisine', x: 300, y: 135, who: 'all', label: 'Passe-plat et porte de la cuisine' },
      { id: 'd_inf', floor: 'bas', a: 'salle', b: 'infirmerie', x: 195, y: 205, who: 'all', label: 'Porte de l’infirmerie' },
      { id: 'd_sas', floor: 'bas', a: 'salle', b: 'sas', x: 300, y: 275, who: 'all', label: 'Porte du sas' },
      { id: 'd_labo', floor: 'bas', a: 'salle', b: 'labo', x: 405, y: 205, who: 'all', label: 'Porte du laboratoire (ouverte ce soir-là)' },
      { id: 'd_ext', floor: 'bas', a: 'sas', b: 'dehors', x: 300, y: 372, kind: 'entree', short: 'Sas', who: 'all', label: 'Double porte du sas, vers le fil de vie' },
      { id: 'd_esc', floor: 'bas', a: 'labo', b: 'galerie', x: 560, y: 260, who: 'all', label: 'Escalier des galeries, au fond du laboratoire' },
      { id: 'd_caro', floor: 'gal', a: 'galerie', b: 'carotheque', x: 460, y: 175, who: ['judith', 'denis'], label: 'Porte de la carothèque (clé)', note: 'fermée à clé en permanence' },
      { id: 'd_rampe', floor: 'gal', a: 'carotheque', b: 'dehors', x: 585, y: 105, kind: 'secours', short: 'Rampe', who: ['judith', 'denis'], label: 'Porte de la rampe (pour les traîneaux)', note: 'à l’autre bout de la carothèque' },
      { id: 'd_cent', floor: 'gal', a: 'galerie', b: 'centrale', x: 255, y: 175, who: 'all', label: 'Porte de la centrale' },
      { id: 'd_gar', floor: 'gal', a: 'centrale', b: 'garage', x: 175, y: 105, who: ['denis', 'theo'], label: 'Porte du garage-atelier (clé)' },
      { id: 'd_garext', floor: 'gal', a: 'garage', b: 'dehors', x: 95, y: 175, kind: 'secours', short: 'Porte du garage', who: ['denis', 'theo'], label: 'Grande porte du garage, vers le dehors' },
      { id: 'd_etg', floor: 'haut', a: 'salle', b: 'palier', x: 300, y: 235, cam: true, who: 'all', label: 'Escalier de la salle commune vers l’étage' },
      { id: 'd_bur', floor: 'haut', a: 'palier', b: 'bureau', x: 195, y: 195, who: ['etienne'], label: 'Porte du bureau du chef de station (clé)' },
      { id: 'd_rad', floor: 'haut', a: 'palier', b: 'radio', x: 300, y: 155, who: ['etienne', 'theo'], label: 'Porte du local radio (clé)' },
      { id: 'd_ch', floor: 'haut', a: 'palier', b: 'chambres', x: 405, y: 195, who: 'all', label: 'Couloir des chambres' }
    ],
    cams: [{ floor: 'bas', x: 300, y: 262, cone: 'M300,262 L208,148 L392,148 Z' }],
    people: [
      { id: 'judith', name: 'Judith Armand' }, { id: 'denis', name: 'Denis Cazaux' }, { id: 'theo', name: 'Théo Lambrecht' }, { id: 'etienne', name: 'Étienne Farel' }, { id: 'autre', name: 'Un autre hivernant (sans clé)' }
    ],
    finds: [
      { id: 'f_judith', who: 'judith', from: 'labo', to: 'carotheque', avoid: true, sets: ['plan_judith'], label: 'Du laboratoire, on descend à la carothèque sans repasser par la salle', text: 'Un pas de côté pendant le film, l’escalier au fond du laboratoire, la galerie, la clé : 4 minutes (A04), et plus aucune photo.' },
      { id: 'f_rampe', who: 'denis', from: 'carotheque', to: 'dehors', avoid: true, sets: ['plan_rampe'], label: 'La rampe mène dehors sans passer par le sas', text: 'Un corps peut quitter la station sans que personne ne le voie, et sans une ligne au registre des sorties.' },
      { id: 'f_retour', who: 'denis', from: 'dehors', to: 'centrale', avoid: true, sets: ['plan_retour'], label: 'Et la porte du garage ramène tout droit à la centrale', text: 'Mât n° 8, garage, centrale : 17 minutes (A04). Personne dans la salle commune n’a pu remarquer son absence.' },
      { id: 'f_theo', who: 'theo', from: 'salle', to: 'carotheque', avoid: false, none: true, sets: ['plan_theo'], label: 'Théo Lambrecht ne peut pas entrer à la carothèque', text: 'Il a les clés de la radio et du garage (A06), pas celle de la carothèque.' }
    ] }
];

// 4. Appel de la capitaine : elle veut un rapport ; chaque réponse a des conséquences.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la capitaine', from: 'stern', fromName: 'Capitaine Nora Stern', num: '03 53 48 62 00',
    intro: [L('stern', 'Stern. Je n’ai que quelques minutes de liaison propre. Trois questions, des réponses nettes. Ce que vous me dites, je le fais.')],
    outro: [L('stern', 'Bien. Je m’en occupe. Et fermez vos portes à clé, ce soir. Toutes.')],
    questions: [
      { q: 'D’abord l’heure. Le certificat dit « entre 22 h 45 et 23 h 45 », à cause du message radio. J’écris quoi ?',
        opts: [
          { t: 'Qu’il a été frappé à 21 h 34 : la montre s’est figée à 21:52, dix-huit minutes après avoir quitté son bras.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('stern', 'Et une heure plus tard, il parlait à la radio… Donc quelqu’un nous a joué la comédie. J’envoie l’enregistrement à notre section audio.')], fx: '+3 pts' },
          { t: 'Entre 22 h 45 et 23 h 45, comme le certificat.', min: 15, reply: [L('stern', 'Vous êtes sûrs ? Alors je fais vérifier tous les alibis après 22 h 45. Vous perdez un quart d’heure.')], fx: 'tous les alibis sont revérifiés' },
          { t: 'Qu’on ne sait pas encore.', pts: 3, reply: [L('stern', 'À 18 h, je ne vous entendrai plus. « On ne sait pas » ne tiendra pas onze jours.')] }
        ] },
      { q: 'Le petit électronicien. Il est enfermé depuis 1 h du matin. Je le laisse dans sa chambre, ou je demande au chef de station de le libérer ?',
        opts: [
          { t: 'Libérez-le : sa pince était rangée à 17 h 05, et il est sur les photos de la salle à 21 h 34.', ok: true, gain: 3, sets: ['theo_libre'], reply: [L('stern', 'D’accord. J’appelle Farel. Et vous, appelez le petit, poste 40 12 : il aura peut-être des choses à vous dire, maintenant.')], fx: 'Théo Lambrecht devient joignable' },
          { t: 'Laissez-le dans sa chambre jusqu’à ce soir, par prudence.', pts: 2, reply: [L('stern', 'Comme vous voudrez. Il ne parlera plus à personne avant ce soir.')] },
          { t: 'Gardez-le : sa pince était à côté du corps.', pts: 8, reply: [L('stern', 'Vraiment ? Vingt-quatre ans, enfermé jusqu’en août ? J’attends votre rapport final, mais c’est noté.')] }
        ] },
      { q: 'Dernière chose. Je peux demander à l’institut un dossier complet, un seul, avant la coupure : comptes, contrats, primes. Sur qui ?',
        opts: [
          { t: 'Sur Judith Armand : elle manque sur les photos de 21 h 26 à 21 h 42, et Vasselin voulait parler de sa carotte à l’institut.', ok: true, gain: 3, min: -10, sets: ['dossier_judith'], reply: [L('stern', 'La vedette de la station… Bien. L’institut répondra dans l’heure. Je vous rends dix minutes.')], fx: '+10 min' },
          { t: 'Sur Étienne Farel : il cache quelque chose.', min: 10, reply: [L('stern', 'Il était au téléphone avec l’institut à 21 h 34, vérifiez vos relevés. Il faudra refaire une demande. Dix minutes de perdues.')] },
          { t: 'Sur Awa Sarr : elle en voulait à la victime.', min: 10, reply: [L('stern', 'La cuisinière ? Elle était à l’infirmerie, la main en feu. Il faudra refaire une demande. Dix minutes de perdues.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones : chacun incarne un personnage, les trajets prennent leur vrai temps.
const WP = [['salle', 'Salle commune'], ['labo', 'Laboratoire de glaciologie'], ['carotheque', 'Carothèque'], ['centrale', 'Centrale électrique'], ['garage', 'Garage-atelier'], ['sas', 'Sas principal'], ['radio', 'Local radio'], ['dehors', 'Dehors, mât n° 8']];
export const walk = [
  { id: 'soiree', act: 3, title: 'Reconstitution avec les téléphones : 21 h 20 – 22 h 44', scale: 2, start: '21:20', end: '22:44',
    intro: 'La glaciologue, le chef technique et l’électronicien. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'judith', name: 'Judith Armand' }, { id: 'denis', name: 'Denis Cazaux' }, { id: 'theo', name: 'Théo Lambrecht' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: travelFor(WP.map(([id]) => id)),
    starts: { judith: 'salle', denis: 'centrale', theo: 'salle' },
    tests: [
      { id: 't_judith', c: 'judith', goal: true, sets: ['walk_judith'], title: 'Judith Armand peut-elle être à la carothèque à 21 h 34, au laboratoire à 21 h 43 et dans la salle commune à 21 h 50 ?',
        need: [{ at: '21:34', place: 'carotheque' }, { at: '21:43', place: 'labo' }, { at: '21:50', place: 'salle' }],
        okText: 'Possible : quatre minutes pour descendre, trois pour remonter téléphoner, une pour se rasseoir.', koText: 'Pas réalisé dans cette scène : descendez avant 21 h 30, puis remontez au laboratoire avant 21 h 40.' },
      { id: 't_denis', c: 'denis', goal: true, sets: ['walk_denis'], title: 'Denis Cazaux peut-il être à la carothèque à 21 h 58, au mât n° 8 à 22 h 16, à la centrale à 22 h 35 et au garage à 22 h 40 ?',
        need: [{ at: '21:58', place: 'carotheque' }, { at: '22:16', place: 'dehors' }, { at: '22:35', place: 'centrale' }, { at: '22:40', place: 'garage' }],
        okText: 'Possible, à une minute près : c’est exactement le temps pendant lequel l’alarme sonne dans le vide.', koText: 'Pas réalisé dans cette scène : quittez la carothèque dès 21 h 59, puis le mât n° 8 dès 22 h 17.' },
      { id: 't_theo', c: 'theo', goal: false, title: 'Théo Lambrecht peut-il être photographié dans la salle à 21 h 34 et frapper à la carothèque à 21 h 35 ?',
        need: [{ at: '21:34', place: 'salle' }, { at: '21:35', place: 'carotheque' }],
        okText: 'Possible ?', koText: 'Impossible : il faut 4 minutes de la salle commune à la carothèque, et il n’en a pas la clé. Théo Lambrecht est innocent.' }
    ] }
];

// 6. Suspect qui craque en direct : la bonne preuve au bon moment, jusqu'à l'aveu filmé.
export const crack = [
  { id: 'judith', act: 3, suspect: 'judith', title: 'Interrogatoire filmé : Judith Armand', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le laboratoire, une caméra, une chaise. La glaciologue répète sa version, très droite. Elle va mentir trois fois : interrompez-la pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['judith_aveu', 'judith_absente', 'judith_doigts', 'judith_glace'],
    deck: [['B04', 'Photos automatiques de la soirée'], ['adn_judith', 'Résultat du test ADN'], ['C09', 'Registre des soins de l’infirmerie'], ['C05', 'Sous-gant déchiré et étiquettes'], ['C02', 'Profils des deux sections « jumelles »'], ['C13', 'Page arrachée du carnet d’entretien'], ['C07', 'Bordereau de la carothèque'],
      ['A05', 'Essai de gel de la montre'], ['B08', 'Fiche d’une section de carotte'], ['C01', 'Compte du projet OR-7'], ['C12', 'Journal de l’ordinateur du garage'], ['A12', 'Cahier de l’outillage'], ['C08', 'Audition d’Étienne Farel']],
    early: [L('judith', 'Vous permettez ? Je n’ai pas fini ma phrase.')],
    late: [L('sys', 'Trop tard : elle a déjà enchaîné, sûre d’elle. Faites-la reprendre.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'C’était une belle soirée. Il y avait des guirlandes, et ce vieux film que tout le monde connaît.', lie: 'Je l’ai regardé du début à la fin, sans me lever une seule fois.', proof: ['B04'],
        bad: [L('judith', 'Et quel rapport avec le film ?')] },
      { pre: 4, window: 9, pre_t: 'Mes doigts ? C’est ridicule. J’ai voulu aider Awa à ramasser son plat.', lie: 'Je me suis brûlée en cuisine, pas à la carothèque.', proof: ['adn_judith', 'C09', 'C05'],
        bad: [L('judith', 'Cela ne dit rien de ma main.')] },
      { pre: 4, window: 9, pre_t: 'OR-7, c’est dix ans de ma vie. Un million et demi d’années de ciel, enfermées dans la glace.', lie: 'Chaque section, de la première à la dernière, est authentique.', proof: ['C02', 'C13', 'C07'],
        bad: [L('judith', 'Vous parlez de choses que vous ne comprenez pas.')] }
    ],
    confession: [
      L('judith', '… Elles avaient fondu. Je suis descendue un matin d’avril, et il y avait de l’eau. De l’eau, à la carothèque. J’ai pleuré dedans, je crois.'),
      L('judith', 'Je voulais gagner un peu de temps. Neuf vieilles carottes, neuf étiquettes. Et puis l’argent est arrivé, l’article, les félicitations. On ne peut plus s’arrêter, après.'),
      L('judith', 'Lundi, Adrien avait posé les deux sections côte à côte. Il n’était même pas en colère. « Tu as jusqu’à demain dix heures. » Il s’est retourné. J’avais la 815 dans les bras.'),
      L('judith', 'Je l’ai remise à sa place. C’est ça que j’ai fait. Il était par terre, et moi, j’ai rangé la glace.')
    ] }
];
