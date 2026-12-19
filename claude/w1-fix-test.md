# Star wishlists after the bug fixes: 10-season test (Dec 19 2026)

Fast mode, 30-team NBA league, seeds 21 and 7, wishlists on vs off. Same tool as before (`tools/w1-run.js`, `tools/w1-report.js`).
Raw logs: `claude/w1-fix-test-seed21.txt`, `claude/w1-fix-test-seed7.txt`.

## Fixes
1. Lists are made twice a season: free agency and mid-season (halfway, before the deadline). A list can change each time (30% keep a cleaned list).
2. Retired players, players who became 80+ and "keep him" friends who left drop off (each build + weekly).
3. A "went elsewhere" miss counts only when his team was chasing the player, could still get him that week, and he was available (free agent, seller team or on the block). Getting him later the same season cancels the miss.

## Numbers (before fix -> after)
| | Seed 21 | Seed 7 |
|---|---|---|
| Stars 80+ with a list | ~80% -> 56% | ~80% -> 55% |
| Lists built a season | 2 (bug) -> 2 (on purpose) | same |
| Granted (10 seasons) | 8 -> 7 | 10 -> 16 |
| Missed (10 seasons) | 31 -> 25 | 25 -> 22 |
| Stale names on lists | many -> 0 of 89 | many -> 0 of 121 |
| Trades a season, on vs off | 62 vs 65 | 64 vs 60 |
| Avg payroll, on vs off | 210 vs 210 | 213 vs 210 |
| Teams over tax, on vs off | 2.0 vs 2.1 | 2.5 vs 2.2 |

- Most remaining misses: two or three stars want the same role player, their teams all chase him, one wins and the others count a miss.
- Grants are still low (about 1 a season). Design target was 1-3.
- Trades / payroll: still no real difference (noise).
