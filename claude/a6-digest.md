# A6 Weekly front office digest (Opus design, Dec 18 2026)

One summary a week instead of many small popups. Optional switch, off by default, franchise mode only (same rule as the other Automation switches: `autoOK`). Commissioner sims are unchanged (no random numbers, f3-same).

## 1. Today
- After a sim of 2+ games, `simSummaryDialog` (app.js) shows record, big games, milestones, long injuries, mood lines and front-office news since the sim started.
- Each new trade offer stops the sim (`L.pauseOffers`, or only big ones with A4), and a top-5 player hurt 10+ games stops it (`L.pauseInj`).
- Rumors (`L.rumors`), coach trust (`csOf`), staff moves (`L.autoLog`) and turned-down calls each live on their own page.

## 2. New: `L.digest` (Settings > Automation, "Weekly front office digest")
**Quieter sim (when on, regular season):**
- Trade offers that are not big (`bigOffer`) no longer stop the sim; they wait on the Trades page and are listed in the digest.
- "Starter injured" alerts no longer stop the sim; the injury is in the digest.
- Still stop: big offers (if offers stop at all), a player asking out, locker room issues, coach wants to leave, meetings, interviews, deadline reminders, a roster over 15. These need an answer.

**The digest (one popup, at most once a week):**
- Shown at the end of a sim run when 7+ days have passed since the last digest (`L.dg.day`). Sim a day at a time and it shows every 7th day; sim a month and you get one digest for the month. Replaces the multi-game sim summary while on (the digest holds the same parts).
- Sections (each only when it has something):
  1. **Results**: W-L since the last digest, overall record, conference rank and change, streak.
  2. **Injuries**: new injuries on your team since the last digest (days out), and players back from injury.
  3. **Trade offers**: offers waiting for you (team, what they want, your grade, "big" tag), plus calls your staff turned down. Button: Open Trades.
  4. **Rumors**: rumors about your players, then the biggest league rumors (max 3).
  5. **Coach mood**: trust now, band (Bought in / Working fine / Frustrated / Checked out) and change since the last digest; his latest ask.
  6. **Staff moves**: Automation notes since the last digest.
  7. **Big games and milestones** (as the sim summary).
  8. **To-do**: open to-do items this phase (count + link).
- "Open digest" in the sim menu (More) shows the digest so far at any time without resetting it.
- Baseline `L.dg = { s, day, n (log), rn (rumor n), g (games index), w, l, rank, cs (trust), an (autoLog length marker) }`, reset when the digest is shown and at season start.

## 3. Code
- league.js: `DGST = { on: true, every: 7, rumors: 3 }`, `dgOn(L)`, `dgReset(L)`, `dgDue(L)`, `dgData(L)` (plain data: results, injuries, offers, calls, rumors, coach, staff, perf, milestones). Pure reads, no random numbers. Hooks: `startNewSeason` resets.
- app.js: `interruptKind` (offers / alerts quiet when `dgOn`), `afterRun` (digest instead of the sim summary), `digestDialog`, sim-menu button, How it works paragraph.
- fx.js: switch in Automation.

## 4. Steps (TASK_STATE.md)
D.1 design (Opus) · D.2 engine + `tools/a6-check.js` (Sonnet) · D.3 UI + browser check + screenshots (Sonnet, Haiku text) · D.4 checks: f3-same, a-check, sim stops on vs off (Sonnet) · D.5 cache, CHANGELOG, roadmap, PROGRESS, PR (Haiku)

## 5. Results (Dec 18, `tools/a6-balance.js`, PBL16 franchise, seed 21, 5 seasons, your team idle with fill + call filter on)
| Run | Trades / season | Avg payroll | Sim stops for offers / injuries a season | Digests a season |
|---|---|---|---|---|
| digest off | 17.8 | 163.3 | 11 | 0 |
| digest on | 17.8 | 163.3 | 10 | 21.8 |

- Same league both ways (identical trades and payroll every season): the digest only reads, it never changes the sim.
- Stops drop only a little here because the call filter already turns down most weak calls and an idle team gets few offers; a real player shopping players will see more offers wait for the digest.
- `tools/f3-same.js` = main (b5388519...). `tools/a6-check.js` 11/11, `tools/a-check.js` 12/12, `tools/browser-a6.js` ALL PASS, text lint PASS.
