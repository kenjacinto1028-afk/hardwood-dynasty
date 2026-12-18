# G7 More contract tools (design, Dec 18 2026)

Three tools: **trade exceptions**, **rising / falling pay** and (added Dec 18 on Kenneth's ask) the **contract-year raise**.

## 1. Trade exceptions (TPE)
- **Made:** a trade where a team sends out more salary than it takes back, and the team is over the cap after the deal.
  Credit = outgoing - incoming, capped at its biggest outgoing salary. Under $1M: none. Lasts one year (to the same point next season).
- **Used:** an over-the-cap team can take in **one player** whose salary fits in one exception without sending salary back for him.
  The rest of the deal follows the normal rules (125% / tax-line match). Never past the hard cap. The exception shrinks by his salary (the rest stays).
- **Not for:** free agents (as in the NBA). Not combined (one exception per player).
- **AI:** salary dumps can go to a team with an exception big enough (not only cap room); a contender with an exception can buy a vet without sending filler.
- Code: `TPE` block in src/league.js (`tpeList`, `tpeFit`, `tpeMake`, `tpeUse`), hooks in `salaryBand` callers (tradeCheck, tradeCheck3, starPkg), executeTrade / executeTrade3, salaryDump, contenderBuy. Data: `t.tpe = [{ amt, s, at, from }]` (at = trade stamp like p.lastTrade).

## 2. Rising / falling pay
- A deal of 2+ years can be **Flat**, **Rising** (+5% of year one each year) or **Falling** (-5% each year). The average per year stays the negotiated amount.
- Stored like real NBA deals: `c.sched` (yearly amounts), `c.s0`, `c.ramp` (+1 / -1). `c.amt` = this season's amount (synced each new season, as NBA deals already do).
- Cap hit, cash payroll, cap outlook and the G8 cap-share value already read `c.sched`, so value over the deal's life is right with no new math.
- **Player view:** falling = more money now, he takes ~1.5% less a year; rising = he asks ~1.5% more (older players 32+ dislike rising more, x2).
- **Team view (AI):** win-now / contending teams pick rising for 3+ year deals (cheap now, and the moving cap makes later years a smaller share); rebuilders signing vets pick falling (easier to trade later). About 25% of win-now / rebuilding AI deals of 3+ years use a ramp (balance: more made trades jump, see section 4).
- **You:** a "Pay" choice in the contract talks (Flat / Rising / Falling) with the year-by-year amounts.
- Fix on the way: a trade kicker now raises the yearly amounts of a scheduled deal too (before, the cap hit ignored it for scheduled deals).

## 3. Checks
- `tools/g7-check.js`: TPE made / used / expires / not for under-cap teams; ramps build the right schedule, sync each season, cap hit follows it.
- Balance: `tools/te-balance.js` 10 seasons NBA + PBL, main vs G7 (trades a season, tax teams, payroll / cap). Target: trades within ~10%, payroll within a few %.

## 4. Results (Dec 18, 10 seasons, seed 21, `tools/te-balance.js`)
| | Trades / season | Payroll / cap | Over tax | Under floor |
|---|---|---|---|---|
| NBA main | 49.5 | 1.007 | 1.8 | 6.0 |
| NBA G7 | 52.6 | 1.002 | 2.2 | 7.5 |
| PBL main | 35.3 | 0.833 | 0.2 | 5.6 |
| PBL G7 | 36.4 | 0.822 | 0.0 | 6.0 |

Tuning on the way: first version had NBA at 65 trades a season. Two causes: AI teams using exceptions in every trade route (now only salary dumps and contender buys, `TPE.ai`), and AI rising pay on ~35% of all 3+ year deals (back-loaded pay looks like surplus value to buyers; now 25% and only win-now teams). Ramps-only run before the fix: ~61; exceptions-only: ~51.
`G7=0 node tools/f3-same.js` = main fingerprint (f4bb38a4...).

## 5. Contract-year raise (added Dec 18)
- `cyrScan` (with the market each summer): fit game score per 36 vs overall over players with 25+ games at 20+ minutes. A player in the last year of a non-rookie deal with no extension and a residual z > 1 gets `p.cyr = { s, z, k }`, k = 0.05 x (z - 1 + 1), max 0.15.
- `computeMarket` multiplies his market value by 1 + k (so his ask and every team's view of him rise). Lasts through that summer. "Raise +X%" pill next to his contract.
- About 7 players a season in PBL16. Pairs with F1's contract-year form boost (play above ratings → stats → raise).
- Final balance (10 seasons): NBA s21 49.5 → 53.7 trades, payroll/cap 1.007 → 0.986; PBL s21 35.3 → 40.6, s22 35.4 → 37.6 (payroll/cap within 1%). One-seed swings run ±15% (season values 27-54), so treated as noise. `G7=0 node tools/f3-same.js` = main.
