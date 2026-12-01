// rubiks-cube-solver-01 entry: Herbert Kociemba's two-phase algorithm (the kit's own
// cube.mjs / twophase.mjs, MIT — see LICENSE and NOTICE), driven harder than the house
// baseline. The baseline takes the FIRST solution of at most 22 moves and stops; this
// entry keeps searching within a fixed, deterministic node budget for shorter ones,
// because the checker pays for shortness: 200 + 800 x min(1, par / moves)^2 per cube.
// The search counts nodes, never the clock, and visits them in a fixed order, so two
// runs on the same input write byte-identical solutions.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Deterministic work budget per cube, in search nodes (phase-1 + phase-2 calls).
const NODE_BUDGET = 120_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: 22, first: false, nodes: NODE_BUDGET });
  if (moves === null) {
    // Nothing inside the budget: fall back to the baseline's own quick answer.
    ({ moves } = solve(cube, { maxLength: 22, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
