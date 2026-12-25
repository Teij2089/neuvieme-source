// Assemble les sources de « Un quart de tour » (src/*.mjs) en case.json, lu par la construction de l'application 3D.
//   node 3d/episodes/un-quart-de-tour/make-case.mjs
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
import * as N from './src/nuit.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ext = { ...Object.fromEntries(Object.entries(X)), ...Object.fromEntries(Object.entries(N)) };
const C = {
  meta: B.meta, victim: B.victim, acts: B.acts, profiles: B.profiles, distribution: B.distribution, hintCosts: B.hintCosts,
  places: B.places, travel: B.travel, suspects: B.suspects, culprit: B.culprit, accomplice: B.accomplice, figures: B.figures,
  timeline: B.timeline, pieces: [...A1, ...A2, ...A3], puzzles, interrogations, accusation, solution,
  statementNodes: B.statementNodes, ui: B.ui, ext
};
fs.writeFileSync(path.join(dir, 'case.json'), JSON.stringify(C, null, 1) + '\n');
console.log(`case.json écrit : ${C.pieces.length} pièces, ${C.puzzles.length} énigmes, ${C.suspects.length} suspects, ${ext.scenes.length} scènes, ${ext.objects3d.length} objets en 3D, ${ext.msgs.length} messages.`);
