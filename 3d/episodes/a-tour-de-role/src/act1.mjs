// À tour de rôle — enveloppe 1 : quatorze pièces.
const E1 = { where: 'Enveloppe 1.', unlockedBy: 'Disponible dès le début.' };

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de l’adjudante Quillard', support: 'Rapport de constatation',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Découverte d’un corps — château de Vireval, tour dite « la Vis »', title: 'RAPPORT DE CONSTATATION',
      meta: [['Date', 'Dimanche 24 juin 2035, 1 h 15'], ['Rédactrice', 'Adjudante Bérengère QUILLARD, en congé, seule sur place'], ['Tenue', 'Fou du roi. J’étais invitée. Je n’ai pas de rechange.']],
      paras: [
        'Le pont-levis a été levé à **20 h**. Il y a dans le château cent vingt invités et quarante bénévoles. Tous sont costumés. Presque tous portent une dague à la ceinture.',
        'À **22 h 31**, M. de Vireval et Mme Lenoir sont montés au chartrier, en haut de la Vis. J’y étais à 22 h 36. Aliette SAUVAN, 67 ans, guide du château, était couchée au nord de la pièce, **derrière l’escalier**. De la porte, on ne la voit pas : il faut faire le tour.',
        'La vitrine est ouverte, sans effraction : la clé est encore dessus. La dague dite « **Miséricorde de Vireval** » a disparu.',
        'J’ai cherché une autre sortie. Il y a une porte, au sud, et un escalier de soixante-douze marches. Au nord, un grand meuble plein de rouleaux. Pas de cheminée. Des archères où un chat ne passerait pas.',
        'La caméra de la salle des gardes filme la seule porte de la tour. De 21 h 46 à 22 h 29, Mme Sauvan y est entrée, et **personne n’est monté derrière elle**. J’ai posé les scellés à 22 h 40. Je note, pour être honnête, qu’on m’entend arriver.'
      ],
      note: 'Ajout à la main : « Sur le palier, un enfant m’a demandé si c’était un vrai mort. J’ai dit oui. Il m’a demandé si j’étais une vraie gendarme. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Une tour, une seule porte filmée, une victime en haut, et personne d’autre. Le corps était derrière l’escalier, près du meuble aux rouleaux.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Premier examen du médecin', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Vireval, nuit du 23 au 24 juin 2035', hand: true,
      fields: [
        ['Nom et prénom', 'SAUVAN Aliette, née le 02/04/1968'], ['Médecin', 'Dr Hector Malzac, médecin légiste'],
        ['Heure de l’examen', '23 h 50. Je suis venu en barque. C’est la seule du château. Elle a coulé au retour, moi non.'],
        ['Heure du décès', 'Entre **21 h 30** et **22 h 20**. Pour la minute, demandez à sa lanterne.'],
        ['Cause', '**Un seul coup**, de face, sous les côtes, à gauche. Elle n’a pas souffert longtemps.'],
        ['Forme de la plaie', 'Un petit **triangle**, très net. Trois bords qui coupent. Je n’en avais jamais vu ailleurs que dans les livres.'],
        ['Main droite', 'Ouverte. Une coupure en travers de la paume. Elle a tendu la main vers la lame.'],
        ['Autour', 'De la craie dans la poche. De la cire sur la manche. Et de la poussière sur les deux épaules, mais pas dans le dos.'],
        ['À revoir', 'Cette main. On ne tend pas la main comme cela pour se défendre. Je vous rappelle en vidéo.']
      ],
      sign: 'Dr H. Malzac', stamp: 'Médecine légale'
    },
    clue: { proves: 'Un seul coup, de face, avec une lame triangulaire qui coupe. La victime avait la main ouverte, tendue vers l’arme.', excludes: 'La chute, le malaise.', ...E1 }
  },
  {
    id: 'A03', act: 1, profile: 'interrogatoire', duo: 'A', type: 'audio', title: 'L’appel de 22 h 33', support: 'Enregistrement du 17',
    content: {
      ref: 'Appel au 17 — samedi 23 juin 2035, 22 h 33 — du 05 36 49 13 84 (château de Vireval)',
      lines: [
        { sp: 'Opérateur', t: 'Gendarmerie, j’écoute.' },
        { sp: 'Amaury de Vireval', t: 'Ici le duc. Pardon. Ici Amaury de Vireval. Aliette est morte. Elle est en haut de la Vis, avec Edwige. Je veux dire : Edwige est vivante.' },
        { sp: 'Opérateur', t: 'Que s’est-il passé, monsieur ?' },
        { sp: 'Amaury de Vireval', t: 'Nous montions chercher la Miséricorde, pour le dessert. On la montre toujours au dessert. La vitrine était vide. J’ai crié « au voleur ». Et puis Edwige a fait le tour de l’escalier, et elle n’a plus rien dit.' },
        { sp: 'Opérateur', t: 'Quelqu’un a pu redescendre avant vous ?' },
        { sp: 'Amaury de Vireval', t: '**Il n’y a qu’un escalier.** Nous l’avons monté de bout en bout. On n’a croisé personne. Et l’on ne peut pas se cacher dans la Vis : c’est un tire-bouchon.' },
        { sp: 'Opérateur', t: 'Je vous envoie une équipe.' },
        { sp: 'Amaury de Vireval', t: 'Vous ne pourrez pas entrer. Le pont est levé, et le treuil est bloqué jusqu’à sept heures. C’est la règle du jeu. [Un temps.] **Nous avons une gendarme ici. Elle est déguisée en bouffon.**' },
        { sp: 'Opérateur', t: 'Passez-la-moi.' }
      ],
      voices: { 'Opérateur': { pitch: 0.88, rate: 1.03 }, 'Amaury de Vireval': { pitch: 0.94, rate: 0.98 } }
    },
    clue: { proves: 'Amaury de Vireval et Edwige Lenoir ont monté l’escalier de bout en bout, à deux, sans croiser personne.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Le château, vu de dessus', support: 'Plan remis aux invités',
    content: {
      ref: 'Plan de la Nuit close — édition 2035 — à rendre avec le costume', draw: 'plan',
      notes: ['La **salle des gardes** est un carrefour : pour aller de la grande salle à la Vis, il faut y passer, sous la caméra.', 'La **cave voûtée** commence juste sous la salle des gardes, et s’ouvre au sud, sur les douves. On y descend par l’armurerie, ou par les cuisines.', 'La régie est dans la galerie des musiciens, au-dessus des tables, derrière un rideau.', 'La **Vis** est la seule tour ronde. On peut en faire le tour par la cour et par le chemin de ronde.'],
      table: { cols: ['De', 'À', 'À pied'], rows: [['Grande salle', 'Salle des gardes', '1 min'], ['Salle des gardes', 'Chartrier', '3 min (72 marches)'], ['Salle des gardes', 'Poste de secours', '3 min'], ['Salle des gardes', 'Forge ou chapelle', '2 min'], ['Grande salle', 'Cave, par les cuisines', '2 min']] }
    },
    clue: { proves: 'Toute personne qui entre dans la Vis passe sous la caméra de la salle des gardes. La cave est exactement en dessous.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'A', type: 'cctv', title: 'La porte de la Vis', support: 'Relevé de la caméra',
    content: {
      cam: 'Caméra unique — salle des gardes, au-dessus du râtelier', period: 'Samedi 23 juin 2035, de 20 h 30 à 22 h 45 — porte de la Vis',
      note: 'La caméra appartient à l’assurance. Elle ne filme que la porte de la tour et ses abords. Avant 20 h 41, un gardien avait fait le tour : **la Vis était vide**.',
      rows: [
        ['20 h 41', 'Aliette Sauvan, avec **douze enfants** et douze lanternes', 'ENTRENT (13)'],
        ['21 h 02', 'Aliette Sauvan et les douze enfants, sans les lanternes', 'SORTENT (13)'],
        ['21 h 38', 'Le Chevalier sans visage, en armure, visière baissée', 'ENTRE (1)'],
        ['21 h 40', 'Le Chevalier, en armure, visière baissée. Il reprend sa place', 'SORT (1)'],
        ['21 h 42', 'Un homme en gambison (veste matelassée), tête baissée. **Il boite**', 'SORT (1)'],
        ['21 h 46', 'Aliette Sauvan, **en courant**, sa lanterne à la main', 'ENTRE (1)'],
        ['22 h 01', 'L’homme en gambison', 'ENTRE (1)'],
        ['22 h 12', 'Le Chevalier, visière baissée', 'ENTRE (1)'],
        ['22 h 14', 'Le Chevalier, visière baissée. Il reprend sa place', 'SORT (1)'],
        ['22 h 28', 'Amaury de Vireval et Edwige Lenoir', 'ENTRENT (2)']
      ]
    },
    clue: { proves: 'Entre 21 h 03 et 21 h 45, une seule personne entre dans une tour vide, et deux en sortent. Il en vient donc une d’ailleurs.', excludes: 'L’idée que la caméra a tout vu.', ...E1 }
  },
  {
    id: 'A06', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Sept rôles, sept déclarations', support: 'Premières auditions',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Auditions prises dans la grande salle, entre minuit et 1 h', title: 'PREMIÈRES DÉCLARATIONS',
      meta: [['Question posée', '« Où étiez-vous entre 21 h 30 et 22 h 15 ? »'], ['Remarque', 'Aucun n’a voulu enlever son costume. Il fait froid dessous.']],
      paras: [
        '**Amaury de Vireval** (le Duc) : « À table. **Je n’ai pas quitté la table.** Un duc ne quitte pas la table. »',
        '**Sidonie Maury** (la fauconnière) : « À la volière. **Je pesais mes oiseaux.** C’est marqué sur l’ardoise : 21 h 50. »',
        '**Brune Chassagne** (la forgeronne) : « À la forge, devant trente personnes. Les dagues ? Je les forge, je ne les couche pas. **Je n’ai rien fait de spécial avec.** »',
        '**Tristan Morvan** (le Chevalier sans visage) : « Dans l’armure. **Je n’en suis pas sorti de la soirée.** J’ai fait deux petites rondes, pour me dégourdir. »',
        '**Côme Lagarde** (un garde, et le régisseur) : « À la régie, derrière mon rideau. **Toutes les lumières sont parties à l’heure.** Demandez à qui vous voulez, tout le monde les a vues. »',
        '**Edwige Lenoir** (la dame au hennin) : « À table, à la droite du Duc. **Cette dague était authentique**, je l’ai certifiée. »',
        '**Barnabé Rouget** (le moine) : « À la chapelle. J’ai sonné le couvre-feu. **La Vis ? Je ne la connais pas.** Moi, je fais les murs droits. »'
      ],
      note: 'Ajout à la main : « Côme Lagarde m’a fait un café. Il mordille sa bague en attendant que ça coule. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Les sept premières versions. Il faudra les reprendre une par une.', excludes: 'Rien : aucune n’est vérifiée.', ...E1 }
  },
  {
    id: 'A07', act: 1, profile: 'terrain', duo: 'A', type: 'book', title: 'Vireval en vingt minutes', support: 'Brochure de visite',
    content: {
      title: 'Vireval en vingt minutes', edition: 'Brochure de visite, 41e édition, 3 €. Textes : A. Sauvan',
      intro: 'La Vis est la plus grosse tour du château. Elle doit son nom à son escalier, qui tourne trois fois sur lui-même. **Tous les enfants comptent les marches à voix haute.** Il y a un bonbon en haut.',
      cols: ['La Vis en chiffres', ''],
      rows: [['Marches', '**72**'], ['Archères (fenêtres à arcs)', '**12**'], ['Hauteur jusqu’au chartrier', '13,68 mètres'], ['Une marche', '19 centimètres'], ['Siècle', 'Le quatorzième, en 1384']],
      table2: { title: 'On raconte aussi que…', cols: ['L’histoire', 'L’explication'], rows: [['Les pas dans le mur', 'Certains soirs, dans l’escalier, on entend marcher tout près, et il n’y a personne. C’est le vent. (A. S.)'], ['Le chevalier sans visage', 'Il garde la porte depuis six cents ans. On ne sait pas qui est dessous. Lui non plus.']] },
      footer: 'Sur cet exemplaire, au crayon, sous la ligne « C’est le vent » : « **Et si ce n’était pas le vent ? A. S.** »'
    },
    clue: { proves: 'Officiellement, la Vis a 72 marches et 12 archères. Aliette Sauvan elle-même avait commencé à en douter.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Ce qu’a vu Violette, sept ans', support: 'Audition, avec sa mère',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Audition de Violette PERRIN, 7 ans, sur les genoux de sa mère', title: 'AUDITION',
      meta: [['Heure', '0 h 25'], ['Costume', 'Princesse, avec des bottes en caoutchouc']],
      qa: [
        ['Tu étais avec Aliette, pour les lanternes ?', 'Oui. On était douze. On a mis une lanterne **à chaque fenêtre de l’escalier**, et on les a allumées toutes ensemble quand la cloche a sonné neuf heures. Moi j’avais la fenêtre 5.'],
        ['Et après ?', 'Après, elle nous a emmenés dehors, pour voir. C’était beau. Et puis elle a compté les fenêtres. Elle a compté **les noires aussi**. Elle a dit : « Une sur deux. »'],
        ['Elle était contente ?', 'Elle était comme quand on trouve un œuf de Pâques et que ce n’est plus Pâques.'],
        ['Tu l’as revue ?', 'Oui, dans la cour, avant le grand gâteau. Elle regardait la tour. Elle a compté les lumières sur ses doigts. **Elle n’a pas eu assez de doigts : elle en a pris trois des miens.** Et elle est partie en courant.'],
        ['Et toi ?', 'Moi j’ai cueilli une pâquerette pour le chevalier. Il s’est mis **à genoux** pour la prendre. Il est gentil. Il ne parle pas. Il sent la plume.'],
        ['La plume ?', 'Oui. Comme un oreiller.']
      ],
      note: 'Ajout à la main : « Dix doigts, plus trois. J’ai refait le calcul deux fois. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Aliette Sauvan avait vu deux fois plus de fenêtres que de lanternes. Vers 21 h 45, elle a compté treize lumières au lieu de douze, et elle a couru.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'La lanterne d’Aliette Sauvan', support: 'Rapport de laboratoire',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Scellé 2 — lanterne de fer, trouvée renversée contre le corps', title: 'UNE BOUGIE QUI S’EST ARRÊTÉE',
      sections: [
        { h: 'La bougie', p: ['Toutes les lanternes de la fête portent la même bougie, coulée à la forge : **120 millimètres** quand elle est neuve.', 'Elle descend de **20 millimètres à l’heure**, sans courant d’air. J’en ai brûlé une à côté de moi, en vous écrivant. Elle est ponctuelle, elle.'] },
        { h: 'Celle-ci', p: ['Aliette Sauvan a allumé la sienne en même temps que les enfants, à **21 h 00**, au neuvième coup de la cloche.', 'La mèche est noyée dans la cire, d’un seul côté : la lanterne est tombée allumée, et s’est éteinte **en tombant**.'], table: { cols: ['Mesure', 'Valeur'], rows: [['Bougie neuve', '120 mm'], ['Ce qu’il en reste', '**103 mm**'], ['Vitesse', '20 mm à l’heure']] } },
        { h: 'Conclusion', p: ['Elle tenait sa lanterne quand on l’a frappée. La bougie sait à quelle minute. Il suffit de lui demander combien elle a perdu.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'La bougie a perdu 17 millimètres depuis 21 h, à 20 millimètres à l’heure : 51 minutes.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A10', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'press', title: 'La Vis fait peau neuve', support: 'Article de presse, juin 1979',
    content: {
      old: true, masthead: 'L’Écho de la Vallée', date: 'Samedi 23 juin 1979', issue: 'N° 4 112 — 1,20 F', kicker: 'PATRIMOINE', headline: 'La Vis fait peau neuve pour la Saint-Jean',
      standfirst: 'Six semaines de travaux, deux maçons, un apprenti : la grosse tour de Vireval rouvre aux visiteurs.',
      byline: 'De notre correspondant', paras: [
        'On remontera ce soir les soixante-douze marches de la Vis. Les joints sont refaits, l’échafaudage est parti, et l’on ne risque plus de recevoir le quatorzième siècle sur la tête.',
        '« On a aussi **bouché une petite porte**, à la douzième marche, précise le maître maçon. Elle donnait dans un trou. Des gamins entraient là-dedans, et l’on ne savait pas par où ils ressortaient. »',
        'Le travail a été confié au plus mince de l’équipe : **Barnabé Rouget, quatorze ans**, apprenti. « Il n’a pas voulu nous dire ce qu’il y avait derrière. Il a dit que c’était noir, et que ça tournait. »',
        'Le jeune homme n’a pas souhaité nous répondre. Il mangeait une tartine.'
      ],
      sidebar: { h: 'Programme', paras: ['20 h : messe. 21 h : feu. 22 h : bal, si l’accordéon est réparé.'] }
    },
    clue: { proves: 'En 1979, une petite porte a été murée à la douzième marche de la Vis, par Barnabé Rouget. Il connaît donc très bien cette tour.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A11', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Le rôle de 1384', support: 'Transcription d’un rouleau de comptes',
    content: {
      org: 'CHARTRIER DE VIREVAL — transcription A. Sauvan, juin 2035', title: 'Rôle des dépenses faites pour la grosse tour, an 1384',
      intro: 'Un « rôle » est un rouleau de parchemin : on y écrivait les comptes, d’où le « rôle » des acteurs. Celui-ci dormait dans le meuble du chartrier. Aliette Sauvan l’avait déroulé il y a deux semaines.',
      cols: ['Payé à', 'Pour', 'Compte'],
      rows: [
        ['Maître Jehan, maçon', 'avoir taillé et posé les marches de la Vis', '**156 marches**'],
        ['Le même', 'avoir ouvert les archières de ladite tour', '**24 archières**'],
        ['Colin le charpentier', 'les portes, **deux en bas, deux en haut**', '4 portes'],
        ['Le fèvre', 'la dague dite Miséricorde, « à trois tranchants »', '1 dague'],
        ['Le guet', 'vin, pour s’être perdu dans la tour', '2 pots']
      ],
      notes: ['De la main d’Aliette Sauvan, au crayon rouge : « Je compte ces marches depuis quarante ans. **Il m’en manque.** »']
    },
    clue: { proves: 'En 1384, on a payé 156 marches et 24 archères, deux portes en bas et deux en haut. La brochure en annonce beaucoup moins.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'audio', title: 'Écoute n° 1 — Le Duc et l’entrepôt', support: 'Interception, samedi, 22 h 02',
    content: {
      ref: 'Du 06 39 98 11 90 (Amaury de Vireval) au 06 39 98 44 12 (Nadège Brulé) — samedi 23 juin 2035, de 22 h 02 à 22 h 24 — bande de sécurité de l’entrepôt',
      lines: [
        { sp: 'Nadège Brulé', t: 'Duval ? Tu devais être là à dix heures. J’ai trois camions et personne pour les vider.' },
        { sp: 'Amaury de Vireval', t: 'Pas ce soir, Nadège. Je t’avais prévenue. Ce soir, je suis… en famille.' },
        { sp: 'Nadège Brulé', t: 'C’est quoi, cette musique ? Tu es à un bal ?' },
        { sp: 'Amaury de Vireval', t: 'C’est une viole de gambe. Écoute, je te fais deux nuits la semaine prochaine. **J’ai besoin de cet argent, tu le sais. Tout est percé, ça tombe goutte à goutte, et ça coûte quatre-vingt-huit mille.**' },
        { sp: 'Nadège Brulé', t: 'Et si tu vendais quelque chose ?' },
        { sp: 'Amaury de Vireval', t: 'Il y a bien une chose, assurée pour quatre-vingt-dix mille. Mais elle n’est pas à moi. Elle est à… à tout le monde. Je l’ai juste sous mon toit. Enfin, sous ce qu’il en reste.' },
        { sp: 'Nadège Brulé', t: 'Tu parles comme un livre, Duval. Vingt minutes que tu me tiens la jambe. Va manger.' }
      ],
      voices: { 'Nadège Brulé': { pitch: 0.92, rate: 1.06 }, 'Amaury de Vireval': { pitch: 0.94, rate: 0.98 } }
    },
    clue: { proves: 'De 22 h 02 à 22 h 24, Amaury de Vireval était au téléphone, dans la cour, et pas à table. Il a besoin de 88 000 euros, et il travaille la nuit dans un entrepôt.', excludes: 'Rien : à 21 h 51, l’appel n’avait pas commencé.', ...E1 }
  },
  {
    id: 'A13', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'Cent dagues, une plaie', support: 'Rapport de laboratoire',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Comparaison de la plaie avec les lames présentes au château', title: 'QUELLE LAME ?',
      sections: [
        { h: 'Ce que dit la plaie', p: ['Elle est **triangulaire**, profonde de onze centimètres, et ses trois bords sont **nets**. La lame a trois tranchants, et ils coupent.'] },
        { h: 'Ce qu’il y a au château', p: ['J’ai essayé chaque sorte de lame dans un bloc de gélatine. L’adjudante Quillard tenait le bloc. Elle a demandé qu’on le note.'], table: { cols: ['Lame', 'Section', 'Bords', 'Résultat'], rows: [['Dagues des invités', 'plate, en caoutchouc', 'mous', 'Se plie'], ['Couteaux du banquet', 'plate', 'dentelés', 'Plaie plate'], ['Copies des gardes', 'triangulaire', '**arrondis, pointe en boule** (« mouchetés »)', '**N’entre pas**, même en poussant'], ['La Miséricorde, 1384', 'triangulaire', 'tranchants, d’après les photos', 'Correspond']] } },
        { h: 'Conclusion', p: ['Une copie n’a pas pu faire cela. Une seule lame du château a trois bords qui coupent : **celle que l’on a volée.** Je ne m’explique pas pourquoi le voleur aurait frappé avec ce qu’il venait prendre. Il y a sur la plaie un reste de cire à bois, très récente.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'Aliette Sauvan a été tuée avec la vraie Miséricorde. Les copies mouchetées des gardes ne percent rien. Mais la vraie portait de la cire toute neuve.', excludes: 'Les copies, les couteaux de table, les dagues des invités.', ...E1 }
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'courrier', title: 'Le certificat de la Miséricorde', support: 'Lettre à l’assurance, 2031',
    content: {
      from: ['Edwige Lenoir, antiquaire', 'Expert près la cour d’appel', '05 36 49 22 10'], to: ['Mutuelle des Monuments', 'Service des objets uniques', '01 99 00 13 84'],
      place: 'Vireval', date: 'lundi 12 mai 2031', subject: 'Miséricorde de Vireval, certificat',
      body: [
        'Madame, Monsieur,',
        'J’ai examiné ce jour la dague dite « Miséricorde de Vireval ». Je l’ai pesée, mesurée, et regardée longtemps. **Elle est authentique.** Elle a été payée en 1384, et elle n’a jamais quitté le château.',
        'Longueur : 31 centimètres. Poids : **352 grammes**. Lame à trois tranchants, toujours vifs. Patine brune, régulière, que je vous supplie de ne jamais laisser nettoyer.',
        'Particularité : la garde a une petite **ébréchure, coupante**. Quiconque la serre trop fort s’entaille la paume. On le sait depuis six siècles : le manche est taché.',
        'Valeur d’assurance : **90 000 euros**. Pour un collectionneur peu regardant, comptez la moitié, et des ennuis.',
        'La forgeronne du château en a fait des copies mouchetées pour les gardes. Elles sont excellentes. De loin, je m’y tromperais.'
      ],
      sign: 'Edwige Lenoir'
    },
    clue: { proves: 'La vraie dague pèse 352 grammes, elle a une patine brune, et sa garde ébréchée coupe la main de celui qui frappe.', excludes: 'Rien seul.', ...E1 }
  }
];
