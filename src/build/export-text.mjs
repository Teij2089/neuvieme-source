// Exporte en texte brut les SEULS documents remis aux joueurs (sans solution) — pour le test par sous-agent.
//   node src/build/export-text.mjs <dossier>
import fs from 'node:fs';
import path from 'node:path';
import { loadCase, mkdirp } from './lib.mjs';
import { pieceText, renderTabletText } from '../render/docs.mjs';
import { plain } from '../render/typo.mjs';

const C = loadCase();
const out = process.argv[2]; if (!out) { console.error('Usage : export-text.mjs <dossier>'); process.exit(1); }
mkdirp(out);
for (const f of fs.readdirSync(out)) fs.rmSync(path.join(out, f), { recursive: true });
const statementNode = C.statementNodes || { paul: 'p1', juliette: 'j1', antoine: 'a1', vasseur: 'v1', lucas: 'l1', nadia: 'n1', marion: 'm1', arnaud: 'd4' };
const intro = [`# Note de saisine`, plain(C.meta.playerRole), plain(C.victim.discovery), `Victime : ${C.victim.name}, ${C.victim.age} ans. ${plain(C.victim.role)}`,
  'La brigade de Vaulnay penche pour un accident : un malaise pendant une ronde de nuit. La directrice des Thermes devait tenir une conférence de presse lundi à 11 h, sans en dire l’objet à personne.',
  'Mission : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.', '',
  '# Fiches suspects et premières déclarations', ...C.suspects.map((s) => { const n = C.interrogations[s.id]?.nodes.find((x) => x.id === statementNode[s.id]); return `- ${s.name}, ${s.age} ans — ${s.role}. ${plain(s.bio)}${n ? `\n  Déclaration : ${plain(n.a || n.text || '')}` : ''}`; })].join('\n');
fs.writeFileSync(path.join(out, '00_saisine_et_suspects.md'), intro + '\n');
for (const p of C.pieces) {
  const t = pieceText(p, null, null);
  fs.writeFileSync(path.join(out, `${p.id}.md`), `[Enveloppe ${p.act}]\n` + t + '\n');
}
fs.writeFileSync(path.join(out, 'SCELLE_tablette.md'), `[Pli scellé — à ne lire qu’après avoir trouvé le code à 4 chiffres de la tablette (A07)]\n${plain(renderTabletText(C.tablet))}\n`);
fs.writeFileSync(path.join(out, 'SCELLE_messagerie.md'), `[Pli scellé — acte III, à ne lire qu’après avoir trouvé le mot de passe (C03)]\n` + C.mailbox.mails.map((m) => plain(`[${m.box}] De : ${m.from} — À : ${m.to} — ${m.date}\nObjet : ${m.subject}\n${m.body}`)).join('\n\n') + '\n');
console.log(`${C.pieces.length + 1} fichiers exportés dans ${out}`);
