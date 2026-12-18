# H1 Blurry ratings mode (design + results, Dec 18 2026)

Optional new-league setting (franchise and head coach leagues). Every rating you see is your staff's estimate, your own players too. Real ratings still run the games and are never shown.

## 1. Rules (src/league.js `BLUR`)
| Part | How | Number |
|---|---|---|
| Who | `L.blur = 1`, set by `newLeague({ blur: true })` in team mode only | Commissioner / My Career: never |
| Your own players | read, tighter than others; tighter each season he stays | sd x0.55, -10% a season with you (floor 60%) |
| Other players, FAs | the normal pro fog, made bigger | sd x1.6, per-group cap 10 (was 6) |
| Sharpens with | pro scout rating, department level, watch list, seasons in the league, games watched this season | same as pro fog |
| Stats pull | league fit of game score per game on real OVR (refit every 10 days); his gap from that line moves his read | 30% of the gap, max ±6; own players 60% of it |
| AI | trades value players on their own read (`playerTV`), FA bids too (`proValK`, range 0.7-1.4) | so they overpay for fluke years |
| Rookies | draft fog until summer league as before; the "reveal" becomes your new pro read | |
| Text | news OVR (`nOvr`), history table / chart (`hist.rd` = your read at season end), progression report (read now vs read last season) | |
| Off switch | Settings: turn off for good (one way) | |

## 2. Model guide
| Part | Model |
|---|---|
| Rules, numbers, AI reads | Opus |
| UI sweep (labels, history, progression, setup, settings) | Sonnet |
| Text review, cache, changelog | Haiku |

## 3. Checks
- `node tools/h1-check.js`: 11 checks (setting only in franchise, own players exact when off, bigger misses on, own tighter, AI reads own players, stats pull range and direction, news, AI trade value, FA range).
- Start of season 1 (PBL16 seed 21): mean miss others 1.6 (off) -> 2.6 (on); own players 1.6. After a season: others 2.8, own 1.5. Top-10 stat-pull players read +1.6 over truth, bottom-10 -2.6.
- `tools/f3-same.js` (blur off): same fingerprint as main (bbd95ee2...).
- `node tools/browser-h1.js`: ALL PASS at 1280 and 390. Screenshots: project-files/screenshots/h1/.

## 4. Balance (10 seasons, PBL16 franchise, `tools/h1-balance.js`)
| Run | Trades / season | Avg payroll | Read miss, others / own (end of season) |
|---|---|---|---|
| main, seed 21 | 21.0 | 184.7 | exact |
| off, seed 21 | 21.0 (identical to main, line for line) | 184.7 | exact |
| on, seed 21 | 18.6 | 180.3 | 2.7 / 1.3 |
| off, seed 22 | 19.1 | 189.0 | exact |
| on, seed 22 | 22.7 | 188.2 | 2.2 / 1.1 |

- Trades move both ways by seed (-11%, +19%; about +3% on average). Payroll within 2.4%.
- Not shown yet: a clear "AI overpays for big stat years" signal in free-agent pay vs market value (pay / market value was 1.1-1.4 for players read up and 2.2-2.4 for players read down, so that metric doesn't measure it well). Worth a closer look in T1.
