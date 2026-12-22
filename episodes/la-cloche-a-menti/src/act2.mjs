// La cloche a menti — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « La bougie couchée »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'BRIGADE DE RECHERCHES DE VAUCLARE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Dossier 28-1015 — examen guidé en vidéo', title: 'RAPPORT D’EXAMEN — CORBIER Anselme',
      sections: [
        { h: 'Lésion', p: ['Un coup unique à l’arrière de la tête, porté par-derrière. L’empreinte est celle d’un **hexagone de 4 cm de large**, en métal. **Ce n’est pas une chute.**', 'Mort en quelques minutes.'] },
        { h: 'Vêtements', p: ['Sur l’épaule de l’habit, une **graisse bleue**. Dans le dos, des **brins de paille**. Le corps a été déplacé, couché sur le dos.'] },
        { h: 'Mains', p: ['De la cire de bougie sur les doigts de la main droite : il tenait sa lanterne. Aucune trace de corde sur les paumes. **Il n’a pas touché la corde de la cloche.**'] }
      ],
      sign: 'Dr Y. Colbert'
    },
    clue: c2('Coup porté par-derrière avec un hexagone de métal de 4 cm ; graisse bleue ; paille dans le dos ; corps déplacé ; il n’a pas tiré la corde de la cloche.', 'La chute.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Tableau de sécurité', support: 'Boîtier automatique, à la porterie',
    content: {
      org: 'SÉCURITÉ — CONTACTS DE PORTES', title: 'TREUIL ET HÔTELLERIE — DU 14/10, 17 H, AU 15/10, 14 H',
      intro: 'Heure par satellite. Le boîtier note chaque mouvement, mais pas qui ouvre.',
      cols: ['Heure', 'Porte ou machine', 'Mouvement'],
      rows: [
        ['17:32:00', 'Moteur du treuil', 'Panier en haut, moteur coupé'],
        ['22:02:10', 'Hôtellerie, porte', 'Fermée à clé'],
        ['01:02:30', 'Chambre du treuil, porte du **cloître**', 'Ouverte, refermée'],
        ['01:11:10', 'Chambre du treuil, porte du **cloître**', 'Ouverte, refermée'],
        ['01:31:00', 'Chambre du treuil, porte de la **galerie nord**', 'Ouverte'],
        ['01:36:10', 'Chambre du treuil, porte du **cloître**', 'Ouverte, refermée'],
        ['**01:39:00**', 'Chambre du treuil, porte de la **galerie nord**', '**Refermée**'],
        ['05:31:20', 'Hôtellerie, porte', 'Ouverte'],
        ['13:20:00', 'Moteur du treuil', 'Remis en marche, pour vous']
      ],
      notes: ['Aucun autre mouvement. **Fenêtres de l’hôtellerie : fermées toute la nuit.**', 'Entre 17:32 et 13:20, personne n’est monté, personne n’est descendu.']
    },
    clue: c2('Deux personnes entrent dans la chambre du treuil par le cloître (1:02 et 1:11). Quelqu’un arrive par la galerie à 1:31 et repart à 1:39 ; un autre sort par le cloître à 1:36. L’hôtellerie n’a pas bougé de la nuit.', 'Nino Tellier, Bertille Sorano. Toute personne venue de l’extérieur.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Partie d’échecs en ligne', support: 'Historique de l’ordinateur de la porterie',
    content: {
      org: 'ECHECS-SANS-FRONTIERES — PARTIE EN DIRECT', title: '« MOINE_NOIR » CONTRE « REYKJA » — 15/10/2028',
      intro: 'Heure du serveur. Ordinateur : Roquevent, porterie. Chaque coup est joué à la souris, en moins de trois minutes.',
      cols: ['Heure', 'Joueur', 'Coup ou message'],
      rows: [
        ['01:16:12', 'moine_noir', 'Cavalier f3'],
        ['**01:19:05**', 'moine_noir', 'Fou c4'],
        ['**01:21:30**', 'moine_noir', 'Petit roque'],
        ['02:58:40', 'moine_noir', 'Dame e2'],
        ['03:40:20', 'moine_noir', '« Trois heures sonnent, il faut que je dorme. »'],
        ['03:40:55', 'reykja', '« **Trois heures ? Il est 3 h 40 chez toi.** »'],
        ['03:41:10', 'moine_noir', 'Déconnexion']
      ],
      notes: ['Clavier et souris avec fil. Aucun accès à distance.', 'De 01:16 à 03:41, jamais plus de trois minutes sans un coup joué. Coups intermédiaires non recopiés.']
    },
    clue: c2('« moine_noir » joue à la porterie sans pause, notamment à 1:19 et à 1:21. Il a su avant tout le monde que la cloche se trompait de quarante minutes.', 'Séverin Maupas.')
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'table', title: 'Feuille des tours de vent', support: 'Tenue par frère Ignace, boulanger',
    content: {
      org: 'NUIT DE TEMPÊTE — TOURS DE VENT', title: 'QUI EST DANS SON LIT ? — NUIT DU 14 AU 15/10',
      intro: 'Quand le vent dépasse 80, frère Ignace fait le tour des toits et des cellules, **au coup de chaque heure**. Il fait toujours la même boucle : le dortoir de « un quart » à « vingt-cinq ».',
      cols: ['Tour de', 'Côme', 'Séverin', 'Ambroise'],
      rows: [
        ['Minuit', 'Dort', 'Dort', 'Ardoise : « à l’infirmerie »'],
        ['**1 h**', '**Lit vide**', 'Lit vide', 'Ardoise : « à l’infirmerie »'],
        ['**2 h**', 'Ardoise : « à l’infirmerie »', 'Lit vide', '**Lit vide, pas d’ardoise**']
      ],
      notes: ['Quand un frère quitte sa cellule, il le note sur l’ardoise de sa porte.', 'Tours faits à deux, sans se quitter : I. et S. C.', 'Anselme : lit vide toute la nuit. Normal, il veille son horloge.']
    },
    clue: c2('Au tour de 1 h, le lit de Côme est vide, sans mot sur l’ardoise. Au tour de 2 h, celui d’Ambroise est vide. « S. C. », Simon Carrère, accompagne Ignace.', 'Simon Carrère, frère Ignace.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Simon Carrère, mécanicien', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 15 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Simon CARRÈRE, 47 ans, mécanicien'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Dans mon atelier. **J’ai dormi comme une pierre.**'],
        ['Qui va dans la chambre du treuil ?', 'Moi. Anselme, pour la graisse : **bleue, spéciale câble. Il n’y en a que là.** Le prieur et le cellérier ont la clé, mais ils ont peur du trou.'],
        ['Le câble est-il en bon état ?', 'Il est neuf. Enfin… Je n’étais pas là quand on l’a posé. **Frère Côme m’avait offert une semaine de congé**, en avril. C’était gentil.'],
        ['Anselme vous avait-il parlé du câble ?', 'Il m’a demandé, jeudi : « Un câble neuf, ça a des moustaches ? » Je n’ai pas compris.']
      ],
      sign: 'S. Carrère'
    },
    clue: c2('La graisse bleue ne se trouve que dans la chambre du treuil. Simon n’a pas vu poser le nouveau câble : Côme l’avait envoyé en congé.', 'Rien seul ; la feuille d’Ignace (B04) contredit Simon… et l’innocente.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition du Dr Agnès Brandt', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 15 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Agnès BRANDT, 69 ans, médecin'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Le père prieur est-il resté longtemps ?', 'Il lisait. Le téléphone a sonné. Il a écouté, il est devenu gris, et il est sorti. **Un peu avant 1 h 30.** Pas 2 h. Je me suis assoupie.'],
        ['Et frère Côme ?', 'Il m’a réveillée. La main en sang. **J’ai regardé le cadran : 1 h 30, tout rond.** Il me l’a même fait remarquer : « Une heure et demie, docteur, je suis désolé. »'],
        ['Est-il resté ?', 'Jusqu’à la découverte. Il n’est plus sorti.'],
        ['Connaissiez-vous Anselme Corbier ?', '**À peine.** Un salut dans le cloître.']
      ],
      sign: 'A. Brandt'
    },
    clue: c2('Ambroise quitte l’infirmerie après un appel, bien avant 2 h. Côme y arrive à 1 h 30 au cadran, et insiste sur l’heure. Agnès dit à peine connaître Anselme.', 'Rien seul.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Bertille Sorano, restauratrice', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 15 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Bertille SORANO, 38 ans, restauratrice'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Avez-vous vu quelque chose cette nuit ?', '**Rien du tout.** J’avais tiré les volets.'],
        ['Votre fenêtre donne sur le cadran ?', 'Oui. C’est comme dormir devant la lune. Mais je n’ai rien vu, je vous dis.'],
        ['Vous n’aimiez pas la cloche ?', 'Ses vibrations font tomber mes saints en poussière. Anselme avait promis de mettre du feutre. Il tenait ses promesses.'],
        ['Que buviez-vous, hier soir ?', 'Une liqueur de frère Côme. Deux verres. **C’est pour cela que je ne suis sûre de rien.** Enfin… que je n’ai rien vu.']
      ],
      sign: 'B. Sorano'
    },
    clue: c2('Bertille dit n’avoir rien vu, mais elle hésite : sa fenêtre donne sur le cadran.', 'Rien ; le tableau de sécurité (B02) l’innocente.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de la manivelle de secours', support: 'Notice clouée dans la chambre du treuil',
    content: {
      org: 'TREUIL DU PANIER — MATÉRIEL', ref: 'En cas de panne du moteur',
      fields: [
        ['Objet', 'Manivelle de secours, pour remonter le panier à la main'],
        ['Forme', 'Barre d’acier de 45 cm. Au bout, une **tête à six côtés, de 4 cm de large**'],
        ['Masse', '3,2 kg'],
        ['Rangement', 'Au crochet, à gauche de la grande roue'],
        ['Entretien', '**Toujours couverte de graisse bleue**, contre la rouille. Ne jamais l’essuyer.']
      ],
      sign: 'S. Carrère', stamp: 'Treuil de Roquevent'
    },
    clue: c2('La manivelle de secours a une tête hexagonale de 4 cm, comme la blessure. Elle doit toujours être grasse.', 'Rien.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche de la chambre du treuil', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 3 — Chambre du treuil — 15/10/2028, 15 h 15',
      plates: [
        { ill: 'rv_treuil', params: { v: 1 }, caption: 'Photo 1 — La grande roue et le câble. Le sol est une **tôle à losanges**. Tout est gris de poussière et bleu de graisse. L’ampoule est brisée : fouille à la lampe nécessaire (carte → Chambre du treuil).' },
        { ill: 'rv_treuil', params: { v: 2 }, caption: 'Photo 2 — La manivelle de secours, à son crochet. **Elle brille : elle vient d’être essuyée.** C’est le seul objet propre de la pièce.' }
      ]
    },
    clue: c2('Le sol de la chambre du treuil est une tôle à losanges. La manivelle, qui devrait être grasse, a été essuyée.', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'letter', title: 'Le mot en chiffres', support: 'Papier plié dans un livre, à l’infirmerie',
    content: {
      ref: 'Glissé par Anselme Corbier dans le livre du Dr Brandt, samedi 14/10/2028, avant le souper',
      lines: ['Si demain la cloche se tait, lis ceci.', 'Tu n’as pas oublié comment on se parlait.', '3-2 1-5', '1-3 1-1 1-2 3-2 1-5', '1-5 4-4 4-5', '5-2 2-4 1-5 5-1 5-3', 'Ne descends pas avant qu’on l’ait vu. — A.']
    },
    clue: c2('Anselme laisse à Agnès un message chiffré de quatre mots, et la tutoie. Il lui demande de ne pas prendre le panier.', 'Rien.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'B', trio: 'interrogatoire', type: 'form', title: 'Fiche de la charrette des chèvres', support: 'Ardoise de la galerie nord',
    content: {
      org: 'GALERIE NORD', ref: 'Règles pour la charrette',
      fields: [
        ['À quoi ça sert', 'Porter la **paille** des chèvres, de la chambre du treuil à la cour du clocher'],
        ['Où elle dort', 'Dans la galerie, devant la porte du treuil'],
        ['Charge maximale', '**150 kg**'],
        ['Danger', 'Le vide, à gauche. Marcher à droite. Au pas.'],
        ['Clé de la grille', '**Père prieur seulement**']
      ],
      sign: 'Fr. Anselme', stamp: 'Roquevent'
    },
    clue: c2('La charrette peut porter un homme de la chambre du treuil à la cour du clocher. Elle est pleine de paille, comme le dos de l’habit (B01). Seul le prieur ouvre la grille.', 'Tous sauf Ambroise Vidalenc (pour le transport).')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'book', title: 'Guide de l’hôte', support: 'Livret remis à chaque visiteur',
    content: {
      title: 'BIENVENUE À ROQUEVENT', edition: 'Guide de l’hôte — par frère Séverin',
      intro: 'Vous avez laissé votre téléphone à la porterie. Respirez. Tout ira bien.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Puis-je marcher pieds nus ?', 'Oui : tout est en **pierre lisse**, partout. Sauf dans la chambre du treuil, où le sol est une **tôle à losanges**. De toute façon, vous n’y entrez pas.'],
        ['Où sont les verres ?', 'Au réfectoire. **Dans les cellules, il n’y a que des gobelets de bois.** Rien qui casse, rien qui coupe.'],
        ['Comment parlent les frères quand le silence est de règle ?', 'Avec les doigts. On range l’alphabet, sans le W, en **cinq rangées de cinq** : A B C D E, puis F G H I J, K L M N O, P Q R S T, U V X Y Z. **On montre la rangée, puis la place.** B se dit : 1-2.'],
        ['Le panier fait-il peur ?', 'Oui.'],
        ['Et la nuit ?', 'Votre porte est fermée de 22 h à 5 h 30. Le vide n’a pas de barrière.']
      ],
      footer: 'Code du téléphone de service prêté aux enquêteurs : TEL.'
    },
    clue: c2('La chambre du treuil est le seul endroit au sol à losanges. Il n’y a pas de verre dans les cellules. La clé de l’alphabet des frères : rangée, puis place.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Demande au père prieur', support: 'Feuille trouvée dans l’armoire d’Anselme Corbier',
    content: {
      from: ['Frère Anselme', 'Sonneur'],
      to: ['Père Ambroise', 'Prieur de Roquevent'],
      place: 'Roquevent', date: 'le 13 octobre 2028',
      subject: 'Objet : je voudrais parler au chapitre, dimanche à 9 h',
      body: [
        'Mon père,',
        'J’ai une chose grave à dire devant tous. Elle ne peut pas attendre la **Saint-Luc**.',
        'Avant, je dois en parler au frère que cela concerne. Je le verrai **dans la nuit de samedi, là où la chose se voit**. Il est juste qu’il parle le premier.',
        'En marge, à l’encre bleue : « Dimanche, soit. Est-ce si grave ? P. A. »'
      ],
      sign: 'Fr. Anselme'
    },
    clue: c2('Anselme avait rendez-vous dans la nuit de samedi avec un frère, « là où la chose se voit ». Le prieur savait qu’il voulait parler dimanche à 9 h.', 'Les invités : il s’agit d’un frère.')
  }
];
