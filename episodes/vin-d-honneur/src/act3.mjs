// Vin d'honneur — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « L’heure de trop »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const ORG = 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE ROCHEBRAC';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé du compte …7730', support: 'Réquisition bancaire',
    content: {
      bank: 'CRÉDIT DES COTEAUX', title: 'Relevé de compte — mai à juillet 2027',
      holder: 'M. Aurélien de MALBRUNE', account: 'Compte personnel n° …7730',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['12/05', 'Carte — ARTS GRAPHIQUES DU VAL — « impression étiquettes »', '1 180,00', ''],
        ['17/06', 'Virement reçu — CERCLE DES AMATEURS — « 12 magnums 1929 »', '', '216 000,00'],
        ['21/06', 'Virement — S. CARPENTIER — « organisation »', '43 200,00', ''],
        ['24/06', 'Virement — BANQUE AGRICOLE — « arriérés du domaine »', '165 000,00', '']
      ],
      handNote: '',
      footer: 'Document établi sur réquisition du parquet de Rochebrac.'
    },
    clue: c3('Le compte …7730 est celui d’Aurélien ; les 216 000 € y arrivent, un cinquième part à Solène Carpentier, le reste éponge les dettes du domaine.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'form', title: 'Analyse du magnum « 1929 »', support: 'Fiche du laboratoire',
    content: {
      org: 'LABORATOIRE D’ANALYSE DES VINS — ROCHEBRAC', ref: 'Magnum non débouché, table des parrains',
      fields: [
        ['Échantillon', 'Château Malbrune, étiquette « 1929 », magnum'],
        ['Mesure', 'Présence nette de **césium 137**, à travers le verre'],
        ['Ce que cela signifie', 'Cet élément n’existe dans l’air, donc dans le raisin, **que depuis les essais nucléaires, après 1945**.'],
        ['Conclusion', '**Ce vin ne peut pas être de 1929.** Vendange récente, vraisemblablement après 2000.'],
        ['Bouchon', 'Vieilli au thé.']
      ],
      sign: 'Dr S. Kervella', stamp: 'Laboratoire agréé'
    },
    clue: c3('Le vin contient du césium 137 : il est postérieur à 1945. Le magnum « 1929 » est un faux.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Messages effacés de l’application de régie', support: 'Restauration depuis le serveur',
    content: {
      org: 'APPLICATION « RÉGIE+ » — MARIAGE DU 30/10/2027', title: 'MESSAGES PRIVÉS EFFACÉS, RESTAURÉS',
      intro: 'Messages supprimés à 03:22 UTC depuis les deux téléphones. Heures en temps universel (UTC).',
      cols: ['Heure UTC', 'De', 'À', 'Message'],
      rows: [
        ['00:51:30', '**A. de Malbrune**', '**S. Carpentier**', '« J’arrive à la régie. Fais sortir Enzo. »'],
        ['00:58:05', 'S. Carpentier', 'A. de Malbrune', '« On a une heure de plus. Je m’en occupe. »'],
        ['01:27:10', 'S. Carpentier', 'A. de Malbrune', '« C’est fait. Il va monter. À 2 h 40, sois au photomaton, avec du monde. »'],
        ['01:42:00', 'A. de Malbrune', 'S. Carpentier', '« Bande imprimée. »']
      ],
      notes: ['Le serveur garde les messages trente jours, même effacés.']
    },
    clue: c3('Dix minutes après la chute, Aurélien court à la régie ; Solène promet de s’occuper de « l’heure de plus », attire le marié et envoie Aurélien au photomaton.', 'Rien.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Lettre d’Armand Thévenet à la salle des ventes', support: 'Lettre non postée, trouvée dans son manteau',
    content: {
      from: ['Armand THÉVENET', 'Expert en vins anciens'],
      to: ['Salle des ventes de Rochebrac', 'À l’attention de la direction'],
      place: 'Malbrune', date: 'le 30 octobre 2027',
      subject: 'Objet : retrait de mon certificat — Château Malbrune 1929',
      body: [
        'Madame, Monsieur,',
        'Je retire le certificat signé en juin. La bouteille que l’on m’avait présentée était authentique. Celles que l’on a vendues ne le sont pas.',
        'Je déposerai plainte **mardi 2 novembre** pour tromperie et demanderai la saisie du chai. Les acheteurs devront être remboursés des **216 000 €**.',
        'J’aurais préféré que le vendeur vous l’écrive lui-même. Je lui en laisse la chance cette nuit.'
      ],
      sign: 'A. Thévenet'
    },
    clue: c3('Thévenet allait porter plainte mardi, faire saisir le chai et rembourser les 216 000 €, sauf si le vendeur avouait cette nuit-là.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Perquisition chez Aurélien de Malbrune', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 3 — Appartement d’Aurélien de Malbrune — 31/10/2027, 16 h 30',
      plates: [
        { ill: 'vh_jaquette', params: { v: 1 }, caption: 'Photo 1 — Derrière l’armoire, roulée en boule : la **jaquette grise** du maître de cérémonie. Les deux avant-bras sont tachés de blanc rosé.' },
        { ill: 'vh_jaquette', params: { v: 2 }, caption: 'Photo 2 — Dans sa poche : une **étiquette de flûte** à son nom, décollée et pliée en quatre.' }
      ]
    },
    clue: c3('La jaquette d’Aurélien, cachée, porte des taches blanc rosé aux avant-bras ; l’étiquette de sa flûte est dans la poche.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Expertise du téléphone de la victime', support: 'Rapport de la section numérique de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — SECTION NUMÉRIQUE', ref: 'Scellé « téléphone »', title: 'EXPERTISE DU TÉLÉPHONE D’A. THÉVENET',
      sections: [
        { h: 'Déverrouillage', p: ['Depuis trois ans, M. Thévenet ouvre ce téléphone **avec son empreinte**. À 01:11:50 UTC, il est ouvert **par le code** (1-9-2-9), après deux essais manqués.'] },
        { h: 'Le message', p: ['Texte tapé en vingt secondes, sans faute. Dans tous ses autres messages à M. Thibault, la victime écrit « filleul ». Pas ici.', 'Ce n’est vraisemblablement **pas M. Thévenet** qui a écrit ce message.'] }
      ],
      sign: 'Capitaine L. Tran'
    },
    clue: c3('Le SMS de 01:12:30 UTC a été tapé par quelqu’un d’autre, qui a ouvert le téléphone avec le code.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Capucine Vial, demoiselle d’honneur', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 31/10/2027, 15 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Capucine VIAL, 28 ans, demoiselle d’honneur'], ['Enquêteur', 'Adjudante-cheffe I. Moreau']],
      qa: [
        ['Où étiez-vous après le changement d’heure ?', 'Sous le porche, à fumer, de 2 h 05 à 2 h 35, les nouvelles. On voit toute la cour.'],
        ['Avez-vous vu M. Thévenet traverser vers 2 h 20 ?', 'Non. À cette heure-là, il n’y a eu **que Solène**. Elle marchait vite, **un téléphone dans chaque main**. Elle est entrée dans la tour et elle est ressortie cinq minutes après.'],
        ['Et ensuite ?', 'Maxence, un peu après 2 h 35. Le pauvre. Il cherchait son parrain.'],
        ['Et avant le changement d’heure, pendant la valse ?', 'J’étais au photomaton avec Béatrice, puis sous le porche dès 2 h 40. M. Aurélien ? Je ne l’ai jamais vu dans la cour. S’il est allé à la tour, ce n’est pas par là.']
      ],
      sign: 'C. Vial'
    },
    clue: c3('Vers 2 h 20 (hiver), ce n’est pas Thévenet mais Solène qui va à la tour, un téléphone dans chaque main ; Aurélien n’a pas traversé la cour pendant la valse.', 'Rien : contredit Solène Carpentier.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Hugues de Malbrune, châtelain', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 31/10/2027, 16 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Hugues de MALBRUNE, 68 ans, propriétaire du château'], ['Enquêteur', 'Adjudante-cheffe I. Moreau']],
      qa: [
        ['Aviez-vous un doute sur les vins vendus par votre fils ?', 'Jamais le moindre. Un Malbrune ne vend pas de faux.'],
        ['Reste-t-il des 1929 dans votre cave ?', 'Il en restait **une**. Mon père l’avait couchée pour le mariage d’une de ses petites-filles.'],
        ['Une seule ? Votre fils en a vendu douze.', 'Je… il a dû en retrouver. Demandez-lui.'],
        ['Qui a la clé du passage de la chapelle ?', 'Mon fils et moi. Moi, j’étais au téléphone avec la préfecture.']
      ],
      sign: 'H. de Malbrune'
    },
    clue: c3('Il ne restait qu’un seul magnum 1929 au château ; seuls Hugues et Aurélien ont la clé du passage de la chapelle.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de comparaison : la chaux', support: 'Fiche du laboratoire',
    content: {
      org: 'GENDARMERIE NATIONALE — LABORATOIRE MOBILE', ref: 'Scellé « jaquette » / prélèvement « parapet »',
      fields: [
        ['Prélèvement 1', 'Taches des avant-bras de la jaquette grise'],
        ['Prélèvement 2', 'Joints du parapet de la galerie de l’Horloge'],
        ['Comparaison', '**Identique** : même chaux, même poudre de brique rose, même degré de séchage'],
        ['Conclusion', 'La personne qui portait cette jaquette s’est appuyée des deux avant-bras sur le parapet, dans la nuit du mariage.']
      ],
      sign: 'Technicien R. Pasquier'
    },
    clue: c3('La jaquette d’Aurélien a touché le parapet de la galerie pendant la nuit.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Aurélien de Malbrune, gérant du domaine', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 31/10/2027, 16 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Aurélien de MALBRUNE, 37 ans, gérant du domaine'], ['Enquêteur', 'Adjudante-cheffe I. Moreau']],
      qa: [
        ['Où étiez-vous à 2 h 40 ?', 'Au photomaton, avec cinq invités. La bande est datée : 2 h 41. Je ne suis pas monté à la tour de la nuit.'],
        ['Votre toast de 2 h 38 ?', 'Reporté. J’étais ému. J’ai pris l’air.'],
        ['Où est votre jaquette grise ?', 'On a renversé du vin dessus. Je l’ai donnée à nettoyer.'],
        ['Vos magnums 1929 ?', 'Authentiques. Un lot oublié, au fond de la cave. Armand les avait certifiés lui-même.']
      ],
      sign: 'A. de Malbrune'
    },
    clue: c3('Aurélien invoque la bande de 2 h 41, nie être monté à la tour et maintient que ses 1929 sont authentiques.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'report', title: 'Expertise de l’étiquette « 1929 »', support: 'Rapport d’une historienne de l’imprimerie',
    content: {
      org: 'EXPERTISE EN IMPRIMÉS ANCIENS', ref: 'Étiquette du magnum « 1929 »', title: 'COMPARAISON AVEC UNE ÉTIQUETTE D’ORIGINE',
      sections: [
        { h: 'Le texte', p: ['L’étiquette porte : « Mis en bouteille au château — **24615 Saint-Aubrac** ». Les codes postaux à cinq chiffres n’existent en France **que depuis 1972**.'] },
        { h: 'Le papier', p: ['Impression numérique récente, papier neuf jauni au four. L’étiquette d’origine de 1929 porte seulement « Saint-Aubrac, par Rochebrac ».'] }
      ],
      sign: 'Mme V. Lanthier'
    },
    clue: c3('Une étiquette de « 1929 » avec un code postal à cinq chiffres, créé en 1972 : elle est fausse.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'courrier', title: 'Lettre de l’imprimeur', support: 'Courrier trouvé dans le bureau du domaine',
    content: {
      from: ['ARTS GRAPHIQUES DU VAL', 'Imprimeur à Rochebrac'],
      to: ['M. Aurélien de MALBRUNE', 'Domaine de Malbrune', 'Saint-Aubrac'],
      place: 'Rochebrac', date: 'le 10 mai 2027',
      subject: 'Objet : votre commande n° 2027-318',
      body: [
        'Monsieur,',
        'Vos **soixante étiquettes « Château Malbrune 1929 »**, papier vieilli, sont prêtes, ainsi que le rouleau de collerettes.',
        'Comme convenu, nous avons repris le texte de votre étiquette actuelle en changeant l’année. Vous nous avez précisé qu’il s’agissait d’un décor de théâtre : nous vous en donnons acte.',
        'Avec nos salutations les meilleures.'
      ],
      sign: 'Le service des commandes'
    },
    clue: c3('En mai 2027, Aurélien a fait imprimer soixante étiquettes « 1929 » en papier vieilli.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Carnet du vestiaire', support: 'Souche n° 61',
    content: {
      addr: ['VESTIAIRE — SALLE DE BAL', 'Mariage Diane & Maxence'],
      lines: [['Souche n° 61', 'A. de Malbrune'], ['Dépôt', '2 h 46, AVANT le changement d’heure — une jaquette grise'], ['Retrait', '2 h 47 — un blazer bleu marine'], ['Note de l’hôtesse', '« Manches toutes blanches. Il dit : surtout, ne brossez pas. »'], ['Jaquette reprise', '3 h 30 (nouvelle heure)']],
      pay: ['Saisi le 31/10/2027 à 16 h'],
      footer: ['Aucune tache de vin signalée.']
    },
    clue: c3('Six minutes après la chute, Aurélien se débarrasse de sa jaquette aux manches blanches et repart en blazer.', 'Rien.')
  }
];
