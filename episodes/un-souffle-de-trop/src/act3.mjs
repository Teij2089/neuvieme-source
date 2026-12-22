// Un souffle de trop — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Plus vite que la lumière »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'ÉQUIPAGE DU LIÈVRE — ENQUÊTE';
const morse = (s) => s.replace(/([·−])(?=[·−])/g, '$1\u2060'); // un code ne se coupe jamais en fin de ligne

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'audio', title: 'Le message de 18 h 02', support: 'Retrouvé dans la mémoire de l’antenne',
    content: {
      ref: 'Centre Clairvoix — **samedi 18/01/2042, 18 h 02** — message reçu à la cabine radio, jamais transmis à l’équipage',
      lines: [
        { sp: 'Rémi Ansart', t: 'La Tortue, ici Rémi. Asseyez-vous, c’est une grande nouvelle.' },
        { sp: 'Rémi Ansart', t: 'On a étudié votre fuite. C’est trop dangereux. **La base ferme. On vous ramène tous à la maison.**' },
        { sp: 'Rémi Ansart', t: '**La Cigogne décolle ce soir, à 20 h. Elle sera au-dessus de vous mardi, à 19 h.** Il y a de la place pour tout le monde. J’ai fait mettre des couvertures.' },
        { sp: 'Rémi Ansart', t: 'Allumez la **balise** : sans elle, elle ne pourra pas se poser. Elle vous attendra vingt-quatre heures. Pas une de plus.' },
        { sp: 'Rémi Ansart', t: 'Répondez-moi. … La Tortue ? … Répondez.' }
      ],
      voices: { 'Rémi Ansart': { pitch: 0.92, rate: 0.98 } }
    },
    clue: c3('Samedi à 18 h 02, la Terre a ordonné le retour et envoyé un vaisseau, la Cigogne. Il attend au-dessus de la base depuis mardi, 19 h. Sans la balise, il ne peut pas se poser. Quelqu’un a reçu ce message et n’a rien dit.', 'Rien seul ; avec C13 : Ulysse était seul à la radio.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Les filtres des pièces, feuille 2', support: 'Relevé sorti de l’imprimante, au marteau',
    content: {
      org: 'FILTRES DES PIÈCES — FEUILLE 2 SUR 2', title: 'GAZ ATTRAPÉ, DIX MINUTES PAR DIX MINUTES — MARDI 21/01/2042',
      intro: 'Suite de la feuille 1. Les deux feuilles réunies redonnent bien le total du filtre général.',
      cols: ['Pièce', '22:34 à 22:44', '22:44 à 22:54', '22:54 à 23:04', '23:04 à 23:14'],
      rows: [
        ['**Coupole**', '**0 g**', '**0 g**', '**0 g**', '**0 g**'],
        ['Poste de commande', '0 g', '0 g', '0 g', '4 g'],
        ['Carré', '7 g', '7 g', '7 g', '7 g'],
        ['Infirmerie', '**14 g**', '**14 g**', '**14 g**', '**14 g**'],
        ['**Cabine radio**', '**8 g**', '**8 g**', '**8 g**', '**8 g**'],
        ['Atelier', '7 g', '7 g', '7 g', '7 g'],
        ['Cabines', '0 g', '0 g', '0 g', '0 g']
      ],
      notes: ['Cabine radio : « Toujours un peu plus que les autres, depuis l’automne. I. »']
    },
    clue: c3('Personne ne respirait dans la coupole : Ulysse ment. Personne dans les cabines : Gustave et Kofi mentent aussi. Deux personnes à l’infirmerie, une au carré, une à l’atelier. À la radio, une personne qui respire 8 g toutes les dix minutes : une femme enceinte.', 'Selma Khoury, Gustave Pommier, Wanda Zielinski, Kofi Mensah, Apolline Marelle : chacun respire ailleurs que dans le couloir technique.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'report', title: 'La convention des mille jours', support: 'Classeur du poste de commande',
    content: {
      org: 'CONVENTION DE LA BASE DU LAC DES SONGES', ref: 'Signée le mercredi 27 avril 2039, jour 1', title: 'EXTRAITS',
      sections: [
        { h: 'Article 7', p: ['Une base habitée **mille jours de suite** devient un village. **Personne ne peut plus la fermer.**'] },
        { h: 'Article 8', p: ['Si un **ordre de retour** est reçu avant la fin du millième jour, **le compte s’arrête**, et la base ferme pour toujours.'] },
        { h: 'Article 12', p: ['En cas de mort suspecte, l’enquête revient à ceux qui étaient dehors.'] },
        { h: 'Article 13', p: ['Un commandant qui cache un ordre n’est plus commandant.'] }
      ],
      sign: 'Lu et accepté : U. Santerre'
    },
    clue: c3('Si l’ordre de retour était reçu avant la fin du jour 1000, lundi à minuit, la base fermait pour toujours. Reçu samedi, jour 998, il condamnait la Tortue. En le cachant, Ulysse gagnait un village.', 'Rien.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La petite couverture', support: 'Trouvée au fond du panier d’Iris Belair',
    content: {
      ref: 'Planche n° 4 — Une couverture de laine jaune, soixante centimètres sur soixante — finie mardi',
      plates: [
        { ill: 'to_laine', params: { v: 1 }, caption: 'Photo 1 — Bien trop petite pour un lit. **Trois rangs ne sont pas comme les autres : ils ont des points ronds et des points longs.** Un petit espace sépare chaque lettre.' },
        { ill: 'to_laine', params: { v: 2 }, caption: morse('Photo 2 — Rang du haut : **−··· / −−− / −· / ·−−− / −−− / ··− / ·−·**') },
        { ill: 'to_laine', params: { v: 3 }, caption: morse('Photo 3 — Rang du milieu : **·−−· / · / − / ·· / −** puis rang du bas : **··· / −−− / ··− / ··−· / ··−· / ·−·· / ·**') }
      ]
    },
    clue: c3('Trois rangs de la couverture sont tricotés en morse. Avec l’alphabet de la Gazette (A11), ils forment trois mots.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'Fouille de la cabine d’Ulysse Santerre', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 5 — Cabine du commandant — 22/01/2042, 16 h 50',
      plates: [
        { ill: 'to_cabine', params: { v: 1 }, caption: 'Photo 1 — Une boîte à boutons, bien rangée. Au milieu des boutons, **le fusible de la balise**.' },
        { ill: 'to_cabine', params: { v: 2 }, caption: 'Photo 2 — Dans la poche de sa veste, un mot : « **Mardi, 22 h 30, chez les abeilles.** Viens avec la vérité. J’apporte le thé. **I.** »' }
      ]
    },
    clue: c3('Ulysse a retiré le fusible de la balise : il savait qu’un vaisseau attendait. Et Iris lui avait donné rendez-vous dans la serre, mardi à 22 h 30.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'photo', title: 'La Terre, heure par heure', support: 'Affiche décrochée dans la coupole',
    content: {
      ref: 'Affiche — « Ce qu’on voit de la Terre, un soir de pleine Terre » — heure de la base',
      plates: [
        { ill: 'to_terre', params: { v: 3 }, caption: 'Au milieu de la Terre — **0 h** : l’océan Pacifique, vers la Nouvelle-Zélande. **3 h** : l’Australie, côté est. **6 h** : l’Indonésie. **9 h** : l’océan Indien. **12 h** : l’Afrique. **15 h** : l’océan Atlantique. **18 h** : l’Amérique du Sud. **21 h** : l’océan Pacifique, au large de l’Amérique.' },
        { ill: 'to_terre', params: { v: 4 }, caption: 'En bas de l’affiche, au crayon : « Elle tourne sur elle-même en un jour. **C’est la plus grande horloge du monde, et elle est toujours à l’heure.** I. »' }
      ]
    },
    clue: c3('Vue de la Lune, la Terre montre l’Afrique en son milieu vers midi, et le Pacifique, tout bleu, vers 22 h 41. La photo d’Ulysse a été prise dix heures plus tôt.', 'Rien ; elle détruit l’alibi d’Ulysse Santerre.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'B', type: 'report', title: 'L’antenne et la balise', support: 'Rapport de la mécanicienne',
    content: {
      org: 'ATELIER DE LA TORTUE', ref: 'Sortie du 22/01/2042, 16 h 25', title: 'CE QUI N’EST PAS CASSÉ',
      sections: [
        { h: 'La grande antenne', p: ['Pas une bosse, pas une rayure. **Aucune pierre ne l’a touchée.** Le câble a été **débranché à la main**, et le bouchon revissé bien droit. Par quelqu’un de soigneux.'] },
        { h: 'Sa mémoire', p: ['Dernier message reçu : samedi, **18 h 02**. Câble débranché : samedi, **18 h 20**.'] },
        { h: 'La balise', p: ['Éteinte. **Il manque son fusible.** On l’a retiré à la main, lui aussi.'] },
        { h: 'Qui est sorti samedi', p: ['Une seule personne, d’après le cahier du vestiaire : **U. Santerre, de 18 h 08 à 18 h 37**. Loquet fermé par M. Novak. Motif : « Vérifier une lampe. »'] }
      ],
      sign: 'W. Zielinski'
    },
    clue: c3('L’antenne n’est pas cassée. Elle a été débranchée à la main samedi à 18 h 20, dix-huit minutes après l’ordre de retour. Une seule personne était dehors : Ulysse Santerre.', 'La pierre qui aurait cassé l’antenne.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Une fiche sans nom', support: 'Remise par le docteur Khoury, le nom découpé aux ciseaux',
    content: {
      org: 'INFIRMERIE — FICHE CONFIDENTIELLE', ref: 'Patient n° 5', hand: true,
      fields: [
        ['Motif', '**Grossesse, dix-neuvième semaine.**'],
        ['Derniers contrôles', '**Samedi 18, de 17 h 45 à 18 h 40.** Mardi 21, à 17 h 40.'],
        ['Santé', 'Excellente. Le bébé bouge beaucoup. **Surtout quand on lui lit des histoires.**'],
        ['Respiration', 'Un peu plus que les autres, forcément.'],
        ['Qui est au courant ?', 'Moi. Et Iris, depuis dimanche. Elle n’a rien demandé : elle a une balance.'],
        ['Le père ?', 'Elle le lui dira. Elle cherche la phrase.'],
        ['Remarque', 'Elle m’a demandé si un mensonge pouvait faire du mal au bébé. J’ai répondu que non. J’aurais dû lui demander lequel.']
      ],
      sign: 'S. K.'
    },
    clue: c3('Quelqu’un attend un enfant depuis dix-neuf semaines : c’est le second souffle, celui qui grandit. Cette personne lit des histoires à voix haute. Samedi, à 18 h 02, elle était à l’infirmerie. Et elle ment sur quelque chose.', 'Rien seul.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'Sous la deuxième tasse', support: 'Lettre trouvée par Gustave Pommier en rangeant la serre',
    content: {
      from: ['Iris Belair', 'Le bureau aux balances'],
      to: ['Ulysse Santerre', 'Poste de commande'],
      place: 'Lac des Songes', date: 'le 21 janvier 2042',
      subject: 'Au cas où je n’arriverais pas à le dire',
      body: [
        'Ulysse, je sais, pour l’antenne. Une antenne qui casse, ça tousse. Samedi, à 18 h 20, celle-là n’a pas toussé. Elle s’est tue d’un coup, comme une lampe qu’on éteint. Et depuis, la Terre répond trop vite.',
        'Tu n’es pas méchant. Tu n’as même pas peur de la Terre. **Tu as peur que personne ne t’y attende.**',
        'Alors voilà. Ma maison a une **chambre d’amis**. Elle donne sur un tilleul. J’ai fait faire une deuxième clé. Elle est dans l’enveloppe.',
        'Rebranche-la, et dis-leur. Si demain à midi ce n’est pas fait, je le dirai, moi. Tout le monde a le droit de rentrer. **Toi aussi. On compte tout le monde.**'
      ],
      sign: 'Iris'
    },
    clue: c3('Iris avait compris qu’Ulysse avait débranché l’antenne. Elle lui laissait jusqu’au lendemain midi pour parler. Et elle lui offrait une chambre, sur Terre. Il n’est jamais entré boire le thé : il n’a jamais lu cette lettre.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition d’Ulysse Santerre', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 16 h 55', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Ulysse SANTERRE, 58 ans, commandant'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['La Terre ne répondait plus depuis samedi. Vous le saviez.', '**Une pierre a cassé l’antenne, samedi à midi.** Je ne l’ai dit à personne. Vous auriez vu leurs visages. Je voulais que tout le monde respire.'],
        ['Qui jouait Céleste ?', 'C’était mon idée. La mienne. Laissez cette personne tranquille.'],
        ['Où étiez-vous à 22 h 41 ?', '**Dans la coupole.** Vous avez ma photo.'],
        ['Qui d’autre que vous a entendu ce cri ?', '**Wanda, je crois.** Demandez-lui.']
      ],
      sign: 'U. Santerre'
    },
    clue: c3('Ulysse ment trois fois : l’antenne n’est pas cassée (C07), la coupole était vide (C02), et personne d’autre n’a entendu le cri. Il reconnaît avoir demandé à quelqu’un de jouer Céleste.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Le Courrier de Clairvoix', support: 'Envoyé par Rémi Ansart, avec un cœur',
    content: {
      masthead: 'LE COURRIER DE CLAIRVOIX', date: 'Mercredi 22 janvier 2042', issue: 'Édition de midi',
      kicker: 'ESPACE', headline: 'La Cigogne tourne, la Tortue se tait',
      standfirst: 'Un vaisseau attend au-dessus de la base. Personne ne lui répond.',
      byline: 'Par Lubin Tisserand',
      paras: [
        'Partie samedi à 20 h, la Cigogne devait ramener tout l’équipage. Depuis mardi, 19 h 05, elle passe au-dessus du lac des Songes **toutes les deux heures, phares allumés**. « On leur fait des signes », dit sa pilote. Sans la balise, elle ne peut pas se poser. **Dernier passage possible : ce soir, à 19 h 05.**',
        'Le commandant, Ulysse Santerre, n’a pas remis les pieds sur Terre depuis quatorze ans. Sa maison est vendue. « Il disait : en bas, personne ne m’attend », raconte un ancien collègue.',
        'Au centre, Rémi Ansart n’a pas quitté son poste depuis samedi. Il y dort. Il répète la même phrase toutes les dix minutes. Sous un grand soleil : **il n’a pas plu à Clairvoix depuis trois semaines.**'
      ]
    },
    clue: c3('Le vaisseau passe toutes les deux heures, phares allumés : c’est l’étoile qui clignote. Dernier passage à 19 h 05. Rémi n’a jamais été en congé, et il ne pleut pas à Clairvoix : « Céleste » n’y était pas.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'B', type: 'cctv', title: 'La vidéo de Kofi Mensah', support: 'Donnée par Kofi, les yeux baissés',
    content: {
      cam: 'CARRÉ — vidéo de K. Mensah pour ses filles', period: 'Mardi 21/01/2042, de 22:36:00 à 23:06:30, sans coupure',
      note: 'La caméra montre toute la pièce et ses portes. Kofi Mensah est seul. **Personne ne traverse le carré.** Dernière colonne : ce qu’il regarde. Vidéos gardées dans la machine depuis samedi : quatre. État : « En attente d’envoi. »',
      rows: [
        ['22:36:00', '« Bonsoir, mes grandes. Papa va très bien. » Il sourit.', 'La caméra'],
        ['**22:43:00**', '**Un long souffle dans les tuyaux, pendant une minute.** « Vous entendez ? La maison soupire. »', 'Le plafond'],
        ['22:44:30', 'Il présente un caillou. Le caillou s’appelle Bernard.', 'Bernard'],
        ['22:52:30', 'Le même souffle, à l’envers. « Tiens. Elle a repris sa respiration. »', 'Le plafond'],
        ['23:05:10', 'Il ne dit plus rien, pendant douze secondes. « Ce n’est rien. Une étoile. » Il s’essuie les yeux.', 'La verrière'],
        ['23:06:30', '« Je rentre bientôt. C’est promis. »', 'La caméra']
      ]
    },
    clue: c3('Kofi est au carré de 22:36 à 23:06, seul, et personne ne traverse la pièce. Le « souffle dans les tuyaux » de 22:43 et de 22:52, c’est l’air de la serre qui part, puis qui revient. Il a vu une étoile clignoter à 23 h 05.', 'Kofi Mensah. Et toute personne obligée de passer par le carré pour aller à la serre.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Ce que disent les machines', support: 'Quatre mémoires, une seule feuille',
    content: {
      org: 'BASE DU LAC DES SONGES — RELEVÉS', title: 'RADIO, TÉLÉPHONE, PRESSE',
      cols: ['Machine', 'Ce qu’elle a noté'],
      rows: [
        ['Tours de garde à la radio, tous les jours', '**8 h – 12 h : A. Marelle.** 12 h – 16 h : K. Mensah. **16 h – 20 h : U. Santerre.** **20 h – minuit : A. Marelle.** Une seule personne à la fois, porte fermée. Ce mercredi, toute la journée : A. Marelle, sur ordre du commandant.'],
        ['Appels de « Céleste »', 'Samedi, 20 h. Dimanche et lundi, 9 h et 20 h. Mardi, 9 h, 20 h et **23 h 06**. Mercredi, 8 h.'],
        ['Téléphone intérieur, mardi soir', '**23:05:10 — du couloir technique vers la cabine radio**, 40 secondes. **23:06:00 — de la cabine radio vers le vestiaire du sas**, 35 secondes.'],
        ['Presse de l’atelier, mardi soir', '**De 22:31 à 23:05 : 68 pièces, une toutes les 30 secondes.** À chaque pièce, il faut les deux mains sur les boutons. Empreintes : W. Zielinski.']
      ],
      notes: ['L’ordre de vider le sas n’est pas venu de la Terre. Il a fait vingt mètres.']
    },
    clue: c3('Tous les appels de « Céleste » tombent pendant les tours de garde d’Apolline Marelle. L’ordre de 23 h 06 est parti de la cabine radio, juste après un appel du couloir technique. Wanda était à sa presse. Samedi à 18 h 02, Ulysse était seul à la radio.', 'Wanda Zielinski. Apolline Marelle n’est pas dans le couloir technique : elle répond au téléphone.')
  }
];
