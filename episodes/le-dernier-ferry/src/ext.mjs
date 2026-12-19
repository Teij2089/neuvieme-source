// Le Dernier Ferry — extensions de jeu : rôles, chrono, mémoire, téléphone, carte, scènes à zoomer, perquisition,
// labo, journal télévisé, frise, confrontations, film final.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

// ---------- Voix ----------
export const voices = {
  bourhis: { pitch: 0.7, rate: 1.05 }, ledu: { pitch: 0.95, rate: 0.92 }, herve: { pitch: 0.6, rate: 0.9 }, maelys: { pitch: 1.25, rate: 1.05 },
  morvan: { pitch: 0.75, rate: 0.95 }, kerdraon: { pitch: 0.8, rate: 0.88 }, delorme: { pitch: 0.95, rate: 1.1 },
  tanguy: { name: 'Tanguy Riou', pitch: 1.15, rate: 1.15 }, ines: { name: 'Inès Varenne', pitch: 1.3, rate: 1 },
  procureure: { name: 'Solenn Le Goff', pitch: 1.1, rate: 1 }, cecile: { name: 'Cécile Bourhis', pitch: 1.2, rate: 0.95 },
  delestre: { name: 'Romain Delestre (Ennor TV)', pitch: 0.9, rate: 1.12 }, capitainerie: { name: 'Capitainerie', pitch: 0.85, rate: 1 },
  pierrick: { name: 'Pierrick Le Gall', pitch: 0.8, rate: 1 }, labo: { name: 'Labo de l’IML', pitch: 1, rate: 1.05 }, ropars: { name: 'Dr Anne Ropars', pitch: 1.15, rate: 1 }, avocat: { name: 'Me Yann Kerhervé', pitch: 0.75, rate: 1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

// ---------- Rôles ----------
export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Cheffe d’enquête', power: ['chef'], powerText: 'lancer et renégocier les perquisitions.',
      brief: 'Vous dirigez la brigade. Vous seule pouvez lancer une perquisition (5 minutes, pas une de plus) et négocier un retour avec l’avocat. Vous connaissez aussi le parc automobile de la criée, dont vous avez contrôlé les registres le mois dernier.',
      secret: 'Lors de votre contrôle du parc automobile de la criée, en décembre, vous avez lu sur le carnet de bord : **« Kangoo blanche n° 2 — confiée en permanence au peseur juré, E. Le Du, qui la ramène chez lui à Kerhuel chaque soir. »** La Kangoo n° 1 reste au garage de la criée, clé au tableau.' },
    { id: 'scientifique', icon: '●', name: 'Légiste', power: ['morgue'], powerText: 'entrer à l’IML de Kerval, faire les prélèvements sur le corps.',
      brief: 'Vous êtes l’enquêtrice légiste, seule autorisée à entrer à l’IML de Kerval et à y faire des prélèvements. Le Dr Ropars ne communique certaines mesures qu’à vous, de vive voix.',
      secret: 'Le Dr Ropars vous a appelée à 7 h : **« Température rectale relevée à 6 h 00 précises : 23,5 °C. Je ne l’écris nulle part avant l’autopsie. Faites le calcul avec la fiche. »**' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur de proximité', power: ['proximite'], powerText: 'recevoir les messages des gens du port, qui vous connaissent.',
      brief: 'Vous êtes né à Port-Ennor. Les gens du port vous parlent plus volontiers qu’aux autres, et vous écrivent directement. Erwan Le Du, le peseur juré, est votre ami d’enfance.',
      secret: 'L’été dernier, en vous ramenant d’un match, Erwan Le Du a ouvert la boîte à gants de la Kangoo n° 2 et vous a montré en riant **un double des clés des chambres froides** : « La clé que j’ai déclarée perdue en 2025. Je l’ai retrouvée. Je ne l’ai jamais rendue, ça peut toujours servir. »' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['ais'], powerText: 'consulter le terminal AIS de la capitainerie.',
      brief: 'Vous croisez les relevés : badges, téléphonie, AIS, registres. Ce matin, vous avez consulté l’acte de francisation des chalutiers du port.',
      secret: 'Sur l’acte de francisation du chalutier **Kerlaz** (patron : Hervé Quéré), vous avez relevé son identifiant AIS : **MMSI 227 018 640**. (Attention : un autre bateau du port a un numéro très proche, 227 018 460.)' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '15:30', minutes: 240, label: 'Départ du ferry', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant le départ du ferry de 19 h 30, avec des événements (le témoin du quai part en mer au bout de 50 minutes…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'Le ferry pour Cork part à 19 h 30. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  end: { short: 'Ferry parti', label: 'Ferry parti avant l’accusation', penalty: 15, text: 'Votre accusation est arrivée après le départ du ferry : il a fallu faire intercepter le Roscanvel en mer.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : un personnage que vous avez innocenté s’en souvient, et une enquête sans faute vous fait gagner du temps. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' },
    { ep: 2, title: 'Épisode 2 — La Servante' }
  ],
  bonus: [{ if: 'ep2:clean', min: 10 }]
};

export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Témoignage de Tanguy (appel, rencontre ou VHF) ----------
const TANGUY = [
  L('tanguy', 'Vendredi soir, j’étais de quart sur le pont de l’Ar Vran, à couple du quai, juste en face de la criée. Je fumais en regardant le match sur mon téléphone.'),
  L('tanguy', 'À 22 h 08 — la seconde mi-temps venait de reprendre — un type en **veste de quart orange** est passé vite, du côté du bar vers la **porte des mareyeurs de la criée**. Grand, costaud.'),
  L('tanguy', 'Vers 22 h 15, au bout de la jetée, sous le phare, un homme fumait, avec une **écharpe rouge**. Il téléphonait, je voyais l’écran allumé contre sa joue.'),
  L('tanguy', 'À 22 h 31, le type en orange est revenu vers le bar, presque en courant. Il avait enlevé sa veste, il la tenait roulée sous le bras.'),
  L('tanguy', 'Et à 23 h 02, une **Kangoo blanche avec le logo de la criée** s’est garée au portail des chambres froides, à l’arrière. Le conducteur portait un bonnet. Je suis descendu me coucher juste après.')
];

// ---------- Carte du port ----------
export const map = {
  title: 'Carte du port', w: 1000, h: 680, ill: 'df_carte',
  places: [
    { id: 'criee', name: 'Criée — halle et chambres froides', short: 'Criée', icon: '⚓', x: 470, y: 330, sub: 'Chambre froide n° 2, porte des mareyeurs', pieces: ['A01', 'A03', 'A05', 'A06', 'A07'],
      desc: 'La halle est vide, le carrelage encore humide. Au fond, les portes isothermes des chambres froides 1 et 2. Devant la 2, une palette de caisses vides. Le gardien a déplacé sa voiture ce matin ; le parking du personnel donne sur le portail des chambres froides.' },
    { id: 'bureau', name: 'Bureau de la directrice (1er étage)', short: 'Bureau', icon: '▣', x: 560, y: 262, act: 2, sub: 'Rouvert par l’identité judiciaire', pieces: ['B01', 'C05', 'C06'],
      desc: 'Le bureau d’Armelle Quéré domine la halle par une grande vitre. Le monte-charge s’ouvre sur le couloir, à trois mètres de la porte. L’identité judiciaire a levé les scellés pour vous.' },
    { id: 'quai', name: 'Quai des Chalutiers', short: 'Quai', icon: '≈', x: 380, y: 420, sub: 'L’Ar Vran, à couple', pieces: ['A04'],
      desc: 'Les chalutiers sont amarrés à couple. L’Ar Vran, coque bleue, chauffe ses moteurs : il appareille à 16 h 20 pour quatre jours de mer.',
      actions: [{ id: 'meet_tanguy', label: 'Monter à bord de l’Ar Vran et parler à Tanguy Riou', name: 'Tanguy Riou, sur le pont de l’Ar Vran', kind: 'meet', when: { notFlag: 'tanguy', smLt: 50 }, sets: ['tanguy'], feed: 'a recueilli le témoignage de Tanguy Riou sur le pont de l’Ar Vran',
        lines: [L('tanguy', 'Ah, vous êtes venus ! On largue dans pas longtemps, je fais vite.'), ...TANGUY, L('tanguy', 'Voilà. Je ne sais pas si ça sert. Bon courage.')] }] },
    { id: 'capitainerie', name: 'Capitainerie', short: 'Capitainerie', icon: '◎', x: 300, y: 330, sub: 'VHF, terminal AIS', pieces: ['B11'],
      desc: 'La radio VHF grésille sur le canal 16. Le terminal AIS affiche les navires du secteur par leur numéro MMSI.',
      actions: [
        { id: 'vhf_tanguy', label: 'Appeler l’Ar Vran à la VHF (canal 16)', name: 'VHF — Tanguy Riou, à bord de l’Ar Vran', kind: 'vhf', cost: 15, when: { notFlag: 'tanguy', smGte: 50 }, sets: ['tanguy', 'tanguy_vhf'], feed: 'a joint Tanguy Riou par VHF depuis la capitainerie (15 min de chrono)',
          lines: [L('capitainerie', 'Ar Vran, Ar Vran, ici capitainerie de Port-Ennor, canal 16, pour la brigade de recherches. Parlez.'), L('tanguy', '… Ici Ar Vran, Tanguy Riou… ça coupe… je répète ce que j’ai vu…'), ...TANGUY, L('tanguy', 'Ar Vran, terminé.')] },
        { id: 'ais_term', label: 'Consulter le terminal AIS (Analyste)', name: 'Terminal AIS de la capitainerie', kind: 'meet', power: 'ais', act: 2, when: { act: 2 }, once: false, feed: 'a consulté le terminal AIS',
          lines: [L('capitainerie', 'Le terminal ne connaît que les numéros MMSI. Historique du vendredi 15, 22 h 15 : 227 018 460 à quai ; 227 018 640 à 38 milles dans l’ouest ; 227 021 133 à 14 milles ; 227 006 640 à quai ; 227 019 864 à quai. Pour mettre un nom sur un numéro, il faut l’acte de francisation du bateau.')] }
      ] },
    { id: 'jetee', name: 'Jetée et phare', short: 'Jetée', icon: '✶', x: 150, y: 150, sub: 'Bout de la jetée nord', pieces: ['B09', 'C12'],
      desc: 'Le vent siffle dans les haubans. Au pied du phare, quelques mégots. Le relais téléphonique « Pointe du Phare » est fixé sur la tour : il ne couvre que la jetée.' },
    { id: 'terminal', name: 'Terminal ferry', short: 'Ferry', icon: '⛴', x: 250, y: 230, sub: 'Le Roscanvel, départ 19 h 30', pieces: ['C13'],
      desc: 'Le Roscanvel est à quai, porte arrière ouverte. Embarquement des passagers à pied jusqu’à 19 h 10. Prochaine traversée : avril.' },
    { id: 'bar', name: 'Bar des Marées', short: 'Bar', icon: '♣', x: 640, y: 400, sub: 'Belote et grand écran', pieces: ['B07', 'C10'],
      desc: 'Grand écran au-dessus du comptoir, table de belote près de la porte du quai. Pierrick Le Gall essuie des verres.',
      actions: [{ id: 'pierrick', label: 'Parler à Pierrick Le Gall, le patron', name: 'Pierrick Le Gall', kind: 'meet', act: 2, when: { act: 2 }, feed: 'a parlé au patron du Bar des Marées',
        lines: [L('pierrick', 'Loïc ? Il a payé une tournée juste avant la reprise du match, il est sorti par la porte du quai quand toute la salle gueulait. Il est revenu à la demie, en sueur, sa veste roulée sous le bras, et il a payé une autre tournée. Après, il n’a plus bougé jusqu’à la fermeture.')] }] },
    { id: 'ecume', name: 'Restaurant L’Écume', short: 'L’Écume', icon: '♨', x: 720, y: 450, sub: 'Table 4', pieces: ['A16'],
      desc: 'Nappes blanches, vue sur le quai. La serveuse se souvient de la table 4 : « Elle a fini seule son dessert. »' },
    { id: 'entrepot', name: 'Entrepôt Marée Bourhis', short: 'Entrepôt', icon: '▤', x: 650, y: 190, act: 2, sub: 'Perquisition minutée', lock: { flag: 'z:pesee', text: 'Il faut un mandat : résolvez l’énigme « La pesée » (acte II).' }, pieces: [],
      desc: 'Un hangar de tôle bleue, quatre camions frigorifiques. Le bureau vitré du patron est au fond. L’avocat de Loïc Bourhis est là, montre en main.' },
    { id: 'box14', name: 'Box 14 du chantier naval', short: 'Box 14', icon: '⌂', x: 330, y: 560, act: 2, sub: 'Loué par Marée Bourhis', lock: { item: 'cle14', text: 'Le box est fermé à clé. La clé est peut-être chez Marée Bourhis.' }, pieces: [],
      desc: 'Un box de tôle au fond du chantier naval, loué au nom de Marée Bourhis. Odeur de gasoil et de filets.' },
    { id: 'hotel', name: 'Hôtel de l’Amirauté', short: 'Amirauté', icon: '⌘', x: 840, y: 300, sub: 'Chambre 12 : M.-A. Delorme', pieces: ['B10'],
      desc: 'Le veilleur de nuit tient sa main courante à la réception.' },
    { id: 'mairie', name: 'Mairie', short: 'Mairie', icon: '⚑', x: 880, y: 150, sub: 'Salle du conseil', pieces: ['B04', 'B05'],
      desc: 'Le procès-verbal de la séance de vendredi est affiché. Ennor TV a filmé les débats.' },
    { id: 'station', name: 'Station-service du port', short: 'Station', icon: '⛽', x: 930, y: 590, sub: 'Automate 24/24', pieces: ['B06'],
      desc: 'Un automate et une caméra en panne depuis Noël. Route de Kerval.' },
    { id: 'iml', name: 'IML de Kerval', short: 'IML', icon: '✚', x: 120, y: 600, sub: 'Réservé à la Légiste', lock: { role: 'morgue', text: 'Accès réservé à la Légiste.' }, pieces: ['A02', 'A13', 'A14', 'B01'],
      desc: 'Institut médico-légal de Kerval, à 15 minutes. Le corps d’Armelle Quéré y est conservé. Le Dr Ropars vous ouvre la salle de prélèvement.' }
  ]
};

// ---------- Scènes à zoomer ----------
export const scenes = [
  { id: 'cf2', act: 1, place: 'criee', title: 'Chambre froide n° 2', ill: 'df_cf2', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'vis', x: 176, y: 598, r: 16, zoom: 3, label: 'Quatre vis sous la palette, dehors', text: 'Au ras du sol, sous la palette de caisses vides, **à l’extérieur** de la chambre : quatre vis inox à tête cruciforme, filetage intact. Ce sont celles de la poignée intérieure.', sets: ['vis_dehors'] },
      { id: 'platine', x: 262, y: 312, r: 22, zoom: 2, label: 'Platine vide sur la face intérieure de la porte', text: 'Sur la face intérieure de la porte, la platine de la poignée de sécurité est vide : quatre trous filetés, propres, sans métal arraché.' },
      { id: 'etagere', x: 700, y: 340, r: 24, zoom: 2, label: 'Angle de l’étagère inox', text: 'Angle arrondi, inox brossé, impeccable. Aucune trace de sang, aucun cheveu. La tempe de la victime ne l’a pas heurté.', sets: ['etagere_propre'] },
      { id: 'silhouette', x: 690, y: 490, r: 60, zoom: 1, label: 'Emplacement du corps', text: 'Le corps était assis, adossé à l’étagère, jambes allongées. Aucune trace de lutte, aucune trace de pas sur le givre du sol devant lui, sauf celles des secours.' },
      { id: 'thermo', x: 878, y: 128, r: 16, zoom: 2.5, label: 'Thermomètre mural : 2,0 °C', text: 'Thermomètre à aiguille : 2,0 °C. Stable, selon la centrale frigorifique.' },
      { id: 'givre', x: 470, y: 610, r: 30, zoom: 2, label: 'Traces sur le givre du seuil', text: 'Deux sillons parallèles sur le givre du seuil, de l’extérieur vers l’intérieur : un transpalette, ou un chariot, a franchi la porte.' }
    ] },
  { id: 'bureau', act: 2, place: 'bureau', title: 'Bureau de la directrice', ill: 'df_bureau', w: 1000, h: 640, maxZoom: 7,
    hot: [
      { id: 'pendule', x: 868, y: 560, r: 14, zoom: 4, label: 'La pendule tombée derrière le coffre', text: 'Coincée au sol entre le coffre-fort et le mur : la pendule murale du bureau, vitre fêlée. **Ses aiguilles sont arrêtées à 22 h 14.** Le clou au-dessus du coffre est vide.', sets: ['pendule'] },
      { id: 'coin', x: 744, y: 342, r: 13, zoom: 3, label: 'Angle du coffre-fort, écaillé', text: 'Coffre-fort gris anthracite, angle supérieur droit à 92 cm du sol : peinture écaillée, une trace brunâtre à peine visible, comme essuyée. Prélevée sous scellé « trace ».', item: 'trace' },
      { id: 'verre', x: 418, y: 342, r: 15, zoom: 2, label: 'Verre de cidre renversé', text: 'Un verre à cidre renversé sur le bord du bureau, une auréole sèche sur le sous-main. Placé sous scellé « verre » pour recherche d’ADN.', item: 'verre' },
      { id: 'eau', x: 484, y: 317, r: 12, zoom: 2, label: 'Verre d’eau', text: 'Un verre d’eau debout, trace de rouge à lèvres : celui de la directrice.' },
      { id: 'chemise', x: 567, y: 351, r: 16, zoom: 2.5, label: 'Chemise « Pesées 2026 », vide', text: 'Une chemise cartonnée rouge, étiquetée à la main « PESÉES 2026 — AFF. MARITIMES — LUNDI ». **Elle est vide.**', sets: ['chemise_vide'] },
      { id: 'agenda', x: 301, y: 349, r: 14, zoom: 3, label: 'L’agenda de bureau', text: 'Agenda ouvert au vendredi 15 : « 20 h 15 L’Écume (L. B.) ». Et plus bas, au stylo rouge : **« 22 h — L. B. ici — dernière chance »**.', sets: ['rdv_lb'] },
      { id: 'clou', x: 840, y: 175, r: 26, zoom: 2, label: 'Le clou vide au-dessus du coffre', text: 'Un clou au mur, au-dessus du coffre, et une marque ronde plus claire sur la peinture : une pendule était accrochée là.' }
    ] },
  { id: 'entrepot', act: 2, place: 'entrepot', title: 'Perquisition — bureau de l’entrepôt Marée Bourhis', ill: 'df_entrepot', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'L’avocat de Loïc Bourhis ne vous accorde que le temps légal.', closed: 'L’avocat a refermé la porte du bureau. Ce qui n’a pas été relevé n’est plus accessible.',
    hot: [
      { id: 'resa', x: 294, y: 288, r: 18, zoom: 2, label: 'Une réservation imprimée', text: 'Dans le bac de l’imprimante : « Ennor Ferries — Port-Ennor → Cork — samedi 16/01, 19 h 30 — aller simple — cabine 214 — réservé le 16/01 à 09:12 ».', item: 'resa' },
      { id: 'gobelet', x: 384, y: 336, r: 14, zoom: 2, label: 'Un gobelet marqué « LOÏC »', text: 'Sur le bureau du patron, un gobelet de chantier en plastique, prénom écrit au feutre : « LOÏC ». Placé sous scellé « gobelet ».', item: 'gobelet' },
      { id: 'carnet', x: 469, y: 361, r: 12, zoom: 3, label: 'Un petit carnet noir', text: 'Dans le tiroir entrouvert, un carnet à spirale. Une page de colonnes : dates, montants, et en tête **« Le D. — 12 % »**. Derniers versements : 1 800 € par mois.', item: 'carnet' },
      { id: 'cle14', x: 760, y: 228, r: 11, zoom: 3, label: 'Une clé étiquetée « Box 14 »', text: 'Au tableau des clés des camions, une clé seule, étiquette jaune : « BOX 14 — chantier ».', item: 'cle14' },
      { id: 'veste', x: 884, y: 350, r: 40, zoom: 1.5, label: 'Une veste de quart orange', text: 'Une veste de quart orange « Ennor-Pro », taille XL, neuve, au portemanteau. L’étiquette « L. B. » est cousue au col.', item: 'veste' }
    ] },
  { id: 'box14', act: 2, place: 'box14', title: 'Box 14 du chantier naval', ill: 'df_box', w: 1000, h: 640, maxZoom: 5,
    hot: [
      { id: 'dossier', x: 525, y: 298, r: 20, zoom: 2, label: 'Le dossier « Pesées 2026 »', text: 'Sous une bâche, sur l’étagère : les feuillets du dossier « Pesées 2026 » d’Armelle Quéré — la comparaison des pesées et sa lettre aux Affaires maritimes, datée du lundi 18 janvier. Une page porte une tache de cidre.', item: 'dossier' },
      { id: 'cendres', x: 740, y: 500, r: 50, zoom: 2, label: 'Un bidon et des chiffons', text: 'Un bidon de solvant et des chiffons. Rien d’orange ici : la veste portée vendredi a été brûlée ailleurs.' }
    ] }
];

