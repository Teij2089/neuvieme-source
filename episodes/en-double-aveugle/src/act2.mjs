// En double aveugle — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'S’ouvre avec l’acte II (énigme « Un tube, ça n’attend pas »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'AGENCE DU MÉDICAMENT — INSPECTION';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Compte rendu de la légiste', support: 'Examen fait en vidéo, tapé à 3 h',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE MONTCERNY', ref: 'Dr Aude Sénéchal — 15/11/2030, 3 h', title: 'EXAMEN DE BARNABÉ CORDIER',
      sections: [
        { h: 'La chaleur', p: ['37,0 °C, comme la pièce. Un corps rangé dans une chambre à 37 degrés ne refroidit pas. Il peut y passer dix minutes ou dix heures : le thermomètre dira la même chose. **La température ne donne aucune heure.**'] },
        { h: 'Ce que l’on ne voyait pas', p: ['**À l’épaule gauche, un point rouge, gros comme un grain de poivre.** L’analyse du sang est arrivée par fax : c’est de la **narcoline**, un produit qui endort avant les opérations. La dose était dix fois trop forte. Il s’est endormi en quelques secondes, et son cœur s’est arrêté. Il n’a pas eu mal.'] },
        { h: 'Ce que je peux affirmer', p: ['Aucun coup, aucune chute, rien d’avalé. Votre heure, 22 h 52, me convient tout à fait. La poudre bleue de ses talons vient d’un sol bleu. Celui de la chambre tiède est blanc.'] }
      ],
      sign: 'Dr A. Sénéchal'
    },
    clue: c2('Barnabé a reçu une piqûre de narcoline à l’épaule gauche. La chaleur du corps ne donne aucune heure. Ses talons ont frotté sur un sol bleu.', 'Un malaise, un coup, le froid, un poison avalé. Le « quart d’heure » du docteur Kerloch.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Le journal complet de la porte', support: 'Sorti de l’armoire scellée à 3 h 10',
    content: {
      org: 'ZONE STÉRILE — MÉMOIRE DE LA PORTE', title: 'TOUS LES PASSAGES DEPUIS 20 H',
      intro: 'Une ligne par séjour dans la zone. La mémoire ne connaît que les numéros de badge. On sort en badgeant à la borne du sas, ou à celle de la réception.',
      cols: ['Entrée', 'Sortie', 'Badge', 'Borne de sortie'],
      rows: [
        ['20:04', '20:31', '07', 'Sas'],
        ['20:10', '20:52', '04', 'Sas'],
        ['20:40', '20:58', '09', 'Sas'],
        ['21:05', '21:48', '07', 'Sas'],
        ['21:12', '21:40', '12', 'Sas'],
        ['21:20', '21:55', '04', 'Sas'],
        ['21:44', '21:51', '09', 'Sas'],
        ['21:58', '22:31', '07', 'Sas'],
        ['22:05', '23:10', '04', '**Réception**'],
        ['22:12', '22:27', '12', 'Sas'],
        ['22:41', '23:04', '**00**', 'Sas'],
        ['23:14', '—', '07', '—']
      ],
      notes: ['La borne de la réception sert aux livraisons. Elle est **en dehors de la zone**, à côté du tiroir. Il suffit d’y présenter un badge.', 'La porte du sas ne s’est pas ouverte entre 23:04 et 23:14.']
    },
    clue: c2('À 22 h 52, deux badges sont dans la zone : le 04 (Barnabé) et le 00. Le badge 04 est sorti par la borne de la réception, alors que la porte de la zone était fermée.', 'Sacha, Noémie et Gisèle : leurs badges étaient sortis avant 22 h 52. Et le départ de Barnabé : la porte n’a pas bougé à 23 h 10.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'Le micro du comptoir', support: 'Enregistrement du hall, jeudi soir',
    content: {
      ref: 'Jeudi 14 novembre 2030 — hall d’accueil, 23:04 à 23:14',
      lines: [
        { sp: '23:04:40', t: '[Des pas rapides, loin, dans le couloir arrière. Des souliers de cuir. Puis un petit bruit de métal, une fois, deux fois.]' },
        { sp: 'Léandre Dubreuil', t: '[Pour lui-même.] Tiens. On cire encore ses souliers, à cette heure-ci.' },
        { sp: '23:10:05', t: '[Un bip, à la borne de la réception.]' },
        { sp: 'Léandre Dubreuil', t: '**Bonsoir, monsieur Cordier !**' },
        { sp: '23:10:12', t: '[Pas de réponse. Pas un bruit de pas.]' },
        { sp: 'Léandre Dubreuil', t: 'Fatigué, hein ? Bonne nuit quand même.' },
        { sp: '23:12:00', t: '[Des sabots de caoutchouc traversent le hall.]' },
        { sp: 'Léandre Dubreuil', t: 'Bonsoir, Sacha !' },
        { sp: 'Sacha Rozier', t: 'Bonsoir, monsieur Dubreuil ! La glace est rangée.' }
      ],
      voices: { 'Léandre Dubreuil': { pitch: 0.76, rate: 0.92 }, 'Sacha Rozier': { pitch: 1.06, rate: 1.0 } }
    },
    clue: c2('À 23 h 10, Léandre a salué un bip. Personne n’a répondu, personne n’a marché. À 23 h 04, des souliers de cuir et un bruit de métal, dans le couloir arrière.', 'Le témoignage de Léandre : il a entendu un badge, pas une personne.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le carnet du tiroir', support: 'Mémoire du tiroir entre la zone et la réception',
    content: {
      org: 'TIROIR DE PASSAGE — ZONE STÉRILE ↔ RÉCEPTION', title: 'PASSAGES DU JEUDI SOIR',
      intro: 'Le tiroir pèse tout ce qu’on y pose, au gramme près. Celui qui l’utilise note ce qu’il envoie.',
      cols: ['Heure', 'Sens', 'Poids', 'Contenu noté'],
      rows: [
        ['20:35', 'réception → zone', '340 g', 'Portoir vide'],
        ['20:49', 'zone → réception', '96 g', '8 tubes'],
        ['21:53', 'zone → réception', '96 g', '8 tubes'],
        ['22:21', 'zone → réception', '144 g', '12 tubes'],
        ['**23:03**', 'zone → réception', '**12 g**', '—']
      ],
      notes: ['Un tube plein pèse 12 g. Barnabé Cordier les envoyait par huit ou par douze. Jamais seul : « Un tube tout seul s’ennuie. »', 'Le tiroir a été ouvert côté réception à 23:09.']
    },
    clue: c2('À 23 h 03, quelqu’un envoie 12 g par le tiroir, sans noter quoi. C’est le poids d’un tube, ou d’un badge. À 23 h 09, on ouvre côté réception.', 'Rien seul.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Noémie Valmy', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 3 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Noémie VALMY, 27 ans, technicienne de réception']],
      qa: [
        ['Avez-vous vu Barnabé Cordier sortir ?', 'Oui. À 23 h 10. Il est passé devant mon comptoir, il a badgé, et il est parti vers son bureau. **Il avait son gilet vert, bien fermé jusqu’en haut.** … C’est un détail qui m’est resté.'],
        ['Vous a-t-il parlé ?', 'Non. Il avait l’air pressé. [Elle regarde le tiroir du bureau.]'],
        ['Vous l’avez entendu se disputer avec Sacha Rozier ?', 'À 22 h 25, j’étais dans la zone, je rangeais des tubes. M. Cordier disait : « C’est tout à fait interdit, monsieur Rozier ! » Mais il riait, je crois. On ne savait jamais, avec son masque.'],
        ['Où est son badge, à présent ?', 'Je… Il a dû le garder. Non ?']
      ],
      sign: 'N. Valmy'
    },
    clue: c2('Noémie dit avoir vu Barnabé sortir à 23 h 10, avec son gilet vert. Elle est très gênée quand on parle du badge.', 'Rien seul.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Léandre Dubreuil', support: 'Procès-verbal tapé, signé un peu à côté de la ligne',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 3 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Léandre DUBREUIL, 64 ans, gardien de nuit']],
      qa: [
        ['Avez-vous vu Barnabé Cordier sortir ?', 'Comme je vous vois ! À 23 h 10. Il a badgé, je lui ai dit bonsoir. **Il était en blouse, avec son masque.**'],
        ['Une blouse ? On ne la jette pas en sortant de la zone ?', 'Ah. … Alors sans blouse. Enfin, il était habillé.'],
        ['Où étiez-vous avant ?', 'Ma ronde. Partie à 22 h 38. À 22 h 49, j’étais au quai, avec Sacha, pour la glace. À 22 h 58, j’étais de retour ici.'],
        ['Avez-vous remarqué autre chose, ces derniers temps ?', 'La voiture de madame la directrice. Elle n’a pas bougé depuis le mois de mai. **Les feuilles craquent, tout autour.** Mais ça ne me regarde pas.'],
        ['Pouvez-vous lire ce papier et le signer ?', 'Je vous fais confiance. Où est-ce que je signe ? … Là ? … Un peu plus à gauche ?']
      ],
      sign: 'L. Dubreuil'
    },
    clue: c2('Léandre dit avoir vu Barnabé sortir « en blouse ». Il se trompe sur tout ce qui se voit, et jamais sur ce qui s’entend. La voiture de la directrice n’a pas bougé depuis mai.', 'Son propre témoignage : il n’a rien vu.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Gisèle Castan', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 3 h 35', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Gisèle CASTAN, 49 ans, technicienne de l’air']],
      qa: [
        ['Où étiez-vous, jeudi, vers 23 h ?', 'En bas. Avec mes ventilateurs. Toute seule. Personne ne peut le confirmer, et ça me va très bien comme ça.'],
        ['Il y a un micro dans la salle des machines, non ?', 'Pour surveiller les moteurs. **Il est en panne.** Depuis jeudi. Il ne faut surtout pas l’écouter. Je veux dire : on ne peut pas.'],
        ['Ce gilet vert, sur votre chaise, à qui est-il ?', 'À Barnabé. **Il me l’a donné jeudi, à 21 h, pour que je recouse un bouton.** Je l’ai fini à minuit. Je ne savais pas encore. … J’ai mis du fil solide.'],
        ['Il ne l’a pas remis de la soirée ?', 'Comment voulez-vous ? Il est là. Il n’a pas quitté ma chaise.']
      ],
      sign: 'G. Castan'
    },
    clue: c2('Le gilet vert de Barnabé était au sous-sol, chez Gisèle, depuis 21 h. Elle dit que son micro est en panne.', 'Le témoignage de Noémie : Barnabé ne pouvait pas porter son gilet à 23 h 10.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'La chambre tiède : notice et ouvertures', support: 'Classeur accroché à la porte',
    content: {
      title: 'Chambre tiède — notice', edition: 'Avec la mémoire de la porte, imprimée cette nuit',
      intro: 'La porte note chaque ouverture, et le temps qu’elle reste ouverte.',
      cols: ['Ce qu’on y range', 'Ce qui se passe'],
      rows: [
        ['Des cellules, des plaques', 'Elles poussent. Elles se croient dans un ventre.'],
        ['De l’eau, un café', 'Ils restent à 37 °C, pour toujours.'],
        ['Une personne', 'Interdit plus de dix minutes : on s’y endort. **On n’en meurt pas.** La porte s’ouvre toujours de l’intérieur.']
      ],
      table2: {
        title: 'Ouvertures du jeudi soir',
        cols: ['Heure', 'Restée ouverte'],
        rows: [['20:15', '10 secondes'], ['21:31', '10 secondes'], ['**22:56**', '**2 minutes**'], ['23:38', 'Alarme']]
      },
      footer: 'Une étiquette, sur la poignée : « Dix secondes, pas plus. Vous faites entrer le froid, et les petites n’aiment pas ça. B. C. »'
    },
    clue: c2('La chambre tiède a été ouverte à 22 h 56, pendant deux minutes : le temps d’y tirer quelqu’un. Ensuite, plus rien jusqu’à 23 h 38. On n’y meurt pas, et on ne peut pas y être enfermé.', 'La mort dans la chambre tiède, et un retour de Barnabé après 23 h 10.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'La manche, la trousse, le numéro', support: 'Photos prises par votre équipe',
    content: {
      ref: `Planche n° 3 — ${EQ} — 15/11/2030, 3 h 30`,
      plates: [
        { ill: 'da_manche', params: { v: 1 }, caption: 'Photo 1 — La manche gauche de sa blouse, en haut. **Un trou minuscule**, et une goutte sèche tout autour.' },
        { ill: 'da_manche', params: { v: 2 }, caption: 'Photo 2 — La trousse d’urgence du sas. Elle contient trois seringues de narcoline, déjà prêtes. **Il en manque une.**' },
        { ill: 'da_manche', params: { v: 3 }, caption: 'Photo 3 — Le dos de sa blouse : **n° 2 855**. C’est celle qu’il a prise en entrant, à 22 h 05. Il n’en a jamais changé.' }
      ]
    },
    clue: c2('La piqûre a traversé la manche gauche. Une seringue de narcoline manque dans la trousse du sas. Barnabé porte toujours sa blouse de 22 h 05 : il n’est jamais ressorti.', 'Le retour de Barnabé à 23 h 14 : il aurait eu une blouse neuve.')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La boîte rouge', support: 'Photos prises dans le couloir arrière',
    content: {
      ref: `Planche n° 4 — ${EQ} — 15/11/2030, 3 h 40`,
      plates: [
        { ill: 'da_boite', params: { v: 1 }, caption: 'Photo 1 — La boîte rouge du couloir arrière. Derrière la vitre, le badge de secours n° 00. **La serrure n’est pas forcée.** Le plomb porte le n° 3 131.' },
        { ill: 'da_boite', params: { v: 2 }, caption: 'Photo 2 — La fiche collée au dos : « Badge remis en place le 4 mars 2030. **Plomb n° 3 118.** » Aucune autre ligne.' }
      ]
    },
    clue: c2('Le plomb de la boîte rouge a été changé en secret : n° 3 131 au lieu de 3 118. On a pris le badge 00 avec une clé, puis on l’a remis.', 'Un vol par effraction : il fallait une des deux clés.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Félicie Boissière', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 3 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Félicie BOISSIÈRE, 57 ans, directrice']],
      qa: [
        ['Où étiez-vous, jeudi soir ?', 'Dans mon bureau, en réunion vidéo avec ceux qui nous prêtent de l’argent. De 22 h 30 à 23 h 20. Neuf messieurs, et pas un sourire.'],
        ['Et après ?', 'J’allais rentrer chez moi. **Je rentre chez moi tous les soirs.** Comme tout le monde.'],
        ['Où est votre clé de la boîte rouge ?', 'Dans le coffre. Je ne m’en suis jamais servie. L’autre est au docteur Kerloch : si quelqu’un fait un malaise dans la zone, il faut bien qu’un médecin puisse y entrer.'],
        ['L’essai peut-il s’arrêter ?', 'Nous avons de quoi tenir dix semaines. Pas onze. J’ai compté. Je compte tous les soirs. … Au bureau, je veux dire. Avant de rentrer.']
      ],
      sign: 'F. Boissière'
    },
    clue: c2('Félicie était en réunion vidéo de 22 h 30 à 23 h 20. Les deux clés de la boîte rouge : elle, et le docteur Kerloch.', 'Rien seul.')
  },
  {
    id: 'B12', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Les messages de la tablette', support: 'Tablette de la salle de préparation',
    content: {
      org: 'TABLETTE DE LA ZONE STÉRILE', title: 'MESSAGES ENVOYÉS À LA RÉCEPTION, JEUDI',
      intro: 'La tablette est posée à côté du tiroir. Tous ceux qui sont dans la zone peuvent s’en servir. On signe soi-même.',
      cols: ['Heure', 'Message', 'Signé'],
      rows: [
        ['20:48', 'MADEMOISELLE VALMY, HUIT TUBES. JE VOUS SOUHAITE UNE BONNE LECTURE.', 'B. C.'],
        ['21:52', 'MADEMOISELLE VALMY, HUIT AUTRES. ILS SONT DE TRÈS BONNE HUMEUR.', 'B. C.'],
        ['22:20', 'MADEMOISELLE VALMY, DOUZE TUBES. APRÈS CELA, VOUS DEVRIEZ BOIRE UN CHOCOLAT.', 'B. C.'],
        ['**23:01**', 'Noémie, je suis sorti les mains pleines. Mon badge est dans le tiroir. Passe-le à ta borne stp, sinon tout se bloque. Merci', 'B.C.']
      ],
      notes: ['Réponse de la réception, à 23:09 : « Bien sûr, monsieur Cordier ! »']
    },
    clue: c2('À 23 h 01, un message signé « B.C. » demande à Noémie de présenter le badge à la borne. Barnabé vouvoyait tout le monde et écrivait en majuscules : ce n’est pas lui.', 'Barnabé, auteur du message : à 23 h 01, il était mort depuis neuf minutes.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Le bon de livraison', support: 'Ticket trouvé sur le quai',
    content: {
      shop: 'GLACE & CIE', addr: ['Glace carbonique, livrée de nuit', 'Montcerny'], dt: 'Jeudi 14/11/2030 — 22:49',
      lines: [['Glace carbonique', '4 caisses'], ['Poids', '120 kg'], ['Quai', 'n° 1'], ['Grille ouverte par', 'L. Dubreuil'], ['Reçu et signé par', 'S. Rozier']],
      total: '', pay: ['Payé d’avance'], footer: ['À ranger tout de suite.', 'Mettez des gants !'],
      note: 'Au dos, à la main : « Merci pour le coup de main, et pour le dessin. Ma fille l’a mis sur le frigo. Le chauffeur. »'
    },
    clue: c2('À 22 h 49, Sacha signe sur le quai, et Léandre ouvre la grille. Il faut six minutes pour aller du quai à la salle de préparation.', 'Sacha et Léandre : à 22 h 52, ils ne pouvaient pas être dans la zone.')
  },
  {
    id: 'B14', act: 2, profile: 'scientifique', duo: 'B', type: 'pv', title: 'Audition de Tancrède Lorme', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 3 h 50', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Tancrède LORME, 38 ans, statisticien']],
      qa: [
        ['Où étiez-vous, jeudi soir ?', 'Salle des données. De 21 h 12 à 23 h 41. La porte a noté les deux.'],
        ['L’essai se passe-t-il bien ?', '**Toutes les courbes sont normales.** [Un temps.] « Normales », en statistiques, c’est un mot très précis. Je préfère ne pas vous expliquer.'],
        ['Avez-vous remarqué quelque chose d’étrange ?', 'Je n’ai pas le droit de remarquer. Si je devine qui reçoit quoi, l’essai est perdu. Alors je ne devine pas. Je fais du vélo.'],
        ['Saviez-vous que nous allions venir ?', 'Une inspection surprise ? Non. … C’est le principe. [Il essuie ses lunettes.] Vous avez mis trois semaines.']
      ],
      sign: 'T. Lorme'
    },
    clue: c2('Tancrède jure que tout est normal, mais il sait depuis combien de temps vous étiez attendus. Il était enfermé dans la salle des données.', 'Rien seul.')
  }
];
