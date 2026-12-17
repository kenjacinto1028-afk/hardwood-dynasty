# F3 Speed: measurements

Tool: `node tools/f3-measure.js [sizes|open|sim]`. Machine: 4-core cloud box, headless Chromium. Phone = 390 px, 4x slower CPU, first visit (nothing cached). Sim = one full season, commissioner, SEED=21.

## Before (Dec 17, v29)
| What | Result |
|---|---|
| Scripts loaded at start | 20 files, 4608 KB (1376 KB gzipped) |
| Biggest | nba-history 1056 KB, app 967 KB, league 933 KB, nba-2026 547 KB, vendor-faces 333 KB, engine 276 KB |
| Open, desktop | 0.23 s |
| Open, phone fast-4G (9 Mbps) | 1.72 s |
| Open, phone slow-4G (1.6 Mbps) | **7.43 s** (download bound) |
| NBA season sim | **122 s** = regular 65 s + playoffs 2 s + offseason **55 s** |
| PBL 16 season sim | 25 s = regular 20 s + offseason 5 s |

Notes: opening is mostly download time; on a repeat visit the offline cache (sw.js) serves files, so only the slow first visit misses 3 s. The NBA offseason (55 s) is the biggest surprise: PBL takes 5 s.

## F3.2 Profile: one NBA season (Node `--cpu-prof`, 125 s)
Where the time goes (time includes everything a function calls):
| Part | Time | Note |
|---|---|---|
| AI trade search (`runAITrade` -> `aiTradeAttempt`) | **85 s** | in-season daily trades 20 s, deadline 19 s, offseason (`faDay`) ~46 s |
| └ `fitCheck` -> `lineupScore` / `balanceIssues` -> `rotationFrom` | 53 s | re-sorts the roster for every trade idea |
| └ `playerValue` -> `fit` -> `slWeights` -> `slD` | 59 s | the "player fits coach" number; cached only inside games, rebuilt from text keys everywhere else |
| `playerTV` (trade value) | 19 s | |
| Games (`playGame`) | 25 s | the actual basketball, already fast |

Top self time: `slD` 21 s, `fit` 18 s, `slWeights` 11 s, `runPeriod` 6 s, `rotationFrom` sort 5 s, GC 4 s, `playerValue` 4 s.

Fix plan (F3.4):
1. During one AI trade search nothing that `fit` reads can change (ratings, ages, coach sliders), so turn on the same per-game cache tick for the whole search. Expect `slD`/`fit`/`slWeights` to drop ~50 s.
2. `rotationFrom` / `rotationOf0`: work out each player's value once, then sort (was ~2 x n log n `playerValue` calls). Same order, same results.
3. Re-profile; if trades still > 15 s, cache `lineupScore` of the current roster per team inside a search.
Rule: same seed must give the same season (check with a fixed-seed stat dump before/after).
