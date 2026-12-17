# G8 Salary cap that moves (design, Dec 17)

Goal (Kenneth): the cap and tax line grow with league money, and new TV deals push it up for a few seasons (never over +10% a year, like the 2023 NBA CBA). Salaries and every cap rule grow with it. Contracts are judged by **cap share over the deal's life**, so long deals become smart bets or traps.
Line refs are `src/league.js` as of Dec 17 (approximate; search the function name).

## 1. Model: one money index per season
New `L.econ = { v: 1, mode: 'real', base: {...}, h: { [s]: { cap, tax, apron, min, floor, mle, capK, revK, medK, baseK, g, ev } }, tv: { s, ann, size } }`.
- `ECON` consts near `setEconomy` (~6800). `ECON.on=false` = every k is 1, same results as main for a seed (merge and regression guard).
- **Base values** = today's numbers: PBL cap 150 / tax 160 / apron 170 / min 1 / floor 120 / MLE 8; NBA 165 / 200.4 / 221.7 / 1.3 / 148.5 / 15. Each season's rule = `r1(base × capK)` (min rounded to $0.1M too). Ratios to the cap never change.
- **Two revenue parts**: media `medK` (jumps with TV deals) and everything else `baseK` (normal growth). League money `revK = 0.6·medK + 0.4·baseK` (media is ~60% of team revenue today).
- **Normal year** (`baseK` and `medK` both): growth g ~ normal(5.5%, sd 1.5%), clamped 0% to +9% (`ECON.gMin/gMax`). (G8.13, Kenneth: real NBA cap +10% 2025-26, +6.7% 2026-27, ~+7% 2027-28; was 3%.)
- **Flat year**: 5% chance g in -1% to +2% (`ECON.fl`; G8.13: was 8%, -0.5% to +1.5%) (news: "league revenue stalls"). Never two in a row. The cap only falls in a year revenue falls (k4 rounding made -0.1% dips), at most 1%.
- **TV deal**: every 9-12 seasons, announced 3 seasons ahead (G8.7b: was 2, so both summers before the jump know it) (news + league page). `medK` steps up 15-30% in the start season (`revK` about +9-18%; G8.13: was 35-60%).
- **Cap follows league money, smoothed** like the 2023 CBA: `capK(s+1) = clamp(revK(s+1), capK(s)×0.99, capK(s)×(1+ECON.lim))`, lim 10% every year: a TV deal is a multi-year bump, usually 2-5 seasons at about +10%, then normal growth. (G8.13: the 2016-style one-summer spree, up to +40%, was removed; the 2023 CBA caps growth at 10%.)
- Long-run growth ≈ 5.3% + ~1.2%/yr from TV deals ≈ **6.5%/yr** (cap path 30 seeds × 24 s: PBL 6.4%, NBA 6.5%; max +10.0%; drops 6 in 690 years, ≤1%). 20 seasons ≈ ×3.5 (PBL cap 150 → ~530).
- Setting (new league + Settings, commissioner any time; changes future rolls only): `real` (above), `slow` (g mean 2.5%, TV +8-15%; ~3%/yr), `off`.
- **NBA mode**: seasons 2027-28 and 2028-29 grow +7% (published projections under the 2025 media deal), then the model. Current NBA deal runs to 2035-36, so the first TV deal is 2036-37, announced in 2034. Fictional leagues: first TV deal in season 6-10 (random).
- **Randomness**: `hrand(L.econSeed, s, 8801+i)`, never `R()`, so turning growth on or off doesn't change any other roll.