// ---------- Scellés et labo ----------
export const items = [
  { id: 'fibres', act: 1, name: 'Fibres orange (scellé n° 1)', desc: 'Fibres prélevées sur les épaules et le dos du gilet de la victime, conservées à l’IML.', sample: 'iml', where: 'Scellé n° 1, conservé à l’IML (prélèvement par la Légiste)' },
  { id: 'eclats', act: 2, name: 'Éclats de peinture de la plaie', desc: 'Fragments gris foncé extraits de la plaie temporale pendant l’autopsie.', sample: 'iml', where: 'Prélevés pendant l’autopsie (IML)' },
  { id: 'trace', act: 2, name: 'Trace de l’angle du coffre', desc: 'Écouvillon passé sur l’angle écaillé du coffre-fort du bureau.' },
  { id: 'verre', act: 2, name: 'Verre de cidre du bureau', desc: 'Verre renversé sur le bureau de la directrice.' },
  { id: 'resa', act: 2, name: 'Réservation de ferry', desc: 'Aller simple Port-Ennor → Cork, samedi 19 h 30, cabine 214, réservé samedi à 9 h 12.' },
  { id: 'gobelet', act: 2, name: 'Gobelet « LOÏC »', desc: 'Gobelet en plastique du bureau personnel de Loïc Bourhis.' },
  { id: 'carnet', act: 2, name: 'Carnet « Le D. — 12 % »', desc: 'Carnet noir à spirale : versements mensuels de 1 800 € à « Le D. », en tête « 12 % ».' },
  { id: 'cle14', act: 2, name: 'Clé du box 14', desc: 'Clé étiquetée « BOX 14 — chantier ». Elle ouvre le box 14 du chantier naval (carte du port).' },
  { id: 'veste', act: 2, name: 'Veste de quart de rechange', desc: 'Veste orange « Ennor-Pro » neuve, taille XL, étiquetée « L. B. ».' },
  { id: 'dossier', act: 2, name: 'Dossier « Pesées 2026 »', desc: 'Le dossier disparu du bureau : comparaison des pesées (lots M-07 à −12 %) et lettre d’Armelle Quéré aux Affaires maritimes, datée du lundi 18 janvier. Tache de cidre sur une page.' }
];

