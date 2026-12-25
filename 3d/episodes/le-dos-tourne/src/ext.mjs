// Le dos tourné — contenu connecté : rôles, téléphone, carte, scellés, laboratoire, preuves en 3D, écoutes, relevé bancaire,
// examen du corps, messages, journal télévisé, confrontations, interrogatoire filmé, procès, carnet, deux femmes, test ADN.
// Les scènes, la réalité augmentée, le plan, les reconstitutions et le film sont dans nuit.mjs.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
// Attention : la carte est publique en entier, textes de tous les actes compris. Elle ne dit donc rien de la solution.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  benedicte: { pitch: 1.02, rate: 1.0 }, augustin: { pitch: 0.76, rate: 0.9 }, ismael: { pitch: 1.08, rate: 1.05 }, rodrigue: { pitch: 0.8, rate: 0.95 },
  marguerite: { pitch: 1.0, rate: 0.86 }, farah: { pitch: 1.16, rate: 1.08 }, cyprien: { pitch: 0.9, rate: 1.0 },
  vauthier: { name: 'Régine Vauthier, commandante', pitch: 0.92, rate: 1.02 },
  lafourcade: { name: 'Brigadière Quitterie Lafourcade', pitch: 1.06, rate: 1.06 },
  malzac: { name: 'Dr Hector Malzac, médecin légiste', pitch: 0.84, rate: 1 },
  dargent: { name: 'Perrine Dargent, laboratoire', pitch: 1.16, rate: 1.08 },
  edmee: { name: 'Edmée Escoffier', pitch: 1.04, rate: 0.94 },
  aissata: { name: 'Aïssata Diop, Toulouse', pitch: 1.14, rate: 0.98 }, lucienne: { name: 'Lucienne Chabert', pitch: 0.96, rate: 0.92 }, pauline: { name: 'Pauline Bonnefoy', pitch: 1.1, rate: 1.02 },
  gaston: { name: 'Gaston Ribeiro, Café de la Gare', pitch: 0.72, rate: 0.94 }, lilas: { name: 'Lilas Doucet, fleuriste', pitch: 1.12, rate: 0.96 },
  santos: { name: 'Élie Santos, « Le Courrier de Corvanne »', pitch: 0.98, rate: 1.1 }, rossignol: { name: 'Mme veuve Rossignol, 84 ans', pitch: 1.3, rate: 0.9 },
  haddou: { name: 'M. Haddou, opticien', pitch: 0.88, rate: 1.04 }, vanier: { name: 'Horlogerie Vanier, Besançon', pitch: 0.8, rate: 0.9 },
  avocat: { name: 'Me Hilaire Berthier', pitch: 0.84, rate: 0.98 }, maubert: { name: 'Corinne Maubert (Télé Grande Couronne)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'donner le signal de la fouille du coffre (5 minutes), signer l’entrée des zones interdites et diriger le plan en relief.',
      brief: 'Vous tenez le plan et la lampe. La commandante vous a dit : « Vous, au moins, vous avez le sens de l’orientation. » Vous n’avez pas osé répondre.',
      secret: 'Cyprien Montfort prend une photo à chaque pot de départ, pour son dossier. Il vous a envoyé celle de jeudi. Elle est de **20 h 09**. Ils sont six devant l’écran, et c’est lui qui tient l’appareil. Cinq lèvent leur verre. **Le sixième a déjà posé le sien, et il tourne le dos à tout le monde : il regarde l’escalier.** On ne voit pas son visage.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'regarder avec le médecin légiste pendant l’examen, faire les prélèvements, lancer le test ADN.',
      brief: 'Vous savez ce que pèse un cheveu, et combien de temps refroidit un café. Vous seul pouvez lancer l’unique test ADN.',
      secret: 'Le docteur Malzac ne l’a pas mis dans son rapport, parce que ce n’est pas de la médecine. **« Ses lunettes étaient propres. Beaucoup trop propres. On l’a traînée sur un carrelage, et il n’y a pas une trace de doigt sur les verres. Celui qui les lui a posées sur le nez les a d’abord essuyées. »** Il a ajouté : « J’en porte depuis l’âge de neuf ans. On fait ce geste-là sans y penser. Les autres n’y pensent jamais. »' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur de guichet', power: ['proximite'], powerText: 'recevoir les confidences des employés et des clients.',
      brief: 'On vous raconte tout, à condition que vous ayez l’air d’attendre votre tour. Vous avez un ticket dans la poche. Le numéro 215.',
      secret: 'À 3 h, vous avez réveillé Mme Sourdeval, qui tient le club de tarot de Corvanne. Tout le Comptoir y joue, le mardi soir. Elle n’a dit du mal de personne. Elle vous a seulement donné un renseignement, « de joueur à joueur ». **« Avec Augustin, je gagne toujours. Quand il a du jeu, il ne bouge pas. Quand il n’en a pas, et qu’il annonce quand même, il remonte ses lunettes. »** Au téléphone de service, on voit les gens. Regardez bien ses mains.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les images, les écoutes et les comptes.',
      brief: 'Vous lisez les relevés de compte comme d’autres lisent des lettres d’amour. Ce sont parfois les mêmes.',
      secret: 'Dans les vieux tickets du Comptoir, vous en avez trouvé un qui ne sert à rien. **Jeudi 13 novembre 2025, 8 h 40 : vingt roses, payées en pièces, par un employé. Sur la carte : « Pardon pour hier. Papa. »** Vous avez appelé la fleuriste, Lilas Doucet, au 02 61 91 30 08. Elle s’en souvient très bien, et elle ne veut pas vous dire qui c’était. « Je lui devais quelque chose, a-t-elle dit. Maintenant, je ne lui dois plus rien. C’est pire. » Et elle a raccroché.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '28:30', minutes: 240, label: 'La porte forte s’ouvre à 8 h 30', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 8 h 30, l’heure où les portes s’ouvrent et où 214 clients descendent au sous-sol, avec des événements (appel de la commandante, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 8 h 30, la minuterie arrive à zéro. La porte forte s’ouvre, et celle de la rue aussi : les sept témoins s’en vont, et 214 clients entrent. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 8 h 30',
  end: { short: 'Les portes sont ouvertes', label: 'Accusation après 8 h 30', penalty: 15, text: 'Votre accusation est arrivée après 8 h 30. Les portes étaient ouvertes, et 214 clients descendaient déjà l’escalier de marbre. Mais au sous-sol, personne n’a pu passer : le sas ne prend qu’une personne à la fois, et la brigadière Lafourcade était dedans. Elle cherchait la sortie. Elle l’a cherchée pendant vingt-cinq minutes, dans deux mètres carrés. « Prenez votre temps, a-t-elle dit à la radio. Je sens que je brûle. »' }
};

