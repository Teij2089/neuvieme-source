// Un quart de tour — enveloppe 3 : treize pièces.
const E3 = { where: 'Enveloppe 3.', unlockedBy: 'Énigme « Le numéro du dessous » (fin de l’acte II).' };

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — le frère et la sœur', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 3 — vendredi 9 décembre 2033, 6 h 10 — du 06 39 98 72 56 (B. Deswarte) vers le 03 53 01 61 08 (M.-P. Deswarte)',
      lines: [
        { sp: 'Marie-Paule Deswarte', t: 'Blaise ? Tu as une drôle de voix.' },
        { sp: 'Blaise Deswarte', t: 'Je n’ai pas dormi. C’est la première fois depuis cinq ans.' },
        { sp: 'Marie-Paule Deswarte', t: 'Au moins, toi, ils ne t’embêteront pas. Tu ne sors jamais.' },
        { sp: 'Blaise Deswarte', t: 'Jamais. Tout le monde le leur a dit.' },
        { sp: 'Marie-Paule Deswarte', t: 'Un plancher avec des trous, et la mer en dessous. Je ne sais pas comment il faisait, ton ami. Moi, je ne pourrais pas faire un pas.' },
        { sp: 'Blaise Deswarte', t: '**La nuit, on ne voit pas la mer. Il suffit d’éteindre.**' },
        { sp: 'Marie-Paule Deswarte', t: '… Comment tu sais ça, toi ?' },
        { sp: 'Blaise Deswarte', t: 'C’est Abel qui me l’a dit.' }
      ],
      voices: { 'Marie-Paule Deswarte': { pitch: 1.0, rate: 0.96 }, 'Blaise Deswarte': { pitch: 0.7, rate: 0.9 } }
    },
    clue: { proves: 'Blaise Deswarte sait comment on marche sur la coursive quand on a le vertige : dans le noir. Abel Kermarec, lui, ne jouait jamais dans le noir (B07).', excludes: 'L’alibi du vertige.', ...E3 }
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le harnais n° 3', support: 'Scellé photographié',
    content: {
      ref: 'Harnais visiteur n° 3 — armoire de l’escalier A',
      plates: [
        { img: 'harnais', alt: 'Un harnais orange posé à plat sur une table de métal, avec un scellé de plomb cassé.', caption: 'Lavé et scellé le 3 novembre. **Le scellé est cassé. Les sangles sont réglées pour quelqu’un de large. La doublure est humide.** Celui qui l’a mis avait très chaud, par quatre degrés.' },
        { img: 'rambarde-rayure', alt: 'Une rambarde fraîchement peinte en vert, avec une longue rayure continue dans la peinture.', caption: 'La rambarde verte, au-dessus des plaques 16 à 18. Le mousqueton a laissé **une seule rayure, sans interruption**, dans la peinture fraîche. Il ne s’est pas décroché une seule fois, même pour travailler.' }
      ]
    },
    clue: { proves: 'Quelqu’un s’est attaché là où personne ne s’attache, avec un harnais de visiteur, après 21 h 40. Il avait peur de tomber.', excludes: 'Les gens habitués à la coursive : Célian Ferracci, Mirko Lazarevic.', ...E3 }
  },
  {
    id: 'C03', act: 3, profile: 'interrogatoire', duo: 'A', type: 'form', title: 'La fiche du 14 octobre', support: 'Fiche jamais envoyée',
    content: {
      org: 'FICHE D’ACCIDENT DU TRAVAIL', ref: 'Trouvée dans l’armoire de Mme Cissé, derrière les compresses. Jamais envoyée', hand: true,
      fields: [
        ['Date', '**Vendredi 14 octobre 2033**, 22 h 47'], ['Blessé', 'KERMAREC Abel. Genou gauche.'], ['Lieu', 'Coursive nord, plaque 15'],
        ['Ce qui s’est passé', 'La plaque avait été soulevée l’après-midi, pour réparer une lampe. **On l’a reposée d’un quart de tour de travers.** La jambe est passée au travers.'],
        ['Qui l’a reposée', '**B. DESWARTE.** Célian était en congé. Blaise y est allé à sa place, pour rendre service. Il a tout fait les yeux fermés.'],
        ['Envoyée ?', 'Non. Abel a dit : « C’est une grippe. » Blaise a dit : « C’est soixante-deux maisons. » Il pleurait. J’ai écrit « grippe ».'],
        ['Ajout, mardi 6 décembre', 'Abel est passé me voir. « Jeudi, à minuit, je remets le compteur à zéro. **J’ai prévenu Blaise.** On le fera ensemble. »']
      ],
      sign: 'O. Cissé'
    },
    clue: { proves: 'L’accident caché : le 14 octobre, Blaise Deswarte a reposé une plaque d’un quart de tour de travers. Il a appris ce jour-là ce que cela fait. Et depuis mardi, il sait qu’Abel Kermarec va tout dire.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C04', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'bank', title: 'Le compte de Blaise Deswarte', support: 'Relevé de compte',
    content: {
      bank: 'Crédit des Dunes', title: 'RELEVÉ DU 1er OCTOBRE AU 8 DÉCEMBRE 2033', holder: 'M. Blaise DESWARTE', account: 'N° 00417 2261 09 — ancien solde : 412,55 €',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['03/10', 'Septentrion Énergies — salaire de septembre', '', '3 180,40'],
        ['05/10', 'Loyer', '640,00', ''],
        ['17/10', 'Centre d’imagerie du Littoral — genou gauche', '285,00', ''],
        ['19/10', 'Orthopédie Vandenbroucke — genouillère articulée, taille M', '412,00', ''],
        ['24/10', 'Virement à M. A. KERMAREC — « pour octobre »', '300,00', ''],
        ['02/11', 'Septentrion Énergies — salaire d’octobre', '', '3 180,40'],
        ['05/11', 'Loyer', '640,00', ''],
        ['08/11', 'Kinésithérapie par vidéo — 10 séances, patient KERMAREC', '380,00', ''],
        ['14/11', 'Syndicat des gens de mer — cotisation', '22,00', ''],
        ['24/11', 'Virement à M. A. KERMAREC — « pour octobre »', '300,00', ''],
        ['28/11', 'Fleurs du Beffroi — anniversaire de M.-P.', '34,00', ''],
        ['02/12', 'Septentrion Énergies — salaire de novembre', '', '3 180,40'],
        ['05/12', 'Loyer', '640,00', ''],
        ['07/12', 'Virement à M. A. KERMAREC — « pour octobre » — **refusé par le destinataire**', '300,00', '300,00']
      ],
      footer: 'Nouveau solde : 6 300,75 €. — À la main : « Taille de M. Deswarte, d’après son dossier de travail : XL. T. P. »'
    },
    clue: { proves: 'Depuis le 17 octobre, Blaise Deswarte paie en secret le genou d’un autre. Le 7 décembre, Abel Kermarec refuse son argent : il a décidé de parler.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C05', act: 3, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Le discours de minuit', support: 'Papier plié, caché au dos du compteur',
    content: {
      ref: 'Écriture d’Abel Kermarec. Pour jeudi, minuit',
      lines: [
        '« Mes amis, ne coupez pas encore le gâteau.',
        'Ce chiffre est faux. Il est faux depuis le 14 octobre. Je suis passé au travers d’une plaque, et on a écrit « grippe ». On l’a fait par amitié. C’est cela qui m’inquiète.',
        'Dimanche, une attache a cassé sous le petit. Si on avait raconté octobre, on les aurait changées. **Un accident qu’on cache, c’est un accident qu’on prépare.**',
        'Alors on va le remettre à zéro. Pas moi tout seul : lui et moi. Il a eu plus peur que moi, ce jour-là, et depuis il porte tout.',
        'C’est un quart de tour de clé. Ce n’est rien du tout. Après, on sera à zéro, et on dormira bien.',
        'Abel »'
      ]
    },
    clue: { proves: 'Ce qu’Abel Kermarec allait faire à minuit : remettre le compteur à zéro, devant tout le monde, avec Blaise Deswarte.', excludes: 'L’idée d’un homme triste qui se penche sur la mer.', ...E3 }
  },
  {
    id: 'C06', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'book', title: 'Le règlement du compteur', support: 'Accord signé en 2028',
    content: {
      title: 'RÈGLEMENT DU COMPTEUR', edition: 'Accord du 1er juillet 2028, entre Septentrion Énergies et le délégué du personnel, B. Deswarte', intro: '« Relu, mot par mot, par mes soins. B. D. »',
      cols: ['Article', 'Texte'],
      rows: [
        ['1', 'Le compteur affiche le nombre de jours depuis le dernier accident.'],
        ['2', 'On compte tout accident, blessure ou décès, survenu **en service**.'],
        ['3', 'Pour le rondier, le service commence à la première borne et **finit à la dernière**.'],
        ['4', 'Hors service, un accident relève de la vie privée. **Le compteur continue.**'],
        ['5', 'Une maladie ne compte pas.'],
        ['6', 'À 2 000 jours, la plateforme est prolongée de cinq ans.']
      ],
      footer: 'Remise à zéro : clé du compteur, un quart de tour vers la gauche.'
    },
    clue: { proves: 'Pour que le compteur continue, Abel Kermarec devait mourir après sa dernière borne. Celui qui a organisé cela connaît le règlement par cœur.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Deux mille ou pas', support: 'Lettre du siège, dans le coffre de la cheffe',
    content: {
      from: ['Septentrion Énergies', 'Direction des opérations'], to: ['Mme H. Ryckewaert', 'Plateforme Alcyon'], place: 'Lille', date: 'le 30 novembre 2033', subject: 'Objet : fermeture de l’Alcyon — strictement personnel',
      body: [
        'La plateforme Alcyon cessera son activité le **vendredi 31 mars 2034**. La décision est signée ce jour. **Elle ne dépend pas du compteur.**',
        'L’article 6 du règlement ne nous engage pas : nos juristes l’ont relu.',
        'Merci de n’en parler à personne avant la fête des deux mille jours. Il serait dommage de gâcher le moment.',
        '(Dessous, au crayon, de la main de Mme Ryckewaert : « Emplois à trouver : 62. Trouvés : 53. Reste 9. »)'
      ],
      sign: 'E. Delobel'
    },
    clue: { proves: 'Le compteur ne pouvait plus sauver la plateforme. Abel Kermarec est mort pour un chiffre qui ne valait déjà plus rien.', excludes: 'Hermance Ryckewaert : elle le savait.', ...E3 }
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Qui pouvait voir ?', support: 'Rapport du laboratoire',
    content: {
      org: 'LABORATOIRE — RECONSTITUTION', ref: 'Coursive nord, plaque 17, jeudi 8 décembre 2033', title: 'QUI POUVAIT VOIR, ET QU’A CHANGÉ LE NOIR ?',
      sections: [
        { h: 'D’où voit-on la plaque 17 ?', table: { cols: ['D’où ?', 'La voit-on ?'], rows: [['Les cabines', 'Non. Les hublots sont juste au-dessus.'], ['La passerelle', 'Non. Elle regarde au sud.'], ['La grue', 'Oui. Mais elle est interdite par ce vent.'], ['« La Sterne »', 'On voit une rangée de lampes, à deux milles.']] } },
        { h: 'Lumière allumée, lumière éteinte', p: ['**Allumée, personne n’aurait rien remarqué.** C’est l’extinction que « La Sterne » a vue.', 'Le noir n’a rien facilité. Des quatre attaches neuves, **la troisième est montée à l’envers** : elle a été posée à tâtons.', 'Éteindre ne cachait rien, et compliquait tout. **Il y a donc une autre raison.**'] },
        { h: 'La perche isolante de l’atelier', p: ['Longueur : 2,40 m. Au bout du crochet : un peu de **peinture jaune**, celle de la lisse, et un fil de la sangle du casque. **Le casque a été accroché de loin, par quelqu’un qui n’a pas voulu s’approcher du bord.**'] }
      ],
      sign: 'P. Dargent'
    },
    clue: { proves: 'On n’a pas éteint pour ne pas être vu : personne ne pouvait voir. Et le casque a été accroché avec une perche, à deux mètres quarante du bord. Quelqu’un avait peur du vide.', excludes: 'L’idée d’un assassin qui se cache.', ...E3 }
  },
  {
    id: 'C09', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'Minuit passé', support: 'Photos du compteur',
    content: {
      ref: 'Réfectoire de l’Alcyon — photos du gendarme Prigent, 1 h 55 et 6 h 50',
      plates: [
        { img: 'compteur-face', alt: 'Un compteur mural en métal, à quatre chiffres : 2000. Dessous, une plaque : jours sans accident.', caption: '1 h 55. **2 000.** À 23 h 24, il affichait 1 999 (A07). Entre les deux, on a trouvé un mort. **Quelqu’un a quand même pris le temps de le tourner.**' },
        { img: 'compteur-dos', alt: 'Le dos du compteur, couvert de chiffres écrits à la craie, en colonnes ; la dernière ligne dit 55.', caption: '6 h 50, le dos. À la craie, de la main d’Abel Kermarec, un nombre par soir : « **14 oct. : 0.** 15 oct. : 1. 16 oct. : 2. » Et ainsi de suite. Dernière ligne : « **8 déc. : 55.** »' }
      ]
    },
    clue: { proves: 'Abel Kermarec tenait le vrai compte, au dos du compteur. Et à minuit, pendant que tout le monde était en bas, quelqu’un a tourné le chiffre.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C10', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'La porte du pont nord', support: 'Journal des portes étanches',
    content: {
      org: 'PLATEFORME ALCYON — PORTES ÉTANCHES', title: 'PORTE NORD DU PONT PRINCIPAL — JEUDI 8 DÉCEMBRE 2033', intro: 'Par gros temps, la porte note ses ouvertures. Elle ne sait pas qui passe.',
      cols: ['Ouverte à', 'Fermée à', 'Durée'],
      rows: [['21 h 28', '21 h 29', '1 min'], ['**23 h 12**', '**23 h 13**', '1 min'], ['23 h 27', '23 h 28', '1 min'], ['23 h 38', '23 h 44', '6 min']],
      notes: ['21 h 28 et 23 h 27 : M. LAZAREVIC, qui montait à la grue, et qui en redescendait.', '23 h 38 : les recherches, après l’appel de « La Sterne ».', 'Personne ne reconnaît être sorti à 23 h 12. De la porte à la lisse, il y a six mètres. **M. KERMAREC était mort depuis vingt-cinq minutes.**']
    },
    clue: { proves: 'Le casque a été accroché à la lisse à 23 h 12, bien après la chute, pour faire croire à un autre endroit.', excludes: 'La chute depuis le pont principal.', ...E3 }
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Qui est descendu ?', support: 'Témoignages recoupés',
    content: {
      org: 'GENDARMERIE MARITIME — DUNKERQUE', title: 'DE 23 H 50 À 0 H 20 : QUI ÉTAIT OÙ ?', intro: 'Pendant ces trente minutes, le compteur est passé de 1 999 à 2 000.',
      cols: ['Qui', 'Où', 'Vu par'],
      rows: [
        ['Hermance Ryckewaert', 'En bas, près du corps', 'Tous'], ['Mirko Lazarevic', 'En bas. Il l’a couvert de son manteau.', 'Tous'], ['Oumou Cissé', 'En bas', 'Tous'],
        ['Dagny Haugen', 'En bas. Elle lui a tenu la main.', 'Tous'], ['Célian Ferracci', 'Assis dans l’escalier A', 'Oumou Cissé'],
        ['Katell Abalain', 'À la radio, avec les secours', 'Canal 16, enregistré'], ['Blaise Deswarte', '**Au réfectoire. « Je ne pouvais pas descendre. »**', '**Personne**']
      ],
      notes: ['Dagny HAUGEN : « On est remontés à 0 h 20. Il disait 2 000. J’ai regardé le chiffre, puis j’ai regardé le gâteau. Je n’ai rien demandé. »']
    },
    clue: { proves: 'À minuit, une seule personne était au réfectoire : Blaise Deswarte. C’est lui qui a tourné le compteur.', excludes: 'Les six autres, à minuit.', ...E3 }
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Où étaient-ils à 22 h 52 ?', support: 'Vérification des alibis',
    content: {
      org: 'SECTION DE RECHERCHES — VÉRIFICATIONS', title: 'À 22 H 52 MIN 40 S, QUELQU’UN ÉTEINT LA COURSIVE NORD, DEPUIS L’ATELIER', intro: 'Voici ce que l’on peut prouver, pour chacun, à cette minute.',
      cols: ['Qui', 'Où', 'Comment le sait-on ?'],
      rows: [
        ['Hermance Ryckewaert', 'À la passerelle', 'Réunion filmée (B13)'], ['Dagny Haugen', 'À la passerelle', 'Réunion filmée (B13)'], ['Oumou Cissé', 'À l’infirmerie', 'Images sans coupure (B11)'],
        ['Katell Abalain', 'À l’infirmerie', 'Images sans coupure (B11)'], ['Mirko Lazarevic', 'Dans la grue', 'Siège et photo (B12, B06)'], ['Célian Ferracci', 'Près de la borne 3', 'Badge, à 22 h 53 (A05)'],
        ['Blaise Deswarte', '« Dans mon lit »', '**Rien.** Mais six personnes nous ont dit la même phrase : « Lui, il ne peut pas. »']
      ],
      notes: ['De la borne 3 à l’atelier, il faut cinq minutes, en courant.']
    },
    clue: { proves: 'Six personnes ont un alibi solide à 22 h 52. La septième n’a que son vertige.', excludes: 'Hermance Ryckewaert, Dagny Haugen, Oumou Cissé, Katell Abalain, Mirko Lazarevic et Célian Ferracci.', ...E3 }
  },
  {
    id: 'C13', act: 3, profile: 'interrogatoire', duo: 'A', type: 'report', title: 'Le 18 juin 2028', support: 'Ancien rapport d’accident',
    content: {
      org: 'SEPTENTRION ÉNERGIES — RAPPORT D’ACCIDENT', ref: 'Dimanche 18 juin 2028. Dernier accident avant la mise en route du compteur', title: 'CHUTE D’UN ÉLECTRICIEN, COURSIVE NORD',
      sections: [
        { h: 'Les faits', p: ['À **22 h 47**, la **plaque 17** cède sous M. DESWARTE. Une attache était rouillée. Sa sangle le retient. Il reste pendu 41 minutes, onze mètres au-dessus du pont inférieur.'] },
        { h: 'Le rondier', p: ['M. KERMAREC l’entend crier. Il ne peut pas le remonter seul. Il appelle, il s’allonge, il lui parle. Quand M. DESWARTE commence à fermer les yeux, il se lève, et il **tape du pied sur les plaques, juste au-dessus, sans s’arrêter**. « Je lui ai dit : tant que tu entends, tu ne tombes pas. »'] },
        { h: 'Note de l’infirmerie, le lendemain', p: ['M. DESWARTE ne dort plus. À l’heure exacte de sa chute, M. KERMAREC est retourné sur la coursive. Il a joué trois plaques. La dernière, c’était la 17, toute neuve. **« Pour qu’il sache qu’il y a un sol. »** M. DESWARTE s’est endormi. M. KERMAREC dit qu’il recommencera demain.'] }
      ],
      sign: 'Service de sécurité'
    },
    clue: { proves: 'Les trois notes étaient pour Blaise Deswarte. Depuis cinq ans, à l’heure de sa chute, Abel Kermarec lui jouait que le sol tenait. C’est pour cela que Blaise ne peut pas dire que la troisième a manqué.', excludes: 'Rien seul.', ...E3 }
  }
];
