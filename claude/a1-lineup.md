# A1 Auto lineup and minutes (Opus design, Dec 18 2026)

Optional switch, off by default, franchise mode only (`autoOK`, same rule as the other Automation switches). You can always override.

## 1. Today (overlap check)
- With nothing set, your coach already picks starters, bench order and minutes (roles, `roleMinutes`) and skips injured players.
- Lineup & rotation panel: your starters, bench order and rotation size (`t.manual`) win over the coach. Injured picks are skipped.
- Rotation chart (`t.rotChart`): a player who is out gets one stand-in (`chartPlan`), even if he is out for months.
- Load management on back-to-backs: your team uses your setting (`t.loadMgmt`, default Off). AI teams use the coach rule (whole rotation, by team mode, stop the last 2 weeks unless tanking).
- Playing hurt (day-to-day): the coach decides unless you set it on the player page.

## 2. New: `L.autoLineup` ("Coach runs lineup and minutes")
| Part | What changes when on |
|---|---|
| Rest tired players | On the second night of a back-to-back your coach rests players with the AI rule (by team mode, stops in the last 2 weeks unless tanking), but only players who are 30+, injury-prone (label or hidden tier) or played 38+ minutes the night before (Kenneth, Dec 18). Each one is a chance, not every time. Your load management setting is not used while on. Never in the playoffs. |
| Injured players | Coach already skips them. New: when a player in your saved rotation chart is out 10+ games or has left the team, the coach goes back to his own pattern (chart cleared) instead of one stand-in playing all those blocks. When one of your picked starters is out 10+ games, that spot goes back to the coach. One "Staff: ..." note each. |
| Your overrides | Kept: starters, bench order, rotation size, chart, playing-hurt calls. The coach only clears the ones above. |
| Turning it on | Runs the clean-up once right away. Turning it off changes nothing back. |

Checked once a day in the regular season (`autoDay`) and before each game day. No random numbers in the clean-up; the rest rule uses the same random rolls AI teams use, only for your team and only when on. Commissioner sims are unchanged (f3-same).

## 3. Code
- league.js: `autoLineupOn(L)`, `autoLineupFix(L)` (clean-up + notes), hook in `autoDay`.
- engine.js `buildSide`: your team uses the AI rest rule when `autoLineupOn`.
- fx.js: switch in Settings > Automation. app.js: switch + note on the Lineup & rotation panel (load setting shows "Coach decides"), note on the Rotation chart, to-do item ticks itself, How it works.

## 4. Steps and models
| Step | Model |
|---|---|
| L.1 Design (this doc) | Opus |
| L.2 Engine: rest rule, clean-up, `tools/a1-check.js` | Sonnet |
| L.3 UI: Settings, lineup panel, chart note, help text | Sonnet (Haiku for text) |
| L.4 Checks: f3-same, a-check, a6-check, 5-season franchise sim on vs off | Sonnet |
| L.5 Screenshots, cache bump, CHANGELOG, PR | Haiku |

## 5. Results (Dec 18, `tools/a1-balance.js`, PBL16 franchise, 5 seasons, your team idle with a lineup + chart picked once each season)
| Run | Trades / season | Avg payroll | Rests a season (your team) | Coach clean-ups a season | Games your chart used a stand-in |
|---|---|---|---|---|---|
| off, seed 21 | 19.2 | 162.9 | 0 | 0 | 41.6 |
| on, seed 21 | 24.0 | 164.3 | 1.2 | 0.8 | 19.0 |
| off, seed 22 | 23.2 | 161.7 | 0 | 0 | 45.6 |
| on, seed 22 | 24.0 | 161.9 | 2.2 | 1.4 | 18.2 |

- Re-run after the rest change (old / injury-prone / worn-out only). Trades +25% / +3% by seed (average 21.2 vs 24.0): the switch only changes your own games, so this is the league's random path drifting, not trade logic (no trade code touched; seed-to-seed spread with it off is 19 vs 23). Payroll within 1%.
- Stale charts get cleared: games where one stand-in played a missing player's blocks drop ~58%.
- Rests are few in PBL16 because only 64+ players can rest (same rule as AI teams).
- `tools/f3-same.js` = main (b5388519...): commissioner sims unchanged. a1-check 9/9, a-check 12/12, a6-check 11/11, browser-a1 ALL PASS.
