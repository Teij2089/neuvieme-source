// Vin d'honneur — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « L’heure de la chute »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const ORG = 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE ROCHEBRAC';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'HÔPITAL DE ROCHEBRAC — MÉDECINE LÉGALE', ref: 'Dossier 27-311 — examen externe guidé en vidéo', title: 'RAPPORT D’EXAMEN — THÉVENET Armand',
      sections: [
        { h: 'Lésions', p: ['Lésions d’une chute de grande hauteur, **en arrière, dos au vide**. Aucune trace de lutte prolongée, aucune autre blessure.'] },
        { h: 'Heure de la mort', p: ['Mort immédiate. Dans une douve à 5 °C, la température du corps ne permet qu’une fourchette large : une à quatre heures avant l’examen de 4 h 40.'] },
        { h: 'Position', p: ['**Le corps n’a pas été déplacé** avant l’arrivée de la gendarmerie.'] }
      ],
      sign: 'Dr É. Vauclair'
    },
    clue: c2('Il est tombé en arrière, dos au vide : on lui faisait face. Mort immédiate, corps non déplacé.', 'Le suicide, l’accident en se penchant.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Traces Wi-Fi du téléphone d’Armand Thévenet', support: 'Journal des bornes du château',
    content: {
      org: 'RÉSEAU WI-FI — CHÂTEAU DE MALBRUNE', title: 'APPAREIL « TÉLÉPHONE A. THÉVENET » — NUIT DU 30 AU 31/10/2027',
      intro: 'Chaque téléphone s’accroche à la borne la plus proche. Heures en temps universel (UTC).',
      cols: ['Heure UTC', 'Borne'],
      rows: [
        ['00:31:20', 'Tour — bas'],
        ['00:33:00', 'Tour — galerie'],
        ['00:43:50', 'Tour — bas'],
        ['00:46:10', 'Salle de bal'],
        ['00:53:10', '**Régie**'],
        ['01:12:30', 'Régie (envoi de données)'],
        ['01:20:50', 'Tour — bas'],
        ['01:22:40', 'Tour — galerie (jusqu’au matin)']
      ],
      notes: ['La borne « Régie » ne porte pas plus loin que la cabine vitrée.']
    },
    clue: c2('Après la chute, le téléphone redescend, traverse la salle de bal, entre à la régie à 00:53:10, y envoie le SMS à 01:12:30 et remonte à la galerie à 01:22:40 UTC.', 'Un message écrit par Thévenet lui-même.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Attestation de la cellule de crise', support: 'Courriel de la préfecture',
    content: {
      ref: 'Préfecture — cellule de crise « Vernelle » — dimanche 31/10/2027, 14 h 40 — heures de nos registres en UTC',
      lines: [
        'Appel du téléphone fixe du château (03 53 48 88 00), **M. Hugues de Malbrune, de 00:28 à 00:47**. Conversation enregistrée, sans interruption : il demande quand le pont rouvrira, puis nous raconte la crue de 1958.',
        'Équipe des pompiers au pont : **M. Gaspard Roussel est avec elle de 00:25 à 00:58**. Il figure sur la photo de l’échelle de crue prise à 00:41.',
        'Aucun bateau, aucun piéton n’a quitté l’île ni ne l’a rejointe avant 4 h 20, heure d’hiver.',
        'Pour le préfet, la permanencière, J. Aubert.'
      ]
    },
    clue: c2('Au moment de la chute (00:40:22 UTC), Hugues de Malbrune téléphone du salon d’honneur et Gaspard Roussel est au pont.', 'Hugues de Malbrune, Gaspard Roussel.')
  },
  {
    id: 'B04', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Maxence Thibault, le marié', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 31/10/2027, 14 h 25 (consigné au 1er étage)', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Maxence THIBAULT, 31 ans, professeur de musique'], ['Enquêteur', 'Adjudante-cheffe I. Moreau']],
      qa: [
        ['De quoi parliez-vous avec votre parrain à 1 h 30 ?', 'Il avait bu, je crois. Il m’a dit : « Tu ne sais pas dans quelle famille tu entres. » Je me suis fâché. C’était mon mariage.'],
        ['Avez-vous reçu son message ?', 'Oui, un peu après deux heures, les deuxièmes. J’ai été surpris. Armand ne m’écrivait jamais, il téléphonait. Et il m’appelait « filleul », toujours.'],
        ['Êtes-vous monté à la tour ?', 'Je suis allé jusqu’à la porte. J’ai appelé. **Je ne suis pas monté.**'],
        ['Vous héritez de lui ?', 'Je ne le savais pas. On me l’a appris ce matin.']
      ],
      sign: 'M. Thibault'
    },
    clue: c2('Le marié a reçu le message après le changement d’heure ; le ton ne ressemblait pas à son parrain ; il dit n’être pas monté.', 'Rien.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Béatrice Thévenet, épouse séparée', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 31/10/2027, 14 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Béatrice THÉVENET, 57 ans, restauratrice de tableaux'], ['Enquêteur', 'Adjudante-cheffe I. Moreau']],
      qa: [
        ['Avez-vous parlé à votre mari pendant la soirée ?', 'Non. Un signe de tête à l’église. Nous n’avions plus rien à nous dire.'],
        ['Où étiez-vous pendant la valse ?', 'Au petit salon, devant ce photomaton ridicule. Je ne voulais pas voir danser les gens heureux. J’ai fait une bande avec Capucine, puis une autre toute seule. Je suis restée là jusqu’au changement d’heure.'],
        ['M. Aurélien de Malbrune y était-il ?', 'Pendant la valse ? Non. Il est venu **plus tard, après le changement d’heure**. Deux fois, et la seconde avec toute une bande. Il criait : « Quelle heure est-il ? Tout le monde regarde l’heure ! »'],
        ['Votre mari avait-il des ennemis ?', 'Il disait la vérité sur les bouteilles. Cela en fait beaucoup.']
      ],
      sign: 'B. Thévenet'
    },
    clue: c2('Béatrice est au photomaton pendant la valse ; Aurélien n’y vient qu’après le changement d’heure, en faisant remarquer l’heure à tous.', 'Béatrice Thévenet (avec les bandes).')
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'table', title: 'Déroulé de la nuit, annoté par le DJ', support: 'Feuille de régie, écriture d’E. Marchetti',
    content: {
      org: 'MARIAGE DIANE & MAXENCE — RÉGIE', title: 'FEUILLE DE ROUTE — APRÈS MINUIT',
      cols: ['Heure', 'Prévu / réel'],
      rows: [
        ['2 h 30 (été)', 'Valse des mariés, direct Montréal. M. Aurélien confirme : toast au micro à 2 h 38.'],
        ['2 h 38 (été)', '**Toast de M. Aurélien : ABSENT.** On enchaîne sur la valse.'],
        ['2 h 50 (été)', 'Fin de la valse. M. Aurélien réapparaît sur la piste.'],
        ['2 h 53 (été)', '**M. Aurélien à la régie**, parle à Solène à voix basse. Toast reporté.'],
        ['3 h → 2 h', 'ANNONCE : heure d’hiver.'],
        ['2 h 10 (hiver)', 'Ma pause. Solène seule à la régie.'],
        ['2 h 22 (hiver)', 'Retour de pause. **Régie vide.** Solène revient vers 2 h 30, essoufflée.'],
        ['2 h 40 (hiver)', 'Soupe à l’oignon. M. Aurélien emmène tout le monde au photomaton.']
      ]
    },
    clue: c2('Aurélien manque son toast à 2 h 38, au premier passage, et arrive à la régie à 2 h 53 ; Solène est seule à la régie à 2 h 12, puis absente vers 2 h 22, au second passage.', 'Rien : contredit Aurélien de Malbrune et Solène Carpentier.')
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Journal du photomaton', support: 'Rouleau de contrôle de la borne',
    content: {
      addr: ['BORNE À PHOTOS « SOURIEZ »', 'Mariage Diane & Maxence — petit salon', 'Heure affichée sur les bandes'],
      lines: [['Bande n° 187 — B. Thévenet, C. Vial', '02:37'], ['Bande n° 189 — B. Thévenet, seule', '02:41'], ['Bande n° 196 — trois cousins', '02:56'], ['Bande n° 205 — A. de Malbrune, D. de Malbrune', '02:11'], ['Bande n° 214 — A. de Malbrune et cinq invités', '02:41'], ['Bande n° 221 — deux serveurs', '03:04']],
      pay: ['Les bandes sont numérotées dans l’ordre des prises'],
      footer: ['La borne passe seule à l’heure d’hiver.']
    },
    clue: c2('Deux bandes portent 02:41 : la n° 189 (Béatrice Thévenet), avant le changement d’heure, et la n° 214 (Aurélien), après. L’alibi d’Aurélien vaut pour le second 2 h 41.', 'Béatrice Thévenet.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'report', title: 'Examen de la flûte du parapet', support: 'Rapport du laboratoire mobile',
    content: {
      org: 'GENDARMERIE NATIONALE — LABORATOIRE MOBILE', ref: 'Scellé « flûte »', title: 'FLÛTE DE CHAMPAGNE ET TRACES DU PARAPET',
      sections: [
        { h: 'La flûte', p: ['Empreintes et trace de lèvres d’**Armand Thévenet**, et de lui seul. Au pied, l’étiquette à son nom, comme sur toutes les flûtes du mariage.'] },
        { h: 'Le second rond', p: ['Même diamètre, même vin. Une **deuxième flûte** a été posée à trente centimètres de la première, puis **emportée**. Son étiquette nominative permettrait de l’attribuer.'] }
      ],
      sign: 'Technicien R. Pasquier'
    },
    clue: c2('Thévenet a trinqué avec quelqu’un sur la galerie ; ce quelqu’un a emporté sa flûte, parce qu’elle portait un nom.', 'Rien seul.')
  },
  {
    id: 'B09', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal de la vidéo en direct du bal', support: 'Extrait de la plateforme de diffusion',
    content: {
      org: 'DIFFUSION PRIVÉE « POUR MAMIE ODETTE »', title: 'DIRECT DU 31/10/2027 — SALLE DE BAL',
      intro: 'Plan fixe, une seule caméra, sans coupure. Heures en temps universel (UTC).',
      cols: ['Heure UTC', 'À l’image'],
      rows: [
        ['00:30:40', 'Début. Les mariés entrent en piste.'],
        ['00:30:40 – 00:47:10', '**Valse : Diane et Maxence, visibles sans interruption.**'],
        ['00:38:05', 'Le DJ tend le micro. Personne ne le prend.'],
        ['00:47:10', 'Applaudissements, fin de la valse.'],
        ['00:49:40', 'Aurélien de Malbrune entre dans le champ, par le fond.'],
        ['00:52:30', 'Fin du direct.']
      ],
      notes: ['1 spectatrice connectée : O. Gagnon, Montréal.']
    },
    clue: c2('Diane et Maxence sont à l’image sans interruption de 00:30:40 à 00:47:10 UTC ; Aurélien n’apparaît qu’à 00:49:40.', 'Diane de Malbrune, Maxence Thibault.')
  },
  {
    id: 'B10', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Planche de l’escalier à vis', support: 'Planche de la brigade de recherches',
    content: {
      ref: 'Planche n° 2 — Tour de l’Horloge — 31/10/2027, 15 h 05',
      plates: [
        { ill: 'vh_escalier', params: { v: 1 }, caption: 'Photo 1 — Le bas de la tour : à gauche, la porte de la cour ; à droite, la petite porte du passage de la chapelle.' },
        { ill: 'vh_escalier', params: { v: 2 }, caption: 'Photo 2 — L’escalier à vis n’est pas éclairé. Fouille à la lampe nécessaire (carte → Tour de l’Horloge).' }
      ]
    },
    clue: c2('Deux portes au bas de la tour : la cour et la chapelle ; l’escalier est dans le noir.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de travaux du parapet', support: 'Carnet d’entretien du château',
    content: {
      org: 'CHÂTEAU DE MALBRUNE — CARNET DE TRAVAUX', ref: 'Tour de l’Horloge, galerie',
      fields: [
        ['Date', 'Vendredi 29/10/2027'],
        ['Travaux', 'Rejointoiement du parapet, **chaux naturelle et poudre de brique rose**'],
        ['Séchage', '72 heures. Ne pas s’appuyer : **ça tache, et ça ne part pas à la brosse**.'],
        ['Accès', 'Tour fermée aux invités jusqu’à mardi'],
        ['Observations', 'Prévenu M. Hugues, M. Aurélien et Mme Carpentier.']
      ],
      sign: 'G. Roussel', stamp: 'Gardiennage — Malbrune'
    },
    clue: c2('La chaux du parapet, teintée de brique rose, est encore tendre et tache tout vêtement qui la touche.', 'Rien seul.')
  },
  {
    id: 'B12', act: 2, profile: 'interrogatoire', duo: 'B', type: 'invoice', title: 'Facture de vente des magnums 1929', support: 'Copie trouvée dans la chambre 5',
    content: {
      company: 'DOMAINE DE MALBRUNE', addr: ['Château de Malbrune, Saint-Aubrac', 'Vendu à : Cercle des Amateurs de Rochebrac'], title: 'Vente privée du lundi 14 juin 2027',
      lines: [['12 magnums Château Malbrune 1929, mis en bouteille au château', '216 000,00'], ['Certificat d’authenticité : A. Thévenet, expert', 'inclus']],
      total: '216 000,00',
      notes: ['À verser au compte n° …7730.', 'Annotation au crayon, écriture d’Armand Thévenet : « J’ai certifié sur une bouteille d’origine. Combien en a-t-il fabriqué ensuite ? »']
    },
    clue: c2('Douze magnums « 1929 » vendus 216 000 € avec le certificat de Thévenet, payés sur un compte …7730 ; l’expert soupçonne une fabrication.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'scientifique', duo: 'B', type: 'letter', title: 'Carnet de dégustation d’Armand Thévenet', support: 'Carnet saisi dans la chambre 5',
    content: {
      ref: 'Carnet de moleskine — page du samedi 30/10/2027',
      lines: [
        '18 h 30, vin d’honneur. Magnum « 1929 » à la table des parrains. Joli. Fruité. Vingt ans, pas un de plus. C’est moi qui ai signé le certificat.',
        'Qui sait ? Hugues baisse les yeux. Le fils sourit.',
        '1 h 30 : j’ai tout gâché avec mon filleul, devant sa femme. Elle a entendu. Je m’excuserai demain.',
        'Tour, 2 h 30. Je lui laisse une chance de le dire lui-même. Sinon, mardi, j’écris à la salle des ventes.'
      ]
    },
    clue: c2('Thévenet a reconnu un faux 1929 au vin d’honneur ; Diane a entendu la dispute ; il a donné rendez-vous à quelqu’un à la tour à 2 h 30 pour lui laisser une chance d’avouer.', 'Rien.')
  }
];
