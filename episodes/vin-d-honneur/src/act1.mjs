// Vin d'honneur — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const LOC = 'GENDARMERIE NATIONALE — BRIGADE DE SAINT-AUBRAC';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV dactylographié de la gendarmerie',
    content: {
      org: LOC, ref: 'PV n° 2027/1187 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Dimanche 31 octobre 2027, 4 h 30'], ['Rédacteur', 'Adjudant Pierre Lamarque, OPJ (arrivé par le bateau des pompiers)'], ['Lieu', 'Château de Malbrune, douves sèches et tour de l’Horloge']],
      paras: [
        'Le pont étant fermé par la crue, nous débarquons sur l’île à 4 h 20. Le gardien, M. Gaspard ROUSSEL, nous conduit aux douves, où il a découvert le corps à 3 h 10.',
        'Le corps de M. Armand THÉVENET, 63 ans, expert en vins, invité, repose sur le dos au pied de la **tour de l’Horloge**, à la verticale de la galerie, quatorze mètres plus haut. Le **projecteur n° 3**, à côté de lui, est brisé. À son gousset, une montre ancienne est arrêtée à **2 h 40**.',
        'Dans la galerie : le parapet (1,05 m) vient d’être rejointoyé à la chaux, encore tendre. Le dessus du parapet ne porte **aucune trace de pied ni de genou**. Sur la face intérieure, à hauteur de reins, une **large trace de frottement**. Sur le rebord : **une flûte de champagne** et le téléphone de la victime.',
        'La porte de la tour est ouverte, la clé dans la serrure. Le brouillard couvrait les douves toute la nuit : personne n’a vu la chute.',
        'Le téléphone de la victime contient un message envoyé à **2 h 12** au marié, M. Maxence THIBAULT : « Rejoins-moi à la tour à 2 h 35. Il faut qu’on finisse cette conversation. » Un serveur a vu M. THIBAULT sortir de la tour vers 2 h 45. Il est consigné au 1er étage à 5 h.',
        'Nous filmons la galerie en panorama à 4 h 55, avant tout déplacement. Le corps est porté dans l’**orangerie**, fermée à clé.'
      ],
      sign: 'Adjudant P. Lamarque'
    },
    clue: c1('Chute de la galerie de l’Horloge ; montre arrêtée à 2 h 40 ; projecteur n° 3 brisé ; aucune trace d’escalade sur la chaux tendre, mais un frottement à hauteur de reins ; message de 2 h 12 au marié.', 'L’accident en montant sur le parapet, le suicide.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin des pompiers', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi sur l’île, pont fermé', hand: true,
      fields: [
        ['Nom et prénom', 'THÉVENET Armand, né le 08/03/1964'],
        ['Date et heure de l’examen', '31/10/2027 — 4 h 40'],
        ['Lieu', 'Château de Malbrune, douves sèches'],
        ['Constatations', 'Décès par chute d’une grande hauteur. Rapide.'],
        ['Heure estimée du décès', '**2 h 40**, d’après la montre. Il était vivant à 2 h 12 (message au marié) et vers 2 h 20 (vu dans la cour par Mme Carpentier).'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Étienne Vauclair (hôpital de Rochebrac), en appel vidéo dès que possible']
      ],
      sign: 'Méd. cne L. Ferrand', stamp: 'Service de santé des sapeurs-pompiers'
    },
    clue: c1('Le médecin reprend l’heure de la montre et s’appuie sur le message et sur un témoignage, sans autre mesure.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique de la galerie', support: 'Photos prises par l’adjudant Lamarque',
    content: {
      ref: 'Planche n° 1 — Tour de l’Horloge, galerie et douves — 31/10/2027, 4 h 55',
      plates: [
        { ill: 'vh_galerie', params: { v: 1 }, caption: 'Photo 1 — Le parapet : une flûte de champagne et, à côté, **un second rond humide**. La flûte qui l’a laissé n’est plus là.' },
        { ill: 'vh_galerie', params: { v: 2 }, caption: 'Photo 2 — Face intérieure du parapet : la chaux est frottée sur soixante centimètres, à hauteur de reins. Sur le dessus, aucune trace de pied ni de genou.' },
        { ill: 'vh_projecteur', caption: 'Photo 3 — Au pied de la tour, le projecteur n° 3, verre et lampe brisés par la chute.' }
      ]
    },
    clue: c1('Deux flûtes ont été posées sur le parapet, une seule reste ; la chaux est frottée à hauteur de reins, sans trace de pied sur le dessus.', 'Une chute en solitaire.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du château et durées de trajet', support: 'Plan remis aux prestataires du mariage',
    content: {
      ref: 'Château de Malbrune — plan des réceptions, saison 2027',
      ill: 'vh_plan',
      notes: [
        '**Rez-de-chaussée** : salle de bal (vestiaire à l’entrée), régie vitrée au fond, petit salon (photomaton), salon d’honneur, cuisine.',
        '**Cour d’honneur** : éclairée toute la nuit ; les fumeurs se tiennent sous le porche, face à la porte de la tour.',
        '**Tour de l’Horloge** : porte sur la cour, et **passage de la chapelle** depuis la salle de bal (réservé à la famille, fermé à clé). Escalier à vis de 71 marches jusqu’à la galerie.',
        '**Sous-sol et abords** : chai, douves sèches. Le pont est au bout de l’allée.'
      ],
      table: {
        cols: ['Trajet', 'Durée à pied'],
        rows: [
          ['Salle de bal → régie, petit salon ou salon d’honneur', '1 min'],
          ['Salle de bal → bas de la tour (par la cour ou par la chapelle)', '2 min'],
          ['Bas de la tour → galerie (escalier à vis)', '2 min'],
          ['Salle de bal ou régie → galerie', '4 min'],
          ['Petit salon (photomaton) → galerie', '5 min'],
          ['Pont → galerie', '6 min']
        ]
      }
    },
    clue: c1('Durées de trajet ; deux chemins mènent à la tour : la cour, sous les yeux des fumeurs, et le passage de la chapelle, réservé à la famille.', 'Avec d’autres pièces : Béatrice Thévenet, Gaspard Roussel.')
  },
  {
    id: 'A05', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Journal de la centrale d’alarme', support: 'Extraction de la centrale',
    content: {
      org: 'CENTRALE D’ALARME — CHÂTEAU DE MALBRUNE', title: 'CONTACT « PORTE DE LA TOUR DE L’HORLOGE » — NUIT DU 30 AU 31/10/2027',
      intro: 'Contact posé au pied de l’escalier à vis : on y passe, que l’on vienne de la cour ou de la chapelle. L’alarme était coupée pour la fête, mais les contacts restent enregistrés. Horloge interne en **temps universel (UTC)** : elle ne connaît ni l’heure d’été ni l’heure d’hiver.',
      cols: ['Heure UTC', 'Événement'],
      rows: [
        ['22:05:10', 'Ouverture'],
        ['22:19:40', 'Ouverture'],
        ['00:31:05', 'Ouverture'],
        ['00:36:40', 'Ouverture'],
        ['00:44:15', 'Ouverture'],
        ['01:20:30', 'Ouverture'],
        ['01:25:40', 'Ouverture'],
        ['01:36:20', 'Ouverture'],
        ['01:46:50', 'Ouverture'],
        ['02:18:00', 'Ouverture']
      ],
      notes: ['Heure légale en France = **UTC + 2** en heure d’été, **UTC + 1** en heure d’hiver. Le contact ne dit ni qui passe, ni dans quel sens.']
    },
    clue: c1('Trois allées et venues dans la tour : un premier groupe de 00:31 à 00:44, un deuxième de 01:20 à 01:25, un troisième de 01:36 à 01:46 UTC. La règle de conversion est donnée.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Proches, clés et téléphones', support: 'Annexe du dossier de l’organisatrice',
    content: {
      org: 'MARIAGE DIANE & MAXENCE — CHÂTEAU DE MALBRUNE', title: 'CONTACTS DE LA JOURNÉE, 30/10/2027',
      cols: ['Nom', 'Rôle', 'Clés', 'Téléphone'],
      rows: [
        ['Aurélien de Malbrune', 'Frère de la mariée, maître de cérémonie, gérant du domaine', 'Trousseau de famille (chapelle, chai)', '06 39 98 11 27'],
        ['Hugues de Malbrune', 'Père de la mariée', 'Trousseau de famille (chapelle, chai)', '06 39 98 60 18'],
        ['Diane de Malbrune', 'Mariée', '—', '06 39 98 52 63'],
        ['Maxence Thibault', 'Marié', '—', '06 39 98 47 09'],
        ['Armand Thévenet', 'Parrain du marié, chambre 5', 'Chambre 5', '06 39 98 09 74'],
        ['Béatrice Thévenet', 'Invitée, chambre 9', 'Chambre 9', '06 39 98 85 41'],
        ['Gaspard Roussel', 'Gardien', 'Toutes, dont la grosse clé de la tour', '06 39 98 72 36'],
        ['Solène Carpentier', 'Organisatrice, régie', 'Régie', '06 39 98 34 52']
      ],
      notes: ['Aussi présents : Enzo Marchetti, DJ (06 39 98 26 90) ; Capucine Vial, demoiselle d’honneur (06 39 98 43 77). En direct vidéo : Mme Odette Gagnon, grand-mère du marié, à Montréal (06 39 98 91 05). Téléphone fixe du château : 03 53 48 88 00.']
    },
    clue: c1('Seule la famille a la clé du passage de la chapelle ; la clé de la tour est chez le gardien ; numéros de chacun.', 'Rien seul.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'audio', title: 'Message vocal de la grand-mère du marié', support: 'Transcription d’un message reçu par Diane',
    content: {
      ref: 'Mme Odette Gagnon, à Montréal (Québec), message laissé après avoir suivi le bal en vidéo. Montréal est alors à UTC − 4.',
      lines: [
        { sp: 'Odette Gagnon', t: 'Mes petits, c’est Mamie Odette. J’ai mis ma belle robe pour vous regarder à l’ordinateur. Il fait encore samedi, chez moi !' },
        { sp: 'Odette Gagnon', t: 'Votre valse… Je l’ai suivie du début à la fin, je n’ai pas cligné des yeux. **À 20 h 40 à ma pendule**, vous tourniez encore tous les deux, sous le grand lustre. Je le sais, c’est l’heure de mes gouttes, et je ne les ai pas prises.' },
        { sp: 'Odette Gagnon', t: 'Dites au grand monsieur au micro qu’il a manqué son toast. On l’a attendu, nous aussi.' },
        { sp: 'Bruit', t: '[Un baiser sonore. Fin du message.]' }
      ],
      voices: { 'Odette Gagnon': { pitch: 1.2, rate: 0.88 } }
    },
    clue: c1('À 20 h 40 à Montréal, Diane et Maxence valsent tous les deux, en direct, sans interruption.', 'Diane de Malbrune et Maxence Thibault, une fois l’heure convertie.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Solène Carpentier, organisatrice', support: 'PV d’audition',
    content: {
      org: LOC, ref: 'Audition — dimanche 31/10/2027, 5 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Solène CARPENTIER, 34 ans, organisatrice du mariage'], ['Enquêteur', 'Adjudant P. Lamarque']],
      qa: [
        ['Quand avez-vous vu M. Thévenet pour la dernière fois ?', 'Vers **2 h 20, juste après le changement d’heure**. J’étais à la régie. Par la fenêtre, je l’ai vu traverser la cour, son téléphone à la main, vers la tour. Il marchait très bien.'],
        ['Êtes-vous sûre de l’heure ?', 'C’est mon métier. On venait de reculer toutes les horloges : on ne peut pas confondre.'],
        ['Avez-vous quitté la régie ?', 'Pas une minute, entre 2 h et 3 h.'],
        ['Que pensez-vous de cette mort ?', 'Il s’était disputé avec Maxence devant tout le monde. Je n’accuse personne. Je dis ce que j’ai vu.']
      ],
      sign: 'S. Carpentier'
    },
    clue: c1('L’organisatrice dit avoir vu Thévenet vivant après le changement d’heure, depuis la régie, qu’elle n’aurait pas quittée.', 'Rien.')
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'A', type: 'table', title: 'Relevé de l’opérateur : téléphone d’Armand Thévenet', support: 'Réquisition à l’opérateur',
    content: {
      org: 'OPÉRATEUR ALPITEL — RÉQUISITION JUDICIAIRE', title: 'LIGNE 06 39 98 09 74 (A. THÉVENET) — 30 ET 31/10/2027',
      intro: 'Heures du réseau, en temps universel (UTC).',
      cols: ['Heure UTC', 'Sens', 'Correspondant', 'Durée ou type'],
      rows: [
        ['30/10 16:52:10', 'Sortant', '03 53 48 51 40 (salle des ventes de Rochebrac)', 'Messagerie, 0:38'],
        ['30/10 23:26:05', 'Entrant', '06 39 98 85 41 (B. Thévenet)', '2:14'],
        ['31/10 01:12:30', 'Sortant', '06 39 98 47 09 (M. Thibault)', 'SMS'],
        ['31/10 01:31:20', 'Entrant', '06 39 98 47 09 (M. Thibault)', 'Non répondu'],
        ['31/10 01:35:10', 'Entrant', '06 39 98 47 09 (M. Thibault)', 'Non répondu']
      ],
      notes: ['Le téléphone affiche l’heure locale ; le réseau enregistre en UTC.']
    },
    clue: c1('Le SMS au marié part à 01:12:30 UTC ; Béatrice Thévenet a parlé deux minutes à son mari à 23:26:05 UTC.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Enzo Marchetti, DJ', support: 'PV d’audition',
    content: {
      org: LOC, ref: 'Audition — dimanche 31/10/2027, 5 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Enzo MARCHETTI, 29 ans, DJ'], ['Enquêteur', 'Adjudant P. Lamarque']],
      qa: [
        ['Comment s’est passé le changement d’heure ?', 'Je l’ai annoncé au micro. À trois heures, tout le monde a crié, et on est repartis pour deux heures. Une heure de fête gratuite !'],
        ['Que faisaient les mariés avant cette annonce ?', 'La valse, vers deux heures et demie. En direct pour la mamie de Maxence, au Canada. Ils ont dansé **sans s’arrêter** un bon quart d’heure, tout le monde autour.'],
        ['Et Mme Carpentier ?', '**De la valse jusqu’à l’annonce, elle était à côté de moi**, à la régie, le doigt sur le planning. Je ne pouvais pas monter le son sans son accord.'],
        ['Et après l’annonce ?', 'Après, j’ai pris ma pause. Je l’ai laissée seule.']
      ],
      sign: 'E. Marchetti'
    },
    clue: c1('Pendant la valse et jusqu’à l’annonce du changement d’heure, Solène Carpentier est à la régie à côté du DJ ; les mariés dansent sans s’arrêter.', 'Solène Carpentier (pour la chute), Diane de Malbrune, Maxence Thibault.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Article de La Dépêche de la Vernelle (édition en ligne)', support: 'Capture d’écran',
    content: {
      masthead: 'LA DÉPÊCHE DE LA VERNELLE', date: 'Dimanche 31 octobre 2027 — 10 h 15', issue: 'Édition en ligne',
      kicker: 'CRUE', headline: 'Mort d’un invité au mariage du château de Malbrune',
      standfirst: 'L’expert en vins Armand Thévenet est tombé de la tour de l’Horloge pendant la fête. Cent personnes sont bloquées sur l’île.',
      byline: 'Par Marc Estève',
      paras: [
        'Le pont de la Vernelle est fermé depuis samedi 22 h 15. La préfecture annonce sa **réouverture dimanche à 18 h**.',
        'La nuit était aussi celle du passage à l’heure d’hiver : **à 3 heures, il était 2 heures**. « On a fêté la même heure deux fois », raconte une invitée.',
        'Selon nos informations, le décès remonterait à 2 h 40. « J’étais au photomaton avec des amis, bande datée à l’appui, quand ce drame s’est produit », confie Aurélien de Malbrune, frère de la mariée et gérant du domaine. « Armand était un ami de nos vins. »'
      ]
    },
    clue: c1('Le pont rouvre à 18 h ; l’heure 2 h – 3 h a été vécue deux fois ; Aurélien de Malbrune avance de lui-même un alibi pour 2 h 40.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Examen de la montre à gousset', support: 'Rapport d’un horloger, sur photos',
    content: {
      org: 'EXPERTISE HORLOGÈRE — À LA DEMANDE DU PARQUET', ref: 'Scellé « montre »', title: 'MONTRE À GOUSSET, REMONTAGE MANUEL (VERS 1910)',
      sections: [
        { h: 'État', p: ['Balancier brisé net par un choc. Les aiguilles sont figées à **2 h 40** et une vingtaine de secondes. Le ressort était remonté : c’est bien la chute qui l’a arrêtée.'] },
        { h: 'Limite', p: ['Un cadran de douze heures, sans date. **Cette montre ne sait pas** s’il est 2 h 40 pour la première ou pour la deuxième fois. Rien n’indique non plus que son propriétaire l’avait remise à l’heure.'] }
      ],
      sign: 'Maître horloger F. Jacquet'
    },
    clue: c1('La montre s’arrête dans la chute, à 2 h 40 au cadran ; elle ne dit pas de quel 2 h 40 il s’agit.', 'Rien.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Gaspard Roussel, gardien', support: 'PV d’audition',
    content: {
      org: LOC, ref: 'Audition — dimanche 31/10/2027, 5 h', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Gaspard ROUSSEL, 59 ans, gardien'], ['Enquêteur', 'Adjudant P. Lamarque']],
      qa: [
        ['Comment avez-vous trouvé le corps ?', 'Je faisais ma ronde. Du côté de la tour, il manquait une lumière : le projecteur n° 3. Je suis descendu dans les douves avec ma lampe. Il était 3 h 10 à la nouvelle heure.'],
        ['Qui avait la clé de la tour ?', 'M. Thévenet. Je la lui ai prêtée **avant le changement d’heure**, vers 2 h 15. Il voulait voir l’horloge, au calme. Il m’a dit : « J’attends quelqu’un. »'],
        ['Où étiez-vous ensuite ?', 'Au pont, avec les pompiers, à regarder monter l’eau. Je suis revenu quand l’orchestre annonçait la nouvelle heure. Après, j’ai aidé en cuisine.'],
        ['L’horloge de la tour ?', 'J’étais monté l’arrêter à minuit passé, pour ne pas sonner deux fois deux heures. Je la relancerai demain.']
      ],
      sign: 'G. Roussel'
    },
    clue: c1('Thévenet a la clé de la tour dès 2 h 15, avant le changement d’heure, et il attend quelqu’un ; le projecteur n° 3 était éteint.', 'Rien seul.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Journal des éclairages extérieurs', support: 'Extraction de l’armoire des projecteurs',
    content: {
      org: 'ÉCLAIRAGE EXTÉRIEUR — CHÂTEAU DE MALBRUNE', title: 'ÉVÉNEMENTS DE LA NUIT DU 30 AU 31/10/2027',
      intro: 'L’armoire surveille chaque lampe. Heures en temps universel (UTC).',
      cols: ['Heure UTC', 'Événement'],
      rows: [
        ['16:30:00', 'Allumage : façade, cour, douves (projecteurs 1 à 4)'],
        ['21:14:50', 'Projecteur n° 1 : défaut fugitif, rétabli'],
        ['00:40:22', '**Projecteur n° 3 (douves, pied de la tour) : lampe brisée, circuit ouvert**'],
        ['05:45:00', 'Extinction générale']
      ],
      notes: ['Aucun autre défaut de lampe pendant la nuit.']
    },
    clue: c1('Le projecteur n° 3, brisé par la chute, s’éteint à 00:40:22 UTC : c’est l’heure exacte de la chute.', 'Rien seul ; date la chute avant le changement d’heure.')
  }
];
