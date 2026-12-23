// Génère le dossier imprimable (PDF A4) depuis case.json, avec QR codes pointant vers BASE_URL.
//   BASE_URL=https://exemple.github.io/neuvieme-source/ node src/build/print.mjs              (épisode 1 → print/)
//   EPISODE=2 BASE_URL=https://exemple.github.io/neuvieme-source/ node src/build/print.mjs    (épisode 2 → print/la-servante/)
import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import { ROOT, EP, loadCase, baseUrl, mkdirp, rmrf } from './lib.mjs';
import { chromium } from './pw.mjs';
import { localCodes } from './access-codes.mjs';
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

// Encadré du code d'accès (livret de règles). Le code en clair vient de access-codes.local.json, jamais versionné.
// Avec « codeInRules »: false (episodes.json), le livret n'imprime aucun code : il renvoie au guide de l'hôte.
function accessBox() {
  if (EP.codeInRules === false) return `<div style="border:3px solid #000;border-radius:8px;padding:8px 14px;margin:8px 0 10px;break-inside:avoid">
    <div style="font:700 9.5pt sans-serif;text-transform:uppercase;letter-spacing:.06em">Code d’accès à l’application</div>
    <div style="font-size:9pt;line-height:1.35;margin-top:3px">Au premier lancement, l’application demande un code d’accès : il figure dans le <b>guide de l’hôte</b> fourni avec le kit. <b>Chaque joueur le tape une fois sur son téléphone</b> ; ensuite l’enquête reste débloquée. Majuscules et tiret facultatifs.</div></div>`;
  const A = localCodes(); const code = A && A.episodes && A.episodes[EP.num];
  if (!code) throw new Error('access-codes.local.json absent ou incomplet : le livret de règles doit contenir le code d’accès (node src/build/access-codes.mjs).');
  return `<div style="border:3px solid #000;border-radius:8px;padding:8px 14px;margin:8px 0 10px;display:flex;align-items:center;gap:18px;break-inside:avoid">
    <div style="flex:none;text-align:center"><div style="font:700 9.5pt sans-serif;text-transform:uppercase;letter-spacing:.06em">Ton code d’accès à l’application</div>
    <div style="font:700 22pt/1.15 monospace;letter-spacing:.08em;margin-top:2px">${esc(code)}</div></div>
    <div style="font-size:9pt;line-height:1.35">Au premier lancement, l’application demande ce code. <b>Chaque joueur le tape une fois sur son téléphone</b> ; ensuite l’enquête reste débloquée. Majuscules et tiret facultatifs. Gardez ce livret : le code ne change pas.</div></div>`;
}

