// Grandeur nature — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Énigme « L’heure de la petite église » résolue.') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });

export default [
  {
    id: 'B01', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 2 — le géomètre', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 2 — samedi 22 janvier 2033, 14 h 05 — du 06 39 98 03 42 (L. Oudinot) vers le 06 39 98 09 18 (G. Tournier)',
      lines: [
        { sp: 'Lambert Oudinot', t: 'Geneviève. Si l’on ouvre les actes de la rue Basse, je suis fini.' },
        { sp: 'Geneviève Tournier', t: 'Qu’est-ce que tu as fait ?' },
        { sp: 'Lambert Oudinot', t: 'J’ai signé.' },
        { sp: 'Geneviève Tournier', t: 'C’est ton métier, de signer.' },
        { sp: 'Lambert Oudinot', t: '**J’ai signé sans lire. Je ne peux plus lire, Geneviève. Depuis l’automne, les chiffres me glissent des yeux.**' },
        { sp: 'Geneviève Tournier', t: '… Et tu ne m’as rien dit.' },
        { sp: 'Lambert Oudinot', t: 'Je lis encore très bien les grandes lettres.' },
        { sp: 'Geneviève Tournier', t: 'Reste chez toi, j’arrive. Et ne traverse pas la place tout seul.' },
        { sp: 'Lambert Oudinot', t: 'Soixante-douze pas. Je la connais par cœur.' }
      ],
      voices: { 'Lambert Oudinot': { pitch: 0.9, rate: 0.95 }, 'Geneviève Tournier': { pitch: 1.1, rate: 1.02 } }
    },
    clue: c2('Lambert Oudinot perd la vue. Il a signé les actes de la rue Basse sans pouvoir lire les chiffres. Quelqu’un d’autre les a écrits.', 'Lambert Oudinot comme faussaire.')
  },
  {
    id: 'B02', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport du médecin légiste',
    content: {
      org: 'MÉDECINE LÉGALE — DR H. MALZAC', ref: 'AUBERTIN Blanche, 79 ans — samedi 22 janvier 2033', title: 'RAPPORT D’AUTOPSIE',
      sections: [
        { h: 'Le bras gauche', p: ['Cinq marques. Un pouce devant, quatre doigts derrière. **Quelqu’un, debout au pied de l’escabeau, l’a saisie par le bras et a tiré.** La main est large. Les marques datent de l’instant de la chute, pas de la veille.'] },
        { h: 'La main droite', p: ['Un trait rouge dans la paume : la marque d’un fil fin. Un brin de cuivre dans la manche. **En tombant, elle s’est accrochée au fil de la petite église.** Il n’était pas fait pour cela.'] },
        { h: 'La tête', p: ['Un seul choc, contre le billot de la presse. Le sang a eu le temps de faire une grosse bosse. **Elle a vécu une vingtaine de minutes après la chute.**'] },
        { h: 'Ce que je n’écris jamais dans un rapport', p: ['Avec un appel tout de suite, elle serait à l’hôpital, en train de se plaindre de la soupe.'] }
      ],
      sign: 'H. Malzac'
    },
    clue: c2('On a saisi Blanche Aubertin par le bras gauche, d’en bas. Elle a vécu une vingtaine de minutes. Personne n’a appelé.', 'L’accident : elle n’est pas tombée toute seule.')
  },
  {
    id: 'B03', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La petite femme cassée', support: 'Scellé photographié',
    content: {
      ref: 'Trouvée sous la table, côté cour, en deux morceaux',
      plates: [
        { img: 'figurine-1', alt: 'Une minuscule figurine de femme en blouse bleue, la tête séparée du corps.', caption: '**3,2 centimètres.** Au cinquantième, cela fait une dame d’un mètre soixante. Un chignon blanc, une blouse bleue, un tablier. C’est Blanche Aubertin.' },
        { img: 'figurine-2', alt: 'Le dessous du socle de la figurine, avec une étiquette.', caption: 'Sous le socle, une étiquette neuve : « **N° 0** ». La peinture est à peine sèche. Sur la colle, une peluche de laine jaune : la petite femme a voyagé dans une poche.' }
      ]
    },
    clue: c2('Une figurine de Blanche Aubertin, toute neuve, avec le numéro 0, est tombée d’une poche.', 'Rien seul.')
  },
  {
    id: 'B04', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Les actes de la rue Basse', support: 'Copie des actes de vente',
    content: {
      org: 'COMMUNE DE MERLEVENT — SECRÉTARIAT', title: 'RACHAT DES MAISONS, RUE BASSE, CÔTÉ IMPAIR',
      intro: 'Prix fixé par le Fonds : **1 900 € le mètre carré**. Le Fonds paie la commune, et la commune paie les habitants.',
      cols: ['N°', 'Propriétaire', 'Surface de l’acte', 'Payé au propriétaire'],
      rows: [
        ['1', 'Mme Cuenot', '70 m²', '133 000 €'],
        ['3', 'M. Thiévent', '86 m²', '163 400 €'],
        ['5', 'Mme Lachiche', '65 m²', '123 500 €'],
        ['7', 'M. Perrodin', '**78 m²**', '148 200 €'],
        ['9', 'Famille Grosjean', '97 m²', '184 300 €'],
        ['11', 'Mlle Vuillemin', '59 m²', '112 100 €']
      ],
      notes: ['Mesures : L. Oudinot, géomètre-expert (signature au bas de chaque page).', 'Actes tapés au secrétariat.', 'Au crayon, en marge du 7 : « **Et l’escalier d’Ernest, on l’a mesuré avec quoi ? B. A.** »']
    },
    clue: c2('D’après son acte, la maison d’Ernest Perrodin faisait 78 m². Blanche Aubertin n’y croyait pas.', 'Rien seul : il manque les vraies surfaces.')
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'invoice', title: 'La facture de la sacristie', support: 'Relevé d’appels',
    content: {
      company: 'Téléphonie du Haut-Jura', addr: ['Ligne fixe 03 53 01 50 01', 'Poste mural, dans la sacristie. Il n’y a pas d’autre poste.'], title: 'APPELS DE JANVIER',
      client: 'Paroisse de Merlevent, à l’attention de M. Josse',
      lines: [['Vendredi 7 janvier, 22 h 33 — 19 min — 03 53 01 66 34', '2,85'], ['Vendredi 14 janvier, 22 h 33 — 19 min — 03 53 01 66 34', '2,85'], ['**Vendredi 21 janvier, 22 h 33 — 19 min** — 03 53 01 66 34', '2,85']], total: '8,55',
      notes: ['Numéro appelé : « Mme Yvette, leçons de danse par téléphone. Débutants bienvenus. »', 'Au dos, à la main : « Un, deux, trois. Un, deux, trois. Ne pas compter à voix haute dimanche. »']
    },
    clue: c2('Vendredi, de 22 h 33 à 22 h 52, Fulbert Josse était au téléphone fixe de la sacristie. Il apprend à danser.', 'Fulbert Josse.')
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Le 7, sur la maquette', support: 'Scellé photographié',
    content: {
      ref: 'Maison n° 7, rue Basse — démontée de la maquette par le technicien. À prendre en main (preuves en 3D).',
      plates: [
        { img: 'maison7-1', alt: 'Une petite maison aux volets bleus, avec une fenêtre éclairée.', caption: 'La maison d’Ernest Perrodin, au cinquantième. Ses volets, sa cheminée, la lampe de la cuisine. Tout y est.' },
        { img: 'maison7-2', alt: 'La même maison, le haut soulevé d’un seul bloc : on voit une pièce minuscule et un escalier.', caption: 'Le haut se soulève, d’un seul bloc. Dessous, l’escalier d’Ernest, marche par marche. **Et sous l’escalier, sur le plancher, quelque chose est gravé à la pointe.** C’est trop petit pour la photo.' }
      ]
    },
    clue: c2('Blanche Aubertin a gravé quelque chose à l’intérieur de la petite maison du 7.', 'Rien seul : il faut l’ouvrir et s’approcher.')
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'A', type: 'courrier', title: 'L’arrêté du 1er janvier', support: 'Affiche de la mairie',
    content: {
      from: ['Commune de Merlevent', '1, place de l’Église', 'Tél. 03 53 01 50 10'], to: ['À tous les habitants'], place: 'Merlevent', date: 'le 1er janvier 2033', subject: 'Objet : extinction des lampadaires',
      body: [
        'La neige nous coûte cher, et la nuit aussi. **À partir de ce soir, tous les lampadaires s’éteignent à 22 h 30.** Ils se rallument à 6 h.',
        'L’église n’est pas concernée. Elle reste allumée jusqu’à minuit, parce que M. Josse l’a demandé très poliment.',
        'Pensez à une lampe de poche. Regardez les étoiles : elles, au moins, sont gratuites.'
      ],
      sign: 'G. Tournier, maire (rédigé par A. Chastain)'
    },
    clue: c2('Depuis le 1er janvier, tous les lampadaires du vrai bourg s’éteignent à 22 h 30.', 'Des lampadaires allumés à 22 h 52.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Mesurer avec une photo', support: 'Note du laboratoire',
    content: {
      org: 'LABORATOIRE — P. DARGENT', ref: 'Comment savoir où était le photographe', title: 'UNE PHOTO, C’EST UNE RÈGLE',
      sections: [
        { h: 'La règle', p: ['Plus on est loin, plus c’est petit. Avec un appareil, cela se calcule : **distance = focale × hauteur du clocher ÷ hauteur du clocher sur l’image.** La focale est écrite dans le fichier (B13).'] },
        { h: 'Un essai, avec une photo d’un autre soir', p: ['Focale : 400 mm. Le vrai clocher mesure 24 m. Sur l’image, il fait 6,9 mm. 400 × 24 ÷ 6,9 : environ **1 400 mètres**. C’est exactement la distance du belvédère. La règle marche.'] },
        { h: 'Le même calcul, avec vendredi soir', p: ['50 × 24 ÷ 16 : **75 mètres**. J’ai regardé le plan. À 75 mètres du clocher, à cette hauteur, il n’y a que de l’air.', 'Je recommencerais bien le calcul. Mais avec un autre clocher.'] }
      ],
      sign: 'Perrine Dargent'
    },
    clue: c2('Avec le vrai clocher, la photo de vendredi aurait été prise à 75 m, en plein ciel. Avec celui de la maquette (48 cm), le calcul donne une distance très courte.', 'Le vrai belvédère, à 1 400 m.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'cctv', title: 'La caméra de la pharmacie', support: 'Journal de caméra',
    content: {
      cam: 'PHARMACIE — RUE DU PUITS', period: 'Vendredi 21 janvier 2033, de 22 h à minuit',
      note: 'La caméra voit la rue, et la vitrine de l’atelier, en face. **Elle ne voit pas la venelle.**',
      rows: [
        ['22:08:10', 'Un homme en casquette s’arrête devant la vitrine de l’atelier. Il ne bouge plus.', '—'],
        ['22:12:41', 'Un homme en chapeau passe. Ses lèvres remuent : il compte.', 'vers l’école'],
        ['22:20:05', 'L’homme en casquette touche sa visière, comme pour dire bonsoir, et s’en va.', 'vers la rue Basse'],
        ['22:30:00', 'Les lampadaires s’éteignent. La vitrine reste allumée.', '—'],
        ['22:38:22', 'L’homme en chapeau repasse. Mêmes pas, même vitesse.', 'vers la place'],
        ['22:41:07', 'Dans la vitrine, une petite lumière disparaît.', '—'],
        ['22:44:50', 'L’homme en chapeau repasse. Il longe le mur avec la main.', 'vers l’école'],
        ['22:52:16', '**Au fond de l’atelier, un point brillant. Une seconde.**', '—'],
        ['23:52:30', 'Deux gendarmes. L’un d’eux glisse.', 'vers la place']
      ]
    },
    clue: c2('Ernest Perrodin était devant la vitrine de 22 h 08 à 22 h 20, et Lambert Oudinot marchait dans la rue. À 22 h 52, quelque chose a brillé dans l’atelier.', 'Lambert Oudinot à 22 h 41 : il passe à 22 h 38 et à 22 h 44, de l’autre côté de la rue.')
  },
  {
    id: 'B10', act: 2, profile: 'interrogatoire', duo: 'A', type: 'form', title: 'La feuille de soins des Essarts', support: 'Formulaire rempli à la main',
    content: {
      org: 'SOINS À DOMICILE — N. BELHADJ, INFIRMIÈRE', ref: 'Vendredi 21 janvier 2033', hand: true,
      fields: [
        ['Patient', 'M. Joseph Bouvet, 91 ans, ferme des Essarts'],
        ['Arrivée', '**21 h 05**'],
        ['Départ', '**23 h 25**. La fièvre est tombée. Lui aussi, mais dans un fauteuil.'],
        ['Soins', 'Compresses, bouillon, et trois fois l’histoire de sa vache.'],
        ['Témoin', 'Mme Bouvet, qui n’a pas dormi non plus'],
        ['À ne pas oublier', 'Rapporter une tarte à Blanche. **Je l’ai appelée à 20 h 45 : « Ma fille est seule. Vous voulez bien garder un œil sur sa fenêtre ? »** Elle a répondu : « Deux. J’en ai deux. »']
      ],
      sign: 'N. Belhadj'
    },
    clue: c2('Naïma Belhadj était à la ferme des Essarts de 21 h 05 à 23 h 25. Mina était seule, et Blanche Aubertin veillait sur elle depuis l’atelier.', 'Naïma Belhadj.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'A', type: 'table', title: 'Une nuit à l’école', support: 'Journal de l’alarme',
    content: {
      org: 'ÉCOLE DE MERLEVENT', title: 'JOURNAL DE L’ALARME ET DU TÉLÉPHONE — 21 JANVIER 2033',
      cols: ['Heure', 'Événement', 'Code'],
      rows: [
        ['21:10', 'Alarme coupée. Salle de peinture ouverte.', 'Z. M.'],
        ['23:06', 'Alarme remise. Tout le monde est sorti.', 'Z. M.'],
        ['23:41', '**Alarme coupée. Téléphone du bureau : un appel, 31 secondes, vers le 17.**', 'Z. M.'],
        ['23:58', 'Alarme remise.', 'Z. M.']
      ],
      notes: ['Le téléphone est posé à côté de l’aquarium. Le poisson s’appelle Président. Il va bien.', 'Dans la salle de peinture : un pinceau encore mouillé, un pot de bleu, de la colle. Et un buvard où l’on a écrit douze fois la même phrase, pour s’exercer : « **Il ne manquait que vous.** »']
    },
    clue: c2('Zélie Mercadier (Z. M.) a passé la soirée à l’école, à peindre. C’est elle qui a appelé le 17. « Il ne manquait que vous » : elle préparait un cadeau.', 'Zélie Mercadier dans l’atelier avant 23 h 06.')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'ticket', title: 'La barrière du Belvédère', support: 'Ticket de la borne',
    content: {
      shop: 'SERVICE DES ROUTES', addr: ['Barrière du Belvédère', 'Borne automatique n° 4'], dt: 'Vendredi 21 janvier 2033',
      lines: [['Fermée à', '21:50'], ['Motif', 'neige annoncée'], ['Rouverte le', '22/01, 07:10'], ['Voitures passées', '0'], ['Voitures garées', '0']],
      pay: ['Au-delà de la barrière :', 'belvédère, 20 min à pied'], footer: ['Prudence.', 'La montagne ne vous attend pas.'],
      note: 'Aimé Chastain : « La barrière était baissée. J’ai laissé ma voiture plus bas, au bord de la route, et j’ai fini à pied. »'
    },
    clue: c2('À partir de 21 h 50, aucune voiture ne passe la barrière du Belvédère, et aucune n’est garée devant.', 'Rien seul : Aimé Chastain dit avoir fini à pied.')
  },
  {
    id: 'B13', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Ce que l’appareil a écrit', support: 'Données cachées dans l’image',
    content: {
      org: 'LABORATOIRE — P. DARGENT', title: 'DONNÉES DE « LA PHOTO DU SOIR »', intro: 'Un appareil photo écrit toujours quelques lignes dans l’image, sans le dire. Nous avons comparé celle de vendredi avec les 312 autres.',
      cols: ['Donnée', 'Vendredi 21 janvier', 'Les 312 autres soirs'],
      rows: [
        ['Heure', '22:52', 'entre 22:10 et 22:25'],
        ['Focale', '**50 mm**', '400 mm'],
        ['Clocher, sur l’image', '**16 mm de haut**', '6,9 mm de haut'],
        ['Distance', '**effacée à la main**', '1 400 m'],
        ['Mise en ligne', '20 minutes plus tard, à 23:12', 'tout de suite'],
        ['Lampadaires', 'allumés', 'allumés']
      ],
      notes: ['Un 400 mm, c’est une longue-vue. Un 50 mm, c’est pour photographier ce que l’on a sous le nez.']
    },
    clue: c2('Vendredi, l’objectif n’était pas le même : 50 mm au lieu de 400. Le clocher fait 16 mm sur l’image. La distance a été effacée.', 'Une photo du soir ordinaire.')
  },
  {
    id: 'B14', act: 2, profile: 'interrogatoire', duo: 'A', type: 'invoice', title: 'La sangle et l’escabeau', support: 'Facture et contrôle',
    content: {
      company: 'Quincaillerie Billod', addr: ['Place de l’Église, Merlevent'], title: 'FACTURE', client: 'Atelier Aubertin, par Mlle Mercadier',
      lines: [['1 sangle d’escabeau, avec ses rivets', '6,40'], ['1 tube de colle forte', '3,20']], total: '9,60',
      notes: ['Jeudi 20 janvier 2033, 16 h 05. Au dos : « Posée par moi-même. Testée deux fois. Z. M. »'],
      check: { title: 'L’escabeau de bois, contrôlé au laboratoire', cols: ['Point contrôlé', 'Constat'], rows: [
        ['Où était-il ?', 'Rangé dans la remise, plié, essuyé. De la poudre de marbre est restée sous les marches.'],
        ['La sangle neuve', '**Intacte. Elle n’a pas lâché.** Les rivets sont parfaits.'],
        ['Les pieds', 'Rayés, tout frais. Les rayures font 22 cm, comme les marques du plancher.'],
        ['Conclusion', '**Un escabeau ne glisse pas de 22 cm tout seul. On a tiré sur la personne qui était dessus.**']
      ] }
    },
    clue: c2('L’escabeau de bois a bien servi ce soir-là, puis on l’a rangé. La sangle posée par Zélie Mercadier a tenu : la chute n’est pas de sa faute.', 'La sangle, et donc l’accident.')
  }
];
