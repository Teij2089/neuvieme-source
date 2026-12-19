// La Neuvième Source — améliorations ajoutées après coup (épisode 1).
// Tout reprend des faits déjà présents dans les pièces : aucune nouvelle preuve, même solution.
// Non appliqué ici (cela ajouterait des preuves ou changerait l'histoire) : labo à délai, perquisition minutée,
// lieux fermés à clé, témoin qui disparaît ; photos à zoomer : déjà dans les planches photo des pièces.
import fs from 'node:fs';
const C = JSON.parse(fs.readFileSync(new URL('../case.json', import.meta.url), 'utf8'));
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });
const tl = (t) => { const x = C.timeline.find((e) => e.t === t); if (!x) throw new Error('Chronologie : ' + t); return x.what; };

import { RETRO5 } from './retro-five.mjs';
const EXT = {
  voices: { ouaret: { name: 'Dr Samia Ouaret', pitch: 1.15, rate: 1 }, avocat: { name: 'Me Hugues Delmas', pitch: 0.75, rate: 1 }, vernhes: { name: 'C. Vernhes, procureure', pitch: 1.1, rate: 1 }, journaliste: { name: 'Thomas Ribière (Céraud TV)', pitch: 0.9, rate: 1.1 }, sys: {} },
  roles: {
    map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
    list: [
      { id: 'terrain', icon: '▲', name: 'Chef d’équipe (Terrain)', power: [], powerText: 'mener les constatations sur place.', brief: 'Vous dirigez les constatations aux Thermes : plans, photos, traces.', secret: 'Vous avez parcouru le sous-sol ce matin : la **chaufferie** a une **trappe extérieure côté nord**, et un **tunnel** part du sous-sol technique (plan A04). Une trappe ne passe pas par la centrale de badges.' },
      { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: [], powerText: 'lire les analyses et les mesures.', brief: 'Vous interprétez les mesures : météo, autopsie, eaux, montre connectée.', secret: 'La station météo des Thermes est formelle (A06) : la neige commence à **23 h 10** et tombe à un rythme régulier. **Toute trace dans la neige est postérieure à 23 h 10**, et son épaisseur dit quand elle a été faite.' },
      { id: 'interrogatoire', icon: '■', name: 'Enquêteur des auditions', power: [], powerText: 'mener les interrogatoires.', brief: 'Vous menez les auditions et repérez les contradictions.', secret: 'Dans les auditions de ce matin, deux personnes ont parlé d’un retour impossible : vérifiez ce que dit **Lucas Bréhal** de sa nuit (A12) avec la **centrale de badges** (A05).' },
      { id: 'archives', icon: '◆', name: 'Analyste des archives', power: [], powerText: 'recouper les registres.', brief: 'Vous recoupez les registres, badges, relevés et documents anciens.', secret: 'La centrale de badges (A05) enregistre des **badges**, pas des personnes : un badge peut être utilisé par quelqu’un d’autre que son titulaire, même après sa mort.' }
    ]
  },
  chrono: { start: '09:00', minutes: 180, label: 'Point presse du parquet', optional: true, defaultOn: false,
    optionalText: '3 heures en temps réel avant le point presse de la procureure, avec une pause possible. Facultatif dans cet épisode : sans chrono, l’enquête se joue comme avant.',
    text: 'La procureure fait un point presse à midi. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
    end: { short: 'Délai dépassé', label: 'Accusation après le point presse', penalty: 10, text: 'Votre accusation est arrivée après le point presse de la procureure.' } },
  search: { min: 15, pts: 5 },
  bonus: { news: 3, frise: 5 },
  phone: { title: 'Téléphone de service' },
  map: {
    title: 'Plan de Vaulnay-les-Bains', w: 1000, h: 680, ill: 'gen_town',
    params: { theme: 'snow', label: 'Vaulnay-les-Bains, nuit du 7 au 8 février 2026 — neige', pts: [[480, 330], [700, 220], [640, 470], [260, 180], [250, 470], [560, 150], [900, 600], [380, 560]] },
    places: [
      { id: 'thermes', name: 'Grands Thermes de Vaulnay', short: 'Thermes', icon: '♨', x: 480, y: 330, sub: 'Grand Bassin, sous-sol, chaufferie', pieces: ['A01', 'A03', 'A04', 'A05', 'A08', 'B09', 'B11', 'B15', 'B16'], desc: C.places.find((p) => p.id === 'thermes').desc },
      { id: 'capucins', name: 'Galerie des Capucins', short: 'Capucins', icon: '⛏', x: 390, y: 430, act: 3, sub: '28 m sous l’aile nord', pieces: ['C01', 'C02', 'C15'], desc: C.places.find((p) => p.id === 'capucins').desc },
      { id: 'hotel', name: 'Hôtel du Parc', short: 'Hôtel', icon: '⌘', x: 700, y: 220, sub: 'Face au parc thermal', pieces: ['B06', 'C04'], desc: C.places.find((p) => p.id === 'hotel').desc },
      { id: 'kursaal', name: 'Kursaal', short: 'Kursaal', icon: '♪', x: 640, y: 470, sub: 'Nuit du Jazz', pieces: ['A10', 'C08'], desc: C.places.find((p) => p.id === 'kursaal').desc },
      { id: 'etude', name: 'Étude de Me Paul Marsac', short: 'Étude', icon: '§', x: 260, y: 180, sub: '8, rue Thiers', pieces: ['A16', 'C10'], desc: C.places.find((p) => p.id === 'etude').desc },
      { id: 'sorbiers', name: 'Villa Les Sorbiers', short: 'Sorbiers', icon: '⌂', x: 250, y: 470, sub: 'Domicile des Marsac', pieces: ['A09', 'C11'], desc: C.places.find((p) => p.id === 'sorbiers').desc },
      { id: 'forges', name: 'Rue des Forges', short: 'Forges', icon: '⚒', x: 560, y: 150, sub: 'Domicile d’Antoine Fargeas', pieces: ['A11', 'B05'], desc: C.places.find((p) => p.id === 'forges').desc },
      { id: 'staure', name: 'Station de mesure de Saint-Aure', short: 'Saint-Aure', icon: '◎', x: 900, y: 600, sub: 'Nadia Benali', pieces: ['B17', 'C09'], desc: C.places.find((p) => p.id === 'staure').desc },
      { id: 'mmg', name: 'Maison médicale de garde', short: 'Garde', icon: '✚', x: 380, y: 560, sub: 'Dr Claude Arnaud', pieces: ['C13', 'C16'], desc: C.places.find((p) => p.id === 'mmg').desc }
    ]
  },
  contacts: [
    { id: 'vernhes', num: '04 65 71 30 00', name: 'C. Vernhes, procureure', scripts: [
      { when: { act: 3 }, lines: [L('vernhes', 'La galerie des Capucins est ouverte. Vérifiez chaque alibi et venez me voir avec une accusation complète : qui, avec qui, comment, où, quand, pourquoi, et la mise en scène.')] },
      { when: { act: 2 }, lines: [L('vernhes', 'L’autopsie dit noyade, mais l’eau des poumons pose question. Comparez les analyses. Et datez les traces dans la neige.')] },
      { lines: [L('vernhes', 'Je n’ai jamais cru au malaise. Elle devait tenir une conférence de presse lundi à 11 h, sans dire pourquoi. Commencez par l’heure de la mort et la tablette.')] }] }
  ],
  msgs: [
    { id: 'au_call', act: 2, trig: { after: 2 }, to: 'scientifique', kind: 'video', autopsy: 'au_marsac', from: 'ouaret', fromName: 'Dr Samia Ouaret (appel vidéo)', num: '04 65 71 40 10',
      lines: [L('ouaret', 'Docteur Ouaret, IML. Je peux vous montrer le corps en vidéo et répondre à vos questions.')] },
    { id: 'proc1', act: 1, trig: { after: 1 }, kind: 'voice', from: 'vernhes', fromName: 'C. Vernhes, procureure', num: '04 65 71 30 00',
      lines: [L('vernhes', 'Ici C. Vernhes, parquet de Rivedieu. La brigade parle de malaise. Moi, je veux savoir pourquoi la directrice des Thermes convoquait la presse lundi à 11 h.'), L('vernhes', 'Je vous ai laissé mon numéro dans le téléphone de service : 04 65 71 30 00. Rappelez-moi quand vous en saurez plus.')] },
    { id: 'sci2', act: 2, trig: { after: 3 }, to: 'scientifique', kind: 'sms', from: 'vernhes', fromName: 'Laboratoire de Rivedieu', num: '04 65 71 30 40',
      text: 'Laboratoire : l’analyse comparative des eaux (B02) et l’extraction de la montre connectée (B03) sont dans votre dossier. Regardez la température et le pouls minute par minute.' },
    { id: 'proc3', act: 3, trig: { after: 2 }, kind: 'voice', from: 'vernhes', fromName: 'C. Vernhes, procureure', num: '04 65 71 30 00',
      lines: [L('vernhes', 'Message de la procureure. Les réquisitions téléphoniques et la main courante de l’Hôtel du Parc sont arrivées. Un alibi qui repose sur un bar fermé ne vaut rien. Bon courage.')] }
  ],
  news: [
    { act: 2, channel: 'CÉRAUD TV', anchor: 'Thomas Ribière', title: 'Drame aux Grands Thermes', ill: 'df_tv', params: { channel: 'CÉRAUD TV', head: 'DRAME AUX THERMES', sub: 'Vaulnay-les-Bains sous la neige' },
      ticker: ['Vaulnay : la directrice des Grands Thermes retrouvée morte', '9 cm de neige cette nuit sur la station', 'Conférence de presse annulée lundi'],
      lines: [L('journaliste', 'Bonsoir. Vaulnay-les-Bains est sous le choc : Hélène Marsac, directrice des Grands Thermes, a été retrouvée morte dans le Grand Bassin.'), L('journaliste', 'Un : c’est un agent d’entretien qui l’a découverte, peu avant 6 h 45. Deux : selon nos sources, le maître-nageur Lucas Bréhal n’est pas revenu aux Thermes après sa journée.'), L('journaliste', 'Trois : il a neigé cette nuit-là à partir de 23 h 10. Quatre : sa fille Juliette affirme ne pas lui avoir parlé de la soirée, et rien ne la contredit.'), L('journaliste', 'Cinq : sur le répondeur de l’étude de son mari, elle avait laissé ce message : « Ce soir, je règle une vieille histoire. » Six : elle serait entrée aux Thermes vers 23 heures par l’entrée principale.')],
      claims: [
        { t: 'Elle a été découverte par un agent d’entretien, peu avant 6 h 45.', false: false, why: 'Vrai (A08).' },
        { t: 'Lucas Bréhal n’est pas revenu aux Thermes après sa journée.', false: true, why: 'Faux : son badge entre par la porte du personnel à 0 h 50 (A05).' },
        { t: 'Il a neigé à partir de 23 h 10.', false: false, why: 'Vrai (A06).' },
        { t: 'Juliette n’a pas parlé à sa mère de la soirée.', false: true, why: 'Faux : appel de 2 min 06 à 22 h 40 (A14).' },
        { t: 'Message sur le répondeur de l’étude : « Ce soir, je règle une vieille histoire. »', false: false, why: 'Vrai (A16).' },
        { t: 'Elle serait entrée vers 23 h par l’entrée principale.', false: true, why: 'Faux : son badge entre par la porte du personnel à 21 h 55 (A05).' }
      ] },
    { act: 3, channel: 'CÉRAUD TV', anchor: 'Thomas Ribière', title: 'L’enquête des Thermes', ill: 'df_tv', params: { channel: 'CÉRAUD TV', head: 'L’ENQUÊTE DES THERMES', sub: 'Autopsie, neige, alibis' },
      ticker: ['Thermes : la piste du malaise abandonnée', 'La neige a fondu sur le parking', 'Source Céraude SA dément tout lien'],
      lines: [L('journaliste', 'Bonsoir. Un : l’autopsie conclut à une noyade, sans aucun signe de malaise cardiaque. Deux : la montre connectée de la victime montrerait que son cœur s’est arrêté à 1 h 20.'), L('journaliste', 'Trois : sur le parking du personnel, un véhicule est resté garé pendant la chute de neige. Quatre : à part la voiture de la victime, aucune voiture n’a stationné sur ce parking cette nuit-là.'), L('journaliste', 'Cinq : deux séries de pas partent de la trappe de la chaufferie. Six : le directeur technique, Antoine Fargeas, maintient qu’il était chez lui dès 21 heures.')],
      claims: [
        { t: 'L’autopsie conclut à une noyade, sans malaise cardiaque.', false: false, why: 'Vrai (B01).' },
        { t: 'La montre montre que son cœur s’est arrêté à 1 h 20.', false: true, why: 'Faux : le pouls s’arrête à 23 h 14 ; à 1 h 20, c’est la température de la montre qui remonte, plongée dans l’eau à 36 °C (B03).' },
        { t: 'Un véhicule est resté garé sur le parking du personnel pendant la chute de neige.', false: false, why: 'Vrai : 5 cm de neige sur l’emplacement 14, 9 cm ailleurs (B16).' },
        { t: 'Aucune voiture n’a stationné sur le parking à part celle de la victime.', false: true, why: 'Faux : l’emplacement 14 (B16).' },
        { t: 'Deux séries de pas partent de la trappe de la chaufferie.', false: false, why: 'Vrai (B16, B15).' },
        { t: 'Antoine Fargeas maintient qu’il était chez lui dès 21 h.', false: true, why: 'Faux : il revient sur sa déclaration et parle du bar de l’hôtel (B05).' }
      ] }
  ],
  frise: (() => {
    const S = ['23:05', '23:14', '23:31', '00:50'];
    const places = [['thermes', 'Thermes (bassin, sous-sol, galerie)'], ['hotel', 'Hôtel du Parc'], ['kursaal', 'Kursaal'], ['etude', 'Étude de Me Marsac'], ['sorbiers', 'Villa Les Sorbiers'], ['forges', 'Rue des Forges'], ['domicile', 'Chez soi (autre)']];
    const HUB = { thermes: 0, hotel: 10, kursaal: 7, etude: 12, sorbiers: 8, forges: 9 };
    const travel = {}; for (const [a] of places) { if (a === 'domicile') continue; travel[a] = {}; for (const [b] of places) if (b !== 'domicile') travel[a][b] = a === b ? 0 : HUB[a] + HUB[b]; }
    const pr = (place, act, text) => ({ place, act, text }); const cl = (place, src, act = 1) => ({ place, src, act });
    const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
    const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
    return { act: 2, slots: S, goal: ['antoine', 'vasseur'], intro: 'Nuit du 7 au 8 février 2026, de 23 h 05 à 0 h 50 : où était chacun ?',
      people: [['helene', 'Hélène Marsac (la victime)'], ['antoine', 'Antoine Fargeas'], ['vasseur', 'Gérald Vasseur'], ['paul', 'Paul Marsac'], ['lucas', 'Lucas Bréhal']].map(([id, name]) => ({ id, name })),
      places: places.map(([id, name]) => ({ id, name })), travel,
      cells: {
        helene: row(['thermes', 'thermes', 'thermes', 'thermes'], all(() => [pr('thermes', 1, 'son badge entre par la porte du personnel à 21 h 55 et ne ressort jamais (A05).')])),
        antoine: row(['thermes', 'thermes', 'thermes', 'thermes'], {
          '23:05': [pr('thermes', 3, 'rendez-vous « Ce soir 23 h, aux C. » — « J’y serai » (A14) ; le veilleur de l’hôtel ne l’a jamais vu et le bar a fermé à 22 h 45 (C04).')],
          '23:14': [pr('thermes', 3, 'le veilleur de l’hôtel ne l’a jamais vu (C04) ; il appelle depuis la borne des Thermes à 23 h 31 (C05).')],
          '23:31': [pr('thermes', 3, 'il appelle à 23 h 31 depuis la borne Vaulnay-Thermes (C05).')],
          '00:50': [pr('thermes', 3, 'son téléphone ne se signale plus de 23 h 35 à 2 h 41 : il est sous terre (C05).')]
        }, { '23:05': cl('hotel', 'B05', 2), '23:14': cl('hotel', 'B05', 2), '23:31': cl('hotel', 'B05', 2), '00:50': cl('forges', 'A11') }),
        vasseur: row(['hotel', 'hotel', 'hotel', 'thermes'], {
          '23:05': [pr('hotel', 3, 'il monte à sa chambre à 23 h 05 (C04).')], '23:14': [pr('hotel', 3, 'son téléphone est sous la borne Vaulnay-Parc de 23 h à 0 h 30 (C05).')], '23:31': [pr('hotel', 3, 'son téléphone est sous la borne Vaulnay-Parc de 23 h à 0 h 30 (C05).')],
          '00:50': [pr('thermes', 3, 'il sort de l’hôtel à 0 h 25 (C04) ; son téléphone passe sous la borne Vaulnay-Thermes de 0 h 36 à 2 h 34 (C05).')]
        }, all(() => cl('hotel', 'B06', 2))),
        paul: row(['etude', 'etude', 'etude', 'etude'], all(() => [pr('etude', 3, 'l’alarme de son étude est désactivée de 22 h 52 à 2 h 31 (C10).')]), all(() => cl('sorbiers', 'A09'))),
        lucas: row(['kursaal', 'kursaal', 'kursaal', 'thermes'], { '23:05': [pr('kursaal', 3, 'le quintette entre en scène à 23 h 02 (C08).')], '23:14': [pr('kursaal', 3, 'il joue au Kursaal (C08).')], '23:31': [pr('kursaal', 3, 'il joue au Kursaal (C08).')], '00:50': [pr('thermes', 1, 'son badge entre aux Thermes à 0 h 50 (A05).')] },
          { '23:05': cl('kursaal', 'A12'), '23:14': cl('kursaal', 'A12'), '23:31': cl('kursaal', 'A12'), '00:50': cl('domicile', 'A12') })
      } };
  })(),
  // Autopsie en direct (acte II) : le Dr Ouaret reprend, à la demande, les constatations du rapport B01. Rien de neuf.
  autopsy: [
    { id: 'au_marsac', act: 2, title: 'Autopsie en direct : Hélène Marsac', docName: 'Dr Samia Ouaret, IML du CHU de Rivedieu', from: 'la salle d’autopsie du CHU', limit: 4, extraCost: 10, extraPts: 3,
      ill: 'am_body', params: { v: 1 }, w: 1000, h: 640,
      intro: [L('ouaret', 'Docteur Ouaret, je vous ai en vidéo. Mon rapport écrit est dans votre dossier (B01). J’ai le temps de vous montrer quatre choses avant ma prochaine autopsie : dites-moi ce que vous voulez voir.')],
      zones: [
        { id: 'epaules', x: 300, y: 285, label: 'Les épaules et la nuque', key: true, lines: [L('ouaret', 'Des ecchymoses récentes sur les deux épaules et sur la nuque, en forme d’appuis de doigts. Quelqu’un se tenait derrière elle et l’a maintenue sous l’eau.')] },
        { id: 'poumons', x: 420, y: 320, label: 'Les voies respiratoires', key: true, lines: [L('ouaret', 'Mousse dans la trachée et les bronches, poumons distendus, eau dans l’estomac : c’est une noyade, elle respirait encore en entrant dans l’eau. J’ai envoyé le liquide des poumons au laboratoire d’hydrologie : comparez avec leur rapport (B02).')] },
        { id: 'genoux', x: 760, y: 330, label: 'Les genoux', key: true, lines: [L('ouaret', 'Des écorchures récentes aux deux genoux, souillées d’un dépôt d’oxyde de fer et de calcite, des concrétions minérales. Ce n’est pas du carrelage : rien ne correspond aux bords ni au fond du Grand Bassin.')] },
        { id: 'mains', x: 560, y: 450, label: 'Les mains', lines: [L('ouaret', 'Trois ongles cassés à la main droite, et la paume droite écorchée avec le même dépôt minéral que les genoux.')] },
        { id: 'estomac', x: 500, y: 300, label: 'Le contenu de l’estomac', key: true, lines: [L('ouaret', 'Le dernier repas, gratin et salade, a été pris vers 19 h selon son mari. La digestion donne un décès trois à quatre heures après : entre 22 h et 23 h 30 environ. La température du corps ne sert à rien : il est resté des heures dans une eau à 36 °C.')] },
        { id: 'coeur', x: 360, y: 300, label: 'Le cœur et la toxicologie', lines: [L('ouaret', 'Le cœur est sain : aucun signe de malaise. Alcoolémie nulle, ni médicament ni stupéfiant. Le malaise pendant une ronde, je n’y crois pas.')] }
      ] }
  ],
  // Procès éclair : chaque bonne réponse reprend la chaîne de preuves de la solution.
  trial: {
    title: 'Procès éclair', lawyer: 'Me Hugues Delmas, avocat de la défense', bonus: 3,
    intro: 'Le juge des libertés vous accorde dix minutes. Me Hugues Delmas, avocat d’Antoine Fargeas, conteste chaque point. Présentez la bonne preuve, une à la fois : réfuter du premier coup rapporte des points.',
    outro: 'Le juge referme le dossier : « Les preuves sont concordantes. La détention provisoire est ordonnée. »',
    rounds: [
      { objection: '« Un malaise pendant une ronde, monsieur le juge. Le badge de la victime passe à 1 h 12, l’éclairage du Grand Bassin s’allume : elle y est tombée. »',
        opts: [
          { t: 'Le Dr Arnaud n’a pas vu le corps assez longtemps.', reply: [L('avocat', 'Une opinion contre une autre. Montrez-moi des faits.')] },
          { t: 'Noyade avec maintien par-derrière, entre 22 h et 23 h 30 (B01) ; eau des poumons à 11 °C, sans chlore, lithinée et ferrugineuse : la source n° 9 (B02) ; la montre date la noyade à 23 h 14 et l’entrée dans le Grand Bassin à 1 h 20 (B03).', ok: true, reply: [L('avocat', 'Soit : elle est morte ailleurs, plus tôt. Cela ne désigne pas mon client.')] },
          { t: 'Un badge peut être utilisé par quelqu’un d’autre.', reply: [L('avocat', 'Peut. Vous avez une preuve qu’il l’a été ?')] }
        ] },
      { objection: '« Mon client était au bar de l’Hôtel du Parc toute la soirée. »',
        opts: [
          { t: 'Il chausse du 42.', reply: [L('avocat', 'Comme un homme sur trois.')] },
          { t: 'Il possède une clé de la trappe.', reply: [L('avocat', 'Avoir une clé ne veut pas dire s’en servir.')] },
          { t: 'Le bar a fermé à 22 h 45 et personne ne l’y a vu (C04) ; il avait répondu « J’y serai » au rendez-vous de 23 h aux Capucins (A14), puis menti (A11).', ok: true, reply: [L('avocat', 'Hm. Admettons qu’il n’était pas au bar.')] }
        ] },
      { objection: '« Et il aurait remonté seul un corps par le tunnel ? Votre complice est imaginaire. »',
        opts: [
          { t: 'À 23 h 31, son téléphone appelle le 06 39 98 4• 27 depuis les Thermes : Gérald Vasseur, la maire étant en visio sur l’autre numéro (C05, C12, A14) ; Vasseur sort de l’hôtel de 0 h 25 à 2 h 45 (C04), sa voiture reste deux heures sur l’emplacement 14 (B16, C06).', ok: true, reply: [L('avocat', 'Je laisse mon confrère de M. Vasseur répondre de son client.')] },
          { t: 'La bâche a été retrouvée.', reply: [L('avocat', 'Une bâche ne dit pas qui la portait.')] },
          { t: 'Vasseur voulait la source.', reply: [L('avocat', 'Vouloir une source n’est pas porter un corps.')] }
        ] },
      { objection: '« Pourquoi un directeur technique estimé tuerait-il sa directrice ? »',
        opts: [
          { t: 'Ils se disputaient le budget des travaux.', reply: [L('avocat', 'On ne tue pas pour un budget. Rien dans le dossier.')] },
          { t: 'Il voulait prendre sa place.', reply: [L('avocat', 'Rien dans le dossier ne le dit.')] },
          { t: 'Elle allait révéler lundi la mort de Marc Ternier en 2011 et le mur qu’ils avaient monté ensemble (C02, C03, C15).', ok: true, reply: [L('avocat', '… Je réserve ma réponse sur ce point.')] }
        ] }
    ] },
  confront: [
    { id: 'alibi', act: 3, a: 'antoine', b: 'vasseur', title: 'Fargeas face à Vasseur : l’alibi du bar',
      intro: 'Le directeur technique et l’industriel se fournissent un alibi mutuel. Face à face, chacun guette l’autre.',
      outro: 'L’alibi du bar s’effondre. Les deux hommes se taisent ; leurs auditions séparées vous attendent.', tooEarly: 'Il vous faut d’abord résoudre l’énigme qui étaye ce point.',
      rounds: [
        { a: 'J’étais au bar de l’Hôtel du Parc avec M. Vasseur, de 23 h à minuit et demi.', b: 'C’est exact. Nous avons parlé affaires jusqu’à minuit et demi.',
          opts: [
            { t: 'Le bar de l’Hôtel du Parc a fermé à 22 h 45, et le veilleur n’a jamais vu M. Fargeas (C04).', ok: true, reply: [L('vasseur', '… Nous étions peut-être au salon, alors.', true), L('antoine', 'Au salon, oui.', true)] },
            { t: 'Monsieur Vasseur, connaissiez-vous Hélène Marsac ?', reply: [L('vasseur', 'Comme tout le monde à Vaulnay. Une femme remarquable.')] },
            { t: 'Monsieur Fargeas, que buviez-vous ?', reply: [L('antoine', 'Un whisky. Je ne vois pas le rapport.')] }
          ] },
        { a: 'Au salon, donc. Puis je suis rentré.', b: 'Et je suis monté me coucher. Je n’ai pas quitté l’hôtel.',
          opts: [
            { t: 'Le salon était vide à 23 h et M. Vasseur monte à sa chambre à 23 h 05 (C04).', reply: [L('vasseur', 'J’ai pu me tromper d’heure.'), L('antoine', 'On ne regardait pas la montre.')] },
            { t: 'À 23 h 31, monsieur Fargeas, vous passez un appel de 4 min 02 depuis la borne des Thermes, vers le numéro de M. Vasseur (C05).', ok: true, requires: ['z:appel'], reply: [L('antoine', 'J’étais passé aux Thermes vérifier une pompe.', true), L('vasseur', 'Il m’a appelé, oui. Et alors ?', true)] },
            { t: 'Monsieur Vasseur, pourquoi êtes-vous à Vaulnay ?', reply: [L('vasseur', 'Les affaires. Source Céraude a des projets ici.')] }
          ] },
        { a: 'Un appel ne prouve rien.', b: 'Je dormais. Le veilleur vous le dira.',
          opts: [
            { t: 'Le veilleur vous voit sortir à 0 h 25 et rentrer à 2 h 45, chaussures trempées (C04) ; votre téléphone est sous la borne des Thermes de 0 h 36 à 2 h 34 (C05).', ok: true, reply: [L('vasseur', '… Une promenade. Il fallait que je réfléchisse.', true), L('antoine', 'Gérald, tais-toi.', true)] },
            { t: 'Monsieur Fargeas, aviez-vous une raison d’en vouloir à la directrice ?', reply: [L('antoine', 'Aucune. Nous travaillions ensemble depuis quinze ans.')] },
            { t: 'Monsieur Vasseur, votre voiture est-elle une berline noire ?', reply: [L('vasseur', 'Oui. Comme beaucoup.')] }
          ] }
      ] }
  ],
  replay: {
    title: 'La nuit rejouée', credits: 'D’après le dossier de la section de recherches de Rivedieu.', witnesses: [],
    frames: [
      { t: '7 février, 21 h 40', ill: 'facade', tags: ['hint:tablette', 'acc:pourquoi'], narr: tl('07/02 21:40') },
      { t: '21 h 55', ill: 'facade', tags: ['frise:helene:23:05'], narr: tl('07/02 21:55') },
      { t: '22 h 40', ill: 'concert', tags: ['hint:contra'], narr: tl('07/02 22:40') },
      { t: '23 h 02', ill: 'concert', tags: ['frise:lucas:23:05', 'frise:lucas:23:14', 'hint:concert'], narr: tl('07/02 23:02') + ' ' + tl('07/02 23:05') },
      { t: '23 h 14', ill: 'wall', tags: ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'frise:antoine:23:14', 'frise:helene:23:14', 'hint:montre', 'hint:heure'], narr: tl('07/02 23:14') },
      { t: '23 h 31', ill: 'thermesplan', tags: ['acc:complice', 'hint:appel', 'frise:antoine:23:31', 'frise:vasseur:23:31', 'hint:alibis'], narr: tl('07/02 23:31') },
      { t: '0 h 35', ill: 'parking', tags: ['hint:parking', 'frise:vasseur:00:50'], narr: tl('08/02 00:25') + ' ' + tl('08/02 00:35') },
      { t: '0 h 50', ill: 'lifeguard', tags: ['frise:lucas:00:50'], narr: tl('08/02 00:50') },
      { t: '1 h 12', ill: 'pool', tags: ['acc:mise', 'hint:acces'], narr: tl('08/02 01:12') + ' ' + tl('08/02 01:20') },
      { t: '2 h 25', ill: 'hatch', tags: ['hint:acte2'], narr: tl('08/02 02:25') },
      { t: '2011', ill: 'oldphoto', tags: ['acc:pourquoi', 'hint:carnet', 'hint:mdp', 'hint:acte3'], narr: tl('21/01/2011 21:00') },
      { t: '8 février, 6 h 39', ill: 'pool', tags: ['chrono'], narr: tl('08/02 06:39') }
    ]
  }
};
// Idées de l'épisode 5 (appel du parquet, aveu en direct) : voir episodes/retro-five.mjs.
const R5 = RETRO5[1];
export default { ...EXT, chief: R5.chief, crack: R5.crack, msgs: [...EXT.msgs, ...R5.msgs] };
