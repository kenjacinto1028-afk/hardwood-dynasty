# G8 Salary cap that moves (design, Dec 17)

Goal (Kenneth): the cap and tax line grow with league money, sometimes jump (new TV deal, spending spree). Salaries and every cap rule grow with it. Contracts are judged by **cap share over the deal's life**, so long deals become smart bets or traps.
Line refs are `src/league.js` as of Dec 17 (approximate; search the function name).

## 1. Model: one money index per season
New `L.econ = { v: 1, mode: 'real', base: {...}, h: { [s]: { cap, tax, apron, min, floor, mle, capK, revK, medK, baseK, g, ev } }, tv: { s, ann, size, spree } }`.
- `ECON` consts near `setEconomy` (~6800). `ECON.on=false` = every k is 1, same results as main for a seed (merge and regression guard).
- **Base values** = today's numbers: PBL cap 150 / tax 160 / apron 170 / min 1 / floor 120 / MLE 8; NBA 165 / 200.4 / 221.7 / 1.3 / 148.5 / 15. Each season's rule = `r1(base × capK)` (min rounded to $0.1M too). Ratios to the cap never change.
- **Two revenue parts**: media `medK` (jumps with TV deals) and everything else `baseK` (normal growth). League money `revK = 0.6·medK + 0.4·baseK` (media is ~60% of team revenue today).
- **Normal year** (`baseK` and `medK` both): growth g ~ normal(3.0%, sd 1.5%), clamped -1% to +7%.
- **Flat year**: 8% chance g in -2% to +1% (news: "league revenue stalls"). Never two in a row.
- **TV deal**: every 9-12 seasons, announced 3 seasons ahead (G8.7b: was 2, so both summers before the jump know it) (news + league page). `medK` steps up 35-60% in the start season (`revK` about +20-35%).
- **Cap follows league money, smoothed** like the 2023 CBA: `capK(s+1) = clamp(revK(s+1), capK(s)×0.99, capK(s)×1.10)`; the rest of a jump arrives over the next seasons. **Spree deal** (30% of TV deals, 2016-style): that season's limit is ×1.40, so the cap jumps in one summer.
- Long-run growth ≈ 3.0% + ~2%/yr from TV deals ≈ **5%/yr** (NBA 2000-2025: 6.1%). 20 seasons ≈ ×2.5 (PBL cap 150 → ~400).
- Setting (new league + Settings, commissioner any time; changes future rolls only): `real` (above), `slow` (g mean 1.5%, TV +15-25%, no sprees), `off`.
- **NBA mode**: seasons 2027-28 and 2028-29 grow +7% (published projections under the 2025 media deal), then the model. Current NBA deal runs to 2035-36, so the first TV deal is 2036-37, announced in 2034. Fictional leagues: first TV deal in season 6-10 (random).
- **Randomness**: `hrand(L.econSeed, s, 8801+i)`, never `R()`, so turning growth on or off doesn't change any other roll.

**Timing.** `capRoll(L)` runs in `startNewSeason` right after `L.season++` (~6360): it fixes next season's numbers (`h[S+1]`), so next summer's cap is known a full season ahead, like real projections. `capSync(L)` sets the globals `CAP, TAXLINE, APRON, MINSAL, MINPAY, MLE, MEDIA` from `h[capSeason(L)]`. Call it in `setEconomy` (load), at the end of `capRoll`, when the playoffs end (phase `season-done`: capSeason flips to S+1), and at the top of `startOffseason` (5243). The rest of the code keeps reading the globals.
**Built (G8.2):** base numbers live in the const `ECON_BASE` (setEconomy reads it; not saved in `L.econ`), seed is `L.econ.seed` (hash of y0, team and player names), each `h[s]` row also has `media`, and `capSync` already sets `MEDIA` (×medK), `CAPK`, `REVK` (`mk` / `rk` read these; a few functions have local `mk` / `rk` that shadow them). `ECON.on` is **false** until every rule scales (G8.11 turns it on; tests set `ECON.on=true`). `econMode(L, m)`, `newLeague({econ})`. `capProj(L, s, k)` takes any row key. Old-save news note left for G8.8.
**Projection** `capProj(L, s)`: known `h[s]` (this season and next), else the last known value × 1.04^n × an announced TV step (the AI expects 4%; what really happens is luck).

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
- **AI payroll targets**: `statusFloor`, `b2Ceiling` (396), `FA_EARLY`, `meetPayrollFloor` read the globals, so they are automatic. Watch FLOOR_FILL after a spree (many teams under a jumped floor).
- **G1 + G2 (talks + agents, in progress)**: G8 touches `negotiate` in only one place (`termMult × capTermK`) and adds no new branches there. Agents can set `PSH.k` (tough agent 0.8, loyal 0.3) as one field in `AGENT_STYLE`. Counters and bluffs are built from `needR`, so the factor is already inside them. If agent memory stores past deals or asks across seasons, store `amt / CAP` too (a $20M ask 5 years ago ≠ $20M now). Build G8.7 after G1+G2 merge; G8.2-G8.6 don't touch negotiate. **Built (G8.7):** termMult has no year, so `capTermK(L, y, s0, psh)` sits in `needAt(y, o)` (s0 = next season for extensions); `AGENT_STYLE.psh` (tough 0.8, loyal 0.3, fair `PSH.k`). G2 agent history stores no amounts, so nothing to rescale. `capBetYrs` runs after `yrsFor` (no extra `R()`), FA capped at 4.

