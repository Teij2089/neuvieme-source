// Neige noire — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « La coupure »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const ORG = 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE BOURG-VALLIN';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé du compte de Claire Revel', support: 'Réquisition bancaire',
    content: {
      bank: 'BANQUE DES VALLÉES', title: 'Relevé de compte — octobre à décembre 2026',
      holder: 'Mme Claire REVEL', account: 'Compte courant n° …4471',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['15/10', 'Prélèvement — SOCIÉTÉ FINANCIÈRE DU LÉMAN — échéance impayée, rejet', '', ''],
        ['20/11', 'Virement reçu — GARCIN MONTAGNE PROMOTION — « indemnité promesse Védrel »', '', '150 000,00'],
        ['23/11', 'Virement — SOCIÉTÉ FINANCIÈRE DU LÉMAN — « solde de prêts »', '138 500,00', ''],
        ['02/12', 'Retrait d’espèces', '5 000,00', '']
      ],
      handNote: '',
      footer: 'Document établi sur réquisition du parquet de Bourg-Vallin.'
    },
    clue: c3('Le compte …4471 de la promesse est celui de Claire Revel ; les 150 000 € de Garcin y arrivent le 20/11 et repartent trois jours plus tard rembourser ses dettes.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'form', title: 'Bulletin de séjour de l’hôpital de Bourg-Vallin', support: 'Réquisition à l’hôpital',
    content: {
      org: 'HÔPITAL DE BOURG-VALLIN — SERVICE DE CHIRURGIE ORTHOPÉDIQUE', ref: 'Bulletin de situation',
      fields: [
        ['Patiente', 'REVEL Mathilde, née le 03/06/1959'],
        ['Séjour', '**Hospitalisée du 12 au 19 novembre 2026**'],
        ['Motif', 'Prothèse de hanche (intervention le 13/11/2026)'],
        ['Sorties pendant le séjour', 'Aucune. Patiente alitée jusqu’au 17/11.'],
        ['Lieu', 'Bourg-Vallin, 34 km de Pralcroix']
      ],
      sign: 'Le cadre de santé', stamp: 'Hôpital de Bourg-Vallin — admissions'
    },
    clue: c3('Le dimanche 15 novembre 2026, Mathilde Revel est alitée à l’hôpital de Bourg-Vallin : elle n’a pas pu signer à Pralcroix.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal complet du standard interne', support: 'Extraction de tous les postes',
    content: {
      org: 'STANDARD INTERNE — HÔTEL DU GRAND VÉDREL', title: 'TOUS LES APPELS ENTRE POSTES — 13/02/2027, 22 h 30 – 23 h 30',
      cols: ['Heure', 'De', 'Vers', 'Durée'],
      rows: [
        ['22:44:50', '**Poste 4 (bureau de direction)**', '**Poste 9 (atelier technique)**', '0:18'],
        ['22:48:20', 'Poste 31 (bar)', 'Poste 1 (réception)', '0:25'],
        ['22:50:02', 'Cabine d’ascenseur', 'Poste 1 (réception)', '0:30'],
        ['22:50:40', 'Poste 9 (atelier technique)', 'Poste 1 (réception)', '1:25'],
        ['22:59:30', '**Poste 9 (atelier technique)**', '**Poste 4 (bureau de direction)**', '0:10'],
        ['23:15:00', 'Poste 9 (atelier technique)', 'Poste 1 (réception)', '0:20'],
        ['23:22:10', 'Poste 21 (couloir des combles)', 'Poste 1 (réception)', 'Non décroché']
      ],
      notes: ['Les appels courts entre postes n’apparaissent pas dans l’extrait de la réception.']
    },
    clue: c3('Trois minutes avant la coupure, le bureau de direction appelle l’atelier 18 secondes ; une minute après le retour du courant, l’atelier rappelle le bureau.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Lettre de Me Faivre à Philippe Garcin', support: 'Courrier trouvé dans la serviette de la victime',
    content: {
      from: ['Me Bertrand FAIVRE', 'Avocat au barreau de Bourg-Vallin'],
      to: ['M. Philippe GARCIN', 'Garcin Montagne Promotion'],
      place: 'Bourg-Vallin', date: 'le 10 février 2027',
      subject: 'Objet : promesse de vente du Grand Védrel',
      body: [
        'Cher Monsieur,',
        'Vous me faites part de vos doutes sur la signature de Mme Mathilde Revel, que vous n’avez jamais rencontrée avant la signature, et sur le compte où l’indemnité a été versée.',
        'Si Mme Revel vous confirme ce week-end ne pas avoir signé, nous déposerons plainte **pour faux et usage de faux** et réclamerons la restitution immédiate des **150 000 €** à la personne qui les a encaissés.',
        'Appelez-moi à toute heure.'
      ],
      sign: 'B. Faivre'
    },
    clue: c3('Garcin comptait porter plainte pour faux et réclamer les 150 000 € à celle qui les avait encaissés.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Perquisition à l’appartement de Claire Revel', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 3 — Perquisition, logement de fonction de Claire Revel (2e) — 14/02/2027, 16 h 30',
      plates: [
        { ill: 'nn_perle', params: { v: 1 }, caption: 'Photo 1 — Sur la commode, dans une coupelle : **une seule boucle d’oreille**, une perle blanche sur un crochet d’or. L’autre manque.' },
        { ill: 'nn_perle', params: { v: 2 }, caption: 'Photo 2 — Une lampe frontale, sur le gilet de mohair rouge porté samedi soir.' }
      ]
    },
    clue: c3('Claire Revel n’a plus qu’une seule boucle d’oreille en perle ; elle possède une lampe frontale.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Expertise du message vocal', support: 'Rapport de la section audio de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — SECTION AUDIO ET SIGNAL', ref: 'Scellé numérique n° 3', title: 'EXPERTISE DU MESSAGE VOCAL DE P. GARCIN',
      sections: [
        { h: 'Bruit de fond', p: ['**Aucun ronflement de moteur** pendant tout le message. Le groupe électrogène, quand il tourne, s’entend dans tout le sous-sol (62 dB au local à skis, mesure de ce jour) : il était à l’arrêt.'] },
        { h: 'Événements', p: ['À 2 min 10 s : bip d’une serrure électronique du modèle de l’hôtel, puis la porte.', 'À 2 min 25 s : choc sourd ; à 2 min 26 s, objet métallique lourd qui roule. Plus aucune voix ensuite.'] }
      ],
      sign: 'Ingénieure M. Tissot'
    },
    clue: c3('Le message est enregistré pendant la coupure ; la serrure bipe à 22:51:20 et le coup tombe à 22:51:35.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Patrice Volland, veilleur de nuit', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 14/02/2027, 15 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Patrice VOLLAND, 61 ans, veilleur de nuit'], ['Enquêteur', 'Adjudante C. Marchal']],
      qa: [
        ['Avez-vous quitté le comptoir pendant la coupure ?', 'Jamais. J’avais l’ascenseur en ligne, puis Bruno.'],
        ['Avez-vous vu quelqu’un ?', 'Vers 22 h 50, une **lumière blanche** a passé la porte de l’escalier de service et elle est descendue. Une frontale, je pense. Je n’ai pas vu qui la portait. J’aurais dû le dire cette nuit.'],
        ['Et l’appel de Bruno ?', 'Il m’a décrit le tableau, les voyants, tout. Très calme. Trop calme pour une panne, maintenant que j’y pense.'],
        ['Qui vous a dit de faire la tournée des lampes à 23 h 18 ?', 'Bruno, au téléphone, à 23 h 15 : « Monte des lampes aux clients, je surveille. » Je suis monté.']
      ],
      sign: 'P. Volland'
    },
    clue: c3('Une frontale descend l’escalier de service vers 22 h 50 ; c’est Sarrazin qui envoie le veilleur dans les étages juste avant l’ouverture du coffre.', 'Patrice Volland.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Mathilde Revel, propriétaire', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 14/02/2027, 16 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Mathilde REVEL, 67 ans, propriétaire'], ['Enquêteur', 'Adjudante C. Marchal']],
      qa: [
        ['M. Garcin vous a-t-il parlé de la vente samedi soir ?', 'Non. Nous avons parlé de la neige. Je ne parle pas d’affaires après le dîner.'],
        ['Que faisiez-vous dans l’ascenseur avec Mme Delmas ?', 'Elle m’accompagnait chez moi. Elle venait me supplier de ne pas vendre à son patron. Elle travaille pour un concurrent, cette petite, ça se voit.'],
        ['Avez-vous signé une promesse de vente ?', 'Je ne veux pas répondre à cette question.'],
        ['Votre fille avait-elle des dettes ?', 'Ma fille a toujours tout réglé seule.']
      ],
      sign: 'M. Revel'
    },
    clue: c3('Mathilde Revel nie avoir parlé de la vente à Garcin, et refuse de dire si elle a signé ; Inès Delmas allait chez elle, en cachette de son patron.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de comparaison : la perle', support: 'Fiche du laboratoire',
    content: {
      org: 'GENDARMERIE NATIONALE — LABORATOIRE MOBILE', ref: 'Scellé « perle » (escalier de service) / scellé « boucle » (perquisition)',
      fields: [
        ['Objet', 'Perle de culture blanche, 8 mm, sur crochet d’or 18 carats'],
        ['État', 'Crochet tordu et ouvert, comme arraché'],
        ['Comparaison avec la boucle saisie', '**Identique** : même perle, même crochet, même poinçon du bijoutier'],
        ['Conclusion', 'La perle trouvée dans l’escalier de service est la boucle manquante de Claire Revel.']
      ],
      sign: 'Technicienne A. Roux'
    },
    clue: c3('La perle de l’escalier de service vient de la paire de Claire Revel.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Claire Revel, co-gérante', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 14/02/2027, 16 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Claire REVEL, 38 ans, co-gérante'], ['Enquêteur', 'Adjudante C. Marchal']],
      qa: [
        ['Où étiez-vous pendant la coupure ?', 'Au bar, avec nos clients. J’ai allumé des bougies. Je ne suis pas descendue au sous-sol de la soirée.'],
        ['La passe de service n° 2 ?', 'Elle a disparu de l’armoire à clés dans l’après-midi. N’importe qui a pu la prendre.'],
        ['La promesse de vente ?', 'Ma mère l’a signée, elle était d’accord. Elle ne s’en souvient plus, elle prend des médicaments depuis son opération.'],
        ['Le compte …4471 ?', 'Un compte de l’hôtel, je crois. Il faudrait voir avec notre comptable.']
      ],
      sign: 'C. Revel'
    },
    clue: c3('Claire Revel se dit au bar pendant la coupure, dit avoir perdu la passe n° 2 et prétend que sa mère a signé.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'report', title: 'Expertise de la signature', support: 'Rapport d’expertise en écriture',
    content: {
      org: 'EXPERTISE EN ÉCRITURES — COUR D’APPEL', ref: 'Promesse du 15/11/2026', title: 'COMPARAISON DE SIGNATURES',
      sections: [
        { h: 'Signature contestée', p: ['Tracé lent, hésitant, reprises : **imitation**. La signature n’est pas de la main de Mathilde Revel.'] },
        { h: 'Comparaison', p: ['Le « R » de « Revel » est bouclé par le bas, comme dans les fiches d’inventaire signées par **Claire Revel** ; la pente et la pression correspondent à son écriture.'] }
      ],
      sign: 'Expert J.-M. Laborde'
    },
    clue: c3('La signature de la promesse est une imitation, de la main de Claire Revel.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'courrier', title: 'Mise en demeure de la Société Financière du Léman', support: 'Lettre trouvée dans le bureau de direction',
    content: {
      from: ['SOCIÉTÉ FINANCIÈRE DU LÉMAN', 'Service du recouvrement'],
      to: ['Mme Claire REVEL', 'Hôtel du Grand Védrel', 'Pralcroix'],
      place: 'Genève', date: 'le 26 octobre 2026',
      subject: 'Objet : mise en demeure — prêts personnels n° 0091 et 0114',
      body: [
        'Madame,',
        'Malgré nos relances, les échéances de vos deux prêts restent impayées. Le montant dû s’élève à **138 500 €**.',
        'Faute de règlement avant le 30 novembre 2026, nous engagerons une procédure de saisie, notamment sur vos parts dans la société d’exploitation de l’Hôtel du Grand Védrel.',
        'Veuillez agréer, Madame, nos salutations distinguées.'
      ],
      sign: 'Le service du recouvrement'
    },
    clue: c3('Claire Revel devait 138 500 € avant le 30 novembre 2026, sous peine de saisie de ses parts dans l’hôtel.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Cahier de sortie des passes de service', support: 'Cahier de l’armoire à clés du bureau de direction',
    content: {
      addr: ['ARMOIRE À CLÉS — BUREAU DE DIRECTION', 'Hôtel du Grand Védrel'],
      lines: [['Passe n° 1', 'Veilleur de nuit (permanente)'], ['Passe n° 2', 'Sortie le 13/02 à 17:55 — C. REVEL — « état des chambres » — retour : —'], ['Passe n° 3', 'B. Sarrazin (permanente)']],
      pay: ['Saisi le 14/02/2027 à 16 h 30'],
      footer: ['Aucune déclaration de perte.']
    },
    clue: c3('La passe n° 2 est sortie au nom de Claire Revel à 17 h 55 et jamais rendue ; la passe n° 3 est celle de Bruno Sarrazin.', 'Rien.')
  }
];