export const lab = [
  { item: 'fibres', act: 1, delay: 5, title: 'Fibres orange', sets: ['fibres'], result: 'Polyamide orange haute visibilité à enduit fluorescent : tissu de **veste de quart « Ennor-Pro »**. Ce modèle est porté par les salariés de Marée Bourhis et de trois armements du port.' },
  { item: 'eclats', act: 2, delay: 7, title: 'Éclats de la plaie', sets: ['eclats'], result: '**Peinture époxy gris anthracite (RAL 7016) sur acier.** Ce revêtement recouvre les coffres-forts et les armoires fortes ; il n’est jamais utilisé sur l’inox des chambres froides.' },
  { item: 'trace', act: 2, delay: 6, title: 'Trace du coffre', sets: ['sang_coffre'], result: '**Sang humain, profil ADN de la victime.** Écailles de peinture époxy RAL 7016 identiques aux éclats extraits de la plaie.' },
  { item: 'verre', act: 2, delay: 8, title: 'Verre de cidre', sets: ['adn_verre'], result: 'Résidus de cidre. ADN masculin sur le bord : **profil P-7**, inconnu au fichier national des empreintes génétiques.' },
  { item: 'gobelet', act: 2, delay: 9, title: 'Gobelet « LOÏC »', sets: ['adn_gobelet'], result: 'ADN masculin : **profil P-7 : identique au verre** retrouvé dans le bureau de la directrice.' },
  { item: 'veste', act: 2, delay: 5, title: 'Veste de rechange', sets: ['veste'], result: 'Même polyamide « Ennor-Pro » que les fibres du gilet de la victime. Aucune trace de sang : veste neuve, jamais portée.' }
];

