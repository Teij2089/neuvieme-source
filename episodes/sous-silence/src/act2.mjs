// Sous silence — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « Le café qui penche »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'LA MÉLUSINE — ÉQUIPE D’ENQUÊTE DES PLONGEURS';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Dossier 28-041 — examen guidé en vidéo', title: 'RAPPORT D’EXAMEN — KERLEAU Yvon',
      sections: [
        { h: 'Lésion', p: ['Un coup unique à l’arrière de la tête, porté par-derrière. L’empreinte est celle d’un **bloc rectangulaire de 9 × 6 cm, aux angles arrondis**. Des traces grises : du **plomb**. Ce n’est pas une chute.', 'Mort en quelques minutes.'] },
        { h: 'Vêtements', p: ['Sur la manche droite, du café. Dans le dos de la vareuse, une dizaine de **petits trous ronds**, comme rongés. **Le corps a été déplacé, couché sur le dos.**'] },
        { h: 'État général', p: ['Tumeur avancée au poumon gauche. **Il lui restait quelques mois à vivre**, et il ne pouvait pas l’ignorer.'] }
      ],
      sign: 'Dr É. Fontanel'
    },
    clue: c2('Coup porté par-derrière avec un bloc de plomb rectangulaire de 9 × 6 cm ; vareuse trouée dans le dos ; corps déplacé ; Kerleau était très malade et le savait.', 'La chute.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Tableau des portes et des trappes', support: 'Extraction du tableau de sécurité',
    content: {
      org: 'SÉCURITÉ — CONTACTS DE PORTES', title: 'LOCAL DU SAS ET SOUTE À BATTERIES — 10/02/2028, 21 h – 23 h',
      intro: 'Le tableau note chaque mouvement, mais pas qui ouvre.',
      cols: ['Heure', 'Porte ou trappe', 'Mouvement'],
      rows: [
        ['22:02:30', 'Local du sas, porte', 'Ouverte, refermée'],
        ['22:06:10', 'Local du sas, porte', 'Ouverte, refermée'],
        ['22:13:40', 'Local du sas, porte', 'Ouverte, refermée'],
        ['22:14:50', 'Trappe de l’échelle, entre PC électrique et local du sas', 'Ouverte'],
        ['22:19:20', 'Trappe de l’échelle, entre PC électrique et local du sas', 'Refermée'],
        ['22:21:00', '**Soute à batteries, trappe arrière (PC électrique)**', '**Ouverte**'],
        ['22:43:20', 'Soute à batteries, trappe arrière (PC électrique)', 'Refermée']
      ],
      notes: ['Aucun autre mouvement de 21 h à 23 h.', 'La trappe avant de la soute (poste torpilles) n’a plus de contact depuis janvier : ses mouvements ne sont pas notés.']
    },
    clue: c2('Deux personnes entrent au local du sas (22:02 et 22:06), une seule ressort par la porte (22:13). Puis quelqu’un monte du PC électrique, redescend, et passe par la soute à batteries de 22:21 à 22:43.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Appels du central au PC électrique', support: 'Journal du téléphone du central',
    content: {
      org: 'CENTRAL OPÉRATIONS — POSTE 20 11', title: 'APPELS VERS LE PC ÉLECTRIQUE (20 24) — 10/02/2028',
      intro: 'Postes fixes, à fil. Pas de sonnerie pendant le silence : un voyant s’allume.',
      cols: ['Début', 'Fin', 'Résultat'],
      rows: [
        ['22:07:40', '22:12:10', 'R. Falcoz lit les 24 éléments de la batterie, sans pause'],
        ['22:30:00', '22:31:00', '**Pas de réponse**'],
        ['22:34:00', '22:35:00', '**Pas de réponse**'],
        ['22:44:10', '22:44:30', 'R. Falcoz répond : « J’étais aux bacs. »']
      ],
      notes: ['Voix de R. Falcoz reconnue par trois personnes au central.']
    },
    clue: c2('De 22:07:40 à 22:12:10, Falcoz est au téléphone fixe du PC électrique. À 22:30 et à 22:34, il n’y est plus. Il répond à 22:44:10.', 'Régis Falcoz (pour le coup) ; détruit son alibi ensuite.')
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'table', title: 'Boutons de présence', support: 'Extraction du tableau de sécurité',
    content: {
      org: 'SÉCURITÉ — GRAND SILENCE', title: 'QUI A RÉPONDU ? — TOUTES LES 10 MINUTES',
      intro: 'Chacun appuie sur son bouton, à l’endroit où il se trouve, avec son code personnel. Ceux qui sont de quart ne sont pas concernés.',
      cols: ['Heure', 'M. Le Floch', 'E. Rivoal', 'G. Vauquelin'],
      rows: [
        ['21:50', 'Oui — cuisine', 'Oui — sa bannette', 'Oui — sa chambre'],
        ['22:00', 'Oui — cuisine', 'Oui — sa bannette', 'Oui — sa chambre'],
        ['22:10', 'Oui — cuisine', 'Oui — sa bannette', '**Pas de réponse**'],
        ['22:20', 'Oui — cuisine', 'Oui — sa bannette', 'Oui — sa chambre'],
        ['22:30', 'Oui — cuisine', 'Oui — sa bannette', '**Pas de réponse**'],
        ['22:40', 'Oui — cuisine', 'Oui — sa bannette', 'Oui — sa chambre'],
        ['22:50', 'Oui — cuisine', 'Oui — sa bannette', 'Oui — sa chambre']
      ],
      notes: ['Dix autres marins au repos : tous ont répondu, à chaque fois.', 'De quart, et donc jamais seuls : huit marins au central et aux machines, V. Astier et L. Arnoux au central. De quart, mais seul : R. Falcoz.', 'Y. Kerleau, en ronde, n’était pas concerné.']
    },
    clue: c2('À 22:10, Le Floch répond de la cuisine et Rivoal de sa bannette. Vauquelin ne répond pas à 22:10 ni à 22:30.', 'Elouan Rivoal, Marius Le Floch, les autres marins.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Marius Le Floch, maître coq', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — vendredi 11/02/2028, 14 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Marius LE FLOCH, 45 ans, maître coq'], ['Enquêteur', 'Équipe de plongeurs']],
      qa: [
        ['Quand avez-vous vu Yvon Kerleau pour la dernière fois ?', 'À 21 h 55. Il est venu chercher **deux cafés**. Il a mis **deux sucres dans l’un, rien dans l’autre**. Lui, il ne sucre jamais.'],
        ['Pour qui était l’autre ?', 'Il ne l’a pas dit. Il m’a montré son oreille, vous savez : silence. À bord, je connais trois personnes qui prennent deux sucres : le second, le petit Weber et moi.'],
        ['Où étiez-vous ensuite ?', 'J’ai filé dans ma bannette, au poste avant. **J’ai dormi de 22 h à 23 h**, comme un bébé.'],
        ['Kerleau voulait vous débarquer ?', 'Pour deux bouteilles, oui. Un homme droit. Trop droit pour ma cuisine.']
      ],
      sign: 'M. Le Floch'
    },
    clue: c2('Kerleau emporte deux cafés, dont un avec deux sucres, pour quelqu’un d’autre. Vauquelin prend deux sucres. Le Floch dit avoir dormi au poste avant.', 'Rien seul ; les boutons (B04) contredisent Le Floch… et l’innocentent.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition du Dr Salomé Benhamou', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — vendredi 11/02/2028, 14 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Salomé BENHAMOU, 39 ans, médecin'], ['Enquêteur', 'Équipe de plongeurs']],
      qa: [
        ['Pourquoi avoir écrit « 22 h 47 » ?', 'Parce que tout le monde disait qu’il était tombé pendant la plongée. Je n’ai pas cherché plus loin. J’ai eu tort.'],
        ['Où étiez-vous à 22 h 10 ?', 'Devant vous. Vous faisiez des grimaces au hublot. **Je n’ai pas lâché le levier.**'],
        ['Comment allait Yvon Kerleau ?', '**En bonne santé.** Un genou raide, c’est tout. Je l’avais déclaré apte.'],
        ['Il vous avait signalée à la commandante ?', 'Je m’étais endormie pendant une garde, en janvier. Il avait raison de l’écrire.']
      ],
      sign: 'S. Benhamou'
    },
    clue: c2('Le Dr Benhamou est au pupitre du caisson à 22 h 10. Elle déclare Kerleau en bonne santé.', 'Dr Salomé Benhamou.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Lorna Arnoux, analyste sonar', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — vendredi 11/02/2028, 15 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Lorna ARNOUX, 33 ans, analyste sonar'], ['Enquêteur', 'Équipe de plongeurs']],
      qa: [
        ['Qu’avez-vous entendu à 22 h 10 ?', 'La frégate. Elle s’éloignait. **Rien d’anormal.**'],
        ['Sur votre cahier, une ligne est rayée à 22 h 10.', 'J’avais écrit « **bruit chez nous ?** ». Je l’ai rayé. C’était mon imagination.'],
        ['Vos micros entendent aussi l’intérieur du bateau ?', 'Bien sûr. Une cuillère qui tombe, je peux vous dire dans quelle pièce. Et tout est enregistré.'],
        ['Kerleau voulait vous faire repasser une visite ?', '… Oui. Il faisait son métier.']
      ],
      sign: 'L. Arnoux'
    },
    clue: c2('Arnoux a noté puis rayé « bruit chez nous ? » à 22 h 10 : quelque chose a fait du bruit à bord. Tout est enregistré.', 'Rien ; sa voix sur la bande (A07) l’innocente.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche d’un plomb de plongée', support: 'Inventaire de votre matériel, au local du sas',
    content: {
      org: 'ÉQUIPE DE PLONGEURS — MATÉRIEL', ref: 'Râtelier du local du sas',
      fields: [
        ['Objet', 'Plomb de ceinture, pour aider le plongeur à descendre'],
        ['Forme', '**Bloc rectangulaire de 9 × 6 cm**, épaisseur 3 cm, **angles arrondis**'],
        ['Masse', '1,8 kg'],
        ['Nombre', '16 plombs. **Comptés le 11/02 au matin : 16.**'],
        ['Rangement', 'Au râtelier, chiffre gravé vers le haut']
      ],
      sign: 'Le chef d’équipe', stamp: 'Plongeurs'
    },
    clue: c2('Un plomb de plongée a exactement la forme de la blessure. Aucun ne manque : l’arme a été remise à sa place, parmi vos propres affaires.', 'Rien.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche du local du sas', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 3 — Local du sas — 11/02/2028, 15 h 10',
      plates: [
        { ill: 'ss_sas', params: { v: 1 }, caption: 'Photo 1 — À gauche du sas, une **trace claire de 60 × 40 cm** sur la cloison, avec quatre trous de vis. La liste de contrôle du sas était fixée là. L’éclairage est en panne : fouille à la lampe nécessaire (carte → Local du sas).' },
        { ill: 'ss_sas', params: { v: 2 }, caption: 'Photo 2 — Le râtelier des plongeurs. Seize plombs. **L’un d’eux est rangé à l’envers**, chiffre vers le bas.' }
      ]
    },
    clue: c2('Il manque au local du sas un panneau de 60 × 40 cm à quatre vis. Un plomb est mal rangé.', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'letter', title: 'Message bloqué d’Yvon Kerleau', support: 'Message personnel, jamais envoyé',
    content: {
      ref: 'Messagerie du bord — 10/02/2028, 20 h 10 — à : Mme Jeanne Madec, Roscarven — 34 mots sur 40',
      lines: ['Ici, tout va.', 'La mer dort.', 'Eau tiède.', 'Toux passée.', 'Appétit correct.', 'Insomnie, un peu.', 'Travail habituel.', 'Dos douloureux.', 'Ail partout.', 'Nuits longues.', 'Silence demain.', 'Lettre bientôt.', 'Excusez mon silence.', 'Soyez patiente.', 'Attendez-moi.', 'Sincèrement.']
    },
    clue: c2('Kerleau écrit à la mère de Corentin Madec. Seize lignes très courtes, au ton étrange : leurs premières lettres forment une phrase.', 'Rien.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'B', trio: 'interrogatoire', type: 'form', title: 'Fiche du chariot des batteries', support: 'Notice collée sur la trappe de la soute',
    content: {
      org: 'SOUTE À BATTERIES', ref: 'Notice de sécurité',
      fields: [
        ['À quoi ça sert', 'On se couche sur le chariot et on se tire à la main, sous les planchers, pour contrôler les bacs.'],
        ['Rails', 'Du PC électrique au poste torpilles : une trappe à chaque bout.'],
        ['Charge maximale', '**120 kg**'],
        ['Danger', '**Acide.** Une goutte suffit à percer un vêtement : elle laisse un **petit trou rond**.'],
        ['Clé', 'Chef électricien seulement']
      ],
      sign: 'R. Falcoz', stamp: 'Service électricité'
    },
    clue: c2('Le chariot des batteries peut porter un homme du PC électrique au poste torpilles. L’acide des bacs laisse de petits trous ronds, comme ceux de la vareuse (B01). Seul Falcoz a la clé.', 'Tous sauf Régis Falcoz (pour le transport).')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'book', title: 'Petit guide du nouveau sous-marinier', support: 'Livret remis à chaque embarquement',
    content: {
      title: 'PETIT GUIDE DU NOUVEAU SOUS-MARINIER', edition: 'La Mélusine — 4e édition',
      intro: 'Tout ce qu’on n’ose pas demander.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Comment donner des nouvelles ?', 'Un message par semaine, **40 mots au plus**. Les messages partent la nuit, à 2 h.'],
        ['Qui les lit ?', '**Le commandant en second relit tout**, et bloque ce qui est secret. Alors certains rusent : ils mettent le vrai message **au début de chaque ligne**.'],
        ['Qu’est-ce que le sas ?', 'La petite pièce ronde par où les plongeurs sortent. On ne la remplit d’eau qu’après avoir entendu : « **Sas vide.** »'],
        ['Que sont les panneaux blancs vissés aux murs ?', 'Les listes de contrôle : 30 × 20 cm partout à bord. **Une seule grande, 60 × 40 cm : celle du sas.**'],
        ['Et si j’ai peur ?', 'Tout le monde a peur. Allez voir le capitaine d’armes. Il a l’air sévère, mais il écoute.']
      ],
      footer: 'Bienvenue à bord. Vous vous habituerez à l’odeur.'
    },
    clue: c2('Le seul panneau blanc de 60 × 40 cm du bord est celui du sas. Le second relit tous les messages. Le vrai message peut se cacher au début de chaque ligne.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Demande d’entretien', support: 'Feuille trouvée dans le bureau d’Yvon Kerleau',
    content: {
      from: ['Yvon KERLEAU', 'Capitaine d’armes'],
      to: ['Capitaine de frégate Viviane ASTIER', 'Commandante de la Mélusine'],
      place: 'En mer', date: 'le 10 février 2028, 8 h',
      subject: 'Objet : demande d’entretien, dès que possible',
      body: [
        'Commandante,',
        'Je souhaite vous parler, seul à seule, d’un rapport que j’ai signé **en mars 2024**. Je ne peux plus attendre la fin de la mission.',
        'J’en parlerai d’abord à une autre personne, **ce soir, pendant le silence**. Je lui dois de la prévenir.',
        'En marge, au stylo rouge : « Vu. Après l’exercice. V. A. »'
      ],
      sign: 'Y. Kerleau'
    },
    clue: c2('Kerleau voulait revenir sur un rapport de mars 2024. Il avait rendez-vous avec quelqu’un pendant le silence. La commandante a lu sa demande et l’a remise à plus tard.', 'Rien.')
  }
];
