# Star wishlists: grants vs misses tune (Dec 19 2026)

Fast mode, 30-team NBA league, 10 seasons, seeds 21, 7, 3, 11 (wishlists on); seeds 21 and 7 also with wishlists off. Tool: `tools/w1-run.js` + `tools/w1-report.js`.
Raw reports: `claude/w1-tune-test-seed*.txt`.

## Changes (all in `src/league.js`, W1 section)
1. Stars spread out: a name already on 2 other stars' lists is skipped, and each other list lowers his score (`WL.crowd`, `WL.crowdK`).
2. Free agents can make a list: a free agent the team can really sign (cap room or the mid-level) now scores high enough (before: almost never listed).
3. Teams chase more: a team bids a bit more on a wished free agent (+3% per wish strength, still capped by room and max), treats him as a rotation target,
   and now and then calls about a wished trade target directly (`WL.callP`; every deal still passes all normal value / salary / plan checks).
4. A "went elsewhere" miss now needs a real call or offer for that player by his team that season (`n.tr`).
5. New counters: grants and misses split by free agency / trade / let go / lost race.

## Numbers (10 seasons each)
| | Before (PR 93) | After |
|---|---|---|
| Stars 80+ with a list | 55-56% | 55-67% |
| Wishes granted a season | ~1.2 (2 seeds) | ~1.5 (4 seeds: 20, 13, 18, 7) |
| Misses a season | ~2.4 | ~1.8 (24, 11, 15, 21) |
| Misses per grant | ~2 | ~1.2 |
| Trades a season, on vs off (seeds 21 / 7) | 62 vs 65 / 64 vs 60 | 67 vs 65 / 60 vs 60 |
| Avg payroll, on vs off | 210 vs 210 / 213 vs 210 | 210 vs 210 / 210 vs 210 |

- Misses now: mostly a wished player traded to another team after his team called (55%), then a "keep him" friend leaving (39%). Lost races between two wishing teams: 2 in 40 seasons.
- Grants: mostly trades (47), free agency 11.
- Direct wish calls rarely become trades themselves (about 1-4 deals in 10 seasons): the normal salary / value / roster rules block most. No rules were loosened.
- Seeds differ a lot (seed 11: 7 grants, 21 misses, 12 of them "keep him" friends leaving).

## Shared wishes (Kenneth, Dec 19)
Several stars can want the same player again, more for good role players: 72+ OVR up to 4 stars, 66-71 up to 3, others up to 2 (`WL.crowd`; each extra star lowers his score a little).
10 seasons, fast mode, seeds 21 and 7 (`claude/w1-share-test-seed*.txt`):

| | Seed 21 | Seed 7 |
|---|---|---|
| Stars 80+ with a list | 51% | 59% |
| Names wanted by 2+ stars (per build, of ~20) | 2.7 | 2.1 |
| Granted (10 seasons) | 22 | 17 |
| Missed (10 seasons) | 16 | 14 |
| Lost races to another wishing team | 1 | 0 |
| Trades a season, on vs off | 66 vs 65 | 66 vs 60 |
| Avg payroll, on vs off | 212 vs 210 | 211 vs 210 |
