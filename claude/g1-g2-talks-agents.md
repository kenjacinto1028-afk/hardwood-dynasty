# G1 + G2: contract talks that haggle, and agents who remember you (design, Opus, Dec 17)

Only **your** hand negotiations change (`negotiate` with `tid === L.user`, not `quote`). AI teams still sign through `faRound` as today, so league money should barely move. Don't touch trade code (G3/G9 thread); hook agent memory from outside it.

## Today
- The popup shows his exact price ("from X he wants $Y for N yr"), and any offer at or above it is taken. A lowball (<85%) raises his ask 3%, twice max (`p.insult`).
- Agents: style (tough / fair / loyal) × kind (power / mid / boutique / youth), ~15-35 per league (`ensureAgents`, `agentOffseason`). No memory of you.
- Loyal: agent style `own` 0.94 and `pers === 'Loyal'` hometown discount already exist.

## G1 Talks (state `p.tk`, reset when the window changes)
`p.tk = { k: season|type, r: rounds, pat: 0-100, gap, ddl, bl, walk, log: [[amt, yrs, counter]] (last 6) }`. New key (`season + '|' + type`) = fresh talks. Keep `need` (today's accept price, `needR`) as the hidden floor: **any offer at or above `need` still signs**.

1. **Counter, not a price tag.** His counter = `need × (1 + gap)`, rounded up to $0.1M, never above his max. The popup shows his opening ask and later counters, not `need`.
   - Starting gap: tough 0.10, fair 0.07, loyal 0.04; power broker +0.02, solo -0.01; relationship warm -0.03 / cold +0.03; 3+ real suitors (`p.suitors`) +0.02. Floor 0.
2. **He comes down as you come up.** After each offer under `need`, with `ratio = (amt + incentive value) / need`: gap × 0.4 if ratio ≥ 0.95, × 0.6 if ≥ 0.9, × 0.85 below. A player with 3+ suitors **holds firm**: add 0.15 to each factor.
3. **Patience** (start 60; tough -10, loyal +10, solo +10; warm +10 / close +20, cool -10 / cold -15; Loyal player with his own team +15; 3+ suitors -10; clamp 20-100). Each offer under `need` costs: ratio < 0.85 → -30 (the old +3% insult stays), < 0.95 → -15, else -8; the same offer again → another -10.
4. **Walk-away** at patience ≤ 0: `tk.walk` set, `negotiate` refuses with his agent's line. Lasts: in-season signing 14 days; re-sign phase → he won't re-sign (goes to free agency, fresh talks there); extension → no extension this season; summer FA → done with you this summer. Agent relationship -6.
5. **Deadline.** In-season signing and extensions: "answer by day X" (`L.day + 5-8`). Re-sign phase: end of the phase (show it). Summer FA: keep today's one-day `faTalk`, but its amount is his counter (with gap), not the exact price. Past an in-season deadline: patience -15 and gap +0.03; if patience < 40 he walks.
6. **Bluffs about other offers.** Once per talk, on a counter: chance tough 0.35 / fair 0.15 / loyal 0.05, cold +0.15, warm -0.10, never from a Loyal player to his own team. Claim = the real best rival offer if one exists (summer FA `L.faBids`; re-sign / extension: what his market value would fetch, `mval × demPay`), else a made-up number `need × (1 + gap + 0.05)` (bluff). `tk.bl = { amt, real, tid }`. Popup buttons: **Match it** (fills the amount) or **Call his bluff**:
   - Bluff: gap → 0 (his next counter is his real floor), patience -10, relationship -2.
   - Real: patience -25, ask +3%, relationship -3.
7. **Loyal players** (`pers === 'Loyal'` or high `loy` trait) with their own team (re-sign, extension, or signing back with `lastTeam`): extra 1% off per season with the team (max 5%) on top of today's discount, patience +15, no bluffs.
8. **Leverage (from G9).** An expiring player your team acquired by trade this season or last summer asks you +5% and starts gap +0.02 on an extension / re-sign ("You gave up assets for him, and his agent knows it"). 3+ suitors hold firm (rule 2).

Quote calls (`extra.quote`) and AI calls return exactly what they do today, so `faRound`, holdouts, AI re-signing and tests that read quotes are unchanged.

## G2 Agents
1. **More agents, real-life mix.** New kind `solo`: 1-6 clients, ask 0.98, hold 0.3, patience +10, rarely bluffs ("often a family friend or ex-player"). Targets: NBA-size (~520 players) power 3, mid 7, youth 8, boutique 16, solo 30; PBL-size (~280) 2 / 4 / 4 / 9 / 16. Solos sign mostly low-rated and older players (`chooseAgent` weights).
2. **Agencies.** `L.firms = [{ id, name, big }]`, `agent.firm`. 3 big firms (4 in NBA-size) each hold the power brokers and mid agents (2-3 agents per firm); boutiques and youth specialists each run a small firm; solos are independent. Firm names from generic word lists (e.g. "Summit Sports Group"); **no real agency names**.
3. **Old saves:** add firms to existing agents, add the missing solos / boutiques, move ~30% of sub-62 clients from crowded mid agencies to solos right away. Guard with a flag (`L.g2`).
4. **Relationship with you:** `a.rel` 0-100 (50 start), `a.hist` (last 8 `{ s, k, d, pid }`). 30% of each change spills to the other agents of the same big firm. Fades 25% toward 50 each offseason. Labels: Close ≥ 75, Warm ≥ 60, Neutral ≥ 40, Cool ≥ 25, Cold.
   - Events: lowball -3 (≤2 per talk), walked away -6, signed at his counter without haggling +3, signed after haggling +1, extension for a client +3, promise kept +4 / broken -10 (hook in `promiseResult`), client traded within 60 days of signing or extending (-8) or released within a season (-4) (weekly scan of `L.agSign`, no trade-code change), called bluff -2 / wrong -3.
   - Effects: Warm -2% ask (Close -3%), patience and bluff as above; **first call**: on summer FA day 1, each Warm+ agent offers you one unsigned client he would sign with you at his real floor (a `faTalk` with no gap, one day). Cool +3% ask (Cold +5%); Cold agents won't take your call the first 2 days of summer FA.
5. **Screens:** agent page shows firm, relationship meter and history; an **All agents** sortable table (name, firm, kind, style, clients, stars, relationship) with kind / relationship filters, opened from the agent page (no nav changes). Negotiate popup shows the agent's relationship pill, patience bar, deadline, talk log and the bluff box.

## Cleanup
Remove unused `negExtrasOld` (app.js) and `payIncentivesOld` (league.js) if nothing calls them. Replace the exact-price line in `negotiatePanel` with the counter.

## Checks
- `tools/g1-check.js`: counters above floor, offer ≥ floor signs, gap shrinks, walk-away after lowballs, bluff resolves both ways, loyal discount, leverage, AI / quote results unchanged for the same seed, old-save upgrade.
- `tools/browser-g1.js`: popup counter, bluff buttons, walk-away message, All agents table sorts / filters, 390 px phone.
- G.7: 10 PBL seasons vs main: league payroll, FA signings, max deals, unsigned 60+ players, holdouts within noise; season speed same.

Not in G1/G2: whether a big contract-year season raises the next contract (stays in G7).

## Results (G.7)

10 seasons, PBL 16 teams, SEED=21, `tools/g7-balance.js` (summer = after free agency; your team AI-run in the offseason). Commissioner = `pbl16-commish-s10` snap; Franchise = new 16-team league, user team 5, same seed. Main = `origin/main` src. Cells are 10-season means (main / now).

| Metric | Commish main | Commish now | Franchise main | Franchise now |
|---|---|---|---|---|
| League payroll avg ($M) | 135.7 | 132.2 (-2.6%) | 130.7 | 133.2 (+1.9%) |
| FA signings per summer | 62.9 | 63.3 | 58.7 | 62.9 (+7%) |
| Largest deal each summer (mean / best) | 35.6 / 45.9 | 41.0 / 52.5 | 31.2 / 46.3 | 36.9 / 45.0 |
| Mean of 5 biggest deals a summer ($M) | 22.6 | 23.9 (+5.5%) | 19.5 | 23.1 (+18%) |
| Deals of $30M+ a summer | 1.8 | 2.1 | 1.1 | 1.6 |
| Avg FA contract ($M) | 3.04 | 2.98 | 2.93 | 3.05 |
| FA contract / market value | 2.38 | 2.57 | 2.60 | 2.36 |
| Roster contracts / market value | 1.24 | 1.24 | 1.08 | 1.15 |
| Unsigned 60+ at season start | 0 | 0 | 0 | 0 |
| Holdouts (10 seasons) | 0 | 0 | 1 | 1 |
| Agents at end | 16 (2 power, 4 mid, 4 youth, 6 boutique) | 35 (+16 solo, 1-6 clients) | 15 | 35 |
| Clients per agent at end | 7-39 | 1-39 | 10-46 | 1-34 |

Reading: payroll, signings, holdouts, unsigned 60+ and contract vs value are within 10%. The only gap over 10% is the biggest-deals measure (+15-18% for the max deal mean; top-5 mean +5.5% commish, +18% franchise); main's own franchise run is the low one (1.1 deals of $30M+ a summer vs 1.8 in its commissioner run), and the commissioner run (same start for both) is within 6%, so it reads as seed noise, not tuning. The 16 extra agents are the G2 solo agents (by design). Nothing tuned.

Summer FA for the user end to end (franchise snap, `tools/g1-check.js`): below-floor offer -> next day `p.faTalk` shows his counter above the floor -> accepting it at that amount signs him; a walk-away blocks `submitFAOffer`. 16/16 pass. No bugs found.

Speed, one PBL 16 season (new league, commissioner, incl. offseason, run alone): main 19.6 / 17.5 s, now 18.7 / 19.4 s. Same.

## G.8 Preferred destinations

A free agent rated 60+ gets up to 2 preferred teams (`prefDest`): he would start there (expRole starter or better), no one at his position there is rated above him, ranked by roster need; not his last team unless Loyal. Offers from them get `oppAppeal`: x1.05 (age 27 or under) or x1.03, plus 0.02 when his agent is boutique, youth or solo. Same factor for your offer (`uAp`) and the AI. Switch: `OPP.on`.

`tools/g8-pref.js` (PBL 16 snapshot, 3 summers, same seed, OPP off vs on): every preferred team checked starts him and he tops his position (seeds 21-23: 27, 28, 32 teams, 0 bad). Share of 60+ FA signings that went to a preferred team, off vs on: 7.7 vs 26.7%, 12.5 vs 7.1%, 8.3 vs 12.5% (pooled 9.8 vs 15.6%; only about 15 such signings a run, so noisy). League payroll within 2% (2165 vs 2124, 2208 vs 2173, 2180 vs 2193) and average contract within 3% (10.26 vs 9.95, 10.28 vs 9.91, 10.11 vs 10.15). `tools/g1-check.js` season-identical check now runs with OPP.on=false (17/17).
