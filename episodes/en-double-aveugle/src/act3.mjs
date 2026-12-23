// En double aveugle — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'S’ouvre avec l’acte III (énigme « Le badge de personne »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'AGENCE DU MÉDICAMENT — INSPECTION';
// Les codes de la plaque, séparés par des points ; les mots, par des barres.
const wells = (s) => s.split(' / ').map((w) => `**${w.split(' ').join(' · ')}**`).join(' / ');

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'audio', title: 'Le micro qui n’était pas en panne', support: 'Enregistrement de la salle des machines',
    content: {
      ref: 'Jeudi 14 novembre 2030 — surveillance des moteurs, 22:40 à 23:08',
      lines: [
        { sp: '22:40', t: '[Des ventilateurs. Puis une voix de femme, énorme, magnifique. Elle chante. Le micro sature un peu.]' },
        { sp: 'Gisèle Castan', t: '[Elle s’arrête, essoufflée.] Et maintenant, mesdames et messieurs les moteurs, le deuxième acte !' },
        { sp: '22:52', t: '[Elle chante toujours. Le ventilateur n° 3 semble tenir le rythme.]' },
        { sp: '23:04:50', t: '[Un choc, dans le conduit du plafond : quelque chose de léger tombe sur la grille. Puis un second, plus lourd, comme une bille de métal.]' },
        { sp: 'Gisèle Castan', t: 'Ah non ! On ne jette pas des tomates à une artiste ! … Bon. Je reprends au début.' },
        { sp: '23:08', t: '[Dernière note. Un long silence. Elle salue, on entend sa blouse.] Merci. Merci. Vous êtes un public formidable.' }
      ],
      voices: { 'Gisèle Castan': { pitch: 1.08, rate: 0.98 } }
    },
    clue: c3('De 22 h 40 à 23 h 08, Gisèle chante sans quitter la salle des machines. À 23 h 04, deux petits objets tombent par la grille du couloir arrière.', 'Gisèle.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Deux courbes', support: 'Feuille imprimée par Tancrède Lorme, pliée en huit',
    content: {
      org: 'ESSAI MATIN — FORCE DES MAINS', title: 'MALADES 117 ET 118, SEMAINE APRÈS SEMAINE',
      intro: 'La boîte est donnée le lundi. La force est mesurée le vendredi de la même semaine. Le vrai médicament fait remonter la force tout de suite. Sans lui, elle descend.',
      cols: ['Semaine', 'Malade 117', 'Malade 118'],
      rows: [
        ['33', '52', '48'], ['34', '54', '46'], ['35', '56', '44'],
        ['36', '53', '47'], ['37', '50', '50'], ['38', '47', '53'], ['39', '44', '56'], ['40', '41', '59'], ['41', '38', '62'], ['42', '35', '65'],
        ['43', '39', '62'], ['44', '43', '59'], ['45', '47', '56'], ['46', '51', '53']
      ],
      notes: ['Semaine 36 : du 2 au 8 septembre. Semaine 46 : celle-ci.', 'Au stylo, tout petit : « Elles se croisent. Deux fois. Une maladie ne fait pas demi-tour. **Une boîte, si.** Je n’ai pas le droit d’écrire cela. T. L. »']
    },
    clue: c3('117 monte, descend à partir de la semaine 36, et remonte à partir de la semaine 43. 118 fait l’inverse. Leurs boîtes ont été échangées, puis remises à leur place.', 'Des courbes « normales ».')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'report', title: 'L’enveloppe du code', support: 'Ouverte par votre équipe, à 4 h 45',
    content: {
      org: 'ESSAI MATIN — CODE SECRET', ref: 'Enveloppe scellée, gardée par Barnabé Cordier', title: 'QUI REÇOIT QUOI',
      sections: [
        { h: 'La règle', p: ['Le code n’est ouvert qu’à la fin de l’essai, ou si son gardien meurt. Celui qui l’ouvre avant fait perdre l’essai, et il ne pourra plus jamais soigner un malade.'] },
        { h: 'La clé, tout en bas de la dernière page', p: ['Boîte A : copie, sans médicament.', '**Boîte B : vrai médicament.**'] },
        { h: 'Extrait de la page 9', p: ['116 : A — **117 : B** — **118 : A** — 119 : B'] },
        { h: 'Note au crayon, en marge', p: ['« Tout le monde croit que A, c’est le vrai. Parce que A, c’est la première lettre. J’ai choisi B exprès. B. C. »'] }
      ],
      sign: 'B. Cordier'
    },
    clue: c3('B est le vrai médicament. 117 devait recevoir B, donc le vrai. Celui qui n’a vu que la page 9 a pu croire l’inverse.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'L’étiquette froissée', support: 'Trouvée dans la corbeille du docteur Kerloch',
    content: {
      ref: `Planche n° 5 — ${EQ} — 15/11/2030, 4 h 55`,
      plates: [
        { ill: 'da_etiquette', params: { v: 1 }, caption: 'Photo 1 — L’étiquette, dépliée. « MONSIEUR LE DOCTEUR, **JE SAIS, POUR 117.** PASSEZ ME VOIR DEMAIN, AVANT 8 H. NE FAITES RIEN D’ICI LÀ. LISEZ LE DOS. B. C. — Jeudi 14 novembre, 18 h »' },
        { ill: 'da_etiquette', params: { v: 2 }, caption: `Photo 2 — Le dos de l’étiquette, imprimé en tout petit : ${wells('C1 B7 A5 / B10 A1 / A2 A9 A5 B2')}.` }
      ]
    },
    clue: c3('Jeudi à 18 h, Barnabé a prévenu le docteur qu’il savait « pour 117 ». Le message qui comptait était au dos, dans l’alphabet de la plaque. Le docteur ne l’a pas lu.', 'Une menace : la suite était une bonne nouvelle.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'Fouille du bureau du médecin', support: 'Photos prises par votre équipe',
    content: {
      ref: `Planche n° 6 — ${EQ} — 15/11/2030, 4 h 50`,
      plates: [
        { ill: 'da_medecin', params: { v: 1 }, caption: 'Photo 1 — Son agenda, au 30 août : « **117 : B. 118 : A.** A = le vrai, forcément. Elle n’a rien. ELLE N’A RIEN. »' },
        { ill: 'da_medecin', params: { v: 2 }, caption: 'Photo 2 — Dans son tiroir : un rouleau d’étiquettes blanches de l’essai, une boîte de cirage, et la clé de la boîte rouge. **Elle est propre et brillante.**' }
      ]
    },
    clue: c3('Le docteur a lu une page du code en août. Il a cru que A était le vrai médicament. Il avait des étiquettes de l’essai et sa clé de la boîte rouge.', 'Sa déclaration : il ne connaîtrait les malades que par leur numéro, et rien des boîtes.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'photo', title: 'Des soleils sous les couvercles', support: 'Boîtes vides rapportées par les malades',
    content: {
      ref: `Planche n° 7 — ${EQ} — 15/11/2030, 5 h`,
      plates: [
        { ill: 'da_soleil', params: { v: 1 }, caption: 'Photo 1 — Boîte de la semaine 40. Étiquette : **malade 117**. Sous le couvercle, un petit soleil au feutre jaune. Au milieu du soleil, un numéro : **118**.' },
        { ill: 'da_soleil', params: { v: 2 }, caption: 'Photo 2 — Boîte de la semaine 44. Étiquette : malade 117. Au milieu du soleil : **117**. Tout est rentré dans l’ordre.' }
      ]
    },
    clue: c3('Sacha dessine un soleil dans chaque boîte, avec le bon numéro. En semaine 40, la malade 117 recevait la boîte de 118. En semaine 44, la sienne.', 'Une erreur de préparation : les boîtes étaient justes. On a changé les étiquettes après.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'B', type: 'report', title: 'Les deux clés de la boîte rouge', support: 'Vérification faite par votre équipe',
    content: {
      org: EQ, ref: 'Vérification — 15/11/2030, 5 h 05', title: 'QUI A OUVERT LA BOÎTE ROUGE ?',
      sections: [
        { h: 'La serrure', p: ['Pas une rayure. Elle a été ouverte avec une vraie clé. Il en existe deux, et le serrurier n’en a jamais fait d’autre.'] },
        { h: 'La clé de la directrice', p: ['Elle est dans le coffre de son bureau. Le coffre garde la date de chaque ouverture. **Dernière ouverture : 4 mars 2030.** La clé est couverte de poussière.'] },
        { h: 'La clé du médecin', p: ['Elle était dans son tiroir. Le docteur Kerloch dit qu’il ne s’en est jamais servi. Dans les dents de la clé, il reste un peu de **plomb gris, tout frais**.'] }
      ],
      sign: 'L’équipe d’inspection'
    },
    clue: c3('La boîte rouge a été ouverte avec une vraie clé. Celle de Félicie n’a pas quitté le coffre depuis mars. Celle du docteur a servi récemment.', 'Félicie, et tous ceux qui n’ont pas de clé.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche de la malade 117', support: 'Dossier de l’essai, armoire du médecin',
    content: {
      org: 'ESSAI MATIN — DOSSIER D’ENTRÉE', ref: 'Malade 117 — 7 janvier 2030', hand: true,
      fields: [
        ['Nom et prénom', '**AUMONT Ysé**, 19 ans'],
        ['Maladie', 'Sorgue, depuis deux ans. Les deux mains.'],
        ['Activité', 'Piano. Conservatoire de Montcerny. Arrêté en 2029.'],
        ['Mère', 'Isaure AUMONT'],
        ['Père', '« Il préfère que je ne le mette pas. »'],
        ['À prévenir en cas d’urgence', '**06 39 98 52 18**'],
        ['Remarque de la malade', '« Je veux bien ne pas savoir ce qu’il y a dans la boîte. Mais il y a un soleil dedans. Merci à la personne qui le dessine. »']
      ],
      sign: 'Y. Aumont', stamp: 'Essai Matin'
    },
    clue: c3('La malade 117 s’appelle Ysé Aumont. Le numéro à prévenir en cas d’urgence est le portable du docteur Kerloch (A06) : c’est son père.', 'Sa déclaration : « je ne les connais que par leur numéro ».')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'La lettre qu’il voulait lui lire', support: 'Dans l’imprimante de Barnabé Cordier',
    content: {
      from: ['Barnabé Cordier', 'Pharmacien de l’essai Matin'], to: ['Monsieur le docteur Kerloch', 'À lui lire demain, assis tous les deux'],
      place: 'Montcerny', date: 'jeudi 14 novembre 2030', subject: 'Objet : une bonne nouvelle, et une autre',
      body: [
        'Monsieur le docteur, vous avez échangé deux boîtes, le 2 septembre. Je le sais depuis un mois. J’ai cherché pourquoi. Puis j’ai entendu une demoiselle vous dire « à dimanche, papa », dans le hall. Alors j’ai arrêté de chercher.',
        'Vous vous êtes trompé de lettre. Votre fille avait la bonne boîte depuis le premier jour. **C’est vous qui la lui avez retirée.** Le 21 octobre, je la lui ai rendue. Depuis, elle va mieux. Vous l’avez sûrement remarqué.',
        'Ce que vous avez fait est très grave. Vous devrez le dire, et je viendrai avec vous. L’essai peut être sauvé : on retire deux malades, et on garde les 210 autres. Je me suis renseigné.',
        'Je n’ai jamais eu d’enfant. J’ai 212 numéros. Je crois que je comprends un peu.'
      ],
      sign: 'B. Cordier'
    },
    clue: c3('Barnabé avait compris : le docteur est le père de 117. Il s’était trompé de lettre, et Barnabé avait remis les boîtes. Il voulait l’aider à tout dire.', 'Un chantage.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition du docteur Kerloch', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 5 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Dr Quentin KERLOCH, 52 ans, médecin de l’essai']],
      qa: [
        ['Avez-vous quitté votre bureau entre 22 h 36 et 23 h 08 ?', 'Je vous l’ai dit : j’étais au téléphone. Demandez à l’hôpital.'],
        ['Vous êtes-vous servi du badge de secours ?', 'Jamais. Je ne sais même pas dans quelle poche on met ces choses-là.'],
        ['Que vous évoque le numéro 117 ?', 'Un numéro. Une malade, je crois. Son état s’améliore depuis octobre. **Ces traitements mettent toujours six semaines à agir.** C’est long, six semaines, quand on attend.'],
        ['Comment savez-vous qu’elle reçoit un traitement ?', '… Je ne le sais pas. Personne ne le sait. C’est une façon de parler.']
      ],
      sign: 'Dr Q. Kerloch'
    },
    clue: c3('Le docteur croit que 117 va mieux grâce à son échange du 2 septembre. Il parle d’un traitement qu’il n’est pas censé connaître.', 'Rien seul.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'B', type: 'press', title: '« Le Montcernois », page locale', support: 'Journal du jour, glissé sous la porte vitrée',
    content: {
      masthead: 'LE MONTCERNOIS', date: 'Vendredi 15 novembre 2030', issue: 'N° 11 402 — 1,40 €',
      kicker: 'MUSIQUE', headline: 'Elle a rejoué. Trois minutes.',
      standfirst: 'Mercredi, au conservatoire, une élève qui ne touchait plus un piano depuis un an s’est assise devant le clavier. Personne n’a osé applaudir.',
      byline: 'De notre correspondante, Zoé Marchal',
      paras: [
        'Elle a 19 ans, la maladie de Sorgue, et des mitaines de laine. « En septembre, je n’arrivais plus à fermer un bouton, raconte Ysé. J’ai cru que c’était fini. Et puis, fin octobre, un matin, j’ai ouvert un pot de confiture. Toute seule. »',
        'Elle participe à un essai, au laboratoire Valombre. Elle ne sait pas si elle reçoit le vrai médicament. « C’est la règle. Je trouve ça beau, d’ailleurs. On est 212 à ne pas savoir ensemble. »',
        'Au troisième rang, un monsieur en souliers cirés pleurait dans son écharpe. « C’est mon père, dit-elle. **Il est médecin. Il croit que je ne vois pas quand il a peur.** »'
      ],
      sidebar: { h: 'Le mot du professeur', paras: ['« Trois minutes, avec deux fausses notes. Ce sont les plus belles fausses notes de ma carrière. »'] }
    },
    clue: c3('Ysé allait très mal en septembre et va mieux depuis fin octobre, juste après le 21. Son père est médecin, et il porte des souliers cirés.', 'Rien seul.')
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'B', type: 'cctv', title: 'Soixante-dix minutes de hall', support: 'Relevé image par image',
    content: {
      cam: 'CAMÉRA DU HALL — au-dessus du comptoir', period: 'Jeudi 14/11/2030, 22:30:00 à 23:40:00, sans coupure',
      note: 'On voit la porte du bureau de la directrice, celle de la réception, celle du bureau de Barnabé Cordier et l’entrée du couloir arrière. **Avant 23:39, la porte du bureau de la directrice ne s’ouvre pas une seule fois. Et personne n’entre à la réception.**',
      rows: [
        ['22:33:10', 'Sacha Rozier sort du couloir arrière et part vers le quai', '→'],
        ['22:38:00', 'Léandre Dubreuil part en ronde, vers le quai. Il longe le mur avec la main', '→'],
        ['22:58:20', 'Léandre Dubreuil revient, s’assoit, et dit bonsoir à la plante', '←'],
        ['23:10:05', 'Un bip. Léandre Dubreuil se lève et salue. **Il n’y a personne devant lui**', '—'],
        ['23:12:00', 'Sacha Rozier revient du quai et entre dans le couloir arrière', '←'],
        ['23:31:15', 'L’équipe d’inspection arrive. C’est vous. Vous avez l’air fatigués', '←'],
        ['23:38:30', 'Alarme. La grande porte se verrouille', '—']
      ]
    },
    clue: c3('Barnabé n’a jamais traversé le hall. Félicie n’est pas sortie de son bureau. Personne n’est entré à la réception : Noémie y était seule. Le docteur Kerloch n’apparaît pas : son bureau donne sur le couloir arrière.', 'Félicie. Léandre et Sacha, au quai à 22 h 49. La sortie de Barnabé.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Ce que disent les autres machines', support: 'Relevés croisés par votre équipe',
    content: {
      org: 'LABORATOIRE VALOMBRE', title: 'JEUDI SOIR, MACHINE PAR MACHINE',
      intro: 'Une machine ne ment pas. Il faut juste lui poser la bonne question.',
      cols: ['Machine', 'Ce qu’elle a noté'],
      rows: [
        ['Téléphone 30 03 (Dr Kerloch)', 'Appel vers l’hôpital (03 53 48 14 30), de 22:36 à 23:08. **De 22:38 à 23:06, le 30 03 met l’hôpital en attente, avec de la musique.** Personne ne parle pendant vingt-huit minutes. Puis : « Pardon, j’avais un autre appel. »'],
        ['Réunion vidéo (F. Boissière)', 'Enregistrée de 22:30 à 23:20. Elle parle ou répond au moins une fois par minute. À 22:52 : « Dix semaines, messieurs. Pas onze. »'],
        ['Machine à lire les tubes (réception)', 'Badge n° 12. Un tube toutes les deux minutes, de 22:31 à 23:07. Arrêt. Reprise à 23:13.'],
        ['Porte de la salle des données', 'Badge n° 15. Entrée : 21:12. Sortie : 23:41. Rien entre les deux.'],
        ['Vélo d’appartement (salle des données)', '18 km, de 22:30 à 23:15. En restant sur place.'],
        ['Machine à café du hall', 'Un seul café, à 23:35. Pour vous.']
      ],
      notes: ['L’hôpital a gardé la ligne ouverte vingt-huit minutes. L’infirmière de garde se souvient très bien de la musique. Elle demande qu’on ne la lui fasse plus jamais écouter.']
    },
    clue: c3('Le docteur a mis l’hôpital en attente de 22 h 38 à 23 h 06 : il a eu vingt-huit minutes. À la réception, Noémie s’est arrêtée de 23 h 07 à 23 h 13. Félicie et Tancrède n’ont pas bougé.', 'Félicie, Tancrède, et Noémie à 22 h 52.')
  }
];