// ---------- Mémoire entre épisodes ----------
// Les enquêtes du jeu d'origine sont lues sur le téléphone, sans jamais y écrire (clés « c1 », « c4 »…).
const CLASSIC = [['La Neuvième Source', 1, 'ns'], ['La Nuit des Automates', 4, 'na'], ['Personne n’a sonné', 15, 'ps'], ['La Dame du pont huit', 16, 'dp']];
export const memory = {
  intro: 'Vous venez d’un autre dossier ? Ici, on en a entendu parler. Si vous l’avez joué sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici. Ce n’est pas obligatoire.',
  eps: [{ ep: '1', storage: 'ns3d-gn', title: '« Sous tous les angles », épisode 1 — Grandeur nature' }, { ep: '2', storage: 'ns3d-qt', title: '« Sous tous les angles », épisode 2 — Un quart de tour' },
    ...CLASSIC.map(([t, n, storage]) => ({ ep: 'c' + n, storage, title: `« La Neuvième Source », épisode ${n} — ${t}` }))],
  bonus: [{ if: 'ep2:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5, reco: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Carte : la banque, la nuit ----------
export const map = {
  title: 'Le Comptoir Saint-Éloi, cette nuit', set: 'comptoir', props: {},
  help: 'La brigadière Lafourcade est sur place, caméra à la main. Touchez un lieu : elle y va, presque toujours du premier coup, et vous y êtes avec elle.',
  go: 'Y aller avec la brigadière', here: 'Vous y êtes, en vidéo',
  places: [
    { id: 'hall', name: 'Le hall', short: 'Hall', icon: '◷', sub: 'Une pendule, un miroir, un fauteuil rouge', pieces: ['A03', 'A06', 'A10', 'C09', 'C10', 'C12', 'C13'],
      desc: 'Du marbre, du laiton, et un silence d’église. Sous la galerie, les néons de veille bourdonnent tout bas. Une pendule sans chiffres d’un côté, un très grand miroir de l’autre. Sur le dossier du fauteuil rouge, une carte est épinglée : « Ne pas réveiller. M. Desormeaux, 02 61 91 07 81. »',
      actions: [
        { id: 'verres', label: 'Compter les verres', name: 'Huit verres', kind: 'meet', when: { act: 1 }, sets: ['huit_verres'], feed: 'a compté les verres du pot de départ',
          lines: [L('lafourcade', 'Sept verres vides. Et un huitième, plein, posé tout seul devant l’écran de la caméra.'), L('benedicte', 'Ne le débarrassez pas, s’il vous plaît.'), L('narr', 'Les bulles sont parties. **On trinquait avec quelqu’un que l’on ne voyait pas, et personne n’a trouvé cela étrange.**')] },
        { id: 'verre', label: 'S’agenouiller sur le plancher de verre', name: 'Sous leurs pieds', kind: 'meet', when: { act: 2 }, sets: ['sous_leurs_pieds'], feed: 's’est agenouillée sur le plancher de verre du hall',
          lines: [L('lafourcade', 'C’est du verre dépoli, épais comme un dictionnaire. On voit de la lumière, en dessous, et c’est tout. Attendez. Je mets la main.'), L('narr', 'Quand quelqu’un passe dans le couloir, il y a une ombre, toute petite, qui nage sous le verre. **Jeudi, à 20 h 10, sept personnes regardaient un écran. Elles étaient debout sur ce carré de verre, et aucune n’a baissé les yeux.**')] },
        { id: 'fauteuil', label: 'S’asseoir dans le fauteuil rouge', name: 'Le fauteuil rouge', kind: 'meet', when: { act: 3 }, sets: ['hall_fauteuil'], feed: 's’est assise dans le fauteuil rouge',
          lines: [L('lafourcade', 'On y est très bien. On enfonce un peu. … Quelle heure est-il ? [Elle lève la tête. Elle regarde sa montre. Elle relève la tête.] Ah.'), L('narr', 'Elle se lève, elle fait le tour du fauteuil, elle se rassied. **Elle est la seule personne de cette banque à ne pas être surprise : elle se trompe de sens tous les jours.**')] }
      ] },
    { id: 'guichets', name: 'Les guichets', short: 'Guichets', icon: '▤', sub: 'Trois grilles, trois paniers, un tube', pieces: ['A08', 'A09', 'A12', 'A13', 'B08', 'B14'],
      desc: 'Trois guichets de laiton, et une seule chaise qui grince. Sous la vitre du guichet 3, une carte : « Farah Nasri, 06 39 98 34 26. Si c’est urgent, respirez d’abord. » À côté, la bouche du tube pneumatique.',
      actions: [
        { id: 'tube', label: 'Parler dans le tube', name: 'Un cornet', kind: 'meet', when: { act: 1 }, sets: ['tube_essai'], feed: 'a parlé dans le tube pneumatique',
          lines: [L('lafourcade', '[Très près du tube.] Il y a quelqu’un ?'), L('narr', 'Sa voix descend de six mètres, et elle ressort au sous-sol, si nette que l’on se retourne.'), L('ismael', 'Vous voyez ? On s’entend mieux par le tube qu’au téléphone. **Edmée le savait. En bas, elle nous écoutait compter.**')] },
        { id: 'pull', label: 'Demander à Ismaël Diop de plier un pull', name: 'Un pull', kind: 'meet', when: { act: 2 }, sets: ['pull_plie'], feed: 'a demandé à Ismaël Diop de plier un pull',
          lines: [L('narr', 'Il plie une manche. Il plie l’autre. La première se rouvre. Il appuie dessus avec le coude. Il recule, pour voir.'), L('lafourcade', 'C’est fini ?'), L('ismael', 'C’est mon meilleur.'), L('narr', '**On dirait un accident.**')] },
        { id: 'boite', label: 'Ouvrir la boîte à biscuits jusqu’au fond', name: 'Onze billets', kind: 'meet', when: { act: 3, flag: 'farah_proxima' }, sets: ['onze_billets'], feed: 'a ouvert la boîte à biscuits de Farah Nasri jusqu’au fond',
          lines: [L('narr', 'Sous les billets d’Edmée Escoffier, il y en a onze autres, d’une écriture pressée. Ils commencent tous par : « Edmée, il faut que je vous dise. » Aucun ne va jusqu’à la troisième ligne.'), L('farah', 'Le onzième, je l’avais presque fini. [Un temps.] **C’est long, un tube, quand on n’a rien mis dedans.**')] }
      ] },
    { id: 'conseil', name: 'Le bureau des conseillers', short: 'Conseillers', icon: '✎', act: 2, sub: 'Quatre bureaux, une plante', pieces: ['C01', 'C03'],
      lock: { flag: 'z:pendule', text: 'Derrière cette porte, il y a les dossiers de toute la ville. Le juge veut bien que l’on entre, mais il demande une raison écrite. Vous n’en aurez pas avant l’acte III, et il faudra d’abord remettre un témoignage à l’endroit (énigme de l’acte III).' },
      desc: 'Quatre bureaux, une seule plante, et elle va très bien. On y vient pour un prêt, on repart avec un café. Sur l’étagère, deux tasses, un nom sur chacune.',
      actions: [
        { id: 'tiroir', label: 'Ouvrir le tiroir du bas', name: 'Le tiroir du bas', kind: 'meet', when: { act: 3 }, sets: ['tiroir_souvenirs'], feed: 'a ouvert un tiroir, au bureau des conseillers',
          lines: [L('narr', 'Pas un dossier. Une photo du bibliobus, découpée dans le journal. Le programme d’un concert de piano. Le faire-part d’un diplôme d’infirmière. Un sachet de boulangerie, plié en quatre.'), L('lafourcade', 'Il garde des souvenirs de ses clients ?'), L('narr', '**Il ne leur demandait pas leur argent. Il regardait, de loin, ce qu’ils en avaient fait.**')] },
        { id: 'fenetre', label: 'Regarder par la fenêtre', name: 'L’autre trottoir', kind: 'meet', when: { act: 3 }, sets: ['autre_trottoir'], feed: 'a regardé par la fenêtre des conseillers',
          lines: [L('lafourcade', 'On voit la rue de la Gare. En face, il y a un café, déjà allumé. Devant, le trottoir est tout usé.'), L('narr', 'Et de l’autre côté de la place, dans la pelouse, il y a un petit chemin de terre, large comme deux chaussures. Il part de la banque, il fait un grand détour, et il ressort après le café. **Quelqu’un marche quatre cents mètres de plus, tous les jours, depuis des années, pour ne pas passer devant.**')] }
      ] },
    { id: 'galerie', name: 'La galerie', short: 'Galerie', icon: '▭', sub: 'Un balcon intérieur, un bureau pliant', pieces: ['B07'],
      desc: 'Un balcon intérieur, qui fait le tour du hall. Cyprien Montfort y a installé un bureau pliant. Sur sa mallette, une carte : « Groupe Proxima, délégué aux fermetures, 06 39 98 44 70. »',
      actions: [
        { id: 'rampe', label: 'Se pencher à la rampe', name: 'Personne ne lève la tête', kind: 'meet', when: { act: 1 }, sets: ['galerie_rampe'], feed: 's’est penchée à la rampe de la galerie',
          lines: [L('lafourcade', 'D’ici, on voit tout : les guichets, le fauteuil, l’échelle de l’horloger. Je vais leur faire signe.'), L('narr', 'Elle agite les deux bras pendant une minute entière. En bas, sept personnes passent et repassent. **Personne ne lève la tête.**'), L('lafourcade', 'C’est vexant.')] },
        { id: 'appels', label: 'Emprunter le téléphone de Cyprien Montfort', name: 'Un appel assez long', kind: 'meet', when: { act: 1 }, sets: ['montfort_appel'], feed: 'a emprunté un téléphone, dans la galerie',
          lines: [L('lafourcade', 'Il me l’a prêté pour appeler la commandante. Je n’ai pas fait exprès de regarder. Enfin, pas tout de suite.'), L('narr', 'Jeudi soir, il a bien téléphoné au siège. **À 18 h 46, et pendant deux minutes.** Après cela, plus rien jusqu’à 20 h 15.')] },
        { id: 'jardin', label: 'Demander à voir la photo du jardin', name: 'Un mur', kind: 'meet', when: { act: 3, flag: 'cyprien_jardin' }, sets: ['mur_photo'], feed: 'a regardé la photo d’un jardin',
          lines: [L('narr', 'Un mur de briques, des salades, et neuf lettres lumineuses, toutes différentes. Il y en a une rouge, une en paillettes, une qui vient d’une banque de montagne et qui a encore de la neige.'), L('cyprien', 'Le soir, je les allume. Les voisins croient que c’est un restaurant. [Un temps.] **Une fois, quelqu’un est entré. On a mangé ensemble.**')] }
      ] },
    { id: 'direction', name: 'Le bureau de la direction', short: 'Direction', icon: '✉', sub: 'Bénédicte Castellan', pieces: ['B11', 'B13'],
      desc: 'Des dossiers rangés par taille, un téléphone fixe, une lampe qui n’éclaire que le sous-main. Sur la porte, une plaque de cuivre à laquelle il manque déjà une vis.',
      actions: [
        { id: 'cadre', label: 'Regarder le cadre, au mur', name: 'Face au mur', kind: 'meet', when: { act: 1 }, sets: ['cadre_retourne'], feed: 'a retourné un cadre, au bureau de la direction',
          lines: [L('lafourcade', 'Il y a un cadre accroché à l’envers. Je veux dire : face au mur. Je le retourne ?'), L('narr', '« Quand l’ordinateur dit non, on dit non. La Direction. » C’est imprimé, signé, et très bien encadré. **Sur le papier peint, le rectangle clair est plus vieux que le clou. Quelqu’un l’a mis dans ce sens-là exprès, il y a quelques mois.**')] },
        { id: 'corbeille', label: 'Regarder dans la corbeille', name: 'Trois brouillons', kind: 'meet', when: { act: 2 }, sets: ['corbeille_lettres'], feed: 'a regardé dans la corbeille de la direction',
          lines: [L('narr', '« Monsieur le Préfet, je suis bien vieille, et je suis bien en colère. » C’est écrit trois fois, avec trois écritures différentes. L’encre, elle, est toujours la même : du violet.'), L('lafourcade', 'Sur le bureau, il y a un stylo violet. … Je le remets où il était.')] },
        { id: 'plaque', label: 'Regarder la plaque de la porte', name: 'Une vis', kind: 'meet', when: { act: 3 }, sets: ['plaque_vis'], feed: 'a regardé la plaque de la direction',
          lines: [L('narr', 'Hier soir, il manquait une vis à la plaque. Ce matin, il en manque trois. **Sur le sous-main, elles sont rangées par taille.**'), L('benedicte', '[Elle referme le tiroir où il y a un tournevis.] C’est M. Montfort qui me l’a prêté. Il ne m’a pas demandé pourquoi. Il m’a seulement dit : « Doucement, à la fin. »')] }
      ] },
    { id: 'balcon', name: 'Le balcon de l’enseigne', short: 'Balcon', icon: '☼', sub: 'Zone interdite : signature du Chef d’équipe', pieces: ['B12'],
      lock: { role: 'chef', text: 'Zone interdite. Seul le Chef d’équipe peut signer l’entrée.' },
      desc: 'Une fenêtre qui ne devrait pas s’ouvrir, un rebord étroit, et de grandes lettres de verre, vues par derrière. D’ici, la banque se lit à l’envers.',
      actions: [
        { id: 'lettres', label: 'Compter les lettres', name: 'Un trou dans l’enseigne', kind: 'meet', when: { act: 1 }, sets: ['enseigne_compte'], feed: 'a compté les lettres de l’enseigne',
          lines: [L('lafourcade', 'Quinze, seize… Seize. Non, attendez, j’ai compté deux fois la même. … Seize.'), L('narr', 'Il devrait y en avoir dix-sept. À la place de celle qui manque, il y a quatre trous de vis, bien propres, et un fil enroulé avec soin. **Un voleur aurait tiré. Celui-là a dévissé.**')] },
        { id: 'rend', label: 'Laisser quelqu’un remettre la lettre', name: 'Dix-sept', kind: 'meet', when: { act: 3, flag: 'cyprien_jardin', item: 'lettre' }, sets: ['cyprien_rend'], feed: 'a laissé quelqu’un réparer l’enseigne',
          lines: [L('cyprien', '[Il tient la lettre à deux mains, comme une assiette trop pleine.] Le bleu avec le bleu. Voilà. La première vis est toujours la plus difficile. C’est aussi la dernière, d’habitude.'), L('narr', 'Un grésillement. En bas, sur la place, il fait encore nuit, et la queue fait déjà le tour du monument. Quelqu’un lève la tête. Puis un autre. **On applaudit, avec des gants.**'), L('cyprien', '… C’est la première fois que j’en remets une.')] }
      ] },
    { id: 'archives', name: 'Les archives', short: 'Archives', icon: '▥', sub: 'Cent vingt-trois ans de registres', pieces: ['B09', 'C08'],
      desc: 'Des registres, des cartons, une échelle sur des roues. Pas une fenêtre. Au fond, derrière une armoire, il paraît qu’il y a une station du tube. On l’a condamnée en 1998.',
      actions: [
        { id: 'cartons', label: 'Regarder les cartons que l’on fermait jeudi soir', name: 'Trois cartons', kind: 'meet', when: { act: 1 }, sets: ['cartons_jaunis'], feed: 'a regardé les cartons des archives',
          lines: [L('lafourcade', 'Farah Nasri dit qu’elle a fermé des cartons ici, pendant trois quarts d’heure. J’en trouve trois.'), L('narr', '**Sur les trois, le ruban adhésif a jauni.** Le rouleau est neuf, dans sa boîte, et on n’a pas encore trouvé le bout.')] },
        { id: 'station', label: 'Chercher la station condamnée', name: 'Derrière l’armoire', kind: 'meet', when: { act: 2 }, sets: ['station_ouverte'], feed: 'a ouvert une station du tube condamnée depuis 1998',
          lines: [L('lafourcade', '« Condamnée », cela veut dire que l’on a mis une armoire devant. J’ai poussé l’armoire. Ce n’était pas la bonne. J’ai poussé l’autre.'), L('narr', 'Il y a une bouche de laiton, un panier, et trente-six ans de poussière. Au milieu de la poussière, il y a une navette. **Elle, elle n’en a pas un grain.**'), L('lafourcade', 'Elle est lourde. Je n’y touche pas : il faut des gants, et quelqu’un qui sache à quoi cela sert.')] },
        { id: 'casier7', label: 'Chercher le casier 7 dans les registres', name: 'Octobre 1979', kind: 'meet', when: { act: 3 }, sets: ['registre_1979'], feed: 'a cherché le casier 7 dans les vieux registres',
          lines: [L('narr', '« Vendredi 12 octobre 1979. Casier 7, loué à Mlle Marguerite Lantier, vingt-six ans. » Dans la colonne « Objet du dépôt », on écrivait d’habitude « bijoux », ou « papiers ».'), L('lafourcade', 'Et là ?'), L('narr', '**« Des excuses. »** L’employé avait mis un point d’interrogation. Elle l’avait barré.')] }
      ] },
    { id: 'verriere', name: 'La passerelle de la verrière', short: 'Verrière', icon: '△', act: 2, sub: 'Sous le toit, au-dessus des lustres', pieces: ['B06'],
      lock: { flag: 'z:photo', text: 'Quarante centimètres de large, et onze mètres de vide de chaque côté. La brigadière Lafourcade est entrée par là, et elle a juré de ne pas y remonter sans une très bonne raison : commencez par demander à une photo d’où elle a été prise (énigme de l’acte II).' },
      desc: 'Un chemin de fer étroit, sous le toit de verre. Dessous, le dos des lustres. Dessous encore, tout petit, le hall. C’est par ici que la brigadière est entrée, hier soir, avec l’échelle des pompiers.',
      actions: [
        { id: 'choux', label: 'Regarder ce que l’on a laissé sur le rebord', name: 'Deux choux', kind: 'meet', when: { act: 2 }, sets: ['deux_choux'], feed: 'a trouvé un carton de pâtissier, tout en haut de la verrière',
          lines: [L('lafourcade', 'Un petit carton de la boulangerie Valois. Je l’ouvre d’une main. Je tiens la rampe avec l’autre, et avec les dents.'), L('narr', 'Deux choux à la crème, sur une serviette en papier. Ils ont gelé pendant la nuit. **Personne n’a mangé le deuxième, alors personne n’a mangé le premier.**')] },
        { id: 'aplomb', label: 'Regarder droit en bas', name: 'Juste en dessous', kind: 'meet', when: { act: 2 }, sets: ['verriere_echelle'], feed: 'a regardé droit en bas, depuis la verrière',
          lines: [L('lafourcade', 'Je regarde ? Je regarde. Une seconde. … Il y a la pendule, juste en dessous, et l’échelle de l’horloger, contre le mur.'), L('narr', 'De là-haut, on voit le sommet de l’échelle, et le sommet du crâne de celui qui est dessus. **Jeudi soir, à six mètres l’un de l’autre, deux personnes ont attendu. Aucune n’a appelé.**')] }
      ] },
    { id: 'atelier', name: 'L’atelier de l’horloger', short: 'Atelier', icon: '⚙', sub: 'Rodrigue Chabert', pieces: ['B01', 'B05'],
      desc: 'Au sous-sol, avant le sas. Des ressorts, des clés minuscules, une odeur d’huile et de café. Quarante petits tiroirs, quarante étiquettes, et tout est en ordre. Au plafond, la bouche d’un tube.',
      actions: [
        { id: 'etiquettes', label: 'Lire les étiquettes', name: 'Quarante étiquettes', kind: 'meet', when: { act: 1 }, sets: ['etiquettes_dessins'], feed: 'a voulu lire les étiquettes de l’atelier',
          lines: [L('lafourcade', 'Il n’y a rien d’écrit. Nulle part. Sur chaque tiroir, il y a un petit dessin : une vis, un ressort, une roue.'), L('rodrigue', 'C’est plus rapide.'), L('narr', 'Ils sont très beaux, ces dessins. On reconnaît même la marque des vis. **En vingt ans, personne ne lui a demandé pourquoi il dessinait.**')] },
        { id: 'boitevis', label: 'Regarder la boîte à vis', name: 'Du plus plié au moins plié', kind: 'meet', when: { act: 2, flag: 'rodrigue_lire' }, sets: ['billets_ranges'], feed: 'a regardé dans une boîte à vis, à l’atelier',
          lines: [L('narr', 'Dans la boîte marquée d’un petit cœur de laiton, il n’y a pas de vis. Il y a douze billets, un par semaine depuis septembre. Ils ne sont pas rangés par date.'), L('rodrigue', 'Ceux du dessus, on me les a lus une fois. Ceux du dessous, on me les a relus. [Il en lisse un avec le pouce.] **Celui-là, Edmée le connaissait par cœur.**')] },
        { id: 'soulever', label: 'Soulever la mallette', name: 'Au poids', kind: 'meet', when: { act: 3 }, sets: ['mallette_poids'], feed: 'a fait soulever une mallette à Rodrigue Chabert',
          lines: [L('rodrigue', '[Il ferme les yeux. Il la soulève de deux doigts.] Trois tournevis, la pince, l’huile, trois petites clés. Et trois cent soixante-dix grammes qui ne sont pas là.'), L('lafourcade', 'Vous l’avez su tout de suite ?'), L('rodrigue', 'Dans l’escalier. **Une chose qui manque, cela tire l’épaule de l’autre côté.**')] }
      ] },
    { id: 'sas', name: 'Le sas', short: 'Sas', icon: '⇥', sub: 'Deux portes, un badge, quatre minutes', pieces: ['A11'],
      desc: 'Deux portes de verre. Quand l’une s’ouvre, l’autre boude. Au plafond, un haut-parleur dit, toutes les dix secondes : « Merci de votre patience. »',
      actions: [
        { id: 'attendre', label: 'Passer le sas, comme la nuit', name: 'Quatre minutes', kind: 'meet', when: { act: 1 }, sets: ['sas_chrono'], feed: 'a passé le sas en mode nuit',
          lines: [L('lafourcade', 'La porte se ferme. … Il ne se passe rien. … Il y a une petite musique. … J’ai eu le temps de repenser à toute ma carrière.'), L('narr', '**Trois minutes et cinquante-huit secondes.** Elle a essayé de pousser, de tirer, de parler gentiment, et de sauter sur place. Le sas ne va pas plus vite pour les gens pressés.')] },
        { id: 'pese', label: 'Demander comment il sait que l’on est seul', name: 'Il est poli', kind: 'meet', when: { act: 2 }, sets: ['sas_poids'], feed: 'a demandé au sas comment il comptait les gens',
          lines: [L('lafourcade', '« Une personne à la fois. » Comment le sait-il ?'), L('rodrigue', 'Il vous pèse. — Et il le note ? — [Il a l’air choqué.] Non. Il est poli.'), L('narr', '**Il ne note que le badge.** Un garçon de soixante kilos ou un monsieur de quatre-vingt-dix, pour le sas, c’est la même personne, si c’est la même petite carte.')] }
      ] },
    { id: 'couloir', name: 'Le couloir des coffres', short: 'Couloir', icon: '▣', sub: 'Quatre côtés, à observer sous tous les angles', pieces: ['A01', 'A02', 'A04', 'A05', 'A07', 'A14', 'B02', 'B03', 'B04', 'C11'],
      desc: 'Quatre côtés, quatre coins, quatre grandes glaces, et un plafond de verre. La brigadière Lafourcade en a fait le tour onze fois. Elle trouve que c’est plus long à chaque fois.',
      actions: [
        { id: 'salut', label: 'Se mettre devant la porte forte, et lever la main', name: 'Quelqu’un salue', kind: 'meet', when: { act: 1 }, sets: ['salut_rendu'], feed: 'a levé la main, devant la porte forte',
          lines: [L('lafourcade', 'Je suis devant la porte forte. Je regarde vers l’ouest. Elle est là, tout au bout. Toujours de dos. Je lève la main droite… Elle aussi.'), L('narr', 'Elle a une casquette bleue, une natte rousse, et une mèche qui dépasse, à gauche. **La brigadière touche sa mèche. L’autre fait pareil, au même instant.**'), L('lafourcade', 'Je préfère ne pas rester, si cela ne vous dérange pas.')] },
        { id: 'marbre', label: 'S’allonger à côté du contour', name: 'Le marbre', kind: 'meet', when: { act: 2 }, sets: ['couloir_allongee'], feed: 's’est allongée sur le carrelage du couloir',
          lines: [L('lafourcade', 'C’est glacé. Au bout d’une minute, je sens le bord d’un carreau. Au bout de dix, je les sens tous.'), L('narr', 'Elle se relève, et elle regarde sa manche. Rien. Elle se recouche. **Il faut très longtemps, pour qu’un carrelage laisse sa signature.**'), L('lafourcade', '… D’ici, on voit bien le plafond. Il est joli. J’espère qu’elle l’a vu.')] },
        { id: 'trois', label: 'Laisser Ismaël Diop enregistrer la porte forte', name: 'Tic, tac, toc', kind: 'meet', when: { act: 3 }, sets: ['porte_enregistree'], feed: 'a laissé Ismaël Diop enregistrer la porte forte',
          lines: [L('ismael', 'Elle fait tic, tac, toc. Trois petits cadrans, pas tout à fait ensemble. Chut.'), L('narr', 'Il colle le micro à l’acier, comme un médecin. Il reste là longtemps, les yeux fermés.'), L('ismael', '**Le bruit que je voudrais, c’est celui de la fin. Quand les trois s’arrêtent.** Personne ne l’a jamais enregistré. Il n’y avait qu’elle pour l’entendre.')] }
      ] },
    { id: 'loge', name: 'Le bureau d’Edmée Escoffier', short: 'Loge', icon: '☏', sub: 'Une lampe verte, une chaise, un mur', pieces: ['B10', 'C05', 'C07'],
      desc: 'Une niche, en face de la porte forte. Une lampe verte, un bloc de tout petits papiers, une boîte de pastilles à la menthe. Le téléphone du sous-sol porte le numéro 02 61 91 19 17. Et il y a le mur.',
      actions: [
        { id: 'mur', label: 'S’asseoir à sa place, face au mur', name: 'Le mur', kind: 'meet', when: { act: 1 }, sets: ['mur_regarde'], feed: 's’est assise face au mur d’Edmée Escoffier',
          lines: [L('lafourcade', 'Il n’y a rien à voir. C’est un mur.'), L('narr', 'Et puis elle s’approche. À hauteur des yeux, au crayon, minuscule : « Une fente. Une tache qui ressemble à la Corse. Une autre fente. Rien à signaler. » **Trente et un ans qu’elle le regardait. Elle avait fini par en faire la visite.**')] },
        { id: 'mallette', label: 'Regarder la mallette, au pied du bureau', name: 'Un étui vide', kind: 'meet', when: { act: 1 }, sets: ['etui_vide'], feed: 'a regardé la mallette oubliée au sous-sol',
          lines: [L('lafourcade', 'C’est celle de l’horloger. Des tournevis, une burette, trois petites clés carrées dans une pochette. Tout est rangé au millimètre.'), L('narr', '**Il y a aussi un creux dans la mousse, rond, gros comme le poing. Et rien dedans.**'), L('lafourcade', 'Il dit que rien ne manque. Il l’a signé.')] },
        { id: 'pastilles', label: 'Regarder au fond de la boîte de pastilles', name: 'Une liste', kind: 'meet', when: { act: 3 }, sets: ['pastilles_liste'], feed: 'a regardé au fond d’une boîte de pastilles',
          lines: [L('narr', 'Sous les pastilles, un papier plié. « Le petit : une par jour. Farah : quand elle a pleuré. L’horloger : le jeudi. La directrice : ne pas lui en proposer, elle dirait oui. »'), L('lafourcade', 'Il y a une dernière ligne.'), L('narr', '**« A. : deux, vendredi matin. Il en aura besoin. »**')] }
      ] },
    { id: 'coffre', name: 'La salle des coffres', short: 'Coffre', icon: '◉', act: 2, sub: 'Fermée jusqu’à 8 h 30', pieces: ['C02', 'C04', 'C06'],
      lock: { flag: 'z:acte3', text: 'La porte de quatre tonnes ne s’ouvrira pas avant 8 h 30, même si on le lui demande. Il reste la trappe de secours, sur le côté nord. Elle a une combinaison, et quelqu’un l’a gravée là où on ne peut pas la lire (énigme de l’acte II).' },
      desc: 'Deux cent quarante casiers numérotés, une table, une petite glace, une chaise. Il y fait douze degrés, été comme hiver. On y entre à plat ventre, et on en ressort de la même façon.',
      actions: [
        { id: 'bruit', label: 'Refermer un casier plein, puis un casier vide', name: 'À l’oreille', kind: 'meet', when: { act: 3 }, sets: ['casier_bruit'], feed: 'a écouté deux casiers se refermer',
          lines: [L('lafourcade', 'Le premier est plein. [Clac.] Le deuxième est vide. [Clac.] C’est pareil.'), L('ismael', '[Dans le micro.] Non. Refaites-le. **Le deuxième continue un peu après.**'), L('lafourcade', '[Clac. Clac.] … Ah oui. On dirait qu’il attend quelque chose.')] },
        { id: 'numero7', label: 'S’arrêter devant le casier 7', name: 'Le numéro 7', kind: 'meet', when: { act: 3 }, sets: ['casier_7'], feed: 's’est arrêtée devant le casier 7',
          lines: [L('narr', 'Tous les casiers sont gris. Autour de la serrure du 7, le métal est à nu, et il brille. Cinquante-cinq ans de jeudis : cela fait presque deux mille neuf cents visites.'), L('lafourcade', 'Je n’y touche pas. À 8 h 30, elle l’ouvrira elle-même.')] }
      ] }
  ]
};

// ---------- Pièces sous scellés ----------
// Décalques et inscriptions : { p, n, u, size, text | path, color, bg, font, weight } ; mesures en mètres, angles en degrés.
const MAIN = { font: 'Caveat, cursive', weight: 700 }; const GRAVE = { font: 'Oswald, sans-serif', weight: 600 };
const S = (s, mat, color, o) => ({ s, mat, color, ...o });
const GRAVURE = { p: [-0.0125, 0.0655, 0.0095], n: [0, 1, 0.32], u: [0, 0.32, -1], size: [0.08, 0.0165], text: ['COMPTOIR SAINT-ÉLOI, 1911', 'À RENVOYER, S. V. P.'], color: '#4a3312', ...GRAVE };
const BILLET = { g: 'bouchon', p: [-0.0675, 0.0012, 0], n: [0, 1, 0], size: [0.076, 0.041], text: ['19 h 04.', 'La collègue', 's’est retournée.'], color: '#1f3a63', ...MAIN };
const ETIQUETTE = [{ p: [0.046, 0.075, 0.0016], n: [0, 0, 1], size: [0.031, 0.044], text: ['En cas', 'de perte :', '02 61 91', '06 62'], color: '#2a3550', ...MAIN }, { p: [0.046, 0.075, -0.0016], n: [0, 0, -1], size: [0.031, 0.046], text: ['La rangée,', 'puis le casier.', 'Cinq par rangée.', 'Pas de W : je', 'n’en connais pas.'], color: '#2a3550', ...MAIN }];
const BADGE = [{ p: [0.06, 0.0592, 0.1], n: [0, 1, 0.06], u: [0, 0, -1], size: [0.05, 0.03], text: ['I. DIOP', 'Comptoir Saint-Éloi'], color: '#23313d', bg: '#eef1ee', ...GRAVE }];
const CADRAN = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 * Math.PI) / 180; return { p: [Math.sin(a) * 0.0262, 0.068 + Math.cos(a) * 0.0262, 0.0192], n: [0, 0, 1], size: [0.0082, 0.0058], text: String(i * 12), color: '#1d1a16', ...GRAVE }; });
const VANIER = { p: [0, 0.066, -0.0184], n: [0, 0, -1], size: [0.058, 0.03], text: ['VANIER, BESANÇON', 'N° 4'], color: '#3a2a14', ...GRAVE };
const BAGAGE = { p: [0.0705, 0.0571, 0.0595], n: [0, 0.5, 0.87], size: [0.05, 0.024], text: ['Corvanne,', '2034'], color: '#27406b', ...MAIN };
const N88 = [{ p: [0.03, 0.105, 0.0046], n: [0, 0, 1], size: [0.036, 0.022], text: '88', color: '#1d1a16', bg: '#d9c48c', ...GRAVE }, { p: [-0.004, 0.078, -0.0046], n: [0, 0, -1], size: [0.062, 0.02], text: '05/01/2027', color: '#4a4f55', ...MAIN }, { p: [0.042, 0.079, -0.0046], n: [0, 0, -1], size: [0.015, 0.015], path: 'M12,14 L88,86 M86,12 L14,90', color: '#4a4f55', fill: false, stroke: true, w: 9 }];
const N23 = [{ p: [0, 0.041, 0.0858], n: [0, 0, 1], size: [0.036, 0.022], text: '23', color: '#1d1a16', bg: '#d9c48c', ...GRAVE }, { p: [-0.078, 0.0216, 0.012], n: [0, 1, 0], u: [0.12, 0, -1], size: [0.072, 0.02], text: '1 850 €', color: '#27406b', ...MAIN }, { p: [0.062, 0.0142, -0.026], n: [0, 1, 0], u: [-0.1, 0, -1], size: [0.086, 0.036], text: ['Vous pouvez', 'respirer.'], color: '#1f3a63', ...MAIN }];
const QUINTARD = [{ p: [0.065, 0.0004, 0.213], n: [0, 1, 0], u: [0, 0, -1], size: [0.15, 0.012], text: 'MAISON QUINTARD, MIROITIERS, 1911', color: '#6a4a1c', ...GRAVE }];

