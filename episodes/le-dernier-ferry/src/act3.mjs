// Le Dernier Ferry — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Qui a ouvert la chambre froide ? »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Réquisitions téléphoniques : Bourhis et Le Du', support: 'Réponse des opérateurs à la réquisition judiciaire',
    content: {
      org: 'OPÉRATEURS ARMOR-MOBILE ET OCÉANE TÉLÉCOM — RÉPONSE À RÉQUISITION', title: 'Lignes 06 39 98 52 31 (L. BOURHIS) et 06 39 98 33 08 (E. LE DU), vendredi 15/01/2027',
      intro: 'Couverture des relais : **« Centre »** = criée, quai des Chalutiers, capitainerie. **« Gare »** = Bar des Marées, L’Écume, mairie, hôtel de l’Amirauté. **« Pointe du Phare »** = jetée et phare uniquement. **« Kerhuel »** = hameau de Kerhuel et la route de Kerval.',
      cols: ['Heure', 'Ligne', 'Événement', 'Correspondant / durée', 'Relais'],
      rows: [
        ['20:52', 'Bourhis', 'appel sortant', 'C. Bourhis — 0 min 40', 'Gare'],
        ['21:40', 'Le Du', 'données', '—', 'Kerhuel'],
        ['21:58', 'Bourhis', 'SMS reçu', 'C. Bourhis', 'Gare'],
        ['**22:21**', 'Bourhis', '**appel sortant**', '**E. Le Du — 2 min 10**', '**Centre**'],
        ['22:21', 'Le Du', 'appel entrant', 'L. Bourhis — 2 min 10', 'Kerhuel'],
        ['22:36', 'Bourhis', 'données', '—', 'Gare'],
        ['22:58', 'Le Du', 'données', '—', 'Centre'],
        ['23:13', 'Le Du', 'données', '—', 'Centre'],
        ['23:24', 'Le Du', 'données', '—', 'Centre'],
        ['23:40', 'Le Du', 'données', '—', 'Kerhuel'],
        ['00:12', 'Bourhis', 'données', '—', 'Gare'],
        ['01:14', 'Bourhis', 'données', '—', 'Ty-Glaz (domicile)']
      ]
    },
    clue: c3('Bourhis appelle Le Du à 22 h 21 depuis la zone du relais Centre (criée, quai), pas depuis le bar ; Le Du est chez lui à 22 h 21, puis à la criée de 22 h 58 à 23 h 24.', 'Le Du pour le coup de 22 h 14 (il est à Kerhuel).')
  },
  {
    id: 'C02', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Nadine Le Du', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0061', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendue', 'Nadine LE DU, 37 ans, épouse d’Erwan Le Du'], ['Date', '16/01/2027, 17 h 50']],
      qa: [
        ['Votre mari a-t-il regardé le match avec vous ?', 'Oui, depuis le début. À la mi-temps, il était de bonne humeur.'],
        ['Est-il sorti ?', 'Son téléphone a sonné pendant la deuxième mi-temps. Il est sorti dans le jardin pour répondre. Après, il ne regardait plus l’écran. Il est parti **juste après le deuxième but de Nantes**. Il a dit qu’un chalutier avait un problème de glace. Il a pris la Kangoo.'],
        ['À quelle heure est-il rentré ?', 'Vers minuit moins vingt. Il s’est douché tout de suite. Il n’a pas dormi.']
      ],
      sign: 'N. Le Du'
    },
    clue: c3('Le Du part à 22 h 40 (deuxième but, B08) avec la Kangoo, revient vers 23 h 40.', 'Le Du pour 22 h 14.')
  },
  {
    id: 'C03', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition d’Erwan Le Du', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0062', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Erwan LE DU'], ['Date', '16/01/2027, 18 h 05']],
      qa: [
        ['Votre femme dit que vous êtes sorti à 22 h 40.', 'Bon. Oui. Le *Kerlaz* m’avait appelé : il voulait de la glace pour son retour. Je suis allé en charger au quai. Je n’ai pas mis les pieds dans la criée.'],
        ['Qui vous a appelé à 22 h 21 ?', 'Un patron pêcheur, je ne sais plus lequel. Pour la glace.'],
        ['Où est votre clé des chambres froides ?', 'Sur mon trousseau. Il n’y en a qu’une.']
      ],
      sign: 'E. Le Du'
    },
    clue: c3('Il ment : le Kerlaz est à 38 milles au large (B11 + information de l’Analyste) ; l’appel de 22 h 21 vient de Bourhis (C01).', 'Rien.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'pv', title: 'Audition de Cécile Bourhis', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0063', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendue', 'Cécile BOURHIS, 45 ans, épouse de Loïc Bourhis, domiciliée à Ty-Glaz'], ['Date', '16/01/2027, 17 h 55']],
      qa: [
        ['À quelle heure votre mari est-il rentré ?', 'À 1 h 10. Il sentait la bière et la sueur.'],
        ['Ce matin ?', 'À 7 h 30, il a brûlé quelque chose dans le poêle du salon. **Sa veste de quart orange.** Il a dit qu’elle était déchirée, qu’elle ne valait plus rien. Elle était neuve.'],
        ['A-t-il des projets de voyage ?', 'Il m’a dit qu’il partait « pour affaires » en Irlande, ce soir. Il a fait sa valise à midi. Il ne part jamais en Irlande en janvier.']
      ],
      sign: 'C. Bourhis'
    },
    clue: c3('Bourhis brûle sa veste orange samedi 7 h 30 ; il part en Irlande ce soir.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Rapport de recherche de sang au luminol', support: 'Rapport de l’identité judiciaire',
    content: {
      org: 'IDENTITÉ JUDICIAIRE DE KERVAL', ref: 'Rapport n° IJ-27-008 — bureau de la direction et monte-charge', title: 'RECHERCHE DE TRACES DE SANG LATENTES (LUMINOL)',
      meta: [['Date', '16/01/2027, 17 h 20 – 17 h 50']],
      sections: [
        { h: 'Bureau de la direction', p: ['**Angle supérieur droit du coffre-fort** (hauteur 92 cm) : réaction positive intense, traces d’**essuyage circulaire** au chiffon. Sol au pied du coffre : traînée de 1,5 m vers la porte, essuyée.'] },
        { h: 'Couloir et monte-charge', p: ['Gouttes isolées sur le seuil du monte-charge et sur son plancher. Aucune trace dans l’escalier.'] },
        { h: 'Chambre froide n° 2', p: ['Aucune réaction (sol, étagère, porte).'] }
      ],
      sign: 'Tech. principal R. Guivarc’h'
    },
    clue: c3('Le crime a eu lieu dans le bureau, contre l’angle du coffre ; le corps est descendu par le monte-charge ; l’angle a été essuyé.', 'L’accident dans la chambre froide.')
  },
  {
    id: 'C06', act: 3, profile: 'terrain', duo: 'B', type: 'table', title: 'Journal du monte-charge', support: 'Export de l’automate du monte-charge',
    content: {
      org: 'ASCENSEURS ARMOR — CRIÉE DE PORT-ENNOR', title: 'Monte-charge MC-1 (rez-de-chaussée ↔ 1er étage), vendredi 15/01/2027',
      cols: ['Heure', 'Trajet', 'Appel depuis'],
      rows: [
        ['16:42', 'RDC → 1er', 'RDC'],
        ['17:05', '1er → RDC', '1er'],
        ['**23:04**', 'RDC → 1er', 'RDC'],
        ['**23:05**', '1er → RDC', '1er'],
        ['**23:12**', 'RDC → 1er', 'RDC'],
        ['**23:20**', '1er → RDC', '1er']
      ],
      notes: ['Aucun autre mouvement entre 17:05 et l’ouverture de samedi.']
    },
    clue: c3('Le monte-charge monte à 23 h 04, redescend à 23 h 05 (le corps), remonte à 23 h 12 et redescend à 23 h 20 (essuyage du coffre).', 'Rien seul.')
  },
  {
    id: 'C07', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'bank', title: 'Relevé de carte bancaire de Loïc Bourhis', support: 'Relevé transmis par la banque',
    content: {
      bank: 'CRÉDIT MARITIME D’ARMOR', title: 'Relevé des opérations par carte — du 15/01 au 16/01/2027',
      holder: 'M. Loïc BOURHIS — Marée Bourhis', account: 'Carte **** 5231',
      cols: ['Date', 'Heure', 'Commerçant', 'Montant €'],
      rows: [
        ['15/01', '22:01', 'Bar des Marées — Port-Ennor', '−42,00'],
        ['15/01', '22:34', 'Bar des Marées — Port-Ennor', '−48,50'],
        ['16/01', '09:12', 'Ennor Ferries — vente en ligne', '−189,00'],
        ['16/01', '11:40', 'Pharmacie du Port', '−12,30']
      ],
      footer: 'Opération du 16/01 à 09:12 : « Port-Ennor → Cork, 16/01, 19 h 30, aller simple, cabine ». '
    },
    clue: c3('Tournées à 22 h 01 et 22 h 34 ; billet aller simple pour Cork réservé samedi 9 h 12.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Laure Gourvès et billet de cinéma', support: 'Procès-verbal d’audition et billet agrafé',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0064', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendue', 'Laure GOURVÈS, 35 ans, infirmière, amie de Maëlys Cariou'], ['Date', '16/01/2027, 17 h 30']],
      qa: [
        ['Avec qui étiez-vous vendredi soir ?', 'Avec Maëlys, au Cinéphare. Elle est arrivée en courant, juste avant la séance de 21 h 45. Elle avait déjà son billet.'],
        ['Est-elle sortie pendant le film ?', 'Non, nous étions côte à côte. Le film a fini à 23 h 40. Nous avons bu un verre en face jusqu’à minuit et demi.']
      ],
      note: 'Billet agrafé : « CINÉPHARE KERVAL — Salle 3 — VEN 15/01/2027 — séance 21:45 — vendu le 15/01 à **21:28** — caisse 1 ».',
      sign: 'L. Gourvès'
    },
    clue: c3('Maëlys au Cinéphare de 21 h 28 à 0 h 30, à 12 min de la criée.', 'Maëlys Cariou.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Seconde audition de Maëlys Cariou', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0065', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Maëlys CARIOU'], ['Date', '16/01/2027, 18 h 10']],
      qa: [
        ['Votre badge entre au bureau à 21 h 06.', 'Oui. Je suis revenue. Le dossier « Pesées 2026 » était sur son bureau, je l’ai photographié. Armelle ne me disait rien ; je voulais savoir. Je suis repartie à 21 h 12, elle n’était pas là.'],
        ['Que contenait-il ?', 'La comparaison des pesées. Tous les lots M-07 à moins 12 %. Et une lettre pour les Affaires maritimes, datée de lundi. J’ai eu peur. Je ne voulais pas être mêlée à ça.'],
        ['Pourquoi avoir menti ?', 'Parce que j’ai pris des photos d’un dossier confidentiel la veille de sa mort. Vous m’auriez soupçonnée.']
      ],
      sign: 'M. Cariou'
    },
    clue: c3('Le dossier « Pesées 2026 » était au bureau à 21 h 12 ; il a disparu depuis.', 'Rien seul.')
  },
  {
    id: 'C10', act: 3, profile: 'terrain', duo: 'A', type: 'ticket', title: 'Duplicata de caisse du Bar des Marées', support: 'Duplicata imprimé par le patron',
    content: {
      shop: 'BAR DES MARÉES', addr: ['Quai des Chalutiers — Port-Ennor'],
      dt: 'VEN 15/01/2027 — DUPLICATAS',
      lines: [['22:01 TOURNÉE x7 — CB BOURHIS', '42,00'], ['22:34 TOURNÉE x7 — CB BOURHIS', '48,50'], ['00:58 FERMETURE CAISSE', '—']],
      total: '90,50', pay: ['Deux paiements carte **** 5231'], footer: ['Duplicata — sans valeur comptable'],
      note: 'Mot du patron, Pierrick Le Gall : « Entre les deux tournées, Loïc n’était pas là. Il est rentré par la porte du quai, en sueur, sans sa veste sur le dos — il la tenait roulée sous le bras. »'
    },
    clue: c3('Bourhis absent du bar entre 22 h 01 et 22 h 34 ; il revient par le quai, veste roulée sous le bras.', 'Rien seul.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', type: 'pv', title: 'Seconde audition de Patrice Kerdraon', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0066', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Patrice KERDRAON'], ['Date', '16/01/2027, 17 h 40']],
      qa: [
        ['Vos rondes de 22 h et de minuit ?', 'Je ne les ai pas faites. À 22 h 05, je suis parti faire le plein à la station. À 22 h 24, je me suis garé sur le parking du personnel et je me suis endormi.'],
        ['Avez-vous vu quelque chose ?', 'Les phares m’ont réveillé. **Vers 23 h, une Kangoo blanche, avec le logo de la criée**, s’est garée au portail des chambres froides. Elle est repartie vers 23 h 35. J’ai cru que la directrice faisait charger quelque chose.'],
        ['Pourquoi ne pas l’avoir dit ce matin ?', 'Parce qu’il aurait fallu dire que je dormais.']
      ],
      sign: 'P. Kerdraon'
    },
    clue: c3('Kerdraon voit la Kangoo blanche de la criée au portail des chambres froides de 23 h à 23 h 35.', 'Kerdraon (aveu de ses mensonges, rien de plus).')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Relevé opérateur de Marc-Antoine Delorme', support: 'Réponse à réquisition',
    content: {
      org: 'OCÉANE TÉLÉCOM — RÉPONSE À RÉQUISITION', title: 'Ligne 06 39 98 90 26 (M.-A. DELORME), vendredi 15/01/2027',
      cols: ['Heure', 'Événement', 'Correspondant / durée', 'Relais'],
      rows: [
        ['21:12', 'données', '—', 'Gare'],
        ['22:09', 'appel sortant', 'Mme Delorme — **38 min 12**', 'Pointe du Phare'],
        ['22:47', 'fin d’appel', '—', 'Pointe du Phare'],
        ['23:03', 'données', '—', 'Gare']
      ],
      notes: ['Le relais « Pointe du Phare » ne couvre que la jetée et le phare (voir C01).']
    },
    clue: c3('Delorme téléphone de 22 h 09 à 22 h 47 depuis la jetée, à 8 min de la criée.', 'Delorme.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'B', type: 'table', title: 'Liste des passagers du ferry de 19 h 30', support: 'Extrait transmis par Ennor Ferries',
    content: {
      org: 'ENNOR FERRIES — MV « ROSCANVEL »', title: 'Traversée Port-Ennor → Cork, samedi 16 janvier 2027, départ 19 h 30 — passagers enregistrés (extrait)',
      cols: ['Nom', 'Billet', 'Réservé le', 'Cabine'],
      rows: [
        ['ARZEL Soizic', 'aller-retour', '02/01', '118'],
        ['BOURHIS Loïc', '**aller simple**', '**16/01 à 09:12**', '214'],
        ['CARADEC Yves', 'aller-retour', '11/01', '—'],
        ['O’BRIEN Niamh', 'aller simple', '30/12', '305']
      ],
      notes: ['Embarquement des passagers à pied jusqu’à 19 h 10. Prochaine traversée : 6 avril.']
    },
    clue: c3('Bourhis a réservé un aller simple pour Cork samedi à 9 h 12.', 'Rien.')
  }
];
