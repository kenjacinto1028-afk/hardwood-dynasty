# G16 3-year cap planner (Dec 18 2026)

Model: Sonnet build (small, UI-heavy, reads existing cap code), Haiku text review.

## What
Your team > Salary cap tab, under the 5-year outlook. Three cap seasons from `capSeason(L)`.
Rows: signed salaries (cap hits, `capProjection`), dead money + floor charge, re-signs you picked, first-round pick holds, planned payroll, cap, room, tax line, hard cap, players (open spots to 13), room for a max FA (25% of cap).

## Engine (`src/league.js`, CPL block)
- `capPlan(L, t, w)`: w = { rs: {pid: true}, opt: {pid: false}, pk: {pickId: false} }. Pure read, no RNG, no state change (sim fingerprint unchanged).
- `cplEst(L, p, y)`: his live ask while re-signing is open, else mval x demand premium x cap growth to that season; clamped min .. max for his service.
- `cplYrs(p)`: deterministic years like `yrsFor` (age, stars into their 30s).
- `cplPicks`: own 1st-round picks whose rookie season is in the window, at the staff's projected slot (`projSlot`), rookie scale grown with the cap, 4 years. Used picks drop off after the draft.
- Options: an option year counts unless switched off; then the player becomes a re-sign choice from that year.
- Used later by A2 (auto re-sign rules) to check future seasons.

## Checks
`tools/g16-check.js` 12/12 (totals match the outlook, toggles move totals, estimates in range, picks drop after draft, live asks). `tools/browser-g16.js` desktop + phone ALL PASS. `tools/f3-same.js` = main.
