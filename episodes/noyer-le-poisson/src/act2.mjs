// Noyer le poisson — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouvrir l’enveloppe 2 (énigme « Un numéro à retourner »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'LE NÉRÉE — ENQUÊTE DE LA NUIT';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport détaillé du docteur Puech', support: 'Rapport dicté à 20 h, relu par le SAMU au téléphone',
    content: {
      org: 'CLINIQUE DES TORTUES DU NÉRÉE', ref: 'Pour la juge Aubertin — poste 50 00', title: 'CE QU’ELLE ME RACONTE',
      sections: [
        { h: '1. Ses doigts', p: ['Ils ont été plissés **deux fois** aujourd’hui. Ce soir, par l’eau froide du Grand Bassin. Et avant, cet après-midi, par une eau tiède, à 28 degrés. Au Nérée, **un seul bassin est à 28 degrés : celui des raies.** Elle y est restée vingt bonnes minutes.'] },
        { h: '2. Son souffle', p: ['Quelqu’un qui a peur vide sa bouteille deux fois plus vite. Pas elle. **Elle a respiré lentement, jusqu’au bout.** Elle voulait que cela dure.'] },
        { h: '3. Sa main gauche', p: ['La marque ronde est bien celle d’un anneau. Elle l’a cherché dans son dos, et elle a tiré une seule fois, très fort. Elle savait exactement ce qu’elle faisait.'] },
        { h: '4. Ses chaussures', p: ['Les lacets n’ont pas été touchés. Elle n’a pas essayé de remonter.'] },
        { h: '5. Ce que je crois', p: ['Elle a eu un peu de temps, et elle le savait. Elle s’en est servie pour autre chose que pour elle.'] }
      ],
      sign: 'Dr M. Puech'
    },
    clue: c2('Dans l’après-midi, elle a passé plus de vingt minutes au bassin des raies. À la fin, elle n’a pas paniqué, et elle n’a pas essayé de remonter.', 'Un malaise, une panique.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'photo', title: 'Les mains de Josépha', support: 'Images tirées du film d’un papa',
    content: {
      ref: 'Tunnel — film d’un visiteur, de 18 h 42 à 18 h 45, sans le son',
      plates: [
        { ill: 'np_signes', params: { v: 1 }, caption: 'De 18 h 42 à 18 h 44. Quatre gestes, **toujours dans le même ordre, cinq fois de suite**. Les deux mains à plat, qui tremblent. Un grand carré, tracé avec le doigt. **Dix doigts, puis sept.** Les deux bras, qui poussent vers la sortie.' },
        { ill: 'np_signes', params: { v: 2 }, caption: '18 h 45. L’alarme sonne, le tunnel se vide. Elle ne fait plus qu’un seul geste : **la main à plat, sous le menton.** Elle ne regarde plus le tunnel. Elle regarde tout en haut, vers la passerelle.' }
      ]
    },
    clue: c2('Josépha Cazenave ne jouait pas : elle a répété cinq fois la même phrase. Pas une seule fois, elle n’a fait le signe « Je n’ai plus d’air ». Son dernier geste n’était pas pour le tunnel.', 'La version « elle faisait semblant ».')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'Écoute n° 2 — les poulpes', support: 'Écoute autorisée par la juge',
    content: {
      ref: 'Écoute n° 2 — samedi 13 novembre 2032, 20 h 05 — du poste 50 06 vers le poste 50 07',
      lines: [
        { sp: 'Mado', t: 'Buvette, Mado. Il ne reste que du chocolat.' },
        { sp: 'Fantine Ollivier', t: 'C’est Fantine. Tu leur as parlé d’Arsène ?' },
        { sp: 'Mado', t: 'J’ai dit que tu avais fêté quelque chose. Avec un cornichon.' },
        { sp: 'Fantine Ollivier', t: 'Mado… Avant de venir chez toi, il était coincé. Dans le grand tuyau du bassin des marées. Si la mer continuait à descendre, il restait dedans.' },
        { sp: 'Mado', t: 'Et alors ?' },
        { sp: 'Fantine Ollivier', t: '**Alors j’ai arrêté la mer. De 16 h 20 à 16 h 30. Dix minutes.** Et je ne l’ai pas noté dans le registre.' },
        { sp: 'Mado', t: 'Ma chérie, dix minutes de mer, personne ne s’en apercevra.' },
        { sp: 'Fantine Ollivier', t: 'Il ouvre tout, Mado. Les bocaux, les robinets. Et s’il était passé par le local ? Et s’il avait ouvert la bouteille de Josépha ? C’est ma faute.' },
        { sp: 'Mado', t: 'À cinq heures passées, ton poulpe était sur ma table quatre, la tête dans les cornichons. J’ai six témoins, et un bocal vide.' },
        { sp: 'Fantine Ollivier', t: '… Il a tout mangé ?' },
        { sp: 'Mado', t: 'Il m’a rendu le couvercle.' }
      ],
      voices: { Mado: { pitch: 0.96, rate: 1.06 }, 'Fantine Ollivier': { pitch: 1.1, rate: 1.02 } }
    },
    clue: c2('Samedi, la mer du bassin des marées a été arrêtée dix minutes, de 16 h 20 à 16 h 30. Après cinq heures, Fantine Ollivier et Arsène étaient à la buvette.', 'À vérifier : Fantine Ollivier, avec six témoins.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'table', title: 'La machine des marées', support: 'Fiche de la machinerie, et relevé du flotteur',
    content: {
      org: 'LE NÉRÉE — MACHINERIE', title: 'Bassin des marées : comment la mer descend',
      intro: 'Quand la pompe tourne, **la mer descend d’un centimètre par minute.** Très régulièrement. Elle ne s’est jamais trompée.',
      cols: ['Horaire', 'Haute mer : 200 cm', 'Basse mer : 100 cm', 'Où est-il affiché ?'],
      rows: [
        ['D’été, jusqu’au 30 septembre', '15 h', '16 h 40', 'Au bureau de la sécurité. Personne ne l’a changé.'],
        ['**D’hiver, depuis le 1er octobre**', '**16 h**', '17 h 40', 'Sur la machine.'],
        ['Samedi 13 novembre, relevé du flotteur', '16 h', '**17 h 50**', '—']
      ],
      notes: [
        '**Samedi, la basse mer est arrivée avec dix minutes de retard.** Entre 16 h et 17 h, la pompe s’est arrêtée un moment. Rien dans le registre.',
        'Après la basse mer, l’eau reste basse pendant une heure. À 18 h 48, l’alarme a tout arrêté : elle n’est jamais remontée.',
        'Sur le mur, un trait peint tous les vingt centimètres : 100, 120, 140, 160, 180, 200.'
      ]
    },
    clue: c2('Le niveau de la mer donne l’heure : 200 cm à 16 h, un centimètre de moins par minute, avec une pause samedi. Le bureau de la sécurité affiche encore l’ancien horaire.', 'Rien seul.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Hippolyte Lormond', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — loge de Neptune', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 20 h 25'], ['Personne entendue', 'Hippolyte LORMOND, 74 ans, comédien, voix de Neptune']],
      qa: [
        ['« Elle fait semblant de manquer d’air. » Qui a écrit cette phrase ?', '**Personne, monsieur. J’ai improvisé.** Un grand comédien improvise.'],
        ['Vous avez dit : « C’est dans le texte. »', 'C’est… une façon de parler. [Il touche sa barbe. Un coin de papier dépasse.]'],
        ['Que cachez-vous dans votre barbe ?', 'Des miettes. Je mange beaucoup de biscuits.'],
        ['Vous l’avez regardée, pendant qu’elle faisait des signes ?', '[Long silence.] Non. Un dieu devrait regarder. Je n’ai pas levé les yeux. C’est ma faute.']
      ],
      note: 'M. Lormond n’a pas voulu enlever sa barbe. Il a dit : « Sans elle, je suis seulement un vieux monsieur. » On trouve dans sa loge douze textes, douze paires de lunettes, et la même phrase au feutre sur le miroir : « Tu t’appelles Hippolyte. »',
      sign: 'H. Lormond'
    },
    clue: c2('Hippolyte Lormond dit qu’il a improvisé. Il cache un papier dans sa barbe. Il perd la mémoire : il ne peut pas jouer sans texte.', 'Rien seul.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Esther Rivoire', support: 'Audition par écrit, face à face, avec deux carnets',
    content: {
      org: EQ, ref: 'Audition — grand hall, table à dessin', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 20 h 20'], ['Personne entendue', 'Esther RIVOIRE, 35 ans, illustratrice']],
      qa: [
        ['Pourquoi avez-vous tiré l’alarme ?', '**Par erreur. Je me suis trompée. Je suis désolée. C’est ma faute.**'],
        ['Qui vous a dit que c’était une erreur ?', '[Elle tourne une page de son carnet. Quelqu’un y a écrit, bien droit : « Le tunnel est parfait. Votre alarme a bloqué la Bulle. » Ce n’est pas signé.]'],
        ['Qu’est-ce que vous aviez vu ?', 'J’avais cru voir. Je lis les mains depuis que je suis née. Ce soir, j’ai dû mal lire.'],
        ['Samedi matin, on vous a vue vous disputer avec elle.', 'On ne se disputait pas. Elle me racontait un poisson grand comme ça. Quand on parle avec les mains, les gens croient toujours qu’on se dispute.']
      ],
      note: 'Mme Rivoire nous a prêté le petit dictionnaire qu’elles avaient dessiné toutes les deux. Elle a écrit : « Lisez-le. Et dites-moi que j’ai mal lu. »',
      sign: 'E. Rivoire'
    },
    clue: c2('Esther Rivoire dit qu’elle a tiré l’alarme par erreur : on le lui a écrit. Mais elle avait lu quelque chose dans les mains de Josépha Cazenave. Il faut lire à notre tour.', 'La dispute : elles bavardaient.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Fantine Ollivier', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — salle des poulpes', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 20 h 35'], ['Personne entendue', 'Fantine OLLIVIER, 44 ans, soigneuse']],
      qa: [
        ['Vos poulpes sont tous là ?', '**Tous. Arsène n’a jamais quitté son bac.** Six bacs, six couvercles, vingt-quatre cadenas.'],
        ['Et ces ronds, sur votre joue ?', 'C’est de l’affection.'],
        ['C’est vous qui avez remonté Josépha Cazenave.', 'La Bulle était bloquée. J’ai pris une corde, et ma respiration. Je suis descendue deux fois. **La bouteille est restée en bas : c’était elle ou la bouteille.**'],
        ['Comment était-elle ?', 'Assise contre la vitre, les mains ouvertes. Comme quelqu’un qui attend un ami. J’ai défait ses lacets. C’est elle qui m’avait appris à faire les nœuds. C’est ma faute : j’aurais dû courir plus vite.']
      ],
      note: 'Pendant l’audition, un long bras orange est sorti du bac n° 1. Il a pris notre stylo. Il a rendu le bouchon.',
      sign: 'F. Ollivier'
    },
    clue: c2('Fantine Ollivier affirme qu’Arsène n’est pas sorti. La bouteille que portait Josépha Cazenave est encore au fond du Grand Bassin.', 'Rien seul.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'Le petit dictionnaire de la vitre', support: 'Carnet dessiné par Esther Rivoire et Josépha Cazenave',
    content: {
      title: 'LE PETIT DICTIONNAIRE DE LA VITRE', edition: 'Commencé en 2009. Jamais fini.',
      intro: '« Il y a la vraie langue des signes, et il y a la nôtre, avec des palmes. Pour se parler à travers la vitre, il faut deux personnes, et une vitre propre. E. R. et J. C. »',
      cols: ['Le signe', 'Ce que cela veut dire'],
      rows: [
        ['Les deux mains à plat, qui tremblent', '**Danger.** Un vrai. Pas une blague.'],
        ['Un grand carré, tracé avec le doigt', '**La vitre**'],
        ['Des doigts, puis d’autres doigts', '**Un nombre : on additionne.** Dix doigts, puis trois : treize.'],
        ['Les deux bras qui poussent vers la sortie', '**Tout le monde dehors**'],
        ['Le pouce levé', 'On remonte. (Signe de plongeur. Les gens croient que c’est « bravo ».)'],
        ['Les mains en l’air, qui s’agitent', 'Applaudir, sans bruit. Josépha dit : « Comme des algues. »'],
        ['Le petit doigt sur le sourcil', 'As-tu vu ce chapeau ?']
      ],
      footer: 'Il manque des signes. On les invente quand on en a besoin.'
    },
    clue: c2('Le dictionnaire permet de traduire les gestes de Josépha Cazenave : un danger, une vitre, un nombre, une sortie. Son dernier geste n’y est pas.', 'L’erreur d’Esther Rivoire : elle avait bien lu.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Le tunnel, par le hublot', support: 'Photos prises à 20 h 15, à travers la porte étanche',
    content: {
      ref: 'Tunnel du Nérée — photos de l’équipe',
      plates: [
        { ill: 'np_tunnel', params: { v: 1 }, caption: 'Cinquante centimètres d’eau noire. Une girafe en peluche, onze oreillers, une pantoufle. Le capteur de la porte s’est noyé à **18 h 52**, quatre minutes après le départ du dernier enfant.' },
        { ill: 'np_tunnel', params: { v: 2 }, caption: 'Au zoom. **Une vitre a cédé, par un coin.** L’eau entre en éventail. On ne lit pas son numéro : un oreiller est resté collé dessus.' }
      ]
    },
    clue: c2('Le tunnel n’était pas « en parfait état » : une vitre a cédé à 18 h 52. Sans l’alarme, deux cents personnes étaient couchées dessous.', 'La « fausse alarme ».')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le trésor de Prune', support: 'Deux photos instantanées, confiées par Prune en échange d’un badge d’enquêteur',
    content: {
      ref: 'Photos de Prune — « Prises à la fin du goûter, vers 6 heures moins 10. Je dirai pas où. »',
      plates: [
        { ill: 'np_polaroid', params: { v: 1 }, caption: '« Mon trésor. C’est une bouteille de pirate. Elle dort dans la salade. » Une bouteille de plongée, couchée sur un rebord, dans les algues. Elle porte le numéro 6189.' },
        { ill: 'np_polaroid', params: { v: 2 }, caption: '« Il y a un mot du pirate : Bonne dernière ! » L’étiquette pend le long du mur. **En bas, l’encre a coulé. En haut, elle est sèche. La limite est juste en face du trait 140.** Tout en haut, une petite tache brune.' }
      ]
    },
    clue: c2('La vraie bouteille, la 6189, est cachée dans des algues, contre un mur gradué. La mer a mouillé l’étiquette jusqu’au trait 140, puis elle a continué à descendre.', 'Une bouteille mal remplie : ce n’est pas celle-là qui a plongé.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Albane Falguière', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — salle des abysses, dans le noir', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 20 h 50'], ['Personne entendue', 'Dr Albane FALGUIÈRE, 38 ans, biologiste']],
      qa: [
        ['Où étiez-vous à cinq heures ?', '**Je donnais à manger à Mathusalem.** Il est vieux. Il mange lentement.'],
        ['Que mange-t-il ?', 'Du… poisson.'],
        ['C’est un poisson.', 'Il est très indépendant.'],
        ['Pendant le spectacle, le plongeur de secours était avec vous.', 'J’avais demandé une lampe. **M. Verdeil m’a envoyé un homme avec : « Prenez Ghislain toute la soirée, je n’en ai pas besoin. »** Je n’ai pas réfléchi. C’est ma faute.']
      ],
      note: 'Mathusalem est passé quatre fois devant nous. Chaque tour a duré exactement quarante et une secondes. À la fin de chaque tour, on entend un petit clic.',
      sign: 'Dr A. Falguière'
    },
    clue: c2('Albane Falguière cache quelque chose sur son poisson. Et c’est Constant Verdeil qui a éloigné le plongeur de secours pour toute la soirée.', 'Rien seul.')
  },
  {
    id: 'B12', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Deux dernières pages', support: 'Une conduite tachée de café, et une page retrouvée dans une fausse barbe',
    content: {
      org: 'LE NÉRÉE — « LE RÊVE DE NEPTUNE »', title: 'Deux dernières pages pour un seul spectacle',
      intro: 'À gauche : la conduite de Josépha Cazenave, remise vendredi soir, avec un tampon : « Lu et approuvé, C. V. ». À droite : une page neuve, imprimée, pliée en quatre. Elle était dans une fausse barbe.',
      cols: ['Heure', 'Conduite de Josépha Cazenave', 'Page de la fausse barbe'],
      rows: [
        ['18 h 38', 'Le trapèze. Neptune ronfle.', 'La même chose.'],
        ['18 h 42', 'Je frappe à la vitre. Neptune se réveille.', '**« Elle fait semblant de manquer d’air. Dire que c’est dans le texte. Faire applaudir. Ne pas intervenir. »**'],
        ['18 h 46', 'Neptune me demande pardon.', '**« Elle s’endort. Plus de bulles. Faire silence. »**'],
        ['18 h 55', 'Final. Vitre {{dix-sept}}. Lumière blanche. Je leur montre.', '(La page s’arrête.)'],
        ['18 h 58', 'Je rentre à la Bulle. **Trois minutes à pied**, avec mes chaussures.', '(La page s’arrête.)']
      ],
      notes: [
        'Tiago a vu M. Lormond apprendre cette page neuve à **17 h 40**, dans sa loge. **Une heure avant la plongée.**',
        'Le dos de la page est collé sur un morceau de carton. On le décolle à la vapeur, au-dessus d’un chocolat chaud. Patience.'
      ]
    },
    clue: c2('Une heure avant la plongée, une page imprimée annonçait déjà la minute où Josépha Cazenave manquerait d’air, et celle de sa dernière bulle. Le vrai final parlait d’une vitre.', 'L’improvisation : Neptune lisait.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Le ticket de la buvette', support: 'Ticket retrouvé dans un seau à champagne',
    content: {
      shop: 'BUVETTE DU NÉRÉE', addr: ['Chez Mado', 'Poste 50 07'], dt: 'Samedi 13/11/2032 — table 4, de 17 h 05 à 17 h 25',
      lines: [['1 bocal de cornichons, ouvert par le client', '4,50 €'], ['1 seau à champagne, sans champagne', '0,00 €'], ['6 chocolats chauds, pour les témoins', '15,00 €'], ['1 couvercle, rendu', '−0,50 €']],
      totalLabel: 'TOTAL', total: '19,00 €', pay: ['Payé par F. OLLIVIER'], footer: ['Merci de votre visite', 'Les poissons aussi'],
      note: 'Le client a huit bras. Il s’appelle Arsène, il est très poli. J’ai promis de ne rien dire. Mado'
    },
    clue: c2('De 17 h 05 à 17 h 25, Fantine Ollivier était à la buvette, avec Arsène, devant six témoins.', 'Fantine Ollivier.')
  },
  {
    id: 'B14', act: 2, profile: 'terrain', duo: 'B', type: 'pv', title: 'Audition de Séraphin Delahaye', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — grand hall, sous la baleine', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 21 h 05'], ['Personne entendue', 'Séraphin DELAHAYE, 78 ans, éclusier à la retraite']],
      qa: [
        ['Où étiez-vous à cinq heures ?', '**Chez moi. J’étais rentré chez moi.** Je suis revenu pour le spectacle.'],
        ['Avez-vous remarqué quelque chose, cet après-midi ?', '**Un plouf, du côté du bassin des marées.** Un gros. Pas un plouf de poisson : un plouf de fer. J’ai tenu une écluse quarante ans. Je connais tous les ploufs.'],
        ['Et ensuite ?', '**Quelqu’un a traversé le hall. Il s’est arrêté. Six petits « ding », à la file.** Avec un bruit de dominos. Et puis il est reparti.'],
        ['Quand était-ce ?', 'Pendant que les petits dessinaient. Il y en a un qui a cassé son crayon jaune.'],
        ['Si vous étiez chez vous, comment l’avez-vous entendu ?', '… J’habite tout près. [Il baisse la tête.] J’ai entendu, et je n’ai rien dit. C’est ma faute.']
      ],
      note: 'M. Delahaye sentait la soupe de poireaux. Il n’y a pas de soupe à la buvette.',
      sign: 'S. Delahaye'
    },
    clue: c2('Pendant l’atelier de dessin, quelqu’un a jeté ou posé un objet de fer dans le bassin des marées, puis a fait « ding » six fois dans le hall. Séraphin Delahaye n’était pas chez lui.', 'Rien seul.')
  }
];
