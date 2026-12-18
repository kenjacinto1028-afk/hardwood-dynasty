# G14 Realistic aging (Opus design, Dec 18 2026)

Goal (Kenneth): stars decline at different speeds by player type. Athletic players fall off faster; shooters and smart players last longer.

## 1. Today
- Decline is set by hidden career type (`traj`: early / standard / late / long), a random speed (`regr` 0.6 / 1 / 1.5), work ethic and injury-proneness.
- Career type is random: it does not look at how the player plays.
- Athletic ratings already drop 1.3x faster than others, so very athletic players lose a bit more overall. Diagnostic (`tools/g14-diag.js`, before): average overall change from age 28 to 34 is about -7 for everyone; the play style barely shows.

## 2. Aging type (new, from ratings)
`ageStyle(p)`, in `src/engine.js` (block `AGE_STY`). Uses the player's own ratings:
- A = athleticism (speed, agility, vertical), Sh = shooting (3-pt, mid, free throw), Sm = smarts (IQ, passing).
- **Athletic**: max(Sh, Sm) is 8+ below A and A is 55+ (leans on his legs).
- **Shooter**: Sh is 3+ above A and Sh >= Sm. **Smart**: Sm is 3+ above A and Sm > Sh.
- **Balanced**: everyone else.
- Read live until age 27, then fixed (`p.ags`), so a fading athlete does not turn into a "shooter" as his legs go.
- Share (S11 saves, ages 24-31): NBA about 25 / 50 / 25 (athletic / balanced / skilled), PBL about 15 / 50 / 35.

| Type | Decline speed | Decline starts | AI trade value age cut (31+) |
|---|---|---|---|
| Athletic | x1.25 | 1 year earlier | x1.3 |
| Balanced | x1.0 | same | x1.0 |
| Shooter | x0.8 | 1 year later | x0.7 |
| Smart | x0.85 | 1 year later | x0.75 |

- Stacks with today's traits (career type, speed, work ethic, injuries). A lazy shooter can still fall fast.
- League average stays about the same (weights balance near 1), so ratings don't creep up.
- AI teams know this too: an old shooter keeps more trade value than an old dunker (`playerTV`).
- Switch: `AGE_STY.on = false` = old behavior (for `tools/f3-same.js`).

## 3. UI
- Player page: "Aging type: Shooter (usually lasts longer)" with a tooltip. Shown to everyone (read from visible ratings).
- How it works: one short section.

## 4. Steps (TASK_STATE.md)
G14.1 design (Opus) · G14.2 engine (Sonnet, Opus review) · G14.3 UI (Sonnet) · G14.4 checks + balance (Sonnet) · G14.5 text, cache, changelog (Haiku)

## 5. Results
**Decline by type** (`tools/g14-diag.js`, 26-30 year olds 55+, 10 copies each, average overall change from the start):

| League, run | Athletic at 34 / 36 | Balanced | Shooter | Smart | All players at 36 |
|---|---|---|---|---|---|
| NBA, off (= main) | -5.2 / -8.7 | -6.8 / -10.6 | -5.5 / -8.9 | -5.2 / -8.8 | -9.7 |
| NBA, on | -7.8 / -12.0 | -6.6 / -10.4 | -3.7 / -6.7 | -2.9 / -5.8 | -9.7 |
| PBL, off | -7.2 / -11.7 | -6.3 / -10.2 | -8.2 / -12.6 | -6.2 / -10.6 | -10.9 |
| PBL, on | -11.7 / -17.1 | -6.2 / -10.1 | -5.1 / -8.4 | -3.5 / -7.2 | -10.0 |

Before, the type barely mattered (athletes even declined a little less). Now athletes fall about 2x as fast as shooters. League average unchanged in NBA; PBL about 1 point slower by 36 (fewer athletes there).

**10-season balance** (PBL16 commissioner, `tools/g14-balance.js`):

| Run | Trades / season | Avg payroll | Avg 60+ overall | 80+ players | Avg 31+ overall | Yearly change 30+ (ath / bal / smart / shooter) |
|---|---|---|---|---|---|---|
| off, seed 21 | 26.7 | 182.1 | 68.0 | 6.9 | 60.1 | -1.1 / -1.5 / -2.3 / -1.7 |
| on, seed 21 | 25.4 | 193.6 | 67.8 | 6.6 | 60.3 | -2.2 / -1.8 / -1.6 / -0.9 |
| off, seed 22 | 23.4 | 189.0 | 68.4 | 9.7 | 61.9 | -1.0 / -1.5 / -1.9 / -2.0 |
| on, seed 22 | 24.8 | 187.5 | 69.3 | 11.1 | 61.2 | -2.1 / -1.7 / -1.3 / -1.2 |

- Trades move both ways by seed (-5%, +6%). Payroll +6% / -1% (about +2.5% on average; noise level per TESTING.md). Ratings and star counts stay in range.
- `tools/f3-same.js` with `G14=0`: same fingerprint as main (bbd95ee2...).
- `tools/g14-check.js` 7/7, `tools/browser-g14.js` ALL PASS (1280 + 390), text lint PASS.
- Guess to watch: payroll seed 21 +6% could be older shooters staying worth money longer. T1 / T2 long tests will show if it keeps climbing.
- Old saves: players already 27+ get their type from today's ratings the first summer, so an athlete who already faded may read as Balanced.
