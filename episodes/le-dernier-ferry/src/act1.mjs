// Le Dernier Ferry — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV dactylographié de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0041 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Samedi 16 janvier 2027'], ['Rédacteur', 'Adjudant Yann Le Bihan, OPJ'], ['Lieu', 'Criée de Port-Ennor, quai des Chalutiers']],
      paras: [
        'À 5 h 46, nous recevons l’appel de M. Joël PENVEN, porteur à la criée, signalant le corps de la directrice dans la chambre froide n° 2. Nous arrivons à 6 h 02. Le médecin de garde, le Dr Gwenaël SALAÜN, arrive à 6 h 20. Le Dr Anne ROPARS, médecin légiste de l’IML de Kerval, requise par le parquet, était déjà sur place à 6 h 00 : elle venait pour une autre affaire au port.',
        'La **chambre froide n° 2** (CF2) mesure 4 × 5 m. Son thermomètre mural indique **2,0 °C**. La porte isotherme s’ouvre de l’extérieur par une poignée à levier. **Côté intérieur, la poignée de sécurité manque** : la platine de fixation est vide, ses quatre trous de vis sont visibles. **Aucune vis n’est retrouvée à l’intérieur de la chambre.**',
        'Le corps de Mme Armelle QUÉRÉ, 52 ans, directrice de la criée, est assis au sol, adossé à une étagère d’inox, jambes allongées. Elle porte un tailleur bleu marine et un gilet, sans manteau. **Contusion à la tempe droite.** Aucune trace de sang visible au sol ni sur l’étagère.',
        'Sur les épaules et le dos du gilet, **quelques fibres orange** sont prélevées et placées sous scellé n° 1 (à analyser).',
        'Le sac à main de la victime, avec son trousseau (dont la clé des chambres froides), et son téléphone portable sont retrouvés au **bureau de la direction, au 1er étage**. Le téléphone affiche un SMS automatique reçu à **23 h 09** : « ALARME CF2 — porte ouverte depuis plus de 3 minutes ».',
        'Le bureau de la direction est mis sous scellé pour examen par l’identité judiciaire (disponible à l’acte II).',
        'La porte des mareyeurs (côté quai) n’est pas reliée au contrôle d’accès ; elle reste ouverte jusqu’à 23 h pour les livraisons de nuit.'
      ],
      sign: 'Adj. Y. Le Bihan'
    },
    clue: c1('Poignée intérieure démontée, aucune vis dedans ; pas de sang dans la chambre froide ; fibres orange sur le gilet ; sac et téléphone au bureau ; SMS d’alarme 23 h 09.', 'Rien seul ; fragilise l’accident.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin de garde', support: 'Formulaire médical rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi sur réquisition de la brigade de Port-Ennor', hand: true,
      fields: [
        ['Nom et prénom', 'QUÉRÉ Armelle, née le 03/04/1974'],
        ['Date et heure de l’examen', '16/01/2027 — 6 h 25'],
        ['Lieu', 'Chambre froide n° 2, criée de Port-Ennor'],
        ['Constatations', 'Contusion temporale droite. Rigidité **peu marquée**. Corps froid au toucher.'],
        ['Heure estimée du décès', '**Entre 2 h et 4 h** le 16/01 (rigidité peu installée : décès récent).'],
        ['Cause apparente', 'Hypothermie et/ou malaise après enfermement accidentel ; chute contre l’étagère possible.'],
        ['Obstacle médico-légal', 'OUI — le parquet a requis le Dr Ropars (IML)']
      ],
      sign: 'Dr G. Salaün', stamp: 'Dr G. SALAÜN — Médecine générale — Port-Ennor'
    },
    clue: c1('Le médecin de garde se fie à la rigidité, qui est retardée par le froid : son estimation (2 h – 4 h) est fausse.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique de la chambre froide', support: 'Planche de l’identité judiciaire',
    content: {
      ref: 'Planche n° 1 — Identité judiciaire de Kerval — 16/01/2027, 7 h 10',
      plates: [
        { ill: 'df_porte', caption: 'Photo 1 — Porte de la CF2, face intérieure. La platine de la poignée de sécurité est vide ; quatre trous de vis. Les vis n’ont pas été arrachées : **les filetages sont intacts**, elles ont été dévissées.' },
        { ill: 'df_etagere', caption: 'Photo 2 — Angle de l’étagère inox contre laquelle était adossé le corps. Angle **arrondi** (rayon 1,5 cm). Aucune trace de sang au luminol.' },
        { ill: 'df_thermo', caption: 'Photo 3 — Thermomètre mural de la CF2 à l’arrivée des enquêteurs : 2,0 °C.' }
      ]
    },
    clue: c1('Vis dévissées porte ouverte (filetage intact) ; angle d’étagère arrondi et sans sang : la tempe n’a pas heurté l’étagère.', 'La chute contre l’étagère.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du port et durées de trajet', support: 'Plan de la capitainerie annoté',
    content: {
      ref: 'Port-Ennor — plan d’ensemble de la capitainerie, édition 2026',
      ill: 'df_plan',
      notes: [
        'La **criée** : halle de vente, chambres froides 1 et 2 (+2 °C) et quai de chargement au rez-de-chaussée ; **bureau de la direction au 1er étage**, par l’escalier ou par le **monte-charge**.',
        'Accès à la criée : porte principale (badge), portail véhicules (badge), **porte des mareyeurs** côté quai (sans badge, ouverte jusqu’à 23 h), **portail des chambres froides** (clé, à l’arrière).',
        'Les chambres froides ne s’ouvrent qu’à la clé (voir le règlement d’accès, acte II).',
        'Le parking du personnel donne sur le portail des chambres froides.'
      ],
      table: {
        cols: ['Trajet', 'Distance', 'Durée'],
        rows: [
          ['Criée → Bar des Marées', '200 m', '3 min à pied'],
          ['Criée → restaurant L’Écume', '250 m', '4 min à pied'],
          ['Criée → bout de la jetée (phare)', '600 m', '8 min à pied'],
          ['Bar des Marées → bout de la jetée', '450 m', '6 min à pied'],
          ['Criée → hôtel de l’Amirauté', '500 m', '7 min à pied'],
          ['Criée → mairie (salle du conseil)', '800 m', '10 min à pied, 4 min en voiture'],
          ['Criée → station-service du port', '2,6 km', '6 min en voiture'],
          ['Criée → cinéma Cinéphare (Kerval)', '7 km', '12 min en voiture'],
          ['Criée → Kerhuel', '14 km', '18 min en voiture'],
          ['Bureau (1er) → chambres froides', '—', '1 min par le monte-charge, 2 min par l’escalier']
        ]
      }
    },
    clue: c1('Durées de trajet : elles servent à toutes les exclusions.', 'Avec d’autres pièces : Kerdraon, Morvan, Maëlys, Delorme, Le Du.')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'table', title: 'Enregistreur de température et journal d’alarme', support: 'Export de la centrale frigorifique',
    content: {
      org: 'CENTRALE FRIGORIFIQUE FROID-ARMOR — CRIÉE DE PORT-ENNOR', title: 'Températures des chambres froides et événements, nuit du 15 au 16/01/2027',
      intro: 'Mesure toutes les minutes. Seule une porte ouverte fait monter la température d’une chambre. Règle d’alarme : **porte ouverte depuis plus de 3 minutes → SMS automatique au téléphone de la directrice.**',
      cols: ['Heure', 'CF1 (°C)', 'CF2 (°C)', 'Événement'],
      rows: [
        ['23:02', '2,0', '2,0', '—'],
        ['23:03', '2,0', '2,0', '—'],
        ['23:04', '2,0', '2,0', '—'],
        ['23:05', '2,0', '2,0', '—'],
        ['23:06', '2,0', '2,6', '—'],
        ['23:07', '2,0', '3,4', '—'],
        ['23:08', '2,0', '4,1', '—'],
        ['23:09', '2,0', '4,7', 'ALARME CF2 « porte ouverte > 3 min » — SMS au 06 39 98 10 52'],
        ['23:10', '2,0', '5,0', 'Porte CF2 fermée'],
        ['23:15', '2,0', '3,6', '—'],
        ['23:30', '2,0', '2,1', '—'],
        ['00:00 → 05:39', '2,0', '2,0', '—'],
        ['05:40', '2,0', '2,5', 'Porte CF2 ouverte (découverte)']
      ],
      notes: ['Aucune ouverture de la CF2 entre 05:40 la veille au matin et 23:06, sauf le chargement de 17:20 à 17:34.', 'Le relevé n’indique pas qui ouvre une porte : il mesure seulement la température.']
    },
    clue: c1('La CF2 est ouverte à 23 h 06 (montée de température et alarme 3 min plus tard, à 23 h 09) ; fermée à 23 h 10.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal du contrôle d’accès par badge', support: 'Export du système de badges',
    content: {
      org: 'CRIÉE DE PORT-ENNOR — CONTRÔLE D’ACCÈS', title: 'Passages badgés, vendredi 15 janvier 2027 (18 h → 6 h)',
      intro: 'Portes équipées : porte principale, porte du bureau de la direction (1er étage), portail véhicules. La porte des mareyeurs et le portail des chambres froides **ne sont pas reliés** au système.',
      cols: ['Heure', 'Badge', 'Porte', 'Sens'],
      rows: [
        ['19:56', 'M. CARIOU (directrice adjointe)', 'Porte principale', 'sortie'],
        ['20:12', 'A. QUÉRÉ (directrice)', 'Porte principale', 'sortie'],
        ['21:05', 'M. CARIOU', 'Porte principale', 'entrée'],
        ['21:06', 'M. CARIOU', 'Bureau de la direction', 'entrée'],
        ['21:12', 'M. CARIOU', 'Porte principale', 'sortie'],
        ['21:26', 'A. QUÉRÉ', 'Porte principale', 'entrée'],
        ['21:27', 'A. QUÉRÉ', 'Bureau de la direction', 'entrée'],
        ['21:58', 'P. KERDRAON (gardien)', 'Porte principale', 'entrée'],
        ['22:05', 'P. KERDRAON', 'Portail véhicules', 'sortie'],
        ['22:24', 'P. KERDRAON', 'Portail véhicules', 'entrée'],
        ['05:38', 'J. PENVEN (porteur)', 'Porte principale', 'entrée']
      ],
      notes: ['Le badge de la directrice n’enregistre plus aucun passage après 21:27.']
    },
    clue: c1('Maëlys revient au bureau de 21 h 05 à 21 h 12 ; Armelle entre au bureau à 21 h 27 et ne ressort pas ; Kerdraon sort à 22 h 05 et revient à 22 h 24.', 'Rien seul.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Armoire à clés et contrôleur de ronde', support: 'Export de l’armoire à clés électronique',
    content: {
      org: 'CRIÉE DE PORT-ENNOR — ARMOIRE À CLÉS KEYTRACK', title: 'Mouvements de clés et pointages de ronde, nuit du 15 au 16/01/2027',
      intro: 'Le **passe général** du gardien ouvre toutes les portes, y compris les chambres froides. Il doit être sorti de l’armoire pour chaque ronde. Le contrôleur de ronde enregistre le passage du gardien devant quatre bornes (halle, CF1, CF2, bureau).',
      cols: ['Heure', 'Clé / borne', 'Mouvement'],
      rows: [
        ['21:58', 'Armoire', 'Identification P. KERDRAON'],
        ['01:58', 'Passe général', 'sortie'],
        ['02:03', 'Borne halle', 'pointage'],
        ['02:07', 'Borne CF2', 'pointage'],
        ['02:12', 'Passe général', 'retour'],
        ['03:57', 'Passe général', 'sortie'],
        ['04:01', 'Borne halle', 'pointage'],
        ['04:05', 'Borne CF2', 'pointage'],
        ['04:09', 'Passe général', 'retour']
      ],
      notes: ['Aucun autre mouvement de clé ni pointage cette nuit-là.', 'Les clés personnelles des chambres froides (directrice, peseur juré) ne sont pas gérées par l’armoire.']
    },
    clue: c1('Seules rondes : 2 h et 4 h. Pas de ronde à 22 h ni à minuit. Le passe n’est pas sorti à 23 h 06.', 'Le passe du gardien pour l’ouverture de 23 h 06.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Patrice Kerdraon, gardien de nuit', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0042', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Patrice KERDRAON, 58 ans, gardien de nuit'], ['Date', '16/01/2027, 8 h 15']],
      qa: [
        ['Racontez votre service.', 'J’ai pris à 22 h moins deux. J’ai fait mes rondes comme d’habitude : **22 h, minuit, 2 h, 4 h**. Je n’ai pas quitté la criée de la nuit.'],
        ['Avez-vous vu la directrice ?', 'Non. Il y avait de la lumière au bureau du premier, ça arrive souvent. Je ne monte pas la déranger.'],
        ['Avez-vous entendu l’alarme de 23 h 09 ?', 'L’alarme des chambres froides ne sonne pas, elle envoie un SMS à la directrice. Moi, je n’ai rien reçu.'],
        ['Lors de vos rondes, la chambre froide 2 ?', 'Fermée, normale. On ne voit pas l’intérieur, la porte est pleine.']
      ],
      sign: 'P. Kerdraon'
    },
    clue: c1('Ses rondes de 22 h et de minuit sont démenties par A07 ; il est sorti à 22 h 05 (A06).', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Joël Penven, porteur', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0043', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Joël PENVEN, 44 ans, porteur à la criée'], ['Date', '16/01/2027, 7 h 30']],
      qa: [
        ['Comment avez-vous trouvé la directrice ?', 'J’arrive à 5 h 38 pour préparer la vente de 6 h. À 5 h 40, j’ouvre la 2 pour sortir les caisses de lieu. Elle était assise par terre, contre l’étagère. J’ai cru qu’elle dormait.'],
        ['La porte ?', 'Fermée, normale. Je l’ai ouverte par la poignée de dehors. C’est après que j’ai vu qu’il manquait celle de dedans. Elle était là jeudi, je suis formel : je m’en suis servi.'],
        ['Avez-vous remarqué autre chose ?', 'La palette de caisses vides, devant la porte de la 2, avait été poussée. Et la Kangoo n° 2 de la criée était garée à sa place, au portail des chambres froides, alors que d’habitude elle n’y est pas la nuit.'],
        ['Qui conduit la Kangoo n° 2 ?', 'Je ne sais pas trop, il y en a deux. Je ne suis que porteur.']
      ],
      sign: 'J. Penven'
    },
    clue: c1('La poignée intérieure était en place jeudi ; la palette devant la CF2 a été déplacée ; la Kangoo n° 2 est au portail au matin.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Maëlys Cariou, directrice adjointe', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0044', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendue', 'Maëlys CARIOU, 34 ans, directrice adjointe'], ['Date', '16/01/2027, 9 h 05']],
      qa: [
        ['Quand avez-vous quitté la criée vendredi ?', 'À **20 h**. Je suis rentrée chez moi, à Kerval, puis je suis allée au cinéma. **Je ne suis pas revenue à la criée.**'],
        ['Comment était Mme Quéré ces derniers jours ?', 'Tendue. Elle préparait un dossier pour lundi, elle n’a pas voulu me dire lequel. Elle s’enfermait au bureau.'],
        ['Vos relations ?', 'Professionnelles. Nous avions un désaccord sur la réorganisation, rien de grave.'],
        ['Qui a les clés des chambres froides ?', 'La directrice, le peseur juré, et le passe du gardien dans l’armoire. Moi, non.']
      ],
      sign: 'M. Cariou'
    },
    clue: c1('Elle ment : son badge entre au bureau à 21 h 06 (A06).', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Loïc Bourhis, mareyeur', support: 'Procès-verbal d’audition et carte professionnelle agrafée',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0045', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Loïc BOURHIS, 47 ans, gérant de Marée Bourhis'], ['Date', '16/01/2027, 10 h 20']],
      qa: [
        ['Vous avez dîné avec Mme Quéré vendredi ?', 'Oui, à L’Écume, pour parler des tarifs de la nouvelle saison. Un dîner d’affaires. Je suis parti vers 21 h moins dix.'],
        ['Et ensuite ?', 'Le Bar des Marées, la belote avec les gars du *Saint-Guénolé*, de 21 h 15 à la fermeture. **Je n’ai pas quitté la table de la soirée.** Demandez à Pierrick, le patron.'],
        ['Que portiez-vous ?', 'Ma veste de quart, l’orange de Marée Bourhis. Comme tous mes gars, comme la moitié du port.'],
        ['Vos relations avec Mme Quéré ?', 'Excellentes. Elle était dure, mais juste.']
      ],
      note: 'Agrafée au PV : **carte professionnelle** — « Loïc BOURHIS — Marée Bourhis, mareyage et expédition — Acheteur agréé criée de Port-Ennor n° **M-07** — Portable : **06 39 98 52 31**. »',
      sign: 'L. Bourhis'
    },
    clue: c1('Numéro d’acheteur M-07 et numéro de portable ; veste orange ; prétend n’avoir pas quitté la table.', 'Rien seul.')
  },
  {
    id: 'A12', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Erwan Le Du, peseur juré', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PORT-ENNOR', ref: 'PV n° 2027/0046', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Erwan LE DU, 39 ans, peseur juré, responsable des chambres froides'], ['Date', '16/01/2027, 11 h 00'], ['Portable', '06 39 98 33 08']],
      qa: [
        ['Où étiez-vous vendredi soir ?', 'Chez moi à Kerhuel, devant Nantes–Rennes avec ma femme. Couché après le match. **Je ne suis pas sorti de la nuit.**'],
        ['La poignée intérieure de la CF2 ?', 'Elle forçait depuis quelque temps. J’avais prévu de la changer. Elle a dû lâcher quand Mme Quéré a tiré dessus.'],
        ['Qui peut ouvrir les chambres froides ?', 'La directrice, moi, et le passe du gardien. Mes clés ne quittent jamais mon trousseau.'],
        ['Mme Quéré vous a-t-elle parlé des pesées ?', 'Les balances sont étalonnées tous les ans. Il n’y a jamais eu le moindre problème.']
      ],
      sign: 'E. Le Du'
    },
    clue: c1('Il soutient la thèse de la poignée qui « lâche » (démentie par A03 et les vis dehors) ; alibi du match.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'Note préliminaire du Dr Ropars, légiste', support: 'Note manuscrite dactylographiée de l’IML',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE KERVAL', ref: 'Note préliminaire — corps n° IML-27-012', title: 'NOTE PRÉLIMINAIRE SUR PLACE',
      meta: [['Médecin', 'Dr Anne Ropars'], ['Examen', '16/01/2027, à partir de 6 h 00, chambre froide n° 2']],
      sections: [
        { h: 'Température', p: ['Température rectale relevée à **6 h 00 précises** : la valeur figure dans ma communication confidentielle à l’enquêtrice légiste (voir son information secrète). Température de la chambre : 2,0 °C, stable toute la nuit selon la centrale (A05).'] },
        { h: 'Rigidité', p: ['Rigidité retardée et peu marquée : **dans le froid, la rigidité ne permet pas de dater la mort.** L’estimation du médecin de garde n’est pas fiable.'] },
        { h: 'Lividités', p: ['Lividités fixées dans le bas du corps (position assise), **mais aussi lividités partielles du dos**, en position allongée : la victime est restée allongée sur le dos un certain temps **après la mort**, avant d’être assise. **Le corps a été déplacé.**'] },
        { h: 'Plaie', p: ['Contusion temporale droite avec plaie linéaire. L’angle de l’étagère, arrondi, ne correspond pas. Autopsie programmée cet après-midi (acte II).'] }
      ],
      sign: 'Dr A. Ropars'
    },
    clue: c1('Rigidité inutilisable ; corps déplacé après la mort ; la température exacte est l’information secrète de la Légiste.', 'L’accident sur place.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'book', title: 'Table de refroidissement du corps (méthode de l’IML)', support: 'Fiche technique plastifiée',
    content: {
      title: 'Estimer l’heure de la mort par la température', edition: 'Fiche technique IML de Kerval — usage des enquêteurs',
      intro: 'Méthode simplifiée, valable pour un adulte vêtu, sans fièvre. **1)** Après la mort, la température reste d’abord à **37 °C** pendant un **plateau d’environ 1 heure**, quel que soit l’endroit. **2)** Ensuite, elle baisse régulièrement selon la température de la pièce où se trouve le corps (tableau ci-dessous). **3)** Calcul : remontez le temps depuis la mesure jusqu’à 37 °C, puis retranchez encore 1 heure de plateau.',
      cols: ['Température de la pièce', 'Baisse après le plateau', 'Exemple'],
      rows: [
        ['19 à 21 °C (local chauffé)', '1 °C par heure', '34 °C → 3 h de baisse'],
        ['10 à 12 °C (local non chauffé)', '1,5 °C par heure', '31 °C → 4 h de baisse'],
        ['0 à 4 °C (chambre froide)', '**2 °C par heure**', '27 °C → 5 h de baisse']
      ],
      footer: 'Attention : si le corps a été déplacé d’un local à un autre, la méthode n’est valable que si le déplacement a eu lieu **avant la fin du plateau** (la baisse dépend alors uniquement du second local).'
    },
    clue: c1('Plateau d’1 h, puis −2 °C/h en chambre froide. Avec la mesure secrète de la Légiste (23,5 °C à 6 h 00) : mort vers 22 h 15.', 'Rien seul.')
  },
  {
    id: 'A15', act: 1, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'press', title: 'Article d’Ouest-Ennor sur le projet de marina', support: 'Coupure de presse',
    content: {
      masthead: 'OUEST-ENNOR', date: 'Mercredi 13 janvier 2027', issue: 'Édition du Pays de Kerval',
      kicker: 'PORT-ENNOR', headline: 'Ennor Marina : la criée ne cédera pas son quai',
      standfirst: 'Le promoteur nantais Marc-Antoine Delorme veut 400 anneaux de plaisance à la place du quai des chalutiers. La directrice de la criée, Armelle Quéré, s’y oppose.',
      byline: 'Par Gwenola Tanguy',
      paras: [
        '« Le quai des chalutiers fait vivre cent vingt familles. Il n’est pas à vendre », répète Armelle Quéré. Sans l’accord de la criée, la cession du quai est impossible.',
        'Marc-Antoine Delorme, lui, se dit patient : « Les gens passent, les projets restent. Madame Quéré ne sera pas toujours là. »',
        'Au comité local des pêches, Gaël Morvan soutient la directrice, « pour une fois ». Le conseil municipal doit examiner vendredi soir une motion contre la marina.'
      ]
    },
    clue: c1('Mobile apparent de Delorme ; conseil municipal vendredi soir.', 'Rien.')
  },
  {
    id: 'A16', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'ticket', title: 'Addition et cahier de réservations de L’Écume', support: 'Ticket de caisse agrafé à la page du cahier',
    content: {
      shop: 'L’ÉCUME', addr: ['Restaurant du port', 'Quai des Chalutiers — Port-Ennor'],
      dt: 'VEN 15/01/2027  21:18   TABLE 4   COUVERTS 2',
      lines: [['Plateau de fruits de mer x1', '68,00'], ['Sole meunière x1', '29,00'], ['Muscadet sur lie 75 cl', '31,00'], ['Cidre fermier x1', '6,50'], ['Eau minérale', '4,00']],
      total: '138,50', pay: ['CB **** 1052 — A. QUÉRÉ'], footer: ['Merci de votre visite'],
      note: 'Page du cahier de réservations, en face : « Vendredi 20 h 15 — QUÉRÉ ×2 — table 4 ». En marge, de la main de la serveuse : « Le monsieur est parti avant le dessert, 20 h 50, très énervé. Elle a fini seule. »'
    },
    clue: c1('Dîner Quéré–Bourhis ; il part à 20 h 50, énervé ; elle paie à 21 h 18.', 'Rien.')
  }
];
