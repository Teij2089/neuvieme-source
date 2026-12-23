// Personne n'a sonné — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const BN = 'BRIGADE DE NUIT — VALDORNE';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la cadre de nuit', support: 'Rapport remis à votre équipe',
    content: {
      org: 'HÔPITAL DE LA MISÉRICORDE — VALDORNE', ref: 'Événement grave — 3e étage, chambre 12', title: 'RAPPORT D’ÉVÉNEMENT',
      meta: [['Date', 'Vendredi 12 décembre 2031, 3 h 35'], ['Rédactrice', 'Bérénice CASSAGNE, cadre de nuit'], ['Lieu', 'Troisième étage, chambre 12']],
      paras: [
        'À **3 h 12**, la lampe de la chambre 12 s’allume au tableau. La malade, Mme GARRIGUE, 74 ans, appelle à l’aide. Le tableau garde l’heure.',
        'À 3 h 14, l’infirmière, Leïla HADDADI, entre dans la chambre. Elle y reste **seule**. À 3 h 19, elle appelle le médecin. Pourquoi cinq minutes ?',
        'À 3 h 21, le docteur PEYRAC constate le décès. La malade a une blessure derrière la tête. Le cadre du lit est en métal.',
        'À 23 h 20, plusieurs personnes avaient entendu les deux femmes se disputer. Je rappelle aussi que M. VIGIER, chambre 9, est mort le 9 août, pendant une garde de la même infirmière. **Sa famille disait qu’il avait sonné. Mme HADDADI disait que non.**',
        'Les soixante sonnettes de l’hôpital sont neuves. Je les ai testées moi-même en juin. Elles marchent.'
      ],
      sign: 'B. Cassagne'
    },
    clue: c1('Version officielle : Philomène Garrigue sonne à 3 h 12, donc elle est vivante à 3 h 12. Elle meurt entre 3 h 12 et 3 h 19, seule avec Leïla Haddadi.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Constat du docteur Peyrac', support: 'Formulaire rempli à la main',
    content: {
      org: 'CONSTAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Hôpital de la Miséricorde, 3e étage', hand: true,
      fields: [
        ['Nom et prénom', 'GARRIGUE Philomène, née le 04/03/1957'],
        ['Médecin', 'Dr Anouk Peyrac, interne de garde'],
        ['Heure de l’examen', '3 h 21, chambre 12'],
        ['Position', 'Dans son lit, sur le dos, bordée jusqu’au menton'],
        ['Température', 'Les mains sont très froides. **La fenêtre était ouverte.** Dehors, il fait −4.'],
        ['Heure du décès', '**3 h 12 au plus tôt**, puisqu’elle a sonné. Sans la sonnette, j’aurais dit plus tôt. Beaucoup plus tôt.'],
        ['Traces visibles', 'Une blessure derrière la tête. Un choc, un seul.'],
        ['Obstacle médico-légal', 'OUI — examen complet demandé par la juge, en vidéo']
      ],
      sign: 'Dr A. Peyrac', stamp: 'Miséricorde — garde'
    },
    clue: c1('Le docteur aurait donné une heure bien plus tôt. Elle s’est fiée à la sonnette. Et la fenêtre ouverte brouille la température.', 'Rien seul.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La chambre 12', support: 'Photos prises à 3 h 50',
    content: {
      ref: 'Chambre 12 — photos de la brigade',
      plates: [
        { ill: 'pn_chambre', params: { v: 1 }, caption: 'Le lit. Les draps sont bien tirés, mais **les coins sont pliés n’importe comment**. Une infirmière de nuit ne borde pas un lit comme cela.' },
        { ill: 'pn_chambre', params: { v: 2 }, caption: 'La sonnette de la chambre 12. **Elle est accrochée au mur, à deux mètres du lit.** Le crochet est à hauteur d’homme debout.' },
        { ill: 'pn_chambre', params: { v: 3 }, caption: 'Les pantoufles, rangées sous le lit. **Les semelles sont pleines de peluches blanches**, comme si on avait marché sur du coton.' },
        { ill: 'pn_chambre', params: { v: 4 }, caption: 'La pompe de la perfusion, sur son pied à roulettes. Le tuyau est arraché. L’écran dit : « ARRÊT — tuyau débranché. **Volume passé : 574 ml.** »' }
      ]
    },
    clue: c1('La sonnette est hors de portée du lit, les pantoufles ont marché ailleurs, et la pompe s’est arrêtée à 574 ml.', 'Rien seul : la pompe n’affiche pas l’heure.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan de l’étage et du sous-sol', support: 'Plan de sécurité',
    content: {
      ref: 'Hôpital de la Miséricorde — plan de sécurité', ill: 'pn_plan',
      notes: ['Pas de caméra au troisième étage : la charte des malades l’interdit. La seule caméra du bâtiment surveille la terrasse.', 'La nuit, les portes du couloir restent ouvertes. Seules la lingerie et l’armoire à pharmacie sont fermées à clé. **La porte de la lingerie se referme toute seule.**', 'La trappe à linge est dans le couloir, juste devant le bureau de la cadre. Elle tombe dans la buanderie.'],
      table: { cols: ['Trajet', 'Temps'], rows: [
        ['Couloir → une chambre, le poste de soins, le bureau, la salle de garde ou la lingerie', '1 min'],
        ['Couloir → terrasse, par le monte-lits', '2 min'],
        ['Couloir → atelier technique, par l’escalier de service', '4 min'],
        ['Atelier → buanderie', '1 min'],
        ['Couloir → pavillon des enfants, par la cour', '6 min']
      ] }
    },
    clue: c1('L’escalier de service relie l’atelier au troisième en quatre minutes, sans caméra. Une porte sans numéro sépare la 12 de la 14.', 'Rien seul.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Le couloir et le tableau', support: 'Photos prises à 4 h',
    content: {
      ref: 'Troisième étage — photos de la brigade',
      plates: [
        { ill: 'pn_portes', params: { v: 1 }, caption: 'Le couloir. La chambre 12, une porte **sans numéro**, la chambre 14. Sur la porte du milieu, une petite plaque : « Lingerie ». Autour de la plaque, on voit la marque d’une plaque plus ancienne.' },
        { ill: 'pn_portes', params: { v: 2 }, caption: 'Le tableau des sonnettes, au poste de soins. Une lampe par chambre : 9, 10, 11, 12, 14. **Le tableau montre un numéro. Il ne montre pas d’où l’on a sonné.** Dernier appel : 12, à 3 h 12.' }
      ]
    },
    clue: c1('Le tableau affiche le numéro envoyé par une sonnette. Rien ne prouve que cette sonnette était dans la chambre 12.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Postes, portables et clés', support: 'Feuille affichée au poste de soins',
    content: {
      org: 'HÔPITAL DE LA MISÉRICORDE — ÉQUIPE DE NUIT', title: 'Qui appeler, et qui ouvre quoi',
      intro: 'Nuit du jeudi 11 au vendredi 12 décembre 2031. Depuis un poste intérieur, composez les quatre chiffres.',
      cols: ['Personne', 'Poste intérieur', 'Portable', 'Clés'],
      rows: [
        ['Leïla Haddadi, infirmière', '40 01 (poste de soins)', '06 39 98 40 11', 'Armoire à pharmacie'],
        ['Bérénice Cassagne, cadre', '40 02 (bureau)', '06 39 98 40 12', 'Bureau, armoire à pharmacie'],
        ['Dr Anouk Peyrac, interne', '40 03 (salle de garde)', '06 39 98 40 13', 'Aucune'],
        ['Sidonie Ravenel, lingère', '40 05 (buanderie)', '06 39 98 40 15', '**Lingerie**, buanderie'],
        ['Thibaud Lannoy, technique', '40 06 (atelier)', '06 39 98 40 16', '**Lingerie**, atelier'],
        ['Jocelyn Quintin, brancardier', '40 07 (monte-lits)', '06 39 98 40 17', 'Monte-lits'],
        ['Edmond Maillard, malade', '40 14 (chambre 14)', '—', 'Aucune']
      ],
      notes: ['Chambre 12 : poste 40 12. Pharmacienne de garde, hôpital de Brécy : 03 53 48 22 40.', '**Lingerie : trois clés.** Deux sont en service. La troisième est perdue depuis 1979.']
    },
    clue: c1('Trois clés de la lingerie : Sidonie Ravenel, Thibaud Lannoy, et une clé perdue depuis 1979.', 'Leïla Haddadi, Bérénice Cassagne, le docteur Peyrac, Jocelyn Quintin et Edmond Maillard n’ont pas de clé de la lingerie.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Écoute n° 1 — le monte-lits', support: 'Écoute téléphonique autorisée par la juge',
    content: {
      ref: 'Écoute n° 1 — vendredi 12 décembre 2031, 3 h 52 — du poste 40 07 vers le poste 40 05',
      lines: [
        { sp: 'Jocelyn Quintin', t: 'Sidonie ? C’est Jocelyn. Tu es toute seule ?' },
        { sp: 'Sidonie Ravenel', t: 'Je suis avec quatre cents draps. Parle.' },
        { sp: 'Jocelyn Quintin', t: 'On va me demander où était le lit 10. J’ai dit : à la radio. **À deux heures du matin, la radio est fermée, Sidonie.** Ils vont le voir.' },
        { sp: 'Sidonie Ravenel', t: 'Et il était où, ton lit ?' },
        { sp: 'Jocelyn Quintin', t: 'Là-haut. … **Elle voulait revoir Orion.** Elle a quatre-vingt-dix ans, elle ne la reverra pas l’hiver prochain. On est montés à une heure trente et une. On est redescendus à deux heures quatre. Elle a dit : « Elle n’a pas changé. »' },
        { sp: 'Sidonie Ravenel', t: 'Tu lui as mis une couverture ?' },
        { sp: 'Jocelyn Quintin', t: 'Trois.' },
        { sp: 'Sidonie Ravenel', t: 'Bon. Alors je n’ai rien entendu. Et toi, si on te demande ce que je faisais à deux heures moins le quart… **j’appelais un fournisseur de lessive.**' },
        { sp: 'Jocelyn Quintin', t: 'À deux heures moins le quart ?' },
        { sp: 'Sidonie Ravenel', t: 'C’est une lessive de nuit.' }
      ],
      voices: { 'Jocelyn Quintin': { pitch: 1.0, rate: 1.04 }, 'Sidonie Ravenel': { pitch: 1.04, rate: 1.0 } }
    },
    clue: c1('Jocelyn Quintin n’était pas à la radio : il était sur la terrasse avec la malade du lit 10, de 1 h 31 à 2 h 04. Sidonie Ravenel cache quelque chose, elle aussi.', 'À vérifier : Jocelyn Quintin, avec la caméra de la terrasse.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le livret du service de nuit', support: 'Livret corrigé au crayon par Philomène Garrigue',
    content: {
      title: 'LIVRET DU SERVICE DE NUIT', edition: 'Troisième étage — exemplaire trouvé dans la chambre 12',
      intro: 'Au crayon, en haut : « Lu et corrigé par une ancienne. Quarante et un ans de nuits. P. G. »',
      cols: ['Règle', 'Ce que dit le livret, et ce qu’elle a ajouté'],
      rows: [
        ['1. La sonnette', 'Elle est **toujours à portée de main**, attachée au drap. Au crayon : « Une sonnette au mur, c’est une décoration. »'],
        ['2. Le lit', 'On fait les coins **au carré**, bien serrés. Au crayon : « Quatre plis. Pas trois. »'],
        ['3. La balance', 'Chaque lit pèse son malade, sans arrêt. Vide, il marque 0 kg. Elle sent tout : **même quelqu’un qui dort la fait bouger à chaque respiration.** Au crayon : « La nuit, on coupe ses alarmes. Moi, j’allais les lire. »'],
        ['4. La perfusion', 'La pompe pousse des millilitres (ml) et elle les compte. Si le tuyau s’arrache, **elle s’arrête aussitôt** et garde le total. Au crayon : « Elle ne donne pas l’heure. Mais elle sait compter. Vous aussi. »'],
        ['5. La ronde', 'Une ronde par heure, sans bruit. Au crayon : « Et on remonte les couvertures. Ce n’est pas dans le livret. C’est un oubli. »']
      ],
      table2: { title: 'Quand quelqu’un appelle', cols: ['Temps', 'Ce qu’il se passe'], rows: [['Moins d’une minute', 'Il se rendort content'], ['Trois minutes', 'Il se croit oublié'], ['Jamais', 'Au crayon : « Vérifiez la sonnette avant d’accuser l’infirmière. »']] },
      footer: 'Dernière page, au crayon, souligné deux fois : « Les morts ne sonnent pas. Les vivants non plus, si le fil est coupé. »'
    },
    clue: c1('La sonnette doit être à portée de main ; la balance sent la respiration ; la pompe s’arrête quand le tuyau s’arrache et garde le total.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'La balance du lit 12', support: 'Mémoire du lit de Philomène Garrigue',
    content: {
      org: 'LIT N° 12 — MÉMOIRE DE LA BALANCE', title: 'Nuit du 11 au 12 décembre 2031',
      intro: 'Le lit note son poids chaque fois que quelque chose change. Il note aussi s’il sent bouger.',
      cols: ['Heure', 'Poids', 'Mouvement'],
      rows: [
        ['22:00', '52 kg', 'Oui, sans arrêt'],
        ['23:20', '52 kg', 'Oui, beaucoup'],
        ['00:30', '52 kg', 'Oui, sans arrêt'],
        ['01:29', '0 kg', 'Lit vide'],
        ['01:56', '52 kg', '**Aucun**'],
        ['02:30', '52 kg', '**Aucun**'],
        ['03:00', '52 kg', '**Aucun**'],
        ['03:12', '52 kg', '**Aucun**'],
        ['03:14', '52 kg', 'Quelqu’un touche le lit']
      ],
      notes: ['Une sonnette pressée depuis le lit fait bouger la balance.', 'Les alarmes du lit sont coupées de 22 h à 7 h, pour le calme de l’étage.']
    },
    clue: c1('Le lit est vide de 1 h 29 à 1 h 56. Ensuite, plus aucun mouvement, pas même une respiration. À 3 h 12, personne n’a bougé dans ce lit.', 'La version officielle : à 3 h 12, Philomène Garrigue n’a pas pu sonner.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Leïla Haddadi', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-01 — 12/12/2031, 4 h 05', title: 'AUDITION',
      meta: [['Entendue', 'Leïla HADDADI, 33 ans, infirmière de nuit'], ['Où', 'Au poste de soins. Elle est restée debout.']],
      qa: [
        ['Où étiez-vous quand la sonnette s’est allumée ?', '**Au poste. J’étais au poste.** J’ai vu la lampe, et j’ai couru.'],
        ['Il faut une minute. Vous en avez mis deux.', '… Oui. Deux.'],
        ['Que s’est-il passé dans la chambre ?', 'Elle était bordée. Je lui ai pris la main. Elle était glacée. J’ai refermé la fenêtre. J’ai cherché son pouls. J’ai continué de chercher. **C’était ça, les cinq minutes.** On ne veut pas s’arrêter de chercher.'],
        ['Vous vous êtes disputées, à 23 h 20.', 'Elle me disait : « Monsieur Vigier, au mois d’août, ce n’était pas vous. » Je lui ai demandé de se taire. On m’a déjà dit cela gentiment. Cela n’aide pas. Elle a répondu : **« Je ne suis pas gentille. Je vérifie. »**'],
        ['Que vérifiait-elle ?', 'Je n’ai pas demandé. J’aurais dû demander.']
      ],
      sign: 'L. Haddadi'
    },
    clue: c1('Leïla dit qu’elle était au poste, mais elle a mis deux minutes au lieu d’une. Philomène Garrigue lui répétait qu’elle était innocente de la mort d’août, et disait qu’elle « vérifiait ».', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: '« A-t-il sonné ? »', support: 'Coupure de presse pliée dans le livret',
    content: {
      masthead: 'LE COURRIER DE VALDORNE', date: 'Mardi 12 août 2031', issue: 'n° 14 208', kicker: 'HÔPITAL', headline: 'A-t-il sonné ?',
      standfirst: 'Marceau Vigier, 77 ans, est mort seul, dans la nuit de vendredi à samedi, chambre 9. Sa famille ne comprend pas.', byline: 'Ida Castelnau',
      paras: [
        '« Mon père tenait encore la sonnette dans sa main, dit sa fille. Il a forcément appelé. » L’infirmière de garde, elle, n’a rien vu au tableau et n’a rien entendu.',
        'L’hôpital rappelle que toutes ses sonnettes ont été changées en juin. « **Soixante sonnettes neuves, 28 800 euros**, testées une par une », précise la cadre de nuit.',
        'Le responsable technique, Thibaud Lannoy, était alors en congé. « Je l’ai appris **en Corse, sur la plage**, nous écrit-il. Cela m’a gâché mes vacances. »',
        'L’enquête interne n’a trouvé aucune panne. Reste une question, et une infirmière à qui personne n’a rien dit, mais que tout le monde regarde.'
      ],
      sidebar: { h: 'Le 9 août', paras: ['La chambre 9 est vide depuis. On n’y met plus personne.', 'Une inspectrice viendra vendredi 12 décembre, à 9 h.'] }
    },
    clue: c1('Un malade est mort en août, chambre 9, la sonnette à la main. Soixante sonnettes neuves ont coûté 28 800 €. Thibaud Lannoy dit qu’il était en Corse. Une inspectrice est attendue ce matin à 9 h.', 'Rien seul.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'La feuille de perfusion', support: 'Feuille accrochée au pied du lit 12',
    content: {
      org: 'CHAMBRE 12 — FEUILLE DE PERFUSION', title: 'Mme Garrigue — nuit du 11 au 12 décembre',
      intro: 'Une poche d’eau et de sel, un litre. La pompe est remise à zéro à chaque nouvelle poche.',
      cols: ['Heure', 'Réglage de la pompe', 'Signature'],
      rows: [
        ['22:00', 'Nouvelle poche. Compteur à 0. **3 ml par minute.**', 'L. H.'],
        ['00:00', 'Réglage de nuit : **2 ml par minute.**', 'L. H.'],
        ['04:00', 'Prochain contrôle', '—']
      ],
      notes: ['Aucun autre réglage dans la mémoire de la pompe.', 'Au crayon, en bas : « Elle me suit partout. Je l’ai appelée Ginette. P. G. »']
    },
    clue: c1('De 22 h à minuit : 3 ml par minute. Après minuit : 2 ml par minute. Avec le total de la pompe, on peut retrouver l’heure où elle s’est arrêtée.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Thibaud Lannoy', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-02 — 12/12/2031, 4 h 20', title: 'AUDITION',
      meta: [['Entendu', 'Thibaud LANNOY, 47 ans, responsable technique'], ['Où', 'Salle de garde. Il vous a fait un café. Il était bon.']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'En bas, à l’atelier. J’ai regonflé les roues des lits, avec le compresseur. **De minuit cinquante à trois heures, sans arrêt.** Ça fait un bruit de tracteur, tout le sous-sol peut vous le dire.'],
        ['Et à 3 h 12 ?', 'Ici même ! La machine à café était en panne. Le docteur Peyrac était assise là où vous êtes. On a vu la lampe du couloir s’allumer tous les deux.'],
        ['Les sonnettes marchent-elles bien ?', 'Elles sont neuves. Une sonnette, c’est un bouton et une pile. Même moi, j’y arrive.'],
        ['Vous connaissiez Mme Garrigue ?', 'Tout le monde l’adorait. Elle m’appelait « le petit de la technique ». J’ai quarante-sept ans. [Il rit. Puis il essuie la table, qui est propre.]']
      ],
      sign: 'T. Lannoy'
    },
    clue: c1('Thibaud Lannoy dit que son compresseur a tourné sans arrêt de 0 h 50 à 3 h. À 3 h 12, il était en salle de garde avec le docteur Peyrac.', 'Il n’a pas pu sonner lui-même à 3 h 12.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Le carnet des sonnettes', support: 'Pages du carnet de Philomène Garrigue',
    content: {
      ref: 'Carnet à spirale, trouvé sous l’oreiller — neuf nuits',
      lines: [
        '3 décembre. On m’a opérée d’une hanche, pas des oreilles. Je m’ennuie. Je vais donc vérifier les sonnettes.',
        '5 décembre. Ch. 10 : sonne. Ch. 11 : sonne une fois sur deux. Ch. 14 : sonne en sol, d’après M. Maillard. **Ch. 9 : rien. Trois essais. Rien.**',
        '7 décembre. La petite Haddadi va dans la 9 toutes les nuits. Elle croit que personne ne le sait. Elle s’assoit et elle attend que ça sonne. Mon Dieu. J’ai fait la même chose, pendant un an, devant une autre porte.',
        '9 décembre. Sous la sonnette de la 9, il y a une étiquette grattée. On lit encore la fin d’un mot : « …CACIAS ». **Des sonnettes neuves n’ont pas d’anciennes étiquettes.**',
        '11 décembre. J’ai prévenu la cadre, à minuit et demi. Je donne ce carnet à l’inspectrice demain, à 9 h. Avant, je veux vérifier une dernière chose. Celle-là n’est pas pour l’hôpital. Elle est pour moi.'
      ]
    },
    clue: c1('Philomène Garrigue testait les sonnettes. Celle de la chambre 9 est muette, et elle porte une vieille étiquette. Elle voulait tout donner à l’inspectrice à 9 h. Elle avait prévenu la cadre.', 'Rien seul.')
  }
];