export const items = [
  { id: 'navette', act: 1, name: 'La dernière navette', sample: 'guichets', where: 'Dans le panier du guichet 3, bien refermée', desc: 'Un étui de laiton, gros comme une bouteille, avec deux bagues de feutre. Il est arrivé du sous-sol jeudi soir, à 19 h 04. Il est encore plein. Prenez-le en main, et dévissez.', model: 'objet-navette', props: { ecrits: [GRAVURE, BILLET] }, view: [24, 26] },
  { id: 'trousseau', act: 1, name: 'Le trousseau d’Edmée Escoffier', desc: 'Quatre clés, une étiquette, et un petit carton avec du fil et une aiguille. Elle le tenait dans la main droite, et il a fallu lui demander la permission. Tournez-le : l’étiquette est écrite des deux côtés.', model: 'objet-trousseau', props: { ecrits: ETIQUETTE }, view: [16, 10] },
  { id: 'graisse', act: 1, name: 'Un peu de graisse noire', desc: 'Prise derrière une des quatre grandes glaces du couloir, là où personne ne passe jamais. La brigadière ne sait plus laquelle : elle avait déjà fait trois fois le tour. Elle en a aussi sur la casquette.', view: [18, 34],
    parts: [S('cyl', 'glass', '#e4eef0', { r: 0.034, h: 0.004, at: [0, 0.002, 0], seg: 48 }), S('ring', 'glass', '#e4eef0', { r: 0.0335, t: 0.0016, at: [0, 0.0055, 0], rot: [90, 0, 0] }), S('ball', 'gloss', '#15130f', { r: 0.011, at: [-0.004, 0.0048, 0.002], scale: [1.5, 0.34, 1.05] }), S('ball', 'gloss', '#1c1914', { r: 0.006, at: [0.011, 0.0052, -0.006], scale: [1.3, 0.5, 0.9] }), S('ball', 'gloss', '#15130f', { r: 0.0035, at: [-0.016, 0.0052, -0.009], scale: [1.2, 0.5, 1] }),
      S('cyl', 'wood', '#e0c593', { r: 0.0013, h: 0.09, at: [0.024, 0.0105, 0.018], rot: [6, 0, 84], seg: 12 }), S('ball', 'fabric', '#211d18', { r: 0.0036, at: [-0.0205, 0.0063, 0.0225], scale: [1.7, 1, 1] }), S('box', 'paper', '#f1ead8', { size: [0.05, 0.0006, 0.018], at: [0.004, 0.0003, 0.05], rot: [0, -4, 0], bevel: 0 })],
    decals: [{ p: [0.004, 0.0008, 0.05], n: [0, 1, 0], u: [0.07, 0, -1], size: [0.047, 0.015], text: ['derrière une glace', '(mais laquelle ?)'], color: '#3a4652', ...MAIN }] },
  { id: 'blouse', act: 2, name: 'La blouse grise', sample: 'guichets', where: 'Sur une chaise, au guichet 3', desc: 'Celle d’Ismaël Diop, avec son badge posé dessus. Elle est pliée en quatre, et c’est très bien fait. Prenez-la en main, et dépliez-la doucement.', model: 'objet-blouse', props: { ecrits: BADGE }, view: [22, 40] },
  { id: 'mouvement', act: 2, name: 'Une petite machine à compter', sample: 'archives', where: 'Dans une navette, derrière l’armoire, à la station condamnée', desc: 'Une boîte de laiton, grosse comme le poing. Trois cent soixante-dix grammes, un cadran, pas de sonnerie. Elle est arrivée aux archives toute seule. Prenez-la en main.', model: 'objet-mouvement', props: { ecrits: [...CADRAN, VANIER] }, view: [24, 12] },
  { id: 'lettre', act: 2, name: 'Une lettre de verre', sample: 'galerie', where: 'Dans la mallette de Cyprien Montfort, enroulée dans un pull', desc: 'La sixième lettre de l’enseigne, un O, soufflé à la bouche en 1911. Elle pèse moins qu’une orange. Prenez-la à deux mains.', model: 'objet-lettre', props: { ecrits: [BAGAGE] }, view: [20, 12] },
  { id: 'carnet', act: 2, name: 'Un petit carnet vert', sample: 'loge', where: 'Au fond du tiroir, sous les pastilles à la menthe', desc: 'Le carnet d’Edmée Escoffier. De la première à la dernière page, il n’y a que des chiffres. Sur la couverture, elle a collé une fleur séchée.', view: [-16, 38],
    parts: [S('box', 'leather', '#2f5f4c', { size: [0.094, 0.0022, 0.138], at: [0, 0.0147, 0], bevel: 0.0009 }), S('box', 'leather', '#2f5f4c', { size: [0.094, 0.0022, 0.138], at: [0, 0.0011, 0], bevel: 0.0009 }), S('box', 'paper', '#ece5d2', { size: [0.088, 0.0112, 0.132], at: [0.0016, 0.0079, 0], bevel: 0 }), S('cyl', 'leather', '#28513f', { r: 0.0079, h: 0.138, at: [-0.0468, 0.0079, 0], rot: [90, 0, 0], seg: 20 }),
      S('box', 'fabric', '#b3262e', { size: [0.0042, 0.0006, 0.05], at: [0.014, 0.0085, 0.088], rot: [4, 6, 0], bevel: 0 }), ...[0, 72, 144, 216, 288].map((a) => S('ball', 'fabric', '#c98a9a', { r: 0.0052, at: [0.018 + Math.cos(a / 57.3) * 0.0062, 0.0166, 0.034 + Math.sin(a / 57.3) * 0.0062], scale: [1.15, 0.16, 1.15] })), S('ball', 'fabric', '#c79a3c', { r: 0.0032, at: [0.018, 0.0171, 0.034], scale: [1, 0.3, 1] }), S('tube', 'fabric', '#6f7f4a', { r: 0.0006, steps: 20, pts: [[0.014, 0.0164, 0.04], [0.004, 0.0164, 0.05], [-0.012, 0.0163, 0.056]] }),
      S('cyl', 'wood', '#3f7a5e', { r: 0.0034, h: 0.102, at: [0.0555, 0.0064, 0.006], rot: [90, 0, 0], seg: 6 }), S('cyl', 'wood', '#e7cfa0', { r: 0.0034, r2: 0.0007, h: 0.012, at: [0.0555, 0.0064, -0.051], rot: [-90, 0, 0], seg: 12 })],
    decals: [{ p: [-0.004, 0.0159, -0.03], n: [0, 1, 0], size: [0.052, 0.03], text: ['E. E.', '(tournez-vous)'], color: '#2a3a44', bg: '#efe6cc', ...MAIN }] },
  { id: 'chiffon', act: 2, name: 'Un petit chiffon doux', desc: 'Pris au crochet, par le conduit, à trois mètres de profondeur. Une chamoisette, de celles que l’on vous donne avec une paire de lunettes. Un nom et un numéro sont imprimés dans le coin.', view: [16, 44],
    parts: [S('box', 'fabric', '#8fa9bf', { size: [0.13, 0.0022, 0.11], at: [0, 0.0011, 0], rot: [0, 7, 0], bevel: 0.001 }), S('box', 'fabric', '#9ab4c9', { size: [0.082, 0.0024, 0.07], at: [-0.018, 0.0034, -0.012], rot: [0, 31, 0], bevel: 0.0011 }), S('ball', 'fabric', '#8fa9bf', { r: 0.03, at: [-0.024, 0.003, -0.016], scale: [1.1, 0.26, 0.7] }), S('ball', 'gloss', '#17140f', { r: 0.0085, at: [-0.034, 0.0098, -0.012], scale: [1.7, 0.16, 0.8] }), S('ball', 'gloss', '#17140f', { r: 0.005, at: [-0.012, 0.0098, -0.021], scale: [1.5, 0.16, 0.8] })],
    decals: [{ p: [0.031, 0.0027, 0.0335], n: [0, 1, 0], u: [-0.12, 0, -0.99], size: [0.056, 0.022], text: ['Haddou, opticien', 'à Corvanne', '02 61 91 44 05'], color: '#23415c', ...GRAVE }] },
  { id: 'porte88', act: 3, name: 'La porte du casier 88', desc: 'Une petite porte d’acier, tordue dans un coin. Il a fallu s’y reprendre à plusieurs fois. Prenez-la en main, et regardez aussi le côté que personne ne voit jamais.', model: 'objet-porte', props: { ecrits: N88 }, view: [-24, 12] },
  { id: 'cassette', act: 3, name: 'La cassette du casier 23', desc: 'Une boîte de métal noir, sans serrure. La poussière du couvercle est intacte. Quelqu’un a forcé une porte d’acier pour arriver jusqu’à elle, et il ne l’a pas ouverte. Vous pouvez.', model: 'objet-cassette', props: { ecrits: N23 }, view: [22, 30] }
];
export const lab = [
  { item: 'navette', act: 1, delay: 5, title: 'Navette', sets: ['labo_navette'], result: 'Par-dessus les doigts d’Edmée Escoffier, il y en a d’autres, et ils sont à deux personnes différentes. Chacune a dévissé, lu, remis le billet, et revissé très doucement. **On a donc lu ce billet deux fois avant nous, et personne ne nous l’a dit.**' },
  { item: 'trousseau', act: 1, delay: 6, title: 'Trousseau de clés', sets: ['labo_trousseau'], result: 'Dans les dents de la grande clé, il y a trois petits fils de coton **gris**. Quand on l’a tirée, ses clés se sont accrochées à la manche de quelqu’un. Au Comptoir, une seule personne porte une blouse grise. Je sais : c’est trop facile. Je vous dis seulement ce que je vois.' },
  { item: 'graisse', act: 1, delay: 7, title: 'Graisse noire', sets: ['labo_graisse'], result: 'De la graisse d’horloger, la meilleure, posée cette semaine. On en met là où quelque chose **bouge**, et où l’on ne veut pas que cela s’entende. Le plan (A04) ne montre rien qui bouge dans ce coin. Le plan date de 1911. La graisse date de lundi.' },
  { item: 'blouse', act: 2, delay: 7, title: 'Blouse grise', sets: ['labo_blouse'], result: 'Deux personnes ont porté cette blouse. La première y a laissé des miettes de biscuit et un ticket de cinéma. **La deuxième a rampé, elle a sué, et elle l’a rendue pliée en quatre.** Au col, il reste de quoi faire un test ADN. Un seul : à vous de choisir à qui le comparer.' },
  { item: 'mouvement', act: 2, delay: 8, title: 'Mouvement de minuterie', sets: ['labo_mouvement'], result: 'Il marche très bien : c’est un Vanier. Il est arrêté sur 0, donc **il a fini de compter**. Il porte les fibres d’une manche grise et la même graisse que le coin du couloir. Je le démonte ce matin, et je vous écris un vrai rapport. Je n’aurai pas de vis en trop.' },
  { item: 'chiffon', act: 2, delay: 5, title: 'Chiffon doux', sets: ['labo_chiffon'], result: 'De la limaille d’acier, de la graisse noire, et de la buée séchée, en deux ronds bien nets. **Quelqu’un a soufflé sur ses verres et les a essuyés, là, dans le noir.** Au fond d’un coffre, avec un pied-de-biche, il s’est arrêté pour nettoyer ses lunettes.' },
  { item: 'porte88', act: 3, delay: 5, title: 'Porte du casier 88', sets: ['labo_porte'], result: 'Trois coups à côté, un coup au milieu, et le coin qui cède. **Celui qui a fait cela n’avait jamais rien forcé de sa vie**, et il s’est fait mal au pouce. C’est la première des six. Sur la sixième, il n’y a plus qu’un seul coup : on apprend vite, même à plat ventre, même en tremblant.' },
  { item: 'cassette', act: 3, delay: 6, title: 'Cassette du casier 23', sets: ['labo_cassette'], result: 'La poussière du couvercle a six ans et cinq mois : personne n’a touché cette boîte depuis **juin 2028**. À l’intérieur, il n’y a que les doigts d’Edmée Escoffier, et ceux d’une personne qui avait de la terre sous les ongles.' }
];

// ---------- Test ADN express : une seule cartouche ----------
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 3, item: 'blouse', delay: 12, cost: 10, power: 'morgue', title: 'Qui a porté la blouse grise ?',
    intro: 'Au col, il y a de la sueur et un cheveu clair. Perrine Dargent a **une seule cartouche** : elle compare ce cheveu à une seule personne, en 12 minutes. Pour la comparaison, la brigadière Lafourcade a fait le tour des tasses de la nuit. Elle a aussi rapporté la sienne, par erreur.',
    missing: 'Il faut d’abord avoir la blouse sous scellé : elle est sur une chaise, au guichet 3 (écran « Carte », Les guichets).',
    candidates: [
      { id: 'cyprien', name: 'Cyprien Montfort', sub: 'Délégué de Proxima (dévisse, plie, emballe)', result: `${no} On a comparé avec un cheveu de son pull. Le pull était enroulé autour d’une lettre de verre. Il plie bien, lui aussi. Il ne plie que ce qu’il a peur de casser.` },
      { id: 'rodrigue', name: 'Rodrigue Chabert', sub: 'Horloger (les petites clés carrées sont à lui)', result: `${no} Rodrigue Chabert est brun, barbu, et il a de la graisse jusqu’aux coudes. S’il avait porté cette blouse, on n’aurait pas eu besoin d’un laboratoire. Il aurait fallu une lessive.` },
      { id: 'augustin', name: 'Augustin Bonnefoy', sub: 'Conseiller (n’a pas quitté le hall, dit-il)', match: true, sets: ['adn_augustin'], result: '**Correspondance.** C’est un cheveu d’Augustin Bonnefoy. Il a emprunté cette blouse pour aller dire au revoir. Il y a transpiré comme un homme qui force six portes, et il l’a rendue pliée en quatre, parce qu’il est bien élevé.' },
      { id: 'marguerite', name: 'Marguerite Desormeaux', sub: 'Cliente (cheveux blancs, et beaucoup d’opinions)', result: `${no} Le cheveu est clair, mais le sien est blanc comme neige, et il sent la laque. Elle a demandé le résultat par écrit, pour l’encadrer.` },
      { id: 'benedicte', name: 'Bénédicte Castellan', sub: 'Directrice (a les clés de tout)', result: `${no} On a comparé avec le timbre d’une lettre au préfet. Elle avait pourtant bien précisé, dans la lettre, qu’elle était veuve et qu’elle avait quatre-vingt-quatre ans.` }
    ] }
];

