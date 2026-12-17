// La Servante — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes) => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy: 'Ouverture de l’acte II (verrou 0150).' });
const PJ = 'POLICE JUDICIAIRE — ANTENNE DE MONTVERNE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'A', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport médico-légal',
    content: {
      org: 'CHU DE MONTVERNE — INSTITUT MÉDICO-LÉGAL', ref: 'Dossier IML 26-0412 — Autopsie de M. Bertrand LESCURE', title: 'RAPPORT D’AUTOPSIE',
      meta: [['Médecin légiste', 'Dr Aurore Lemaire'], ['Date de l’examen', '22/11/2026, 15 h 00'], ['Requérant', 'Parquet de Montverne']],
      sections: [
        { h: '1. Cause du décès', p: ['**Fracture du crâne** en région occipitale : enfoncement rectangulaire de **12 cm sur 7 cm**, à bords nets. Lésion produite par un **objet lourd** (plus de 10 kg), à face plane et arêtes vives, porté **par-derrière, de haut en bas**. Mort quasi immédiate.'] },
        { h: '2. Absence de lésions de chute', p: ['Aucune fracture des poignets, des avant-bras, des genoux ni du bassin. Aucune lésion du visage. Une chute de 3,50 m sur du béton aurait laissé des lésions d’appui : **il n’y en a aucune**. La plaie occipitale est l’unique blessure.'] },
        { h: '3. Marques de sangle', p: ['Deux bandes de compression horizontales de 5 cm de large, sous les aisselles et en travers du torse, **sans réaction vitale** : elles ont été faites **après la mort**. Fibres de polyester orange dans les plis de la chemise.'] },
        { h: '4. Datation', p: ['Contenu gastrique (champagne, petits fours pris vers 22 h 55 selon les témoins) : décès survenu **entre 23 h et 0 h 30 environ**.'] },
        { h: '5. Mensurations et toxicologie', p: ['Taille : 1,82 m. **Poids : 81 kg.** Alcoolémie : 0,2 g/L. Aucun médicament ni stupéfiant.'] }
      ],
      sign: 'Dr A. Lemaire, médecin légiste'
    },
    clue: c2('Mort par un coup d’objet lourd (12 × 7 cm) porté par-derrière, entre 23 h et 0 h 30 ; aucune chute ; corps sanglé après la mort ; poids 81 kg.', 'La chute accidentelle.')
  },
  {
    id: 'B02', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Analyse des traces relevées sur la veste de la victime', support: 'Rapport du laboratoire de police scientifique',
    content: {
      org: 'LABORATOIRE DE POLICE SCIENTIFIQUE — MONTVERNE', ref: 'Rapport n° LPS 26-2207 — Veste de M. Lescure (scellé IML 4)', title: 'RAPPORT D’ANALYSE',
      meta: [['Expert', 'Ingénieur Théo Marchal'], ['Date', '23/11/2026']],
      sections: [
        { h: '1. Poussière grise', p: ['Limaille et oxyde de **fonte grise**.'] },
        { h: '2. Graisse noire', p: ['Graisse au graphite de marque **Graphitex 2**.'] },
        {
          h: '3. Comparaison avec les prélèvements faits dans le théâtre', p: ['Prélèvements réalisés le 22/11 aux quatre niveaux de la cage de scène :'],
          table: {
            cols: ['Niveau', 'Poussières', 'Graisses'],
            rows: [
              ['Gril', 'Poussière de bois, plâtre', 'Aucune'],
              ['Galerie de chargement', '**Limaille de fonte grise**', '**Graphitex 2** (rails de guidage des cages de contrepoids)'],
              ['Plateau', 'Poussière de bois, cire', 'Aucune'],
              ['Dessous de scène', 'Sciure, poussière de béton', 'Huile de machine (vérins des trappes)']
            ]
          }
        },
        { h: '4. Conclusion', p: ['Les traces de la veste correspondent uniquement à la **galerie de chargement**. Le dos de la victime est resté en contact prolongé avec son plancher.'] }
      ],
      sign: 'T. Marchal'
    },
    clue: c2('La victime est restée longtemps couchée sur le dos sur la galerie de chargement.', 'Le dessous de scène comme lieu de la mort.')
  },
  {
    id: 'B03', act: 2, profile: 'terrain', duo: 'A', type: 'pv', title: 'Constatations sur la galerie de chargement', support: 'Procès-verbal de constatations',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0331 — Affaire LESCURE', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Lundi 23 novembre 2026, 9 h'], ['Rédacteur', 'Capitaine Élise Faure, OPJ'], ['Lieu', 'Cage de scène, galerie de chargement côté jardin']],
      paras: [
        'Sur le plancher de la galerie de chargement, côté jardin, une zone d’environ 1 m² paraît fraîchement lavée. Le **luminol** y révèle une large réaction, ainsi que des projections sur la rambarde : du sang a coulé ici en abondance.',
        'La **cage de contrepoids de la porteuse 14** contient **28 gueuses**. La porteuse 14 est en position haute, sa corde de commande bloquée par le frein.',
        'Sur le tube de la porteuse 14 reste nouée une **sangle de levage orange**, coupée net au cutter.',
        'Le râtelier des gueuses libres, contre le mur de la galerie, en contient **33**.',
        'Chaque gueuse porte, venu de fonte, le chiffre de son poids.'
      ],
      sign: 'Cne É. Faure'
    },
    clue: c2('Lieu du coup : la galerie de chargement, côté jardin. La cage de la porteuse 14 contient 28 gueuses ; le râtelier n’en contient plus que 33 ; une sangle orange sur la porteuse 14.', '—')
  },
  {
    id: 'B04', act: 2, profile: 'archives', trio: 'terrain', duo: 'B', type: 'book', title: 'Cahier de cintrerie : feuille de charge du « Roi d’hiver »', support: 'Cahier tenu par le machiniste-cintrier',
    content: {
      title: 'Cahier de cintrerie — Théâtre de la Licorne',
      edition: 'Feuille de charge du « Roi d’hiver » — tenue par M. Guérin — mise à jour du samedi 21/11/2026, 18 h',
      intro: 'Chaque porteuse est équilibrée par des gueuses de fonte glissées dans sa cage de contrepoids. **Une gueuse pèse 13,5 kg** et mesure 40 × 12 × 7 cm. Le poids des gueuses doit égaler celui de la porteuse et de sa charge : toute charge ajoutée à une porteuse exige le même poids de gueuses dans sa cage.',
      cols: ['N°', 'Porteuse', 'Gueuses', 'Poids des gueuses', 'Observations'],
      rows: [
        ['8', 'Frise 1', '4', '54 kg', '—'],
        ['9', 'Lumière 1 (projecteurs)', '16', '216 kg', '—'],
        ['10', 'Toile de fond « forêt »', '7', '94,5 kg', '—'],
        ['11', 'Lustre du roi', '10', '135 kg', '—'],
        ['12', 'Lumière 2', '14', '189 kg', '—'],
        ['13', 'Frise 2', '4', '54 kg', '—'],
        ['14', 'Rideau de neige (acte III)', '22', '297 kg', 'Descend à l’aplomb du bord avant de la trappe 3. Incident du 12/11 : à surveiller.'],
        ['15', 'Cyclorama', '9', '121,5 kg', '—'],
        ['16', 'Lumière 3', '12', '162 kg', '—']
      ],
      table2: {
        title: 'Stock de gueuses libres (râtelier de la galerie de chargement)',
        cols: ['Date', 'Heure', 'Gueuses', 'Visa'],
        rows: [['21/11/2026', '18:00', '40', 'M. G.'], ['21/11/2026', '23:00 (contrôle d’après-spectacle)', '40', 'M. G.']]
      },
      footer: 'Aucune modification de charge n’a été inscrite après le samedi 21/11, 18 h.'
    },
    clue: c2('La porteuse 14 portait 22 gueuses ; une gueuse pèse 13,5 kg (40 × 12 × 7 cm) ; le râtelier en comptait 40. Calcul : 6 gueuses ajoutées = 81 kg ; une 7e manque.', '—')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Yasmine Tazi, ingénieure du son', support: 'Procès-verbal d’audition de témoin',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0332 — Audition de témoin', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 8 h 30'], ['Témoin', 'Mme Yasmine TAZI, 31 ans, ingénieure du son'], ['Enquêteur', 'Cne É. Faure']],
      qa: [
        ['Comment fonctionne votre enregistreur ?', 'C’est un enregistreur multipiste autonome, sur batterie, dans la régie son. Une piste par micro. **J’ai lancé l’enregistrement à 19 h 30 pile**, à l’horloge de la console. Le **timecode du fichier démarre à 00:00:00** au lancement.'],
        ['Et les micros HF ?', 'À 19 h 15, j’ai mis des **piles neuves** dans tous les émetteurs. Autonomie : **6 h 40**, je l’ai vérifiée cent fois. Le HF 4, c’est celui de Bertrand pour le discours. Il l’a gardé à la ceinture, il oubliait toujours de me le rendre.'],
        ['Pourquoi l’enregistreur tournait-il encore la nuit ?', 'Je laisse toujours tourner après une première. J’enregistre le théâtre vide pour une installation sonore. Personne ne le savait. La régie son est fermée à clé ; je suis la seule à avoir la clé. Je suis partie à 23 h 12.'],
        ['Qu’avez-vous entendu en réécoutant ?', 'Je ne l’ai écouté qu’une fois. Je vous ai remis la transcription de la piste 4. Je n’ai pas pu aller au bout.']
      ],
      sign: 'Lu et approuvé — Y. Tazi'
    },
    clue: c2('Enregistrement lancé à 19 h 30 pile, timecode à 00:00:00 ; piles HF neuves à 19 h 15, autonomie 6 h 40.', '—')
  },
  {
    id: 'B06', act: 2, profile: 'scientifique', duo: 'B', type: 'audio', title: 'Enregistrement de la piste HF 4 (micro de Bertrand Lescure)', support: 'Transcription de l’enregistrement multipiste',
    content: {
      ref: 'Enregistreur multipiste de la régie son — fichier LICORNE_211126 — piste 4 (émetteur HF n° 4). Les repères entre crochets sont les **timecodes du fichier** (heures:minutes:secondes depuis le lancement).',
      lines: [
        { sp: '[03:35:10] Bertrand Lescure', t: '… Raphaël, c’est toi qui fermes la boutique. (applaudissements)' },
        { sp: '[03:54:02] Bertrand Lescure', t: '(au téléphone) Oui. Merci. … Je monte, tout à l’heure. Tu sais où me trouver. Comme autrefois.' },
        { sp: '[04:05:30] —', t: 'Pas dans un escalier métallique. Longue montée. Respiration de plus en plus forte.' },
        { sp: '[04:09:15] Bertrand Lescure', t: 'Tu es venu. … Tu as relu ce que je t’ai écrit ? (voix d’homme, éloignée du micro, inaudible)' },
        { sp: '[04:10:40] Bertrand Lescure', t: 'Non. Lundi, onze heures. Il le mérite. Tu le sais mieux que personne. (voix d’homme, inaudible, plus forte)' },
        { sp: '[04:11:01] Bertrand Lescure', t: 'Je n’ai plus rien à te dire. (pas sur un plancher de bois, qui s’éloignent)' },
        { sp: '[04:11:07] —', t: 'Choc métallique sourd, très fort. Chute d’un corps sur un plancher de bois. Plus aucune voix.' },
        { sp: '[04:12:30] —', t: 'Pas rapides sur le plancher, puis dans l’escalier métallique. Silence.' },
        { sp: '[04:59:10] —', t: 'Le ronflement de la ventilation s’arrête net. Silence complet.' },
        { sp: '[06:05:12] —', t: 'Long grincement métallique, aigu, venu d’en bas. Claquement d’une porte lourde.' },
        { sp: '[06:10:20] —', t: 'Pas sur le plancher, tout près du micro. Deux voix d’homme, chuchotées, inaudibles. Bruits de fonte qu’on manipule : six fois.' },
        { sp: '[06:10:30] Voix d’homme (chuchotée)', t: 'La 14. Doucement, la 14…' },
        { sp: '[06:10:40 → 06:18:00] —', t: 'Frottement continu d’une corde dans une poulie. Le son de la salle se rapproche peu à peu.' },
        { sp: '[06:19:05] —', t: 'Glissement, puis un choc mat, plus bas.' },
        { sp: '[06:20:10] —', t: 'Frottement d’une allumette.' },
        { sp: '[06:25:00] —', t: 'Fin du signal : pile de l’émetteur HF 4 épuisée.' }
      ],
      voices: { 'Bertrand Lescure': { pitch: 0.85, rate: 0.95 } }
    },
    clue: c2('Le coup à 04:11:07 (23 h 41 min 07 s) ; coupure du courant à 04:59:10 (0 h 29) ; grincement de la porte du quai à 06:05:12 (1 h 35) ; six gueuses chargées et descente « par la 14 » ; allumette à 06:20:10 (1 h 50).', '—')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Raphaël Duroc', support: 'Procès-verbal d’audition',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0333 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 9 h 30'], ['Personne entendue', 'M. Raphaël DUROC, 52 ans, régisseur général'], ['Enquêteur', 'Cne É. Faure']],
      qa: [
        ['Votre nuit ?', 'J’étais en régie lumière jusqu’à minuit et demi : j’enregistrais la console, je préparais la représentation de dimanche. Gilles Arbogast est passé me voir vers minuit, on a parlé de Paris. J’ai crié « Je ferme ! » sur le plateau, personne n’a répondu : je croyais Bertrand parti. Alarme de la façade, coupure générale, et sortie par les artistes à 0 h 31 avec Gilles.'],
        ['Ensuite ?', 'Le Cénacle jusqu’à la fermeture, à 1 h. **Puis je suis rentré chez moi à pied, à 1 h 10, et je me suis couché. Je ne suis pas revenu au théâtre.**'],
        ['La porte du quai ?', 'Il n’y a que deux clés, celle de Bertrand et la mienne. **Ma clé ne quitte jamais mon trousseau.**'],
        ['La servante ?', 'Elle est sur le circuit de sécurité : quand je coupe le général, elle reste allumée. Quelqu’un l’a débranchée à la main.']
      ],
      sign: 'Lu et approuvé — R. Duroc'
    },
    clue: c2('Duroc dit être rentré chez lui à 1 h 10 sans revenir ; sa clé du quai ne quitte jamais son trousseau ; la servante ne s’éteint pas avec la coupure générale.', '—')
  },
  {
    id: 'B08', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Seconde audition de Gilles Arbogast', support: 'Procès-verbal d’audition',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0334 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 10 h'], ['Personne entendue', 'M. Gilles ARBOGAST'], ['Enquêteur', 'Cne É. Faure']],
      qa: [
        ['L’appel de 23 h 24 ?', 'Bon. Je l’ai appelé pour le féliciter, une minute. Il m’a dit qu’il montait saluer sa poutre.'],
        ['Le code 09 à 23 h 31 ?', 'C’était moi. J’avais oublié mon écharpe en loge 2. Je suis entré par les artistes. Je ne suis pas monté. J’ai rejoint Raphaël en régie, et on est sortis ensemble à 0 h 31.'],
        ['Ensuite ?', 'Le Cénacle avec Raphaël jusqu’à la fermeture. **Puis je suis rentré directement à l’hôtel du Lion d’Or, vers 1 h 15. Je ne suis pas ressorti.**'],
        ['Saviez-vous qu’il était encore là-haut ?', 'Non. Je pensais qu’il était redescendu depuis longtemps.']
      ],
      sign: 'Lu et approuvé — G. Arbogast'
    },
    clue: c2('Arbogast reconnaît l’appel et l’entrée de 23 h 31 ; il dit être rentré à l’hôtel à 1 h 15.', '—')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'table', title: 'Journal de la console lumière et de la centrale technique', support: 'Extraction des journaux de la régie',
    content: {
      org: 'THÉÂTRE DE LA LICORNE — CENTRALE TECHNIQUE', title: 'Journaux du samedi 21/11 22:50 au dimanche 22/11 08:10',
      cols: ['Heure', 'Appareil', 'Événement'],
      rows: [
        ['22:52', 'Console lumière', 'Fin de conduite (mémoire 214 « Salut »)'],
        ['23:04', 'Console lumière', 'Mémoire 300 « Discours »'],
        ['23:15', 'Porte de communication', 'Verrouillage (code régie)'],
        ['23:40', 'Console lumière', 'Enregistrement du spectacle « ROI_HIVER_v12 » (session R. DUROC)'],
        ['23:43', 'Console lumière', 'Enregistrement du spectacle « ROI_HIVER_v13 » (session R. DUROC)'],
        ['00:27', 'Console lumière', 'Arrêt'],
        ['00:28', 'Alarme de la façade', 'Mise en service (code régie)'],
        ['00:29', 'Tableau général', 'Coupure générale (clé de commande). Circuit de sécurité maintenu : blocs de secours et prise de la servante.'],
        ['08:05', 'Alarme de la façade', 'Mise hors service (code direction, en présence de la police)']
      ],
      notes: [
        'La console ne peut être enregistrée que **depuis son pupitre, en régie**.',
        'L’alarme de la façade n’a détecté **aucune ouverture ni intrusion** entre 0 h 28 et 8 h 05. Les exutoires de désenfumage n’ont pas été ouverts.',
        'La porte du quai n’est reliée à aucun journal.'
      ]
    },
    clue: c2('Duroc est en régie à 23 h 40 et 23 h 43 ; coupure générale à 0 h 29 (la servante reste alimentée) ; la façade et les exutoires sont restés fermés.', 'Duroc pour le coup lui-même (régie à 4 min de la galerie).')
  },
  {
    id: 'B10', act: 2, profile: 'archives', trio: 'interrogatoire', duo: 'A', type: 'press', title: 'Article de 1987 : « La Licorne en flammes : un mort »', support: 'Page de journal ancienne, archives du théâtre',
    content: {
      masthead: 'L’Écho de Valmaure', date: 'Mercredi 4 mars 1987', issue: 'N° 12 406 — 4,20 F', kicker: 'VALMAURE — DRAME',
      headline: 'La Licorne en flammes : un mort',
      standfirst: 'Un incendie a ravagé hier après-midi la scène du Théâtre de la Licorne, en pleine répétition. Un jeune auteur de la troupe a péri dans les loges.',
      photo: { ill: 'incendie', caption: 'La scène de la Licorne au matin, vue depuis la salle.' },
      byline: 'Par Robert Faye',
      paras: [
        'Il était 16 h 20, mardi, quand un projecteur a mis le feu au rideau de fond. En quelques minutes, la scène, les cintres et les loges étaient en flammes. Le souffleur Jean-Baptiste Corvin, 39 ans, a fait évacuer la salle. Le jeune comédien Bertrand Lescure, 23 ans, a été brûlé aux mains en tentant de rejoindre les loges.',
        'On n’a pu sauver **Simon Vidal, 29 ans**, auteur et comédien de la troupe, seule victime de l’incendie. Sa première pièce, un drame en vers sur un roi qui refuse de voir venir le printemps, était en répétition et devait être créée en mai.',
        '« Simon écrivait la nuit, sur des cahiers d’écolier. Il ne gardait jamais de double », confie, effondré, Gilles Arbogast, 24 ans, secrétaire de la troupe.'
      ],
      sidebar: { h: 'Un texte perdu ?', paras: ['La pièce de Simon Vidal n’existait, dit-on, qu’en un seul manuscrit. On le croit détruit. Le bureau du secrétariat, à l’étage de l’administration, a pourtant été épargné par les flammes.'] }
    },
    clue: c2('Le seul mort de l’incendie de 1987 est Simon Vidal, auteur d’un drame en vers sur un roi qui refuse le printemps. Arbogast était le secrétaire de la troupe ; le secrétariat n’a pas brûlé.', '—')
  },
  {
    id: 'B11', act: 2, profile: 'terrain', duo: 'A', type: 'letter', title: 'Notes manuscrites trouvées dans le bureau de Bertrand Lescure', support: 'Feuillet manuscrit sur le sous-main',
    content: {
      ref: 'Perquisition du bureau de direction, 23/11/2026 — feuillet sous le sous-main',
      lines: [
        'Lundi 23 — 11 h, conférence de presse au foyer.',
        'Ce texte n’est pas de celui dont le nom est sur l’affiche.',
        'Il est de celui que l’incendie nous a pris,',
        'le seul d’entre nous qui n’en est pas sorti.',
        'Lui rendre son nom. Lui rendre ses droits. Prévenir sa sœur, à Lyon.',
        'Montrer le cahier de J.-B.',
        '— — —',
        'Ordinateur : son nom, puis l’année où nous l’avons perdu.'
      ]
    },
    clue: c2('Le vrai auteur est le mort de l’incendie ; règle du mot de passe de l’ordinateur.', '—')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'B', type: 'map', title: 'Coupe de la cage de scène, côté jardin', support: 'Plan technique annoté',
    content: {
      ref: 'Théâtre de la Licorne — coupe longitudinale de la cage de scène, plan de machinerie',
      ill: 'cintres',
      notes: [
        'La **galerie de chargement** court le long du mur côté jardin. On y charge et décharge les gueuses dans les cages de contrepoids. Le râtelier des gueuses libres y est fixé.',
        'Chaque porteuse peut être manœuvrée depuis le plateau (corde de commande et frein) ou depuis la galerie.',
        'La **porteuse 14** est un tube d’acier de 12 m ; en position basse, elle s’arrête à 1 m du plancher, à l’aplomb du bord avant de la **trappe 3**.',
        'La trappe 3 s’ouvre depuis le plateau avec la clé carrée ; dessous, une chute de 3,50 m jusqu’au béton.',
        'Si l’on accroche une charge à une porteuse sans ajouter le même poids dans sa cage, la porteuse tombe ; si l’on retire la charge sans retirer les gueuses, elle remonte en butée.'
      ],
      table: { cols: ['Niveau', 'Hauteur par rapport au plateau', 'Accès'], rows: [['Gril (poutre de 1872)', '+18 m (6 étages)', 'Échelle depuis la galerie'], ['Galerie de chargement', '+14,5 m (5 étages)', 'Escalier de fer'], ['Plateau', '0', '—'], ['Dessous de scène', '−3,5 m (1 étage)', 'Escalier du dessous']] }
    },
    clue: c2('La galerie de chargement est à 5 étages au-dessus du plateau ; la porteuse 14 descend juste au-dessus de la trappe 3 ; une porteuse délestée remonte en butée.', '—')
  },
  {
    id: 'B13', act: 2, profile: 'archives', trio: 'scientifique', duo: 'B', type: 'courrier', title: 'Lettre d’avertissement de Bertrand Lescure à Malo Guérin', support: 'Courrier dactylographié, copie trouvée au bureau',
    content: {
      from: ['THÉÂTRE DE LA LICORNE', 'La direction', 'Place du Marché-aux-Grains — Valmaure'], to: ['Monsieur Malo GUÉRIN', 'Machiniste-cintrier', 'Remise en main propre'],
      place: 'Valmaure', date: 'le 13 novembre 2026', subject: 'Objet : avertissement',
      body: ['Monsieur,', 'Le jeudi 12 novembre à 18 h 30, en pleine répétition de l’acte III, la porteuse 14 est descendue de deux mètres sans commande, à quelques centimètres de Mme Varenne. La cage était mal équilibrée et le frein n’avait pas été vérifié.', 'Ceci constitue un **avertissement**. Au prochain incident, je me verrai contraint d’engager une procédure de licenciement.', 'Veuillez agréer, Monsieur, mes salutations distinguées.'],
      sign: 'Bertrand Lescure, directeur'
    },
    clue: c2('Malo a reçu un avertissement après l’incident de la porteuse 14.', '—'),
    redHerring: 'Donne un mobile à Malo, disculpé par le Moderne (C10).'
  },
  {
    id: 'B14', act: 2, profile: 'archives', trio: 'interrogatoire', duo: 'A', type: 'letter', title: 'Lettre d’Inès Varenne glissée sous la porte du bureau', support: 'Lettre manuscrite',
    content: {
      ref: 'Trouvée sur le sol du bureau de direction, derrière la porte, le 23/11/2026',
      lines: ['Monsieur le directeur,', 'Vous m’avez retiré Paris par la bouche de mon agent,', 'sans même me regarder.', 'Je ne jouerai plus Sélène après dimanche.', 'Ma démission est jointe.', 'Vous finirez seul sur votre scène vide.', 'Inès Varenne — samedi, 23 h 20']
    },
    clue: c2('Inès est revenue déposer sa démission ; elle en voulait à Lescure.', '—'),
    redHerring: 'La dernière phrase semble une menace ; Inès est au Moderne à 23 h 41 (C10).'
  },
  {
    id: 'B15', act: 2, profile: 'scientifique', duo: 'A', type: 'report', title: 'Examen de la bougie, de la servante et de la trappe 3', support: 'Rapport de l’identité judiciaire',
    content: {
      org: 'IDENTITÉ JUDICIAIRE DE MONTVERNE', ref: 'Rapport IJ 26-0918 — Affaire LESCURE', title: 'RAPPORT D’EXAMEN',
      meta: [['Technicien', 'Brigadier-chef L. Aubry'], ['Date', '23/11/2026']],
      sections: [
        { h: '1. Bougie', p: ['Mèche d’origine intacte au moment de l’allumage : bougie **neuve**. Couronne de cire régulière : elle a brûlé **sans être déplacée**. Combustion vérifiée au laboratoire sur une bougie de la même boîte : 3,5 cm par heure.'] },
        { h: '2. Allumette', p: ['Une allumette de carton brûlée, à 10 cm de la bougie. Elle provient d’une **pochette publicitaire du bar Le Cénacle**. La pochette n’a pas été retrouvée.'] },
        { h: '3. Servante', p: ['Fiche arrachée de la prise de sécurité. Ampoule en état de marche. Fiche et interrupteur **essuyés** : aucune empreinte.'] },
        { h: '4. Trappe 3', p: ['Verrou ouvert avec la clé carrée (marques fraîches). Aucune trace de sang, de cheveux ou de choc sur les bords de la trappe. Le double de la clé carrée est accroché à sa place, au tableau de régie.'] }
      ],
      sign: 'L. Aubry'
    },
    clue: c2('La bougie neuve a brûlé sur place ; l’allumette vient du Cénacle ; la servante a été débranchée et essuyée ; personne n’est tombé par la trappe.', '—')
  },
  {
    id: 'B16', act: 2, profile: 'archives', trio: 'scientifique', duo: 'A', type: 'courrier', title: 'Convocation au conseil d’administration du lundi 23 novembre', support: 'Courrier de l’association du théâtre',
    content: {
      from: ['ASSOCIATION DU THÉÂTRE DE LA LICORNE', 'Secrétariat du conseil d’administration'], to: ['Mesdames et Messieurs', 'les membres du conseil'],
      place: 'Valmaure', date: 'le 16 novembre 2026', subject: 'Objet : conseil d’administration du lundi 23 novembre 2026, 18 h',
      body: ['Mesdames, Messieurs,', 'Le conseil d’administration se réunira le lundi 23 novembre à 18 h, au foyer. Ordre du jour :', '1. Approbation des comptes de l’exercice. 2. **Révocation du président, M. Stéphane Kerboul**, inscrite à la demande du directeur. 3. **Avis sur la cession de la parcelle du quai** à la société Immovalor (rapporteuse : Mme Mathilde Sorel, pour la ville) — avis défavorable du directeur. 4. Reprise parisienne du « Roi d’hiver ».', 'Veuillez agréer nos salutations distinguées.'],
      sign: 'Le secrétariat du conseil'
    },
    clue: c2('Mobiles de Kerboul (révocation) et de Mme Sorel (parcelle du quai).', '—'),
    redHerring: 'Mobiles de Kerboul et de Mme Sorel, tous deux disculpés (C08, C09).'
  },
  {
    id: 'B17', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Auditions de Stéphane Kerboul, Mathilde Sorel et Jean-Baptiste Corvin', support: 'Procès-verbaux d’audition (extraits)',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0335 à 0337 — Auditions', title: 'PROCÈS-VERBAUX D’AUDITION (EXTRAITS)',
      meta: [['Date', 'Lundi 23 novembre 2026'], ['Enquêteur', 'Lt Hugo Barral']],
      qa: [
        ['M. Stéphane KERBOUL, 61 ans, président de l’association — Votre soirée ?', 'La réception jusqu’à 0 h 15, puis je suis rentré seul chez moi, 12, rue des Tanneurs. Mme Lescure ? **Je ne la connais que comme l’épouse du directeur.**'],
        ['Mme Mathilde SOREL, 47 ans, adjointe à la culture — Votre soirée ?', '**Je suis restée à la réception jusqu’à minuit.** La ville était l’invitante : c’était mon rôle.'],
        ['M. Jean-Baptiste CORVIN, 79 ans, archiviste bénévole — Connaissiez-vous ce texte ?', '**Je l’ai découvert aux premières répétitions, en septembre, comme tout le monde.** Je n’ai rien à en dire.'],
        ['M. CORVIN — Votre soirée ?', 'Le foyer, jusqu’à la fin. Je ne monte plus aux cintres depuis dix ans : ma hanche.']
      ],
      sign: 'Lu et approuvé — S. Kerboul, M. Sorel, J.-B. Corvin'
    },
    clue: c2('Kerboul dit ne connaître Claire que de loin ; Mme Sorel dit être restée jusqu’à minuit ; Corvin dit avoir découvert le texte en septembre.', '—')
  }
];
