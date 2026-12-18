// Le Dernier Ferry — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « L’heure de la mort »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport de l’IML de Kerval',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE KERVAL', ref: 'Autopsie n° IML-27-012 — sur réquisition du parquet de Kerval', title: 'RAPPORT D’AUTOPSIE',
      meta: [['Défunte', 'Armelle QUÉRÉ, 52 ans'], ['Médecin', 'Dr Anne Ropars'], ['Date', '16/01/2027, 14 h 00 – 16 h 10']],
      sections: [
        { h: 'Plaie', p: ['Plaie temporale droite **en angle droit**, aux bords nets, de 2 cm sur 2 cm : l’objet heurté présente un **angle vif à 90°**, métallique. **Fragments de peinture gris foncé incrustés** dans la plaie : prélevés (scellé « éclats », à faire analyser — IML, réservé à la Légiste).', 'Fracture de l’os temporal, hématome sous la boîte crânienne. **Décès en quelques minutes.** Aucune lésion de défense. Choc compatible avec une **chute violente provoquée par une poussée**, la tête heurtant l’objet à hauteur de hanche.'] },
        { h: 'Heure de la mort', p: ['La mesure de température de 6 h 00 et la méthode de l’IML donnent un décès **vers 22 h 15**, avec une marge de 30 minutes. Contenu de l’estomac : repas de fruits de mer pris **une à deux heures** avant la mort.'] },
        { h: 'Froid', p: ['**Aucun signe d’hypothermie** (pas de taches de Wischnewski) : la victime n’est pas morte de froid. Elle était déjà morte quand on l’a placée dans la chambre froide.'] },
        { h: 'Alcoolémie', p: ['0,31 g/L : compatible avec un verre de vin au dîner.'] }
      ],
      sign: 'Dr A. Ropars'
    },
    clue: c2('Mort vers 22 h 15 par choc contre un angle droit métallique, après une poussée ; morte avant la chambre froide ; éclats de peinture à analyser.', 'L’accident ; tout suspect dont l’alibi couvre 22 h 15.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Mémoire interne de la balance n° 3', support: 'Export technique de la balance (retrouvé par la directrice)',
    content: {
      org: 'BALANCES PRÉCIA-OUEST — CRIÉE DE PORT-ENNOR', title: 'Balance n° 3 — journal interne des pesées, vente du jeudi 14/01/2027',
      intro: 'La mémoire interne enregistre le **poids réellement mesuré** sur le plateau. Elle ne s’efface pas et ne s’imprime pas : seul le technicien ou la directrice peuvent l’exporter.',
      cols: ['Lot', 'Espèce', 'Acheteur', 'Poids mesuré (kg)'],
      rows: [
        ['3-0412', 'Lieu jaune', 'M-03', '250,0'],
        ['3-0413', 'Bar de ligne', 'M-07', '400,0'],
        ['3-0414', 'Sole', 'M-11', '150,0'],
        ['3-0415', 'Lotte', 'M-07', '600,0'],
        ['3-0416', 'Merlu', 'M-03', '300,0'],
        ['3-0417', 'Saint-Pierre', 'M-07', '200,0'],
        ['3-0418', 'Raie', 'M-11', '180,0'],
        ['3-0419', 'Lieu jaune', 'M-07', '350,0']
      ],
      notes: ['Note manuscrite d’Armelle Quéré dans la marge : « Comparer avec les tickets imprimés. »']
    },
    clue: c2('Poids réellement mesurés.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'terrain', duo: 'B', type: 'table', title: 'Tickets de pesée imprimés et facturés', support: 'Liasse de tickets de la balance n° 3',
    content: {
      org: 'CRIÉE DE PORT-ENNOR — FACTURATION', title: 'Tickets de pesée imprimés, vente du jeudi 14/01/2027 — opérateur : E. LE DU (peseur juré)',
      intro: 'C’est le poids imprimé sur le ticket qui sert à facturer l’acheteur et à payer le pêcheur.',
      cols: ['Lot', 'Acheteur', 'Poids imprimé (kg)', 'Prix (€/kg)'],
      rows: [
        ['3-0412', 'M-03', '250,0', '7,10'],
        ['3-0413', 'M-07', '352,0', '18,40'],
        ['3-0414', 'M-11', '150,0', '24,00'],
        ['3-0415', 'M-07', '528,0', '12,90'],
        ['3-0416', 'M-03', '300,0', '6,20'],
        ['3-0417', 'M-07', '176,0', '21,50'],
        ['3-0418', 'M-11', '180,0', '5,80'],
        ['3-0419', 'M-07', '308,0', '7,00']
      ],
      notes: ['Chaque ticket porte le code de l’opérateur qui a validé la pesée.']
    },
    clue: c2('Les lots de M-07 (Marée Bourhis, A11) sont imprimés 12 % sous le poids mesuré ; l’opérateur est le peseur juré.', 'Rien seul.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'pv', title: 'Audition de Gaël Morvan, président du comité des pêches', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0051', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Gaël MORVAN, 61 ans, président du comité local des pêches, conseiller municipal'], ['Date', '16/01/2027, 16 h 40']],
      qa: [
        ['Où étiez-vous vendredi soir ?', 'Au conseil municipal, de 20 h 30 à la fin, vers 22 h 45. J’ai défendu la motion contre la marina. Tout est au procès-verbal.'],
        ['Armelle Quéré vous parlait-elle de la criée ?', 'Jamais en dehors des réunions. Nous n’étions pas amis.'],
        ['Vous lui avez téléphoné ?', 'Je lui ai laissé un message samedi matin, avant de savoir. Pour la motion.']
      ],
      sign: 'G. Morvan'
    },
    clue: c2('Alibi du conseil municipal.', 'Morvan, avec B05.')
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Extrait du procès-verbal du conseil municipal', support: 'Procès-verbal de séance, mairie de Port-Ennor',
    content: {
      org: 'MAIRIE DE PORT-ENNOR', title: 'Conseil municipal du vendredi 15 janvier 2027 — déroulé horodaté (enregistrement audio de séance)',
      cols: ['Heure', 'Point', 'Intervenant'],
      rows: [
        ['20:30', 'Ouverture de la séance, appel', 'Le maire'],
        ['21:10', 'Budget du port', 'M. Le Gall, adjoint'],
        ['21:52', 'Motion contre le projet Ennor Marina — présentation', 'Mme Tréguer'],
        ['22:12', 'Intervention', '**M. Morvan** (comité des pêches), 9 min'],
        ['22:31', 'Vote à main levée de la motion (adoptée, 17 voix contre 6)', '**M. Morvan** vote pour'],
        ['22:45', 'Clôture', 'Le maire']
      ],
      notes: ['Séance publique, enregistrée et filmée par Ennor TV.']
    },
    clue: c2('Morvan parle à 22 h 12 et vote à 22 h 31, à 10 min à pied de la criée.', 'Morvan.')
  },
  {
    id: 'B06', act: 2, profile: 'scientifique', duo: 'A', type: 'ticket', title: 'Ticket de la station-service du port', support: 'Ticket d’automate, saisi dans la voiture du gardien',
    content: {
      shop: 'STATION DU PORT — AUTOMATE 24/24', addr: ['Route de Kerval — Port-Ennor'],
      dt: 'VEN 15/01/2027  22:11:40   POMPE 2',
      lines: [['GAZOLE 31,42 L', '56,24']], total: '56,24',
      pay: ['CB **** 7781 — P. KERDRAON'], footer: ['Conservez ce ticket'],
      note: 'Trouvé dans la boîte à gants de la Clio de Patrice Kerdraon.'
    },
    clue: c2('Kerdraon est à la station à 22 h 11, à 6 min en voiture de la criée.', 'Kerdraon pour 22 h 14.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Auditions des joueurs de belote et du patron du Bar des Marées', support: 'Procès-verbal d’auditions groupées',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0052', title: 'PROCÈS-VERBAL D’AUDITIONS',
      meta: [['Entendus', 'Yves et Ronan Cornec, matelots du Saint-Guénolé ; Pierrick Le Gall, patron du Bar des Marées'], ['Date', '16/01/2027, 16 h 55']],
      qa: [
        ['Yves Cornec : Loïc Bourhis a-t-il joué toute la soirée ?', 'Il est arrivé vers 21 h 15. Il est parti **à la reprise du match**, il a dit qu’il allait fumer et passer un coup de fil. Il est revenu une demi-heure après, peut-être plus. Ronan l’a remplacé.'],
        ['Ronan Cornec : dans quel état est-il revenu ?', 'Essoufflé. Il a payé sa tournée. Il ne parlait plus beaucoup, il perdait toutes les mains.'],
        ['Pierrick Le Gall : la télévision ?', 'Le match passait sur le grand écran. Toute la salle a gueulé à la reprise, Nantes était mené. Loïc est sorti à ce moment-là, par la porte du quai. Une fois revenu, il n’a plus bougé **jusqu’à la fermeture, à 1 h**.']
      ],
      sign: 'Y. Cornec — R. Cornec — P. Le Gall'
    },
    clue: c2('Bourhis quitte la table « à la reprise du match » (22 h 03, B08) et revient environ une demi-heure plus tard, puis reste jusqu’à 1 h.', 'Bourhis pour l’ouverture de 23 h 06.')
  },
  {
    id: 'B08', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Feuille de match Nantes – Rennes', support: 'Feuille de match officielle (extrait)',
    content: {
      org: 'LIGUE DE FOOTBALL PROFESSIONNEL', title: 'FC Nantes – Stade rennais, vendredi 15 janvier 2027 — horaires officiels',
      cols: ['Heure', 'Événement'],
      rows: [
        ['21:00', 'Coup d’envoi'],
        ['21:31', 'But de Rennes (31e)'],
        ['21:47', 'Mi-temps'],
        ['22:03', 'Reprise (début de la seconde période)'],
        ['22:18', 'But de Nantes (60e)'],
        ['22:40', 'But de Nantes (82e)'],
        ['22:52', 'Fin du match (2-1)']
      ],
      notes: ['Match retransmis en direct sur Ouest-Sport TV.']
    },
    clue: c2('Reprise à 22 h 03 ; deuxième but de Nantes à 22 h 40.', 'Rien seul.')
  },
  {
    id: 'B09', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Marc-Antoine Delorme, promoteur', support: 'Procès-verbal d’audition',
    content: {
      org: 'BRIGADE DE RECHERCHES DE KERVAL', ref: 'PV n° 2027/0053', title: 'PROCÈS-VERBAL D’AUDITION DE TÉMOIN',
      meta: [['Entendu', 'Marc-Antoine DELORME, 50 ans, promoteur, résidant à l’hôtel de l’Amirauté'], ['Date', '16/01/2027, 17 h 05']],
      qa: [
        ['Votre soirée ?', 'Dîner à l’hôtel. Vers 22 h, je suis sorti fumer au bout de la jetée, sous le phare, et j’ai appelé ma femme. Une longue conversation. Rentré vers 23 h.'],
        ['Avez-vous rencontré Mme Quéré ces derniers temps ?', 'Jamais en tête-à-tête. Nos échanges passaient par la presse.'],
        ['Vos mots dans Ouest-Ennor ?', 'Une formule. Je parlais de son départ à la retraite, pas d’autre chose.']
      ],
      sign: 'M.-A. Delorme'
    },
    clue: c2('Prétend être au bout de la jetée de 22 h à 23 h ; à vérifier (B10, C12, Tanguy).', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'terrain', duo: 'B', type: 'table', title: 'Main courante de l’hôtel de l’Amirauté', support: 'Registre du veilleur de nuit',
    content: {
      org: 'HÔTEL DE L’AMIRAUTÉ — RÉCEPTION', title: 'Main courante du veilleur, vendredi 15 janvier 2027',
      cols: ['Heure', 'Mention'],
      rows: [
        ['21:40', 'Ch. 12 (M. Delorme) : fin du dîner, bar'],
        ['22:05', 'Ch. 12 sort, écharpe rouge, « une cigarette »'],
        ['23:01', 'Ch. 12 rentre, frigorifié, demande une tisane'],
        ['23:30', 'Fermeture du bar']
      ]
    },
    clue: c2('Delorme dehors de 22 h 05 à 23 h 01 : à confirmer par un témoin ou son téléphone.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Positions AIS des navires de pêche', support: 'Extraction du récepteur AIS de la capitainerie',
    content: {
      org: 'CAPITAINERIE DE PORT-ENNOR — RÉCEPTEUR AIS', title: 'Positions des navires de pêche du port, nuit du 15 au 16/01/2027',
      intro: 'L’AIS identifie les navires par leur numéro **MMSI** à neuf chiffres. Les noms ne sont pas transmis par cette station ancienne. Distance à la criée en milles nautiques.',
      cols: ['MMSI', '20:00', '22:00', '22:15', '23:00', '02:00', 'Retour au port'],
      rows: [
        ['227 018 460', 'à quai', 'à quai', 'à quai', 'à quai', 'à quai', '—'],
        ['227 018 640', '24 milles', '36 milles', '38 milles', '38 milles', '33 milles', '04:40'],
        ['227 021 133', '12 milles', '14 milles', '14 milles', '15 milles', '9 milles', '03:55'],
        ['227 006 640', 'à quai', 'à quai', 'à quai', 'à quai', 'à quai', '—'],
        ['227 019 864', '4 milles', 'à quai', 'à quai', 'à quai', 'à quai', '21:12']
      ],
      notes: ['Vitesse maximale d’un chalutier : 11 nœuds (11 milles par heure).']
    },
    clue: c2('Avec le MMSI du Kerlaz (information secrète de l’Analyste) : Hervé Quéré est à 38 milles au large à 22 h 15.', 'Hervé Quéré.')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'courrier', title: 'Règlement d’accès aux chambres froides', support: 'Note de service affichée',
    content: {
      from: ['CRIÉE DE PORT-ENNOR', 'Direction'], to: ['À l’ensemble du personnel'], place: 'Port-Ennor', date: 'le 2 septembre 2025',
      subject: 'Objet : accès aux chambres froides — rappel',
      body: [
        'Les chambres froides 1 et 2 ne s’ouvrent qu’à la clé. **Trois clés seulement** existent : celle de la directrice, celle du peseur juré, responsable des chambres froides, et le passe général du gardien, rangé dans l’armoire électronique.',
        '**Toute copie est interdite.** Après la perte d’une clé déclarée par le peseur juré en juin 2025, la serrure a été changée et trois clés neuves ont été remises.',
        'La poignée intérieure de sécurité doit être contrôlée chaque semaine par le peseur juré. Tout défaut est signalé à la direction par écrit. Aucun défaut n’a été signalé depuis la dernière vérification, le **jeudi 14 janvier**.'
      ],
      sign: 'A. Quéré, directrice'
    },
    clue: c2('Trois clés : directrice (au bureau, dans son sac), peseur juré, passe du gardien (resté dans l’armoire, A07). Poignée vérifiée jeudi, aucun défaut signalé.', 'Le passe du gardien.')
  }
];
