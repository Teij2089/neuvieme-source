// Un souffle de trop — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'ÉQUIPAGE DU LIÈVRE — ENQUÊTE';
// Morse : un code ne se coupe jamais en fin de ligne (U+2060), et reste collé à sa lettre (U+00A0).
const morse = (s) => s.replace(/([A-Z]) (?=[·−])/g, '$1\u00a0').replace(/([·−])(?=[·−])/g, '$1\u2060');

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport du commandant', support: 'Rapport remis à votre arrivée',
    content: {
      org: 'BASE DU LAC DES SONGES — « LA TORTUE »', ref: 'Rapport d’accident — 22/01/2042', title: 'RAPPORT D’ACCIDENT',
      meta: [['Date', 'Mercredi 22 janvier 2042, 12 h 30'], ['Rédacteur', 'Ulysse SANTERRE, commandant'], ['Lieu', 'Le sas']],
      paras: [
        'Mardi soir, Iris BELAIR enfile son scaphandre **toute seule** et entre dans le sas. Elle n’a prévenu personne. Un brin de laine se prend dans le joint du cou : le scaphandre fuit.',
        'Huit personnes respirent 336 g par heure. À 23 h 14, le filtre général n’en trouve que 327. Il manque 9 g, soit treize minutes d’une seule personne. **Elle a donc fermé son casque à 23 h 01.**',
        'À 23 h 10, Milan NOVAK vide le sas **sans regarder dedans**. **À 23 h 11, j’entends un cri dans l’interphone du sas.** À 23 h 14, je donne l’alerte. À 23 h 20, on ouvre. Trop tard.',
        'M. NOVAK parle d’un ordre de la Terre. **Le journal radio ne montre aucun appel de la Terre à cette heure-là.**',
        'Mercredi, à midi, nous avons voté. Quatre voix contre deux : M. NOVAK n’entrera pas dans le refuge. Il gardera sa part d’air, au gramme près. Je n’ai jamais rien signé d’aussi difficile.'
      ],
      sign: 'U. Santerre'
    },
    clue: c1('Version du commandant : Iris s’est équipée seule, a fermé son casque à 23 h 01, a crié à 23 h 11 ; Milan aurait vidé le sas sans regarder. Rien de tout cela n’est vérifié.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du docteur Khoury', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Infirmerie de la Tortue', hand: true,
      fields: [
        ['Nom et prénom', 'BELAIR Iris, née le 14/03/1979'],
        ['Médecin', 'Selma Khoury. Seul médecin à 384 000 km à la ronde. Je suis aussi sur votre liste de suspects. Je préfère l’écrire.'],
        ['Cause', 'Le manque d’air. On s’endort en quelques secondes. **Elle n’a pas eu le temps d’avoir mal.**'],
        ['Heure du décès', 'Je ne peux pas la donner. Demandez aux filtres : ils ont meilleure mémoire que moi.'],
        ['Pesée', '54 kg. **Avec son scaphandre : 66 kg.** (En kilos de la Terre. Ici, tout paraît six fois plus léger.)'],
        ['Autres malades à bord', 'Aucun.'],
        ['Obstacle médico-légal', 'OUI — examen complet en vidéo, caméra allumée, avec le Scientifique du Lièvre']
      ],
      sign: 'Dr S. Khoury', stamp: 'Infirmerie — la Tortue'
    },
    clue: c1('Iris est morte par manque d’air. Avec son scaphandre, elle pèse 66 kg de la Terre. Le docteur affirme qu’il n’y a aucun malade à bord.', 'Un coup, un poison, une piqûre.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le scaphandre d’Iris Belair', support: 'Photos prises au vestiaire du sas',
    content: {
      ref: 'Planche n° 1 — Vestiaire du sas — 22/01/2042, 14 h 05',
      plates: [
        { ill: 'to_combi', params: { v: 1 }, caption: 'Photo 1 — Le scaphandre, vu de dos, tel qu’on l’a trouvé sur elle. **Le loquet du dos est fermé.**' },
        { ill: 'to_combi', params: { v: 2 }, caption: 'Photo 2 — Sa cartouche d’air, posée sur la balance : **500 g, tout juste**.' },
        { ill: 'to_combi', params: { v: 3 }, caption: 'Photo 3 — Le joint du cou. Un brin de laine jaune y est coincé.' }
      ]
    },
    clue: c1('Le loquet du dos est fermé : quelqu’un d’autre l’a fermé. La cartouche pèse 500 g, comme une neuve : personne n’a jamais respiré dans ce scaphandre.', 'La version du commandant : elle ne s’est pas équipée seule, et elle n’a rien respiré dans son casque.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan de la Tortue et durées de trajet', support: 'Plan de sécurité, durées mesurées par votre équipe',
    content: {
      ref: 'Base du lac des Songes, dite « la Tortue » — vue de dessus',
      ill: 'to_plan',
      notes: [
        'Le **couloir technique** passe derrière la serre et la réserve. Une galerie de câbles le relie à l’atelier et au poste de commande. **On n’y entre qu’avec une clé.**',
        'Une vitre sépare la serre du couloir technique.',
        'Le sas a deux portes intérieures : celle du vestiaire, et une **porte de service**, qui donne sur le couloir technique.'
      ],
      table: {
        cols: ['Trajet', 'Durée'],
        rows: [
          ['Carré → poste de commande, radio, infirmerie ou cabines', '1 min'],
          ['Carré → coupole, serre, réserve ou vestiaire du sas', '2 min'],
          ['Vestiaire du sas → atelier', '1 min'],
          ['Vestiaire du sas → sas', '1 min'],
          ['Serre → couloir technique', '1 min'],
          ['Couloir technique → sas, par la porte de service', '1 min'],
          ['Couloir technique → réserve', '1 min'],
          ['Couloir technique → atelier', '2 min'],
          ['Couloir technique → poste de commande, **sans passer par le carré**', '3 min'],
          ['Sas → grande antenne, dehors, en scaphandre', '6 min']
        ]
      }
    },
    clue: c1('Durées de trajet. Avec une clé, on va de la serre au sas, puis au poste de commande, sans jamais traverser le carré. Sans clé, on traverse forcément le carré.', 'Avec d’autres pièces : Selma Khoury, Gustave Pommier, Apolline Marelle, Kofi Mensah.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Le sas', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 2 — Le sas — 22/01/2042, 14 h 10',
      plates: [
        { ill: 'to_sas', params: { v: 1 }, caption: 'Photo 1 — Le sas, vu par le hublot du vestiaire. Un sol lisse, deux portes intérieures, et la grande porte, qui donne sur la Lune.' },
        { ill: 'to_sas', params: { v: 2 }, caption: 'Photo 2 — La **porte de service**, côté couloir technique. **Fermée à clé.** Iris Belair n’avait aucune clé sur elle.' },
        { ill: 'to_sas', params: { v: 3 }, caption: 'Photo 3 — La lampe du plafond. Elle n’est pas grillée : **on l’a dévissée d’un tour**.' }
      ]
    },
    clue: c1('Le sas a une deuxième porte intérieure, fermée à clé. La lampe a été dévissée : on ne pouvait rien voir par le hublot.', 'La négligence de Milan Novak : il ne pouvait pas voir Iris.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Clés et postes intérieurs', support: 'Feuille affichée dans le carré',
    content: {
      org: 'BASE DU LAC DES SONGES', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, OÙ APPELER',
      cols: ['Qui', 'Ses clés', 'Poste'],
      rows: [
        ['Ulysse Santerre, commandant', '**Couloir technique**, **clé rouge**', '20 02'],
        ['Wanda Zielinski, mécanicienne', '**Couloir technique**, **clé rouge**', '20 06'],
        ['Gustave Pommier, jardinier', '**Couloir technique**', '20 07'],
        ['Selma Khoury, médecin', 'Armoire à pharmacie', '20 04'],
        ['Apolline Marelle, opératrice radio', 'Cabine radio', '20 03'],
        ['Milan Novak, opérateur du sas', 'Boutons du sas', '20 05'],
        ['Kofi Mensah, géologue', 'Tiroir à cailloux', '20 01'],
        ['Iris Belair, gardienne de l’air', 'Aucune. « Une porte fermée, c’est de l’air qui s’ennuie. »', '20 10']
      ],
      notes: [
        'La clé du couloir technique ouvre aussi la porte de service du sas.',
        'La clé rouge commande le panneau rouge du couloir technique. Il n’en existe que deux.',
        'Couloir technique : poste 20 08. La Terre, centre Clairvoix : 38 44.',
        '**Clés comptées à 13 h 50 : chacune est dans la poche de son propriétaire.** Personne n’en a perdu, personne n’en a prêté.'
      ]
    },
    clue: c1('Trois personnes ouvrent le couloir technique et la porte de service du sas : Ulysse, Wanda, Gustave. Deux seulement ont la clé rouge : Ulysse et Wanda.', 'Milan Novak, Selma Khoury, Apolline Marelle et Kofi Mensah n’ont pas de clé du couloir technique.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'L’appel du matin', support: 'Enregistrement du haut-parleur du carré',
    content: {
      ref: 'Appel du centre Clairvoix, écouté au carré — mercredi 22/01/2042, 8 h 00',
      lines: [
        { sp: 'Céleste', t: 'Bonjour la Tortue, ici Clairvoix. C’est Céleste.' },
        { sp: 'Ulysse Santerre', t: 'Bonjour, Céleste. Vous avez eu mon message, pour Iris ?' },
        { sp: 'Céleste', t: 'Oui. Je… Nous sommes tous très tristes, ici.' },
        { sp: 'Kofi Mensah', t: 'Et la relève ? Quand est-ce qu’on vient nous chercher ?' },
        { sp: 'Céleste', t: 'Pas avant dix jours. Je suis désolée, Kofi.' },
        { sp: 'Gustave Pommier', t: 'Où est Rémi ? D’habitude, c’est Rémi.' },
        { sp: 'Céleste', t: 'Rémi est en congé. Et puis, il pleut sur Clairvoix. Vous ne ratez rien.' },
        { sp: 'Ulysse Santerre', t: 'Milan prétend que l’ordre venait de chez vous.' },
        { sp: 'Céleste', t: 'L’enquête revient à ceux qui étaient dehors. C’est dans la convention. Confiez-la au Lièvre. S’il vous plaît.' },
        { sp: 'Ulysse Santerre', t: 'Ce sera fait.' },
        { sp: 'Céleste', t: 'Bien reçu, bien rangé.' }
      ],
      voices: { 'Céleste': { pitch: 1.12, rate: 0.96 }, 'Ulysse Santerre': { pitch: 0.82, rate: 0.92 }, 'Kofi Mensah': { pitch: 0.9, rate: 0.96 }, 'Gustave Pommier': { pitch: 0.74, rate: 0.9 } }
    },
    clue: c1('Céleste remplace Rémi Ansart au centre Clairvoix. Elle évite la question du commandant sur l’ordre de 23 h 06. Son tic de langage : « Bien reçu, bien rangé. »', 'Rien.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le manuel, au crayon', support: 'Livret trouvé sur le bureau d’Iris Belair',
    content: {
      title: 'MANUEL DE SURVIE DE LA BASE', edition: 'Édition de 2039, annotée au crayon par I. Belair',
      intro: 'Le manuel dit ce qu’il faut faire. La marge dit pourquoi.',
      cols: ['Manuel', 'Au crayon'],
      rows: [
        ['1. Sur la Lune, tout pèse **six fois moins** que sur la Terre.', '« Divisez par six. Sauf les soucis. »'],
        ['2. Dehors, il n’y a pas d’air.', '« Donc pas de bruit. **Le vide ne transporte aucun son.** Un cri a besoin d’air, comme nous. »'],
        ['3. Le scaphandre se ferme dans le dos, par un loquet.', '« **Impossible de l’atteindre toute seule.** Il faut être deux. C’est bien vu : personne ne sort sans avoir dit au revoir. »'],
        ['4. Chaque souffle laisse un gaz dans l’air. Les filtres l’attrapent, et on les pèse.', '« **Une personne : 7 g toutes les dix minutes.** Quand un filtre ne grossit plus, c’est que quelqu’un est sorti. Ou pire. »'],
        ['5. La cartouche du scaphandre est un petit filtre. **Neuve, elle pèse 500 g.**', '« Respirez dedans dix minutes : 507. Elle ne sait pas mentir. »'],
        ['6. La radio va à la vitesse de la lumière. Pour aller jusqu’à la Terre et en revenir, il lui faut **2,6 secondes**.', '« On pose une question, et on attend. Ce silence-là n’est pas de l’impolitesse. C’est de la distance. »']
      ],
      table2: {
        title: 'Au dos : « Qui respire combien ? » (gaz rejeté en une heure)',
        cols: ['Qui', 'En une heure', 'En dix minutes'],
        rows: [['Un hamster', 'presque rien', '—'], ['Une poule', '6 g', '1 g'], ['Un gros chat', '12 g', '2 g'], ['Un enfant de huit ans', '24 g', '4 g'], ['Un adulte', '42 g', '7 g'], ['Une femme enceinte', '48 g', '8 g']]
      },
      footer: 'En dernière page, au crayon : « On compte tout le monde. »'
    },
    clue: c1('Sur la Lune, on divise les poids par six. Pas d’air, pas de son. Le loquet du scaphandre ne se ferme pas seul. Une cartouche neuve pèse 500 g. Une personne : 7 g en dix minutes. Terre-Lune et retour : 2,6 secondes.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Le journal du sas', support: 'Mémoire du pupitre de commande',
    content: {
      org: 'VESTIAIRE DU SAS — JOURNAL AUTOMATIQUE', title: 'MARDI 21/01/2042, À PARTIR DE 22 H 30',
      intro: 'Toutes les dix minutes, l’opérateur pose le doigt sur le lecteur. S’il oublie, une cloche sonne dans toute la base.',
      cols: ['Heure', 'Événement', 'Empreinte'],
      rows: [
        ['22:40:00', 'Présence confirmée', 'M. Novak'],
        ['22:50:00', 'Présence confirmée', 'M. Novak'],
        ['**22:57:10**', '**La lampe du sas s’éteint**', '—'],
        ['23:00:00', 'Présence confirmée', 'M. Novak'],
        ['23:07:30', 'On commence à vider l’air du sas', 'M. Novak'],
        ['**23:10:00**', '**Sas vide : il ne reste plus d’air**', '—'],
        ['23:10:00', 'Présence confirmée', 'M. Novak'],
        ['23:17:00', 'On remet l’air dans le sas', 'M. Novak'],
        ['23:20:00', 'Porte du vestiaire ouverte', 'M. Novak']
      ],
      notes: [
        '**La porte entre le vestiaire et le sas est restée fermée de 20:10 à 23:20.**',
        'La porte de service n’est pas reliée à ce journal.',
        'Radio du scaphandre d’Iris Belair : éteinte toute la soirée.'
      ]
    },
    clue: c1('Milan ne quitte pas le vestiaire de 22 h 40 à 23 h 20. Personne n’est entré dans le sas par le vestiaire : Iris est passée par la porte de service. Le sas n’a plus d’air à 23 h 10, avant le « cri ».', 'Milan Novak.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Milan Novak, opérateur du sas', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 14 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Milan NOVAK, 28 ans, opérateur du sas'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Avez-vous regardé dans le sas avant de le vider ?', 'Oui. Par le hublot. **Il faisait noir.** J’ai cru que la lampe avait grillé. J’aurais dû aller voir. Depuis, je vais voir. Toutes les nuits. Enfin, cette nuit.'],
        ['Qui vous a donné l’ordre ?', '**La Terre. Céleste, à 23 h 06, sur le téléphone du vestiaire.** Elle a dit que le sas était vide et qu’il fallait récupérer son air. Quatre kilos. En ce moment, ça compte.'],
        ['Avez-vous entendu crier ?', '**Non. Rien du tout.** Le commandant, lui, a entendu. Il a sûrement une meilleure oreille.'],
        ['Où était rangé son scaphandre ?', 'Pas ici. **Depuis lundi, il était accroché dans la serre** : elle lui tricotait une doublure. « Un scaphandre, disait-elle, c’est un manteau qui s’ignore. »'],
        ['Êtes-vous allé dans la serre, mardi ?', 'La serre ? **Non.** Pourquoi, la serre ? [Il met la main devant sa poche.]']
      ],
      sign: 'M. Novak'
    },
    clue: c1('Milan a regardé, mais il faisait noir. Il a reçu un ordre de « Céleste » à 23 h 06, sur le téléphone du vestiaire. Collé à la porte du sas, il n’a entendu aucun cri. Le scaphandre d’Iris était dans la serre depuis lundi. Milan ment sur la serre.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'La Gazette de la Tortue n° 1000', support: 'Journal de la base, accroché au réfrigérateur',
    content: {
      masthead: 'LA GAZETTE DE LA TORTUE', date: 'Lundi 20 janvier 2042', issue: 'N° 1000 — huit exemplaires',
      kicker: 'JOUR 1000', headline: 'Ce soir à minuit, nous serons un village',
      standfirst: 'Mille jours, et jamais une nuit sans quelqu’un à la maison.',
      byline: 'Par Apolline Marelle',
      paras: [
        'C’est écrit dans la convention : une base habitée **mille jours de suite** devient un village, et **plus personne ne peut la fermer**. Le commandant, Ulysse Santerre, a pleuré. Il dit que c’étaient les oignons. Nous n’avons pas d’oignons.',
        'Samedi matin, pourtant, le réservoir n° 2 s’est vidé dans l’espace. « Moralité : on respire lentement », résume Wanda Zielinski. Demain, le Lièvre ira chercher des bouteilles au vieux relais Posidonius.',
        'Ce soir, fête au carré : neuf ballons rouges, et un gâteau **avec de vrais œufs**. Personne n’a osé demander à Gustave Pommier d’où ils venaient.',
        '**Demain à 22 h 35, sur Radio-Tortue : la suite de « De la Terre à la Lune ».** En direct, comme toujours. Apportez vos mouchoirs, il y a des calculs.'
      ],
      sidebar: { h: 'Le coin du morse (point : court, trait : long)', paras: ['A ·− / B −··· / C −·−· / D −·· / E · / F ··−· / G −−· / H ···· / I ··', 'J ·−−− / K −·− / L ·−·· / M −− / N −· / O −−− / P ·−−· / Q −−·− / R ·−·', 'S ··· / T − / U ··− / V ···− / W ·−− / X −··− / Y −·−− / Z −−··'].map(morse) }
    },
    clue: c1('Le jour 1000 s’achève lundi à minuit : la base ne peut plus être fermée. Le réservoir n° 2 s’est vidé samedi matin. Gustave a de vrais œufs. Radio-Tortue émet en direct mardi à 22 h 35. Alphabet morse.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Le filtre général', support: 'Relevé automatique de la base',
    content: {
      org: 'FILTRE GÉNÉRAL — MARDI 21/01/2042', title: 'CE QUE TOUTE LA BASE A RESPIRÉ, HEURE PAR HEURE',
      intro: 'Le filtre est pesé une fois par heure, à la quatorzième minute. Chaque pesée raconte **l’heure qui vient de s’écouler**.',
      cols: ['Pesée de', 'Gaz attrapé en une heure'],
      rows: [
        ['18:14', '348 g'],
        ['19:14', '348 g'],
        ['20:14', '348 g'],
        ['21:14', '348 g'],
        ['22:14', '**348 g**'],
        ['**23:14**', '**327 g**']
      ],
      notes: [
        'Le Lièvre était dehors. Personne n’est entré, personne n’est sorti.',
        'Une personne : 7 g toutes les dix minutes.',
        'Au crayon, de la main d’Iris Belair : « Huit personnes, en théorie, ça fait 336. **La théorie n’a jamais respiré. Je crois le filtre.** »'
      ]
    },
    clue: c1('Avant le drame, le filtre général pèse 348 g par heure, et non 336. À 23 h 14, il manque donc 21 g, soit trente minutes d’une personne : Iris a cessé de respirer à 22 h 44.', 'L’heure du commandant (23 h 01), calculée avec 336.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Ulysse Santerre, commandant', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 14 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Ulysse SANTERRE, 58 ans, commandant'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Où étiez-vous, mardi soir ?', '**Dans la coupole, de 22 h 30 à 23 h 05.** Je regardais la Terre. J’ai même pris une photo. Ensuite, le poste de commande.'],
        ['Qu’avez-vous entendu ?', '**Un cri. À 23 h 11, dans l’interphone du sas.** Un seul. Je crois que je l’entendrai toute ma vie.'],
        ['Pourquoi ce vote ?', 'Quatre jours dans le noir, serrés, au gramme près. Ils ont peur de lui. Et la peur, **ça respire deux fois plus vite**. Je dois penser à tout le monde.'],
        ['Iris Belair avait-elle des ennemis ?', 'Iris ? Elle nous a tricoté à tous un bonnet. Le mien est bleu. « Pour que tu n’oublies pas la Terre », m’a-t-elle dit.']
      ],
      sign: 'U. Santerre'
    },
    clue: c1('Ulysse dit avoir passé la soirée dans la coupole, photo à l’appui, et avoir entendu un cri à 23 h 11 par l’interphone. Or, à cette heure-là, le sas n’avait plus d’air.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Le cahier d’air', support: 'Cahier d’Iris Belair, ouvert à la dernière page',
    content: {
      ref: 'Cahier d’air — I. Belair — extraits',
      lines: [
        '**Juillet.** Le filtre dit 342. Nous sommes huit, ça devrait faire 336. J’ai recompté les gens. Nous sommes bien huit.',
        '**Novembre.** 345. Quelqu’un respire chez nous, et ne s’est pas présenté.',
        '**Janvier.** 348. Douze grammes de trop par heure. Le premier souffle de trop n’a jamais changé : six grammes, depuis juillet. **Le second, lui, grandit.**',
        '**Dimanche 19 janvier.** Le réservoir est vide, et tout le monde a peur de ces douze grammes. Pas moi. Un souffle de trop, ce n’est pas un voleur. C’est un invité.',
        '**Mardi 21 janvier.** J’ai fini de tricoter. J’ai compris autre chose, aussi. C’est beaucoup moins gai. **Je lui laisse une chance, ce soir.** J’apporterai le thé.',
        'On compte tout le monde. Même ceux qui se trompent.'
      ]
    },
    clue: c1('Depuis juillet, la base respire trop : 6 g par heure qui ne changent jamais, puis un second souffle qui grandit depuis l’automne. Mardi, Iris avait découvert autre chose, et devait en parler à quelqu’un le soir même.', 'Rien seul.')
  }
];
