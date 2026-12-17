// La Servante — téléphone de la victime, ordinateur, énigmes.
export const tablet = {
  owner: 'Bertrand Lescure', device: 'Téléphone Orca 12', number: '06 39 98 12 07', lockPuzzle: 'tablette', lockDate: 'dimanche 22 novembre', lockTime: '09:12',
  threads: [
    { with: 'Claire', number: '06 39 98 20 41', msgs: [['in', '20/11 22:16', 'Je ne viendrai à la réception que pour le discours. Ne me demande rien de plus.'], ['out', '21/11 23:38', 'Je monte saluer la vieille poutre. Ne m’attends pas : j’ai une dernière conversation à avoir ce soir.'], ['in', '21/11 23:40', 'Fais attention à toi là-haut. Je dors chez ma sœur.']] },
    { with: 'Gilles A.', number: '06 39 98 71 18', msgs: [['out', '19/11 21:05', 'Jean-Baptiste m’a tout montré. Tu as jusqu’à samedi soir pour me parler.'], ['in', '19/11 21:40', 'Pas avant la première. Après, je t’expliquerai.']] },
    { with: 'Malo G.', number: '06 39 98 55 03', msgs: [['in', '21/11 17:40', 'La 14 force encore à la descente. Je la surveille ce soir.'], ['out', '21/11 17:52', 'Monte la voir après le discours, on en parlera là-haut. Si elle tombe pendant l’acte III, tu ne travailleras plus jamais au théâtre.']] },
    { with: 'Inès', number: '06 39 98 62 90', msgs: [['in', '21/11 23:02', 'Vous auriez pu me le dire en face, pour Paris.']] },
    { with: 'Stéphane K.', number: '06 39 98 30 77', msgs: [['in', '20/11 11:03', 'Le conseil de lundi est une mascarade. Ne fais pas ça.'], ['out', '20/11 11:20', 'Je fais ce que les statuts permettent, Stéphane. Tu sais très bien pourquoi.']] },
    { with: 'Mathilde Sorel', number: '06 39 98 88 14', msgs: [['in', '18/11 09:30', 'La ville a besoin de votre réponse sur la parcelle du quai avant décembre.'], ['out', '18/11 10:02', 'Ma réponse est non. Elle le restera.']] }
  ],
  calls: [
    ['21/11 23:24', 'entrant', 'Gilles A. — 06 39 98 71 18', '1 min 10'],
    ['21/11 18:05', 'sortant', 'J.-B. Corvin — 04 65 71 22 39', '4 min 30'],
    ['21/11 12:40', 'manqué', 'Mathilde Sorel — 06 39 98 88 14', '—'],
    ['20/11 22:15', 'entrant', 'Claire — 06 39 98 20 41', '0 min 48']
  ],
  photos: [
    { ill: 'cahier', caption: '10/11/2026 — « Le cahier de J.-B. Trente-neuf ans dans une cave. »' },
    { ill: 'poutre', caption: '21/11/2026 18:40 — « La vieille. Ce soir, je lui dirai tout. »' },
    { ill: 'affiche', caption: '02/11/2026 — sans légende' }
  ],
  notes: [
    { title: 'Samedi 21', body: '23 h 05 — discours. Remercier tout le monde. Ne rien dire encore.\n23 h 35 — G. au gril. Lui laisser une dernière chance.' },
    { title: 'Lundi 23', body: '8 h — la déclaration part (programmée).\n11 h — conférence de presse, au foyer. Rendre à qui de droit.\n18 h — conseil d’administration.' },
    { title: 'Paris', body: 'Rien ne se signe avant lundi. R. comprendra. Ou pas.' }
  ],
  map: [['18:08', 'Villa Lescure, chemin des Clos'], ['18:10', 'Théâtre de la Licorne'], ['23:24', 'Théâtre de la Licorne (picocellule intérieure)'], ['—', 'Position inchangée depuis.']],
  health: {
    rows: [
      ['20:30', '0', '5 940'],
      ['23:05', '0', '6 310'],
      ['23:35', '0', '6 540'],
      ['23:39', '+5', '6 752'],
      ['01:40', '+5', '6 752'],
      ['01:48', '0', '6 752'],
      ['01:49', '−1', '6 752']
    ],
    note: 'Niveau : dénivelé mesuré par le baromètre du téléphone, en étages (1 étage ≈ 3 m), par rapport au plateau. Pas : podomètre, total depuis le samedi 7 h. Dernière variation enregistrée à 01:49 ; plus aucune ensuite.'
  }
};

