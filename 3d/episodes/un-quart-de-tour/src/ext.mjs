// Un quart de tour — contenu connecté : rôles, téléphone, carte, scellés, laboratoire, preuves en 3D, écoutes, relevé bancaire,
// examen du corps, messages, journal télévisé, confrontations, interrogatoire filmé, procès, carnet, seconde plaque, test ADN.
// Les scènes, la réalité augmentée, le plan, les reconstitutions et le film sont dans nuit.mjs.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  hermance: { pitch: 0.86, rate: 0.94 }, blaise: { pitch: 0.7, rate: 0.9 }, oumou: { pitch: 1.04, rate: 0.98 }, mirko: { pitch: 0.62, rate: 0.84 },
  dagny: { pitch: 0.96, rate: 0.84 }, katell: { pitch: 1.12, rate: 1.03 }, celian: { pitch: 1.14, rate: 1.1 },
  vauthier: { name: 'Régine Vauthier, commandante', pitch: 0.92, rate: 1.02 },
  prigent: { name: 'Maréchal des logis Tugdual Prigent', pitch: 1.04, rate: 1.04 },
  malzac: { name: 'Dr Hector Malzac, médecin légiste', pitch: 0.84, rate: 1 },
  dargent: { name: 'Perrine Dargent, laboratoire', pitch: 1.16, rate: 1.08 },
  marzin: { name: 'Capitaine Gwendal Marzin, « La Sterne »', pitch: 0.74, rate: 0.92 },
  delobel: { name: 'Edgar Delobel, siège de la Compagnie', pitch: 0.95, rate: 1.05 },
  mariepaule: { name: 'Marie-Paule Deswarte', pitch: 1.0, rate: 0.96 }, ange: { name: 'Ange Ferracci', pitch: 0.82, rate: 0.96 },
  jelena: { name: 'Jelena, 9 ans', pitch: 1.55, rate: 1.02 }, abel: { name: 'Abel Kermarec', pitch: 0.84, rate: 0.9 },
  delattre: { name: 'M. Delattre, cordonnier', pitch: 0.78, rate: 0.92 }, lestienne: { name: 'Mme Lestienne, quincaillerie marine', pitch: 1.08, rate: 1.06 },
  pilote: { name: 'Le pilote de l’hélicoptère', pitch: 0.9, rate: 1.08 },
  avocat: { name: 'Me Isidore Plouvier', pitch: 0.8, rate: 0.96 }, maubert: { name: 'Corinne Maubert (Opale Télé)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'donner le signal de la fouille de l’atelier (5 minutes), signer l’entrée des zones interdites et diriger le plan en relief.',
      brief: 'Vous tenez le plan, la lampe torche et le thermos. Le thermos est vide. Personne n’ose vous le dire.',
      secret: 'Vous avez appelé le pilote de l’hélicoptère de 8 h, au 06 39 98 44 08, pour avoir la liste des passagers. Sept noms. À côté de l’un d’eux, il y a une consigne, la même depuis cinq ans : **« M. Deswarte traverse l’hélisurface les yeux bandés. M. Kermarec lui donne le bras. »** Le pilote vous a demandé : « Et cette fois, qui lui donne le bras ? »' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'regarder avec le médecin légiste pendant l’examen, faire les prélèvements, lancer le test ADN.',
      brief: 'Vous avez déjà daté une tache de café, pesé un doute et mesuré un silence. Vous seul pouvez lancer l’unique test ADN.',
      secret: 'Perrine Dargent ne l’a pas mis dans son rapport. C’est trop faible pour être sûr, alors elle vous l’a dit à part. **« À 21:48, pour le capteur, une minute après les trois chocs, il y a un quatrième bruit. Un seul coup, tout doux, à l’intérieur. On dirait un pied sur un plancher. Comme quelqu’un qui finit une phrase. »** Elle vous a demandé de ne pas rire.' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur de bord', power: ['proximite'], powerText: 'recevoir les confidences de l’équipage.',
      brief: 'On vous raconte tout, surtout la nuit, surtout quand vous ne demandez rien. Vous savez déjà qui ronfle.',
      secret: 'À 3 h, vous avez eu au téléphone Jelena, 9 ans, la fille du grutier. Elle ne dormait pas : elle voulait savoir si son père avait chaud. Avant de raccrocher, elle vous a donné un renseignement. **« Le dimanche, on joue aux cartes par vidéo, tout le bord et moi. Contre Blaise, je gagne toujours. Quand il dit qu’il a un bon jeu, et que ce n’est pas vrai, il touche sa casquette. »** Au téléphone de service, on voit les gens. Regardez bien ses mains.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les images, les écoutes et les comptes.',
      brief: 'Vous lisez les horaires comme d’autres lisent des romans. À la fin, vous trouvez les deux un peu tristes.',
      secret: 'Vous avez retrouvé une photo effacée. Elle date de **23 h 15**, neuf minutes avant celle du dossier (A07). C’est le même compteur, et le même gâteau. **Mais devant, ils ne sont que quatre. Le cinquième n’est pas encore là. À 23 h 24, il y est, et son épaule est toute blanche.** Il faudra demander à Katell Abalain pourquoi elle l’a effacée, quand elle voudra bien parler.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '28:00', minutes: 240, label: 'L’hélicoptère se pose à 8 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 8 h, l’heure où l’hélicoptère emporte tous les témoins, avec des événements (appel de la commandante, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 8 h, le vent se calme pendant vingt minutes, et un hélicoptère emporte les sept témoins. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 8 h',
  end: { short: 'L’hélicoptère est là', label: 'Accusation après 8 h', penalty: 15, text: 'Votre accusation est arrivée après 8 h. L’hélicoptère tournait déjà au-dessus de l’Alcyon. Mais au milieu du grand H, il y avait une valise, et sur la valise, il y avait Hermance Ryckewaert, avec un thermos. « Je ne bouge pas, a-t-elle dit à la radio. J’attends un coup de fil. » C’était le vôtre.' }
};

// ---------- Mémoire entre épisodes ----------
// Les enquêtes du jeu d'origine sont lues sur le téléphone, sans jamais y écrire (clés « c1 », « c2 »…).
const CLASSIC = [['La Neuvième Source', 1, 'ns'], ['La Nuit des Automates', 4, 'na'], ['Personne n’a sonné', 15, 'ps'], ['La Dame du pont huit', 16, 'dp']];
export const memory = {
  intro: 'Vous venez d’un autre dossier ? Ici, on en a entendu parler. Si vous l’avez joué sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici. Ce n’est pas obligatoire.',
  eps: [{ ep: '1', storage: 'ns3d-gn', title: '« Sous tous les angles », épisode 1 — Grandeur nature' }, ...CLASSIC.map(([t, n, storage]) => ({ ep: 'c' + n, storage, title: `« La Neuvième Source », épisode ${n} — ${t}` }))],
  bonus: [{ if: 'ep1:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5, reco: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Carte : la plateforme, la nuit ----------
export const map = {
  title: 'L’Alcyon, cette nuit', set: 'plateforme', props: {},
  help: 'Le gendarme Prigent est à bord, caméra à la main. Touchez un lieu : il y va, parfois à plat ventre, et vous y êtes avec lui.',
  go: 'Y aller avec le gendarme', here: 'Vous y êtes, en vidéo',
  places: [
    { id: 'refectoire', name: 'Le réfectoire', short: 'Réfectoire', icon: '◷', sub: 'Un compteur, un four, un gâteau', pieces: ['A06', 'A07', 'A08', 'A10', 'A13', 'C05', 'C09', 'C11'],
      desc: 'Une table pour trente et un, dressée pour huit. Au mur, un compteur, une affiche, et le numéro de la cuisine : 03 53 01 70 21. Le four est froid.',
      actions: [
        { id: 'compteur', label: 'Regarder sous le compteur', name: 'Une poudre blanche', kind: 'meet', when: { act: 1 }, sets: ['compteur_craie'], feed: 'a regardé sous le compteur du réfectoire',
          lines: [L('narr', 'Deux mille. Quatre chiffres blancs, bien droits. Par terre, juste dessous, il y a un peu de poudre blanche.'), L('prigent', 'C’est de la farine ?'), L('dagny', '[Elle y pose un doigt, et elle le regarde de près.] Non. **C’est de la craie.** Dans ma cuisine, il n’y a pas de craie.')] },
        { id: 'cle', label: 'Essayer la petite clé', name: 'La petite clé', kind: 'meet', when: { act: 3, item: 'cle' }, sets: ['cle_essayee'], feed: 'a essayé la petite clé sur le compteur',
          lines: [L('narr', 'La clé de la poche d’Abel Kermarec entre dans la serrure du compteur. Elle n’est pas rouillée : quelqu’un l’a huilée. **Un quart de tour vers la gauche, et les quatre chiffres tomberaient ensemble.**'), L('prigent', 'Je ne tourne pas. Ce n’est pas à moi de le faire. [Un temps.] Je ne sais pas à qui c’est. Mais ce n’est pas à moi.')] },
        { id: 'fer', label: 'Parler du cordonnier à Dagny Haugen', name: 'Un tout petit fer', kind: 'meet', when: { act: 2, flag: 'cordonnier_dit' }, sets: ['dagny_fer'], feed: 'a parlé du cordonnier à Dagny Haugen',
          lines: [L('prigent', 'Il y a un cordonnier, à Malo-les-Bains. Abel lui a commandé un fer. Un tout petit. Pour un sabot de dame, pied droit.'), L('dagny', 'Pied droit ? [Elle regarde son sabot, longtemps.] « Quand vous saurez tourner. » C’est ce qu’il disait. **Il l’avait déjà commandé.**'), L('narr', 'Elle demande l’adresse. Elle la recopie deux fois : une fois en français, une fois en norvégien.')] }
      ] },
    { id: 'cabines', name: 'Les cabines', short: 'Cabines', icon: '☾', sub: 'Huit portes, huit paires de bottes', pieces: ['A12', 'B14'],
      desc: 'Un couloir tiède, une moquette usée, huit portes. Les hublots donnent sur la mer. Quand on s’y penche, on entend la coursive, juste en dessous. On ne la voit pas.',
      actions: [
        { id: 'bottes', label: 'Regarder les bottes', name: 'Huit paires de bottes', kind: 'meet', when: { act: 1 }, sets: ['cabines_bottes'], feed: 'a regardé les bottes, devant les cabines',
          lines: [L('prigent', 'Huit paires, bien rangées. Elles sont toutes blanches de sel, sauf une. Celle-là brille. On dirait qu’elle sort de sa boîte.'), L('narr', 'À l’intérieur, au feutre : « B. Deswarte, 44 ». **Des bottes de cinq ans, et pas un grain de sel.**')] },
        { id: 'planche', label: 'Compter les hublots', name: 'Huit cabines, sept hublots', kind: 'meet', when: { act: 2 }, sets: ['cabines_planche'], feed: 'a compté les hublots des cabines',
          lines: [L('narr', 'Huit cabines, mais sept hublots. Dans celle de Blaise Deswarte, on a vissé une planche devant la vitre. Et sur la planche, quelqu’un a peint une autre fenêtre, avec un rideau, un pommier, et un chat qui dort.'), L('prigent', 'C’est signé, en bas, tout petit : **« Pour que tu aies une vue. A. K. »**')] },
        { id: 'reveil', label: 'Regarder une table de nuit', name: 'Le réveil', kind: 'meet', when: { act: 3 }, sets: ['blaise_reveil'], feed: 'a regardé la table de nuit de Blaise Deswarte',
          lines: [L('narr', 'Chez Blaise Deswarte, le lit est fait au carré. Sur la table de nuit, il y a un réveil. Il ne sonne pas le matin. **Il sonne tous les soirs, une minute avant les notes.**'), L('prigent', 'Il avait peur de les rater. [Un temps.] Excusez-moi. Je m’assieds une seconde.')] }
      ] },
    { id: 'infirmerie', name: 'L’infirmerie', short: 'Infirmerie', icon: '✚', sub: 'Oumou Cissé', pieces: ['A02', 'B10', 'B11', 'C03'],
      desc: 'Un lit, un hublot, une armoire fermée. Sur la porte : « Poste 03 53 01 70 12. Entrez même si ce n’est pas grave. Surtout si ce n’est pas grave. »',
      actions: [
        { id: 'pansements', label: 'Compter les pansements', name: 'Deux cent douze', kind: 'meet', when: { act: 1 }, sets: ['infirmerie_compte'], feed: 'a compté les pansements de l’infirmerie',
          lines: [L('prigent', '… Deux cent dix, deux cent onze, deux cent douze. Elle avait raison.'), L('narr', 'Sur le couvercle de la boîte, elle a écrit le nombre, et la date où elle les a comptés. **Le vendredi 2 décembre.** Pas jeudi soir. Vendredi dernier.')] },
        { id: 'coeur', label: 'Écouter l’enregistrement, avec leur accord', name: 'Cent soixante-deux', kind: 'meet', when: { act: 2, flag: 'katell_infirmerie' }, sets: ['infirmerie_coeur'], feed: 'a écouté un cœur, à l’infirmerie',
          lines: [L('narr', 'On dirait un petit cheval, très loin, sur une route mouillée. Le gendarme Prigent compte tout bas. Il arrive à cent soixante-deux.'), L('prigent', 'Il est pressé.'), L('oumou', 'À douze semaines, on l’est tous.')] }
      ] },
    { id: 'passerelle', name: 'La passerelle', short: 'Passerelle', icon: '◉', sub: 'Hermance Ryckewaert et Katell Abalain', pieces: ['A03', 'A11', 'B01', 'B07', 'B13', 'C07', 'C10'],
      desc: 'Trente-huit mètres. Des écrans, une vitre, deux fauteuils. C’est d’ici que l’on parle aux bateaux, et que l’on commande tout. Tél. 03 53 01 70 00.',
      actions: [
        { id: 'alarme', label: 'Mettre le casque de la radio', name: 'L’alarme « choc »', kind: 'meet', when: { act: 1 }, sets: ['alarme_casque'], feed: 'a essayé l’alarme de la passerelle',
          lines: [L('narr', 'Katell Abalain pose son casque sur les oreilles du gendarme, et elle appuie sur « Essai ». Il tombe du fauteuil.'), L('prigent', '… Il n’y a que moi qui l’ai entendue ?'), L('katell', 'Affirmatif. **Elle ne sonne que dans le casque.** Si personne ne l’a sur les oreilles, elle sonne pour rien.')] },
        { id: 'fauteuils', label: 'S’asseoir dans les deux fauteuils', name: 'Deux fauteuils', kind: 'meet', when: { act: 2 }, sets: ['passerelle_vitre'], feed: 's’est assise dans les deux fauteuils de la passerelle',
          lines: [L('prigent', 'Depuis la radio, on voit le bureau de la cheffe. Et depuis le bureau de la cheffe, on voit la radio.'), L('narr', '**Jeudi soir, chacune a donc vu que l’autre n’était pas là où elle le dit.** Et chacune l’a couverte.')] },
        { id: 'noms', label: 'Regarder derrière la porte du bureau', name: 'Soixante-deux étiquettes', kind: 'meet', when: { act: 2, flag: 'ecoute_hermance' }, sets: ['passerelle_noms'], feed: 'a regardé derrière la porte du bureau de la cheffe',
          lines: [L('narr', 'Soixante-deux étiquettes, écrites à la main. Un nom, un métier, un port. « Lazarevic, Mirko : grutier, Zeebruges, **oiseaux autorisés**. » « Abalain, Katell : radio, Concarneau, **crèche à deux cents mètres**. » Neuf étiquettes n’ont pas encore de port.'), L('prigent', 'Sur la dernière, il n’y a que le métier : « cheffe de plateforme ». Elle n’a pas cherché.')] }
      ] },
    { id: 'atelier', name: 'L’atelier de bord', short: 'Atelier', icon: '⚡', sub: 'Un établi, des perches, un tableau électrique', pieces: ['B04', 'B05', 'B09', 'C12'],
      desc: 'Une odeur de cuivre et de café. Des outils dessinés sur le mur, pour savoir où les remettre. Le plancher est en métal, et il sonne sous les bottes. Poste 03 53 01 70 17.',
      actions: [
        { id: 'tasses', label: 'Regarder l’établi', name: 'Trois tasses', kind: 'meet', when: { act: 1 }, sets: ['atelier_tasses'], feed: 'a regardé l’établi de l’atelier',
          lines: [L('prigent', 'Trois tasses, avec des prénoms écrits au vernis à ongles : Blaise, Célian, Abel.'), L('narr', 'Celle d’Abel Kermarec est déjà lavée, et posée à l’envers sur un chiffon propre. L’établi aussi est propre. **À 2 h du matin, quelqu’un avait déjà rangé.**')] },
        { id: 'tableau', label: 'Couper le circuit 4', name: 'Le bon, du premier coup', kind: 'meet', when: { act: 2 }, sets: ['tableau_coeur'], feed: 'a essayé de couper le circuit 4',
          lines: [L('prigent', 'Vingt-quatre boutons. Les étiquettes sont effacées. Je prends le quatrième en partant de… [Un cri, au loin.] C’était la cuisine.'), L('narr', 'Au sixième essai, la coursive nord s’éteint enfin. **Jeudi soir, quelqu’un a trouvé le bon du premier coup. Deux fois.**')] }
      ] },
    { id: 'pont', name: 'Le pont nord', short: 'Pont nord', icon: '≈', sub: 'Une lisse jaune, et beaucoup de mer', pieces: ['A14'],
      desc: 'Une lisse jaune, une croûte de sel, et trente et un mètres de vide. Le vent vous pose une main sur la poitrine, et il pousse.',
      actions: [
        { id: 'sel', label: 'Poser une main sur la lisse', name: 'Une main', kind: 'meet', when: { act: 1 }, sets: ['pont_sel'], feed: 'a posé une main sur la lisse du pont nord',
          lines: [L('prigent', 'J’ai posé la main une seconde. Regardez la lisse : on dirait que j’ai signé.'), L('narr', '**Le sel garde tout.** Autour du casque, à trois mètres à la ronde, il n’avait rien gardé du tout.')] },
        { id: 'geste', label: 'Refaire le geste, avec la perche', name: 'De loin', kind: 'meet', when: { act: 3, item: 'perche' }, sets: ['pont_geste'], feed: 'a accroché un casque avec la perche',
          lines: [L('prigent', 'Je me mets là, dos au mur. Je tends la perche. Le casque est au bout. … Raté. … Raté.'), L('narr', 'Au onzième essai, le casque s’accroche à la lisse, du côté de la mer, exactement comme sur la photo (A14). **Le gendarme n’a pas fait un seul pas vers le bord.**'), L('prigent', 'C’est comme cela que j’aurais fait, moi.')] }
      ] },
    { id: 'coursive', name: 'La coursive nord', short: 'Coursive', icon: '▦', sub: 'La face nord, à observer sous tous les angles', pieces: ['A01', 'A04', 'A05', 'B02', 'B03', 'C02', 'C08', 'C13'],
      desc: 'Trente-six plaques, deux rambardes vertes, et la mer que l’on voit entre ses chaussures. C’est ici que le gendarme Prigent passe la nuit, à plat ventre.',
      actions: [
        { id: 'do', label: 'Taper sur la plaque 13', name: 'Do', kind: 'meet', when: { act: 1 }, sets: ['coursive_do'], feed: 'a tapé du pied sur la plaque 13',
          lines: [L('prigent', 'Je tends la jambe, je tape du talon. … [Do.] Oh. C’est juste.'), L('narr', 'Au-dessus de lui, une porte de cabine s’ouvre. Puis une autre. Puis une autre encore. Personne ne parle. **Au bout d’un moment, les portes se referment, l’une après l’autre.**'), L('prigent', 'Je ne le referai pas.')] },
        { id: 'armoire', label: 'Ouvrir l’armoire de l’escalier A', name: 'Quatre harnais', kind: 'meet', when: { act: 3 }, item: 'harnais', sets: ['armoire_ouverte'], feed: 'a ouvert l’armoire de l’escalier A',
          lines: [L('prigent', 'Quatre harnais orange, pour les visiteurs. Trois plombs intacts, et un cassé. Celui-là, on l’a remis sur son crochet très soigneusement. On l’a même brossé.'), L('narr', '**On peut tout remettre comme avant. On ne remet pas un plomb.**')] }
      ] },
    { id: 'inferieur', name: 'Le pont inférieur', short: 'Pont inférieur', icon: '▽', sub: 'Douze mètres au-dessus de l’eau', pieces: ['B08'],
      desc: 'Du métal mouillé, juste au-dessus des vagues. Toutes les trois ou quatre minutes, l’une d’elles monte voir. Au sol, un contour à la craie grasse.',
      actions: [
        { id: 'lampe', label: 'S’approcher de la petite lumière', name: 'Une lampe allumée', kind: 'meet', when: { act: 1 }, sets: ['abel_noir'], feed: 's’est approchée d’une petite lumière, sur le pont inférieur',
          lines: [L('prigent', 'À côté du contour, il y a une lampe de poche. Elle est allumée. Elle éclaire vers le haut.'), L('dagny', 'C’est moi qui l’ai mise. **Il n’aime pas jouer dans le noir.** [Elle redresse la lampe.] Je change les piles à six heures.')] },
        { id: 'bulot', label: 'Rendre visite à Bulot', name: 'Bulot', kind: 'meet', when: { act: 2 }, sets: ['bulot_vu'], feed: 'a rendu visite au robot sous-marin',
          lines: [L('mirko', 'Voilà Bulot. Deux yeux, une pince, quatre hélices. Il descend à deux cents mètres, et il a peur des mouettes.'), L('narr', 'À 5 h 10, Mirko Lazarevic l’a envoyé dans le noir, le long du pied nord-ouest, pour chercher n’importe quoi. **Bulot est remonté en serrant une plaque contre lui, comme un enfant qui ramène un cartable.**')] },
        { id: 'piles', label: 'Faire écouter le message de Jelena', name: 'Le do, le mi', kind: 'meet', when: { act: 3 }, sets: ['jelena_sol'], feed: 'a fait écouter un message d’enfant à Dagny Haugen',
          lines: [L('narr', 'Dagny Haugen a changé les piles de la petite lampe, et elle est restée à côté, à genoux sur le métal mouillé. Le gendarme lui tend son téléphone. Dans le vent, une petite voix dit que le sol, ce serait pour ses dix ans.'), L('dagny', 'Elle a le do. Elle a le mi. [Elle redresse la lampe.] **On ne laisse pas un enfant sur un mi.** Donnez-moi son numéro.'), L('prigent', 'Elle l’a écrit au creux de sa main, au feutre. Puis elle a fermé la main.')] }
      ] },
    { id: 'machines', name: 'La salle des machines', short: 'Machines', icon: '⚙', sub: 'Zone interdite : signature du Chef d’équipe', pieces: [],
      lock: { role: 'chef', text: 'Zone interdite. Seul le Chef d’équipe peut signer l’entrée.' },
      desc: 'Trente degrés, et l’on y crie pour se dire bonjour. À côté des casques antibruit, une photo du bord, prise un été. Ils plissent tous les yeux.',
      actions: [
        { id: 'groupe', label: 'Demander qui travaille ici, la nuit', name: 'Personne', kind: 'meet', when: { act: 1 }, sets: ['machines_groupe'], feed: 'a visité la salle des machines',
          lines: [L('hermance', 'Personne. Les puits sont arrêtés, il ne reste qu’un groupe électrogène, pour la lumière et le chauffage. Quand il tousse, c’est Blaise qui descend. Il est le seul à savoir lui parler.'), L('narr', '**C’est la seule pièce du bord où l’on n’entend ni le vent, ni la mer, ni les notes d’Abel.**')] }
      ] },
    { id: 'borne3', name: 'La borne 3', short: 'Borne 3', icon: '◎', act: 2, sub: 'Le coin sud-est de la coursive', pieces: [],
      desc: 'Une boîte grise, un voyant vert, et une phrase qui s’affiche quand on passe : « Merci. Bonne ronde. » Au pied de l’escalier B, à l’opposé de tout.',
      actions: [
        { id: 'courir', label: 'Courir jusqu’à l’atelier', name: 'Cinq minutes', kind: 'meet', when: { act: 2 }, sets: ['borne3_chrono'], feed: 'a chronométré le trajet de la borne 3 à l’atelier',
          lines: [L('prigent', 'Je pars… maintenant. [Des bottes, une porte, un escalier, une autre porte, un gros mot.] … Arrivé. Cinq minutes et dix secondes.'), L('narr', 'Célian Ferracci a couru avec lui, pour lui montrer le chemin. Il est arrivé en cinq minutes, et il n’était même pas essoufflé. **Celui qui passe ici à 22 h 53 ne peut pas être dans l’atelier à 22 h 52.**')] }
      ] },
    { id: 'forage', name: 'Le module de forage', short: 'Forage', icon: '♜', act: 2, sub: 'Zone interdite, à l’arrêt', pieces: [],
      lock: { role: 'chef', text: 'Zone interdite pendant la tempête. Seul le Chef d’équipe peut signer l’entrée.' },
      desc: 'Un derrick, des tuyaux rangés par taille, des casiers vides. Tout est arrêté depuis une semaine. On dirait une fête foraine, en novembre.',
      actions: [
        { id: 'planning', label: 'Lire le tableau de service', name: 'Au crayon', kind: 'meet', when: { act: 2 }, sets: ['forage_crayon'], feed: 'a lu le tableau de service du module de forage',
          lines: [L('prigent', 'Il y a tous les noms, toutes les relèves, jusqu’à l’été prochain. C’est écrit au stylo bleu.'), L('narr', 'Jusqu’en mars, c’est au stylo bleu. Après, c’est au crayon à papier, très léger. **Celle qui a rempli ce tableau savait que l’on aurait à l’effacer.**')] }
      ] },
    { id: 'grue', name: 'La cabine de la grue', short: 'La grue', icon: '⚓', act: 2, sub: 'Interdite au-dessus de 45 nœuds', pieces: ['B06', 'B12'],
      lock: { flag: 'z:photo', text: 'Vingt et un mètres d’échelle, par cinquante et un nœuds de vent. Pour y envoyer le gendarme Prigent, il faut une très bonne raison : commencez par demander à une photo d’où elle a été prise (énigme de l’acte II).' },
      desc: 'Une échelle de soixante-dix barreaux, une boîte de verre, un siège chauffé. D’ici, l’Alcyon tient dans la main. Sur le tableau de bord, il y a un bonnet vert, et quelqu’un dedans.',
      actions: [
        { id: 'miette', label: 'Donner une miette', name: 'Sans respirer', kind: 'meet', when: { act: 2, flag: 'mirko_grive' }, sets: ['grive_miette'], feed: 'a donné une miette à quelqu’un, tout en haut de la grue',
          lines: [L('mirko', 'Doucement. À plat sur la main. Ne respirez pas. … Voilà.'), L('prigent', '[Tout bas.] Elle a les pattes froides.'), L('narr', 'Le gendarme Prigent est à cinquante-deux mètres au-dessus de la mer. **Il ne s’en est pas encore aperçu.**')] }
      ] },
    { id: 'helisurface', name: 'L’hélisurface', short: 'Hélisurface', icon: 'Ⓗ', act: 2, sub: 'Fermée jusqu’à 8 h', pieces: [],
      lock: { flag: 'z:service', text: 'Fermée depuis 2 h, à cause du vent. Personne n’y monte avant l’acte III, et il faut d’abord savoir ce que l’on dira au pilote : comptez les minutes de trop (énigme de l’acte III).' },
      desc: 'Un grand H blanc, un filet, une manche à air. À côté de l’échelle, une plaque : « Météo marine, répondeur : 03 53 01 72 72. »',
      actions: [
        { id: 'valise', label: 'Regarder la manche à air', name: 'Une valise', kind: 'meet', when: { act: 3 }, sets: ['helisurface_valise'], feed: 'a regardé la manche à air de l’hélisurface',
          lines: [L('prigent', 'Depuis 2 h, elle était toute droite, comme un bras. Là, elle commence à fatiguer.'), L('narr', 'Au milieu du grand H, il y a déjà une valise, toute seule. L’étiquette dit : « H. Ryckewaert ». **Elle a sorti la sienne en premier, pour que les autres osent faire la leur.**')] }
      ] }
  ]
};

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
// Les objets simples sont décrits ici ; les autres sont modélisés dans decor/objets.js. Dimensions en mètres.
const S = (s, mat, color, o) => ({ s, mat, color, ...o });
const MAIN = { font: 'Caveat, cursive', weight: 700 };
export const items = [
  { id: 'casque', act: 1, name: 'Le casque d’Abel Kermarec', desc: 'Il était accroché à la lisse du pont principal, du côté de la mer. Jaune, rayé, avec un vieil autocollant de casino. Sa lampe est éteinte. Prenez-le en main.', model: 'objet-casque', view: [28, 14] },
  { id: 'chaussure', act: 1, name: 'La chaussure droite d’Abel Kermarec', desc: 'Une chaussure de sécurité, pointure 42, cirée la veille. Quand on la pose sur la table, elle fait « tac ». Retournez-la.', model: 'objet-chaussure', view: [58, 20] },
  { id: 'cle', act: 1, name: 'Une petite clé', desc: 'En laiton, pas plus grande qu’un ongle de pouce. Elle était dans la poche d’Abel Kermarec, au bout d’une ficelle. L’étiquette est écrite de sa main.', view: [14, 38],
    parts: [S('ring', 'brass', '#d8b15c', { r: 0.0105, t: 0.0021, at: [-0.021, 0.0042, 0], rot: [90, 0, 0] }), S('cyl', 'brass', '#d8b15c', { r: 0.0023, h: 0.034, at: [0.0065, 0.0042, 0], rot: [0, 0, 90], seg: 18 }), S('ring', 'brass', '#cda549', { r: 0.0028, t: 0.0011, at: [-0.0085, 0.0042, 0], rot: [0, 90, 0] }),
      S('box', 'brass', '#cda549', { size: [0.0062, 0.0021, 0.0094], at: [0.0192, 0.0042, 0.0056], bevel: 0.0003 }), S('box', 'brass', '#cda549', { size: [0.003, 0.0021, 0.0064], at: [0.0122, 0.0042, 0.0042], bevel: 0.0003 }),
      S('tube', 'fabric', '#8d7b5c', { r: 0.0007, steps: 44, pts: [[-0.0312, 0.0046, 0.0006], [-0.037, 0.0052, 0.008], [-0.0335, 0.003, 0.018], [-0.025, 0.0016, 0.0236], [-0.0205, 0.0014, 0.0262]] }), S('box', 'paper', '#efe3c4', { size: [0.05, 0.0007, 0.0275], at: [0.0052, 0.0008, 0.0318], rot: [0, 5, 0], bevel: 0 }), S('ring', 'brass', '#b98f42', { r: 0.0016, t: 0.0005, at: [-0.0172, 0.0013, 0.0294], rot: [90, 0, 0] })],
    decals: [{ p: [0.0072, 0.0012, 0.0317], n: [0, 1, 0], u: [-0.087, 0, -0.996], size: [0.041, 0.024], text: ['Minuit.', 'Un quart de tour.', 'Toi et moi.'], color: '#27406b', ...MAIN }] },
  { id: 'thermos', act: 1, name: 'Un thermos et deux gobelets', desc: 'Ils attendaient sur un tabouret, à la borne 2, sous une couverture pliée en quatre. Sur les gobelets, au vernis à ongles : « Abel » et « Petit ».', model: 'objet-thermos', view: [20, 16],
    props: { ecrits: [{ p: [-0.078, 0.045, 0.0935], n: [-0.1, 0.06, 1], size: [0.05, 0.026], text: 'Abel', color: '#b3262e', ...MAIN }, { p: [0.082, 0.045, 0.0855], n: [0.12, 0.06, 1], size: [0.05, 0.026], text: 'Petit', color: '#b3262e', ...MAIN }] } },
  { id: 'peinture', act: 1, name: 'Un pot de peinture verte', sample: 'atelier', where: 'Sous l’établi, avec un pinceau debout dedans', desc: '« Vert Alcyon », dit l’étiquette. Jeudi soir, Célian Ferracci en a mis sur la rambarde, sur les plaques, sur ses coudes, et un peu sur la mer.', view: [24, 24],
    parts: [S('lathe', 'steel', '#b4bbbe', { pts: [[0.001, 0], [0.088, 0], [0.09, 0.003], [0.0885, 0.006], [0.0885, 0.168], [0.0915, 0.171], [0.0915, 0.176], [0.081, 0.176], [0.081, 0.17], [0.0855, 0.166], [0.0855, 0.008], [0.001, 0.008]], seg: 56 }), S('cyl', 'gloss', '#2f7d4f', { r: 0.085, h: 0.006, at: [0, 0.142, 0], seg: 56 }), S('cyl', 'paper', '#e9e2cf', { r: 0.0892, h: 0.092, at: [0, 0.078, 0], seg: 56 }),
      ...[[-0.5, 0.074], [0.16, 0.112], [0.42, 0.05], [2.4, 0.09], [3.6, 0.06]].map(([a, h]) => S('capsule', 'gloss', '#2f7d4f', { r: 0.0052, h, at: [Math.sin(a) * 0.0905, 0.172 - h / 2, Math.cos(a) * 0.0905] })), S('ring', 'gloss', '#2f7d4f', { r: 0.0868, t: 0.0052, at: [0, 0.1755, 0], rot: [90, 0, 0], scale: [1, 1, 0.7] }),
      S('tube', 'steel', '#c3c9cc', { r: 0.0021, steps: 40, pts: [[-0.092, 0.15, 0], [-0.104, 0.118, 0.05], [-0.07, 0.07, 0.098], [0, 0.05, 0.112], [0.07, 0.07, 0.098], [0.104, 0.118, 0.05], [0.092, 0.15, 0]] }),
      S('box', 'wood', '#c89f63', { size: [0.022, 0.15, 0.011], at: [0.032, 0.262, -0.018], rot: [-9, 0, -17], bevel: 0.0045 }), S('box', 'steel', '#bcc3c6', { size: [0.042, 0.034, 0.015], at: [0.0052, 0.178, -0.0048], rot: [-9, 0, -17], bevel: 0.002 }), S('box', 'gloss', '#2a7348', { size: [0.041, 0.05, 0.014], at: [-0.0066, 0.138, 0.0018], rot: [-9, 0, -17], bevel: 0.004 })],
    decals: [{ p: [0, 0.088, 0.0897], n: [0, 0, 1], size: [0.084, 0.052], text: ['VERT ALCYON', 'à 4 °C : 12 heures', 'pour sécher'], color: '#1f4a33' }] },
  { id: 'carnet', act: 2, name: 'Le carnet de ronde', desc: 'Il était dans une petite boîte à aimant, collée sous la plaque 12, à l’abri de la pluie. Une page par manomètre. Et au milieu, cinq pages toutes en chiffres.', view: [-18, 36],
    parts: [S('box', 'rubber', '#27333b', { size: [0.092, 0.0022, 0.138], at: [0, 0.0151, 0], bevel: 0.0009 }), S('box', 'rubber', '#27333b', { size: [0.092, 0.0022, 0.138], at: [0, 0.0011, 0], bevel: 0.0009 }), S('box', 'paper', '#ece5d2', { size: [0.086, 0.0118, 0.132], at: [0.0015, 0.0081, 0], bevel: 0 }), S('cyl', 'rubber', '#1f292f', { r: 0.0081, h: 0.138, at: [-0.0458, 0.0081, 0], rot: [90, 0, 0], seg: 20 }),
      S('box', 'fabric', '#c8642e', { size: [0.0062, 0.0188, 0.1392], at: [0.0335, 0.0081, 0], bevel: 0.0016 }), S('cyl', 'wood', '#d9b24a', { r: 0.0036, h: 0.112, at: [0.0535, 0.0066, 0.004], rot: [90, 0, 0], seg: 6 }), S('cyl', 'wood', '#e7cfa0', { r: 0.0036, r2: 0.0007, h: 0.013, at: [0.0535, 0.0066, -0.0585], rot: [-90, 0, 0], seg: 12 })],
    decals: [{ p: [-0.006, 0.0163, -0.022], n: [0, 1, 0], size: [0.056, 0.034], text: ['RONDE DE NUIT', '12 manomètres', 'et le reste'], color: '#2a3a44', bg: '#efe6cc', ...MAIN }] },
  { id: 'fil', act: 2, name: 'Un fil orange', desc: 'Long comme un doigt, pris dans un boulon, sous la plaque 18. Il est propre, et presque neuf : il n’a pas passé l’hiver ici.', view: [10, 42],
    parts: [S('box', 'paper', '#f1ead8', { size: [0.11, 0.0008, 0.074], at: [0, 0.0004, 0], bevel: 0 }), S('tube', 'fabric', '#ef6a1e', { r: 0.0011, steps: 90, pts: [[-0.036, 0.002, -0.006], [-0.026, 0.0024, 0.009], [-0.012, 0.002, 0.006], [-0.006, 0.003, -0.012], [0.006, 0.0034, -0.016], [0.013, 0.002, -0.002], [0.007, 0.0044, 0.009], [0.02, 0.002, 0.012], [0.034, 0.002, 0.002]] }),
      ...[[-26, 0], [2, 0.0006], [24, -0.0004]].map(([a, dy]) => S('tube', 'fabric', '#f58a45', { r: 0.0004, steps: 16, pts: [[0.034, 0.002, 0.002], [0.039, 0.0022 + dy, 0.002 + Math.tan(a / 57.3) * 0.004], [0.0445, 0.0016, 0.002 + Math.tan(a / 57.3) * 0.0105]] })), S('box', 'plastic', '#dfe6ea', { size: [0.024, 0.0004, 0.03], at: [-0.034, 0.0036, -0.002], rot: [0, 12, 0], bevel: 0 })],
    decals: [{ p: [0.024, 0.0009, 0.027], n: [0, 1, 0], size: [0.05, 0.0135], text: 'plaque 18, dessous', color: '#51606b', ...MAIN }, { p: [-0.02, 0.0009, -0.03], n: [0, 1, 0], size: [0.06, 0.007], path: 'M1,50 H99 M1,10 V90 M25,30 V70 M50,10 V90 M75,30 V70 M99,10 V90', color: '#51606b', fill: false, stroke: true, w: 1.6 }] },
  { id: 'attache', act: 2, name: 'Une attache de plaque', desc: 'Elle tenait la plaque que l’on a posée à la place de la 17. Elle brille comme une cuillère, et on l’a montée à l’envers. Prenez-la en main.', model: 'objet-attache', view: [30, 24] },
  { id: 'harnais', act: 3, name: 'Le harnais n° 3', desc: 'Un harnais orange, pour les visiteurs. On l’avait brossé, plié, et remis sur son crochet. Il n’y a que le plomb que l’on n’a pas pu remettre. Prenez-le en main, et ouvrez-le.', model: 'objet-harnais', view: [18, 44] },
  { id: 'perche', act: 3, name: 'La perche isolante', desc: 'Elle sert à toucher les fils électriques sans se faire mal. Une fois dépliée, elle mesure deux mètres quarante. Prenez-la en main, et regardez ses deux bouts.', model: 'objet-perche', view: [28, 34] }
];
export const lab = [
  { item: 'peinture', act: 1, delay: 5, title: 'Peinture verte', sets: ['labo_peinture'], result: 'La même que sous les ongles d’Abel Kermarec. **À quatre degrés, elle reste molle pendant douze heures.** Celui qui la touche en emporte un peu, et il laisse sa trace dedans. Jeudi, à 21 h 40, elle venait d’être posée.' },
  { item: 'casque', act: 1, delay: 8, title: 'Casque', sets: ['labo_casque'], result: 'La pile est pleine, et l’ampoule est bonne. **Quelqu’un a éteint cette lampe avec le pouce, et ce pouce portait un gant taché de vert.** Sur la coque, il n’y a pas une empreinte, pas même celles d’Abel Kermarec : on l’a essuyée, avec beaucoup de soin.' },
  { item: 'chaussure', act: 1, delay: 6, title: 'Chaussure droite', sets: ['labo_chaussure'], result: 'Dans l’usure du fer, il y a trois rouilles différentes, toujours les trois mêmes : **celles des plaques 13, 15 et 17**. Et sur le bord, un éclat d’acier tout neuf, de jeudi soir. Il avait posé le pied bien à plat, bien au milieu. C’est le métal qui est parti.' },
  { item: 'thermos', act: 1, delay: 5, title: 'Thermos et gobelets', sets: ['labo_thermos'], result: 'Du café, avec deux sucres. Le thermos est plein jusqu’au bouchon, et les deux gobelets sont secs. **Jeudi soir, personne n’a bu.** Celui qui devait servir n’est jamais arrivé jusqu’au tabouret.' },
  { item: 'fil', act: 2, delay: 6, title: 'Fil orange', sets: ['labo_fil'], result: 'Du polyester tressé : **un fil de sangle de harnais**, lavé il y a peu. À bord, les seuls harnais orange sont ceux des visiteurs (B07), et le dernier visiteur est reparti en octobre.' },
  { item: 'attache', act: 2, delay: 7, title: 'Attache montée à l’envers', sets: ['labo_attache'], result: 'De l’acier tout neuf, du même lot que la boîte de quarante (B05). Autour de l’écrou, des rayures partent dans tous les sens. **La clé a cherché sa place une dizaine de fois avant de la trouver.** On a serré cet écrou sans le voir.' },
  { item: 'harnais', act: 3, delay: 8, title: 'Harnais n° 3', sets: ['labo_harnais'], result: 'Sur le mousqueton, de la peinture verte. Dans la doublure, de la sueur, beaucoup de sueur. **Dehors, il faisait quatre degrés, et celui qui portait ce harnais était trempé.** Il y a de quoi faire un test ADN. Un seul : à vous de choisir à qui le comparer.' },
  { item: 'perche', act: 3, delay: 5, title: 'Perche isolante', sets: ['labo_perche'], result: 'Au crochet, de la peinture jaune, celle de la lisse. Dans la charnière, un fil de la sangle du casque. Et les traces de gants sont toutes **au dernier centimètre du manche**. On la tenait comme on tient une allumette qui finit de brûler.' }
];

// ---------- Test ADN express : une seule cartouche ----------
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 3, title: 'Test ADN — la doublure du harnais', item: 'harnais', delay: 12, cost: 10, power: 'morgue',
    intro: 'Dans la doublure du harnais n° 3, quelqu’un a eu très chaud. Perrine Dargent a **une seule cartouche** : elle compare cette sueur à une seule personne, en 12 minutes. Pour la comparaison, le gendarme Prigent a fait le tour du bord avec des sachets, à quatre pattes, en s’excusant.',
    missing: 'Il faut d’abord avoir un harnais sous scellé : ouvrez l’armoire de l’escalier A (écran « Carte », La coursive nord, à l’acte III).',
    candidates: [
      { id: 'mirko', name: 'Mirko Lazarevic', sub: 'Grutier (large, lui aussi)', result: `${no} Le harnais s’arrête à la moitié de son dos. Sur le prélèvement, le laboratoire a surtout trouvé de la grive.` },
      { id: 'celian', name: 'Célian Ferracci', sub: 'Peintre (peinture verte jusqu’au coude)', result: `${no} Célian Ferracci court sur cette coursive tous les soirs, sans s’attacher. L’idée d’un harnais ne lui est jamais venue. Quelqu’un devrait la lui donner.` },
      { id: 'blaise', name: 'Blaise Deswarte', sub: 'Électricien (« Lui, il ne peut pas »)', match: true, sets: ['adn_blaise'], result: '**Correspondance.** C’est la sueur de Blaise Deswarte. Tout le bord vous a juré qu’il n’avait pas mis un pied dehors depuis cinq ans. Jeudi soir, il y a transpiré comme en plein mois d’août.' },
      { id: 'hermance', name: 'Hermance Ryckewaert', sub: 'Cheffe de plateforme (a les clés de tout)', result: `${no} On a comparé avec un stylo de la Compagnie. Il est mordu jusqu’à l’encre. Elle réfléchit beaucoup.` },
      { id: 'oumou', name: 'Oumou Cissé', sub: 'Infirmière de bord (a une armoire fermée à clé)', result: `${no} Elle a fait le prélèvement elle-même, elle l’a étiqueté, daté, signé, et elle a corrigé une faute dans le formulaire.` }
    ] }
];

// ---------- Preuves en 3D ----------
// Au dos du compteur : cinquante-six soirs à la craie, du 14 octobre au 8 décembre, en sept colonnes
const CRAIE = Array.from({ length: 7 }, (_, k) => ({ g: 'dos', plat: true, p: [0.312 - k * 0.0828, 0.163, 0.004], n: [0, 0, 1], u: [0, -1, 0], size: [0.071, 0.258], fs: 0.072, color: '#eef1ee', ...MAIN, text: Array.from({ length: 8 }, (_, i) => { const n = k * 8 + i, d = new Date(Date.UTC(2033, 9, 14 + n)); return `${d.getUTCDate()} ${['oct.', 'nov.', 'déc.'][d.getUTCMonth() - 9]} : ${n}`; }) }));
export const objects3d = [
  { id: 'casque', act: 1, item: 'casque', name: 'Le casque d’Abel Kermarec', view: [28, 14], model: 'objet-casque',
    intro: 'Vingt-cinq ans de rondes, trois casques, un seul autocollant. Tournez-le, regardez la sangle et la lampe, puis enlevez la calotte : c’est dedans que l’on écrit ce que l’on a peur d’oublier.',
    opens: { g: 'coiffe', label: 'Enlever la calotte', back: 'Remettre la calotte', move: [0, -0.13, 0.2], rot: [38, 0, 0], look: [180, -58] },
    props: { ecrits: [{ p: [0.0935, 0.0925, -0.03], n: [0.8, 0.58, -0.14], size: [0.07, 0.042], text: ['CASINO DE MALO', 'Abel K., claquettes', 'printemps 1996'], bg: '#c9372c', color: '#fff3d6', e: 0.0018, ordre: 4 }, { p: [0, 0.137, -0.03], n: [0, -1, -0.12], u: [0, 0, -1], size: [0.112, 0.046], text: ['A. KERMAREC', '06 39 98 70 88'], color: '#1c2226', ...MAIN }, { p: [0, 0.062, 0.118], n: [0, -0.3, -0.95], size: [0.098, 0.03], text: ['1 = A, 2 = B, 3 = C…', 'au cas où j’oublierais'], bg: '#ece6d4', color: '#27406b', ...MAIN }] },
    marks: [
      { id: 'sangle', p: [0, 0.0145, 0.2325], n: [0.3, 1, 0.62], zoom: 3.3, key: true, label: 'Le pli de la sangle', text: 'Un seul pli, très usé : tous les soirs, on accrochait ce casque au même crochet. Dans le pli, il y a de la peinture **verte**. Sur le pont principal, où on l’a trouvé, tout est jaune.', sets: ['sangle_verte'] },
      { id: 'lampe', p: [0, 0.0995, 0.1515], n: [0, 1, 0.55], zoom: 2, key: true, label: 'Le bouton de la lampe', text: 'Vous appuyez : elle éclaire très bien. Vous appuyez encore : elle s’éteint. Sur le bouton, une trace de pouce, verte et toute fraîche. **Elle ne s’est pas éteinte dans la chute. Quelqu’un l’a éteinte.**', sets: ['lampe_pouce'] },
      { id: 'casino', p: [0.0945, 0.0935, -0.03], n: [0.86, 0.5, -0.12], zoom: 1.5, label: 'L’autocollant', text: '« Casino de Malo, Abel K., claquettes, printemps 1996. » Le casque a cinq ans, l’autocollant en a trente-sept. **Chaque fois qu’on lui donnait un casque neuf, il découpait l’ancien autour.**', sets: ['casque_casino'] },
      { id: 'nom', p: [0, 0.139, -0.03], n: [0, -1, -0.12], needs: 'open', zoom: 1.4, zone: 'Dans la coque', label: 'Un nom, au feutre', text: '« A. Kermarec, 06 39 98 70 88. » En dessous, plus petit : « Si vous trouvez ce casque, cherchez encore un peu : **je ne dois pas être loin.** »', sets: ['casque_nom'] },
      { id: 'ruban', p: [0, 0.062, 0.1255], n: [0, -0.36, -0.95], needs: 'open', zoom: 1.6, key: true, zone: 'Dans la coque, devant', label: 'Un bout de ruban adhésif', text: '« **1 = A, 2 = B, 3 = C…** au cas où j’oublierais. » Il y a donc quelque part, à bord, quelque chose qu’il écrivait en chiffres.', sets: ['casque_cle'] }
    ] },
  { id: 'chaussure', act: 1, item: 'chaussure', name: 'La chaussure droite', view: [58, 20], model: 'objet-chaussure',
    intro: 'Pointure 42, coque en acier, lacets doublés. De dessus, c’est une chaussure de travail comme les trente autres du bord. C’est dessous que cela change.',
    props: { ecrits: [{ p: [0.0015, 0.1205, 0.0355], n: [0, 0.66, 0.75], size: [0.044, 0.025], text: ['Cordonnerie Delattre', 'Malo-les-Bains', '03 53 01 66 71'], bg: '#efe5cb', color: '#3a2a1c' }] },
    marks: [
      { id: 'fer', p: [0.014, -0.0026, 0.104], n: [0, -1, 0], zoom: 1.4, key: true, zone: 'Sous la semelle', label: 'Un fer', text: 'Un fer de claquettes, tenu par trois vis. Vous le posez sur la table : **tac**. Il est usé en un seul point, sous le gros orteil. C’est avec cela qu’il jouait, tous les soirs, sur trois plaques.', sets: ['fer_vu'] },
      { id: 'bord', p: [0.0098, 0.0004, 0.1612], n: [0, -0.35, 0.94], zoom: 2.4, key: true, zone: 'Au bout du pied', label: 'Le bord du fer', text: 'Un éclat tout neuf, droit comme une règle. **Il n’a pas glissé.** Quand on glisse, cela raye en long. Là, c’est le sol qui a basculé, et qui a pincé le fer en partant.', sets: ['fer_pince'] },
      { id: 'semelle', p: [0, 0.0535, -0.078], n: [0, 1, 0.12], zoom: 1.8, zone: 'Dedans', label: 'Une semelle de laine', text: 'Tricotée à la main, grise, avec trois petits poissons. Personne ne vend cela, à Dunkerque. **Quelqu’un a mesuré son pied, un jour, sans le lui dire.**', sets: ['semelle_tricot'] },
      { id: 'etiquette', p: [0.0015, 0.1225, 0.0365], n: [0, 0.66, 0.75], zoom: 2, zone: 'Sur la languette', label: 'Une étiquette', text: '« Cordonnerie Delattre, Malo-les-Bains, 03 53 01 66 71. » Et dessous, au stylo : « Un seul fer, à droite. **Il sait pourquoi.** »', sets: ['cordonnier_lu'] }
    ] },
  { id: 'plaque17', act: 2, piece: 'B08', name: 'La vraie plaque 17', view: [26, 34], model: 'objet-plaque17',
    intro: 'Un mètre sur un mètre, vingt-six kilos de rouille et de sel. Elle est tombée avec lui, et elle a passé la nuit au fond. Tournez-la, puis passez dessous : tout ce qu’elle sait est écrit sur ses bords.',
    props: { ecrits: [{ p: [-0.18, -0.026, 0.2], n: [0, -1, 0], u: [0, 0, 1], size: [0.17, 0.11], text: '17', fs: 0.86, color: '#e9e4d6', font: 'Oswald, sans-serif', weight: 700 }] },
    marks: [
      { id: 'rond', p: [0, 0.022, 0], n: [0, 1, 0], zoom: 1.2, key: true, label: 'Un rond poli', text: 'Large comme une semelle, et doux comme un galet. **Cinq ans de coups de pied, au même endroit, à la même heure.** Vous tapez dessus : elle fait « clong ». Elle s’est tordue en tombant. Elle ne sait plus sa note.', sets: ['rond_poli'] },
      { id: 'goutte', p: [0.4, 0.022, -0.36], n: [0, 1, 0], zoom: 1.7, key: true, label: 'Une goutte verte', text: 'Toute ronde, et encore un peu molle au milieu. Elle est tombée du pinceau de Célian Ferracci, jeudi, avant 21 h 40. **Celle qui a pris sa place, là-haut, devrait en avoir une aussi.**', sets: ['goutte_17'] },
      { id: 'numero', p: [-0.18, -0.0272, 0.2], n: [0, -1, 0], zoom: 1.4, zone: 'Dessous', label: 'Un numéro', text: '« 17 », peint au pochoir, à moitié mangé par le sel. **Quand on marche dessus, on ne le voit pas.** C’est bien commode, pour quelqu’un qui voudrait en mettre une autre.', sets: ['numero_17'] },
      { id: 'anciennes', p: [-0.468, -0.022, 0.02], n: [0, -1, 0], zoom: 1.5, zone: 'Dessous, sur un bord', label: 'Des marques anciennes', text: 'Deux longues marques, rouillées, lisses au fond, sous deux côtés qui se font face. C’est par là qu’elle reposait sur ses poutres, depuis cinq ans.', sets: ['marques_anciennes'] },
      { id: 'fraiches', p: [0.02, -0.022, -0.468], n: [0, -1, 0], zoom: 1.5, key: true, zone: 'Dessous, sur un autre bord', label: 'Des marques toutes fraîches', text: 'Sous les deux **autres** côtés, le métal brille encore. Elle a reposé une fois dans ce sens-là, une seule. Prenez une feuille carrée, tournez-la sur la table, et regardez quels bords changent de place.', sets: ['marques_quart'] }
    ] },
  { id: 'attache', act: 2, item: 'attache', name: 'L’attache montée à l’envers', view: [30, 24], model: 'objet-attache',
    intro: 'Huit centimètres d’acier neuf. Il y en a quatre par plaque, et cent quarante-quatre plaques. Celle-ci était la troisième, côté mer.',
    props: { ecrits: [{ p: [0.0225, 0.0132, 0.0002], n: [0, 1, 0], u: [0, 0, -1], size: [0.0118, 0.0108], text: ['▲', 'HAUT'], color: '#232c31', haut: 0.004, e: 0.0002, ordre: 5 }] },
    marks: [
      { id: 'etoile', p: [0, 0.0228, 0.0088], n: [0, 1, 0.42], zoom: 1.6, key: true, label: 'Des rayures en étoile', text: 'Autour de l’écrou, l’acier est griffé dans tous les sens. **La clé a cherché, longtemps, avant de trouver.** Quand on voit ce que l’on fait, on n’a pas besoin de chercher.', sets: ['attache_etoile'] },
      { id: 'sens', p: [0.0225, 0.0134, 0.0002], n: [0, 1, 0], zoom: 2.2, key: true, label: 'Une petite flèche', text: 'Gravée dans l’acier : « ▲ HAUT ». Sous la coursive, elle montrait la mer. **Un enfant de six ans l’aurait vue. À condition d’avoir de la lumière.**', sets: ['attache_sens'] },
      { id: 'filet', p: [0, -0.0235, 0.0042], n: [0, -0.1, 1], zoom: 1.4, label: 'Le filetage', text: 'Pas un grain de sel, pas un point de rouille. Les autres attaches de la coursive ont trente-neuf ans, comme la plateforme. **Celle-ci a une nuit.**', sets: ['attache_neuve'] }
    ] },
  { id: 'harnais', act: 3, item: 'harnais', name: 'Le harnais n° 3', view: [18, 44], model: 'objet-harnais',
    intro: 'Orange, propre, plié comme une chemise. Il est fait pour les visiteurs, ceux qui ont peur, « et c’est bien normal » (B07). Ouvrez la doublure.',
    opens: { g: 'doublure', label: 'Ouvrir la doublure', back: 'Refermer la doublure', rot: [-128, 0, 0], look: [12, 52] },
    props: { ecrits: [{ p: [0, 0.05, -0.146], n: [0, 1, 0.02], size: [0.17, 0.046], text: 'VISITEUR N° 3', fs: 0.6, bg: '#f4efe2', color: '#7d2408' }, { p: [0.1255, 0.043, 0.1565], n: [0, 1, 0.02], size: [0.0255, 0.0165], text: ['SCELLÉ', '3 NOV.'], fs: 0.46, color: '#1d2326', haut: 0.004 }] },
    marks: [
      { id: 'plomb', p: [0.1255, 0.0432, 0.1565], n: [0, 1, 0.1], zoom: 3, key: true, label: 'Un petit plomb', text: '« Scellé, 3 nov. » Le fil d’acier est cassé, et **quelqu’un a essayé de le rentortiller**. Tout le reste est impeccable. On a remis de l’ordre partout, sauf là où ce n’est pas possible.', sets: ['scelle_casse'] },
      { id: 'reglage', p: [-0.2015, 0.0352, 0.112], n: [0, 1, 0.2], zoom: 2.4, key: true, label: 'Le réglage', text: 'Les sangles sont tirées jusqu’au dernier trou. Le gendarme Prigent l’a essayé : il a fait un tour sur lui-même, à l’intérieur. **C’est réglé pour quelqu’un de large.**', sets: ['harnais_xl'] },
      { id: 'mousqueton', p: [0.2175, 0.021, 0.2375], n: [0.2, 1, 0.3], zoom: 2.4, key: true, label: 'Le mousqueton', text: 'De la peinture verte, tout autour, lissée par le frottement. Il a glissé le long de la rambarde, d’un bout à l’autre du travail, **sans jamais s’ouvrir**. Pas même une seconde, pour être plus à l’aise.', sets: ['mousqueton_vert'] },
      { id: 'humide', p: [0, 0.0365, -0.02], n: [0, 1, 0.1], needs: 'open', zoom: 1.2, key: true, zone: 'Sous la doublure', label: 'La doublure', text: 'Elle est encore humide. Dehors, il faisait quatre degrés. **Celui qui portait ce harnais n’avait pas froid. Il avait peur.**', sets: ['doublure_humide'] }
    ] },
  { id: 'perche', act: 3, item: 'perche', name: 'La perche isolante', view: [28, 34], model: 'objet-perche',
    intro: 'Pliée, elle tient sous le bras. Dépliée, elle va toucher ce que l’on ne veut pas toucher soi-même. Regardez le crochet, puis l’autre bout.',
    props: { ecrits: [{ p: [0, 0.0195, 0.066], n: [0, 1, 0.35], u: [0, 0.35, -1], size: [0.21, 0.024], text: 'DÉPLIÉE : 2,40 m', fs: 0.86, color: '#fffaf0', haut: 0.012 }] },
    marks: [
      { id: 'crochet', p: [0.3605, 0.041, 0.066], n: [0.3, 0.8, 0.55], zoom: 2.4, key: true, zone: 'Un bout', label: 'Le crochet', text: 'Un peu de peinture **jaune**, celle de la lisse du pont principal. La perche est allée jusqu’au bord. Celui qui la tenait, non.', sets: ['crochet_jaune'] },
      { id: 'fil', p: [-0.272, 0.0268, 0.055], n: [-0.1, 1, 0.45], zoom: 2.4, label: 'La charnière', text: 'Un fil gris, pincé dans la charnière. **Il vient de la sangle du casque.** Il a fallu s’y reprendre à plusieurs fois.', sets: ['perche_fil'] },
      { id: 'longueur', p: [0, 0.0197, 0.072], n: [0, 1, 0.45], zoom: 1.6, label: 'Une inscription', text: '« Dépliée : 2,40 m. » De la porte à la lisse, il y a six mètres (C10). **Il en a fait trois et demi, et il a laissé la perche faire le reste.**', sets: ['perche_240'] },
      { id: 'bout', p: [0.278, 0.0242, -0.066], n: [0.35, 1, -0.2], zoom: 2.4, key: true, zone: 'L’autre bout', label: 'Le bout du manche', text: 'Sur un manche, on met les mains au milieu. Ici, les traces de gants sont toutes **au dernier centimètre**. Vous essayez : elle pèse une tonne, tenue comme cela. Mais on est plus loin du bord.', sets: ['perche_bout'] }
    ] },
  { id: 'compteur', act: 3, piece: 'C09', name: 'Le compteur', view: [20, 8], model: 'objet-compteur',
    intro: 'Tout le bord le regardait de face. Un seul homme le regardait de dos. Faites-en le tour, et ouvrez-le.',
    opens: { g: 'dos', label: 'Ouvrir le dos', back: 'Refermer le dos', rot: [-93, 0, 0], look: [188, 38] },
    props: { nombre: '2000', ecrits: [{ p: [0, 0.066, 0.049], n: [0, 0, 1], size: [0.54, 0.05], text: 'JOURS SANS ACCIDENT', color: '#f3ead2' }, ...CRAIE] },
    marks: [
      { id: 'chiffres', p: [0, 0.205, 0.0585], n: [0, 0, 1], zoom: 1.1, label: 'Les quatre chiffres', text: '**2 000.** Quatre volets de métal, que l’on fait tomber un par un, du bout du doigt. Aucun ne tombe tout seul. Vous essayez : il faut le vouloir.', sets: ['compteur_volets'] },
      { id: 'serrure', p: [0.352, 0.098, 0.0585], n: [0, 0, 1], zoom: 2.4, key: true, label: 'La serrure', text: 'Pas plus grosse qu’un ongle. « J’espère qu’elle est rouillée », disait la cheffe (A10). Elle ne l’est pas : **quelqu’un vient de l’huiler**. Il voulait que cela tourne du premier coup.', sets: ['serrure_huilee'] },
      { id: 'craie', p: [0.095, 0.016, -0.212], n: [0, 1, -0.5], needs: 'open', zoom: 1.4, key: true, zone: 'Au dos', label: 'Une colonne à la craie', text: 'Une ligne par soir, depuis le 14 octobre. Des chiffres petits, bien alignés, et justes. **Devant, on fêtait un record. Derrière, un homme comptait tout seul.**', sets: ['craie_compte'] },
      { id: 'cachette', p: [-0.288, 0.028, -0.245], n: [0, 1, -0.5], needs: 'open', zoom: 2, key: true, zone: 'Au dos, en bas', label: 'Un clou', text: 'Un clou, et la trace d’un papier plié en quatre. C’est là qu’il avait caché son discours (C05) : **derrière le chiffre qu’il voulait effacer.**', sets: ['compteur_cachette'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par le juge de permanence, le vendredi 9 décembre 2033, jusqu’à 8 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A12', title: 'Écoute n° 1 — le peintre', date: 'Vendredi, 3 h 40', dur: '0 min 54', from: '06 39 98 71 23 (Célian Ferracci)', to: '04 65 71 20 14 (Ange Ferracci, Bastia)', legal: LEGAL,
    ask: 'Quelle phrase dit qu’Abel Kermarec n’était pas là, au bout de la ronde ?', key: 6,
    why: '**Le tabouret était vide.** À 23 h 05, Célian Ferracci n’a croisé personne : il a menti, et cela l’empêche de dormir. Et ces « trois quarts », qu’est-ce que c’est ? On ne fait pas trois quarts de rien.', sets: ['ecoute_celian'] },
  { id: 'ecoute2', act: 2, piece: 'B01', title: 'Écoute n° 2 — la cheffe', date: 'Vendredi, 4 h 25', dur: '1 min 02', from: '06 39 98 70 57 (Hermance Ryckewaert)', to: '01 99 00 44 10 (Edgar Delobel, siège)', legal: LEGAL,
    ask: 'Quelle phrase dit que les deux mille jours ne servaient déjà plus à rien ?', key: 5,
    why: '**La fermeture est signée depuis le 30 novembre, deux mille ou pas.** La cheffe le savait. Elle n’avait donc aucune raison de protéger ce chiffre. Mais qui, à bord, ne le savait pas ?', sets: ['ecoute_hermance'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — le frère et la sœur', date: 'Vendredi, 6 h 10', dur: '0 min 58', from: '06 39 98 72 56 (Blaise Deswarte)', to: '03 53 01 61 08 (Marie-Paule Deswarte)', legal: LEGAL,
    ask: 'Quelle phrase un homme qui ne sort jamais ne devrait-il pas savoir ?', key: 5,
    why: '**La nuit, il suffit d’éteindre.** Il dit que c’est Abel Kermarec qui le lui a appris. Mais Abel Kermarec ne jouait pas dans le noir (B07). Pour savoir cela, il faut l’avoir essayé.', sets: ['ecoute_noir'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'octobre', act: 3, piece: 'C04', title: 'Le compte de Blaise Deswarte',
    intro: 'Quatorze lignes, dix semaines. Un salaire, un loyer, des fleurs, et autre chose. Comparez avec le rapport du médecin (B02) et avec la fiche d’octobre (C03).',
    ask: 'Cochez toutes les lignes où Blaise Deswarte paie pour le genou d’un autre.',
    bad: {
      2: 'Le 17 octobre, trois jours après l’accident : une image du genou gauche. Ce n’est pas le sien.',
      3: 'Une genouillère, taille M. Blaise Deswarte fait du XL.',
      4: 'Trois cents euros, « pour octobre ». Le mois où il s’est passé quelque chose.',
      7: 'Dix séances de kinésithérapie, au nom d’Abel Kermarec. C’est écrit en toutes lettres.',
      9: 'Trois cents euros encore, le 24 du mois, comme un loyer.',
      13: 'Trois cents euros, refusés. La veille de sa mort, Abel Kermarec n’en a plus voulu.'
    },
    fine: { 0: 'Son salaire. Rien d’étrange.', 1: 'Son loyer, à terre. Il y dort quinze jours par mois, et mal.', 5: 'Son salaire.', 6: 'Son loyer.', 8: 'Sa cotisation de syndicat. Vingt-deux euros. Il la paie tous les ans, le même jour.', 10: 'Des fleurs, pour l’anniversaire de sa sœur. Des vraies.', 11: 'Son salaire. Il lui reste de quoi vivre : ce n’est pas pour l’argent.', 12: 'Son loyer.' },
    okText: 'Six lignes, et pas une seule pour lui. **Depuis octobre, il répare ce qu’il a cassé, et personne ne le sait.** La dernière ligne est la plus grave : quand un homme refuse l’argent du silence, c’est qu’il va parler.', sets: ['banque_ok'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Abel Kermarec', docName: 'Dr Hector Malzac, médecin légiste', from: 'l’institut médico-légal de Dunkerque, une salle blanche avec un vélo mouillé contre le mur', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    intro: [L('malzac', 'Bonsoir. Bonjour, plutôt. Ne regardez pas le vélo, il sèche. J’ai le temps pour quatre examens, et c’est vous qui choisissez. Je vous préviens : cet homme a beaucoup dansé. Cela se voit. Il est mieux rangé que la plupart d’entre nous.')],
    zones: [
      { id: 'main-d', label: 'La main droite', key: true, sets: ['doigts_cadre'], lines: [L('malzac', 'Quatre doigts, quatre entailles, sur une même ligne. Posez votre main au bord d’une table, et tirez d’un coup. Voilà. **Il s’est rattrapé à une arête droite, pendant une toute petite seconde.** Et la peinture verte est encore molle : elle avait à peine une heure.')] },
      { id: 'genou-g', label: 'Le genou gauche', key: true, sets: ['genou_ancien'], lines: [L('malzac', 'Une très belle genouillère, et dessous, un très vilain genou. Cela ne date pas de jeudi. **Cela date de plusieurs semaines, et personne ne l’a écrit nulle part.** Il a mal guéri, parce qu’il a continué à danser dessus. Moi aussi, je mens à mon médecin. Mais moins bien.')] },
      { id: 'pied-d', label: 'La chaussure droite', key: true, item: 'chaussure', lines: [L('malzac', 'Écoutez. [Tac.] Vous entendez ? [Tac, tac.] Il y a un fer, vissé sous la semelle. Je vous l’envoie. J’ai marché avec, dans le couloir. Je n’en suis pas fier. Enfin, si, un peu.')] },
      { id: 'hanche-d', label: 'La poche du ciré', key: true, item: 'cle', lines: [L('malzac', 'Un crayon. Un sifflet. Un bout de pain, coupé très petit. Et au fond, dans un mouchoir propre, une clé minuscule, avec une étiquette. **Il l’avait emballée, comme un cadeau.** Je vous l’envoie. Je n’ai pas osé refaire le nœud.')] },
      { id: 'visage', label: 'Le visage', sets: ['visage_calme'], lines: [L('malzac', 'Quand on tombe, on ouvre grand les yeux. C’est plus fort que nous. Lui, il les avait fermés. Avant. **On dirait quelqu’un qui écoute de la musique.** Notez-le quelque part. Je ne sais pas où, mais notez-le.')] },
      { id: 'tete', label: 'Les cheveux', sets: ['cheveux_casque'], lines: [L('malzac', 'Un casque, cela laisse un pli dans les cheveux. Ici, le pli est déjà à moitié parti. **Il avait enlevé son casque lui-même, une minute ou deux avant.** Il ne l’a pas perdu en tombant. Un danseur, cela se découvre avant de commencer.')] },
      { id: 'dos', label: 'Le dos', sets: ['dos_intact'], lines: [L('malzac', 'Je cherche toujours une main, dans le dos des gens qui tombent. Ici, rien. Pas un bleu, pas un pli. **Personne ne l’a poussé.** Vous allez me dire : alors, c’est un accident. Je n’ai pas dit cela. J’ai dit : personne ne l’a poussé.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
const SYS = (t) => [L('sys', t)];
export const contacts = [
  { id: 'commandante', num: '03 53 01 20 33', name: 'Régine Vauthier, commandante',
    scripts: [
      { when: { act: 3 }, lines: [L('vauthier', 'Vauthier. Le juge me demande pourquoi quelqu’un éteindrait la lumière, là où personne ne peut le voir. Je lui ai répondu que vous y travailliez. … Vous y travaillez ?')] },
      { when: { act: 2 }, lines: [L('vauthier', 'Vauthier. Un mort qui finit sa ronde. Je l’ai raconté à mon mari, au téléphone. Il m’a dit de dormir un peu. Je lui ai dit que j’allais surtout refaire du café. Continuez.')] },
      { lines: [L('vauthier', 'Vauthier. J’ai devant moi un rapport de dix lignes, tapé au sec, et quatre pages d’un gendarme qui les a écrites à plat ventre. Je préfère les quatre pages.')] }
    ] },
  { id: 'prigent', num: '06 39 98 70 08', name: 'Maréchal des logis Tugdual Prigent',
    scripts: [
      { when: { act: 3, notFlag: 'prigent_traverse' }, sets: ['prigent_traverse'], lines: [L('prigent', 'Prigent ! Vous savez où je suis ? De l’autre côté ! J’ai traversé la coursive, debout, tout seul ! … Comment ? C’est idiot. Ma lampe est tombée en panne. Et dans le noir, la mer… Il n’y avait plus de mer. Il y avait un plancher, sous mes pieds, et c’est tout. J’ai marché. … Et puis la lampe est revenue. Je suis assis. Je ne bouge plus.')] },
      { when: { act: 3, notItem: 'harnais' }, item: 'harnais', lines: [L('prigent', 'Prigent. Pendant que je vous ai : en haut de l’escalier A, il y a une armoire, avec quatre harnais orange, pour les visiteurs. Trois plombs sont intacts. Le quatrième est cassé, et on a voulu que cela ne se voie pas. Je vous le mets sous scellé.')] },
      { when: { act: 3 }, lines: [L('prigent', 'Prigent. Ils font leurs sacs. Personne ne se parle, mais ils se passent les pulls, les brosses à dents, la crème solaire. En décembre. Je ne sais pas quoi en penser, alors je le note.')] },
      { when: { act: 2 }, lines: [L('prigent', 'Prigent. Je suis sur la plaque 14, à plat ventre. La 13, la 15, la 17, je n’ose plus les toucher. Elles sonnent, vous comprenez. Chaque fois, quelqu’un ouvre une porte.')] },
      { lines: [L('prigent', 'Maréchal des logis Prigent, j’écoute, mais je ne regarde pas. … Pardon. Si vous voulez que j’aille quelque part, touchez l’endroit sur la carte, et j’y vais, avec la caméra. Lentement. C’est ma première nuit en mer. On m’avait dit : « Tu verras, on s’habitue. » On ne m’avait pas dit quand.')] }
    ] },
  { id: 'malzac', num: '03 53 01 20 41', name: 'Dr Hector Malzac, médecin légiste',
    scripts: [
      { when: { act: 2, notItem: 'cle' }, item: 'cle', lines: [L('malzac', 'Malzac. Dites, vous n’avez jamais regardé dans la poche de son ciré ? Moi, si. Une toute petite clé, dans un mouchoir propre. Je vous l’envoie. Il l’avait emballée comme un cadeau.')] },
      { when: { notItem: 'chaussure' }, item: 'chaussure', lines: [L('malzac', 'Malzac. J’ai toujours sa chaussure droite sur mon bureau. Elle fait « tac » chaque fois que je la repose, et je la repose souvent. Tenez, je vous l’envoie. Ne marchez pas avec : on ne s’arrête plus.')] },
      { when: { act: 2 }, lines: [L('malzac', 'Malzac. Mon rapport est dans votre enveloppe (B02). Il y a une phrase à la fin, pour quelqu’un du bord. Je ne sais pas qui. Vous trouverez.')] },
      { lines: [L('malzac', 'Malzac. J’ai les mains prises. Quand je vous appelle en vidéo, décrochez : c’est vous qui choisissez ce que l’on regarde. Et couvrez-vous, on entend le vent jusque dans votre téléphone.')] }
    ] },
  { id: 'labo', num: '03 53 01 20 52', name: 'Perrine Dargent, laboratoire',
    scripts: [{ lines: [L('dargent', 'Laboratoire, Dargent. Oui, c’est toujours moi. Où que l’on mute la commandante, c’est moi qu’elle réveille. Je rappelle les règles : ce que vous trouvez va sous scellé, écran « Scellés et labo ». Ce qui se prend en main, vous le retournez. Et pour l’ADN, il me reste une cartouche. J’en ai demandé une autre. On m’a envoyé un calendrier.')] }] },
  { id: 'radio', num: '03 53 01 70 00', name: 'Passerelle de l’Alcyon, radio',
    scripts: [
      { when: { act: 3 }, sets: ['katell_sel'], lines: [L('katell', 'Alcyon, j’écoute. … La photo effacée, à 23 h 15 ? Affirmatif, c’est moi. On n’était que quatre, j’attendais Blaise. Il est arrivé à 23 h 17. Il soufflait, et il avait tout le bras blanc. Je lui ai dit : « Tu t’es roulé dans les chips ? » Il a ri. J’ai effacé la première, pour qu’il soit sur l’autre.'), L('katell', '… C’était du sel. Je viens de le comprendre en vous le disant. **C’était du sel, et il ne sort jamais.** Attendez. Ne coupez pas. Restez un peu.')] },
      { lines: [L('katell', 'Alcyon, Alcyon, j’écoute. … Ah, c’est vous. Quelle est votre position ? … Pardon. C’est l’habitude. Dunkerque, un bureau, une lampe. Bien reçu.')] }
    ] },
  { id: 'infirmerie', num: '03 53 01 70 12', name: 'Infirmerie de l’Alcyon', scripts: [{ lines: [L('oumou', 'Infirmerie. C’est pour un bobo, ou pour une question ? … C’est ce que je pensais. Les bobos, je sais les fermer.')] }] },
  { id: 'cuisine', num: '03 53 01 70 21', name: 'Cuisine de l’Alcyon',
    scripts: [
      { when: { act: 3 }, lines: [L('dagny', 'La cuisine. J’ai fait huit petits déjeuners. J’ai compté après. Je n’ai pas su lequel enlever, alors je les ai tous servis.')] },
      { lines: [L('dagny', 'La cuisine. Il y a de la soupe. Vous êtes loin ? … Tant pis. Je vous en garde. Elle est meilleure le lendemain, comme les gens.')] }
    ] },
  { id: 'atelier', num: '03 53 01 70 17', name: 'Atelier de bord',
    scripts: [
      { when: { act: 3 }, lines: SYS('Ça sonne dans une pièce vide. Le plancher de métal renvoie la sonnerie, sauf à un endroit. Là, le son tombe, comme dans un trou.') },
      { sets: ['atelier_sonne'], lines: SYS('Ça sonne longtemps. On décroche. Quelqu’un respire, sans rien dire. Derrière, un plancher de métal sonne sous des bottes. Puis une voix grave, très polie : « Pardon. C’est une erreur. » On raccroche.') }
    ] },
  { id: 'marzin', num: '06 39 98 71 16', act: 2, name: 'Capitaine Marzin, « La Sterne »', scripts: [{ sets: ['marzin_dit'], lines: [L('marzin', '« La Sterne ». On roule, on tangue, on boit la soupe dans des tasses. … Ce que je vois, depuis cinq ans ? Je vois une plateforme tout allumée, et je me dis : là-bas, il y a des gens. Si l’un d’eux éteint, je le remarque. C’est mon travail. Les gens croient qu’on regarde la mer.')] }] },
  { id: 'abel', num: '06 39 98 70 88', name: 'Abel Kermarec, répondeur',
    scripts: [{ sets: ['abel_repondeur'], lines: [L('abel', 'Bonjour, c’est Abel. Je suis en haut, ou en bas, ou entre les deux. Parlez après le bip. Si vous ne savez pas quoi dire, tapez du pied : je comprendrai. [Tac. Tac. … Tac.]'), L('sys', 'Vingt et un messages, tous de cette nuit. Vingt fois, on raccroche sans parler. Sur le dernier, quelqu’un respire, puis on entend, tout bas, un sabot sur du carrelage : deux coups. Et un silence.')] }] },
  { id: 'cordonnier', num: '03 53 01 66 71', name: 'Cordonnerie Delattre, Malo-les-Bains',
    scripts: [{ sets: ['cordonnier_dit'], lines: [L('delattre', 'Cordonnerie Delattre. Non, je ne dors pas, je ressemelle : à mon âge, c’est pareil. … Abel ? Je lui pose le même fer depuis 1996. Un seul, à droite. Je lui ai demandé : « Et le gauche ? » Il m’a dit : « Le gauche, il écoute. »'), L('delattre', '**Il m’en a commandé un autre, un tout petit, pour un sabot de dame. Le pied droit. Il devait passer samedi.** … Pourquoi m’appelez-vous à cette heure-ci, au fait ? … Ah. … Je vais le finir quand même.')] }] },
  { id: 'pilote', num: '06 39 98 44 08', name: 'L’hélicoptère de 8 h',
    scripts: [
      { when: { act: 3 }, lines: [L('pilote', 'Ici le pilote. Je chauffe la machine. On me demande si je peux être en retard. On ne me l’avait jamais demandé. D’habitude, on me le reproche.')] },
      { sets: ['pilote_dit'], lines: [L('pilote', 'Ici le pilote. J’ai sept noms, et une consigne, pour M. Deswarte : les yeux bandés, et M. Kermarec au bras. Je les ai vus faire vingt fois. Abel lui racontait le paysage. **Il inventait tout.** Il lui disait : « À droite, un champ de coquelicots. » Au-dessus de la mer du Nord.')] }
    ] },
  { id: 'meteo', num: '03 53 01 72 72', name: 'Météo marine, répondeur', scripts: [{ lines: SYS('« Mer du Nord, avis de tempête n° 41. Ottilie : cinquante-cinq nœuds en rafales, creux de sept mètres. Accalmie de vingt minutes vers 8 h, puis reprise. Les personnes à terre sont priées de penser à celles qui n’y sont pas. »') }] },
  { id: 'hermance', num: '06 39 98 70 57', name: 'Hermance Ryckewaert',
    scripts: [
      { when: { flag: 'hermance_fermeture' }, lines: [L('hermance', 'Ryckewaert. Si c’est pour me dire que j’aurais dû parler, prenez un ticket : je suis la première dans la file.')] },
      { lines: [L('hermance', 'Ryckewaert. J’ai deux téléphones, et ils sonnent tous les deux. L’autre, c’est le siège. Je vous préfère.')] }
    ] },
  { id: 'blaise', num: '06 39 98 72 56', name: 'Blaise Deswarte', scripts: [{ lines: [L('blaise', 'Deswarte, délégué du personnel, bonsoir. Avant toute chose : ils sont fatigués, et ils ont froid. Si vous devez en réveiller un, réveillez-moi, moi. De toute façon, je ne dors pas.')] }] },
  { id: 'celian', num: '06 39 98 71 23', name: 'Célian Ferracci', scripts: [{ lines: [L('celian', 'Oui, allô, je… [Des pas. Une porte. Des pas.] Je vous rappelle, je suis en train de… Non. Je ne fais rien. Je marche.')] }] },
  { id: 'ange', num: '04 65 71 20 14', name: 'Ange Ferracci, Bastia', scripts: [{ sets: ['ange_dit'], lines: [L('ange', 'Ange Ferracci. Je suis son frère. L’aîné. … Il vous a menti ? Alors, c’est pour quelqu’un d’autre. Pour lui-même, il n’a jamais su. À huit ans, il s’est dénoncé pour une vitre que j’avais cassée. Et il ne savait même pas laquelle.'), L('ange', 'Jeudi, à dix heures moins dix, il m’a appelé de sa cabine, avec du savon plein les oreilles, pour me demander si sa rambarde était belle. J’ai dit oui. Je n’avais pas encore ouvert la photo.')] }] },
  { id: 'mirko', num: '06 39 98 74 18', name: 'Mirko Lazarevic', scripts: [{ lines: [L('mirko', '[Très bas.] Lazarevic. … Oui, je chuchote. … Non, je ne peux pas vous dire pourquoi. … Oui, c’est petit.')] }] },
  { id: 'jelena', num: '06 39 98 74 19', name: 'Jelena, 9 ans',
    scripts: [{ lines: [L('jelena', 'Allô, c’est Jelena, neuf ans et trois quarts. Je ne dors pas parce qu’il y a du vent dans le téléphone de Papa. Vous pouvez lui dire de fermer la fenêtre ? Il dit qu’il ne peut pas, parce que quelqu’un regarde dehors.')] }] },
  { id: 'lestienne', act: 2, num: '03 53 01 64 40', name: 'Quincaillerie marine Lestienne',
    scripts: [{ sets: ['lestienne_sabots'], lines: [L('lestienne', 'Quincaillerie Lestienne, on ouvre à sept heures, mais je suis là depuis quatre, à cause des pêcheurs. … M. Kermarec ? Quarante attaches inox, pour Noël. Et puis il m’a demandé autre chose, en regardant ses pieds : **un fer de claquettes, tout petit, à visser sous un sabot. Pour une dame. Pointure 39, pied droit.** J’ai dit : « Monsieur, ici, on vend des boulons. » Il m’a dit : « Justement. » Je l’ai envoyé chez Delattre.')] }] },
  { id: 'delobel', act: 2, num: '01 99 00 44 10', name: 'Septentrion Énergies, direction',
    scripts: [
      { when: { act: 3 }, lines: SYS('« Vous êtes bien à la direction des opérations. M. Delobel est en réunion. » Il fait encore nuit. On entend un ascenseur, et quelqu’un qui croque une pomme.') },
      { lines: [L('delobel', 'Delobel. Toute la direction est bouleversée. Je l’ai écrit moi-même, dans le communiqué. J’ai mis « bouleversée ». Avant, il y avait « attristée ». … Vous avez le compteur sous les yeux ? Il dit bien deux mille ?')] }
    ] },
  { id: 'mariepaule', act: 3, num: '03 53 01 61 08', name: 'Marie-Paule Deswarte',
    scripts: [{ sets: ['mariepaule_dit'], lines: [L('mariepaule', 'Allô ? C’est pour Blaise ? Il va bien ? … À la maison, il dort avec un disque. C’est Abel qui le lui avait enregistré. Do, mi, sol. Trois secondes. Il le passe à 22 h 47, et il s’endort. **Ce soir, il m’a demandé si je l’avais toujours. Je lui ai dit oui. Il m’a dit : « Casse-le. »**')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const VA = { from: 'vauthier', fromName: 'Régine Vauthier, commandante', num: '03 53 01 20 33' };
const PR = { from: 'prigent', fromName: 'Gendarme Tugdual Prigent', num: '06 39 98 70 08' };
const DA = { from: 'dargent', fromName: 'Perrine Dargent, laboratoire', num: '03 53 01 20 52' };
const APPEL = L('vauthier', 'Je résume. Un homme de soixante-trois ans, qui connaît cette plateforme par cœur, finit sa ronde, monte de huit mètres pour rien, enlève son casque, et tombe. C’est possible. Tout est possible, à trois heures du matin. Mais la cuisinière répète qu’il a manqué le sol, et moi, quand quelqu’un répète, j’écoute.');
export const msgs = [
  { id: 'vauthier_call', act: 1, trig: { after: 3 }, kind: 'call', ...VA,
    variants: [
      { if: 'ep1:solved', lines: [L('vauthier', 'C’est Vauthier. Oui, celle de Merlevent. On m’a mutée à la mer. Depuis votre petite ville, je regarde toujours sous les tables. Cette fois, la maquette mesure soixante mètres de haut, elle bouge, et il y a des gens dedans.'), APPEL] },
      { if: 'epc16:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’un navire dont vous aviez compté les marches. Cette fois, le bateau a quatre pieds, et il ne va nulle part. Comptez quand même.'), APPEL] },
      { if: 'epc15:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une sonnette que personne n’avait entendue. Cela tombe bien : ici, tout le monde a entendu quelque chose. Il en manque un bout.'), APPEL] },
      { if: 'epc4:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une nuit pleine de machines. Ici aussi, il y en a une : elle a souhaité bonne nuit à un mort. À 23 h 05. Très poliment.'), APPEL] },
      { lines: [L('vauthier', 'Commandante Vauthier, section de recherches. Nous ne nous connaissons pas encore. Je viens de la montagne, on m’a mutée à la mer. C’est pareil, mais cela bouge. Vous avez quatre heures, une plateforme relevée au centimètre, et le droit d’écouter les téléphones.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...VA,
    text: 'Première écoute : à 3 h 40, Célian Ferracci a réveillé son frère, à Bastia. Écran « Écoutes téléphoniques », ou pièce A12. Écoutez, puis relevez la phrase qui compte. Une seule. Et doucement avec lui : il a vingt-trois ans.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'malzac', fromName: 'Dr Hector Malzac (appel vidéo)', num: '03 53 01 20 41',
    text: 'Le docteur Malzac vous appelle en vidéo : il examine Abel Kermarec, et il voudrait que l’on regarde avec lui. Vous choisissez quatre examens.' },
  { id: 'casque_sms', act: 1, trig: { item: 'casque' }, kind: 'sms', ...DA,
    text: 'Le casque est dans vos scellés. Prenez-le en main : écran « Preuves en 3D ». Regardez la sangle, puis la lampe, et enlevez la calotte. Un casque, c’est comme un chapeau : on met des choses dedans.' },
  { id: 'coursive_sms', act: 1, trig: { after: 10 }, kind: 'sms', ...PR,
    text: 'La face nord est à vous, en 3D (écran « Carte », La coursive nord, puis « Examiner »). On peut tourner autour, monter, descendre jusqu’au pont inférieur, et s’approcher de tout. Moi, sur place, j’ai surtout vu le grain du métal. De très près.' },
  { id: 'chaussure_sms', act: 1, trig: { after: 20 }, when: { notItem: 'chaussure' }, kind: 'sms', from: 'malzac', fromName: 'Dr Hector Malzac', num: '03 53 01 20 41',
    text: 'J’ai toujours la chaussure droite d’Abel Kermarec sur mon bureau. Elle fait « tac ». Si vous la voulez, appelez-moi au 03 53 01 20 41, je vous l’envoie. Vite, s’il vous plaît : je commence à prendre le rythme.' },
  { id: 'jelena_voice', act: 1, trig: { after: 13 }, kind: 'voice', from: 'jelena', fromName: 'Jelena, 9 ans (message vocal)', num: '06 39 98 74 19',
    lines: [L('jelena', 'Allô, c’est encore Jelena. J’ai une question. Par téléphone, Abel m’a appris le do et le mi. Il m’a dit que le sol, ce serait pour mes dix ans, parce que c’est le plus important. Mes dix ans, c’est en mars. … Est-ce que quelqu’un d’autre le connaît ? … Si vous voyez Papa, son numéro, c’est le 06 39 98 74 18. Moi, je le sais par cœur, mais vous, peut-être pas. Au revoir.')] },
  { id: 'dessous_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...PR,
    text: 'Tout est écrit dessous : les numéros, les attaches, et le reste. Je vous ai laissé une lampe torche en bas (écran « Carte », Le pont inférieur, « Examiner »). Moi, je reste couché dessus. Chacun son étage.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...VA,
    text: 'La commandante vous appelle. Le juge est dans son bureau, il a pris la bonne chaise, et il veut comprendre. Décrochez.' },
  { id: 'ar_sms', act: 2, trig: { after: 6 }, kind: 'sms', from: 'ange', fromName: 'Ange Ferracci, Bastia', num: '04 65 71 20 14',
    text: 'Ange Ferracci, le frère de Célian. Jeudi, à 21 h 40, il m’a envoyé une photo de sa rambarde, tellement il était fier. Je l’ai donnée à votre laboratoire. Ils en ont refait toute la coursive, telle qu’elle était à cette minute-là (écran « Réalité augmentée »). Comparez. Et si cela peut l’aider, dites-le-lui. Il ne dort pas.' },
  { id: 'marzin_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'marzin', fromName: 'Capitaine Marzin, « La Sterne » (message vocal)', num: '06 39 98 71 16',
    lines: [L('marzin', 'Capitaine Marzin. Je ne sais pas si cela compte. Tous les soirs, vers onze heures moins le quart, il y a une petite lampe, de votre côté nord, qui se lève et qui se baisse. C’est Abel, avec son casque. Il me dit bonsoir. Moi, je réponds d’un coup de projecteur. Cinq ans que cela dure, et on ne s’est jamais vus. Jeudi, à 22 h 46, il m’a dit bonsoir. **Et après, sa petite lampe est restée allumée, toute seule, sans bouger. Huit minutes, peut-être neuf. Et puis quelqu’un l’a éteinte.** … Voilà. J’ai fait un coup de projecteur quand même.')] },
  { id: 'angle_sms', act: 2, trig: { flag: 'z:photo' }, kind: 'sms', ...VA,
    text: 'De la grue, dites-vous ? Il me faut plus que votre parole. Le gendarme Prigent a monté les soixante-dix barreaux. Il ne m’adresse plus la parole. Écran « Carte », La cabine de la grue, « Examiner » : tournez, montez, reculez, jusqu’à retrouver exactement la même image.' },
  { id: 'dagny_sms', act: 2, trig: { after: 12 }, kind: 'sms', from: 'dagny', fromName: 'Dagny Haugen, cuisine', num: '03 53 01 70 21',
    text: 'Bonjour. Je remplis le papier du gendarme, pour dire comment il était, quand on l’a trouvé. Est-ce que j’écris « couché », ou « allongé » ? Je ne veux pas faire une faute sur lui. Merci. Dagny Haugen.' },
  { id: 'mirko_sms', act: 2, trig: { flag: 'mirko_grive' }, kind: 'sms', from: 'mirko', fromName: 'Mirko Lazarevic', num: '06 39 98 74 18',
    text: 'Pesée ce matin sur la balance à boulons : 61 grammes. Elle a pris un gramme. C’est la seule bonne nouvelle du bord, alors je la donne. M. L.' },
  { id: 'mandat_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...VA,
    text: 'Le juge a signé. Vous pouvez fouiller l’atelier de bord, pendant que Blaise Deswarte descend écouter le groupe électrogène. Cinq minutes, pas une de plus. C’est le Chef d’équipe qui donne le signal (écran « Carte », L’atelier de bord, « Examiner »). Regardez les outils, regardez les murs, et regardez où vous mettez les pieds.' },
  { id: 'tap3_sms', act: 3, trig: { after: 2 }, kind: 'sms', ...VA,
    text: 'Deux choses. À 6 h 10, Blaise Deswarte a téléphoné à sa sœur : troisième écoute (C01). Il ne dit presque rien, et il y a une phrase de trop. Et la banque a répondu : quatorze lignes (C04, écran « Relevé bancaire »). Il paie quelque chose qui n’est pas à lui.' },
  { id: 'harnais_sms', act: 3, trig: { after: 3 }, when: { notItem: 'harnais' }, kind: 'sms', ...PR,
    text: 'En haut de l’escalier A, il y a une armoire. Quatre harnais, trois plombs. Je vous attends pour l’ouvrir (écran « Carte », La coursive nord). J’y suis allé en marchant, je tiens à le dire. Presque droit.' },
  { id: 'adn_sms', act: 3, trig: { item: 'harnais' }, kind: 'sms', ...DA,
    text: 'Ce harnais est un cadeau. On l’a brossé dehors, on l’a oublié dedans : la doublure est trempée. Écran « Test ADN ». Une cartouche, un nom, douze minutes. Et prenez-le en main : la doublure s’ouvre.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'blaise', from: 'blaise', fromName: 'Réfectoire de l’Alcyon (vidéo)', num: '03 53 01 70 21',
    text: 'Blaise Deswarte accepte de répéter sa version devant la caméra. Il a mis deux chaises, une pour lui, une pour le gendarme Prigent. Écoutez-le, et interrompez-le avec la bonne preuve, au bon moment.' },
  { id: 'helico_sms', act: 3, trig: { after: 8 }, kind: 'sms', from: 'pilote', fromName: 'Le pilote de l’hélicoptère', num: '06 39 98 44 08',
    text: 'Ici le pilote. Le vent baisse, comme prévu. J’ai sept sièges, sept gilets, et un foulard dans la boîte à gants, pour les yeux de M. Deswarte. Je le laisse, ou je l’enlève ?' },
  { id: 'cle_sms', act: 3, trig: { after: 9 }, when: { item: 'cle', notFlag: 'cle_essayee' }, kind: 'sms', ...PR,
    text: 'La petite clé d’Abel Kermarec. J’ai fait toutes les serrures du bord, même celle du frigo. Il n’en reste qu’une, et je crois que je l’ai toujours su (écran « Carte », Le réfectoire). Je préfère que vous soyez là.' },
  { id: 'prigent_voice', act: 3, trig: { flag: 'z:noir' }, kind: 'voice', ...PR, fromName: 'Gendarme Tugdual Prigent (message vocal)',
    lines: [L('prigent', 'C’est Prigent. J’ai refait l’essai, exprès cette fois. J’ai éteint, j’ai mis un harnais, et j’ai avancé jusqu’à la plaque 17. Je n’ai pas eu peur du tout. Je me suis mis à genoux, j’ai cherché les écrous avec les doigts, et je me suis dit : il était là. Exactement là, et exactement comme moi. … C’est là que j’ai eu peur. Mais pas du vide.')] },
  { id: 'hermance_sms', act: 3, trig: { after: 11 }, kind: 'sms', from: 'hermance', fromName: 'Hermance Ryckewaert', num: '06 39 98 70 57',
    text: '7 h 05. Le port d’Ostende cherche un peintre qui n’a pas peur de courir. J’ai dit que j’en avais un. Il m’en reste huit. Ce n’est pas une déposition. J’avais besoin de l’écrire à quelqu’un. H. R.' },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '6 h. Mi-temps. J’ai appelé le pilote, il dort dans son hélicoptère. J’ai appelé la Compagnie, elle ne dort pas. Des deux, je sais qui a la conscience tranquille.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '7 h 50. D’un seul coup, le vent s’est tu. On dirait que quelqu’un a fermé une porte. L’hélicoptère est en l’air. Il me faut votre accusation complète.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '8 h. Il tourne au-dessus de l’Alcyon, et il ne se pose pas : il y a quelqu’un au milieu du H. Portez quand même votre accusation (pénalité de 15 points). Vite. Elle ne tiendra pas longtemps, elle n’a pas de manteau.' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'OPALE TÉLÉ', anchor: 'Corinne Maubert', title: 'Édition de 5 h 30 : « Il regardait la mer »', img: 'tv-1', alt: 'La plateforme Alcyon, de nuit, dans la tempête, vue de la mer.',
    ticker: ['Tempête Ottilie : le port de Dunkerque fermé jusqu’à midi', 'Perdu en mer : un ciré jaune, une chaise, un parasol', 'Le record de l’Alcyon : 2 000 jours depuis minuit'],
    lines: [
      L('maubert', 'Bonjour. Je vous parle depuis la jetée, et je le regrette déjà. Cette nuit, sur la plateforme Alcyon, un rondier de soixante-trois ans est tombé du pont principal, après sa ronde. Il s’était penché pour regarder la mer.'),
      L('maubert', 'La Compagnie parle d’un malheur privé. Ils n’étaient que huit à bord : la relève était restée à terre. L’hélisurface est fermée depuis 2 h.'),
      L('maubert', 'À minuit, l’Alcyon a tout de même passé le cap des deux mille jours sans accident. La fête est reportée. Tenez votre parapluie.')
    ],
    claims: [
      { t: 'Abel Kermarec est tombé du pont principal.', false: true, why: 'Faux : sa chute a duré une seconde et demie (A09). C’est la hauteur de la coursive, huit mètres plus bas (A01).' },
      { t: 'Il est tombé après sa ronde.', false: true, why: 'Faux : à 22 h 47, il était déjà en bas. C’est son badge qui a fini la ronde (A05, A09).' },
      { t: 'Il s’était penché pour regarder la mer.', false: true, why: 'Faux : personne n’a touché le sel de la lisse, à trois mètres à la ronde (A14).' },
      { t: 'Il y avait huit personnes à bord.', false: false, why: 'Vrai : sept ont répondu au gendarme Prigent (A06). La huitième, c’était lui.' },
      { t: 'L’hélisurface est fermée depuis 2 h.', false: false, why: 'Vrai, à cause du vent (A01). Elle rouvre à 8 h, pour vingt minutes.' },
      { t: 'Le compteur du réfectoire devait passer à deux mille jeudi, à minuit.', false: false, why: 'Vrai : c’était dans le journal de mercredi (A10). Reste à savoir ce que vaut ce chiffre.' }
    ] },
  { act: 3, channel: 'OPALE TÉLÉ', anchor: 'Corinne Maubert', title: 'Édition de 7 h : « Un métier dangereux »', img: 'tv-2', alt: 'Une coursive de métal à claire-voie, vue de près, et la mer en dessous.',
    ticker: ['Alcyon : un hélicoptère attendu à 8 h', 'Le vent faiblit, les mouettes marchent', 'Corinne Maubert a retrouvé son parapluie, à Calais'],
    lines: [
      L('maubert', 'Rebondissement : le rondier serait tombé de la coursive. Une attache rouillée aurait cassé. C’était son premier accident à bord. Un métier dangereux, nous dit la Compagnie, qui précise que tout l’équipage dormait.'),
      L('maubert', 'Un capitaine de navire affirme que les lampes se sont éteintes deux fois, dans la soirée. Quarante attaches neuves avaient été livrées la veille. Trop tard, hélas.'),
      L('maubert', 'Une bonne nouvelle, pour finir : grâce à ses deux mille jours, l’Alcyon est sauvée pour cinq ans. Je rends l’antenne. Quelqu’un a une serviette ?')
    ],
    claims: [
      { t: 'Une attache rouillée a cassé.', false: true, why: 'Faux : on a enlevé les quatre attaches à la clé, et on a tourné la plaque (B08, B04).' },
      { t: 'Tout l’équipage dormait.', false: true, why: 'Faux : à 22 h 52, il y avait une réunion (B13), une échographie (B11) et une grive (B12). Personne ne dormait.' },
      { t: 'Les lampes se sont éteintes deux fois.', false: false, why: 'Vrai : « La Sterne » l’a vu (A03), et le tableau électrique l’a noté (B09).' },
      { t: 'Quarante attaches neuves avaient été livrées la veille.', false: false, why: 'Vrai, le mercredi 7 décembre (B05). Quatre ont servi tout de suite. Pas à réparer.' },
      { t: 'Grâce au compteur, l’Alcyon est sauvée pour cinq ans.', false: true, why: 'Faux : la fermeture est signée depuis le 30 novembre, « deux mille ou pas » (B01, C07).' },
      { t: 'C’était le premier accident d’Abel Kermarec à bord.', false: true, why: 'Faux : le 14 octobre, sa jambe était déjà passée au travers d’une plaque (C03, B02). On a écrit « grippe ».' }
    ] }
];

// ---------- Appel de la commandante ----------
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', ...VA,
    intro: [L('vauthier', 'Vauthier. J’ai le juge à ma droite, la Compagnie sur l’autre ligne, et trois questions. Répondez-moi comme si j’avais sommeil. Ce n’est pas difficile.')],
    outro: [L('vauthier', 'Bien. Continuez. … Une chose encore. À la montagne, la nuit, il n’y avait pas un bruit, et je dormais. Ici, il y a la mer, et je dors aussi. Mais cette nuit, je me suis réveillée d’un coup, et je ne savais pas pourquoi. Je crois que c’est cela, la question : qu’est-ce qui réveille quelqu’un, quand un bruit s’arrête ? Voilà. Au travail.')],
    questions: [
      { q: 'La Compagnie me demande de signer : « malheur privé, après le service ». Je signe ?',
        opts: [
          { t: 'Oui. La machine dit que sa ronde était finie.', pts: 8, reply: [L('vauthier', 'La machine lui a aussi souhaité bonne nuit. Je me méfie des machines polies.')] },
          { t: 'Non. Il est tombé à 22 h 47, et son badge a continué sans lui.', ok: true, gain: 3, sets: ['chef_badge'], reply: [L('vauthier', 'Un badge qui court tout seul. [On l’entend reposer son stylo.] Je connais un avocat à qui cette phrase va gâcher la matinée. Merci.')], fx: '+3 pts' },
          { t: 'Attendons qu’il fasse jour.', min: 10, reply: [L('vauthier', 'Quand il fera jour, il n’y aura plus personne à bord. Vous me faites perdre dix minutes, et j’en avais deux cent quarante.')], fx: 'dix minutes perdues' }
        ] },
      { q: 'Célian Ferracci a menti. Il avait le badge dans sa poche. Je le fais enfermer dans sa cabine ?',
        opts: [
          { t: 'Oui. Il a menti, et il courait.', pts: 8, reply: [L('vauthier', 'À vingt-trois ans, courir, ce n’est pas un aveu. C’est une manière de marcher.')] },
          { t: 'Oui, mais avec une lampe et un livre.', pts: 3, reply: [L('vauthier', 'C’est gentil. C’est non.')] },
          { t: 'Non. À 22 h 53, il badge la borne 3 (A05). À 22 h 52, quelqu’un éteignait dans l’atelier (B09). C’est trop loin.', ok: true, gain: 3, sets: ['chef_celian'], reply: [L('vauthier', 'Trop loin, même en courant. Bien. Alors, que le gendarme Prigent aille s’asseoir à côté de lui. Un garçon qui a fini la ronde d’un mort, on ne le laisse pas tout seul.')], fx: '+3 pts' }
        ] },
      { q: 'La dernière. À 8 h, l’hélicoptère les ramène tous à terre. Donnez-moi une raison de le retarder.',
        opts: [
          { t: 'Ils sont très fatigués.', pts: 3, reply: [L('vauthier', 'Moi aussi. Le juge aussi. Ce n’est pas une raison, c’est la nuit.')] },
          { t: 'Demandez à la Compagnie.', pts: 5, reply: [L('vauthier', 'C’est fait. Elle propose d’envoyer un deuxième hélicoptère. Pour aller plus vite.')] },
          { t: 'À la place de la plaque qui est tombée, quelqu’un en a vissé une autre. Il est encore à bord.', ok: true, gain: 3, min: -10, sets: ['helico_retard'], reply: [L('vauthier', 'Quelqu’un a rebouché le trou. [Un silence.] Il y avait un homme en bas, et quelqu’un a rebouché le trou. … Je vais demander au pilote de vérifier son plein d’essence. À la petite cuillère. Cela vous fait dix minutes.')], fx: 'l’hélicoptère a dix minutes de retard' }
        ] }
    ] }
];

// ---------- Confrontations ----------
const TOT = 'Vous n’avez pas encore de quoi appuyer cette phrase. Revenez avec une preuve : une scène, une visite, un scellé, ou un interrogatoire.';
export const confront = [
  { id: 'gobelets', act: 2, a: 'celian', b: 'dagny', title: 'Célian Ferracci face à Dagny Haugen : deux sucres',
    intro: 'Dans la cuisine. Dagny Haugen a posé le thermos entre eux, au milieu de la table. Célian Ferracci s’est assis sur ses mains, pour les empêcher de bouger.',
    outro: 'Dagny Haugen ouvre le thermos. Elle remplit le gobelet marqué « Petit », et elle le pousse vers lui. Le café est froid. Il le boit jusqu’au bout.',
    tooEarly: TOT,
    rounds: [
      { a: 'Je l’ai croisé à 23 h 05, à la borne 2. Il m’a dit : « Bonne nuit, petit. »', b: 'À 23 h 05, j’étais encore devant mon four, avec mes gants. J’attendais.',
        opts: [
          { t: 'Dans une cuisine, on n’entend pas tout, madame.', reply: [L('dagny', 'Dans la mienne, j’entends le sel fondre.')] },
          { t: 'À 23 h 05, cela faisait un moment qu’il ne pouvait plus dire bonne nuit à personne (A09, A08).', ok: true, requires: ['dagny_silence'], sets: ['gobelets_nuit'], reply: [L('celian', '… Le tabouret était vide. Il y avait sa couverture.', true), L('dagny', 'Pliée ? — Oui. — En quatre ? — Oui. — [Elle ferme les yeux.] C’est moi qui la plie comme cela.')] },
          { t: 'L’un de vous deux se trompe d’heure.', reply: [L('celian', 'Moi ! C’est moi. C’est toujours moi. … Non ?')] }
        ] },
      { a: 'Le thermos, c’est pour lui. Vous le lui faites tous les soirs.', b: 'Abel ne met pas de sucre. Depuis octobre, il m’en demande deux. Je me suis dit : il a rencontré quelqu’un.',
        opts: [
          { t: 'Il y a deux gobelets. Sur le deuxième, quelqu’un a écrit « Petit ».', ok: true, requires: ['deux_gobelets'], sets: ['gobelets_sucre'], reply: [L('celian', 'C’était pour moi, les deux sucres. Il disait : « Toi, tu cours. »', true), L('dagny', 'Pour toi ? [Elle rit, et elle s’essuie les yeux avec son torchon.] Pendant deux mois, j’ai été jalouse d’un café.')] },
          { t: 'En vieillissant, on aime le sucré.', reply: [L('dagny', 'J’ai soixante et un ans. Faites attention.')] },
          { t: 'Qui d’autre passait par la borne 2 ?', reply: [L('celian', 'Personne. Des mouettes. [Il devient tout rouge.]')] }
        ] },
      { a: 'Si je l’avais dit tout de suite, personne ne m’aurait cru.', b: 'Moi, je l’ai dit tout de suite. Et regarde : c’est exactement ce qui est arrivé.',
        opts: [
          { t: 'Il fallait parler plus fort, madame.', reply: [L('dagny', 'J’ai parlé très fort. C’était en français, aussi.')] },
          { t: 'Vous protégez quelqu’un.', reply: [L('celian', 'Oui ! … Non. Il est mort. On peut protéger quelqu’un qui est mort ?')] },
          { t: 'Depuis le 17 octobre, vous couriez pour lui. Il ne pouvait plus faire le tour : il avait un genou cassé (A05, B02).', ok: true, requires: ['celian_badge'], sets: ['gobelets_genou'], reply: [L('celian', 'Il m’avait fait promettre. Il disait : « S’ils le savent, je rentre à terre. Et à terre, je danserai pour qui ? »', true), L('dagny', '[Un long silence.] Le dimanche, il disait : « Asseyons-nous un peu. » Je croyais que c’était pour me regarder.')] }
        ] }
    ] },
  { id: 'fauteuils', act: 2, a: 'hermance', b: 'katell', title: 'Hermance Ryckewaert face à Katell Abalain : deux fauteuils',
    intro: 'À la passerelle, de chaque côté d’une vitre. Elles travaillent ensemble depuis quatre ans, et elles se parlent par gestes, pour ne pas gêner la radio. Cette nuit, elles ont toutes les deux les mains à plat sur la table.',
    outro: 'Katell Abalain fait le tour de la vitre. En quatre ans, c’est la première fois. Elles restent debout, côte à côte, devant la mer noire. À la radio, un petit bateau demande l’heure. Elles lui répondent en même temps.',
    tooEarly: TOT,
    rounds: [
      { a: 'Katell n’a pas quitté la radio. Je m’en porte garante.', b: 'Affirmatif. Et la cheffe dormait. Je l’ai vue aller se coucher.',
        opts: [
          { t: 'Parfait. Tout concorde.', reply: [L('hermance', 'Oui. Cela concorde même un peu trop. Vous ne trouvez pas ?')] },
          { t: 'Laquelle de vous deux ment ?', reply: [L('hermance', 'Laquelle préférez-vous ?')] },
          { t: 'De chaque fauteuil, on voit l’autre. Chacune de vous sait donc que l’autre n’était pas là où elle le dit.', ok: true, requires: ['passerelle_vitre'], sets: ['fauteuils_vitre'], reply: [L('katell', '… Elle était à son bureau. Elle parlait à un écran. Je n’ai rien dit, pour elle.', true), L('hermance', 'Et ton fauteuil était vide, à 22 h 40. Je n’ai rien dit, pour toi.', true)] }
        ] },
      { a: 'L’alarme ? Elle a sonné une minute. Peut-être deux.', b: 'Affirmatif. Par gros temps, elle sonne pour un rien.',
        opts: [
          { t: 'Elle ne sonne que dans le casque. Et de 22 h 47 à 23 h 10, il n’y avait personne dessous (A11).', ok: true, requires: ['alarme_casque'], sets: ['fauteuils_alarme'], reply: [L('katell', 'Vingt-trois minutes. Si j’avais été là…', true), L('hermance', 'Si tu avais été là, tu l’aurais su plus tôt, et il serait mort quand même. Le médecin l’a écrit (B02). Lis-le. Relis-le jusqu’à ce que tu le croies. Moi, j’en suis à la dixième fois.')] },
          { t: 'Vous l’auriez entendue, madame la cheffe.', reply: [L('hermance', 'De mon bureau, je n’entendais que Lille.')] },
          { t: 'Une minute, ce n’est rien.', reply: [L('katell', 'Négatif. À la radio, une minute, c’est très long. Essayez.')] }
        ] },
      { a: 'Je n’ai rien à ajouter.', b: 'Rien à signaler.',
        opts: [
          { t: 'Qui veut parler en premier ?', reply: [L('katell', 'À vous. — Non, à toi. — [Un silence.] C’est toujours comme cela.')] },
          { t: 'Alors, retournez travailler.', reply: [L('hermance', 'Avec plaisir. À quoi ?')] },
          { t: 'Derrière la porte, il y a une étiquette : « Abalain, Katell. Concarneau. Crèche à deux cents mètres. »', ok: true, requires: ['passerelle_noms'], sets: ['fauteuils_creche'], reply: [L('katell', '… Vous le saviez ? Depuis quand ?', true), L('hermance', 'Depuis que tu as arrêté le café. J’ai demandé une crèche. J’ai dit que c’était pour une amie. [Elle remet ses lunettes.] Je n’avais pas tellement menti.')] }
        ] }
    ] },
  { id: 'octobre', act: 3, a: 'oumou', b: 'blaise', title: 'Oumou Cissé face à Blaise Deswarte : une grippe',
    intro: 'À l’infirmerie. Blaise Deswarte s’assied sur le lit, par habitude, comme quelqu’un qui vient pour lui. Oumou Cissé reste debout. Elle a posé une fiche entre eux, et elle ne la regarde pas.',
    outro: 'Oumou Cissé lui prend le poignet, et elle compte. « Cent dix. Tu devrais t’allonger. » Puis elle s’aperçoit de ce qu’elle fait. Elle ne lâche pas tout de suite.',
    tooEarly: TOT,
    rounds: [
      { a: 'Dis-leur ce que c’était, la grippe d’octobre.', b: 'Une grippe. C’est toi qui l’as écrit. [Il touche sa visière.]',
        opts: [
          { t: 'C’est exact : 37,1. C’est dans le registre.', reply: [L('oumou', 'Et trois mètres de bande. Pour le nez.')] },
          { t: 'C’était un quart de tour, plaque 15. C’est vous qui l’aviez reposée (C03).', ok: true, requires: ['oumou_fiche'], sets: ['octobre_plaque'], reply: [L('blaise', '… C’était pour rendre service.', true), L('oumou', 'Je le sais. Tu me l’as dit dix fois, cette nuit-là. Je te croyais. Tu ne m’as jamais demandé de te croire. Tu m’as demandé d’écrire autre chose.')] },
          { t: 'Tout le monde peut se tromper.', reply: [L('blaise', 'Voilà. Merci.'), L('oumou', 'On peut se tromper une fois. Après, cela s’appelle autrement.')] }
        ] },
      { a: 'Et son genou, qui l’a payé ? Dis-le. Ce n’est pas une honte.', b: 'Il avait une bonne assurance. [La visière.]',
        opts: [
          { t: 'Une image, une genouillère, dix séances, et trois cents euros par mois : tout part de votre compte (C04).', ok: true, requires: ['banque_ok'], sets: ['octobre_argent'], reply: [L('blaise', 'C’était à moi de payer.', true), L('oumou', 'Il me l’a raconté, mercredi. Il m’a dit : « Je lui rends ses sous. On ne loue pas un ami. » Il riait. Il croyait que tu serais soulagé.')] },
          { t: 'Nous appellerons l’assurance.', reply: [L('blaise', 'Ils ouvrent à neuf heures.')] },
          { t: 'C’était très généreux de votre part.', reply: [L('blaise', 'Ce n’est pas généreux. C’est le prix d’un genou.')] }
        ] },
      { a: 'Mardi, il est passé me voir. Il m’a dit qu’il t’avait prévenu.', b: 'Il ne m’a rien dit. [Sa main monte. Il la regarde monter.] Rien du tout.',
        opts: [
          { t: 'Il aura oublié.', reply: [L('oumou', 'Abel n’oubliait même pas la fête du four.')] },
          { t: 'Prévenu de quoi ?', reply: [L('blaise', 'De rien. Du beau temps. Je ne sais pas.')] },
          { t: '« Un quart de tour. Toi et moi. » C’est écrit de sa main, sur une petite clé (C03, C05).', ok: true, requires: ['blaise_discours'], sets: ['octobre_cle'], reply: [L('blaise', '… Il me l’avait montrée. Il la tenait comme on tient un ticket de manège.', true), L('oumou', 'Il te tendait la main, Blaise. Qu’est-ce que tu as vu, toi ?'), L('blaise', 'Soixante-deux maisons.')] }
        ] }
    ] }
];

// ---------- Interrogatoire filmé : celui qui craque en direct ----------
export const crack = [
  { id: 'blaise', act: 3, suspect: 'blaise', title: 'Interrogatoire filmé : Blaise Deswarte', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le réfectoire, 7 h du matin. Une table pour trente et un, une caméra, et au-dessus de lui, le compteur. Blaise Deswarte a fait du café pour tout le monde. Il vous en a même versé une tasse, devant l’écran. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit. **Et regardez sa main, quand elle monte vers sa casquette.**',
    sets: ['blaise_aveu', 'blaise_troisieme', 'blaise_fermeture'],
    deck: [['C01', 'Écoute n° 3 : sa sœur'], ['B12', 'Le siège de la grue'], ['C03', 'La fiche du 14 octobre'], ['A08', 'Le gâteau de Dagny Haugen'], ['C10', 'La porte du pont nord'], ['C05', 'Le discours de minuit'], ['adn_blaise', 'Résultat du test ADN'], ['B11', 'Neuf minutes d’images'], ['A06', 'Ce qu’ils ont entendu'], ['C04', 'Le compte de Blaise Deswarte'],
      ['B13', 'La réunion confidentielle'], ['C02', 'Le harnais n° 3'], ['B05', 'Quarante attaches']],
    early: [L('blaise', 'Laissez-moi finir. C’est ce que je dis toujours aux patrons, et ils me laissent finir.')],
    late: [L('sys', 'Trop tard : sa main est redescendue, et il a resservi du café. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'J’ai assisté à des dizaines d’entretiens, vous savez. Mais d’habitude, je suis assis de l’autre côté, avec celui qui a peur.', lie: 'La coursive ? Je n’y ai pas mis un pied depuis cinq ans. Demandez-leur, à tous. Je ne peux même pas regarder par un hublot.', proof: ['C03', 'C02', 'adn_blaise'],
        bad: [L('blaise', 'Cela ne parle pas de la coursive. Prenez votre temps. Buvez quelque chose.')] },
      { pre: 4, window: 9, pre_t: 'À cette heure-là, je suis couché. C’est l’heure que je préfère. On entend le vent, et puis on l’entend, lui.', lie: 'Do, mi, sol. Les trois, bien nettes. Comme tous les soirs. J’ai regardé l’heure, et je me suis endormi.', proof: ['A08', 'A06'],
        bad: [L('blaise', 'Je ne vois pas la musique, là-dedans.')] },
      { pre: 4, window: 9, pre_t: 'Abel et moi, on voulait la même chose. Cinq ans de plus. On en parlait le soir, on faisait des plans.', lie: 'Les deux mille jours, il y tenait autant que moi. Jeudi, à minuit, il aurait tourné le chiffre lui-même, et il aurait ri.', proof: ['C05', 'C03'],
        bad: [L('blaise', 'Vous ne l’avez pas connu. Moi, si.')] }
    ],
    confession: [
      L('blaise', '… [Il enlève sa casquette, et il la pose sur la table.] Je vous ai dit trois. Je ne pouvais pas dire deux. Si je disais deux, il était mort. Mardi, il m’a montré la petite clé. Il était content. Il m’a dit : « Toi et moi, Blaise, devant tout le monde, et après, on dormira. » Lui, il voyait deux amis devant un compteur. Moi, je voyais soixante-deux personnes, avec chacune un carton dans les bras.'),
      L('blaise', 'La coursive, je la connais par cœur. Pas avec les yeux : avec les mains. J’ai éteint, parce que si je vois la mer, je tombe. J’ai mis le harnais. J’ai compté les plaques, à quatre pattes, une par une. Dix-sept. Quatre écrous. Un quart de tour. Et puis je suis remonté dans l’atelier, j’ai rallumé, et j’ai attendu. J’avais trente-sept minutes pour redescendre. J’y ai pensé trente-sept fois.'),
      L('blaise', 'Le do. Le mi. Et puis rien. Vous ne savez pas ce que c’est, ce rien. Cela fait cinq ans que je m’endors sur la troisième. Alors, j’ai tapé du pied. Une fois, sur le plancher. Je ne sais pas pourquoi. Il fallait bien que quelqu’un la joue. … Vous voyez, je n’ai pas tellement menti. J’en ai entendu trois. La dernière, c’était moi.'),
      L('sys', 'Le gendarme Prigent pose une lettre devant lui. Elle est datée du 30 novembre (C07). Il la lit avec le doigt, une ligne après l’autre. Il revient au début. Il la relit.'),
      L('blaise', '« Elle ne dépend pas du compteur. » … Alors, c’était déjà fini ? Jeudi, c’était déjà fini ? [Il lève la tête vers le chiffre. Il ne touche plus sa visière. Il n’y a plus de visière.] … Je peux vous poser une question ? Ce soir, à 22 h 47, qu’est-ce que je fais ?')
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Isidore Plouvier, avocat de la défense', bonus: 3,
  intro: 'Le tribunal de Dunkerque, un matin de mars. Il pleut de côté, et la salle est au troisième étage. Me Isidore Plouvier est l’avocat des gens de mer. Il a le mal de mer, même à terre. Il a quatre objections dans son sac, et une pastille à la menthe pour chacune. Répondez avec les bonnes preuves.',
  outro: 'La présidente referme le dossier. « Les preuves concordent. » Me Isidore Plouvier range sa dernière pastille sans la prendre. Dans l’entrée du tribunal, il y a une grille de métal, pour s’essuyer les pieds. Il pose un pied dessus. Il écoute. Il pose l’autre. « Un fa », dit-il à personne. Et il passe.',
  rounds: [
    { objection: '« Mon client a le vertige ! Toute la plateforme l’a juré ! Mettez-le sur cette coursive, et il s’évanouit ! »',
      opts: [
        { t: 'Il n’avait qu’à ne pas regarder en bas.', reply: [L('avocat', 'En mer, « en bas », c’est partout. J’ai vérifié hier, en barque. Je n’en dirai pas plus.')] },
        { t: 'Avec la lumière, oui. C’est pour cela qu’il l’a éteinte deux fois (B09), qu’il s’est attaché (C02), et qu’il a pris une perche (C08).', ok: true, reply: [L('avocat', '[Il ferme les yeux. Il fait deux pas. Il les rouvre.] … Tiens. Dans le noir, nous ne sommes plus au troisième étage. Je retire.')] },
        { t: 'Le vertige, cela se soigne.', reply: [L('avocat', 'Je prends des pastilles depuis 2004. Est-ce que j’ai l’air guéri ?')] }
      ] },
    { objection: '« Il était dans son lit ! Il a même entendu les trois notes ! Quel assassin écouterait de la musique ? »',
      opts: [
        { t: 'Il l’aura rêvé.', reply: [L('avocat', 'Voilà ! Il a rêvé ! Merci ! … Attendez. Vous êtes de quel côté ?')] },
        { t: 'Il n’y a eu que deux notes. À la troisième, un gâteau a brûlé (A08), et la plaque tombait (A09).', ok: true, reply: [L('avocat', 'Un gâteau. [Il prend une pastille.] J’ai plaidé contre des experts. J’ai plaidé contre un évêque. Je n’avais jamais plaidé contre un gâteau. Je retire.')] },
        { t: 'De son lit, on n’entend rien.', reply: [L('avocat', 'Pardon ! À bord, on entend tout ! C’est écrit au mur du réfectoire (A13) !')] }
      ] },
    { objection: '« Une plaque mal reposée, c’est un accident ! C’est arrivé en octobre ! C’est arrivé en 2028 ! C’est le métal, le coupable ! »',
      opts: [
        { t: 'En octobre, il a appris ce que fait un quart de tour (C03). En décembre, on a enlevé les quatre attaches à la clé (B08).', ok: true, reply: [L('avocat', 'La première fois, on se trompe. … Et la deuxième, on s’en souvient. [Il regarde sa feuille.] C’était mon meilleur argument. Je retire.')] },
        { t: 'Le métal, lui, n’a pas de mains.', reply: [L('avocat', 'C’est joli. Notez-le, greffier. Mais ce n’est pas une preuve.')] },
        { t: 'Une plaque, c’est lourd à tourner.', reply: [L('avocat', 'Vingt-six kilos. Je l’ai fait avec mon neveu. Nous sommes tous les deux en arrêt.')] }
      ] },
    { objection: '« Il aimait cet homme ! Il lui payait son genou ! On ne tue pas quelqu’un que l’on soigne ! »',
      opts: [
        { t: 'Un genou, ce n’est pas une excuse.', reply: [L('avocat', 'Je suis d’accord avec vous. C’est très désagréable.')] },
        { t: 'On se trompe souvent sur les gens que l’on aime.', reply: [L('avocat', 'Ma femme dit exactement la même chose. Elle est au deuxième rang. Bonjour, Odile.')] },
        { t: 'Il l’aimait (C04). Mais entre le piège et la première note, il a eu trente-sept minutes pour redescendre (B09, A09).', ok: true, reply: [L('avocat', 'Trente-sept minutes. [Il se tourne vers son client. Son client a fermé les yeux, et il compte sur ses doigts.] … Il me reste une pastille, et elle ne suffira pas. Je retire.')] }
      ] }
  ]
};

// ---------- Le carnet de ronde ----------
// Chaque lettre est remplacée par un numéro de plaque : 1 = A, 2 = B… La clé est dans la coque du casque.
const PLAQUES = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().split(/\s+/).map((w) => [...w].filter((c) => /[A-Z]/.test(c)).map((c) => c.charCodeAt(0) - 64).join('-')).filter(Boolean).join(' / ');
const PG = (id, title, clair, plain, sets) => ({ id, title, cipher: `${id === 'p1' ? '' : '… / '}${PLAQUES(clair)} / …`, plain, sets });
export const cipher = [
  { id: 'carnet', act: 2, title: 'Le carnet de ronde', item: 'carnet', key: 'casque_cle', delay: 3, cost: 5,
    intro: 'Douze pages de manomètres, bien tenues. Et au milieu, cinq pages qui n’ont pas de lettres : rien que des nombres, entre 1 et 26, comme des numéros de plaques. Il faut du temps pour les remettre en mots.',
    missing: 'Le carnet n’est pas encore sous scellé : il est quelque part sous la coursive, à un endroit où il faut une lampe torche.',
    keyHint: 'Des nombres de 1 à 26. Abel Kermarec avait peur d’oublier la règle : il l’a écrite dans son casque. Prenez-le en main, et enlevez la calotte (écran « Preuves en 3D »).',
    pages: [
      PG('p1', 'Page du 19 juin 2028', 'Il ne dort plus', '« **Il ne dort plus.** Hier, il est resté pendu quarante et une minutes. Ce soir, à la même heure, je suis allé taper du pied sur trois plaques, sous sa fenêtre. À la troisième, sa lumière s’est éteinte. Je recommencerai demain. »', ['carnet_dort']),
      PG('p2', 'Page du 14 octobre', 'De travers', '« La 15 était posée **de travers**. Ma jambe est passée au travers, jusqu’à la cuisse. Il pleurait plus que moi. On écrira : grippe. C’est la première fois que je joue faux. »', ['carnet_octobre']),
      PG('p3', 'Page du 17 octobre', 'Le petit court', '« **Le petit court** à ma place. Trois quarts pour lui, un quart pour moi. Il va trop vite, il a le badge dans les dents, il est heureux. J’avais oublié que l’on pouvait courir sans danser. »', ['carnet_petit']),
      PG('p4', 'Page du 4 décembre', 'Une attache', '« **Une attache** a cassé sous le petit. Il a ri. Pas moi. Si on avait raconté octobre, on les aurait toutes changées. Un accident qu’on cache, c’est un accident qu’on prépare. »', ['carnet_attache']),
      PG('p5', 'Page du 6 décembre', 'Avec lui', '« Je le dirai jeudi, à minuit. **Avec lui**, pas contre lui. Il aura très peur, au début. Je lui donnerai le bras, comme sur l’hélisurface. »', ['carnet_bras'])
    ] }
];

// ---------- Deux plaques : la vraie, et celle qui a pris sa place ----------
export const second = [
  { id: 'plaques', act: 2, puzzle: 'fausse', title: 'Deux plaques', heading: 'La fausse et la vraie, ligne par ligne', a: 'Celle que l’on trouve sur la coursive', b: 'Celle que Bulot a remontée du fond',
    intro: 'Deux plaques de métal, d’un mètre sur un mètre. L’une est à la place de la 17. L’autre est la 17. Pour quelqu’un qui marche, c’est exactement la même chose.',
    question: 'Comparez les deux plaques, ligne par ligne. Les cases vides se remplissent avec vos découvertes (sous la coursive, preuves en 3D). Puis répondez à l’énigme « La 17 n’est pas la 17 ».',
    rows: [
      { label: 'Où ?', a: 'Côté nord, entre la 16 et la 18. Bien droite, bien vissée.', b: 'Par vingt-huit mètres de fond, au pied de la plateforme (B08).' },
      { label: 'Quelle note ?', a: '370 Hz. Ce n’est pas un sol (B03).', b: 'Elle s’est tordue. Elle ne sonnera plus. Mais il y a un rond poli, au milieu, à l’endroit du pied (B08).' },
      { label: 'La rouille', a: 'Pas un point. Elle est grise, et presque douce.', b: 'Partout, comme sur toutes ses voisines (B04, B08).' },
      { label: 'La goutte verte', a: 'Aucune. Ses deux voisines en ont une.', b: 'Une, sur le bord, de jeudi soir (B08).', flag: 'goutte_absente', hint: 'Passez sous la coursive, à la lampe torche' },
      { label: 'Les attaches', a: 'Quatre, toutes neuves, et une à l’envers.', b: 'Aucune : on les a enlevées à la clé (B08).', flag: 'attaches_neuves', hint: 'Passez sous la coursive, à la lampe torche' },
      { label: 'Sous les bords', a: 'Deux marques à peine visibles. Elle est arrivée jeudi soir.', b: 'Deux marques anciennes, et deux toutes fraîches, sous les deux autres côtés.', flag: 'marques_quart', hint: 'Prenez la plaque 17 en main, et retournez-la (écran « Preuves en 3D »)' }
    ] }
];
