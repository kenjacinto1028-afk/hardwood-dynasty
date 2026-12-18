# A7 + A4 + A5 + A8 + G25 Automation quick wins (Opus design, Dec 18 2026)

Each switch is optional, saved with the league, off by default unless noted, and you can always override. Franchise mode only (no user team = nothing changes; commissioner sims are identical).

## 1. Today
- Roster fill: `autoFillUser` is a button in the "Roster not ready" popup. Two-way slots: only AI teams fill them (`aiFillTwoWay`).
- Sim stops: `interruptKind` (app.js) with switches in Settings > Stop the sim for (`L.pause*`). Offers stop is on / off only.
- Trade calls: every AI offer to you lands in `L.offers` (max 3) and stops the sim.
- Training: you set each player's focus; AI teams use `trainSync` + `aiFocus` (+ `sysFocus`).
- To-do list (app.js `todoItems`) has no items for coach trust, a star's trade request or a player on the block.

## 2. New (`AUTO` block in src/league.js, Settings > Automation in src/fx.js)
| Item | Switch | What it does |
|---|---|---|
| A7 Auto roster fill | `L.autoFill` | Fills your roster to 13 with the best minimum-deal free agents (same pick as the button, by position need) on the last free agency day, at season start and during the regular season (after a trade or release). Also fills empty two-way slots with the best eligible players (same rule as AI teams), at the end of free agency and weekly in the season. |
| A8 Coach runs training | `L.autoTrain` | Your players use the AI rule (`trainSync`): the coach picks each focus (weak spots, his system, conditioning for vets) and changes it when the reason is gone. Turning it on sets every focus now. You can still change one; the coach keeps it until its reason is gone. The season-start training reminder is skipped. |
| A5 Trade call filter | `L.callFilter` 0 / 1 / 2 | 0 off. 1 = decline offers your staff grades D or F for you. 2 = only B or better. Uses the trade grade (`tradeGrades`, your side). Bids on a player you are shopping always reach you. |
| A4 Smart sim stops | `L.pauseOffers = 'big'` | New third choice for trade offers: stop only for big offers (one of your top 5 players or a first-round pick is in it, or you get a player as good as your 5th best). |
| A4 | `L.pauseSreq` (on) | Stop when one of your players asks for a trade (G10 star request). |
| A4 | `L.pauseInj` (on) | Stop when one of your top 5 players is hurt for 10+ games (regular season). |
| G25 To-do | none | Items when they apply: coach trust under 45 (Frustrated or worse), a star asked out, a player on the block. |

Staff note: each automatic move writes one news line ("Staff: ...") and a row in `L.autoLog` (last 12), shown under Settings > Automation.

## 3. Rules
- Nothing runs in commissioner or coach mode, with no user team, or during autopilot (autopilot already runs your team).
- Filter and fill use no random numbers, so seasons with the switches off are the same as before (f3-same).
- Fill respects the 15-man limit and only signs minimum deals (no cap or owner limit issue).

## 4. Steps (TASK_STATE.md)
A.1 design (Opus) · A.2 engine: fill, training, filter, alerts (Sonnet) · A.3 UI: Settings, stops, popups, to-do (Sonnet) · A.4 checks + franchise sim on vs off (Sonnet) · A.5 screenshots, cache, changelog, PR (Haiku)

## 5. Results
**10-season franchise check** (PBL16, your team idle except the switches; off = presses Auto-fill at season start; `tools/a-balance.js`).

| Run | League trades / season | Avg payroll | Your roster / two-way | Offers to you / calls turned down |
|---|---|---|---|---|
| off, seed 21 | 22.4 | 194.2 | 13.6 / 0.8 | 11.0 / 0 |
| on, seed 21 | 19.7 | 195.5 | 13.6 / 2.0 | 6.8 / 1.9 |
| off, seed 22 | 22.7 | 190.3 | 13.7 / 0.8 | 10.0 / 0 |
| on, seed 22 | 24.6 | 188.4 | 13.8 / 2.0 | 7.3 / 6.9 |

- Trades -12% / +8% by seed (average 22.6 vs 22.2): noise, no direction. Payroll within 1%.
- Your roster stays legal all season and both two-way slots stay full. The filter turns down 2-7 weak calls a season.
- An idle team gets fired in some runs; after that the AI runs it, so "offers to you" are only a rough read.
- `tools/f3-same.js` (commissioner, switches can't run): same fingerprint as main (b5388519...). `tools/a-check.js` 12/12, `tools/browser-auto.js` ALL PASS.
