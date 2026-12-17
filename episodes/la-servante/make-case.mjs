// Assemble les sources de « La Servante » (src/*.mjs) en case.json, lu par le moteur.
//   node episodes/la-servante/make-case.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as B from './src/base.mjs';
import A1 from './src/act1.mjs';
import A2 from './src/act2.mjs';
import A3 from './src/act3.mjs';
import { tablet, mailbox, puzzles } from './src/digital.mjs';
import { interrogations, accusation, solution } from './src/people.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const C = {
  meta: B.meta, victim: B.victim, acts: B.acts, profiles: B.profiles, distribution: B.distribution, hintCosts: B.hintCosts,
  candle: B.candle, places: B.places, travel: B.travel, suspects: B.suspects, culprit: B.culprit, accomplice: B.accomplice,
  timeline: B.timeline, pieces: [...A1, ...A2, ...A3], tablet, mailbox, puzzles, interrogations, accusation, solution,
  statementNodes: B.statementNodes, ui: B.ui, print: B.print
};
fs.writeFileSync(path.join(dir, 'case.json'), JSON.stringify(C, null, 1) + '\n');
console.log(`case.json écrit : ${C.pieces.length} pièces, ${C.puzzles.length} énigmes, ${C.suspects.length} suspects.`);
