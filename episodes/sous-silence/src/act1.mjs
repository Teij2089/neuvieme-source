// Sous silence — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const ORG = 'SOUS-MARIN LA MÉLUSINE — JOURNAL DU BORD';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV de la commandante',
    content: {
      org: ORG, ref: 'PV n° 1 — Découverte d’un corps', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Vendredi 11 février 2028, 1 h 20'], ['Rédactrice', 'Viviane Astier, commandante'], ['Lieu', 'Poste torpilles, pont milieu avant']],
      paras: [
        'À **23 h 12**, douze minutes après la fin du grand silence, le matelot Elouan RIVOAL donne l’alerte : le premier maître Yvon KERLEAU gît au pied de l’échelle du poste torpilles. Il est mort.',
        'À 22 h 47, j’avais ordonné une plongée rapide. Le bateau s’est incliné de quinze degrés, nez en bas. Le panneau de l’échelle, qui aurait dû être fermé, était **ouvert**. Chacun a pensé à une chute.',
        'Le trousseau de clés de M. KERLEAU manque. À **1 h 05**, le commandant en second, Gauthier VAUQUELIN, le trouve dans le **vestiaire d’Elouan RIVOAL**. Il m’apprend au même moment que ce matelot est le frère de Corentin MADEC, mort à bord en mars 2024. M. KERLEAU avait signé le rapport.',
        'À 1 h 10, je filme le poste torpilles en panorama, sans rien déplacer. À 1 h 30, le corps est porté en chambre froide. Elouan RIVOAL est enfermé. Il est soupçonné d’avoir poussé M. KERLEAU pendant la plongée.'
      ],
      sign: 'V. Astier'
    },
    clue: c1('Corps trouvé à 23 h 12 au pied de l’échelle ; plongée rapide à 22 h 47 ; clés retrouvées à 1 h 05 par Vauquelin dans le vestiaire de Rivoal ; Rivoal est le frère de Corentin Madec.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin du bord', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'La Mélusine, infirmerie', hand: true,
      fields: [
        ['Nom et prénom', 'KERLEAU Yvon, né le 04/05/1971'],
        ['Date et heure de l’examen', '10/02/2028 — 23 h 20, au poste torpilles'],
        ['Constatations', 'Plaie à l’arrière de la tête. Pas d’autre fracture.'],
        ['Cause probable', 'Chute dans l’échelle.'],
        ['Heure estimée du décès', '**22 h 47**, au moment de la plongée rapide.'],
        ['Antécédents', 'Genou droit raide, opéré en 2021. **Prend les échelles une marche à la fois. Marche lentement.**'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Émile Fontanel (institut médico-légal), en appel vidéo dès que l’antenne sera dehors']
      ],
      sign: 'Dr S. Benhamou', stamp: 'Infirmerie — La Mélusine'
    },
    clue: c1('Le Dr Benhamou cale l’heure sur la plongée rapide, sans autre mesure. Kerleau avait un genou raide et marchait lentement.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique du poste torpilles', support: 'Photos prises par la commandante',
    content: {
      ref: 'Planche n° 1 — Poste torpilles — 11/02/2028, 1 h 10 à 1 h 20',
      plates: [
        { ill: 'ss_torpilles', params: { v: 1 }, caption: 'Photo 1 — L’échelle et le corps. L’avant du bateau est à droite. Le panneau du haut est ouvert.' },
        { ill: 'ss_torpilles', params: { v: 2 }, caption: 'Photo 2 — Une boîte de vis s’est renversée de l’établi, à l’arrière. Les vis ont glissé vers l’avant. Elles sont **en tas contre le dos du corps**. Devant lui, le sol est vide. **Sous lui, pas une seule vis.**' },
        { ill: 'ss_torpilles', params: { v: 3 }, caption: 'Photo 3 — Le vestiaire d’Elouan Rivoal. Le trousseau de clés pend à la patère, bien en vue.' }
      ]
    },
    clue: c1('Les vis ont été arrêtées par le corps, et aucune n’est dessous : il était déjà couché quand la boîte s’est renversée. Le trousseau est posé en évidence.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du bateau et durées de trajet', support: 'Plan de sécurité affiché au central',
    content: {
      ref: 'La Mélusine — plan de sécurité',
      ill: 'ss_plan',
      notes: [
        '**Pont supérieur**, de l’avant vers l’arrière : poste d’équipage, carré et chambres des officiers, central opérations, local du sas. Une **coursive tribord** longe le central.',
        '**Pont milieu** : poste torpilles, cafétéria et cuisine, infirmerie, PC électrique, caisson.',
        '**Pont inférieur** : buanderie, local à déchets, et la **soute à batteries**, un tunnel de service.',
        'Le local du sas est relié au PC électrique, juste au-dessous, par une **échelle**.'
      ],
      table: {
        cols: ['Trajet, en grand silence (chaussettes, pas comptés)', 'Durée'],
        rows: [
          ['Chambre du second → local du sas, par la coursive tribord', '4 min'],
          ['Central → local du sas', '3 min'],
          ['PC électrique → local du sas, par l’échelle', '1 min'],
          ['Cafétéria → local du sas', '5 min'],
          ['Poste d’équipage avant → local du sas', '7 min'],
          ['PC électrique → poste torpilles, par la soute, **chariot chargé**', '15 min'],
          ['Poste torpilles → PC électrique, par la soute, chariot vide', '7 min']
        ]
      }
    },
    clue: c1('Durées de trajet en silence ; une échelle relie le local du sas au PC électrique ; la soute à batteries traverse le bateau sans passer devant personne.', 'Avec d’autres pièces : Elouan Rivoal, Marius Le Floch.')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Journal de votre décompression', support: 'Feuille de caisson, tenue par votre équipe',
    content: {
      org: 'ÉQUIPE DE PLONGEURS — LA MÉLUSINE', ref: 'Caisson, jeudi 10/02/2028', title: 'FEUILLE DE DÉCOMPRESSION',
      sections: [
        { h: 'Départ', p: ['Porte du caisson fermée et verrouillée de l’extérieur à **21 h 20**. Toute l’équipe est dedans.'] },
        { h: 'Étapes, dans l’ordre, sans pause', table: { cols: ['Étape', 'Durée'], rows: [['Mise en pression, 18 m', '12 min'], ['Palier à 12 m', '18 min'], ['Palier à 9 m', '25 min'], ['Palier à 6 m', '40 min'], ['Retour à la pression normale, ouverture de la porte', '7 min']] } },
        { h: 'Surveillance', p: ['Au pupitre : **Dr Salomé Benhamou**, du début à la fin. Le levier de pression se tient à la main : si on le lâche, une alarme sonne. **Aucune alarme.** Nous l’avons vue par le hublot tout du long.'] }
      ],
      sign: 'L’équipe de plongeurs'
    },
    clue: c1('L’équipe est enfermée de 21 h 20 à 23 h 02. Le Dr Benhamou ne lâche pas le levier et reste sous ses yeux.', 'Dr Salomé Benhamou.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Équipage, clés et téléphones', support: 'Tableau affiché à la cafétéria',
    content: {
      org: 'LA MÉLUSINE — 30 PERSONNES À BORD', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, QUI APPELER',
      cols: ['Nom', 'Fonction', 'Ses clés', 'Poste'],
      rows: [
        ['Viviane Astier', 'Commandante', 'Double de toutes les clés, dans un coffre scellé (scellé intact le 11/02)', '20 10'],
        ['Gauthier Vauquelin', 'Commandant en second', 'Sa chambre, armes, **local du sas**', '20 14'],
        ['Yvon Kerleau', 'Capitaine d’armes', 'Son bureau, vestiaires, clé de ronde, **local du sas**', '20 15'],
        ['Régis Falcoz', 'Chef électricien', 'PC électrique, soute à batteries, **local du sas**', '20 24'],
        ['Salomé Benhamou', 'Médecin', 'Infirmerie, caisson', '20 16'],
        ['Marius Le Floch', 'Maître coq', 'Cuisine, réserves', '20 18'],
        ['Lorna Arnoux', 'Analyste sonar', 'Aucune', '20 12'],
        ['Elouan Rivoal', 'Matelot torpilleur', 'Son vestiaire', '20 17']
      ],
      notes: ['Équipe de plongeurs : quatre personnes, clé du **local du sas**.', 'Les dix-huit autres membres d’équipage n’ont aucune de ces clés.', 'Central : poste 20 11. Local du sas : poste 20 31.', 'Le local du sas est toujours fermé à clé.']
    },
    clue: c1('Seuls Vauquelin, Kerleau, Falcoz et les plongeurs ouvrent le local du sas. Le double de la commandante est resté sous scellé.', 'Elouan Rivoal, Marius Le Floch, Lorna Arnoux, le Dr Benhamou et le reste de l’équipage n’ont pas la clé.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Bande du central, 22 h 10', support: 'Enregistreur du central opérations',
    content: {
      ref: 'Central opérations — jeudi 10 février 2028, de 22:09:50 à 22:11:40 — à voix basse, sans interruption',
      lines: [
        { sp: 'Viviane Astier', t: 'Barre, assiette **plus huit**. Doucement. On remonte à quatre-vingts mètres.' },
        { sp: 'Le barreur', t: 'Assiette plus huit, commandante.' },
        { sp: 'Régis Falcoz', t: '[Au téléphone, haut-parleur bas.] Élément quatorze : deux volts zéro huit. Élément quinze : deux volts zéro sept…' },
        { sp: 'Lorna Arnoux', t: 'Frégate au deux-un-zéro. Elle s’éloigne.' },
        { sp: 'Viviane Astier', t: 'Bien. Personne ne bouge. Personne ne respire.' },
        { sp: 'Régis Falcoz', t: 'Élément dix-huit : deux volts zéro huit…' }
      ],
      voices: { 'Viviane Astier': { pitch: 1, rate: 0.92 }, 'Le barreur': { pitch: 1.1, rate: 1.05 }, 'Régis Falcoz': { pitch: 0.7, rate: 0.9 }, 'Lorna Arnoux': { pitch: 1.15, rate: 1 } }
    },
    clue: c1('De 22:09:50 à 22:11:40, Astier et Arnoux sont au central ; Falcoz lit ses mesures au téléphone. L’assiette passe à plus huit.', 'Viviane Astier, Lorna Arnoux ; Régis Falcoz (pour le coup).')
  },
  {
    id: 'A08', act: 1, profile: 'scientifique', duo: 'B', type: 'table', title: 'Relevé des inclinaisons du bateau', support: 'Enregistreur de la barre',
    content: {
      org: 'BARRE — LA MÉLUSINE', title: 'ASSIETTE DU BATEAU — 10/02/2028, 21 h – 23 h 15',
      intro: 'L’**assiette** est l’inclinaison du bateau dans sa longueur. **Plus : le nez monte. Moins : le nez plonge.**',
      cols: ['Début', 'Fin', 'Assiette', 'Manœuvre'],
      rows: [
        ['21:12:00', '21:14:00', '+3°', 'Vers 90 m'],
        ['21:48:30', '21:50:00', '−3°', 'Vers 120 m'],
        ['22:10:00', '22:11:30', '+8°', 'Vers 80 m'],
        ['22:30:30', '22:32:00', '−8°', 'Vers 140 m'],
        ['22:47:00', '22:49:30', '−15°', 'Plongée rapide, vers 260 m'],
        ['23:05:00', '23:07:00', '+5°', 'Retour vers 100 m']
      ],
      notes: ['Le reste du temps, le bateau est à plat : assiette zéro.', 'Aucune gîte (inclinaison sur le côté) de toute la soirée.']
    },
    clue: c1('Le nez du bateau n’est à +8° qu’une fois : de 22:10:00 à 22:11:30. À 22:30, c’est −8°, dans l’autre sens. La plongée de 22:47 est à −15°.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Mouchard des rondes de nuit', support: 'Extraction des quatre bornes de ronde',
    content: {
      org: 'SÉCURITÉ — RONDES DU CAPITAINE D’ARMES', title: 'PASSAGES DE LA CLÉ DE RONDE, QUATRE DERNIÈRES NUITS',
      intro: 'Yvon Kerleau tourne sa clé dans chaque borne. Les quatre bornes sont dans des recoins où personne ne travaille la nuit.',
      cols: ['Nuit du', '1. Magasin avant', '2. Buanderie', '3. Ventilation', '4. Local gaz'],
      rows: [
        ['07/02', '22:15', '22:24', '22:33', '22:42'],
        ['08/02', '22:15', '22:25', '22:34', '22:43'],
        ['09/02', '22:15', '22:24', '22:34', '22:43'],
        ['**10/02**', '**22:36**', '**22:32**', '**22:28**', '**22:24**']
      ],
      notes: ['Ordre prévu : de la borne 1 à la borne 4.', 'La clé de ronde est sur le trousseau du capitaine d’armes.']
    },
    clue: c1('La nuit du crime, la ronde est faite à l’envers et deux fois plus vite : ce n’est pas Kerleau, au genou raide, qui tenait la clé.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Elouan Rivoal, matelot', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — vendredi 11/02/2028, 1 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Elouan RIVOAL, 21 ans, matelot torpilleur'], ['Enquêteur', 'G. Vauquelin, commandant en second']],
      qa: [
        ['Où étiez-vous pendant le silence ?', 'Dans ma bannette, au poste avant. Je n’ai pas bougé avant 23 h. À 22 h 47, quand on a piqué du nez, j’ai entendu **la boîte de vis se renverser** en dessous. Je me suis dit : demain, je ramasse.'],
        ['Le panneau de l’échelle était ouvert.', 'Je l’avais fermé à 20 h 50. J’ai signé la feuille.'],
        ['Que faisaient les clés de Kerleau dans votre vestiaire ?', 'Je ne sais pas. Mon vestiaire ne ferme plus depuis le départ.'],
        ['Vous êtes le frère de Corentin Madec. Vous détestiez Kerleau ?', 'Je voulais voir l’endroit où mon frère a vécu. C’est tout. **Je n’ai jamais parlé à Kerleau en dehors du service.**']
      ],
      sign: 'E. Rivoal'
    },
    clue: c1('La boîte de vis s’est renversée à 22 h 47, pendant la plongée. Rivoal dit avoir fermé le panneau et n’avoir jamais parlé à Kerleau.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'L’Écho des profondeurs, journal du bord', support: 'Feuille affichée à la cafétéria',
    content: {
      masthead: 'L’ÉCHO DES PROFONDEURS', date: 'Vendredi 11 février 2028', issue: 'Numéro spécial',
      kicker: 'À BORD', headline: 'Le capitaine d’armes meurt pendant l’exercice',
      standfirst: 'Yvon Kerleau, trente ans de sous-marins, a été retrouvé mort jeudi soir. Un matelot de 21 ans est enfermé.',
      byline: 'Par l’enseigne Jonas Weber',
      paras: [
        'On entendait ses clés avant de le voir. Hier soir, pendant le grand silence, personne n’a rien entendu.',
        'Le commandant en second, Gauthier Vauquelin, est très éprouvé : « **J’étais dans ma chambre, à relire le courrier, de 21 h 30 à 22 h 45. Je n’en ai pas bougé.** Si j’avais fait un tour, je l’aurais peut-être croisé. »',
        'Aujourd’hui, l’antenne reste dehors jusqu’à 18 h. Un hélicoptère viendra chercher le matelot. Puis **la Mélusine replongera pour trente-quatre jours**. Le 1er avril, comme prévu, le second prendra le commandement du bateau.'
      ]
    },
    clue: c1('Plongée à 18 h ; Vauquelin se place dans sa chambre de 21 h 30 à 22 h 45 ; il doit prendre le commandement le 1er avril.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Le panneau du local à déchets', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 2 — Sac sans nom, pesé au local à déchets le 10/02/2028 à 22:52 — 4,1 kg',
      plates: [
        { ill: 'ss_panneau', params: { v: 1 }, caption: 'Photo 1 — Dans un sac : un **panneau blanc de 60 × 40 cm**, percé de quatre trous de vis. Du café a éclaboussé le haut, puis coulé, puis séché. En bas, gravé : « HAUT ↑ » et « AVANT → ».' },
        { ill: 'ss_panneau', params: { v: 2 }, caption: 'Photo 2 — Au rapporteur : les coulures ne suivent pas le bord du panneau. En descendant, elles s’écartent **de 8 degrés vers l’arrière**.' }
      ]
    },
    clue: c1('Quand le café a coulé, le bateau était incliné de 8 degrés, nez en haut. Le panneau a été démonté et jeté pendant le silence.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Régis Falcoz, chef électricien', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — vendredi 11/02/2028, 2 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Régis FALCOZ, 51 ans, chef électricien'], ['Enquêteur', 'G. Vauquelin, commandant en second']],
      qa: [
        ['Où étiez-vous jeudi soir ?', 'Au PC électrique. Seul. **Je n’ai pas quitté mon tableau de 20 h à minuit.**'],
        ['Avez-vous vu Yvon Kerleau ?', 'Vers **22 h 25**, il est passé devant ma porte. Il faisait sa ronde. Il m’a fait un signe de la main.'],
        ['Avait-il des ennuis avec quelqu’un ?', 'Avec le petit Rivoal. Je les ai entendus à **20 h 30**, avant le silence. Le petit criait. Il l’a traité de lâche.'],
        ['Avez-vous entendu une chute ?', 'Avec quinze degrés dans le nez, tout tombe. Alors, un homme…']
      ],
      sign: 'R. Falcoz'
    },
    clue: c1('Falcoz se dit au PC électrique sans interruption ; il dit avoir vu Kerleau vivant vers 22 h 25 ; il rapporte une dispute entre Kerleau et Rivoal à 20 h 30.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'book', title: 'Consignes du grand silence', support: 'Feuille plastifiée, affichée partout à bord',
    content: {
      title: 'GRAND SILENCE', edition: 'La Mélusine — jeudi 10 février 2028, de 21 h à 23 h',
      intro: 'Une frégate nous cherche. Le moindre bruit peut nous trahir.',
      cols: ['Interdit', 'Pourquoi'],
      rows: [
        ['Parler, sauf au central', 'La voix traverse la coque.'],
        ['Faire sonner un téléphone', 'Les sonneries sont coupées. **Un voyant rouge s’allume à la place.**'],
        ['Laver, essorer, broyer', 'Machines arrêtées. **Le linge et les déchets attendent dans leurs sacs.**'],
        ['Poser une tasse n’importe où', 'Quand le nez monte, tout file vers l’**arrière**. Quand le nez plonge, tout file vers l’**avant**.'],
        ['Se promener', 'Seule la ronde du capitaine d’armes est permise. Les autres répondent toutes les dix minutes à leur **bouton de présence**.']
      ],
      footer: 'Fin du silence : 23 h. Le premier qui fait du bruit épluche les pommes de terre jusqu’au retour.'
    },
    clue: c1('Rien ne pouvait être lavé ni broyé pendant le silence : le panneau et le linge taché sont restés à bord. Nez en haut, tout file vers l’arrière.', 'Rien.')
  }
];
