// Assemble le moteur : le journal partagé, les liaisons et les vues du jeu d'origine (src/app, lus sans être modifiés),
// quelques réglages propres à l'application 3D, puis la couche 3D (3d/src/app/layer*.js).
// Chaque réglage vérifie qu'il s'applique exactement une fois : si le moteur d'origine change, la construction s'arrête et le dit.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, DIR3, APP } from './lib3d.mjs';

const base = (f) => path.join(ROOT, 'src/app', f);
export const ENGINE_FILES = ['app.js', 'features.js', 'features-plus.js', 'features-five.js', 'features-six.js', 'net.js', 'app.css', 'fonts.css'].map(base).concat(path.join(ROOT, 'src/render/docs.css'));
export const LAYER_FILES = fs.readdirSync(path.join(DIR3, 'src/app')).filter((f) => /^layer.*\.js$/.test(f)).sort().map((f) => path.join(DIR3, 'src/app', f));

const RULES = [
  // Registre des codes d'accès, mémoire et mises à jour : clés propres à l'application 3D, jamais celles du jeu d'origine.
  ["const ACC_KEY = 'ns-access-v1';", "const ACC_KEY = 'ns3d-access-v1';"],
  ["const ACC_MIG = 'ns-access-mig2';", "const ACC_MIG = 'ns3d-access-mig2';"],
  ["const MEMK = 'ns-memory-v1';", "const MEMK = 'ns3d-memory-v1';"],
  ["const key = 'ns-upd-' + v.version;", "const key = 'ns3d-upd-' + v.version;"],
  // Barre du haut : les symboles des rôles suffisent, leurs noms élargiraient la page sur un téléphone.
  ["`Acte ${ROMAN[G.act]} · ${esc(pl ? profLabel(pl.profile) : '—')}${conn ? ` · <span class=\"live\" title=\"Appareils reliés\">● ${conn}</span>` : ''}<span id=\"chronoTop\">${chronoTop()}</span>`", 'top3(pl, conn)'],
  // Pas de kit imprimé ici.
  ["'Tape le code d’accès imprimé dans ton kit.'", "'Tape le code d’accès.'"],
  // « ?v= » : le service worker du jeu d'origine, s'il contrôle encore la page, laisse passer ces adresses vers le réseau.
  ["fetch('version.json?t=' + Date.now()", "fetch('version.json?v=' + Date.now()"],
  // Invitations : propres à l'application 3D (NS3., et non NS1.) et à une enquête (e). Le jeu d'origine n'ouvre donc jamais une partie 3D, ni l'inverse.
  ["if (s.includes('NS1.')) { go('#/join/' + s.slice(s.indexOf('NS1.'))); return true; }", "classic3(s); if (s.includes('NS3.')) { go('#/join/' + s.slice(s.indexOf('NS3.'))); return true; }"],
  ["if (!txt.includes('NS1.')) throw new Error('Ce QR code n’est pas une invitation.'); go('#/join/' + txt.slice(txt.indexOf('NS1.')));", "classic3(txt); if (!txt.includes('NS3.')) throw new Error('Ce QR code n’est pas une invitation.'); go('#/join/' + txt.slice(txt.indexOf('NS3.')));"],
  ["NSNet.invite(GAME.gid, inviteId, { n: DEV.name })", "NSNet.invite(GAME.gid, inviteId, { n: DEV.name, e: EPN })"],
  // Montrer un objet à un suspect, et non une pièce du dossier : on le nomme par son nom.
  ['me: p.id ? `Je vous présente la pièce', 'me: piece(d.p) ? `Je vous présente la pièce'],
  // Le tableau à deux colonnes compare ce que veut l'épisode (« heading ») ; sans précision, les deux morts du jeu d'origine.
  ['<h2>Comparer les deux morts</h2>', "<h2>${esc(S.heading || 'Comparer les deux morts')}</h2>"],
  // Écrans ajoutés par la couche 3D : un appel, un message ou un scellé, face à face.
  ["      default: return views.home();", "      case 'call': case 'msg': case 'item': return views[v](arg);\n      default: return views.home();"]
];

export function engineJs() {
  let js = fs.readFileSync(base('app.js'), 'utf8');
  const once = (find, repl) => {
    const n = js.split(find).length - 1;
    if (n !== 1) throw new Error(`Moteur 3D : « ${find.slice(0, 70)} » trouvé ${n} fois dans src/app (1 attendue). Le moteur d'origine a changé : adapter 3d/src/build/engine.mjs.`);
    js = js.replace(find, () => repl);
  };
  once('/*@FEATURES@*/', ['features.js', 'features-plus.js', 'features-five.js', 'features-six.js'].map((f) => fs.readFileSync(base(f), 'utf8')).join('\n'));
  for (const [a, b] of RULES) once(a, b);
  once('  window.NS_APP = {', `${LAYER_FILES.map((f) => fs.readFileSync(f, 'utf8')).join('\n')}\n  window.NS_APP = { get ui3() { return UI3; },`);
  once('/*@HOWTO@*/', JSON.stringify(APP.howto)); // « Comment jouer » : textes communs à l'écran de choix et aux épisodes
  if (/['"]ns-(access|memory|upd)/.test(js.replace(/\/\/.*$/gm, '').replace(/CLASSIC_[A-Z]+ = 'ns-[a-z0-9-]+'/g, ''))) throw new Error('Moteur 3D : une clé de stockage du jeu d’origine est encore utilisée.');
  return js;
}
export function netJs() {
  const js = fs.readFileSync(base('net.js'), 'utf8'); for (const k of ["'NS1.'", "'NA1.'"]) if (js.split(k).length !== 3) throw new Error(`Moteur 3D : ${k} attendu 2 fois dans src/app/net.js.`);
  return js.replaceAll("'NS1.'", "'NS3.'").replaceAll("'NA1.'", "'NA3.'");
}
export const baseCss = () => ['fonts.css'].map((f) => fs.readFileSync(base(f), 'utf8')).join('\n') + '\n' + fs.readFileSync(path.join(ROOT, 'src/render/docs.css'), 'utf8') + '\n' + fs.readFileSync(base('app.css'), 'utf8');
