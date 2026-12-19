# T3 Why long playoff droughts happen + real-NBA check (Dec 19 2026)

Opus diagnosis. No game behavior changed. Runs: fast mode, same seeds as T2 (PBL 16 s21/s22, NBA 30 s21/s22), on the code of PR 87 (before PRs 86 and 88 merged; their changes don't touch team plans or trades, but numbers may shift a little).
Tools: `tools/t3-drought.js` (per-team detail each season), `tools/t3-moves.js` (every move of a young core player; same seed = same league).

## Real NBA, last 50 seasons (1976-77 to 2025-26), checked on the web
| | Real NBA | Game NBA 30 (s21 / s22) | Game PBL 16 (s21 / s22) |
|---|---|---|---|
| Different champions | **19** | 18 / 22 | 12 / 12 |
| Longest title streak | **3** (Bulls x2, Lakers) | 3 / 4 | 6 / 4 |
| Top 3 teams' share of titles | **44%** (Lakers 11, Bulls 6, Celtics/Spurs 5) | 34% / 26% | 48% / 44% |
| Title concentration (HHI) | **0.102** | 0.075 / 0.058 | 0.120 / 0.103 |
| Champion repeats | **24%** (12 of 49) | 24% / 27% | 31% / 37% |
| Dynasties (3+ titles in 5 seasons) | **about 6** (my count) | 7 / 6 | 7 / 6 |
| Longest playoff drought | **16** (Kings 2006-07 to 2021-22; the all-time record) | 15 / 16 | 14 / 24 |
| Droughts of 10+ seasons | **7** (Kings 16, Clippers 15, Wolves 13, Warriors 12, Mavericks 10, Suns 10, Hornets 10 and counting) | 9 / 9 | 8 / 8 (in only 16 teams) |

Sources: [NBA.com champions list](https://www.nba.com/news/history-nba-champions), [Wikipedia: NBA postseason droughts](https://en.wikipedia.org/wiki/List_of_NBA_franchise_postseason_droughts), [The Analyst: longest droughts](https://theanalyst.com/articles/longest-playoff-droughts-in-nba-history).

**Read:** the 30-team game matches the real NBA on droughts and repeats. The real NBA is actually *more* top-heavy than the game (Lakers-style dynasties). The 16-team league is the outlier: about twice as many long droughts per team as the real NBA, and the 24 is far past the real record.

## Why the long droughts happen (evidence from the runs)
The worst case (PBL s22, team 14, 24 seasons) went through three stages, and the same stages show up in the other long droughts:

1. **Stuck in the middle (the old guess, now confirmed).** Seasons 19-25: "Hopeful" every year, 42-45 wins three times but out of the playoffs. "Hopeful" does not count as a losing season, so the rebuild-fatigue rule (fire the GM after 4 low seasons) never starts the clock. A Wheeler-dealer GM never tanks, so the team sits at .500.
2. **Rebuilds that never finish.** During droughts, GMs change 2.2x as often (0.18 vs 0.08 per season) and statuses flip more (0.45-0.53 vs 0.35-0.45 per season). A new GM wipes the plan, and `gmReset` starts him at "3 low seasons", which bans tanking and pushes "Hopeful" right away. After 3 low seasons the fatigue rule also pushes the team to try to win, usually 1-2 years before the young players are ready. Team 14: tank (s26-28) -> try to win (s29-30) -> new GM rebuild (s31-34) -> new GM (s35) -> rebuild (s37-39) -> new GM (s39).
3. **The young star gets sold.** Rebuilding and tanking teams only protect their top 2 young players **aged 24 or under** (`refreshTradeStatus`), and the rebuild trade check only blocks trading players 23 or under (`planOK`). So when the drafted star turns 25 and the team is still rebuilding, he is open to trade like a veteran. Team 14 drafted a 92-scout player, he became 88 OVR at 22, and at 26 (signed 4 more seasons) he was traded to a contender mid-season. Across all 4 runs, drought teams lost their 82+ OVR star (age 27 or under) in **35%** of seasons (6 of 17) vs **9%** for other teams (65 of 747). Drought teams also rarely have such a star at all (17 of about 430 drought seasons, vs about 1 in 4 seasons for other teams).
4. **Bad luck.** Team 14 missed the playoffs at 44-38, 45-37 and 42-40 in a stronger conference (in a 16-team league, 8 make it by conference).

Guess (not tested): the 16-team league is hit harder because each conference has only 8 teams, so one strong rival or two takes a big share of the spots, and fewer trade partners means a rebuild takes longer.

## Fix plan (not built: needs Kenneth's OK)
| # | Fix | Model |
|---|---|---|
| D1 | Count "Hopeful/Retool" seasons that miss the playoffs toward the fatigue clock (e.g. 5 straight misses -> owner forces a real choice: rebuild or buy) | Opus plan, Sonnet build |
| D2 | Rebuilding/tanking teams protect their best young star up to age 26 (not 24), and `planOK` blocks trading him | Sonnet build |
| D3 | New GM: don't start him at "3 low seasons"; give him a 2-season plan so the rebuild can finish | Sonnet build |
| D4 | Fatigue rule: if the young core (3+ players 24 or under) is improving, keep the rebuild a year longer before "try to win" | Opus tune |
| D5 | Check: same 4 seeds + 2 new seeds, 50 seasons each. Goal: longest drought 12-18, 10+ droughts close to real (about 7 per 30 teams), champions and repeats unchanged | Sonnet run, Haiku review |

Small sample (4 runs), so treat the percentages as rough.
