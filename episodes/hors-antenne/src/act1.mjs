// Hors antenne — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const ORG = 'HÔTEL DE POLICE DE VALCROZE — GROUPE CRIME';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV dactylographié de la police',
    content: {
      org: ORG, ref: 'PV n° 2026/2231 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Samedi 21 novembre 2026, 0 h 12'], ['Rédacteur', 'Lieutenant Karim Haddad, OPJ'], ['Lieu', 'Radio Valcroze, 12 rue des Tanneurs, 2e étage, archives']],
      paras: [
        'Nous sommes requis à 0 h 02 par M. Rachid BENALI, veilleur de nuit. Arrivée à 0 h 12. Le SAMU (Dr Julien PAGÈS) arrive à 0 h 20 et constate le décès.',
        'Le corps de M. Damien ROYER, 51 ans, animateur, repose sur le côté droit dans l’allée centrale de la **réserve des disques**, au fond des archives (pièce sans fenêtre). À 40 cm de sa tête, sur le sol : la **statuette du « Micro d’or »**, couchée, socle vers nous.',
        'Dans la salle de consultation, devant la réserve : sur la table, **deux gobelets du distributeur**, à moitié pleins ; un **carton d’archives ouvert**, étiqueté « COMPTABILITÉ — SUBVENTIONS 2023-2025 ». La lampe de lecture est allumée.',
        'Sur l’étagère du fond, la poussière garde la marque carrée d’un objet récemment enlevé.',
        'La victime porte une **montre connectée** au poignet gauche : elle est retirée et confiée à l’Analyste du groupe pour extraction. Les poches sont laissées intactes pour l’IML.',
        'Selon M. Léo GARNIER, technicien de nuit, et Mme Margaux DUPUY, productrice, l’antenne est tombée dans le silence à **23 h 44** ; ils ont trouvé le corps à 23 h 58.'
      ],
      sign: 'Lt K. Haddad'
    },
    clue: c1('Corps dans la réserve des disques ; Micro d’or au sol ; deux gobelets : deux personnes ; carton « Subventions » ouvert ; montre à extraire.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du médecin du SAMU', support: 'Formulaire médical rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi sur réquisition de l’hôtel de police de Valcroze', hand: true,
      fields: [
        ['Nom et prénom', 'ROYER Damien, né le 02/03/1975'],
        ['Date et heure de l’examen', '21/11/2026 — 0 h 25'],
        ['Lieu', 'Radio Valcroze, archives, réserve des disques'],
        ['Constatations', 'Plaie unique de la tête, côté gauche.'],
        ['Heure estimée du décès', '**Vers minuit**, après sa dernière intervention à l’antenne (23 h 44 selon l’équipe).'],
        ['Obstacle médico-légal', 'OUI — autopsie demandée à l’IML (Dr Claire Morel)']
      ],
      sign: 'Dr J. Pagès', stamp: 'SAMU 63 — SMUR de Valcroze'
    },
    clue: c1('Le médecin cale l’heure de la mort sur la voix entendue à l’antenne, sans autre mesure.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique des archives', support: 'Planche de l’identité judiciaire',
    content: {
      ref: 'Planche n° 1 — Identité judiciaire de Valcroze — 21/11/2026, 0 h 40',
      plates: [
        { ill: 'hr_archives', params: { v: 1 }, caption: 'Photo 1 — La salle de consultation : **deux gobelets** sur la table, le carton « **Subventions 2023-2025** » ouvert, la lampe allumée. Au fond, la porte de la réserve des disques.' },
        { ill: 'hr_archives', params: { v: 2 }, caption: 'Photo 2 — L’étagère du fond : la marque carrée laissée dans la poussière par le socle du Micro d’or.' },
        { ill: 'hr_statuette', caption: 'Photo 3 — Le Micro d’or, au sol de la réserve : statuette de bronze sur **socle carré** de marbre noir.' }
      ]
    },
    clue: c1('Deux gobelets ; carton des subventions ouvert ; la statuette vient de l’étagère des archives.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan de la radio et durées de trajet', support: 'Plan d’évacuation annoté',
    content: {
      ref: 'Radio Valcroze — plan d’évacuation, édition 2024',
      ill: 'hr_plan',
      notes: [
        '**Rez-de-chaussée** : hall d’accueil (portique à badge, **caméra du hall**), banque du veilleur, régie technique. Porte de la cour (zone fumeurs, **caméra de la cour**).',
        '**1er étage** : studio A (directs), studio B (flashs), rédaction.',
        '**2e étage** : archives et réserve des disques (badge), bureau du directeur, bureau de la programmation, **palier de secours**.',
        'Au 2e, la **porte coupe-feu** donne sur l’escalier de secours extérieur, qui descend dans l’**impasse du Four**. Barre anti-panique : elle ne s’ouvre que de l’intérieur. **Aucune caméra** ne couvre l’impasse ni l’escalier de secours.'
      ],
      table: {
        cols: ['Trajet', 'Durée à pied'],
        rows: [
          ['Archives → bureau de la programmation (2e)', '1 min'],
          ['Archives → studio A ou studio B (1er)', '2 min'],
          ['Archives → régie technique (rez-de-chaussée)', '3 min'],
          ['Archives → impasse du Four (par l’escalier de secours)', '3 min'],
          ['Impasse du Four → Brasserie du Théâtre', '4 min'],
          ['Hall → Brasserie du Théâtre', '4 min']
        ]
      }
    },
    clue: c1('Durées de trajet et caméras : l’escalier de secours et l’impasse ne sont pas filmés.', 'Avec d’autres pièces : Valade, Garnier.')
  },
  {
    id: 'A05', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Journal des badges', support: 'Extraction de la centrale d’accès',
    content: {
      org: 'CENTRALE D’ACCÈS — RADIO VALCROZE', title: 'JOURNAL DES BADGES — VENDREDI 20/11/2026, 21 h – minuit',
      intro: 'Le badge n’enregistre que l’entrée dans une salle protégée et le passage du portique du hall. De l’intérieur, les portes s’ouvrent sans badge. Les visiteurs passent le portique avec le veilleur.',
      cols: ['Heure', 'Porte', 'Badge', 'Sens'],
      rows: [
        ['21:40:12', 'Portique du hall', 'S. Brunel', 'Entrée'],
        ['22:31:05', 'Portique du hall', 'O. Castaing', 'Sortie'],
        ['22:45:30', 'Portique du hall', 'Visiteur (avec R. Benali)', 'Sortie'],
        ['23:03:15', 'Archives (2e)', 'D. Royer', 'Entrée'],
        ['23:15:40', 'Archives (2e)', 'L. Garnier', 'Entrée'],
        ['23:20:30', 'Portique du hall', 'Visiteur (avec R. Benali)', 'Entrée'],
        ['23:26:10', 'Portique du hall', 'Visiteur (avec R. Benali)', 'Sortie'],
        ['23:46:20', 'Studio A (1er)', 'L. Garnier', 'Entrée'],
        ['23:52:40', 'Portique du hall', 'S. Brunel', 'Sortie'],
        ['23:57:50', 'Archives (2e)', 'L. Garnier', 'Entrée']
      ],
      notes: ['Aucun passage d’Olivier Castaing par le portique du hall après 22:31:05.']
    },
    clue: c1('Royer entre aux archives à 23 h 03 ; Garnier y badge à 23 h 15 (il dit n’avoir pas quitté la régie) ; Brunel ne ressort qu’à 23 h 52 ; Castaing ne repasse pas le portique.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Personnel : badges et téléphones', support: 'Registre de l’administration',
    content: {
      org: 'RADIO VALCROZE — ADMINISTRATION', title: 'PERSONNEL DE NUIT, DROITS D’ACCÈS ET TÉLÉPHONES (mise à jour du 2 novembre 2026)',
      cols: ['Nom', 'Fonction', 'Badge ouvre', 'Téléphone'],
      rows: [
        ['Olivier Castaing', 'Directeur', 'Toutes les portes', '06 39 98 10 46'],
        ['Sylvie Brunel', 'Programmation', 'Hall, 2e étage, archives', '06 39 98 27 31'],
        ['Damien Royer', 'Animateur', 'Hall, studios, archives, bureaux du 2e', '06 39 98 51 75'],
        ['Léo Garnier', 'Technicien de nuit', 'Hall, régie, studios, archives', '06 39 98 63 02'],
        ['Margaux Dupuy', 'Productrice', 'Hall, 1er étage', '06 39 98 72 19'],
        ['Thomas Valade', 'Journaliste', 'Hall, 1er étage', '06 39 98 34 88'],
        ['Rachid Benali', 'Veilleur de nuit', 'Hall', 'Standard : 03 53 48 90 00']
      ],
      notes: ['Les visiteurs n’ont pas de badge : le veilleur les accompagne.']
    },
    clue: c1('Qui peut ouvrir les archives : Castaing, Brunel, Royer, Garnier. Numéros du personnel.', 'Dupuy, Valade, Benali et les visiteurs n’ont pas le badge des archives.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'audio', title: 'Enregistrement légal d’antenne, 23 h 31 – 23 h 44', support: 'Transcription de l’enregistrement de conservation obligatoire',
    content: {
      ref: 'Radio Valcroze — enregistrement de conservation — vendredi 20/11/2026, de 23:31:40 à 23:44:00 (12 min 20 s), puis silence',
      lines: [
        { sp: 'Damien Royer', t: 'Et on est de retour dans « Nuit blanche », il est vingt-trois heures trente passées. Il pleut des cordes sur Valcroze ce soir, alors restez au chaud.' },
        { sp: 'Damien Royer', t: 'Mon invité est toujours avec moi en studio : le chef **Paul Arnaud**, qui vient d’ouvrir sa table rue des Gras. Paul, la truffe, c’est surfait ?' },
        { sp: 'Paul Arnaud', t: 'Surfait, non. Trop chère, oui.' },
        { sp: 'Damien Royer', t: 'Le standard est ouvert, vous connaissez le numéro. On en parle jusqu’à minuit.' },
        { sp: 'Bruit', t: '[Une pluie régulière, très proche, crépite au-dessus du micro pendant tout l’enregistrement. À 23:44:00, la conversation s’arrête au milieu d’un mot. Silence.]' }
      ],
      voices: { 'Damien Royer': { pitch: 0.7, rate: 1 }, 'Paul Arnaud': { pitch: 0.9, rate: 1.05 } }
    },
    clue: c1('À 23 h 31, « Royer » reçoit le chef Paul Arnaud, sous une pluie battante ; la diffusion s’arrête net à 23 h 44.', 'Rien seul.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Margaux Dupuy, productrice', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 1 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Margaux DUPUY, 36 ans, productrice de « Nuit blanche »'], ['Enquêteur', 'Lt K. Haddad']],
      qa: [
        ['Qui était invité ce soir ?', 'Une seule invitée : la romancière **Élodie Vernet**, de 22 h 10 à 22 h 40. Hors antenne, pendant la pause de 22 h 25, Damien lui a glissé quelque chose à l’oreille : elle est devenue toute blanche.'],
        ['Avez-vous vu Damien Royer après 23 h ?', 'Non. À 23 h, il a lancé le flash de Thomas et le magazine enregistré, ça lui laisse une demi-heure. Moi, je suis descendue fumer dans la cour, de 23 h à 23 h 10. Après, j’étais à la rédaction.'],
        ['Et ensuite ?', 'À 23 h 31, il a repris l’antenne, je l’écoutais d’une oreille en préparant la semaine prochaine. À 23 h 44, plus rien. Le silence. Léo est monté au studio, puis on l’a cherché ensemble.'],
        ['Des tensions dans la soirée ?', 'Vers 21 h 50, dans le couloir du 1er, Damien et **Thomas Valade** se sont disputés à propos de dépêches recopiées. Fort.']
      ],
      sign: 'M. Dupuy'
    },
    clue: c1('Seule invitée : Élodie Vernet, partie à 22 h 40 ; Dupuy dans la cour de 23 h à 23 h 10 ; dispute Royer–Valade à 21 h 50 ; Vernet troublée hors antenne.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Extraction de la montre connectée de la victime', support: 'Rapport d’extraction (scellé n° 3)',
    content: {
      org: 'HÔTEL DE POLICE DE VALCROZE — SECTION D’APPUI NUMÉRIQUE', ref: 'Scellé n° 3 — montre « Pulse 4 » — heure synchronisée par le téléphone', title: 'ACTIVITÉ ENREGISTRÉE, 20/11/2026',
      sections: [
        { h: 'Pas', p: ['22:58 – 23:03 : 212 pas (montée d’un escalier détectée : 2 étages).', '23:03 – 23:06 : 18 pas.', '**23:06 – 23:58 : 0 pas.**'] },
        { h: 'Événements', p: ['**23:06:14 — chute brutale détectée.** Message affiché : « Vous êtes tombé ? » Aucune réponse. Appel d’urgence : aucun contact configuré.', 'Aucun autre mouvement jusqu’à l’arrivée des secours.'] }
      ],
      sign: 'Brigadier-chef N. Simon'
    },
    clue: c1('Royer monte deux étages entre 22 h 58 et 23 h 03, puis tombe à 23:06:14 et ne bouge plus.', 'Rien seul ; contredit la voix de 23 h 31.')
  },
  {
    id: 'A10', act: 1, profile: 'terrain', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Conducteur de « Nuit blanche »', support: 'Conducteur imprimé, annoté par la production',
    content: {
      org: 'RADIO VALCROZE — CONDUCTEUR', title: '« NUIT BLANCHE » — VENDREDI 20 NOVEMBRE 2026 — STUDIO A',
      cols: ['Heure', 'Séquence', 'Qui'],
      rows: [
        ['22:00', 'Ouverture, direct', 'Damien Royer'],
        ['22:10', 'Invitée : Élodie Vernet, romancière (30 min)', 'Damien Royer'],
        ['23:00:00', 'Flash d’information, en direct du studio B (6 min 30)', 'Thomas Valade'],
        ['23:06:30', 'Magazine « Racines », enregistré (23 min 30)', 'Lancé par l’animateur'],
        ['23:30', 'Retour en direct, standard ouvert', 'Damien Royer'],
        ['01:00', 'Fin de l’émission', '—']
      ],
      notes: ['Note de la production : « Pas d’autre invité ce soir. Paul Arnaud était l’invité de la semaine dernière, le 13. »', 'Note de la production : « Damien lance flash + magazine à 23 h : il est libre jusqu’à 23 h 30. »']
    },
    clue: c1('Seule invitée le 20 : Élodie Vernet ; Paul Arnaud était l’invité du 13 novembre ; flash de Valade de 23:00:00 à 23:06:30 ; Royer libre de 23 h à 23 h 30.', 'Valade (avec les trajets).')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Article de L’Écho de Valcroze (édition en ligne)', support: 'Capture d’écran',
    content: {
      masthead: 'L’ÉCHO DE VALCROZE', date: 'Samedi 21 novembre 2026 — 11 h 02', issue: 'Édition en ligne',
      kicker: 'FAITS DIVERS', headline: 'Mort de Damien Royer : un technicien de la radio en garde à vue',
      standfirst: 'L’animateur de « Nuit blanche » a été retrouvé mort dans les archives de Radio Valcroze, quelques minutes après sa dernière intervention à l’antenne.',
      byline: 'Par Hélène Faure',
      paras: [
        'Des milliers d’auditeurs l’ont entendu jusqu’à 23 h 44. Puis le silence. Selon nos informations, un technicien de nuit de la station a été placé en **garde à vue à 2 h 10** : ses empreintes figureraient sur l’arme, la statuette du « Micro d’or ».',
        'Le directeur de la radio, Olivier Castaing, se dit « effondré » : « Je l’écoutais encore à la Brasserie du Théâtre à 23 h 30. Il était en grande forme. »',
        'La garde à vue, prolongée, doit prendre fin samedi à 18 h.'
      ]
    },
    clue: c1('Toute la ville croit que Royer parlait encore à 23 h 44 ; Castaing se place lui-même à la brasserie à 23 h 30 ; la garde à vue expire à 18 h.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Fiche du « Micro d’or »', support: 'Inventaire de la radio, note de la régie',
    content: {
      org: 'RADIO VALCROZE — INVENTAIRE', ref: 'Objet n° 2019-01', title: 'TROPHÉE « MICRO D’OR » DES RADIOS LOCALES (2019)',
      sections: [
        { h: 'Description', p: ['Statuette de bronze représentant un micro ancien, hauteur 31 cm, **2,3 kg**. **Socle carré de 9 cm de côté**, en marbre noir, aux arêtes vives.', 'Remise à Damien Royer le 14 juin 2019 par le directeur, Olivier Castaing.'] },
        { h: 'Emplacement', p: ['Habituellement dans la vitrine du studio A.', 'Note de la régie, vendredi 20/11 : « **16 h : Léo Garnier porte la statuette du studio A aux archives**, à la main, pour la photo du site lundi. Posée sur l’étagère du fond. »'] }
      ],
      sign: 'S. Brunel (inventaire)'
    },
    clue: c1('Le socle est un carré de 9 cm aux arêtes vives ; Garnier a manipulé la statuette à 16 h, ce qui explique ses empreintes.', 'Fragilise l’accusation contre Garnier.')
  },
  {
    id: 'A13', act: 1, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'form', title: 'Fiche de prise en charge à l’IML', support: 'Formulaire de l’institut médico-légal',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE VALCROZE', ref: 'Dossier 26-311 — réception du corps',
      fields: [
        ['Défunt', 'ROYER Damien'],
        ['Arrivée à l’IML', '21/11/2026 — 3 h 40'],
        ['Médecin légiste', 'Dr Claire MOREL (examen en appel vidéo avec le groupe crime, cet après-midi)'],
        ['Vêtements', 'Chemise, pull, pantalon : sous scellé.'],
        ['Poches', 'Non vidées : à inventorier pendant l’examen (badge, objets).'],
        ['Observations', 'Une plaie de la tête, côté gauche. Pas d’autre lésion visible.']
      ],
      sign: 'Dr C. Morel', stamp: 'IML DE VALCROZE'
    },
    clue: c1('Poches à inventorier ; une seule plaie ; autopsie en appel vidéo.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Journal de la console de la régie technique', support: 'Extraction du journal de la console',
    content: {
      org: 'RÉGIE TECHNIQUE — CONSOLE PRINCIPALE', title: 'ACTIONS ENREGISTRÉES — POSTE DE NUIT (L. GARNIER) — 20/11/2026',
      intro: 'Chaque réglage fait à la main sur la console est horodaté. La console est au rez-de-chaussée.',
      cols: ['Heure', 'Action'],
      rows: [
        ['22:58:10', 'Réglage du niveau du studio B (préparation du flash)'],
        ['23:00:02', 'Bascule de l’antenne sur le studio B'],
        ['23:02:12', 'Correction du niveau du micro du studio B'],
        ['23:04:30', 'Contrôle de l’émetteur'],
        ['23:06:40', 'Bascule de l’antenne sur la lecture du magazine'],
        ['23:08:50', 'Réglage de l’égaliseur'],
        ['23:12:05', 'Contrôle de l’émetteur'],
        ['23:19:20', 'Contrôle de l’émetteur'],
        ['23:44:20', 'Acquittement de l’alarme « silence antenne »']
      ],
      notes: ['Aucune action entre 23:12:05 et 23:19:20.']
    },
    clue: c1('Garnier est à sa console à 23:04:30 et 23:06:40 : il ne peut pas être aux archives (3 min) à 23 h 06. Il s’absente entre 23:12 et 23:19.', 'Garnier n’a pas pu frapper à 23 h 06.')
  }
];
