// Personne n'a sonné — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Énigme « Elle sait compter » (heure de la pompe).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const BN = 'BRIGADE DE NUIT — VALDORNE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Premier rapport de la légiste', support: 'Rapport envoyé à 5 h 10',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Garrigue Philomène — examen à distance', title: 'COMPTE RENDU PROVISOIRE',
      sections: [
        { h: 'Cause', p: ['Un seul choc, derrière la tête, contre quelque chose de dur et de lourd. **La mort a été rapide.** Elle n’a pas souffert longtemps.'] },
        { h: 'Ce n’est pas le lit', p: ['Le cadre du lit est en aluminium lisse. Dans la blessure, il y a **un éclat de peinture crème, et de la fonte**. Rien n’est en fonte dans la chambre 12.'] },
        { h: 'Heure', p: ['1 h 47, me convient tout à fait. 3 h 12, pas du tout. La fenêtre ouverte a refroidi les mains, pas les idées.'] },
        { h: 'Après', p: ['Elle a été portée, puis couchée, puis bordée. **Elle n’est pas morte dans ce lit.** On trouve sur sa robe de chambre des peluches de drap propre.'] }
      ],
      sign: 'Dr H. Thiry'
    },
    clue: c2('Mort vers 1 h 47, d’un choc contre de la fonte peinte en crème, ailleurs que dans la chambre 12. On l’a ensuite recouchée.', 'La version d’une chute contre le lit, et l’heure de 3 h 12.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Le journal des sonnettes', support: 'Mémoire du tableau d’appel',
    content: {
      org: 'TABLEAU D’APPEL — 3E ÉTAGE — JOURNAL COMPLET', title: 'Nuit du 11 au 12 décembre 2031',
      intro: 'Une sonnette sans fil parle au relais **le plus proche**. Le relais transmet son numéro au tableau.',
      cols: ['Heure', 'Numéro envoyé', 'Reçu par'],
      rows: [
        ['22:14', '14', 'Relais R2'], ['22:52', '10', 'Relais R1'], ['23:18', '12', 'Relais R2'], ['00:26', '12', 'Relais R2'], ['01:08', '14', 'Relais R2'], ['02:41', '11', 'Relais R1'],
        ['**03:12**', '**12**', '**Relais R3**']
      ],
      notes: ['Relais R1 : chambres 9, 10 et 11. Relais R2 : chambres 12 et 14, lingerie. **Relais R3 : poste de soins, bureau de la cadre, salle de garde.**', 'Détecteurs de présence — chambre 9 : quelqu’un de 03:02 à 03:13. **Poste de soins : personne de 03:01 à 03:19.** Salle de garde : quelqu’un de 02:14 à 03:20. Bureau de la cadre : pas de détecteur.']
    },
    clue: c2('À 3 h 12, le numéro 12 n’est pas venu de la chambre 12 : c’est le relais R3 qui l’a reçu. Au même moment, le poste était vide, et quelqu’un était dans la chambre 9.', 'Leïla Haddadi : à 3 h 12, elle était dans la chambre 9, près du relais R1.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'Écoute n° 2 — la chambre 14', support: 'Écoute téléphonique autorisée par la juge',
    content: {
      ref: 'Écoute n° 2 — vendredi 12 décembre 2031, 4 h 38 — du poste 40 14 vers un répondeur, à Valdorne',
      lines: [
        { sp: 'Le répondeur', t: '[Une voix de femme, gaie, un peu ancienne.] Vous êtes bien chez Edmond et Zélie Maillard. Nous sommes au piano, ou au jardin. Parlez après la note. C’est un la.' },
        { sp: 'Edmond Maillard', t: 'Bonsoir, Zélie. C’est moi. … Je sais, il est tard. Il s’est passé quelque chose, à l’étage.' },
        { sp: 'Edmond Maillard', t: 'J’ai dit aux policiers que je dormais. Tu me connais, je n’ai pas dormi depuis toi. **À deux heures moins dix, un lit a roulé.** Le lit de la 12. Sa roue arrière fait un si bémol, on ne peut pas le confondre.' },
        { sp: 'Edmond Maillard', t: 'Il a roulé jusqu’à la porte d’à côté. **La lingerie. Il s’est arrêté cinq minutes.** Et puis il est reparti dans l’autre sens. Il grinçait plus bas. Un lit qui grince plus bas, Zélie, c’est un lit qui porte quelqu’un.' },
        { sp: 'Edmond Maillard', t: 'Ce n’était pas Jocelyn. Jocelyn prend les virages en douceur. **Celui-là a cogné le mur.** Et il s’est excusé. Tout bas. « Pardon, pardon. » On s’excuse, quand on cogne un malade. Même quand…' },
        { sp: 'Edmond Maillard', t: 'Je te rappelle demain. Ne change pas l’annonce.' }
      ],
      voices: { 'Edmond Maillard': { pitch: 0.78, rate: 0.88 }, 'Le répondeur': { pitch: 1.12, rate: 1.0 } }
    },
    clue: c2('À 1 h 50, le lit 12 a roulé jusqu’à la lingerie, puis il est revenu plus lourd. Celui qui le poussait n’avait pas l’habitude, et c’était un homme ou une femme qui s’excuse. Ce n’était pas Jocelyn.', 'Jocelyn Quintin, d’après l’oreille d’un accordeur.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le journal du monte-lits', support: 'Mémoire de l’ascenseur',
    content: {
      org: 'MONTE-LITS — JOURNAL', title: 'Nuit du 11 au 12 décembre 2031',
      intro: 'Le monte-lits note chaque voyage et le poids qu’il transporte. Un lit vide pèse 140 kg.',
      cols: ['Heure', 'Trajet', 'Poids'],
      rows: [
        ['23:40', 'Rez-de-chaussée → 3e', '78 kg'],
        ['01:31', '**3e → terrasse**', '261 kg'],
        ['02:04', '**Terrasse → 3e**', '261 kg'],
        ['03:24', 'Rez-de-chaussée → 3e', '71 kg'],
        ['03:40', 'Rez-de-chaussée → 3e', '312 kg (la brigade)']
      ],
      notes: ['Entre 01:33 et 02:02, la cabine attend en haut, porte ouverte.', 'La radio est au premier étage. **Aucun arrêt au premier cette nuit.**', 'L’escalier de service, lui, ne note rien.']
    },
    clue: c2('Le lit 10 est monté sur la terrasse, pas à la radio. Personne n’a pris le monte-lits entre 1 h 31 et 2 h 04 : celui qui est monté du sous-sol a pris l’escalier de service.', 'Jocelyn Quintin : à 1 h 47, il est sur la terrasse.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Bérénice Cassagne', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-03 — 12/12/2031, 4 h 45', title: 'AUDITION',
      meta: [['Entendue', 'Bérénice CASSAGNE, 54 ans, cadre de nuit'], ['Où', 'Dans son bureau. Les stylos sont rangés par couleur.']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Ici. Au téléphone avec la cellule des lits, puis à mes plannings.'],
        ['Mme Garrigue est venue vous voir, à minuit et demi.', 'Elle avait un carnet. Elle disait que des sonnettes ne marchaient pas. Je lui ai répondu qu’elles étaient neuves. **Je les ai testées moi-même. Les soixante.**'],
        ['Et ensuite ?', 'J’ai appelé la technique, à minuit quarante et une, pour qu’on vérifie. C’est la procédure.'],
        ['Et à 3 h 12 ?', 'J’étais assise. J’ai vu la lampe. … Enfin, je l’ai entendue. **De mon bureau, on ne voit pas le tableau.**'],
        ['Vous tremblez, madame.', 'J’ai froid. C’est le ménage. Ils laissent toujours tout ouvert.']
      ],
      sign: 'B. Cassagne'
    },
    clue: c2('Bérénice Cassagne savait pour le carnet depuis 0 h 30, et elle a prévenu Thibaud Lannoy à 0 h 41. Elle était seule dans son bureau à 3 h 12. Elle se contredit sur la lampe.', 'Rien seul.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Edmond Maillard', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-04 — 12/12/2031, 4 h 25', title: 'AUDITION',
      meta: [['Entendu', 'Edmond MAILLARD, 81 ans, chambre 14'], ['Où', 'Dans son lit, un thermomètre à la main']],
      qa: [
        ['Avez-vous entendu quelque chose ?', 'Rien. **J’ai dormi comme une pierre.** Je suis très malade, vous savez. 38,9.'],
        ['Votre thermomètre est brûlant.', 'Vous voyez !'],
        ['Mme Garrigue vous dérangeait ?', 'Avec sa perfusion à roulettes ? Un vrai tramway. … Elle s’arrêtait devant ma porte, à trois heures. Elle écoutait si je respirais. J’ai pris l’habitude de respirer un peu plus fort, à trois heures.'],
        ['Et cette nuit, à trois heures ?', 'Elle n’est pas passée. [Il regarde sa lampe.] Mais je dormais.']
      ],
      sign: 'E. Maillard'
    },
    clue: c2('Edmond dit qu’il dormait, puis il dit que Philomène Garrigue n’est pas passée à 3 h. Il ment sur son sommeil et sur sa fièvre.', 'Rien seul.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Sidonie Ravenel', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-05 — 12/12/2031, 5 h', title: 'AUDITION',
      meta: [['Entendue', 'Sidonie RAVENEL, 62 ans, lingère'], ['Où', 'Buanderie. Un gros chat gris dormait sur les taies d’oreiller.']],
      qa: [
        ['Que faisiez-vous vers 1 h 45 ?', '**J’appelais un fournisseur de lessive.** Ne me demandez pas son nom, il est timide.'],
        ['Avez-vous entendu le compresseur de l’atelier ?', 'Tout le début de la nuit, oui. Il couvre ma radio. Et puis **il s’est arrêté. J’ai pensé : enfin.** Il a repris plus tard. Je ne sais plus quand. J’étais… au téléphone.'],
        ['Vous avez une clé de la lingerie ?', 'Elle ne quitte pas mon cou. Je monte à minuit, je pose les draps, je redescends. Au fait, on a déplacé mes piles. Et il y avait un carton, au fond, depuis cet été. **Il n’y est plus.**'],
        ['Un carton de quoi ?', 'De la technique. « Pas touche », c’était écrit dessus. Alors je n’ai pas touché. Je le regrette.']
      ],
      sign: 'S. Ravenel'
    },
    clue: c2('Le compresseur s’est arrêté un moment. Un carton de la technique a disparu de la lingerie cette nuit.', 'Rien seul : son appel reste à vérifier.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'Le registre des travaux', support: 'Vieux registre du service technique',
    content: {
      title: 'REGISTRE DES TRAVAUX — 3E ÉTAGE', edition: 'Ouvert en 1962',
      intro: 'Un grand cahier noir. Les premières pages sont à la plume.',
      cols: ['Date', 'Travaux'],
      rows: [
        ['Mars 1962', 'Ouverture de l’étage. Six chambres : 9, 10, 11, 12, **13** et 14. Un tableau d’appel en bois, avec un fil par chambre.'],
        ['Avril 1962', 'Radiateurs en fonte dans toutes les chambres. Peinture crème.'],
        ['Février 1979', '**Chambre 13 fermée**, à la suite d’un décès. On enlève le numéro. On enlève le lit. La pièce sert désormais de lingerie.'],
        ['Juin 1994', 'Radiateurs changés dans les chambres. On garde l’ancien dans la lingerie : « Il est trop lourd. »'],
        ['Mai 2008', 'Sonnettes sans fil. Le vieux tableau de bois est rangé dans la lingerie, face au mur.'],
        ['Juin 2031', 'Soixante sonnettes neuves. Société Carillon Services. T. L.']
      ],
      table2: { title: 'Fonte, 3e étage', cols: ['Pièce', 'Radiateur'], rows: [['Chambres 9 à 14', 'Acier (1994)'], ['Lingerie', '**Fonte crème (1962)**']] },
      footer: 'En marge de l’année 1979, au crayon, une écriture jeune et appliquée : « Je suis désolée. P. G. »'
    },
    clue: c2('La lingerie est l’ancienne chambre 13, fermée en 1979. C’est la seule pièce de l’étage qui a encore un radiateur en fonte crème.', 'Les autres pièces de l’étage.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'La lingerie', support: 'Photos prises à 5 h 20',
    content: {
      ref: 'Porte sans numéro — photos de la brigade',
      plates: [
        { ill: 'pn_lingerie', params: { v: 1 }, caption: 'Un vieux **radiateur en fonte, peint en crème**. Sur le coin, un éclat de peinture manque. Il est tout frais. Quelqu’un a essuyé autour, mais pas dessous.' },
        { ill: 'pn_lingerie', params: { v: 2 }, caption: 'Au sol, derrière une pile de draps : **un bout de tuyau de perfusion**. À côté, un rectangle sans poussière : un carton était posé là.' },
        { ill: 'pn_lingerie', params: { v: 3 }, caption: 'Au mur, un clou vide. Le vieux tableau de 1962 a été retourné et posé contre les étagères. Un petit banc est placé devant, **comme si quelqu’un s’était assis pour le regarder.**' }
      ]
    },
    clue: c2('Le choc a eu lieu contre le radiateur de la lingerie. Le tuyau s’est arraché là. Un carton a été emporté. Avant de mourir, Philomène Garrigue regardait le vieux tableau.', 'La chambre 12 comme lieu de la mort.')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Une sonnette dans le linge', support: 'Photos envoyées par Sidonie Ravenel, 4 h 55',
    content: {
      ref: '« Ça sonnait dans mes draps. Je l’ai retournée avec une pince à linge, et je l’ai laissée où elle était. S. R. »',
      plates: [
        { ill: 'pn_poire', params: { v: 1 }, caption: 'Une vieille sonnette sans fil, tombée par la trappe à linge. C’est l’ancien modèle, celui d’avant juin. Dessus, une étiquette de chambre : **9**.' },
        { ill: 'pn_poire', params: { v: 2 }, caption: 'Dessous, une petite molette. C’est elle qui dit au tableau quel numéro afficher. Elle est réglée sur **12**. Le capot est refermé avec du ruban gris, **coupé avec les dents**.' }
      ]
    },
    clue: c2('L’ancienne sonnette de la chambre 9 a été réglée pour afficher « 12 ». Elle est tombée par la trappe, qui est devant le bureau de la cadre. Quelqu’un a laissé la marque de ses dents sur le ruban.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition du docteur Peyrac', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-06 — 12/12/2031, 4 h 30', title: 'AUDITION',
      meta: [['Entendue', 'Dr Anouk PEYRAC, 29 ans, interne de garde'], ['Où', 'Salle de garde. Une main dans la poche.']],
      qa: [
        ['Où étiez-vous entre 1 h et 3 h ?', '**Je dormais. Ici, sur le canapé.** Toute la nuit. Enfin, toute la partie de la nuit où j’ai dormi.'],
        ['Et à 3 h 12 ?', 'M. Lannoy réparait la machine à café. **Il est arrivé à 3 h 06, et il n’est pas sorti avant 3 h 19.** On parlait. Il me racontait la Corse. La lampe du couloir s’est allumée, et il a dit : « Tiens. Elles marchent, vous voyez. »'],
        ['C’est lui qui a dit cela ?', 'Oui. J’ai trouvé ça un peu bizarre. Personne ne parlait des sonnettes.'],
        ['Qu’avez-vous dans la poche ?', 'Rien. [Un petit bruit de trompette.] Un stéthoscope.']
      ],
      sign: 'Dr A. Peyrac'
    },
    clue: c2('De 3 h 06 à 3 h 19, le docteur Peyrac et Thibaud Lannoy sont ensemble dans la salle de garde : aucun des deux n’a sonné. Et Thibaud Lannoy semblait attendre cette sonnette.', 'Le docteur Peyrac et Thibaud Lannoy, pour la sonnette de 3 h 12.')
  },
  {
    id: 'B12', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Le standard et l’armoire à pharmacie', support: 'Deux journaux de machines',
    content: {
      org: 'STANDARD TÉLÉPHONIQUE — ARMOIRE À PHARMACIE', title: 'Nuit du 11 au 12 décembre 2031',
      intro: 'Le standard note qui appelle qui, et combien de temps. Avant 3 h 45, il n’enregistre pas les voix.',
      cols: ['Heure', 'De → vers', 'Durée'],
      rows: [
        ['00:41 – 00:45', '40 02 (bureau) → 40 06 (atelier)', '4 min'],
        ['01:33 – 02:12', '40 01 (poste) ↔ pharmacie de Brécy, **en vidéo** : Leïla Haddadi compte l’armoire', '39 min'],
        ['01:35 – 01:58', '40 02 (bureau) ↔ cellule des lits : Bérénice Cassagne', '23 min'],
        ['01:43 – 01:52', '40 05 (buanderie) → **Radio Nocturne**, standard du jeu', '9 min'],
        ['02:10 – 02:14', '**40 06 (atelier) → 40 02 (bureau)**', '4 min'],
        ['03:19 – 03:20', '40 01 (poste) → 40 03 (salle de garde)', '1 min']
      ],
      notes: ['Comptage de l’armoire : la pharmacienne de Brécy confirme qu’elle a vu l’infirmière à l’écran, **sans interruption**. « Elle compte à voix haute. Elle chante un peu, pour les comprimés. »', 'Aucun appel vers un fournisseur de lessive.']
    },
    clue: c2('À 1 h 47, Leïla Haddadi est en vidéo, Bérénice Cassagne est au téléphone, et la buanderie appelle une radio. À 2 h 10, l’atelier appelle le bureau de la cadre.', 'Leïla Haddadi et Bérénice Cassagne, pour le crime. Sidonie Ravenel, à confirmer.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Bon de prêt n° 212', support: 'Reçu trouvé sous le canapé de la salle de garde',
    content: {
      shop: 'PAVILLON DES ENFANTS', addr: ['Malle aux trésors — prêt de matériel', 'Rendre propre, s’il vous plaît'],
      dt: 'Vendredi 12/12/2031 — 01:25',
      lines: [['1 nez rouge, taille adulte', 'prêté'], ['3 balles de jongle', 'prêtées'], ['1 trompette (petite)', 'prêtée']],
      totalLabel: 'TOTAL', total: '5 objets', pay: ['Emprunté par : Dr A. Peyrac', 'Rendu à : 02:12', 'Manque : le nez, la trompette'],
      footer: ['« La 6 a ri. Elle n’avait pas ri depuis lundi. »', 'Signé : l’infirmière des enfants'], note: 'On garde le bon, pour se souvenir.'
    },
    clue: c2('De 1 h 25 à 2 h 12, le docteur Peyrac est au pavillon des enfants, à six minutes de l’étage. Elle ne dormait pas : elle faisait le clown.', 'Le docteur Peyrac.')
  },
  {
    id: 'B14', act: 2, profile: 'terrain', duo: 'B', type: 'pv', title: 'Audition de Jocelyn Quintin', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-07 — 12/12/2031, 4 h 40', title: 'AUDITION',
      meta: [['Entendu', 'Jocelyn QUINTIN, 27 ans, brancardier'], ['Où', 'Dans le monte-lits. Il a mis la main contre la porte, pour qu’elle ne nous dérange pas.']],
      qa: [
        ['Où étiez-vous vers 1 h 45 ?', '**À la radio. Avec le lit 10.** Une radio de… du genou.'],
        ['Qui peut déplacer un lit, la nuit ?', 'Moi. C’est mon métier. … Je sais ce que vous pensez. Mais ce lit-là, ce n’est pas moi. Venez voir : **il y a une trace de roue sur le mur, devant la lingerie.** Je n’ai jamais touché un mur. Jamais.'],
        ['Que faut-il pour déplacer un lit ?', 'Enlever le frein, et ne pas avoir peur. Le reste, c’est lui qui le fait.'],
        ['Et ce plaid à étoiles, dans votre ascenseur ?', 'Il est à ma grand-mère. [Il le plie en quatre.] Elle va très bien.']
      ],
      sign: 'J. Quintin'
    },
    clue: c2('Celui qui a déplacé le lit 12 a cogné le mur : ce n’est pas un brancardier. Jocelyn ment sur la radio.', 'Rien seul : voir le journal du monte-lits.')
  }
];