export const mailbox = {
  owner: 'Bertrand Lescure', lockPuzzle: 'mdp', ref: 'Ordinateur portable de Bertrand Lescure — bureau de direction',
  mails: [
    { box: 'Envoi programmé', from: 'Bertrand Lescure', to: 'Maison des auteurs de théâtre — service des déclarations', date: 'Programmé le 21/11/2026 à 17:52 — envoi le lundi 23/11/2026 à 08:00', subject: 'Déclaration de paternité — « Le Roi d’hiver »', body: 'Madame, Monsieur,\n\nJe soussigné Bertrand Lescure, directeur du Théâtre de la Licorne, déclare ce qui suit.\n\n« Le Roi d’hiver », créé à la Licorne le 21 novembre 2026 et déposé en 2024 par M. Gilles Arbogast, est l’œuvre de Simon Vidal (1958-1987), auteur de notre troupe, mort dans l’incendie du théâtre le 3 mars 1987. M. Arbogast, alors secrétaire de la troupe, a conservé le manuscrit et l’a déposé sous son nom trente-sept ans plus tard.\n\nJe tiens à votre disposition le cahier du souffleur de 1987, remis par M. Jean-Baptiste Corvin : il contient le texte intégral de la pièce, corrigé de la main de Simon Vidal, ainsi que le programme de notre saison 1986-1987.\n\nJe vous demande de suspendre la perception des droits et de prendre contact avec Mme Hélène Vidal, sa sœur, à Lyon.\n\nBertrand Lescure' },
    { box: 'Envoyés', from: 'Bertrand Lescure', to: 'Gilles Arbogast', date: '19/11/2026 21:02', subject: 'Simon', body: 'Gilles,\n\nJean-Baptiste m’a apporté son cahier du souffleur. Chaque réplique du « Roi d’hiver » y est, corrigée de la main de Simon, en février 1987. Tu étais secrétaire de la troupe ; c’est toi qui rangeais ses cahiers d’écolier. Ils n’ont pas brûlé, n’est-ce pas ?\n\nJe ne veux pas t’humilier. Je veux que tu le dises toi-même. Samedi, après le discours, monte au gril, comme autrefois. Si tu ne dis rien, lundi à 11 h, je le dirai pour toi.\n\nBertrand' },
    { box: 'Réception', from: 'Gilles Arbogast', to: 'Bertrand Lescure', date: '20/11/2026 08:14', subject: 'Re : Simon', body: 'Bertrand,\n\nTu vas détruire la seule belle chose qui nous soit arrivée depuis trente ans. Paris, le prix, la tournée : c’est aussi ta fin de carrière. Simon est mort. Ça ne lui servira à rien d’avoir son nom sur une affiche.\n\nOn en parle samedi. Seuls.\n\nG.' },
    { box: 'Réception', from: 'Théâtre de la Porte-Dauphine (Paris) — direction', to: 'Bertrand Lescure', date: '12/11/2026 15:30', subject: 'Reprise du « Roi d’hiver »', body: 'Cher Bertrand,\n\nNous confirmons notre intérêt pour une reprise du « Roi d’hiver » en mars. À la demande de M. Arbogast, la régie générale de la reprise serait confiée à M. Raphaël Duroc, sur un contrat de dix-huit mois. Nous n’attendons plus que votre accord pour signer.\n\nAmitiés,\nÉ. Varga' },
    { box: 'Envoyés', from: 'Bertrand Lescure', to: 'Théâtre de la Porte-Dauphine (Paris) — direction', date: '13/11/2026 09:05', subject: 'Re : Reprise du « Roi d’hiver »', body: 'Rien ne se signera avant que j’aie réglé une question de droits d’auteur. Je vous en dirai plus le 23.\n\nB. L.' },
    { box: 'Réception', from: 'Jean-Baptiste Corvin', to: 'Bertrand Lescure', date: '09/11/2026 10:40', subject: 'Le cahier', body: 'Monsieur le directeur,\n\nJ’ai reconnu chaque réplique dès la première lecture, en septembre. Je n’ai rien dit, parce que j’ai eu peur, et j’ai honte de m’être tu trente-neuf ans. J’ai gardé mon cahier du souffleur de 1987 : tout le texte y est, avec les corrections de Simon dans la marge.\n\nJe vous l’apporte demain. Promettez-moi seulement que Simon ne deviendra pas un argument publicitaire.\n\nJ.-B. Corvin' },
    { box: 'Réception', from: 'Raphaël Duroc', to: 'Bertrand Lescure', date: '16/11/2026 23:10', subject: 'Paris', body: 'Bertrand,\n\nJ’apprends que tu bloques la signature avec la Porte-Dauphine. J’ai besoin de ce contrat. Tu sais où j’en suis avec la banque depuis la faillite. Ne me fais pas ça.\n\nRaphaël' },
    { box: 'Réception', from: 'Me Agnès Roumier, avocate', to: 'Bertrand Lescure', date: '17/11/2026 11:45', subject: 'Procédure de divorce', body: 'Monsieur,\n\nMa cliente, Mme Claire Lescure, a pris connaissance de votre demande de divorce. Elle conteste les griefs que vous entendez faire valoir sur sa vie privée et vous invite à cesser toute démarche auprès de tiers.\n\nMe A. Roumier' },
    { box: 'Envoyés', from: 'Bertrand Lescure', to: 'Stéphane Kerboul', date: '18/11/2026 19:20', subject: 'Conseil du 23', body: 'Stéphane,\n\nJe demanderai ta révocation lundi. Tu sais pourquoi.\n\nB.' }
  ]
};