// ---------- Téléphone : contacts joignables au clavier ----------
export const contacts = [
  { id: 'tanguy', num: '06 39 98 61 14', name: 'Tanguy Riou',
    scripts: [
      { when: { flag: 'tanguy' }, lines: [L('tanguy', 'Je vous ai tout dit, je vous jure. La veste orange, l’écharpe rouge, la Kangoo de la criée. Bon courage.')] },
      { when: { smLt: 50 }, sets: ['tanguy'], lines: [L('tanguy', 'Allô ? Ah, c’est vous. Je fais vite, on largue dans pas longtemps.'), ...TANGUY, L('tanguy', 'C’est tout. Bon courage.')] },
      { lines: [L('sys', 'Messagerie : « C’est Tanguy, je suis en mer, pas de réseau. Laissez un message. » L’Ar Vran a appareillé : seule la VHF de la capitainerie peut le joindre.')] }
    ] },
  { id: 'procureure', num: '02 61 91 30 00', name: 'Solenn Le Goff, procureure',
    scripts: [
      { when: { act: 3 }, lines: [L('procureure', 'Vous avez les réquisitions et le monte-charge. Faites craquer ceux qui se couvrent, puis venez me voir avec une accusation complète. Le ferry n’attendra pas.')] },
      { when: { act: 2 }, lines: [L('procureure', 'L’autopsie me donne raison. Trouvez où elle est morte et pourquoi. Si la fraude au pesage tient, je vous signe un mandat pour l’entrepôt Bourhis.')] },
      { lines: [L('procureure', 'Datez la mort. Si elle est morte avant l’ouverture de la chambre froide, ce n’est pas un accident. La Légiste a une mesure que personne d’autre n’a.')] }
    ] },
  { id: 'labo', num: '02 61 91 40 20', name: 'Labo de l’IML',
    scripts: [{ lines: [L('labo', 'Labo de l’IML, bonjour. Envoyez-nous vos scellés depuis l’écran « Scellés et labo » : nous rappelons dès que le résultat tombe, en cinq à dix minutes selon l’analyse. Les prélèvements sur le corps, c’est la Légiste, à l’IML.')] }] },
  { id: 'capitainerie', num: '02 61 91 12 16', name: 'Capitainerie',
    scripts: [{ lines: [L('capitainerie', 'Capitainerie de Port-Ennor. Pour les bateaux en mer, c’est la VHF, ici, au bureau : passez. Pour l’AIS aussi.')] }] },
  { id: 'ines', num: '06 39 98 74 20', name: 'Inès Varenne',
    scripts: [{ lines: [L('ines', 'Je vous ai tout dit dans mon message : la table voisine à L’Écume, « Lundi, j’envoie tout aux Affaires maritimes », l’homme en veste orange parti à 20 h 50 en renversant sa chaise. Je joue ce soir à 20 h 30, venez si vous voulez.')] }] },
  { id: 'bourhis', num: '06 39 98 52 31', name: 'Loïc Bourhis',
    scripts: [{ lines: [L('sys', 'Messagerie : « Marée Bourhis, Loïc Bourhis. Je suis en déplacement. Laissez un message. »')] }] },
  { id: 'ledu', num: '06 39 98 33 08', name: 'Erwan Le Du',
    scripts: [
      { when: { act: 3 }, lines: [L('ledu', 'Je ne peux plus te parler. Pas au téléphone. Je suis désolé, vieux.')] },
      { lines: [L('ledu', 'Ah, c’est toi. Tu sais que je ne peux pas te parler de l’enquête. … La poignée, je te dis, elle forçait. Laisse tomber.')] }
    ] },
  { id: 'armelle', num: '06 39 98 10 52', name: 'Armelle Quéré', scripts: [{ lines: [L('sys', 'Le téléphone d’Armelle Quéré est sous scellé. Il ne répond plus.')] }] },
  { id: 'cecile', num: '06 39 98 52 77', name: 'Cécile Bourhis', act: 3,
    scripts: [{ lines: [L('cecile', 'Il est parti au terminal avec sa valise. Il m’a dit de ne pas l’attendre. Faites ce que vous avez à faire.')] }] },
  { id: 'morvan', num: '06 39 98 41 63', name: 'Gaël Morvan', act: 2,
    scripts: [{ lines: [L('morvan', 'Je vous ai dit ce que je savais. Elle avait une preuve, elle avait un rendez-vous. Je n’ai pas voulu en savoir plus, et je le regrette.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
export const msgs = [
  { id: 'au_call', act: 2, trig: { after: 2 }, to: 'scientifique', kind: 'video', autopsy: 'au_quere', from: 'ropars', fromName: 'Dr Anne Ropars (appel vidéo)', num: '02 61 91 40 20',
    lines: [L('ropars', 'Docteur Ropars, IML. Je peux vous montrer le corps en vidéo et répondre à vos questions.')] },
  { id: 'tanguy_sms', act: 1, trig: { after: 2 }, to: 'interrogatoire', kind: 'sms', from: 'tanguy', fromName: 'Tanguy Riou', num: '06 39 98 61 14',
    text: 'Bonjour, c’est Tanguy Riou, matelot sur l’Ar Vran. Nadine Le Du m’a donné votre numéro, elle dit que vous êtes d’ici. Vendredi soir j’étais de quart sur le pont, j’ai vu des choses sur le quai. **On appareille à 16 h 20**, après plus de réseau. Appelez-moi vite au **06 39 98 61 14**, ou passez au quai.' },
  { id: 'proc_call', act: 1, trig: { after: 4 }, kind: 'call', from: 'procureure', fromName: 'Solenn Le Goff, procureure', num: '02 61 91 30 00',
    variants: [
      { if: 'ep1:solved', lines: [L('procureure', 'Ici Solenn Le Goff. On m’a dit que c’est votre équipe qui a démêlé l’affaire des thermes de Vaulnay. Tant mieux : j’ai besoin des meilleurs.'), L('procureure', 'Le médecin de garde parle d’accident. Je n’y crois pas : Armelle Quéré devait m’envoyer un dossier lundi, il a disparu. Vous avez jusqu’à 19 h 30, l’heure du dernier ferry pour Cork. Le labo : 02 61 91 40 20. La capitainerie : 02 61 91 12 16. Moi : 02 61 91 30 00.')] },
      { lines: [L('procureure', 'Ici Solenn Le Goff, procureure de Kerval. Le médecin de garde parle d’accident. Je n’y crois pas : Armelle Quéré devait m’envoyer un dossier lundi, il a disparu.'), L('procureure', 'Vous avez jusqu’à 19 h 30, l’heure du dernier ferry pour Cork. Le labo : 02 61 91 40 20. La capitainerie : 02 61 91 12 16. Moi : 02 61 91 30 00.')] }
    ] },
  { id: 'ines_voice', act: 1, trig: { after: 9 }, kind: 'voice', from: 'ines', fromName: 'Inès Varenne', num: '06 39 98 74 20',
    variants: [
      { if: 'ep2:solved', lines: [L('ines', 'Bonjour, c’est Inès Varenne. À Valmaure, vous avez trouvé qui avait tué Bertrand Lescure, et vous m’avez rendu justice. Je vous dois bien ça.'), L('ines', 'Je joue cette semaine à Port-Ennor. Vendredi soir, je dînais à L’Écume, à la table voisine de la directrice de la criée. Vers 20 h 40, elle a dit à l’homme en face d’elle : « Lundi, j’envoie tout aux Affaires maritimes. » Il est parti à 20 h 50 en renversant sa chaise. **Veste de quart orange.** Rappelez-moi si besoin : 06 39 98 74 20.')] },
      { lines: [L('ines', 'Bonjour. Je m’appelle Inès Varenne, je suis comédienne, je joue cette semaine à Port-Ennor. On m’a donné votre numéro à la gendarmerie.'), L('ines', 'Vendredi soir, je dînais à L’Écume, à la table voisine de la directrice de la criée. Vers 20 h 40, elle a dit à l’homme en face d’elle : « Lundi, j’envoie tout aux Affaires maritimes. » Il est parti à 20 h 50 en renversant sa chaise. **Veste de quart orange.** Mon numéro : 06 39 98 74 20.')] }
    ] },
  { id: 'tanguy_gone', act: 1, trig: { sm: 50 }, when: { chrono: true, notFlag: 'tanguy' }, kind: 'sms', from: 'capitainerie', fromName: 'Capitainerie de Port-Ennor', num: '02 61 91 12 16',
    text: '16 h 20 : l’Ar Vran vient d’appareiller pour quatre jours de mer. Le matelot Tanguy Riou n’est plus joignable que par **VHF, depuis la capitainerie** (canal 16).' },
  { id: 'labo_info', act: 1, trig: { after: 15 }, when: { notItem: 'fibres' }, to: 'scientifique', kind: 'sms', from: 'ropars', fromName: 'Dr Anne Ropars', num: '02 61 91 40 20',
    text: 'Les fibres orange du gilet (scellé n° 1) sont à l’IML. Passez les prélever (carte → IML) et envoyez-les au labo : comptez 5 minutes.' },
  { id: 'morvan_msg', act: 2, trig: { after: 3 }, kind: 'voice', from: 'morvan', fromName: 'Messagerie d’Armelle Quéré — Gaël Morvan', num: '06 39 98 41 63',
    lines: [L('sys', 'Message vocal retrouvé sur la messagerie de la victime (samedi, 8 h 10), transmis par l’identité judiciaire :'), L('morvan', 'Armelle, c’est Gaël. La motion est passée, dix-sept contre six. Pour ton histoire de jeudi, ta « preuve »… fais attention à toi avec ton rendez-vous de la dernière chance. Rappelle-moi.')] },
  { id: 'cecile_call', act: 3, trig: { after: 5 }, kind: 'call', from: 'cecile', fromName: 'Cécile Bourhis', num: '06 39 98 52 77',
    lines: [L('cecile', 'Allô… C’est Cécile Bourhis. Loïc vient de partir pour le terminal avec sa valise. Il m’a dit de ne pas l’attendre, qu’il appellerait d’Irlande.'), L('cecile', 'Je ne sais pas ce qu’il a fait. Mais ce matin, il a brûlé sa veste. Et il pleurait.')] },
  { id: 'terminal_seen', act: 1, trig: { sm: 180 }, when: { chrono: true }, kind: 'sms', from: 'capitainerie', fromName: 'Capitainerie de Port-Ennor', num: '02 61 91 12 16',
    text: '18 h 30 : Loïc Bourhis vient d’être vu au terminal ferry, une valise à la main. Il attend dans le hall.' },
  { id: 'boarding', act: 1, trig: { sm: 210 }, when: { chrono: true }, kind: 'sms', from: 'ferries', fromName: 'Ennor Ferries', num: '02 61 91 77 00',
    text: 'Roscanvel, traversée Port-Ennor → Cork de 19 h 30 : l’embarquement des passagers à pied ferme à 19 h 10.' },
  { id: 'ferry_gone', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', from: 'capitainerie', fromName: 'Capitainerie de Port-Ennor', num: '02 61 91 12 16',
    text: '19 h 30 : le Roscanvel a appareillé pour Cork. Portez quand même votre accusation : la procureure peut faire intercepter le navire en mer (pénalité de 15 points).' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'ENNOR TV', anchor: 'Romain Delestre', title: 'Édition spéciale : mort à la criée', ill: 'df_tv', params: { head: 'MORT À LA CRIÉE', sub: 'Port-Ennor sous le choc' },
    ticker: ['Port-Ennor : la directrice de la criée retrouvée morte', 'Le conseil municipal adopte la motion contre la marina', 'Ferry pour Cork : dernière traversée de la saison ce soir'],
    lines: [L('delestre', 'Bonsoir. Édition spéciale ce soir sur Ennor TV : Port-Ennor est sous le choc après la mort d’Armelle Quéré, directrice de la criée.'), L('delestre', 'Un : elle a été retrouvée à 5 h 40 par un porteur, dans la chambre froide numéro 2. Deux : selon nos informations médicales, elle serait morte vers 3 heures du matin.'), L('delestre', 'Trois : l’alarme de la chambre froide a envoyé un SMS à son téléphone à 23 h 09. Quatre : le gardien de nuit, que nous avons pu joindre, affirme avoir fait toutes ses rondes, à 22 heures et à minuit compris.'), L('delestre', 'Cinq : la directrice adjointe avait quitté la criée dès 20 heures. Six : la victime avait dîné la veille au restaurant L’Écume avec le mareyeur Loïc Bourhis. Ennor TV reste mobilisée.')],
    claims: [
      { t: 'Armelle Quéré a été retrouvée à 5 h 40 par un porteur, dans la chambre froide n° 2.', false: false, why: 'Vrai (A01, A09).' },
      { t: 'Elle serait morte vers 3 h du matin.', false: true, why: 'Faux : la température du corps donne 22 h 15 (A14 et la mesure de la Légiste) ; le médecin de garde s’est fié à une rigidité faussée par le froid (A02, A13).' },
      { t: 'L’alarme de la chambre froide a envoyé un SMS au téléphone de la directrice à 23 h 09.', false: false, why: 'Vrai (A05, A01).' },
      { t: 'Le gardien de nuit a fait toutes ses rondes, à 22 h et à minuit compris.', false: true, why: 'Faux : le passe ne sort qu’à 1 h 58 et à 3 h 57 (A07), et le gardien sort à 22 h 05 (A06).' },
      { t: 'La directrice adjointe avait quitté la criée dès 20 h.', false: true, why: 'Faux : son badge entre à 21 h 05 et au bureau à 21 h 06 (A06).' },
      { t: 'La victime avait dîné à L’Écume avec le mareyeur Loïc Bourhis.', false: false, why: 'Vrai (A16, A11).' }
    ] },
  { act: 3, channel: 'ENNOR TV', anchor: 'Romain Delestre', title: 'Édition spéciale : l’enquête s’accélère', ill: 'df_tv', params: { head: 'L’ENQUÊTE S’ACCÉLÈRE', sub: 'Fraude, alibis, ferry' },
    ticker: ['Criée : la thèse de l’accident abandonnée', 'Dernier ferry pour Cork à 19 h 30', 'Météo : coup de vent de nord-ouest cette nuit'],
    lines: [L('delestre', 'Bonsoir. L’enquête sur la mort d’Armelle Quéré s’accélère. Un : l’autopsie le confirme, sa tempe a heurté un angle droit métallique.'), L('delestre', 'Deux : le chalutier Kerlaz, de son ex-mari, était à quai cette nuit-là, selon des marins. Trois : on évoque une fraude au pesage de 12 % sur les lots d’un mareyeur.'), L('delestre', 'Quatre : Gaël Morvan aurait quitté le conseil municipal avant 22 heures. Cinq : selon ses partenaires de jeu, Loïc Bourhis n’a pas quitté sa table de belote de la soirée. Six : le conseil municipal a adopté à 22 h 31 la motion contre la marina.')],
    claims: [
      { t: 'L’autopsie confirme que la tempe a heurté un angle droit métallique.', false: false, why: 'Vrai (B01).' },
      { t: 'Le chalutier Kerlaz de l’ex-mari était à quai cette nuit-là.', false: true, why: 'Faux : le MMSI 227 018 640 (information de l’Analyste) est à 38 milles au large à 22 h 15 (B11). Le numéro à quai, 227 018 460, est un autre bateau.' },
      { t: 'On évoque une fraude au pesage de 12 % sur les lots d’un mareyeur.', false: false, why: 'Vrai (B02, B03).' },
      { t: 'Gaël Morvan aurait quitté le conseil municipal avant 22 h.', false: true, why: 'Faux : il parle à 22 h 12 et vote à 22 h 31 (B05).' },
      { t: 'Selon ses partenaires de jeu, Loïc Bourhis n’a pas quitté sa table de belote.', false: true, why: 'Faux : ses partenaires disent le contraire, il part à la reprise du match, 22 h 03 (B07, B08).' },
      { t: 'Le conseil municipal a adopté à 22 h 31 la motion contre la marina.', false: false, why: 'Vrai (B05).' }
    ] }
];

// ---------- Frise de la soirée ----------
const FP = [['bureau', 'Bureau de la directrice (criée, 1er)'], ['criee', 'Criée (rez-de-chaussée, chambres froides, parking)'], ['bar', 'Bar des Marées'], ['ecume', 'L’Écume'], ['jetee', 'Jetée et phare'], ['hotel', 'Hôtel de l’Amirauté'], ['mairie', 'Mairie (conseil)'], ['station', 'Station du port'], ['cinema', 'Cinéphare (Kerval)'], ['kerhuel', 'Kerhuel'], ['domicile', 'Chez soi'], ['mer', 'En mer']];
const HUB = { bureau: 1, criee: 0, bar: 3, ecume: 4, jetee: 8, hotel: 7, mairie: 4, station: 6, cinema: 12, kerhuel: 18, mer: 120 };
const DIRECT = { 'bar|jetee': 6, 'bar|ecume': 1 };
const travel = {};
for (const [a] of FP) { travel[a] = {}; for (const [b] of FP) { if (a === 'domicile' || b === 'domicile') continue; travel[a][b] = a === b ? 0 : (DIRECT[a + '|' + b] ?? DIRECT[b + '|' + a] ?? (HUB[a] + HUB[b])); } }
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const S = ['21:30', '22:00', '22:15', '22:35', '23:10'];
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
export const frise = {
  act: 2, slots: S, goal: ['armelle', 'bourhis', 'ledu'],
  intro: 'Vendredi 15 janvier, de 21 h 30 à 23 h 10 : où était chacun ?',
  people: [['armelle', 'Armelle Quéré (la victime)'], ['bourhis', 'Loïc Bourhis'], ['ledu', 'Erwan Le Du'], ['herve', 'Hervé Quéré'], ['maelys', 'Maëlys Cariou'], ['morvan', 'Gaël Morvan'], ['kerdraon', 'Patrice Kerdraon'], ['delorme', 'Marc-Antoine Delorme']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel,
  cells: {
    armelle: row(['bureau', 'bureau', 'bureau', 'bureau', 'criee'], {
      '21:30': [pr('bureau', 1, 'son badge entre au bureau à 21 h 27 (A06).')],
      '22:00': [pr('bureau', 1, 'son badge n’enregistre plus aucune sortie après 21 h 27 (A06).')],
      '22:15': [pr('bureau', 2, 'elle meurt dans son bureau, contre l’angle du coffre (pendule à 22 h 14, sang sur le coffre, B01).', ['pendule', 'sang_coffre', 'z:angle'])],
      '22:35': [pr('bureau', 3, 'le corps ne descend par le monte-charge qu’à 23 h 05 (C06).')],
      '23:10': [pr('criee', 1, 'le corps est dans la chambre froide 2, fermée à 23 h 10 (A05).')]
    }),
    bourhis: row(['bar', 'bar', 'bureau', 'bar', 'bar'], {
      '21:30': [pr('bar', 2, 'il joue à la belote depuis 21 h 15 (B07).')],
      '22:00': [pr('bar', 3, 'il paie une tournée à 22 h 01 (C07, C10).')],
      '22:15': [pr('bureau', 3, 'parti de la table à 22 h 03, il appelle Le Du à 22 h 21 sous le relais Centre (C01) ; son ADN est sur le verre du bureau.', ['z:relais', 'z:appel', 'adn_gobelet', 'bourhis_aveu'])],
      '22:35': [pr('bar', 3, 'il paie une tournée à 22 h 34 (C07, C10).')],
      '23:10': [pr('bar', 2, 'revenu, il ne bouge plus jusqu’à la fermeture (B07).')]
    }, { '21:30': cl('bar', 'A11'), '22:00': cl('bar', 'A11'), '22:15': cl('bar', 'A11'), '22:35': cl('bar', 'A11'), '23:10': cl('bar', 'A11') }),
    ledu: row(['kerhuel', 'kerhuel', 'kerhuel', 'kerhuel', 'criee'], {
      '21:30': [pr('kerhuel', 3, 'son téléphone borne à Kerhuel à 21 h 40 (C01) ; il regarde le match avec sa femme (C02).')],
      '22:00': [pr('kerhuel', 3, 'il regarde le match chez lui jusqu’au deuxième but (C02).')],
      '22:15': [pr('kerhuel', 3, 'il reçoit l’appel de 22 h 21 au relais Kerhuel (C01).')],
      '22:35': [pr('kerhuel', 3, 'il ne part qu’au deuxième but de Nantes, 22 h 40 (C02, B08).')],
      '23:10': [pr('criee', 2, 'c’est lui qui ouvre la chambre froide 2 à 23 h 06 (énigme « Qui a ouvert la chambre froide ? »).', ['z:porte']), pr('criee', 3, 'son téléphone borne au relais Centre de 22 h 58 à 23 h 24 (C01).')]
    }, { '21:30': cl('kerhuel', 'A12'), '22:00': cl('kerhuel', 'A12'), '22:15': cl('kerhuel', 'A12'), '22:35': cl('kerhuel', 'A12'), '23:10': cl('kerhuel', 'A12') }),
    herve: row(['mer', 'mer', 'mer', 'mer', 'mer'], Object.fromEntries(S.map((s) => [s, [pr('mer', 2, 'le Kerlaz (MMSI de l’Analyste) est à plus de 30 milles au large (B11).')]])), Object.fromEntries(S.map((s) => [s, cl('mer', 'son audition')]))),
    maelys: row(['cinema', 'cinema', 'cinema', 'cinema', 'cinema'], Object.fromEntries(S.map((s) => [s, [pr('cinema', 3, 'billet vendu à 21 h 28, séance jusqu’à 23 h 40 avec Laure Gourvès (C08).')]])), { '21:30': cl('domicile', 'A10') }),
    morvan: row(['mairie', 'mairie', 'mairie', 'mairie', 'domicile'], Object.fromEntries(S.slice(0, 4).map((s) => [s, [pr('mairie', 2, 'séance filmée de 20 h 30 à 22 h 45 ; il parle à 22 h 12 et vote à 22 h 31 (B05).')]])), Object.fromEntries(S.slice(0, 4).map((s) => [s, cl('mairie', 'B04', 2)]))),
    kerdraon: row(['domicile', 'criee', 'station', 'criee', 'criee'], {
      '22:00': [pr('criee', 1, 'il badge à 21 h 58 (A06).')],
      '22:15': [pr('station', 2, 'il paie à la station du port à 22 h 11 (B06).')],
      '22:35': [pr('criee', 1, 'il rentre par le portail véhicules à 22 h 24 (A06).')],
      '23:10': [pr('criee', 3, 'il dort dans sa voiture sur le parking du personnel (C11).')]
    }, { '22:00': cl('criee', 'A08'), '22:15': cl('criee', 'A08'), '22:35': cl('criee', 'A08'), '23:10': cl('criee', 'A08') }),
    delorme: row(['hotel', 'hotel', 'jetee', 'jetee', 'hotel'], {
      '21:30': [pr('hotel', 2, 'au bar de l’hôtel à 21 h 40 (B10).')],
      '22:00': [pr('hotel', 2, 'il ne sort de l’hôtel qu’à 22 h 05 (B10).')],
      '22:15': [pr('jetee', 1, 'Tanguy Riou le voit fumer au bout de la jetée à 22 h 15.', ['tanguy']), pr('jetee', 3, 'il téléphone sous le relais Pointe du Phare de 22 h 09 à 22 h 47 (C12).')],
      '22:35': [pr('jetee', 3, 'il téléphone sous le relais Pointe du Phare jusqu’à 22 h 47 (C12).')],
      '23:10': [pr('hotel', 2, 'il rentre à l’hôtel à 23 h 01 (B10).')]
    }, { '22:15': cl('jetee', 'B09', 2), '22:35': cl('jetee', 'B09', 2), '23:10': cl('hotel', 'B09', 2) })
  }
};

// ---------- Confrontations ----------
export const confront = [
  { id: 'gardien', act: 2, a: 'kerdraon', b: 'ledu', title: 'Kerdraon face à Le Du : la nuit du gardien',
    intro: 'Le gardien de nuit et le peseur juré, face à face dans la loge, à côté de l’armoire à clés. Chacun connaît les habitudes de l’autre. Ils se contredisent : à vous de choisir où appuyer.',
    outro: 'Kerdraon signe une nouvelle déposition : vers 23 h, une Kangoo blanche de la criée au portail des chambres froides. Erwan Le Du ne dit plus rien.',
    rounds: [
      { a: 'J’ai fait mes rondes. 22 h, minuit, 2 h, 4 h. Comme toujours.', b: 'Moi, j’étais chez moi devant le match. Patrice fait ses rondes, tout le monde le sait.',
        opts: [
          { t: 'Monsieur Kerdraon, le passe général n’est sorti de l’armoire qu’à 1 h 58 (A07).', ok: true, sets: ['kerdraon_rondes'], reply: [L('kerdraon', 'Bon. D’accord. Je n’ai pas fait les rondes de 22 h et de minuit. Je suis allé faire le plein, et après…'), L('ledu', 'Patrice… tu dormais encore dans ta bagnole ?')] },
          { t: 'Monsieur Le Du, qui peut confirmer que vous regardiez le match ?', reply: [L('ledu', 'Ma femme. Nadine. Demandez-lui.'), L('kerdraon', 'Il est toujours fourré au port, Erwan, même le soir.')] },
          { t: 'Monsieur Kerdraon, avez-vous un problème avec la directrice ?', reply: [L('kerdraon', 'Elle m’avait averti, oui. Ça ne fait pas de moi un assassin.')] }
        ] },
      { a: 'Je me suis garé sur le parking à 22 h 24 et je me suis endormi. Je n’ai rien vu.', b: 'Il dort toutes les nuits sur ce parking. Il ne peut rien avoir vu.',
        opts: [
          { t: 'Monsieur Le Du, la Kangoo n° 1 dort au garage, clé au tableau ?', reply: [L('ledu', 'Oui. Et la 2 aussi, souvent. N’importe qui peut la prendre.')] },
          { t: 'Monsieur Kerdraon, de votre place de parking on voit le portail des chambres froides. Qu’est-ce qui vous a réveillé vers 23 h ?', ok: true, sets: ['kangoo'], reply: [L('kerdraon', '… Des phares. Une Kangoo blanche, avec le logo de la criée, s’est garée au portail des chambres froides. Vers 23 h. Elle est repartie à la demie, à peu près.', true), L('ledu', 'Il rêvait. Il était à moitié saoul.')] },
          { t: 'Monsieur Kerdraon, vous avez vu Loïc Bourhis ?', reply: [L('kerdraon', 'Bourhis ? Non. Pas cette nuit.')] }
        ] },
      { a: 'Une Kangoo blanche, je vous dis. Avec le logo.', b: 'Il y a deux Kangoo à la criée. N’importe qui prend les clés au tableau.',
        opts: [
          { t: 'Monsieur Le Du, la Kangoo n° 2 ne dort pas à la criée : elle vous est confiée, et vous la ramenez chez vous chaque soir.', ok: true, sets: ['ledu_kangoo'], reply: [L('ledu', '… Je… ce soir-là, je l’avais prêtée. Je ne dirai pas à qui.', true)] },
          { t: 'Monsieur Kerdraon, vous êtes sûr de l’heure ?', reply: [L('kerdraon', 'Le match était fini à la radio. Il était 23 h passées, oui.')] },
          { t: 'Monsieur Le Du, où étaient vos clés des chambres froides ?', reply: [L('ledu', 'Sur mon trousseau. Il n’y en a qu’une.')] }
        ] }
    ] },
  { id: 'peseur', act: 3, a: 'bourhis', b: 'ledu', title: 'Bourhis face à Le Du : le coup de fil de 22 h 21',
    intro: 'Le mareyeur et le peseur juré, face à face. Ils ne se regardent pas. Bourhis consulte sa montre : le ferry part à 19 h 30.',
    outro: 'Erwan Le Du s’effondre et raconte la nuit : l’appel, la Kangoo, le monte-charge, la poignée, l’alarme. Loïc Bourhis réclame son avocat.',
    tooEarly: 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).',
    rounds: [
      { a: 'J’étais à la belote. Toute la soirée. Les Cornec vous le diront.', b: 'Je n’ai pas vu Loïc ce soir-là. Je ne l’ai pas eu au téléphone non plus.',
        opts: [
          { t: 'À 22 h 21, monsieur Bourhis, vous appelez monsieur Le Du pendant 2 min 10 (C01).', ok: true, sets: ['bourhis_appel', 'ledu_appel'], reply: [L('bourhis', 'Pour le match. On parlait du match.', true), L('ledu', '… Oui. Pour le match.', true)] },
          { t: 'Monsieur Bourhis, vous portiez votre veste orange ?', reply: [L('bourhis', 'Comme tous les jours. Comme la moitié du port.')] },
          { t: 'Monsieur Le Du, le Kerlaz vous a vraiment appelé pour de la glace ?', reply: [L('ledu', 'Oui. Enfin… un chalutier.'), L('bourhis', 'Erwan, tais-toi.')] }
        ] },
      { a: 'Je l’ai appelé du bar. On parlait du but de Nantes.', b: 'Il m’a parlé de foot, oui. C’est tout.',
        opts: [
          { t: 'L’appel passe par le relais « Centre », qui couvre la criée et le quai, pas le bar (relais « Gare »).', ok: true, requires: ['z:relais'], sets: ['bourhis_relais'], reply: [L('bourhis', '… J’étais sorti fumer sur le quai. Et alors ?', true), L('ledu', 'Sur le quai… oui, sur le quai.')] },
          { t: 'À 22 h 21, Nantes n’avait marqué qu’un but : de quoi parliez-vous ?', reply: [L('bourhis', 'Du match. Du penalty refusé. Vous étiez là, peut-être ?')] },
          { t: 'Monsieur Le Du, votre femme dit que vous êtes sorti dans le jardin pour répondre.', reply: [L('ledu', 'Il y avait du bruit, la télé. C’est normal.')] }
        ] },
      { a: 'Fumer, voilà tout. Je suis rentré au bar à la demie.', b: 'Et moi je suis allé au quai livrer de la glace. Je n’ai pas mis les pieds dans la criée.',
        opts: [
          { t: 'Monsieur Le Du, le Kerlaz était à 38 milles au large : il n’attendait aucune glace (B11).', reply: [L('ledu', 'Je me suis trompé de bateau. Ça arrive.'), L('bourhis', 'Tu vois bien qu’il raconte n’importe quoi.')] },
          { t: 'Le monte-charge descend du 1er étage à 23 h 05 ; votre téléphone borne à la criée de 22 h 58 à 23 h 24 (C06, C01).', ok: true, requires: ['ledu_appel'], sets: ['ledu_monte', 'ledu_aveu'], reply: [L('ledu', 'Arrête, Loïc. Arrête. Il m’a appelé à 22 h 21. Il disait qu’elle était tombée, qu’il y avait du sang, qu’on irait tous les deux en prison pour les pesées. J’ai pris la Kangoo, le double dans la boîte à gants. Le monte-charge. La chambre froide 2. La poignée. L’alarme, pour qu’on croie qu’elle était descendue voir. Le coffre, je l’ai frotté.', true), L('bourhis', 'Tais-toi ! … Je veux mon avocat.')] },
          { t: 'Monsieur Bourhis, pourquoi un aller simple pour Cork ?', reply: [L('bourhis', 'Des affaires. Je reviens quand j’ai fini.')] }
        ] }
    ] }
];

// ---------- Film final ----------
export const replay = {
  title: 'La nuit rejouée',
  credits: 'D’après le dossier de la brigade de recherches de Kerval. Avec Loïc Bourhis, Erwan Le Du, et Tanguy Riou dans son propre rôle.',
  witnesses: [{ id: 'tanguy', flag: 'tanguy', late: 'tanguy_vhf', okText: 'Vous avez recueilli le témoignage de Tanguy Riou avant son départ en mer.', lateText: 'Tanguy Riou était déjà en mer : il a fallu la VHF, et 15 minutes de chrono.', missText: 'Vous n’avez jamais recueilli le témoignage de Tanguy Riou, le seul témoin du quai.' }],
  frames: [
    { t: 'Vendredi, 20 h 40', ill: 'df_frame', params: { k: 'ecume' }, tags: ['acc:pourquoi'], narr: 'À L’Écume, table 4. Armelle Quéré pose sa serviette : « Lundi, j’envoie tout aux Affaires maritimes. » Loïc Bourhis se lève à 20 h 50, renverse sa chaise et sort.' },
    { t: '21 h 06', ill: 'df_frame', params: { k: 'bureau', who: 'maelys' }, tags: ['frise:maelys:21:30'], narr: 'Maëlys Cariou entre dans le bureau vide de la directrice et photographie le dossier « Pesées 2026 ». Elle repart à 21 h 12, et achète son billet de cinéma à 21 h 28.' },
    { t: '21 h 27', ill: 'df_frame', params: { k: 'bureau', who: 'armelle' }, tags: ['frise:armelle:21:30', 'frise:armelle:22:00'], narr: 'Armelle Quéré revient à son bureau. Elle ne ressortira plus. Sur son agenda, en rouge : « 22 h — L. B. ici — dernière chance ».' },
    { t: '22 h 03', ill: 'df_frame', params: { k: 'bar' }, tags: ['frise:bourhis:22:00', 'hint:cartes'], narr: 'Au Bar des Marées, la seconde mi-temps reprend. Toute la salle crie. Loïc Bourhis quitte la table de belote par la porte du quai.' },
    { t: '22 h 08', ill: 'df_frame', params: { k: 'quai' }, tags: ['witness:tanguy'], narr: 'Sur le pont de l’Ar Vran, un matelot de dix-neuf ans regarde passer une veste orange vers la porte des mareyeurs de la criée.' },
    { t: '22 h 14', ill: 'df_frame', params: { k: 'coffre' }, tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'frise:bourhis:22:15', 'frise:armelle:22:15', 'hint:thermo', 'hint:angle'], narr: 'Dans le bureau, une dernière dispute. Bourhis pousse Armelle Quéré de toutes ses forces. Sa tempe heurte l’angle du coffre-fort. La pendule tombe derrière le coffre et s’arrête : 22 h 14.' },
    { t: '22 h 21', ill: 'df_frame', params: { k: 'appel' }, tags: ['acc:complice', 'frise:ledu:22:15', 'hint:appel', 'hint:relais'], narr: 'Bourhis prend le dossier, oublie son verre de cidre, et appelle le peseur juré depuis la criée : relais Centre, deux minutes dix. À Kerhuel, Erwan Le Du sort dans le jardin pour répondre.' },
    { t: '22 h 34', ill: 'df_frame', params: { k: 'bar' }, tags: ['frise:bourhis:22:35', 'frise:bourhis:23:10'], narr: 'Bourhis rentre au bar, en sueur, la veste roulée sous le bras. Il paie une tournée. Il ne bougera plus jusqu’à la fermeture.' },
    { t: '23 h 02', ill: 'df_frame', params: { k: 'kangoo' }, tags: ['frise:ledu:23:10', 'frise:kerdraon:23:10', 'hint:porte'], narr: 'La Kangoo n° 2 se gare au portail des chambres froides. Sur le parking, le gardien se réveille dans les phares, et se rendort.' },
    { t: '23 h 06', ill: 'df_frame', params: { k: 'cf2' }, tags: ['acc:mise', 'hint:alarme', 'hint:poignee', 'frise:armelle:23:10', 'frise:ledu:23:10'], narr: 'Le corps descend par le monte-charge. Le Du ouvre la chambre froide 2 avec son double, y assoit la directrice, dévisse la poignée intérieure — les vis tombent dehors — et laisse la porte ouverte. À 23 h 09, l’alarme envoie son SMS. Il ferme à 23 h 10, puis remonte essuyer le coffre.' },
    { t: 'Samedi, 9 h 12', ill: 'df_frame', params: { k: 'ferry' }, tags: ['search:entrepot', 'hint:adn', 'hint:pesee'], narr: 'Bourhis a brûlé sa veste à 7 h 30. À 9 h 12, il réserve un aller simple pour Cork. Le dossier dort dans le box 14, le gobelet « LOÏC » sur son bureau.' },
    { t: 'Samedi, 19 h 08', ill: 'df_frame', params: { k: 'terminal' }, tags: ['chrono', 'acc:qui'], narr: 'Sur la passerelle du Roscanvel, deux gendarmes demandent ses papiers à un homme en veste orange neuve. Il lâche sa valise.' }
  ]
};

// ---------- Autopsie en direct (acte II) : le Dr Ropars reprend, à la demande, le rapport B01. Rien de neuf. ----------
export const autopsy = [
  { id: 'au_quere', act: 2, title: 'Autopsie en direct : Armelle Quéré', docName: 'Dr Anne Ropars, IML de Kerval', from: 'la salle d’autopsie de l’IML', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    ill: 'am_body', params: { v: 1 }, w: 1000, h: 640,
    intro: [L('ropars', 'Docteur Ropars. Mon rapport écrit est dans votre dossier (B01). J’ai le temps de vous montrer quatre choses avant la réunion du parquet : choisissez.')],
    zones: [
      { id: 'tempe', x: 190, y: 300, label: 'La tempe droite', key: true, lines: [L('ropars', 'Une plaie en angle droit, deux centimètres sur deux, aux bords nets : un angle vif à 90 degrés, métallique. Il y a des éclats de peinture gris foncé incrustés : je les ai mis sous scellé, à faire analyser.')] },
      { id: 'crane', x: 260, y: 330, label: 'Sous la boîte crânienne', key: true, lines: [L('ropars', 'Fracture de l’os temporal, hématome sous la boîte crânienne : décès en quelques minutes. C’est le choc d’une chute violente provoquée par une poussée, la tête heurtant quelque chose à hauteur de hanche.')] },
      { id: 'peau', x: 440, y: 300, label: 'La peau et l’estomac (signes du froid)', key: true, lines: [L('ropars', 'Aucun signe d’hypothermie, pas de taches de Wischnewski. Elle n’est pas morte de froid : elle était déjà morte quand on l’a placée dans la chambre froide.')] },
      { id: 'heure', x: 520, y: 360, label: 'L’heure de la mort', key: true, lines: [L('ropars', 'Avec la température de 6 h 00, notre méthode donne un décès vers 22 h 15, à trente minutes près. Le repas de fruits de mer a été pris une à deux heures avant.')] },
      { id: 'mains', x: 560, y: 450, label: 'Les mains', lines: [L('ropars', 'Aucune lésion de défense. Elle n’a pas eu le temps de se protéger.')] },
      { id: 'sang', x: 360, y: 300, label: 'Toxicologie', lines: [L('ropars', 'Alcoolémie à 0,31 gramme : un verre de vin au dîner, pas plus.')] }
    ] }
];

// ---------- Procès éclair : chaque bonne réponse reprend la chaîne de preuves de la solution. ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Yann Kerhervé, avocat de la défense', bonus: 3,
  intro: 'Le juge des libertés vous accorde dix minutes. Me Yann Kerhervé, avocat de Loïc Bourhis, conteste chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
  outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
  rounds: [
    { objection: '« Un accident, monsieur le juge. Elle s’est enfermée dans la chambre froide 2 ; l’alarme a sonné à 23 h 09. »',
      opts: [
        { t: 'La chambre froide n’a pas de fenêtre.', reply: [L('avocat', 'Et alors ? Cela n’explique rien.')] },
        { t: 'La poignée intérieure a été dévissée de l’extérieur (A03) ; aucun signe d’hypothermie, elle était morte avant d’y entrer (B01) ; la mort date de 22 h 15, bien avant l’ouverture de 23 h 06 (A05, A14, B01).', ok: true, reply: [L('avocat', 'Admettons que ce ne soit pas un accident. Rien ne désigne mon client.')] },
        { t: 'Elle avait bu.', reply: [L('avocat', 'Un verre de vin, dit votre légiste.')] }
      ] },
    { objection: '« Le peseur avait la Kangoo et un double des clés. C’est lui votre coupable, pas mon client. »',
      opts: [
        { t: 'Erwan Le Du est chez lui à Kerhuel à 22 h 21 : c’est mon client qui l’appelle alors depuis le relais de la criée, après avoir quitté la belote à 22 h 03, pour ne revenir payer qu’à 22 h 34 (B07, B08, C10).', ok: true, reply: [L('avocat', 'Hm. Le peseur est venu ensuite, je vous l’accorde.')] },
        { t: 'Le peseur a une meilleure réputation.', reply: [L('avocat', 'La réputation n’est pas une preuve.')] },
        { t: 'La Kangoo était au portail à 23 h 02.', reply: [L('avocat', 'Avec le peseur au volant, précisément.')] }
      ] },
    { objection: '« Rien ne place mon client dans ce bureau. »',
      opts: [
        { t: 'Il connaissait la criée par cœur.', reply: [L('avocat', 'Comme tout le port.')] },
        { t: 'Il a acheté un billet pour Cork.', reply: [L('avocat', 'Voyager n’est pas tuer.')] },
        { t: 'Le verre du bureau et le gobelet « LOÏC » portent le même ADN (labo) ; sa veste orange brûlée correspond aux fibres retrouvées (C04, labo) ; la pendule du bureau s’est arrêtée à 22 h 14.', ok: true, reply: [L('avocat', 'Il est passé dans ce bureau, soit.')] }
      ] },
    { objection: '« Et pourquoi un mareyeur respecté s’en prendrait-il à la directrice de la criée ? »',
      opts: [
        { t: 'Elle allait dénoncer lundi aux Affaires maritimes la fraude au pesage dont il profitait : −12 % sur ses lots (B02, B03, carnet « Le D. 12 % »).', ok: true, reply: [L('avocat', '… Je réserve ma réponse sur ce point.')] },
        { t: 'Elle lui refusait un emplacement.', reply: [L('avocat', 'Rien dans le dossier.')] },
        { t: 'Ils s’étaient disputés à L’Écume.', reply: [L('avocat', 'Une dispute n’est pas un mobile suffisant.')] }
      ] }
  ]
};

// Fiche du témoin pour la solution imprimée.
export const printWitness = { title: 'Le témoin du quai', place: 'quai',
  text: 'Tanguy Riou appareille 50 minutes après le début (chrono). Avant : appel au 06 39 98 61 14 ou rencontre au quai. Après : seulement par VHF depuis la capitainerie, au prix de 15 minutes de chrono. Sans chrono, il reste joignable.' };
