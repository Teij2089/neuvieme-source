// La Nuit des Automates — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV dactylographié de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE SAINTE-AURÈLE', ref: 'PV n° 2027/0118 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Dimanche 21 février 2027'], ['Rédacteur', 'Maréchal des logis-chef Sophie Grandjean, OPJ'], ['Lieu', 'Musée Lacombe des automates, 3 place du Marché']],
      paras: [
        'À 6 h 58, nous recevons l’appel de Mme Josiane PETIT, agente d’entretien, signalant le corps de la conservatrice au pied de l’escalier de la mezzanine. Nous arrivons à 7 h 10. Le médecin de garde, le Dr Pierre FERRIÈRE, arrive à 7 h 25.',
        'Le corps de Mme Odile MARCHAL, 58 ans, repose sur le dos au pied de l’**escalier de pierre** (24 marches) qui mène à la mezzanine, la tête vers la première marche. Elle porte une robe de laine noire et un gilet. **Une seule blessure visible, au sommet du crâne.**',
        'Les marches, la rampe de fer et le palier de la mezzanine ne présentent **aucune trace**. La poussière déposée sur la rampe, au-dessus de la 12e marche, **n’est pas troublée**.',
        'Dans la poche du gilet : des lunettes de lecture pliées, **intactes**, et un mouchoir. Son **téléphone**, écran fendu, est retrouvé sous elle. **Son sac à main et son cahier de restauration**, que plusieurs invités l’ont vue porter pendant la soirée, **ne sont retrouvés nulle part** dans le musée.',
        'La **robe** présente, sur le flanc gauche, des **taches noires et grasses**. Les vêtements sont placés sous scellé et transmis à l’IML de Pontaurel.',
        'Le téléphone est confié à l’Analyste de la brigade pour extraction.'
      ],
      sign: 'MDL/C S. Grandjean'
    },
    clue: c1('Escalier sans aucune trace, poussière de la rampe intacte, lunettes intactes ; taches grasses sur la robe ; sac et cahier de restauration disparus ; téléphone à extraire.', 'Rien seul ; fragilise la chute.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin de garde', support: 'Formulaire médical rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi sur réquisition de la brigade de Sainte-Aurèle', hand: true,
      fields: [
        ['Nom et prénom', 'MARCHAL Odile, née le 11/06/1968'],
        ['Date et heure de l’examen', '21/02/2027 — 7 h 30'],
        ['Lieu', 'Pied de l’escalier de la mezzanine, musée Lacombe'],
        ['Constatations', 'Plaie unique au sommet du crâne. Rigidité installée.'],
        ['Heure estimée du décès', '**Entre minuit et 1 h** le 21/02 (fin du gala à 23 h 30).'],
        ['Cause apparente', 'Chute dans l’escalier après la soirée.'],
        ['Obstacle médico-légal', 'OUI — le parquet a requis le Dr Lemaire (IML)']
      ],
      sign: 'Dr P. Ferrière', stamp: 'Dr P. FERRIÈRE — Médecine générale — Sainte-Aurèle'
    },
    clue: c1('Le médecin de garde suppose la chute et cale l’heure sur la fin du gala, sans autre mesure.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique de l’escalier', support: 'Planche de l’identité judiciaire',
    content: {
      ref: 'Planche n° 1 — Identité judiciaire de Pontaurel — 21/02/2027, 8 h 05',
      plates: [
        { ill: 'am_escalier', params: { v: 1 }, caption: 'Photo 1 — L’escalier de la mezzanine vu d’en bas. **Aucune trace** sur les 24 marches de pierre ; la poussière de la rampe, à hauteur de la 12e marche, est intacte.' },
        { ill: 'am_escalier', params: { v: 2 }, caption: 'Photo 2 — Le palier de la mezzanine. Au fond, la **porte à code de la tour de l’horloge**, refermée. Sur le carrelage du palier, deux traînées sèches parallèles.' },
        { ill: 'am_cle', caption: 'Photo 3 — Dans la tour (visite rapide à 8 h 20, non fouillée) : la **clé de remontage** de l’horloge, accrochée à son clou, **anneau vers le bas**.' }
      ]
    },
    clue: c1('Escalier sans trace ; traînées sur le palier de la mezzanine ; clé de remontage raccrochée à l’envers.', 'La chute dans l’escalier.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du musée et durées de trajet', support: 'Plan d’évacuation annoté',
    content: {
      ref: 'Musée Lacombe des automates — plan d’évacuation, édition 2025',
      ill: 'am_plan',
      notes: [
        '**Rez-de-chaussée** : la Grande Salle des automates (gala), le vestiaire au pied de l’escalier de pierre, la loge du gardien à l’entrée principale.',
        '**1er étage** : la mezzanine, galerie vitrée qui domine la Grande Salle. Au bout, une **porte à code** ouvre sur les 14 marches de bois de la **tour de l’horloge** (salle du mécanisme).',
        '**Sous-sol** : l’**atelier de restauration** (porte à code), relié par un escalier de service à la mezzanine et à la **cour de service**.',
        'La **porte de la cour** a un digicode ; de l’intérieur, elle s’ouvre par un simple bouton.'
      ],
      table: {
        cols: ['Trajet', 'Durée à pied'],
        rows: [
          ['Grande Salle → mezzanine (escalier de pierre)', '1 min'],
          ['Mezzanine → tour de l’horloge', '1 min'],
          ['Atelier → tour (escalier de service, mezzanine)', '3 min'],
          ['Atelier → Grande Salle', '2 min'],
          ['Atelier → cour de service', '1 min'],
          ['Musée → café Le Balancier (place du Marché)', '3 min'],
          ['Musée → gare de Sainte-Aurèle', '8 min'],
          ['Péage de Pontaurel-Nord → cour du musée', '24 min en voiture']
        ]
      }
    },
    clue: c1('Durées de trajet : elles servent à toutes les exclusions et à la reconstitution.', 'Avec d’autres pièces : Yanis, Clémence, Ambert.')
  },
  {
    id: 'A05', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Journal des portes à code (tour, cour)', support: 'Extraction de la centrale d’accès',
    content: {
      org: 'CENTRALE D’ACCÈS — MUSÉE LACOMBE', title: 'JOURNAL DES PORTES — NUIT DU 20 AU 21/02/2027',
      intro: 'Chaque code est à deux chiffres. « Bouton » : ouverture de l’intérieur, sans code. La porte de l’atelier a son propre journal, saisi sur réquisition (acte II).',
      cols: ['Heure', 'Porte', 'Code', 'Sens'],
      rows: [
        ['19:42', 'Cour de service', '04', 'Entrée'],
        ['22:31', 'Tour de l’horloge', '01', 'Entrée'],
        ['22:36', 'Tour de l’horloge', '00', 'Entrée'],
        ['22:48', 'Tour de l’horloge', 'bouton', 'Sortie'],
        ['23:56', 'Cour de service', 'bouton', 'Ouverture intérieure'],
        ['00:06', 'Tour de l’horloge', '00', 'Entrée'],
        ['00:19', 'Tour de l’horloge', 'bouton', 'Sortie'],
        ['00:24', 'Cour de service', 'bouton', 'Ouverture intérieure'],
        ['00:41', 'Cour de service', 'bouton', 'Ouverture intérieure']
      ],
      notes: ['La porte de la cour n’enregistre aucun passage entre 19:42 et 23:56.', 'La porte de la tour se referme seule derrière chaque passage.']
    },
    clue: c1('Odile entre dans la tour à 22 h 31 et n’en ressort jamais avec son code ; quelqu’un entre avec le code de service à 22 h 36 et ressort à 22 h 48 ; on rouvre la tour à 00 h 06 ; la cour s’ouvre de l’intérieur à 23 h 56.', 'Yanis ne peut pas entrer par la cour avant 23 h 56.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Liste des codes et téléphones du personnel', support: 'Registre de l’administration du musée',
    content: {
      org: 'MUSÉE LACOMBE — ADMINISTRATION', title: 'CODES D’ACCÈS ET TÉLÉPHONES DU PERSONNEL (mise à jour du 2 janvier 2027)',
      cols: ['Code', 'Titulaire', 'Fonction', 'Téléphone'],
      rows: [
        ['01', 'Odile Marchal', 'Conservatrice', '06 39 98 11 58'],
        ['02', 'Romane Thiébaut', 'Régisseuse des collections', '06 39 98 22 35'],
        ['03', 'Bastien Kessler', 'Restaurateur (atelier)', '06 39 98 33 44'],
        ['04', 'Fernand Roux', 'Gardien de nuit', '06 39 98 44 66'],
        ['00', 'Code de service', 'Gardien, restaurateur, régisseuse', '—']
      ],
      notes: ['Le code de service 00 ouvre toutes les portes sauf l’atelier, qui n’accepte que les codes 01 et 03.', 'Note manuscrite en marge : « Le 00 a aussi été donné aux guides pour les visites du soir. À changer depuis 2019 ! — O. M. »']
    },
    clue: c1('Qui connaît le code 00 : gardien, restaurateur, régisseuse, et les guides (Yanis). Numéros du personnel.', 'Clémence, Delattre, Sabine, Ambert ne connaissent pas le code 00.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'audio', title: 'Mémo vocal extrait du téléphone de la victime', support: 'Transcription de l’extraction téléphonique',
    content: {
      ref: 'Téléphone d’Odile Marchal — application Dictaphone — fichier « Mémo 14 » — début : samedi 20/02/2027 à 22:39:12 — durée : 1 min 52 s — dernier fichier enregistré',
      lines: [
        { sp: 'Bruit', t: '[Un tic-tac lourd et régulier, très proche, couvre tout l’enregistrement. Un engrenage cliquette.]' },
        { sp: 'Odile Marchal', t: '… je l’ai ouverte devant les invités. La platine arrière. Le poinçon n’y est pas. Ce n’est pas le nôtre.' },
        { sp: 'Voix d’homme (basse, mal audible)', t: '… vous ne comprenez pas…' },
        { sp: 'Odile Marchal', t: 'Où est l’original ? Je dépose plainte lundi. Ce soir, je veux juste savoir.' },
        { sp: 'Voix d’homme', t: '… il est déjà à Genève.' },
        { sp: 'Bruit', t: '[À 1 min 48 s, le déclic sec d’un rouage, puis un bruit sourd. Ensuite, le tic-tac seul, puis un choc contre un plancher. L’enregistrement s’arrête.]' }
      ],
      voices: { 'Odile Marchal': { pitch: 1.15, rate: 1 }, 'Voix d’homme (basse, mal audible)': { pitch: 0.6, rate: 0.85 }, 'Voix d’homme': { pitch: 0.6, rate: 0.85 } }
    },
    clue: c1('Mémo commencé à 22:39:12, durée 1 min 52 s ; tic-tac et engrenage tout proches (mécanisme de l’horloge) ; un homme lui parle de « Genève » ; le téléphone tombe sur un plancher.', 'Rien seul.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Fernand Roux, gardien de nuit', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE SAINTE-AURÈLE', ref: 'Audition — dimanche 21/02/2027, 8 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Fernand ROUX, 66 ans, gardien de nuit du musée'], ['Enquêteur', 'MDL/C S. Grandjean']],
      qa: [
        ['Racontez votre soirée.', 'J’ai pris mon service à 19 h 42 par la cour. Jusqu’à 22 h 39 j’ai pointé les invités en retard sur la liste, à l’entrée. Après le gala, j’ai fermé la porte principale à 23 h 50.'],
        ['Quelqu’un a-t-il essayé d’entrer autrement ?', 'Oui. Vers 22 h 15, Yanis Belkacem, le guide qu’on a renvoyé, a sonné à la porte de la cour. Il voulait voir Mme Marchal. Je l’ai renvoyé, il est parti vers la place.'],
        ['Avez-vous fait votre ronde de minuit ?', 'Oui, à minuit, comme toujours. Tout était normal. Je n’ai rien vu, rien entendu.'],
        ['Qui connaît le code de service ?', 'Moi, M. Kessler, Mlle Thiébaut. Et les guides, avant. On ne l’a jamais changé.']
      ],
      sign: 'F. Roux'
    },
    clue: c1('Yanis est venu à la porte de la cour à 22 h 15 et a été renvoyé ; Roux pointe les invités jusqu’à 22 h 39 ; Roux affirme une ronde de minuit sans rien voir (alors que la tour s’ouvre à 00 h 06 et la cour à 23 h 56).', 'Roux est à l’entrée à 22 h 36.')
  },
  {
    id: 'A09', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Josiane Petit, agente d’entretien', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE SAINTE-AURÈLE', ref: 'Audition — dimanche 21/02/2027, 7 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Josiane PETIT, 52 ans, agente d’entretien'], ['Enquêteur', 'MDL/C S. Grandjean']],
      qa: [
        ['Comment l’avez-vous trouvée ?', 'Je suis arrivée à 6 h 50 pour débarrasser le gala. Elle était au pied de l’escalier, sur le dos. Je n’ai touché à rien.'],
        ['L’escalier était-il propre ?', 'Trop propre. Je ne l’avais pas fait samedi, il y avait de la poussière sur la rampe depuis la semaine dernière. Elle y est toujours.'],
        ['La clé de l’horloge ?', 'Je fais la poussière de la tour le samedi matin, après le remontage. M. Kessler raccroche toujours la clé l’anneau en haut. Ce matin, à 8 h 20, quand les gendarmes l’ont photographiée, elle pendait l’anneau en bas.'],
        ['Avez-vous remarqué autre chose pendant le gala ?', 'Vers 21 h 10, Mme Marchal s’est disputée avec sa fille au buffet. Fort. C’était une histoire d’argent.']
      ],
      sign: 'J. Petit'
    },
    clue: c1('Découverte à 6 h 50 ; poussière de la rampe ancienne ; la clé raccrochée autrement que d’habitude ; dispute mère-fille à 21 h 10.', 'Rien.')
  },
  {
    id: 'A10', act: 1, profile: 'terrain', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Programme du gala', support: 'Programme imprimé, annoté par la régie',
    content: {
      org: 'MUSÉE LACOMBE — SOIRÉE DE GALA', title: '« LE RETOUR DU JOUEUR DE DAMES » — SAMEDI 20 FÉVRIER 2027',
      cols: ['Heure', 'Moment', 'Qui'],
      rows: [
        ['19:00', 'Accueil des invités, vestiaire', 'Romane Thiébaut, Lison Ferrer (bénévole)'],
        ['21:15', 'Buffet', '—'],
        ['21:30', 'Démonstration du « Joueur de dames » (15 min)', 'Odile Marchal, Bastien Kessler'],
        ['22:00', 'Discours', 'Sabine Roche (Amis du musée), le maire'],
        ['22:35', 'Tirage de la tombola, sur l’estrade (15 min)', 'Arnaud Delattre, adjoint à la culture'],
        ['23:30', 'Fin de la soirée', '—']
      ],
      notes: ['Note de la régie : « Tombola tirée de 22 h 35 à 22 h 50, A. Delattre au micro du début à la fin. »', 'Note de la régie : « Table d’honneur : M. le maire, Mme Roche. »']
    },
    clue: c1('Démonstration à 21 h 30 ; Delattre sur l’estrade de 22 h 35 à 22 h 50 ; Sabine Roche à la table d’honneur.', 'Delattre (tombola 22 h 35 – 22 h 50).')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Article du Courrier du Lys (édition en ligne)', support: 'Capture d’écran',
    content: {
      masthead: 'LE COURRIER DU LYS', date: 'Dimanche 21 février 2027 — 11 h 02', issue: 'Édition en ligne',
      kicker: 'SAINTE-AURÈLE', headline: 'Drame au musée : la conservatrice chute dans l’escalier après le gala',
      standfirst: 'Odile Marchal, 58 ans, a été retrouvée ce matin au pied de l’escalier de pierre de la mezzanine. Selon nos informations, il s’agirait d’une chute accidentelle.',
      byline: 'Par Claire Fontanet',
      paras: [
        'Le gala de samedi soir devait célébrer le retour du « Joueur de dames », l’automate de 1774 restauré pendant un an par l’horloger Bastien Kessler. Il s’est achevé dans la consternation.',
        'Selon une source proche de l’enquête, la conservatrice aurait chuté **dans l’escalier de la mezzanine** en quittant le musée, tard dans la nuit. « Elle montait et descendait cet escalier dix fois par jour », confie une habituée.',
        'L’adjoint à la culture, Arnaud Delattre, a salué « une femme de passion ». La réouverture du musée est reportée.'
      ]
    },
    clue: c1('Dès 11 h, toute la ville sait que l’on parle d’une chute « dans l’escalier ».', 'Rien ; servira pour le second corps.')
  },
  {
    id: 'A12', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Fiche technique de l’horloge monumentale', support: 'Dossier d’inventaire du musée',
    content: {
      org: 'MUSÉE LACOMBE — INVENTAIRE', ref: 'Fiche HM-01', title: 'HORLOGE MONUMENTALE DE LA TOUR (1786)',
      sections: [
        { h: 'Mécanisme', p: ['Mouvement à poids, échappement à ancre, sonnerie des quarts. Le **tic-tac** du balancier et le **déclic du rouage des quarts** ne s’entendent qu’à l’intérieur de la salle du mécanisme : la porte isolée les étouffe complètement.', 'Le déclic du rouage est celui de la roue de rencontre, qui tourne en continu : il ne donne aucune heure. Seul l’horodatage d’un enregistrement le permet.'] },
        { h: 'Clé de remontage', p: ['Laiton plein, 1,2 kg, longueur 38 cm. **Tête ronde de 4 cm de diamètre.** Rangée au clou, à côté du mécanisme.', 'Remontage chaque samedi à 9 h par le restaurateur (fiche d’intervention).'] },
        { h: 'Sol', p: ['Parquet de chêne d’origine, **lattes étroites de 6 cm**, ciré à l’huile d’horlogerie par endroits sous le mécanisme.'] }
      ],
      sign: 'O. Marchal'
    },
    clue: c1('Le tic-tac et le cliquetis du rouage ne s’entendent que dans la tour ; clé de remontage à tête ronde de 4 cm ; parquet à lattes de 6 cm ; huile d’horlogerie sous le mécanisme.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'form', title: 'Fiche de prise en charge à l’IML', support: 'Formulaire de l’institut médico-légal',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE PONTAUREL', ref: 'Dossier 27-044 — réception du corps',
      fields: [
        ['Défunte', 'MARCHAL Odile'],
        ['Arrivée à l’IML', '21/02/2027 — 10 h 15'],
        ['Médecin légiste', 'Dr Hugo LEMAIRE (examen en appel vidéo avec la brigade, cet après-midi)'],
        ['Vêtements', 'Robe de laine noire : **taches noires grasses** sur le flanc gauche (scellé n° 1, prélèvement possible par la Légiste). Gilet gris.'],
        ['Objets', 'Lunettes de lecture (intactes), mouchoir.'],
        ['Observations à la réception', 'Une seule plaie, au sommet du crâne. Examen complet à faire.']
      ],
      sign: 'Dr H. Lemaire', stamp: 'IML DE PONTAUREL'
    },
    clue: c1('Taches grasses sur la robe à analyser ; une seule plaie ; l’autopsie se fera en appel vidéo.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'courrier', title: 'Contrat de restauration du « Joueur de dames »', support: 'Contrat signé, archives du musée',
    content: {
      from: ['MUSÉE LACOMBE DES AUTOMATES', '3, place du Marché', 'Sainte-Aurèle-sur-Lys'],
      to: ['M. Bastien KESSLER', 'Restaurateur d’automates', 'Atelier du musée'],
      place: 'Sainte-Aurèle', date: 'le 8 janvier 2026',
      subject: 'Objet : restauration de l’automate « Le Joueur de dames » (J.-B. Lacombe, 1774)',
      body: [
        'Monsieur,',
        'Le musée vous confie la restauration complète du « Joueur de dames », pour un retour prévu en février 2027.',
        'Article 4 : l’automate porte, gravé sur la **platine arrière**, le **poinçon « JBL 1774 »** de son auteur, Jean-Baptiste Lacombe. Toute pièce d’origine doit être conservée et documentée ; la platine arrière ne peut en aucun cas être remplacée.',
        'Article 7 : l’automate reste pendant toute la durée des travaux dans l’atelier du musée, sous votre seule responsabilité.',
        'Veuillez agréer, Monsieur, l’expression de nos salutations distinguées.'
      ],
      sign: 'Odile Marchal, conservatrice'
    },
    clue: c1('L’original porte le poinçon « JBL 1774 » sur sa platine arrière ; l’automate était sous la seule responsabilité de Kessler.', 'Rien.')
  }
];
