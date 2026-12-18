# G5 Quiet vs public shopping (design, Opus, Dec 18)

When you press **Shop** on one of your players you now pick how:

| | Quiet | Public (old behavior) |
|---|---|---|
| Who knows | 3 teams you call (best fit: wants him, contender, values him most) | Every team |
| Bids / calls | Only those 3 can bid in his market or call about him | Any team, up to 4 bidders |
| News + rumors | None (unless it leaks) | Block news + weekly rumors |
| Price cut (buyers sense a sale) | 5% | 15% |
| His mood | -3 | -8 |
| Risk | Leaks: ~6%/week + 3% per team that bid + 5% for a star (max 35%). Leak = turns public, news story, extra -5 mood for 3 weeks, -4 trust in you | - |

You can switch a quiet shop to public any time (Trades > Trading block). Old saves: players already on the block count as public.

No extra trades: quiet only narrows who can trade for your player; public is unchanged. AI teams' own blocks are unchanged.

Code (src/league.js): `SHOP`, `shopMode`, `shopKnows`, `shopDisc`, `shopTeams`, `shopStart`, `shopStop`, `shopGoPublic`, `shopLeak`, `shopTick` (daily from `teMarket`). Hooks: `mkOpen` / `mkDay` (market), `teOffers` + `aiTradeAttempt0` (calls), `proposalsFor` (price), `rumorWeek`, morale `parts.shopped`.

## Results (`node tools/g5-check.js 21,22,23`, NBA franchise save, 2 players 68 OVR shopped from trade opening to the deadline)
| Avg of 3 seeds | Off | Quiet | Public |
|---|---|---|---|
| Teams that made offers | 2.0 | 2.7 | 6.0 |
| Market bids | 0 | 2.7 | 5.3 |
| Avg offer value | 6.3 | 5.2 | 5.0 |
| Leaks | - | 2 of 6 players | - |
| Mood (avg) | 61.1 | 60.3 | 59.3 |
| League trades to deadline | 46.3 | 44.3 | 49.3 |
League trades move +/-10 between runs from random-number drift only: G5 code never runs for AI-to-AI deals (every hook checks it's your player), so no extra trades.
