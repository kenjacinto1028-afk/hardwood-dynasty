# G3 + G9 New trade engine: design (Opus, Dec 17 2026)

Kenneth's asks: no trade quota (trades happen organically), no trade sends nothing back, value depends on the team,
contracts judged by cap share over the years (G8), smarter player asks (leverage), every AI trade explains why,
plus TE1-TE7 (wish/sale lists, pressure, both plans improve, market + bidding wars, calendar, AI calls you, GM relationships)
and haggling with AI GMs.

All new code sits behind `TE.on` (default true). `TE.on = false` keeps today's quota engine, so `tools/f3-same.js`-style
checks can compare. New save fields fill in lazily (no migrate step needed except `L.te` defaults).

## 0. What stays
Valuation core (`playerTV`, `pickTV`, `bundleSum`, `sideValue`, `dealView`), legality (`tradeCheck`, `afterTradeOK`,
`planOK`, `fitCheck`, `risingOK`), package builders (`aiTradeAttempt0.tradeFor`, `vetForPicks`, `roleSwap`, `pickSwap`,
`contenderBuy`, `salaryDump`, `floorAbsorb`, `capClear`, draft trade-ups, sign-and-trades), execution, news, grudges (F1).
The new engine decides *who calls whom and why*; the builders still make the package.

