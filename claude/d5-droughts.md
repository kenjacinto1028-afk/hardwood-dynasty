# D1-D5 drought fixes: test results (Dec 19 2026)

Built on T3 (`claude/t3-droughts.md`). Fast mode, 5 seeds (21-25) x 35 seasons, 16-team (PBL) and 30-team (NBA) leagues, old code vs new code. Team 0 (the autopilot team) is left out of the drought counts. Report: `node tools/d5-report.js <dir>` (files base-<size>-<seed>.json / new-<size>-<seed>.json from `tools/t2-parity.js 35`).

## What was built
| # | Fix | Setting (`DRT` in league.js) |
|---|---|---|
| D1 | 5 straight playoff misses while not rebuilding: the owner orders a rebuild or a push to win; 8+ after that call and the GM is fired | call 5, fire 8 |
| D2 | Rebuilding / tanking teams protect their best young star up to 26 (76+ OVR, or a top prospect 24 or under) and won't trade him | starAge 26, starOvr 76 |
| D3 | A new GM of a rebuilding team gets a firm 2-season rebuild plan (an impatient GM can't cut it short) | |
| D4 | A rebuild whose young core gained 3+ OVR on average gets one more season before the fatigue rule | ycGain 3 |
| tune | Round 1 showed D3's reset of the low-season count let rebuilds run forever (droughts up to 27). Now the count carries over, and after 7 straight misses a rebuilding team is told to try to win | lowCall 7 |

## Results (round 2, with the tune)
| League | Seed | Seasons | Champions (old / new) | Longest title streak | Champion repeats | Longest drought | Droughts of 10+ |
|---|---|---|---|---|---|---|---|
| 16 teams | 21 | 35 | 13 / 12 | 2 / 3 | 6% / 15% | 13 / 21 | 4 / 5 |
| 16 teams | 22 | 35 | 9 / 12 | 4 / 3 | 41% / 29% | 12 / 15 | 6 / 8 |
| 16 teams | 23 | 35 | 14 / 14 | 4 / 4 | 21% / 29% | 18 / 23 | 5 / 5 |
| 16 teams | 24 | 35 | 13 / 12 | 3 / 7 | 26% / 29% | 16 / 14 | 3 / 5 |
| 16 teams | 25 | 35 | 12 / 12 | 3 / 4 | 26% / 35% | 13 / 17 | 3 / 5 |
| 30 teams | 21 | 35 | 14 / 15 | 5 / 4 | 47% / 29% | 22 / 13 | 10 / 8 |
| 30 teams | 22 | 35 | 14 / 15 | 6 / 3 | 44% / 29% | 13 / 24 | 7 / 10 |
| 30 teams | 23 | 35 | 15 / 16 | 5 / 5 | 32% / 26% | 16 / 18 | 9 / 8 |
| 30 teams | 24 | 35 | 10 / 17 | 5 / 4 | 38% / 32% | 19 / 16 | 8 / 8 |
| 30 teams | 25 | 35 | 17 / 14 | 5 / 3 | 24% / 29% | 18 / 16 | 9 / 7 |
16 teams old (5 runs): champions 12.2, streak 3.2, repeats 24%, longest drought avg 14.4 (max 18), 10+ droughts 4.2 a run
16 teams new (5 runs): champions 12.4, streak 4.2, repeats 28%, longest drought avg 18.0 (max 23), 10+ droughts 5.6 a run
30 teams old (5 runs): champions 14.0, streak 5.2, repeats 37%, longest drought avg 17.6 (max 22), 10+ droughts 8.6 a run
30 teams new (5 runs): champions 15.4, streak 3.8, repeats 29%, longest drought avg 17.4 (max 24), 10+ droughts 8.2 a run

Round 1 (before the tune): 16 teams longest drought avg 19.2 (max 27); 30 teams 17.3 (max 21).

## Read
- The fixes do **not** shorten droughts. 16 teams: longest drought went from 14.4 to 18.0 on average; 30 teams: about the same (17.6 vs 17.4).
- Seed-to-seed swings (12 to 24) are bigger than any change, so most of the difference is probably luck (guess, small sample).
- The old code already sits in the 12-18 goal over 35 seasons (16 teams avg 14.4, 30 teams 17.6).
- Champion spread changed little; title streaks and repeats in the 30-team league dropped a bit (5.2 -> 3.8 streak, 37% -> 29% repeats).
- In the long new droughts the teams cycle through rebuild, tank and hopeful under 3-4 GMs and stay bad: changing the team's status doesn't make it better. The real cause is likely talent (draft, development, free agency), not plans. Not checked yet.
