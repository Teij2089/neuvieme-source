// À tour de rôle — enveloppe 2 : quatorze pièces.
const E2 = { where: 'Enveloppe 2.', unlockedBy: 'Ouverte par le compte du château.' };

export default [
  {
    id: 'B01', act: 2, profile: 'terrain', duo: 'A', type: 'pv', title: 'Derrière l’armoire aux rouleaux', support: 'Rapport de constatation',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Découverte d’un second escalier dans la tour dite « la Vis »', title: 'RAPPORT COMPLÉMENTAIRE',
      meta: [['Date', 'Dimanche 24 juin 2035, 4 h 05'], ['Rédactrice', 'Adjudante Bérengère QUILLARD']],
      paras: [
        'Le meuble aux rouleaux est posé sur quatre **roulettes neuves**, cachées par la plinthe. On le pousse d’un doigt. Derrière : une ouverture basse, et un escalier.',
        'Il tourne **dans** le premier. Les deux vis sont enroulées l’une dans l’autre, comme les deux brins d’une corde. Le plafond de l’un est le plancher de l’autre. J’ai descendu le second pendant que M. de Vireval montait le premier. Nous nous sommes parlé tout du long, à travers la pierre. **Nous ne nous sommes jamais croisés.**',
        'En bas, il ne s’arrête pas à la salle des gardes. Il continue sous le sol, et il sort **dans la cave**, derrière un vieux placard à bouteilles. La cave n’a pas de caméra.',
        'Au centre de la tour, à la hauteur de la **douzième marche** du grand escalier, il y a une petite pièce ronde, grande comme une cabine téléphonique. Elle a deux portes : une sur chaque escalier. C’est la porte que l’on avait murée en 1979. Le mur a été **démonté pierre par pierre, ce printemps**, et remplacé par un panneau peint. De la fausse pierre. Du très beau travail de théâtre.',
        'Il y avait un tabouret dans la petite pièce, et une boîte de pastilles pour la gorge.'
      ],
      note: 'Ajout à la main : « M. de Vireval a pleuré. Il dit que cela fait un escalier de plus à chauffer. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Un second escalier relie la cave au chartrier, sans caméra. Une petite pièce le fait communiquer avec le premier, à la douzième marche. Quelqu’un l’a aménagée ce printemps, avec des moyens de théâtre.', excludes: 'Le crime impossible.', ...E2 }
  },
  {
    id: 'B02', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Des siècles de poussière', support: 'Rapport de laboratoire',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Relevé des traces dans le second escalier', title: 'QUI MARCHE DANS LE MUR ?',
      sections: [
        { h: 'Les pas', p: ['Personne n’a balayé ici depuis la guerre de Cent Ans, ou presque. La poussière garde tout.'], table: { cols: ['Tronçon', 'Pointure 43', 'Pointure 38'], rows: [['De la cave à la petite pièce', 'oui, des dizaines de passages', 'oui, **un aller et un retour**'], ['De la petite pièce au chartrier', 'oui, **plusieurs montées**', '**aucune**']] } },
        { h: 'La corde', p: ['Une corde sert de rampe. À la descente, à deux tours sous le chartrier, elle porte une **tache de sang**, à hauteur de main droite. Ce n’est pas celui de Mme Sauvan : le sien est d’un autre groupe. La personne qui est redescendue **s’était coupé la paume**.', 'J’ai de quoi faire un profil. Il me faudra de quoi comparer.'] },
        { h: 'La marche 57', p: ['Sous une archère, un rond bien net dans la poussière : on y a **posé une lampe**. À côté, un petit morceau de plastique orangé, transparent, coupé aux ciseaux.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'Deux personnes ont pris le second escalier. L’une, en 38, n’est allée que jusqu’à la petite pièce. L’autre, en 43, est montée jusqu’en haut, et s’est coupé la main.', excludes: 'Un passage de la pointure 38 dans le chartrier.', ...E2 }
  },
  {
    id: 'B03', act: 2, profile: 'scientifique', duo: 'B', type: 'table', title: 'Douze dagues sur une balance', support: 'Pesée du râtelier',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', title: 'Râtelier de la salle des gardes : les douze dagues, rendues samedi à 23 h 10',
      intro: 'Balance de la volière, prêtée par Mme Maury. Elle est faite pour les faucons, elle est très juste.',
      cols: ['Piton', 'Poids', 'Pointe', 'Remarque'],
      rows: [
        ['1', '411 g', 'en boule', 'Traces de moutarde'], ['2', '409 g', 'en boule', 'Traces de doigts'], ['3', '410 g', 'en boule', 'Traces de doigts'], ['4', '412 g', 'en boule', 'Traces de sauce'], ['5', '410 g', 'en boule', 'Traces de doigts'], ['6', '408 g', 'en boule', 'Traces de doigts'],
        ['7', '**352 g**', '**bouchon de cire, gris fer**', '**Aucune trace. Essuyée**'],
        ['8', '410 g', 'en boule', 'Traces de doigts'], ['9', '411 g', 'en boule', 'Traces de crème'], ['10', '410 g', 'en boule', 'Traces de doigts'], ['11', '409 g', 'en boule', 'Traces de doigts'], ['12', '411 g', 'en boule', 'Traces de moutarde']
      ],
      notes: ['Onze lames sont en acier d’aujourd’hui. La douzième est plus légère. Le bouchon de cire de la pointe a été remis **de travers**. P. D.']
    },
    clue: { proves: 'Au piton 7, la dague ne pèse pas comme les autres : 352 grammes au lieu de 410. Et c’est la seule que l’on ait essuyée.', excludes: 'Les onze autres dagues du râtelier.', ...E2 }
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Les fenêtres noires', support: 'Relevé des façades de la tour',
    content: {
      ref: 'Relevé de l’adjudante Quillard, dimanche, 4 h 30 — une marche : 19 centimètres ; vingt-quatre marches par tour',
      plates: [{ img: 'facade-no', alt: 'La tour vue du nord-ouest : six archères l’une au-dessus de l’autre, une sur deux éclairée', caption: 'La face nord-ouest. Six archères. En comptant du bas : une claire, une noire, une claire, une noire, une claire, une noire. Les claires donnent sur le grand escalier. Les noires donnent sur l’autre.' }],
      table: { cols: ['Face nord-ouest, depuis le bas', 'Escalier', 'Marche'], rows: [['1re archère', 'le grand', '9'], ['**2e archère**', '**le second**', '**33**'], ['3e archère', 'le grand', '33'], ['4e archère', 'le second', 'illisible'], ['5e archère', 'le grand', '57'], ['6e archère', 'le second', 'illisible']] },
      notes: ['D’une archère à la suivante, sur une même face et dans un même escalier, on a fait **un tour complet**. Je n’ai pas pu lire les autres numéros : il y avait une araignée.']
    },
    clue: { proves: 'Sur chaque face, les archères alternent : une pour chaque escalier. La deuxième de la face nord-ouest est à la marche 33 du second ; les suivantes sont à un tour de plus chaque fois.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'invoice', title: 'La facture de la forge', support: 'Facture, payée en espèces',
    content: {
      company: 'Forge Chassagne', addr: ['Basse-cour du château', '06 39 98 74 20'], title: 'Facture n° 35-041, du samedi 14 avril 2035', client: 'Mme A. Sauvan (personnel, ne pas passer par le bureau)',
      lines: [['Une copie de plus, la **treizième**, comme les douze autres', '180 €'], ['Vieillissement de ladite copie : thé, vinaigre, terre, et mauvais traitements', '60 €'], ['Une lame **ancienne** : décrassage, polissage, cire neuve', '**offert, et à regret**'], ['Un bouchon de cire à la pointe, teinté gris fer', '5 €']],
      total: '245 €',
      notes: ['Au dos, au marteau ou presque : « Tu me fais mettre des rides à une gamine, et ôter les siennes à une vieille dame. Je ne veux pas savoir pourquoi. **B. C.** »'],
      check: { title: 'Livraisons de dagues au château', cols: ['Année', 'Lames', 'Usage'], rows: [['2031', '12', 'Costumes des gardes, pitons 1 à 12'], ['2035', '1', 'Mme Sauvan']] }
    },
    clue: { proves: 'Aliette Sauvan a commandé une treizième copie, vieillie, et a fait nettoyer une lame ancienne pour qu’elle ait l’air neuve. Brune Chassagne a donc bien fait quelque chose de spécial avec les dagues.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B06', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'photo', title: 'Les photos de Lou Marchetti', support: 'Deux tirages, la même tour',
    content: {
      ref: 'Lou Marchetti, photographe de la fête — deux vues de la Vis, prises du même endroit, samedi 23 juin 2035',
      plates: [
        { img: 'vis-2112', alt: 'La tour ronde, la nuit : trois fenêtres éclairées sur cette face', caption: '21 h 12. Les lanternes viennent d’être posées.' },
        { img: 'vis-2143', alt: 'La même tour, la même nuit : une quatrième fenêtre est éclairée, d’une couleur un peu plus orange', caption: '21 h 43. « Jolie, celle-là, dit Lou. Je ne sais pas pourquoi, elle est plus chaude. »' }
      ],
      notes: ['Appareil sur pied, même réglage. Lou Marchetti ne se rappelle plus d’où. « D’en haut. Il y avait un créneau cassé. »']
    },
    clue: { proves: 'À 21 h 43, il y a une lumière de plus sur la tour, et elle est orangée. Quelqu’un était dans le second escalier, avec une lampe.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Une lettre qui promet de se taire', support: 'Lettre trouvée chez la victime',
    content: {
      from: ['Edwige Lenoir'], to: ['Aliette Sauvan', 'Le château'], place: 'Vireval', date: 'samedi 2 juin 2035', subject: 'la vieille dame de la vitrine',
      body: [
        'Aliette,',
        'J’ai rendu visite à la Miséricorde cet après-midi. J’ai mis mes lunettes. Puis j’ai mis les autres.',
        '**Ce n’est pas elle.** C’est une très jolie copie, vieillie au thé, et elle sent encore un peu le vinaigre. J’ai cherché une chaise.',
        'Je pourrais crier. J’ai signé un certificat, je passerais pour une aveugle ou pour une voleuse. Mais je vous ai regardée la regarder, et vous aviez l’air **tranquille**. Vous n’avez jamais su mentir avec les épaules. J’en conclus que vous savez où est l’autre.',
        'Je ne vous demande rien. **Je me tairai.** Dites-moi seulement un jour où elle dort.',
        'Un dernier mot. On m’a appelée, en avril, pour savoir combien elle vaudrait « sans papiers ». J’ai répondu des horreurs. L’homme s’appelait Kessler. Quelqu’un du château l’avait donc renseigné.'
      ],
      sign: 'Edwige'
    },
    clue: { proves: 'Trois semaines avant le crime, la dague de la vitrine était déjà une copie, et Aliette Sauvan le savait. Edwige Lenoir aussi. Un acheteur, Kessler, avait un complice au château.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B08', act: 2, profile: 'interrogatoire', duo: 'A', type: 'audio', title: 'Écoute n° 2 — Tristan et sa sœur', support: 'Interception, dimanche, 0 h 52',
    content: {
      ref: 'Du 06 39 98 52 07 (Tristan Morvan) au 06 39 98 52 31 (Mélanie Morvan) — dimanche 24 juin 2035, 0 h 52',
      lines: [
        { sp: 'Mélanie Morvan', t: 'Tu as vu l’heure ? C’est ton dos ?' },
        { sp: 'Tristan Morvan', t: 'Il y a eu un mort. Aliette. Dans la tour. Et j’ai dit aux gendarmes que je n’avais pas quitté l’armure.' },
        { sp: 'Mélanie Morvan', t: 'Tu étais à ta piqûre.' },
        { sp: 'Tristan Morvan', t: 'Oui. Et si je le dis, je perds le contrat. Deux vertèbres, Mélanie. Je ne peux même plus **mettre un genou par terre**.' },
        { sp: 'Mélanie Morvan', t: 'Qui était dans l’armure, alors ?' },
        { sp: 'Tristan Morvan', t: '**Côme. C’est toujours Côme.** Trente euros, tous les samedis, depuis avril. Je monte douze marches, il y a un placard dans le mur. Il est déjà dedans, tout habillé. On ne se parle pas : on nous entendrait. **Une tape sur l’épaule**, et il sort à ma place.' },
        { sp: 'Mélanie Morvan', t: 'Et tu l’as vu, ce soir ?' },
        { sp: 'Tristan Morvan', t: 'J’ai vu un heaume, Mélanie. Comme d’habitude. [Un temps.] Il a tapé moins fort.' }
      ],
      voices: { 'Tristan Morvan': { pitch: 0.8, rate: 0.96 }, 'Mélanie Morvan': { pitch: 1.12, rate: 1.04 } }
    },
    clue: { proves: 'Tristan Morvan s’est fait remplacer dans l’armure, comme tous les samedis. Il croit que c’était Côme Lagarde, mais il n’a vu qu’un heaume fermé.', excludes: 'L’alibi de Tristan Morvan tel qu’il l’a donné.', ...E2 }
  },
  {
    id: 'B09', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'cctv', title: 'Le Chevalier, image par image', support: 'Relevé de la caméra',
    content: {
      cam: 'Caméra unique — salle des gardes, poste du Chevalier', period: 'Samedi 23 juin 2035, de 21 h 00 à 22 h 30',
      note: 'L’heure est juste. L’armure est la même du début à la fin, ou alors il y en a deux. À comparer au poteau de la porte : une encoche tous les dix centimètres.',
      rows: [
        ['21 h 10', 'Debout, visière baissée. Le plumet arrive à **1,98 m**. Les deux bras le long du corps', 'immobile'],
        ['21 h 24', 'Un enfant tire sur sa cape. Il ne se baisse pas', 'immobile'],
        ['21 h 40', 'Il revient de sa ronde, visière baissée. Le plumet arrive à **1,82 m**', 'reprend sa place'],
        ['21 h 44', '**Le poing gauche levé**, à hauteur de poitrine. Il le tiendra ainsi une demi-heure', 'immobile'],
        ['21 h 51', 'Seul dans la salle. Le poing gauche levé', 'immobile'],
        ['21 h 55', 'La petite Violette Perrin lui tend une pâquerette. Il **met un genou en terre**, et la glisse dans son gantelet', 'bouge'],
        ['22 h 04', 'Une **chouette** entre par la porte de la cour, fait le tour de la salle, et **se pose sur son poing**. Il ne sursaute pas', 'immobile'],
        ['22 h 12', 'Il part en ronde, visière baissée', 'sort du champ'],
        ['22 h 14', 'Il revient, visière baissée. Le plumet arrive à **1,98 m**. Les deux bras le long du corps', 'immobile']
      ]
    },
    clue: { proves: 'Entre 21 h 40 et 22 h 12, le Chevalier est plus petit de seize centimètres, il s’agenouille sans peine, il lève le poing gauche, et une chouette le prend pour un perchoir. Ce n’est pas Tristan Morvan.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'book', title: 'Le registre des bobos', support: 'Cahier du poste de secours',
    content: {
      title: 'Registre du poste de secours', edition: 'Nuit close, samedi 23 juin 2035 — I. Coste, infirmière', intro: 'Une ligne par personne. On écrit l’heure d’abord, on soigne ensuite.',
      cols: ['Heure', 'Qui', 'Quoi'],
      rows: [['20 h 35', 'Un marquis', 'Piqûre de guêpe'], ['21 h 14', 'Une dame de compagnie', 'Brûlure, soupe'], ['**21 h 50**', '**T. M., 38 ans, gambison**', '**Piqûre au bas du dos, deux vertèbres.** Allongé dix minutes, sous mes yeux. A refusé que je l’écrive en entier'], ['22 h 08', 'Personne ne l’a vu', 'Je recompte la boîte du dehors : on y a pris **une bande et une compresse**, sans signer'], ['22 h 20', 'Un évêque', 'Cheville']],
      table2: { title: 'T. M., les autres samedis', cols: ['Dates', 'Heure'], rows: [['5 mai, 12 mai, 19 mai', '21 h 50'], ['26 mai, 2 juin, 9 juin, 16 juin', '21 h 50']] },
      footer: 'En marge : « Le monsieur du gambison dit bonjour, merci, et rien d’autre. Il a peur de quelqu’un, ou d’une lettre recommandée. »'
    },
    clue: { proves: 'À 21 h 50, Tristan Morvan était allongé au poste de secours. Et avant 22 h 08, quelqu’un s’est servi de quoi bander une main, sans le dire.', excludes: 'Tristan Morvan.', ...E2 }
  },
  {
    id: 'B11', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'La bande du banquet', support: 'Micro de la grande salle',
    content: {
      ref: 'Micro d’ambiance de la grande salle — samedi 23 juin 2035, de 21 h 45 à 21 h 56 — fenêtres ouvertes sur la cour',
      lines: [
        { sp: 'La salle', t: '[**21 h 45.** Rires, assiettes. Au loin, dans la cour, un marteau sur une enclume, régulier. Il ne s’arrêtera pas de toute la bande.]' },
        { sp: 'Amaury de Vireval', t: '[**21 h 48.**] Mes amis ! Je serai bref. Mon père disait la même chose, et l’on a dû réchauffer le cerf.' },
        { sp: 'La salle', t: '[Une cloche, au loin. Lente, sonnée à la main. Quelqu’un compte à mi-voix : un, deux, trois.]' },
        { sp: 'Amaury de Vireval', t: '[**21 h 51.**] … et mon arrière-grand-père, qui a vendu les tapisseries pour garder les murs, et mon grand-père, qui a vendu les murs du fond pour garder le toit…' },
        { sp: 'La salle', t: '[La lumière doit changer : un « oh » général. **À l’instant exact du mot « toit ».**]' },
        { sp: 'La salle', t: '[**21 h 53.** La cloche s’arrête. La voix qui comptait dit : **cent un**. Applaudissements.]' },
        { sp: 'Amaury de Vireval', t: '[**21 h 54.**] … et c’est pourquoi je lève mon verre à celle qui sait tout de cette maison. Aliette ? Où est Aliette ?' }
      ],
      voices: { 'La salle': { pitch: 0.9, rate: 0.98 }, 'Amaury de Vireval': { pitch: 0.94, rate: 0.98 } }
    },
    clue: { proves: 'De 21 h 48 à 21 h 54, Amaury de Vireval parle devant tout le monde. Pendant ce temps, Barnabé Rouget sonne cent un coups à la main, et le marteau de Brune Chassagne ne s’arrête pas.', excludes: 'Amaury de Vireval, Barnabé Rouget, Brune Chassagne.', ...E2 }
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'ticket', title: 'Le ticket de la balance aux faucons', support: 'Bande de la balance, à la volière',
    content: {
      shop: 'Volière de Vireval', addr: ['Balance de précision', 'Poids des oiseaux, chaque soir'], dt: '23/06/2035 — 20 h 49',
      lines: [['20 h 49 — Mirabelle, faucon', '742 g'], ['20 h 50 — Prosper, faucon', '655 g'], ['20 h 51 — Gigue, faucon', '698 g'], ['20 h 53 — Les deux buses', '1 904 g'], ['20 h 55 — Berthe, chouette', '410 g'], ['Pesées suivantes', 'aucune']],
      pay: [['Dernière pesée', '**20 h 55**']],
      footer: ['Sur l’ardoise, à la craie : « 21 h 50, tout le monde pesé. S. »', 'L’heure a été écrite par-dessus une autre.'],
      note: 'Berthe n’était pas dans sa cage à 22 h. Elle suit Mme Maury partout, dit un bénévole. « Même quand on ne reconnaît pas Mme Maury. »'
    },
    clue: { proves: 'Sidonie Maury a fini de peser ses oiseaux à 20 h 55, et pas à 21 h 50. Et sa chouette la suit partout.', excludes: 'L’alibi de Sidonie Maury tel qu’elle l’a donné.', ...E2 }
  },
  {
    id: 'B13', act: 2, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Les questions à la craie', support: 'Cahier d’écolier, tenu par la victime',
    content: {
      ref: 'Cahier vert, « Questions auxquelles je n’ai pas su répondre » — A. Sauvan — les pages où il est question de la Vis',
      lines: [
        '**1998.** Pourquoi on entend marcher dans le mur ? (Une fille, 9 ans.) J’ai dit : le vent.',
        '**2001, 23 juin.** Un garçon de sept ans me dit qu’il y a **quatre-vingt-quatre marches**. Je dis soixante-douze. Il dit : « Pas celles-là. Les autres. » J’ai ri, et toute la visite avec moi. **Il a rougi jusqu’aux oreilles.** Il n’est jamais revenu compter.',
        '**2009.** Pourquoi il y a des fenêtres qui n’ont pas de marche ? (Des jumeaux.) J’ai dit : c’est pour faire joli.',
        '**2022.** Le vent, il a des chaussures ? (Une petite, 5 ans.) Je n’ai rien dit.',
        '**2035, 9 juin.** J’ai déroulé le rôle de 1384. Cent cinquante-six moins soixante-douze. **Quatre-vingt-quatre.**',
        'Je me suis assise sur la première marche, et j’y suis restée un bon moment.',
        'Il faut que je le retrouve. Je sais très bien où il est.'
      ]
    },
    clue: { proves: 'En juin 2001, un garçon de sept ans avait découvert le second escalier, et Aliette Sauvan avait ri. Il aurait 41 ans aujourd’hui, et elle savait où le trouver.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B14', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'letter', title: 'Le carnet d’Aliette, pages en clair', support: 'Carnet à élastique',
    content: {
      ref: 'Carnet trouvé dans la chambre de la victime. La moitié des pages est écrite en lettres qui ne veulent rien dire',
      lines: [
        '**Samedi 7 avril.** On a déplacé la vitrine d’un doigt. La poussière me l’a dit. Quelqu’un vient la voir la nuit, et ne passe pas devant la caméra.',
        '**Samedi 14 avril.** Jeu de rôles, avec B., à la forge. La jeune a pris des rides, la vieille a mis une robe neuve. Elles ont **échangé leurs places**. Personne n’a rien vu.',
        'Si je dis à Amaury que l’on veut nous voler, il fera venir l’assurance, et l’assurance fermera la tour. Alors j’attends. Je suis patiente : je compte des marches.',
        '**Jeudi 21 juin.** Les lanternes sont prêtes. Douze enfants, douze fenêtres. Et moi dehors, je compterai les autres.',
        'Le reste de ce carnet est pour moi. Je l’ai écrit comme on **redescend un escalier** : la dernière marche devient la première.'
      ]
    },
    clue: { proves: 'Aliette Sauvan a échangé la vraie dague et la copie le 14 avril. Elle savait que quelqu’un montait la nuit sans passer devant la caméra. Le reste du carnet est chiffré : un alphabet que l’on descend.', excludes: 'Rien seul.', ...E2 }
  }
];
