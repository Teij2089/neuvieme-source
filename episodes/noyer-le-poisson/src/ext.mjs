// Noyer le poisson — contenu connecté : rôles, téléphone, plan, scènes, examen du corps, labo, journal, frise,
// confrontations, procès, film, chrono, mémoire, test ADN, réalité augmentée, plan 3D, appel de la juge, reconstitution,
// aveu en direct, écoutes téléphoniques, preuves en 3D, relevé bancaire.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  colin: { pitch: 1.14, rate: 1.0 }, esther: { pitch: 1.04, rate: 0.9 }, albane: { pitch: 1.02, rate: 0.98 }, constant: { pitch: 0.94, rate: 0.98 },
  fantine: { pitch: 1.1, rate: 1.04 }, hippolyte: { pitch: 0.72, rate: 0.86 }, seraphin: { pitch: 0.8, rate: 0.86 },
  aubertin: { name: 'Édith Aubertin, juge', pitch: 0.92, rate: 0.96 },
  puech: { name: 'Dr Marjolaine Puech, vétérinaire', pitch: 1.0, rate: 1.0 },
  josepha: { name: 'Josépha Cazenave', pitch: 0.88, rate: 0.92 },
  prune: { name: 'Prune, 7 ans et demi', pitch: 1.5, rate: 1.08 }, mado: { name: 'Mado, buvette', pitch: 0.96, rate: 1.06 }, tiago: { name: 'Tiago, régie son', pitch: 1.0, rate: 1.06 },
  sabatier: { name: 'Capitaine Sabatier, pompiers', pitch: 0.82, rate: 1.0 }, maman: { name: 'Une dame, au téléphone', pitch: 1.08, rate: 0.9 },
  repondeur: { name: 'Un répondeur', pitch: 0.96, rate: 0.96 }, labo: { name: 'Automate d’analyse', pitch: 1.0, rate: 1.05 },
  avocat: { name: 'Me Félicien Bellanger', pitch: 0.94, rate: 1.0 }, valette: { name: 'Caroline Valette (Canal Vermeil)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'autoriser la perquisition du bureau de la sécurité (5 minutes) et diriger le plan 3D.',
      brief: 'C’est vous qui aviez offert les places à l’équipe. « Une nuit sous la mer : enfin du repos. » Votre pyjama a des rayures, comme celui de la juge. Cela crée des liens.',
      secret: 'Vers cinq heures, vous cherchiez les toilettes, et vous avez pris le mauvais couloir, celui du service. Un homme en ciré jaune vous a dépassé, sans se retourner, avec quelque chose de lourd sous le bras. **À chaque pas, il faisait un bruit de dominos.** Vous avez pensé : un artiste.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'tenir la caméra pour le docteur Puech, et lancer le test ADN.',
      brief: 'Vous êtes venu avec un oreiller et une trousse de prélèvement. L’oreiller est resté dans le tunnel. Vous seul pouvez lancer l’unique test ADN de la nuit.',
      secret: 'À 18 h 41, vous étiez assis juste en face d’elle. Vous avez entendu un petit « tic » dans le verre, comme un glaçon qui tombe dans un verre d’eau. **Et elle a tout de suite arrêté de faire rire les enfants.** Vous avez pensé : quelle grande comédienne.' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur des coulisses', power: ['proximite'], powerText: 'recevoir les confidences des visiteurs et des employés.',
      brief: 'On vous raconte tout, surtout dans les files d’attente. En une heure, vous connaissiez déjà le prénom de onze doudous.',
      secret: 'Vers six heures, à la buvette, Josépha Cazenave buvait un thé à côté de vous. Elle vous a demandé : **« Si vous saviez une chose grave sur quelqu’un, vous lui laisseriez une journée, pour qu’il la dise lui-même ? »** Vous avez répondu : « Bien sûr. » Vous aviez la bouche pleine de frites.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les ordinateurs, les écoutes et les comptes.',
      brief: 'Vous avez déjà corrigé deux fautes dans le programme. La juge vous a confié les écoutes.',
      secret: 'En branchant les écoutes, vous avez trouvé un message, laissé à 17 h 30 sur le répondeur du local des bouteilles. Une dame qui rit et qui pleure en même temps : **« J’ai tout vu, madame Josépha. Neuf secondes ! J’ai compté sur mes doigts. Merci. »** Elle n’a pas dit son nom.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '19:00', minutes: 240, label: 'Les portes s’ouvrent à 23 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 23 h, heure où le bassin sera vide et où les portes étanches s’ouvriront, avec des événements (appel de la juge, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 23 h, le Grand Bassin est vide, les portes s’ouvrent, deux cents témoins rentrent chez eux, et la police emmène Colin Abadie. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 23 h',
  end: { short: 'Les portes sont ouvertes', label: 'Accusation après 23 h', penalty: 15, text: 'Votre accusation est arrivée après 23 h : les portes étaient déjà ouvertes. Mais personne n’a pu partir. Arsène avait trouvé les clés de l’autocar de la police, et il les avait emportées dans le bac n° 1. Il a fallu quarante minutes, et onze cornichons, pour les lui racheter.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : même en pyjama, on vous reconnaît. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' }, { ep: 2, title: 'Épisode 2 — La Servante' }, { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' }, { ep: 5, title: 'Épisode 5 — Hors antenne' }, { ep: 6, title: 'Épisode 6 — Neige noire' },
    { ep: 7, title: 'Épisode 7 — Vin d’honneur' }, { ep: 8, title: 'Épisode 8 — Cent jours de nuit' }, { ep: 9, title: 'Épisode 9 — Sous silence' },
    { ep: 10, title: 'Épisode 10 — La cloche a menti' }, { ep: 11, title: 'Épisode 11 — Minuit n’aura pas lieu' }, { ep: 12, title: 'Épisode 12 — Le sens de la marche' },
    { ep: 13, title: 'Épisode 13 — Un souffle de trop' }, { ep: 14, title: 'Épisode 14 — En double aveugle' }, { ep: 15, title: 'Épisode 15 — Personne n’a sonné' },
    { ep: 16, title: 'Épisode 16 — La Dame du pont huit' }
  ],
  bonus: [{ if: 'ep16:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan de l'aquarium ----------
export const map = {
  title: 'Le Nérée, la nuit', w: 1000, h: 680, ill: 'np_map',
  places: [
    { id: 'passerelle', name: 'Passerelle du Grand Bassin', short: 'Passerelle', icon: '⚓', x: 130, y: 130, sub: 'D’où l’on descend la Bulle', pieces: ['C04'],
      desc: 'Tout en haut, un filet de métal, et l’eau noire en dessous. La Bulle est restée suspendue à mi-chemin. D’ici, on ne voit que des reflets.',
      actions: [{ id: 'treuil', label: 'Essayer le treuil', name: 'Le treuil', kind: 'meet', when: { act: 1 }, sets: ['treuil_vu'], feed: 'a essayé le treuil de la Bulle',
        lines: [L('narr', 'Il est bloqué : tant que l’alarme n’est pas levée, rien ne bouge. Il y a une manivelle de secours. Il faut deux personnes pour la tourner. **À 18 h 45, il n’y avait ici qu’un garçon de dix-neuf ans, tout seul.** Sur la rambarde, dix traces de doigts, bien serrées.')] }] },
    { id: 'tunnel', name: 'Porte étanche du tunnel', short: 'Tunnel', icon: '◎', x: 370, y: 130, sub: 'Fermée. On regarde par le hublot.', pieces: ['A03', 'B02', 'B09'],
      desc: 'Une grosse porte ronde, froide, avec un hublot embué. À gauche, le grand coquillage de Neptune, en plâtre. Il est creux. Il y a un petit coussin dedans.' },
    { id: 'local', name: 'Local des bouteilles', short: 'Bouteilles', icon: '★', x: 610, y: 130, sub: 'À fouiller de très près', pieces: ['A05', 'A08', 'A09', 'C09'],
      desc: 'Des crochets, des prénoms, une odeur de caoutchouc et de savon. Sur la porte : « On frappe. On respire. On entre. »' },
    { id: 'labo', name: 'Laboratoire et abysses', short: 'Abysses', icon: '✦', x: 860, y: 130, sub: 'Dr Albane Falguière', pieces: ['A07', 'B11'],
      desc: 'Du noir, du rouge, et une pancarte : « Mathusalem, cœlacanthe. Prière de chuchoter. » On chuchote.',
      actions: [{ id: 'mathusalem', label: 'Regarder Mathusalem', name: 'Mathusalem', kind: 'meet', when: { act: 1 }, sets: ['mathusalem_vu'], feed: 'a regardé Mathusalem dans les yeux',
        lines: [L('narr', 'Il passe. Il est bleu, énorme, couvert d’écailles comme des tuiles. Vous lui faites une grimace. Il ne cligne pas. Il repasse. Vous lui refaites la même. **Quarante et une secondes, exactement.** Et ce petit clic, vous ne l’avez pas rêvé.')] }] },
    { id: 'marees', name: 'Bassin des marées', short: 'Marées', icon: '≈', x: 130, y: 285, act: 2, sub: 'À fouiller à la lampe', lock: { flag: 'z:cachette', text: 'Une corde, un panneau « Interdit aux visiteurs », et il fait noir. On n’entre pas sans dire ce que l’on y cherche. (Ce lieu s’ouvre avec une énigme de l’acte II.)' }, pieces: [],
      desc: 'Des rochers, des algues, une mer qui ne bouge plus. Quelque chose de petit et de très fâché claque dans le noir.' },
    { id: 'raies', name: 'Bassin des raies', short: 'Raies', icon: '◇', x: 370, y: 285, sub: 'Eau tiède, un mètre vingt', pieces: ['C12'],
      desc: 'Onze raies tournent en rond, comme des nappes qui auraient des yeux. Une petite lampe rouge clignote au plafond : la webcam.',
      actions: [{ id: 'monique', label: 'Mettre la main dans l’eau', name: 'Monique', kind: 'meet', when: { act: 1 }, sets: ['raies_vues'], feed: 'a caressé une raie',
        lines: [L('narr', 'L’eau est tiède comme un bain. Une raie vient se faire gratter le menton. Sur son dossier, au mur, il est écrit « Monique ». **Sur le carrelage, deux paires de pieds nus ont séché : une grande, et une hésitante.**')] }] },
    { id: 'accueil', name: 'Accueil', short: 'Accueil', icon: '⚖', x: 610, y: 285, sub: 'La juge, et Colin Abadie', pieces: ['A01', 'A04', 'A06', 'A10', 'A13', 'C10', 'C13'],
      desc: 'Un comptoir en forme de coquille Saint-Jacques. Derrière, une juge en pyjama, un téléphone, et un gros bouton vert sous un couvercle.' },
    { id: 'hall', name: 'Grand hall', short: 'Hall', icon: '✎', x: 860, y: 285, sub: 'Esther, Prune, Séraphin', pieces: ['A11', 'A14', 'B06', 'B08', 'B10', 'B14', 'C11'],
      desc: 'Deux cents couvertures, une baleine au plafond, soixante enfants qui ne dorment pas. Il y a beaucoup de chocolat, et très peu de bruit.',
      actions: [{ id: 'prune', label: 'Parler à Prune', name: 'Prune', kind: 'meet', when: { act: 1 }, sets: ['prune_vue'], feed: 'a parlé avec Prune',
        lines: [L('prune', 'Tu es de la vraie police ? Alors tu peux lire mon carnet. J’ai compté quatre cent douze bulles. Après, j’ai compté zéro.'), L('narr', 'Elle a un pansement au coude, avec des petits poissons. « C’était l’avant-dernier. **Mado a donné le dernier au monsieur aux clés.** Il n’a même pas dit merci au poisson. »')] }] },
    { id: 'buvette', name: 'Buvette', short: 'Buvette', icon: '☕', x: 110, y: 440, sub: 'Mado', pieces: ['B13', 'C08'],
      desc: 'Des frites en forme de poisson, et l’inverse. Mado sert du chocolat depuis deux heures, sans s’arrêter. Quand elle s’arrête, elle pleure.' },
    { id: 'loge', name: 'Loge de Neptune', short: 'Loge', icon: 'Ψ', x: 300, y: 440, act: 2, sub: 'Hippolyte Lormond', lock: { flag: 'z:page', text: 'La porte est fermée. Une voix de tonnerre répond : « Neptune se repose ! » Il faudrait une bonne raison d’insister. (Ce lieu s’ouvre avec une énigme de l’acte II.)' }, pieces: ['C01'],
      desc: 'Un trident, trois barbes, un radiateur. Une affiche de Limoges, 1979. Tout autour du miroir, des petits papiers.',
      actions: [{ id: 'miroir', label: 'Lire les petits papiers', name: 'Autour du miroir', kind: 'meet', when: { act: 2 }, sets: ['miroir_vu'], feed: 'a lu les papiers autour du miroir',
        lines: [L('narr', '« Tu t’appelles Hippolyte. » « Le jeudi, on mange du poisson. S’excuser. » « Ghislain : plongeur. Fantine : poulpes. » « Ne pas pleurer avant la fin. » Et un, tout jauni : « **Josépha : ton amie. Elle sait. Lui dire merci.** » En dessous, onze bâtons, au crayon. Il a dû le lui dire onze fois.')] }] },
    { id: 'bureau', name: 'Bureau de la sécurité', short: 'Sécurité', icon: '⚑', x: 490, y: 440, act: 3, sub: 'Constant Verdeil — perquisition', lock: { role: 'chef', text: 'Seul le Chef d’équipe peut autoriser la perquisition du bureau de la sécurité.' }, pieces: ['C02', 'C03', 'C05', 'C06'],
      desc: 'Des classeurs bleus, un par mois. Quatre écrans éteints. Aucun hublot : c’est la seule pièce du Nérée d’où l’on ne voit pas l’eau.' },
    { id: 'regie', name: 'Régie son', short: 'Régie', icon: '♪', x: 690, y: 440, sub: 'Tiago', pieces: ['A12', 'B05', 'B12'],
      desc: 'Une cabine grande comme une armoire. Des boutons, un casque, un cahier. Tiago a posé le casque très loin de lui.',
      actions: [{ id: 'tiago', label: 'Parler à Tiago', name: 'Tiago', kind: 'meet', when: { act: 1 }, sets: ['tiago_vu'], feed: 'a parlé avec Tiago',
        lines: [L('tiago', 'Un micro, ça grésille, ça siffle, ça tousse. Et après, ça meurt. Celui-là, il est mort d’un coup, à la première vraie secousse.'), L('narr', 'Il montre un fil neuf, le tord, le tire, saute dessus. Rien. **« Pour qu’il lâche comme ça, il faut l’avoir aidé. »**')] }] },
    { id: 'poulpes', name: 'Poulpes', short: 'Poulpes', icon: '✺', x: 880, y: 440, sub: 'Fantine Ollivier', pieces: ['B03', 'B07'],
      desc: 'Six bacs, six couvercles, vingt-quatre cadenas. Au mur, une photo encadrée : « Employé du mois : Arsène ».' },
    { id: 'clinique', name: 'Clinique des tortues', short: 'Clinique', icon: '✚', x: 220, y: 598, sub: 'Dr Marjolaine Puech', pieces: ['A02', 'B01'],
      desc: 'Une lampe douce, une table trop courte, un drap bleu. Trois tortues ont passé la tête hors de l’eau. Elles regardent la table. Elles la connaissaient.' },
    { id: 'bathyscaphe', name: 'Bathyscaphe', short: 'Bathy', icon: '●', x: 500, y: 598, act: 2, sub: '« Il n’y a personne »', lock: { item: 'cle', text: 'Le hublot est fermé par une toute petite serrure. Josépha Cazenave en gardait peut-être la clé sur elle : le docteur Puech saurait vous le dire.' }, pieces: [],
      desc: 'Une grosse boule jaune de 1961. Il y a un paillasson devant l’échelle.',
      actions: [{ id: 'dedans', label: 'Passer la tête à l’intérieur', name: 'À l’intérieur', kind: 'meet', when: { act: 2 }, sets: ['bathy_vu'], feed: 'a regardé dans le bathyscaphe',
        lines: [L('narr', 'Une couchette bien tirée. Un rideau, fait avec un mouchoir. Une photo d’écluse. Dix assiettes de porcelaine ? Non : une seule, lavée dix fois. **D’ici, on entend tout le hall, comme dans un coquillage.** Sur la table, un mot, qui n’a jamais été posé dehors : « À la personne qui oublie sa soupe tous les soirs : elle est très bonne. Je n’ose pas vous le dire. S. D. »')] }] },
    { id: 'machinerie', name: 'Machinerie', short: 'Machines', icon: '⚙', x: 780, y: 598, sub: 'La grosse horloge de la mer', pieces: ['B04', 'C07'],
      desc: 'Une roue plus haute que vous, un flotteur, une aiguille. C’est ici que l’on décide de la mer. Elle est arrêtée depuis 18 h 48.',
      actions: [{ id: 'roue', label: 'Examiner la roue', name: 'La roue des marées', kind: 'meet', when: { act: 2 }, sets: ['roue_vue'], feed: 'a examiné la roue des marées',
        lines: [L('narr', 'Sur le levier d’arrêt, deux sortes de traces. Des doigts, d’abord, petits et pressés. **Et puis une rangée de ronds, bien réguliers, de plus en plus petits.** Quelqu’un a arrêté la mer. Quelqu’un d’autre lui tenait la main.')] }] }
  ]
};

// ---------- Scènes interactives ----------
export const scenes = [
  { id: 'local', act: 1, place: 'local', title: 'Le local des bouteilles', ill: 'np_s_local', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'crochet', x: 214, y: 168, r: 36, zoom: 1.5, label: 'Le crochet de Josépha', text: 'Un prénom, au pinceau, avec une ancre. Le métal brille à un endroit : **on a décroché quelque chose de lourd, et raccroché autre chose, très vite.** Un plongeur ne fait jamais les choses très vite.', sets: ['crochet_raye'] },
      { id: 'calendrier', x: 506, y: 150, r: 30, zoom: 3, label: 'Le calendrier', text: 'Lundi 15 novembre : « RETRAITE ! », avec un chapeau dessiné. Et tous les jours, à 17 h, depuis neuf semaines, **une petite vague au crayon.** Sans un mot d’explication.', sets: ['calendrier_vagues'] },
      { id: 'chapeau', x: 742, y: 118, r: 40, zoom: 1.5, label: 'Un carton à chapeau', text: 'Un chapeau de paille, tout neuf. Elle a laissé l’étiquette du prix. **C’est ce qu’on fait quand on n’est pas sûr de vouloir partir.**', sets: ['chapeau_prix'] },
      { id: 'etagere', x: 260, y: 548, r: 44, zoom: 1.5, label: 'L’étagère du bas', text: 'Les vieilles bouteilles dorment là, le numéro contre le mur. Il y en a trois. À côté d’elles, dans la poussière, **un quatrième rond, tout propre.** Il en manque une.', sets: ['etagere_rond'] },
      { id: 'pince', x: 560, y: 560, r: 28, zoom: 2.5, label: 'Quelque chose, derrière le seau', text: 'Une pince d’électricien. Elle n’a rien à faire ici : tout le reste est rangé par taille. Sur la lame, un minuscule éclat noir. Placée sous scellé « pince ».', item: 'pince' },
      { id: 'brassards', x: 846, y: 524, r: 34, zoom: 2, label: 'Une botte', text: 'Deux brassards d’enfant, avec des canards, encore mouillés. Au marqueur, à l’intérieur : « **Taille : grand.** »', sets: ['brassards_grand'] },
      { id: 'masque', x: 700, y: 356, r: 40, zoom: 1.5, label: 'Le masque de Josépha', text: 'Posé sur une serviette : on l’a rapporté avec elle. Un fil pend sur le côté. **Prenez-le en main** : vous pouvez l’examiner en 3D. Placé sous scellé « masque ».', item: 'masque' }
    ] },
  { id: 'marees', act: 2, place: 'marees', dark: true, beam: 15, title: 'Marée basse, dans le noir', ill: 'np_s_marees', w: 1000, h: 640,
    hot: [
      { id: 'bouteille', x: 492, y: 236, r: 52, label: 'Quelque chose de lourd, dans les algues', text: 'Une bouteille, couchée sur un rebord. **La 6189.** L’aiguille indique 200, et celle-là bouge quand on la touche. Elle est pleine. **Prenez-la en main** : vous pouvez l’examiner en 3D. Placée sous scellé « bouteille ».', item: 'bouteille' },
      { id: 'etiquette', x: 664, y: 300, r: 28, label: 'Un carton, au bout d’une ficelle', text: '« Bonne dernière ! » L’encre a coulé en bas. Tout en haut, là où l’eau n’est pas montée, **une goutte brune : du sang.** Placée sous scellé « étiquette ».', item: 'etiquette' },
      { id: 'mur', x: 812, y: 262, r: 36, label: 'Le mur gradué', text: 'Des traits blancs : 100, 120, 140, 160, 180, 200. L’eau dort à 100. **La bouteille est bien plus haut, au sec.** Celui qui l’a cachée pensait que la mer viendrait la recouvrir. Elle est partie dans l’autre sens.', sets: ['mur_sec'] },
      { id: 'crabe', x: 330, y: 486, r: 32, label: 'Un crabe, très fâché', text: 'Son nom est peint sur un galet : Roger. Il lève une pince, comme quelqu’un qui demande la parole. **Au bout de la pince, un petit fil blanc, comme celui d’une manche de chemise.**', sets: ['crabe_roger'] },
      { id: 'trace', x: 160, y: 560, r: 34, label: 'Une trace de pas', text: 'Une semelle lisse, bien nette, une chaussure de ville. Au Nérée, tout le monde est en bottes. Ce soir, tout le monde est en chaussons. **Presque tout le monde.**', sets: ['trace_ville'] },
      { id: 'tuyau', x: 896, y: 520, r: 38, label: 'Un gros tuyau', text: 'Assez large pour un ballon, ou pour un poulpe qui rentre le ventre. À l’intérieur, **une rangée de petits ronds mouillés s’en va vers la lumière.** Quelqu’un s’est promené.', sets: ['tuyau_ronds'] },
      { id: 'corde', x: 90, y: 250, r: 36, label: 'Une corde, et un panneau', text: '« Interdit aux visiteurs. » Plus bas, à hauteur d’enfant, un autocollant de licorne. **Prune est passée par là**, et elle a laissé sa carte de visite.', sets: ['corde_licorne'] }
    ] },
  { id: 'bureau', act: 3, place: 'bureau', title: 'Le bureau de la sécurité — cinq minutes', ill: 'np_s_bureau', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'La juge vous donne cinq minutes : elle a demandé à Constant Verdeil de lui lire le règlement des portes étanches, à voix haute. Il en est à la page 2. Il articule très bien.', closed: 'On entend une voix, dans le couloir : « … article 14. Tout est sous contrôle. » Vous sortez par la machinerie. Vous pourrez revenir trois minutes, plus tard.',
    hot: [
      { id: 'trousseau', x: 420, y: 404, r: 38, zoom: 2, label: 'Un gros trousseau', text: 'Douze clés, et six rondelles de plastique, numérotées de 1 à 6. Vous les secouez : **des dominos.** Au dos de chaque rondelle, deux trous de vis. Une ronde entière, dans une poche.', sets: ['trousseau_bornes'] },
      { id: 'colle', x: 590, y: 422, r: 24, zoom: 3, label: 'Un tout petit tube', text: 'De la colle pour cadran de montre. **Elle est encore molle : on s’en est servi aujourd’hui.** Il n’y a pas une seule montre dans la pièce.', sets: ['colle_fraiche'] },
      { id: 'tampon', x: 232, y: 414, r: 28, zoom: 2.5, label: 'Un tampon', text: '« ABYSSE CONTRÔLE — VU ET CONTRÔLÉ ». À côté, le rapport du mois de décembre. **Il est déjà tamponné.** La visibilité sera excellente.', sets: ['tampon_decembre'] },
      { id: 'horaire', x: 150, y: 196, r: 38, zoom: 2, label: 'L’horaire des marées', text: '« Été, jusqu’au 30 septembre. » Nous sommes en novembre. Un doigt a suivi la ligne : « basse mer, 16 h 40 », puis une flèche qui remonte. **Il croyait que la mer allait monter toute la soirée.** Il a regardé l’affiche.', sets: ['horaire_ete'] },
      { id: 'combinaison', x: 884, y: 330, r: 60, zoom: 1.5, label: 'Une combinaison de plongée', text: 'Pendue derrière la porte, dans son plastique, avec l’étiquette du prix. Le modèle a vingt-deux ans. **Elle n’a jamais été mouillée.**', sets: ['combinaison_seche'] },
      { id: 'ecran', x: 656, y: 190, r: 50, zoom: 1.5, label: 'Le quatrième écran', text: 'Vous le rallumez. La dernière image est restée : une vitre, et deux mains ouvertes. **Sur le verre de l’écran, à l’endroit du visage, il y a la trace d’un front.** Il regardait de tout près.', sets: ['ecran_front'] },
      { id: 'classeur', x: 702, y: 574, r: 38, zoom: 2, label: 'Un classeur bleu', text: 'Les rondes de la semaine prochaine. Celle de Noël. Celle du jour de l’an. Toutes signées : « Rien à signaler. » **Il en manque une, arrachée : celle de demain.**', sets: ['classeur_demain'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'masque', act: 1, name: 'Masque de Josépha', desc: 'Un vieux masque de plongée, avec un micro, et un fil qui pend.' },
  { id: 'pince', act: 1, name: 'Pince d’électricien', desc: 'Trouvée derrière un seau, dans un local où tout est rangé par taille.' },
  { id: 'cle', act: 1, name: 'Toute petite clé', desc: 'Trouvée dans la poche de Josépha Cazenave. Une étiquette, d’une grosse écriture : « Soupe ».' },
  { id: 'bouteille', act: 2, name: 'Bouteille n° 6189', desc: 'La bonne. Pleine, et couverte d’algues.' },
  { id: 'etiquette', act: 2, name: 'Étiquette de Colin', desc: '« Bonne dernière ! » Mouillée en bas, sèche en haut, avec une goutte brune.' }
];
export const lab = [
  { item: 'pince', act: 1, delay: 6, title: 'Pince d’électricien', sets: ['pince_fil'], result: 'L’éclat noir vient de la gaine du fil de micro. Le manche a été essuyé, très soigneusement. **Trop : c’est le seul objet propre de tout le local.**' },
  { item: 'masque', act: 1, delay: 8, title: 'Masque de Josépha', sets: ['masque_analyse'], result: 'Le fil a été entaillé d’un seul coup, à sec, dans l’après-midi. **Il a tenu pour l’essai de 17 h 40.** Il a lâché au bout de trois minutes d’eau et de mouvements.' },
  { item: 'bouteille', act: 2, delay: 7, title: 'Bouteille n° 6189', sets: ['bouteille_analyse'], result: '200 bars : personne n’y a respiré. Le robinet a été essuyé. Mais sous la bouteille, là où l’on pose la main pour la porter, il reste **une trace de colle pour cadran**, encore fraîche.' },
  { item: 'etiquette', act: 2, delay: 9, title: 'Étiquette de Colin', sets: ['etiquette_sang'], result: 'Eau de mer jusqu’à mi-hauteur, une seule fois, sans vague. Au-dessus, une goutte de sang tombée d’en haut, quand l’étiquette était encore toute sèche. **Il y a de quoi faire un test ADN.**' }
];

// ---------- Preuves en 3D ----------
const RUB = '#262b31', YEL = '#e3b01f', STEEL = '#9aa5ad', OLD = '#c79c33', BRASS = '#c9a13c', PAPER = '#f4ead0';
// Texte qui suit la courbe d'une bouteille : un caractère à la fois, chacun face à sa propre direction.
const wide = (c) => (/[I: ]/.test(c) ? 0.55 : c === '1' ? 0.8 : c === 'M' ? 1.25 : 1);
const around = (text, y, size, step, color, r = 38.6) => {
  const all = [...text]; const len = all.reduce((t, c) => t + wide(c), 0); let at = 0;
  return all.map((c) => { const a = (at + wide(c) / 2 - len / 2) * step * Math.PI / 180; at += wide(c); const x = +Math.sin(a).toFixed(4); const z = +Math.cos(a).toFixed(4); return { p: [+(r * x).toFixed(2), y, +(r * z).toFixed(2)], n: [x, 0, z], text: c, size, bold: true, color }; }).filter((d) => d.text !== ' ');
};
// Plaque de métal rivée, qui suit la même courbe. Cadran de manomètre : de 0, en bas à gauche, à 200, en bas à droite ; l'aiguille est au bout.
const plate = (y, h, color) => ({ k: 'plate', at: [0, y, 0], rot: [90, 0, 0], d: h, color, poly: Array.from({ length: 33 }, (_, i) => (48 - i * 3) * Math.PI / 180).map((a) => [+(39.4 * Math.sin(a)).toFixed(2), +(39.4 * Math.cos(a)).toFixed(2)]) });
const gauge = (x, y) => [
  { p: [x, y, 10.8], n: [0, 0, 1], path: 'M-8.5,8.5 L-9.6,9.6 M-11.1,-4.6 L-12.6,-5.2 M0,-12 L0,-13.6 M11.1,-4.6 L12.6,-5.2 M8.5,8.5 L9.6,9.6', stroke: '#23262b', w: 1 },
  { p: [x - 5.6, y - 7.6, 10.8], n: [0, 0, 1], text: '0', size: 4, color: '#23262b' }, { p: [x, y + 8, 10.8], n: [0, 0, 1], text: '100', size: 4, color: '#23262b' }, { p: [x + 3.6, y - 7.6, 10.8], n: [0, 0, 1], text: '200', size: 4.6, bold: true, color: '#23262b' },
  { p: [x, y, 11], n: [0, 0, 1], path: 'M-1.6,-1.6 L4.2,4.2', stroke: '#c0392b', w: 1.8 }
];
export const objects3d = [
  { id: 'masque', act: 1, item: 'masque', name: 'Le masque de Josépha', view: [-18, 10],
    intro: 'Trente-huit ans de service. Le verre, le micro, la sangle. Tournez-le, et regardez aussi du côté du visage.',
    parts: [
      { k: 'cyl', at: [0, 10, -14], r: 66, r2: 54, h: 30, seg: 40, rot: [90, 0, 0], color: RUB }, { k: 'ring', at: [0, 10, 6], r: 60, t: 7, color: YEL }, { k: 'cyl', at: [0, 10, 3], r: 56, h: 4, seg: 40, rot: [90, 0, 0], color: '#a9dbe4' },
      { k: 'cyl', at: [0, -48, 6], r: 20, r2: 16, h: 30, seg: 32, rot: [90, 0, 0], color: RUB }, { k: 'cyl', at: [0, -48, 23], r: 13, h: 5, seg: 32, rot: [90, 0, 0], color: STEEL },
      { k: 'box', at: [-72, 14, -18], size: [26, 16, 6], color: RUB }, { k: 'box', at: [72, 14, -18], size: [26, 16, 6], color: RUB },
      { k: 'box', at: [40, -50, 8], size: [22, 14, 14], color: '#3b424a' }, { k: 'cyl', at: [52, -74, 8], r: 2.4, h: 36, seg: 12, color: '#15181c' }, { k: 'cyl', at: [52, -94, 8], r: 1.4, h: 6, seg: 10, color: '#d98a3a' }
    ],
    decals: [
      { p: [-22, 34, 5.6], n: [0, 0, 1], path: 'M-14,-3 L12,2 M-10,4 L15,8 M-6,-9 L10,-6', stroke: '#6fa4ae', w: 1.4 },
      { p: [0, 24, -29.8], n: [0, 0, -1], text: 'Souris.', size: 15, bold: true, color: '#fff4dc' }, { p: [0, 6, -29.8], n: [0, 0, -1], text: 'Ils ont peur, eux aussi.', size: 9, bold: true, color: '#fff4dc' },
      { p: [40, -50, 15.6], n: [0, 0, 1], text: 'MICRO', size: 6, bold: true, color: '#e8edf0' }
    ],
    marks: [
      { id: 'fil', p: [52, -92, 12], n: [0, 0, 1], zoom: 1.4, key: true, label: 'Le bout du fil', text: 'Les trois quarts des brins sont coupés au même endroit, bien nets. Les autres se sont arrachés. **On voulait qu’il marche à l’essai, et qu’il meure dans l’eau.**', sets: ['masque_fil'] },
      { id: 'verre', p: [-22, 34, 8], n: [0, 0, 1], zoom: 1.3, label: 'Le verre', text: 'De petites rayures, toutes au même endroit, sur le front du masque. **Elle le collait contre la vitre**, pour voir les gens de plus près.', sets: ['masque_verre'] },
      { id: 'dedans', p: [0, 14, -31], n: [0, 0, -1], zoom: 1.3, key: true, label: 'À l’intérieur', text: 'Au marqueur blanc, pour elle seule : « **Souris. Ils ont peur, eux aussi.** »', sets: ['masque_mot'] }
    ] },
  { id: 'bouteille', act: 2, item: 'bouteille', name: 'La bouteille 6189', view: [-12, 8],
    intro: 'La vraie, telle que vous l’avez trouvée, avec son étiquette. Regardez l’aiguille, l’étiquette, et n’oubliez pas le dessous.',
    parts: [
      { k: 'cyl', at: [0, -14, 0], r: 38, h: 136, seg: 40, color: YEL }, { k: 'ball', at: [0, 54, 0], r: [38, 26, 38], color: YEL }, { k: 'cyl', at: [0, -84, 0], r: 40, h: 14, seg: 40, color: RUB },
      { k: 'cyl', at: [0, 86, 0], r: 9, h: 20, seg: 24, color: STEEL }, { k: 'cyl', at: [22, 92, 0], r: 8, h: 24, seg: 20, rot: [0, 0, 90], color: RUB }, { k: 'cyl', at: [-26, 92, 6], r: 17, h: 8, seg: 32, rot: [90, 0, 0], color: '#eef2f3' }, { k: 'ring', at: [-26, 92, 10.6], r: 17, t: 2.6, color: STEEL },
      { k: 'cyl', at: [46, 76, 14], r: 0.9, h: 34, seg: 8, rot: [0, 0, 24], color: '#b79a62' }, { k: 'box', at: [56, 30, 26], size: [38, 62, 1.6], color: PAPER }
    ],
    decals: [
      ...around('6189', -2, 25, 23, '#23262b'), ...around('LE NÉRÉE', -30, 9, 9.6, '#23262b'),
      ...gauge(-26, 92),
      { p: [56, 46, 27.2], n: [0, 0, 1], text: 'Bonne', size: 10, bold: true, color: '#1f4fa3' }, { p: [56, 33, 27.2], n: [0, 0, 1], text: 'dernière !', size: 8, bold: true, color: '#1f4fa3' },
      { p: [56, 14, 27.2], n: [0, 0, 1], path: 'M-19,-8 H19 V16 H-19 Z', fill: '#8fb4d855' }, { p: [56, 12, 27.4], n: [0, 0, 1], path: 'M-12,-4 V10 M-4,-6 V13 M4,-5 V9 M12,-3 V12', stroke: '#4a78bd', w: 1.6 },
      { p: [68, 55, 27.4], n: [0, 0, 1], path: 'M-3,0 A3,3 0 1 0 3,0 A3,3 0 1 0 -3,0 Z', fill: '#6e2a1c' },
      { p: [0, -91.4, 8], n: [0, -1, 0], text: '1re bouteille', size: 9, bold: true, color: '#f4ead0' }, { p: [0, -91.4, -2], n: [0, -1, 0], text: 'de Colin, tout seul.', size: 7, bold: true, color: '#f4ead0' }, { p: [0, -91.4, -13], n: [0, -1, 0], text: '20 sur 20. J. C.', size: 7, color: '#f4ead0' }
    ],
    marks: [
      { id: 'aiguille', p: [-26, 92, 13], n: [0, 0, 1], zoom: 1.4, key: true, label: 'L’aiguille', text: '200 bars. Vous secouez un peu : elle tremble, et elle revient. **Celle-ci dit la vérité.** Quatre-vingts minutes d’air, qui n’ont servi à personne.', sets: ['bouteille_pleine'] },
      { id: 'etiquette', p: [56, 32, 29], n: [0, 0, 1], zoom: 1.3, key: true, label: 'L’étiquette', text: '« Bonne dernière ! » **La limite entre le sec et le mouillé est droite comme une règle** : la mer s’est retirée doucement. Au-dessus, une goutte brune.', sets: ['bouteille_limite'] },
      { id: 'dessous', p: [0, -93, 0], n: [0, -1, 0], zoom: 1.3, label: 'Dessous', text: 'Gravé dans le caoutchouc : « 1re bouteille de Colin, tout seul. 20 sur 20. J. C. » **Il ne l’a sans doute jamais vu.** Il faudra le lui montrer.', sets: ['bouteille_note'] }
    ] },
  { id: 'ancienne', act: 3, piece: 'C04', name: 'L’ancienne bouteille', view: [12, 8],
    intro: 'Elle était à la retraite depuis plus d’un an. Trois personnes l’ont tenue samedi : celui qui l’a choisie, celui qui l’a accrochée sans la reconnaître, et celle qui a compris.',
    parts: [
      { k: 'cyl', at: [0, -10, 0], r: 38, h: 130, seg: 40, color: OLD }, { k: 'ball', at: [0, 55, 0], r: [38, 22, 38], color: OLD }, { k: 'cyl', at: [0, -78, 0], r: 40, h: 10, seg: 40, color: '#3d4b53' },
      { k: 'cyl', at: [0, 84, 0], r: 10, h: 22, seg: 24, color: BRASS }, { k: 'cyl', at: [-24, 90, 0], r: 8, h: 26, seg: 20, rot: [0, 0, 90], color: '#3d4b53' }, { k: 'cyl', at: [26, 90, 6], r: 17, h: 8, seg: 32, rot: [90, 0, 0], color: '#eef2f3' }, { k: 'ring', at: [26, 90, 10.6], r: 17, t: 2.6, color: BRASS },
      { k: 'cyl', at: [50, -14, 0], r: 2.6, h: 150, seg: 14, color: BRASS }, { k: 'ring', at: [50, -102, 0], r: 12, t: 3, color: BRASS }, { k: 'box', at: [45, 40, 0], size: [16, 6, 10], color: '#3d4b53' }, { k: 'box', at: [45, -56, 0], size: [16, 6, 10], color: '#3d4b53' },
      plate(-46, 13, '#ecd08a')
    ],
    decals: [
      ...around('6819', 6, 25, 23, '#f4ead0'),
      ...around('RÉSERVE : 4 MINUTES', -46, 4.8, 4.9, '#2a1c04', 39.6),
      ...gauge(26, 90), { p: [27.5, 88.5, 11.2], n: [0, 0, 1], path: 'M-4,-1.4 Q-2,-5.6 2.8,-4.2 Q6.3,-2 4.2,2 Q0.7,4.9 -2.8,2.8 Q-5.6,1.4 -4,-1.4 Z', fill: '#cfe6dfcc', stroke: '#9fbdb4', w: 0.4 },
      { p: [0, -83.4, 8], n: [0, -1, 0], text: 'Retraitée.', size: 11, bold: true, color: '#f4ead0' }, { p: [0, -83.4, -6], n: [0, -1, 0], text: 'Bon repos, madame. J. C.', size: 5.8, color: '#f4ead0' }
    ],
    marks: [
      { id: 'aiguille', p: [26, 90, 13], n: [0, 0, 1], zoom: 1.4, key: true, label: 'L’aiguille', text: 'Elle indique 200. Vous la secouez, vous la tapotez : elle indique 200. **Une goutte de colle la tient**, à l’endroit exact où elle rassure tout le monde.', sets: ['ancienne_colle'] },
      { id: 'tige', p: [50, -102, 5], n: [0, 0, 1], zoom: 1.3, key: true, label: 'La tige et son anneau', text: 'Elle est tirée à fond. L’anneau a laissé sa marque dans une paume. **Il fallait connaître les anciennes pour aller le chercher, dans son dos, sans rien voir.**', sets: ['ancienne_tige'] },
      { id: 'plaque', p: [0, -46, 41], n: [0, 0, 1], zoom: 2, key: true, label: 'Une petite plaque', text: '« **RÉSERVE : 4 MINUTES** ». En lettres minuscules. Elle n’avait pas besoin de la lire. Elle la connaissait par cœur.', sets: ['ancienne_quatre'] },
      { id: 'dessous', p: [0, -85, 0], n: [0, -1, 0], zoom: 1.3, label: 'Dessous', text: '« Retraitée. Bon repos, madame. J. C. » Elle écrivait un petit mot à chacune. **Celle-ci a travaillé un jour de trop.**', sets: ['ancienne_repos'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par la juge Édith Aubertin, pour les téléphones du Nérée, de 19 h à 23 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A07', title: 'Écoute n° 1 — le laboratoire', date: 'Samedi, 19 h 12', dur: '1 min 08', from: '50 04 (laboratoire)', to: 'l’Atelier Bruyère', legal: LEGAL,
    ask: 'Quelle phrase dit ce que faisait vraiment Albane Falguière, et à quelles heures ?', key: 3,
    why: '**De cinq heures à cinq heures et quart, elle avait les deux bras dans le poisson.** Elle ne le nourrissait pas : elle changeait sa batterie. Son secret est gros comme un cœlacanthe, mais il ne tue personne.', sets: ['tap_batterie'] },
  { id: 'ecoute2', act: 2, piece: 'B03', title: 'Écoute n° 2 — les poulpes', date: 'Samedi, 20 h 05', dur: '1 min 22', from: '50 06 (poulpes)', to: '50 07 (buvette)', legal: LEGAL,
    ask: 'Quelle phrase explique le retard de la mer ?', key: 5,
    why: '**Dix minutes d’arrêt, de 16 h 20 à 16 h 30.** Pour lire l’heure sur l’étiquette mouillée, il faudra les ajouter. Et Mado le confirme : Arsène n’a ouvert que des cornichons.', sets: ['tap_mer'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — la loge de Neptune', date: 'Samedi, 21 h 35', dur: '1 min 10', from: '50 03 (loge de Neptune)', to: 'un numéro masqué', legal: LEGAL,
    ask: 'Quelle phrase prouve que Neptune n’a pas improvisé ?', key: 5,
    why: '**On lui avait donné la page, en disant que l’idée venait d’elle.** L’homme ne dit pas son nom. Mais il fait un bruit de dominos, et ce soir, il est le seul à répéter : « Ce n’est la faute de personne. »', sets: ['tap_page'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'verdeil', act: 3, piece: 'C03', title: 'Le relevé de Constant Verdeil',
    intro: 'Quatorze lignes. La plupart sont celles d’un homme qui ne sort jamais. Comparez avec la facture (C02), avec le nombre de vitres du plan (A04), et avec ce qu’il vous a dit d’Abysse Contrôle (C10).',
    ask: 'Cochez toutes les lignes qui prouvent qu’Abysse Contrôle, c’est lui.',
    bad: {
      1: '8 400 € : 24 vitres à 350 €. C’est l’inspection du 12 mai, dans un bassin vide.',
      2: 'C’est lui qui a acheté le tampon « Vu et contrôlé ». Vingt-quatre euros. Un euro par vitre.',
      5: 'Le 14, comme sur la facture : « Payable le 14 de chaque mois. »',
      6: 'La boîte postale 88 : c’est l’adresse d’Abysse Contrôle. On ne paie pas la boîte aux lettres d’une société que l’on ne connaît pas.',
      9: 'Encore 8 400 €. Tous les mois, depuis trois ans.',
      13: 'Le dernier virement. Vendredi 12 novembre, la veille.'
    },
    fine: { 0: 'Son salaire. Rien d’étrange.', 7: 'Il s’est inscrit à un baptême de plongée. Il l’a annulé. Rien d’illégal. Il a essayé, une fois, d’essayer.', 10: 'Il ne dépense rien : il met tout de côté, sur un livret qui s’appelle « Tranquillité ». C’est triste, mais ce n’est pas cette ligne qui prouve d’où vient l’argent.', 12: 'Cinq euros pour le départ de Josépha Cazenave. Ce n’est pas une preuve. C’est seulement cinq euros.' },
    okText: 'Quatre virements, un tampon, une boîte postale. **Abysse Contrôle n’a jamais eu de plongeurs : il a un salaire, un loyer, et peur de l’eau.**', sets: ['releve_lu'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Josépha Cazenave', docName: 'Dr Marjolaine Puech, vétérinaire', from: 'la clinique des tortues ; vous tenez la caméra', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3, ill: 'np_body', w: 1000, h: 640,
    intro: [L('puech', 'Vous me voyez ? Bon. Moi, d’habitude, mes patients ont une carapace. Le SAMU est au téléphone, sur l’autre ligne, il me tient la main. J’ai le courage pour quatre examens. Elle m’avait appris à plonger. Alors on y va doucement. Choisissez.')],
    zones: [
      { id: 'paume', x: 556, y: 460, label: 'La main gauche', key: true, sets: ['paume_anneau'], lines: [L('puech', 'Un rond parfait, bien rouge, au creux de la paume. Elle a tiré sur un anneau, une seule fois, de toutes ses forces. Dans son dos, à tâtons. Mais il n’y a pas d’anneau, sur nos bouteilles. **Plus maintenant.**')] },
      { id: 'doigts', x: 552, y: 222, label: 'Le bout des doigts', key: true, sets: ['doigts_deux'], lines: [L('puech', 'Plissés. C’est normal, elle a plongé. Mais regardez mieux : ils ont été plissés **deux fois**. Comme un drap qu’on a mouillé, séché, puis mouillé encore. Elle s’est baignée ailleurs, cet après-midi. Dans une eau bien plus chaude.')] },
      { id: 'poche', x: 475, y: 346, label: 'La petite poche', key: true, item: 'cle', lines: [L('puech', 'Il y a un bouton. Voilà. Une clé ? Elle est minuscule. Avec une étiquette : « Soupe ». … Qui donc ferme sa soupe à clé ?')] },
      { id: 'chevilles', x: 830, y: 336, label: 'Les chevilles', key: true, sets: ['chevilles_calmes'], lines: [L('puech', 'Rien. Pas une trace. Un animal pris au fond se débat, il tire, il se blesse. Tous. Toujours. **Elle, elle est restée debout, sans bouger les pieds.** Comme quelqu’un qui a encore quelque chose à faire.')] },
      { id: 'epaules', x: 318, y: 340, label: 'Les épaules', sets: ['epaules_sangles'], lines: [L('puech', 'La marque des sangles, comme tous les jours depuis trente-huit ans. Et là, en travers, une autre. Plus étroite. Cette bouteille n’était pas faite comme les autres. Je note.')] },
      { id: 'visage', x: 186, y: 336, label: 'Le visage', sets: ['visage_phrase'], lines: [L('puech', 'Je m’attendais à de la peur. Ce n’est pas cela. On dirait quelqu’un qui vient de finir une longue phrase, et qui attend de voir si on a compris. … Donnez-moi une minute. Les tortues aussi, elles me regardent.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
export const contacts = [
  { id: 'accueil', num: '50 00', name: 'Édith Aubertin, juge (accueil)',
    scripts: [
      { when: { act: 3 }, sets: ['juge_banque'], lines: [L('aubertin', 'Aubertin. La banque a répondu. J’ai lu la page trois fois. Il y a une ligne à cinq euros, et je n’arrive pas à la dépasser. Avancez sans moi. Je vous rejoins.')] },
      { when: { act: 2 }, lines: [L('aubertin', 'Aubertin. J’ai applaudi, moi aussi. J’ai levé le pouce. J’ai même dit à ma petite-fille : « Regarde comme elle est drôle. » Alors faites vite, s’il vous plaît.')] },
      { lines: [L('aubertin', 'Aubertin. Oui, la dame en pyjama à rayures. J’ai jugé pendant vingt ans en robe noire. C’est curieux : on m’écoute beaucoup mieux en pantoufles.')] }
    ] },
  { id: 'clinique', num: '50 05', name: 'Dr Marjolaine Puech, clinique des tortues',
    scripts: [{ lines: [L('puech', 'Clinique des tortues ! Si vous avez une carapace, faites le 1. Si vous enquêtez, écoutez bien : mettez vos trouvailles sous scellé, écran « Scellés et labo ». L’automate analyse tout ; d’habitude, c’est du plancton. Quand un objet se prend en main, tournez-le. Et pour l’ADN, je n’ai qu’une cartouche. Elle était pour une tortue. Une seule !')] }] },
  { id: 'buvette', num: '50 07', name: 'Mado, buvette',
    scripts: [
      { when: { act: 2 }, sets: ['mado_table'], lines: [L('mado', 'Buvette ! … Fantine ? Bien sûr qu’elle était là. De cinq heures cinq à presque la demie, avec un monsieur à huit bras. Il m’a fait la bise sur les deux joues, en même temps. Ensuite, j’ai soigné un pouce. Je fais aussi les pouces.')] },
      { lines: [L('mado', 'Buvette, Mado ! Il reste du chocolat, des frites, et moi. … Non, je ne raconte pas ce que font les clients. Sauf que celui de la table quatre avait un très bel appétit.')] }
    ] },
  { id: 'regie', num: '50 08', name: 'Tiago, régie son',
    scripts: [
      { when: { act: 2 }, sets: ['tiago_bande'], lines: [L('tiago', 'Régie. J’ai réécouté ma bande de l’après-midi : monsieur Lormond répète, de 16 h 55 à 17 h 35, sans une coupure. Il se trompe onze fois. Toujours au même mot. C’est « demain ».')] },
      { lines: [L('tiago', 'Régie. … Pardon, je n’ai plus le casque. Je l’ai posé. J’entends encore les applaudissements. C’est moi qui avais réglé le son de la salle. Je l’avais réglé fort.')] }
    ] },
  { id: 'capitaine', act: 3, num: '03 53 48 18 18', name: 'Capitaine Sabatier, pompiers',
    scripts: [{ sets: ['capitaine_fille'], lines: [L('sabatier', 'Sabatier. Je suis de l’autre côté de la porte, avec huit pompiers, une pompe et des couvertures. On voit vos lampes, par le hublot. … Ma fille avait une place, pour ce soir. Dans le tunnel. Elle a la varicelle. Je n’ai jamais été aussi content d’une varicelle.')] }] },
  { id: 'abysse', act: 3, num: '03 53 48 84 00', name: 'Abysse Contrôle, répondeur',
    scripts: [{ sets: ['abysse_voix'], lines: [L('repondeur', 'Vous êtes bien chez Abysse Contrôle. Tous nos plongeurs sont sous l’eau. Laissez un message après le bip.'), L('sys', 'Derrière la voix, on entend un petit bruit de dominos. Et juste avant le bip, quelqu’un ajoute, tout bas, par habitude : « Tout est sous contrôle. »')] }] },
  { id: 'bathyscaphe', num: '50 09', name: 'Bathyscaphe (décor)',
    scripts: [
      { when: { flag: 'seraphin_maison' }, lines: [L('seraphin', 'Bathyscaphe, j’écoute ! … Excusez-moi. C’est la première fois que je réponds avec ma vraie voix. Je peux recommencer ? Bathyscaphe, bonsoir.')] },
      { sets: ['bathy_appel'], lines: [L('sys', 'Ça sonne. Très longtemps. On entend quelqu’un courir en pantoufles, monter une échelle, soulever un couvercle. Une voix essoufflée dit : « Il n’y a personne. » Et l’on raccroche, très poliment.')] }
    ] },
  { id: 'colin', num: '06 39 98 19 05', name: 'Colin Abadie',
    scripts: [
      { when: { flag: 'colin_libre' }, sets: ['colin_souvenir'], lines: [L('colin', 'C’est Colin. J’ai repensé à une chose. Quand elle a tiré la tige, dans son dos, elle n’a pas cherché. Elle savait. Les vieilles bouteilles, elle disait : « Elles préviennent. Elles vous laissent le temps de dire au revoir. » Je croyais que c’était une blague.')] },
      { lines: [L('sys', 'Le téléphone de Colin Abadie sonne dans un sac en plastique, sur le comptoir de l’accueil. L’écran affiche : « Maman, 4 appels ». Tout le monde le regarde sonner. Il faudrait que quelqu’un prenne sa défense.')] }
    ] },
  { id: 'local', num: '50 02', name: 'Local des bouteilles, répondeur', scripts: [{ lines: [L('josepha', 'Local des bouteilles. Josépha est sous l’eau, Colin est dans les parages. Respirez un grand coup, et parlez après le bip.'), L('sys', 'Bip. Vous respirez un grand coup. Et vous raccrochez.')] }] },
  { id: 'constant', num: '50 01', name: 'Constant Verdeil, sécurité', scripts: [{ lines: [L('constant', 'Sécurité, bonsoir. Tout est sous contrôle. C’était à quel sujet ?')] }] },
  { id: 'hippolyte', num: '50 03', name: 'Hippolyte Lormond, loge de Neptune', scripts: [{ lines: [L('hippolyte', 'Ici Neptune, dieu des mers, des tempêtes, et… et… [On entend tourner des pages.] … des tremblements de terre. Rappelez plus tard, mortel.')] }] },
  { id: 'albane', num: '50 04', name: 'Dr Albane Falguière, laboratoire', scripts: [{ lines: [L('albane', 'Laboratoire. Chut. … Oui, même au téléphone. Il entend très bien.')] }] },
  { id: 'fantine', num: '50 06', name: 'Fantine Ollivier, poulpes', scripts: [{ lines: [L('fantine', 'Les poulpes, bonsoir ! … Excusez-le, il a pris le combiné. Arsène, rends. Rends. Non, l’autre bras.')] }] },
  { id: 'esther', num: '06 39 98 24 07', name: 'Esther Rivoire, par message', scripts: [{ lines: [L('sys', 'Pas de sonnerie : une réponse écrite arrive aussitôt.'), L('esther', 'Je ne téléphone pas, mais j’écris vite. Venez plutôt me voir. Je préfère les visages.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const JU = { from: 'aubertin', fromName: 'Édith Aubertin, juge', num: '50 00' };
const PU = { from: 'puech', fromName: 'Dr Marjolaine Puech', num: '50 05' };
const APPEL = L('aubertin', 'Je résume. Une bouteille mal remplie, un comédien qui improvise, une fausse alarme. Trois petites fautes, trois braves gens, et une morte. C’est très bien rangé, vous ne trouvez pas ? Quand un dossier est si bien rangé, je cherche toujours qui a fait le ménage.');
export const msgs = [
  { id: 'juge_call', act: 1, trig: { after: 3 }, kind: 'call', ...JU,
    variants: [
      { if: 'ep16:solved', lines: [L('aubertin', 'Édith Aubertin, juge. J’ai une amie qui commande un paquebot. Elle m’a dit de vous : « Ils comptent les marches, et ils retournent les tirelires. » Alors comptez, et retournez.'), APPEL] },
      { lines: [L('aubertin', 'Édith Aubertin, juge. Vous avez quatre heures, un aquarium entier, et le droit d’écouter ses téléphones. J’ai signé l’autorisation sur un set de table. Elle est parfaitement légale.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...JU,
    text: 'Première écoute : à 19 h 12, le laboratoire a appelé un atelier de maquettes, en parlant très bas. Écran « Écoutes téléphoniques », ou pièce A07. Écoutez, puis relevez la phrase qui compte. Une seule.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'puech', fromName: 'Dr Marjolaine Puech (appel vidéo)', num: '50 05',
    text: 'Le docteur Puech vous appelle en vidéo : tenez la caméra pendant qu’elle examine Josépha Cazenave. Vous choisissez quatre examens. C’est la première fois qu’elle soigne quelqu’un qui parlait.' },
  { id: 'local_sms', act: 1, trig: { after: 10 }, kind: 'sms', from: 'colin', fromName: 'Colin Abadie', num: '06 39 98 19 05',
    text: 'C’est Colin. Le local des bouteilles est ouvert (écran « Carte », puis « Examiner »). On va bientôt me prendre mon téléphone. Dans le placard, il y a des biscuits pour les raies. Monique en a droit à deux. Elle fait semblant de ne pas savoir compter.' },
  { id: 'haut_sms', act: 1, trig: { after: 15 }, kind: 'sms', from: 'tiago', fromName: 'Tiago, régie son', num: '50 08',
    text: 'Tiago, régie, poste 50 08. J’ai vu la photo de la petite Prune : 18 h 38. J’ai relu mon cahier, à la même heure. Relisez-le aussi. Moi, ce soir, je ne suis plus sûr de savoir où est le haut.' },
  { id: 'masque_sms', act: 1, trig: { item: 'masque' }, kind: 'sms', ...PU,
    text: 'Le masque est dans vos scellés. Vous pouvez le prendre en main : écran « Preuves en 3D ». Faites-le tourner avec le doigt, approchez-vous, et regardez aussi du côté du visage. Avec les tortues, c’est toujours dessous qu’on trouve.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...JU,
    text: 'Le tunnel, tel qu’il était à 18 h 45, est dans vos téléphones : écran « Réalité augmentée ». Mettez-vous au milieu, et tournez sur vous-mêmes. Vous vous verrez peut-être. Moi, je me suis vue. J’avais le pouce en l’air.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...JU,
    text: 'La juge vous appelle : elle veut savoir où vous en êtes, tout de suite. Décrochez.' },
  { id: 'josepha_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'josepha', fromName: 'Josépha Cazenave (message laissé samedi, 8 h 10, à l’accueil)', num: '50 02',
    lines: [L('josepha', 'Bonjour, l’accueil ! C’est Josépha, du fond. Pour ce soir, il me faudrait deux cents couvertures dans le hall. Oui, deux cents. Oui, je sais qu’ils dorment dans le tunnel. Montez-les quand même. Et si on vous demande pourquoi, répondez que je suis frileuse. Merci, mes poissons. Et buvez de l’eau.')] },
  { id: 'mado_sms', act: 2, trig: { after: 11 }, kind: 'sms', from: 'mado', fromName: 'Mado, buvette', num: '50 07',
    text: 'Buvette, poste 50 07. On me dit que vous cherchez où étaient les gens, vers cinq heures. Moi, je sais où étaient mes clients. Appelez-moi au sujet de la table quatre. Et passez boire quelque chose de chaud.' },
  { id: 'bouteille_voice', act: 2, trig: { item: 'bouteille' }, kind: 'voice', from: 'prune', fromName: 'Prune (sur le téléphone de sa grand-mère)', num: '50 00',
    lines: [L('prune', 'Allô ? C’est Prune, avec le téléphone de mamie. Vous avez trouvé mon trésor. C’est pas grave. Mais Roger, faut lui dire pardon avant de passer. Moi, j’ai dit pardon, et il m’a pas pincée. … Celui qui a posé la bouteille, il a sûrement pas dit pardon.')] },
  { id: 'colin_sms', act: 2, trig: { flag: 'colin_libre' }, kind: 'sms', from: 'colin', fromName: 'Colin Abadie', num: '06 39 98 19 05',
    text: 'C’est Colin. On m’a rendu mon téléphone. La juge m’a dit : « Vous pouvez enlever cette combinaison, maintenant. » Je crois que j’attendais que quelqu’un me le dise.' },
  { id: 'tap3_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...JU,
    text: 'Deux choses. La loge de Neptune vient d’appeler un numéro masqué : troisième écoute (C01). Et la banque a répondu : un relevé de compte, quatorze lignes (C03, écran « Relevé bancaire »). Cochez celles qui prouvent quelque chose. Il y en a six.' },
  { id: 'abysse_sms', act: 3, trig: { after: 3 }, kind: 'sms', from: 'sabatier', fromName: 'Capitaine Sabatier', num: '03 53 48 18 18',
    text: 'Capitaine Sabatier. J’ai trois ans de rapports sur les genoux, et pas un seul plongeur. Il y a un numéro de téléphone sur la facture (C02). Appelez-le. Et n’écoutez pas ce qu’il dit : écoutez ce qu’il y a derrière.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'constant', from: 'constant', fromName: 'Accueil du grand hall (vidéo)', num: '50 01',
    text: 'Constant Verdeil accepte de répéter sa version devant une caméra. Il a demandé une chaise loin de la vitre. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'constant_voice', act: 3, trig: { after: 9 }, kind: 'voice', from: 'constant', fromName: 'Constant Verdeil (message vocal)', num: '50 01',
    lines: [L('constant', 'Ici la sécurité. Je voudrais signaler… une anomalie. J’ai relu la conduite du spectacle. Enfin, je l’ai lue. Tout en bas, au crayon, elle avait noté : « Prévoir une chaise pour M. Verdeil, loin de la vitre. Il n’aime pas l’eau. » … Je ne l’avais dit à personne. Elle avait prévu une chaise. … Fin du message.')] },
  { id: 'maman_voice', act: 3, trig: { after: 12 }, kind: 'voice', from: 'maman', fromName: 'Une dame (message transmis par la juge)', num: '50 00',
    lines: [L('maman', 'Bonsoir. Je suis la maman de Colin Abadie. On m’a dit que vous aviez prouvé que ce n’était pas lui. Moi, je n’avais pas besoin de preuve. Mais merci pour la preuve. … Est-ce qu’il a mangé ?')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '21 h. Mi-temps. Le Grand Bassin a perdu la moitié de son eau : on voit le haut du trapèze. D’après le programme, c’est l’heure où l’on éteint les poissons. Personne n’a osé.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '22 h 50. Il me faut votre accusation complète. Les enfants dorment enfin, tous les soixante, en tas, sous la baleine. On dirait des phoques. J’ai la main sur le bouton.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '23 h. J’ouvre les portes. Portez quand même votre accusation (pénalité de 15 points). Vite : la police a déjà mis ses bottes.' }
];

// ---------- Journal (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'CANAL VERMEIL', anchor: 'Caroline Valette', title: 'Édition de 20 h : « Un accident, une fausse alarme »', ill: 'df_tv', params: { head: 'UN TERRIBLE ACCIDENT', sub: 'Une plongeuse meurt pendant son dernier spectacle', channel: 'CANAL VERMEIL' },
    ticker: ['Le Nérée fermé jusqu’à 23 h', 'Deux cents pyjamas en bonne santé', 'Perdu : une girafe en peluche'],
    lines: [
      L('valette', 'Bonsoir. Josépha Cazenave, 62 ans, est morte ce soir au grand aquarium Le Nérée, pendant son dernier spectacle. Sa bouteille n’avait pas été remplie.'),
      L('valette', 'Un comédien a improvisé, et le public a applaudi. Puis une fausse alarme a bloqué la cabine de secours.'),
      L('valette', 'La direction nous l’assure : le tunnel est en parfait état, et la situation est sous contrôle.')
    ],
    claims: [
      { t: 'La bouteille n° 6189 n’avait pas été remplie.', false: true, why: 'Faux : 200 bars à 16 h 50, vérifiés à deux (A05, A09). On lui en a donné une autre.' },
      { t: 'La dernière bulle de Josépha Cazenave est à 18 h 46.', false: false, why: 'Vrai : la régie et Prune ont noté la même minute (A12, A14).' },
      { t: 'L’alarme était une fausse alarme.', false: true, why: 'Faux : une vitre a cédé à 18 h 52 (B09).' },
      { t: 'Josépha Cazenave a levé le pouce parce que tout allait bien.', false: true, why: 'Faux : sous l’eau, cela veut dire « On remonte » (A08).' },
      { t: 'Deux cents personnes ont applaudi.', false: false, why: 'Vrai, malheureusement (A12). Vous aussi.' },
      { t: 'Son micro est tombé en panne tout seul.', false: true, why: 'Faux : le fil était coupé d’avance, aux trois quarts (A05).' }
    ] },
  { act: 3, channel: 'CANAL VERMEIL', anchor: 'Caroline Valette', title: 'Édition de 21 h 30 : « Des contrôles tous les mois »', ill: 'df_tv', params: { head: '« DES CONTRÔLES TOUS LES MOIS »', sub: 'Le directeur de la sécurité répond', channel: 'CANAL VERMEIL' },
    ticker: ['Le Grand Bassin se vide', 'Onze raies cherchent un logement', 'Un poulpe aperçu près des frites'],
    lines: [
      L('valette', 'Il est vingt et une heures trente. Constant Verdeil, directeur de la sécurité, nous a répondu par téléphone : le tunnel est inspecté chaque mois, par des plongeurs professionnels.'),
      L('valette', 'À cinq heures, il faisait lui-même sa ronde, à pied. À 18 h 42, il signait des papiers dans son bureau. Il n’a rien vu.'),
      L('valette', 'Il nous a demandé de ne pas chercher de coupable. « Ce n’est la faute de personne », nous a-t-il dit. Deux fois.')
    ],
    claims: [
      { t: 'Le tunnel est inspecté chaque mois par des plongeurs.', false: true, why: 'Faux : le 12 mai, ils auraient plongé trois heures dans un bassin vide (C07, C11).' },
      { t: 'À cinq heures, Constant Verdeil faisait sa ronde à pied.', false: true, why: 'Faux : six bornes en trente-deux secondes (C06). Il les a dans la poche (C05).' },
      { t: 'Josépha Cazenave voulait montrer une vitre au public.', false: false, why: 'Vrai : c’était son final, à 18 h 55 (B12, C09).' },
      { t: 'À 18 h 42, Constant Verdeil n’a rien vu.', false: true, why: 'Faux : le spectacle était en plein écran, de 18 h 41 à 18 h 46 (C06).' },
      { t: 'Le tunnel du Nérée compte vingt-quatre vitres.', false: false, why: 'Vrai : c’est sur le plan de sécurité (A04).' },
      { t: 'Sans l’alarme, Josépha Cazenave aurait pu remonter.', false: true, why: 'Faux : à 18 h 45, il lui restait une minute d’air, et la Bulle était à trois minutes (C07).' }
    ] }
];

// ---------- Trajets (plan A04) ----------
const EDGES = [
  ['couloir', 'local', 1], ['couloir', 'bureau', 1],
  ['couloir', 'hall', 2], ['couloir', 'tunnel', 2], ['couloir', 'machinerie', 2], ['couloir', 'labo', 2], ['couloir', 'loge', 2], ['couloir', 'regie', 2], ['couloir', 'clinique', 2], ['couloir', 'marees', 2],
  ['couloir', 'raies', 3], ['couloir', 'passerelle', 3], ['couloir', 'buvette', 3], ['couloir', 'poulpes', 3],
  ['marees', 'hall', 2], ['hall', 'bathyscaphe', 1], ['passerelle', 'bassin', 2], ['hall', 'dehors', 5]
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
  return d;
}

// ---------- Frise de la journée ----------
const S = ['17:00', '17:10', '17:40', '18:42'];
const FP = [['couloir', 'Couloir de service'], ['local', 'Local des bouteilles'], ['bureau', 'Bureau de la sécurité'], ['marees', 'Bassin des marées'], ['raies', 'Bassin des raies'], ['hall', 'Grand hall'], ['bathyscaphe', 'Bathyscaphe'], ['buvette', 'Buvette'], ['poulpes', 'Poulpes'], ['labo', 'Laboratoire'], ['loge', 'Loge de Neptune'], ['regie', 'Régie son'], ['passerelle', 'Passerelle'], ['tunnel', 'Tunnel'], ['bassin', 'Au fond du Grand Bassin'], ['dehors', 'Hors de l’aquarium']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 3, slots: S, goal: ['josepha', 'constant'],
  intro: 'Samedi 13 novembre, de 17 h à 18 h 42 : où était **vraiment** chacun ? Les webcams, les poissons et les dessins d’enfants ont meilleure mémoire que les gens.',
  people: [['josepha', 'Josépha Cazenave (la victime)'], ['constant', 'Constant Verdeil'], ['hippolyte', 'Hippolyte Lormond'], ['colin', 'Colin Abadie'], ['esther', 'Esther Rivoire'], ['albane', 'Dr Albane Falguière'], ['fantine', 'Fantine Ollivier'], ['seraphin', 'Séraphin Delahaye']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    josepha: row(['raies', 'raies', 'local', 'bassin'], {
      '17:00': [pr('raies', 2, 'une eau à 28 degrés a plissé ses doigts, et un seul bassin est aussi chaud (B01).'), pr('raies', 3, 'elle entre dans l’eau à 17 h 01, devant la webcam (C12).')],
      '17:10': [pr('raies', 3, 'la webcam la filme avec Colin Abadie (C12).')],
      '17:40': [pr('local', 1, 'elle essaie son micro au local des bouteilles (A12).')],
      '18:42': [pr('bassin', 1, 'deux cents personnes la voient derrière la vitre (A03, A12).')]
    }),
    constant: row(['bureau', 'marees', 'loge', 'bureau'], {
      '17:00': [pr('bureau', 3, 'il ferme sa session à 17 h 00 min 15 s (C06).')],
      '17:10': [pr('marees', 3, 'à 17 h 12, il sort du bassin des marées (C13) ; à 17 h 18, il a le pouce pincé et la manche mouillée (C08).')],
      '17:40': [pr('loge', 3, 'la page sort de son imprimante à 17 h 34 (C06), et Neptune la reçoit dans sa loge à 17 h 40 (B12, C01).')],
      '18:42': [pr('bureau', 3, 'il regarde le spectacle en plein écran (C06).')]
    }, { '17:00': cl('couloir', 'son audition (« la ronde de cinq heures »)'), '17:10': cl('couloir', 'son audition (« la ronde de cinq heures »)'), '18:42': cl('bureau', 'son audition') }),
    hippolyte: row(['regie', 'regie', 'loge', 'tunnel'], {
      '17:00': [pr('regie', 3, 'Tiago enregistre sa répétition, sans une coupure (C13).')],
      '17:10': [pr('regie', 3, 'Tiago enregistre sa répétition, sans une coupure (C13).')],
      '17:40': [pr('loge', 2, 'Tiago le voit apprendre une page neuve dans sa loge (B12).')],
      '18:42': [pr('tunnel', 1, 'il parle à la salle, caché derrière son coquillage (A12, A03).')]
    }),
    colin: row(['raies', 'raies', 'local', 'passerelle'], {
      '17:00': [pr('raies', 3, 'il entre dans l’eau à 17 h 01, avec des brassards (C12).')],
      '17:10': [pr('raies', 3, 'il rit : il a lâché le bord (C12).')],
      '18:42': [pr('passerelle', 1, 'il est là-haut quand elle plonge (A12), et on lui crie de sauter (A01).')]
    }, { '17:00': cl('local', 'son audition'), '17:10': cl('local', 'son audition'), '17:40': cl('local', 'son audition') }),
    esther: row(['hall', 'hall', 'hall', 'tunnel'], {
      '17:00': [pr('hall', 3, 'douze enfants, et la caméra du hall (C11, C13).')],
      '17:10': [pr('hall', 3, 'douze enfants, et la caméra du hall (C11, C13).')],
      '18:42': [pr('tunnel', 1, 'elle est dans le tunnel, face à la vitre (A03, A12).')]
    }),
    albane: row(['labo', 'labo', 'labo', 'labo'], {
      '17:00': [pr('labo', 1, 'elle change la batterie de Mathusalem (A07).')],
      '17:10': [pr('labo', 1, 'elle a les deux bras dans le poisson jusqu’à cinq heures et quart (A07).'), pr('labo', 3, 'l’œil de Mathusalem la filme (C13).')],
      '18:42': [pr('labo', 2, 'le plongeur de secours lui tient une lampe (B11, A07).')]
    }, all(() => cl('labo', 'son audition', 2))),
    fantine: row(['couloir', 'buvette', 'poulpes', 'tunnel'], {
      '17:10': [pr('buvette', 2, 'le ticket dit : table 4, de 17 h 05 à 17 h 25 (B13).')]
    }, all(() => cl('poulpes', 'son audition', 2))),
    seraphin: row(['bathyscaphe', 'bathyscaphe', 'bathyscaphe', 'tunnel'], {
      '17:00': [pr('bathyscaphe', 3, 'neuf enfants l’ont dessiné au hublot (C11, C13).')],
      '17:10': [pr('bathyscaphe', 3, 'neuf enfants l’ont dessiné au hublot (C11, C13).')]
    }, { '17:00': cl('dehors', 'son audition', 2), '17:10': cl('dehors', 'son audition', 2) })
  }
};

// ---------- Confrontations ----------
const TOT = 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).';
export const confront = [
  { id: 'silence', act: 2, a: 'fantine', b: 'seraphin', title: 'Fantine Ollivier face à Séraphin Delahaye : dix minutes de silence',
    intro: 'Elle sent la mer. Il sent la soupe. Ils se croisent tous les jours depuis des années, et ils se disent « bonjour » beaucoup trop vite, comme deux personnes qui ont quelque chose à cacher derrière la même porte.',
    outro: 'Fantine se lève. « Votre soupe, monsieur Delahaye… c’est à dix-neuf heures ? » Il devient tout rouge. « À dix-neuf heures. Oui. » Elle hoche la tête, très sérieuse. « Arsène aime la soupe. » Il réfléchit. « Il faudra acheter une deuxième cuillère », dit-il.',
    tooEarly: TOT,
    rounds: [
      { a: 'La mer ne s’est jamais arrêtée. Elle s’arrête, d’habitude, la mer ?', b: 'Samedi, oui. Je l’ai très bien entendue ne plus rien dire.',
        opts: [
          { t: 'Vous entendez des voix, monsieur Delahaye ?', reply: [L('seraphin', 'Non. Justement. J’entends quand il n’y en a plus.')] },
          { t: 'De 16 h 20 à 16 h 30 (B03) : dix minutes, le temps d’un pique-nique.', ok: true, sets: ['silence_dix'], reply: [L('fantine', '… Il était assis au milieu, avec ses huit bras autour du panier. Je n’allais pas lui envoyer une vague.', true), L('seraphin', 'Dix minutes. J’ai cru que j’étais mort, madame. Et puis j’ai entendu quelqu’un mâcher.')] },
          { t: 'Une panne, sûrement.', reply: [L('fantine', 'Voilà. Une panne. Merci. On peut y aller ?')] }
        ] },
      { a: 'Et comment avez-vous entendu ça de chez vous ? Vous habitez en ville.', b: 'En ville. Oui. Quand le vent est bon.',
        opts: [
          { t: 'Le vent est dans son bathyscaphe (B14, carte) : il y a un paillasson, et une couchette.', ok: true, sets: ['silence_maison'], reply: [L('seraphin', 'C’est petit, chez moi. Mais on a vue sur la baleine.', true), L('fantine', '… Le ménage est fait tous les soirs, dans cette boule. Je croyais que c’était Arsène.')] },
          { t: 'Vous avez une excellente oreille.', reply: [L('seraphin', 'On me l’a dit à l’écluse. J’entendais les péniches avant leur moteur.')] },
          { t: 'Le vent, à l’intérieur d’un aquarium ?', reply: [L('fantine', 'C’est ce que j’allais dire. Et je suis nulle en vent.')] }
        ] },
      { a: 'Si on le dit à la direction, on perd tous les deux notre place.', b: 'Moi, c’est un peu plus que ma place.',
        opts: [
          { t: 'Il faudra partir tous les deux, je le crains.', reply: [L('seraphin', '[Il regarde ses pantoufles. Il est déjà en train de faire sa valise dans sa tête. Elle est vite faite.]')] },
          { t: 'Cela ne change rien à l’enquête.', reply: [L('fantine', 'Si. Une étiquette mouillée, ça se lit comme une montre. Et j’ai décalé la montre.')] },
          { t: 'Vos dix minutes donnent l’heure exacte du « plouf » (B04, B10). Vous venez d’aider Josépha.', ok: true, sets: ['silence_heure'], reply: [L('fantine', 'Alors écrivez-le. Avec mon nom. Et celui d’Arsène.', true), L('seraphin', 'Et mon adresse. La vraie. C’est la première fois que je la donne.')] }
        ] }
    ] },
  { id: 'page', act: 3, a: 'hippolyte', b: 'constant', title: 'Hippolyte Lormond face à Constant Verdeil : la page',
    intro: 'Le dieu des mers a enlevé sa barbe. Il la tient sur ses genoux, comme un chat. En face, Constant Verdeil a choisi la chaise la plus loin de la vitre, et vérifié deux fois qu’elle était solide.',
    outro: 'Hippolyte Lormond se lève. Il cherche une grande phrase. Il en connaît des centaines. Il n’en trouve aucune. Alors il dit seulement : « Elle m’apportait mon texte tous les soirs, monsieur. Tous les soirs. Et vous, vous me l’avez apporté une fois. » Et il sort, du mauvais côté. Personne ne le corrige.',
    tooEarly: TOT,
    rounds: [
      { a: 'Vous m’avez dit : c’est Josépha qui l’a écrite.', b: 'Vous confondez, monsieur Lormond. À votre âge, c’est bien naturel. Ce n’est la faute de personne.',
        opts: [
          { t: 'C’est vrai qu’il oublie tout.', reply: [L('hippolyte', 'J’oublie les mots, mon enfant. Je n’oublie pas qui me les donne.')] },
          { t: 'Nous avons réécouté l’appel de 21 h 35 (C01). « Ce n’est la faute de personne », vous l’y dites aussi.', ok: true, sets: ['page_voix'], reply: [L('constant', '[Il remet le stylo dans sa poche. Dans l’autre poche, les dominos.] … C’est une expression courante.', true), L('hippolyte', 'Ce soir, monsieur, vous êtes le seul à la dire.')] },
          { t: 'Vous avez tous les deux raison.', reply: [L('constant', 'Voilà. Restons calmes.')] }
        ] },
      { a: 'Elle sentait encore l’encre. J’ai cru que Josépha venait de la finir.', b: 'N’importe qui peut imprimer une page. Il y a huit imprimantes, au Nérée.',
        opts: [
          { t: 'Il nous faudrait l’imprimante.', reply: [L('constant', 'Remplissez le formulaire 12. Comptez trois semaines.')] },
          { t: 'Une seule a imprimé cette page-là : la vôtre, à 17 h 34 (C06). Et au dos, il y avait votre ronde du lendemain (C05).', ok: true, sets: ['page_imprimante'], reply: [L('constant', 'Je… ne gaspille pas le papier. J’utilise toujours les deux côtés.', true), L('hippolyte', 'C’est au dos de votre dimanche que vous l’avez écrite ?')] },
          { t: 'Quelle belle écriture, en tout cas.', reply: [L('hippolyte', 'C’était mal écrit, justement. « La mer va dormir. » Elle n’aurait jamais mis ça. La mer ne dort pas.')] }
        ] },
      { a: 'J’ai fait applaudir deux cents personnes. Moi. Avec ma voix.', b: 'Vous voyez bien : c’est lui qui l’a dit.',
        opts: [
          { t: 'Il ne savait pas ce que disaient les gestes. Vous, vous saviez : vous étiez dans le jury (B08, C09).', ok: true, sets: ['page_jury'], reply: [L('constant', '[Il ouvre la bouche. Son pouce se lève tout seul, sur son genou. Il le cache sous l’autre main.]', true), L('hippolyte', 'Mon Dieu. Il sait lire. Il a tout lu.')] },
          { t: 'Vous êtes donc complices, tous les deux.', reply: [L('hippolyte', '[Il baisse la tête.] C’est ce que je me répète depuis la fin du spectacle. Je le sais par cœur, ce texte-là.')] },
          { t: 'Le public aurait applaudi quand même.', reply: [L('hippolyte', 'Non. Le public attend qu’on lui dise. C’est pour ça qu’on nous paie.')] }
        ] }
    ] }
];

// ---------- Procès éclair ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Félicien Bellanger, avocat de la défense', bonus: 3,
  intro: 'Le tribunal siège dans le grand hall, sous la baleine. Me Félicien Bellanger avait lui aussi un billet pour la nuit : il plaide en pyjama à motifs de homards, et il a gardé sa serviette de cuir. Il a applaudi à 18 h 43. Il ne le dit pas, mais il défend très mal. Quatre objections : répondez avec les bonnes preuves.',
  outro: 'La juge referme le dossier. « Les preuves concordent. » Me Félicien Bellanger range ses notes. Il a une chaussette de chaque couleur. Il s’arrête devant la vitre, il hésite, et il pose sa main ouverte dessus, bien à plat. De l’autre côté, une vieille raie vient s’y frotter. « Pas d’autre question », dit-il.',
  rounds: [
    { objection: '« Bouteille n° 6189, remplie par le jeune Abadie. On lit le numéro sur la photo ! C’était bien la sienne ! »',
      opts: [
        { t: 'La photo est floue.', reply: [L('avocat', 'Elle est magnifique ! Elle est de Prune ! Sept ans et demi !')] },
        { t: 'Elle a la tête en bas : le numéro aussi. Retournez-le : 6819, une bouteille à la retraite (A03, A08, C04).', ok: true, reply: [L('avocat', '[Il retourne la photo. Il retourne la tête. Il retourne la photo.] … J’ai regardé ce numéro pendant deux heures. Je retire. J’ai mal au cou.')] },
        { t: 'Prune s’est trompée de plongeuse.', reply: [L('avocat', 'Il n’y en avait qu’une, dans ce bassin. C’est bien le drame.')] }
      ] },
    { objection: '« À cinq heures, mon client faisait sa ronde ! Six bornes, six bips, comme tous les jours ! »',
      opts: [
        { t: 'Six bornes en trente-deux secondes (C06), avec quatre à six minutes de marche entre deux (A04). Elles étaient dans sa poche (C05).', ok: true, reply: [L('avocat', 'Trente-deux secondes… [Il compte sur ses doigts, et recommence.] Il aurait fallu un poisson volant. Je retire.')] },
        { t: 'Personne ne l’a vu.', reply: [L('avocat', 'On ne voit jamais les gens qui font leur travail. C’est même à cela qu’on les reconnaît.')] },
        { t: 'Il a couru.', reply: [L('avocat', 'Mon client n’a jamais couru. Le règlement l’interdit.')] }
      ] },
    { objection: '« L’apprenti était seul au local ! Il l’a dit lui-même ! Qui d’autre aurait changé la bouteille ? »',
      opts: [
        { t: 'Il est trop gentil.', reply: [L('avocat', 'Je suis très gentil aussi, et je gagne des procès. Enfin… d’habitude.')] },
        { t: 'Il avait un petit poisson sur sa fiche.', reply: [L('avocat', 'Je l’ai vu, ce petit poisson. Il m’a fait beaucoup de mal.')] },
        { t: 'Il a menti par honte. À 17 h 10, il apprenait à nager, devant une webcam (C12).', ok: true, reply: [L('avocat', 'Neuf secondes, sans couler. J’ai vu le film. J’ai demandé à le revoir. Ce n’était pas pour le procès. Je retire.')] }
      ] },
    { objection: '« Et enfin : c’était une professionnelle ! Trente-huit ans de métier ! Si elle manquait d’air, elle pouvait lâcher ses plombs, et remonter ! »',
      opts: [
        { t: 'Elle pouvait. Il lui restait une minute. Elle a préféré la passer à montrer la sortie à deux cents personnes (B02, B09).', ok: true, reply: [L('avocat', '[Il ne dit rien. Longtemps. Il plie son papier en deux, puis en quatre.] J’étais au troisième rang. À gauche. La défense n’a plus rien à dire.')] },
        { t: 'Elle avait oublié l’heure.', reply: [L('avocat', 'Elle ? Elle est la seule, de toute l’histoire, à avoir regardé sa montre.')] },
        { t: 'Ses plombs étaient collés.', reply: [L('avocat', 'Vous confondez avec l’aiguille. C’est dans la pièce C04.')] }
      ] }
  ]
};

// ---------- Film de la soirée ----------
const F = (t, k, tags, narr) => ({ t, ill: 'np_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La soirée rejouée', credits: 'D’après l’enquête menée au grand aquarium Le Nérée. Les photos sont de Prune, sept ans et demi. Les petits poissons sont de Colin Abadie.', witnesses: [],
  frames: [
    F('Mercredi 14 octobre 2009', 'mercredi', ['hint:pouce', 'hint:menton', 'chrono'], 'Une petite fille qui n’entend pas pose sa main sur une vitre. De l’autre côté, une plongeuse pose la sienne. Elle ne sait pas encore parler avec les mains. Elle revient le mercredi suivant. Elle a appris trois mots.'),
    F('Mercredi 12 mai 2032', 'vide', ['acc:pourquoi', 'hint:inspection'], 'Le Grand Bassin est vide, comme une baignoire. On repeint le fond en bleu. Dans un bureau sans hublot, un homme tamponne un papier : « Inspection : trois heures. Visibilité excellente. »'),
    F('Samedi 13 novembre 2032, 17 h 10', 'marees', ['acc:qui', 'acc:ou', 'acc:comment', 'acc:quand', 'hint:maree', 'hint:cachette', 'hint:numero', 'frise:constant:17:10'], 'Un ciré jaune dans le noir. Une bouteille pleine glisse dans les algues. Plouf. Un crabe lève la pince, pour demander la parole. Dans une poche, six dominos.'),
    F('17 h 15', 'raies', ['hint:details', 'frise:colin:17:10', 'frise:josepha:17:10', 'chrono'], 'De l’eau tiède jusqu’au menton. « Je ne te tiens plus », dit-elle. C’est faux. « Maintenant, je ne te tiens plus. » C’est vrai. Un, deux, trois… À neuf, il se rappelle qu’il a peur, et il éclate de rire.'),
    F('17 h 40', 'page', ['acc:complice', 'hint:page', 'frise:hippolyte:17:40', 'frise:constant:17:40'], '« C’est de Josépha, dit-il. Elle est timide. » Le vieux comédien approche la page de l’ampoule. Quatre lignes neuves. Il ferme les yeux. Il les répète. Il en a tellement peur, de les oublier.'),
    F('18 h 24', 'etiquette', ['acc:comment', 'hint:details', 'hint:pression', 'hint:numero'], 'Le crochet n’a plus son étiquette. Un garçon fouille par terre. « On la trouvera demain », dit-elle. L’aiguille indique 200. Elle tapote le cadran, par habitude. Deux cents.'),
    F('18 h 41', 'trapeze', ['hint:numero', 'hint:secondes', 'acc:quand'], 'Les pieds là-haut, la tête en bas, et deux cents bouches ouvertes. Et là, dans le verre, tout près de son oreille, un petit « tic ». Vitre 17. Elle connaît ce bruit. Elle se redresse.'),
    F('18 h 42', 'signes', ['acc:mise', 'acc:complice', 'hint:pouce', 'hint:vitre', 'frise:josepha:18:42', 'frise:hippolyte:18:42'], 'Ses mains tremblent. Ses mains dessinent un carré. Ses mains disent dix, et sept. Ses bras poussent tout le monde dehors. Derrière un coquillage, une voix superbe annonce : « Elle fait semblant de manquer d’air ! Applaudissez-la ! »'),
    F('18 h 45', 'alarme', ['acc:mise', 'acc:qui', 'hint:secondes', 'hint:menton', 'frise:constant:18:42', 'search:bureau'], 'Une sirène. Une dessinatrice crie : « Sortez ! Elle ne joue pas ! » Deux cents pyjamas se lèvent, avec leurs oreillers. Au même moment, dans un bureau sans hublot, un homme regarde un écran. Il ne bouge pas.'),
    F('18 h 45 min 40 s', 'menton', ['hint:menton', 'hint:secondes'], 'Il reste quelques secondes d’air. Elle regarde vers le haut. Vers la passerelle. Elle met sa main à plat, sous son menton. **Je te tiens.**'),
    F('18 h 52', 'vitre', ['hint:vitre', 'acc:pourquoi', 'hint:inspection'], 'Le tunnel est vide. Il reste onze oreillers, une girafe et une pantoufle. La vitre 17 s’ouvre comme une main. L’eau entre. Elle ne trouve personne.'),
    F('Dimanche 14 novembre', 'algues', ['chrono', 'hint:cachette'], 'On vide, on compte, on essuie. Une petite fille en pyjama va s’accroupir au bord des rochers. « Pardon, Roger », dit-elle. Il lève la pince. Il la laisse passer.')
  ]
};

// ---------- Les mécaniques communes ----------
// 1. Test ADN express : une seule cartouche, prévue pour une tortue.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — la goutte brune', item: 'etiquette', delay: 12, cost: 10, power: 'morgue',
    intro: 'La clinique n’a qu’une seule cartouche : elle servait à savoir si une tortue était un monsieur. Elle peut comparer la goutte de sang à **une seule personne** : résultat en 12 minutes. Le sang est tombé sur l’étiquette encore sèche, au moment où l’on cachait la bouteille.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez le bassin des marées.',
    candidates: [
      { id: 'constant', name: 'Constant Verdeil', sub: 'Sécurité (passe général)', match: true, sets: ['adn_constant'], result: '**Correspondance.** C’est le sang de Constant Verdeil. Il s’est penché au-dessus de cette étiquette, dans l’odeur des algues. Un crabe avait essayé de le prévenir.' },
      { id: 'colin', name: 'Colin Abadie', sub: 'Apprenti plongeur (badge bleu)', result: `${no} Colin Abadie n’a pas une égratignure. Il s’est évanoui à la vue de l’aiguille.` },
      { id: 'fantine', name: 'Fantine Ollivier', sub: 'Soigneuse des poulpes (badge bleu)', result: `${no} Fantine Ollivier a quarante marques de ventouses sur les bras. L’automate a d’abord cru à une maladie.` },
      { id: 'albane', name: 'Dr Albane Falguière', sub: 'Biologiste (badge bleu)', result: `${no} L’automate signale, sous les ongles, de la graisse de moteur. Elle a demandé que ce ne soit pas noté.` },
      { id: 'hippolyte', name: 'Hippolyte Lormond', sub: 'Comédien, Neptune', result: `${no} L’automate signale beaucoup de maquillage, et une paillette.` },
      { id: 'seraphin', name: 'Séraphin Delahaye', sub: 'Abonné n° 1', result: `${no} L’automate signale de la soupe. Poireaux, pommes de terre.` }
    ] }
];

// 2. Réalité augmentée : le tunnel, à 18 h 45.
export const ar = [
  { id: 'tunnel', act: 2, title: 'Réalité augmentée — le tunnel, à 18 h 45', w: 3000, h: 1000, vw: 1000, fov: 120, at: 'Reconstitution d’après les photos et les témoins — samedi 13 novembre, 18:45', atShort: 'À 18 h 45',
    intro: 'Vous êtes au milieu du tunnel de verre. Aujourd’hui, il est noir, et l’eau arrive aux genoux. Pointez votre téléphone (ou faites glisser), et revenez à 18 h 45. Vous y étiez. Cette fois, ne regardez pas le spectacle.',
    now: { ill: 'np_ar', params: { t: 'now' } }, then: { ill: 'np_ar', params: { t: 'then' } },
    hot: [
      { id: 'neptune', x: 656, y: 540, r: 92, key: true, label: 'Derrière le coquillage', text: 'Un vieux roi, assis sur un petit coussin, une feuille sur les genoux. Il lit chaque mot en le suivant du doigt. **Un comédien qui improvise regarde la salle.** Lui, il ne lève jamais les yeux.', sets: ['ar_page'] },
      { id: 'pouces', x: 1010, y: 556, r: 92, key: true, label: 'Des pouces, partout', text: 'La sirène hurle, et l’on sourit encore : on croit que c’est dans le spectacle. Ici, un pouce levé veut dire « bravo ». De l’autre côté de la vitre, il veut dire « On remonte. Tout de suite. » **Toute la salle lui a répondu qu’elle avait compris.**', sets: ['ar_pouces'] },
      { id: 'mains', x: 1350, y: 412, r: 108, key: true, label: 'Ses mains', text: 'Elles ont fini de parler : cinq fois la même phrase. Elle les a posées à plat, contre le verre. Elle ne regarde ni sa bouteille, ni la surface. **Elle compte les gens qui se lèvent.**', sets: ['ar_mains'] },
      { id: 'fente', x: 1988, y: 392, r: 82, key: true, label: 'La vitre d’à côté', text: 'Une ligne blanche, fine comme un cheveu, part du coin et marche vers le milieu. À 18 h 38, elle faisait la longueur d’un doigt. **À 18 h 45, elle fait la longueur d’un bras.** Le numéro ? Caché derrière un grand monsieur, qui applaudit.', sets: ['ar_vitre'] },
      { id: 'esther', x: 2140, y: 520, r: 90, key: true, label: 'Esther Rivoire', text: 'La seule qui ne regarde pas un spectacle : elle lit. Elle a déjà appuyé sur le bouton rouge. Elle a un enfant sous chaque bras, et elle crie. **C’est la première fois de sa vie qu’elle crie devant tout le monde.**', sets: ['ar_esther'] },
      { id: 'doudous', x: 2460, y: 620, r: 72, label: 'Par terre', text: 'Des couvertures, des oreillers, un lapin, une girafe, un poisson tricoté. Tout était prêt pour dormir. Le lapin sera sauvé par une dame qui fera demi-tour. **Pour un lapin.**', sets: ['ar_doudous'] }
    ] }
];

// 3. Plan 3D : trouver par où l'on est passé.
const BLEU = ['constant', 'colin', 'albane', 'fantine'];
export const plan3d = [
  { id: 'neree', act: 2, title: 'Le Nérée en 3D', w: 600, h: 400,
    intro: 'Faites tourner l’aquarium. En rouge, les deux seuls endroits filmés. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses badges et ses portes.',
    labels: { legend: 'filmé par une caméra', avoid: 'sans passer devant une caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé', hub: 'Tourner l’aquarium : bassins, couloirs, badges et caméras' },
    floors: [{ id: 'bas', name: 'Le fond' }, { id: 'rez', name: 'Rez-de-chaussée' }, { id: 'haut', name: 'Au-dessus de l’eau' }],
    rooms: [
      { id: 'tunnel', floor: 'bas', name: 'Tunnel de verre', short: 'Tunnel', x: 40, y: 60, w: 250, h: 100 }, { id: 'raies', floor: 'bas', name: 'Bassin des raies', short: 'Raies', x: 310, y: 60, w: 250, h: 100, cam: true },
      { id: 'clinique', floor: 'bas', name: 'Clinique des tortues', short: 'Clinique', x: 40, y: 190, w: 150, h: 110 }, { id: 'labo', floor: 'bas', name: 'Laboratoire et abysses', short: 'Abysses', x: 205, y: 190, w: 170, h: 110 }, { id: 'machinerie', floor: 'bas', name: 'Machinerie', short: 'Machines', x: 390, y: 190, w: 170, h: 110 },
      { id: 'hall', floor: 'rez', name: 'Grand hall', short: 'Hall', x: 40, y: 50, w: 190, h: 150, cam: true }, { id: 'marees', floor: 'rez', name: 'Bassin des marées', short: 'Marées', x: 245, y: 50, w: 125, h: 150, blind: true }, { id: 'local', floor: 'rez', name: 'Local des bouteilles', short: 'Bouteilles', x: 385, y: 50, w: 90, h: 150 }, { id: 'bureau', floor: 'rez', name: 'Bureau de la sécurité', short: 'Sécurité', x: 485, y: 50, w: 75, h: 150 },
      { id: 'couloir', floor: 'rez', name: 'Couloir de service', short: 'Couloir de service', x: 245, y: 208, w: 315, h: 40, blind: true }, { id: 'bathyscaphe', floor: 'rez', name: 'Bathyscaphe', short: 'Bathyscaphe', x: 40, y: 214, w: 120, h: 80 }, { id: 'loge', floor: 'rez', name: 'Loge de Neptune', short: 'Loge', x: 245, y: 258, w: 140, h: 80 }, { id: 'buvette', floor: 'rez', name: 'Buvette', short: 'Buvette', x: 400, y: 258, w: 160, h: 80 },
      { id: 'passerelle', floor: 'haut', name: 'Passerelle du Grand Bassin', short: 'Passerelle', x: 40, y: 60, w: 310, h: 90 }, { id: 'regie', floor: 'haut', name: 'Régie son', short: 'Régie', x: 370, y: 60, w: 190, h: 90 }, { id: 'poulpes', floor: 'haut', name: 'Poulpes', short: 'Poulpes', x: 200, y: 180, w: 240, h: 100 }
    ],
    doors: [
      { id: 'd_hall', floor: 'rez', a: 'couloir', b: 'hall', x: 236, y: 224, who: 'all', label: 'Porte du grand hall', cam: true }, { id: 'd_vitree', floor: 'rez', a: 'marees', b: 'hall', x: 237, y: 120, who: 'all', label: 'Porte vitrée du bassin des marées', cam: true },
      { id: 'd_marees', floor: 'rez', a: 'couloir', b: 'marees', x: 307, y: 204, who: 'all', label: 'Porte du bassin des marées', note: 'une corde, et un panneau « Interdit aux visiteurs »' },
      { id: 'd_local', floor: 'rez', a: 'couloir', b: 'local', x: 430, y: 204, who: BLEU, label: 'Porte du local des bouteilles (badge bleu ou passe)' }, { id: 'd_bureau', floor: 'rez', a: 'couloir', b: 'bureau', x: 522, y: 204, who: ['constant'], label: 'Porte du bureau de la sécurité (passe général)' },
      { id: 'd_loge', floor: 'rez', a: 'couloir', b: 'loge', x: 315, y: 253, who: 'all', label: 'Porte de la loge de Neptune' }, { id: 'd_buvette', floor: 'rez', a: 'couloir', b: 'buvette', x: 480, y: 253, who: 'all', label: 'Porte de la buvette' },
      { id: 'd_bathy', floor: 'rez', a: 'hall', b: 'bathyscaphe', x: 100, y: 207, who: ['seraphin'], label: 'Hublot du bathyscaphe (une toute petite clé)' },
      { id: 'd_raies', floor: 'bas', a: 'couloir', b: 'raies', x: 435, y: 163, who: 'all', label: 'Escalier du bassin des raies', cam: true }, { id: 'd_tunnel', floor: 'bas', a: 'couloir', b: 'tunnel', x: 165, y: 163, who: 'all', label: 'Porte étanche du tunnel' },
      { id: 'd_clinique', floor: 'bas', a: 'couloir', b: 'clinique', x: 115, y: 187, who: 'all', label: 'Porte de la clinique' }, { id: 'd_labo', floor: 'bas', a: 'couloir', b: 'labo', x: 290, y: 187, who: 'all', label: 'Rideau noir des abysses' }, { id: 'd_machinerie', floor: 'bas', a: 'couloir', b: 'machinerie', x: 475, y: 187, who: 'all', label: 'Porte de la machinerie' },
      { id: 'd_passerelle', floor: 'haut', a: 'couloir', b: 'passerelle', x: 195, y: 154, who: 'all', label: 'Échelle de la passerelle' }, { id: 'd_regie', floor: 'haut', a: 'couloir', b: 'regie', x: 465, y: 154, who: 'all', label: 'Porte de la régie' }, { id: 'd_poulpes', floor: 'haut', a: 'couloir', b: 'poulpes', x: 320, y: 177, who: 'all', label: 'Porte des poulpes' }
    ],
    cams: [{ floor: 'rez', x: 48, y: 58, cone: 'M48,58 L226,66 L226,196 L62,196 Z' }, { floor: 'bas', x: 552, y: 68, cone: 'M552,68 L316,74 L316,156 L540,156 Z' }],
    people: [
      { id: 'constant', name: 'Constant Verdeil' }, { id: 'colin', name: 'Colin Abadie' }, { id: 'fantine', name: 'Fantine Ollivier' }, { id: 'albane', name: 'Dr Albane Falguière' }, { id: 'hippolyte', name: 'Hippolyte Lormond' }, { id: 'seraphin', name: 'Séraphin Delahaye' }
    ],
    finds: [
      { id: 'f_constant', who: 'constant', from: 'bureau', to: 'local', avoid: true, sets: ['plan_constant'], label: 'Du bureau de la sécurité au local, sans caméra', text: 'Une minute jusqu’au couloir, une minute jusqu’au local (A04). Son passe général ouvre tout (A06). **La seule porte que personne ne pensait à surveiller, c’est celle du surveillant.**' },
      { id: 'f_cachette', who: 'constant', from: 'local', to: 'marees', avoid: true, sets: ['plan_cachette'], label: 'Du local au bassin des marées, sans caméra', text: 'Trois minutes, avec une bouteille pleine sous un ciré (A04). Personne ne pouvait le voir. Sauf un crabe.' },
      { id: 'f_vitree', who: 'constant', from: 'marees', to: 'hall', avoid: true, none: true, sets: ['plan_vitree'], label: 'La porte vitrée donne sur la caméra du hall', text: 'Celui qui sort du bassin des marées par la porte vitrée passe forcément devant la caméra du grand hall. **S’il l’a fait, l’image existe.** La juge l’a demandée. Elle arrivera avec la prochaine enveloppe.' },
      { id: 'f_colin', who: 'colin', from: 'raies', to: 'local', avoid: true, none: true, sets: ['plan_colin'], label: 'On ne quitte pas le bassin des raies en cachette', text: 'Il n’y a qu’un escalier, et la webcam le regarde. Si quelqu’un a passé l’après-midi avec les raies, elles ne sont pas les seules à le savoir.' },
      { id: 'f_hippolyte', who: 'hippolyte', from: 'regie', to: 'local', avoid: true, none: true, sets: ['plan_hippolyte'], label: 'Hippolyte Lormond ne peut pas ouvrir le local', text: 'Il n’a pas de badge (A06). « Il les perd. » On en a retrouvé trois dans sa barbe.' },
      { id: 'f_seraphin', who: 'seraphin', from: 'bathyscaphe', to: 'local', avoid: false, none: true, sets: ['plan_seraphin'], label: 'Séraphin Delahaye ne peut pas ouvrir le local', text: 'Il est l’abonné n° 1, il connaît toutes les portes, et il n’a aucun badge (A06). Il attend qu’on lui ouvre. Il dit merci.' }
    ] }
];

// 4. Appel de la juge : réponses pressées, conséquences immédiates.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la juge', ...JU,
    intro: [L('aubertin', 'Aubertin. J’ai trois questions, soixante enfants, et une baleine qui fait du bruit. Allez-y. Soyez brefs : on me demande une histoire.')],
    outro: [L('aubertin', 'Bien. Continuez. … Une chose encore. Ma petite-fille m’a demandé si applaudir, ça pouvait faire du mal. J’ai répondu : « Seulement quand on n’écoute pas. » Je ne sais pas si c’est une bonne réponse. Au travail.')],
    questions: [
      { q: 'Sa bouteille. J’écris qu’on avait oublié de la remplir ?',
        opts: [
          { t: 'Oui : l’apprenti l’a oubliée.', min: 15, reply: [L('aubertin', 'J’ai sous les yeux une fiche, deux signatures, et un petit poisson dessiné. Relisez-la. Vous perdez un quart d’heure.')], fx: 'il faut tout relire' },
          { t: 'Non : on l’a échangée contre une vieille. Sur la photo, le numéro est à l’envers.', ok: true, gain: 3, sets: ['chef_bouteille'], reply: [L('aubertin', '[Elle retourne la photo. Un silence.] Il a donc fallu que quelqu’un choisisse exactement celle-là. Dans le noir, contre le mur. Quelqu’un qui aime les numéros.')], fx: '+3 pts' },
          { t: 'Quelqu’un l’a vidée.', pts: 5, reply: [L('aubertin', 'Deux cents bars ? Le docteur Puech me dit que cela siffle comme une locomotive, pendant dix minutes. On l’aurait entendu jusqu’à la buvette.')] }
        ] },
      { q: 'Le pouce. Deux cents témoins me disent : « Elle était contente. »',
        opts: [
          { t: 'Elle saluait le public.', pts: 5, reply: [L('aubertin', 'C’est ce que j’ai cru, moi aussi. C’est même pour cela que je vous pose la question.')] },
          { t: 'Elle nous donnait un ordre : « On remonte. Tout de suite. »', ok: true, gain: 3, sets: ['chef_pouce'], reply: [L('aubertin', '… Et nous lui avons répondu la même chose. Tous. Avec un grand sourire. Je vais aller m’asseoir une minute.')], fx: '+3 pts' },
          { t: 'Elle comptait : « un ».', pts: 5, reply: [L('aubertin', 'Un quoi ?')] }
        ] },
      { q: 'La dernière. À 23 h, la police emmène Colin Abadie. Je leur dis quoi ?',
        opts: [
          { t: 'Qu’il était seul au local. Il l’a dit lui-même.', pts: 8, reply: [L('aubertin', 'Il a aussi dit que c’était sa faute s’il pleuvait. Réfléchissez encore.')] },
          { t: 'Qu’on verra à 23 h.', pts: 2, reply: [L('aubertin', 'À 23 h, ce n’est plus moi qui décide.')] },
          { t: 'Que tout accuse celui qui a rempli la bouteille : lui. Personne ne se fabrique un piège à son propre nom.', ok: true, gain: 3, min: -10, sets: ['colin_libre'], reply: [L('aubertin', 'C’est la première phrase bien rangée de la soirée qui me fasse plaisir. Je lui rends son téléphone, et je vous rends dix minutes : je vais raconter l’histoire plus lentement.')], fx: 'Colin Abadie devient joignable, et vous regagnez dix minutes' }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones.
const WP = [['bureau', 'Bureau de la sécurité'], ['couloir', 'Couloir de service'], ['local', 'Local des bouteilles'], ['marees', 'Bassin des marées'], ['buvette', 'Buvette'], ['raies', 'Bassin des raies'], ['regie', 'Régie son']];
export const walk = [
  { id: 'ronde', act: 3, title: 'Reconstitution avec les téléphones : 17 h – 17 h 24', scale: 3, start: '17:00', end: '17:24',
    intro: 'Une ronde de vingt-quatre minutes, où personne ne fait sa ronde. L’homme aux clés, l’apprenti et le comédien. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'constant', name: 'Constant Verdeil' }, { id: 'colin', name: 'Colin Abadie' }, { id: 'hippolyte', name: 'Hippolyte Lormond' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { constant: 'bureau', colin: 'raies', hippolyte: 'regie' },
    tests: [
      { id: 't_constant', c: 'constant', goal: true, sets: ['walk_constant'], title: 'Constant Verdeil peut-il quitter son bureau à 17 h, être au local à 17 h 04, au bassin des marées à 17 h 10, et à la buvette à 17 h 18 ?',
        need: [{ at: '17:04', place: 'local' }, { at: '17:10', place: 'marees' }, { at: '17:18', place: 'buvette' }],
        okText: 'Possible, et sans courir. Il lui reste même le temps de passer six clés devant un petit boîtier, et de choisir un pansement.', koText: 'Pas réalisé dans cette scène : partez tout de suite pour le local, soyez au bassin des marées à 17 h 10, puis filez à la buvette.' },
      { id: 't_colin', c: 'colin', goal: false, title: 'Colin Abadie peut-il être filmé dans le bassin des raies à 17 h 08, être au bassin des marées à 17 h 10, et de nouveau filmé à 17 h 14 ?',
        need: [{ at: '17:08', place: 'raies' }, { at: '17:10', place: 'marees' }, { at: '17:14', place: 'raies' }],
        okText: 'Possible ?', koText: 'Impossible : il faut cinq minutes à l’aller, cinq au retour, et il avait de l’eau jusqu’au menton. Colin Abadie est innocent. Vous pouvez aller le lui dire. Il ne vous croira pas tout de suite. Dites-le deux fois.' },
      { id: 't_hippolyte', c: 'hippolyte', goal: false, title: 'Hippolyte Lormond peut-il répéter en régie à 17 h 08, être au bassin des marées à 17 h 10, et répéter encore à 17 h 12 ?',
        need: [{ at: '17:08', place: 'regie' }, { at: '17:10', place: 'marees' }, { at: '17:12', place: 'regie' }],
        okText: 'Possible ?', koText: 'Impossible : quatre minutes à l’aller, quatre au retour, et Tiago l’enregistrait. À 17 h 10, il cherchait un mot. Il n’a pas tué. Il a seulement lu ce qu’on lui avait donné.' }
    ] }
];

// 6. Suspect qui craque en direct.
export const crack = [
  { id: 'constant', act: 3, suspect: 'constant', title: 'Interrogatoire filmé : Constant Verdeil', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Un comptoir en forme de coquille, une caméra, une chaise loin de la vitre. Constant Verdeil a aligné le micro avec le bord de la table. Il va mentir trois fois, très calmement : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['constant_aveu', 'constant_ronde', 'constant_pouce', 'constant_abysse'],
    deck: [['C02', 'La facture d’Abysse Contrôle'], ['C06', 'L’ordinateur de la sécurité'], ['B13', 'Le ticket de la buvette'], ['C05', 'Ce qu’il y avait dans son bureau'], ['adn_constant', 'Résultat du test ADN'], ['A12', 'Le cahier de la régie'], ['C03', 'Le relevé de compte'], ['C08', 'Le cahier des petits bobos'],
      ['B04', 'La grosse horloge de la mer'], ['C04', 'L’ancienne bouteille'], ['C12', 'La webcam des raies'], ['C13', 'Où était chacun'], ['C09', 'La lettre de Josépha']],
    early: [L('constant', 'Un instant. Je n’ai pas fini ma phrase. Une phrase, cela se finit.')],
    late: [L('sys', 'Trop tard : il a déjà refermé son stylo, et il est passé au point suivant. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Une ronde, c’est comme une prière. On ne se demande pas pourquoi. On la fait.', lie: 'À cinq heures, j’ai marché vingt-cinq minutes. Six bornes, une par une, à pied.', proof: ['C06', 'C05'],
        bad: [L('constant', 'Je ne vois pas de borne là-dedans.')] },
      { pre: 4, window: 9, pre_t: 'Au Nérée, chacun a son endroit préféré. Moi, c’est mon bureau. Il est sec.', lie: 'Le bassin des marées ? Je n’y ai jamais mis les pieds. Ni samedi, ni un autre jour.', proof: ['C08', 'adn_constant', 'C13'],
        bad: [L('constant', 'C’est un document très bien tenu. Mais il ne parle pas de moi.')] },
      { pre: 4, window: 9, pre_t: 'Le tunnel est inspecté tous les mois. Trente-six fois en trois ans. Trente-six tampons.', lie: 'Par Abysse Contrôle. Des professionnels. Je ne les ai jamais rencontrés, et je n’ai aucun lien avec eux.', proof: ['C03', 'C05'],
        bad: [L('constant', 'Vous mélangez deux classeurs.')] }
    ],
    confession: [
      L('constant', '… Il y a un hublot derrière vous. Est-ce que vous pouvez… Merci. J’avais dit « oui » le jour de l’embauche. « Vous plongez ? » « Oui. » C’est tout. Un mot. Ensuite, il a fallu ranger autour. J’ai rangé pendant vingt-deux ans.'),
      L('constant', 'Personne ne m’a jamais demandé à les rencontrer, mes plongeurs. Je leur avais trouvé des prénoms : Marc et Olivier. Olivier avait une petite fille. Au bout d’un moment, je m’inquiétais pour eux, quand il y avait du vent.'),
      L('constant', 'Elle m’a écrit : « Je vous apprends à nager, si vous voulez. J’ai des brassards. » J’ai lu la lettre onze fois. Il suffisait de dire « d’accord ». C’est un mot aussi. Mais tout le monde aurait su. Alors j’ai changé une bouteille, et j’ai écrit quatre lignes pour qu’on applaudisse.'),
      L('constant', 'J’ai regardé jusqu’au bout. Je me disais : elle va lâcher, elle va remonter, elle va me dénoncer, et ce sera fini. Je crois que j’aurais été content. Elle a regardé en haut. Et elle est retournée vers vous. … Vous étiez deux cents. Elle ne connaissait personne.')
    ] }
];