### 4b. Players bet on the cap (Kenneth, Dec 17)
A player (and his agent) picks his deal length around announced cap jumps. Example: it's 2026, the cap is set to jump in summer 2029. A star can take a 4-year max now (safe), or a 2-year deal so he is a free agent in 2029 and gets a max of the bigger cap.
- **Player side, in `negotiate` (after G1+G2, PR 61):** for each length he scores `value = Σ pay share now + (FA at jump year ? expected new max share × years left × risk)`. Risk = age, injury, OVR trend, agent style. Young/rising/healthy stars prefer the **short "bet" deal** that ends right before the jump; older, injured or declining players lock in the **long safe deal**. Function `capBetPref(L, p, agent)` returns preferred years + how firm (0-1).
- **Agents:** a bold agent (G2) pushes the bet harder; a cautious/loyal one leans safe. One field in `AGENT_STYLE` (`bet`).
- **Talks:** the preferred length goes into G1 counters. If the team offers the long deal, he asks for more per year to give up the bet (or a player option at the jump year). Text: "He wants 2 years so he can hit free agency when the new TV money lands."
- **Teams:** AI teams know it too. Teams with room in the jump summer plan for it (keep room, fewer long deals the year before). Teams prefer locking young stars long before a jump (`capBetYrs` +1 year, above).
- **Built (G8.7b):** `capBetPref(L, p, s0)` -> `{ y, firm }` (y = seasons to the jump, 1-3; firm = jump above 4% x rating 68+ x age <=30 x health x trend x `AGENT_STYLE.bet` tough 1.25 / loyal 0.7; null under `CBET.min` 0.25). `negotiate`: his preferred years become y (`p.prefY`), longer deals ×(1 + `CBET.prem` 0.06 × firm) unless y+1 with a PO; when that ask hits the max and firm ≥ `CBET.hold` 0.5 he refuses the long deal without the option (`talk.capBet`). Note in `signConcerns` (`neg.capBet`, shows in the popup and every counter). AI: `capBetYrs` takes his bet with chance firm (hrand), and non-star/win-now teams sign under-70 players for 1 year in the summer before the jump (40%). Plain expected-share scoring was simplified to this factor product.
- **Test (section 7):** in the 2 summers before a known jump, 70+ OVR players ≤28 sign more deals ending at the jump year; the jump summer has a bigger, richer FA class.

## 5. Old saves (lazy, in `migrateLeague` 6815)
`if (!L.econ) econInit(L, true)`: base values for every season up to `capSeason`, capK = revK = 1 (history stays at the base cap), `econSeed` from hash(L.y0, team names), first TV deal 4-8 seasons ahead (NBA: 2036-37). `mode = 'real'`, with a one-time news note "The salary cap now moves with league money (Settings)". Old `finHist` rows have no k (read as 1). Nothing else changes until the next `capRoll`.

