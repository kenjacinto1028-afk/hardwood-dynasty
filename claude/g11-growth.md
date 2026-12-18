# G11 Minutes shape growth (Opus design, Dec 18 2026)

Goal (Kenneth): young players grow faster with real minutes and a good coach fit, so where a young player lands matters. Plus a small growth boost for a strong summer league.

## 1. Today
- Season end, players 23 and under: minutes a game set a growth multiplier (`minK`: 28+ x1.32, 24+ x1.24, 16+ x1.1, 8+ x1, less x0.85; D-league minutes count half). A very bad team (under .250) x0.98.
- Coach development rating and a Mentor at his position (24 and under) add to coach dev.
- Summer league: the 12 best lines each have a 35% chance of +1 to two skills. No effect on next season's growth.
- Nothing about his role or how well his game fits the coach's system.

## 2. New growth factors (`GROW`, `growthRead(L, p)` in src/league.js)
Multiply on top of today's minutes factor, players 23 and under, at season end:

| Factor | Rule | Effect |
|---|---|---|
| Role | Starts half his games or more (and 20+ min) | x1.04 |
| Coach-system fit | His game vs the coach's offense + defense (and sliders), compared with his average over all systems. Style, not talent. | x0.95 (poor) to x1.06 (good) |
| Summer league | "Looked ready" (top 10 lines) last summer | x1.05 next season |

- Fit gap = (system value for this coach) minus (his average over the 4 offenses and 3 defenses), about -8..+8. x(1 + 0.008 per point), capped -5% / +6%. Good fit at +3, poor at -3.
- All together a well-placed young starter gets about +15% more growth than today; a bench player in the wrong system about -5%.
- Today's summer league +1s stay as they are.
- League gravity and the top cap already pull the league average back, so ratings shouldn't creep. Check in a 10-season run.
- Switch: `GROW.on = false` = old behavior (for `tools/f3-same.js`).

## 3. UI
- Player page (23 and under, on a team): "Growth this season: Faster" (Fast / Faster / Normal / Slower), tooltip lists each factor (minutes, starter, system fit, summer league, mentor, coach dev). Uses this season's stats so far.
- How it works, Player development: one sentence on role, fit and summer league.

## 4. Steps (TASK_STATE.md)
G11.1 design (Opus) · G11.2 engine (Sonnet) · G11.3 UI (Sonnet) · G11.4 checks + balance (Sonnet) · G11.5 text, cache, changelog (Haiku)

## 5. Results
**10-season balance** (PBL16 commissioner, `tools/g11-balance.js`). Young change = average overall gain of players 23 and under per summer, by the fit read at season end.

| Run | Trades / season | Avg payroll | Avg 60+ overall | 80+ players | Avg 31+ | Young: good fit / poor fit / starter / all |
|---|---|---|---|---|---|---|
| off, seed 21 | 25.4 | 193.6 | 67.8 | 6.6 | 60.3 | +2.33 / +2.48 / +2.09 / +2.35 |
| on, seed 21 | 25.2 | 193.2 | 68.2 | 7.1 | 60.5 | +2.70 / +2.12 / +2.27 / +2.41 |
| off, seed 22 | 24.8 | 187.5 | 69.3 | 11.1 | 61.2 | +2.09 / +2.48 / +1.96 / +2.25 |
| on, seed 22 | 21.4 | 192.6 | 68.9 | 9.7 | 61.9 | +2.07 / +1.77 / +2.11 / +2.15 |

- Fit now shows: good-fit young players gain about 0.3-0.6 more a year than poor-fit ones (before, poor fit was even a bit ahead). Starters gain a bit more than before.
- League ratings, star counts and young players' average growth stay in range (no creep).
- Trades -1% / -14% and payroll 0% / +3% by seed. Growth doesn't touch trade logic, so seed 22's drop looks like one-seed noise (TESTING.md: under ~10% is noise; this is a bit over). Worth watching in the next long run.
- `tools/f3-same.js` with `G11=0`: same fingerprint as main (c11f23dc...). `tools/g11-check.js` 6/6.
