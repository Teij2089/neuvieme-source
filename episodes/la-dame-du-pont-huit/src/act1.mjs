// La Dame du pont huit — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'PAQUEBOT L’AMARANTE — ENQUÊTE DE BORD';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la directrice hôtelière', support: 'Rapport remis à votre équipe',
    content: {
      org: 'PAQUEBOT L’AMARANTE — SERVICE HÔTELIER', ref: 'Décès d’une passagère — pont 8, cabine 812', title: 'RAPPORT D’ÉVÉNEMENT',
      meta: [['Date', 'Dimanche 18 avril 2032, 5 h 50'], ['Rédactrice', 'Cordélia MORNAY, directrice hôtelière'], ['Lieu', 'Pont 8, cabine 812']],
      paras: [
        'À **23 h 40**, le mousse Désiré apporte la tisane de Mme QUÉMÉNER, 84 ans, dans sa cabine. **Elle dort. Elle respire. Il l’a vue.**',
        'À 5 h 30, le garçon de cabine du pont 8, Nilo SARMENTO, ouvre la porte pour le thé du matin. Mme QUÉMÉNER est morte dans son lit. C’était son cœur.',
        'Elle ne se séparait jamais de ses gouttes. **On a retrouvé le flacon dans le chariot de Nilo SARMENTO.** Il était seul sur le pont 8 toute la nuit. Il dit qu’il ne comprend pas.',
        'Plusieurs passagers l’avaient entendu dire, samedi, dans le couloir : « Elle va tout découvrir. » Je n’accuse personne. Je constate.',
        'De mon côté, j’ai présenté le gala de 22 h à 0 h 45, devant trois cents passagers. Je le regrette. J’aurais préféré être auprès d’elle.'
      ],
      sign: 'C. Mornay'
    },
    clue: c1('Version officielle : Célestine Quéméner est vivante à 23 h 40, dans la cabine 812. Elle meurt pendant la nuit, sans ses gouttes. Le flacon était chez Nilo Sarmento.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Constat du médecin de bord', support: 'Formulaire rempli à la main',
    content: {
      org: 'CONSTAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Infirmerie de L’Amarante, pont 4', hand: true,
      fields: [
        ['Nom et prénom', 'QUÉMÉNER Célestine, née le 14/02/1948'],
        ['Médecin', 'Dr Solveig Loisel, médecin de bord'],
        ['Heure de l’examen', '6 h 05, cabine 812'],
        ['Position', 'Dans son lit, sur le dos, tout habillée, gilet boutonné, couverture jusqu’au menton'],
        ['Cause probable', 'Le cœur. **Aucune blessure.** Avec ses gouttes, elle aurait eu le temps d’attendre mon arrivée.'],
        ['Heure du décès', 'Le corps est encore tiède : je dirais **vers 1 h du matin**. … Mais la couverture chauffante marche à fond. Je n’aime pas les couvertures chauffantes.'],
        ['Ses gouttes', 'Trois gouttes sous la langue. Elle les gardait dans la poche de son gilet, jour et nuit.'],
        ['Suite', 'Je veux la revoir avec vous, en vidéo. J’ai trente malades du mal de mer et deux mains.']
      ],
      sign: 'Dr S. Loisel', stamp: 'L’Amarante — infirmerie'
    },
    clue: c1('Le cœur s’est arrêté, sans blessure. L’heure « vers 1 h » dépend de la température, et la couverture chauffante la fausse.', 'Une agression à coups ou à l’arme.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La cabine 812', support: 'Photos prises à 6 h 20',
    content: {
      ref: 'Cabine 812 — photos de l’équipe',
      plates: [
        { ill: 'dp_cabine', params: { v: 1 }, caption: 'Le bureau, face au lit. Des lunettes, un tricot, onze carnets bien rangés. **Aucun plateau, aucune tasse, aucune théière.**' },
        { ill: 'dp_cabine', params: { v: 2 }, caption: 'Le bouton de la couverture chauffante. **Il est tourné à fond**, et le thermomètre de la cabine marque 26 degrés. Dehors, c’est presque les tropiques.' },
        { ill: 'dp_cabine', params: { v: 3 }, caption: 'Les pantoufles, au pied du lit. **Les semelles sont blanches de sel**, encore humides. On ne ramasse pas de sel sur un tapis.' },
        { ill: 'dp_cabine', params: { v: 4 }, caption: 'La fenêtre de la 812. La mer, le ciel, et rien d’autre. Célestine Quéméner a collé un petit mot sur la vitre : « Ne rien mettre devant, merci. »' }
      ]
    },
    clue: c1('Le plateau de la tisane n’est pas là, la couverture chauffante est à fond par 26 degrés, et les pantoufles ont marché dehors, près de la mer.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan des ponts', support: 'Plan de sécurité',
    content: {
      ref: 'L’Amarante — plan de sécurité, vu de côté', ill: 'dp_plan',
      notes: ['Les ponts 7 et 8 ont été dessinés sur le même calque : mêmes couloirs, mêmes portes, mêmes meubles, au centimètre près.', 'Travaux de peinture en cours : **dans les deux couloirs, les numéros des portes sont simplement accrochés**, en attendant d’être revissés. Les panneaux des paliers aussi.', 'L’escalier de service monte de la cuisine (pont 5) jusqu’en haut. **Entre deux ponts, il y a toujours 21 marches.** Pas de caméra dans l’escalier.'],
      table: { cols: ['Trajet, depuis l’escalier de service', 'Temps'], rows: [
        ['Grand Salon, loges, cuisines, galerie photo, bureau de l’hôtel (pont 5)', '1 min'],
        ['Infirmerie (pont 4)', '1 min'],
        ['Cabines du pont 6', '2 min'],
        ['Cabines du pont 7, promenade et canots', '2 min'],
        ['Cabines du pont 8', '3 min'],
        ['Machines (pont 3)', '2 min'],
        ['Passerelle (pont 10)', '5 min'],
        ['D’une cabine du pont 7 au canot d’en face', '1 min'],
        ['De la promenade du pont 7 à une cabine du pont 8, par l’ascenseur', '4 min']
      ] }
    },
    clue: c1('Les ponts 7 et 8 sont identiques. Les numéros des portes et des paliers se décrochent. Il y a 21 marches entre deux ponts.', 'Rien seul.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Le couloir et la porte', support: 'Photos prises à 6 h 30',
    content: {
      ref: 'Pont 8 — photos de l’équipe',
      plates: [
        { ill: 'dp_couloir', params: { v: 1 }, caption: 'Le couloir du pont 8. Un long tapis **bleu**, vingt portes de chaque côté, des bâches de peintre. Tout au bout, le palier de l’escalier de service.' },
        { ill: 'dp_couloir', params: { v: 2 }, caption: 'La porte de la 812. **Le numéro pend un peu de travers.** Les autres, dans tout le couloir, sont bien droits.' }
      ]
    },
    clue: c1('Au pont 8, le tapis est bleu. Quelqu’un a touché au numéro de la 812, et l’a raccroché trop vite.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Postes, cabines et passes', support: 'Feuille affichée à l’office',
    content: {
      org: 'L’AMARANTE — QUI APPELER, QUI OUVRE QUOI', title: 'Nuit du samedi 17 au dimanche 18 avril 2032',
      intro: 'Depuis un téléphone du bord, composez les quatre chiffres.',
      cols: ['Personne', 'Poste', 'Où dort-elle ?', 'Passe'],
      rows: [
        ['Nilo Sarmento, garçon de cabine', '70 07 (office du pont 8)', 'Équipage, pont 3', '**Passe hôtel n° 2**'],
        ['Cordélia Mornay, directrice hôtelière', '70 02 (bureau de l’hôtel)', 'Cabine 610', '**Passe hôtel n° 1**'],
        ['Ludmila Orsini, cantatrice', '70 03 (loge)', 'Cabine 606', 'Aucun'],
        ['Baron Aymeric de Saint-Fiacre, passager', '78 14 (cabine 814)', 'Cabine 814', 'Aucun'],
        ['Émilien Vallon, lieutenant', '70 01 (passerelle)', 'Pont 10', 'Aucun'],
        ['Ursule Ferreira, chef mécanicienne', '70 04 (machines)', 'Pont 3', 'Passe technique : machines seulement'],
        ['Gwenaëlle Quéméner, passagère', '76 40 (cabine 640)', 'Cabine 640', 'Aucun']
      ],
      notes: ['Cabine 812 : poste 78 12. Infirmerie : 70 05. Cuisines : 70 06. Galerie photo : 70 08. Télévision de bord, Canal Amarante : 70 10.', '**Un passe hôtel ouvre toutes les cabines.** Il n’en existe que deux.']
    },
    clue: c1('Deux personnes ont un passe hôtel : Cordélia Mornay et Nilo Sarmento.', 'Tous les autres : ils n’ouvrent pas les cabines.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Écoute n° 1 — la cabine 814', support: 'Écoute autorisée par la commandante',
    content: {
      ref: 'Écoute n° 1 — dimanche 18 avril 2032, 6 h 12 — du poste 78 14 vers le poste 70 06',
      lines: [
        { sp: 'Aymeric de Saint-Fiacre', t: 'Chef Baptistin ? C’est… c’est Aymé.' },
        { sp: 'Chef Baptistin', t: 'Monsieur Aymé ! Vous avez oublié votre tablier.' },
        { sp: 'Aymeric de Saint-Fiacre', t: 'Chut. On va demander où j’étais, cette nuit. J’ai dit : au casino.' },
        { sp: 'Chef Baptistin', t: 'Au casino ? **Vous avez fait la plonge avec nous de dix heures et quart à minuit et demi. Quatre cents assiettes !** Vous n’en avez cassé que deux.' },
        { sp: 'Aymeric de Saint-Fiacre', t: 'Un baron ne fait pas la vaisselle, chef.' },
        { sp: 'Chef Baptistin', t: 'Un baron, non. Mais monsieur Aymé, si. Et il chante bien, en plus.' },
        { sp: 'Aymeric de Saint-Fiacre', t: '… Personne ne doit savoir. Elle, elle le savait. Elle m’avait tricoté des gants. En caoutchouc, ça ne se tricote pas. Elle avait essayé quand même.' },
        { sp: 'Chef Baptistin', t: 'Je garde votre tablier au chaud.' }
      ],
      voices: { 'Aymeric de Saint-Fiacre': { pitch: 0.88, rate: 0.94 }, 'Chef Baptistin': { pitch: 0.8, rate: 1.08 } }
    },
    clue: c1('Le « baron » n’était pas au casino : il lavait la vaisselle en cuisine, de 22 h 15 à 0 h 30. Célestine Quéméner connaissait son secret, et le gardait.', 'À vérifier : Aymeric de Saint-Fiacre, avec les cuisines.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le petit guide de la passagère perpétuelle', support: 'Cahier écrit par Célestine Quéméner',
    content: {
      title: 'PETIT GUIDE POUR NE PAS SE PERDRE', edition: 'À l’usage des nouveaux — onzième année à bord',
      intro: '« J’habite ici depuis onze ans. C’est moins cher qu’on ne croit, la vue change tous les matins, et on ne me demande jamais si j’ai bien pris mon bain. C. Q. »',
      cols: ['Conseil', 'Ce qu’il faut savoir'],
      rows: [
        ['1. Les deux jumeaux', 'Le pont 7 et le pont 8 sont pareils. On se trompe tout le temps. **Regardez vos pieds : le tapis est bleu au 8, et vert au 7.**'],
        ['2. Les escaliers', '**21 marches par pont.** Comptez-les, c’est bon pour les genoux et pour la mémoire.'],
        ['3. Les fenêtres', 'Au 8, on voit la mer. **Au 7, on voit le ventre orange d’un canot de sauvetage.** Ces cabines-là se vendent mal. C’est dommage : un canot, ça ne parle pas trop fort.'],
        ['4. La tisane', 'Verveine, à 23 h 40. **Je ne dors jamais avant de l’avoir bue.** Et je rends toujours la tasse.'],
        ['5. Les gens', 'Apprenez les prénoms. Ils sont 210. J’ai mis quatre mois. Après, vous n’êtes plus jamais seul.']
      ],
      table2: { title: 'Pour les nouveaux, le premier soir', cols: ['Si vous…', 'Alors…'], rows: [['avez le mal de mer', 'Regardez l’horizon, pas la soupe'], ['êtes perdu', 'Descendez. En bas, il y a toujours quelqu’un qui travaille'], ['êtes triste', 'Cabine 812. Frappez deux fois']] },
      footer: 'Dernière page, au crayon : « Une maison, ce n’est pas un endroit qui ne bouge pas. C’est un endroit où l’on remarque votre absence. »'
    },
    clue: c1('Tapis bleu au pont 8, vert au pont 7. 21 marches par pont. Au pont 7, un canot orange bouche la fenêtre. Célestine Quéméner ne dormait jamais avant sa tisane de 23 h 40.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Le cahier de la cuisine', support: 'Services en cabine, nuit du gala',
    content: {
      org: 'CUISINES — PONT 5', title: 'Plateaux envoyés en cabine, samedi 17 avril',
      intro: 'On note chaque plateau qui sort, et chaque tasse qui rentre. La vaisselle de L’Amarante est comptée.',
      cols: ['Départ', 'Cabine', 'Plateau', 'Rapporté'],
      rows: [
        ['21:05', '733', 'Un bouillon', 'Oui'],
        ['21:50', '820', 'Une orange, deux couteaux', 'Oui'],
        ['22:30', '640', 'Un thé', 'Oui'],
        ['23:36', '**812**', 'Verveine de Mme C., porté par Désiré', '**Non : théière, tasse et plateau manquent**']
      ],
      notes: ['Note de service, 23 h 10, signée C. M. : « Ce soir, c’est Désiré qui porte la tisane à la 812. **Le monte-charge est pris par le buffet : qu’il monte par l’escalier de service.** Nilo est fatigué, il se repose. »', 'Désiré a 16 ans. C’est son premier voyage. Il n’avait jamais servi en cabine.']
    },
    clue: c1('La vaisselle de la tisane n’est jamais revenue. Et l’on a envoyé à la 812, par l’escalier, un mousse qui n’y était jamais allé.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Nilo Sarmento', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-01 — 18/04/2032, 6 h 25', title: 'AUDITION',
      meta: [['Entendu', 'Nilo SARMENTO, 26 ans, garçon de cabine'], ['Où', 'À l’office du pont 8. Il a proposé du thé, puis il s’est assis par terre.']],
      qa: [
        ['Où étiez-vous cette nuit ?', '**Ici. À l’office. Toute la soirée.** J’ai plié des serviettes. En cygnes.'],
        ['Il n’y a pas de cygnes.', '… Je les ai dépliés.'],
        ['Pourquoi ses gouttes étaient-elles dans votre chariot ?', 'Je ne sais pas. Je ne les touche jamais. Elle les garde contre elle. C’est moi qui couds la poche, quand elle se découd.'],
        ['« Elle va tout découvrir. » C’est vous qui l’avez dit ?', 'Oui. Ce n’est pas… Je parlais d’un cadeau. Une surprise. Je ne peux pas vous dire. J’ai promis à deux cent neuf personnes.'],
        ['Vous l’aimiez bien ?', 'Elle me demandait tous les matins si j’avais bien dormi. Moi. Le garçon de cabine. **Personne ne demande ça au garçon de cabine.**']
      ],
      sign: 'N. Sarmento'
    },
    clue: c1('Nilo dit qu’il était à l’office toute la soirée, et il ment mal. Il cache une surprise, que « deux cent neuf personnes » connaissent.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Le Petit Amarante', support: 'Journal de bord des passagers, glissé sous les portes',
    content: {
      masthead: 'LE PETIT AMARANTE', date: 'Samedi 17 avril 2032', issue: 'n° 8 du voyage', kicker: 'CE SOIR', headline: 'Le gala de la dernière nuit',
      standfirst: 'Demain à 10 h, nous serons à quai à Port-Alizé. Ce soir, on danse, en habit, sur la mer.', byline: 'La rédaction du bord',
      paras: [
        'Cordélia Mornay, notre directrice hôtelière, présentera la soirée, **de 22 h à 0 h 45**. « Je ne quitterai pas la scène », promet-elle.',
        '**De 22 h 36 à 23 h 04**, Ludmila Orsini chantera « La Dame des îles », en entier. Vingt-huit minutes, et un contre-ut tout à la fin. Elle reviendra à 0 h 10 pour le bouquet final.',
        'De 23 h 04 à 0 h 10, la grande tombola, tirée numéro par numéro par Cordélia Mornay. Premier lot : un parapluie.',
        'Cette croisière est complète : **300 passagers, 8 nuits**, 210 membres d’équipage. Le service est compris : 14 € par passager et par nuit, « entièrement reversés à l’équipage », rappelle la direction.'
      ],
      sidebar: { h: 'Le carnet du bord', paras: ['Mme Célestine Quéméner fête sa onzième année à bord. Petit déjeuner avec tout l’équipage, dimanche à 9 h. Elle promet « une annonce, avec des chiffres ».', 'Sa nièce Gwenaëlle fait le voyage, pour la ramener à terre.'] }
    },
    clue: c1('Cordélia Mornay est sur scène, sauf peut-être pendant l’air de Ludmila Orsini. 300 passagers, 8 nuits, 14 € de service par nuit. Célestine Quéméner devait faire une annonce « avec des chiffres », à 9 h.', 'Rien seul.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Le compteur de la cabine 812', support: 'Relevé électrique, cabine par cabine',
    content: {
      org: 'L’AMARANTE — COMPTEURS DES CABINES', title: 'Cabine 812, nuit du 17 au 18 avril',
      intro: 'Chaque cabine a son petit compteur. Il voit ce qu’on allume, et ce qu’on éteint.',
      cols: ['De', 'À', 'Ce qui est allumé'],
      rows: [
        ['18:00', '21:40', 'Lampe de chevet, radio'],
        ['21:40', '00:55', '**Rien du tout**'],
        ['00:55', '00:58', 'Lampe du plafond'],
        ['00:56', '05:30', 'Couverture chauffante, au maximum'],
        ['05:30', '—', 'Lampe du plafond']
      ],
      notes: ['La veilleuse compte aussi : même la plus petite lampe se voit.', 'Au crayon, en marge : « Onze ans que je lui demande d’éteindre en sortant. Elle éteint toujours. U. F. »']
    },
    clue: c1('De 21 h 40 à 0 h 55, il n’y a aucune lumière dans la 812. La couverture chauffante a été allumée à 0 h 56.', 'La lampe que Désiré dit avoir vue à 23 h 40, si c’était bien la 812.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Cordélia Mornay', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-02 — 18/04/2032, 6 h 40', title: 'AUDITION',
      meta: [['Entendue', 'Cordélia MORNAY, 47 ans, directrice hôtelière'], ['Où', 'Au Grand Salon, au milieu des serpentins. Elle porte encore sa robe bleue à paillettes.']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Sur scène ! De 22 h à 0 h 45. Demandez à qui vous voulez : ils étaient trois cents.'],
        ['Et pendant l’air de Mme Orsini ?', '**En coulisses, derrière le rideau.** Je l’écoute toujours. Je pleure toujours au même endroit.'],
        ['Et après le gala ?', 'J’ai changé de chaussures, puis j’ai bu une coupe à la table de la commandante. À partir d’une heure cinq. Elle vous le dira.'],
        ['Mme Quéméner ?', 'Notre mascotte. Je l’adorais. Quand j’ai su que Désiré l’avait vue dormir, à 23 h 40, j’ai pensé : au moins, elle était tranquille.'],
        ['Et l’argent du service ?', 'Entièrement reversé. **Jusqu’au dernier centime.** Pourquoi cette question ? [Elle ramasse un serpentin, et elle l’enroule.]']
      ],
      sign: 'C. Mornay'
    },
    clue: c1('Cordélia Mornay était sur scène à 23 h 40, devant 300 personnes. Pendant l’air de Ludmila Orsini, elle dit être restée derrière le rideau. Personne ne l’y a vue.', 'Pour 23 h 40 : elle tirait la tombola.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Le carnet de Désiré', support: 'Page du carnet du mousse, recopiée avec son accord',
    content: {
      ref: 'Carnet de Désiré, 16 ans — « pour maman »',
      lines: [
        'Samedi soir. J’ai porté ma première tisane ! J’avais peur de renverser. Quand j’ai peur, je compte.',
        'J’ai compté les marches depuis la cuisine : **quarante-deux**. Sur le palier, il y avait écrit PONT 8. J’ai suivi le tapis vert. La porte 812 était entrouverte.',
        'Il y avait une petite lampe allumée. Mme Célestine dormait, tournée vers le mur, avec ses cheveux blancs qui dépassaient. **Elle ronflait un tout petit peu, et c’était joli. On aurait dit une chanson.**',
        'J’ai posé le plateau sur le bureau. Je n’ai pas regardé l’heure, mais au retour le chef a dit : 23 h 45, tu as été rapide.',
        'Par la fenêtre, on ne voyait pas la mer. On voyait **un gros ventre orange**. J’ai cru que c’était la lune, maman. Tu te rends compte ?'
      ]
    },
    clue: c1('Désiré a monté 42 marches, il a marché sur un tapis vert, et il a vu un gros ventre orange par la fenêtre. Il a laissé le plateau sur le bureau.', 'La cabine 812, si l’on sait lire.')
  }
];
