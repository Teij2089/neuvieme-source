// Minuit n'aura pas lieu — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « Le Rebours »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'BRIGADE CRIMINELLE DE SAINT-OMBRE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Dossier 28-1231 — examen guidé en vidéo', title: 'RAPPORT D’EXAMEN — BEAUDOIN Achille',
      sections: [
        { h: 'Lésion', p: ['Un coup unique à l’arrière de la tête, porté par-derrière. L’empreinte est celle d’un **croissant de métal, de 5 cm d’ouverture**. **Le pommeau rond de la canne ne correspond pas** : on l’a seulement trempé dans le sang.'] },
        { h: 'Vêtements', p: ['De la **sciure rouge** sous les semelles et dans le dos. Une trace de **cambouis** à l’épaule.'] },
        { h: 'Position', p: ['Dans le dos, des marques de petits clous, bien alignés, et les genoux repliés. **Après sa mort, il a été plié dans une boîte garnie de clous**, puis allongé.'] }
      ],
      sign: 'Dr N. Delcourt'
    },
    clue: c2('Coup porté par-derrière avec un croissant de métal de 5 cm ; la canne n’est pas l’arme ; sciure rouge ; corps transporté plié dans une boîte à clous (une malle).', 'La canne de Casimir Lentz.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Tableau technique du niveau −1', support: 'Boîtier automatique, chez le régisseur',
    content: {
      org: 'PALAIS ORPHÉA — AUTOMATES', title: 'PORTES, PISTE ET MONTE-CHARGE — 31/12/2028',
      intro: 'Le boîtier note chaque mouvement, mais pas qui ouvre. Le monte-charge pèse tout ce qu’il transporte.',
      cols: ['Heure', 'Machine ou porte', 'Mouvement'],
      rows: [
        ['17:40:00', 'Dessous de piste, porte', 'Fermée à clé'],
        ['18:00:00', 'Piste tournante', 'Mise en marche, planche 0 devant le pilier'],
        ['18:12:20', 'Dessous de piste, porte', 'Ouverte, refermée'],
        ['18:16:40', 'Dessous de piste, porte', 'Ouverte, refermée'],
        ['**18:33:00**', 'Dessous de piste, **grande porte**, vers le monte-charge', '**Ouverte, refermée**'],
        ['18:35:10', 'Monte-charge, du niveau −1 au niveau 1', 'Une malle. **Charge : 121 kg**'],
        ['19:41:00', 'Piste tournante', 'Arrêtée par la police']
      ],
      notes: ['Aucun autre mouvement au dessous de piste, ni au monte-charge, entre 17:40 et 19:41.']
    },
    clue: c2('Deux personnes entrent au dessous de piste (18:12 et 18:16). Une malle en sort à 18:33 : le monte-charge pèse 121 kg.', 'Toute personne entrée après 18:16.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Film du Salon bleu', support: 'Captation du spectacle de Casimir Lentz',
    content: {
      org: 'SALON BLEU — CAMÉRA FIXE', title: 'CASIMIR LENTZ, MAGIE — 18:10 À 18:40',
      intro: 'Quarante spectateurs, une seule prise. Résumé, image par image.',
      cols: ['Heure', 'Ce qu’on voit'],
      rows: [
        ['18:10:00', 'Casimir Lentz salue. Le lapin Dimanche aussi.'],
        ['18:19:30', 'Les cartes lui échappent. **Il les ramasse en riant.**'],
        ['**18:23:30**', 'Il appelle un petit garçon sur scène.'],
        ['**18:25:10**', 'Les cartes tombent encore. **Ses mains tremblent.** L’enfant l’aide.'],
        ['18:34:00', 'Troisième chute. Il change de tour.'],
        ['18:40:00', 'Il salue. On applaudit gentiment.']
      ],
      notes: ['Casimir Lentz ne quitte jamais l’image.', 'On aperçoit au fond, de 18:18 à 18:29, deux personnes autour d’une robe : le régisseur et la costumière.']
    },
    clue: c2('Casimir est filmé en scène sans interruption de 18:10 à 18:40. Son numéro s’est mal passé : ses mains tremblent.', 'Casimir Lentz. Confirme aussi Solange Mirabel.')
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'table', title: 'Feuille d’appel du régisseur', support: 'Tenue par Firmin Aubry',
    content: {
      org: 'RÉGIE — QUI EST PRÊT ?', title: 'TOUR DES LOGES, À CHAQUE QUART D’HEURE',
      intro: 'Firmin Aubry ouvre chaque porte, regarde, et coche. Il est très précis : on se moque de lui pour ça.',
      cols: ['Tour de', 'Loge d’Octave Delorme', 'Loge d’Achille Beaudoin'],
      rows: [
        ['18:00', 'Présent, chante', 'Présent, en costume'],
        ['**18:15**', '**Vide**', 'Vide. Il se promène, comme toujours'],
        ['**18:30**', '**Vide**', 'Vide'],
        ['18:45', 'Arrive en courant. Change de chemise', 'Porte fermée. « Ne pas déranger »']
      ],
      notes: ['De 18:18 à 18:29, je suis au Salon bleu avec **Solange Mirabel**. La fermeture d’une robe a cassé : il faut quatre mains. On ne se quitte pas.', 'Signé : F. Aubry.']
    },
    clue: c2('La loge d’Octave est vide à 18:15 et à 18:30. Il revient en courant à 18:45 et change de chemise. Solange est au Salon bleu avec le régisseur de 18:18 à 18:29.', 'Solange Mirabel, Firmin Aubry.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Idriss Benhaddou, mécanicien', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 21 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Idriss BENHADDOU, 29 ans, mécanicien'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Où étiez-vous à 18 h 24 ?', 'À mon poste. **Sous la piste.** Je n’ai pas bougé, et **je n’ai vu personne**.'],
        ['Personne ? Vous en êtes sûr ?', 'Il fait noir. Et il y a du bruit.'],
        ['Qui range les outils ?', 'Moi. Chaque outil a sa silhouette peinte au mur. **On le remet dans le même sens**, sinon je m’énerve.'],
        ['Que cachez-vous dans votre poche ?', 'Rien ! Une vis. C’est une vis.']
      ],
      sign: 'I. Benhaddou'
    },
    clue: c2('Idriss dit être resté sous la piste et n’avoir vu personne. Il range toujours chaque outil dans le sens de sa silhouette.', 'Rien seul ; la ligne de vie (B13) contredit Idriss… et l’innocente.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Solange Mirabel, costumière', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 21 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Solange MIRABEL, 71 ans, costumière'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Quand avez-vous vu Achille Beaudoin pour la dernière fois ?', 'À 18 h 05. J’ai mis l’œillet à sa boutonnière. Un vrai. Il avait les mains froides.'],
        ['Où est le costume de secours ?', 'À la réserve. **Les deux costumes étaient à leur place**, un sur lui, un sur son cintre. … Pourquoi ?'],
        ['Qui a la clé de la réserve ?', 'Moi. Et Mme Vautrin.'],
        ['Vous a-t-il laissé quelque chose ?', 'Un **programme de danses**. Il m’a dit : « Si je n’ose pas, compte les coups. » Je n’ai pas compris. Il a dit plus de mots ce jour-là que dans toute l’année.']
      ],
      sign: 'S. Mirabel'
    },
    clue: c2('Solange dit que les deux costumes étaient en place, mais elle hésite. La réserve a deux clés : la sienne et celle d’Héloïse. Achille lui a laissé un programme de danses à lire en comptant les coups.', 'Rien seul.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Margot Estève, pâtissière', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 21 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Margot ESTÈVE, 36 ans, cheffe pâtissière'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Avez-vous vu passer quelqu’un dans le couloir ?', '**Personne.** Pas une âme. J’avais les yeux sur mon gâteau.'],
        ['Votre caméra filmait, pourtant.', 'Elle est en panne. Enfin… elle filme mal. Ne regardez pas ces images. Surtout pas de près.'],
        ['Peut-on goûter le gâteau ?', 'Non ! Pas avant minuit. C’est… la tradition.'],
        ['Connaissiez-vous bien Achille ?', 'Il venait lécher les cuillères. Sans son masque, personne ne le reconnaissait. Il adorait ça.']
      ],
      sign: 'M. Estève'
    },
    clue: c2('Margot dit n’avoir vu personne, mais elle ne veut pas qu’on regarde ses images. Les images (A08) montrent une malle.', 'Rien ; la caméra (A08) l’innocente.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de la clé à croissant', support: 'Notice clouée au dessous de piste',
    content: {
      org: 'DESSOUS DE PISTE — OUTILLAGE', ref: 'Outil n° 7',
      fields: [
        ['Objet', 'Clé à croissant, pour bloquer la piste en cas d’urgence'],
        ['Forme', 'Barre d’acier de 55 cm. Au bout, un **croissant de 5 cm d’ouverture**'],
        ['Masse', '2,8 kg'],
        ['Rangement', 'Au mur, sur sa silhouette. **Pointes du croissant vers la droite**'],
        ['Attention', 'L’engrenage est juste à côté du crochet. **Il mord.**']
      ],
      sign: 'I. Benhaddou', stamp: 'Piste — Orphéa'
    },
    clue: c2('La clé à croissant a un croissant de 5 cm, comme la blessure. Elle se range pointes vers la droite, tout près d’un engrenage dangereux.', 'Rien.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche du dessous de piste', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 3 — Dessous de piste — 31/12/2028, 21 h 20',
      plates: [
        { ill: 'or_dessous', params: { v: 1 }, caption: 'Photo 1 — Le tambour de soixante planches, contre le pilier. Une éclaboussure de sang est coupée en deux : une moitié sur le **pilier**, l’autre sur la **planche 24**. Au sol, de la **sciure rouge**.' },
        { ill: 'or_dessous', params: { v: 2 }, caption: 'Photo 2 — Le mur d’outils. La clé à croissant est **raccrochée à l’envers** : ses pointes regardent à gauche. Les ampoules sont éteintes : fouille à la lampe nécessaire (carte → Dessous de piste).' }
      ]
    },
    clue: c2('Du sang à cheval sur le pilier fixe et sur la planche 24 : le coup a eu lieu ici, quand cette planche passait devant le pilier. La clé à croissant a été raccrochée à l’envers.', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'letter', title: 'Le programme de danses', support: 'Papier donné à Solange Mirabel par Achille Beaudoin',
    content: {
      ref: 'Remis le 31/12/2028, à 18 h 05',
      lines: ['Pour Solange. Si je n’ose pas, compte les coups.', '1. La Valse des lampions — 2 coups', '2. Rue du Bal — 2 coups', '3. Java du chocolat — 7 coups', '4. Lune rousse — 2 coups', '5. Minuit moins une — 3 coups', '6. Tango des gants — 4 coups', '7. Polka des ours — 5 coups', '8. Grand galop — 1 coup', '9. Menuet du roi — 3 coups', '10. Slow d’Alaska — 6 coups', '11. Fandango du phare — 3 coups', '12. Boston du matin — 4 coups', 'Deux mots, Solange. Cinq lettres, puis sept.']
    },
    clue: c2('Douze danses, et un nombre de coups pour chacune : un message caché de deux mots, de cinq et sept lettres.', 'Rien.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'B', trio: 'interrogatoire', type: 'form', title: 'Fiche de la malle des Indes', support: 'Étiquette de transport de Casimir Lentz',
    content: {
      org: 'MATÉRIEL DE SCÈNE — C. LENTZ', ref: 'Malle dite « des Indes »',
      fields: [
        ['À quoi ça sert', 'Faire disparaître quelqu’un'],
        ['Taille', 'Un adulte y tient, genoux pliés'],
        ['Poids, vide', '**43 kg**'],
        ['Intérieur', 'Cuir rouge, fixé par des rangées de **petits clous**'],
        ['Rangée où', 'Dessous de piste, depuis 17 h 30, vide']
      ],
      sign: 'C. Lentz', stamp: 'Salon bleu'
    },
    clue: c2('La malle pèse 43 kg vide. Un adulte y tient, genoux pliés, et l’intérieur est garni de petits clous, comme les marques du dos (B01). Elle était sous la piste.', 'Rien.')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'book', title: 'Le guide du bal', support: 'Livret remis à chaque invité',
    content: {
      title: 'BIENVENUE AU PALAIS ORPHÉA', edition: 'Guide du bal masqué',
      intro: 'Gardez votre masque jusqu’à minuit. Après, tout le monde se reconnaît, et c’est souvent une surprise.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Pourquoi ai-je la tête qui tourne ?', 'C’est la piste. Elle fait **un tour par heure**. Dessous, un tambour de **soixante planches, numérotées de 0 à 59**, avance d’**une planche par minute**. Il part à **18 h pile, planche 0 devant le pilier**.'],
        ['Mes chaussures vont-elles se salir ?', 'Non : parquet ciré et tapis partout. **La sciure rouge**, qui boit l’huile des machines, **reste au dessous de piste, et nulle part ailleurs**.'],
        ['À quoi jouent les enfants, avec leur programme ?', 'Aux **douze coups** ! À côté de chaque danse, il y a un nombre de coups. **Comptez autant de lettres dans le titre, sans les espaces : gardez la dernière.** À la fin, vous lisez le mot secret.'],
        ['Comment marche la tombola ?', '**Monsieur Minuit tire un billet, Octave Delorme lit le numéro à voix haute.** Le reste de l’argent va aux enfants du foyer des Tilleuls.'],
        ['Peut-on parler à Monsieur Minuit ?', 'Oui. Il ne répondra pas.']
      ],
      footer: 'Code du téléphone de service prêté aux enquêteurs : TEL.'
    },
    clue: c2('La sciure rouge n’existe qu’au dessous de piste. La planche 24 passe devant le pilier à 18 h 24. Règle du jeu des douze coups. Achille tire le billet, Octave lit le numéro.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'interrogatoire', duo: 'A', type: 'table', title: 'Ligne de vie de la coupole', support: 'Enregistreur du harnais d’Idriss Benhaddou',
    content: {
      org: 'SÉCURITÉ — TRAVAIL EN HAUTEUR', title: 'HARNAIS N° 1 (I. BENHADDOU) — 31/12/2028',
      intro: 'L’enregistreur note quand le harnais est accroché, et s’il bouge. Il se règle sur l’empreinte du doigt de son porteur.',
      cols: ['Heure', 'État', 'Hauteur'],
      rows: [
        ['18:05', 'Accroché. Empreinte : I. Benhaddou', '22 m'],
        ['**18:24**', '**Accroché, en mouvement**', '**22 m**'],
        ['18:40', 'Accroché, en mouvement', '22 m'],
        ['19:12', 'Décroché', '22 m']
      ],
      notes: ['Objet du travail, écrit à la main : « Accrocher un truc à la lune. Ne pas regarder avant minuit !! »']
    },
    clue: c2('Idriss est attaché dans la coupole de 18:05 à 19:12, à douze minutes du dessous de piste. Il a menti sur son poste.', 'Idriss Benhaddou.')
  }
];
