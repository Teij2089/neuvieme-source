// Grandeur nature — contenu connecté : rôles, téléphone, carte, scellés, laboratoire, preuves en 3D, écoutes, relevé bancaire,
// examen du corps, messages, journal télévisé, confrontations, interrogatoire filmé, procès, carnet, second corps, test ADN.
// Les scènes, la réalité augmentée, le plan, les reconstitutions et le film sont dans nuit.mjs.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  genevieve: { pitch: 1.1, rate: 1.02 }, lambert: { pitch: 0.9, rate: 0.95 }, zelie: { pitch: 1.35, rate: 1.08 }, fulbert: { pitch: 0.78, rate: 0.86 },
  aime: { pitch: 0.98, rate: 1 }, naima: { pitch: 1.14, rate: 1.06 }, ernest: { pitch: 0.72, rate: 0.92 },
  vauthier: { name: 'Régine Vauthier, commandante', pitch: 0.92, rate: 1.02 },
  faivre: { name: 'Adjudante Ninon Faivre', pitch: 1.2, rate: 1.04 },
  malzac: { name: 'Dr Hector Malzac, médecin légiste', pitch: 0.84, rate: 1 },
  dargent: { name: 'Perrine Dargent, laboratoire', pitch: 1.16, rate: 1.08 },
  mina: { name: 'Mina, 7 ans', pitch: 1.6, rate: 1 }, blanche: { name: 'Blanche Aubertin', pitch: 1.02, rate: 0.86 },
  josiane: { name: 'Josiane, du café', pitch: 1.05, rate: 1.04 }, yvette: { name: 'Mme Yvette, leçons de danse', pitch: 1.18, rate: 0.96 },
  corentin: { name: 'Corentin, chasse-neige', pitch: 0.88, rate: 1.04 }, renee: { name: 'Renée Chastain', pitch: 1.12, rate: 0.84 },
  avocat: { name: 'Me Sixtine Lorrain', pitch: 1.0, rate: 1.0 }, maubert: { name: 'Corinne Maubert (Jura Télé)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'donner le signal de la fouille du secrétariat (5 minutes) et diriger le plan en relief.',
      brief: 'Vous tenez le plan, la lampe torche et le thermos. Quand quelqu’un demande « On y va ? », c’est vous que l’on regarde.',
      secret: 'À midi, vous avez appelé le chauffeur du camion, M. Cuenot, pour savoir à quelle heure il arrivait. Il a hésité. **« On m’a dit de venir avec la benne à gravats. Pour une maquette, j’aurais pris des couvertures. »** Quelqu’un ne veut pas la déplacer. Il veut qu’il n’en reste rien.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'regarder avec le médecin légiste pendant l’examen, faire les prélèvements, lancer le test ADN.',
      brief: 'Vous avez déjà pesé de la neige, mesuré une ombre et daté un sandwich. Vous seul pouvez lancer l’unique test ADN.',
      secret: 'Le technicien qui a relevé l’atelier vous a écrit ce matin. Il n’était pas sûr que cela compte. **« Sur la petite église, le coq a une tache brune, grosse comme une tête d’épingle. J’ai pensé à de la rouille. Mais une maquette, cela ne rouille pas. »** Il ne l’a pas mis dans son rapport.' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur du bourg', power: ['proximite'], powerText: 'recevoir les confidences des habitants.',
      brief: 'On vous raconte tout, même au téléphone, même quand c’est vous qui vous êtes trompé de numéro. Vous connaissez déjà trois recettes de gâteau.',
      secret: 'Josiane, du café, a connu tout le bourg à l’école. Elle vous a glissé ceci, entre deux tasses : **« Aimé, quand il arrange la vérité, il remonte ses lunettes. Depuis tout petit. Il ne le sait pas. »** Au téléphone de service, on voit les gens. Regardez bien ses mains.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les images, les écoutes et les comptes.',
      brief: 'Vous avez corrigé deux dates dans le dossier, et une faute d’orthographe sur la porte du bureau. Les écoutes passent par vous.',
      secret: 'Sous la photo du soir, il y a un commentaire. Vendredi, il y en avait deux. **Le second a été effacé au bout d’une minute. Vous l’avez retrouvé : « Tiens, mon volet est ouvert. Il est cassé, et fermé depuis Noël. »** Quelqu’un n’a pas voulu que l’on parle de ce volet.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '13:00', minutes: 240, label: 'Le camion arrive à 17 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 17 h, l’heure où le camion vient détruire la maquette, avec des événements (appel de la commandante, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 17 h, un camion emporte la maquette à la déchetterie, avec tout ce qu’elle sait. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 17 h',
  end: { short: 'Le camion est arrivé', label: 'Accusation après 17 h', penalty: 15, text: 'Votre accusation est arrivée après 17 h. Mais le camion n’a rien emporté. Fulbert Josse avait arrêté l’horloge de l’église à 16 h 59. « Tant qu’elle n’a pas sonné, il n’est pas cinq heures. » Tout le monde a levé la tête, tout le monde a dit que c’était juste, et personne n’a osé regarder sa montre.' }
};

// ---------- Mémoire entre épisodes ----------
// Les enquêtes du jeu d'origine sont lues sur le téléphone, sans jamais y écrire (clés « c1 », « c2 »…).
const CLASSIC = [['La Neuvième Source', 1, 'ns'], ['La Nuit des Automates', 4, 'na'], ['Personne n’a sonné', 15, 'ps'], ['La Dame du pont huit', 16, 'dp']];
export const memory = {
  intro: 'Vous venez d’un autre dossier ? Ici, on en a entendu parler. Si vous l’avez joué sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici. Ce n’est pas obligatoire.',
  eps: CLASSIC.map(([t, n, storage]) => ({ ep: 'c' + n, storage, title: `« La Neuvième Source », épisode ${n} — ${t}` })),
  bonus: [{ if: 'epc16:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5, reco: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Carte : le bourg en petit ----------
export const map = {
  title: 'Merlevent, sous la neige', set: 'ville', props: {},
  help: 'L’adjudante Faivre est sur place, caméra à la main. Touchez un lieu : elle y va, et vous y êtes avec elle.',
  go: 'Y aller avec l’adjudante', here: 'Vous y êtes, en vidéo',
  places: [
    { id: 'place', name: 'Place de l’Église', short: 'La place', icon: '❄', sub: 'Une fontaine, un banc, un sapin en retard', pieces: ['A04', 'B07'],
      desc: 'La fontaine est gelée, le banc aussi. Au milieu, le sapin de Noël : personne n’a eu le cœur de l’enlever.',
      actions: [
        { id: 'ecouter', label: 'Écouter la place', name: 'La place, à treize heures', kind: 'meet', when: { act: 1 }, sets: ['place_ecoute'], feed: 'a écouté la place de l’Église',
          lines: [L('faivre', 'Il y a du monde devant la vitrine de l’atelier. Ils ne parlent pas. Je crois que chacun regarde sa fenêtre.'), L('narr', 'Devant la porte, par terre, quelqu’un a posé un bol de soupe. Il fume encore. L’adjudante demande à qui il est. Personne ne répond. **Tout le monde regarde Fulbert Josse.**')] },
        { id: 'pas', label: 'Compter les pas', name: 'Soixante-douze', kind: 'meet', when: { act: 2, flag: 'ecoute_lambert' }, sets: ['place_pas'], feed: 'a compté les pas de Lambert Oudinot',
          lines: [L('faivre', '… Soixante-dix, soixante et onze, soixante-douze. La fontaine ! Il a raison. Moi, j’avais les yeux ouverts, et je me suis quand même pris le banc.'), L('narr', 'Sur le mur de la mairie, à hauteur de main, la pierre est plus claire. Cela fait une ligne, d’un bout à l’autre. **Depuis l’automne, quelqu’un passe là, tous les soirs, en la touchant du bout des doigts.**')] }
      ] },
    { id: 'atelier', name: 'L’atelier de Blanche Aubertin', short: 'L’atelier', icon: '★', sub: '4, rue du Puits — à observer sous tous les angles', pieces: ['A01', 'A02', 'A05', 'A09', 'A13', 'A14', 'B02', 'B03', 'B06', 'C03', 'C05', 'C08', 'C13'],
      desc: 'Une ancienne remise des pompiers. Un poêle, un meuble à tiroirs, et une ville entière au milieu. Sur la vitre, un carton : « Sonnez fort, ou appelez le 03 53 01 50 50. »',
      actions: [
        { id: 'faivre', label: 'Chercher votre propre figurine', name: 'L’adjudante a trouvé quelqu’un', kind: 'meet', when: { act: 1 }, sets: ['atelier_faivre'], feed: 'a cherché des figurines avec l’adjudante Faivre',
          lines: [L('faivre', 'Vous, vous n’y êtes pas, vous n’êtes jamais venus. Mais attendez. Là. À côté de la fontaine. C’est… c’est moi. Avec mon gobelet.'), L('faivre', 'Je suis arrivée en novembre. Je ne suis entrée ici qu’une fois, pour demander mon chemin. Elle m’a répondu : « À gauche. » [Un temps.] Elle m’a mise quand même.')] },
        { id: 'tiroir', label: 'Ouvrir le tiroir n° 1', name: 'Le tiroir n° 1', kind: 'meet', when: { act: 3, item: 'cle1' }, sets: ['tiroir_ouvert'], feed: 'a ouvert le tiroir n° 1',
          lines: [L('narr', 'La petite clé tourne sans bruit : on a huilé la serrure. Dans le tiroir n° 1, il y a une lettre, et une rangée de mains. **Dix paires de mains, minuscules, toutes un peu ratées.** La onzième est sur la figurine.'), L('faivre', 'La lettre est dans votre dossier (C13). Lisez-la, vous. Moi, je vais prendre l’air.')] }
      ] },
    { id: 'eglise', name: 'L’église', short: 'L’église', icon: '⌚', sub: 'Fulbert Josse', pieces: ['A11', 'B05'],
      desc: 'Vingt-quatre mètres de pierre, une horloge, un coq. Dans la sacristie, un téléphone mural : 03 53 01 50 01. Il sonne rarement. Le vendredi, il est occupé.',
      actions: [
        { id: 'horloge', label: 'Monter voir l’horloge', name: 'L’horloge', kind: 'meet', when: { act: 1 }, sets: ['eglise_horloge'], feed: 'est montée voir l’horloge de l’église',
          lines: [L('fulbert', 'Attention à la dernière marche. Elle n’est pas d’accord avec les autres.'), L('narr', 'L’horloge bat. Elle a quatre minutes d’avance, exactement. Un fil descend le long du mur, passe sous une dalle, et s’en va vers l’atelier.'), L('fulbert', 'On l’a enterré une nuit, elle et moi. En 1994. Avec des cuillères à soupe. On n’a presque pas parlé.')] },
        { id: 'sacristie', label: 'Regarder la sacristie', name: 'Des pieds, à la craie', kind: 'meet', when: { act: 2 }, sets: ['eglise_craie'], feed: 'a regardé le sol de la sacristie',
          lines: [L('narr', 'Au milieu de la sacristie, il y a une chaise. Autour, sur les dalles, on a dessiné des pieds à la craie. 1, 2, 3. 1, 2, 3. L’adjudante pose les siens dedans, un par un, sans réfléchir. Elle fait un tour complet.'), L('faivre', 'Oh. **C’est une valse.**')] }
      ] },
    { id: 'mairie', name: 'La mairie', short: 'La mairie', icon: '⚖', sub: 'Geneviève Tournier et Aimé Chastain', pieces: ['A06', 'A07', 'B04', 'B13', 'C09', 'C10'],
      desc: 'Deux bureaux, un poêle, un tableau de clés. Le secrétariat est au fond. Sur la porte : « Tél. 03 53 01 50 10. Entrez sans frapper, mais essuyez vos pieds. »',
      actions: [
        { id: 'formulaire', label: 'Demander à voir le secrétariat', name: 'Un formulaire', kind: 'meet', when: { act: 1 }, sets: ['mairie_formulaire'], feed: 'a demandé à voir le secrétariat de mairie',
          lines: [L('faivre', 'Bonjour. Je voudrais voir votre bureau.'), L('aime', 'Avec plaisir. Il faut un formulaire.'), L('faivre', 'Et qui a les formulaires ?'), L('aime', 'Moi.'), L('faivre', 'Alors, je vous en demande un.'), L('aime', 'Il faut le demander par écrit. Lundi, à partir de 14 heures.'), L('narr', '**Lundi, il n’y aura plus de maquette.** Pour entrer ici, il vous faudra la signature d’un juge.')] }
      ] },
    { id: 'cafe', name: 'Chez Josiane', short: 'Le café', icon: '☕', sub: 'Ernest Perrodin, et le reste du monde', pieces: ['A12', 'C12'],
      desc: 'Un comptoir, un poêle, une ardoise : « Aujourd’hui : soupe. Demain : soupe. » On peut réserver au 03 53 01 50 21, mais personne ne l’a jamais fait.',
      actions: [
        { id: 'tisane', label: 'Prendre une tisane', name: 'La porte du 7', kind: 'meet', when: { act: 1 }, sets: ['cafe_porte'], feed: 'a pris une tisane chez Josiane',
          lines: [L('josiane', 'Verveine, tilleul, ou verveine-tilleul. Ernest prend les trois.'), L('narr', 'Contre le mur du fond, il y a une porte, toute seule, avec un 7 en laiton et une sonnette. L’autre jour, un touriste a voulu faire une farce, et il a sonné. **Ernest Perrodin s’est levé pour aller ouvrir.** Personne n’a ri.')] },
        { id: 'cartes', label: 'Parler aux joueurs de cartes', name: 'Cinq témoins', kind: 'meet', when: { act: 3 }, sets: ['cafe_cartes'], feed: 'a parlé aux joueurs de cartes',
          lines: [L('josiane', 'Il est arrivé à dix heures et demie passées. Il avait du sel plein les chaussures. Il n’a rien dit, alors on lui a donné des cartes.'), L('narr', 'À minuit, Ernest Perrodin a perdu une partie qu’il gagnait. Les cinq autres sont formels : il l’a fait exprès. **C’était l’anniversaire du facteur.**')] }
      ] },
    { id: 'pharmacie', name: 'Rue du Puits', short: 'Pharmacie', icon: '✚', sub: 'La pharmacie, en face de l’atelier', pieces: ['B09'],
      desc: 'Une croix verte, une caméra, et la plus belle vue du bourg sur la vitrine d’en face. Tél. 03 53 01 50 18.',
      actions: [
        { id: 'menthe', label: 'Demander pourquoi il y a une caméra', name: 'Les pastilles à la menthe', kind: 'meet', when: { act: 1 }, sets: ['pharmacie_menthe'], feed: 'a demandé pourquoi la pharmacie a une caméra',
          lines: [L('faivre', 'Une caméra ? Ici ? Personne ne ferme sa porte.'), L('narr', 'C’est à cause des pastilles à la menthe, répond le pharmacien. M. Josse en achète une boîte par mois, depuis toujours. **Depuis le 7 janvier, il en prend deux.** On a mis une caméra pour comprendre. On n’a pas compris.')] }
      ] },
    { id: 'n7', name: 'Rue Basse', short: 'Rue Basse', icon: '⌂', sub: 'Un grand trou blanc', pieces: ['A10', 'B14'],
      desc: 'Côté pair, des maisons. Côté impair, plus rien. La neige a tout arrondi. On dirait que quelqu’un a oublié de finir la rue.',
      actions: [
        { id: 'boite', label: 'Ouvrir la boîte aux lettres du 7', name: 'La boîte aux lettres', kind: 'meet', when: { act: 1 }, sets: ['n7_carte'], feed: 'a ouvert la boîte aux lettres du 7, rue Basse',
          lines: [L('narr', 'Du 7, il ne reste que la boîte aux lettres, plantée toute droite dans la neige. Dedans, une carte, sans timbre : « **Votre lampe de cuisine est toujours allumée. B. A.** »'), L('faivre', 'On l’emporte ? … Non. Je la remets.')] }
      ] },
    { id: 'naima', name: 'Chez Naïma Belhadj', short: 'Chez Naïma', icon: '☼', sub: 'La fenêtre de Mina', pieces: ['A08', 'B10'],
      desc: 'Au premier étage, une fenêtre avec des poissons collés dessus. En bas, sur la sonnette : « Infirmière. Si je ne réponds pas, je conduis : 06 39 98 24 36. »',
      actions: [
        { id: 'fenetre', label: 'Se mettre à la fenêtre de Mina', name: 'À hauteur de Mina', kind: 'meet', when: { act: 1 }, sets: ['naima_fenetre'], feed: 'a regardé par la fenêtre de Mina',
          lines: [L('faivre', 'Je me suis mise à genoux, pour être à sa hauteur. On voit la vitrine, les toits, la petite église. **On ne voit pas le plancher.**'), L('mina', 'C’est pour ça que je n’ai pas vu la dame. Je croyais qu’elle était partie se coucher.')] }
      ] },
    { id: 'ecole', name: 'L’école', short: 'L’école', icon: '✎', act: 2, sub: 'Zélie Mercadier', pieces: ['A03', 'B11'],
      desc: 'Vingt-deux portemanteaux, vingt-deux chaussons. Sur la porte du bureau : « En cas d’absence, 03 53 01 50 12. Le poisson ne sait pas décrocher. »',
      actions: [
        { id: 'essais', label: 'Entrer dans la salle de peinture', name: 'Trois essais', kind: 'meet', when: { act: 2 }, sets: ['ecole_essais'], feed: 'est entrée dans la salle de peinture de l’école',
          lines: [L('narr', 'Sur une étagère, trois petites femmes en blouse bleue sont alignées. « La première louche », dit un bout de papier. La deuxième est trop grande. La troisième a l’air fâchée. **On les a couchées toutes les trois sous le même mouchoir.**'), L('faivre', 'Et l’aquarium… Écoutez. C’est exactement le bruit de l’appel de 23 h 41.')] }
      ] },
    { id: 'cimetiere', name: 'Le cimetière', short: 'Cimetière', icon: '✿', act: 2, sub: 'La plus belle vue du bourg', pieces: ['C11'],
      desc: 'Tout en haut. Les tombes ont chacune leur chapeau de neige. On entend le vent, et rien d’autre.',
      actions: [
        { id: 'pliant', label: 'Suivre les traces d’un pliant', name: 'Quatre petits trous', kind: 'meet', when: { act: 2 }, sets: ['cimetiere_pliant'], feed: 'a suivi des traces au cimetière',
          lines: [L('narr', 'Devant une tombe, on a balayé un carré de neige, grand comme un pliant. Il reste un thermos, et le compte rendu du conseil municipal, plié en quatre. Au point trois, dans la marge, quelqu’un a écrit au crayon : « **Ici, tu ronfles.** »')] }
      ] },
    { id: 'ferme', name: 'Ferme des Essarts', short: 'Les Essarts', icon: '♣', act: 2, sub: 'M. et Mme Bouvet', pieces: ['B10'],
      desc: 'Au bout de quinze minutes de virages. Une lumière, une odeur de foin, une vache qui vous regarde arriver depuis très loin.',
      actions: [
        { id: 'bouvet', label: 'Parler à M. Bouvet', name: 'M. Bouvet, 91 ans', kind: 'meet', when: { act: 2 }, sets: ['ferme_bouvet'], feed: 'a parlé à M. Bouvet, à la ferme des Essarts',
          lines: [L('narr', '« L’infirmière ? Elle n’a pas bougé de cette chaise. Elle m’a tenu la main, et de l’autre, elle regardait son téléphone, toutes les cinq minutes. **Elle a une petite, vous savez. Elle m’en a parlé toute la nuit. Elle croyait que je dormais.** »'), L('faivre', 'Sa femme confirme. La vache aussi : elle a l’air sérieuse.')] }
      ] },
    { id: 'barriere', name: 'Barrière du Belvédère', short: 'Barrière', icon: '⛔', act: 2, sub: 'Fermée quand la neige est annoncée', pieces: ['B12'],
      desc: 'Un bras rouge et blanc, une borne qui clignote. Dessus, un autocollant : « Déneigement, Corentin, 06 39 98 22 05. Appelez avant la neige, pas après. »',
      actions: [
        { id: 'panneau', label: 'Lire le panneau', name: 'Le panneau', kind: 'meet', when: { act: 2 }, sets: ['barriere_feutre'], feed: 'a lu le panneau de la barrière',
          lines: [L('faivre', 'La borne ne compte que les voitures. À pied, on passe dessous, en se baissant. Je l’ai fait. J’ai perdu mon bonnet.'), L('narr', 'Sous « La montagne ne vous attend pas », quelqu’un a ajouté, au feutre : « **Moi, si. R.** »')] }
      ] },
    { id: 'belvedere', name: 'Le belvédère', short: 'Belvédère', icon: '▲', act: 2, sub: 'À 1 400 mètres du clocher', pieces: ['B08', 'C07'],
      lock: { flag: 'z:photo', text: 'La route est coupée. Il faut une bonne raison d’envoyer quelqu’un là-haut : montrez d’abord que la photo du soir est impossible (énigme « Trop belle pour être vraie »).' },
      desc: 'Un parapet, une table d’orientation, beaucoup de vent. D’ici, à l’œil nu, tout Merlevent tient derrière un ongle.',
      actions: [
        { id: 'lampe', label: 'Allumer une lampe, trois fois', name: 'Trois fois', kind: 'meet', when: { act: 3 }, cost: 10, sets: ['renee_lampe'], feed: 'a allumé une lampe au belvédère, trois fois',
          lines: [L('faivre', 'J’y suis. J’ai marché vingt minutes et je n’ai plus de souffle. Le jour baisse. J’allume ma lampe. Une fois. Deux fois. Trois fois.'), L('narr', 'Dans la vallée, au deuxième étage des Tilleuls, un rideau s’ouvre. Il se referme. Il s’ouvre. Trois fois. **Quelqu’un était à la fenêtre, et quelqu’un regardait.**')] }
      ] }
  ]
};

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
const S = (s, mat, color, o) => ({ s, mat, color, ...o });
const POILS = Array.from({ length: 54 }, (_, i) => { const x = -0.155 + (i % 18) * 0.0182, z = (Math.floor(i / 18) - 1) * 0.017; const h = Math.sin(i * 12.9) * 0.5; return S('cyl', 'card', ['#cfae6c', '#b8924e', '#dcc083'][i % 3], { r: 0.0052, r2: 0.0044, h: 0.1, at: [x * 1.06, 0.05, z * 1.2], rot: [h * 5 + z * 260, 0, -x * 60 + h * 6], seg: 6 }); });
export const items = [
  { id: 'poudre', act: 1, name: 'Un pot de fausse neige', sample: 'atelier', where: 'Sur l’étagère, à côté du tamis', desc: 'De la poudre de marbre, très fine. Il en reste dix-sept kilos, dans des sacs marqués « Hiver ».', view: [22, 20],
    parts: [S('lathe', 'glass', '#dfeaf0', { pts: [[0.001, 0], [0.042, 0], [0.045, 0.004], [0.045, 0.078], [0.038, 0.088], [0.038, 0.096]], at: [0, 0, 0], seg: 40 }), S('lathe', 'powder', '#f4f6fa', { pts: [[0.001, 0.056], [0.024, 0.052], [0.041, 0.045], [0.041, 0.003], [0.001, 0.003]], seg: 32 }), S('cyl', 'steel', '#b9bfc4', { r: 0.041, h: 0.014, at: [0, 0.102, 0], seg: 40, bevel: 0.002 })],
    decals: [{ p: [0, 0.042, 0.0456], n: [0, 0, 1], size: [0.05, 0.026], text: ['HIVER', '2033'], color: '#2b3f66', bg: '#f3ecd9' }] },
  { id: 'eglise', act: 1, name: 'La petite église', desc: 'Quarante-huit centimètres, le poids d’un gros chat. Elle s’est arrêtée à l’instant de la chute. Prenez-la en main.', model: 'objet-eglise', view: [24, 14] },
  { id: 'balai', act: 1, name: 'Un balai', desc: 'Il était appuyé contre le mur, près de la porte de la cour. Les poils sont blancs de poudre. Quelqu’un a fait le ménage, cette nuit, et ce n’était pas l’heure.', view: [20, 12],
    parts: [S('box', 'varnish', '#8a4a2c', { size: [0.36, 0.042, 0.066], at: [0, 0.12, 0], bevel: 0.012 }), S('cyl', 'wood', '#c49a62', { r: 0.013, h: 0.34, at: [0, 0.3, 0], seg: 20 }), S('cyl', 'steel', '#aab0b5', { r: 0.0165, r2: 0.0155, h: 0.05, at: [0, 0.165, 0], seg: 20 }), ...POILS,
      S('tube', 'wool', '#d9a526', { r: 0.0016, steps: 60, pts: [[0.02, 0.146, 0.034], [0.05, 0.138, 0.036], [0.034, 0.118, 0.037], [0.062, 0.1, 0.034], [0.05, 0.078, 0.036], [0.07, 0.06, 0.03]] })] },
  { id: 'cle1', act: 1, name: 'Une toute petite clé', desc: 'En laiton, trouvée dans la poche du tablier. Un fil, une étiquette, et un numéro : 1.', view: [18, 24],
    parts: [S('ring', 'brass', '#d9b25f', { r: 0.0072, t: 0.0014, at: [-0.0136, 0.003, 0], rot: [90, 0, 0] }), S('cyl', 'brass', '#d9b25f', { r: 0.0015, h: 0.026, at: [0.0065, 0.003, 0], rot: [0, 0, 90], seg: 16 }), S('box', 'brass', '#cfa650', { size: [0.0032, 0.0014, 0.006], at: [0.0165, 0.003, 0.0034] }), S('box', 'brass', '#cfa650', { size: [0.0022, 0.0014, 0.0044], at: [0.0118, 0.003, 0.0026] }),
      S('tube', 'fabric', '#b3382f', { r: 0.0004, steps: 30, pts: [[-0.02, 0.0036, 0], [-0.026, 0.004, 0.005], [-0.03, 0.002, 0.011], [-0.027, 0.0012, 0.016]] }), S('box', 'paper', '#f0e6cc', { size: [0.017, 0.0005, 0.011], at: [-0.0215, 0.0008, 0.0205], rot: [0, 14, 0], bevel: 0 })],
    decals: [{ p: [-0.0215, 0.0011, 0.0205], n: [0, 1, 0], u: [0.24, 0, -0.97], size: [0.012, 0.008], text: 'n° 1', color: '#2b3f66', font: 'Caveat, cursive', weight: 700 }] },
  { id: 'carnet', act: 2, name: 'Le carnet aux numéros', desc: 'Il était dans une boîte à chaussures, sous la table, avec des figurines endormies. Dedans, pas un seul nom. Des numéros.', view: [-20, 34],
    parts: [S('box', 'leather', '#7a3b2e', { size: [0.1, 0.002, 0.142], at: [0, 0.0145, 0], bevel: 0.0008 }), S('box', 'leather', '#7a3b2e', { size: [0.1, 0.002, 0.142], at: [0, 0.001, 0], bevel: 0.0008 }), S('box', 'paper', '#efe6cf', { size: [0.094, 0.0116, 0.136], at: [0.001, 0.0078, 0], bevel: 0 }), S('cyl', 'leather', '#6a3227', { r: 0.0078, h: 0.142, at: [-0.0495, 0.0078, 0], rot: [90, 0, 0], seg: 20 }), S('box', 'fabric', '#2f4f3c', { size: [0.004, 0.0172, 0.1445], at: [0.036, 0.0078, 0], bevel: 0.0006 }), S('cyl', 'varnish', '#c9552f', { r: 0.0032, h: 0.12, at: [0.0555, 0.0092, 0.004], rot: [90, 0, 0], seg: 6 })],
    decals: [{ p: [-0.006, 0.0157, -0.028], n: [0, 1, 0], size: [0.052, 0.026], text: ['LES GENS', 'ne pas laisser traîner'], color: '#5a2a20', bg: '#f0e4c8', font: 'Caveat, cursive', weight: 700 }] },
  { id: 'figurine0', act: 2, name: 'La petite femme cassée', desc: '3,2 centimètres, en deux morceaux. Une blouse bleue, un chignon, trois crayons. Prenez-la en main, doucement.', model: 'objet-figurine0', view: [18, 10] },
  { id: 'sangle', act: 2, name: 'Une vieille sangle d’escabeau', desc: 'Grise, usée, roulée avec soin. À côté, quatre vis, rangées de la plus petite à la plus grande.', view: [16, 30],
    parts: [S('box', 'fabric', '#8d8878', { size: [0.034, 0.0032, 0.2], at: [0.01, 0.0018, 0], rot: [0, 8, 0], bevel: 0.0008 }), S('box', 'fabric', '#979281', { size: [0.034, 0.0032, 0.16], at: [0.016, 0.0054, -0.012], rot: [2, 24, 0], bevel: 0.0008 }), S('ring', 'fabric', '#857f70', { r: 0.022, t: 0.0042, at: [0.03, 0.0115, 0.06], rot: [90, 0, 0], scale: [1, 1, 2.6] }), S('box', 'steel', '#c4c9cd', { size: [0.04, 0.0026, 0.016], at: [0.0, 0.0048, -0.09], rot: [0, 8, 0], bevel: 0.0008 }), S('cyl', 'steel', '#e4e8ea', { r: 0.0032, h: 0.0036, at: [-0.008, 0.0072, -0.091], seg: 14 }), S('cyl', 'steel', '#e4e8ea', { r: 0.0032, h: 0.0036, at: [0.009, 0.0072, -0.089], seg: 14 }),
      ...[0, 1, 2, 3].flatMap((i) => [S('cyl', 'steel', '#b4babf', { r: 0.0018, h: 0.012 + i * 0.004, at: [-0.066 + i * 0.012, 0.0022, 0.03], rot: [90, 0, 0], seg: 8 }), S('cyl', 'steel', '#d3d8db', { r: 0.0042, h: 0.002, at: [-0.066 + i * 0.012, 0.0042, 0.0375 + i * 0.002], rot: [90, 0, 0], seg: 14 })])] },
  { id: 'manteau', act: 3, name: 'Un manteau bleu', desc: 'En laine, coupe classique, boutons cousus deux fois. Il pendait au secrétariat. La manche droite est grise.', view: [-14, 32],
    parts: [S('box', 'wool', '#2f4f86', { size: [0.44, 0.05, 0.56], at: [0, 0.028, 0], bevel: 0.022 }), S('box', 'wool', '#2a477a', { size: [0.42, 0.03, 0.26], at: [0, 0.062, 0.12], bevel: 0.014 }), S('box', 'wool', '#365a96', { size: [0.2, 0.026, 0.09], at: [-0.045, 0.066, -0.23], rot: [8, 24, 0], bevel: 0.011 }), S('box', 'wool', '#365a96', { size: [0.2, 0.026, 0.09], at: [0.1, 0.066, -0.23], rot: [8, -24, 0], bevel: 0.011 }),
      S('capsule', 'wool', '#33558f', { r: 0.047, h: 0.27, at: [-0.17, 0.076, 0.03], rot: [88, -10, 0], scale: [1, 1, 0.62] }), S('capsule', 'wool', '#33558f', { r: 0.047, h: 0.16, at: [0.15, 0.084, -0.05], rot: [88, 14, 0], scale: [1, 1, 0.62] }), S('capsule', 'wool', '#b9bfca', { r: 0.0478, h: 0.14, at: [0.18, 0.084, 0.075], rot: [88, 14, 0], scale: [1, 1, 0.63] }),
      ...[-0.1, 0, 0.1, 0.2].map((z) => S('cyl', 'plastic', '#1d2c4a', { r: 0.0115, h: 0.005, at: [0.012, z > 0 ? 0.08 : 0.056, z + 0.02], seg: 24, bevel: 0.0015 }))],
    decals: [{ p: [0.2, 0.1135, 0.125], n: [0.1, 1, 0.05], size: [0.03, 0.014], path: 'M4,50 L30,40 L48,58 L70,36 L96,52 L70,60 L50,72 L30,58 Z', color: '#141c30' }] },
  { id: 'appareil', act: 3, name: 'Un appareil photo', desc: 'Il était posé sur le bureau du secrétariat, avec un objectif de 50 mm encore monté dessus. Prenez-le en main, et démontez-le.', model: 'objet-appareil', view: [28, 18] }
];
export const lab = [
  { item: 'poudre', act: 1, delay: 5, title: 'Fausse neige', sets: ['labo_poudre'], result: 'Du marbre, moulu et tamisé trois fois. **Il s’accroche à la laine, au cuir et aux cheveux, et il ne part pas avec une brosse.** Rien d’autre ne lui ressemble, à cent kilomètres à la ronde : si l’on en trouve sur quelqu’un, c’est qu’il s’est penché ici.' },
  { item: 'balai', act: 1, delay: 8, title: 'Balai', sets: ['labo_balai'], result: 'Dans les poils, de la poudre de marbre, et **deux boues différentes : deux personnes venues du dehors ont marché ici, avant le coup de balai.** Un fil de laine jaune moutarde s’est pris dans la monture. Il est tout neuf.' },
  { item: 'figurine0', act: 2, delay: 7, title: 'Petite femme cassée', sets: ['labo_figurine'], result: 'La peinture a moins de vingt-quatre heures : c’est le bleu des portes de l’école. La peluche est **la même laine jaune que sur le balai**. Il y avait aussi une miette de madeleine. Les menaces ne voyagent pas avec des madeleines.' },
  { item: 'sangle', act: 2, delay: 6, title: 'Vieille sangle', sets: ['labo_sangle'], result: 'De la toile de 1998, usée jusqu’à la trame. **On ne l’a ni coupée ni arrachée : on l’a dévissée, proprement, pour en mettre une neuve à la place.** Celui ou celle qui a fait cela voulait que l’escabeau tienne.' },
  { item: 'manteau', act: 3, delay: 8, title: 'Manteau bleu', sets: ['labo_manteau'], result: 'De la poudre de marbre **jusqu’aux coudes**, des deux côtés. Pour en avoir là, il faut se pencher au-dessus de la ville et passer les bras par-dessus les toits. Sur la manche droite, un accroc tout neuf, **de la largeur d’un bec de coq**.' },
  { item: 'appareil', act: 3, delay: 10, title: 'Appareil photo', sets: ['labo_appareil'], result: 'Deux photos avaient été effacées, l’une de 22 h 50, l’autre de 22 h 51. Nous les avons retrouvées. Elles sont floues. **En bas de la première, on voit le bord d’une table.**' }
];

// ---------- Test ADN express : une seule cartouche ----------
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — la goutte du coq', item: 'eglise', delay: 12, cost: 10, power: 'morgue',
    intro: 'Au bout du bec, sur le coq de la petite église, une goutte brune : du sang. Vendredi soir, quelqu’un s’est piqué en passant le bras au-dessus de la ville. Le laboratoire n’a **qu’une seule cartouche** : elle compare cette goutte à une seule personne, en 12 minutes. Pour la comparaison, on a les tasses que Josiane n’avait pas encore lavées.',
    missing: 'Il faut d’abord avoir la petite église sous scellé : elle est dans l’atelier (carte, puis « Examiner »).',
    candidates: [
      { id: 'aime', name: 'Aimé Chastain', sub: 'Secrétaire de mairie (43, dit être au belvédère)', match: true, sets: ['adn_aime'], result: '**Correspondance.** C’est le sang d’Aimé Chastain. Vendredi soir, sa main est passée au-dessus de cette église. Il est donc très difficile qu’elle ait été, au même moment, au belvédère.' },
      { id: 'ernest', name: 'Ernest Perrodin', sub: 'Menuisier retraité (43)', result: `${no} Le laboratoire a trouvé de la verveine, du tilleul, et de la verveine-tilleul.` },
      { id: 'zelie', name: 'Zélie Mercadier', sub: 'Apprentie (38, a une clé de la cour)', result: `${no} Zélie Mercadier se pique tous les jours, mais jamais sur le coq : elle l’a fabriqué, elle s’en méfie.` },
      { id: 'lambert', name: 'Lambert Oudinot', sub: 'Géomètre-expert (42)', result: `${no} Lambert Oudinot n’a pas un seul petit trou aux doigts. Il touche les choses très doucement, avant de les prendre.` },
      { id: 'genevieve', name: 'Geneviève Tournier', sub: 'Maire (38, a le code des clés)', result: `${no} Sur la tasse, il y avait du café, et un peu de terre du cimetière.` }
    ] }
];

// ---------- Preuves en 3D ----------
const MAIN = { font: 'Caveat, cursive', weight: 700 };
export const objects3d = [
  { id: 'eglise', act: 1, item: 'eglise', name: 'La petite église', view: [24, 14], model: 'objet-eglise',
    intro: 'Quarante-huit centimètres, du sol au coq. Blanche Aubertin y a passé deux hivers. Tournez-la, approchez-vous, et retournez-la : c’est dessous que l’on range ce que l’on ne dit pas.',
    decals: [{ p: [-0.12, -0.1026, 0], n: [0, -1, 0], u: [0, 0, 1], size: [0.21, 0.1], text: ['1/50 — 48 cm', 'Suit la grande.', 'Ne jamais corriger.'], color: '#4a3018', ...MAIN }],
    marks: [
      { id: 'horloge', p: [0.18, 0.148, 0.061], n: [0, 0, 1], zoom: 1.3, key: true, label: 'L’horloge', text: 'Des aiguilles en fil de laiton, arrêtées sur **22 h 45**. Derrière le cadran, un seul fil apporte l’heure et la lumière. Quand il a cassé, tout s’est arrêté ensemble.', sets: ['horloge_vue'] },
      { id: 'coq', p: [0.184, 0.4925, -0.003], n: [0.4, 0.3, 1], zoom: 2.2, key: true, zone: 'Tout en haut du clocher', label: 'Le coq', text: 'Il est tordu, comme si on l’avait bousculé. **Au bout du bec, une goutte brune, sèche, grosse comme une tête d’épingle.** Ce n’est pas de la rouille. Un test ADN pourrait la faire parler (acte II).', sets: ['coq_sang'] },
      { id: 'fil', p: [0.2, -0.078, -0.17], n: [0, 0.1, -1], zoom: 1.1, key: true, label: 'Le fil', text: 'Rouge, plus fin qu’un lacet. Il n’est pas coupé : **il est arraché, d’un seul coup, par quelqu’un qui tombait.** Les brins de cuivre partent dans tous les sens.', sets: ['fil_arrache'] },
      { id: 'bouton', p: [0.05, -0.108, 0.03], n: [0, -1, 0], zoom: 1.3, zone: 'Sous le socle', label: 'Un bouton', text: 'En laiton, tout poli. Vous appuyez deux fois. Rien ne s’allume. **Chaque soir, à 22 h, depuis quarante ans, une main se glissait ici, et la petite église répondait à la grande.**', sets: ['bouton_bonsoir'] },
      { id: 'gravure', p: [-0.12, -0.1026, 0], n: [0, -1, 0], zoom: 1.3, zone: 'Sous le socle', label: 'Une phrase, au pinceau', text: '« 1/50 — 48 cm. Suit la grande. **Ne jamais corriger.** » Elle savait très bien que l’horloge de Fulbert Josse avançait. Elle a préféré avoir tort avec lui.', sets: ['eglise_gravure'] }
    ] },
  { id: 'maison7', act: 2, piece: 'B06', name: 'Le 7, rue Basse', view: [18, 24], model: 'objet-maison7',
    intro: 'Elle n’existe plus nulle part ailleurs. Tournez-la, puis ouvrez-la : le haut se soulève d’un seul bloc. Tout est à l’échelle, même la vaisselle.',
    opens: { g: 'toit', label: 'Ouvrir la maison', back: 'Refermer', rot: [-100, 0, 0], look: [20, 52] },
    decals: [{ p: [0.0224, 0.039, 0.0612], n: [0, 0, 1], size: [0.004, 0.003], text: '7', color: '#ffffff' }, { p: [0.018, 0.0005, -0.043], n: [0, 1, 0], u: [0, 0, -1], size: [0.024, 0.0105], text: ['96 m²', 'mesuré deux fois'], color: '#3a2412', ...MAIN }],
    marks: [
      { id: 'plancher', p: [0.018, 0.0005, -0.043], n: [0, 1, 0.25], needs: 'open', zoom: 2, key: true, zone: 'Sous l’escalier', label: 'Sous l’escalier, sur le plancher', text: 'Gravé à la pointe, en tout petit : « **96 m²**, mesuré deux fois. » Elle a écrit la vraie surface là où personne ne balaie jamais.', sets: ['plancher_lu'] },
      { id: 'escalier', p: [-0.02, 0.025, -0.033], n: [0, 0.6, 1], needs: 'open', zoom: 1.5, label: 'L’escalier d’Ernest', text: 'Quinze marches, en frêne. À la septième, il y a une toute petite usure, à gauche. **C’est là que l’on pose le pied, quand on descend la nuit sans réveiller personne.** Elle l’avait remarquée. Elle l’a refaite.', sets: ['maison_escalier'] },
      { id: 'lampe', p: [-0.052, 0.033, 0.061], n: [0, 0, 1], zoom: 1.2, label: 'La lampe de la cuisine', text: 'Une perle de verre, au bout d’un fil. À l’intérieur, collée sous l’évier, il y a une réserve de perles, avec un mot : « **Pour Ernest. Ne pas en manquer.** »', sets: ['maison_lampe'] },
      { id: 'porte', p: [0.0085, 0.02, 0.061], n: [0, 0, 1], zoom: 1.2, label: 'L’entrée', text: 'Une plaque bleue, un 7 grand comme un grain de riz, deux gonds, et pas de porte. Le jour où Ernest Perrodin est parti avec la sienne, **elle a enlevé celle-ci aussi**.', sets: ['maison_porte'] }
    ] },
  { id: 'figurine0', act: 2, item: 'figurine0', name: 'La petite femme', view: [18, 10], model: 'objet-figurine0',
    intro: 'Trois centimètres et deux millimètres. Elle est cassée au cou. Prenez-la doucement, approchez-vous, et retournez-la.',
    decals: [{ p: [0, 0, 0], n: [0, -1, 0], u: [0, 0, 1], size: [0.0088, 0.0046], text: 'N° 0', bg: '#f6efdd', color: '#2b3f66', ...MAIN }],
    marks: [
      { id: 'socle', p: [0, 0, 0], n: [0, -1, 0], zoom: 1.2, key: true, zone: 'Sous le socle', label: 'Sous le socle', text: 'Une étiquette toute neuve, collée un peu de travers : « **N° 0** ». Pourtant, dans cette ville, on commence à compter à 1.', sets: ['figurine_zero'] },
      { id: 'laine', p: [-0.0055, 0.003, 0.005], n: [-0.4, 0.3, 1], zoom: 1.6, key: true, label: 'Une peluche', text: 'De la laine jaune moutarde, prise dans la colle encore fraîche. **Elle a voyagé dans la poche de quelqu’un.**', sets: ['peluche'] },
      { id: 'crayons', p: [0.0113, 0.0028, 0.0003], n: [-0.11, 0.25, -0.99], zoom: 1.8, label: 'Le chignon', text: 'Trois crayons, de l’épaisseur d’un cheveu : un rouge, un bleu, un gris. Dans son vrai chignon, il y en avait trois aussi (A02). **Il faut avoir regardé quelqu’un très longtemps, pour savoir la couleur de ses crayons.**', sets: ['figurine_crayons'] },
      { id: 'cassure', p: [0, 0.0238, 0], n: [0, 1, 0.4], zoom: 1.5, label: 'Le cou', text: 'La cassure est nette, et toute propre. Il n’y a pas un grain de poudre dedans. **Quand elle est tombée, quelqu’un avait déjà balayé.**', sets: ['figurine_cassure'] }
    ] },
  { id: 'escabeau', act: 2, piece: 'B14', name: 'L’escabeau de bois', view: [30, 12], model: 'objet-escabeau',
    intro: 'Un mètre soixante, en frêne. On l’a retrouvé plié dans la remise, propre comme un sou neuf. C’est justement ce qui est louche.',
    decals: [{ p: [0, 1.578, -0.007], n: [0, -1, 0.1], u: [0, 0, 1], size: [0.24, 0.06], text: 'Ne tombe pas.', color: '#4f4034', ...MAIN }, { p: [0, 0.87, 0.2257], n: [0, 0, 1], size: [0.13, 0.026], text: 'E. P. 1998', color: '#3f2814', font: 'Special Elite, monospace' }],
    marks: [
      { id: 'sangle', p: [0.195, 0.62, -0.03], n: [1, 0.1, 0], zoom: 1.3, key: true, label: 'La sangle neuve', text: 'Verte, raide, avec des rivets tout brillants. Vous tirez dessus de toutes vos forces. **Elle tient.** Elle tiendrait un piano.', sets: ['sangle_tient'] },
      { id: 'pieds', p: [0.226, 0.01, 0.36], n: [0.5, 0.6, 1], zoom: 1.4, key: true, label: 'Les pieds', text: 'Rainurés à la main, un par un, pour s’accrocher au plancher. **Ils sont râpés tous les quatre du même côté, en ligne droite.** Il n’a pas basculé tout seul. Il a été entraîné.', sets: ['pieds_rapes'] },
      { id: 'signature', p: [0, 0.87, 0.2255], n: [0, 0, 1], zoom: 1.4, label: 'Une signature', text: '« E. P. 1998. » Ernest Perrodin signe ses escabeaux comme d’autres signent des tableaux : en bas, au milieu, et sans en parler.', sets: ['escabeau_signe'] },
      { id: 'dessous', p: [0, 1.578, -0.007], n: [0, -1, 0.1], zoom: 1.4, zone: 'Sous la dernière marche', label: 'Sous la dernière marche', text: 'Au crayon, de la même main : « **Ne tombe pas.** » Il l’a écrit à un endroit où elle ne pouvait pas le voir. Trente-cinq ans plus tard, vous êtes la première personne à le lire.', sets: ['escabeau_mot'] }
    ] },
  { id: 'figurine16', act: 3, piece: 'C08', name: 'La figurine n° 16', view: [22, 14], model: 'objet-figurine16',
    intro: 'Aimé Chastain, en petit. Un manteau bleu, des lunettes, un appareil. Trois centimètres et demi de politesse. Regardez-le de près, et surtout par-dessous.',
    decals: [{ p: [0.0031, 0.0154, 0.0037], n: [0.4, 0.1, 1], size: [0.0022, 0.0011], text: 'Dis-le.', color: '#22304a', ...MAIN }],
    marks: [
      { id: 'socle', p: [0, 0.0013, 0.0082], n: [0, 0.2, 1], zoom: 1.2, key: true, label: 'Le socle', text: 'Six côtés, comme tous ceux de la mairie. Vous posez la règle : **16 millimètres**, d’un bord à l’autre.', sets: ['socle_16'] },
      { id: 'dessous', p: [0, 0, 0], n: [0, -1, 0], zoom: 1.2, key: true, zone: 'Sous le socle', label: 'Sous le socle', text: 'De la poudre de marbre, écrasée, collée partout. Les autres figurines ont de la neige sur les pieds. **Celle-ci en a dessous : on l’a posée après.**', sets: ['poudre_dessous'] },
      { id: 'longuevue', p: [0, 0.0211, 0.0062], n: [0, 0, 1], zoom: 2, label: 'Un appareil gros comme un grain de poivre', text: 'Blanche Aubertin lui a fait sa longue-vue, avec une tête d’épingle : c’est avec cet objectif-là qu’il prend ses photos du soir. **Tous les soirs, sauf vendredi.**', sets: ['figurine_longue_vue'] },
      { id: 'poche', p: [0.0031, 0.0154, 0.0037], n: [0.4, 0.1, 1], zoom: 2.6, zone: 'La poche du manteau', label: 'La poche du manteau', text: 'Un coin de papier dépasse. C’est une enveloppe, large de deux millimètres, avec deux mots dessus : « **Dis-le.** » Vendredi soir, il a tenu cette figurine dans sa main. Il ne l’a pas vue.', sets: ['lettre_poche'] }
    ] },
  { id: 'appareil', act: 3, item: 'appareil', name: 'L’appareil d’Aimé Chastain', view: [28, 18], model: 'objet-appareil',
    intro: 'Il était posé au milieu des dossiers, tout seul, comme quelqu’un qui attend son tour. Regardez ses réglages, démontez l’objectif, et retournez-le.',
    opens: { g: 'objectif', label: 'Démonter l’objectif', back: 'Remonter l’objectif', move: [0.085, -0.004, 0.02], rot: [0, 48, 0] },
    decals: [{ g: 'objectif', p: [0, 0.0346, 0.021], n: [0, 1, 0], u: [0, 0, -1], size: [0.014, 0.0064], text: '1,5 m', color: '#f2f4f5' }, { g: 'objectif', p: [0, 0.0305, 0.0558], n: [0, 0, 1], size: [0.014, 0.0042], text: '50 mm', color: '#dfe4e6' }, { p: [-0.038, -0.0431, -0.006], n: [0, -1, 0], u: [0, 0, 1], size: [0.042, 0.015], text: ['A. CHASTAIN — 06 39 98 16 43', 'au cas où je me perdrais'], color: '#3a2a08' }],
    marks: [
      { id: 'bague', p: [0.012, 0.0346, 0.0455], n: [0, 1, 0.2], zoom: 1.4, key: true, label: 'La bague des distances', text: 'Un petit trait blanc, en face d’un nombre : **1,5 mètre**. Elle est restée réglée comme pour la dernière photo. Les données avaient été effacées (B13). Pas la bague.', sets: ['bague_150'] },
      { id: 'capteur', p: [-0.0005, -0.0085, 0.0045], n: [0, 0, 1], needs: 'open', zoom: 1.6, key: true, zone: 'Au fond de l’appareil', label: 'Au fond de l’appareil', text: '**Trois grains de poussière, en triangle.** Les mêmes que dans le ciel de la photo du soir (C02). Un appareil, c’est comme un visage : on le reconnaît à ses petits défauts.', sets: ['poussiere_vue'] },
      { id: 'focale', p: [0.012, 0.0305, 0.0803], n: [0, 0, 1], zoom: 1.3, label: 'L’objectif', text: '« 50 mm. » C’est pour photographier ce que l’on a sous le nez. Sa longue-vue est dans l’armoire, avec son capuchon. Vendredi, elle n’en est pas sortie.', sets: ['focale_50'] },
      { id: 'plaque', p: [-0.038, -0.0431, -0.006], n: [0, -1, 0], zoom: 1.3, zone: 'Dessous', label: 'Une petite plaque', text: '« A. Chastain, 06 39 98 16 43, **au cas où je me perdrais.** » Il parlait sans doute de l’appareil.', sets: ['appareil_plaque'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par le juge de permanence, le samedi 22 janvier 2033, jusqu’à 17 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A12', title: 'Écoute n° 1 — le café', date: 'Samedi, 11 h 32', dur: '0 min 58', from: '06 39 98 21 68 (Ernest Perrodin)', to: '03 53 01 50 21 (Chez Josiane)', legal: LEGAL,
    ask: 'Quelle phrase contredit le rapport de la brigade (A01) ?', key: 6,
    why: '**À 22 h 20, elle montait sur l’escabeau de bois.** On l’a trouvée à côté d’un autre, en aluminium, « froid », dont elle ne se servait jamais. Quelqu’un a changé l’escabeau.', sets: ['ecoute_cafe'] },
  { id: 'ecoute2', act: 2, piece: 'B01', title: 'Écoute n° 2 — le géomètre', date: 'Samedi, 14 h 05', dur: '1 min 06', from: '06 39 98 03 42 (Lambert Oudinot)', to: '06 39 98 09 18 (Geneviève Tournier)', legal: LEGAL,
    ask: 'Quelle phrase dit pourquoi la signature du géomètre ne prouve rien ?', key: 4,
    why: '**Il a signé sans pouvoir lire.** Si les surfaces de la rue Basse sont fausses, ce n’est pas lui qui les a choisies. Il reste à savoir qui les lui lisait.', sets: ['ecoute_lambert'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — la chambre 14', date: 'Samedi, 15 h 20', dur: '1 min 12', from: '03 53 01 60 14 (résidence Les Tilleuls)', to: '06 39 98 16 43 (Aimé Chastain)', legal: LEGAL,
    ask: 'Quelle phrase détruit l’alibi d’Aimé Chastain ?', key: 4,
    why: '**Tous les soirs, du belvédère, il allume sa lampe trois fois pour elle. Vendredi, rien.** Elle l’a attendu à sa fenêtre. Ce n’est pas la neige qui l’a empêchée de le voir : il n’y était pas.', sets: ['ecoute_lampe'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'combe', act: 3, piece: 'C04', title: 'Le compte de Combe-Noire Études',
    intro: 'Quatorze lignes, trois mois et demi. Une société qui étudie les sols, avec une chambre, des fleurs et un rosier. Comparez avec les actes de la rue Basse (B04).',
    ask: 'Cochez les lignes où l’argent de la rue Basse arrive sur ce compte.',
    bad: {
      0: 'Le n° 1, Mme Cuenot. 26 600 €, soit 14 m² à 1 900 €.',
      2: 'Le n° 3, M. Thiévent. 30 400 €, soit 16 m².',
      5: 'Le n° 5, Mme Lachiche. 20 900 €, soit 11 m².',
      6: 'Le n° 9, les Grosjean. 43 700 €, soit 23 m². La plus grande maison, et le plus grand trou.',
      8: 'Le n° 11, Mlle Vuillemin. 17 100 €, soit 9 m². Il en a pris moins. Il la connaît depuis l’école.',
      11: 'Le n° 7, Ernest Perrodin. 34 200 €, soit 18 m², le jour même de la démolition.'
    },
    fine: { 1: 'La chambre de sa mère. Elle est chère, et elle est belle. C’est une vraie dépense, avec de l’argent volé.', 3: 'Des frais de banque. Neuf euros. Rien d’étrange, hélas.', 4: 'La chambre, encore.', 7: 'La chambre, encore.', 9: 'Des fleurs, tous les dimanches. Rien d’étrange, un peu de peine.', 10: 'La chambre, encore.', 12: 'Deux cents euros en espèces. Rien ne dit pour quoi.', 13: 'Un rosier, à 18,50 €. C’est la seule étude de sol de toute la page.' },
    okText: 'Six virements, six maisons, et pas une seule étude. **Personne ne s’est plaint : personne ne mesure sa maison.** Sauf une vieille dame, avec un mètre pliant.', sets: ['banque_ok'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Blanche Aubertin', docName: 'Dr Hector Malzac, médecin légiste', from: 'l’institut médico-légal, une pièce froide et bien rangée', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    intro: [L('malzac', 'Ah, vous voilà. Pardon, je chantonnais. C’est une mauvaise habitude : mes patients ne se plaignent jamais. J’ai le temps pour quatre examens. Vous choisissez, et moi, je tiens la lampe. Allons-y doucement, voulez-vous ? Elle s’était coiffée.')],
    zones: [
      { id: 'bras-g', label: 'Le bras gauche', key: true, sets: ['bras_marque'], lines: [L('malzac', 'Cinq marques. Le pouce devant, quatre doigts derrière. Quelqu’un l’a tenue. Et regardez dans quel sens. **La main venait d’en bas.** Elle était debout sur quelque chose, et on a tiré.')] },
      { id: 'main-d', label: 'La main droite', key: true, sets: ['main_fil'], lines: [L('malzac', 'Un trait rouge, en travers de la paume. Très fin. Ce n’est pas une corde. C’est un fil électrique, comme on en met dans les trains miniatures. **Quand on tombe, on se rattrape à ce que l’on trouve.** Elle a trouvé une église.')] },
      { id: 'tete', label: 'La tête', key: true, sets: ['tete_bosse'], lines: [L('malzac', 'Une belle bosse. Vous savez ce que c’est, une bosse ? C’est un corps qui travaille encore. **Elle a donc vécu, après.** Je vous dirai combien de temps dans mon rapport. J’ai déjà une idée, et je n’aime pas mon idée.')] },
      { id: 'hanche-d', label: 'La poche du tablier', key: true, item: 'cle1', lines: [L('malzac', 'Un mouchoir. Un bout de crayon. Un sucre. Et… tiens. Une clé. Toute petite, en laiton, avec une étiquette : « n° 1 ». Vous savez ce que cela ouvre, vous ? Quelque chose de très petit, et de très fermé.')] },
      { id: 'pied-g', label: 'Les chaussons', sets: ['chaussons_pointe'], lines: [L('malzac', 'Du feutre, doublé à la main. La poudre blanche est surtout à l’avant de la semelle. Elle se tenait sur la pointe des pieds. **À soixante-dix-neuf ans, pour faire neiger un peu plus loin.**')] },
      { id: 'visage', label: 'Le visage', sets: ['joue_bleue'], lines: [L('malzac', 'Une trace bleue, sur la joue. De la peinture, presque fraîche. La trace d’un doigt, tout seul. **Quelqu’un lui a touché la joue, après.** Très doucement. On ne fait pas cela pour vérifier. On le fait pour dire au revoir.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
const SYS = (t) => [L('sys', t)];
export const contacts = [
  { id: 'commandante', num: '03 53 01 20 33', name: 'Régine Vauthier, commandante',
    scripts: [
      { when: { act: 3 }, lines: [L('vauthier', 'Vauthier. J’ai eu le juge. Il m’a demandé si j’étais sûre de moi. Je lui ai dit : « On me parle d’un clocher de quarante-huit centimètres. » Il s’est tu très longtemps. Et puis il a signé.')] },
      { when: { act: 2 }, lines: [L('vauthier', 'Vauthier. 22 h 41. Je l’ai noté sur ma main, comme à l’école. Continuez à tourner autour, c’est très bien. Je vous rappelle.')] },
      { lines: [L('vauthier', 'Vauthier. J’ai devant moi un rapport qui dit « chute », et un dessin qui dit « géant ». Le dessin est mieux fait.')] }
    ] },
  { id: 'faivre', num: '06 39 98 20 17', name: 'Adjudante Ninon Faivre',
    scripts: [
      { when: { act: 3 }, lines: [L('faivre', 'Faivre. Je suis dans la rue. Ils sont vingt, trente, devant la porte. Ils ne crient pas. Il y en a un qui déblaie la neige, pour que les autres aient de la place.')] },
      { lines: [L('faivre', 'Faivre, attendez, je tiens une lampe, un carnet et un gobelet… Voilà. Si vous voulez que j’aille quelque part, touchez l’endroit sur la carte : j’y vais, avec la caméra. Et ne vous moquez pas : c’est ma première enquête.')] }
    ] },
  { id: 'malzac', num: '03 53 01 20 41', name: 'Dr Hector Malzac, médecin légiste',
    scripts: [
      { when: { act: 2 }, lines: [L('malzac', 'Malzac. Mon rapport est dans votre enveloppe (B02). Pour une fois, je n’ai pas chanté en le dictant.')] },
      { lines: [L('malzac', 'Malzac. J’ai les mains prises, et elles sont froides. Quand je vous appelle en vidéo, décrochez : c’est vous qui choisissez ce que l’on regarde.')] }
    ] },
  { id: 'labo', num: '03 53 01 20 52', name: 'Perrine Dargent, laboratoire',
    scripts: [{ lines: [L('dargent', 'Laboratoire. Trois règles. Un : ce que vous trouvez, vous le mettez sous scellé, écran « Scellés et labo », et je m’en occupe. Deux : ce qui se prend en main, vous le tournez dans tous les sens, surtout dessous ; les gens n’essuient jamais dessous. Trois : pour l’ADN, j’ai une cartouche. Une. J’ai demandé la deuxième en 2031.')] }] },
  { id: 'atelier', num: '03 53 01 50 50', name: 'L’atelier, répondeur',
    scripts: [{ sets: ['repondeur_horloge'], lines: [L('blanche', 'Vous êtes bien à l’atelier. Je ne peux pas répondre, j’ai les deux mains dans la neige. Entrez, c’est ouvert. Et si vous êtes perdu, entrez aussi : je vous montrerai où vous êtes.'), L('sys', 'Bip. Trois messages, cette nuit. Sur les trois, personne ne parle. On entend seulement une grande horloge, tout près du téléphone.')] }] },
  { id: 'mairie', num: '03 53 01 50 10', name: 'La mairie',
    scripts: [
      { when: { act: 3 }, lines: SYS('« Le secrétariat est fermé. Pour une lettre difficile à écrire, merci de rappeler lundi. » Le message a été enregistré ce matin. On entend quelqu’un respirer, à la fin, comme s’il cherchait une formule de politesse.') },
      { lines: [L('aime', 'Mairie de Merlevent, bonjour. C’est pour une lettre ? Dites-moi seulement à qui vous voulez écrire. Le reste, on le trouvera ensemble. … Ah. C’est vous.')] }
    ] },
  { id: 'ecole', num: '03 53 01 50 12', name: 'L’école', scripts: [{ sets: ['ecole_aquarium'], lines: SYS('Ça sonne dans une école vide. Le répondeur se déclenche. « Vous êtes bien à l’école de… » Le reste est couvert par un petit bruit d’eau : on a posé l’appareil contre l’aquarium.') }] },
  { id: 'sacristie', num: '03 53 01 50 01', name: 'Fulbert Josse, sacristie', scripts: [{ lines: [L('fulbert', 'Allô ? Un, deux… Pardon. Allô. Ici l’église. Elle va bien, merci. Et vous ?')] }] },
  { id: 'fulbert', num: '06 39 98 27 05', name: 'Fulbert Josse, téléphone portatif', scripts: [{ lines: SYS('Ça sonne longtemps. On décroche. On entend une poche, des clés, une boîte de pastilles, puis une voix, très loin : « Allô ? … Allô ? … Il ne marche pas. » On raccroche.') }] },
  { id: 'josiane', num: '03 53 01 50 21', name: 'Chez Josiane',
    scripts: [
      { when: { act: 3 }, lines: [L('josiane', 'Chez Josiane ! Il n’y a plus personne. Ils sont tous devant l’atelier. Ils ont pris mes chaises.')] },
      { lines: [L('josiane', 'Chez Josiane ! Pour vendredi soir, je vous le dis tout de suite : la petite Zélie n’était pas chez moi. Elle vous a dit le contraire ? Alors, demandez-lui pourquoi, mais demandez-le gentiment.')], sets: ['josiane_zelie'] }
    ] },
  { id: 'pharmacie', num: '03 53 01 50 18', name: 'La pharmacie', scripts: [{ lines: SYS('« Pharmacie du Puits. Nous sommes fermés jusqu’à lundi. Pour les urgences, appelez Mme Belhadj. Pour les pastilles à la menthe, M. Josse, la clé est sous le pot. »') }] },
  { id: 'yvette', act: 2, num: '03 53 01 66 34', name: 'Mme Yvette, leçons de danse',
    scripts: [{ sets: ['yvette_dit'], lines: [L('yvette', 'Un, deux, trois, un, deux, trois, ne quittez pas ! … Voilà. M. Josse ? De dix heures et demie à onze heures moins huit, tous les vendredis, depuis trois semaines. Il danse avec une chaise. Au début, il s’excusait auprès d’elle. **Vendredi, pour la première fois, il a ri.** C’est qu’on tournait.')] }] },
  { id: 'tilleuls', act: 3, num: '03 53 01 60 90', name: 'Résidence Les Tilleuls', scripts: [{ lines: SYS('« Résidence Les Tilleuls. La veilleuse de nuit dort, et c’est bien normal. Son cahier est dans votre dossier (C07). Pour parler à un résident, composez son numéro de chambre. Laissez sonner : ils arrivent. »') }] },
  { id: 'renee', act: 3, num: '03 53 01 60 14', name: 'Renée Chastain, chambre 14',
    scripts: [
      { when: { flag: 'renee_lampe' }, lines: [L('renee', 'Allô ? C’est pour la lampe ? Je l’ai vue ! Trois fois ! … Ce n’était pas mon fils, je le sais bien. Lui, il laisse un petit silence entre chaque. Mais c’était très gentil. Il y a des gens qui se donnent du mal.')] },
      { lines: [L('renee', 'Allô ? Aimé ? … Ah. Excusez-moi. J’ai une belle vue, vous savez. Le soir, je regarde la montagne, et il y a toujours une petite lumière, à la même heure. Sauf hier. Vous avez des enfants ? Il ne faut pas leur dire qu’on attend.')], sets: ['renee_dit'] }
    ] },
  { id: 'corentin', act: 2, num: '06 39 98 22 05', name: 'Corentin, chasse-neige',
    scripts: [{ lines: [L('corentin', 'Corentin, engin n° 2 ! Parlez fort, j’ai la lame baissée. … Vendredi ? J’ai tout noté dans mon carnet, je vous l’apporte dès que je passe. Je note tout. On me dit que c’est inutile. J’ai vu de drôles de choses, vous savez, à trente à l’heure.')], sets: ['corentin_dit'] }] },
  { id: 'cuenot', num: '06 39 98 28 14', name: 'M. Cuenot, chauffeur', scripts: [{ lines: SYS('« Vous êtes sur le répondeur de Cuenot, transports et gravats. Je conduis. Si c’est pour une maison, je suis désolé d’avance. »') }] },
  { id: 'zelie', num: '06 39 98 31 22', name: 'Zélie Mercadier', scripts: [{ when: { flag: 'zelie_sangle' }, lines: [L('zelie', 'Elle a tenu. Je le dis à tout le monde. Je l’ai dit au facteur, il ne sait même pas de quoi je parle.')] }, { lines: [L('zelie', 'C’est Zélie. Je ne peux pas parler. Je veux dire : je peux. Mais je dis n’importe quoi. Vous voyez ?')] }] },
  { id: 'naima', num: '06 39 98 24 36', name: 'Naïma Belhadj', scripts: [{ lines: [L('naima', 'Oui, où avez-vous mal ? … Ah, non, c’est vous. Je suis sur la route. Buvez quelque chose de chaud, je vous rappelle.')] }] },
  { id: 'ernest', num: '06 39 98 21 68', name: 'Ernest Perrodin', scripts: [{ lines: [L('ernest', 'Perrodin. … Je vous écoute. Je n’ai pas dit que j’allais répondre.')] }] },
  { id: 'lambert', num: '06 39 98 03 42', name: 'Lambert Oudinot', scripts: [{ lines: [L('lambert', 'Oudinot. Attendez, je pose ma tasse. … Voilà. Non, elle est tombée. Allez-y quand même.')] }] },
  { id: 'genevieve', num: '06 39 98 09 18', name: 'Geneviève Tournier', scripts: [{ lines: [L('genevieve', 'La maire. Si c’est pour un trou dans la route, il est noté. Si c’est pour Blanche… Demandez-moi ce que vous voulez.')] }] },
  { id: 'aime', num: '06 39 98 16 43', name: 'Aimé Chastain', scripts: [{ lines: SYS('« Aimé Chastain. Je suis sans doute au belvédère. Laissez-moi un message, je vous répondrai par écrit. Et regardez la photo, ce soir : vous y êtes sûrement. »') }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const VA = { from: 'vauthier', fromName: 'Régine Vauthier, commandante', num: '03 53 01 20 33' };
const FA = { from: 'faivre', fromName: 'Adjudante Ninon Faivre', num: '06 39 98 20 17' };
const DA = { from: 'dargent', fromName: 'Perrine Dargent, laboratoire', num: '03 53 01 20 52' };
const APPEL = L('vauthier', 'Je résume. Une dame de soixante-dix-neuf ans, un escabeau, une chute. Tout le monde est d’accord. Et puis il y a une petite fille, en face, qui dit qu’un géant s’est penché sur la ville. En trente ans de métier, je n’ai jamais vu de géant. Mais j’ai souvent vu des gens trop vite d’accord.');
export const msgs = [
  { id: 'vauthier_call', act: 1, trig: { after: 3 }, kind: 'call', ...VA,
    variants: [
      { if: 'epc16:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous. Un navire, une vieille dame, un escalier dont il fallait compter les marches. On m’a dit : « Ils recomptent toujours. » Alors, recomptez-moi ce village.'), APPEL] },
      { if: 'epc15:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous. Une histoire de sonnette, je crois. On m’a dit : « Ils écoutent aussi quand il n’y a pas de bruit. » Ici, il y a beaucoup de neige. Cela vous ira très bien.'), APPEL] },
      { if: 'epc1:solved', lines: [L('vauthier', 'Commandante Vauthier. On m’a parlé de vous, et d’une source. Ici, l’eau est gelée, mais le reste ressemble : des gens charmants, et quelqu’un qui ment.'), APPEL] },
      { lines: [L('vauthier', 'Commandante Vauthier. Nous ne nous connaissons pas encore. Vous avez quatre heures, un atelier relevé au millimètre, et le droit d’écouter les téléphones. Le juge a signé en bâillant.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...VA,
    text: 'Première écoute : à 11 h 32, Ernest Perrodin a appelé le café. Écran « Écoutes téléphoniques », ou pièce A12. Écoutez, puis relevez la phrase qui compte. Une seule.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'malzac', fromName: 'Dr Hector Malzac (appel vidéo)', num: '03 53 01 20 41',
    text: 'Le docteur Malzac vous appelle en vidéo : il examine Blanche Aubertin, et il voudrait que l’on regarde avec lui. Vous choisissez quatre examens.' },
  { id: 'atelier_sms', act: 1, trig: { after: 10 }, kind: 'sms', ...FA,
    text: 'L’atelier est à vous, en 3D (écran « Carte », L’atelier, puis « Examiner »). On peut tourner autour, se pencher, s’approcher de tout. Moi, sur place, je marche sur la pointe des pieds. Je ne sais pas pourquoi : je ne risque plus de réveiller personne.' },
  { id: 'mina_voice', act: 1, trig: { after: 13 }, kind: 'voice', from: 'mina', fromName: 'Mina, 7 ans (message vocal)', num: '06 39 98 24 36',
    lines: [L('mina', 'Allô, c’est Mina. J’ai pris le téléphone de maman. Je voulais savoir. Le géant, est-ce qu’on va le gronder ? Parce qu’après, il est resté très longtemps à côté de la ville, sans bouger. On aurait dit qu’il avait perdu quelque chose. … Voilà. Au revoir. C’était Mina.')] },
  { id: 'eglise_sms', act: 1, trig: { item: 'eglise' }, kind: 'sms', ...DA,
    text: 'La petite église est dans vos scellés. Prenez-la en main : écran « Preuves en 3D ». Tournez-la avec le doigt, approchez-vous du coq, et regardez dessous. Les gens n’essuient jamais dessous.' },
  { id: 'table_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...FA,
    text: 'J’ai eu une idée idiote : j’ai regardé SOUS la table. Vous devriez aussi (écran « Carte », L’atelier, « Examiner »). Prenez la lampe torche. Il y a une deuxième ville, là-dessous. À l’envers, et toute en fils.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...VA,
    text: 'La commandante vous appelle. Elle veut savoir où vous en êtes, et elle a déjà son manteau sur le dos. Décrochez.' },
  { id: 'adn_sms', act: 2, trig: { after: 6 }, kind: 'sms', ...DA,
    text: 'Sur le coq de la petite église, il y a une goutte brune. J’ai regardé : c’est du sang, et il date de vendredi. Écran « Test ADN ». J’ai une seule cartouche, et une seule tasse par personne. Réfléchissez, choisissez un nom, et comptez douze minutes.' },
  { id: 'blanche_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'blanche', fromName: 'Blanche Aubertin (message laissé à la brigade, vendredi, 18 h 20)', num: '03 53 01 50 50',
    lines: [L('blanche', 'Bonsoir, c’est l’atelier, rue du Puits. Voilà. Dimanche, à onze heures, j’ai douze chaises, un gâteau, et quelque chose à rendre à des gens. J’ai peur qu’ils ne me croient pas tout de suite. Est-ce que vous auriez un gendarme à me prêter ? Un gentil. Il n’aurait rien à faire. Il serait debout, à côté de moi, et on me croirait. … Il y aura une part pour lui. Bonsoir.')] },
  { id: 'angle_sms', act: 2, trig: { flag: 'z:photo' }, kind: 'sms', ...DA,
    text: 'Cette photo m’agace. Si ce n’est pas Merlevent, alors qu’est-ce que c’est ? Refaites-la. Écran « Carte », Le belvédère, « Examiner » : tournez autour de la ville, jusqu’à retrouver exactement la même image. Quand tout se superposera, vous saurez où était l’appareil.' },
  { id: 'fulbert_sms', act: 2, trig: { after: 12 }, kind: 'sms', from: 'fulbert', fromName: 'Fulbert Josse', num: '06 39 98 27 05',
    text: 'ICI FULBERT JOSSE DE L’EGLISE. JOSIANE M’A PRETE UN TELEPHONE QUI SE MET DANS LA POCHE. COMMENT FAIT ON LES PETITES LETTRES' },
  { id: 'zelie_sms', act: 2, trig: { flag: 'zelie_sangle' }, kind: 'sms', from: 'zelie', fromName: 'Zélie Mercadier', num: '06 39 98 31 22',
    text: 'C’est Zélie. Elle a tenu. Elle a tenu. Elle a tenu. Pardon. Je voulais l’écrire à quelqu’un.' },
  { id: 'mandat_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...VA,
    text: 'Le juge a signé. Vous pouvez fouiller le secrétariat de mairie, pendant qu’Aimé Chastain cherche un tampon au grenier. Cinq minutes, pas une de plus. C’est le Chef d’équipe qui donne le signal (écran « Carte », La mairie, « Examiner »). Remettez tout droit : il le verrait.' },
  { id: 'tap3_sms', act: 3, trig: { after: 2 }, kind: 'sms', ...VA,
    text: 'Deux choses. À 15 h 20, Mme Chastain a appelé son fils : troisième écoute (C01). Elle a 90 ans, alors écoutez-la bien. Et la banque a répondu : quatorze lignes (C04, écran « Relevé bancaire »). Il y en a six qui ne vont pas.' },
  { id: 'ar_sms', act: 3, trig: { after: 3 }, kind: 'sms', ...FA,
    text: 'Vendredi, à 22 h 35, Mina a mis son film en pause, « pour les dents ». En passant devant la fenêtre, elle a pris une photo de la vitrine. Le laboratoire en a tiré l’atelier entier, tel qu’il était à cette minute-là. Écran « Réalité augmentée ». Regardez surtout ce qui n’y est plus.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'aime', from: 'aime', fromName: 'Brigade de Merlevent (vidéo)', num: '03 53 01 20 30',
    text: 'Aimé Chastain accepte de répéter sa version devant une caméra. Il est arrivé en avance. Écoutez-le, et interrompez-le avec la bonne preuve, au bon moment.' },
  { id: 'cuenot_sms', act: 3, trig: { after: 7 }, kind: 'sms', from: 'cuenot', fromName: 'M. Cuenot, chauffeur', num: '06 39 98 28 14',
    text: 'Bonjour. Ici le chauffeur du camion. J’ai mis les chaînes, je roule au pas. La route est belle. Je voulais vous dire : si quelqu’un devait m’arrêter en chemin, je ne le prendrais pas mal.' },
  { id: 'cle_sms', act: 3, trig: { after: 9 }, when: { item: 'cle1', notFlag: 'tiroir_ouvert' }, kind: 'sms', ...FA,
    text: 'La petite clé du tablier, « n° 1 ». Je l’ai essayée partout, même sur ma voiture. Il n’y a qu’un tiroir fermé, dans le meuble aux figurines. Je vous attends pour l’ouvrir (écran « Carte », L’atelier). Je n’ai pas envie de le faire toute seule.' },
  { id: 'renee_voice', act: 3, trig: { flag: 'renee_lampe' }, kind: 'voice', from: 'renee', fromName: 'Renée Chastain (message vocal)', num: '03 53 01 60 14',
    lines: [L('renee', 'Allô, la gendarmerie ? C’est Mme Chastain, chambre 14. On m’a dit d’appeler si je voyais quelque chose. Eh bien, j’ai vu quelque chose. Quelqu’un a fait la lampe. … Dites-lui merci. Et dites à mon fils que j’ai mangé. Il s’inquiète toujours pour cela.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '15 h. Mi-temps. Devant l’atelier, les gens ont apporté des chaises. J’ai compté : douze. On me dit que Blanche Aubertin les avait déjà comptées.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '16 h 50. J’entends le camion dans les virages. Il me faut votre accusation complète. Le chauffeur s’est arrêté deux fois pour demander son chemin. Il n’y a qu’une route.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '17 h. Le camion est devant l’atelier. Portez quand même votre accusation (pénalité de 15 points). Vite. Fulbert Josse me fait de grands signes, du haut de son clocher.' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'JURA TÉLÉ', anchor: 'Corinne Maubert', title: 'Édition de 14 h : « Morte de sa passion »', img: 'tv-1', alt: 'La vitrine de l’atelier, de nuit, avec la ville miniature éclairée.',
    ticker: ['Neige : la route de Merlevent reste coupée', 'Le sapin de la place enlevé « dès que possible »', 'Perdu : un bonnet de gendarme, près du belvédère'],
    lines: [
      L('maubert', 'Bonjour. À Merlevent, une dame de soixante-dix-neuf ans est morte hier soir, en tombant d’un escabeau en aluminium. Elle neigeait sur une maquette. C’est ce que l’on appelle une passion.'),
      L('maubert', 'La porte de la rue était fermée de l’intérieur : personne n’est entré. Une fillette parle d’une église qui s’éteint. À cet âge-là, on rêve beaucoup.'),
      L('maubert', 'À 22 h 52, le bourg dormait, comme le montre cette très jolie photo de M. Chastain. La maquette sera démontée à 17 h.')
    ],
    claims: [
      { t: 'Elle est tombée d’un escabeau en aluminium.', false: true, why: 'Faux : à 22 h 20, elle montait sur celui en bois (A12). L’autre n’a pas un grain de poudre blanche.' },
      { t: 'La porte de la rue était fermée de l’intérieur.', false: false, why: 'Vrai : au verrou (A01). Mais l’atelier a deux portes (A04).' },
      { t: 'Personne n’est entré dans l’atelier.', false: true, why: 'Faux : deux personnes sont passées par la cour (A09).' },
      { t: 'La fillette a rêvé.', false: true, why: 'Faux : la petite église s’est éteinte à 22 h 41 (A14, A11), et Mina l’a vue (A08).' },
      { t: 'Blanche Aubertin avait 79 ans.', false: false, why: 'Vrai : c’est dans le certificat (A02).' },
      { t: 'La maquette doit être démontée à 17 h.', false: false, why: 'Vrai, hélas : le secrétariat de mairie l’a demandé à 7 h 50 (A01).' }
    ] },
  { act: 3, channel: 'JURA TÉLÉ', anchor: 'Corinne Maubert', title: 'Édition de 15 h 45 : « Au mètre près »', img: 'tv-2', alt: 'Le bourg de Merlevent sous la neige, au crépuscule.',
    ticker: ['Un attroupement calme, rue du Puits', 'Chaises : le café Chez Josiane en manque', 'Lampadaires : extinction à 22 h 30, comme tous les soirs'],
    lines: [
      L('maubert', 'Nous avons joint M. Aimé Chastain, secrétaire de mairie. Vendredi soir, il était seul au belvédère, sous la neige. Il est bouleversé.'),
      L('maubert', 'Il tient à rappeler que les propriétaires de la rue Basse ont tous été payés au mètre près. La société Combe-Noire Études a longuement étudié le terrain.'),
      L('maubert', 'Quant au camion de 17 h, il a été demandé par la maire. Les six maisons démolies ne seront pas reconstruites. Couvrez-vous.')
    ],
    claims: [
      { t: 'Vendredi soir, Aimé Chastain était au belvédère.', false: true, why: 'Faux : derrière la barrière, la neige était toute lisse (C11), et la veilleuse n’a vu aucune lumière (C07).' },
      { t: 'Les propriétaires de la rue Basse ont été payés au mètre près.', false: true, why: 'Faux : comparez les actes (B04) et la liste de Blanche Aubertin (C05).' },
      { t: 'La société Combe-Noire Études a étudié le terrain.', false: true, why: 'Faux : aucune étude, aucun salarié (C04, C06).' },
      { t: 'C’est la maire qui a demandé le camion.', false: true, why: 'Faux : « Je n’ai jamais demandé cela », écrit-elle en travers de la page (C09).' },
      { t: 'Six maisons ont été démolies.', false: false, why: 'Vrai : tout le côté impair de la rue Basse (A10, B04).' },
      { t: 'Les lampadaires s’éteignent à 22 h 30.', false: false, why: 'Vrai, depuis le 1er janvier (B07). Retenez-le : la photo du soir l’avait oublié.' }
    ] }
];

// ---------- Appel de la commandante ----------
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', ...VA,
    intro: [L('vauthier', 'Vauthier. J’ai trois questions, un juge sur l’autre ligne, et une chaussette mouillée. Allez-y. Soyez brefs.')],
    outro: [L('vauthier', 'Bien. Continuez. … Une chose encore. J’ai regardé la photo de cette vitrine, sur mon ordinateur. J’ai cherché la brigade. Elle a mis de la lumière à mon étage. Je ne savais pas que ma lampe se voyait de la rue. Voilà. Au travail.')],
    questions: [
      { q: 'La petite fille. J’écris qu’elle a rêvé ?',
        opts: [
          { t: 'Oui. Elle a sept ans, et il était tard.', pts: 5, reply: [L('vauthier', 'À sept ans, j’ai vu un loup dans le jardin. Personne ne m’a crue. C’était un loup.')] },
          { t: 'Non. À 22 h 41, elle a vu quelqu’un se pencher sur la maquette.', ok: true, gain: 3, sets: ['chef_geant'], reply: [L('vauthier', 'Donc, une personne de taille ordinaire, à côté d’un clocher de quarante-huit centimètres. … Je vais la rappeler moi-même. Je lui dirai qu’elle a très bien regardé.')], fx: '+3 pts' },
          { t: 'Elle a vu la vraie église s’éteindre.', min: 10, reply: [L('vauthier', 'M. Josse est justement dans mon couloir, avec son cahier. Il me dit que non. Il me le dit très poliment, depuis dix minutes.')], fx: 'dix minutes perdues' }
        ] },
      { q: 'On me demande de signer l’accident. Je signe ?',
        opts: [
          { t: 'Oui. La sangle venait d’être changée.', pts: 8, reply: [L('vauthier', 'L’apprentie est assise dehors, dans la neige, depuis ce matin. Je n’irai pas lui dire cela sur un « peut-être ».')] },
          { t: 'Attendons un peu.', pts: 2, reply: [L('vauthier', 'Le camion, lui, n’attend pas.')] },
          { t: 'Non. Cinq doigts sur son bras, et un escabeau que l’on a changé après (B02, A12).', ok: true, gain: 3, sets: ['chef_bras'], reply: [L('vauthier', 'Cinq doigts. [On l’entend reboucher son stylo.] Il est très bien dans ma poche, ce stylo.')], fx: '+3 pts' }
        ] },
      { q: 'La dernière. Ce camion, je n’ai pas le droit de l’arrêter sans une raison. Donnez-m’en une.',
        opts: [
          { t: 'La maquette est très belle.', pts: 3, reply: [L('vauthier', 'C’est vrai. Ce n’est pas une raison. C’est dommage, mais ce n’est pas une raison.')] },
          { t: 'C’est la scène de crime, et c’est aussi le seul témoin.', ok: true, gain: 3, min: -10, sets: ['camion_retard'], reply: [L('vauthier', 'Le seul témoin. … Je vais appeler le chauffeur, et lui faire contrôler ses pneus. Un par un. Il en a dix. Cela vous fait dix minutes.')], fx: 'le camion a dix minutes de retard' },
          { t: 'Demandez au secrétariat de mairie.', pts: 5, reply: [L('vauthier', 'C’est fait. On m’a répondu par un formulaire. Il est très bien écrit.')] }
        ] }
    ] }
];

// ---------- Confrontations ----------
const TOT = 'Vous n’avez pas encore de quoi appuyer cette phrase. Revenez avec une preuve : une scène, le laboratoire, ou un interrogatoire.';
export const confront = [
  { id: 'escabeau', act: 2, a: 'zelie', b: 'ernest', title: 'Zélie Mercadier face à Ernest Perrodin : un escabeau',
    intro: 'Chez Josiane. Ernest Perrodin a posé sa casquette sur la table. Zélie Mercadier a mis ses mains dessous, pour qu’on ne les voie pas. Entre eux, il y a un chocolat chaud que personne n’a commandé.',
    outro: 'Ils sortent ensemble. Elle marche devant. Il la laisse prendre un peu d’avance, et il met ses pieds dans ses traces.',
    tooEarly: TOT,
    rounds: [
      { a: 'C’était l’escabeau en aluminium. Il est par terre. Vous n’avez qu’à regarder.', b: 'Elle ne montait que sur le mien. Il est où, le mien, petite ?',
        opts: [
          { t: 'Il y en avait deux, voilà tout.', reply: [L('ernest', 'Oui. Un escabeau, et un truc en ferraille.')] },
          { t: 'Celui qui est par terre n’a pas un grain de poudre. À 22 h 20, elle montait sur celui de bois (A12).', ok: true, requires: ['escabeau_propre'], sets: ['confront_bois'], reply: [L('zelie', '… Dans la remise. Je l’ai essuyé. Je l’ai plié comme elle le pliait.', true), L('ernest', 'Essuyé avec quoi ? [Il réfléchit.] Non. Ce n’est pas grave.')] },
          { t: 'Un escabeau, c’est un escabeau.', reply: [L('ernest', '[Il vous regarde très longtemps.] Buvez votre café.')] }
        ] },
      { a: 'Et s’il avait un défaut, le vôtre ? Une sangle, par exemple. Une sangle mal posée. Par quelqu’un qui ne sait pas.', b: 'Mes escabeaux ne glissent pas, petite. On les pousse.',
        opts: [
          { t: 'La sangle a dû lâcher.', reply: [L('zelie', '[Elle ne dit rien. Elle fait oui de la tête, très vite, plusieurs fois.]'), L('ernest', 'Vous dites une bêtise, et vous lui faites du mal.')] },
          { t: 'La sangle est intacte. Il y a 22 centimètres de rayures sur le plancher (B14) : quelqu’un a tiré.', ok: true, requires: ['marques_sol'], sets: ['confront_sangle'], reply: [L('ernest', 'Donne ta main. Voilà. C’est toi qui as posé ces rivets ? Ils sont droits. Moi, à ton âge, je les posais de travers.'), L('zelie', 'Elle a tenu ?', true), L('ernest', 'Elle tiendra plus longtemps que moi.')] },
          { t: 'Elle était trop âgée pour monter là-dessus.', reply: [L('ernest', 'J’ai soixante-huit ans. Faites attention à la fin de votre phrase.')] }
        ] },
      { a: 'De toute façon, je n’étais pas là.', b: 'Moi non plus. J’étais devant. C’est pire.',
        opts: [
          { t: 'Personne n’était là, alors.', reply: [L('zelie', 'Si. Quelqu’un. Il y avait des grands pas, avant les miens. [Elle met la main devant sa bouche.]')] },
          { t: 'Vous mentez tous les deux.', reply: [L('ernest', 'Oui. Mais mal. C’est à cela qu’on reconnaît les gens d’ici.')] },
          { t: 'Votre manteau est jaune. Il y a de la laine jaune sur le balai (laboratoire) et sous la petite femme (B03).', ok: true, requires: ['labo_balai'], sets: ['confront_jaune'], reply: [L('zelie', 'Je ne savais pas quoi faire de mes mains. Alors j’ai balayé.', true), L('ernest', 'Quand ma femme est morte, j’ai repeint la cave. En jaune, d’ailleurs. Bois ton chocolat.')] }
        ] }
    ] },
  { id: 'lecture', act: 3, a: 'lambert', b: 'aime', title: 'Lambert Oudinot face à Aimé Chastain : lis-moi le 7',
    intro: 'Lambert Oudinot est venu seul, à pied, en comptant. Il s’assied en face d’Aimé Chastain. Il sort une feuille de sa poche, et il la pose sur la table. Elle est à l’envers. Personne ne le lui dit.',
    outro: 'Lambert Oudinot se lève. Aimé Chastain se lève aussi, par habitude, pour lui tenir la porte. « Non, dit Lambert. Celle-là, je la connais. » Il pose la main au bon endroit, tout seul.',
    tooEarly: TOT,
    rounds: [
      { a: 'Lis-moi le 7, Aimé. Comme l’autre jour.', b: 'Soixante-dix-huit mètres carrés, Lambert. C’est toi qui les as mesurés.',
        opts: [
          { t: 'C’est bien ce qui est écrit : 78.', reply: [L('lambert', 'Je ne demandais pas ce qui est écrit.')] },
          { t: 'Vous aviez mesuré 96. C’est gravé sous l’escalier de la petite maison (B06).', ok: true, requires: ['plancher_lu'], sets: ['lecture_96'], reply: [L('lambert', 'Quatre-vingt-seize. Alors, ce n’était pas ma tête. [Il rit tout seul.] Ce n’était pas ma tête, Aimé !', true), L('aime', '[Il remonte ses lunettes.] On peut se tromper, en gravant.')] },
          { t: 'Vous ne pouviez pas lire, monsieur Oudinot.', reply: [L('lambert', 'Non. Mais j’entends très bien.')] }
        ] },
      { a: 'Tu posais ma main au bon endroit. Tu te souviens ? Je te disais merci.', b: 'Je t’aidais. J’aide tout le monde. C’est mon travail.',
        opts: [
          { t: 'Il fallait demander à quelqu’un d’autre.', reply: [L('lambert', 'J’ai demandé au plus gentil.')] },
          { t: 'Dans son bureau, il y a deux feuilles par maison : la vôtre, au crayon, et la sienne, tapée à la machine.', ok: true, requires: ['dossiers_doubles'], sets: ['lecture_feuilles'], reply: [L('aime', 'On ne jette rien, dans un secrétariat.', true), L('lambert', 'Tu as gardé mes chiffres. [Un temps.] Donc, tu savais lesquels étaient les vrais.')] },
          { t: 'Il vous a rendu service, en effet.', reply: [L('lambert', 'C’est justement ce que je lui reproche.')] }
        ] },
      { a: 'Combien, en tout ? Tu comptes mieux que moi, maintenant.', b: 'Quelques mètres. Des arrondis.',
        opts: [
          { t: 'Des arrondis, sûrement.', reply: [L('lambert', 'On arrondit dans les deux sens. Lui, il n’en connaît qu’un.')] },
          { t: '91 mètres carrés. À 1 900 euros, cela fait 172 900 (C05, B04, C04).', ok: true, requires: ['z:metres'], sets: ['lecture_91'], reply: [L('lambert', 'Quatre-vingt-onze. [Il compte sur ses doigts, lentement, comme on compte des gens.] C’est une maison entière. Avec une belle cuisine.'), L('aime', 'Avec une fenêtre. [Il s’arrête.] Je voulais dire… rien. Rien.', true)] },
          { t: 'De quoi s’acheter une belle voiture.', reply: [L('aime', 'J’ai une vieille voiture. Vous pouvez aller la voir.')] }
        ] }
    ] },
  { id: 'camion', act: 3, a: 'genevieve', b: 'aime', title: 'Geneviève Tournier face à Aimé Chastain : qui a demandé un camion ?',
    intro: 'Devant l’armoire à clés. Ils travaillent ensemble depuis dix-huit ans. Elle n’a jamais rempli un formulaire toute seule. Il n’a jamais haussé la voix. Aujourd’hui non plus.',
    outro: 'Geneviève Tournier prend la clé n° 12 et la met dans sa poche. Puis elle redresse le col d’Aimé Chastain, comme avant une cérémonie. Elle s’en aperçoit, et elle s’en va très vite.',
    tooEarly: TOT,
    rounds: [
      { a: 'Je n’ai jamais demandé ce camion.', b: 'Vous m’aviez dit : « Que cela ne traîne pas. » J’ai anticipé. [Il remonte ses lunettes.]',
        opts: [
          { t: '« Il n’est pas utile de garder les petites maisons. » À 7 h 50, huit heures après l’arrivée des gendarmes (C09).', ok: true, requires: ['genevieve_camion'], sets: ['camion_petites'], reply: [L('genevieve', 'Qu’est-ce qu’elles t’avaient fait, Aimé, les petites maisons ?'), L('aime', 'Elles prennent de la place. [Un temps.] Elles prennent beaucoup de place, vous savez.', true)] },
          { t: 'C’était pour la sécurité du public.', reply: [L('genevieve', 'Le public est dehors. Il a apporté des chaises.')] },
          { t: 'Vous signez sans lire, madame la maire.', reply: [L('genevieve', 'Oui. Ce sera au prochain compte rendu. Point un.')] }
        ] },
      { a: 'Qui a pris la clé de la cour, vendredi ?', b: 'Nous sommes trois à avoir le code. Je ne voudrais accuser personne.',
        opts: [
          { t: 'Lambert Oudinot, peut-être.', reply: [L('genevieve', 'La dernière fois, Lambert est rentré chez lui avec la clé d’une piscine.')] },
          { t: 'Vous aussi, vous avez le code, madame la maire.', reply: [L('genevieve', 'Je ne m’en souviens jamais. Je demande à Aimé.')] },
          { t: 'Elle est revenue à 23 h 09 (C10), avec de la poudre de marbre entre les dents.', ok: true, requires: ['cle_poudre'], sets: ['camion_cle'], reply: [L('aime', 'Je rends toujours les clés.', true), L('genevieve', 'Oui. C’est pour cela que je te les confiais toutes.')] }
        ] },
      { a: 'Et Combe-Noire, qu’est-ce que c’est ?', b: 'Un bureau d’études. Très sérieux. Ils étudient les sols.',
        opts: [
          { t: 'Ont-ils rendu une étude ?', reply: [L('aime', 'Elle est en cours de relecture.')] },
          { t: 'La gérante a 90 ans. Chambre 14, vue sur la montagne. Et c’est vous qui signez (C06, C07).', ok: true, requires: ['genevieve_renee'], sets: ['camion_renee'], reply: [L('genevieve', 'Tu pouvais me le demander. Une chambre, avec une fenêtre. On aurait trouvé. On aurait voté. [Elle cherche son mouchoir.] À l’unanimité, Aimé.'), L('aime', 'On ne demande pas cela. On remplit un dossier, et on attend. Elle avait quatre-vingt-neuf ans.', true)] },
          { t: 'Des sols de quoi, exactement ?', reply: [L('aime', '[Il regarde le sien.] De la terre. Surtout de la terre.')] }
        ] }
    ] }
];

// ---------- Interrogatoire filmé : celui qui craque en direct ----------
export const crack = [
  { id: 'aime', act: 3, suspect: 'aime', title: 'Interrogatoire filmé : Aimé Chastain', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Une petite salle, à la brigade. Une table, une caméra, et une pendule qui est à l’heure. Aimé Chastain a relu le procès-verbal, et il y a corrigé une virgule. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la preuve qui le contredit. **Et regardez ses lunettes.**',
    sets: ['aime_aveu', 'aime_floues', 'aime_dimanche'],
    deck: [['C11', 'Le carnet du chasse-neige'], ['C08', 'Le rond à six côtés'], ['C04', 'Le compte de Combe-Noire Études'], ['B14', 'La sangle et l’escabeau'], ['C07', 'Le cahier de nuit des Tilleuls'], ['A03', 'L’appel de 23 h 41'], ['adn_aime', 'Résultat du test ADN'], ['C05', 'À chacun sa maison'], ['C10', 'Le tableau des clés'],
      ['B05', 'La facture de la sacristie'], ['C01', 'Écoute n° 3 : sa mère'], ['A10', 'L’article sur la rue Basse'], ['C13', 'La lettre du tiroir n° 1']],
    early: [L('aime', 'Excusez-moi, vous m’avez coupé au milieu d’une phrase. J’aime bien les finir.')],
    late: [L('sys', 'Trop tard : il a remonté ses lunettes, et il est passé au paragraphe suivant. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Tous les soirs, je monte au belvédère. Les gens comptent sur moi pour leur photo.', lie: 'Vendredi aussi, j’y étais. De dix heures et demie à onze heures et quart. Il faisait un froid magnifique.', proof: ['C01', 'C07', 'C11'],
        bad: [L('aime', 'Je ne vois pas bien le rapport avec le belvédère. Vous pourriez me l’écrire ?')] },
      { pre: 4, window: 9, pre_t: 'Blanche posait chaque figurine là où se trouvait la personne. Elle ne se trompait jamais.', lie: 'Et la mienne, où était-elle ? Au belvédère. C’est Blanche qui l’a mise là. Je n’ai jamais touché à cette maquette.', proof: ['C08', 'adn_aime'],
        bad: [L('aime', 'Cela ne parle pas de la maquette. Reprenez calmement.')] },
      { pre: 4, window: 9, pre_t: 'La rue Basse, je m’en suis occupé comme si c’était la mienne.', lie: 'Tout le monde a été payé au mètre près. Au mètre près. J’ai tapé chaque acte moi-même.', proof: ['C05', 'C04'],
        bad: [L('aime', 'Cela n’a rien à voir avec des mètres.')] }
    ],
    confession: [
      L('aime', '… [Il enlève ses lunettes. Il les pose sur la table, bien parallèles au bord.] La première fois, c’était quatorze mètres carrés. Chez Mme Cuenot. Elle m’a remercié pour mes lettres. Maman voyait un parking, et moi, j’avais quatorze mètres carrés devant moi, sur une feuille.'),
      L('aime', 'Blanche m’avait dit : « Dis-le avant dimanche, et je t’aiderai. » J’ai écrit neuf lettres. Je n’en ai fini aucune. Vendredi, je suis allé lui demander une semaine de plus. Elle neigeait. Elle avait déjà posé ma figurine devant la porte. Elle m’a dit : « Dimanche, Aimé. » Je l’ai prise par le bras. Je voulais qu’elle descende. Je voulais qu’elle me regarde.'),
      L('aime', 'Après, on n’entendait plus rien. Et la ville était là, toute blanche, avec ses lumières. J’ai pensé : je n’ai pas fait la photo. Voilà ce que j’ai pensé. Les gens attendent la photo. J’ai posé l’appareil. J’ai réglé. Elle respirait. La première était floue. La deuxième aussi. … Quatre cent douze cœurs.'),
      L('aime', 'J’avais huit ans quand elle m’a appris à tirer des traits. « Une ligne, cela se respecte. » J’ai commencé par les déplacer un tout petit peu. Un mètre, et puis un mètre. On ne sent rien. Il faut que vous le sachiez : on ne sent rien du tout. … Vous le direz à maman ? Non. Laissez. Je lui écrirai.')
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Sixtine Lorrain, avocate de la défense', bonus: 3,
  intro: 'Le tribunal siège dans la salle des fêtes de Merlevent : la route de la ville est encore coupée. Derrière la présidente, il reste le décor de la dernière pièce, une forêt en carton. Me Sixtine Lorrain a de la neige dans ses chaussures, et quatre objections dans son sac. Répondez avec les bonnes preuves.',
  outro: 'La présidente ferme le dossier. « Les preuves concordent. » Me Sixtine Lorrain range ses papiers, puis elle demande, tout bas, si elle pourrait voir la maquette. Zélie Mercadier l’emmène. Elles y restent une heure. Quand l’avocate ressort, Zélie a déjà noté la couleur de son manteau.',
  rounds: [
    { objection: '« La photo ! Quatre cent douze personnes l’ont vue ! Mon client était au belvédère ! »',
      opts: [
        { t: 'Un clocher de 16 mm, avec un 50 mm : l’appareil était à 1 mètre 50 d’un clocher de 48 centimètres (B13, B08, A13).', ok: true, reply: [L('avocat', '[Elle fait le calcul sur sa manche. Elle le refait sur l’autre.] Un mètre cinquante. … C’est une bien belle table. Je retire.')] },
        { t: 'Quatre cent douze personnes ont très mauvais goût.', reply: [L('avocat', 'J’ai mis un cœur. J’étais la quatre cent treizième.')] },
        { t: 'Il neigeait trop pour prendre une photo.', reply: [L('avocat', 'Mais non ! Regardez : on ne voit pas un seul flocon ! [Elle s’arrête.] Pourquoi est-ce que je dis cela, moi ?')] }
      ] },
    { objection: '« Des traces de 43 ! Ernest Perrodin aussi chausse du 43 ! Et moi aussi, si vous voulez tout savoir ! »',
      opts: [
        { t: 'Où étiez-vous, vendredi soir ?', reply: [L('avocat', 'Au lit, avec un dossier. Le dossier peut témoigner.')] },
        { t: 'Vos pieds ne sont pas dans l’enquête.', reply: [L('avocat', 'Heureusement pour eux. Ils sont trempés.')] },
        { t: 'Ernest Perrodin était au café, devant cinq témoins (C12), et il n’avait pas le code des clés (C10).', ok: true, reply: [L('avocat', 'Et il a perdu aux cartes exprès, pour l’anniversaire d’un facteur. Je l’ai lu. Deux fois. Je retire.')] }
      ] },
    { objection: '« L’escabeau a glissé ! La sangle venait d’être changée par une apprentie ! C’est elle, la fautive ! »',
      opts: [
        { t: 'Elle l’avait testée deux fois.', reply: [L('avocat', 'Moi aussi, j’avais testé mes chaussures.')] },
        { t: 'La sangle est intacte, et il y a cinq doigts sur le bras gauche de la victime (B14, B02).', ok: true, reply: [L('avocat', '[Elle regarde la jeune fille au bonnet, au troisième rang.] Je retire. Et je demande au greffier de l’écrire en toutes lettres : **la sangle a tenu.** … Voilà. Merci.')] },
        { t: 'Un escabeau, cela ne se plaint jamais.', reply: [L('avocat', 'M. Perrodin m’a expliqué le contraire. Pendant quarante minutes.')] }
      ] },
    { objection: '« C’était un geste malheureux ! Elle est morte sur le coup, et personne n’y pouvait plus rien ! »',
      opts: [
        { t: 'Il aurait dû appeler.', reply: [L('avocat', '« Il aurait dû » : ce n’est pas une preuve, c’est un regret. J’en ai aussi.')] },
        { t: 'C’est possible.', reply: [L('avocat', 'Merci. … Pourquoi est-ce que plus personne ne me regarde ?')] },
        { t: 'Elle a vécu une vingtaine de minutes (B02). Pendant ce temps, il a réglé son appareil (A07), et il est reparti à 23 h (A09).', ok: true, reply: [L('avocat', '[Elle se tourne vers son client. Il a baissé la tête.] … La défense n’a plus d’objection. Elle a froid aux pieds, et elle voudrait s’asseoir.')] }
      ] }
  ]
};

// ---------- Le carnet aux numéros ----------
const PG = (id, title, cipher, plain, sets) => ({ id, title, cipher, plain, sets });
export const cipher = [
  { id: 'carnet', act: 2, title: 'Le carnet aux numéros', item: 'carnet', key: 'z:places', delay: 3, cost: 5,
    intro: 'Blanche Aubertin savait tout de tout le monde. Elle l’écrivait, mais sans un seul nom : seulement les numéros peints sous les figurines. Il faut du temps pour les remettre un par un.',
    missing: 'Le carnet n’est pas encore sous scellé : il est quelque part dans l’atelier, à un endroit où il faut une lampe torche.',
    keyHint: 'Des numéros, et pas un nom. Pour les lire, il faut d’abord comprendre ce que racontaient les figurines : résolvez l’énigme « Elle déplaçait » (acte I).',
    pages: [
      PG('p1', 'Page du 9', 'VEN. — LE 9 CHEZ LE 4. PLIANT, THERMOS. ELLE LUI LIT. J’AI LAISSÉ LE RÉVERBÈRE DU HAUT.', 'Vendredi. **Geneviève Tournier** est au cimetière, chez **son mari**. Un pliant, un thermos. Elle lui lit le conseil municipal. (Sur la maquette, Blanche laissait allumé le réverbère du haut, pour qu’elle ne trébuche pas en redescendant.)', ['carnet_maire']),
      PG('p2', 'Page du 3', 'LE 3 COMPTE. 72 JUSQU’À LA FONTAINE. IL TOUCHE LE MUR. NE RIEN LUI DIRE. DEMANDER AU 9 DE FAIRE DÉPLACER LE BANC.', '**Lambert Oudinot** compte ses pas. Soixante-douze, jusqu’à la fontaine. Il touche le mur avec la main. « Ne rien lui dire. Demander à **la maire** de faire déplacer le banc. » (La maire a répondu : « Pourquoi ? » Blanche a répondu : « Pour rien. »)', ['carnet_geometre']),
      PG('p3', 'Page du 21', 'LE 21 EST DEVANT LA VITRE. IL REGARDE LE 7. AMPOULE CHANGÉE. SURTOUT, NE PAS LEVER LA TÊTE.', '**Ernest Perrodin** est devant la vitre. Il regarde **sa maison**. « Ampoule changée. Surtout, ne pas lever la tête. » (Elle faisait semblant de ne pas le voir. S’il avait su qu’elle le voyait, il ne serait plus venu.)', ['carnet_ernest']),
      PG('p4', 'Page du 25', 'LE 24 CHEZ LE VIEUX JOSEPH. LE 25 TOUT SEUL. LAMPE. N’ÉTEINDRE QU’AU RETOUR DU 24.', '**Naïma Belhadj** est chez le vieux Joseph. **Mina** est toute seule. « Lampe. N’éteindre qu’au retour de sa mère. » (Vendredi, personne n’a éteint la lampe. Elle éclairait encore la fenêtre de Mina quand les gendarmes sont arrivés.)', ['carnet_mina']),
      PG('p5', 'Page du mardi 18 janvier', 'MAR. 18. PARLÉ AU ▒▒. « DIS-LE AVANT DIMANCHE. » IL A PROMIS. IL A REMONTÉ SES LUNETTES. JE LUI LAISSE LA LAMPE ALLUMÉE AUSSI.', 'Mardi 18 janvier. Elle a parlé à **quelqu’un** : une tache de colle cache le numéro. « Dis-le avant dimanche. » **Il a promis, et il a remonté ses lunettes.** Elle lui laissait sa lampe allumée, à lui aussi.', ['carnet_lunettes'])
    ] }
];

// ---------- Le second corps : trois centimètres ----------
export const second = [
  { id: 'chutes', act: 2, puzzle: 'femme', title: 'Deux chutes', a: 'Blanche Aubertin (1,60 m)', b: 'La petite femme (3,2 cm)',
    intro: 'Deux femmes en blouse bleue, tombées dans la même pièce, la même nuit. L’une mesurait un mètre soixante. L’autre mesure trois centimètres. Est-ce que c’est la même histoire ?',
    question: 'Comparez les deux chutes, ligne par ligne. Les cases vides se remplissent avec vos découvertes (dessous de la table, laboratoire, interrogatoires). Puis répondez à l’énigme « La petite femme ».',
    rows: [
      { label: 'Où ?', a: 'Au pied de la maquette, côté cour, contre la vieille presse (A01, A02).', b: 'Sous la table, côté cour, en deux morceaux (B03).' },
      { label: 'Blessure', a: 'Un seul choc, à la tête, contre la pierre (A02).', b: 'Le cou, net. Une petite femme en plâtre tombe toujours sur la tête.' },
      { label: 'Et la poudre blanche ?', a: 'Partout sur elle. Elle est tombée pendant qu’il neigeait (A02).', b: 'Pas un grain. Elle est tombée quand le sol était déjà balayé.', flag: 'poudre_poussee', hint: 'Regardez sous la table, à la lampe torche' },
      { label: 'À quelle heure ?', a: 'À 22 h 41 (A14, A11).', b: 'Bien plus tard : la peinture était encore fraîche, et sa peluche est de la même laine que celle du balai.', flag: 'labo_figurine', hint: 'Faites analyser la petite femme' },
      { label: 'Qui était à côté ?', a: 'Quelqu’un qui chausse du 43, et qui n’a pas appelé (A09).', b: 'Quelqu’un qui chausse du 38, qui a balayé, et qui a appelé (A09, A03).', flag: 'labo_balai', hint: 'Faites analyser le balai de l’atelier' },
      { label: 'Exprès ?', a: 'Une main l’a saisie par le bras (B02).', b: '« Elle a dû tomber quand je me suis baissée. Je ne l’ai pas entendue. »', flag: 'zelie_tombee', hint: 'Montrez la petite femme (B03) à une personne qui peint' }
    ] }
];
