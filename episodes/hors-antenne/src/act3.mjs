// Hors antenne — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Le chemin du retour »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const ORG = 'HÔTEL DE POLICE DE VALCROZE — GROUPE CRIME';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé du compte d’Olivier Castaing', support: 'Réquisition bancaire',
    content: {
      bank: 'CRÉDIT ARVERNE', title: 'Relevé de compte — septembre à novembre 2026',
      holder: 'M. Olivier CASTAING', account: 'Compte courant n° …3307',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['15/09', 'Virement — D. ROYER — « remboursement »', '4 000,00', ''],
        ['30/09', 'Virement reçu — STUDIO LUMEN SARL — « prestations »', '', '9 500,00'],
        ['15/10', 'Virement — D. ROYER — « remboursement »', '4 000,00', ''],
        ['15/11', 'Virement — D. ROYER — « remboursement »', '4 000,00', ''],
        ['20/11', 'Retrait d’espèces — distributeur rue des Tanneurs', '4 000,00', '']
      ],
      handNote: '',
      footer: 'Document établi sur réquisition du parquet de Valcroze.'
    },
    clue: c3('Castaing verse 4 000 € par mois à Royer depuis septembre, et retire 4 000 € en espèces le jour du rendez-vous ; il reçoit de l’argent de Studio Lumen.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal d’audit du serveur de diffusion', support: 'Extraction des sessions utilisateurs',
    content: {
      org: 'SERVEUR DE DIFFUSION — RADIO VALCROZE', title: 'SESSIONS DU POSTE PROG-2 (BUREAU DE LA PROGRAMMATION, 2e ÉTAGE) — 20/11/2026',
      cols: ['Heure', 'Événement', 'Utilisateur'],
      rows: [
        ['21:41:30', 'Ouverture de session', 'sbrunel'],
        ['22:48:02', 'Recherche dans les archives : « NB_2026-11-13 »', 'sbrunel'],
        ['23:24:10', 'Insertion manuelle : NB_2026-11-13_seg3.wav à 23:31:40', 'sbrunel'],
        ['23:49:55', 'Fermeture de session', 'sbrunel']
      ],
      notes: ['Aucune autre session sur PROG-2 depuis le mercredi 18/11.', 'La session ne peut s’ouvrir qu’au clavier du poste, dans le bureau.']
    },
    clue: c3('Sylvie Brunel est assise à PROG-2 de 21 h 41 à 23 h 49 ; elle cherche l’émission du 13 à 22 h 48 et insère le faux direct à 23:24:10.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Extrait du registre du commerce : Studio Lumen', support: 'Extrait Kbis et liste des clients',
    content: {
      org: 'GREFFE DU TRIBUNAL DE COMMERCE DE VALCROZE', title: 'STUDIO LUMEN SARL — EXTRAIT',
      cols: ['Rubrique', 'Information'],
      rows: [
        ['Création', '12/02/2023'],
        ['Siège', '7, allée des Tilleuls, Valcroze'],
        ['Gérant', 'Marc Castaing, né en 1952 (père d’Olivier Castaing)'],
        ['Salariés', 'Aucun'],
        ['Client unique (2023-2025)', 'Association Radio Valcroze : 186 000 € facturés'],
        ['Domicile d’Olivier Castaing (fichier des cartes grises)', '7, allée des Tilleuls, Valcroze']
      ],
      notes: ['Aucun matériel de numérisation déclaré.']
    },
    clue: c3('Studio Lumen est une coquille au nom du père de Castaing, domiciliée chez Castaing, payée 186 000 € par la radio.', 'Rien.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Courrier de la Région : contrôle des subventions', support: 'Lettre saisie au bureau du directeur',
    content: {
      from: ['RÉGION AUVERGNE-SUD', 'Direction de la culture', 'Service des aides aux médias'],
      to: ['M. Olivier CASTAING', 'Directeur', 'Association Radio Valcroze'],
      place: 'Clermont', date: 'le 3 novembre 2026',
      subject: 'Objet : contrôle sur pièces des subventions 2023-2025',
      body: [
        'Monsieur le Directeur,',
        'À la suite d’un signalement, nos services procéderont le **mardi 1er décembre 2026** à un contrôle sur pièces de l’emploi des subventions versées à votre association de 2023 à 2025, notamment pour le programme de numérisation des archives sonores.',
        'Nous vous remercions de tenir à notre disposition les factures, les livrables et les bons de commande correspondants.',
        'Veuillez agréer, Monsieur le Directeur, l’expression de nos salutations distinguées.'
      ],
      sign: 'La directrice de la culture'
    },
    clue: c3('Un contrôle des subventions est prévu le 1er décembre, « à la suite d’un signalement ».', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Perquisition au domicile d’Olivier Castaing', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 3 — Perquisition, 7 allée des Tilleuls — 21/11/2026, 16 h 20',
      plates: [
        { ill: 'hr_manteau', caption: 'Photo 1 — Manteau de laine bleu marine, dans l’entrée. **Le troisième bouton manque** : il reste un bout de fil bleu marine arraché. Les deux autres boutons sont en corne, de 22 mm.' },
        { ill: 'hr_manteau', params: { shoes: true }, caption: 'Photo 2 — Chaussures de ville à semelle lisse, poussière grise sur le bout et le talon.' }
      ]
    },
    clue: c3('Le manteau de Castaing a perdu un bouton de corne ; ses chaussures portent une poussière grise.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Expertise du fichier de 23 h 31', support: 'Rapport du laboratoire audio de la police scientifique',
    content: {
      org: 'POLICE SCIENTIFIQUE — SECTION AUDIO', ref: 'Scellé numérique n° 7', title: 'EXPERTISE DE L’ENREGISTREMENT DIFFUSÉ À 23:31:40',
      sections: [
        { h: 'Comparaison', p: ['Le son diffusé de 23:31:40 à 23:44:00 est **identique, à l’échantillon près**, au fichier archivé NB_2026-11-13_seg3.wav, enregistré le vendredi 13 novembre 2026 de 23:31 à 23:43.'] },
        { h: 'Bruit de fond', p: ['Crépitement régulier : **pluie sur la verrière du studio A**, absente de tout le direct du 20 novembre de 22 h à 23 h.'] }
      ],
      sign: 'Ingénieure E. Lavaud'
    },
    clue: c3('Le « direct » de 23 h 31 est, mot pour mot, l’émission du 13 novembre.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Rachid Benali, veilleur de nuit', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 15 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Rachid BENALI, 58 ans, veilleur de nuit'], ['Enquêteur', 'Brigadier N. Simon']],
      qa: [
        ['Avez-vous quitté l’accueil ?', 'Seulement pour accompagner Mme Vernet au studio A, de 23 h 20 à 23 h 26. Le studio était **vide** : Damien n’y était pas, le magazine passait. Elle a pris son écharpe sur le fauteuil, on est redescendus.'],
        ['Avez-vous vu le directeur revenir ?', 'Non. Il est parti à 22 h 31 par la grande porte. Je ne l’ai revu qu’à minuit vingt-cinq, quand je l’ai appelé.'],
        ['Et Mme Brunel ?', 'Elle est arrivée vers 21 h 40. Je l’ai vue partir à 23 h 52, pressée, sans dire bonsoir. D’habitude elle s’arrête toujours.'],
        ['Le standard a-t-il sonné ?', 'Un peu. Des auditeurs. Et le directeur, à 23 h 35, mais ça je l’ai dit à votre collègue.']
      ],
      sign: 'R. Benali'
    },
    clue: c3('Studio A vide à 23 h 22 ; Castaing jamais revu par l’entrée ; Brunel sort à 23 h 52, pressée ; appel de Castaing à 23 h 35.', 'Benali (au hall), Vernet (accompagnée).')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Élodie Vernet, romancière', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 14 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Élodie VERNET, 42 ans, romancière'], ['Enquêteur', 'Lt K. Haddad']],
      qa: [
        ['Comment s’est passée l’interview ?', 'Dans la bonne humeur. C’est un professionnel.'],
        ['Pourquoi être revenue ?', 'Mon écharpe, oubliée sur le fauteuil du studio A. Le taxi m’a ramenée à 23 h 19, le veilleur m’a accompagnée. Le studio était vide. J’ai trouvé ça bizarre, avec une émission en cours.'],
        ['Avez-vous croisé quelqu’un ?', 'Personne. En remontant l’escalier intérieur, il m’a semblé entendre une porte lourde claquer, plus haut, juste avant. C’est tout.'],
        ['Connaissiez-vous Damien Royer ?', 'Il avait éreinté mon livre en septembre. Je suis venue quand même. On fait ce métier.']
      ],
      sign: 'É. Vernet'
    },
    clue: c3('Vernet revient à 23 h 19 ; studio A vide ; une porte lourde claque plus haut vers 23 h 19-23 h 20 (la porte coupe-feu).', 'Vernet.')
  },
  {
    id: 'C09', act: 3, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'table', title: 'Messages entre Olivier Castaing et Sylvie Brunel', support: 'Réquisition à l’opérateur (SMS du 20/11/2026)',
    content: {
      org: 'OPÉRATEUR VALTEL — RÉQUISITION JUDICIAIRE', title: 'SMS ÉCHANGÉS ENTRE LE 06 39 98 10 46 ET LE 06 39 98 27 31 — 20/11/2026',
      cols: ['Heure', 'De', 'À', 'Message'],
      rows: [
        ['22:52', '06 39 98 10 46', '06 39 98 27 31', '« 23 h. Escalier. Ouvre. »'],
        ['22:53', '06 39 98 27 31', '06 39 98 10 46', '« Il est déjà monté avec le carton. »'],
        ['23:21', '06 39 98 10 46', '06 39 98 27 31', '« Passe le 13. »'],
        ['23:23', '06 39 98 27 31', '06 39 98 10 46', '« OK. »']
      ],
      notes: ['Titulaires (A06) : 06 39 98 10 46 = O. Castaing ; 06 39 98 27 31 = S. Brunel.']
    },
    clue: c3('À 22 h 52, Castaing demande à Brunel d’ouvrir l’escalier à 23 h ; à 23 h 21 il lui demande de « passer le 13 » : le faux direct.', 'Brunel n’a pas frappé : elle reçoit les ordres et reste à son poste.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Sylvie Brunel, programmation', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 16 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Sylvie BRUNEL, 44 ans, responsable de la programmation'], ['Enquêteur', 'Lt K. Haddad']],
      qa: [
        ['À quelle heure avez-vous quitté la radio ?', 'Vers 22 h. J’étais chez moi avant la fin de l’interview de Mme Vernet.'],
        ['Qui peut programmer l’automate ?', 'Moi, et le technicien en cas d’urgence. Mais pas depuis la régie : il faut être au bureau.'],
        ['Vos relations avec Olivier Castaing ?', 'Professionnelles. C’est mon directeur.'],
        ['Et avec Damien Royer ?', 'Il ne m’attendait jamais. Il ne m’écoutait pas non plus.']
      ],
      sign: 'S. Brunel'
    },
    clue: c3('Brunel prétend être partie vers 22 h ; seule elle programme l’automate, depuis le bureau.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de comparaison : bouton de corne', support: 'Fiche du laboratoire',
    content: {
      org: 'POLICE SCIENTIFIQUE — SECTION TRACES', ref: 'Scellé « bouton » (palier de secours) / scellé « manteau » (perquisition)',
      fields: [
        ['Objet', 'Bouton de corne, quatre trous, 22 mm'],
        ['Fil resté attaché', 'Laine bleu marine, extrémité arrachée'],
        ['Comparaison avec le manteau saisi', '**Identique** aux deux boutons restants (corne, 22 mm, même fil) ; l’arrachement du fil correspond'],
        ['Conclusion', 'Le bouton trouvé sur le palier de secours du 2e provient du manteau d’Olivier Castaing.']
      ],
      sign: 'Technicienne A. Roux'
    },
    clue: c3('Le bouton du palier de secours vient du manteau de Castaing.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Brouillon trouvé sur la clé USB de la victime', support: 'Document texte, clé USB (scellé « usb »)',
    content: {
      ref: 'Fichier « OC.txt » — modifié le 16/09/2026',
      lines: [
        'Olivier,',
        'Studio Lumen, 7 allée des Tilleuls. Ton adresse. Le nom de ton père.',
        '186 000 € de numérisation pour des bandes qui n’ont jamais quitté leurs cartons.',
        '4 000 par mois, le 15. Ou la Région reçoit le dossier.',
        'On se verra aux archives quand il faudra.'
      ]
    },
    clue: c3('Royer faisait chanter Castaing : 4 000 € par mois contre son silence sur Studio Lumen.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Journal du distributeur de boissons du 2e étage', support: 'Relevé du monnayeur',
    content: {
      addr: ['DISTRIBUTEUR — PALIER DU 2e ÉTAGE', 'Radio Valcroze'],
      lines: [['20/11 — 21:44', '1 thé — badge S. BRUNEL'], ['20/11 — 23:01:40', '2 cafés — badge D. ROYER'], ['20/11 — 23:49', '1 eau — badge S. BRUNEL']],
      pay: ['Paiement par badge du personnel'],
      footer: ['Relevé du 21/11']
    },
    clue: c3('À 23:01:40, Royer prend deux cafés avant d’entrer aux archives : il attend quelqu’un. Brunel est encore au 2e à 23 h 49.', 'Rien.')
  }
];
