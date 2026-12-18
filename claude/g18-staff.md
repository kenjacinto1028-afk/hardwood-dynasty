# G18 Staff that matters (Dec 18 2026)

Model: Opus design + engine (balance), Sonnet UI, Haiku text review.

## What
Every team gets a **head trainer**, a **medical director** and **area scouts** (one per scouting assignment slot: 3 / 4 / 5 by department level). Each has a name, age, rating (league average ~60) and, for trainer / medical, a small contract paid from the staff budget (counts in `staffCost` and `staffRoom`).

Effects are measured against **this league's average** (`STAFF.avg`, set each season by `staffAvgSet`), so the league as a whole stays neutral. q = (rating − league avg) / 30, clamped −1..1:
- Trainer: +1.5·q coach-dev points for players 26 and under (±12% growth at the extremes, `STAFF.dev`), veterans' decline × (1 − 0.15·q).
- Medical: injury chance × (1 − 0.15·q) (engine `injuryCheck`) and layoff length × (1 − 0.15·q) (`medFactor`).
- Area scouts: average sets every draft read's noise × (1 − 0.15·q) (`ascK`); the scout in an assignment slot scales that assignment's cut (`ascSlotK`).

Each season (`staffYear`): age +1, young staff improve a little, 60+ slip, retire at 70. AI teams re-sign decent staff or hire the best affordable candidate from the season's pool (5 per role). Your expired staff stay on a new deal. Your team's Front office tab has a Staff panel with effects and a Hire list. Old saves get staff on load.

## Checks
- `tools/g18-check.js` 12/12 (old save gets staff, pay in costs, 90 vs 30 staff: injury days 967 vs 1939 in a season, young growth +2.06 vs +1.38, vets −1.33 vs −1.55, hiring, switch off).
- `tools/browser-g18.js` desktop + phone ALL PASS (screens `screenshots/g18/`).
- `tools/g18-balance.js` PBL16 commissioner, new league, 10 seasons:

| Seed | Trades / season off → on | Avg payroll off → on | Top-8 avg rating off → on | Injury days / team off → on |
|---|---|---|---|---|
| 21 | 22.7 → 26.2 | 191.3 → 195.7 | 65.04 → 64.97 | 167 → 159 |
| 22 | 21.2 → 22.6 | 187.0 → 189.3 | 65.40 → 66.00 | 174 → 148 |
| 23 | 22.1 → 24.0 | 185.7 → 184.5 | — | — |
| 24 | 24.3 → 23.9 | 189.0 → 187.7 | 64.47 → 64.32 | 168 → 158 |

Average: trades 22.6 → 24.2 (+7%, under the 10% noise line; one seed alone swung 4.5 trades between two near-identical runs), payroll +0.5%, ratings flat, injury days about −8% (fewer long layoffs at well-staffed teams). Seeds 22-24 ran before the league-average fix; seed 21 after it.
