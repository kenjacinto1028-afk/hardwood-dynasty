# G13 League eras + Hall of Fame by era (Dec 18 2026)

Opus design + engine, Sonnet-level UI. On by default; Settings > League eras turns it off per league (`L.eraOff`). `ERA.on = false` = old behavior.

## 1. Eras
- Kinds (`ERA_KINDS`): Modern (x1 threes, pace 0), Three-point (x1.22, +1.5%), Run-and-gun (x1.08, +4%), Grind-it-out (x0.86, -4%), Big-man (x0.82, -1%).
- Every league starts Modern. An era lasts 10-18 seasons; the next kind is a seeded pick (own hash, never R()). Each summer the league moves 25% of the way to the target, so a change takes ~5 seasons to feel. News line when an era starts.
- Engine: the shot mix's 3PA weight x `E.tp` (shotWeights), game pace x (1 + `E.pace`%).
- Value: `eraValK` = 1 + 0.25 x (tp - 1) x (shooter - post scorer), each scaled from the league mean (so the league total stays flat). About +-8% for the extremes. Used in trade value (`playerTV`) and market value (`computeMarket`).

## 2. Hall of Fame by era
- Each season archive stores league context (`history.lg`: era, 3PA and points per team game, mean game score) and each player's rank by game score per game (top 15, `hist.gsR`).
- Era adjustment: a season's legacy value uses game score x `eaK` = first-season mean / this season's mean (0.85-1.15): high-scoring seasons count a little less.
- New credential: 6+ seasons in the league's top 10 by game score (16 teams: 5 in the top 6). Ranks are relative to peers, so fair across eras.
- UI: History > Dynasties & eras > League eras panel; Hall of Fame: Era column (peak season), "Every era" filter, count by era.

## 3. Checks (fast mode = autopilot fast mode, `tools/fastrun.js`)
- `node tools/g13-check.js` 12/12. `node tools/f3-same.js` = main with eras on and off (c6655a71; season 1 is always Modern).
- `FORCE=three|grind ERA=1|0 SEED=n node tools/g13-balance.js 10` (PBL16 franchise in fast mode, era forced from season 2). Results below.
- `node tools/browser-g13.js` ALL PASS (needs `node tools/g13-mksave.js 16 > tools/_g13.json`).

## 4. Balance results (PBL16 franchise, 10 seasons, fast mode; era forced from season 2)
| Seed | Trades / season off → three-point era | Avg payroll off → three | 3PA / team game off → three |
|---|---|---|---|
| 21 | 28.7 → 23.9 | 141.6 → 135.0 | 30.4 → 32.2 |
| 22 | 23.1 → 21.6 | 138.0 → 134.9 | 32.2 → 33.8 |
| 23 | 23.2 → 21.7 | 133.5 → 132.7 | 32.4 → 35.6 |
| 24 | 20.5 → 21.2 | 134.4 → 132.5 | 28.7 → 30.1 |
| Avg | 23.9 → 22.1 (-7%) | 136.9 → 133.8 (-2%) | 30.9 → 32.9 (+7% over the ramp; ~+15% once settled) |

Seed-to-seed spread with eras off is ~30% for trades and ~6% for payroll, so both changes are inside the noise. Grind-it-out (seed 21): 3PA 28.6, points 103.2 (-2.4), trades 26.7, payroll 134.9.
