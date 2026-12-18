# G6 New players need time to gel (design, Opus, Dec 18)

A player who joins a new team plays a little below his ratings until he settles in. Mentors on the roster speed it up, big egos slow it down.
Everything is behind `GEL.on` (src/league.js); off = old game. Old saves: no `p.gel` = fully settled.

## 1. Store
`p.gel = { t, p }` on the player: `t` team id he is settling into, `p` progress 0-1. Removed (`delete p.gel`) at 1, or when he moves again (new record).

## 2. When it starts (`gelStart(L, p, tid)`)
Called from every way a player joins a team: `addToTeam` (all signings, claims), the trade `move` in `executeTrade`, `executeTrade3`, the expansion draft.
- Skip: same team as before (re-sign), a player who has never played a pro season (`!p.hist.length`, draft picks / rookies: everyone is new), `GEL.on` false.
- Start progress: 0 in season (regular season or playoffs). **Training camp**: joined in the offseason or preseason = `GEL.camp` 0.35.
- **Coming back**: he played for this team in one of the last 3 seasons = at least 0.5.

## 3. How fast (`gelSpeed(L, p, t)`), progress per game played
`step = speed / GEL.need`, `GEL.need` 15 games (about 4-5 weeks). A team game he sits (injury, rest, DNP) counts 0.4 of a step (practice, film).
`speed` multiplies:
| Factor | Effect | Notes |
|---|---|---|
| Mentors on the roster (`pers === 'Mentor'`, not him) | +25% each, max 2 | existing v16 role, ~10 in a 16-team league |
| Big egos on the roster (not him) | -15% each, max 2 | ego = OVR 64+ with temper 66+ (hothead), or OVR 74+ with coachability under 50; ~0.5 a team |
| He is a big ego himself | -20% | |
| His coachability | x (1 + 0.2 x `trc(cch)`), 0.8-1.25 | |
| He knows someone here | +20% | a friend (`L.fr`) or an old teammate (`duoYears` > 0) on the roster |
Clamp 0.5-2.0. So: 15 games normally, about 10 with two mentors, about 20-25 with egos around.

## 4. Effect in games (src/engine.js `buildSide`)
`left = 1 - p.gel.p`; `form.o -= GEL.o * left`, `form.d -= GEL.d * left` with `GEL.o` 2.5, `GEL.d` 2.0 rating points (same scale as morale +-1.2, back-to-back -0.8).
Only when `p.gel.t === tid` (the team he is playing for). Playoffs too. Progress ticks in `playGame` after the box score (regular season and playoffs).
Expected size: one new starter on day 1 = about -1 point per 100 trips for his team, half of it gone after ~7 games. Small on league totals (most moves happen in the offseason, where camp covers a third).

## 5. UI (Sonnet)
- Roster table: "New" pill with % settled (tooltip: "Still gelling: plays about X below his ratings").
- Player page: a line "Settling in with TEAM: 40%. About N more games." with what speeds / slows him (mentor, ego, friend).
- Team chemistry panel: "Newcomers" list with % and the team's mentors / egos.
- Trade and signing result: one line "New arrivals need a few weeks to gel. Mentor X will help."
- Live game (F2): a commentary line the first time a gelling player scores or misses in a game, ~25% chance ("still finding his spots with his new team").
- How it works: "New players need time to gel" section.

## 6. AI
AI trade / signing logic is unchanged (no valuation change), so trade volume should not move. Effects only show in games.

## 7. Test plan
- `tools/g6-check.js`: from PBL16 snap: trade a starter, check `p.gel` set (0 in season, 0.35 in summer, 0.5 returning), speed factors (mentor / ego / friend), progress after N games, gel removed at 1, `GEL.on=false` = no record; effect check: 300 games same matchup, a whole new five at 0 vs settled (margin drop).
- Balance (`tools/g6-balance.js`): PBL16 commish snap, 10 seasons, `GEL.on` true vs false, seeds 21 / 22: trades a season, PPG, FG%, win% spread. Targets: trades within +-10%, PPG within 1, FG% within 0.5.
- `f3-same` with `GEL.on=false` = same fingerprint as main.

## Results (G6.4)
PBL16 commish snap, 10 seasons each (`tools/g6-balance.js`), seeds 21 / 22:
| | Off | On |
|---|---|---|
| AI trades / season | 37.7 (37.9 / 37.5) | 37.1 (38.4 / 35.7) |
| Points per game | 105.4 | 105.1 |
| FG% | 47.4 | 47.5 |
| 3P% | 36.1 | 36.2 |
| Win% spread (SD) | 0.16 | 0.17 |
| Players starting to gel / season | - | 126 |
| Still gelling at season end | - | 4 |
- All within targets (trades -2%, PPG -0.3, FG% +0.1).
- `f3-same` with `GEL=0`: same fingerprint as main (328876a4...).
- Effect (`tools/g6-check.js`, 300 games, same matchup): whole roster brand new = margin 2.0 -> -0.2 (about 2 points a game); half settled = +0.1. One new starter is about 0.4 points a game at first.
