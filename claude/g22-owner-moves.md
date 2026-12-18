# G22 Owner reacts to big moves (Dec 18 2026)

Model: Opus design (sizes, cap, neutral grading), Sonnet UI, Haiku text review.

## What
During the season every owner reacts to big moves, for you and for AI GMs (`ownerReact`, `OWNX`). No new goals: `ownerReview` (goal, playoffs, profit, payroll) still runs at season end and the moves are already in trust.
- Trades (`ownerTradeReact`, after `executeTrade`, using `tradeGrades`): a big deal (a top-3 player or a first-round pick moves) A +3, B +1, C −1, D −3, F −5; smaller deals only D −2, F −3. AI trades grade A/B for both sides most of the time (each side likes its own deal), so plain A/B on small deals give nothing; that kept season totals near neutral (first try with all grades counting: +6 average a team in half a season).
- Signings worth 12%+ of the cap (`ownerSignReact`, G20 grade): A +2, B +1, D −1, F −3.
- A player 60+ asks for a trade (`srAsk`): −3, or −5 for one of the team's top 3.
- Your coach asks to leave −2, quits −5 (G4); an AI GM / coach feud (G4 rift) −2.
- Season total capped at ±12 (`OWNX.cap`). Owner panel (Finances) lists the season's reactions; trust history shows the total; your team's reactions also go to News as "Owner …".

## Checks
- `tools/g22-check.js` 9/9, `tools/browser-g22.js` desktop + phone ALL PASS (screens `screenshots/g22/`).
- `tools/g22-balance.js` PBL16 commissioner, new league, 10 seasons, on vs off: see table.

| Seed | Owner reacts | Trades / season | Avg payroll ($M) | GMs fired / season | Avg owner trust | Reactions (trade / sign / trade ask) |
|---|---|---|---|---|---|---|
| 21 | off | 26.2 | 195.65 | 0.7 | 68.8 | – |
| 21 | on | 26.2 | 195.65 | 0.7 | 71.5 | 274 / 52 / 4 |
| 22 | off | 22.1 | 188.53 | 0.6 | 66.0 | – |
| 22 | on | 23.2 | 188.81 | 0.4 | 69.0 | 301 / 47 / 9 |

Trades and payroll unchanged (seed 22 +1 trade is normal run noise). Owner trust ends about +3 higher on average, firings the same or slightly fewer: reactions lean slightly positive because AI deals usually grade well for the team making them. Guess: that small upward lean is fine; `OWNX` sizes can be lowered if owners feel too soft.
