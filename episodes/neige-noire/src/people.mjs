// Neige noire — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  claire: {
    mood: 35, intro: 'Claire Revel vous reçoit dans le bureau de direction, devant l’armoire à clés. Un trousseau tourne entre ses doigts. « Tout ce que vous voudrez. Je veux que ce cauchemar finisse avant que la route rouvre. »',
    nodes: [
      N('c1', 1, 'Où étiez-vous pendant la coupure ?', 'Au bar, avec nos clients. Quand tout s’est éteint, j’ai allumé des bougies et j’ai rassuré tout le monde. Je ne suis pas descendue au sous-sol de la soirée.'),
      N('c2', 1, 'La sonnaille ?', 'La Marquise ? Mon grand-père l’a accrochée là en 1962. On la fait sonner le dernier soir de la saison. Elle ne sonnera plus.', 5),
      N('c3', 1, 'Que faisait M. Garcin au local à skis ?', 'Il voulait descendre à skis à l’aube, malgré l’avalanche. Il fartait ses skis, je suppose. Il n’écoutait personne.', 10),
      N('c4', 2, 'Qui a reçu l’indemnité de la promesse de vente ?', 'L’hôtel, évidemment. Je ne m’occupe pas des virements, c’est notre comptable.', 15, { requires: { seen: ['B12'] } }),
      N('c5', 3, 'Il est temps de dire ce qui s’est passé au local à skis.', 'J’avais imité la signature de maman en novembre. Elle était à l’hôpital, je croyais qu’elle ne saurait jamais, et je devais 138 000 € avant la fin du mois. Samedi soir, Garcin l’a vue. Il savait. Il m’a dit que lundi, il porterait plainte. J’ai appelé Bruno : « Vas-y, maintenant. » Dans le noir, je suis descendue avec la passe. Je voulais seulement lui parler. Il téléphonait. Il a dit « c’est toi ? ». La sonnaille était là, au-dessus de l’établi. Je l’ai décrochée. Je ne sais pas pourquoi. Après, je suis remontée, et j’ai ouvert la caisse du bar quand la lumière est revenue.', 40, { requires: { flags: ['claire_escalier', 'claire_perle', 'claire_argent'] }, sets: ['claire_aveu'] })
    ],
    presents: [
      Pr('B07', 2, 'Vous voyez bien : j’étais au bar, c’est moi qui ai servi toute la soirée.', { sets: ['claire_caisse'] }),
      Pr('B05', 2, 'Léa se trompe. Dans le noir, on ne voit personne.', { contradiction: true, requiresAsked: 'c1', sets: ['claire_bar'] }),
      Pr('A05', 1, 'La passe n° 2 ? Elle a disparu de l’armoire dans l’après-midi. N’importe qui a pu la prendre.', { contradiction: true, requiresAsked: 'c1', sets: ['claire_passe'] }),
      Pr('@perle', 2, 'Une perle. Des perles, il y en a partout. Je ne vois pas.', { contradiction: true, requiresFlags: ['claire_bar'], sets: ['claire_perle'] }),
      Pr('C13', 3, '… J’ai sorti la passe pour l’état des chambres. Après, je ne sais plus où je l’ai posée.', { contradiction: true, sets: ['claire_escalier'] }),
      Pr('C09', 3, 'Je l’ai perdue en montant chez moi. Dans l’escalier de service ? Je… je ne sais pas.', { contradiction: true, sets: ['claire_perle'], mood: 20 }),
      Pr('C01', 3, 'C’était un prêt. Philippe me l’avait proposé. Il ne devait pas…', { contradiction: true, sets: ['claire_argent'], mood: 20 }),
      Pr('C02', 3, 'Maman… ne savait pas. Personne ne devait savoir.', { contradiction: true, sets: ['claire_argent'], mood: 20 }),
      Pr('C06', 3, 'Une serrure qui bipe, une porte… Il y a des dizaines de portes dans cet hôtel.', { contradiction: true, requiresFlags: ['claire_passe'], sets: ['claire_escalier'], mood: 10 }),
      Pr('C03', 3, 'J’ai appelé Bruno parce que le radiateur du bureau faisait du bruit. C’est tout.', { contradiction: true, sets: ['claire_escalier'], mood: 15 })
    ],
    tooEarly: 'Claire Revel regarde l’horloge du bureau. « La route rouvre à 18 h. Vous devriez chercher ailleurs. »',
    default: '« Je n’en sais rien. »'
  },
  bruno: {
    mood: 35, intro: 'Bruno Sarrazin vous reçoit à l’atelier, au milieu des outils, les mains noires de graisse. Le groupe électrogène ronronne derrière la cloison.',
    nodes: [
      N('b1', 1, 'Que s’est-il passé à 22 h 47 ?', 'La tempête. La ligne a lâché, et le groupe n’a pas démarré : la sonde avait gelé. Je l’ai lancé à la main à 22 h 58.'),
      N('b2', 1, 'Avez-vous entendu quelque chose au local à skis ?', 'Vers 23 h 15, M. Garcin criait, comme s’il se disputait. Je n’ai pas ouvert.', 10),
      N('b3', 2, 'Que s’est-il passé à 22 h 40 au tableau ?', 'Je… je préparais le groupe. Avec la tempête, je voulais le surveiller moi-même.', 20, { requires: { flags: ['z:manuel'] } }),
      N('b4', 3, 'Dites-nous la vérité, monsieur Sarrazin.', 'Claire m’a fait monter au bureau vers 22 h 15. Elle pleurait. Elle a dit : « Il faut que je lui parle, sans que personne me voie descendre. Quand j’appelle, tu coupes. » À 22 h 44, le téléphone a sonné. J’ai coupé. J’ai appelé Patrice pour qu’il reste à son comptoir. À 22 h 58, j’ai remis le courant et je l’ai rappelée : elle a dit « C’est fait. Il faut un voleur. » Le coffre, le gant du petit, c’est moi. Je n’ai jamais touché à M. Garcin.', 35, { requires: { flags: ['bruno_groupe', 'bruno_appel'] }, sets: ['bruno_aveu'] })
    ],
    presents: [
      Pr('B02', 2, 'Un journal d’automate, ça se trompe. La sonde a gelé, je vous dis.', { contradiction: true, requiresAsked: 'b1', sets: ['bruno_groupe'] }),
      Pr('B11', 2, '… C’est moi qui ai fait cet essai, oui. Vendredi, tout marchait.', { contradiction: true, sets: ['bruno_groupe'], mood: 20 }),
      Pr('B03', 2, 'Ceux de l’électricité disent toujours que ce n’est pas leur faute.', { contradiction: true, sets: ['bruno_reseau'] }),
      Pr('A07', 1, 'À 22 h 51 ? Alors je n’ai pas pu l’entendre crier à 23 h 15… Je me suis trompé d’heure.', { contradiction: true, requiresAsked: 'b2', sets: ['bruno_cris'] }),
      Pr('C03', 3, 'Claire m’a appelé pour… pour le radiateur de son bureau.', { contradiction: true, sets: ['bruno_appel'], mood: 25 }),
      Pr('C13', 3, 'La passe n° 3, c’est la mienne, oui. Elle ne me quitte jamais.', { contradiction: true, sets: ['bruno_passe'] }),
      Pr('C07', 3, 'J’ai envoyé Patrice dans les étages pour rendre service aux clients. C’est interdit ?', { contradiction: true, sets: ['bruno_tournee'] })
    ],
    tooEarly: '« Je ne vois pas le rapport. »',
    default: '« Je ne sais pas. »'
  },
  lucas: {
    mood: 40, intro: 'Lucas Morand vous reçoit dans sa chambre des combles, assis sur son lit, son sac de randonnée tout prêt dans un coin. Il n’a pas dormi.',
    nodes: [
      N('l1', 1, 'Qu’avez-vous fait après 23 h 05 ?', 'Je suis monté me coucher, et je ne suis plus ressorti de ma chambre. Je commence à six heures.'),
      N('l2', 1, 'Votre gant près du coffre ?', 'Mes gants sèchent à l’atelier depuis vendredi. Je ne sais pas comment il est arrivé là.', 5),
      N('l3', 1, 'M. Garcin vous avait humilié ?', 'Il m’a traité de voleur devant tout le restaurant pour une montre qu’il avait dans la poche. Mais je ne lui aurais jamais fait de mal.', 10)
    ],
    presents: [
      Pr('A05', 1, 'Bon. Oui, je suis descendu à l’atelier à 23 h 10, chercher mes gants : je voulais partir en randonnée à l’aube, en douce, avant mon service. Il n’y en avait plus qu’un sur le séchoir. Je suis remonté avec, et j’ai appelé la réception pour demander si le courant tiendrait la nuit. Personne n’a décroché.', { contradiction: true, requiresAsked: 'l1', sets: ['lucas_atelier'], confession: 'partielle' }),
      Pr('A10', 1, 'Vous voyez : le chef le dit. Pendant tout le noir, je tenais la lampe.', { sets: ['lucas_cuisine'] }),
      Pr('B09', 2, '23 h 22, c’est moi, au poste du couloir. Personne n’a répondu.', { sets: ['lucas_appel'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  mathilde: {
    mood: 30, intro: 'Mathilde Revel vous reçoit dans son appartement du 2e, devant la fenêtre où la neige tombe encore. Sa canne est posée contre le fauteuil.',
    nodes: [
      N('m1', 1, 'M. Garcin vous a-t-il parlé de la vente samedi soir ?', 'Non. Nous avons parlé de la neige. Je ne parle pas d’affaires après le dîner.'),
      N('m2', 1, 'Vouliez-vous vendre l’hôtel ?', 'Jamais. Mon père l’a bâti. Je mourrai ici.', 10),
      N('m3', 2, 'L’ascenseur ?', 'Onze minutes dans le noir avec cette jeune femme. Elle a tenu ma main. Je n’avais pas peur du noir : j’avais peur de ce que j’avais compris.', 15, { requires: { flags: ['z:message'] } })
    ],
    presents: [
      Pr('B13', 2, 'Bon. Il m’a montré la promesse à 21 h 40. Ce n’était pas ma signature. J’ai reconnu… une écriture que je connais. Je n’ai rien dit. Je ne dirai rien.', { contradiction: true, requiresAsked: 'm1', sets: ['mathilde_promesse'], confession: 'partielle' }),
      Pr('A14', 1, 'L’ascenseur, oui. De 22 h 47 jusqu’au retour du courant.', { sets: ['mathilde_ascenseur'] }),
      Pr('C02', 3, 'Le 15 novembre, j’étais à l’hôpital avec une hanche neuve. Vous le savez, maintenant.', { sets: ['mathilde_hopital'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à ajouter. »'
  },
  ines: {
    mood: 30, intro: 'Inès Delmas vous reçoit dans la chambre 12, l’ordinateur de son patron fermé sur le lit.',
    nodes: [
      N('i1', 1, 'Pourquoi étiez-vous dans l’ascenseur ?', 'Je montais me coucher. Mme Revel était déjà dans la cabine. C’est tout.'),
      N('i2', 1, 'Vos relations avec M. Garcin ?', 'Il me licenciait. Il me l’a annoncé au dîner. Il croyait que je le trahissais.', 15)
    ],
    presents: [
      Pr('C08', 3, 'D’accord. J’allais voir Mme Revel. Je travaille pour Alpes Horizon depuis l’été, et je voulais qu’elle ne vende pas à Philippe. Mais je n’ai jamais quitté cette cabine.', { contradiction: true, requiresAsked: 'i1', sets: ['ines_horizon'], confession: 'partielle' }),
      Pr('A14', 1, 'Onze minutes dans le noir, avec une vieille dame qui priait. Je m’en souviendrai.', { sets: ['ines_ascenseur'] }),
      Pr('A09', 1, 'Je l’ai appelé à 21 h 58 pour le dossier, puis à 23 h 41. Il n’a pas répondu.', { sets: ['ines_appels'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  julien: {
    mood: 30, intro: 'Julien Ancel vous reçoit au bar, devant la cheminée, en train de vérifier ses détecteurs d’avalanche un par un.',
    nodes: [
      N('j1', 1, 'Connaissiez-vous Philippe Garcin ?', 'Non. Je l’ai rencontré ce week-end. Il voulait que je le descende par la combe à l’aube. J’ai refusé.'),
      N('j2', 1, 'Pendant la coupure ?', 'Ici, devant ce feu, à raconter mes histoires de crevasses. Une dizaine de témoins.', 5)
    ],
    presents: [
      Pr('B13', 2, 'Le chalet des Aiguilles… Oui, je le connaissais. Il a racheté le chalet de mes parents pour rien, après la faillite. Je ne voulais pas que vous le sachiez. Mais je n’ai pas quitté ce fauteuil.', { contradiction: true, requiresAsked: 'j1', sets: ['julien_chalet'], confession: 'partielle' }),
      Pr('B05', 2, 'Léa vous l’a dit : je n’ai pas bougé.', { sets: ['julien_bar'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Pas de commentaire. »'
  },
  volland: {
    mood: 25, intro: 'Patrice Volland vous reçoit au comptoir de la réception, la main courante ouverte devant lui.',
    nodes: [
      N('v1', 1, 'Votre soirée ?', 'Au comptoir, toute la coupure. L’ascenseur, puis Bruno au téléphone. Ensuite la tournée des lampes, de 23 h 18 à 23 h 26.'),
      N('v2', 1, 'La vente de l’hôtel ?', 'Elle me coûtait ma place, à deux ans de la retraite. Mais on ne tue pas pour ça.', 10)
    ],
    presents: [
      Pr('B06', 2, 'C’est mon écriture. Tout y est, à la minute.', { sets: ['volland_main'] }),
      Pr('B10', 2, 'Cette porte, je la vois de mon comptoir. Vers 22 h 50, une lumière blanche l’a passée, et elle est descendue. Je n’ai pas vu qui.', { sets: ['volland_lumiere'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  }
};

const SUS = [['claire', 'Claire Revel'], ['bruno', 'Bruno Sarrazin'], ['lucas', 'Lucas Morand'], ['mathilde', 'Mathilde Revel'], ['ines', 'Inès Delmas'], ['julien', 'Julien Ancel'], ['volland', 'Patrice Volland']];
export const accusation = {
  intro: 'Dimanche, 17 h passées. Au téléphone, la commandante Sophie Lacaze attend votre conclusion : à 18 h, le chasse-neige ouvre la route et tout le monde redescend. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Philippe Garcin ?', points: 30, choices: SUS, answer: 'claire' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'claire')], answer: 'bruno' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['chute', 'D’une chute contre l’établi'], ['sonnaille', 'Frappé à la tête avec la grande sonnaille de bronze'], ['ski', 'Frappé avec un ski'], ['froid', 'De froid, enfermé dans le local']], answer: 'sonnaille' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['skis', 'Au local à skis, au pied de l’établi'], ['groupe', 'Au local du groupe électrogène'], ['bureau', 'Au bureau de direction, devant le coffre'], ['escalier', 'Dans l’escalier de service']], answer: 'skis' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2247', '22 h 47'], ['t2251', '22 h 51'], ['t2258', '22 h 58'], ['t2315', '23 h 15'], ['t2320', '23 h 20']], answer: 't2251' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['faux', 'Parce qu’il allait porter plainte pour la signature imitée et réclamer les 150 000 €'], ['vente', 'Pour empêcher la vente de l’hôtel'], ['humiliation', 'Pour venger une humiliation au restaurant'], ['chalet', 'Pour venger le chalet familial'], ['licenciement', 'Pour un licenciement']], answer: 'faux' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['tempete', 'On a fait croire que la tempête avait coupé le courant'], ['coffre', 'On a coupé le courant à la main pour descendre sans être vu, puis mis en scène un vol du coffre à 23 h 20 et des cris à 23 h 15 pour accuser le saisonnier'], ['deplacement', 'On a déplacé le corps du bureau au local à skis'], ['accident', 'On a maquillé le coup en chute accidentelle']], answer: 'coffre' }
  ]
};

export const solution = {
  summary: 'Claire Revel, co-gérante de l’Hôtel du Grand Védrel, a tué Philippe Garcin le samedi 13 février 2027 à 22 h 51, au local à skis, en le frappant à la tête avec la grande sonnaille de bronze. En novembre, elle avait imité la signature de sa mère, hospitalisée, sur une promesse de vente de l’hôtel, et encaissé 150 000 € d’indemnité pour rembourser ses dettes. Le soir du crime, Garcin venait de découvrir le faux et appelait son avocat pour porter plainte. Sur son appel de 22 h 44, Bruno Sarrazin, l’homme d’entretien, a coupé le courant à la main à 22 h 47 ; dans le noir, Claire est descendue avec la passe n° 2. Après le retour du courant, à 22 h 58, Sarrazin a ouvert le coffre à 23 h 20 et posé un gant du saisonnier Lucas Morand, puis inventé des cris à 23 h 15, pour faire croire à un vol qui tourne mal.',
  how: 'Un coup unique à la tête, porté de face, avec la grande sonnaille de bronze (2,6 kg, bord épais et arrondi) décrochée au-dessus de l’établi de fartage (B01, A12, A03).',
  why: 'Claire Revel avait imité la signature de sa mère, alitée à l’hôpital le 15 novembre 2026 (B12, C02, C11), et encaissé sur son compte les 150 000 € de Garcin, aussitôt envoyés à ses créanciers (C01, C12). Garcin allait porter plainte pour faux et réclamer l’argent (A07, B13, C04).',
  when: '22 h 51 : l’appel commence à 22:49:10 et dure 2 min 30 s (A09) ; la serrure bipe à 22:51:20, le coup tombe à 22:51:35, sans bruit de groupe électrogène (A05, C06).',
  staging: 'À 22:40:12, Sarrazin met le groupe en manuel ; à 22:47:05, il ouvre le disjoncteur général à la main, alors que la ligne est sous tension (B02, B03), et raconte au veilleur une panne de sonde (B06, A08) que son propre carnet dément (B11). À 23 h 15, il éloigne le veilleur (C07) ; à 23:19:40, sa passe n° 3 ouvre le bureau, et le coffre s’ouvre au code de nuit à 23:20:12 (A05, B08, C13). Il pose un gant de Lucas Morand pris au séchoir, et affirme avoir entendu Garcin crier à 23 h 15 (A08).',
  twist: 'Le noir devait cacher la descente. Mais les serrures sont sur pile, le standard sur batterie, et un promoteur parlait à son avocat quand la porte s’est ouverte.',
  chain: [
    'Le message vocal : Garcin parle pendant la coupure, un bip, « c’est toi ? », un coup (A07) ; l’appel commence à 22:49:10 et dure 2 min 30 s (A09). La passe n° 2 ouvre le local à skis à 22:51:20 (A05).',
    'L’arme est la sonnaille (A01, A03, A12, B01). Lucas Morand tient la lampe au chef pendant toute la coupure (A10) ; Mathilde Revel et Inès Delmas sont dans l’ascenseur (A14).',
    'Le courant n’a pas été coupé par la tempête : la ligne était sous tension (B03), le disjoncteur a été ouvert à la main et le groupe mis en manuel avant (B02), alors qu’il fonctionnait la veille (B11).',
    'Claire Revel n’arrive au bar qu’au retour de la lumière (B05) et ouvre la caisse à 23:01:50 (B07) ; le local à skis est à 3 minutes (A04).',
    'Sa perle est dans l’escalier de service (fouille à la lampe, C05, C09) ; l’ADN express (ou les fibres de mohair rouge) la place sur le collier de la sonnaille. La passe n° 2 est sortie à son nom (C13).',
    'Sarrazin, appelé par le bureau de direction à 22:44:50 et qui rappelle à 22:59:30 (C03), éloigne le veilleur (C07) et ouvre le coffre avec sa passe n° 3 (A05, C13, B08). Lucas Morand est aux combles à 23:22:10, à 4 minutes du coffre (B09, A04).',
    'Le mobile : la signature imitée (B12, C02, C11), les 150 000 € (C01, C12), la plainte annoncée (C04, B13).'
  ],
  eliminations: [
    { suspect: 'bruno', pieces: ['B06', 'B09'], reason: 'Il n’a pas frappé : il est au téléphone de l’atelier avec le veilleur de 22:50:40 à 22:52:05. Mais il a coupé le courant et monté le faux vol : il est le complice.' },
    { suspect: 'lucas', pieces: ['A10', 'A04', 'B09', 'B08'], reason: 'En cuisine avec le chef pendant toute la coupure ; aux combles à 23:22:10, à 4 minutes du coffre ouvert à 23:20:12.' },
    { suspect: 'mathilde', pieces: ['A14', 'B06'], reason: 'Bloquée dans l’ascenseur de 22:47:05 à 22:58:50.' },
    { suspect: 'ines', pieces: ['A14', 'B06'], reason: 'Bloquée dans l’ascenseur avec Mathilde Revel de 22:47:05 à 22:58:50.' },
    { suspect: 'julien', pieces: ['B05', 'A13'], reason: 'Au bar, devant une dizaine de témoins, pendant toute la coupure.' },
    { suspect: 'volland', pieces: ['B06', 'B09'], reason: 'Au comptoir, au téléphone avec l’ascenseur puis l’atelier, de 22:50:02 à 22:52:05.' }
  ],
  redHerrings: ['Le gant du saisonnier près du coffre et son passage à l’atelier à 23 h 10 (A01, A05).', 'Les « cris » de 23 h 15 et l’heure de la médecin (A08, A02).', 'Le chalet des Aiguilles et la rancune du guide (B13).', 'L’assistante qui renseignait un concurrent (C08).', 'Le veilleur qui perdait sa place.'],
  epilogue: [
    'À 17 h 50, Claire Revel a demandé à voir sa mère avant de monter dans la dameuse. Mathilde Revel n’a pas ouvert sa porte. Claire est mise en examen pour meurtre, faux et usage de faux ; Bruno Sarrazin pour complicité et vol.',
    'Lucas Morand est parti à 18 h 05 par la route rouverte, ses deux gants aux mains. Il a fait la saison suivante dans un autre hôtel.',
    'Le dernier soir de la saison, personne n’a fait sonner la Marquise. Elle est restée sous scellé.'
  ]
};
