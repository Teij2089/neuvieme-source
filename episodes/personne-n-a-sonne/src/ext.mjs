// Personne n'a sonné — contenu connecté : rôles, téléphone, plan, scènes, examen du corps, labo, journal, frise,
// confrontations, procès, film, chrono, mémoire, test ADN, réalité augmentée, plan 3D, appel de la juge, reconstitution, aveu en direct,
// et les trois mécaniques de l'épisode 15 : écoutes téléphoniques, preuves en 3D, relevé bancaire à analyser.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  leila: { pitch: 1.08, rate: 0.98 }, thibaud: { pitch: 0.84, rate: 1.02 }, berenice: { pitch: 0.96, rate: 1.0 }, edmond: { pitch: 0.78, rate: 0.88 },
  anouk: { pitch: 1.12, rate: 1.04 }, jocelyn: { pitch: 1.0, rate: 1.04 }, sidonie: { pitch: 1.04, rate: 1.0 },
  perpetue: { name: 'Perpétue Solers, juge de nuit', pitch: 0.9, rate: 0.94 },
  thiry: { name: 'Dr Hyacinthe Thiry, légiste', pitch: 1.0, rate: 0.9 },
  philomene: { name: 'Philomène Garrigue', pitch: 1.02, rate: 0.88 },
  brecy: { name: 'Pharmacie de Brécy', pitch: 1.08, rate: 1.06 }, radio: { name: 'Radio Nocturne', pitch: 0.94, rate: 1.12 },
  rosemonde: { name: 'Rosemonde Carmona, lit 10', pitch: 1.1, rate: 0.82 },
  labo: { name: 'Automate d’analyse', pitch: 1.0, rate: 1.05 },
  avocat: { name: 'Me Balthazar Dorval', pitch: 0.88, rate: 1.0 }, ida: { name: 'Ida Castelnau (Valdorne Nuit)', pitch: 1.1, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef de groupe', power: ['chef'], powerText: 'autoriser la perquisition de l’atelier (5 minutes) et diriger le plan 3D.',
      brief: 'C’est vous qui avez dit à la brigade : « Une malade âgée, à l’hôpital, ce sera vite vu. » Vous tenez le plan, les clés et le thermos.',
      secret: 'En arrivant par l’escalier de service, à 3 h 40, vous avez posé la main sur la rampe. **Il y avait de la poudre blanche dessus, du sous-sol jusqu’au troisième**, comme du plâtre, ou de la vieille peinture. Personne d’autre n’a pris l’escalier : ils ont tous attendu l’ascenseur.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'entrer dans la chambre 12 pendant l’examen, tenir la caméra pour la légiste, lancer le test ADN.',
      brief: 'Vous relevez les traces. Vous seul tenez la caméra pendant l’examen, et pouvez lancer l’unique test ADN de la nuit.',
      secret: 'Dans la chambre 12, vous avez regardé le pied de la perfusion. **Une de ses roulettes est bloquée par un petit fil de coton blanc, enroulé bien serré.** Ce pied a roulé longtemps, cette nuit, et pas sur du carrelage propre.' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur des chambres', power: ['proximite'], powerText: 'recevoir les confidences des malades et du personnel.',
      brief: 'On vous parle facilement. Une malade du 11 vous a déjà pris pour le docteur, et vous ne l’avez pas détrompée tout de suite.',
      secret: 'C’est elle qui vous a dit, en vous tenant la main : **« La dame à la robe rouge passe à trois heures remonter ma couverture. Cette nuit, elle n’est pas venue. J’ai eu froid. »** Elle n’a pas demandé pourquoi. Elle a regardé la porte.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger le standard, les machines, les écoutes et les comptes.',
      brief: 'Vous croisez les journaux : poids, appels, courant. C’est vous que la juge a chargé des écoutes.',
      secret: 'En branchant les écoutes, à 3 h 45, vous avez trouvé un vieux message sur le répondeur de la chambre 9. Il date du 9 août, à 2 h 21. **Un homme souffle, tout doucement : « Mademoiselle ? J’appuie, mais je crois que ça ne marche pas. »** Personne ne l’avait jamais écouté.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '04:00', minutes: 240, label: 'L’équipe de jour arrive à 8 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 8 h, heure où l’équipe de jour arrive et où l’étage est nettoyé, avec des événements (appel de la juge, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 8 h, l’équipe de jour arrive, on lave les sols, et une voiture emmène Leïla Haddadi. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 8 h',
  end: { short: 'L’équipe de jour est arrivée', label: 'Accusation après 8 h', penalty: 15, text: 'Votre accusation est arrivée après 8 h : on avait déjà lavé le couloir. Edmond Maillard s’est couché en travers de la porte de la lingerie, avec son diapason, et il a chanté jusqu’à ce que la juge rappelle. Il a une très belle voix. Il est resté là quarante minutes. Il va avoir un vrai rhume.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : votre réputation est arrivée jusqu’ici. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' }, { ep: 2, title: 'Épisode 2 — La Servante' }, { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' }, { ep: 5, title: 'Épisode 5 — Hors antenne' }, { ep: 6, title: 'Épisode 6 — Neige noire' },
    { ep: 7, title: 'Épisode 7 — Vin d’honneur' }, { ep: 8, title: 'Épisode 8 — Cent jours de nuit' }, { ep: 9, title: 'Épisode 9 — Sous silence' },
    { ep: 10, title: 'Épisode 10 — La cloche a menti' }, { ep: 11, title: 'Épisode 11 — Minuit n’aura pas lieu' }, { ep: 12, title: 'Épisode 12 — Le sens de la marche' },
    { ep: 13, title: 'Épisode 13 — Un souffle de trop' }, { ep: 14, title: 'Épisode 14 — En double aveugle' }
  ],
  bonus: [{ if: 'ep14:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan de l'hôpital ----------
export const map = {
  title: 'L’hôpital de la Miséricorde, la nuit', w: 1000, h: 680, ill: 'pn_map',
  places: [
    { id: 'chambre9', name: 'Chambre 9', short: 'Ch. 9', icon: '9', x: 98, y: 186, sub: 'Vide depuis le mois d’août', pieces: ['A11'],
      desc: 'Un lit sans draps, une chaise tirée tout contre. Sur le siège de la chaise, le cuir est tiède.',
      actions: [{ id: 'chaise', label: 'S’asseoir sur la chaise', name: 'La chaise de la chambre 9', kind: 'meet', when: { act: 1 }, sets: ['chaise_neuf'], feed: 's’est assis dans la chambre 9',
        lines: [L('narr', 'Vous vous asseyez. On n’entend rien. Et puis, peu à peu, on entend tout : une goutte, un ascenseur, quelqu’un qui tousse au bout du monde. **Depuis cette chaise, on ne voit pas le tableau du poste. Mais on voit la lampe du couloir.**')] }] },
    { id: 'chambre12', name: 'Chambre 12', short: 'Ch. 12', icon: '★', x: 488, y: 160, sub: 'À fouiller de très près', pieces: ['A02', 'A03', 'A08', 'A09', 'A12', 'A14', 'B01', 'C09'],
      desc: 'Une fenêtre refermée, une petite table ronde, une perfusion sur roulettes qu’on a baptisée Ginette. Sur le mur, un crochet, et une sonnette au bout.' },
    { id: 'lingerie', name: 'La porte sans numéro', short: 'Sans n°', icon: '✶', x: 618, y: 214, act: 2, sub: 'Entre la 12 et la 14', lock: { item: 'cle', text: 'La porte est fermée à clé. Il faudrait une vieille clé, pour une vieille serrure. Philomène Garrigue en gardait peut-être une sur elle.' }, pieces: ['B08', 'B09', 'C04', 'C11'],
      desc: 'Des draps jusqu’au plafond, un radiateur qui chante, une odeur de savon. Dans un coin, un banc, tourné vers le mur.',
      actions: [{ id: 'banc', label: 'S’asseoir sur le banc', name: 'Le petit banc', kind: 'meet', when: { act: 2 }, sets: ['banc_vu'], feed: 's’est assis sur le banc de la lingerie',
        lines: [L('narr', 'Sous le banc, il y a un mouchoir de papier, roulé en boule, et un deuxième. **On a pleuré, ici, cette nuit.** À côté, un bonbon à la menthe, à moitié déballé. On ne déballe pas un bonbon quand on a peur. On le déballe quand c’est fini.')] }] },
    { id: 'chambre14', name: 'Chambre 14', short: 'Ch. 14', icon: '♪', x: 744, y: 160, sub: 'Edmond Maillard', pieces: ['B03', 'B06'],
      desc: 'Un diapason au mur, une photo de mariage devant un piano, une lampe dont l’ampoule a bruni d’un seul côté.' },
    { id: 'terrasse', name: 'Terrasse', short: 'Terrasse', icon: '☾', x: 896, y: 186, sub: 'La seule caméra du bâtiment', pieces: ['C12'],
      desc: 'Un grand rond peint pour l’hélicoptère, du givre, et toute la ville éteinte en dessous. Quatre petites marques de roues, bien au centre.',
      actions: [{ id: 'orion', label: 'Lever la tête', name: 'Le ciel, à quatre heures', kind: 'meet', when: { act: 1 }, sets: ['ciel_vu'], feed: 'est monté regarder le ciel',
        lines: [L('narr', 'Trois étoiles en ligne, et vous vous rappelez soudain le mot : la ceinture. Dans le givre, à côté des marques de roues, quelqu’un a écrit du bout du doigt : « **Bonsoir.** » Ce n’est pas une écriture de jeune homme.')] }] },
    { id: 'couloir', name: 'Couloir du troisième', short: 'Couloir', icon: '⇥', x: 770, y: 319, sub: 'Pas de caméra', pieces: ['A04', 'A05', 'B14'],
      desc: 'Quarante mètres, une lampe sur deux. Devant la porte sans numéro, il y a une trace noire sur le mur, à hauteur de roue.' },
    { id: 'poste', name: 'Poste de soins', short: 'Poste', icon: '✚', x: 129, y: 434, sub: 'Leïla Haddadi', pieces: ['A06', 'A10', 'B02', 'B12'],
      desc: 'Un tableau avec cinq lampes, une armoire fermée à clé, des chocolats à la liqueur dont personne ne veut.' },
    { id: 'garde', name: 'Salle de garde', short: 'Garde', icon: '☕', x: 307, y: 410, sub: 'Dr Anouk Peyrac', pieces: ['A13', 'B11', 'B13'],
      desc: 'Un canapé trop court, avec un pli en forme de virgule. Une machine à café, qui marche très bien.' },
    { id: 'bureau', name: 'Bureau de la cadre', short: 'Cadre', icon: '⚑', x: 475, y: 434, sub: 'Bérénice Cassagne', pieces: ['A01', 'B05', 'C01', 'C02', 'C08'],
      desc: 'Un ficus, des stylos en ordre, un planning de janvier déjà fini. Juste devant la porte, dans le mur du couloir, la trappe à linge.' },
    { id: 'monte', name: 'Monte-lits', short: 'Monte-lits', icon: '⇅', x: 640, y: 410, sub: 'Jocelyn Quintin', pieces: ['A07', 'B04'],
      desc: 'Un ascenseur, un tabouret, un plaid avec des étoiles. Au plafond, quelqu’un a collé des points qui brillent dans le noir.' },
    { id: 'pediatrie', name: 'Pavillon des enfants', short: 'Enfants', icon: '●', x: 901, y: 434, sub: 'De l’autre côté de la cour', pieces: [],
      desc: 'Des girafes sur les murs, des veilleuses en forme de lune. Au tableau : « Clown : revient ce soir ? » Et en dessous, onze croix dans la case « Oui ».' },
    { id: 'atelier', name: 'Atelier technique', short: 'Atelier', icon: '⚙', x: 200, y: 600, act: 3, sub: 'Thibaud Lannoy — perquisition', lock: { role: 'chef', text: 'Seul le Chef de groupe peut autoriser la perquisition de l’atelier.' }, pieces: ['C03', 'C05', 'C06', 'C07', 'C10'],
      desc: 'Des tiroirs étiquetés, un compresseur, vingt roues suspendues. Tout y est bien rangé. Les gens soigneux oublient toujours une chose.' },
    { id: 'buanderie', name: 'Buanderie', short: 'Buanderie', icon: '≋', x: 480, y: 600, sub: 'Sidonie Ravenel', pieces: ['B07', 'B10', 'C13'],
      desc: 'De la vapeur, une radio, quatre cents draps. Un gros chat gris vous regarde comme si vous étiez froissés.',
      actions: [{ id: 'chat', label: 'Caresser le chat', name: 'Compresse', kind: 'meet', when: { act: 1 }, sets: ['chat_compresse'], feed: 'a fait la connaissance du chat',
        lines: [L('narr', 'Il s’appelle Compresse. Il ronronne. Sur son collier, une médaille : « **Onze semaines** ». Vous demandez : onze semaines de quoi ? « De propreté », répond Sidonie Ravenel, beaucoup trop vite.')] }] },
    { id: 'gaine', name: 'Le bas de la trappe à linge', short: 'Trappe', icon: '▽', x: 720, y: 600, act: 2, sub: 'À fouiller à la lampe', lock: { flag: 'z:relais', text: 'Il fait noir, et vous ne savez pas encore pourquoi vous descendriez là. Résolvez d’abord l’énigme « Le plus proche » (acte II).' }, pieces: [],
      desc: 'Un grand bac à roulettes, sous un trou noir. Tout ce qu’on jette au troisième étage finit ici, avec un petit bruit de coussin.' }
  ]
};

// ---------- Scènes interactives ----------
export const scenes = [
  { id: 'chambre', act: 1, place: 'chambre12', title: 'La chambre 12', ill: 'pn_s_chambre', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'table', x: 676, y: 414, r: 34, zoom: 2, label: 'La table de nuit', text: 'Des lunettes au bout d’un cordon, un crayon très court, un verre d’eau. Et un réveil, qu’elle a couché sur le ventre. **Elle ne voulait pas voir l’heure. Elle l’écoutait.**', sets: ['table_reveil'] },
      { id: 'crochet', x: 846, y: 212, r: 30, zoom: 2, label: 'La sonnette au crochet', text: 'Elle pend au mur, très loin du lit. Sur le crochet, un petit mot au crayon : « **Celle-ci marche. Je l’ai rangée pour ne pas l’user.** P. G. »', sets: ['sonnette_mur'] },
      { id: 'fenetre', x: 170, y: 190, r: 52, zoom: 1.5, label: 'La fenêtre', text: 'Leïla Haddadi l’a refermée à 3 h 14. Sur le rebord, une pellicule de givre, à l’intérieur. **Elle est restée ouverte plus d’une heure.** Qui dort la fenêtre ouverte, en décembre ?', sets: ['fenetre_givre'] },
      { id: 'pompe', x: 262, y: 330, r: 30, zoom: 2.5, label: 'L’écran de la pompe', text: '« ARRÊT — tuyau débranché. Volume passé : **574 ml.** » Sur le côté, une étiquette écrite à la main : « Ginette. »', sets: ['pompe_ginette'] },
      { id: 'pantoufles', x: 556, y: 566, r: 32, zoom: 2.5, label: 'Les pantoufles', text: 'Vous les retournez. Sous les semelles, un tapis de peluches blanches, douces, toutes propres. Placées sous scellé « peluches ».', item: 'peluche' },
      { id: 'calendrier', x: 700, y: 176, r: 26, zoom: 3, label: 'Un petit calendrier', text: 'Neuf croix, du 3 au 11 décembre. Et le 12, un seul mot, entouré : « **Savoir.** »', sets: ['calendrier_savoir'] },
      { id: 'draps', x: 612, y: 484, r: 28, zoom: 2, label: 'Le coin du drap', text: 'Trois plis, et de travers. Dans le livret, elle en demande quatre. **La personne qui a fait ce lit avait de la bonne volonté, et des mains de mécanicien.** Enfin : des mains pressées.', sets: ['draps_trois'] }
    ] },
  { id: 'gaine', act: 2, place: 'gaine', dark: true, beam: 15, title: 'Le bas de la trappe, dans le noir', ill: 'pn_s_gaine', w: 1000, h: 640,
    hot: [
      { id: 'poire', x: 520, y: 430, r: 34, label: 'Quelque chose, dans les draps', text: 'La vieille sonnette, là où Sidonie Ravenel l’a laissée, la pince à linge encore dessus. **Prenez-la en main** : vous pouvez l’examiner en 3D. Placée sous scellé « sonnette ».', item: 'poire' },
      { id: 'trappe', x: 520, y: 110, r: 44, label: 'La trappe, tout en haut', text: 'Un carré de lumière jaune, trois étages plus haut. **C’est la lampe du bureau de la cadre.** On entend quelqu’un aligner des stylos.', sets: ['trappe_bureau'] },
      { id: 'parois', x: 610, y: 250, r: 32, label: 'La paroi', text: 'Une petite griffure blanche, à mi-hauteur, puis une autre plus bas. Quelque chose de dur est tombé par là, et pas seulement des draps.', sets: ['trappe_griffure'] },
      { id: 'chat', x: 806, y: 494, r: 36, label: 'Deux yeux verts', text: 'Compresse. Il est assis sur une pile de taies, et il fixe le bac. **Il a l’air d’avoir vu tomber quelque chose, à 3 h 30, et d’attendre la suite.**', sets: ['chat_temoin'] },
      { id: 'mouchoir', x: 330, y: 482, r: 26, label: 'Un mouchoir brodé', text: 'Un mouchoir blanc, avec deux lettres : **B. C.** Il est humide. Il est tombé en même temps que la sonnette, ou juste après.', sets: ['mouchoir_bc'] },
      { id: 'journal', x: 180, y: 540, r: 28, label: 'Un journal plié', text: 'Les mots croisés du Courrier de Valdorne, remplis à l’encre, sans une rature. En marge : « Volcans : à réviser. »', sets: ['mots_croises'] }
    ] },
  { id: 'atelier', act: 3, place: 'atelier', title: 'L’atelier technique — cinq minutes', ill: 'pn_s_atelier', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'La juge vous donne cinq minutes : Thibaud Lannoy est au troisième, il répare une chaise. Il répare vite.', closed: 'On entend des pas dans l’escalier de service. Vous éteignez la lumière. Vous pourrez revenir trois minutes, plus tard.',
    hot: [
      { id: 'codeur', x: 250, y: 452, r: 28, zoom: 2.5, label: 'Un drôle de tournevis', text: 'Un manche rouge, une pointe en étoile. Sur le manche : « Clé à coder — ne pas prêter ». Dans les branches de l’étoile, un peu de plastique jaune tout frais. Placée sous scellé « clé à coder ».', item: 'codeur' },
      { id: 'ruban', x: 420, y: 462, r: 24, zoom: 3, label: 'Un rouleau de ruban gris', text: 'Le bout est mâchonné. **Il coupe son ruban avec les dents.** Tous les bricoleurs le font. Tous les bricoleurs n’y laissent pas leur nom.', sets: ['ruban_dents'] },
      { id: 'carton', x: 150, y: 566, r: 38, zoom: 1.5, label: 'Un carton, sous l’établi', text: '« TECHNIQUE — PAS TOUCHE ». Dedans, soixante vieilles étiquettes de la Clinique des Acacias. **Sur un coin du carton, une peluche blanche** : il était dans la lingerie il y a six heures.', sets: ['carton_acacias'] },
      { id: 'liste', x: 606, y: 170, r: 30, zoom: 3, label: 'Une liste, punaisée au mur', text: 'Dix-sept numéros de chambre. Cinq sont barrés, avec une date. Le 9 est entouré, avec un mot : « **D’abord.** » La date, à côté, est celle du 9 août. Il venait la changer.', sets: ['liste_neuf'] },
      { id: 'compresseur', x: 816, y: 470, r: 50, zoom: 1.5, label: 'Le compresseur', text: 'Il est branché sur une minuterie. Vous l’essayez : il démarre, il fait un bruit de tracteur, il s’arrête. **Sidonie Ravenel tape au mur, de l’autre côté.**', sets: ['compresseur_essai'] },
      { id: 'photo', x: 450, y: 180, r: 26, zoom: 3, label: 'Une photo, au-dessus de l’établi', text: 'L’équipe de nuit, à Noël dernier. Leïla Haddadi rit, un tournevis dans les cheveux : c’est lui qui lui a appris à réparer les lampes. **Quelqu’un a retourné la photo, puis l’a remise à l’endroit.** La punaise a fait deux trous.', sets: ['photo_noel'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'cle', act: 1, name: 'Vieille clé', desc: 'Trouvée dans la poche de la robe de chambre rouge. Elle est lourde, et polie par les doigts.' },
  { id: 'peluche', act: 1, name: 'Peluches des pantoufles', desc: 'Du coton blanc, collé sous les semelles de Philomène Garrigue.' },
  { id: 'poire', act: 2, name: 'Vieille sonnette n° 9', desc: 'Tombée par la trappe à linge. Le capot est refermé avec du ruban gris, coupé avec les dents.' },
  { id: 'codeur', act: 3, name: 'Clé à coder', desc: 'L’unique outil qui change le numéro d’une sonnette. Trouvé dans l’atelier.' }
];
export const lab = [
  { item: 'cle', act: 1, delay: 6, title: 'Vieille clé', sets: ['cle_ancienne'], result: 'Acier, fabriquée vers 1962. Elle a servi **cette nuit** : les dents portent de la graisse fraîche. Avant cela, elle n’avait pas tourné depuis plus de cinquante ans.' },
  { item: 'peluche', act: 1, delay: 8, title: 'Peluches', sets: ['peluche_drap'], result: 'Du coton de **drap propre, jamais utilisé**. Dans la chambre 12, il n’y en a pas. Il faut un endroit où l’on range beaucoup de draps, et où l’on balaie peu.' },
  { item: 'poire', act: 2, delay: 9, title: 'Vieille sonnette', sets: ['poire_salive'], result: 'Elle marche parfaitement. Une seule pression cette nuit, longue de trois secondes. Sur le ruban du capot, des traces de dents et de la salive. **Il y a de quoi faire un test ADN.**' },
  { item: 'codeur', act: 3, delay: 6, title: 'Clé à coder', sets: ['codeur_plastique'], result: 'Le plastique jaune vient de la molette de la vieille sonnette. **C’est cet outil qui a transformé la 9 en 12**, il y a quelques heures.' }
];

// ---------- Preuves en 3D ----------
const WOODC = '#8a6444';
export const objects3d = [
  { id: 'cle', act: 1, item: 'cle', name: 'La vieille clé', view: [18, 14],
    intro: 'La légiste l’a trouvée dans la poche de la robe de chambre. Faites-la tourner, et approchez-vous : elle a trois choses à dire.',
    parts: [
      { k: 'cyl', at: [-62, 0, 0], r: 34, h: 9, seg: 40, rot: [90, 0, 0], color: '#a8a49a' }, { k: 'ring', at: [-62, 0, 0], r: 34, t: 5, color: '#8f8b82' },
      { k: 'cyl', at: [22, 0, 0], r: 7, h: 104, seg: 24, rot: [0, 0, 90], color: '#b4b0a6' }, { k: 'ring', at: [-20, 0, 0], r: 8, t: 3.5, rot: [0, 90, 0], color: '#8f8b82' },
      { k: 'box', at: [62, -17, 0], size: [9, 24, 7], color: '#c9c5bb' }, { k: 'box', at: [46, -14, 0], size: [9, 18, 7], color: '#c9c5bb' }, { k: 'box', at: [54, -24, 0], size: [25, 6, 7], color: '#c9c5bb' }
    ],
    decals: [
      { p: [-62, 2, 5], n: [0, 0, 1], text: '1', size: 30, bold: true, color: '#4a463e' }, { p: [-62, -20, 5], n: [0, 0, 1], text: '•••', size: 12, color: '#6d695f' },
      { p: [-62, 6, -5], n: [0, 0, -1], text: 'P. G.', size: 15, bold: true, color: '#3a362e' }, { p: [-62, -12, -5], n: [0, 0, -1], text: 'nuit', size: 12, color: '#3a362e' }
    ],
    marks: [
      { id: 'numero', p: [-62, 2, 6], n: [0, 0, 1], zoom: 1.3, key: true, label: 'Un numéro usé', text: 'Un 1, bien net. Et à côté, un deuxième chiffre, **effacé par des années de poche**. Un 3 ? Un 8 ? On l’a beaucoup frotté avec le pouce.', sets: ['cle_numero'] },
      { id: 'initiales', p: [-62, 0, -6], n: [0, 0, -1], zoom: 1.3, key: true, label: 'Des lettres, au dos', text: '« P. G. — nuit ». Gravé à la pointe, d’une écriture appliquée. **Cette clé était à elle, quand elle était infirmière.** Elle aurait dû la rendre.', sets: ['cle_initiales'] },
      { id: 'dents', p: [56, -27, 0], n: [0, -1, 0], zoom: 1.4, key: true, label: 'Les dents', text: 'De la graisse noire, toute fraîche, dans les dents d’une clé de cinquante ans. **Elle a tourné dans une serrure cette nuit.**', sets: ['cle_graisse'] }
    ] },
  { id: 'poire', act: 2, item: 'poire', name: 'La vieille sonnette', view: [-16, 16],
    intro: 'C’est l’ancien modèle, sans fil. On la tient dans la main, le pouce sur le bouton. N’oubliez pas de regarder dessous.',
    parts: [
      { k: 'box', at: [0, 0, 0], size: [62, 118, 30], color: '#e6dcc0' }, { k: 'cyl', at: [0, 59, 0], r: 31, h: 30, seg: 40, rot: [90, 0, 0], color: '#e6dcc0' }, { k: 'cyl', at: [0, -59, 0], r: 31, h: 30, seg: 40, rot: [90, 0, 0], color: '#e6dcc0' },
      { k: 'cyl', at: [0, 44, 17], r: 21, h: 6, seg: 36, rot: [90, 0, 0], color: '#cfc4a4' }, { k: 'ball', at: [0, 44, 18], r: [15, 15, 9], color: '#d2473a' },
      { k: 'box', at: [0, -22, 15.5], size: [42, 40, 2], color: '#fffdf4' }, { k: 'ring', at: [0, 96, 0], r: 9, t: 3, color: '#8a8f96' },
      { k: 'cyl', at: [0, 20, -16.5], r: 19, h: 5, seg: 36, rot: [90, 0, 0], color: '#3a4048' }, { k: 'box', at: [0, 20, -20], size: [6, 30, 3], color: '#8f98a3' },
      { k: 'box', at: [0, -44, -16], size: [64, 20, 2.4], color: '#8f959c' }
    ],
    decals: [
      { p: [0, -20, 17], n: [0, 0, 1], text: '9', size: 34, bold: true, color: '#1d2430' }, { p: [0, 76, 15.6], n: [0, 0, 1], text: 'APPEL', size: 9, color: '#7a704f' },
      { p: [0, 48, -15.6], n: [0, 0, -1], text: '12', size: 20, bold: true, color: '#b3261e' }, { p: [31, 20, -15.6], n: [0, 0, -1], text: '9', size: 10, color: '#6d6a5a' }, { p: [-31, 20, -15.6], n: [0, 0, -1], text: '14', size: 10, color: '#6d6a5a' }, { p: [0, -8, -15.6], n: [0, 0, -1], text: '10', size: 10, color: '#6d6a5a' },
      { p: [0, -44, -17.6], n: [0, 0, -1], path: 'M-31,9 L-24,3 L-17,9 L-10,2 L-3,9 L4,3 L11,9 L18,2 L25,9 L31,4', stroke: '#4a4f55', w: 2 }
    ],
    marks: [
      { id: 'etiquette', p: [0, -22, 18], n: [0, 0, 1], zoom: 1.2, key: true, label: 'L’étiquette', text: 'Une étiquette de chambre, jaunie : **9**. Cette sonnette était au chevet de Marceau Vigier avant l’été. On l’a retirée en juin, pour en mettre une « neuve ».', sets: ['poire_etiquette'] },
      { id: 'molette', p: [0, 24, -22], n: [0, 0, -1], zoom: 1.2, key: true, label: 'La molette', text: 'Le repère est tourné vers le **12**. C’est ce numéro-là que le tableau a affiché à 3 h 12. Il y a des griffures toutes fraîches autour de la vis.', sets: ['poire_molette'] },
      { id: 'ruban', p: [18, -44, -18], n: [0, 0, -1], zoom: 1.5, key: true, label: 'Le ruban gris', text: 'Le bord est en dents de scie. Ce ne sont pas des ciseaux : **ce sont des dents, des vraies.** Quelqu’un avait les deux mains prises.', sets: ['poire_ruban'] },
      { id: 'bouton', p: [0, 44, 28], n: [0, 0, 1], zoom: 1.3, label: 'Le bouton', text: 'Le rouge est usé au milieu, à force. Des centaines de pouces ont appelé avec cette sonnette-là. **Et chaque fois, quelqu’un est venu.**', sets: ['poire_bouton'] }
    ] },
  { id: 'tableau', act: 3, piece: 'C04', name: 'Le tableau de 1962', view: [-14, 10],
    intro: 'Pendant quarante-six ans, il a dit aux infirmières qui les appelait. Pendant cinquante-deux ans, une seule personne s’est demandé s’il disait vrai. Tournez-le.',
    parts: [
      { k: 'box', at: [0, 0, 0], size: [212, 112, 18], color: WOODC }, { k: 'box', at: [0, 58, 0], size: [220, 8, 24], color: '#6f4d32' }, { k: 'box', at: [0, -58, 0], size: [220, 8, 24], color: '#6f4d32' },
      ...[-85, -51, -17, 17, 51, 85].flatMap((x, i) => [
        { k: 'cyl', at: [x, 16, 11], r: 12, h: 6, seg: 28, rot: [90, 0, 0], color: '#c9a34a' }, { k: 'ball', at: [x, 16, 13], r: [8, 8, 7], color: i === 4 ? '#e8e4da' : '#d2473a' },
        { k: 'cyl', at: [x, 16, -11], r: 6, h: 5, seg: 20, rot: [90, 0, 0], color: '#c9a34a' },
        ...(i === 4 ? [{ k: 'ring', at: [x, -20, -12], r: 11, t: 2.4, color: '#c8402f' }, { k: 'ring', at: [x, -20, -14], r: 8, t: 2.4, color: '#c8402f' }, { k: 'box', at: [x, -36, -12], size: [16, 9, 4], color: '#f3ead2' }] : [{ k: 'cyl', at: [x, -14, -11], r: 2.2, h: 56, seg: 10, color: '#c8402f' }, { k: 'cyl', at: [x, -42, -11], r: 5, h: 5, seg: 16, rot: [90, 0, 0], color: '#8f98a3' }])
      ])
    ],
    decals: [
      ...[-85, -51, -17, 17, 51, 85].map((x, i) => ({ p: [x, -16, 9.6], n: [0, 0, 1], text: ['9', '10', '11', '12', '13', '14'][i], size: 17, bold: true, color: '#f3ead2' })),
      { p: [51, -34, 9.6], n: [0, 0, 1], path: 'M-9,0 L9,2', stroke: '#d9c8a8', w: 4 },
      ...[-85, -51, -17, 17, 51, 85].map((x, i) => ({ p: [x, 40, -9.6], n: [0, 0, -1], text: ['9', '10', '11', '12', '13', '14'][i], size: 11, color: '#e6d6b4' })),
      { p: [-34, -48, -9.6], n: [0, 0, -1], text: '12/12 — Pas moi.', size: 8, color: '#f7f0dc' }
    ],
    marks: [
      { id: 'devant', p: [51, -18, 10], n: [0, 0, 1], zoom: 1.4, label: 'Le 13, devant', text: 'De la poussière partout, sauf sous le 13. **Un doigt est passé là, très doucement**, comme sur une joue.', sets: ['tableau_doigt'] },
      { id: 'fil', p: [51, -20, -17], n: [0, 0, -1], zoom: 1.4, key: true, label: 'Le fil du 13', text: 'Un petit rouleau de fil rouge, encore dans son papier d’usine. Cinq fils descendent jusqu’à leur vis. **Celui-ci ne va nulle part. Il n’a jamais été branché.** En 1979, la malade du 13 pouvait appuyer toute la nuit.', sets: ['tableau_fil'] },
      { id: 'mots', p: [-34, -48, -10], n: [0, 0, -1], zoom: 1.6, key: true, label: 'Deux mots au crayon', text: '« 12/12 — Pas moi. » L’écriture tremble un peu. Le crayon a appuyé si fort que la mine s’est cassée. **Elle a attendu cinquante-deux ans pour écrire ces deux mots.**', sets: ['tableau_pasmoi'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par la juge Perpétue Solers, cette nuit seulement, de 3 h 45 à 8 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A07', title: 'Écoute n° 1 — le monte-lits', date: 'Vendredi, 3 h 52', dur: '1 min 12', from: '40 07 (monte-lits)', to: '40 05 (buanderie)', legal: LEGAL,
    ask: 'Quelle phrase dit où était vraiment le lit 10, et à quelles heures ?', key: 4,
    why: '**1 h 31 en haut, 2 h 04 en bas.** Jocelyn Quintin n’était pas à la radio, mais il n’a pas menti pour lui. D’autres machines de l’hôpital pourront le confirmer.', sets: ['tap_orion'] },
  { id: 'ecoute2', act: 2, piece: 'B03', title: 'Écoute n° 2 — la chambre 14', date: 'Vendredi, 4 h 38', dur: '1 min 40', from: '40 14 (chambre 14)', to: 'un répondeur, à Valdorne', legal: LEGAL,
    ask: 'Quelle phrase prouve que le lit 12 est revenu avec quelqu’un dedans ?', key: 3,
    why: '**Un lit qui grince plus bas porte quelqu’un.** Il a roulé jusqu’à la lingerie, il s’y est arrêté cinq minutes, et il est revenu plus lourd. Edmond Maillard ne dormait pas du tout.', sets: ['tap_grince'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — le bureau', date: 'Vendredi, 6 h 12', dur: '0 min 58', from: '40 02 (bureau de la cadre)', to: 'un téléphone sans nom', legal: LEGAL,
    ask: 'Quelle phrase dit qui a appuyé sur la sonnette à 3 h 12, et pourquoi ?', key: 2,
    why: '**Bérénice Cassagne a sonné, parce qu’on le lui avait demandé.** On lui avait dit que Philomène Garrigue s’était éteinte dans son sommeil. À la fin, on entend un compresseur : la voix sans nom est dans un atelier.', sets: ['tap_sonne'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'lannoy', act: 3, piece: 'C03', title: 'Le relevé de Thibaud Lannoy',
    intro: 'Quatorze lignes, trois mois. La plupart sont celles de tout le monde. Comparez avec ce qu’il vous a dit (A11, A13, C10) et avec la facture des sonnettes (C02).',
    ask: 'Cochez toutes les lignes qui contredisent Thibaud Lannoy, ou qui parlent des sonnettes.',
    bad: {
      1: 'Il achète 60 vieilles sonnettes, 900 €, à une clinique qui ferme : 15 € pièce.',
      3: 'Premier virement de Carillon Services, une société qu’il dit ne connaître que « de nom ».',
      6: 'Deuxième virement de Carillon Services.',
      8: 'Troisième virement. 3 × 9 600 € = 28 800 € : exactement la facture de l’hôpital.',
      9: 'Son billet pour la Corse a été annulé et remboursé, deux jours avant le départ.',
      12: 'Un café, au troisième étage, le 9 août à 4 h 12 : la nuit où Marceau Vigier est mort. Il n’était pas sur une plage.'
    },
    fine: { 0: 'Son salaire. Rien d’étrange.', 7: 'Un restaurant à Valdorne, le 14 juillet : il ne se disait pas encore en Corse.', 13: 'L’assurance de la voiture. Même les coupables ont une voiture.' },
    okText: 'Tout est là : l’achat, la revente, et un café à un euro vingt. **Il n’était pas en Corse. Il était dans le couloir, cette nuit-là, et il n’a rien dit.**', sets: ['releve_lu'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Philomène Garrigue', docName: 'Dr Hyacinthe Thiry, légiste', from: 'sa cuisine, en robe de chambre ; vous tenez la caméra', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3, ill: 'pn_body', w: 1000, h: 640,
    intro: [L('thiry', 'Bonsoir. Il neige sur ma route, je ne serai pas là avant neuf heures. Vous serez donc mes mains. Parlez-lui, si vous voulez. Moi, je leur parle toujours. J’ai le temps pour quatre examens, et ma tisane refroidit. Choisissez.')],
    zones: [
      { id: 'tete', x: 236, y: 318, label: 'L’arrière de la tête', key: true, sets: ['tete_ecaille'], lines: [L('thiry', 'Un seul choc. Approchez la lampe. … Il y a une petite écaille de peinture, couleur crème. Regardez le lit : il est gris, et lisse. Je vous envoie mon rapport vers cinq heures. Je déteste deviner.')] },
      { id: 'poche', x: 430, y: 420, label: 'La poche de la robe de chambre', key: true, item: 'cle', lines: [L('thiry', 'Un mouchoir, deux bonbons à la menthe, et… une clé. Une belle clé. On n’en fait plus, des comme ça. Qu’est-ce qu’une malade fait avec une clé ?')] },
      { id: 'bras', x: 352, y: 232, label: 'Le bras gauche', key: true, sets: ['bras_tuyau'], lines: [L('thiry', 'Le pansement de la perfusion est à moitié arraché. On a tiré dessus, d’un coup. Le tuyau aurait dû rester accroché à la pompe. Il en manque un morceau. Cherchez-le. Il n’est pas dans ce lit.')] },
      { id: 'robe', x: 540, y: 300, label: 'La robe de chambre', key: true, sets: ['robe_peluches'], lines: [L('thiry', 'Des peluches blanches, dans le dos. Comme si elle s’était allongée sur une pile de draps. Une dame qui dort sous les draps n’en a pas dans le dos.')] },
      { id: 'main', x: 486, y: 214, label: 'La main droite', sets: ['main_crayon'], lines: [L('thiry', 'De la mine de crayon sur le pouce, et de la poussière au bout de l’index. Elle écrivait. Et elle a passé le doigt sur quelque chose qu’on n’avait pas touché depuis longtemps.')] },
      { id: 'mains_froides', x: 196, y: 372, label: 'Le visage', sets: ['visage_calme'], lines: [L('thiry', 'Froid. La fenêtre, évidemment. Je ne tirerai aucune heure de cela, et vous non plus. … Elle a l’air contente. Je ne l’écrirai pas dans mon rapport. Mais je vous le dis.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
export const contacts = [
  { id: 'juge', num: '03 53 48 22 00', name: 'Perpétue Solers, juge de nuit',
    scripts: [
      { when: { act: 3 }, sets: ['juge_banque'], lines: [L('perpetue', 'Solers. La banque m’a envoyé une page. J’ai réveillé quelqu’un qui dormait très bien, pour cette page. Lisez-la jusqu’en bas. Le plus petit montant est le plus intéressant.')] },
      { when: { act: 2 }, lines: [L('perpetue', 'Solers. 1 h 47, donc. J’ai barré « 3 h 12 » dans mon dossier. Le chat s’est assis sur la rature. Je vous rappelle bientôt.')] },
      { lines: [L('sys', 'On décroche avant la fin de la première sonnerie.'), L('perpetue', 'Solers. Non, je ne dormais pas. Je lis votre dossier. Il est très court, et il a déjà une coupable. Je n’aime pas les dossiers qui se lisent d’une main.')] }
    ] },
  { id: 'legiste', num: '03 53 48 22 12', name: 'Dr Hyacinthe Thiry, légiste',
    scripts: [{ lines: [L('thiry', 'Thiry. Mettez vos trouvailles sous scellé, écran « Scellés et labo » : l’automate les analyse et vous prévient. Quand un objet se prend en main, prenez-le en main : tournez-le, regardez dessous. Pour l’ADN, une seule cartouche. C’est votre expert qui décide.')] }] },
  { id: 'brecy', act: 2, num: '03 53 48 22 40', name: 'Pharmacie de Brécy',
    scripts: [{ sets: ['brecy_video'], lines: [L('brecy', 'L’infirmière de Valdorne ? Oui, je l’ai eue à l’écran de 1 h 33 à 2 h 12. Trente-neuf minutes. Elle n’a pas quitté l’image une seconde. À un moment, elle s’est retournée. Elle a dit : « Vous avez entendu ? » Je n’avais rien entendu. Elle non plus, je crois. Elle se retourne beaucoup.')] }] },
  { id: 'radio', act: 2, num: '03 53 48 22 77', name: 'Radio Nocturne, « Les Insomniaques »',
    scripts: [{ sets: ['radio_reine'], lines: [L('radio', 'La Reine du Repassage ? Une légende ! Onze semaines ! Cette nuit, elle était en ligne de 1 h 44 à 1 h 51. Onze questions, onze réponses. À la fin, elle a dit : « Tiens, le tracteur s’est tu. » On n’a pas compris. Vous êtes un fan ?')] }] },
  { id: 'rosemonde', act: 2, num: '40 10', name: 'Rosemonde Carmona, lit 10',
    scripts: [{ sets: ['rosemonde_dit'], lines: [L('rosemonde', 'Allô ? Oui, je suis réveillée. J’ai quatre-vingt-dix ans, je dormirai plus tard. Le jeune homme m’a montré Orion, et j’ai vu passer un avion. Écrivez-le. Je veux que ce soit écrit quelque part.')] }] },
  { id: 'poste', num: '40 01', name: 'Leïla Haddadi, poste de soins',
    scripts: [
      { when: { flag: 'leila_libre' }, sets: ['leila_souvenir'], lines: [L('leila', 'C’est Leïla. On m’a rendu mon téléphone. J’ai repensé à quelque chose. À minuit, quand j’ai réglé la pompe, elle m’a demandé si le vieux chauffage de la lingerie marchait encore. J’ai dit : « Je ne sais pas, je n’ai pas la clé. » Elle a souri. Elle a tapoté sa poche.')] },
      { lines: [L('sys', 'Ça sonne au poste de soins. On a demandé à Leïla Haddadi de ne plus répondre. On entend, dans le couloir, quelqu’un qui sursaute à chaque sonnerie. Il faudrait que quelqu’un prenne sa défense.')] }
    ] },
  { id: 'berenice', num: '40 02', name: 'Bérénice Cassagne, bureau', scripts: [{ lines: [L('berenice', 'Bureau de la cadre. Un instant, je note l’heure de votre appel. … Je vous écoute.')] }] },
  { id: 'anouk', num: '40 03', name: 'Dr Anouk Peyrac, salle de garde', scripts: [{ lines: [L('anouk', 'Mmh. Docteur Peyrac. Est-ce que quelqu’un saigne ? Non ? Alors rappelez dans quatre minutes, s’il vous plaît. Quatre. J’ai compté.')] }] },
  { id: 'sidonie', num: '40 05', name: 'Sidonie Ravenel, buanderie', scripts: [{ lines: [L('sidonie', 'Le Danube ! … Pardon. Buanderie, j’écoute.')] }] },
  { id: 'thibaud', num: '40 06', name: 'Thibaud Lannoy, atelier', scripts: [{ lines: [L('thibaud', 'Technique ! Qu’est-ce qui est cassé ? … Ah. Rien. Tant mieux. C’est rare.')] }] },
  { id: 'jocelyn', num: '40 07', name: 'Jocelyn Quintin, monte-lits', scripts: [{ lines: [L('jocelyn', 'Monte-lits, bonsoir. Je vous préviens, on va peut-être être coupés : on descend. … Voilà. On est descendus.')] }] },
  { id: 'edmond', num: '40 14', name: 'Edmond Maillard, chambre 14', scripts: [{ lines: [L('edmond', '[Une quinte de toux.] Votre téléphone sonne en fa dièse. Ce n’est pas grave. On s’habitue.')] }] },
  { id: 'chambre12', num: '40 12', name: 'Chambre 12, répondeur', scripts: [{ lines: [L('philomene', 'Philomène Garrigue. Si je ne réponds pas, je suis dans le couloir. Si vous avez froid, dites-le, je passerai vers trois heures.'), L('sys', 'Bip. Un message, laissé cette nuit à 3 h 35. On n’entend personne parler. Seulement quelqu’un qui respire, très fort, comme pour qu’on l’entende.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const JU = { from: 'perpetue', fromName: 'Perpétue Solers, juge de nuit', num: '03 53 48 22 00' };
const SI = { from: 'sidonie', fromName: 'Sidonie Ravenel', num: '40 05' };
const APPEL = L('perpetue', 'Je résume. Une malade sonne. Deux minutes plus tard, elle est morte. Une seule personne est entrée. Et cette personne est déjà celle que tout le monde regarde depuis le mois d’août. C’est commode. Dans mon métier, quand c’est commode, on se rassoit.');
export const msgs = [
  { id: 'juge_call', act: 1, trig: { after: 3 }, kind: 'call', ...JU,
    variants: [
      { if: 'ep14:solved', lines: [L('perpetue', 'Perpétue Solers. Une collègue en manteau rouge m’a parlé de vous. Elle m’a dit : « Ils regardent derrière les étiquettes. » Ici, regardez derrière tout.'), APPEL] },
      { lines: [L('perpetue', 'Perpétue Solers, juge de nuit. Vous avez quatre heures, un étage qui dort, et le droit d’écouter ses téléphones. Je signe rarement ce papier-là. Ne le gaspillez pas.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...JU,
    text: 'Première écoute : quelqu’un a appelé la buanderie à 3 h 52, en parlant très bas. Écran « Écoutes téléphoniques », ou pièce A07. Écoutez, puis relevez la phrase qui compte. Une seule.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'thiry', fromName: 'Dr Hyacinthe Thiry (appel vidéo)', num: '03 53 48 22 12',
    text: 'La légiste vous appelle en vidéo : entrez dans la chambre 12, et tenez la caméra pendant qu’elle examine Philomène Garrigue. Vous choisissez quatre examens.' },
  { id: 'chambre_sms', act: 1, trig: { after: 10 }, kind: 'sms', from: 'leila', fromName: 'Leïla Haddadi', num: '40 01',
    text: 'La chambre 12 est ouverte (écran « Carte », puis « Examiner »). On va bientôt me prendre mon téléphone. Si la malade du 11 a froid, sa couverture est dans le placard, à gauche. Il faut la remonter jusqu’aux épaules. Pas plus haut, ça la chatouille.' },
  { id: 'sidonie_sms', act: 1, trig: { after: 15 }, kind: 'sms', ...SI,
    text: 'C’est la buanderie. Si quelqu’un vous parle d’une radio qui s’appelle Radio Nocturne, au 03 53 48 22 77, ne l’appelez pas. Il n’y a aucune raison de l’appeler. Voilà. Bonne nuit.' },
  { id: 'cle_sms', act: 1, trig: { item: 'cle' }, kind: 'sms', from: 'thiry', fromName: 'Dr Hyacinthe Thiry', num: '03 53 48 22 12',
    text: 'La clé est dans vos scellés. Vous pouvez la prendre en main : écran « Preuves en 3D ». Faites-la tourner avec le doigt, approchez-vous, et regardez le dos. Les objets ont toujours un dos.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...JU,
    text: 'Mes techniciens ont remis chaque peluche, chaque éclat et chaque trace à sa place : la lingerie, telle qu’elle était à 1 h 47, est dans vos téléphones, écran « Réalité augmentée ». Restez debout, si vous pouvez. Je n’ai pas pu.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...JU,
    text: 'La juge vous appelle : elle veut savoir où vous en êtes, tout de suite. Décrochez.' },
  { id: 'philomene_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'philomene', fromName: 'Philomène Garrigue (message laissé jeudi, 23 h 50)', num: '40 12',
    lines: [L('philomene', 'Madame l’inspectrice, bonsoir, c’est la malade du 12. Je vous laisse un message, au cas où je dormirais demain à neuf heures. Ce serait la première fois. Je voudrais que vous parliez doucement à la petite Haddadi. Elle sursaute. Moi aussi, je sursautais. Ça passe, il paraît. Je vous dirai demain.')] },
  { id: 'jocelyn_sms', act: 2, trig: { after: 11 }, kind: 'sms', from: 'jocelyn', fromName: 'Jocelyn Quintin', num: '40 07',
    text: 'C’est Jocelyn. Madame Carmona, lit 10, voudrait vous parler. Son poste, c’est le 40 10. Elle ne dort pas. Elle dit qu’elle a « un témoignage astronomique ».' },
  { id: 'poire_voice', act: 2, trig: { item: 'poire' }, kind: 'voice', ...SI, fromName: 'Sidonie Ravenel (message vocal)',
    lines: [L('sidonie', 'Vous l’avez ? Bon. Moi, à votre place, je la retournerais. Une chemise, on regarde toujours l’envers : c’est là qu’on voit qui l’a cousue.')] },
  { id: 'leila_sms', act: 2, trig: { flag: 'leila_libre' }, kind: 'sms', from: 'leila', fromName: 'Leïla Haddadi', num: '40 01',
    text: 'C’est Leïla. On m’a rendu mon téléphone : le 40 01. La juge m’a parlé. Elle m’a dit : « Asseyez-vous. » C’est tout. Ça m’a fait beaucoup de bien.' },
  { id: 'tap3_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...JU,
    text: 'Deux choses. Le bureau de la cadre vient d’appeler un téléphone sans nom : troisième écoute (C01). Et la banque a répondu : un relevé de compte, trois mois, quatorze lignes (C03, écran « Relevé bancaire »). Cochez ce qui ne va pas. Il y a six lignes à trouver.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'thibaud', from: 'thibaud', fromName: 'Poste de soins (vidéo)', num: '40 06',
    text: 'Thibaud Lannoy accepte de répéter sa version devant une caméra. Il a réglé la caméra lui-même : l’image est parfaite. Écoutez, et interrompez-le avec la bonne preuve au bon moment.' },
  { id: 'thibaud_voice', act: 3, trig: { after: 9 }, kind: 'voice', from: 'thibaud', fromName: 'Thibaud Lannoy (message vocal)', num: '40 06',
    lines: [L('thibaud', 'C’est la technique. Si jamais je suis occupé, ce matin… Il faudrait que quelqu’un change la sonnette de la chambre 22, au deuxième. Et la 31. Et la 7. Je vous laisse une liste. Les anciennes sont dans l’armoire du fond. Prenez les anciennes. Elles marchent.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '6 h. Mi-temps. Le boulanger d’en face vient d’allumer. Je le vois de ma fenêtre. C’est l’heure où les coupables se disent que c’est gagné.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '7 h 50. L’équipe de jour est au vestiaire. Il me faut votre accusation complète. J’ai demandé à la voiture de faire encore une fois le tour du pâté de maisons.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...JU,
    text: '8 h. Ils sont arrivés. Avec des seaux. Portez quand même votre accusation (pénalité de 15 points). Vite : ça sent déjà le propre.' }
];

// ---------- Journal (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'VALDORNE NUIT', anchor: 'Ida Castelnau', title: 'Édition de 5 h : encore une mort à l’hôpital', ill: 'df_tv', params: { head: 'ENCORE UNE MORT', sub: 'La même infirmière était de garde', channel: 'VALDORNE NUIT' },
    ticker: ['Hôpital de la Miséricorde : une malade est morte cette nuit', 'Une inspectrice attendue à 9 h', 'Valdorne : −4 degrés, ciel dégagé'],
    lines: [
      L('ida', 'Il est cinq heures. Une malade de 74 ans est morte cette nuit à l’hôpital de la Miséricorde. Elle avait sonné à 3 h 12. Deux minutes plus tard, l’infirmière la trouvait sans vie.'),
      L('ida', 'C’est la même infirmière qui était de garde au mois d’août, quand Marceau Vigier est mort, chambre 9. Selon elle, il n’avait pas sonné.'),
      L('ida', 'L’hôpital rappelle que toutes ses sonnettes sont neuves, et qu’elles ont été essayées une par une.')
    ],
    claims: [
      { t: 'Philomène Garrigue a sonné à 3 h 12, depuis son lit.', false: true, why: 'Faux : la balance n’a rien senti (A09), et la sonnette était au mur (A03).' },
      { t: 'La sonnette de 3 h 12 a affiché le numéro 12.', false: false, why: 'Vrai : c’est la dernière ligne du tableau (A05, B02).' },
      { t: 'Elle est morte vers 3 h 14.', false: true, why: 'Faux : la pompe s’est arrêtée à 1 h 47 (A03, A12).' },
      { t: 'Une inspectrice doit venir à 9 h.', false: false, why: 'Vrai : le journal l’annonçait déjà en août (A11).' },
      { t: 'L’infirmière est arrivée au bout d’une minute.', false: true, why: 'Faux : deux minutes (A10). Elle n’était pas au poste (B02).' },
      { t: 'La fenêtre de la chambre 12 était ouverte.', false: false, why: 'Vrai : c’est dans le constat du docteur (A02).' }
    ] },
  { act: 3, channel: 'VALDORNE NUIT', anchor: 'Ida Castelnau', title: 'Édition de 7 h : « Elles sont neuves »', ill: 'df_tv', params: { head: '« ELLES SONT NEUVES »', sub: 'Le responsable technique répond', channel: 'VALDORNE NUIT' },
    ticker: ['L’équipe de jour prend son service à 8 h', 'Radio Nocturne : la Reine du Repassage, onze semaines', 'La boulangerie des Halles est ouverte'],
    lines: [
      L('ida', 'Il est sept heures. Le responsable technique de l’hôpital nous a parlé dans l’escalier. Les soixante sonnettes viennent d’une entreprise sérieuse, qu’il n’a jamais rencontrée.'),
      L('ida', 'Au mois d’août, il n’a rien pu faire : il était en vacances, en Corse. Et cette nuit, il gonflait des roues, sans s’arrêter, jusqu’à trois heures.'),
      L('ida', 'On nous signale enfin qu’une chambre a disparu de l’étage. Il n’y a pas de numéro 13. Par superstition, sans doute.')
    ],
    claims: [
      { t: 'Le responsable technique n’a aucun lien avec Carillon Services.', false: true, why: 'Faux : la société lui a versé 28 800 € (C03), et son tampon est dans son tiroir (C05).' },
      { t: 'Le 9 août, il était en Corse.', false: true, why: 'Faux : à 4 h 12, il achetait un café au troisième étage (C03).' },
      { t: 'Les sonnettes ont été payées 28 800 €.', false: false, why: 'Vrai : c’est le total de la facture (C02).' },
      { t: 'Son compresseur a tourné sans s’arrêter jusqu’à trois heures.', false: true, why: 'Faux : il s’est arrêté de 1 h 36 à 2 h 08 (C06).' },
      { t: 'Dix-sept sonnettes ne sonnent pas.', false: false, why: 'Vrai : vos collègues ont appuyé sur les soixante (C07).' },
      { t: 'La chambre 13 a disparu par superstition.', false: true, why: 'Faux : elle a été fermée en février 1979, après un décès (B08, C11).' }
    ] }
];

// ---------- Trajets (plan A04) ----------
const EDGES = [
  ['couloir', 'chambre12', 1], ['couloir', 'lingerie', 1], ['couloir', 'chambre9', 1], ['couloir', 'chambre10', 1], ['couloir', 'chambre14', 1], ['couloir', 'poste', 1], ['couloir', 'bureau', 1], ['couloir', 'garde', 1],
  ['couloir', 'terrasse', 2], ['couloir', 'atelier', 4], ['atelier', 'buanderie', 1], ['couloir', 'pediatrie', 6]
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

// ---------- Frise de la nuit ----------
const S = ['01:40', '01:50', '02:00', '02:10'];
const FP = [['couloir', 'Couloir du troisième'], ['chambre12', 'Chambre 12'], ['lingerie', 'Lingerie'], ['chambre9', 'Chambre 9'], ['chambre10', 'Chambre 10'], ['chambre14', 'Chambre 14'], ['poste', 'Poste de soins'], ['garde', 'Salle de garde'], ['bureau', 'Bureau de la cadre'], ['terrasse', 'Terrasse'], ['atelier', 'Atelier technique'], ['buanderie', 'Buanderie'], ['pediatrie', 'Pavillon des enfants']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 2, slots: S, goal: ['philomene', 'thibaud'],
  intro: 'Vendredi 12 décembre, de 1 h 40 à 2 h 10 : où était **vraiment** chacun ? Les lits, les ascenseurs et les radios ont meilleure mémoire que les gens.',
  people: [['philomene', 'Philomène Garrigue (la victime)'], ['thibaud', 'Thibaud Lannoy'], ['berenice', 'Bérénice Cassagne'], ['leila', 'Leïla Haddadi'], ['edmond', 'Edmond Maillard'], ['anouk', 'Dr Anouk Peyrac'], ['jocelyn', 'Jocelyn Quintin'], ['sidonie', 'Sidonie Ravenel']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    philomene: row(['lingerie', 'lingerie', 'chambre12', 'chambre12'], {
      '01:40': [pr('lingerie', 2, 'son lit est vide depuis 1 h 29 (A09), et elle a placé un banc devant le vieux tableau (B09).')],
      '01:50': [pr('lingerie', 2, 'le tuyau s’est arraché là, à 1 h 47 (A03, A12, B09).')],
      '02:00': [pr('chambre12', 2, 'depuis 1 h 56, son lit marque de nouveau 52 kg (A09).')],
      '02:10': [pr('chambre12', 2, 'son lit marque 52 kg, sans aucun mouvement (A09).')]
    }, all(() => cl('chambre12', 'le rapport de la cadre'))),
    thibaud: row(['couloir', 'lingerie', 'lingerie', 'atelier'], {
      '01:40': [pr('couloir', 3, 'son compresseur s’arrête à 1 h 36, et il faut quatre minutes par l’escalier (C06, A04).')],
      '01:50': [pr('lingerie', 2, 'sa salive est sur la vieille sonnette, et il a une clé de la lingerie (A06).', ['adn_thibaud']), pr('lingerie', 3, 'son carton était dans la lingerie, et il est maintenant dans son atelier (B09, C05).')],
      '02:00': [pr('lingerie', 2, 'sa salive est sur la vieille sonnette, et il a une clé de la lingerie (A06).', ['adn_thibaud']), pr('lingerie', 3, 'il a pris le carton après avoir ramené le lit : le compresseur ne repart qu’à 2 h 08 (C05, C06).')],
      '02:10': [pr('atelier', 2, 'il appelle le bureau de la cadre depuis le poste 40 06 (B12).')]
    }, all(() => cl('atelier', 'son audition'))),
    berenice: row(['bureau', 'bureau', 'bureau', 'bureau'], {
      '01:40': [pr('bureau', 2, 'elle parle avec la cellule des lits, de 1 h 35 à 1 h 58 (B12).')], '01:50': [pr('bureau', 2, 'elle parle avec la cellule des lits, de 1 h 35 à 1 h 58 (B12).')],
      '02:10': [pr('bureau', 2, 'elle décroche le poste 40 02 à 2 h 10 (B12).')]
    }, all(() => cl('bureau', 'son audition', 2))),
    leila: row(['poste', 'poste', 'poste', 'poste'], all(() => [pr('poste', 2, 'elle compte l’armoire en vidéo, de 1 h 33 à 2 h 12 (B12).')]), all(() => cl('poste', 'son audition'))),
    edmond: row(['chambre14', 'chambre14', 'chambre14', 'chambre14'], all(() => [pr('chambre14', 3, 'son lit marque 68 kg toute la nuit (C13).')]), all(() => cl('chambre14', 'son audition', 2))),
    anouk: row(['pediatrie', 'pediatrie', 'pediatrie', 'pediatrie'], all(() => [pr('pediatrie', 2, 'le nez rouge est prêté de 1 h 25 à 2 h 12 (B13).')]), all(() => cl('garde', 'son audition', 2))),
    jocelyn: row(['terrasse', 'terrasse', 'terrasse', 'chambre10'], {
      '01:40': [pr('terrasse', 2, 'le monte-lits attend en haut de 1 h 33 à 2 h 02 (B04).')], '01:50': [pr('terrasse', 2, 'le monte-lits attend en haut de 1 h 33 à 2 h 02 (B04).')],
      '02:00': [pr('terrasse', 2, 'le monte-lits attend en haut de 1 h 33 à 2 h 02 (B04).')], '02:10': [pr('chambre10', 3, 'le lit 10 est de retour dans sa chambre à 2 h 07 (C13).')]
    }),
    sidonie: row(['buanderie', 'buanderie', 'buanderie', 'buanderie'], {
      '01:50': [pr('buanderie', 2, 'elle téléphone du poste 40 05, de 1 h 43 à 1 h 52 (B12).')], '01:40': [pr('buanderie', 3, 'elle appelle la radio à 1 h 43 depuis la buanderie, où elle repasse (B12, C13).')]
    }, all(() => cl('buanderie', 'son audition', 2)))
  }
};

// ---------- Confrontations ----------
const TOT = 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).';
export const confront = [
  { id: 'neuf', act: 2, a: 'leila', b: 'edmond', title: 'Leïla Haddadi face à Edmond Maillard : qui dormait ?',
    intro: 'Elle est venue prendre sa température, par habitude. Il a glissé le thermomètre sous l’oreiller, par habitude aussi. Ils se regardent. Chacun sait très bien ce que l’autre fait de ses nuits.',
    outro: 'Elle remonte sa couverture jusqu’aux épaules. « 36,8, dit-elle sans regarder le thermomètre. Je vous mets 38. » Il répond : « Merci, mademoiselle. »',
    tooEarly: TOT,
    rounds: [
      { a: 'Monsieur Maillard est très malade, il dormait.', b: 'Comme une pierre. Et mademoiselle Haddadi était à son poste.',
        opts: [
          { t: 'C’est très gentil de vous défendre l’un l’autre.', reply: [L('edmond', 'Entre insomniaques… Entre malades. On se comprend.')] },
          { t: 'À 3 h 12, le poste était vide, et quelqu’un était dans la chambre 9 (B02).', ok: true, sets: ['neuf_poste'], reply: [L('leila', '… J’étais dans la 9.', true), L('edmond', 'Je sais. Votre pas fait un mi. Toutes les nuits, à trois heures deux.')] },
          { t: 'Depuis quand une pierre a-t-elle 38,9 ?', reply: [L('edmond', 'Une pierre au soleil.')] }
        ] },
      { a: 'Vous saviez ? Et vous n’avez rien dit ?', b: 'Vous ne m’avez rien demandé. Moi non plus, je ne voulais pas qu’on me demande.',
        opts: [
          { t: 'Alors dites-le maintenant : le lit qui roule, à 1 h 50 (B03).', ok: true, sets: ['neuf_lit'], reply: [L('edmond', 'Un lit est passé. Il a cogné. Quelqu’un a dit pardon. J’ai cru… je me suis dit que ça ne me regardait pas.', true), L('leila', 'Vous étiez réveillé. Vous étiez là. Comme moi.')] },
          { t: 'Vous êtes tous les deux des menteurs.', reply: [L('leila', 'Oui. Lui, il ment mieux.')] },
          { t: 'Quelle note fait un mensonge ?', reply: [L('edmond', 'Un la bémol. Presque juste. C’est ça qui fait mal aux oreilles.')] }
        ] },
      { a: 'Si j’avais été au poste, j’aurais entendu le lit.', b: 'Si j’avais appelé, vous seriez venue.',
        opts: [
          { t: 'C’est donc votre faute à tous les deux.', reply: [L('leila', '[Elle ne répond pas. Elle a déjà entendu cette phrase.]')] },
          { t: 'À 1 h 47, vous étiez bien au poste, avec la pharmacie (B12). Ce n’est la faute ni de l’un, ni de l’autre.', ok: true, sets: ['neuf_libre'], reply: [L('leila', 'Trente-neuf minutes. Je n’ai rien entendu, à cause des comprimés. Je comptais à voix haute.'), L('edmond', 'Vous chantiez un peu. C’était très juste.', true)] },
          { t: 'On n’en saura jamais rien.', reply: [L('edmond', 'Moi, si. J’entends tout. C’est bien le problème.')] }
        ] }
    ] },
  { id: 'signature', act: 3, a: 'berenice', b: 'thibaud', title: 'Bérénice Cassagne face à Thibaud Lannoy : dans son sommeil',
    intro: 'Ils travaillent ensemble depuis dix-neuf ans. Il lui a réparé son vélo, sa montre et son chauffe-eau. Elle lui a toujours gardé ses dimanches. Elle s’est assise le plus loin possible. Il regarde si la chaise tient bien.',
    outro: 'Elle se lève. Elle prend un stylo rouge dans sa poche, et elle raye une signature sur une copie du formulaire de juin. Une fois. Bien droit. Puis elle demande où l’on signe, pour l’autre papier.',
    tooEarly: TOT,
    rounds: [
      { a: 'Les sonnettes ont été essayées. J’ai signé.', b: 'Toutes. Je m’en souviens très bien. Une belle journée.',
        opts: [
          { t: 'Quel temps faisait-il ?', reply: [L('thibaud', 'Beau. Je viens de vous le dire.')] },
          { t: 'Soixante sonnettes, quatre étages, dix minutes (C08) ?', ok: true, sets: ['signature_dix'], reply: [L('berenice', '… J’ai signé dans le couloir. Contre le mur. Il me tenait le papier.', true), L('thibaud', 'Tu étais pressée, Bérénice. Tu es toujours pressée.')] },
          { t: 'Vous avez une très belle signature.', reply: [L('berenice', 'On me le dit souvent. J’aurais préféré qu’on me dise autre chose.')] }
        ] },
      { a: 'Il m’a dit qu’elle s’était éteinte dans son sommeil.', b: 'Je n’ai jamais dit ça. À personne.',
        opts: [
          { t: 'C’est sur l’écoute n° 3, à 6 h 12 (C01).', ok: true, sets: ['signature_ecoute'], reply: [L('thibaud', '[Il cherche un tournevis dans sa poche. Il n’y a plus de tournevis.]'), L('berenice', 'Dix-neuf ans, Thibaud. Tu aurais pu me dire la vérité. J’aurais… Non. Je ne sais pas ce que j’aurais fait.', true)] },
          { t: 'L’un de vous ment.', reply: [L('thibaud', 'C’est mathématique.')] },
          { t: 'Avez-vous bien dormi, vous ?', reply: [L('berenice', 'Pas depuis le mois d’août.')] }
        ] },
      { a: 'Pourquoi m’as-tu demandé de sonner, à moi ?', b: 'Je ne t’ai rien demandé.',
        opts: [
          { t: 'Parce que vous obéissez bien.', reply: [L('berenice', '[Elle encaisse. Elle hoche la tête, lentement.]')] },
          { t: 'Parce que pendant que vous sonniez, il réparait une machine à café devant un témoin (B11). Il lui fallait un alibi. Vous étiez l’alibi.', ok: true, sets: ['signature_alibi'], reply: [L('thibaud', 'Je voulais que personne n’ait d’ennuis.', true), L('berenice', 'Et Leïla ?'), L('thibaud', '… Je me suis dit qu’elle s’en remettrait.')] },
          { t: 'Il ne savait pas se servir d’une sonnette.', reply: [L('thibaud', 'Très drôle.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Balthazar Dorval, avocat de la défense', bonus: 3,
  intro: 'Le tribunal de Valdorne siège dans le hall de l’hôpital, à côté du piano. Il est faux depuis des années. Me Balthazar Dorval a une jambe dans le plâtre : il est descendu du deuxième étage en fauteuil roulant, et c’est Jocelyn Quintin qui le pousse. Quatre objections : répondez avec les bonnes preuves.',
  outro: 'La juge Solers referme le dossier. Il est bien plus épais. « Les preuves concordent. » Me Balthazar Dorval demande à remonter dans sa chambre. Dans l’ascenseur, il cherche la sonnette du regard. « Elle marche, dit Jocelyn. Je l’ai essayée. » L’avocat l’essaie quand même.',
  rounds: [
    { objection: '« À 3 h 12, mon client réparait une machine à café. Devant un médecin ! »',
      opts: [
        { t: 'Le café était mauvais.', reply: [L('avocat', 'Je l’ai goûté. Il est excellent. Continuez.')] },
        { t: 'À 3 h 12, la victime était morte depuis 85 minutes : la pompe s’est arrêtée à 1 h 47 (A03, A12).', ok: true, reply: [L('avocat', 'Alors, à quoi sert un alibi pour 3 h 12 ? … Oh. À cela, justement. Je retire.')] },
        { t: 'Le docteur dormait debout.', reply: [L('avocat', 'Elle dort debout, mais elle regarde.')] }
      ] },
    { objection: '« Mme Ravenel aussi a une clé de la lingerie. Pourquoi pas elle ? »',
      opts: [
        { t: 'Elle aime trop ses draps.', reply: [L('avocat', 'Ce n’est pas un argument. C’est vrai, mais ce n’est pas un argument.')] },
        { t: 'Son chat peut témoigner.', reply: [L('avocat', 'Je suis allergique.')] },
        { t: 'À 1 h 47, elle répondait en direct à la radio, depuis la buanderie (C13, B12).', ok: true, reply: [L('avocat', 'La Reine du Repassage ? C’est ELLE ? … Je retire. Je peux avoir un autographe ?')] }
      ] },
    { objection: '« Mon client a passé le mois d’août en Corse. Il y a une carte postale ! »',
      opts: [
        { t: 'Elle a été achetée à la gare de Valdorne (C05), et le 9 août à 4 h 12, il buvait un café ici (C03).', ok: true, reply: [L('avocat', 'Un euro vingt. … Maître, me dis-je, on t’a caché un café. Je retire.')] },
        { t: 'Il n’est pas bronzé.', reply: [L('avocat', 'Nous sommes en décembre !')] },
        { t: 'La Corse est une île.', reply: [L('avocat', 'Nous sommes d’accord sur ce point.')] }
      ] },
    { objection: '« Une vieille sonnette dans le linge ! N’importe qui a pu la bricoler ! »',
      opts: [
        { t: 'Il suffit d’un tournevis.', reply: [L('avocat', 'Justement, non. J’ai essayé avec celle de ma chambre. Ne le répétez pas.')] },
        { t: 'Il faut la clé à coder, et elle est à l’atelier (C07). Le ruban a été coupé avec les dents (B10) : les siennes.', ok: true, reply: [L('avocat', '[Il regarde son client. Son client regarde le piano.] La défense se tait, Madame la juge. Elle a mal à la jambe, et ailleurs.')] },
        { t: 'Elle était très bien réparée.', reply: [L('avocat', 'Mon client vous remercie.')] }
      ] }
  ]
};

// ---------- Film de la nuit ----------
const F = (t, k, tags, narr) => ({ t, ill: 'pn_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête de la brigade de nuit de Valdorne. Le livret est de Philomène Garrigue. Les étoiles sont de Rosemonde Carmona.', witnesses: [],
  frames: [
    F('Dimanche 14 janvier 1979', 'jeune', ['hint:fil', 'hint:chambre'], 'Une infirmière de vingt et un ans regarde un tableau de bois. Six lampes. Aucune n’est allumée. Au matin, on lui dira qu’elle dormait. Elle ne dormira plus jamais la nuit.'),
    F('Juin 2031', 'carton', ['acc:pourquoi', 'hint:releve', 'hint:nom'], 'Soixante vieilles sonnettes sèchent sur un fil, repeintes en blanc. Quinze euros pièce. Quatre cent quatre-vingts, une fois sèches. Thibaud Lannoy se dit que ça ne fera de mal à personne.'),
    F('Samedi 9 août, 4 h 12', 'cafe', ['acc:pourquoi', 'hint:releve'], 'Il venait changer la sonnette de la chambre 9. Il arrive trop tard. Il s’appuie contre la machine à café, et il cherche une pièce. Un euro vingt. C’est tout ce qu’il restera de cette nuit-là.'),
    F('Vendredi 12 décembre, 1 h 29', 'ronde', ['acc:ou', 'hint:lit', 'hint:chambre', 'frise:philomene:01:40'], 'Une robe de chambre rouge, une perfusion à roulettes. Dans une serrure sans numéro, une vieille clé tourne du premier coup. Elle aussi, elle avait attendu.'),
    F('1 h 41', 'rire', ['hint:fil', 'frise:thibaud:01:40'], '« Venez voir, le petit de la technique ! Il n’a jamais été branché ! » Elle pleure, et elle rit. Elle a soixante-quatorze ans. Depuis une minute, elle en a de nouveau vingt et un.'),
    F('1 h 47', 'radiateur', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:heure', 'hint:arme', 'frise:thibaud:01:50', 'frise:philomene:01:50'], 'Il voulait juste passer, avec son carton. Ginette s’arrête de compter. 574. De l’autre côté du mur, un vieil accordeur attend qu’elle rie encore.'),
    F('1 h 56', 'lit', ['acc:mise', 'hint:details', 'hint:balance', 'frise:philomene:02:00', 'frise:thibaud:02:00'], 'Un lit revient dans la chambre 12, et il grince plus bas. L’homme qui le pousse borde les draps. Trois plis. Il ouvre la fenêtre. Il dit pardon. Il le dit au mur.'),
    F('1 h 59', 'etoiles', ['chrono'], 'Deux étages plus haut, personne ne sait rien. Une dame de quatre-vingt-dix ans dit bonsoir à Orion. Un jeune homme lui remonte sa couverture.'),
    F('2 h 10', 'appel', ['acc:complice', 'frise:thibaud:02:10', 'frise:berenice:02:10'], '« Elle s’est éteinte dans son sommeil. Il faut que ça sonne, au moins une fois. » Dans le bureau d’en haut, une femme aligne ses stylos, et elle a très envie de le croire.'),
    F('3 h 12', 'sonne', ['acc:complice', 'acc:mise', 'hint:relais', 'hint:poire'], 'Un pouce sur un bouton rouge. Un, deux, trois. Au tableau, une morte appelle. Dans la chambre 9, sur une chaise, Leïla Haddadi se lève. Ça a sonné. Pour la première fois depuis quatre mois, ça a sonné.'),
    F('3 h 30', 'trappe', ['hint:poire', 'hint:relais'], 'Une vieille sonnette tombe de trois étages, dans le noir. Elle atterrit sans bruit, sur du linge propre. Un chat gris lève la tête.'),
    F('Vendredi, 8 h', 'matin', ['chrono'], 'L’équipe de jour entre en parlant fort. Au bout du couloir, contre le mur de la chambre 9, une infirmière dort. Quelqu’un met un doigt sur sa bouche. Tout l’étage se met à marcher sur la pointe des pieds.')
  ]
};

// ---------- Les sept mécaniques communes ----------
// 1. Test ADN express : une seule cartouche.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le ruban de la sonnette', item: 'poire', delay: 12, cost: 10, power: 'morgue',
    intro: 'L’automate de l’hôpital n’a plus qu’une seule cartouche. Il peut comparer la salive du ruban gris à **une seule personne** : résultat en 12 minutes. Le ruban a été coupé avec les dents, quelques heures plus tôt.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez le bas de la trappe à linge.',
    candidates: [
      { id: 'thibaud', name: 'Thibaud Lannoy', sub: 'Responsable technique (a une clé de la lingerie)', match: true, sets: ['adn_thibaud'], result: '**Correspondance.** C’est la salive de Thibaud Lannoy. Il a refermé cette sonnette lui-même, cette nuit. Celle dont il disait qu’on les avait « toutes jetées ».' },
      { id: 'berenice', name: 'Bérénice Cassagne', sub: 'Cadre de nuit (son bureau est devant la trappe)', result: `${no} Bérénice Cassagne possède trois paires de ciseaux, rangées par taille.` },
      { id: 'sidonie', name: 'Sidonie Ravenel', sub: 'Lingère (a trouvé la sonnette)', result: `${no} L’automate signale des poils de chat, en grande quantité.` },
      { id: 'leila', name: 'Leïla Haddadi', sub: 'Infirmière de nuit', result: `${no} Leïla Haddadi coupe son ruban avec les doigts, d’un coup sec. Question de métier.` },
      { id: 'jocelyn', name: 'Jocelyn Quintin', sub: 'Brancardier', result: `${no} Jocelyn Quintin a demandé si la machine allait bien.` },
      { id: 'edmond', name: 'Edmond Maillard', sub: 'Malade de la chambre 14', result: `${no} Et ce ne sont pas ses dents. Elles sont dans un verre.` }
    ] }
];

// 2. Réalité augmentée : la lingerie, à 1 h 47.
export const ar = [
  { id: 'lingerie', act: 2, title: 'Réalité augmentée — la lingerie, à 1 h 47', w: 3000, h: 1000, vw: 1000, fov: 120, at: 'Reconstitution d’après les traces — vendredi 12 décembre, 01:47', atShort: 'À 1 h 47',
    intro: 'Vous êtes debout au milieu de la pièce sans numéro. Pointez votre téléphone (ou faites glisser), et passez d’aujourd’hui à 1 h 47. Les draps n’ont pas bougé. Presque pas.',
    now: { ill: 'pn_ar', params: { t: 'now' } }, then: { ill: 'pn_ar', params: { t: 'then' } },
    hot: [
      { id: 'tableau', x: 640, y: 460, r: 84, key: true, label: 'Le vieux tableau', text: 'Elle l’a décroché, retourné, et posé contre les étagères. **C’est l’arrière qu’elle regardait**, pas le devant.', sets: ['ar_tableau'] },
      { id: 'robe', x: 960, y: 520, r: 90, key: true, label: 'Une robe de chambre rouge', text: 'Philomène Garrigue est debout. Les traces de ses pantoufles sont tournées vers la porte : **elle parlait à quelqu’un, sans reculer.** Elle n’avait pas peur.', sets: ['ar_robe'] },
      { id: 'pompe', x: 1230, y: 500, r: 60, key: true, label: 'Ginette', text: 'La perfusion est à côté d’elle. Le compteur affiche **574 ml**. Il ne changera plus.', sets: ['ar_pompe'] },
      { id: 'carton', x: 1540, y: 570, r: 60, key: true, label: 'Un carton, par terre', text: 'Il est encore là, à 1 h 47. « TECHNIQUE — PAS TOUCHE ». Vingt minutes plus tard, il ne restera qu’un rectangle sans poussière. **On est venu pour lui.**', sets: ['ar_carton'] },
      { id: 'radiateur', x: 1880, y: 560, r: 86, key: true, label: 'Le radiateur', text: 'Trois pas derrière elle. De la fonte, du crème, un coin bien dur. **Trop lourd pour qu’on l’enlève, en 1994.**', sets: ['ar_radiateur'] },
      { id: 'silhouette', x: 2280, y: 470, r: 96, key: true, label: 'Dans la porte', text: 'Quelqu’un est entré avec une clé. De grandes chaussures, avec de la poussière de peinture blanche. **On ne voit pas son visage.** On voit qu’il regarde le carton.', sets: ['ar_silhouette'] }
    ] }
];

// 3. Plan 3D : trouver par où l'on est passé.
const KEY = ['thibaud', 'sidonie'];
export const plan3d = [
  { id: 'hopital', act: 2, title: 'L’hôpital en 3D', w: 600, h: 400,
    intro: 'Faites tourner le bâtiment. En rouge, la terrasse, seul endroit filmé. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses clés et ses portes.',
    labels: { legend: 'filmé par la caméra de la terrasse', avoid: 'sans passer devant la caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé', hub: 'Tourner l’hôpital : chambres, portes, clés et caméra' },
    floors: [{ id: 'sous', name: 'Sous-sol' }, { id: 'etage', name: 'Troisième étage' }, { id: 'toit', name: 'Terrasse' }],
    rooms: [
      { id: 'chambre9', floor: 'etage', name: 'Chambre 9', short: '9', x: 12, y: 60, w: 72, h: 124 }, { id: 'chambre10', floor: 'etage', name: 'Chambre 10', short: '10', x: 90, y: 60, w: 72, h: 124 }, { id: 'chambre11', floor: 'etage', name: 'Chambre 11', short: '11', x: 168, y: 60, w: 72, h: 124 },
      { id: 'chambre12', floor: 'etage', name: 'Chambre 12', short: '12', x: 246, y: 60, w: 86, h: 124 }, { id: 'lingerie', floor: 'etage', name: 'Lingerie (sans numéro)', short: 'Lingerie', x: 338, y: 60, w: 62, h: 124, blind: true }, { id: 'chambre14', floor: 'etage', name: 'Chambre 14', short: '14', x: 406, y: 60, w: 82, h: 124 },
      { id: 'couloir', floor: 'etage', name: 'Couloir', short: 'Couloir', x: 12, y: 190, w: 476, h: 36, blind: true },
      { id: 'poste', floor: 'etage', name: 'Poste de soins', short: 'Poste', x: 12, y: 232, w: 110, h: 100 }, { id: 'garde', floor: 'etage', name: 'Salle de garde', short: 'Garde', x: 128, y: 232, w: 98, h: 100 }, { id: 'bureau', floor: 'etage', name: 'Bureau de la cadre', short: 'Cadre', x: 232, y: 232, w: 98, h: 100 },
      { id: 'monte', floor: 'etage', name: 'Monte-lits', short: 'Monte-lits', x: 336, y: 232, w: 72, h: 100 }, { id: 'escalier', floor: 'etage', name: 'Escalier de service', short: 'Escalier', x: 414, y: 232, w: 74, h: 100, blind: true }, { id: 'pediatrie', floor: 'etage', name: 'Pavillon des enfants', short: 'Enfants', x: 500, y: 232, w: 88, h: 100 },
      { id: 'terrasse', floor: 'toit', name: 'Terrasse', short: 'Terrasse', x: 232, y: 190, w: 256, h: 142, cam: true },
      { id: 'atelier', floor: 'sous', name: 'Atelier technique', short: 'Atelier', x: 336, y: 190, w: 152, h: 142, blind: true }, { id: 'buanderie', floor: 'sous', name: 'Buanderie', short: 'Buanderie', x: 150, y: 190, w: 180, h: 142 }
    ],
    doors: [
      ...[['chambre9', 48], ['chambre10', 126], ['chambre11', 204], ['chambre12', 289], ['chambre14', 447]].map(([r, x]) => ({ id: 'd_' + r, floor: 'etage', a: 'couloir', b: r, x, y: 187, who: 'all', label: 'Porte de la chambre ' + r.replace('chambre', '') })),
      { id: 'd_lin', floor: 'etage', a: 'couloir', b: 'lingerie', x: 369, y: 187, who: KEY, label: 'Porte sans numéro (clé)', note: 'deux clés en service ; elle se referme toute seule' },
      { id: 'd_pos', floor: 'etage', a: 'couloir', b: 'poste', x: 67, y: 229, who: 'all', label: 'Porte du poste de soins' }, { id: 'd_gar', floor: 'etage', a: 'couloir', b: 'garde', x: 177, y: 229, who: 'all', label: 'Porte de la salle de garde' }, { id: 'd_bur', floor: 'etage', a: 'couloir', b: 'bureau', x: 281, y: 229, who: 'all', label: 'Porte du bureau de la cadre' },
      { id: 'd_mon', floor: 'etage', a: 'couloir', b: 'monte', x: 372, y: 229, who: 'all', label: 'Porte du monte-lits' }, { id: 'd_esc', floor: 'etage', a: 'couloir', b: 'escalier', x: 451, y: 229, who: 'all', label: 'Porte de l’escalier de service' },
      { id: 'd_cou', floor: 'etage', a: 'escalier', b: 'pediatrie', x: 494, y: 282, who: 'all', label: 'La cour, jusqu’au pavillon des enfants' },
      { id: 'd_ter', floor: 'toit', a: 'monte', b: 'terrasse', x: 372, y: 282, who: 'all', label: 'Monte-lits, arrêt terrasse' },
      { id: 'd_ate', floor: 'sous', a: 'escalier', b: 'atelier', x: 451, y: 282, who: 'all', label: 'Bas de l’escalier de service' }, { id: 'd_bua', floor: 'sous', a: 'atelier', b: 'buanderie', x: 333, y: 261, who: 'all', label: 'Porte de la buanderie' },
      { id: 'd_tra', floor: 'sous', a: 'couloir', b: 'buanderie', x: 281, y: 210, who: [], label: 'Trappe à linge', note: 'une sonnette y passe, un drap aussi, pas une personne' }
    ],
    cams: [{ floor: 'toit', x: 240, y: 198, cone: 'M240,198 L484,210 L484,328 L262,328 Z' }],
    people: [
      { id: 'thibaud', name: 'Thibaud Lannoy' }, { id: 'sidonie', name: 'Sidonie Ravenel' }, { id: 'leila', name: 'Leïla Haddadi' }, { id: 'berenice', name: 'Bérénice Cassagne' }, { id: 'jocelyn', name: 'Jocelyn Quintin' }, { id: 'anouk', name: 'Dr Anouk Peyrac' }
    ],
    finds: [
      { id: 'f_thibaud', who: 'thibaud', from: 'atelier', to: 'lingerie', avoid: true, sets: ['plan_thibaud'], label: 'De l’atelier à la porte sans numéro, sans caméra', text: 'Quatre minutes par l’escalier de service, une minute de couloir (A04). Il a une clé (A06). L’ascenseur ne note rien, puisqu’il ne l’a pas pris (B04).' },
      { id: 'f_sidonie', who: 'sidonie', from: 'buanderie', to: 'lingerie', avoid: true, sets: ['plan_sidonie'], label: 'De la buanderie à la porte sans numéro, sans caméra', text: 'Six minutes, et elle a une clé (A06). Le passage existe. Il reste à savoir où elle était à 1 h 47 : quelqu’un, à la radio, doit le savoir (B12).' },
      { id: 'f_leila', who: 'leila', from: 'poste', to: 'lingerie', avoid: true, none: true, sets: ['plan_leila'], label: 'Leïla Haddadi ne peut pas entrer dans la lingerie', text: 'Elle n’a pas de clé (A06). Et à 1 h 47, elle comptait des comprimés devant une caméra (B12).' },
      { id: 'f_jocelyn', who: 'jocelyn', from: 'terrasse', to: 'lingerie', avoid: false, none: true, sets: ['plan_jocelyn'], label: 'Jocelyn Quintin ne peut pas entrer dans la lingerie', text: 'Pas de clé (A06), et l’ascenseur est resté en haut avec lui (B04).' },
      { id: 'f_trappe', who: 'berenice', from: 'bureau', to: 'lingerie', avoid: true, none: true, sets: ['plan_berenice'], label: 'Bérénice Cassagne n’a pas de clé de la lingerie', text: 'Elle est à deux portes de là, mais elle ne peut pas entrer (A06). En revanche, la trappe à linge est juste devant son bureau (A04). Une sonnette y passe très bien.' }
    ] }
];

// 4. Appel de la juge : réponses pressées, conséquences immédiates.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la juge', ...JU,
    intro: [L('perpetue', 'Solers. J’ai trois questions, un chat, et une voiture en bas de l’hôpital avec le moteur allumé. Allez-y. Je prends des notes sur le dos du chat.')],
    outro: [L('perpetue', 'Bien. Continuez. … Une chose encore. Une femme qui veille quarante et un ans ne se lève pas la nuit pour rien. Cherchez ce qu’elle voulait voir. Pas seulement ce qu’elle a vu.')],
    questions: [
      { q: 'L’heure. À quelle heure Philomène Garrigue est-elle morte ?',
        opts: [
          { t: 'À 3 h 12, quand elle a sonné.', min: 15, reply: [L('perpetue', 'Elle a sonné, et la balance n’a rien senti ? Même mon chat fait bouger une balance. Recomptez. Vous perdez un quart d’heure.')], fx: 'il faut tout recompter' },
          { t: 'À 1 h 47. La pompe s’est arrêtée à 574 millilitres.', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('perpetue', '1 h 47. Donc, à 3 h 12, quelqu’un a sonné à la place d’une morte. … C’est la chose la plus triste que j’aie écrite cette année.')], fx: '+3 pts' },
          { t: 'À 1 h 29, quand elle s’est levée.', pts: 5, reply: [L('perpetue', 'On ne meurt pas en se levant. On meurt quelque part. Vérifiez.')] }
        ] },
      { q: 'Le lieu. J’écris « chambre 12 » ?',
        opts: [
          { t: 'Non : la porte sans numéro. L’ancienne chambre 13.', ok: true, gain: 3, sets: ['chef_lieu'], reply: [L('perpetue', 'Une chambre qui n’existe pas. Mon formulaire a une case « numéro ». Je vais écrire à la main.')], fx: '+3 pts' },
          { t: 'Oui, contre le cadre du lit.', pts: 5, reply: [L('perpetue', 'La légiste m’a parlé de fonte. Trouvez-moi de la fonte dans cette chambre.')] },
          { t: 'Le couloir, sans doute.', pts: 5, reply: [L('perpetue', '« Sans doute » n’est pas un lieu.')] }
        ] },
      { q: 'La dernière. La voiture attend Leïla Haddadi. Je la fais monter maintenant ?',
        opts: [
          { t: 'Oui, par prudence.', pts: 8, reply: [L('perpetue', 'Par prudence. C’est ce qu’on a dit en août. Réfléchissez encore.')] },
          { t: 'Non : à 1 h 47, elle comptait des comprimés en vidéo. Rendez-lui son téléphone.', ok: true, gain: 3, min: -10, sets: ['leila_libre'], reply: [L('perpetue', 'Trente-neuf minutes devant une caméra, à compter des pilules en chantant. Je n’ai jamais vu un alibi aussi ennuyeux. C’est le meilleur genre. Je renvoie la voiture, et je vous rends dix minutes.')], fx: 'Leïla Haddadi devient joignable, et vous regagnez dix minutes' },
          { t: 'On verra à 8 h.', pts: 2, reply: [L('perpetue', 'À 8 h, on aura lavé les sols. C’est maintenant, qu’il faut voir.')] }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones.
const WP = [['atelier', 'Atelier technique'], ['buanderie', 'Buanderie'], ['couloir', 'Couloir du troisième'], ['lingerie', 'Lingerie'], ['chambre12', 'Chambre 12'], ['poste', 'Poste de soins'], ['bureau', 'Bureau de la cadre']];
export const walk = [
  { id: 'nuit', act: 3, title: 'Reconstitution avec les téléphones : 1 h 36 – 2 h 12', scale: 2, start: '01:36', end: '02:12',
    intro: 'Les deux personnes qui ont une clé de la lingerie, et Leïla Haddadi, que tout le monde accuse. Les trajets prennent le temps du plan (A04) : quatre minutes d’escalier, une minute de couloir.',
    cast: [{ id: 'thibaud', name: 'Thibaud Lannoy' }, { id: 'sidonie', name: 'Sidonie Ravenel' }, { id: 'leila', name: 'Leïla Haddadi' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { thibaud: 'atelier', sidonie: 'buanderie', leila: 'poste' },
    tests: [
      { id: 't_thibaud', c: 'thibaud', goal: true, sets: ['walk_thibaud'], title: 'Thibaud Lannoy peut-il quitter l’atelier à 1 h 36, être dans la lingerie à 1 h 47, dans la chambre 12 à 1 h 56, et rallumer son compresseur à 2 h 08 ?',
        need: [{ at: '01:47', place: 'lingerie' }, { at: '01:56', place: 'chambre12' }, { at: '02:08', place: 'atelier' }],
        okText: 'Possible, et sans croiser une caméra. Il arrive à 1 h 41 : il lui reste six minutes, dans la lingerie, avec une dame qui rit. Six minutes pour l’écouter.', koText: 'Pas réalisé dans cette scène : montez tout de suite, soyez dans la lingerie avant 1 h 47, dans la chambre 12 à 1 h 56, puis redescendez avant 2 h 08.' },
      { id: 't_sidonie', c: 'sidonie', goal: false, title: 'Sidonie Ravenel peut-elle répondre à la radio dans la buanderie à 1 h 44, et être dans la lingerie à 1 h 47 ?',
        need: [{ at: '01:44', place: 'buanderie' }, { at: '01:47', place: 'lingerie' }],
        okText: 'Possible ?', koText: 'Impossible : il faut six minutes, et elle est restée à l’antenne jusqu’à 1 h 51. À 1 h 47, elle répondait « Oulan-Bator ». Sidonie Ravenel est innocente. Et imbattable.' },
      { id: 't_leila', c: 'leila', goal: false, title: 'Leïla Haddadi peut-elle compter des comprimés au poste à 1 h 46, être dans la lingerie à 1 h 47, et de nouveau au poste à 1 h 48 ?',
        need: [{ at: '01:46', place: 'poste' }, { at: '01:47', place: 'lingerie' }, { at: '01:48', place: 'poste' }],
        okText: 'Possible ?', koText: 'Impossible : il faut deux minutes à l’aller, deux au retour, et la pharmacienne ne l’a pas quittée des yeux. Leïla Haddadi est innocente. Il faudra le lui dire plusieurs fois.' }
    ] }
];

// 6. Suspect qui craque en direct.
export const crack = [
  { id: 'thibaud', act: 3, suspect: 'thibaud', title: 'Interrogatoire filmé : Thibaud Lannoy', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le poste de soins, une caméra, un tabouret qui ne grince plus. Thibaud Lannoy sourit, comme on sourit quand on vient pour une fuite d’eau. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit.',
    sets: ['thibaud_aveu', 'thibaud_compresseur', 'thibaud_releve', 'thibaud_carte'],
    deck: [['C08', 'Le formulaire de juin'], ['C06', 'Le compteur de l’atelier'], ['B13', 'Le bon de prêt'], ['C03', 'Le relevé de compte'], ['adn_thibaud', 'Résultat du test ADN'], ['A09', 'La balance du lit 12'], ['C07', 'L’essai des soixante sonnettes'], ['B04', 'Le journal du monte-lits'],
      ['C04', 'Le vieux tableau'], ['B10', 'Une sonnette dans le linge'], ['C12', 'La caméra de la terrasse'], ['C13', 'Les autres machines'], ['C11', 'Le journal de 1979']],
    early: [L('thibaud', 'Attendez, je n’ai pas fini. On ne démonte pas une machine qui tourne.')],
    late: [L('sys', 'Trop tard : il a déjà changé de sujet, avec une blague. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Cette nuit, j’avais vingt roues à regonfler. C’est long, et ça fait un bruit épouvantable.', lie: 'Mon compresseur a tourné sans s’arrêter, jusqu’à trois heures. Je ne l’ai pas quitté.', proof: ['C06'],
        bad: [L('thibaud', 'C’est très intéressant. Mais je vous parlais de mes roues.')] },
      { pre: 4, window: 9, pre_t: 'Le mois d’août, on m’en parle tout le temps. Pauvre monsieur Vigier. Je n’étais pas là.', lie: 'J’étais en Corse. Du premier au vingt. Les pieds dans l’eau.', proof: ['C03'],
        bad: [L('thibaud', 'Je ne vois pas le rapport avec la plage.')] },
      { pre: 4, window: 9, pre_t: 'Cette vieille sonnette, dans le linge, c’est une antiquité. On les a toutes jetées en juin.', lie: 'Je ne l’ai jamais eue entre les mains. Je ne sais même pas comment on change le numéro.', proof: ['C07', 'adn_thibaud'],
        bad: [L('thibaud', 'Ça, ce n’est pas une sonnette. Je m’y connais.')] }
    ],
    confession: [
      L('thibaud', '… Je répare des choses. C’est tout ce que je sais faire. J’avais des dettes. Un lot de sonnettes, neuf cents euros. Je les ai essayées, chez moi. Elles sonnaient presque toutes. Presque. J’ai repeint. J’ai signé avec un tampon. Je me suis dit : celles qui ne marchent pas, je les remplacerai, petit à petit.'),
      L('thibaud', 'Le 9 août, je venais changer celle de la 9. J’avais la bonne dans ma poche. L’ancienne. Je suis arrivé une heure et demie trop tard. J’ai vu la petite Haddadi dans le couloir, qui disait : « Il n’a pas sonné, il n’a pas sonné. » J’ai pris un café. Je suis reparti. La sonnette est restée dans ma poche.'),
      L('thibaud', 'Cette nuit, la vieille dame riait. Elle me racontait son histoire. Elle disait : « Pendant cinquante ans, j’ai cru que c’était moi. » Et je pensais à Leïla. Je vous jure que j’y pensais. J’allais parler, je crois. Et puis elle a vu le carton. Elle a dit : « Oh, mon petit. » Comme si c’était à moi qu’il était arrivé quelque chose.'),
      L('thibaud', 'Je l’ai poussée pour passer. J’ai refait son lit. Je ne sais pas faire un lit. … Il y en a encore douze qui ne marchent pas. La liste est sur le mur de l’atelier. S’il vous plaît, commencez par la 31 : c’est une petite fille.')
    ] }
];