## 6. UI
- `pctCap(amt, s)` → "20.0% of cap" small and grey: roster contract column + capBlock cells (app.js 1533), player contract line (2323), FA list ask (3531), negotiation box (884), trade payroll projection (3416), contract history.
- **League page**: a "Salary cap history" panel. Table: season, cap, growth %, tax line, hard cap, minimum, MLE, event (TV deal / spree / flat year). The next 2 seasons are shown in italics as "projected". Plus a small line chart.
- **Team finances**: cap / tax / apron lines move per season in `finCharts` (1638-1660); the 5-year Planning table (1627) gets a projected cap per year and "room" against it.
- **Settings**: "Show past money in today's dollars" (`moneyT(x, s) = x × capK(now) / capK(s)`) for finance history, contract history, career earnings, records. Current numbers are always shown nominal.
- How it works: a "Moving cap" section (growth, TV deals, why long deals can be bargains).

## 7. Balance test (tool `tools/g8-cap.js`, results in this file)
Runs: PBL16 × 2 seeds and NBA30 × 2 seeds × 20 seasons, plus 1 forced-spree run. Baseline = same seeds with `ECON.on=false`.
Pass targets:
1. `ECON.on=false` gives the same results as main (`tools/f3-same.js`).
2. Cap path: mean growth 4-6%/yr; no season over +10% except a spree (≤ +40%); at most 1 drop, ≤1%.
3. Average payroll / cap each season within ±5% of the baseline mean (PBL ~0.93-1.0, NBA ~1.15); a spree season may dip to -15% and recovers within 2 seasons.
4. Teams over the tax line: baseline ±2 on average, never more than 1/3 of the league. Over the hard cap: 0. Under the floor at season start: ≤1.
5. Team cash / revK: league median within ±25% of baseline. Teams below `rk(OWNER_RED)`: ≤3 a season; no team below rk(-60).
6. Top salary / cap 30-35%, count of max deals ±30% of baseline; rookie #1 pick / cap stays the same; sum of mval / cap stays the same.
7. Smart bets: average FA deal length for 70+ players ≤28 rises 0.2-0.6 yr in the 2 summers after a TV announcement. Deals signed before a jump end with a lower average share than deals signed after (shows in the report).
8. Speed: season sim time +2% at most (F3 numbers).

### 7b. Results, G8.11 run (Dec 17, `ECON.on=true` vs `ECON.on=false`, same seeds; Sonnet, not tuned)
Tool: `SEED=21 NBA=0|1 ON=0|1 node tools/g8-cap.js [seasons]` prints one JSON (rows per season + FA deals); `CAPONLY=1` = cap path only. PBL16 seeds 21/22/23 x 20 seasons; NBA30 seeds 21/22 x **12** seasons only (about 70 s/season, 20 is too slow; the first TV deal is season 11, so NBA sees 1 jump). Payroll is read at the start of each season (after `startNewSeason`), taxes and cash from the closed `finHist` row. Averages skip season 1.

