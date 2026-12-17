// Génère le dossier imprimable (PDF A4) depuis case.json, avec QR codes pointant vers BASE_URL.
//   BASE_URL=https://exemple.github.io/neuvieme-source/ node src/build/print.mjs              (épisode 1 → print/)
//   EPISODE=2 BASE_URL=https://exemple.github.io/neuvieme-source/ node src/build/print.mjs    (épisode 2 → print/la-servante/)
import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import { ROOT, EP, loadCase, baseUrl, mkdirp, rmrf } from './lib.mjs';
import { chromium } from './pw.mjs';
import { renderPiece, renderPhoneTranscript, renderMailTranscript } from '../render/docs.mjs';
import { portrait } from '../render/illustrations.mjs';
import { rich, escapeHtml as esc } from '../render/typo.mjs';

const C = loadCase();
const BASE = baseUrl();
const OUT = EP.print;
const HTML = EP.html;
// Textes imprimés propres à l'épisode (valeurs par défaut : épisode 1)
const PR = Object.assign({
  briefOrg: 'PARQUET DE RIVEDIEU — SECTION DE RECHERCHES', briefRef: 'Ordre de mission — 08/02/2026, 8 h 30',
  briefContext: 'La brigade de Vaulnay penche pour un accident : un malaise pendant une ronde de nuit. La procureure n’y croit qu’à moitié : la directrice des Thermes devait tenir une conférence de presse lundi à 11 h, sans en dire l’objet à personne.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Hélène Marsac. S’il s’agit d’un crime : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La procureure de la République,', briefSign: 'C. Vernhes',
  hook: 'Vaulnay-les-Bains, station thermale des monts du Céraud, nuit de neige du 7 au 8 février 2026. À l’aube, la directrice des Grands Thermes flotte dans le Grand Bassin, tout habillée. La brigade conclut à un malaise. Le parquet vous confie le dossier.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Hélène Marsac, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b>.',
  acts: ['<b>Acte I — Le Grand Bassin.</b> Constater, interroger, déverrouiller la tablette de la victime, dater les empreintes dans la neige.', '<b>Acte II — L’eau des poumons.</b> L’autopsie et les analyses bousculent la thèse de l’accident.', '<b>Acte III — La Neuvième Source.</b> Une galerie oubliée, un mur, une lettre : vérifiez chaque alibi et désignez les coupables.'],
  appScreens: 'On y trouve aussi la <b>tablette</b> de la victime (code <b>TABLETTE</b>), sa <b>messagerie</b> à l’acte III (<b>MAIL</b>), la <b>vidéosurveillance</b> (<b>VID</b>), le <b>répondeur</b> (<b>AUD</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'codes, calculs sur la neige, relevés, plan, recoupement de tableaux, mot de passe, chiffre, déduction téléphonique, contradictions, image horodatée…',
  tips: ['Notez les heures et recoupez-les avec les distances du plan.', 'La neige est une horloge. L’eau aussi.', 'Une pièce vous paraît anodine ? Elle servira plus tard.', 'Avant d’accuser, vérifiez que chaque autre suspect est écarté par une pièce précise.'],
  sealedDevice: 'APRÈS AVOIR DÉVERROUILLÉ LA TABLETTE', sealedDeviceHelp: 'trouvez d’abord le code (énigme « Le code de la tablette »)',
  screens: [['#/tablet', 'TABLETTE', 'Tablette de la victime'], ['#/mail', 'MAIL', 'Messagerie de la victime'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/audio', 'AUD', 'Répondeur'], ['#/video', 'VID', 'Vidéosurveillance'], ['#/accuse', 'ACC', 'Accusation finale'], ['#/z/acte2', 'ENV2', 'Verrou de l’acte I'], ['#/z/acte3', 'ENV3', 'Verrou de l’acte II']]
}, C.print || {});
const FONTS = path.join(ROOT, 'src/assets/fonts');

export const urlFor = (hash) => BASE + hash;
async function qr(hash, code, size = 24) {
  const svg = await QRCode.toString(urlFor(hash), { type: 'svg', margin: 0, errorCorrectionLevel: 'M' });
  return `<div class="qr" style="--qs:${size}mm" data-url="${esc(urlFor(hash))}">${svg}<div class="qr-code">Code : <b>${esc(code)}</b></div></div>`;
}
const prof = (id) => C.profiles.find((p) => p.id === id);
const romans = ['I', 'II', 'III'];

function page(body, cls = '') { return `<section class="page ${cls}">${body}</section>`; }

function css() {
  const fontCss = fs.readFileSync(path.join(ROOT, 'src/app/fonts.css'), 'utf8').replaceAll('url(fonts/', `url(file://${FONTS}/`);
  return fontCss + fs.readFileSync(path.join(ROOT, 'src/render/docs.css'), 'utf8') + fs.readFileSync(path.join(ROOT, 'src/build/print.css'), 'utf8');
}
function doc(title, body) {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css()}</style></head><body>${body}</body></html>`;
}

function holderLine(p) {
  const pr = prof(p.profile); const trio = prof(p.trio || p.profile);
  return `<span class="picon">${pr.icon}</span> ${esc(pr.name)} <span class="dist">· 2 joueurs : <b>${p.duo}</b> · 3 joueurs : <b>${trio.icon} ${esc(trio.name)}</b> · 4 joueurs : <b>${pr.icon} ${esc(pr.name)}</b></span>`;
}
async function pieceBlock(p, envelope) {
  const band = `<div class="band">
    <div class="band-l"><div class="band-env">${esc(envelope)} · Pièce</div><div class="band-id">${esc(p.id)}</div></div>
    <div class="band-m"><div class="band-title">${rich(p.title)}</div><div class="band-sup">${rich(p.support)}</div>
      <div class="band-prof">${holderLine(p)}</div></div>
    ${await qr('#/p/' + p.id, p.id)}
  </div>`;
  let extra = '';
  if (p.type === 'phone') extra = page(`<div class="sealed"><div class="sealed-h">PLI SCELLÉ ${esc(p.id)} — À NE LIRE QU’${esc(PR.sealedDevice)}</div><p class="small">Pour jouer sans téléphone : ${PR.sealedDeviceHelp}, vérifiez-le dans l’application, puis lisez cette page. Pliez-la en deux d’ici là.</p>${renderPhoneTranscript(C.tablet, C.ui)}</div>`);
  if (p.type === 'mail') extra = page(`<div class="sealed"><div class="sealed-h">PLI SCELLÉ ${esc(p.id)} — À NE LIRE QU’APRÈS AVOIR TROUVÉ LE MOT DE PASSE</div><p class="small">Trouvez d’abord le mot de passe (énigme « Le mot de passe ») et validez-le dans l’application. Pliez cette page d’ici là.</p>${renderMailTranscript(C.mailbox.mails, C.ui)}</div>`);
  return page(band + renderPiece(p, { noHead: true }), 'piece-page type-' + p.type) + extra;
}

function cover(n) {
  const a = C.acts[n - 1];
  return page(`<div class="cover">
    <div class="cv-top">${esc(C.meta.title)} — ${esc(C.meta.subtitle)}</div>
    <div class="cv-env">${esc(a.envelope.toUpperCase())}</div>
    <div class="cv-act">${esc(a.title)}</div>
    ${n === 1 ? '<div class="cv-warn">À ouvrir au début de la partie</div>' : `<div class="cv-warn">NE PAS OUVRIR<br><small>avant le signal de l’application</small></div>`}
    <div class="cv-list">Contient les pièces ${C.pieces.filter((p) => p.act === n).map((p) => p.id).join(' · ')}</div>
    <div class="cv-legend">${C.profiles.map((p) => `<span>${p.icon} ${esc(p.name)}</span>`).join('')}</div>
  </div>`, 'cover-page');
}

async function briefing() {
  return page(`<div class="sheet typed">
    <div class="lh"><div class="lh-org">${PR.briefOrg}</div><div class="lh-ref">${PR.briefRef}</div></div>
    <h3 class="doc-title">NOTE DE SAISINE</h3>
    <p>${rich(C.meta.playerRole)}</p>
    <p>${rich(C.victim.discovery)}</p>
    <p><b>Victime :</b> ${rich(C.victim.name)}, ${C.victim.age} ans. ${rich(C.victim.role)}</p>
    <p>${rich(PR.briefContext)}</p>
    <p>${PR.briefMission}</p>
    <div class="sign"><span>${PR.briefSignTitle}</span> <span class="hand sig">${PR.briefSign}</span></div>
  </div>
  <div class="startbox">${await qr('#/', 'GO', 30)}<div><h3>Lancez l’application</h3><p>Un joueur scanne ce QR code et crée la partie. Les autres la rejoignent depuis son téléphone (<b>Équipe → Relier un téléphone</b>). Sans appareil photo : ouvrez <b>${esc(BASE)}</b>.</p></div></div>`);
}

async function rulesBooklet() {
  const cnt = (n) => C.pieces.filter((p) => p.act === n).length;
  const fct = C.hintCosts.factor;
  const p1 = `<div class="rules">
    <div class="r-title"><div class="r-big">${esc(C.meta.title.toUpperCase())}</div><div>${esc(C.meta.subtitle)} · ${esc(C.meta.players)} · ${esc(C.meta.duration)} · ${esc(C.meta.age)}</div></div>
    <p class="r-hook"><i>${rich(C.meta.tagline)}</i> ${rich(PR.hook)}</p>
    <div class="r-cols">
      <div><h3>But du jeu</h3><p>${PR.goal} Une seule solution est possible. Tout se déduit des pièces, sans aucune connaissance extérieure.</p>
      <h3>Matériel</h3><ul><li>Ce livret de règles (2 pages).</li><li>Enveloppe 1 (acte I) : ${cnt(1)} pièces.</li><li>Enveloppe 2 (acte II) : ${cnt(2)} pièces.</li><li>Enveloppe 3 (acte III) : ${cnt(3)} pièces.</li><li>Matériel à découper : fiches suspects, cartes de profil, cartes d’accès.</li><li>Livret de solution, à garder fermé.</li><li>L’application, sur le téléphone de chaque joueur (Internet utile seulement au premier lancement).</li></ul>
      <h3>Mise en place</h3><ol><li>Imprimez le dossier (A4, recto seul, noir et blanc possible) et glissez chaque acte dans une enveloppe fermée.</li><li>Découpez les fiches suspects et posez-les au centre.</li><li>Un joueur scanne le QR de la note de saisine et <b>crée la partie</b> (nombre d’enquêteurs, prénom, profil).</li><li>Il <b>relie les autres téléphones</b> (ci-contre). Chacun choisit son profil.</li><li>Ouvrez l’enveloppe 1 au signal commun.</li></ol></div>
      <div><h3>Relier les téléphones</h3><ol><li>Sur un téléphone déjà dans la partie : <b>Équipe → Relier un téléphone</b>. Un QR code d’invitation s’affiche.</li><li>Le nouveau joueur le scanne avec l’appareil photo (ou le bouton ⌖ de l’application) et touche « Rejoindre ».</li><li>Son téléphone affiche un QR code de <b>réponse</b> : scannez-le dans la fenêtre d’invitation. C’est relié.</li></ol>
      <p>Aucun compte, aucun serveur : les téléphones se parlent directement. Restez de préférence sur le <b>même réseau Wi-Fi</b>. Une liaison tombe (veille, appel, Wi-Fi) ? Un bandeau l’annonce et la <b>reconnexion est automatique</b> ; chaque téléphone garde toute la partie et récupère ce qu’il a manqué.</p>
      <h3>Ce que la liaison partage</h3><ul><li><b>Pièces :</b> demandez une pièce à son détenteur ; il vous la <b>transmet</b> d’un geste, ou la <b>montre</b> à toute l’équipe.</li><li><b>Révélations :</b> quand l’un de vous ouvre un verrou, le signal apparaît chez tous ; chacun se déclare prêt, puis un compte à rebours commun lance l’ouverture de l’enveloppe.</li><li><b>Interrogatoires, énigmes, indices, tableau d’enquête, grille d’analyse</b> : communs et mis à jour en direct.</li><li><b>Fil de l’équipe :</b> messages, demandes, découvertes de chacun.</li></ul>
      <h3>De 1 à 4 joueurs</h3><table class="grid"><thead><tr><th>Joueurs</th><th>Répartition des pièces</th></tr></thead><tbody>
        <tr><td>1</td><td>Tout le dossier. Premier indice gratuit, les autres à ${Math.round(fct[1] * 100)} %.</td></tr>
        <tr><td>2</td><td>Pièces marquées <b>A</b> ou <b>B</b> dans le bandeau. Indices à ${Math.round(fct[2] * 100)} %.</td></tr>
        <tr><td>3</td><td>▲ Terrain, ● Scientifique, ■ Interrogatoire ; les pièces ◆ Archives sont réparties (« 3 joueurs » dans le bandeau). Indices à ${Math.round(fct[3] * 100)} %.</td></tr>
        <tr><td>4</td><td>Un profil chacun : ▲ ● ■ ◆. Indices à plein tarif.</td></tr></tbody></table></div>
    </div></div>`;
  const p2 = `<div class="rules">
    <div class="r-cols">
      <div><h3>Les trois actes</h3>${PR.acts.map((a) => `<p>${a}</p>`).join('')}
      <p>Chaque acte se termine par une <b>énigme-verrou</b>. Sa réponse déchiffre le contenu suivant dans l’application, qui donne alors le <b>signal</b>. N’ouvrez jamais une enveloppe avant son signal.</p>
      <h3>L’application</h3><p>Chaque pièce porte un <b>QR code</b> qui l’ouvre directement (bouton ⌖), avec un <b>code de secours</b> dessous (ex. <b>A07</b>, <b>S3</b>), à saisir dans « Saisir un code ». ${PR.appScreens} La partie est sauvegardée sur chaque téléphone.</p>
      <h3>Interrogatoires</h3><p>Ouvrez la fiche d’un suspect et interrogez-le. De nouvelles questions apparaissent quand l’équipe a lu certaines pièces ou obtenu certains aveux. <b>Présentez une pièce</b> que vous avez en main : au bon moment, elle révèle une <b>contradiction</b> et peut arracher un <b>aveu partiel</b>. Trop tôt (avant qu’il ait livré sa version) ou hors de propos, elle l’agace. À bout de patience, il réclame son avocat pendant 90 secondes, pour toute l’équipe.</p>
      <p class="tip">Presque tout le monde ment dans cette affaire. Un mensonge n’est pas un aveu de meurtre : cherchez ce que chacun cache, et pourquoi.</p></div>
      <div><h3>Énigmes et indices</h3><p>${C.puzzles.length} énigmes de types variés : ${PR.kinds} Chacune a une réponse unique et vérifiable. Trois indices sont disponibles, de plus en plus précis et coûteux, partagés par l’équipe :</p>
      <table class="grid"><thead><tr><th>Indice</th><th>Solo</th><th>2 j.</th><th>3 j.</th><th>4 j.</th></tr></thead><tbody>
      ${C.hintCosts.levels.map((v, i) => `<tr><td>${i + 1}</td><td>${i === 0 ? 'gratuit' : '−' + Math.round(v * fct[1])}</td><td>−${Math.round(v * fct[2])}</td><td>−${Math.round(v * fct[3])}</td><td>−${v}</td></tr>`).join('')}</tbody></table>
      <h3>Accusation et score</h3><p>À l’acte III, ouvrez « Accusation finale » (code <b>ACC</b>). Chaque joueur y coche ses propositions, visibles par tous, avec les points d’accord et de désaccord. Quand l’équipe est d’accord, l’un de vous porte l’accusation au nom de tous : ${C.accusation.questions.map((q) => `${esc(q.text.replace(/ \?$/, '').toLowerCase())} (${q.points})`).join(', ')}. Indices et accusations rejetées (−${C.hintCosts.wrongAccusationPenalty} chacune) sont déduits, pour un score de 0 à 100. Désignez le bon coupable et l’épilogue s’affiche sur tous les téléphones.</p>
      <p>Si vous abandonnez, le <b>code vérité</b> imprimé en tête du livret de solution révèle l’épilogue.</p>
      <h3>Conseils d’enquêteur</h3><ul>${PR.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
      <p class="small">${esc(C.meta.disclaimer)}</p></div>
    </div></div>`;
  return doc('Livret de règles', page(p1, 'rules-page') + page(p2, 'rules-page'));
}

async function materialBooklet() {
  const cards = [];
  for (const s of C.suspects) {
    cards.push(`<div class="cut card-sus"><div class="cs-ph">${portrait(s.portrait, s.name)}</div><div class="cs-body"><div class="cs-code">${s.code}</div><div class="cs-name">${esc(s.name)}</div><div class="cs-role">${s.age} ans — ${esc(s.role)}</div><p>${rich(s.bio)}</p></div>${await qr('#/s/' + s.id, s.code, 22)}</div>`);
  }
  const ids = (f) => C.pieces.filter(f).map((x) => x.id).join(', ');
  const profCards = C.profiles.map((p) => `<div class="cut card-prof"><div class="cp-icon">${p.icon}</div><div class="cp-name">${esc(p.name)}</div><p>${esc(p.desc)}</p><p class="small"><b>À 4 joueurs :</b> ${ids((x) => x.profile === p.id)}</p>${p.id !== 'archives' ? `<p class="small"><b>À 3 joueurs :</b> ${ids((x) => (x.trio || x.profile) === p.id)}</p>` : ''}</div>`).join('')
    + ['A', 'B'].map((d) => `<div class="cut card-prof"><div class="cp-icon">${d}</div><div class="cp-name">Duo — enquêteur ${d}</div><p class="small"><b>À 2 joueurs :</b> ${ids((x) => x.duo === d)}</p></div>`).join('');
  const screens = PR.screens;
  const sc = []; for (const [h, c, l] of screens) sc.push(`<div class="cut card-scr">${await qr(h, c, 24)}<div class="scr-l">${esc(l)}</div></div>`);
  const labels = [1, 2, 3].map((n) => `<div class="cut env-label"><div class="el-t">${esc(C.meta.title)}</div><div class="el-e">ENVELOPPE ${n}</div><div>${esc(C.acts[n - 1].title)}</div><div class="el-w">${n === 1 ? 'À ouvrir au début' : 'Ne pas ouvrir avant le signal de l’application'}</div></div>`).join('')
    + `<div class="cut env-label"><div class="el-t">${esc(C.meta.title)}</div><div class="el-e">SOLUTION</div><div class="el-w">Ne pas ouvrir avant la fin de la partie</div></div>`;
  return doc('Matériel à découper',
    page(`<h1 class="mat-h">Fiches suspects <span class="small">— à découper le long des pointillés</span></h1><div class="cutgrid sus">${cards.slice(0, 4).join('')}</div>`)
    + page(`<div class="cutgrid sus">${cards.slice(4).join('')}</div>`)
    + page(`<h1 class="mat-h">Cartes de profil</h1><div class="cutgrid prof">${profCards}</div>`)
    + page(`<h1 class="mat-h">Cartes d’accès à l’application</h1><div class="cutgrid scr">${sc.join('')}</div><h1 class="mat-h">Étiquettes d’enveloppes</h1><div class="cutgrid lab">${labels}</div>`));
}

async function solutionBooklet() {
  const S = C.solution; const name = (id) => C.suspects.find((s) => s.id === id).name;
  const A = C.accusation.questions;
  const p = [];
  p.push(page(`<div class="cover sol"><div class="cv-top">${esc(C.meta.title)} — ${esc(C.meta.subtitle)}</div><div class="cv-env">LIVRET DE SOLUTION</div><div class="cv-warn">NE PAS LIRE<br><small>avant d’avoir porté votre accusation</small></div>
    <div class="truth">Code vérité (révèle l’épilogue dans l’application) : <b>${esc(C.meta.truthCode)}</b></div></div>`, 'cover-page'));
  p.push(page(`<h1>La solution</h1><p class="lead">${rich(S.summary)}</p>
    <table class="grid"><tbody>${A.map((q) => `<tr><th>${esc(q.text)}</th><td>${esc(q.choices.find((c) => c[0] === q.answer)[1])} <span class="small">(${q.points} pts)</span></td></tr>`).join('')}</tbody></table>
    <h2>Comment</h2><p>${rich(S.how)}</p><h2>Pourquoi</h2><p>${rich(S.why)}</p><h2>Quand</h2><p>${rich(S.when)}</p><h2>La mise en scène</h2><p>${rich(S.staging)}</p><h2>Les retournements</h2><p>${rich(S.twist)}</p>
    <h2>La chaîne de preuves</h2><ol>${S.chain.map((c) => `<li>${rich(c)}</li>`).join('')}</ol>`, 'sol-page'));
  p.push(page(`<h1>Preuve de solution unique</h1><p>Chaque suspect autre que le coupable est écarté par au moins un élément précis et vérifiable :</p>
    <table class="grid"><thead><tr><th>Suspect</th><th>Écarté par</th><th>Raisonnement</th></tr></thead><tbody>${S.eliminations.map((e) => `<tr><td><b>${esc(name(e.suspect))}</b></td><td>${e.pieces.join(', ')}</td><td>${rich(e.reason)}</td></tr>`).join('')}</tbody></table>
    <h2>Fausses pistes et leur résolution</h2><table class="grid"><thead><tr><th>Fausse piste</th><th>Résolution</th></tr></thead><tbody>${S.redHerrings.map((r) => `<tr><td>${rich(r.what)}</td><td>${rich(r.resolution)}</td></tr>`).join('')}</tbody></table>
    <h2>Mensonges des suspects</h2><table class="grid"><thead><tr><th>Suspect</th><th>Mensonge</th><th>Raison</th></tr></thead><tbody>${C.suspects.map((s) => `<tr><td>${esc(s.name)}</td><td>${rich(s.lie)}</td><td>${rich(s.lieReason)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Énigmes : réponses et raisonnements</h1><table class="grid"><thead><tr><th>Énigme</th><th>Type</th><th>Réponse</th><th>Déduction</th></tr></thead><tbody>${C.puzzles.map((z) => `<tr><td><b>${esc(z.title)}</b><br><span class="small">Acte ${romans[z.act - 1]}</span></td><td>${esc(z.kind)}</td><td><b>${esc(z.choices ? z.answer.split(',').map((a) => z.choices.find((c) => c[0] === a)[1]).join(' + ') : z.answer)}</b></td><td>${rich(z.derivation)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Chronologie de la nuit</h1><table class="grid chrono"><thead><tr><th>Heure</th><th>Événement</th><th>Pièces</th></tr></thead><tbody>${C.timeline.map((t) => `<tr><td class="nw">${esc(t.t)}</td><td>${rich(t.what)}</td><td>${t.src.join(', ')}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Guide des pièces</h1><table class="grid"><thead><tr><th>Pièce</th><th>Ce qu’elle prouve</th><th>Ce qu’elle exclut</th><th>Accès</th></tr></thead><tbody>${C.pieces.map((x) => `<tr><td><b>${x.id}</b><br><span class="small">${rich(x.title)}</span></td><td>${rich(x.clue.proves)}</td><td>${rich(x.clue.excludes)}</td><td class="small">${rich(x.clue.where)} ${rich(x.clue.unlockedBy)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Épilogue</h1><div class="epi-print">${S.epilogue.map((x) => `<p>${rich(x)}</p>`).join('')}</div>`, 'sol-page'));
  return doc('Livret de solution', p.join(''));
}

// Mode d'emploi d'impression, en français simple, déposé à côté des PDF.
function writePrintGuide() {
  const pages = (f) => { try { const b = fs.readFileSync(path.join(OUT, f)); return (b.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length; } catch { return '?'; } };
  const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.pdf')).sort();
  const total = files.filter((f) => !/solution/i.test(f)).reduce((t, f) => t + (+pages(f) || 0), 0);
  const L = [`# ${C.meta.title} — comment imprimer`, '',
    `Adresse de l’application : ${BASE}`, '',
    '## Ce qu’il faut imprimer', '',
    ...files.map((f) => `- **${f}** — ${pages(f)} page(s)${/solution/i.test(f) ? ' (à garder fermé jusqu’à la fin)' : ''}`), '',
    `Sans le livret de solution : ${total} pages. Avec : ${total + (+pages(files.find((f) => /solution/i.test(f)) || '') || 0)} pages.`, '',
    '## Réglages de l’imprimante', '',
    '- Papier **A4**, **recto seul** (pas de recto verso : certaines pages se plient ou se découpent).',
    '- Échelle **100 %** (« taille réelle »), surtout pas « ajuster à la page » : les QR codes restent ainsi bien lisibles.',
    '- Le noir et blanc suffit. La couleur est un plus pour les photos.', '',
    '## Préparer la boîte de jeu', '',
    '1. Glissez chaque enveloppe (01, 02, 03) dans une enveloppe fermée, et écrivez dessus son numéro (étiquettes dans le matériel à découper).',
    '2. Découpez les fiches suspects, les cartes de profil et les cartes d’accès du fichier 04.',
    '3. Pour les pages « PLI SCELLÉ », pliez-les en deux : on ne les lit qu’une fois le code trouvé.',
    '4. Rangez le livret de solution à part, fermé.', '',
    '## Avant de jouer', '',
    `- Chaque joueur ouvre ${BASE} sur son téléphone une première fois avec Internet (l’application fonctionne ensuite hors ligne).`,
    '- Un joueur crée la partie ; les autres le rejoignent par **Équipe → Relier un téléphone**.',
    '- Si une liaison se coupe pendant la partie, un bandeau s’affiche et la reconnexion se fait toute seule.', ''];
  fs.writeFileSync(path.join(OUT, 'A_LIRE_IMPRESSION.md'), L.join('\n'));
}

async function envelope(n) {
  const a = C.acts[n - 1];
  let body = cover(n);
  if (n === 1) body += await briefing();
  for (const p of C.pieces.filter((x) => x.act === n)) body += await pieceBlock(p, a.envelope);
  return doc(a.envelope, body);
}

export async function buildPrint() {
  rmrf(HTML); mkdirp(HTML); mkdirp(OUT);
  for (const f of fs.readdirSync(OUT)) if (f.endsWith('.pdf')) fs.rmSync(path.join(OUT, f));
  const books = [
    ['00_Livret_de_regles', 'Livret de règles', await rulesBooklet()],
    ['01_Enveloppe_1_Acte_I', 'Enveloppe 1', await envelope(1)],
    ['02_Enveloppe_2_Acte_II', 'Enveloppe 2', await envelope(2)],
    ['03_Enveloppe_3_Acte_III', 'Enveloppe 3', await envelope(3)],
    ['04_Materiel_a_decouper', 'Matériel à découper', await materialBooklet()],
    ['05_Livret_de_solution_NE_PAS_OUVRIR', 'Livret de solution', await solutionBooklet()]
  ];
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: Math.round((210 - 26) * 96 / 25.4), height: 1000 } });
  const result = [];
  for (const [file, label, html] of books) {
    const hp = path.join(HTML, file + '.html');
    fs.writeFileSync(hp, html);
    await pg.goto('file://' + hp, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    // Une page qui déborde de quelques lignes est légèrement réduite pour tenir sur une seule feuille A4
    await pg.emulateMedia({ media: 'print' });
    await pg.evaluate(() => {
      const avail = (297 - 13 - 15) * 96 / 25.4 - 4; // hauteur utile (marges @page) en px CSS
      for (const s of document.querySelectorAll('section.page')) {
        const h = s.scrollHeight;
        if (!(h > avail && h < avail * 1.15)) continue;
        const band = s.querySelector(':scope > .band');
        const fixed = band ? band.offsetHeight + parseFloat(getComputedStyle(band).marginBottom) : 0;
        const z = ((avail - fixed) / (h - fixed)).toFixed(3);
        for (const c of s.children) if (c !== band) c.style.zoom = z;
      }
    });
    const pdf = path.join(OUT, file + '.pdf');
    await pg.pdf({
      path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="font-size:7.5pt;width:100%;text-align:center;color:#444;font-family:sans-serif">${esc(C.meta.title)} — ${label} — <span class="pageNumber"></span>/<span class="totalPages"></span></div>`
    });
    result.push({ file: file + '.pdf', html: hp });
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'BASE_URL.txt'), BASE + '\n');
  writePrintGuide();
  console.log(`PDF générés dans ${path.relative(ROOT, OUT)}/ pour BASE_URL=${BASE}`);
  return result;
}

if (process.argv[1] && process.argv[1].endsWith('print.mjs')) buildPrint();
