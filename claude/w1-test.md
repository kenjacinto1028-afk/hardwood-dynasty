# Star wishlists: 10-season test (Dec 19 2026)

PR 92 code, fast mode, 30-team NBA league, 2 random seeds (21 and 7), each run with wishlists on and off.
Raw follow-the-star logs: `claude/w1-test-seed21.txt`, `claude/w1-test-seed7.txt` on branch `claude/project-thread-aivtfr`.

## Big picture
| | Seed 21 | Seed 7 |
|---|---|---|
| Wishes granted (10 seasons) | 8 | 10 |
| Wishes missed | 31 | 25 |
| Trades a season, on vs off | 66 vs 65 | 59 vs 60 |
| Avg payroll, on vs off | 210 vs 210 | 212 vs 210 |
| Teams over the tax, on vs off | 1.7 vs 2.1 | 2.4 vs 2.2 |
| Trade requests caused by wishes | 0 | 0 |

- About 1 wish granted a season. The design aimed for 1-3, so it is on the low side.
- Misses happen about 3 times as often as grants. Most misses are "a wished player signed somewhere else", often a team that never chased him.
- No real effect on trades or payroll. The differences are noise.
- Moods barely move (a few points). Nobody asked out because of a wish.

## The two guesses
- "~40% of stars have a list": really about **80%** of 80+ players have one at any time. Lists carry over half the time, and they are rolled twice a year (see bug 1).
- "Teams chase 30-50% of names": **33-35%**. Matches.

## Stars followed (seed 21)
- **Luka (LAL):** wanted a rim runner (Moussa Diabate) for 2 years, never got him. LAL went big instead (Kyrie, Zion, Jalen Green). Got Malcolm Quarles (friend) in season 6. One miss each in seasons 6 and 7. Mood stayed 51-79.
- **Wemby (SAS):** wished for O'Neale (missed, season 1). Later the same list (Herro, Ace Bailey, Tre Johnson) stayed for 7 years, never granted. SAS traded for Haliburton, Booker, Tatum, Banchero, Bam on their own.
- **Cade (DET):** wanted Moussa Diabate for years, DET finally got him in season 6. DET traded for SGA and JJJ that year.
- **Duren (DET):** "keep Mikal Bridges" wish, Bridges stayed. Traded to DAL in season 8, new list there, nothing granted.
- **Jokic (DEN):** best case. Wished for Saddiq Bey, DEN got him (season 2). Retired after season 7.
- **Edwards (MIN):** MIN got Kel'el Ware (season 4), then traded Edwards to WAS, then PHX.
- **Kawhi (TOR):** list never filled. Retired after season 3.

## Bugs found (not fixed, PR 92 not touched)
1. **Lists are built twice a year.** Summer build uses the old season number, so week 1 of the new season builds again. Partly wasted, and the 50% "keep last year" roll happens twice.
2. **Kept lists are never cleaned.** Retired players, players who became 80+ stars, and "keep him" friends who already left stay on the list for years (Duren had 3 retired names for 4 seasons, Jokic kept Brandon Miller at 83).
3. **Misses are too easy.** A player leaving a rebuilding team counts as a miss even if the star's team never tried.

## Suggested fixes (model)
| Fix | Model |
|---|---|
| Build once a summer (fix the season number) | Sonnet |
| Re-check kept lists: drop retired / 80+ / gone names | Sonnet |
| Count "went elsewhere" misses only if his team chased him | Sonnet |
| Re-run this test, maybe raise the chase chance so grants reach 1-3 a season | Sonnet run, Opus reads |

Guesses: none in the numbers above (all measured). "Most misses are teams that never chased him" is from reading the news lines, not a count.
