// La Nuit des Automates — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « Le vrai lieu »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport de l’IML de Pontaurel',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE PONTAUREL', ref: 'Autopsie n° IML-27-044 — sur réquisition du parquet de Pontaurel', title: 'RAPPORT D’AUTOPSIE',
      meta: [['Défunte', 'Odile MARCHAL, 58 ans'], ['Médecin', 'Dr Hugo Lemaire'], ['Date', '21/02/2027, 14 h 20 – 16 h 00']],
      sections: [
        { h: 'Plaie', p: ['Une plaie unique au sommet du crâne, **parfaitement circulaire, de 4 cm de diamètre**, avec enfoncement de l’os : coup porté de haut en bas par un objet lourd **à tête ronde**. Décès très rapide. Aucune lésion de défense.', 'Une chute dans 24 marches de pierre laisse des plaies multiples sur les coudes, les hanches et le visage : **il n’y en a aucune**.'] },
        { h: 'Visage', p: ['Sur la joue gauche, **des marques parallèles espacées de 6 cm**, imprimées après la mort par un sol de bois à lattes étroites. Le sol de pierre de l’escalier ne laisse pas ce motif.'] },
        { h: 'Position du corps', p: ['Les lividités sont **fixées sur le côté gauche** : le corps est resté couché sur le côté gauche **au moins une heure** après la mort, puis a été **déplacé** et posé sur le dos.'] },
        { h: 'Heure de la mort', p: ['Contenu de l’estomac (buffet servi à 21 h 15) et température : décès **entre 22 h 15 et 23 h 15**. Le médecin de garde, en se calant sur la fin du gala, s’est trompé d’une heure au moins.'] },
        { h: 'Robe', p: ['Les taches noires du flanc gauche sont imprégnées d’une huile minérale fine (prélèvement transmis au labo, scellé « graisse »).'] }
      ],
      sign: 'Dr H. Lemaire'
    },
    clue: c2('Coup unique à la tête par un objet lourd à tête ronde de 4 cm ; pas de chute ; joue marquée par un parquet à lattes de 6 cm ; corps resté sur le côté gauche plus d’une heure puis déplacé ; décès entre 22 h 15 et 23 h 15.', 'La chute ; l’heure du médecin de garde.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Journal de la porte de l’atelier', support: 'Extraction complémentaire de la centrale d’accès (réquisition)',
    content: {
      org: 'CENTRALE D’ACCÈS — MUSÉE LACOMBE', title: 'PORTE DE L’ATELIER DE RESTAURATION (sous-sol)',
      intro: 'La porte de l’atelier n’accepte que les codes 01 (conservatrice) et 03 (restaurateur). « Bouton » : ouverture de l’intérieur. Les sorties se font toutes au bouton.',
      cols: ['Date', 'Heure', 'Code', 'Sens'],
      rows: [
        ['20/02', '18:12', '03', 'Entrée'],
        ['20/02', '21:20', 'bouton', 'Sortie'],
        ['20/02', '22:20', '03', 'Entrée'],
        ['20/02', '22:33', 'bouton', 'Sortie'],
        ['20/02', '22:53', '03', 'Entrée'],
        ['20/02', '23:52', 'bouton', 'Sortie'],
        ['21/02', '14:31', '03', 'Entrée'],
        ['21/02', '14:33', 'bouton', 'Ouverture de l’intérieur (quelqu’un fait entrer un visiteur)'],
        ['21/02', '14:44', 'bouton', 'Sortie']
      ],
      notes: ['Aucun passage avec le code 01 (Odile Marchal) depuis le 19 février.']
    },
    clue: c2('Kessler sort de l’atelier à 22 h 33 et n’y revient qu’à 22 h 53 ; il ressort à 23 h 52. Dimanche, code 03 à 14 h 31, un visiteur est admis à 14 h 33, sortie à 14 h 44.', 'L’alibi de Kessler (« pas sorti de 22 h 20 à 23 h 30 »).')
  },
  {
    id: 'B03', act: 2, profile: 'terrain', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Index des photos du gala (données de l’appareil)', support: 'Index des fichiers de l’appareil de Léo Martineau, photographe',
    content: {
      org: 'PHOTOS DU GALA — APPAREIL DE LÉO MARTINEAU', title: 'Index des fichiers (heure enregistrée par l’appareil)',
      intro: 'L’heure de chaque photo est celle de l’horloge interne de l’appareil, jamais réglée. La photo n° 001 montre l’horloge radio-pilotée du hall.',
      cols: ['Fichier', 'Heure de l’appareil', 'Ce que montre la photo'],
      rows: [
        ['LM-001', '19:09:00', 'L’horloge radio-pilotée du hall, qui indique **19 h 02**.'],
        ['LM-188', '22:44:20', 'Clémence Marchal au buffet, une coupe à la main.'],
        ['LM-191', '22:45:05', 'Romane Thiébaut et Lison Ferrer derrière le comptoir du vestiaire.'],
        ['LM-196', '22:48:40', 'Romane Thiébaut et Lison Ferrer au vestiaire, de dos.'],
        ['LM-203', '22:52:00', 'Arnaud Delattre au micro de l’estrade ; Sabine Roche et le maire à la table d’honneur.'],
        ['LM-207', '22:55:10', 'Vue de la salle vers la mezzanine : au fond, **une silhouette en tablier gris et gants blancs** referme la porte de la tour (photo agrandissable dans l’application, scène « Photo du gala »).'],
        ['LM-214', '22:59:30', 'Clémence Marchal au buffet, de profil.'],
        ['LM-220', '23:03:15', 'Clémence Marchal enfile son manteau au vestiaire.']
      ]
    },
    clue: c2('L’appareil avance de 7 minutes (19:09 pour 19:02). Heures réelles : Clémence au buffet à 22 h 37 et 22 h 52 ; vestiaire à 22 h 38 et 22 h 41 ; Delattre et Sabine à 22 h 45 ; silhouette en tablier gris quittant la tour à 22 h 48.', 'Clémence, Romane, Delattre, Sabine à l’heure du crime.')
  },
  {
    id: 'B04', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Léo Martineau, photographe', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE PONTAUREL', ref: 'Audition — dimanche 21/02/2027, 15 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Léo MARTINEAU, 31 ans, photographe, mandaté par la mairie'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Votre appareil est-il à l’heure ?', 'Jamais. Je ne le règle pas. C’est pour ça que je photographie toujours une horloge en arrivant : l’horloge du hall, la radio-pilotée, elle ne se trompe pas.'],
        ['La silhouette sur la mezzanine ?', 'Je ne l’ai pas remarquée sur le moment. Je cadrais les lustres. Un tablier gris, des gants blancs : il n’y a qu’un restaurateur qui s’habille comme ça.'],
        ['Avez-vous photographié la tombola ?', 'Du début à la fin. M. Delattre n’a pas quitté le micro.']
      ],
      sign: 'L. Martineau'
    },
    clue: c2('Méthode de correction de l’heure (photo de l’horloge du hall) ; tablier gris et gants blancs = tenue du restaurateur.', 'Delattre pendant la tombola.')
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Échange de courriels sur la radiographie', support: 'Messagerie de Romane Thiébaut (copie)',
    content: {
      org: 'MESSAGERIE DE ROMANE THIÉBAUT — COPIE', title: 'Objet : « Joueur de dames » — radiographie',
      cols: ['Date', 'De → À', 'Message'],
      rows: [
        ['11/01/2027 08:47', 'Odile Marchal → Romane Thiébaut', '« Commandez une radiographie complète du Joueur de dames au laboratoire de Besançon avant son retour en salle. Je veux voir la platine arrière. Ne m’en demandez pas plus pour l’instant. »'],
        ['12/01/2027 18:20', 'Bastien Kessler → Romane Thiébaut', '« Impossible avant le gala : le mécanisme est en cours de réglage, une radio le dérèglerait. Reportez en mars, je m’en charge auprès d’Odile. »'],
        ['12/01/2027 18:41', 'Romane Thiébaut → laboratoire de Besançon', '« Nous reportons la radiographie du Joueur de dames au 15 mars. »']
      ]
    },
    clue: c2('Odile doutait de l’automate dès janvier ; Kessler a fait repousser la radiographie après le gala.', 'Le mensonge de Romane (« Odile n’avait aucun doute »).')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'table', title: 'SMS du téléphone de Sabine Roche', support: 'Captures remises par Sabine Roche',
    content: {
      org: 'TÉLÉPHONE DE SABINE ROCHE — 06 39 98 55 21', title: 'Messages du samedi 20 février 2027',
      cols: ['Heure', 'De', 'Message'],
      rows: [
        ['21:58', 'Odile Marchal', '« Ce n’est pas le nôtre. Ne dites rien à personne. Je vois K. ce soir. »'],
        ['22:03', 'Sabine Roche', '« Qu’est-ce qui n’est pas le nôtre ? »'],
        ['23:40', 'Sabine Roche', '« Odile ? Vous êtes partie sans dire au revoir. »']
      ]
    },
    clue: c2('À 21 h 58, Odile sait que l’automate « n’est pas le nôtre » et va voir « K. » le soir même. Sabine a menti.', 'Rien.')
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'A', trio: 'scientifique', type: 'report', title: 'Rapport de l’identité judiciaire — tour de l’horloge', support: 'Rapport de constatations techniques',
    content: {
      org: 'IDENTITÉ JUDICIAIRE DE PONTAUREL', ref: 'Constatations — tour de l’horloge — 21/02/2027, 14 h 45', title: 'RAPPORT DE CONSTATATIONS TECHNIQUES',
      sections: [
        { h: 'Parquet', p: ['Sous le mécanisme, le parquet de chêne (lattes de 6 cm) est taché d’**huile d’horlogerie**. Une zone d’un mètre carré, entre le mécanisme et la porte, a été **essuyée récemment** : le révélateur y fait apparaître **une trace de sang effacée**.'] },
        { h: 'Escalier de bois', p: ['Sur les 14 marches de bois qui descendent vers la mezzanine, des **traînées parallèles** identiques à celles du palier (planche A03).'] },
        { h: 'Clé de remontage', p: ['Accrochée **anneau vers le bas**. Le laiton a été frotté avec un chiffon gras ; la tête ronde est placée sous scellé (« clé ») pour analyse.'] },
        { h: 'Divers', p: ['De la **limaille de laiton** au pied du mécanisme (scellé « limaille »). Aucune trace d’effraction : la porte n’a été ouverte qu’avec des codes.'] }
      ],
      sign: 'Adjudant M. Ferrand'
    },
    clue: c2('Le crime a eu lieu dans la tour : sang effacé sur le parquet huilé ; traînées dans l’escalier de bois ; clé de remontage nettoyée et mal raccrochée.', 'Rien.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'A', type: 'ticket', title: 'Reçu de taxi de Clémence Marchal', support: 'Reçu imprimé',
    content: {
      addr: ['TAXI DU LYS — Sainte-Aurèle', 'Licence n° 07'],
      lines: [['Date', '20/02/2027'], ['Prise en charge', '22:57 — place du Marché (musée)'], ['Dépose', '23:09 — Hôtel des Horlogers'], ['Montant', '14,60 €']],
      pay: ['Payé par carte — C. MARCHAL'],
      footer: ['Merci de votre confiance']
    },
    clue: c2('Clémence part du musée en taxi à 22 h 57.', 'Clémence (avec les photos corrigées).')
  },
  {
    id: 'B09', act: 2, profile: 'interrogatoire', duo: 'B', type: 'ticket', title: 'Tickets de carte bancaire du café Le Balancier', support: 'Doubles de tickets (relevé du terminal)',
    content: {
      addr: ['CAFÉ LE BALANCIER', 'Place du Marché — Sainte-Aurèle', 'Tél. 06 39 98 64 03'],
      lines: [['20/02 — 22:35', '2 bières — 9,00 € — carte Y. BELKACEM'], ['20/02 — 22:52', '1 croque-monsieur — 7,50 € — carte Y. BELKACEM'], ['20/02 — 23:10', '1 café — 2,20 € — carte Y. BELKACEM']],
      pay: ['Paiements sans contact au comptoir'],
      footer: ['Terminal n° 2 — relevé du 21/02']
    },
    clue: c2('Yanis paie au comptoir du Balancier à 22 h 35, 22 h 52 et 23 h 10.', 'Yanis (avec la porte de la cour fermée jusqu’à 23 h 56).')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', trio: 'terrain', type: 'pv', title: 'Constatations sur la mort de Fernand Roux', support: 'PV de constatations (second décès)',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE PONTAUREL', ref: 'PV n° 2027/0121 — dimanche 21/02/2027, 15 h 25', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      paras: [
        'À 15 h 10, Mme Romane THIÉBAUT, venue chercher un registre, découvre M. Fernand ROUX, 66 ans, gardien de nuit, sans vie au pied de l’escalier de service qui descend à l’atelier.',
        'La scène reproduit celle du matin : le corps sur le dos, au pied d’un escalier, comme après une chute. L’article du Courrier du Lys, publié à 11 h 02, a fait connaître à toute la ville la « chute dans l’escalier » de la conservatrice.',
        'Le Dr Lemaire, présent à l’IML, examine le corps en appel vidéo à 15 h 40 : **une seule blessure, à l’arrière de la tête**, d’un objet plat et lourd ; aucune autre lésion. Il ne s’agit pas d’une chute.',
        'Dans la poche de la veste de M. Roux : son téléphone (placé sous scellé, extraction confiée à l’Analyste) et un trousseau. La porte de l’atelier était refermée.'
      ],
      sign: 'Brigade de recherches'
    },
    clue: c2('Second décès : même mise en scène de chute, mais blessure unique à l’arrière de la tête. La mise en scène était connue de tous par la presse depuis 11 h 02 : un copieur est possible.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Téléphone de Fernand Roux (extraction)', support: 'Extraction des messages',
    content: {
      org: 'TÉLÉPHONE DE FERNAND ROUX — 06 39 98 44 66', title: 'Messages du dimanche 21 février 2027',
      cols: ['Heure', 'Vers / de', 'Message'],
      rows: [
        ['12:40', '→ 06 39 98 33 44', '« J’ai pas fait de ronde à minuit, j’étais réveillé. J’ai vu la camionnette dans la cour. On parle. Atelier 14 h 30. »'],
        ['12:41', '← 06 39 98 33 44', '« D’accord. »'],
        ['14:28', '→ 06 39 98 33 44', '« Je suis devant. »']
      ]
    },
    clue: c2('Le gardien a vu « la camionnette » dans la cour à minuit et fait chanter le titulaire du 06 39 98 33 44 (Kessler, liste A06) : rendez-vous à l’atelier à 14 h 30.', 'Le copieur.')
  },
  {
    id: 'B12', act: 2, profile: 'interrogatoire', duo: 'A', type: 'invoice', title: 'Note de restaurant (déjeuner Delattre–Ambert)', support: 'Note saisie à la mairie (frais de représentation)',
    content: {
      company: 'AUBERGE DU PONT-NEUF', addr: ['Pontaurel'], title: 'NOTE n° 4471 — 14/01/2027, midi',
      lines: [['2 menus du marché', '58,00'], ['1 bouteille d’arbois', '34,00'], ['2 cafés', '5,00']],
      total: '97,00',
      notes: ['Mention manuscrite : « Déj. M. V. Ambert — estimation des collections. A. D. »', 'Remboursé par la mairie au titre des frais de représentation de l’adjoint à la culture.']
    },
    clue: c2('Delattre a déjeuné avec Ambert le 14 janvier pour « estimer les collections » : il a menti.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'scientifique', duo: 'B', type: 'form', title: 'Étiquette de restauration de l’atelier', support: 'Étiquette cartonnée attachée à un rouage',
    content: {
      org: 'ATELIER DU MUSÉE LACOMBE — ÉTIQUETTE DE RESTAURATION', ref: 'Rouage R-14 du Joueur de dames', hand: true,
      fields: [
        ['Pièce', 'Roue de rencontre, laiton'],
        ['Intervention', 'Nettoyage, repolissage'],
        ['Restaurateur', 'IHZAPLU RLZZSLY'],
        ['Contrôle', 'O. Marchal, 03/02/2027']
      ],
      sign: 'IHZAPLU RLZZSLY', stamp: 'Atelier — habitude du restaurateur : signer en « décalé de sept »'
    },
    clue: c2('Le restaurateur signe ses étiquettes en décalant chaque lettre de sept rangs (B → I) : « IHZAPLU RLZZSLY » = Bastien Kessler. La même méthode ouvre le carnet chiffré.', 'Rien.')
  }
];