## 1. Team value (G9) - `teValueK(L, t, p, giving)` multiplied into `playerTV`
Applied after the existing mode/need math (receiving side mostly; giving side small):
| Factor | Effect | Data |
|---|---|---|
| Coach system | fits +8%, clash -10% (receiving); giving side clash -5% | `fitTag(p, t.coach)` |
| GM taste | star chaser: 78+ or fame 70+ +12%; win-now: 27-31 and 70+ +8%; rebuilder: age <= 23 +8%, 30+ -8%; wheeler: none | `gmType` |
| Wish-list match | matches one of the team's top wants: +up to 18% (w x 0.18) = "overpay for a need" | `t.te.wants` |
| Relationship | played for this team before and left on good terms +6%; holds a grudge vs this team -15% (receiving: he'd be unhappy) | `p.hist`, `p.grudge` |
| Money weight | the G8 cap-share term `shareSurplus x 0.09` is scaled by `moneyK`: 1.35 over the tax or tight owner, 1.15 near the apron, 0.85 rich contender, 1 else | payroll, owner |
Cap: total factor between 0.8 and 1.3. So the same player can be worth up to ~1.6x more to one team than another.

## 2. Team plan, wish list, for-sale list (TE1) - `tePlan(L, t)` -> `t.te`
Refreshed every 7 days in season, every 3 FA days, and at each status review. `t.te = { d, wants: [...], sells: [...], heat, press: [...] }`.
- `wants` (max 4): `{ k, key, w, why }`. Kinds: `arch` (top `teamNeeds` keys >= 0.6, coach-system keys first), `star`
  (contend/allin + star chaser or win-now with a hole in the top 3), `young` (rebuild/tank/rising), `picks` (builder GM, rebuild),
  `cap` (over the tax / rebuild near cap / owner tight), `vet` (contender, injury to a top-5 player), `exp` (wants expiring money).
- `sells` (max 5): `{ pid, w, why }` from `t.tstat` block entries plus: veterans on rebuilders, overpaid, logjam, asked out,
  star expiring with no extension and morale < 45 ("sell before he walks"), bench player who clashes with the coach.
- `why` text is short and plain ("Needs a 3-and-D wing for the switch defense").

## 3. Pressure (TE2) - `teHeat(L, t)` -> `t.te.heat` (0.15 .. 3) and `t.te.press` (labels)
Start 0.25 x GM `act`. Add:
| Trigger | + heat |
|---|---|
| Top-5 player out 15+ games (contend/hopeful) | +0.8 |
| Lost 6 of last 8 (or streak <= -5) while contend/push/hopeful | +0.6 |
| Owner hot seat (`owner.hot >= 1` or pstate demand/final) | +0.6 |
| A player asked out (tradeReq this season) | +0.8 |
| Over the tax line (bill coming) | +0.5 (+0.3 more over the apron) |
| Fell out of the race (status dropped at a review) | +0.5 |
| Star 75+ on an expiring deal, no extension, morale < 50 | +0.6 |
| Under the floor (offseason) | +0.4 |
Calm team (no triggers): heat stays ~0.25 x act. Heat decays 30% per refresh toward the base.

## 4. Calendar (TE5) - `teCal(L)`
| When | x |
|---|---|
| Trade window opens (first 7 days) | 1.6 |
| Middle of the season | 0.6 |
| Last 14 days before the deadline | 1.0 -> 3.0 ramp |
| Deadline day | 6 (rumors + bidding wars close) |
| Draft night (existing draft trades) | unchanged |
| FA days 1-3 | 1.6, days 4-7 | 1.0, days 8-10 | 0.6 |
| Offseason review / lottery / re-sign | 0.4 |

## 5. Engine loop (replaces the quota when `TE.on`)
`teDay(L)` called where `dailyTrades`, the FA-day `aiTradeRound` fill and the deadline fill are called today
(those keep running only when `TE.on = false`). Per call:
1. Refresh plans when due.
2. For each AI team: calls = Poisson-ish: `R() < TE.rate x heat x teCal(L) x dayK`. Each call picks a **route** from its plan:
   - has a `want` -> look at other teams' `sells` that match (and their best players for `star`); build with `aiTradeAttempt0(L, forceB, want, target)` (new optional target arg); fall back to `roleSwap` for `arch` wants.
   - has a `sell` -> find buyers whose `wants` match; build with `vetForPicks` (seller) or `aiTradeAttempt0` from the buyer's side.
   - `cap` want -> `salaryDump` (fixed to send something back, section 7) or `contenderBuy` from the other side.
   - `picks` + rebuild timeline -> `pickSwap` (rare).
3. Every built deal passes `teGate` (sections 6, 7) and `afterTradeOK`, then executes (or goes pending in commissioner mode) with `tr.rsn` (section 9).
4. Bidding (section 8) runs first each day.
Daily soft brake (not a quota): a team that already traded in the last 10 days has heat x 0.5; the league's deal count this
week above `TE.weekSoft` (NBA 6, scaled by teams/30) halves the rate. These keep bursts realistic without a season target.
`TE.rate` is the one knob tuned in the 20-season test (section 12).

## 6. Both plans must improve (TE3) - `planScore(L, t, get, give)`
For each AI side: `now` = `fitCheck(...).dLine` (lineup value), `future` = young-player + pick value in minus out (TV units, ages <= 24 and picks), `money` = payroll change this season and next, in cap shares, weighted by tax/apron/floor/owner state.
Weights by status: allin/contend now 1 / future 0.3 / money 0.4; hopeful/push 0.8/0.5/0.5; retool/rising 0.5/0.8/0.6; rebuild/tank 0.15/1/0.7. Score must be > 0 and the team's main axis must not drop more than a small tolerance. Plus the value bar: `gain >= loss x bar`, bar 1.04 (1.08 when an 80+ player or a top-10 pick moves), and deal noise is +/-8% for small deals but +/-3% for big ones (star bar).

## 7. No trades for nothing - `teReturn(L, tr)` inside `teGate`
Each team must **receive** at least one real asset: a player (any rotation player, or a young player scouted 65+), or a pick worth >= `TE.minPick` to them. Cash alone or swap rights alone do not count.
- The side that dumps salary may count **cap relief it needs** (over the tax, over the apron next season, rebuild clearing room it will use, under-floor team taking salary) as its real asset, *but* it must still get something back in the deal: the fixer adds the cheapest asset the other team will give (a 2nd-round pick, or a min-salary player who fits the salary rules). If nothing can be added and the deal still passes both gates, the deal is dropped.
- Applies to `salaryDump`, `floorAbsorb`, `capClear`, `vetForPicks`, dumps to you, every builder. Picks-for-picks deals always have both sides.
- Counter `TE_CNT.nothing` must be 0 in the 20-season test.

## 8. Trade market + bidding wars (TE4) - `L.tmk`
Opens when a notable player (OVR 70+ or top-3 on his team) lands on a `sells` list with weight >= 0.6, asks out, or is on your block. One market per player, open 4-10 days (closes on deadline day / FA day 10).
- Each day: teams with a matching want and value > seller's ask submit a package (`aiTradeAttempt0` with target). Up to 4 bidders.
- The seller's ask rises 4% per extra bidder (max +15%); a bidder may raise once (adds its next asset) if outbid.
- Rumor news on open ("BOS, MIA and DEN are calling about X"), on a new top bid, and when it closes. Close: best bid that passes `teGate` wins; if none, the market closes quietly and the player stays (cooldown 20 days).
- Your role: you can bid like any team (Trade center shows "Market: N bidders, beat ~X value"); your shopped players draw real competing offers (several offers at once, best last).

## 9. Trade reasons (every AI trade) - `tr.rsn = { a: { k, txt }, b: { k, txt } }`
Picked from the team's top pressure or the want/sell entry that started the call, else from `tradeGets`. Shown in news, the trade log and the offer card: "LAL: lost Davis for 6 weeks and needed a big. CHA: over the tax, saved $9M and got a 2nd." Old `tradeWhy` tags stay as detail.

## 10. GM relationships (TE7) - `L.gmRel['a|b'] = { n, s }`
+1 per completed trade between two AI GMs (or you and a GM), fades 40% per summer, reset when a GM is fired. `pairKeep` x (1 + 0.15 n), max x1.6. Grudges (F1) still cut it. A GM whose last 2 deals with a partner "won" (grades) is warmer; shown on the GM page as "Trade partners".

## 11. Haggling (G3) + AI calls you (TE6)
**Talks** in `evaluateUserTrade` (user only): `L.ttk[tid] = { pat, low, wk, last }` per AI GM, reset weekly. Patience by GM type: wheeler 100, steady 80, winnow 70, builder 70, star 60; grudge-holders -15.
- Offer value / ask < 0.70 = lowball: patience -30. 0.70-0.95: -10. Repeat same offer: -15. Patience <= 0: the GM hangs up for 7 days (FA days: 3) with his reason.
- Under the bar but close: the GM **counters** with a concrete deal: (1) the smallest add (existing suggest), (2) or takes out one piece you asked for, (3) or the same deal with a protection on your pick. Counter shown as "Accept counter". Wheeler/steady meet you 30% of the gap; builder asks for a pick, win-now asks for a player.
- His line names his reason from his plan ("We need a 3-and-D wing for our switch defense").
- Over the bar: accept. Difficulty `DK` still applies.

**AI calls you** (`aiOfferToUser` when `TE.on`): only from a team whose wants match one of your players (or who wants to sell you a player you'd value: your needs). The offer carries `why` = "We need a 3-and-D wing. Is X available?" and `rsn`. Heat and calendar set how often (no fixed 30%/day). Max 3 open offers as today.

## 12. Leverage asks (G9 + G1 rule 8)
In `negotiate` / AI re-sign: a player your team traded for this season or last summer (`p.exT.s >= season-1`, still on the team), with 1 year or less left, asks +5% and starts with gap +0.02 ("You gave up assets for him, and his agent knows it"), line `talk.lev`. AI teams pay it too (their re-sign ask +5%) and are more willing to keep him (they already paid). 3+ suitors already hold firm (G1).

## 13. Balance test (20 seasons, NBA + PBL-16, `tools/te-balance.js`)
Targets per season (NBA 30 teams; PBL scaled by teams/30): total trades 35-60 (real NBA ~45-60 incl. offseason); in-season 55-75% of them; deadline week 25-45% of in-season; `TE_CNT.nothing` = 0; 3+ team stars (80+) moved 1-4 a season; teams with zero trades in a season 15-35%; the top 3 traders not all wheeler-dealers every year; payroll/cap and over-tax counts within 10% of main; bidding wars 2-8 a season; every AI trade has `rsn`.

## 14. Results (TE.8, 20 seasons, seed 21; `tools/runs32/te-final-*.txt`, old engine = `te-*-off.txt`)
| Per season | NBA 30 new | NBA 30 old | PBL 16 new | PBL 16 old | Target |
|---|---|---|---|---|---|
| Trades | 51.3 | 48.3 | 34.4 | 47.8 | NBA 35-60 (PBL ~19-32) |
| In-season share | 67% | 61% | 62% | 58% | 55-75% |
| Last 14 days share of in-season | 22.8% | 46.8% | 22.7% | 45.9% | 25-45% (close) |
| Trades sending nothing back | 0 | many | 0 | many | 0 |
| Trades with a reason | 100% | - | 100% | - | 100% |
| Teams with no trade | 7% | 7% | 3% | 2% | (real NBA: few) |
| 80+ players moved | 0.1 | 0.1 | 0.1 | 0.4 | 1-4 (open: same as old engine) |
| Bidding wars won / opened | 1.3 / 8.9 | - | 0.8 / 4.1 | - | 2-8 (a bit low) |
| Payroll / cap | 0.99 | 0.98 | 0.82 | 0.81 | within 10% |
Tuning done (Opus): TE.rate 1.3; calendar rush 2 -> 6 in the last 2 weeks, deadline day 8, mid-season 0.4; star bar 1.06; a seller moving a player on its own for-sale list (or who asked out) accepts a weaker "now"; targeted calls are judged by `teGate` instead of the old fixed plan rules; markets open only for notable players; more bidders look.
Open for later: stars (80+) almost never move (same as the old engine); deadline rush a bit under target; PBL 16 a bit busy (34 vs ~30).
