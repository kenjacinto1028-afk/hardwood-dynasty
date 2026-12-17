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

## F3.3 Lazy-load
- `src/nba-history.js` (1 MB, the 1946-2026 history book) no longer blocks the first screen. `app.js` loads it in the background; an NBA save waits for it before opening (it is cached after the first visit). Pages that read it already checked it was there. The single-file build still inlines it.
- Phone first visit: fast-4G 1.72 -> 1.50 s, slow-4G 7.41 -> 6.28 s (first screen ready).
- Not lazy-loaded (on purpose): career / fantasy / coach / combine files (only ~80 KB gzipped together and they hook into the menus when they load, so moving them is risky for little gain); `nba-2026.js` / `nba-text.js` (the setup screen and ~20 places use them without checks).
- Check: `node tools/browser-f3.js` (phone size: first visit, NBA save, 18 pages, history page, sim a week): all pass.

## F3.4 Sim fixes (all give the exact same season for the same seed: `node tools/f3-same.js` fingerprint `cae54ea3...` before and after)
1. AI trade searches run with the game's caches on (`engTick` in engine.js) and remember "player fits coach" for both teams in a deal.
2. Rosters are sorted by working each player's value out once (`byValue`), not on every comparison.
3. One round of trade tries shares the rotation / needs memo; the current roster's lineup score is worked out once per search (`fitCheck`).
4. Game engine: shooting usage reads each rating once; team shot totals come from a list, not a key scan.
Result: NBA season **122 s -> 54 s** (regular 65 -> 35, offseason 55 -> 18). PBL 16: 25 -> 20 s.
Tests: t27 69/71, t266 23/24, t265 27/27, m265 7/7 (same as before F3; the 3 known fails are old).
Tried and dropped: remembering trade values per search (slower: too few repeats).
Still over the 30 s target. What is left: the games themselves (~22 s for 1,230 games) and the number of trade ideas the computer tries (~25 s). Going further means either fewer trade tries (changes how the league plays: Kenneth's call) or a bigger engine rewrite.

## After (F3.5, Dec 17, cache v30)
| What | Before | After |
|---|---|---|
| Scripts loaded at start | 4608 KB (1376 KB gz) | 3554 KB (1156 KB gz) |
| Open, desktop | 0.23 s | 0.18 s |
| Open, phone fast-4G, first visit | 1.72 s | **1.50 s** (target 3 s: met) |
| Open, phone slow-4G, first visit | 7.41 s | 6.28 s (target missed; download bound) |
| Open, phone slow-4G, repeat visit (offline cache) | - | **0.23 s** |
| NBA season sim | 122 s | **54 s** (target 30 s: missed) |
| PBL 16 season sim | 25 s | 20 s |
Phone check `node tools/browser-f3.js` (index.html and the single-file build): first visit, new league, NBA save, 18 pages, history, sim a week: all pass, no page errors.
