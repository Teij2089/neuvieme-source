// La Dame du pont huit — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Énigme « Quarante-deux marches » (la vraie cabine).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'PAQUEBOT L’AMARANTE — ENQUÊTE DE BORD';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Second rapport du docteur Loisel', support: 'Rapport monté de l’infirmerie, 7 h 15',
    content: {
      org: 'INFIRMERIE DE L’AMARANTE', ref: 'Quéméner Célestine — examen complet', title: 'COMPTE RENDU',
      sections: [
        { h: 'Cause', p: ['Une crise cardiaque. **Trois gouttes l’auraient calmée.** Dans son sang, il n’y en a pas une seule. Le flacon retrouvé dans le chariot était neuf de samedi matin : il est plein, à ras bord.'] },
        { h: 'Heure', p: ['Oubliez « vers 1 h ». On a réchauffé le corps. Quand Désiré est entré dans cette chambre, à 23 h 40, **elle était morte depuis un bon moment**. Plus d’une demi-heure. Trouvez-moi une horloge, et je vous dirai oui ou non.'] },
        { h: 'Ses mains', p: ['Sous les ongles, un peu de **peinture orange**. Dans la poche du gilet, des miettes très dures. J’ai goûté : du **biscuit de survie**. On n’en trouve que dans les canots.'] },
        { h: 'Son poignet', p: ['Une petite marque ronde, au poignet droit : quelqu’un l’a tenue. Pas fort. **Juste assez pour l’empêcher de prendre quelque chose.**'] }
      ],
      sign: 'Dr S. Loisel'
    },
    clue: c2('Célestine Quéméner est morte bien avant 23 h 40, dans un canot de sauvetage ou tout près, parce qu’on ne lui a pas donné ses gouttes. Quelqu’un lui tenait le poignet.', 'La version officielle : à 23 h 40, elle ne dormait pas.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Le journal des portes', support: 'Mémoire des serrures',
    content: {
      org: 'SERRURES DES CABINES — PONTS 7 ET 8', title: 'Nuit du 17 au 18 avril 2032',
      intro: 'La serrure note l’heure, la porte et le genre de carte. Elle ne dit pas quel passe : le n° 1 et le n° 2 se ressemblent.',
      cols: ['Heure', 'Porte', 'Ouverte avec'],
      rows: [
        ['21:41', '812', 'Carte de Mme Quéméner (elle sort)'],
        ['22:12', '733', 'Carte du passager'],
        ['23:22', '**712**', '**Passe hôtel**'],
        ['23:49', '712', 'Refermée de l’extérieur'],
        ['00:20', '820', 'Carte du passager'],
        ['**00:55**', '**812**', '**Passe hôtel**'],
        ['05:30', '812', 'Passe hôtel (Nilo Sarmento)']
      ],
      notes: ['**La 712 est vide depuis le départ.** Personne n’en veut : vue sur un canot.', 'Entre 21:41 et 00:55, personne n’a ouvert la 812. Ni pour entrer, ni pour sortir.']
    },
    clue: c2('Célestine Quéméner a quitté sa cabine à 21 h 41 et n’y est jamais revenue vivante. À 23 h 40, c’est la 712 qui était occupée. À 0 h 55, quelqu’un a ouvert la 812 avec un passe hôtel.', 'Les personnes sans passe, pour l’ouverture de 0 h 55.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'Écoute n° 2 — la passerelle', support: 'Écoute autorisée par la commandante',
    content: {
      ref: 'Écoute n° 2 — dimanche 18 avril 2032, 7 h 08 — du poste 70 01 vers le poste 70 04',
      lines: [
        { sp: 'Émilien Vallon', t: 'Ursule ? Ils demandent les journaux de la nuit.' },
        { sp: 'Ursule Ferreira', t: 'Eh bien, donne-leur les journaux de la nuit.' },
        { sp: 'Émilien Vallon', t: 'J’ai écrit « vingt nœuds, vitesse constante ». Toi, tu as écrit quoi ?' },
        { sp: 'Ursule Ferreira', t: 'La vérité, mon petit. **De dix heures et demie à onze heures : dix-huit nœuds.** C’est toi qui me l’as demandé.' },
        { sp: 'Émilien Vallon', t: 'Tu ne pourrais pas… l’arrondir ?' },
        { sp: 'Ursule Ferreira', t: 'Une machine n’arrondit pas. Et puis, elle avait un petit avec elle, non ?' },
        { sp: 'Émilien Vallon', t: 'Elle nageait juste devant nous. J’ai éteint les lumières de la promenade pour ne pas les effrayer. On a traversé tout doucement. Il est passé contre la coque. Il était grand comme un autobus, et c’était un bébé.' },
        { sp: 'Ursule Ferreira', t: 'Alors tu n’as rien à cacher. [Un caquètement.] Moi, si. Raccroche.' }
      ],
      voices: { 'Émilien Vallon': { pitch: 1.06, rate: 1.06 }, 'Ursule Ferreira': { pitch: 0.86, rate: 0.98 } }
    },
    clue: c2('De 22 h 30 à 23 h, le paquebot n’allait qu’à 18 nœuds, et la promenade du pont 7 était dans le noir : le lieutenant laissait passer une baleine et son petit.', 'Émilien Vallon et Ursule Ferreira étaient à leur poste, chacun à un bout du navire.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'table', title: 'La boîte noire du canot', support: 'Mémoire du canot de sauvetage en face de la 712',
    content: {
      org: 'BOÎTE NOIRE — CANOT DE SAUVETAGE', title: 'Mouvements depuis samedi, 20 h',
      intro: 'Un canot ne connaît pas l’heure. Il connaît le **loch** : la distance parcourue par le navire depuis le départ, en milles marins.',
      cols: ['Loch (milles)', 'Ce que la boîte a noté'],
      rows: [
        ['1 632,0', 'Bâche ouverte. Lampe allumée.'],
        ['1 643,0', 'Bâche ouverte. Une deuxième personne : + 61 kg.'],
        ['**1 646,0**', '**Trousse de secours arrachée de son crochet.** Alarme du canot : coupée à la main.'],
        ['1 647,2', 'Une personne sort. Lampe éteinte. Bâche fermée.'],
        ['1 685,0', 'Bâche ouverte.'],
        ['1 686,0', 'Bâche fermée. Canot vide.']
      ],
      notes: ['Un mille marin par heure, cela s’appelle un nœud. **À 20 nœuds, le navire avance de 20 milles en une heure.**', 'La trousse contient des pansements, un sifflet et des miroirs. Pas de gouttes pour le cœur.']
    },
    clue: c2('Deux personnes étaient dans le canot. Au loch 1 646,0, Célestine Quéméner a cherché de l’aide dans la trousse de secours. Quelqu’un a coupé l’alarme, et il est parti au loch 1 647,2.', 'Rien seul : il faut transformer des milles en heure.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Émilien Vallon', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-03 — 18/04/2032, 7 h', title: 'AUDITION',
      meta: [['Entendu', 'Émilien VALLON, 31 ans, lieutenant de quart'], ['Où', 'À la passerelle. Il regardait la mer, pas nous.']],
      qa: [
        ['Avez-vous quitté la passerelle ?', 'Jamais. Un homme de barre était avec moi, de 20 h à 4 h. Il vous le dira.'],
        ['Rien à signaler, entre 22 h et minuit ?', '**Rien. Vingt nœuds, vitesse constante.** Une mer d’huile.'],
        ['À minuit, votre loch marquait 1 669. À vingt nœuds, il aurait dû marquer 1 670.', '… Un mille. Ce n’est pas grand-chose, un mille.'],
        ['Pourquoi la promenade du pont 7 était-elle éteinte ?', 'Une ampoule. Toutes les ampoules. [Il a une photo floue sur son téléphone. On dirait une île.] C’est une île.'],
        ['Vous connaissiez Mme Quéméner ?', 'Elle montait tous les matins me dire bonjour, avec un gâteau. Elle appelait la passerelle « le balcon ».']
      ],
      sign: 'É. Vallon'
    },
    clue: c2('Le lieutenant dit que la vitesse était constante, mais il manque un mille à minuit. Il a ralenti, et il a éteint la promenade.', 'Rien seul.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Gwenaëlle Quéméner', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-04 — 18/04/2032, 6 h 55', title: 'AUDITION',
      meta: [['Entendue', 'Gwenaëlle QUÉMÉNER, 52 ans, nièce de la victime'], ['Où', 'Dans sa cabine. Une valise ouverte, et rien dedans que des photos retournées.']],
      qa: [
        ['Vous étiez venue la chercher ?', 'J’avais une place pour elle, dans une maison de retraite. Avec un jardin. Elle m’a dit : « Il ne bouge pas, ton jardin. »'],
        ['Vous vous êtes disputées, samedi à midi.', 'Au restaurant, oui. Devant tout le monde. Elle a gagné. Elle gagnait toujours : elle parle doucement.'],
        ['Où étiez-vous pendant le gala ?', '**Dans ma cabine, avec un thé. Je dormais à dix heures et demie.**'],
        ['Avec un thé à dix heures et demie ?', 'Je dormais juste après.'],
        ['À qui est tout cet argent, si elle meurt ?', 'Quel argent ? [Elle rit, puis elle ne rit plus.] Elle a tout dépensé il y a trois ans. Je le sais, c’est moi qui faisais ses papiers. Je n’ai jamais compris qui payait la cabine.']
      ],
      sign: 'G. Quéméner'
    },
    clue: c2('Célestine Quéméner n’avait plus d’argent depuis trois ans. Quelqu’un payait sa cabine. Sa nièce ment sur sa soirée.', 'Le mobile de l’héritage.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Ursule Ferreira', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-05 — 18/04/2032, 7 h 20', title: 'AUDITION',
      meta: [['Entendue', 'Ursule FERREIRA, 55 ans, chef mécanicienne'], ['Où', 'Salle des machines. Il a fallu crier.']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Ici. Je suis toujours ici. Les moteurs, si on les laisse seuls, ils boudent.'],
        ['On entend un drôle de bruit.', 'C’est une pompe.'],
        ['Une pompe qui caquette ?', '**Une pompe très ancienne.** [Elle pousse du pied une caisse de paille.] Passons.'],
        ['Mme Quéméner descendait vous voir ?', 'Le jeudi. Elle apportait du pain dur. Pour la… pour la pompe. Elle avait été caissière quarante ans, dans un grand magasin. **Elle savait compter plus vite que mon ordinateur.** La semaine dernière, elle m’a demandé combien je touchais de service, par passager et par nuit. J’ai dit : onze euros. Elle a fermé les yeux, comme quand elle fait une addition. Elle a dit : « Ah. »']
      ],
      sign: 'U. Ferreira'
    },
    clue: c2('Célestine Quéméner, ancienne caissière, faisait des comptes. L’équipage touche 11 € de service par passager et par nuit. Et ce « Ah » voulait dire quelque chose.', 'Rien seul.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'Le registre des canots', support: 'Registre de sécurité, tenu à la passerelle',
    content: {
      title: 'REGISTRE DES CANOTS DE SAUVETAGE', edition: 'Pont 7, promenade — côté bâbord',
      intro: 'Chaque canot est suspendu devant deux cabines du pont 7. Il a une bâche, une lampe, une boîte noire, des biscuits et de l’eau.',
      cols: ['Canot', 'Devant les cabines', 'Dernière visite'],
      rows: [
        ['10', '704 et 706', 'Mars. Rien à dire.'],
        ['12', '708 et 710', 'Mars. Rien à dire.'],
        ['**14**', '**712 et 714**', 'Mars. Un coussin brodé, une lampe de lecture, un plaid. On laisse.'],
        ['16', '716 et 718', 'Mars. Un gilet de sauvetage à recoudre.'],
        ['18', '720 et 722', 'Avril. Peinture refaite.']
      ],
      table2: { title: 'Canot 14 — biscuits de survie', cols: ['Mois', 'Boîtes'], rows: [['Janvier', '12'], ['Février', '11'], ['Mars', '10 (« On sait. On laisse. »)']] },
      footer: 'En marge, écriture de la commandante : « Le canot 14 est le bureau de Mme C. Ne pas le lui dire : elle croit que nous ne le savons pas. »'
    },
    clue: c2('Le canot 14 est suspendu devant la cabine 712. C’était la cachette de Célestine Quéméner. Tout l’équipage le savait.', 'Les autres canots.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Le canot, sous la bâche', support: 'Photos prises à 7 h 25',
    content: {
      ref: 'Pont 7, promenade — photos de l’équipe',
      plates: [
        { ill: 'dp_canot', params: { v: 1 }, caption: 'Le canot, vu de la promenade. **La peinture orange du bord est griffée**, là où l’on pose la main pour entrer. Dessous, le sel est tout blanc.' },
        { ill: 'dp_canot', params: { v: 2 }, caption: 'À l’intérieur : un coussin brodé, une lampe de lecture. **La trousse de secours est par terre, ouverte, vidée.** Quelqu’un a cherché, très vite, avec des mains qui tremblaient.' },
        { ill: 'dp_canot', params: { v: 3 }, caption: 'Sur le banc, un carnet ouvert. Une page est arrachée. Sur la page suivante, en creux, on lit encore : « **14 … 11 … où vont les 3 ?** »' }
      ]
    },
    clue: c2('Célestine Quéméner est morte dans son canot, en cherchant un remède dans la trousse de secours. Quelqu’un a arraché une page de comptes.', 'La cabine 812 comme lieu de la mort.')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La cabine 712', support: 'Photos prises à 7 h 10',
    content: {
      ref: 'Cabine 712, vide depuis le départ — photos de l’équipe',
      plates: [
        { ill: 'dp_712', params: { v: 1 }, caption: 'Même lit, même bureau, même lampe. Sur le bureau, **un plateau, une théière, une tasse de verveine froide**. Par la fenêtre, le ventre orange d’un canot.' },
        { ill: 'dp_712', params: { v: 2 }, caption: 'L’oreiller. Une trace de **poudre de riz**, un long cheveu blanc **en nylon**, et une petite pastille au miel, pour la gorge.' }
      ]
    },
    clue: c2('C’est ici que Désiré a posé la tisane. Une autre personne était dans le lit : maquillée en vieille dame, avec une perruque, et une gorge à soigner.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Ludmila Orsini', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-06 — 18/04/2032, 7 h 05', title: 'AUDITION',
      meta: [['Entendue', 'Ludmila ORSINI, 58 ans, cantatrice'], ['Où', 'Dans sa loge, entre un bouquet et un autre bouquet']],
      qa: [
        ['Où étiez-vous, de 22 h 36 à 23 h 04 ?', 'Au ciel, monsieur l’enquêteur. J’ai eu mon contre-ut. Trois cents personnes debout.'],
        ['Et de 23 h 04 à 0 h 10 ?', '**Dans ma loge. Je me reposais la voix.** Avec du miel. Une pastille toutes les heures, c’est la règle.'],
        ['Il y a un trou sur votre étagère de perruques.', 'Celle de la vieille reine. Elle est… chez le coiffeur.'],
        ['Il y a un coiffeur, à bord ?', '… Non. [Elle respire comme avant d’entrer en scène.] J’ai été formidable, cette nuit. **Vous ne pouvez pas savoir à quel point.** Et je ne peux même pas le raconter.']
      ],
      sign: 'L. Orsini'
    },
    clue: c2('Pendant l’air de 22 h 36 à 23 h 04, Ludmila Orsini chantait devant 300 personnes. Après, jusqu’à 0 h 10, personne ne l’a vue. Une perruque blanche a disparu de sa loge.', 'Ludmila Orsini, pendant son air.')
  },
  {
    id: 'B12', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Passerelle contre machines', support: 'Deux journaux de la même nuit',
    content: {
      org: 'L’AMARANTE — VITESSE ET DISTANCE', title: 'Samedi 17 avril 2032, de 22 h à minuit',
      intro: 'La passerelle écrit ce que l’officier veut bien écrire. La salle des machines écrit ce que font les hélices.',
      cols: ['Heure', 'Journal de la passerelle', 'Journal des machines'],
      rows: [
        ['22:00', 'Loch : **1 630,0**. 20 nœuds.', '**20 nœuds**'],
        ['22:30', '20 nœuds, vitesse constante.', '**18 nœuds**, à la demande de la passerelle'],
        ['23:00', '20 nœuds, vitesse constante.', '20 nœuds'],
        ['00:00', 'Loch : **1 669,0**.', '20 nœuds']
      ],
      notes: ['À 20 nœuds pendant deux heures, on parcourt 40 milles. Le loch n’en compte que 39. **Une seule des deux colonnes dit donc la vérité.**', 'Petit calcul de marin : à 20 nœuds, un mille prend 3 minutes. À 18 nœuds, 3 milles prennent 10 minutes.', 'La lumière de la promenade du pont 7 a été coupée de 22:30 à 23:00.']
    },
    clue: c2('Le loch valait 1 630 à 22 h. Le navire a fait 20 nœuds jusqu’à 22 h 30, puis 18 nœuds jusqu’à 23 h. Avec la boîte noire du canot, on peut retrouver l’heure.', 'Rien seul.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Reçu de la galerie photo', support: 'Reçu trouvé sous la porte de la cabine 640',
    content: {
      shop: 'GALERIE PHOTO DE L’AMARANTE', addr: ['Pont 5, à côté du Grand Salon', 'Vos souvenirs, avant l’arrivée'],
      dt: 'Samedi 17/04/2032 — 22:49',
      lines: [['43 tirages, archives 2021 à 2032', '129,00 €'], ['Toutes les photos où figure Mme C. Quéméner', '—'], ['1 grande enveloppe', 'offerte']],
      totalLabel: 'TOTAL', total: '129,00 €', pay: ['Cliente : cabine 640', 'Entrée : 22:20 — sortie : 23:15', 'Payé en deux fois'],
      footer: ['« Elle les a regardées une par une. »', 'Le photographe'], note: 'La galerie est filmée, comme une bijouterie.'
    },
    clue: c2('De 22 h 20 à 23 h 15, Gwenaëlle Quéméner était à la galerie photo : elle achetait toutes les photos de sa tante. Elle ne dormait pas.', 'Gwenaëlle Quéméner, de 22 h 20 à 23 h 15.')
  },
  {
    id: 'B14', act: 2, profile: 'terrain', duo: 'B', type: 'pv', title: 'Audition du baron de Saint-Fiacre', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-07 — 18/04/2032, 6 h 50', title: 'AUDITION',
      meta: [['Entendu', 'Aymeric DE SAINT-FIACRE, 68 ans, passager de la 814'], ['Où', 'Dans sa cabine. Il s’est excusé : il avait les mains toutes fripées.']],
      qa: [
        ['Où étiez-vous cette nuit ?', '**Au casino, cher ami.** J’ai perdu une fortune. C’est très chic.'],
        ['Le casino est fermé pendant le gala.', 'Voilà pourquoi j’y ai perdu si tranquillement.'],
        ['Votre cabine touche celle de Mme Quéméner. Avez-vous entendu quelque chose, en rentrant ?', 'Oui. Un peu avant une heure. **Des petites roues, dans le couloir. Et un froissement, comme du papier de Noël.** Je me suis dit : elle rentre bien tard. Et j’ai souri.'],
        ['Vous lui deviez de l’argent ?', 'Quarante-sept mille euros, à la belote. En haricots secs. [Il montre un bocal.] J’espérais me refaire à la prochaine traversée.']
      ],
      sign: 'A. de Saint-Fiacre'
    },
    clue: c2('Un peu avant 1 h, quelqu’un a poussé des petites roues jusqu’à la 812. Cette personne portait quelque chose qui froisse comme du papier de Noël.', 'Rien seul.')
  }
];