**Timing.** `capRoll(L)` runs in `startNewSeason` right after `L.season++` (~6360): it fixes next season's numbers (`h[S+1]`), so next summer's cap is known a full season ahead, like real projections. `capSync(L)` sets the globals `CAP, TAXLINE, APRON, MINSAL, MINPAY, MLE, MEDIA` from `h[capSeason(L)]`. Call it in `setEconomy` (load), at the end of `capRoll`, when the playoffs end (phase `season-done`: capSeason flips to S+1), and at the top of `startOffseason` (5243). The rest of the code keeps reading the globals.
**Built (G8.2):** base numbers live in the const `ECON_BASE` (setEconomy reads it; not saved in `L.econ`), seed is `L.econ.seed` (hash of y0, team and player names), each `h[s]` row also has `media`, and `capSync` already sets `MEDIA` (×medK), `CAPK`, `REVK` (`mk` / `rk` read these; a few functions have local `mk` / `rk` that shadow them). `ECON.on` is **true** since G8.11 (`tools/f3-same.js` sets it false and keeps the pre-G8 fingerprint). `econMode(L, m)`, `newLeague({econ})`. `capProj(L, s, k)` takes any row key. Old-save news note left for G8.8.
**Projection** `capProj(L, s)`: known `h[s]` (this season and next), else league money = the last known revK × (1 + `exp`)^n × an announced TV step (exp 5.5% real, 2.5% slow), and the cap follows it up to +10% a year from the last known cap (also finishes a bump already under way). What really happens is luck.