const R = (id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, extra = {}) => ({ id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, ...extra });

export const puzzles = [
  R('tablette', 1, 'Code déduit d’un document', 'Le code du téléphone',
    'Le téléphone de Bertrand Lescure (scellé n° 3) est verrouillé par un code à 4 chiffres. Retrouvez-le.', 'digits4', '7891', ['A05', 'A13'],
    'Post-it du portefeuille (A05) : « l’année où tout a brûlé, à l’envers ». L’article (A13) : l’incendie de la Licorne, le mardi 3 mars 1987 → 1987 à l’envers → 7891.',
    [['A05', 'l’année où tout a brûlé, à l’envers'], ['A13', 'mardi 3 mars 1987']],
    'Le téléphone se déverrouille : messages, appels, photos, notes, lieux et activité.',
    ['La victime a laissé un pense-bête dans son portefeuille.', 'Qu’est-ce qui a « tout brûlé » à la Licorne ? Un encadré de presse le raconte.', 'L’incendie date de 1987 : lisez l’année de droite à gauche.']),
  R('deplace', 1, 'Observation médico-légale', 'Le sang du dessous',
    'La thèse du commissariat : Bertrand Lescure est tombé par la trappe 3, dans le noir, et il est mort là où on l’a trouvé. Que montrent les constatations ?', 'choice', 'deplace', ['A01', 'A02', 'A03'],
    'La plaie a « abondamment saigné » (A02), le sang est séché dans les cheveux, mais il y a « très peu de sang » sous la tête (A01, A03). La victime a saigné ailleurs : son corps a été déplacé après la mort. Le dos de la veste porte de la graisse et de la poussière absentes du dessous propre (A01).',
    [['A01', 'très peu de sang'], ['A02', 'ayant abondamment saigné']],
    'Le corps a été apporté dans le dessous de scène bien après la mort. Bertrand Lescure n’est pas mort sous la trappe 3.',
    ['Comparez ce que dit le médecin de la plaie et ce que la police a trouvé sur le sol.', 'Une plaie qui a beaucoup saigné, mais presque pas de sang là où gît la tête : où a coulé ce sang ?', 'Le sang a coulé ailleurs et a séché avant que le corps soit posé là : il a été déplacé.'],
    { choices: [['chute', 'Il est tombé par la trappe et il est mort sur le coup, sur place'], ['malaise', 'Il a fait un malaise au bord de la trappe, puis il est tombé'], ['deplace', 'Il est mort ailleurs : son corps a été déplacé après la mort'], ['gril', 'Il est tombé du gril, 18 m plus haut']] }),
  R('contra', 1, 'Contradictions', 'Les premiers mensonges',
    'Trois des auditions de l’enveloppe 1 contiennent une affirmation démentie par une autre pièce de l’acte I. Lesquelles ?', 'multi', 'A09,A11,A12', ['A09', 'A11', 'A12', 'A14', 'A06'],
    'Claire (A09) dit n’avoir eu aucune nouvelle : le téléphone (A14) montre un SMS de 23 h 38 et sa réponse de 23 h 40. Arbogast (A11) dit ne pas avoir parlé à Lescure : le téléphone montre son appel de 23 h 24 (1 min 10). Inès (A12) dit n’être jamais revenue : le digicode (A06) enregistre son code 04 à 23 h 22. Odile Ferrand et Malo Guérin ne sont démentis par aucune pièce de l’acte I.',
    [['A09', 'Je n’ai plus eu aucune nouvelle de lui après le discours'], ['A11', 'Non, je ne lui ai pas parlé après son discours'], ['A12', 'Je ne suis jamais revenue au théâtre'], ['A06', 'Code 04 (I. Varenne)']],
    'Trois menteurs. Dans l’application, présentez ces pièces aux suspects concernés pour obtenir leurs explications.',
    ['Comparez chaque audition avec le téléphone de la victime et le journal du digicode.', 'Le téléphone dément deux personnes ; le digicode en dément une troisième.', 'Claire (SMS de 23 h 40), Arbogast (appel de 23 h 24), Inès (code 04 à 23 h 22).'],
    { choices: [['A08', 'A08 — Odile Ferrand'], ['A09', 'A09 — Claire Lescure'], ['A10', 'A10 — Malo Guérin'], ['A11', 'A11 — Gilles Arbogast'], ['A12', 'A12 — Inès Varenne']] }),
  R('acte2', 1, 'Calcul de combustion', 'L’heure de la bougie',
    'À quelle heure la bougie trouvée près du corps a-t-elle été allumée ? Répondez en 4 chiffres (HHMM). La bonne réponse ouvre l’enveloppe 2.', 'digits4', '0150', ['A01', 'A07', 'A08'],
    'Bougie neuve de 30 cm (A07), qui brûle à 3,5 cm par heure, soufflée à 6 h 50 (A08) avec 12,5 cm restants (A01). Elle a brûlé 17,5 cm, soit 5 heures : allumée à 1 h 50.',
    [['A07', '3,5 cm par heure'], ['A07', 'Longueur neuve : 30 cm'], ['A01', 'Longueur restante mesurée : 12,5 cm'], ['A08', '6 h 50']],
    'La bougie a été allumée à 1 h 50, près de deux heures après la mort probable, et par quelqu’un d’autre que la victime, qui n’avait pas d’allumettes. Ouvrez l’enveloppe 2.',
    ['Une bougie est une horloge : il vous faut sa longueur de départ, sa vitesse et l’heure où elle s’est éteinte.', 'Longueur neuve et vitesse : fiche de l’accessoiriste. Longueur restante : procès-verbal. Extinction : la femme de ménage.', '30 − 12,5 = 17,5 cm ; 17,5 ÷ 3,5 = 5 h ; 6 h 50 − 5 h.'],
    { gate: 2 }),
  R('coup', 2, 'Lecture d’un timecode', 'L’heure du coup',
    'À quelle heure exacte Bertrand Lescure a-t-il été frappé ? Répondez en 4 chiffres (HHMM).', 'digits4', '2341', ['B05', 'B06'],
    'L’enregistrement a démarré à 19 h 30 pile avec un timecode à 00:00:00 (B05). Le choc est au timecode 04:11:07 (B06) : 19 h 30 + 4 h 11 min 07 s = 23 h 41 min 07 s.',
    [['B05', 'J’ai lancé l’enregistrement à 19 h 30 pile'], ['B06', '[04:11:07]']],
    'Le coup est porté à 23 h 41 min 07 s. Contrôle : la pile neuve de 19 h 15 (6 h 40) meurt à 1 h 55, timecode 06:25:00.',
    ['Les repères de la transcription ne sont pas des heures : ce sont des durées depuis le lancement.', 'L’ingénieure du son dit quand elle a lancé l’enregistrement.', '19:30:00 + 04:11:07.']),
  R('porteuse', 2, 'Calcul de contrepoids', 'La porteuse 14',
    'Quel poids, en kilogrammes, a-t-on ajouté pendant la nuit dans la cage de contrepoids de la porteuse 14 ?', 'text', '81', ['B03', 'B04', 'B01', 'B12'],
    'Feuille de charge (B04) : 22 gueuses sur la porteuse 14 ; constatations (B03) : 28. Six gueuses de 13,5 kg ont été ajoutées : 81 kg, le poids exact de la victime (B01). Le râtelier est passé de 40 à 33 : la septième gueuse manquante est l’arme.',
    [['B04', 'Une gueuse pèse 13,5 kg'], ['B03', '28 gueuses'], ['B01', 'Poids : 81 kg']],
    '81 kg : le poids de Bertrand Lescure. On l’a attaché à la porteuse 14 et équilibré pour le descendre jusqu’au plateau, juste au-dessus de la trappe 3. Une septième gueuse manque au râtelier.',
    ['Combien de gueuses la porteuse 14 portait-elle avant, et combien après ?', 'Le cahier de cintrerie donne le poids d’une gueuse et la charge prévue ; les constatations donnent ce qu’on a trouvé.', '(28 − 22) × 13,5. Comparez avec l’autopsie.']),
  R('decors', 2, 'Raisonnement sur les accès', 'Le retour de 1 h 35',
    'Le théâtre est vide après 0 h 31, et pourtant quelqu’un y est revenu dans la nuit. Par où ?', 'choice', 'quai', ['A06', 'B09', 'B06', 'A10', 'A04'],
    'Aucune entrée au digicode entre 0 h 31 et 6 h 48 (A06). Aucune ouverture de la façade ni des exutoires (B09). À 06:05:12 (1 h 35), l’enregistrement capte un « long grincement métallique, aigu » puis une porte lourde (B06) : le grincement de la porte du quai décrit par Malo (A10). Elle ferme à clé, sans journal (A04).',
    [['A06', '06:48'], ['B09', 'aucune ouverture ni intrusion'], ['B06', '[06:05:12]'], ['A10', 'un long grincement aigu']],
    'Les responsables sont revenus à 1 h 35 par la porte du quai de déchargement, avec une clé. Il n’en existe que deux.',
    ['Éliminez les entrées qui laissent une trace dans un journal.', 'Le digicode et l’alarme sont muets. Mais l’enregistrement a entendu quelque chose à 06:05:12.', 'Un témoin de l’acte I décrit précisément le bruit d’une porte.'],
    { choices: [['artistes', 'La porte des artistes, avec un code'], ['facade', 'Les portes de la façade'], ['quai', 'La porte du quai de déchargement, avec une clé'], ['toit', 'Les exutoires de désenfumage du toit']] }),
  R('acte3', 2, 'Identification', 'Le véritable auteur',
    'Qui a vraiment écrit « Le Roi d’hiver » ? Saisissez son nom de famille. La bonne réponse ouvre l’enveloppe 3.', 'text', 'VIDAL', ['B10', 'B11'],
    'Les notes du bureau (B11) : « Ce texte n’est pas de celui dont le nom est sur l’affiche. Il est de celui que l’incendie nous a pris, le seul d’entre nous qui n’en est pas sorti. » L’article de 1987 (B10) : Simon Vidal, seule victime de l’incendie, auteur d’un drame en vers sur un roi qui refuse de voir venir le printemps.',
    [['B11', 'Il est de celui que l’incendie nous a pris'], ['B10', 'Simon Vidal, 29 ans']],
    '« Le Roi d’hiver » est l’œuvre de Simon Vidal, mort dans l’incendie de 1987. Ouvrez l’enveloppe 3.',
    ['Bertrand Lescure a laissé des notes pour sa conférence de presse.', 'Qui l’incendie de 1987 a-t-il « pris » ? Un vieux journal le dit.', 'Le seul mort de l’incendie s’appelait Simon…']
    , { gate: 3 }),
  R('mdp', 3, 'Mot de passe', 'L’ordinateur de la victime',
    'L’ordinateur portable de Bertrand Lescure est protégé par un mot de passe. Retrouvez-le.', 'text', 'VIDAL1987', ['B11', 'B10'],
    'Notes du bureau (B11) : « son nom, puis l’année où nous l’avons perdu » → VIDAL + 1987 (B10, A13).',
    [['B11', 'son nom, puis l’année où nous l’avons perdu'], ['B10', 'Mercredi 4 mars 1987']],
    'L’ordinateur s’ouvre : messagerie de la victime.',
    ['La règle est au bas des notes trouvées dans le bureau.', '« Son nom » : celui du véritable auteur. « L’année » : celle de l’incendie.', 'Nom en majuscules, suivi de l’année, sans espace.']),
  R('carnet', 3, 'Chiffre', 'Le carnet chiffré',
    'La dernière page du carnet de Bertrand Lescure contient un mot chiffré. Lequel ?', 'text', 'SOUFFLEUR', ['C13', 'C14'],
    'Clé (C13) : programme 1986-1987, personnages numérotés (C14). 4-1 = S (SELENE), 1-1 = O (ORSANE), 3-1 = U (ULRIQUE), 2-1 = F (FLAVIEN), 5-4 = F (GAUFRID), 6-1 = L (LUDOVINE), 4-2 = E (SELENE), 5-3 = U (GAUFRID), 1-2 = R (ORSANE).',
    [['C13', '4-1 1-1 3-1 2-1 5-4 6-1 4-2 5-3 1-2'], ['C14', 'GAUFRID']],
    'SOUFFLEUR : la preuve vient du cahier du souffleur de 1987, Jean-Baptiste Corvin.',
    ['La clé est écrite au bas du carnet.', 'Le programme de 1986-1987 numérote les personnages : premier chiffre = personnage, second = lettre.', '4-1 = S, 1-1 = O, 3-1 = U…']),
  R('manoeuvre', 3, 'Déduction', 'L’homme de la corde',
    'Il fallait deux personnes connaissant les cintres pour descendre le corps, et une clé du quai pour entrer. Qui a aidé l’assassin ?', 'choice', 'duroc', ['C05', 'C06', 'C07', 'A15', 'C10', 'C16'],
    'Deux clés du quai seulement : Lescure et Duroc (A15) ; celle de Lescure est restée à l’intérieur, sur le corps (C06). La clé de Duroc porte la graisse des cintres (C06, C07). Son téléphone est dans le théâtre de 1 h 35 à 2 h 08, avec celui d’Arbogast, qui l’a appelé à 23 h 44 (C05). Malo, l’autre homme des cintres, paie au Moderne à 1 h 47 (C10).',
    [['A15', '2 exemplaires'], ['C05', '01:35'], ['C06', 'clé de sûreté de la porte du quai'], ['C10', '01:47']],
    'Raphaël Duroc a ouvert la porte du quai et tenu la corde de la porteuse 14.',
    ['Qui pouvait ouvrir la porte du quai depuis la rue ?', 'La clé de la victime était sur son corps, à l’intérieur. Il n’en reste qu’une.', 'Recoupez la clé grasse, les relevés téléphoniques de 1 h 35 – 2 h 08 et le ticket de caisse de Malo.'],
    { choices: [['malo', 'Malo Guérin'], ['duroc', 'Raphaël Duroc'], ['kerboul', 'Stéphane Kerboul'], ['corvin', 'Jean-Baptiste Corvin'], ['ines', 'Inès Varenne']] }),
  R('alibis', 3, 'Recoupement d’alibis', 'La fin de la nuit',
    'Parmi ces déclarations sur la fin de la nuit, lesquelles sont fausses ?', 'multi', 'B07,B08', ['C04', 'C05', 'C15', 'B07', 'B08'],
    'Duroc (B07) dit être rentré chez lui à 1 h 10, Arbogast (B08) à l’hôtel à 1 h 15. Le barman les voit partir ensemble à 1 h vers le théâtre (C15) ; leurs téléphones sont dans le théâtre de 1 h 35 à 2 h 08 (C05) ; le veilleur voit Arbogast rentrer à 2 h 20 (C04). Malo (A10) est bien au Moderne jusqu’à 2 h (C10), Kerboul (B17) bien rentré vers 0 h 30 (C11).',
    [['B07', 'Puis je suis rentré chez moi à pied, à 1 h 10'], ['B08', 'vers 1 h 15'], ['C04', '02:20'], ['C15', 'du côté du théâtre']],
    'Les deux alibis de la fin de nuit sont faux : Arbogast et Duroc sont revenus ensemble au théâtre.',
    ['Comparez les heures de retour annoncées avec les témoins et les relevés.', 'Un veilleur de nuit note tous les retours ; une picocellule ne couvre que l’intérieur du théâtre.', 'Ni Duroc ni Arbogast ne sont rentrés chez eux à 1 h 10 ou 1 h 15.'],
    { choices: [['A10', 'A10 — Malo Guérin : « au Moderne jusqu’à la fermeture, à 2 h »'], ['B07', 'B07 — Raphaël Duroc : « rentré chez moi à 1 h 10 »'], ['B08', 'B08 — Gilles Arbogast : « rentré à l’hôtel vers 1 h 15 »'], ['B17', 'B17 — Stéphane Kerboul : « rentré chez moi après 0 h 15 »']] }),
  R('photo', 3, 'Photographies horodatées', 'Les photos du foyer',
    'Le photographe de la réception a fixé l’heure de chaque cliché. Quels suspects ces photos disculpent-elles du meurtre ?', 'multi', 'corvin,kerboul', ['C08', 'B06', 'B05', 'A04'],
    'Le coup est porté à 23 h 41 min 07 s (B05, B06). Du foyer à la galerie, il faut 5 min (A04). Kerboul et Corvin sont photographiés au foyer à 23:40:12 et 23:42:30 (C08) : impossible pour eux d’être sur la galerie à 23:41:07. Arbogast (23:18) et Mme Sorel (23:26) sont partis bien avant.',
    [['C08', '23:40:12'], ['C08', '23:42:30'], ['A04', '5 min à pied']],
    'Stéphane Kerboul et Jean-Baptiste Corvin sont disculpés. Les photos montrent aussi qu’Arbogast a quitté le foyer à 23 h 18, et non à 0 h 15.',
    ['Il vous faut l’heure exacte du coup (acte II).', 'Quels clichés encadrent 23 h 41, et qui y apparaît ?', 'Kerboul et Corvin sont au foyer à 23:40 et 23:42 ; il faut 5 min pour rejoindre la galerie.'],
    { choices: [['arbogast', 'Gilles Arbogast'], ['claire', 'Claire Lescure'], ['corvin', 'Jean-Baptiste Corvin'], ['duroc', 'Raphaël Duroc'], ['kerboul', 'Stéphane Kerboul'], ['sorel', 'Mathilde Sorel']] })
];