| # | Target | PBL on / off | NBA on / off | Result |
|---|---|---|---|---|
| 1 | on=false same as main | not rerun (f3-same 0030d425 at G8.7b) | | n/a |
| 2 | mean cap growth 4-6% | 4.92 / 4.91 / 4.84 | 4.99 / 5.69 | pass |
| 2 | no season over +10% except spree (<=40%) | TV steps +10.0 (limit), sprees +22.8, +30.7 | spree +35.5 | pass |
| 2 | at most 1 drop, <=1% | 1 drop each (-0.8, -1.0, -0.3) | seed 22: 3 drops (-0.8, -0.3, -0.1) | **FAIL (NBA)** |
| 3 | payroll/cap within +-5% of baseline | 0.82 vs 0.90 (-9%) | 1.00 vs 1.10 (-9%) | **FAIL** |
| 3 | spree dip <= -15%, back within 2 seasons | 0.94 -> 0.71 and 0.87 -> 0.65 (-24%), 0.79-0.81 next year, 0.82-0.84 in 2 | 1.01 -> 0.74 (-27%) | **FAIL (dip)** |
| 4 | teams over tax line vs baseline +-2, max 1/3 | paid tax 0.37 vs 0.05, max 4/16 | 2.2 vs 3.9, max 8/30 | pass (but low: real leagues 3-8 of 30; NBA over line at preseason 2.1 vs 7.4) |
| 4 | over hard cap: 0 | 0 | avg 0.09, max 1 (baseline 0.09, max 2) | **FAIL (NBA, same as baseline)** |
| 4 | under floor at season start <= 1 | avg 8.3 of 16, max 16 (baseline 0.3) | avg 7.5 of 30, max 29 (baseline 0.3) | **FAIL** |
| 5 | median cash / revK within 25% | 77.3 vs 79.0 | 77.6 vs 75.9 | pass |
| 5 | below rk(OWNER_RED) <= 3; none below rk(-60) | max 1 per season; 0 | max 1; 0 | pass |
| 6 | top salary / cap 30-35% | avg 0.31 (0.23-0.38; 0.34 baseline) | 0.34 (0.26-0.37; 0.39 baseline) | pass (dips to 0.23-0.26 in spree years) |
| 6 | count of max deals +-30% of baseline | 2.4 vs 13.1 | 7.4 vs 43.3 | **FAIL as measured**: counts amt >= 0.97 x maxFor at today's cap, and signed deals stay nominal, so old deals look small; only a rough signal |
| 6 | #1 pick / cap, sum mval / cap same | 0.06 / 0.06; 14.9 vs 15.6 (-5%) | 0.09 / 0.09; 37.4 vs 39.1 (-4%) | pass |
| 7 | 70+ OVR <=28 FA deal length +0.2-0.6 yr in the 3 summers after announcement | 3.00 yr (n=4) vs 3.46 other (n=26); baseline 3.00 (n=5) vs 3.11 | 1.67 (n=9) vs 1.69 (n=16); 8 of 9 end at the jump year vs 0 of 16 | **FAIL on length** (n tiny: PBL has ~0.5 such FAs a summer); NBA bets work through end-year |
| 7 | all FA 60+ length, announced summers vs other | 1.79 vs 1.99 (-0.2) | 1.70 vs 1.55 (+0.15) | fail / weak |
| 7 | deals before a jump end with a lower avg share than after | pre-jump 17.4% (n=63 / 50); post-jump deals not captured (no deals after the late jumps) | | not measurable |
| 8 | speed +2% at most | 36.9 vs 37.6 s/season | 66.7 vs 69.2 | pass |

More numbers (on / off): payroll/cap spread (sd across teams) PBL 0.064 / 0.073, NBA 0.106 / 0.129; payroll/cap range PBL 0.61-1.11 / 0.75-1.12, NBA 0.65-1.35 / 0.89-1.35. Team cash min (per season, / revK) PBL 35.3 / 6.8, NBA 31.5 / -24.4; lowest cash ever -22 / -59 and -22 / -50. Max-contract share of cap: see row 6. AI trades per season PBL 28.3 / 27.2 (range 23-34), NBA 29.4 / 28.5. FA deals per summer PBL 72 / 64, NBA 107 / 98; average length 1.51 / 1.53 and 1.51 / 1.49. Preseason teams over tax line PBL 0.07 / 0.19, NBA 2.1 / 7.4.
**Main issue**: nominal deals lag the moving cap, so payrolls sit about 9% under the baseline ratio and half the teams start under the floor (floor = 0.8 cap and ratio 0.82), a spree makes it worse (0.65-0.74). Teams do not spend up to the new cap (FA budget / asks follow the cap, but re-sign and 1-year deals reset slowly).
**NBA 2027-28 / 2028-29 growth**: with `ECON.on=true` when the league is created both rows are +7.0% (176.6, 188.9, the code in `capRoll` is right). The screenshot's +0.0% is because `ECON.on` is still false in the browser (G8.11 turns it on) and `capRoll` fixes `h[S]` and `h[S+1]` at creation, so flipping it later never fixes rows already rolled; any league made before the switch (or an old save) keeps flat rows for those two years.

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
- [ ] G8.11 (Sonnet -> Opus review) Run the 20-season balance test (section 7), write the results here, Opus tunes `ECON` / `PSH.k` / the 0.09 weight until all pass.
- [ ] G8.12 (Sonnet -> Haiku review) Quick tests (t27, t266, t265, m265), browser checks, `sw.js` bump, CHANGELOG, notes for Kenneth.