// ---------- Preuves en 3D ----------
export const objects3d = [
  { id: 'navette', act: 1, item: 'navette', name: 'La dernière navette', view: [24, 26], model: 'objet-navette',
    intro: 'Un étui de laiton de 1911. Pendant cent vingt-trois ans, tout ce qui comptait dans cette banque est passé là-dedans. Tournez-le, puis dévissez le bouchon.',
    opens: { g: 'bouchon', label: 'Dévisser le bouchon', back: 'Revisser le bouchon', move: [0.108, -0.0046, 0.012], rot: [360, 0, 0], look: [8, 46] },
    props: { ecrits: [GRAVURE, BILLET] },
    marks: [
      { id: 'gravure', p: [-0.012, 0.0655, 0.009], n: [0, 1, 0.45], zoom: 2.2, label: 'Une gravure', text: '« Comptoir Saint-Éloi, 1911. À renvoyer, s. v. p. » Le « s. v. p. » est presque effacé, à l’endroit où l’on pose le pouce. **En cent vingt-trois ans, on l’a toujours renvoyée.**', sets: ['navette_gravure'] },
      { id: 'feutre', p: [-0.074, 0.071, 0.012], n: [0, 1, 0.5], zoom: 1.6, key: true, label: 'La bague de feutre', text: 'Elle a été recousue, à tout petits points, avec du **fil rouge**. C’est propre, c’est serré, et cela ne se voit que si on le cherche. Quelqu’un, au sous-sol, réparait les choses sans le dire.', sets: ['navette_fil'] },
      { id: 'billet', p: [0.1025, 0.0345, 0.012], n: [0, 1, 0.3], needs: 'open', zoom: 1.5, key: true, zone: 'Sorti avec le bouchon', label: 'Le dernier billet', text: '« **19 h 04. La collègue s’est retournée.** » L’heure est juste, l’écriture est ronde, et la main ne tremble pas. Après celui-là, il n’y en a plus.', sets: ['navette_billet'] },
      { id: 'point', p: [0.129, 0.0345, 0.0265], n: [0, 1, 0.3], needs: 'open', zoom: 2.6, zone: 'Au bout de la phrase', label: 'Le point', text: 'Un point. Pas un point d’exclamation, pas trois petits points. Un point tout rond, bien appuyé. **Elle n’appelait pas au secours. Elle annonçait une nouvelle.**', sets: ['navette_point'] }
    ] },
  { id: 'trousseau', act: 1, item: 'trousseau', name: 'Le trousseau d’Edmée Escoffier', view: [16, 10], model: 'objet-trousseau',
    intro: 'Le docteur Malzac l’a suspendu à un petit portant, « pour que vous puissiez en faire le tour ». Il a eu raison : la moitié de ce qu’il raconte est derrière.',
    props: { ecrits: ETIQUETTE },
    marks: [
      { id: 'garde', p: [-0.0225, 0.049, 0.003], n: [-0.25, 0, 1], zoom: 1.6, key: true, label: 'La clé de garde', text: 'Usée d’un seul côté : trente et un ans, toujours la même main, toujours le même demi-tour. Il faut deux clés pour ouvrir un casier, la sienne et celle du client. **Toute seule, celle-ci n’ouvre rien.** Elle n’a donc jamais rien pu voler, même distraitement.', sets: ['trousseau_garde'] },
      { id: 'numero', p: [0.046, 0.082, 0.002], n: [0.1, 0, 1], zoom: 1.3, zone: 'Sur l’étiquette', label: 'Un numéro', text: '« En cas de perte : **02 61 91 06 62**. » C’est son numéro, chez elle. À votre avis, qui décroche ?', sets: ['trousseau_numero'] },
      { id: 'regle', p: [0.046, 0.075, -0.002], n: [-0.1, 0, -1], zoom: 1.3, key: true, zone: 'Au dos de l’étiquette', label: 'Une règle du jeu', text: '« **La rangée, puis le casier. Cinq par rangée. Pas de W : je n’en connais pas.** » Ce n’est pas une règle de banque. Il y a quelque part un tableau de cinq rangées de cinq casiers, et dans chaque casier, une lettre.', sets: ['trousseau_cle'] },
      { id: 'fil', p: [-0.049, 0.078, 0.004], n: [-0.15, 0.1, 1], zoom: 1.7, key: true, label: 'Une aiguille et du fil', text: 'Sur un petit carton, du **fil rouge**, et une aiguille encore enfilée. Le bout est coupé net. Elle a cousu quelque chose il y a très peu de temps, et elle a gardé l’aiguille prête. On fait cela quand on a l’intention de découdre.', sets: ['trousseau_fil'] }
    ] },
  { id: 'blouse', act: 2, item: 'blouse', name: 'La blouse grise', view: [22, 40], model: 'objet-blouse',
    intro: 'Pliée en quatre, badge dessus, comme au rayon chemises d’un grand magasin. C’est la chose la plus soignée que l’on ait trouvée cette nuit. Regardez-la bien fermée, puis dépliez.',
    opens: { g: 'rabat', label: 'Déplier la blouse', back: 'La replier', move: [0, 0, 0], rot: [-168, 0, 0], look: [6, 52] },
    props: { ecrits: BADGE },
    marks: [
      { id: 'badge', p: [0.06, 0.061, 0.1], n: [0.1, 1, 0.5], zoom: 1.3, label: 'Le badge', text: '« I. Diop. » Il est posé bien droit, exactement parallèle au bord. **Personne ne rend un badge comme cela, sauf quelqu’un qui a passé sa vie à rendre des papiers dans le bon sens.**', sets: ['blouse_badge'] },
      { id: 'plis', p: [0.09, 0.028, 0.152], n: [0.1, 0.25, 1], zoom: 1.6, key: true, zone: 'Sur la tranche', label: 'Les plis', text: 'Quatre épaisseurs, quatre fois la même. On a lissé chaque pli avec le dos de l’ongle. Ismaël Diop, lui, enroule. **Ce n’est pas lui qui a rangé cette blouse.**', sets: ['blouse_plis'] },
      { id: 'ciment', p: [-0.11, 0.055, 0.108], n: [-0.1, 1, 0.5], zoom: 1.6, zone: 'Dans le bas', label: 'Du ciment', text: 'Deux ronds gris, à hauteur des genoux. Dans toute la banque, le sol est en marbre, en verre ou en carrelage. **Il n’y a de ciment qu’à un seul endroit : dans l’épaisseur d’un mur.**', sets: ['blouse_ciment'] },
      { id: 'graisse', p: [0.02, 0.0815, -0.258], n: [0, 1, 0.45], needs: 'open', zoom: 1.2, key: true, zone: 'Dans le dos', label: 'Une longue trace noire', text: 'De la graisse d’horloger, toute droite, de l’épaule jusqu’aux reins. Il s’est tenu debout, le dos contre quelque chose de haut et de gras. Et il n’a pas bougé. **Il attendait.**', sets: ['blouse_dos'] },
      { id: 'col', p: [-0.086, 0.0585, -0.052], n: [0, 1, 0.4], needs: 'open', zoom: 2.2, zone: 'Au col', label: 'Un cheveu', text: 'Il est clair, et très court. Ismaël Diop a les cheveux noirs, et ils ne sont jamais courts. Le laboratoire garde celui-là pour vous.', sets: ['blouse_cheveu'] },
      { id: 'poche', p: [0.102, 0.0585, -0.04], n: [0.1, 1, 0.4], needs: 'open', zoom: 2, key: true, zone: 'Dans la poche droite', label: 'Une clé minuscule', text: 'Grande comme un ongle, et **carrée**. Elle n’ouvre pas une porte, elle remonte quelque chose. Celui qui a pensé à lisser les plis n’a pas pensé à vider les poches. C’est toujours comme cela.', sets: ['blouse_cle'] }
    ] },
  { id: 'mouvement', act: 2, item: 'mouvement', name: 'La petite machine à compter', view: [24, 12], model: 'objet-mouvement',
    intro: 'Un mouvement de minuterie pour porte forte. On le remonte, on choisit un nombre d’heures, et il retient un pêne tout ce temps-là. Après, il le lâche. Tournez-le : il parle peu, mais il parle de tous les côtés.',
    props: { ecrits: [...CADRAN, VANIER] },
    marks: [
      { id: 'cadran', p: [0, 0.095, 0.021], n: [0, 0.1, 1], zoom: 1.3, key: true, label: 'Le cadran', text: 'De 0 à 120, et un trait pour chaque heure. Entre deux traits, rien : **il ne connaît que les heures entières**. L’aiguille est sur 0. Il a donc fini un travail que personne ne lui avait demandé.', sets: ['mouvement_zero'] },
      { id: 'pene', p: [0.0485, 0.068, 0.002], n: [1, 0.2, 0.5], zoom: 1.8, key: true, zone: 'Sur le côté', label: 'Le pêne', text: 'Un petit doigt d’acier, rentré dans la boîte. Dessus, une rayure toute neuve, en rond. **Il a retenu un anneau.** Sur une porte forte, il n’y a pas d’anneau.', sets: ['mouvement_pene'] },
      { id: 'carre', p: [0, 0.0245, 0.027], n: [0, 0.1, 1], zoom: 1.9, label: 'Un petit carré', text: 'C’est là qu’on le remonte, avec une petite clé. La clé n’est pas avec lui. **Quand on a fini de remonter une pendule, on met la clé dans sa poche. Tout le monde fait cela.**', sets: ['mouvement_carre'] },
      { id: 'numero', p: [0, 0.066, -0.0195], n: [-0.1, 0, -1], zoom: 1.3, key: true, zone: 'Au dos', label: 'Le numéro 4', text: '« Vanier, Besançon, n° 4. » Les trois premiers gardent la porte forte. **Le quatrième est celui de rechange**, et sa place est dans la mallette de Rodrigue Chabert, où il y a un creux de mousse à sa taille.', sets: ['mouvement_quatre'] }
    ] },
  { id: 'lettre', act: 2, item: 'lettre', name: 'La lettre de verre', view: [20, 12], model: 'objet-lettre',
    intro: 'Un O, haut comme l’avant-bras. Jeudi soir, il éclairait encore la place de l’Horloge. Vendredi matin, il dormait dans un pull. Tournez-le doucement, il n’a pas l’habitude.',
    props: { ecrits: [BAGAGE] },
    marks: [
      { id: 'verre', p: [-0.0985, 0.19, 0.008], n: [-0.4, 0.2, 1], zoom: 1.4, key: true, label: 'Pas une fêlure', text: 'Du verre soufflé en 1911, fin comme une coquille d’œuf. Dehors, il gelait, et il y avait du vent. **Pour le descendre entier, il faut deux mains, de la patience, et ne penser à rien d’autre.** Celui qui a fait cela à 19 h 08 n’était pas ailleurs.', sets: ['lettre_deux_mains'] },
      { id: 'fils', p: [0.0005, 0.052, 0.04], n: [0.1, 0.3, 1], zoom: 1.7, label: 'Les fils', text: 'Un bleu, un brun. On ne les a pas arrachés : on les a dévissés, repliés, et protégés, chacun dans son petit bout de ruban adhésif. **C’est le travail de quelqu’un qui a l’intention de la rallumer.**', sets: ['lettre_fils'] },
      { id: 'bagage', p: [0.0705, 0.0585, 0.0605], n: [0, 0.5, 1], zoom: 1.5, key: true, label: 'Une étiquette de bagage', text: '« Corvanne, 2034. » L’encre est sèche depuis longtemps, et la ficelle est déjà nouée. **Il l’avait écrite avant de venir.** On ne vole pas une lettre avec six mois d’avance. On la choisit.', sets: ['lettre_etiquette'] },
      { id: 'dos', p: [0.1, 0.19, -0.0125], n: [0.35, 0.2, -1], zoom: 1.4, zone: 'Au dos', label: 'Une trace de pouce', text: 'Dans la suie de l’enseigne, un pouce, bien net, et au-dessus, un carré tout propre. Il a essuyé un coin avec sa manche, pour voir la couleur du verre. **Il a dû la regarder longtemps, avant de se décider.**', sets: ['lettre_pouce'] }
    ] },
  { id: 'porte88', act: 3, item: 'porte88', name: 'La porte du casier 88', view: [-24, 12], model: 'objet-porte',
    intro: 'Seize centimètres sur douze, et quatre kilos d’acier. Devant, un numéro. Derrière, personne ne regarde jamais : quand un casier est ouvert, on regarde dedans.',
    props: { ecrits: N88 },
    marks: [
      { id: 'coups', p: [-0.074, 0.112, 0.006], n: [-0.45, 0.2, 1], zoom: 1.6, key: true, label: 'Trois coups pour rien', text: 'Trois rayures qui glissent, et puis un coin plié. Un cambrioleur commence par la serrure. **Celui-là a commencé par s’excuser** : à côté de la première rayure, il y a la trace d’un pouce qui a essayé de l’effacer.', sets: ['porte_coups'] },
      { id: 'serrures', p: [0.012, 0.062, 0.006], n: [0, 0, 1], zoom: 1.5, key: true, label: 'Deux serrures', text: 'Deux clés : celle d’Edmée Escoffier, et celle du client. La première est restée fermée. **La deuxième est ouverte, avec sa clé, très proprement.** Il a commencé par ouvrir sa moitié, par habitude. Et puis il s’est souvenu qu’il venait la forcer.', sets: ['porte_serrures'] },
      { id: 'croix', p: [-0.004, 0.08, -0.006], n: [0.1, 0, -1], zoom: 1.3, key: true, zone: 'Derrière la porte', label: 'Une date, au crayon', text: '« 05/01/2027 », et une petite croix. C’est l’écriture d’Edmée Escoffier. Elle a noté cela ici, et pas ailleurs, **parce qu’elle savait que celui qui vidait ce casier ne regarderait jamais derrière la porte.**', sets: ['porte_croix'] },
      { id: 'charniere', p: [0.081, 0.045, 0.002], n: [1, 0.1, 0.6], zoom: 1.8, label: 'La charnière', text: 'Une goutte d’huile, toute fraîche. Ce casier est un dormant : personne ne l’a réclamé depuis des dizaines d’années. **Elle les huilait quand même, tous les mois. On ne sait jamais qui peut revenir.**', sets: ['porte_huile'] }
    ] },
  { id: 'cassette', act: 3, item: 'cassette', name: 'La cassette du casier 23', view: [22, 30], model: 'objet-cassette',
    intro: 'On a tordu une porte d’acier pour arriver jusqu’à cette boîte. Et puis on l’a laissée fermée. Il n’y a même pas de serrure. Regardez-la d’abord, et faites ce que personne n’a fait jeudi soir.',
    opens: { g: 'couvercle', label: 'Soulever le couvercle', back: 'Reposer le couvercle', move: [0, 0, 0], rot: [-112, 0, 0], look: [10, 48] },
    props: { ecrits: N23 },
    marks: [
      { id: 'fermoir', p: [0.1, 0.058, 0.088], n: [0.1, 0.2, 1], zoom: 1.6, key: true, label: 'Le crochet', text: 'Un simple crochet, que l’on pousse avec un doigt. La poussière est encore dessus. **Il croyait que la boîte était vide, alors il n’a pas regardé.** Il était à un doigt de le savoir.', sets: ['cassette_fermoir'] },
      { id: 'somme', p: [-0.078, 0.0225, 0.012], n: [0, 1, 0.45], needs: 'open', zoom: 1.3, key: true, zone: 'Dans la boîte', label: 'Une enveloppe', text: '« **1 850 €**. » Le compte est juste, au billet près. Dessus, une trace de terre de rempotage, en forme de pouce.', sets: ['cassette_somme'] },
      { id: 'mot', p: [0.062, 0.0152, -0.026], n: [0, 1, 0.45], needs: 'open', zoom: 1.3, key: true, zone: 'Au fond de la boîte', label: 'Un petit papier', text: '« **Vous pouvez respirer.** » Ce n’est pas signé, et ce n’est pas la peine. Il y en a un dans chacune des six cassettes. Elle les avait posés là pour quelqu’un qui aurait dû, un jour, soulever un couvercle.', sets: ['cassette_mot'] },
      { id: 'fleur', p: [0.092, 0.02, 0.045], n: [0, 1, 0.45], needs: 'open', zoom: 1.7, zone: 'Dans un coin', label: 'Une fleur', text: 'Un œillet blanc, tout sec. Le premier qui soit sorti de la vitrine froide, au mois d’octobre 2027. **On ne met pas des intérêts dans un casier. On met une fleur.**', sets: ['cassette_fleur'] }
    ] },
  { id: 'glace', act: 3, piece: 'B04', name: 'La glace, au dixième', view: [146, 26], model: 'objet-glace',
    intro: 'En 1911, la maison Quintard livrait ses glaces avec une maquette, pour expliquer. La brigadière l’a retrouvée aux archives, et Perrine Dargent y a reporté, au crayon gras, tout ce qui a été relevé sur la vraie, celle du coin nord-ouest. Faites le tour, et poussez-la.',
    opens: { g: 'glace', label: 'Rabattre la glace', back: 'La laisser revenir', move: [0, 0, 0], rot: [0, -37.5, 0], look: [128, 34] },
    props: { ecrits: QUINTARD },
    marks: [
      { id: 'contrepoids', p: [-0.0605, 0.15, -0.0605], n: [-0.7, 0.35, -0.7], zoom: 1.3, label: 'Le contrepoids', text: 'Une chaîne, une poulie, un poids de fonte. On lâche la glace, et elle revient toute seule, en quatre secondes. **Sur la vraie, la graisse est marquée en long : quelqu’un s’est tenu là, le dos contre la chaîne.**', sets: ['glace_contrepoids'] },
      { id: 'crochet', p: [0.176, 0.12, 0.0745], n: [0.3, 0.2, -1], zoom: 1.6, key: true, label: 'Le crochet', text: 'Il tient la glace rabattue, et il se défait des deux côtés. L’anneau est rayé, tout neuf. **À la place du crochet, on y a mis autre chose, pendant une heure.**', sets: ['glace_crochet'] },
      { id: 'mains', p: [0.0605, 0.1385, 0.0565], n: [-0.1, 0.1, -1], needs: 'open', zoom: 1.2, key: true, zone: 'Au dos de la glace', label: 'Deux mains', text: 'Deux mains à plat, les doigts écartés, à un mètre quarante du sol. La gauche a glissé un peu. **On ne pousse pas une porte avec les dix doigts. On fait cela pour se retenir, ou pour que quelqu’un n’entre pas.**', sets: ['glace_mains'] },
      { id: 'perles', p: [0.1455, 0.1465, 0.0503], n: [1, 0.15, -0.2], needs: 'open', zoom: 1.8, key: true, zone: 'Sur la tranche', label: 'Neuf perles', text: 'La baguette a plus de deux cents perles de laiton. **Neuf d’entre elles sont plus propres que les autres**, à un mètre cinquante du sol, toutes voisines. Quelqu’un les a essuyées une par une, avec un chiffon très doux.', sets: ['glace_perles'] },
      { id: 'passage', p: [0.1455, 0.17, 0.0612], n: [0.9, 0.35, -0.45], needs: 'open', zoom: 1.5, key: true, zone: 'Entre la glace et le marbre', label: 'Le passage', text: 'Quand la glace n’est pas tout à fait rabattue, il reste seize centimètres entre son bord et le montant de marbre. **C’est la largeur d’un visage.** Elle n’a pas voulu passer. Elle a juste voulu voir.', sets: ['glace_passage'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par le juge de permanence, le vendredi 1er décembre 2034, jusqu’à 8 h 30.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A12', title: 'Écoute n° 1 — l’alternant', date: 'Vendredi, 4 h 10', dur: '0 min 56', from: '06 39 98 31 07 (Ismaël Diop)', to: '05 36 49 33 18 (Aïssata Diop, Toulouse)', legal: LEGAL,
    ask: 'Quelle phrase explique pourquoi le sas a compté Ismaël Diop une fois de trop ?', key: 6,
    why: '**La blouse est prêtée, et le badge est dessus.** À 18 h 51, ce n’est donc pas lui qui passe le sas (A11). Il sait qui c’est. Il préfère que l’on se trompe sur lui.', sets: ['ecoute_ismael'] },
  { id: 'ecoute2', act: 2, piece: 'B01', title: 'Écoute n° 2 — l’horloger', date: 'Vendredi, 5 h 05', dur: '0 min 58', from: '06 39 98 45 12 (Rodrigue Chabert)', to: '02 61 91 45 03 (Lucienne Chabert)', legal: LEGAL,
    ask: 'Quelle phrase dit qu’il y a, quelque part dans la banque, une minuterie de trop ?', key: 5,
    why: '**Il manque le mouvement de rechange.** Il a signé le contraire, parce qu’il ne pouvait pas lire ce qu’il signait. Une minuterie, cela retient quelque chose pendant un certain temps. Reste à trouver quoi.', sets: ['ecoute_rodrigue'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — le père et la fille', date: 'Vendredi, 6 h 50', dur: '1 min 04', from: '06 39 98 58 20 (Augustin Bonnefoy)', to: '06 39 98 29 12 (Pauline Bonnefoy)', legal: LEGAL,
    ask: 'Quelle phrase un homme qui n’a pas quitté le hall ne devrait-il pas pouvoir dire ?', key: 5,
    why: '**« Bonsoir, collègue. »** Ce sont les derniers mots d’Edmée Escoffier (A09). On ne les entend que sur l’enregistreur d’Ismaël Diop, et nous ne les avons répétés à personne. Pour les connaître, il fallait être en bas.', sets: ['ecoute_augustin'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'livret', act: 3, piece: 'C04', title: 'Le livret n° 2 d’Edmée Escoffier',
    intro: 'Quinze lignes, huit ans. Six personnes lui versent de l’argent, et presque aussitôt, elle le retire en billets. La brigadière Lafourcade a déjà vu cela dans un film. Comparez avec les refus (C03) et avec les petites croix du registre (C06).',
    ask: 'Cochez toutes les lignes où Edmée Escoffier sort l’argent d’un prêt pour aller le remettre à sa place.',
    bad: {
      2: 'Le 5 janvier 2027 : 2 400 euros, le percolateur de Gaston Ribeiro. Ce jour-là, elle fait une croix en face du casier 88.',
      4: 'Le 15 juin 2028 : 1 850 euros, la vitrine froide de Lilas Doucet. Casier 23.',
      6: 'Le 5 novembre 2029 : 2 100 euros, la boîte de vitesses du bibliobus. Casier 112.',
      10: 'Le 11 mars 2032 : 900 euros, le scooter de Kenza Amrani. Casier 47. Il manquait vingt euros. Pas longtemps.',
      12: 'Le 18 mai 2033 : 1 300 euros, le pétrin de la boulangerie. Casier 156. Elle a gardé la brioche.',
      14: 'Le 7 novembre 2034 : 750 euros, l’appareil auditif de Suzanne Rey. Casier 203. Trois semaines avant la fermeture : il n’en manquait plus un seul.'
    },
    fine: { 0: 'Un versement. Gaston Ribeiro paie en deux fois.', 1: 'L’autre moitié. Le même jour, il écrit une lettre (C07).', 3: 'Un versement. Le lendemain, elle le retire.', 5: 'Un versement, un vendredi. Elle attend le lundi.', 7: 'La première paie d’une infirmière. La moitié y passe.', 8: '430 et 450 : cela fait 880. Il en fallait 900.', 9: 'Celui-là, c’est l’argent d’Edmée Escoffier. « Elle a mal compté. » Elle ne le lui a jamais dit.', 11: 'Un versement, et une brioche.', 13: 'Un versement. Le dernier.' },
    okText: 'Six retraits, six sommes refusées, six croix dans un registre. **Elle ne gardait rien : elle rapportait.** Un maître chanteur s’enrichit. Elle, en huit ans, elle a perdu vingt euros.', sets: ['banque_ok'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Edmée Escoffier', docName: 'Dr Hector Malzac, médecin légiste', from: 'l’institut médico-légal, une salle blanche avec un gilet vert sur un cintre', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    intro: [L('malzac', 'Bonjour. J’ai mis son gilet sur un cintre : elle n’aurait pas aimé qu’on le plie n’importe comment. J’ai le temps pour quatre examens, et c’est vous qui choisissez. Je vous préviens, elle est mieux coiffée que moi.')],
    zones: [
      { id: 'tete', label: 'La tempe gauche', key: true, sets: ['tempe_perles'], lines: [L('malzac', 'Neuf petits ronds, l’un sous l’autre, comme les boutons d’une chemise. Un sol, cela fait une grande tache. Un marteau, cela fait un rond. **Ceci, c’est le bord de quelque chose. Quelque chose de haut, de droit, et de très décoré.** Dans une banque de 1911, je vous souhaite bien du courage.')] },
      { id: 'main-d', label: 'La main droite', key: true, item: 'trousseau', lines: [L('malzac', 'Des clés. Quatre, et une étiquette. Elle les tenait si fort que j’ai dû lui parler. **On ne serre pas ses clés comme cela quand on a peur. On les serre quand on est occupé, et que l’on compte bien revenir travailler.** Je vous les envoie. Regardez l’étiquette, des deux côtés.')] },
      { id: 'pied-g', label: 'Les chaussures', key: true, sets: ['talons_rapes'], lines: [L('malzac', 'Les talons sont râpés, tous les deux, et par-derrière. On l’a prise sous les bras, et on l’a tirée. Pas loin : un mètre. Et doucement : les chaussures sont restées aux pieds. **Quelqu’un s’est donné beaucoup de mal pour ne pas lui en faire.**')] },
      { id: 'bras-d', label: 'La manche droite', key: true, sets: ['manche_dessin'], lines: [L('malzac', 'Regardez l’envers de la manche. Un carré, un trait, un carré. C’est le carrelage du couloir, imprimé dans le coton, comme un drap sur une joue. **Quand la brigadière est arrivée, à 21 h 05, il y était déjà, et la main était froide.** On m’a dit : tombée à 20 h 10. Je ne dis pas que l’on m’a menti. Je dis que l’on m’a donné une heure.')] },
      { id: 'poitrine', label: 'Le gilet vert', key: true, sets: ['gilet_couture'], lines: [L('malzac', 'Il y a une poche intérieure, et elle est cousue. Fermée. Avec du **fil rouge**, à tout petits points. Cela craque sous le doigt : c’est du papier. Je n’ai pas le droit de découdre sans un mot du juge. Je le lui ai demandé. Il dort. J’attends, avec mes petits ciseaux.')] },
      { id: 'main-g', label: 'La main gauche', sets: ['encre_gauche'], lines: [L('malzac', 'Elle était droitière : les cals sont à droite, à cause des clés. Et pourtant, là, sur l’index **gauche**, il y a de l’encre bleue. Elle écrivait de la main gauche. Pas longtemps, et pas bien. Je ne vois que deux raisons : se casser le bras droit, ou ne pas vouloir que l’on reconnaisse son écriture. Le bras droit va très bien.')] },
      { id: 'visage', label: 'Le visage', sets: ['sourire_vu'], lines: [L('malzac', 'D’habitude, je ne parle pas du visage. Mais là, je suis obligé. Elle a les lèvres comme cela. [Il montre. Ce n’est pas très réussi.] **Elle souriait. Pas un petit sourire poli : un sourire de quai de gare.** Quand cela lui est arrivé, elle venait de voir quelqu’un qu’elle attendait depuis longtemps.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
const SYS = (t) => [L('sys', t)];
export const contacts = [
  { id: 'commandante', num: '03 53 01 20 33', name: 'Régine Vauthier, commandante',
    scripts: [
      { when: { act: 3, flag: 'foule_retard' }, lines: [L('vauthier', 'Vauthier. Cent soixante personnes, deux cents croissants. Il paraît que l’on n’a jamais vu une queue aussi calme. Un monsieur m’a demandé si je travaillais à la banque. J’ai dit que non. Il m’a répondu : « Dommage. »')] },
      { when: { act: 3 }, lines: [L('vauthier', 'Vauthier. Il y a cent personnes sur la place, et elles ont toutes une petite clé à la main. On dirait qu’elles attendent de remonter la même pendule. Dépêchez-vous un peu.')] },
      { when: { act: 2 }, lines: [L('vauthier', 'Vauthier. Une caméra allumée, qui regarde pendant une heure, et qui ne voit rien. Le juge m’a demandé si c’était possible. Je lui ai dit que j’avais eu un mari comme cela.')] },
      { lines: [L('vauthier', 'Vauthier. Je suis toujours devant la porte. Le monsieur de Paris est reparti avec son stéthoscope. Il m’a dit qu’elle avait « un très beau cœur ». Je crois qu’il parlait de la porte.')] }
    ] },
  { id: 'lafourcade', num: '06 39 98 17 05', name: 'Brigadière Quitterie Lafourcade',
    scripts: [
      { when: { act: 3, notItem: 'blouse' }, item: 'blouse', lines: [L('lafourcade', 'Lafourcade. Pendant que je vous ai : la blouse grise est toujours sur sa chaise, au guichet 3. Tout le monde passe devant, et personne n’ose s’asseoir. Je vous la mets sous scellé. Je ne la déplie pas. J’aurais l’impression de défaire un lit.')] },
      { when: { act: 3, notItem: 'mouvement' }, item: 'mouvement', lines: [L('lafourcade', 'Lafourcade. Aux archives, derrière la deuxième armoire, j’ai trouvé une navette toute propre, avec une petite machine dedans. Comme personne ne venait la chercher, je l’ai gardée dans ma poche. Elle ne fait aucun bruit. Je vous l’envoie. Elle me manque déjà.')] },
      { when: { act: 3 }, lines: [L('lafourcade', 'Lafourcade. Je suis dans le sas. Je crois que cela fait un moment. À chaque fois que la porte s’ouvre, je me retrouve en bas. … Ce n’est pas grave. On rencontre du monde.')] },
      { when: { act: 2, flag: 'z:miroir' }, lines: [L('lafourcade', 'Lafourcade. Alors, c’était cela ? [Un long soupir.] J’ai grandi chez une tante qui avait une armoire à trois portes. J’ai mis dix ans à trouver la salle de bains. **Pour une fois, ce n’est pas moi qui me suis trompée de chemin.**')] },
      { when: { act: 2 }, lines: [L('lafourcade', 'Lafourcade. Ne me dites pas « à gauche ». Dites-moi ce qu’il y a au mur. … Il y a un mur. Bon. Alors je suis au bon endroit.')] },
      { lines: [L('lafourcade', 'Brigadière Quitterie Lafourcade, seule sur place. Si vous voulez que j’aille quelque part, touchez l’endroit sur la carte, et j’y vais, avec la caméra. Il faut que je vous dise une chose. Je n’ai aucun sens de l’orientation. À l’école de gendarmerie, j’ai eu le premier prix de tir, et le dernier de boussole. **Mais je ne m’arrête jamais. En général, je finis par arriver.**')] }
    ] },
  { id: 'malzac', num: '03 53 01 20 41', name: 'Dr Hector Malzac, médecin légiste',
    scripts: [
      { when: { notItem: 'trousseau' }, item: 'trousseau', lines: [L('malzac', 'Malzac. J’ai toujours son trousseau de clés sur mon bureau. Chaque fois que je passe, je le remets droit. Je vous l’envoie. Il y a une étiquette. Regardez-la des deux côtés : moi, j’ai mis une heure à y penser.')] },
      { when: { act: 3 }, lines: [L('malzac', 'Malzac. Le juge s’est réveillé, il a signé, et j’ai décousu le gilet. Il y avait une lettre (C05). Je ne lis jamais les lettres des autres. J’ai lu celle-là. Ensuite, j’ai recousu la poche. Je ne sais pas pourquoi. J’ai gardé la même couleur de fil.')] },
      { when: { act: 2 }, lines: [L('malzac', 'Malzac. J’ai voulu vérifier mon rapport, avec un melon. Je ne vous dis pas dans quel état est le couloir, ni dans quel état est ma secrétaire. Mais la marque est la bonne, et j’ai enfin déjeuné.')] },
      { lines: [L('malzac', 'Malzac. Ces neuf marques m’empêchent de déjeuner. J’ai essayé un peigne, une fermeture à glissière et le bord d’une tarte. La tarte, c’était surtout pour déjeuner.')] }
    ] },
  { id: 'labo', num: '03 53 01 20 52', name: 'Perrine Dargent, laboratoire',
    scripts: [
      { when: { act: 3 }, lines: [L('dargent', 'Laboratoire, Dargent. J’ai refait l’essai, sur mon bureau, avec un cintre. Ensuite, j’ai fait autre chose, et j’ai complètement oublié. **Et puis le cintre est tombé tout seul.** J’ai crié. Maintenant, je sais ce qu’ils ont ressenti, devant leur écran.')] },
      { when: { act: 2 }, lines: [L('dargent', 'Laboratoire, Dargent. J’ai mesuré les perles de tout ce qui a des perles, y compris le collier de ma mère. Elle a voulu savoir pourquoi. Je lui ai dit : « Pour l’éliminer. » Elle ne m’a pas reparlé depuis.')] },
      { lines: [L('dargent', 'Laboratoire, Dargent. J’ai écouté seize minutes de banque, au casque, dans le noir. Une porte, une pendule, une dame qui ronfle. **Le petit a raison : personne ne garde les bruits.** J’ai réécouté le bonsoir. Je n’en avais pas besoin.')] }
    ] },
  { id: 'comptoir', num: '02 61 91 19 11', name: 'Comptoir Saint-Éloi, le hall',
    scripts: [
      { when: { act: 3 }, lines: [L('marguerite', 'Comptoir Saint-Éloi, j’écoute. … Oui, toujours moi. On me laisse répondre, cela occupe mes mains. Un monsieur vient de demander si on ouvrait bien à 8 h 30. Je lui ai dit : « Oui, et profitez-en. »')] },
      { sets: ['hall_marguerite'], lines: [L('marguerite', 'Nous sommes fermés. … Pour toujours, oui. Mais vous pouvez rester en ligne, si vous voulez. Je suis dans le fauteuil juste à côté, et je ne dors plus.')] }
    ] },
  { id: 'soussol', num: '02 61 91 19 17', name: 'Le téléphone du sous-sol',
    scripts: [
      { when: { act: 2 }, lines: [L('sys', '[Cela sonne. Une fois, neuf fois, douze fois. On décroche.]'), L('lafourcade', 'Ne raccrochez pas ! Laissez sonner ! … Trop tard. **C’est comme cela que je retrouve le couloir : j’appelle, et je marche vers le bruit.** Vous pouvez refaire le numéro dans cinq minutes ?')] },
      { lines: [L('sys', '[Cela sonne très longtemps. On décroche.]'), L('lafourcade', 'Allô ? Bureau de Mme Escoffier… Oh, c’est vous. Cela sonnait, et il n’y avait personne. J’ai couru. J’ai cru que c’était pour elle. [Un temps.] Je le note, on ne sait jamais : **jeudi soir, si quelqu’un avait appelé, tout le hall aurait entendu que cela sonnait dans le vide.**')] }
    ] },
  { id: 'edmee', num: '02 61 91 06 62', name: 'Edmée Escoffier, son répondeur',
    scripts: [
      { sets: ['edmee_repondeur'], lines: [L('edmee', 'Vous êtes chez Edmée. Je ne peux pas vous répondre, je vous tourne le dos. Parlez quand même : j’ai des oreilles.'), L('sys', '[Un message. Vendredi, 2 h 15 du matin.]'), L('sys', '[Quelqu’un respire. Derrière lui, une machine à café finit de couler. Il ouvre la bouche, il la referme. Et il raccroche, très doucement, comme on ferme la porte d’une chambre.]')] }
    ] },
  { id: 'aissata', num: '05 36 49 33 18', name: 'Aïssata Diop, Toulouse',
    scripts: [
      { when: { act: 3 }, lines: [L('aissata', 'Il a parlé ? … Bien. Il me rappelle quand il veut, même s’il ne dit rien. Il a l’habitude de m’envoyer des bruits. Cette nuit, il m’a envoyé celui d’une porte de quatre tonnes. Je l’ai écouté dans l’ascenseur.')] },
      { lines: [L('aissata', 'Service des urgences, Aïssata Diop. … Ah. Oui, je suis sa sœur. Écoutez, sa blouse, il ne me la prête même pas à moi. **S’il l’a prêtée, c’est à quelqu’un à qui il doit quelque chose.** Il a envoyé cent douze lettres pour trouver ce travail, et une seule personne l’a rappelé. Je dois vous laisser, on m’appelle. Dites-lui de manger.')] }
    ] },
  { id: 'lilas', num: '02 61 91 30 08', name: 'Lilas Doucet, fleuriste',
    scripts: [
      { when: { act: 3 }, lines: [L('lilas', 'Fleurs Doucet. … Ah. Vous avez lu le livret. [Un silence.] Ce jour-là, avec l’enveloppe, je lui ai donné une fleur : le tout premier œillet sorti de ma vitrine, que j’avais gardé. Edmée m’a dit : « Celui-là, je le mets au coffre. » **Je croyais que c’était une façon de parler.**')] },
      { lines: [L('lilas', 'Fleurs Doucet, bonjour, je rentre du marché. … Encore vous. Les vingt roses, je ne vous dirai pas qui c’était. Il a payé en pièces, il a compté trois fois, et il m’a demandé si cela suffisait. Je lui ai dit : « Pour quoi faire ? » Il m’a dit : **« Pour avoir vingt ans sans son père. »**')] }
    ] },
  { id: 'gaston', num: '02 61 91 08 88', name: 'Gaston Ribeiro, Café de la Gare',
    scripts: [
      { when: { act: 3 }, lines: [L('gaston', 'Café de la Gare. … Vous savez, alors. [Le percolateur souffle.] Vous entendez ? C’est lui. Huit ans, pas une panne. Tous les matins, je fais un café de trop, et je le pose au bout du comptoir. Il passe de l’autre côté de la rue. **Dites-lui que le café est prêt. Il l’est depuis 2027.**')] },
      { when: { act: 2 }, lines: [L('gaston', 'Café de la Gare. Il y a déjà du monde sur la place, avec ce froid. Je leur ai porté des chaises. Ils ne s’assoient pas. Personne ne veut être assis, le jour où l’on enterre une banque.')] },
      { lines: [L('gaston', 'Café de la Gare. … Non, je n’ai rien dit. Si, j’ai dit « là-dedans ». C’est tout ce que j’ai dit. J’ai promis à une dame de ne rien raconter, et elle vient de mourir. **Vous croyez que cela compte encore, une promesse ? Moi, je crois que oui.**')] }
    ] },
  { id: 'ismael', num: '06 39 98 31 07', name: 'Ismaël Diop',
    scripts: [
      { when: { act: 3 }, lines: [L('ismael', 'Oui ? … Je suis au guichet 3. J’ai réécouté la bande. À 10 minutes 52, il y a le choc. Et moi, juste après, je dis : « Ça, c’est Edmée. » Je le dis en souriant. Cela s’entend. **Je voudrais bien ne plus savoir faire la différence.**')] },
      { when: { act: 2 }, lines: [L('ismael', 'Allô ? Ne quittez pas, j’enregistre le givre sur la verrière. … Il ne fait pas beaucoup de bruit. Mais il en fait.')] },
      { lines: [L('ismael', 'Diop, guichet 3. … Ma blouse ? Elle est sur la chaise. Oui, elle est pliée. Oui, c’est bien plié. [Il parle plus vite.] J’ai fait des progrès.')] }
    ] },
  { id: 'farah', num: '06 39 98 34 26', name: 'Farah Nasri',
    scripts: [
      { when: { act: 3 }, lines: [L('farah', 'Farah. … Il est à côté de moi. On ne se dit rien. Il m’a prêté une oreille de son écharpe. Je peux vous rappeler ?')] },
      { when: { act: 2 }, lines: [L('farah', 'Farah Nasri. Mme Vidal a oublié son code, elle m’appelle du trottoir. Je ne devrais pas le savoir. … C’est la date de naissance de son chien.')] },
      { lines: [L('farah', 'Farah Nasri. Vous avez respiré ? Moi non plus. Les autres rangent, ou ils boivent du café. **Moi, je regarde le panier. Il est cinq heures, et j’attends qu’il en tombe un sixième.**')] }
    ] },
  { id: 'cyprien', num: '06 39 98 44 70', name: 'Cyprien Montfort, groupe Proxima',
    scripts: [
      { when: { act: 3 }, lines: [L('cyprien', 'Montfort. Le siège me demande si l’ouverture se passera « dans la dignité ». C’est dans le modèle n° 4, à la ligne 12. [Un temps.] Trente et une agences. **C’est la première fois que quelqu’un reste pour le dernier jour.**')] },
      { when: { act: 2 }, lines: [L('cyprien', 'Montfort. J’ai écrit une lettre d’excuses à la famille. Modèle n° 4. Il y a des cases à remplir. Dans la case « Nom de l’être cher », j’ai écrit Edmée. Et puis je me suis aperçu qu’elle n’avait pas de famille. Je l’ai gardée. Je ne savais pas à qui l’envoyer.')] },
      { lines: [L('cyprien', 'Cyprien Montfort, groupe Proxima. Nous parlons d’un malaise. C’est le mot que l’on m’a donné. … Je vous demande pardon, j’ai les doigts gelés, je vais raccrocher de l’autre main.')] }
    ] },
  { id: 'marguerite', num: '02 61 91 07 81', name: 'Marguerite Desormeaux, chez elle',
    scripts: [{ lines: [L('marguerite', '[Son répondeur.] Vous êtes chez Marguerite Desormeaux. Si l’on est jeudi, je suis à la banque. Si l’on n’est pas jeudi, je dors. Dans les deux cas, ne vous inquiétez pas. Parlez après le bip, et articulez : je ne suis pas sourde, mais ma machine, si.')] }] },
  { id: 'lucienne', act: 2, num: '02 61 91 45 03', name: 'Lucienne Chabert',
    scripts: [
      { when: { act: 3, flag: 'billet_lu' }, lines: [L('lucienne', 'Il m’a rappelée. Il m’a dit : « Maman, il y a une dame qui m’a lu un papier, et c’était elle qui l’avait écrit. » Et il a pleuré comme quand il avait six ans. [Elle se mouche.] **Vous direz à cette dame que je fais des beignets le dimanche.**')] },
      { lines: [L('lucienne', 'Chabert. … À l’école, on m’a convoquée douze fois. Il rendait des feuilles blanches. Très propres. Le maître disait : « Il se moque de moi. » Je lui ai dit : « Regardez-les, vos feuilles. Il n’y a pas un pli. **Un enfant qui se moque, cela fait des taches.** »')] }
    ] },
  { id: 'courrier', act: 2, num: '02 61 91 24 24', name: 'Élie Santos, « Le Courrier de Corvanne »',
    scripts: [
      { when: { act: 3 }, lines: [L('santos', 'Santos, du Courrier. J’ai retrouvé le carnet de mon grand-père, celui de juillet 1979. Il était revenu sur place, la nuit d’après, tout seul. Il a écrit : « **J’ai cherché ce gardien partout. J’ai fini par en voir un, tout au bout. Il cherchait quelqu’un, lui aussi.** » On ne l’a jamais publié. Le rédacteur en chef a cru qu’il avait bu.')] },
      { lines: [L('santos', 'Le Courrier de Corvanne, Élie Santos. Mme Rossignol ? Toute la rédaction l’adore. On a voulu faire son portrait, pour ses quatre-vingt-cinq ans. On n’a trouvé ni son adresse, ni son mari, ni son chat. **Et elle a toujours l’air d’appeler d’un bureau : on entend une agrafeuse.** Ne lui dites pas que je vous l’ai dit.')] }
    ] },
  { id: 'proxima', act: 2, num: '01 99 00 82 00', name: 'Groupe Proxima, le siège',
    scripts: [{ lines: [L('sys', '[« Bienvenue chez Proxima, le groupe qui se rapproche de vous. Pour fermer une agence, tapez 1. Pour fermer plusieurs agences, tapez 2. Pour parler à quelqu’un, rappelez entre 14 h 10 et 14 h 20. »]'), L('sys', '[Une musique. Elle s’arrête. Elle recommence.]')] }] },
  { id: 'vanier', act: 2, num: '03 53 01 58 14', name: 'Horlogerie Vanier, Besançon',
    scripts: [
      { when: { act: 3 }, lines: [L('vanier', 'Vanier. … Sur une glace ? Vous avez accroché mon mouvement à une glace ? [Un silence d’horloger.] Il a tenu ? … Une heure pile ? … Bien sûr qu’il a tenu. Ce n’est pas une question. **Mais ce n’est pas pour cela que je les fais.**')] },
      { sets: ['vanier_heure'], lines: [L('vanier', 'Horlogerie Vanier, bonjour, je suis levé. Un mouvement de porte forte ? Il compte des heures, il ne sonne pas, et il ne se trompe pas. Mon père disait : une porte forte, cela ne prévient pas. … Accroché à autre chose qu’une porte ? Tout ce qui a un anneau. **Le minimum, c’est une heure. Pour moins que cela, mon père disait : attendez vous-même.**')] }
    ] },
  { id: 'haddou', act: 2, num: '02 61 91 44 05', name: 'M. Haddou, opticien',
    scripts: [
      { when: { act: 3 }, lines: [L('haddou', 'Haddou, opticien. J’ai regardé dans mes fiches, comme promis. Vos clients du Comptoir ? J’en ai trois avec des verres. Mme Desormeaux, qui a perdu sa chamoisette en 2031. Mme Escoffier, qui essuyait ses lunettes avec son gilet. **Et un monsieur très poli, qui m’en redemande une tous les ans, parce qu’il a peur d’user la sienne.**')] },
      { sets: ['haddou_rouges'], lines: [L('haddou', 'Haddou, opticien, bonjour. La chamoisette bleue ? Je l’offre avec chaque paire, depuis 1998. Cela fait la moitié de la ville. … Mme Escoffier ? Le 26 juin. Elle en a essayé vingt. Chaque fois, elle me tournait le dos, et elle demandait : **« Et de derrière, qu’est-ce qu’on voit ? »** J’ai dit : les branches. Elle a pris les rouges.')] }
    ] },
  { id: 'benedicte', act: 2, num: '06 39 98 49 11', name: 'Bénédicte Castellan',
    scripts: [
      { when: { act: 3 }, lines: [L('benedicte', 'Castellan. … Non, pas ce matin. Mme Rossignol est aphone. [Un temps.] J’ai quarante et une lettres dans mon tiroir, et une seule signature qui compte. Je me demande si l’on peut la reprendre. Je relis le contrat. Je le lis avec la voix de quelqu’un d’autre, c’est plus facile.')] },
      { sets: ['benedicte_voix'], lines: [L('benedicte', '[Une toute petite voix, qui tremble.] Allô, ici Mme veuve… [Elle s’arrête. Une autre voix, égale, comme une règle.] Castellan. Direction. … **Vous avez entendu quelque chose ?**')] }
    ] },
  { id: 'rodrigue', act: 2, num: '06 39 98 45 12', name: 'Rodrigue Chabert',
    scripts: [
      { when: { act: 3 }, lines: [L('rodrigue', 'Chabert. Je graisse la trappe. Je sais, elle l’est déjà. Mais elle va s’ouvrir devant du monde.')] },
      { lines: [L('rodrigue', 'C’est qui ? … Il y a un nom qui s’affiche, sur ce téléphone. Je le regarde chaque fois. **C’est joli. Je ne sais pas ce que cela dit.**')] }
    ] },
  { id: 'augustin', act: 3, num: '06 39 98 58 20', name: 'Augustin Bonnefoy',
    scripts: [{ lines: [L('augustin', 'Bonnefoy, j’écoute. … Vous avez bu quelque chose de chaud, au moins ? [Une cuillère tourne dans une tasse.] Demandez-moi ce que vous voulez. On va regarder. … Non. Pardon. C’est une habitude.')] }] },
  { id: 'pauline', act: 3, num: '06 39 98 29 12', name: 'Pauline Bonnefoy',
    scripts: [{ lines: [L('pauline', 'Il n’a rien fait, mon père. Il ne fait jamais rien : il rend service. … Mes vingt ans ? On avait mis son assiette. À minuit, je l’ai enlevée. Le lendemain, il y avait vingt roses devant ma porte, et une carte. J’ai mis neuf ans à ne plus lui en vouloir. **Et cette nuit, je n’arrive pas à dormir, et je ne sais pas pourquoi c’est à cela que je pense.**')] }] }
];

// ---------- Messages de la nuit ----------
const VA = { from: 'vauthier', fromName: 'Régine Vauthier, commandante', num: '03 53 01 20 33' };
const LA = { from: 'lafourcade', fromName: 'Brigadière Quitterie Lafourcade', num: '06 39 98 17 05' };
const DA = { from: 'dargent', fromName: 'Perrine Dargent, laboratoire', num: '03 53 01 20 52' };
const MZ = { from: 'malzac', fromName: 'Dr Hector Malzac', num: '03 53 01 20 41' };
const APPEL = L('vauthier', 'Tournez autour du couloir des coffres, en 3D, et regardez bien ce qu’il y a au bout. Prenez la navette en main, et dévissez-la. Et quand quelqu’un vous dit qu’il a vu quelque chose de ses yeux, demandez-lui où il était assis.');
export const msgs = [
  { id: 'vauthier_call', act: 1, trig: { after: 3 }, kind: 'call', ...VA,
    variants: [
      { if: 'ep2:solved', lines: [L('vauthier', 'C’est Vauthier. Oui, celle de l’Alcyon. Après la plateforme, j’ai demandé un endroit qui ne bouge pas. On m’a mutée à l’intérieur des terres, et depuis hier soir, je suis devant une porte de quatre tonnes. Elle ne bouge pas. **Même quand on le lui demande.**'), APPEL] },
      { if: 'ep1:solved', lines: [L('vauthier', 'C’est Vauthier. Oui, celle de Merlevent. Vous vous souvenez de cette ville qui tenait sur une table ? Ici, c’est le contraire : un sous-sol grand comme un appartement, et l’on y voit quelqu’un, très loin, tout au bout. Expliquez-moi cela.'), APPEL] },
      { if: 'epc16:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’un navire dont vous aviez compté les marches. Ici, ce sont des carreaux. Il y en a soixante, et ils reviennent au même endroit. Comptez quand même.'), APPEL] },
      { if: 'epc15:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une sonnette que personne n’avait entendue. J’ai mieux : une femme que personne n’a vue tomber, et ils étaient sept à la regarder.'), APPEL] },
      { if: 'epc4:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une nuit pleine de machines. J’en ai une ici. Elle prend deux photos par minute, elle ne dort jamais, et elle jure qu’il ne s’est rien passé.'), APPEL] },
      { if: 'epc1:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une source que personne n’avait comptée. J’ai un couloir qui a quatre côtés, et une brigadière qui en a trouvé cinq. Vous devriez vous entendre.'), APPEL] },
      { lines: [L('vauthier', 'Commandante Vauthier, section de recherches. Nous ne nous connaissons pas encore. J’ai été mutée de la montagne à la mer, et de la mer à l’intérieur des terres. J’avais demandé du calme. J’ai une porte de quatre tonnes, sept témoins, et un seul alibi pour tout le monde.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...VA,
    text: 'Première écoute : à 4 h 10, Ismaël Diop a appelé sa sœur, à Toulouse. Écran « Écoutes téléphoniques », ou pièce A12. Écoutez, puis relevez la phrase qui compte. Une seule. Et doucement avec lui : il a vingt et un ans, et il enregistre le silence pour ne pas pleurer.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'malzac', fromName: 'Dr Hector Malzac (appel vidéo)', num: '03 53 01 20 41',
    text: 'Le docteur Malzac vous appelle en vidéo : il examine Edmée Escoffier, et il voudrait que l’on regarde avec lui. Vous choisissez quatre examens.' },
  { id: 'navette_sms', act: 1, trig: { item: 'navette' }, kind: 'sms', ...DA,
    text: 'La navette est dans vos scellés. Prenez-la en main : écran « Preuves en 3D ». Regardez la bague de feutre, puis dévissez le bouchon. Doucement. Quand vous aurez lu le billet, regardez aussi le point, à la fin. Je suis restée longtemps sur ce point.' },
  { id: 'trousseau_sms', act: 1, trig: { item: 'trousseau' }, kind: 'sms', ...DA,
    text: 'Le trousseau est dans vos scellés. Faites-en le tour, écran « Preuves en 3D » : l’étiquette est écrite des deux côtés, et personne ne retourne jamais une étiquette. Moi non plus. C’est le docteur Malzac qui me l’a fait remarquer, avec un petit air.' },
  { id: 'couloir_sms', act: 1, trig: { after: 10 }, kind: 'sms', ...LA,
    text: 'Le couloir des coffres est à vous, en 3D (écran « Carte », Le couloir des coffres, puis « Examiner »). On peut en faire le tour, monter, et se mettre devant la porte forte pour regarder tout au bout. Si vous voyez quelqu’un, ne courez pas. J’ai essayé. Cela ne sert à rien, et on arrive au même endroit.' },
  { id: 'gaston_voice', act: 1, trig: { after: 13 }, kind: 'voice', from: 'gaston', fromName: 'Un café, rue de la Gare (message vocal)', num: '02 61 91 08 88',
    lines: [L('gaston', 'Café de la Gare, bonjour. Je vois de la lumière, dans la banque, et des gendarmes devant. Est-ce que M. Augustin est là-dedans ? … Il va bien ? … C’est que d’habitude, le matin, il passe. Pas chez moi. En face, sur l’autre trottoir. [Une grosse machine souffle.] **Non, ne lui dites pas que j’ai appelé. Surtout pas. Il serait gêné.** Je suis au 02 61 91 08 88, toute la journée. Et toute la nuit, on dirait.')] },
  { id: 'trousseau_relance', act: 1, trig: { after: 20 }, when: { notItem: 'trousseau' }, kind: 'sms', ...MZ,
    text: 'J’ai toujours le trousseau d’Edmée Escoffier sur mon bureau. Si vous le voulez, appelez-moi au 03 53 01 20 41, et je vous l’envoie. Il y a une étiquette, avec quelque chose d’écrit derrière. Je ne vous dis pas quoi. Je suis très content de l’avoir vu avant tout le monde.' },
  { id: 'conduit_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...LA,
    text: 'Sur le côté nord, il y a un conduit d’aération qui descend dans la salle des coffres. Il est grand comme une boîte à chaussures. J’y ai passé la tête, puis la lampe. La lampe est mieux passée. Je vous la laisse (écran « Carte », Le couloir des coffres, « Regarder par le conduit »). Il y a quelque chose qui ne va pas, là-dedans.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...VA,
    text: 'La commandante vous appelle. Elle a le juge sur une oreille et le groupe Proxima sur l’autre. Elle voudrait que l’un des deux ait tort. Décrochez.' },
  { id: 'ar_sms', act: 2, trig: { after: 6 }, kind: 'sms', ...DA,
    text: 'La caméra écrit tous les mots qu’elle lit (A05). Avec cela, et avec la taille des lettres, j’ai refait le couloir, tel qu’elle le voyait jeudi, à 19 h 05. Posez-le sur celui de maintenant (écran « Réalité augmentée »), et tirez le rideau. Attention à la marche : il n’y en a pas, mais on la cherche.' },
  { id: 'rossignol_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'rossignol', fromName: 'Mme veuve Rossignol, 84 ans (message vocal)', num: '06 39 98 49 11',
    lines: [L('rossignol', 'Allô, la gendarmerie ? Ici Mme veuve Rossignol, quatre-vingt-quatre ans. On me dit qu’une employée est morte, et que le groupe Proxima parle d’un malaise. Un malaise ! De mon temps, une banque avait la politesse de mieux mentir. Edmée Escoffier n’a jamais été en retard. Elle n’a jamais été malade. Elle ne m’a pas… [La voix descend d’un seul coup, et elle a trente ans de moins.] **Elle ne m’a pas adressé la parole depuis le 5 juin.** … [Elle tousse. La vieille dame revient.] Et je ne vous embrasse pas.')] },
  { id: 'chiffon_sms', act: 2, trig: { item: 'chiffon' }, kind: 'sms', ...DA,
    text: 'Le chiffon est arrivé, au bout de son crochet. Il y a un nom dans le coin : Haddou, opticien, 02 61 91 44 05. J’ai appelé pour vous, il était déjà debout. Il a demandé si c’était grave. J’ai dit que c’était surtout très sale.' },
  { id: 'angle_sms', act: 2, trig: { flag: 'z:photo' }, kind: 'sms', ...LA,
    text: 'De la verrière, vous êtes sûrs ? Je suis entrée par là, hier soir, et j’avais juré de ne pas y remonter. J’y suis. Je tiens la rampe, et la rampe me tient. Écran « Carte », La passerelle de la verrière, « Examiner » : tournez, montez, reculez, jusqu’à retrouver exactement la même image que Farah Nasri. Je ne regarde pas. Dites-moi quand c’est fini.' },
  { id: 'farah_sms', act: 2, trig: { after: 12 }, kind: 'sms', from: 'farah', fromName: 'Farah Nasri', num: '06 39 98 34 26',
    text: 'Bonjour. Je voudrais corriger ma déposition. J’ai dit que je n’avais pas ouvert la dernière navette. J’ai dit que j’étais aux archives. J’ai dit que tout allait bien. On a le droit de changer combien de phrases ? F. Nasri.' },
  { id: 'mandat_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...VA,
    text: 'Le juge a signé, en robe de chambre. Vous pouvez entrer dans la salle des coffres, par la trappe. Elle a un ressort : elle se referme toute seule, au bout de cinq minutes, et la brigadière n’a pas prévu d’y passer la nuit. C’est le Chef d’équipe qui donne le signal (écran « Carte », La salle des coffres, « Examiner »). Regardez ce que l’on a forcé. Et regardez surtout ce que l’on n’a pas ouvert.' },
  { id: 'tap3_sms', act: 3, trig: { after: 2 }, kind: 'sms', ...VA,
    text: 'Deux choses. À 6 h 50, Augustin Bonnefoy a rassuré sa fille : troisième écoute (C01). Il y a une phrase de trop. Et la banque d’Edmée Escoffier a répondu (C04, écran « Relevé bancaire »). Oui, elle avait un compte ailleurs. Quinze lignes. La brigadière a déjà écrit « chantage » dans la marge. Elle écrit au stylo.' },
  { id: 'adn_sms', act: 3, trig: { after: 3 }, when: { item: 'blouse' }, kind: 'sms', ...DA,
    text: 'Au col de la blouse grise, il y a un cheveu clair et beaucoup de sueur. Écran « Test ADN ». Une cartouche, un nom, douze minutes. Choisissez bien. La machine fait un bruit de grille-pain, et à la fin, je sursaute toujours.' },
  { id: 'blouse_relance', act: 3, trig: { after: 4 }, when: { notItem: 'blouse' }, kind: 'sms', ...LA,
    text: 'La blouse grise est toujours sur sa chaise, au guichet 3. Je suis passée devant quatre fois, dont trois par erreur. Si vous la voulez sous scellé, appelez-moi au 06 39 98 17 05, ou touchez « Les guichets » sur la carte.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'augustin', from: 'augustin', fromName: 'Bureau des conseillers (vidéo)', num: '02 61 91 19 11',
    text: 'Augustin Bonnefoy accepte de répéter sa version devant la caméra. Il a servi deux cafés. Il n’y a qu’une chaise en face de lui, et personne dessus. Écoutez-le, et interrompez-le avec la bonne preuve, au bon moment.' },
  { id: 'cyprien_sms', act: 3, trig: { after: 8 }, kind: 'sms', from: 'cyprien', fromName: 'Cyprien Montfort, groupe Proxima', num: '06 39 98 44 70',
    text: 'J’ai regardé la file, par la fenêtre. Chacun a son numéro. Sauf six personnes, au premier rang : un cafetier, une fleuriste, un chauffeur de bibliobus, une infirmière, une boulangère, et une dame avec des partitions. Je leur ai dit, par la fente du courrier, qu’ils n’avaient pas de casier. Ils m’ont répondu : « Justement. » C. M.' },
  { id: 'marguerite_voice', act: 3, trig: { flag: 'z:pendule' }, kind: 'voice', from: 'marguerite', fromName: 'Marguerite Desormeaux (message vocal)', num: '02 61 91 19 11',
    lines: [L('marguerite', 'C’est Marguerite. On vient de m’expliquer, pour la pendule. Cela fait cinquante-cinq ans que je m’assieds dans ce fauteuil, et que je lis l’heure dans la glace. Je me disais : c’est drôle, le jeudi, le temps ne passe pas comme les autres jours. [Elle rit un peu.] Il m’a vue me tromper. Il a ri avec moi, et il a ri gentiment, vous savez. **C’est cela qui me fait de la peine. Il a ri gentiment, et il l’a gardé pour plus tard.**')] },
  { id: 'lafourcade_voice', act: 3, trig: { flag: 'z:casiers' }, kind: 'voice', ...LA, fromName: 'Brigadière Lafourcade (message vocal)',
    lines: [L('lafourcade', 'C’est Lafourcade. Je suis dans la salle des coffres, à genoux. J’ai soulevé les six couvercles, l’un après l’autre. Ce qu’il y a dedans, vous le savez. Je voulais juste vous dire que cela ne pèse rien du tout. On le fait avec un doigt. … **Il est resté huit minutes ici, à la même place que moi. Il lui fallait une seconde.** … Voilà. Je vais sortir. Je crois que je sais par où.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '6 h 30. Mi-temps. La porte forte n’a pas bougé, et moi non plus. Quelqu’un vient de poser une chaise pliante sur la place. Il est le premier de la file, il a un numéro, et il ne me regarde pas. Il regarde l’enseigne.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '8 h 20. En collant l’oreille à la porte, on entend les trois minuteries. Il y a deux cents personnes sur la place, et pas une ne parle. Il me faut votre accusation complète.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '8 h 30. Les trois se sont tues en même temps, et la porte s’est ouverte toute seule, très poliment. Portez quand même votre accusation (pénalité de 15 points). Je retiens tout le monde dans l’escalier. J’ai dit que c’était l’heure de la visite guidée.' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
const TV = { channel: 'TÉLÉ GRANDE COURONNE', anchor: 'Corinne Maubert' };
export const news = [
  { act: 2, ...TV, title: 'Morte entre deux images', img: 'tv-1', alt: 'Une journaliste, un micro à la main. Derrière elle, dans la nuit, la façade d’une petite banque de pierre, et ses grandes lettres. Il en manque une : il ne reste que sa trace, toute sombre.',
    ticker: ['Corvanne : la porte forte ne s’ouvrira qu’à 8 h 30', 'Le Comptoir Saint-Éloi ferme ses portes, 123 ans après les avoir ouvertes', 'Météo : moins quatre degrés, et du soleil, mais plus tard'],
    lines: [
      L('maubert', 'Bonjour. Ici Corinne Maubert, en direct de la place de l’Horloge, où il fait moins quatre. Dans cette banque, derrière moi, une employée est morte hier soir, sous les yeux de sept témoins. Ils ne l’ont pas vue. Ils la regardaient.'),
      L('maubert', 'Selon le groupe Proxima, il s’agirait d’un malaise, survenu entre deux images de la caméra. Entre deux images, il y a trente secondes. J’ai essayé. En trente secondes, j’ai eu le temps de me lever, de tomber, et de me demander ce que je faisais là.'),
      L('maubert', 'Une source proche de l’enquête nous parle aussi d’une « collègue », que l’on n’aurait jamais vue que de dos. Si vous la reconnaissez, et si vous la reconnaissez de dos, appelez-nous. Tout de suite, la météo.')
    ],
    claims: [
      { t: 'Edmée Escoffier est tombée entre deux images, à 20 h 10.', false: true, why: 'Faux. Quand elle apparaît, elle est déjà couchée, et on l’a tirée jusque-là (A14). Son dernier mot et le choc sont de 19 h 06 (A09).' },
      { t: 'Quand elle est apparue à l’écran, sept personnes la regardaient.', false: false, why: 'Vrai. Toutes les sept, un verre à la main (A03). Elles ne s’étaient plus quittées depuis 19 h 45 (A06).' },
      { t: 'Elle travaillait au sous-sol avec une collègue, que la gendarmerie recherche.', false: true, why: 'Faux. Au sous-sol, il n’y a qu’un seul poste. Il n’y en a jamais eu deux (B13).' },
      { t: 'La porte forte n’a pas été forcée.', false: false, why: 'Vrai. Elle est fermée, et sa minuterie tourne (A01).' },
      { t: 'Pendant une heure, la caméra du couloir est tombée en panne.', false: true, why: 'Faux. Elle a pris deux images par minute, toute la soirée, sans en manquer une seule (A05). Elle n’était pas en panne. Elle regardait autre chose.' },
      { t: 'Ce matin, 214 clients viendront vider leur casier.', false: false, why: 'Vrai. À partir de 8 h 30. C’est écrit dans la lettre du 16 novembre (B07).' }
    ] },
  { act: 3, ...TV, title: 'Le casse du siècle, ou presque', img: 'tv-2', alt: 'La même journaliste, à l’aube. Derrière elle, une longue file de gens emmitouflés, devant la banque.',
    ticker: ['Corvanne : six casiers forcés au Comptoir Saint-Éloi', 'Devant la banque, on distribue des couvertures et des croissants', 'Un cafetier ouvre sa terrasse par moins quatre'],
    lines: [
      L('maubert', 'Corinne Maubert, toujours en direct, et toujours par moins quatre. Coup de théâtre : dans la salle des coffres, six casiers ont été forcés. Nous parlons d’un vol, d’un très grand vol. Enfin, d’un vol.'),
      L('maubert', 'Et ce n’est pas tout. La victime, que l’on disait si discrète, aurait reçu de l’argent de plusieurs clients. Beaucoup d’argent. En secret. J’ai demandé pourquoi à la dame du premier rang, avec ses partitions. Elle m’a répondu : « Parlez plus fort. » Et ensuite, elle a souri.'),
      L('maubert', 'Nous avons enfin tenté de joindre Mme veuve Rossignol, 84 ans, qui en sait très long sur cette banque. Elle ne nous reçoit pas ce matin. Elle est, je cite, « à son bureau ». Je relis mes notes. Oui. « À son bureau. »')
    ],
    claims: [
      { t: 'Six casiers ont été forcés dans la salle des coffres.', false: false, why: 'Vrai. Six, et tous parmi les dormants (C02).' },
      { t: 'Le voleur a emporté tout ce qu’il y avait dedans.', false: true, why: 'Faux. Il n’a pas ouvert une seule cassette : la poussière est intacte sur les couvercles (C02).' },
      { t: 'Edmée Escoffier s’est enrichie en faisant chanter ses clients.', false: true, why: 'Faux. Le solde de son livret est à zéro, et elle y a même ajouté vingt euros (C04).' },
      { t: 'Plusieurs clients lui ont versé de l’argent en secret.', false: false, why: 'Vrai. Ils sont six, de 2026 à 2034 (C04). Reste à comprendre pourquoi ils lui demandaient de se taire (C07).' },
      { t: 'Mme veuve Rossignol, 84 ans, est un témoin important.', false: true, why: 'Faux. Il n’y a pas de Mme veuve Rossignol à Corvanne (B11). C’est dommage. On l’aurait bien aimée.' },
      { t: 'En 1979, des voleurs s’étaient déjà enfuis de cette banque sans rien prendre.', false: false, why: 'Vrai. Ils avaient eu peur d’un gardien. La banque n’en avait pas (A10).' }
    ] }
];

// ---------- Appel de la commandante ----------
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', ...VA,
    intro: [L('vauthier', 'Vauthier. Le juge veut une phrase, le groupe Proxima veut une signature, et moi, je voudrais m’asseoir. Trois questions. Répondez comme au guichet : clairement, et sans me faire revenir demain.')],
    outro: [L('vauthier', 'Bien. Continuez. … Une chose, pendant que je vous ai. Cette nuit, je me suis vue dans la vitre du sas. J’ai dit bonsoir. Par réflexe. Je me suis sentie idiote pendant trois secondes, et après, un peu moins seule. Voilà. Ne l’écrivez pas. Au travail.')],
    questions: [
      { q: 'Le groupe Proxima m’envoie un papier tout prêt : « malaise, à 20 h 10 ». Je signe ?',
        opts: [
          { t: 'Oui. Sept témoins, c’est beaucoup.', pts: 8, reply: [L('vauthier', 'Sept témoins qui n’ont rien vu. J’en ai déjà un comme cela, au plafond du sous-sol, et il fait deux photos par minute.')] },
          { t: 'Attendons le rapport complet.', min: 10, reply: [L('vauthier', 'Le docteur Malzac l’a envoyé à 5 h 15. Il attend, lui aussi, et il s’ennuie. Vous venez de me coûter dix minutes.')], fx: 'dix minutes perdues' },
          { t: 'Non. Elle est morte à 19 h 06, une heure avant d’apparaître à l’écran (A09, B02).', ok: true, gain: 3, sets: ['chef_heure'], reply: [L('vauthier', 'Une heure avant d’apparaître. [On entend un papier que l’on déchire en deux, puis en quatre.] C’est la première fois que je signe comme cela. C’est agréable. Merci.')], fx: '+3 pts' }
        ] },
      { q: 'Un seul badge est descendu : celui d’Ismaël Diop. Il a menti, il a avoué qu’il avait menti, et il refuse d’en dire plus. Je l’arrête ?',
        opts: [
          { t: 'Non. À 18 h 55 et demie, son badge est en bas (A11), et sa voix est au guichet 3 (A09).', ok: true, gain: 3, sets: ['chef_badge'], reply: [L('vauthier', 'Un garçon ne peut pas être à deux endroits. Un badge, si. [Elle réfléchit.] Bon. Alors, il protège quelqu’un. Laissez-le tranquille, et donnez-lui à manger. Les gens qui protègent quelqu’un oublient toujours de manger.')], fx: '+3 pts' },
          { t: 'Oui. Il était seul au sous-sol avec elle.', pts: 8, reply: [L('vauthier', 'Son badge était seul au sous-sol avec elle. Je vais donc arrêter le badge. Il fait quatre centimètres sur sept. Vous me prêtez une enveloppe ?')] },
          { t: 'Seulement pour lui faire peur.', pts: 5, reply: [L('vauthier', 'Il a enregistré la mort de quelqu’un qu’il aimait, et il a dit « ça, c’est Edmée ». Je crois que, pour la peur, il a ce qu’il faut.')] }
        ] },
      { q: 'À 8 h 30, 214 personnes descendent au sous-sol, avec 214 paires de chaussures. Donnez-moi une raison de les faire attendre dehors.',
        opts: [
          { t: 'Il fait froid. Elles comprendront.', pts: 5, reply: [L('vauthier', 'Il fait moins quatre. Elles comprendront surtout qu’elles sont dehors.')] },
          { t: 'Le couloir est encore la scène du crime : sur le sol, il y a les deux traits de ses talons (A14).', ok: true, gain: 3, min: -10, sets: ['foule_retard'], reply: [L('vauthier', 'Deux traits gris, et quatre cent vingt-huit semelles. Vous avez raison. … Je vais réveiller le boulanger. Deux cents croissants, sur la note du groupe Proxima. Personne ne quitte une file où l’on distribue des croissants. Cela vous fait dix minutes.')], fx: '+3 pts, et dix minutes gagnées' },
          { t: 'Le juge n’a pas fini son café.', pts: 3, reply: [L('vauthier', 'C’est vrai. Mais c’est vrai tous les matins.')] }
        ] }
    ] }
];

// ---------- Confrontations ----------
const TOT = 'Vous n’avez pas encore de quoi appuyer cette phrase. Revenez avec une preuve : une scène, une visite, un scellé, ou un interrogatoire.';
export const confront = [
  { id: 'billet', act: 2, a: 'farah', b: 'rodrigue', title: 'Farah Nasri face à Rodrigue Chabert : un billet à l’envers',
    intro: 'À l’atelier, devant les quarante petits tiroirs. Elle a encore sa robe du dimanche, sous son gilet. Il a une main dans la poche, et dans cette main, il y a un papier plié.',
    outro: 'Elle prend le billet. Elle le remet à l’endroit. Elle le lit, tout bas, jusqu’à l’heure et jusqu’au lieu. Il écoute les yeux fermés. À la fin, il regarde la pendule de l’atelier. « J’ai onze heures de retard, dit-il. — Je n’avais rien d’autre », dit-elle.',
    tooEarly: TOT,
    rounds: [
      { a: 'Je ne vois pas pourquoi vous me demandez de descendre ici. Je n’ai jamais rien envoyé à personne.', b: 'Moi, je reçois un billet par semaine. Il n’est pas signé.',
        opts: [
          { t: 'Vous vous connaissez, tous les deux ?', reply: [L('farah', 'Il répare la pendule.'), L('rodrigue', 'Elle regarde l’heure.')] },
          { t: 'Jeudi, à 17 h 40, une navette part du guichet 3, et elle arrive ici. Quatre-vingt-dix grammes (B09).', ok: true, requires: ['farah_billet'], sets: ['billet_parti'], reply: [L('farah', '… C’est moi. Depuis septembre, c’est moi. J’avais écrit : « Ce soir, 19 h, la passerelle. »', true), L('rodrigue', '[Il sort le papier de sa poche. Il le regarde comme s’il venait de changer de couleur.] C’était marqué, ça ?')] },
          { t: 'Le tube est réservé au service.', reply: [L('farah', 'Il transporte aussi des pastilles à la menthe. Vous allez mettre une amende ?')] }
        ] },
      { a: 'J’ai attendu vingt-cinq minutes, sous un toit de verre, par zéro degré, avec deux choux à la crème. S’il ne voulait pas, il pouvait me répondre non.', b: 'Je ne savais pas qu’il fallait monter. Je suis resté sur l’échelle. J’attendais que quelqu’un me dise quelque chose.',
        opts: [
          { t: 'Il l’a reçu, et il l’a gardé dans sa poche. Il ne l’a pas lu, madame. Regardez dans quel sens il le tient.', ok: true, requires: ['rodrigue_lire'], sets: ['billet_envers'], reply: [L('rodrigue', 'Je ne sais pas lire. [Il le dit au tiroir, pas à elle.] Voilà. D’habitude, c’est là que les gens parlent plus fort.', true), L('farah', '[Elle ne parle pas plus fort.] … Vous l’avez gardé quand même ? — C’était à moi.')] },
          { t: 'Il n’a peut-être pas osé.', reply: [L('farah', 'Pas osé ? Il règle une horloge à cinq mètres du sol, d’une seule main !')] },
          { t: 'Il avait du travail, avec la pendule.', reply: [L('rodrigue', 'Non. Elle n’avait rien. Je l’ai réglée trois fois, pour rester.')] }
        ] },
      { a: 'Mais alors, les réponses ? Toutes ces semaines ? « Quand vous riez, on dirait un ressort neuf. » Qui m’a écrit cela ?', b: '… [Il regarde la bouche du tube, au plafond.]',
        opts: [
          { t: 'Le groupe Proxima, sans doute.', reply: [L('farah', 'Modèle n° 5 ?')] },
          { t: 'Edmée Escoffier. Elle a dû bien s’amuser.', reply: [L('rodrigue', 'Ne dites pas cela. [Il se lève.] Elle ne s’amusait pas. Elle mettait ses lunettes.')] },
          { t: 'C’est lui. Edmée Escoffier tenait seulement le stylo, de la main gauche, pour que vous ne reconnaissiez pas son écriture.', ok: true, requires: ['rodrigue_billets'], sets: ['billet_lu'], reply: [L('rodrigue', 'C’était de moi. **C’est l’écriture qui était d’elle.**', true), L('farah', '[Elle rit. On dirait un ressort neuf.] Pendant trois mois, j’ai cru que c’était un homme qui faisait des efforts. … Ils étaient deux.')] }
        ] }
    ] },
  { id: 'couloir', act: 2, a: 'marguerite', b: 'ismael', title: 'Marguerite Desormeaux face à Ismaël Diop : l’homme de dos',
    intro: 'Dans le hall. Elle est dans le fauteuil rouge, il est assis par terre, avec son enregistreur. Soixante ans les séparent, et un homme de dos, que chacun croit être seul à avoir vu.',
    outro: 'Elle fouille dans son sac, et elle lui donne une pastille à la menthe. « Edmée me les vendait contre des secrets, dit-elle. Vous me devez un secret. » Il met la pastille dans sa bouche. Il réfléchit. Il garde le secret encore un peu.',
    tooEarly: TOT,
    rounds: [
      { a: 'Un homme, au bout du couloir ? Jeune homme, à votre âge, je voyais des hommes partout. Moi, je n’ai jamais fait le tour de ce sous-sol.', b: 'Je vous jure que je l’ai vu. J’ai couru après. Personne ne me croit.',
        opts: [
          { t: 'Il faisait sombre, monsieur Diop.', reply: [L('ismael', 'Le plafond est en verre, et il y a sept lustres au-dessus.')] },
          { t: 'Elle, elle vous croit. Le 14 juillet 1979, elle a couru devant le même homme (A10).', ok: true, requires: ['marguerite_1979'], sets: ['couloir_1979'], reply: [L('marguerite', '… Il avait une lampe. Le vôtre aussi ? — Non. Il avait une blouse. — [Elle se penche en avant.] Et il courait bien ?', true), L('ismael', 'Comme moi. — Alors, il n’a pas vieilli. C’est très agaçant.')] },
          { t: 'Madame dormait. Laissons-la dormir.', reply: [L('marguerite', 'Je dors le jeudi. Nous sommes vendredi. Continuez.')] }
        ] },
      { a: 'Cinquante-cinq ans que je me demande qui c’était. Un gardien ? Un fantôme ? Un amoureux ? Il n’a jamais montré son visage.', b: 'Moi, j’ai fait deux fois le tour, et je n’ai pas gagné un mètre. Ma chaussure gauche couinait. La sienne aussi.',
        opts: [
          { t: 'Un tour de couloir, c’est trente mètres. Au bout de trente mètres, on se voit soi-même, de dos.', ok: true, requires: ['z:homme'], sets: ['couloir_soi'], reply: [L('ismael', 'J’ai couru après moi ? [Un long silence.] « Un beau garçon. » Elle parlait de… Oh.', true), L('marguerite', 'Alors, j’ai eu peur d’une jeune fille de vingt-six ans. Pendant cinquante-cinq ans. **Si j’avais su, je l’aurais invitée à danser.**')] },
          { t: 'C’était peut-être son fils.', reply: [L('marguerite', 'Un fils qui court exactement comme son père, avec la même lampe ? Vous n’avez pas d’enfants, vous.')] },
          { t: 'Il faut rechercher une chaussure qui couine.', reply: [L('ismael', '[Il lève le pied gauche. Cela couine.] … Trouvé.')] }
        ] },
      { a: 'Mes deux garçons, on les a arrêtés le dimanche. Ils n’ont jamais donné mon nom. Six mois de prison, et pas un mot.', b: 'Moi non plus, je ne dirai pas à qui j’ai prêté ma blouse. Il n’a rien fait.',
        opts: [
          { t: 'Vous avez raison : un secret, c’est sacré.', reply: [L('marguerite', 'Un secret, c’est lourd. Ce n’est pas la même chose.')] },
          { t: 'Alors, vous êtes complice.', reply: [L('ismael', 'De quoi ? D’avoir eu une blouse ?')] },
          { t: 'Eux, ils savaient ce qu’ils cachaient. Vous, vous ne savez pas ce qu’il a fait, en bas, avec votre badge (A11).', ok: true, requires: ['ismael_blouse'], sets: ['couloir_promesse'], reply: [L('ismael', 'Il m’a dit qu’il avait froid. Quand quelqu’un a froid, on ne lui demande pas pourquoi.', true), L('marguerite', 'L’un des miens est devenu dentiste, et l’autre m’a épousée. Mais pendant ces six mois, moi, je n’ai pas fermé l’œil. **Le vôtre, il vous regarde vous faire accuser depuis hier soir. Est-ce qu’il dort, au moins ?**'), L('ismael', '… Non. Il fait du café.')] }
        ] }
    ] },
  { id: 'blouse', act: 3, a: 'ismael', b: 'augustin', title: 'Ismaël Diop face à Augustin Bonnefoy : pliée en quatre',
    intro: 'Au guichet 3. La blouse grise est entre eux, sur la chaise. Augustin Bonnefoy a apporté trois cafés sur un plateau. Il n’en a pas renversé une goutte. Personne ne boit.',
    outro: 'Ismaël Diop reprend sa blouse. Il en fait une boule, très vite, et il la serre contre lui. Augustin Bonnefoy regarde la boule. Il tend la main, comme pour lisser une manche. Il la repose sur son genou.',
    tooEarly: TOT,
    rounds: [
      { a: 'Vous m’avez dit : « Il fait frais, en bas. Je descends lui dire au revoir, et je te la rends. »', b: 'Et puis je ne suis pas descendu. J’ai eu froid dans l’escalier, j’ai pensé à autre chose, et je suis remonté. [Il remonte ses lunettes.] Tu sais comment je suis.',
        opts: [
          { t: 'Il y a de quoi avoir froid, dans cet escalier.', reply: [L('augustin', 'N’est-ce pas ? Il faudrait mettre un tapis. [Il s’arrête.] Enfin. Il aurait fallu.')] },
          { t: 'Celui qui portait cette blouse a rampé dans du ciment, et il a attendu debout contre un contrepoids (B08). On ne rampe pas dans un escalier.', ok: true, requires: ['labo_blouse'], sets: ['blouse_rampe'], reply: [L('augustin', 'J’ai dû m’appuyer quelque part. Avec l’âge, on s’appuie partout.', true), L('ismael', 'Il n’y a pas de ciment, dans l’escalier. Il est en marbre. J’y mange tous les midis.')] },
          { t: 'Vous auriez pu prendre votre manteau.', reply: [L('augustin', 'Il était au vestiaire. Et au vestiaire, il y a un miroir. Je n’aime pas beaucoup les miroirs, collègue.')] }
        ] },
      { a: 'Dans la poche, il y a une petite clé. Elle n’était pas là quand je vous l’ai prêtée.', b: 'Une petite clé ? Dans une banque ? On en trouve sous les tapis.',
        opts: [
          { t: 'Celle-là est carrée. Elle remonte une minuterie, et la minuterie manque (B05, B08).', ok: true, requires: ['blouse_cle'], sets: ['blouse_remonte'], reply: [L('augustin', 'Quand on a fini de remonter une pendule, on met la clé dans sa poche. C’est machinal. Tout le monde…', true), L('ismael', '… Vous m’avez dit que vous n’aviez jamais réussi à changer l’heure du four.')] },
          { t: 'C’est peut-être celle d’un journal intime.', reply: [L('ismael', 'Je n’ai pas de journal intime. J’ai des bruits.')] },
          { t: 'Elle a pu tomber là par hasard.', reply: [L('augustin', 'Le hasard fait beaucoup de choses. [Il a l’air soulagé. Cela dure deux secondes.]')] }
        ] },
      { a: 'Dites-moi que ce n’est pas vous. Dites-le une fois, et je vous crois.', b: 'Petit… [Il pousse une tasse vers lui.] Bois quelque chose. On va regarder.',
        opts: [
          { t: 'Répondez-lui, monsieur Bonnefoy.', reply: [L('augustin', 'Je lui réponds. Je lui réponds toujours. [Il n’ajoute rien.]')] },
          { t: 'Cent douze lettres, monsieur Bonnefoy, et vous êtes le seul qui l’a rappelé. C’est pour cela qu’il s’est laissé accuser toute la nuit.', ok: true, requires: ['ismael_lettres'], sets: ['blouse_silence'], reply: [L('ismael', 'Elle a écrit : « Le petit est redescendu. Il marche lourd, ce soir. » Elle s’est inquiétée. Pour moi. **C’est à moi qu’elle pensait, quand vous étiez là-bas.**', true), L('augustin', '[Il ouvre la bouche. Il ne dit pas « on va regarder ». Il ne dit rien.]')] },
          { t: 'Buvez votre café, il refroidit.', reply: [L('ismael', 'Non. [C’est la première fois qu’il dit non à quelqu’un, dans cette banque.]')] }
        ] }
    ] }
];

// ---------- Interrogatoire filmé du coupable ----------
export const crack = [
  { id: 'augustin', act: 3, suspect: 'augustin', title: 'Interrogatoire filmé : Augustin Bonnefoy', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le bureau des conseillers, un peu avant 8 heures. Deux tasses, une plante verte, une caméra. Augustin Bonnefoy vous a demandé si vous étiez bien assis. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit. **Et regardez sa main, quand elle monte vers ses lunettes.**',
    sets: ['augustin_aveu', 'augustin_minuterie', 'augustin_ecran'],
    deck: [['C04', 'Le livret d’Edmée Escoffier'], ['C10', 'L’éclairage du hall'], ['B12', 'La lettre n° 6'], ['C11', 'La nuit du 12 novembre 2025'], ['A10', 'La presse de 1979'], ['adn_augustin', 'Résultat du test ADN'], ['C13', 'Marguerite lève le bras'], ['B07', 'Les casiers dormants'], ['C01', 'Écoute n° 3 : sa fille'], ['B10', 'Une nuit au coffre'],
      ['B13', 'Edmée Escoffier, année 2034'], ['C09', 'La pendule et le fauteuil'], ['B08', 'La blouse grise']],
    early: [L('augustin', 'Laissez-moi finir, collègue. Après, je vous écoute. C’est comme cela que l’on fait, au guichet.')],
    late: [L('sys', 'Trop tard : ses lunettes sont remontées, et il vous a proposé un sucre. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'On me demande souvent où j’étais. C’est simple : j’étais avec quelqu’un. Je suis toujours avec quelqu’un.', lie: 'À 19 h 10, j’apportais un verre d’eau à Marguerite. Elle s’est réveillée, elle a lu l’heure, elle l’a dite tout haut. Je n’aurais pas pu être ailleurs.', proof: ['C13', 'C10', 'C09'],
        bad: [L('augustin', 'Cela ne parle pas d’un verre d’eau. Prenez votre temps. Il reste du café.')] },
      { pre: 4, window: 9, pre_t: 'Le sous-sol, c’était chez elle. Je frappais, je posais les deux tasses, je tournais le dos à la porte, et on buvait.', lie: 'Je n’ai jamais dépassé son bureau. Ces grandes glaces, je les croyais vissées au mur. Et la trappe, on me l’a montrée cette nuit.', proof: ['C11', 'B10', 'C01'],
        bad: [L('augustin', 'Je ne vois pas de trappe, là-dedans. Mais je vous crois sur parole.')] },
      { pre: 4, window: 9, pre_t: 'Trente et un ans. Je lui disais : « Bonjour, collègue. » Elle me répondait : « Bonjour, Augustin. » Elle ne m’a jamais appelé autrement.', lie: 'Jeudi soir, je ne l’ai pas vue. Je ne suis pas descendu. J’aurais dû. C’est une chose que je me reprocherai longtemps.', proof: ['adn_augustin', 'B08', 'C01'],
        bad: [L('augustin', 'Vous cherchez, c’est bien. Moi aussi, je cherche. Je ne fais que cela, depuis hier.')] }
    ],
    confession: [
      L('augustin', '… [Il enlève ses lunettes. Il les plie. Il ne sait pas où les poser.] C’est mon mot. Je le donne à tout le monde, depuis trente-deux ans. Personne ne me l’avait jamais rendu. J’étais derrière cette glace, avec la limaille des six portes sur les manches, et j’ai entendu ses clés, et puis sa voix, tout près, toute contente : « Bonsoir, collègue. » Qui d’autre ? Dites-moi qui d’autre.'),
      L('augustin', 'J’ai poussé. Pas elle ! La glace. Je voulais juste qu’elle ne me voie pas. Je voulais qu’elle ait vu personne. [Il montre, avec les deux mains, à plat.] C’est très lourd, vous savez, et cela ne fait aucun bruit. Et il y avait sa tête, dans l’ouverture. Elle avait passé la tête. Pour dire bonsoir de plus près.'),
      L('augustin', 'Après, j’ai fait ce que je sais faire. J’ai rangé. Ses yeux, ses lunettes, ses mains. Je l’ai mise bien droite. Le petit cadran, je l’ai pris dans la mallette de Rodrigue, au pied de son bureau à elle. Sa lampe était encore allumée. Je l’ai accroché à la place du crochet, et je l’ai réglé sur un. Une heure, cela laisse le temps de remonter, et de servir les verres. … C’est moi qui ai tourné l’écran vers vous tous. Je ne voulais pas qu’elle reste toute seule jusqu’au matin.'),
      L('sys', 'La brigadière Lafourcade pose une boîte de métal devant lui : la cassette du casier 23 (C02). Il la connaît. Jeudi soir, il l’a eue sous les yeux pendant une minute, à la lampe. La brigadière ne dit rien. Elle regarde le couvercle. Alors il avance un doigt, et il le soulève.'),
      L('augustin', '« Vous pouvez respirer. » … [Il ne respire plus du tout.] C’était là depuis combien de temps ? … Six ans. J’étais à genoux devant. Je me suis dit : ne regarde pas, tu sais bien qu’elle est vide. [Il repose le couvercle, très doucement. Il ne fait pas le même bruit qu’un couvercle vide.] … Est-ce que quelqu’un pourrait aller lui dire bonsoir ? À la collègue. Tout au bout du couloir. Moi, je ne pourrai plus : je sais qui c’est.')
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Hilaire Berthier, avocat de la défense', bonus: 3,
  intro: 'Le tribunal de Corvanne, un matin d’avril. Me Hilaire Berthier a répété toute la nuit, devant l’armoire à glace de sa chambre. Il a gagné quatre fois. Il a un petit miroir de poche dans sa manche, pour se donner du courage, et quatre objections. Répondez avec les bonnes preuves.',
  outro: 'La présidente referme le dossier. « Les preuves concordent. » Me Hilaire Berthier sort son petit miroir, et il le regarde un moment, sans se recoiffer. « Lui, il aurait gagné », dit-il. Il le retourne contre la table. Puis il se ravise, il le remet à l’endroit, et il ajoute, tout bas, pour être poli : « Bonsoir, confrère. »',
  rounds: [
    { objection: '« À 20 h 10, mon client trinquait dans le hall, avec six personnes ! Six ! Il aurait donc tué quelqu’un par l’escalier, un verre à la main ? »',
      opts: [
        { t: 'Il a pu descendre très vite.', reply: [L('avocat', 'Le sas met quatre minutes. J’y suis resté neuf. Je ne souhaite pas en parler.')] },
        { t: 'À 20 h 10, il n’y avait plus rien à faire en bas. Elle était morte depuis une heure (B02), et la minuterie travaillait pour lui (C08).', ok: true, reply: [L('avocat', 'Une minuterie. [Il regarde sa montre, comme si elle venait de le trahir.] Mon client a donc un alibi pour le moment où il ne se passait rien. C’est moins bien. Je retire.')] },
        { t: 'Les six autres mentent.', reply: [L('avocat', 'Tous ? Même la dame de quatre-vingt-un ans ? Elle est dans la salle, et elle a une canne.')] }
      ] },
    { objection: '« Et le verre d’eau ! Mme Desormeaux a lu l’heure elle-même ! Sept heures dix ! Elle a d’excellents yeux ! »',
      opts: [
        { t: 'Elle a lu cinq heures moins dix, dans un miroir (C09). La preuve : toute la salle était rouge, et le soleil s’est couché à 16 h 57 (C10).', ok: true, reply: [L('avocat', '[Il sort son petit miroir. Il le tourne vers l’horloge du tribunal. Il pâlit.] … Nous plaidons depuis demain matin. Je retire.')] },
        { t: 'Elle dormait à moitié.', reply: [L('avocat', 'Elle dort tous les jeudis depuis 1979. C’est donc une professionnelle.')] },
        { t: 'Un verre d’eau, ce n’est pas une preuve.', reply: [L('avocat', 'Au contraire ! C’est la seule chose transparente de tout ce dossier !')] }
      ] },
    { objection: '« Le sas n’a noté qu’un nom, et ce nom, c’est Diop ! Montrez-moi Bonnefoy sur cette feuille ! Montrez-le-moi ! »',
      opts: [
        { t: 'Il a dû signer à l’encre invisible.', reply: [L('avocat', 'Je note votre sens de l’humour. Il ne vous servira pas.')] },
        { t: 'Vous accusez donc M. Diop ?', reply: [L('avocat', 'Je n’accuse personne ! Je lis ! … Non, je n’accuse personne. Il a une bonne tête.')] },
        { t: 'À 18 h 55 et demie, la voix d’Ismaël Diop est au guichet 3 (A09). Son badge est déjà en bas, sur une blouse prêtée, et au col, il y a un cheveu clair (B08).', ok: true, reply: [L('avocat', 'Un cheveu clair. [Il se tourne vers son client. Son client en a encore quelques-uns.] Dans ma chambre, personne ne m’avait parlé de ce cheveu. Je retire.')] }
      ] },
    { objection: '« Un accident ! Un homme a peur, il pousse une glace, et le malheur arrive ! On ne condamne pas quelqu’un pour avoir eu peur ! »',
      opts: [
        { t: 'Il n’avait qu’à ne pas avoir peur.', reply: [L('avocat', 'Vous n’avez jamais plaidé, vous.')] },
        { t: 'Pour le geste, peut-être. Mais ensuite, il a laissé la glace fermée, il a réglé une minuterie sur une heure (C08), et il est allé servir à boire devant l’écran (A06).', ok: true, reply: [L('avocat', 'Oui. [Il s’assied.] C’est là que je m’arrêtais toujours, devant mon armoire. Je me disais : ils n’y penseront pas. … Il y pensait, lui, dans la glace. Je le voyais bien. Je retire.')] },
        { t: 'Un accident, avec un pied-de-biche ?', reply: [L('avocat', 'Le pied-de-biche, c’était pour les casiers ! On ne mélange pas les outils !')] }
      ] }
  ]
};

// ---------- Le petit carnet vert ----------
// Un tableau de cinq rangées de cinq casiers, une lettre par casier, sans le W : B = rangée 1, casier 2 = 12. La règle est au dos de l'étiquette du trousseau.
const TABLEAU = 'ABCDEFGHIJKLMNOPQRSTUVXYZ';
const CASIERS = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().split(/\s+/).map((w) => [...w].filter((c) => TABLEAU.includes(c)).map((c) => { const i = TABLEAU.indexOf(c); return `${Math.floor(i / 5) + 1}${(i % 5) + 1}`; }).join('-')).filter(Boolean).join(' / ');
const PG = (id, title, clair, plain, sets) => ({ id, title, cipher: `${id === 'p1' ? '' : '… / '}${CASIERS(clair)} / …`, plain, sets });
export const cipher = [
  { id: 'carnet', act: 2, title: 'Le petit carnet vert', item: 'carnet', key: 'trousseau_cle', delay: 3, cost: 5,
    intro: 'Neuf ans d’une écriture ronde, et pas une seule lettre : rien que des nombres de deux chiffres, de 11 à 55, rangés comme des casiers. Cinq pages sont marquées d’une fleur séchée. Il faut du temps pour les remettre en mots.',
    missing: 'Le carnet n’est pas encore sous scellé : cherchez dans le bureau d’Edmée Escoffier, au fond du tiroir (écran « Carte », à partir de l’acte II).',
    keyHint: 'Des nombres de 11 à 55, sans un seul 0 ni un seul 6. Elle a noté la règle quelque part, sur une chose qu’elle avait toujours à la main. Prenez le trousseau, et tournez l’étiquette (écran « Preuves en 3D »).',
    pages: [
      PG('p1', 'Page du 16 mars 2026', 'Il a dit oui', '« **Il a dit oui.** L’ordinateur avait dit non. Aujourd’hui, il est descendu faire “l’inventaire” d’un dormant, un seul, en quatre minutes. J’étais à ma place, le nez au mur. J’ai entendu le casier se refermer. Il avait maigri, ce casier. »', ['carnet_oui']),
      PG('p2', 'Page du 4 janvier 2027', 'Ne rien dire', '« **Ne rien dire.** Voilà ce que l’on m’a fait promettre, avec une grosse enveloppe et une tache de café. Il a peur de faire de la peine à celui qui l’a aidé. J’ai promis. Demain, j’irai la remettre à sa place. Personne n’ouvrira cette boîte avant la fin du monde. »', ['carnet_promesse']),
      PG('p3', 'Page du 18 septembre 2034', 'Il tient la feuille', '« **Il tient la feuille** à l’envers. Mon horloger a reçu un billet doux, et il me demande si j’ai une bonne lampe. J’ai une très bonne lampe. J’ai lu tout haut, et j’ai fait la voix. Il a voulu répondre. J’ai pris le stylo de la main gauche. »', ['carnet_feuille']),
      PG('p4', 'Page du 20 novembre 2034', 'Du ruban adhésif', '« **Du ruban adhésif**, toute la soirée, juste au-dessus de ma tête. Quelqu’un met sa vie dans des cartons, et n’ose pas me le dire. Je lui ai envoyé une pastille, par le tube. Elle m’a répondu “merci”, avec trois fautes. Elle devait pleurer. »', ['carnet_ruban']),
      PG('p5', 'Page du 29 novembre 2034', 'Vendredi je me retourne', '« **Vendredi, je me retourne.** Trente et un ans que je regarde un mur, pour ne gêner personne. La fin du monde est à 8 h 30, et les boîtes vont s’ouvrir. Alors à 8 h 35, je le fais asseoir, je me retourne, et je lui dis tout. J’ai recousu ma poche deux fois. »', ['carnet_vendredi'])
    ] }
];

// ---------- Deux femmes : celle qui a un nom, et celle que l'on voit au bout du couloir ----------
export const second = [
  { id: 'femmes', act: 2, puzzle: 'collegue', title: 'Deux femmes', heading: 'L’une a un dossier, l’autre n’a que des billets', a: 'Edmée Escoffier (dossier du personnel, B13)', b: 'La collègue (boîte à biscuits, B14)',
    intro: 'Deux femmes, au même sous-sol, pendant trente et un ans. L’une a une fiche de paie. L’autre, on ne l’a jamais vue que de dos, et personne ne lui a jamais versé un centime.',
    question: 'Comparez les deux femmes, ligne par ligne. Les cases vides se remplissent avec vos découvertes (réalité augmentée). Puis répondez à l’énigme « La vie de la collègue ».',
    rows: [
      { label: 'Le bras', a: 'Vendredi 3 mars : bras gauche cassé, un plâtre.', b: '3 mars : « Elle aussi s’est cassé le bras. Le même que moi. »' },
      { label: 'Le 9 juin', a: 'Soixante-deux ans. Une part de gâteau, mangée au sous-sol.', b: '9 juin : « C’est aussi son anniversaire. » On lui a proposé la moitié de la part.' },
      { label: 'Les lunettes', a: 'Lundi 26 juin : nouvelles, rouges, remboursées à moitié.', b: '26 juin : « Elle a changé de lunettes. » De dos, on ne voit que les branches. Elles sont rouges.' },
      { label: 'Les vacances', a: 'Du 31 juillet au 18 août, à La Baule.', b: '21 août : « Elle est bronzée jusqu’à la nuque. »' },
      { label: 'La montre', a: 'Au poignet gauche, à cause du trousseau.', b: 'Jeudi, à 19 h 05, elle est de l’autre côté : quand l’une lève la main, on dirait que l’autre la lui tend.', flag: 'ar_montre', hint: 'Regardez de près les deux femmes, jeudi, à 19 h 05 (écran « Réalité augmentée »)' },
      { label: 'Le visage', a: 'Personne ne le regardait : elle tournait toujours le dos.', b: 'Personne ne l’avait jamais vu. Jeudi, à 19 h 05, pour la première fois, elle est de face.', flag: 'ar_face', hint: 'Tirez le rideau, et cherchez qui vient (écran « Réalité augmentée »)' }
    ] }
];
