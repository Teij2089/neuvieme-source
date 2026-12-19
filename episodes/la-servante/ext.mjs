// La Servante — améliorations ajoutées après coup (épisode 2).
// Tout reprend des faits déjà présents dans les pièces : aucune nouvelle preuve, même solution.
// Non appliqué ici (cela ajouterait des preuves ou changerait l'histoire) : labo à délai, perquisition minutée,
// lieux fermés à clé, témoin qui disparaît ; photos à zoomer : déjà dans les planches photo des pièces.
import fs from 'node:fs';
const C = JSON.parse(fs.readFileSync(new URL('./case.json', import.meta.url), 'utf8'));
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });
const tl = (t) => { const x = C.timeline.find((e) => e.t === t); if (!x) throw new Error('Chronologie : ' + t); return x.what; };

import { RETRO5 } from '../retro-five.mjs';
const EXT = {
  voices: { aurore: { name: 'Dr Aurore Lemaire', pitch: 1.15, rate: 1 }, avocat: { name: 'Me Clarisse Vautrin', pitch: 1, rate: 1 }, delorme: { name: 'A. Delorme, procureure', pitch: 1.05, rate: 1 }, journaliste: { name: 'Léa Monfort (Orbe TV)', pitch: 1.2, rate: 1.1 } },
  roles: {
    map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
    list: [
      { id: 'terrain', icon: '▲', name: 'Chef d’équipe (Terrain)', power: [], powerText: 'mener les constatations dans le théâtre.', brief: 'Vous dirigez les constatations au théâtre : plan, cintres, dessous de scène.', secret: 'Vous avez fait le tour du bâtiment ce matin : la **porte du quai** de déchargement ne s’ouvre **qu’à la clé**, et elle **grince** (plan A04). Le registre des clés (A15) dit qui en a une.' },
      { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: [], powerText: 'lire les mesures et les analyses.', brief: 'Vous interprétez les mesures : bougie, autopsie, enregistrements.', secret: 'L’accessoiriste vous l’a confirmé (A07) : une bougie neuve mesure **30 cm** et brûle à **3,5 cm par heure**. Celle du dessous de scène dit à quelle heure on l’a allumée.' },
      { id: 'interrogatoire', icon: '■', name: 'Enquêteur des auditions', power: [], powerText: 'mener les interrogatoires.', brief: 'Vous menez les auditions et repérez les contradictions.', secret: 'Inès Varenne jure n’être jamais revenue au théâtre après 23 h 15 (A12). Le **journal du digicode** (A06) donne le code de chaque entrée : vérifiez le code 04.' },
      { id: 'archives', icon: '◆', name: 'Analyste des archives', power: [], powerText: 'recouper les registres.', brief: 'Vous recoupez registres, codes, relevés et archives de 1987.', secret: 'Au digicode de la porte des artistes (A06), chaque code correspond à une personne ou à un groupe. **Le code 09 est le code invités** : cherchez qui l’a utilisé à 23 h 31.' }
    ]
  },
  chrono: { start: '09:00', minutes: 180, label: 'Point presse du parquet', optional: true, defaultOn: false,
    optionalText: '3 heures en temps réel avant le point presse de la procureure, avec une pause possible. Facultatif dans cet épisode : sans chrono, l’enquête se joue comme avant.',
    text: 'La procureure fait un point presse à midi. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
    end: { short: 'Délai dépassé', label: 'Accusation après le point presse', penalty: 10, text: 'Votre accusation est arrivée après le point presse de la procureure.' } },
  memory: { intro: 'Si vous avez joué « La Neuvième Source », la procureure en a entendu parler.', eps: [{ ep: 1, title: 'Épisode 1 — La Neuvième Source' }], bonus: [] },
  search: { min: 15, pts: 5 },
  bonus: { news: 3, frise: 5 },
  phone: { title: 'Téléphone de service' },
  map: {
    title: 'Plan de Valmaure', w: 1000, h: 680, ill: 'gen_town',
    params: { theme: 'river', label: 'Valmaure, nuit du 21 au 22 novembre 2026 — vallée de l’Orbe', pts: [[500, 300], [640, 240], [720, 470], [400, 170], [850, 180], [250, 450], [900, 610]] },
    places: [
      { id: 'licorne', name: 'Théâtre de la Licorne', short: 'Licorne', icon: '♛', x: 500, y: 300, sub: 'Plateau, cintres, dessous de scène', pieces: ['A01', 'A03', 'A04', 'A06', 'A07', 'A08', 'A15', 'A16', 'B03', 'B04', 'B05', 'B06', 'B09', 'B12', 'C01', 'C08'], desc: C.places.find((p) => p.id === 'licorne').desc },
      { id: 'cenacle', name: 'Bar Le Cénacle', short: 'Cénacle', icon: '♣', x: 640, y: 240, sub: 'Bar des artistes', pieces: ['C15'], desc: C.places.find((p) => p.id === 'cenacle').desc },
      { id: 'moderne', name: 'Bar Le Moderne', short: 'Moderne', icon: '♪', x: 720, y: 470, sub: 'Quai de l’Orbe', pieces: ['A10', 'C10'], desc: C.places.find((p) => p.id === 'moderne').desc },
      { id: 'liondor', name: 'Hôtel du Lion d’Or', short: 'Lion d’Or', icon: '⌘', x: 400, y: 170, sub: 'Veilleur de nuit', pieces: ['A11', 'C04'], desc: C.places.find((p) => p.id === 'liondor').desc },
      { id: 'tanneurs', name: '12, rue des Tanneurs', short: 'Tanneurs', icon: '⌂', x: 850, y: 180, sub: 'Appartement de Stéphane Kerboul', pieces: ['B17', 'C11'], desc: C.places.find((p) => p.id === 'tanneurs').desc },
      { id: 'villa', name: 'Villa Lescure', short: 'Villa', icon: '⌂', x: 250, y: 450, sub: 'Domicile des Lescure', pieces: ['A09'], desc: C.places.find((p) => p.id === 'villa').desc },
      { id: 'peage', name: 'Péage de Montverne-Nord', short: 'Péage', icon: '⛽', x: 900, y: 610, sub: '38 km', pieces: ['C09'], desc: C.places.find((p) => p.id === 'peage').desc }
    ]
  },
  contacts: [
    { id: 'delorme', num: '04 65 72 30 00', name: 'A. Delorme, procureure', scripts: [
      { when: { act: 3 }, lines: [L('delorme', 'Les réquisitions sont arrivées. Confrontez ceux qui se couvrent, puis venez avec une accusation complète.')] },
      { when: { act: 2 }, lines: [L('delorme', 'Ce n’est pas une chute. Montez aux cintres, et écoutez ce que le micro HF a enregistré.')] },
      { lines: [L('delorme', 'Une bougie allumée, une servante débranchée, une trappe ouverte : quelqu’un a mis en scène cette mort. Commencez par l’heure.')] }] }
  ],
  msgs: [
    { id: 'au_call', act: 2, trig: { after: 2 }, to: 'scientifique', kind: 'video', autopsy: 'au_lescure', from: 'aurore', fromName: 'Dr Aurore Lemaire (appel vidéo)', num: '04 65 72 40 10',
      lines: [L('aurore', 'Docteur Lemaire, IML. Je peux vous montrer le corps en vidéo et répondre à vos questions.')] },
    { id: 'proc1', act: 1, trig: { after: 1 }, kind: 'voice', from: 'delorme', fromName: 'A. Delorme, procureure', num: '04 65 72 30 00',
      variants: [
        { if: 'ep1:solved', lines: [L('delorme', 'Ici A. Delorme, parquet de Montverne. Ma collègue de Rivedieu m’a parlé de vous : l’affaire des thermes de Vaulnay. J’ai besoin de cette rigueur-là.'), L('delorme', 'Bertrand Lescure est mort sous la trappe 3 de son théâtre. On parle d’accident. Je n’y crois pas. Mon numéro : 04 65 72 30 00.')] },
        { lines: [L('delorme', 'Ici A. Delorme, parquet de Montverne. Bertrand Lescure est mort sous la trappe 3 de son théâtre. On parle d’accident. Je n’y crois pas.'), L('delorme', 'Mon numéro est dans le téléphone de service : 04 65 72 30 00.')] }
      ] },
    { id: 'sci2', act: 2, trig: { after: 3 }, to: 'scientifique', kind: 'sms', from: 'delorme', fromName: 'Ingénieure du son (Yasmine Tazi)', num: '04 65 72 30 40',
      text: 'La piste HF 4 est dans votre dossier (B06), avec son timecode. Le timecode démarre à 19 h 30 (B05) : additionnez.' },
    { id: 'proc3', act: 3, trig: { after: 2 }, kind: 'voice', from: 'delorme', fromName: 'A. Delorme, procureure', num: '04 65 72 30 00',
      lines: [L('delorme', 'Message de la procureure. Le veilleur du Lion d’Or et le barman du Cénacle ont parlé. Un alibi raconté à deux doit tenir minute par minute.')] }
  ],
  news: [
    { act: 2, channel: 'ORBE TV', anchor: 'Léa Monfort', title: 'Drame à la Licorne', ill: 'df_tv', params: { channel: 'ORBE TV', head: 'DRAME À LA LICORNE', sub: 'Valmaure, nuit de première' },
      ticker: ['Valmaure : le directeur de la Licorne retrouvé mort', 'La première du « Roi d’hiver » endeuillée', 'Conseil d’administration reporté'],
      lines: [L('journaliste', 'Bonsoir. Bertrand Lescure, directeur du Théâtre de la Licorne, a été retrouvé mort dans le dessous de scène, sous la trappe 3.'), L('journaliste', 'Un : c’est l’agente d’entretien qui l’a découvert, vers 6 h 50. Deux : la bougie allumée près de lui brûlait depuis le début de la soirée.'), L('journaliste', 'Trois : il avait prononcé un discours sur scène à 23 h 05. Quatre : la comédienne Inès Varenne n’est jamais revenue au théâtre après 23 h 15.'), L('journaliste', 'Cinq : le digicode de la porte des artistes a enregistré une entrée à 23 h 31. Six : son épouse n’a eu aucune nouvelle de lui après le discours.')],
      claims: [
        { t: 'Découvert vers 6 h 50 par l’agente d’entretien.', false: false, why: 'Vrai (A08).' },
        { t: 'La bougie brûlait depuis le début de la soirée.', false: true, why: 'Faux : bougie neuve de 30 cm, 3,5 cm par heure, 12,5 cm restants à 6 h 50 : allumée vers 1 h 50 (A07, A01).' },
        { t: 'Discours sur scène à 23 h 05.', false: false, why: 'Vrai (A16).' },
        { t: 'Inès Varenne n’est jamais revenue après 23 h 15.', false: true, why: 'Faux : code 04 à 23 h 22 (A06).' },
        { t: 'Une entrée à 23 h 31 au digicode de la porte des artistes.', false: false, why: 'Vrai (A06).' },
        { t: 'Son épouse n’a eu aucune nouvelle de lui après le discours.', false: true, why: 'Faux : SMS à 23 h 38, réponse à 23 h 40 (A14).' }
      ] },
    { act: 3, channel: 'ORBE TV', anchor: 'Léa Monfort', title: 'L’enquête de la Licorne', ill: 'df_tv', params: { channel: 'ORBE TV', head: 'L’ENQUÊTE DE LA LICORNE', sub: 'Cintres, micro, alibis' },
      ticker: ['Licorne : la thèse de la chute écartée', 'La porteuse 14 au cœur de l’enquête', 'Le fantôme de 1987'],
      lines: [L('journaliste', 'Bonsoir. Un : la porteuse 14 a été retrouvée en position haute, sa corde bloquée par le frein. Deux : le micro HF du directeur se serait éteint au moment de sa mort.'), L('journaliste', 'Trois : cette même porteuse était descendue sans commande en pleine répétition, le 12 novembre. Quatre : le régisseur Raphaël Duroc aurait quitté la régie dès 23 heures.'), L('journaliste', 'Cinq : l’ingénieure du son avait mis des piles neuves dans les émetteurs à 19 h 15. Six : l’auteur Gilles Arbogast n’est jamais revenu dans le théâtre après avoir quitté le foyer.')],
      claims: [
        { t: 'La porteuse 14 était en position haute, corde bloquée par le frein.', false: false, why: 'Vrai (B03).' },
        { t: 'Le micro HF s’est éteint au moment de sa mort.', false: true, why: 'Faux : piles neuves à 19 h 15, 6 h 40 d’autonomie : le micro enregistre jusqu’à 1 h 55 (B05, B06).' },
        { t: 'La porteuse 14 était descendue sans commande en répétition le 12 novembre.', false: false, why: 'Vrai (B13).' },
        { t: 'Raphaël Duroc a quitté la régie dès 23 h.', false: true, why: 'Faux : la régie est encore utilisée à 23 h 40 (B09).' },
        { t: 'Piles neuves dans les émetteurs à 19 h 15.', false: false, why: 'Vrai (B05).' },
        { t: 'Gilles Arbogast n’est jamais revenu dans le théâtre.', false: true, why: 'Faux : il reconnaît le code 09 à 23 h 31 (B08, A06).' }
      ] }
  ],
  frise: (() => {
    const S = ['23:05', '23:50', '00:41', '01:50'];
    const places = [['licorne', 'Théâtre de la Licorne'], ['cenacle', 'Bar Le Cénacle'], ['moderne', 'Bar Le Moderne'], ['liondor', 'Hôtel du Lion d’Or'], ['tanneurs', '12, rue des Tanneurs'], ['villa', 'Villa Lescure'], ['domicile', 'Chez soi (autre)']];
    const HUB = { licorne: 0, cenacle: 4, moderne: 7, liondor: 6, tanneurs: 9, villa: 6 };
    const travel = {}; for (const [a] of places) { if (a === 'domicile') continue; travel[a] = {}; for (const [b] of places) if (b !== 'domicile') travel[a][b] = a === b ? 0 : (a + b === 'cenacleliondor' || a + b === 'liondorcenacle' ? 4 : HUB[a] + HUB[b]); }
    const pr = (place, act, text) => ({ place, act, text }); const cl = (place, src, act = 1) => ({ place, src, act });
    const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
    return { act: 2, slots: S, goal: ['arbogast', 'duroc'], intro: 'Nuit du 21 au 22 novembre 2026, de 23 h 05 à 1 h 50 : où était chacun ?',
      people: [['lescure', 'Bertrand Lescure (la victime)'], ['arbogast', 'Gilles Arbogast'], ['duroc', 'Raphaël Duroc'], ['malo', 'Malo Guérin']].map(([id, name]) => ({ id, name })),
      places: places.map(([id, name]) => ({ id, name })), travel,
      cells: {
        lescure: row(['licorne', 'licorne', 'licorne', 'licorne'], { '23:05': [pr('licorne', 1, 'discours sur scène à 23 h 05 (A16).')], '23:50': [pr('licorne', 2, 'son micro HF enregistre la galerie de chargement (B06).')], '00:41': [pr('licorne', 2, 'son micro HF enregistre jusqu’à 1 h 55 (B05, B06).')], '01:50': [pr('licorne', 1, 'son corps est sous la trappe 3, près d’une bougie allumée vers 1 h 50 (A01, A07).')] }),
        arbogast: row(['licorne', 'licorne', 'cenacle', 'licorne'], {
          '23:50': [pr('licorne', 2, 'il reconnaît être entré par la porte des artistes avec le code 09 à 23 h 31 (B08, A06).')],
          '00:41': [pr('cenacle', 3, 'le barman du Cénacle le sert jusqu’à la fermeture, à 1 h (C15).')],
          '01:50': [pr('licorne', 3, 'il ne rentre au Lion d’Or qu’à 2 h 20, manteau couvert de poussière grise (C04).')]
        }, { '23:05': cl('licorne', 'A11'), '23:50': cl('licorne', 'A11'), '00:41': cl('cenacle', 'A11'), '01:50': cl('liondor', 'A11') }),
        duroc: row(['licorne', 'licorne', 'cenacle', 'licorne'], {
          '23:50': [pr('licorne', 2, 'la régie est utilisée à 23 h 40 (B09).')],
          '00:41': [pr('cenacle', 3, 'le barman du Cénacle le sert jusqu’à la fermeture, à 1 h (C15).')],
          '01:50': [pr('licorne', 2, 'la porte du quai grince sur la piste HF à 1 h 35 (B06) ; seuls Lescure et Duroc en ont la clé (A15).')]
        }, { '23:05': cl('licorne', 'B07', 2), '23:50': cl('licorne', 'B07', 2), '00:41': cl('cenacle', 'B07', 2), '01:50': cl('domicile', 'B07', 2) }),
        malo: row(['licorne', 'moderne', 'moderne', 'moderne'], { '23:50': [pr('moderne', 3, 'il est à l’écran du direct vidéo du Moderne à 23 h 58 (C10).')], '01:50': [pr('moderne', 3, 'il paie par carte au Moderne à 1 h 47 (C10).')] },
          { '23:05': cl('licorne', 'A10'), '23:50': cl('moderne', 'A10'), '00:41': cl('moderne', 'A10'), '01:50': cl('moderne', 'A10') })
      } };
  })(),
  // Autopsie en direct (acte II) : le Dr Lemaire reprend, à la demande, les constatations du rapport B01. Rien de neuf.
  autopsy: [
    { id: 'au_lescure', act: 2, title: 'Autopsie en direct : Bertrand Lescure', docName: 'Dr Aurore Lemaire, IML du CHU de Montverne', from: 'la salle d’autopsie du CHU', limit: 4, extraCost: 10, extraPts: 3,
      ill: 'am_body', params: { v: 1 }, w: 1000, h: 640,
      intro: [L('aurore', 'Docteur Lemaire, je vous ai en vidéo. Mon rapport écrit est dans votre dossier (B01). J’ai le temps de vous montrer quatre choses : dites-moi ce que vous voulez voir.')],
      zones: [
        { id: 'crane', x: 170, y: 300, label: 'Le crâne', key: true, lines: [L('aurore', 'Une fracture à l’arrière du crâne : un enfoncement rectangulaire de 12 centimètres sur 7, aux bords nets. Un objet lourd, plus de dix kilos, à face plane et arêtes vives, porté par-derrière, de haut en bas. Mort presque immédiate.')] },
        { id: 'poignets', x: 560, y: 450, label: 'Les poignets et les avant-bras', key: true, lines: [L('aurore', 'Aucune fracture. Quelqu’un qui tombe de 3,50 mètres tend les bras : poignets et avant-bras cassés. Là, rien.')] },
        { id: 'genoux', x: 760, y: 330, label: 'Les genoux et le bassin', key: true, lines: [L('aurore', 'Rien non plus, ni aux genoux ni au bassin, ni au visage. La plaie du crâne est la seule blessure : il n’est pas tombé de la galerie.')] },
        { id: 'torse', x: 400, y: 300, label: 'Le torse et la chemise', key: true, lines: [L('aurore', 'Deux bandes de compression horizontales, de cinq centimètres, sous les aisselles et en travers du torse, sans réaction vitale : posées après la mort. Et des fibres de polyester orange dans les plis de la chemise.')] },
        { id: 'estomac', x: 500, y: 340, label: 'Le contenu de l’estomac', lines: [L('aurore', 'Champagne et petits fours, pris vers 22 h 55 selon les témoins : le décès se situe entre 23 h et 0 h 30 environ.')] },
        { id: 'mesures', x: 900, y: 320, label: 'Mensurations et toxicologie', lines: [L('aurore', 'Un mètre quatre-vingt-deux, quatre-vingt-un kilos. Alcoolémie 0,2 gramme. Ni médicament ni stupéfiant.')] }
      ] }
  ],
  // Procès éclair : chaque bonne réponse reprend la chaîne de preuves de la solution.
  trial: {
    title: 'Procès éclair', lawyer: 'Me Clarisse Vautrin, avocate de la défense', bonus: 3,
    intro: 'Le juge des libertés vous accorde dix minutes. Me Clarisse Vautrin, avocate de Gilles Arbogast, conteste chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
    outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
    rounds: [
      { objection: '« Une chute dans le noir, madame la juge. La servante était débranchée, il a manqué la trappe 3. »',
        opts: [
          { t: 'Aucune lésion de chute, une seule plaie de 12 × 7 cm portée par-derrière (B01) ; le sang a coulé ailleurs (A01, A02) ; la bougie a été allumée à 1 h 50, sans allumettes sur la victime (A01, A05, A07, A08).', ok: true, reply: [L('avocat', 'Soit, ce n’est pas une chute. Cela ne désigne pas mon client.')] },
          { t: 'La servante ne doit jamais être éteinte.', reply: [L('avocat', 'Un règlement n’est pas une preuve.')] },
          { t: 'Il n’avait presque pas bu.', reply: [L('avocat', 'On tombe aussi à jeun.')] }
        ] },
      { objection: '« Quelle arme ? Vous n’avez rien trouvé. »',
        opts: [
          { t: 'Une barre de fer de la régie.', reply: [L('avocat', 'Laquelle ? Rien dans le dossier.')] },
          { t: 'Six gueuses ajoutées à la porteuse 14 : 81 kg, le poids de la victime (B01, B03, B04) ; la septième manque, elle a la taille de la plaie : c’est l’arme (C01, C02).', ok: true, reply: [L('avocat', 'Une gueuse, donc. Encore faut-il la mettre dans les mains de mon client.')] },
          { t: 'Les marques de sangle sur le torse.', reply: [L('avocat', 'Faites après la mort, dit votre légiste. Ce n’est pas l’arme.')] }
        ] },
      { objection: '« Mon client était au foyer, puis au Cénacle avec la troupe. »',
        opts: [
          { t: 'Il rentre chez lui à 2 h 20.', reply: [L('avocat', 'Après le Cénacle, justement.')] },
          { t: 'Une allumette du Cénacle près de la bougie.', reply: [L('avocat', 'Toute la troupe était au Cénacle.')] },
          { t: 'Il quitte le foyer à 23 h 18 (C08), entre au théâtre à 23 h 31 (A06, B08) ; la piste HF 4 date le coup à 23 h 41 (B05, B06) ; il appelle Raphaël Duroc à 23 h 44 depuis le théâtre (C05) ; son manteau a touché l’arme (C02, C07).', ok: true, reply: [L('avocat', 'Hm. Il était au théâtre, je vous l’accorde.')] }
        ] },
      { objection: '« Pourquoi l’auteur du « Roi d’hiver » s’en prendrait-il à l’homme qui faisait vivre sa pièce ? »',
        opts: [
          { t: 'Parce que la pièce n’est pas de lui : elle est de Simon Vidal (B10, B11, C14), et Bertrand Lescure allait le révéler lundi (C03).', ok: true, reply: [L('avocat', '… Je réserve ma réponse sur ce point.')] },
          { t: 'Pour la reprise parisienne.', reply: [L('avocat', 'Une reprise qui faisait sa fortune : il avait intérêt à ce que Lescure vive.')] },
          { t: 'Ils se détestaient depuis longtemps.', reply: [L('avocat', 'Rien dans le dossier.')] }
        ] }
    ] },
  confront: [
    { id: 'cenacle', act: 3, a: 'arbogast', b: 'duroc', title: 'Arbogast face à Duroc : la nuit du Cénacle',
      intro: 'L’auteur et le régisseur racontent la même soirée. Trop bien. Faites-les se contredire.',
      outro: 'Leur récit commun ne tient plus. Leurs auditions séparées vous attendent.', tooEarly: 'Il vous faut d’abord résoudre l’énigme qui étaye ce point.',
      rounds: [
        { a: 'Le foyer jusqu’à 0 h 15, le Cénacle, puis l’hôtel vers 1 h 15.', b: 'La régie jusqu’à la fermeture, le Cénacle, puis chez moi à 1 h 10.',
          opts: [
            { t: 'Monsieur Arbogast, le veilleur du Lion d’Or vous voit rentrer à 2 h 20, manteau couvert de poussière grise (C04).', ok: true, reply: [L('arbogast', 'J’ai marché. J’avais besoin de marcher.', true), L('duroc', 'Moi, je suis rentré, je n’en sais rien.')] },
            { t: 'Monsieur Duroc, aimiez-vous travailler pour Bertrand Lescure ?', reply: [L('duroc', 'Trente ans de maison. On s’engueulait, on s’estimait.')] },
            { t: 'Monsieur Arbogast, la pièce était-elle un succès ?', reply: [L('arbogast', 'Triomphale. Il me l’a dit lui-même.')] }
          ] },
        { a: 'J’ai marché le long de l’Orbe.', b: 'Je dormais à 1 h 30.',
          opts: [
            { t: 'Vous quittez le Cénacle ensemble à la fermeture, à 1 h (C15).', reply: [L('duroc', 'On est sortis ensemble, et chacun est rentré chez soi.'), L('arbogast', 'Exactement.')] },
            { t: 'À 1 h 35, la porte du quai grince sur la piste HF (B06) ; seuls M. Lescure et vous, monsieur Duroc, en aviez la clé (A15).', ok: true, requires: ['z:decors'], reply: [L('duroc', 'N’importe qui pouvait… non. Personne d’autre.', true), L('arbogast', 'Raphaël, ne dis plus rien.', true)] },
            { t: 'Monsieur Arbogast, quel était votre rôle dans la troupe en 1987 ?', reply: [L('arbogast', 'Secrétaire. Une autre vie.')] }
          ] },
        { a: 'Ça ne prouve rien contre moi.', b: 'Je suis revenu vérifier une porteuse. Seul.',
          opts: [
            { t: 'À 23 h 44, monsieur Arbogast, vous appelez monsieur Duroc pendant 1 min 52 (C05).', ok: true, requires: ['z:alibis'], reply: [L('duroc', '… Il m’a appelé. Il a dit : « Il est arrivé quelque chose. »', true), L('arbogast', 'Je veux un avocat.', true)] },
            { t: 'Monsieur Duroc, la porteuse 14 avait-elle déjà eu un incident ?', reply: [L('duroc', 'Le 12 novembre, oui. Malo a eu un avertissement.')] },
            { t: 'Monsieur Arbogast, connaissiez-vous Simon Vidal ?', reply: [L('arbogast', 'Tout le monde le connaissait. Il est mort dans l’incendie.')] }
          ] }
      ] }
  ],
  replay: {
    title: 'La nuit rejouée', credits: 'D’après le dossier de la police judiciaire de Montverne.', witnesses: [],
    frames: [
      { t: '3 mars 1987', ill: 'incendie', tags: ['acc:pourquoi', 'hint:acte3', 'hint:carnet'], narr: tl('03/03/1987 16:20') + ' ' + tl('04/03/1987') },
      { t: '21 novembre, 23 h 05', ill: 'foyer', tags: ['frise:lescure:23:05', 'frise:arbogast:23:05'], narr: tl('21/11 23:05') },
      { t: '23 h 22', ill: 'facadelicorne', tags: ['hint:contra', 'hint:tablette'], narr: tl('21/11 23:22') + ' ' + tl('21/11 23:24') },
      { t: '23 h 31', ill: 'facadelicorne', tags: ['frise:arbogast:23:50'], narr: tl('21/11 23:31') },
      { t: '23 h 41', ill: 'cintres', tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:coup', 'frise:lescure:23:50'], narr: tl('21/11 23:41') },
      { t: '23 h 44', ill: 'poutre', tags: ['acc:complice', 'hint:alibis', 'frise:duroc:23:50'], narr: tl('21/11 23:44') },
      { t: '0 h 28', ill: 'servante', tags: [], narr: tl('22/11 00:28') + ' ' + tl('22/11 00:31') },
      { t: '0 h 41', ill: 'foyer', params: { v: 2 }, tags: ['frise:arbogast:00:41', 'frise:duroc:00:41'], narr: tl('22/11 00:41') },
      { t: '1 h 35', ill: 'licorneplan', tags: ['hint:decors', 'hint:manoeuvre', 'frise:duroc:01:50'], narr: tl('22/11 01:35') },
      { t: '1 h 40', ill: 'cintres', tags: ['acc:mise', 'hint:porteuse', 'hint:deplace'], narr: tl('22/11 01:40') },
      { t: '1 h 50', ill: 'bougie', tags: ['hint:acte2', 'frise:lescure:01:50', 'frise:malo:01:50'], narr: tl('22/11 01:50') + ' ' + tl('22/11 01:47') },
      { t: '2 h 20', ill: 'dessous', tags: ['frise:arbogast:01:50', 'chrono'], narr: tl('22/11 02:20') + ' ' + tl('22/11 06:50') }
    ]
  }
};
// Idées de l'épisode 5 (appel du parquet, aveu en direct) : voir episodes/retro-five.mjs.
const R5 = RETRO5[2];
export default { ...EXT, chief: R5.chief, crack: R5.crack, msgs: [...EXT.msgs, ...R5.msgs] };
