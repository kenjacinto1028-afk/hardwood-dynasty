# A2 Auto re-sign rules (Dec 18 2026)

Model: Opus design (rules + talks loop), Sonnet build (UI), Haiku text review.

## What
Settings > Automation > **Staff re-signs by your rules** (off by default). When re-signing opens (`startResign`), `autoResign(L)` runs for your team:
- Team options first: picked up if the player fits the rules at the option price.
- Expiring players, best first: quote from `negotiate(..., {quote:true})`, rules check, then up to 3 offers (quote, +4%, +4%) inside the rules.
- Everyone else stays on your list with a reason. News: "Staff: re-signed …", "Staff: left for you to decide: …".

Rules (`L.rsRules`, defaults): who = rotation (top 9) | starters (top 5) | anyone priced ≤ 115% of value; age ≤ 30; most per player 20% of next season's cap (G8 cap share); stay under the tax line this season and next (cap / tax / hard cap); years ≤ 4; Core players skip age and role rules.

Rules form on Settings and on Free agency > Overview (panel with results, "Run staff talks again", "Turn off"). AI teams unchanged.

## Checks
- `tools/a2-check.js` 12/12 (off = nothing, loose rules keep all 8, each rule's reason, hard cap kept, notes).
- `tools/browser-a2.js` desktop + phone ALL PASS (screens `screenshots/a2/`).
- `tools/a2-balance.js` PBL16 franchise, idle user, 5 seasons, on vs off:

| Seed | Trades / season off → on | League avg payroll off → on | Staff re-signs (5 yrs) |
|---|---|---|---|
| 21 | 19.8 → 23.8 | 159.9 → 163.7 | 10 |
| 22 | 24.2 → 21.6 | 161.8 → 158.7 | 10 |

Moves go opposite ways by seed (RNG drift), so noise; two-seed average 22.0 → 22.7 trades, 160.8 → 161.2 payroll. The idle user's payroll sits at the floor either way.
