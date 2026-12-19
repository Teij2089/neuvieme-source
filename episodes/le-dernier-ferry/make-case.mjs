// Assemble les sources de « Le Dernier Ferry » (src/*.mjs) en case.json, lu par le moteur.
//   node episodes/le-dernier-ferry/make-case.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as B from './src/base.mjs';
import A1 from './src/act1.mjs';
import A2 from './src/act2.mjs';
import A3 from './src/act3.mjs';
import { puzzles } from './src/puzzles.mjs';
import { interrogations, accusation, solution } from './src/people.mjs';
import * as X from './src/ext.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
import { RETRO5 } from '../retro-five.mjs';
// Idées de l'épisode 5 (appel du parquet, aveu en direct) ajoutées sans toucher à l'histoire.
const ext = Object.fromEntries(Object.entries(X));
ext.chief = RETRO5[3].chief; ext.crack = RETRO5[3].crack; ext.msgs = [...ext.msgs, ...RETRO5[3].msgs];
const C = {
  meta: B.meta, victim: B.victim, acts: B.acts, profiles: B.profiles, distribution: B.distribution, hintCosts: B.hintCosts,
  cooling: B.cooling, places: B.places, travel: B.travel, suspects: B.suspects, culprit: B.culprit, accomplice: B.accomplice,
  timeline: B.timeline, pieces: [...A1, ...A2, ...A3], puzzles, interrogations, accusation, solution,
  statementNodes: B.statementNodes, ui: B.ui, print: B.print, ext
};
fs.writeFileSync(path.join(dir, 'case.json'), JSON.stringify(C, null, 1) + '\n');
console.log(`case.json écrit : ${C.pieces.length} pièces, ${C.puzzles.length} énigmes, ${C.suspects.length} suspects, ${ext.scenes.length} scènes, ${ext.msgs.length} messages.`);
