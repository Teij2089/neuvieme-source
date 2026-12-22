// Cent jours de nuit — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const ST = 'STATION ORSEL — REGISTRE DU CHEF DE STATION';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV du chef de station',
    content: {
      org: ST, ref: 'PV n° 1 — Découverte d’un corps', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Mardi 22 juin 2027, 1 h 10'], ['Rédacteur', 'Étienne Farel, chef de station, chargé de la police à la station'], ['Lieu', 'Dehors, fil de vie, mât n° 8']],
      paras: [
        'À 23 h 50, M. Théo LAMBRECHT, de veille à la radio, m’avertit que M. Adrien VASSELIN n’est pas rentré de l’abri Zéphyr. Je pars à sa recherche avec M. Denis CAZAUX. Température : −68 °C. Visibilité : quarante mètres.',
        'À **0 h 25**, nous trouvons M. VASSELIN étendu sur le dos à une trentaine de mètres du **mât n° 8**. Il est mort. Il porte sa parka et ses bottes. Sa main gauche est nue. Sa **lampe frontale est dans sa poche, éteinte**.',
        'Entre les mâts n° 7 et n° 8, le **fil de vie est décroché** : la corde pend dans la neige. Au pied du mât n° 8, je ramasse la **pince multifonction n° 4**, celle de M. LAMBRECHT, qui avait vérifié la ligne l’après-midi.',
        'Dans la poche extérieure de sa parka : sa montre, le **bracelet cassé**. Elle est arrêtée. Je la photographie dehors, sans la réchauffer.',
        'Je filme les alentours en panorama à 0 h 40. À 1 h, le corps est porté dans la **tente froide**, fermée à clé. M. LAMBRECHT est consigné dans sa chambre pour négligence grave.'
      ],
      sign: 'É. Farel'
    },
    clue: c1('Corps près du mât n° 8 ; fil décroché ; pince de Théo Lambrecht au sol ; frontale éteinte dans la poche ; montre au bracelet cassé dans la poche.', 'Rien seul ; un homme qui marche dans la nuit polaire n’éteint pas sa lampe.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin de la station', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Station Orsel, infirmerie', hand: true,
      fields: [
        ['Nom et prénom', 'VASSELIN Adrien, né le 02/09/1972'],
        ['Date et heure de l’examen', '22/06/2027 — 1 h 20, sous la tente froide'],
        ['Constatations', 'Plaie à l’arrière de la tête, sans doute une chute sur la glace. Corps entièrement gelé.'],
        ['Cause probable', 'Froid (hypothermie), après s’être perdu.'],
        ['Heure estimée du décès', '**Entre 22 h 45 et 23 h 45**, puisqu’il a parlé à la radio à 22 h 40.'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Samuel Rochebrune (institut médico-légal), en appel vidéo dès que possible']
      ],
      sign: 'Dr M. Oster', stamp: 'Infirmerie — Station Orsel'
    },
    clue: c1('Le Dr Oster cale l’heure de la mort sur le message radio de 22 h 40, sans autre mesure.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique du mât n° 8', support: 'Photos prises par le chef de station',
    content: {
      ref: 'Planche n° 1 — Fil de vie, mât n° 8 — 22/06/2027, 0 h 35 à 0 h 50',
      plates: [
        { ill: 'cj_fil', params: { v: 1 }, caption: 'Photo 1 — Le mât et la corde sont couverts d’un centimètre de givre. Le **mousqueton décroché**, lui, est en métal nu : **aucun givre**.' },
        { ill: 'cj_fil', params: { v: 2 }, caption: 'Photo 2 — Devant le mât, deux **traces parallèles** et lisses, à 60 cm l’une de l’autre, à demi effacées. Elles ne suivent pas le fil.' },
        { ill: 'cj_montre', caption: 'Photo 3 — La montre de M. Vasselin, photographiée dehors à 0 h 50. L’écran est figé.' }
      ]
    },
    clue: c1('Le mousqueton du fil n’a pas de givre : il a été décroché après la tombée de la brume. Deux traces de patins de traîneau arrivent au mât. La montre est figée sur 21:52 et −54 °C.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan de la station et durées de trajet', support: 'Plan de sécurité affiché au sas',
    content: {
      ref: 'Station Orsel — plan de sécurité, hivernage 2027',
      ill: 'cj_plan',
      notes: [
        '**Niveau principal** : salle commune, cuisine, infirmerie, laboratoire de glaciologie, sas principal (registre des sorties).',
        '**Étage** : bureau du chef de station, local radio, bureau de M. Vasselin, chambres.',
        '**Galeries sous la neige**, par l’escalier du laboratoire : carothèque, centrale électrique, garage-atelier.',
        'La **carothèque** a deux portes : l’une sur la galerie, l’autre sur une **rampe** qui monte dehors, pour les traîneaux.'
      ],
      table: {
        cols: ['Trajet', 'Durée'],
        rows: [
          ['Salle commune → laboratoire, infirmerie, sas, bureau ou radio', '1 min'],
          ['Laboratoire de glaciologie → carothèque', '3 min'],
          ['Salle commune → carothèque', '4 min'],
          ['Centrale → carothèque', '4 min'],
          ['Centrale → garage-atelier', '1 min'],
          ['Carothèque → mât n° 8, dehors, avec un traîneau chargé', '15 min'],
          ['Mât n° 8 → centrale (par la porte du garage)', '17 min'],
          ['Sas principal → mât n° 8, le long du fil', '15 min']
        ]
      }
    },
    clue: c1('Durées de trajet ; la carothèque a une rampe vers l’extérieur : on peut sortir de la station sans passer par le sas.', 'Avec d’autres pièces : Denis Cazaux (pour le coup), Théo Lambrecht.')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Essai de gel de la montre', support: 'Rapport de votre équipe, fait au camp Aurore',
    content: {
      org: 'CAMP DE FORAGE AURORE — ATELIER', ref: 'Essai du 22/06/2027, 9 h', title: 'MONTRE NUMÉRIQUE « ALTIS 3 », MODÈLE DE M. VASSELIN',
      sections: [
        { h: 'Principe', p: ['Portée au poignet, sous la manche, la montre reste tiède et fonctionne. **Dès qu’elle quitte le bras, elle refroidit, puis son écran se fige** sur le dernier affichage : l’heure et la température de l’air.', 'Réchauffée, elle repart. Il faut donc lire l’écran avant de la rentrer.'] },
        { h: 'Délai avant que l’écran se fige', table: { cols: ['Température de l’air', 'Délai'], rows: [['−30 °C', '55 min'], ['−40 °C', '31 min'], ['**−54 °C**', '**18 min**'], ['−68 °C', '12 min']] } },
        { h: 'Montre de M. Vasselin', p: ['Écran figé : **21:52** et **−54 °C** (photo de M. Farel). Bracelet cassé net, comme par un choc.'] }
      ],
      sign: 'Équipe du camp Aurore'
    },
    clue: c1('La montre a quitté le bras de la victime dans un air à −54 °C, dix-huit minutes avant 21:52.', 'Rien seul ; contredit une mort après 22 h 40.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Hivernants, clés et téléphones', support: 'Tableau affiché dans la salle commune',
    content: {
      org: 'STATION ORSEL — HIVERNAGE 2027', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, QUI APPELER',
      cols: ['Nom', 'Fonction', 'Ses clés', 'Poste'],
      rows: [
        ['Étienne Farel', 'Chef de station', 'Bureau, radio, sas', '40 01'],
        ['Adrien Vasselin', 'Directeur scientifique', 'Son bureau, laboratoire, **carothèque**', '40 10'],
        ['Judith Armand', 'Glaciologue', 'Laboratoire, **carothèque**', '40 06'],
        ['Denis Cazaux', 'Chef technique', 'Passe technique : centrale, garage, **carothèque**', '40 07'],
        ['Théo Lambrecht', 'Électronicien', 'Radio, garage', '40 12'],
        ['Marianne Oster', 'Médecin', 'Infirmerie, pharmacie', '40 04'],
        ['Lorenzo Bassani', 'Astronome', 'Observatoire', '40 09'],
        ['Awa Sarr', 'Cuisinière', 'Cuisine, réserves', '40 05']
      ],
      notes: ['Local radio : poste 40 02. Garage-atelier : poste 40 08.', 'La carothèque reste fermée à clé en permanence : la glace n’a pas de prix.', 'Camp de forage Aurore : par radio seulement.']
    },
    clue: c1('Trois personnes seulement ouvrent la carothèque : Vasselin, Judith Armand et Denis Cazaux.', 'Théo Lambrecht, Lorenzo Bassani, Marianne Oster, Étienne Farel et Awa Sarr n’ont pas la clé.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Message radio de 22 h 40', support: 'Enregistreur du local radio',
    content: {
      ref: 'Enregistreur radio de la station — canal 6 — lundi 21 juin 2027, 22:40:15 — durée : 24 s',
      lines: [
        { sp: 'Adrien Vasselin', t: 'Station Orsel, ici Vasselin. Je suis à l’abri Zéphyr. Filtre changé.' },
        { sp: 'Adrien Vasselin', t: '[Il tousse.] Vent de **sud, douze nœuds**. Ciel clair : **d’ici, je vois toutes les lumières de la station**.' },
        { sp: 'Adrien Vasselin', t: 'Je rentre par le fil. Terminé.' },
        { sp: 'Théo Lambrecht', t: 'Reçu, Adrien. À tout à l’heure.' },
        { sp: 'Bruit', t: '[Souffle. Pas de réponse.]' }
      ],
      voices: { 'Adrien Vasselin': { pitch: 0.8, rate: 0.98 }, 'Théo Lambrecht': { pitch: 1.05, rate: 1.1 } }
    },
    clue: c1('Le message décrit un vent de sud de douze nœuds et un ciel clair ; Vasselin ne répond pas à Théo.', 'Rien seul ; à comparer avec la météo.')
  },
  {
    id: 'A08', act: 1, profile: 'scientifique', duo: 'B', type: 'table', title: 'Relevés météo des deux derniers lundis', support: 'Station météo automatique',
    content: {
      org: 'MÉTÉO — STATION ORSEL', title: 'LUNDI 14 JUIN ET LUNDI 21 JUIN 2027',
      intro: 'Heures de la station. **Heure de la station = temps universel (TU) + 8 heures.**',
      cols: ['Jour', 'Heure', 'Air', 'Vent', 'Ciel et visibilité'],
      rows: [
        ['14/06', '19:00', '−60 °C', 'Sud, 10 nœuds', 'Clair, plus de 10 km'],
        ['14/06', '22:30', '−61 °C', 'Sud, 12 nœuds', 'Clair, plus de 10 km'],
        ['21/06', '16:00', '−65 °C', 'Nul', 'Clair, plus de 10 km'],
        ['21/06', '19:00', '−67 °C', 'Nord-est, 3 nœuds', '**Brume de glace** : 60 m. Dépôt de givre'],
        ['21/06', '22:30', '−68 °C', 'Nord-est, 3 nœuds', 'Brume de glace : 40 m. Givre épais'],
        ['22/06', '00:30', '−68 °C', 'Nord-est, 4 nœuds', 'Brume de glace : 40 m']
      ],
      notes: ['Aucune température de −54 °C n’a été relevée dehors depuis le 2 mai.']
    },
    clue: c1('Le 21 juin à 22 h 30 : vent de nord-est, brume, 40 m de visibilité. Le temps du message est celui du 14 juin. Le givre tombe à partir de 19 h. Dehors, il n’a jamais fait −54 °C.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Relevé du téléphone satellite', support: 'Transmis par l’opérateur',
    content: {
      org: 'OPÉRATEUR POLARSAT — TERMINAL DE LA STATION ORSEL', title: 'APPELS DU 21/06/2027',
      intro: 'Terminal fixe, installé dans le bureau du chef de station. **Heures en temps universel (TU).**',
      cols: ['Début (TU)', 'Fin (TU)', 'Sens', 'Correspondant'],
      rows: [
        ['02:05', '02:11', 'Sortant', 'Institut des glaces — secrétariat'],
        ['07:40', '07:52', 'Entrant', 'Famille Sarr'],
        ['13:22', '13:46', 'Sortant', 'Institut des glaces — direction (03 53 48 62 40)'],
        ['16:58', '17:09', 'Sortant', 'Gendarmerie (03 53 48 62 00)']
      ],
      notes: ['Appel de 13:22 : É. Farel, identifié par la voix de son interlocutrice, sans interruption.']
    },
    clue: c1('L’appel de Farel dure de 13:22 à 13:46 TU, soit de 21:22 à 21:46 à la station.', 'Étienne Farel (une fois l’heure convertie).')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Théo Lambrecht, électronicien', support: 'PV d’audition',
    content: {
      org: ST, ref: 'Audition — mardi 22/06/2027, 1 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Théo LAMBRECHT, 24 ans, électronicien'], ['Enquêteur', 'É. Farel']],
      qa: [
        ['Avez-vous vérifié le fil de vie ?', 'Lundi à 16 h 10, mât par mât, jusqu’à l’abri. **Tous les mousquetons étaient fermés.** Je suis rentré à 17 h et j’ai rendu ma pince à l’atelier.'],
        ['Alors que faisait votre pince au mât n° 8 ?', 'Je ne sais pas. Je l’avais rendue. C’est dans le cahier de l’outillage.'],
        ['Où étiez-vous dans la soirée ?', 'J’ai lancé le film vers 21 h 15 et je suis resté au projecteur. À 22 h, je suis monté à la radio pour la veille.'],
        ['Pourquoi avoir attendu 23 h 50 pour donner l’alerte ?', 'Adrien **n’avait pas donné d’heure de retour**. J’ai attendu, puis je me suis inquiété.']
      ],
      sign: 'T. Lambrecht'
    },
    clue: c1('Théo dit avoir trouvé tous les mousquetons fermés à 16 h 10 et avoir rendu sa pince ; il dit n’avoir reçu aucune heure de retour.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Article de La Gazette des Pôles (en ligne)', support: 'Page reçue par satellite',
    content: {
      masthead: 'LA GAZETTE DES PÔLES', date: 'Mardi 22 juin 2027', issue: 'Édition en ligne',
      kicker: 'ANTARCTIQUE', headline: 'Un savant français meurt dans la nuit polaire',
      standfirst: 'Adrien Vasselin, gardien de la plus vieille glace du monde, s’est perdu lundi soir à quelques centaines de mètres de la station Orsel.',
      byline: 'Par Maud Ferrière',
      paras: [
        'Il était sorti changer un filtre, comme chaque lundi. La brume de glace l’a surpris. Un jeune électronicien, chargé du fil de vie, est **consigné dans sa chambre**.',
        'Sa collègue Judith Armand est bouleversée : « Nous fêtions la Midwinter. **J’ai regardé le film du début à la fin**, avec les autres. Je n’ai même pas vu Adrien partir. »',
        'Aucun avion ne peut rejoindre la station avant la mi-août. **La liaison satellite sera coupée ce mardi à 18 h**, heure de la station, pour onze jours de maintenance.'
      ]
    },
    clue: c1('La liaison est coupée à 18 h ; la thèse de l’accident ; Judith Armand se place elle-même devant le film, du début à la fin.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'terrain', duo: 'B', type: 'table', title: 'Cahier de l’outillage', support: 'Page de l’armoire à outils du garage',
    content: {
      org: 'GARAGE-ATELIER — ARMOIRE À OUTILS', title: 'OUTILS SORTIS ET RENDUS — LUNDI 21/06/2027',
      intro: 'Responsable : D. Cazaux. On signe quand on prend, on signe quand on rend.',
      cols: ['Outil', 'Nom', 'Pris', 'Rendu'],
      rows: [
        ['Clé dynamométrique n° 2', 'D. Cazaux', '08:10', '11:30'],
        ['Pince multifonction n° 4', 'T. Lambrecht', '15:40', '**17:05**'],
        ['Tournevis n° 9', 'L. Bassani', '15:55', '16:20']
      ],
      notes: ['Armoire fermée à clé par D. Cazaux : 18:00. Tous les outils présents à 18:00.', 'Une seule clé de l’armoire : D. Cazaux.']
    },
    clue: c1('La pince n° 4 est rendue à 17:05 et présente à 18:00 dans l’armoire du garage : Théo ne l’a pas oubliée dehors l’après-midi.', 'La négligence de Théo Lambrecht.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Denis Cazaux, chef technique', support: 'PV d’audition',
    content: {
      org: ST, ref: 'Audition — mardi 22/06/2027, 2 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Denis CAZAUX, 49 ans, chef technique'], ['Enquêteur', 'É. Farel']],
      qa: [
        ['Où étiez-vous lundi soir ?', 'À la centrale. Quelqu’un doit bien garder les groupes pendant que les autres font la fête. **Je n’en ai pas bougé de 20 h à minuit.**'],
        ['Avez-vous vu Adrien Vasselin ?', 'Vers **22 h 20**, par le hublot du garage, j’ai vu passer sa lampe. Il partait vers le fil. Il marchait d’un bon pas.'],
        ['Et le fil de vie ?', 'C’est le petit qui s’en occupe. Un mousqueton mal fermé, avec le vent, ça s’ouvre. Je lui ai dit cent fois.'],
        ['Que faisiez-vous à la centrale ?', 'Mes rondes. Tout est noté.']
      ],
      sign: 'D. Cazaux'
    },
    clue: c1('Cazaux se dit à la centrale sans interruption ; il dit avoir vu passer la lampe de Vasselin vers 22 h 20 ; il accuse Théo.', 'Rien ; la frontale de Vasselin était éteinte dans sa poche (A01).')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Registre des sorties', support: 'Cahier posé au sas principal',
    content: {
      org: 'STATION ORSEL — SAS PRINCIPAL', title: 'QUI SORT, OÙ, QUAND — JUIN 2027',
      intro: 'Chacun écrit sa ligne avant de sortir. La veille radio donne l’alerte dès que l’heure de retour prévue est dépassée.',
      cols: ['Date', 'Départ', 'Nom', 'But', 'Retour prévu', 'Retour'],
      rows: [
        ['14/06', '22:15', 'A. Vasselin', 'Abri Zéphyr, filtre', '23:05', '23:01'],
        ['16/06', '14:00', 'J. Armand', 'Balises de neige', '15:30', '15:20'],
        ['19/06', '10:10', 'L. Bassani', 'Observatoire', '12:00', '12:40'],
        ['21/06', '16:10', 'T. Lambrecht', 'Fil de vie, contrôle', '17:15', '17:00'],
        ['21/06', '**22:20**', 'A. Vasselin', 'Abri Zéphyr, filtre', '**23:10**', '—']
      ]
    },
    clue: c1('Le lundi 14 juin, Vasselin était déjà à l’abri vers 22 h 40. Le 21, la ligne de 22:20 donne un retour à 23:10 : la veille aurait dû alerter à cette heure-là.', 'Rien.')
  }
];
