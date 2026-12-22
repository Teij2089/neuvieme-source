// Minuit n'aura pas lieu — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'BRIGADE CRIMINELLE DE SAINT-OMBRE';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la première patrouille', support: 'PV remis à votre arrivée',
    content: {
      org: 'POLICE NATIONALE — SAINT-OMBRE', ref: 'Patrouille 4 — 31/12/2028', title: 'RAPPORT D’INTERVENTION',
      meta: [['Date', 'Dimanche 31 décembre 2028, 19 h 45'], ['Rédactrice', 'Gardienne de la paix L. COMBE'], ['Lieu', 'Loge de Monsieur Minuit, 1er étage']],
      paras: [
        'À **19 h 20**, la costumière, Solange MIRABEL, ouvre la porte de la loge. Achille BEAUDOIN est allongé sur le tapis, en costume. Il est mort. Casimir LENTZ, magicien, est à genoux près de lui, du sang sur les manchettes.',
        'La **canne** de M. LENTZ est posée contre le corps. Le pommeau est taché. Sa **malle** à roulettes, marquée C. L., bloque le couloir.',
        '**Neuf cents personnes ont vu Monsieur Minuit vivant** : il a compté à 19 h et quitté la scène à 19 h 05. Il a donc été tué **entre 19 h 05 et 19 h 20**.',
        'La victime porte autour du cou une vieille mécanique arrêtée sur **5 h 36**. Elle devait être cassée depuis ce matin.',
        'Portes du palais fermées à 19 h 40. M. LENTZ est gardé au Salon bleu.'
      ],
      sign: 'L. Combe'
    },
    clue: c1('Corps trouvé à 19 h 20 ; Casimir Lentz près de lui, avec sa canne et sa malle ; la patrouille place la mort entre 19 h 05 et 19 h 20, seulement parce que la salle a vu le costume.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin de service', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Palais Orphéa, poste de secours', hand: true,
      fields: [
        ['Nom et prénom', 'BEAUDOIN Achille, né le 12/05/1960'],
        ['Constatations', 'Plaie profonde à l’arrière de la tête. **À 19 h 31, le sang est déjà sec.** C’est bien rapide.'],
        ['Cause probable', 'Coup de canne.'],
        ['Heure estimée du décès', 'Après **19 h 05**, puisqu’on l’a vu en scène.'],
        ['Remarque', 'Presque pas de sang sur le tapis.'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Nathan Delcourt, en appel vidéo']
      ],
      sign: 'Dr P. Sylvestre', stamp: 'Poste de secours — Orphéa'
    },
    clue: c1('Le médecin cale l’heure sur la scène, sans mesure. Pourtant le sang est déjà sec à 19 h 31, et il y en a très peu sur le tapis.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Compter sur ses doigts', support: 'Photos des spectateurs, l’an dernier et ce soir',
    content: {
      ref: 'Planche n° 1 — Monsieur Minuit au moment du « neuf »',
      plates: [
        { ill: 'or_compte', params: { v: 1 }, caption: 'Photo 1 — 31 décembre 2027. « Neuf ! » Il a replié le petit doigt de sa main **droite**. L’autre petit doigt reste tout raide.' },
        { ill: 'or_compte', params: { v: 2 }, caption: 'Photo 2 — Ce soir, 19 h. « Neuf ! » Il a replié le petit doigt de sa main **gauche**.' },
        { ill: 'or_compte', params: { v: 3 }, caption: 'Photo 3 — Ce soir, 18 h 56. Monsieur Minuit entre en scène, bien droit, sous l’arche graduée. Le haut du chapeau touche la marque **1 m 93**.' }
      ]
    },
    clue: c1('Ce soir, Monsieur Minuit a plié le petit doigt de la main gauche ; et, chapeau compris, il mesurait 1 m 93.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du palais et durées de trajet', support: 'Plan d’évacuation, affiché dans le hall',
    content: {
      ref: 'Palais Orphéa — plan d’évacuation, en coupe',
      ill: 'or_plan',
      notes: [
        'Niveau **−1** : dessous de piste, cuisines, réserve des costumes, le long du **couloir de service**.',
        'Le **monte-charge** relie le niveau −1 au couloir des loges. Il ne prend que des objets : on l’envoie, puis on monte à pied.',
        'L’**escalier de service** relie tous les étages. Le public ne le voit jamais.'
      ],
      table: {
        cols: ['Trajet', 'Durée'],
        rows: [
          ['Dessous de piste → loges, par le monte-charge, **malle chargée**', '9 min'],
          ['Loges → dessous de piste, à pied', '4 min'],
          ['Dessous de piste → grande scène', '3 min'],
          ['Loges → grande scène', '3 min'],
          ['Bureau de la direction → dessous de piste', '5 min'],
          ['Bureau de la direction → réserve des costumes', '4 min'],
          ['Bureau de la direction → grande scène', '5 min'],
          ['Réserve des costumes → grande scène', '3 min'],
          ['Cuisines → dessous de piste', '2 min'],
          ['Salon bleu → dessous de piste', '4 min'],
          ['Coupole → dessous de piste, par les échelles', '12 min'],
          ['Guichet → dessous de piste', '8 min']
        ]
      }
    },
    clue: c1('Durées de trajet ; un monte-charge et un escalier de service relient le niveau −1 aux loges, hors de la vue du public.', 'Avec d’autres pièces : Casimir Lentz, Idriss Benhaddou, Gaspard Vautrin.')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche du costume de Monsieur Minuit', support: 'Fichier de l’atelier de couture',
    content: {
      org: 'ATELIER DE COUTURE — PALAIS ORPHÉA', ref: 'Costume « Monsieur Minuit »',
      fields: [
        ['Porté par', 'Achille Beaudoin : **1 m 84**, **78 kg** en costume'],
        ['Habit', 'Velours noir, masque de lune qui couvre tout le visage'],
        ['Chapeau', 'Haut-de-forme étoilé : ajoute **22 cm**'],
        ['Bottes', 'Plates, sans talon'],
        ['Hauteur totale en scène', '**2 m 06**'],
        ['Exemplaire n° 1', 'Celui d’Achille. Un doigt de bois dans le gant gauche. Un œillet frais à la boutonnière.'],
        ['Exemplaire n° 2', 'Costume de secours, à la réserve. Gants ordinaires. Œillet de soie.']
      ],
      sign: 'S. Mirabel', stamp: 'Atelier Orphéa'
    },
    clue: c1('Achille mesure 1 m 84 ; avec le chapeau, 2 m 06. Il existe un second costume, avec des gants ordinaires et un œillet de soie. En costume, Achille pèse 78 kg.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Clés et postes intérieurs', support: 'Tableau affiché chez le régisseur',
    content: {
      org: 'PALAIS ORPHÉA', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, OÙ APPELER',
      cols: ['Nom', 'Fonction', 'Ses clés', 'Poste'],
      rows: [
        ['Héloïse Vautrin', 'Directrice', 'Bureau, réserve des costumes, **dessous de piste**', '71 01'],
        ['Octave Delorme', 'Maître de cérémonie', 'Sa loge, **dessous de piste**', '71 05'],
        ['Achille Beaudoin', 'Monsieur Minuit', 'Sa loge, son casier, **dessous de piste**', '71 06'],
        ['Idriss Benhaddou', 'Mécanicien', 'Coupole, **dessous de piste**', '71 20'],
        ['Solange Mirabel', 'Costumière', 'Réserve des costumes, loges', '71 14'],
        ['Margot Estève', 'Cheffe pâtissière', 'Cuisines', '71 16'],
        ['Casimir Lentz', 'Magicien', 'Salon bleu', '71 31'],
        ['Gaspard Vautrin', 'Vendeur de billets', 'Guichet', '71 40']
      ],
      notes: ['Dessous de piste : poste 71 12. Coulisses : poste 71 08.', 'Le dessous de piste reste fermé à clé : la machine a déjà pris un doigt à quelqu’un.', 'Quatre clés du dessous de piste, pas une de plus. Aucune n’a été perdue ni prêtée ce soir.']
    },
    clue: c1('Seuls Héloïse, Octave, Achille et Idriss ouvrent le dessous de piste. Seules Héloïse et Solange ouvrent la réserve des costumes.', 'Casimir Lentz, Solange Mirabel, Margot Estève et Gaspard Vautrin n’ont pas la clé du dessous de piste.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'En direct sur Radio Ombre', support: 'Enregistrement de l’émission',
    content: {
      ref: 'Radio Ombre — dimanche 31 décembre 2028, de 18:22:50 à 18:25:40 — en direct, sans coupure — ligne fixe 71 01, bureau de la direction',
      lines: [
        { sp: 'Journaliste', t: 'Héloïse Vautrin, bonsoir ! On me dit que six cents masques arrivent chez vous ?' },
        { sp: 'Héloïse Vautrin', t: 'Six cents, oui. Je les vois de mon bureau. Il y a déjà trois Napoléon et une girafe.' },
        { sp: 'Journaliste', t: 'Et à 19 h, le petit minuit des enfants…' },
        { sp: 'Héloïse Vautrin', t: 'À la seconde près. Dans cette maison, minuit n’a jamais été en retard. Pas une fois depuis 1925.' },
        { sp: 'Journaliste', t: 'Et si un jour Monsieur Minuit était malade ?' },
        { sp: 'Héloïse Vautrin', t: '[Elle rit.] Alors j’irais moi-même ! Non. Ne dites pas ça aux enfants.' }
      ],
      voices: { 'Journaliste': { pitch: 0.95, rate: 1.1 }, 'Héloïse Vautrin': { pitch: 1.05, rate: 1.05 } }
    },
    clue: c1('De 18:22:50 à 18:25:40, Héloïse Vautrin est en direct, depuis le téléphone fixe de son bureau.', 'Héloïse Vautrin (pour le coup).')
  },
  {
    id: 'A08', act: 1, profile: 'scientifique', duo: 'B', type: 'table', title: 'La caméra du gâteau', support: 'Images récupérées en cuisine',
    content: {
      org: 'CUISINES DU PALAIS — CAMÉRA POSÉE SUR UNE ÉTAGÈRE', title: 'UNE IMAGE PAR MINUTE, DE 18:00 À 18:50',
      intro: 'La cheffe voulait un petit film du gâteau. Derrière elle, la porte ouverte donne sur le couloir de service.',
      cols: ['Image', 'Devant', 'Au fond, dans le couloir'],
      rows: [
        ['18:00', 'Margot Estève lisse le glaçage', 'Personne'],
        ['18:12', 'Margot Estève', 'Un chapeau étoilé passe, vers la gauche'],
        ['18:23', 'Margot Estève', 'Personne'],
        ['18:24', 'Margot Estève', 'Personne'],
        ['18:25', 'Margot Estève', 'Personne'],
        ['**18:33**', 'Margot Estève', '**Une grosse malle passe, vers la droite. Une manche noire la pousse.**'],
        ['18:50', 'Margot Estève pose une cerise', 'Personne']
      ],
      notes: ['Margot Estève est présente sur les 51 images. Images sans intérêt non recopiées.', 'À gauche : dessous de piste. À droite : monte-charge.']
    },
    clue: c1('Margot Estève est devant sa caméra sans interruption. À 18:12, un chapeau étoilé va vers le dessous de piste ; à 18:33, une grosse malle en revient, vers le monte-charge.', 'Margot Estève.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Conduite de la soirée', support: 'Feuille du régisseur, Firmin Aubry',
    content: {
      org: 'PALAIS ORPHÉA — RÉGIE', title: 'CONDUITE DU 31 DÉCEMBRE, AVEC LES HEURES RÉELLES',
      cols: ['Heure', 'Où', 'Quoi'],
      rows: [
        ['18:00', 'Piste', 'La piste se met à tourner'],
        ['18:10', 'Salon bleu', 'Casimir Lentz, magie, jusqu’à 18:40'],
        ['18:50', 'Grande scène', 'Octave Delorme fait patienter la salle'],
        ['18:56', 'Grande scène', 'Entrée de Monsieur Minuit'],
        ['**19:00**', 'Grande scène', '**Petit minuit. 12 kg de confettis d’or.**'],
        ['19:05', 'Grande scène', 'Sortie de Monsieur Minuit'],
        ['19:05', 'Grande scène', 'Octave Delorme fait danser les enfants, jusqu’à 19:30 (chanson enregistrée à 19:13)'],
        ['20:00', 'Buffet', 'Ouverture du champagne. **Pas une bouteille avant.**'],
        ['00:00', 'Grande scène', 'Grand minuit, puis tirage de la tombola']
      ],
      notes: ['Les confettis d’or **collent au velours**. Tous ceux qui sont en scène à 19 h en ont pour trois jours à les enlever.', 'Octave en a reçu plein la barbe.']
    },
    clue: c1('À 19 h, 12 kg de confettis d’or tombent sur la scène et collent au velours. Octave Delorme est en scène à partir de 18:50. Aucune bouteille de champagne n’est ouverte avant 20 h.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Casimir Lentz, magicien', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 20 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Casimir LENTZ, 63 ans, magicien'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Que faisiez-vous dans cette loge ?', 'Je montais lui parler. La porte était ouverte. Il était par terre. J’ai voulu le relever, d’où le sang. Il était **froid**.'],
        ['Votre canne était contre le corps.', 'Je l’avais oubliée dans sa loge cet après-midi. J’oublie tout, chez lui. Il me rapporte tout.'],
        ['Et votre malle, dans le couloir ?', '**Je l’avais rangée sous la piste à 17 h 30, vide.** Je ne m’en sers plus. Je voudrais bien savoir qui l’a montée.'],
        ['Comment s’est passé votre spectacle ?', '**Comme toujours. Pas une fausse note.** Pourquoi me demandez-vous ça ?']
      ],
      sign: 'C. Lentz'
    },
    clue: c1('Casimir dit avoir trouvé Achille déjà froid. Sa malle, vide, était rangée sous la piste depuis 17 h 30 : quelqu’un l’a montée. Il assure que son numéro s’est bien passé.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'L’Écho de Saint-Ombre, édition spéciale', support: 'Page imprimée à 19 h 55',
    content: {
      masthead: 'L’ÉCHO DE SAINT-OMBRE', date: 'Dimanche 31 décembre 2028', issue: 'Édition spéciale',
      kicker: 'DRAME AU PALAIS', headline: 'Monsieur Minuit s’est tu pour toujours',
      standfirst: 'Il a compté une dernière fois pour les enfants. Un quart d’heure plus tard, il était mort.',
      byline: 'Par Lila Ferrand',
      paras: [
        'Toute la ville connaissait son masque. Presque personne ne connaissait son visage.',
        'Octave Delorme, sa « voix » depuis vingt-deux ans, retient ses larmes : « **J’ai chauffé ma voix dans ma loge de 18 h à 18 h 50, puis j’étais en scène, devant tout le monde.** Je l’ai vu sortir à 19 h 05. Il m’a fait un petit signe. C’était un adieu, et je ne l’ai pas compris. »',
        'La **grande tombola** de minuit, dont le gros lot est de **60 000 €**, est suspendue. « J’ai vendu douze mille billets, soupire Gaspard Vautrin, au guichet. Moi, **je vends, je n’achète jamais**. »',
        'On murmurait que Monsieur Minuit préparait **une surprise** pour ce soir.'
      ]
    },
    clue: c1('Octave dit être resté dans sa loge de 18 h à 18 h 50, puis en scène. La tombola a un gros lot de 60 000 €. Achille préparait une surprise. Gaspard dit ne jamais acheter de billet.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche de la loge', support: 'Photos de la patrouille',
    content: {
      ref: 'Planche n° 2 — Loge de Monsieur Minuit — 31/12/2028, 19 h 35',
      plates: [
        { ill: 'or_loge', params: { v: 1 }, caption: 'Photo 1 — Achille Beaudoin, en costume. Son velours est **noir et propre : pas un grain d’or**.' },
        { ill: 'or_loge', params: { v: 2 }, caption: 'Photo 2 — « Le Rebours », la mécanique qu’il porte au cou. Le verre est brisé, les chiffres sont bloqués sur **5 h 36**.' },
        { ill: 'or_loge', params: { v: 3 }, caption: 'Photo 3 — Ses semelles. De la **sciure rouge** est collée dessous. Il n’y en a pas un brin dans la loge.' }
      ]
    },
    clue: c1('Aucun confetti sur le costume de la victime. Le Rebours est arrêté sur 5 h 36. De la sciure rouge sous les semelles, qui ne vient pas de la loge.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Héloïse Vautrin, directrice', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 20 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Héloïse VAUTRIN, 49 ans, directrice'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Où étiez-vous ce soir ?', 'Dans mon bureau. **Je ne l’ai pas quitté de 18 h à 19 h 25.** J’avais la radio, les fournisseurs, la mairie.'],
        ['Avez-vous vu le petit minuit ?', 'De ma fenêtre, oui. **Achille était parfait. Comme chaque année.**'],
        ['Avait-il des ennemis ?', 'Achille ? On ne peut pas détester quelqu’un qui ne parle pas.'],
        ['Que se passe-t-il si la fête est annulée ?', 'La banque reprend le palais le 15 janvier. Vous avez d’autres questions ?']
      ],
      sign: 'H. Vautrin'
    },
    clue: c1('Héloïse dit n’avoir pas quitté son bureau de 18 h à 19 h 25. Sans cette fête, le palais ferme.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'book', title: 'Le petit livre de Monsieur Minuit', support: 'Cahier d’Achille Beaudoin, pour celui qui le remplacera',
    content: {
      title: 'COMMENT ÊTRE MONSIEUR MINUIT', edition: 'À l’usage du suivant',
      intro: 'Tu ne gagneras pas beaucoup d’argent. Mais une fois par an, tout le monde sera heureux en même temps, et ce sera un peu ta faute.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Puis-je parler ?', '**Jamais en public.** Octave parle pour toi. Tu comptes sur tes doigts, et la salle crie.'],
        ['Par quel doigt commencer ?', 'À « neuf », plie le petit doigt. Moi, c’est toujours le **droit** : le **gauche**, la piste me l’a pris en 1991. Dans mon gant, il y a un doigt de bois. **Il ne se plie pas.**'],
        ['Qu’est-ce que le Rebours ?', 'La mécanique que tu portes au cou. **Elle ne donne pas l’heure : elle dit combien de temps il reste avant minuit.** À 18 h, elle marque 6 h 00. À minuit, zéro.'],
        ['Est-elle fiable ?', 'Je la règle chaque midi. Elle ne s’arrête que si on la casse.'],
        ['Et si j’ai le trac ?', 'Va dans un endroit bruyant, et parle tout haut. Personne ne t’entendra. Moi, ça me fait du bien.']
      ],
      footer: 'On te confie minuit. Fais attention de ne pas le casser.'
    },
    clue: c1('Achille ne peut pas plier le petit doigt gauche : il est en bois. Le Rebours indique le temps qui reste avant minuit, pas l’heure. Il ne s’arrête que si on le casse.', 'Rien.')
  }
];