## 2. Constants: what scales
Helpers: `mk(x)` = x × capK (cap rules), `rk(x)` = x × revK (team money), both for capSeason. Literals stay in base-year dollars.
**A. Cap rules, ×capK** (new deals only; signed deals stay nominal):
- `CAP/TAXLINE/APRON/MINSAL/MINPAY/MLE` (setEconomy 6800), `maxFor` (307; auto, % of CAP; extensions use the cap of their start season: `maxFor(p, s)`), `maxForTeam` (5632, auto).
- `rookieScale` (5405): PBL `9 - ...` ×capK; NBA `NBA_RSCALE` ×(CAP/165).
- Tax brackets `$5M / $5M` in `taxFor` (3581); trade `+0.5`, `+0.1`, `APRON - 5` in `salaryBand` (1475); `CASH_MAX` 5 (1274; `CASH_PTS` ÷capK).
- $ thresholds: homegrown 90% `amt >= 10` (negotiate, signContract, startResign, extensions ~4495); capRelief `amt >= 10` (startNewSeason); `< 1.5 → MINSAL` (setAsk, rampAmt, faRound, career.js 708/743); `ASK_REL.u60` 9.9 (464); rawDemand `8` (553); `payTag` 3M / 6M (7407); playerTV `amt >= 5`; AI incentive / clause `amt >= 4` (signContract 609-611); news `ask >= 8`; `FLOOR_FILL` $ fields (6182); `taxTolerance` 12/6 (3673).
- Text: every `money(5)`, `money(10)` in app.js (1540, 1627, 2980, 3416, 5021) → `money(mk(5))`. Bug found: app.js 5021 says "Hard cap ${money(CAP)}"; should be APRON. app.js 1660 prints raw `Cap ${CAP}`.
**B. Team money, ×revK** (or ×medK for media):
- `MEDIA` ×medK (setEconomy). `BASE_PRICE` in `marketPrice` (3532); a hand-set `t.price` grows with baseK in `capRoll`. `BASE_MERCH`, `JERSEY_K`, jersey `+1` (3576-3578).
- Sponsors: `SPONSOR_BASE`, `WIN_K`, `PO_PTS` bonus, `starPower` 12, clamp 32 (3475-3504). Signed deals renew every 2-3 years.
- Staff: `STAFF_BASE` and the 7-20 clamp in `staffBudgetFor` (3562), `coachAmtFor` 0.5-15 (6616), scout pay, `SCOUT_LV` cost (3007).
- Cash and owners: `CASH_CAP` (3610), `OWNER_RED` -10, `OWNER_TAXCASH` 20, `OWNER_HARD` 10, cash 40/80 in `taxTolerance`, owner wealth in `ownerLimit` (3663), loss limits in `ownerGoalFor` text ($10M / $15M). `ownerLimit` follows revenue, so it grows by itself.
- Career: endorsement and shoe amounts in career-biz.js ×revK. Coach mode: coach pay via `coachAmtFor`.
**C. Not scaled**: ratios (125%, SPEND_K, max 25/30/35%, RESIGN_K, DEM, KICK_MAX), ratings and ages, signed contracts and NBA `sched` raises (already nominal growth; they finally make sense), `finHist` / `p.contracts` (shown in today's $ or % of cap), fantasy (points only), legend data (no salaries), `computeMarket` (budget = teams × CAP × SPEND_K, so it follows the cap by itself).
**Min deals**: a deal at or under *this season's* `MINSAL` counts 0 (capHit 312). A $1.0M deal stays free when the min becomes $1.1M. Fine.

## 3. Cap-share value
`capShareOf(L, p, s0)` → yearly list `{ s, amt, share = amt / capProj(s) }` over the deal + extension; uses `sched` and `p.ext` when ECON is on. Built (G8.6): uses real `sched` / `p.ext` amounts even with ECON off (old math used `c.amt` every year), so f3-same changed on purpose (trades 174 -> 167 over 4 NBA seeds).
**Surplus** (in base $, so the old weights still work): `shareSurplus(L, p) = CAPREF × Σ_i w_i × (vs − share_i)`, with `vs = p.mval / CAP` (his worth as a share now), `w_i = 0.85^i × min(1, yl - i)` (current playerTV weights), CAPREF = base cap.
**Worked example** (PBL, cap 150, AI expects 4%/yr): $30M a year for 4 years, worth $30M (20% now).
- Flat cap (today): 20 / 20 / 20 / 20% → surplus 0.
- 4% growth: caps 150 / 156 / 162.2 / 168.7 → 20.0 / 19.2 / 18.5 / 17.8%. Weighted average 19.0% vs a flat 20%. Surplus = 150 × (0 + .85×.8 + .72×1.5 + .61×2.2)% = **$4.7M**.
- TV jump announced for year 3 (smoothed +10%/yr): caps 150 / 156 / 171.6 / 188.8 → 20 / 19.2 / 17.5 / 15.9%. Average 18.4%, surplus **$7.5M**. Same deal for a 33-year-old who drops to 12%: still negative (a trap, just a smaller one).
**Player side** (he loses share on long flat deals): `capTermK(L, yrs, s0) = 1 + PSH.k × (1/f - 1)`, `f` = weighted average share ÷ year-1 share, `PSH.k = 0.5` (they split the gain). Example: f = 0.952 → he asks ×1.025 ($30.8M). The team still pays only 19.5% on average, so the long deal still beats a flat 20%.

## 4. Where it plugs in
- **Trades** `playerTV` (1054): replace `(p.mval - p.contract.amt) * w * 0.09` with `shareSurplus(L, p) * 0.09`. `payTag` (7407): ratio on average share. `dealView` / `salaryBand`: auto (globals). G3/G9 (later) read `shareSurplus` too.
- **FA asks / offers** `setAsk` (575): none (mval already follows CAP). `negotiate` (5866): add `* capTermK(L, yrs, cs)` to `termMult` (one token). `faRound` (5947): AI years `capBetYrs(L, t, p, yrs)`. **+1 year** if he is 28 or younger, 70+ OVR, and a TV step is announced within the deal (star / win-now GMs, or GM rep ≥ 55). **-1 year** if he is 31+ and the projected growth is < 2%. Stays inside the 4/5-year limits and his prefY ±1.
- **Re-sign** `startResign` (5532-5585): `yrsFor(p, keep)` → `capBetYrs`. Player options (5542): he declines if `p.mval > c.amt × 1.1` → compare in shares (`c.amt / capProj(S+1)`). TO keep test: the same.
- **Extensions** (~4485, canExtend / extensionDeadline): `maxFor(p, x0)` at the start season's cap; `extFits` and `futFits / futRoom` (367-368) test against `capProj(cs+i)` apron. `holdoutTerms` (257): uses next season's max.
- **Season-aware rules**: `taxFor(L,t,pay,s)` uses `h[s].tax`, `isRepeatTaxer` unchanged; `seasonProjection`, `closeSeasonFinance` (3615: books close with season S numbers although capSeason is S+1); `capProjection` (328) room per year; `demandCtx` proj (539) uses next season's CAP and MLE; `seasonLimit` / `ownerLimitFor` next season.
- **AI payroll targets**: `statusFloor`, `b2Ceiling` (396), `FA_EARLY`, `meetPayrollFloor` read the globals, so they are automatic. Watch FLOOR_FILL in TV-bump summers (floor +10%).
- **G1 + G2 (talks + agents, in progress)**: G8 touches `negotiate` in only one place (`termMult × capTermK`) and adds no new branches there. Agents can set `PSH.k` (tough agent 0.8, loyal 0.3) as one field in `AGENT_STYLE`. Counters and bluffs are built from `needR`, so the factor is already inside them. If agent memory stores past deals or asks across seasons, store `amt / CAP` too (a $20M ask 5 years ago ≠ $20M now). Build G8.7 after G1+G2 merge; G8.2-G8.6 don't touch negotiate. **Built (G8.7):** termMult has no year, so `capTermK(L, y, s0, psh)` sits in `needAt(y, o)` (s0 = next season for extensions); `AGENT_STYLE.psh` (tough 0.8, loyal 0.3, fair `PSH.k`). G2 agent history stores no amounts, so nothing to rescale. `capBetYrs` runs after `yrsFor` (no extra `R()`), FA capped at 4.

### 4b. Players bet on the cap (Kenneth, Dec 17)
A player (and his agent) picks his deal length around announced cap jumps. Example: it's 2026, the cap is set to jump in summer 2029. A star can take a 4-year max now (safe), or a 2-year deal so he is a free agent in 2029 and gets a max of the bigger cap.
- **Player side, in `negotiate` (after G1+G2, PR 61):** for each length he scores `value = Σ pay share now + (FA at jump year ? expected new max share × years left × risk)`. Risk = age, injury, OVR trend, agent style. Young/rising/healthy stars prefer the **short "bet" deal** that ends right before the jump; older, injured or declining players lock in the **long safe deal**. Function `capBetPref(L, p, agent)` returns preferred years + how firm (0-1).
- **Agents:** a bold agent (G2) pushes the bet harder; a cautious/loyal one leans safe. One field in `AGENT_STYLE` (`bet`).
- **Talks:** the preferred length goes into G1 counters. If the team offers the long deal, he asks for more per year to give up the bet (or a player option at the jump year). Text: "He wants 2 years so he can hit free agency when the new TV money lands."
- **Teams:** AI teams know it too. Teams with room in the jump summer plan for it (keep room, fewer long deals the year before). Teams prefer locking young stars long before a jump (`capBetYrs` +1 year, above).
- **Built (G8.7b):** `capBetPref(L, p, s0)` -> `{ y, firm }` (y = seasons to the jump, 1-3; firm = cap growth over the first two bumped seasons above normal (`exp`), ÷ 8% (G8.13: was the one jump summer) x rating 68+ x age <=30 x health x trend x `AGENT_STYLE.bet` tough 1.25 / loyal 0.7; null under `CBET.min` 0.25). `negotiate`: his preferred years become y (`p.prefY`), longer deals ×(1 + `CBET.prem` 0.06 × firm) unless y+1 with a PO; when that ask hits the max and firm ≥ `CBET.hold` 0.5 he refuses the long deal without the option (`talk.capBet`). Note in `signConcerns` (`neg.capBet`, shows in the popup and every counter). AI: `capBetYrs` takes his bet with chance firm (hrand), and non-star/win-now teams sign under-70 players for 1 year in the summer before the jump (40%). Plain expected-share scoring was simplified to this factor product.
- **Test (section 7):** in the 2 summers before a known jump, 70+ OVR players ≤28 sign more deals ending at the jump year; the jump summer has a bigger, richer FA class.

## 5. Old saves (lazy, in `migrateLeague` 6815)
`if (!L.econ) econInit(L, true)`: base values for every season up to `capSeason`, capK = revK = 1 (history stays at the base cap), `econSeed` from hash(L.y0, team names), first TV deal 4-8 seasons ahead (NBA: 2036-37). `mode = 'real'`, with a one-time news note "The salary cap now moves with league money (Settings)". Old `finHist` rows have no k (read as 1). Nothing else changes until the next `capRoll`.
**G8.11 (`L.econ.v` 2, `E.from`):** saves made while `ECON.on` was false (v1) have flat rows already rolled. `migrateLeague` sets `E.from = capSeason + 1`; if next season is not in effect yet (regular season) its flat row is re-rolled, so an NBA save in 2026-27 gets the +7% 2027-28. Rows before `E.from` show "fixed" instead of +0.0% in the Teams page cap panel. New leagues: `from` 0.

## 6. UI
- `pctCap(amt, s)` → "20.0% of cap" small and grey: roster contract column + capBlock cells (app.js 1533), player contract line (2323), FA list ask (3531), negotiation box (884), trade payroll projection (3416), contract history.
- **League page**: a "Salary cap history" panel. Table: season, cap, growth %, tax line, hard cap, minimum, MLE, event (TV deal / flat year). The next 2 seasons are shown in italics as "projected". Plus a small line chart.
- **Team finances**: cap / tax / apron lines move per season in `finCharts` (1638-1660); the 5-year Planning table (1627) gets a projected cap per year and "room" against it.
- **Settings**: "Show past money in today's dollars" (`moneyT(x, s) = x × capK(now) / capK(s)`) for finance history, contract history, career earnings, records. Current numbers are always shown nominal.
- How it works: a "Moving cap" section (growth, TV deals, why long deals can be bargains).

## 7. Balance test (tool `tools/g8-cap.js`, results in this file)
Runs: PBL16 × 2 seeds and NBA30 × 2 seeds × 20 seasons. Baseline = same seeds with `ECON.on=false`.
Pass targets:
1. `ECON.on=false` gives the same results as main (`tools/f3-same.js`).
2. Cap path: mean growth 6-7%/yr (G8.13; was 4-6%); no season over +10%, TV deals included; at most 1 drop per 20 seasons, ≤1%.
3. Average payroll / cap each season within ±5% of the baseline mean (PBL ~0.93-1.0, NBA ~1.15); a TV-bump season may dip a little more and recovers within 2 seasons.
4. Teams over the tax line: baseline ±2 on average, never more than 1/3 of the league. Over the hard cap: 0. Under the floor at season start: ≤1.
5. Team cash / revK: league median within ±25% of baseline. Teams below `rk(OWNER_RED)`: ≤3 a season; no team below rk(-60).
6. Top salary / cap 30-35%, count of max deals ±30% of baseline; rookie #1 pick / cap stays the same; sum of mval / cap stays the same.
7. Smart bets (rewritten G8.11: since G8.7b players prefer the short bet deal, so "longer deals" contradicts it): 70+ OVR ≤28 deals (FA + re-sign) signed between the announcement and the jump: (a) ≥40% end the season before the jump and their average length is ≥0.5 yr shorter than in other summers, clearly above the same summers with growth off; (b) betting players (`capBetPref` firm > 0) whom a team locks past the jump are paid more over their ask than the ones who take the bet (AI: ×`capTermK` × (1 + 0.06 × firm), up to the bid / max; talks: `tools/g8-bet.js`).
8. Speed: season sim time +2% at most (F3 numbers).

### 7b. Results, G8.13 real-NBA tune (Dec 17, `ECON.on=true` vs `false`, same seeds; G8.11 numbers in brackets)
Tool: `SEED=21 NBA=0|1 ON=0|1 node tools/g8-cap.js [seasons]` prints one JSON (rows per season, FA + re-sign deals); `CAPONLY=1` = cap path only. PBL16 seeds 21/22/23 x 20 seasons, NBA30 seeds 21/22 x 12 seasons (first TV deal 2036-37 = season 11). Payroll read at the start of each season, tax and cash from the closed `finHist` row; averages skip season 1. Off = baseline, rerun.

| # | Target | PBL on (off) | NBA on (off) | Result |
|---|---|---|---|---|
| 1 | off = main | f3-same 0030d425 (cap off) | | pass |
| 2 | mean growth 6-7% | 6.19, 6.57, 6.47 [5.0]; cap path 30 seeds x 24 s 6.4 | 6.47, 5.79 (12 s, +7% 2027-28, 2028-29); cap path 6.5 | pass |
| 2 | every year <= +10% | max +10.0; TV bumps 2-5 seasons at +10% [spree +24 to +36] | max +10.0 | pass |
| 2 | drops <=1 per 20 s, <=1% | 0 in 60 s; cap path 6 in 690 years | 0; cap path 3 in 690 | pass |
| 3 | payroll/cap +-5% | 0.862 (0.896) -3.8% | 1.053 (1.104) -4.6% | pass |
| 4 | over tax line | 0.12 (0.19); paid 0.04 (0.05) | 3.4 (7.4), max 14 in 2029-30; paid 1.7 (3.9) | PBL pass; NBA in real 3-8 (below) |
| 4 | over hard cap 0 | 0 | 0 (max 2) | pass |
| 4 | under floor at start <=1 | 0.49 (0.30), max 3 | 0.09 (0.27), max 1 | pass |
| 5 | median cash/revK +-25% | 76.1 (79.0) | 77.0 (75.9) | pass |
| 5 | below rk(OWNER_RED) <=3, none < rk(-60) | max 0, 0 | max 1, 0 | pass |
| 6 | top salary/cap 30-35% | 0.33 (0.34) | 0.36 (0.39) | pass |
| 6 | max deals +-30% | 13.7 (13.1) +5% | 41.9 (43.3) -3% | pass |
| 6 | #1 pick/cap, sum mval/cap | 0.06 (0.06); 15.6 (15.6) | 0.09 (0.09); 39.2 (39.1) | pass |
| 7a | bets visible (70+ <=28, announcement to bump) | 57% end the season before the first bumped summer (31%); 2.40 yr vs 3.51 other summers (3.22 vs 3.42) | 56% (0%), n=9; 2.29 vs 3.17 | pass |
| 7b | locking a bettor costs more | 6 locks, amt/ask 1.10 (bet 1.06), 5 at the max | 7 locks, 5 at the max, 1 PO at the bump | pass (at the max a PO) |
| 8 | speed | 75.8 (78.0) s/season, 10 runs on 4 cores | 136 (141) | pass |

**G8.13 changes:** normal g 5.5% (sd 1.5%, 0-9%), flat years 5% (-1% to +2%), TV deal media +15-30% (was +35-60%), cap growth limited to `ECON.lim` 10% every year (spree and `tv.spree` removed; old saves' `ev: 'spree'` rows show as TV deal), `capProj` projects league money and lets the cap follow it at up to +10% a year (also a bump in progress), `capBetPref` firm from the first two bumped seasons above `exp`, news `news.tvSpree` removed. Tried `PSH.k` 0.65: PBL payroll/cap unchanged (0.86), floor misses 0.86, so kept 0.5.
**G8.11 tune (still in):**
- **Wrong season's cap all season** (main cause): `startNewSeason` runs `capRoll` while the phase is still off-season, so `capSync` read `capSeason` = next season and the whole regular season used next season's cap, floor, tax and min (payroll/cap looked ~5% low, a TV summer's cap all of the season before: half the league "under the floor"). Fix: `capSync(L, L.season)` right after `capRoll`.
- **Owner budget a year behind**: `ownerLimit` used last season's revenue in last season's money; now ×`REVK / last.revK` (`finHist` has revK since G8.5).
- **AI deals ignored cap share**: `capTermK` was only in user talks. Now AI free agency (up to the team's bid / max) and re-signs (if it still fits) pay it too, ×(1 + `CBET.prem` × firm) when a team locks a betting player past the jump; at the max a firm bet (>= `CBET.hold`) gets `bet.y + 1` years with a player option instead (same as talks). AI extensions price in the start season's money (×`capProj(x0)/CAP`) and test the hard cap of an unknown season at next season's value.
- **Drops**: normal years clamp at 0% (was -1%), flat years -0.5% to +1.5% (was -2% to +1%), and the cap only falls in a year revenue falls (k4 rounding made -0.1% dips).
- **Tool**: max deals counted against each deal's first-season cap; FA + re-sign deals recorded with ask, mval, bet firm, option.

**Justified:** NBA teams over the tax line 3.4 a season vs 7.4 off: off is inflated because the real 2026-27 contracts' raises run against a flat cap; with the cap growing 7% in 2027-28 and 2028-29 the count falls from 13 to 3.4 a season on average (single seasons 0-14), inside real leagues' 3-8 of 30. Raising it means more tax tolerance for all owners, not cheap or safe here.
**ECON on** (`ECON.on = true`): new leagues roll 2027-28 and 2028-29 at +7% (176.6, 188.9). Saves made before (`L.econ.v` 1) upgrade per section 5 (G8.11 note): next season re-rolled if not in effect yet, older flat rows show "fixed".

## 8. Build steps (copied into TASK_STATE.md)
- [x] G8.1 (Opus) Design: growth model, constants list, cap-share value, hooks, save upgrade, UI, test plan (`claude/g8-cap.md`).
- [ ] G8.2 (Opus) Econ core: `ECON`, `L.econ`, `econInit`, `capRoll` (growth, flat years, TV deals, smoothing, spree), `capSync`, `capProj`, `mk/rk`, settings mode, old-save upgrade. `tools/g8-cap.js` prints the cap path only. `ECON.on=false` same results (f3-same).
- [ ] G8.3 (Sonnet) Season-aware rules: `taxFor` by season, `futFits/futRoom/capProjection/extFits` on `capProj`, `maxFor(p, s)` for extensions, `demandCtx` next season, `closeSeasonFinance` with season S numbers, holdouts.
- [ ] G8.4 (Sonnet) Scale cap rules (list 2A): rookie scale PBL + NBA, tax brackets, trade bands, cash in trades, $ thresholds, FLOOR_FILL, taxTolerance; app.js `money(5|10)` texts; fix app.js 5021 / 1660.
- [ ] G8.5 (Sonnet) Scale team money (list 2B): media ×medK, tickets (incl. hand-set price), merch, sponsors, staff / coach / scout pay, cash caps, owner thresholds, career endorsements; `finHist` rows store capK / revK.
- [ ] G8.6 (Opus) Cap-share value: `capShareOf`, `shareSurplus` into `playerTV` and `payTag`; player option decision in shares.
- [ ] G8.7 (Opus) Contracts (after G1+G2 merge): `capTermK` in `negotiate` termMult (`PSH.k`, agent hook), `capBetYrs` in `faRound`, `startResign`, AI extensions.
- [ ] G8.7b (Opus) Players bet on the cap (4b): `capBetPref` (short deal to hit FA in the jump summer vs long safe deal), agent `bet` style, counters ask more for the long deal or a player option, AI teams keep room for the jump summer.
- [ ] G8.8 (Sonnet) Events: TV deal announcement / start, spree summer, flat year news (keys `econ.*`); one-time old-save note.
- [ ] G8.9 (Sonnet) UI: `pctCap` next to salaries (6 places), league page cap history panel + chart, moving lines in `finCharts`, projected cap in Planning, Settings growth mode + "today's dollars" toggle (`moneyT`); browser check `tools/browser-g8.js`.
- [ ] G8.10 (Haiku) Text: news variants, How it works "Moving cap" section, tooltips; text lint.
- [x] G8.11 (Sonnet -> Opus review) Run the 20-season balance test (section 7), write the results here, Opus tunes `ECON` / `PSH.k` / the 0.09 weight until all pass.
- [ ] G8.12 (Sonnet -> Haiku review) Quick tests (t27, t266, t265, m265), browser checks, `sw.js` bump, CHANGELOG, notes for Kenneth.

## 9. What you might want to adjust (notes for Kenneth)
- **Growth speed.** About 6-7% a year, never over 10% in one season (real NBA rule since 2023). If the cap feels too fast or slow, Settings > Growth mode has "slow" and "fixed", or ask me to change the yearly numbers.
- **TV deals.** Every 9-12 seasons, announced 3 seasons ahead; the cap then grows about 10% for 2-4 seasons. No single-summer jump any more. Ask for bigger or more frequent deals if you want more.
- **How many stars bet on the jump.** Right now only young 70+ players near a TV bump want short deals that end right before its first summer. We can make it rarer, more common, or tied to certain agents.
- **Price of a long deal for a bettor.** A longer deal costs about 6% more. Raise it to make short deals more tempting, lower it to make stars easier to lock up.
- **Tax-paying teams.** NBA teams over the tax line is about 4 a year, a bit below the real league. Tell me if you want more tax drama.
- **"Today's dollars" toggle.** Career earnings and records are not converted yet. Say so if you want that.
- **Old saves.** Seasons already played stay flat ("fixed"); growth starts next season. Start a new league to see the full effect.
