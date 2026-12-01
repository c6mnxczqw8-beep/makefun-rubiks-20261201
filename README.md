[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/c6mnxczqw8-beep/makefun-rubiks-20261201/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/c6mnxczqw8-beep/makefun-rubiks-20261201/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

# Rubik's Cube Solver — entry

A program/v1 entry for the make.fun rubiks-cube-solver-01
bounty. `main.ts` reads each scrambled cube from
`$MAKEFUN_INPUT_DIR/<id>/cube.txt` and writes a solution in
half-turn metric to `$MAKEFUN_OUTPUT_DIR/<id>/solution.txt`.

The solver is Herbert Kociemba's two-phase algorithm — the
kit's own `cube.mjs` / `twophase.mjs` (make.fun's two-phase
1.0.0, derived from cubejs 1.3.2; MIT, see `LICENSE` and
`NOTICE`) — driven harder than the house baseline. The baseline
takes the first solution of at most 22 moves and stops; this
entry keeps searching within a fixed budget of 120,000,000
search nodes per cube for shorter solutions, because the
checker pays for shortness (200 + 800 × min(1, par/moves)²).
The search counts nodes, never the clock, and visits them in a
fixed order, so repeated runs are byte-identical.

On the kit's practice set (10 cubes, scramble length 16–18)
this entry solves every cube in 16–20 moves against the
baseline's 21–22, scoring a mean of 679.8 of 1,000 points per
instance against the baseline's 565.0 under the kit's own
checker.