async function rulesBooklet() {
  const cnt = (n) => C.pieces.filter((p) => p.act === n).length;
  const fct = C.hintCosts.factor;
  const p1 = `<div class="rules">
    <div class="r-title"><div class="r-big">${esc(C.meta.title.toUpperCase())}</div><div>${esc(C.meta.subtitle)} · ${esc(C.meta.players)} · ${esc(C.meta.duration)} · ${esc(C.meta.age)}</div></div>
    ${accessBox()}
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
      <h3>Accusation et score</h3><p>À l’acte III, ouvrez « Accusation finale » (code <b>ACC</b>). Chaque joueur y coche ses propositions, visibles par tous, avec les points d’accord et de désaccord. Quand l’équipe est d’accord, l’un de vous porte l’accusation au nom de tous : ${C.accusation.questions.map((q) => `${esc(q.text.replace(/\{qui\}/g, 'le coupable').replace(/ \?$/, '').replace(/^./, (c) => c.toLowerCase()))} (${q.points})`).join(', ')}. Indices et accusations rejetées (−${C.hintCosts.wrongAccusationPenalty} chacune) sont déduits, pour un score de 0 à 100. Désignez le bon coupable et l’épilogue s’affiche sur tous les téléphones.</p>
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
    + (X && X.roles ? await roleCards() : '')
    + page(`<h1 class="mat-h">Cartes d’accès à l’application</h1><div class="cutgrid scr">${sc.join('')}</div><h1 class="mat-h">Étiquettes d’enveloppes</h1><div class="cutgrid lab">${labels}</div>`));
}

async function solutionBooklet() {
  const S = C.solution; const name = (id) => C.suspects.find((s) => s.id === id).name;
  const A = C.accusation.questions;
  const culprit = (A.find((q) => q.id === 'qui') || {}); const cName = ((culprit.choices || []).find((c) => c[0] === culprit.answer) || [, 'le coupable'])[1].split(' ')[0];
  const accFillP = (t) => String(t).replace(/\{qui\}/g, cName);
  const p = [];
  p.push(page(`<div class="cover sol"><div class="cv-top">${esc(C.meta.title)} — ${esc(C.meta.subtitle)}</div><div class="cv-env">LIVRET DE SOLUTION</div><div class="cv-warn">NE PAS LIRE<br><small>avant d’avoir porté votre accusation</small></div>
    <div class="truth">Code vérité (révèle l’épilogue dans l’application) : <b>${esc(C.meta.truthCode)}</b></div></div>`, 'cover-page'));
  p.push(page(`<h1>La solution</h1><p class="lead">${rich(S.summary)}</p>
    <table class="grid"><tbody>${A.map((q) => `<tr><th>${esc(accFillP(q.text))}</th><td>${esc(accFillP(q.choices.find((c) => c[0] === q.answer)[1]))} <span class="small">(${q.points} pts)</span></td></tr>`).join('')}</tbody></table>
    <h2>Comment</h2><p>${rich(S.how)}</p><h2>Pourquoi</h2><p>${rich(S.why)}</p><h2>Quand</h2><p>${rich(S.when)}</p><h2>La mise en scène</h2><p>${rich(S.staging)}</p><h2>Les retournements</h2><p>${rich(S.twist)}</p>
    <h2>La chaîne de preuves</h2><ol>${S.chain.map((c) => `<li>${rich(c)}</li>`).join('')}</ol>`, 'sol-page'));
  p.push(page(`<h1>Preuve de solution unique</h1><p>Chaque suspect autre que le coupable est écarté par au moins un élément précis et vérifiable :</p>
    <table class="grid"><thead><tr><th>Suspect</th><th>Écarté par</th><th>Raisonnement</th></tr></thead><tbody>${S.eliminations.map((e) => `<tr><td><b>${esc(name(e.suspect))}</b></td><td>${e.pieces.join(', ')}</td><td>${rich(e.reason)}</td></tr>`).join('')}</tbody></table>
    <h2>Fausses pistes${typeof S.redHerrings[0] === 'string' ? '' : ' et leur résolution'}</h2>${typeof S.redHerrings[0] === 'string' ? `<ul>${S.redHerrings.map((r) => `<li>${rich(r)}</li>`).join('')}</ul>` : `<table class="grid"><thead><tr><th>Fausse piste</th><th>Résolution</th></tr></thead><tbody>${S.redHerrings.map((r) => `<tr><td>${rich(r.what)}</td><td>${rich(r.resolution)}</td></tr>`).join('')}</tbody></table>`}
    <h2>Mensonges des suspects</h2><table class="grid"><thead><tr><th>Suspect</th><th>Mensonge</th><th>Raison</th></tr></thead><tbody>${C.suspects.map((s) => `<tr><td>${esc(s.name)}</td><td>${rich(s.lie)}</td><td>${rich(s.lieReason || '—')}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Énigmes : réponses et raisonnements</h1><table class="grid"><thead><tr><th>Énigme</th><th>Type</th><th>Réponse</th><th>Déduction</th></tr></thead><tbody>${C.puzzles.map((z) => `<tr><td><b>${esc(z.title)}</b><br><span class="small">Acte ${romans[z.act - 1]}</span></td><td>${esc(z.kind)}</td><td><b>${esc(z.choices ? z.answer.split(',').map((a) => z.choices.find((c) => c[0] === a)[1]).join(' + ') : z.answer)}</b></td><td>${rich(z.derivation)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Chronologie de la nuit</h1><table class="grid chrono"><thead><tr><th>Heure</th><th>Événement</th><th>Pièces</th></tr></thead><tbody>${C.timeline.map((t) => `<tr><td class="nw">${esc(t.t)}</td><td>${rich(t.what)}</td><td>${t.src.join(', ')}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Guide des pièces</h1><table class="grid"><thead><tr><th>Pièce</th><th>Ce qu’elle prouve</th><th>Ce qu’elle exclut</th><th>Accès</th></tr></thead><tbody>${C.pieces.map((x) => `<tr><td><b>${x.id}</b><br><span class="small">${rich(x.title)}</span></td><td>${rich(x.clue.proves)}</td><td>${rich(x.clue.excludes)}</td><td class="small">${rich(x.clue.where)} ${rich(x.clue.unlockedBy)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  if (X) p.push(await extSolution());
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

// ---------- Extensions (épisode 3) : rôles, journal télévisé, carte, téléphone ----------
const X = C.ext || null;
const spName = (sp) => { const s = C.suspects.find((x) => x.id === sp); if (s) return s.name; const v = (X.voices || {})[sp]; return (v && v.name) || ''; };
const linesHtml = (ls) => ls.map((l) => `<p>${spName(l.sp) ? `<b>${esc(spName(l.sp))} :</b> ` : ''}${rich(l.t)}</p>`).join('');
async function extEnvelope(n) {
  let h = '';
  const news = (X.news || []).find((x) => x.act === n);
  if (news) h += page(`<div class="sealed"><div class="sealed-h">${esc(news.channel)} — ${esc(news.title).toUpperCase()}</div>
    <p class="small">Édition spéciale à regarder ensemble avant d’ouvrir les pièces (écran ${esc('« Journal télévisé »')} de l’application, avec la voix du journaliste). Sans téléphone : lisez-la à voix haute. Le journaliste mélange faits et rumeurs.</p>
    <div class="ill">${''}</div>${linesHtml(news.lines)}
    <h3>Démêler le vrai du faux</h3><p class="small">Cochez les affirmations fausses, pièces en main, puis validez dans l’application (bonus si juste du premier coup).</p>
    <ol>${news.claims.map((c) => `<li>☐ ${rich(c.t)}</li>`).join('')}</ol>${await qr('#/news/' + n, 'JT' + n, 22)}</div>`);
  const places = (X.map ? X.map.places : []).filter((p) => (p.act || 1) === n);
  const scenes = (X.scenes || []).filter((s) => (s.act || 1) === n);
  const msgs = (X.msgs || []).filter((m) => (m.act || 1) === n);
  if (places.length || scenes.length) h += page(`<h2>Dans l’application à cet acte</h2>
    ${places.length ? `<h3>Lieux sur la carte</h3><ul>${places.map((p) => `<li><b>${esc(p.name)}</b>${p.lock ? ` — 🔒 ${esc(p.lock.text)}` : ''}</li>`).join('')}</ul>` : ''}
    ${scenes.length ? `<h3>Lieux à examiner (photos à zoomer)</h3><ul>${scenes.map((s) => `<li><b>${esc(s.title)}</b>${s.timed ? ` — perquisition minutée : ${Math.round(s.timed / 60)} minutes réelles, puis la porte se referme` : ''}</li>`).join('')}</ul>` : ''}
    ${msgs.length ? `<p>Pendant cet acte, le <b>téléphone de service</b> recevra ${msgs.length} SMS, appel(s) ou message(s) vocal(aux). Gardez l’application ouverte.</p>` : ''}
    <p class="small">Ces écrans n’existent que dans l’application : la carte, les photos à zoomer, le labo, la frise et les confrontations sont jouables sans rien imprimer.</p>`);
  return h;
}
async function roleCards() {
  const R = X.roles.list;
  const cards = R.map((r) => `<div class="cut card-prof"><div class="cp-icon">${esc(r.icon)}</div><div class="cp-name">${esc(r.name)}</div><p class="small">${rich(r.brief)}</p><p class="small"><b>Pouvoirs :</b> ${esc(r.powerText || '')}</p>
    <p class="small"><b>À 2 joueurs :</b> ${Object.entries(X.roles.map[2]).filter(([, v]) => v.includes(r.id)).map(([k]) => 'enquêteur ' + k).join(', ')} · <b>à 3 :</b> ${Object.entries(X.roles.map[3]).filter(([, v]) => v.includes(r.id)).map(([k]) => (C.profiles.find((p) => p.id === k) || {}).name || k).join(', ')}</p></div>`).join('');
  const secrets = R.map((r) => `<div class="sealed"><div class="sealed-h">PLI SCELLÉ — INFORMATION SECRÈTE : ${esc(r.name).toUpperCase()}</div><p class="small">À ne lire que par le joueur qui tient ce rôle. Pliez la feuille pour cacher les autres secrets. Ne la montrez pas : dites-la à voix haute quand elle sert.</p><p>${rich(r.secret)}</p></div>`).join('');
  return page(`<h1 class="mat-h">Cartes de rôle</h1><div class="cutgrid prof">${cards}</div>`) + page(`<h1 class="mat-h">Informations secrètes des rôles</h1>${secrets}`);
}
function contactsSheet() {
  return page(`<h1 class="mat-h">Répertoire du téléphone de service</h1><p class="small">Les numéros se découvrent dans les pièces et les messages. Répertoire complet, pour vérifier après la partie qu’aucun appel utile n’a été oublié.</p>
    <table class="grid"><tbody>${X.contacts.map((c) => `<tr><td><b>${esc(c.name)}</b></td><td class="nw">${esc(c.num)}</td><td class="small">${c.act > 1 ? `à partir de l’acte ${romans[c.act - 1]}` : ''}</td></tr>`).join('')}</tbody></table>`);
}
// Témoin qui s'en va (chrono) : texte propre à chaque épisode (ext.printWitness).
function witnessHtml() {
  const W = X.printWitness; if (!W) return '';
  const ls = W.lines || ((X.map.places.find((x) => x.id === W.place) || {}).actions || [])[0]?.lines || [];
  return `<h2>${esc(W.title)}</h2><p>${rich(W.text)}</p>${linesHtml(ls)}`;
}
// Autopsie vidéo, carnet codé, deuxième corps, reconstitution jouée, procès éclair.
function plusSolution() {
  const out = []; const A = X.autopsy || []; const Ci = X.cipher || []; const S = X.second || []; const Rc = X.reco || []; const T = X.trial;
  if (A.length) out.push(`<h2>Autopsies en direct</h2>${A.map((a) => `<h3>${esc(a.title)} (acte ${romans[(a.act || 1) - 1]}, ${a.limit || 'tous les'} examens prévus)</h3><ul>${a.zones.map((z) => `<li><b>${esc(z.label)}</b>${z.key ? ' (essentiel)' : ''} — ${z.lines.map((l) => rich(l.t)).join(' ')}</li>`).join('')}</ul>`).join('')}`);
  if (Ci.length) out.push(`<h2>Carnet codé</h2>${Ci.map((c) => `<h3>${esc(c.title)}</h3><p class="small">${rich(c.keyHint)}</p><table class="grid"><tbody>${c.pages.map((pg) => `<tr><td><b>${esc(pg.title)}</b><br><span class="small mono">${esc(pg.cipher)}</span></td><td>${rich(pg.plain)}</td></tr>`).join('')}</tbody></table>`).join('')}`);
  if (S.length) out.push(`<h2>Deuxième corps : même coupable ou copieur ?</h2>${S.map((x) => `<h3>${esc(x.title)}</h3><table class="grid"><thead><tr><th></th><th>${esc(x.a)}</th><th>${esc(x.b)}</th></tr></thead><tbody>${x.rows.map((r) => `<tr><td><b>${esc(r.label)}</b></td><td class="small">${rich(r.a)}</td><td class="small">${rich(r.b)}</td></tr>`).join('')}</tbody></table>`).join('')}`);
  for (const R of Rc) { const pn = (id) => (R.places.find((x) => x.id === id) || {}).name || id; out.push(`<h2>${esc(R.title)} — la version juste</h2><table class="grid"><thead><tr><th>Personnage</th>${R.slots.map((sl) => `<th>${esc(sl.replace(':', ' h '))}</th>`).join('')}</tr></thead><tbody>${R.cast.map((c) => `<tr><td><b>${esc(c.name)}</b></td>${R.slots.map((sl) => `<td class="small">${esc(pn(((R.cells[c.id] || {})[sl] || {}).truth))}</td>`).join('')}</tr>`).join('')}</tbody></table>`); }
  if (T) out.push(`<h2>${esc(T.title)} — les bonnes réponses</h2><p class="small">${esc(T.lawyer)}</p><ol>${T.rounds.map((r) => `<li><i>${rich(r.objection)}</i><br>${rich(r.opts.find((o) => o.ok).t)}</li>`).join('')}</ol>`);
  const Dn = (X.dna || [])[0]; const Ar = X.ar || []; const P3 = (X.plan3d || [])[0]; const Ch = X.chief || []; const Wk = (X.walk || [])[0]; const Kr = X.crack || [];
  if (Dn) out.push(`<h2>${esc(Dn.title)}</h2><p>Un seul test (acte ${romans[(Dn.act || 1) - 1]}, résultat en ${Dn.delay} min). Bon choix : <b>${esc((Dn.candidates.find((c) => c.match) || {}).name || '')}</b>.</p>`);
  for (const A of Ar) out.push(`<h2>${esc(A.title)} (réalité augmentée)</h2><ul>${A.hot.map((h) => `<li><b>${esc(h.label)}</b>${h.key ? ' (essentiel)' : ''} — ${rich(h.text || '')}</li>`).join('')}</ul>`);
  if (P3) out.push(`<h2>${esc(P3.title)}</h2><ul>${(P3.finds || []).map((f) => `<li><b>${esc(f.label)}</b> — ${rich(f.text || '')}</li>`).join('')}</ul>`);
  for (const C of Ch) out.push(`<h2>${esc(C.title)} — les bonnes réponses</h2><ol>${C.questions.map((q) => `<li><i>${rich(q.q)}</i><br>${rich(q.opts.find((o) => o.ok).t)}</li>`).join('')}</ol>`);
  if (Wk) out.push(`<h2>${esc(Wk.title)}</h2><ul>${Wk.tests.map((T) => `<li><b>${esc(T.title)}</b> — ${rich(T.goal === false ? T.koText : T.okText || '')}</li>`).join('')}</ul>`);
  for (const K of Kr) out.push(`<h2>${esc(K.title)} — les bonnes interruptions</h2><ol>${K.steps.map((st) => `<li><i>« ${rich(st.lie)} »</i><br>${[...new Set([].concat(st.proof).map((pp) => esc((K.deck.find((d) => d[0] === pp) || [pp, pp])[1])))].join(' ou ')}</li>`).join('')}</ol>`);
  // Mécaniques de l'épisode 15. Les ajouts en ligne des épisodes 1 à 14 (retro-six.mjs) ne sont pas dans leurs dossiers imprimés.
  const spk = (l) => (C.suspects.find((x) => x.id === l.sp) || {}).name || l.sp;
  if ((X.taps || []).length) out.push(`<h2>Écoutes téléphoniques : les phrases clés</h2><ul>${X.taps.map((t) => { const l = (t.lines || C.pieces.find((x) => x.id === t.piece).content.lines)[t.key]; return `<li><b>${esc(t.title)}</b> — ${esc(spk(l))} : « ${rich(l.t)} »<br>${rich(t.why)}</li>`; }).join('')}</ul>`);
  if ((X.objects3d || []).length) out.push(`<h2>Preuves en 3D : ce qu’il fallait voir</h2>${X.objects3d.map((o) => `<h3>${esc(o.name)}</h3><ul>${o.marks.map((m) => `<li><b>${esc(m.label)}</b>${m.key ? ' (essentiel)' : ''} — ${rich(m.text)}</li>`).join('')}</ul>`).join('')}`);
  for (const b of X.banks || []) { const c = C.pieces.find((x) => x.id === b.piece).content; out.push(`<h2>${esc(b.title || c.title)} — les lignes suspectes</h2><ul>${Object.entries(b.bad).map(([i, w]) => `<li><b>${rich(c.rows[i][0])}, ${rich(c.rows[i][1])}</b> — ${rich(w)}</li>`).join('')}</ul>`); }
  return out.length ? page(`<h1>Les nouvelles mécaniques, réponses</h1>${out.join('')}`, 'sol-page') : '';
}

async function extSolution() {
  const p = [];
  const F = X.frise; const pn = (id) => (F.places.find((x) => x.id === id) || {}).name || id;
  p.push(page(`<h1>La frise juste</h1><table class="grid"><thead><tr><th>Personne</th>${F.slots.map((s) => `<th>${esc(s.replace(':', ' h '))}</th>`).join('')}</tr></thead><tbody>${F.people.map((pe) => `<tr><td><b>${esc(pe.name)}</b></td>${F.slots.map((sl) => { const c = F.cells[pe.id][sl]; const lie = c.claim && c.claim.place !== c.truth; return `<td class="small">${esc(pn(c.truth))}${lie ? ` <b>(ment : ${esc(pn(c.claim.place))})</b>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table>
    <h2>Journaux télévisés : le vrai et le faux</h2>${X.news.map((n) => `<h3>Acte ${romans[n.act - 1]} — ${esc(n.title)}</h3><ol>${n.claims.map((c) => `<li><b>${c.false ? 'Faux' : 'Vrai'}</b> — ${rich(c.t)} <span class="small">${rich(c.why)}</span></li>`).join('')}</ol>`).join('')}`, 'sol-page'));
  p.push(page(`<h1>Lieux, scellés et labo</h1>${X.scenes.map((s) => `<h3>${esc(s.title)}${s.timed ? ' (perquisition minutée)' : ''}</h3><ul>${s.hot.map((h) => `<li><b>${esc(h.label)}</b> — ${rich(h.text)}${h.zoom >= 3 ? ' <span class="small">(visible seulement de très près)</span>' : ''}</li>`).join('')}</ul>`).join('')}
    <h2>Résultats du labo</h2><table class="grid"><tbody>${X.lab.map((l) => `<tr><td><b>${esc(l.title)}</b><br><span class="small">${l.delay} min</span></td><td>${rich(l.result)}</td></tr>`).join('')}</tbody></table>`, 'sol-page'));
  p.push(page(`<h1>Témoins, rôles et confrontations</h1>${witnessHtml()}
    <h2>Les informations secrètes</h2><ul>${X.roles.list.map((r) => `<li><b>${esc(r.name)}</b> — ${rich(r.secret)}</li>`).join('')}</ul>
    <h2>Confrontations : les bonnes questions</h2>${X.confront.map((c) => `<h3>${esc(c.title)}</h3><ol>${c.rounds.map((r) => { const o = r.opts.find((x) => x.ok); return `<li>${rich(o.t)}</li>`; }).join('')}</ol>`).join('')}`, 'sol-page'));
  p.push(contactsSheet());
  p.push(plusSolution());
  const R = X.replay;
  p.push(page(`<h1>${esc(R.title)} — le film, plan par plan</h1>${R.frames.map((f) => `<p><b>${esc(f.t)}.</b> ${rich(f.narr)}</p>`).join('')}<p class="small">${rich(R.credits)}</p>`, 'sol-page'));
  return p.join('');
}

async function envelope(n) {
  const a = C.acts[n - 1];
  let body = cover(n);
  if (n === 1) body += await briefing();
  if (X) body += await extEnvelope(n);
  for (const p of C.pieces.filter((x) => x.act === n)) body += await pieceBlock(p, a.envelope);
  return doc(a.envelope, body);
}

// Traces d'un champ oublié (« undefined », « [object Object] », « NaN ») dans le texte d'une page.
export function missingFields(html) {
  const text = html.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return [...text.matchAll(/.{0,50}(?:\bundefined\b|\[object \w+\]|\bNaN\b).{0,30}/g)].map((m) => `« ${m[0].trim()} »`);
}

export async function buildPrint() {
  // ONLY=regles : ne régénère que le livret de règles, sans toucher aux autres PDF.
  const only = process.env.ONLY === 'regles';
  rmrf(HTML); mkdirp(HTML); mkdirp(OUT);
  const books = only ? [['00_Livret_de_regles', 'Livret de règles', await rulesBooklet()]] : [
    ['00_Livret_de_regles', 'Livret de règles', await rulesBooklet()],
    ['01_Enveloppe_1_Acte_I', 'Enveloppe 1', await envelope(1)],
    ['02_Enveloppe_2_Acte_II', 'Enveloppe 2', await envelope(2)],
    ['03_Enveloppe_3_Acte_III', 'Enveloppe 3', await envelope(3)],
    ['04_Materiel_a_decouper', 'Matériel à découper', await materialBooklet()],
    ['05_Livret_de_solution_NE_PAS_OUVRIR', 'Livret de solution', await solutionBooklet()]
  ];
  // Champ absent de case.json : on s'arrête avant de toucher aux PDF existants.
  const bad = books.flatMap(([file, , html]) => missingFields(html).map((m) => `${file} : ${m}`));
  if (bad.length) throw new Error('Champs manquants dans les pages à imprimer :\n  ' + bad.join('\n  '));
  if (!only) for (const f of fs.readdirSync(OUT)) if (f.endsWith('.pdf')) fs.rmSync(path.join(OUT, f));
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
