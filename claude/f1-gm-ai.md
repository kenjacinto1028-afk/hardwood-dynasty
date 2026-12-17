# F1 GM personalities + team status AI: design (Opus, Dec 17 2026)

## What already exists (keep, build on it)
- **8 team statuses** (All-in ... Tanking), reviewed preseason / midseason / pre-deadline (`computeModes`, `blendStatus`). Already a starting point, not a fixed path: band edges roll with weights.
- **GMs are people** (`t.gm`, v27): name, age, record, hired / fired / retire. Their personality is `t.fo`: `style` (picks / neutral / win: pick taste), `belief`, `pat` (patience), `amb` (ambition). Shown on the team page and GM page.
- **Players**: personality label (Loyal / Money / Winner / Balanced / Mentor) + 7 trait numbers (`p.tr`). Already used in free agency. Players already hold **grudges** vs teams that trade or cut them, with revenge games (`addGrudge`, engine `ENG.grudge`).
- **Coaches**: systems, development skill (`rdev`), youth slider. AI picks a coach by rating + roster fit (`pickCoachFor`).

So F1 adds the missing parts instead of a second system.

## New
| Part | What | Where |
|---|---|---|
| GM type | `fo.type`: Balanced, Rebuilder, Win-now, Wheeler-dealer, Star chaser. Sets `style` (pick taste) so old logic keeps working. | `GM_TYPE`, `foOf`, `gmPersona`, `gmReset` |
| Grudge trait | `fo.grd` 0-100: "Holds grudges" (65+) / "Forgiving" (35-). How hard and how long team grudges bite. | `foTraits` |
| Team grudges | `t.grudge[tid] = { v, s, why }` 0-100. Sources: a trade that looks bad a season later (what they sent got better, what they got didn't); a free agent they bid on left them for that team. Fades every summer (holders keep 85%, forgiving 35%). | `gmGrudge*` |
| Grudge effects | Asks more in trades with that team (up to about 15% on their side), calls them less often. Works against you too. | `dealView`, `pairKeep` |
| Status by type | Wheeler-dealer never tanks and rarely rebuilds (stays in the middle, retools, keeps dealing). Star chaser tanks less, pushes more. Rebuilder / Win-now use the old pick taste. | `blendStatus`, `computeModes` |
| Trades by type | Wheeler-dealers start more deals and sell a bit cheaper. Star chasers value 78+ players more and pry stars loose more often. | `aiTradeAttempt0` |
| Free agency by type | Star chasers bid more on stars; Win-now pays veterans; Rebuilder pays young players, shies from 30+. Win-now / star chasers also overpay a big contract-year season. | `faRound` (`gmFaMult`) |
| Coach hire by type | Rebuilders want a development coach, Win-now / star chasers a proven one. | `pickCoachFor` |
| Contract-year boost (players) | Some players in the last year of a deal play above their ratings (+1 to +3.5 on offense, a bit less on defense). Money-minded and hard workers more likely, loyal players less. Ends when he signs. | `cyRoll` (preseason), engine `g.form` |

## Player and coach personalities: what goes where
- **F1 (now)**: contract-year boost (player trait driven); GM type picks the coach style it hires; GM grudges mirror the player grudges that already exist.
- **G2** (agents remember you) and **G4** (coach trust with you): the rest. Coach trust, coach leaks, players reacting to how *you* treat them stay there, so F1 doesn't grow into them.

## Save / old saves
All new fields fill in lazily (`foOf` gives old teams a type from their old style, `t.grudge` starts empty, `p.cyb` rolls next preseason). No migrate step needed.

## Balance targets (F1.8, 10 seasons PBL-16 + NBA spot check)
Trades per season within +/-20% of before. Tanking teams still <= 20%. Wheeler-dealers: 0 tank seasons. Grudges: a few active per season, not dozens. Contract-year players: ~25-35% of eligible, small stat bump (about +1 to +2 PER).
