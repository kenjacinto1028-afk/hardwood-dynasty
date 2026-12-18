# G4 Coach has a say (design, Opus, Dec 18)

Your head coach now has an opinion about your moves and a **trust level with you** (0-100, starts at 60 for a new coach).
AI coaches weigh in on their own GM's buy / sell plan. Everything is behind `CSAY.on` (src/league.js); off = old game.

Not for: commissioner mode (no user team), coach mode (`L.mode === 'coach'`, you are the coach) or a coach with `c.user`.

## 1. Your coach: trust store
`c.say = { v, s, log: [], ask: null, stay: null, out: false, low: 0, eff }` on the user team's coach (created lazily by `csOf(L)`).
- `v` trust 0-100, start `CSAY.start` 60. A new coach starts fresh (the object lives on the coach).
- `log` last 12 reactions `{ s, d, txt, k }` (season, delta, plain text, kind) for the coach panel.
- `eff` game effort points (read by the engine, see 4). Recomputed by `csSet` every time `v` changes.
- `low` weeks in a row under 30. `stay` = season you talked him into staying. `out` = he leaves at season's end.

Bands (`csBand`): 75+ **Bought in**, 45-74 **Working fine**, 30-44 **Frustrated**, under 30 **Checked out**.

## 2. What moves him (`csAdd(L, d, txt, k)`, clamped, logged, news when |d| >= 3)
| Move | Change | How |
|---|---|---|
| Your trade (`executeTrade`, you are a or b) | -10..+8 | Before / after: `dFit` = change in `coachFitScore` (top-8 fit), `dStr` = change in `teamStrength`. `d = dFit*0.5 + dStr*k` with k = 1.2 when contending / pushing, 0.8 otherwise. Trading away his **favorite** (top-fit player in the top 5, see 3): -4 extra. A dev coach (`rdev` >= 70) on a rebuilding team: young players in (<= 23) +1. |
| Free-agent signing (`signContract` type `signing`, `tid === L.user`) | -2..+3 | fit tag `fits` +2, `clash` -2, 70+ OVR +1. Minimum deals under the rotation bar: 0. |
| Release of a rotation player (top 8) | -2 | in `release` |
| His ask met / missed (see 3) | +6 / -5 | |
| Results, weekly (regular season, `csWeek`) | +-0.5 | above expectations (+0.05 win% vs `expW`) +0.5, below (-0.08) -0.5 |
| Drift, weekly | toward 55 by 0.3 | so a bad spell can heal |
| Firing him | - | he's gone; the new coach starts at 60 |

## 3. His asks (`csAsk`)
Once when trades open in the regular season (first `csWeek` after `tradeOpenDay`) and once at the start of free agency (`startFA`):
- **Need**: the top uncovered system want from `teamNeeds` that is in `SYS_WANTS` for his off / def system (weight >= 0.6): "I need a rim protector (C) for the switch defense." Met when a player with that archetype and OVR >= the 8th rotation player's OVR - 2 joins by trade or signing. Deadline: trade deadline (season) or FA day 10 (summer).
- **Keep** (when no need): "Don't trade X, he makes my system work." X = his favorite. Met if X is still here at the deadline (+3 only), broken if you trade him (-8 total with the trade reaction's favorite part).
`c.say.ask = { k: 'need'|'keep', key, pid, txt, s, by: 'deadline'|'fa', done: null }`. Checked in `csWeek` (deadline passed), in the trade / sign hooks (met), and at FA day 10.

## 4. Effects of trust
| Band | Game effort (`eff`) | Other |
|---|---|---|
| Bought in (75+) | +2 | re-signs at 5% less when his deal runs out |
| Working fine | 0 | - |
| Frustrated (30-44) | -3 | - |
| Checked out (<30) | -6 | weekly press leak 30% (`csLeak`): news + feed post, owner trust -2, hype -1. After 4 weeks under 30 he **asks to leave** (once per season). At contract end he won't re-sign. |

- Engine: `buildSide` sets `g.ce = (t.coach.say && t.coach.say.eff) || 0`; the shot line uses `(off.coach.ro + off.ce - 60)` and `(def.coach.rd + def.ce - 60)`. 1 point = 0.05% shot make, so -6 is about -0.3% FG for, +0.3% against, ~2-3 wins a season. AI coaches have no `say`: 0, games unchanged.
- **Asks to leave** (`L.coachOut = { s, cid, day }`, popup, sim stops like drama): **Let him go** = he resigns, no money owed, no owner penalty, assistant promoted as interim (you can hire someone on the Coaches page). **Talk him into staying** = trust back to 40, `stay` = this season; if he drops under 20 again this season, `out` = true and he leaves at season's end. Auto-sim / no answer by 7 days = talk him into staying.
- `coachOffseason`, your team: `out` or trust < 30 at contract end = he leaves (news, interim / replacement like AI path); 75+ = renewal at 0.95x.

## 5. AI coaches weigh in on their GM's plan (`tePlan`, AI teams only)
- **Clout** `csClout(c)` 0-1: `(ovr-60)/20 + 0.15*titles + 0.05*years on this team`, clamped.
- **Keep list** `t.te.ck`: up to 2 rotation-top-6 players with fit >= 70 and tag not `clash`. Their sell weight is cut by `1 - 0.6*clout` unless the reason is asked out, "won't re-sign" or rebuild timeline. Plan text: "Coach X wants to keep Y".
- **Coach's want**: the system want from the `arch` list gets `+0.15*clout` weight; the plan why reads "coach X wants a ...".
- **AI GM-coach trust** `t.cgt` (start 60): their trade sends away a keep player -8; brings in a `fits` player +3; summer drift to 60 by 30%. Under 35 at season end: `coachHeat` +0.15 (more likely fired) and a "rift" news line once.
- GM type: `builder` GMs ignore the keep list when rebuilding; `star` GMs ignore it when the incoming player is 78+.

## 6. UI
- Coach panel (your coach): Trust bar + band, effort ("+2 / -3 / -6 in games"), current ask, last 5 reactions.
- Trade / signing result: one coach line under the result ("Coach X: 'That gives me the shooter I wanted.'").
- News + feed: reactions >= 3, ask made / met / missed, leaks, asks to leave (keys `cs.*`, 4 wordings each).
- Popup: asks to leave (2 buttons). Settings: uses the existing drama pause toggle.
- Team page AI plan: "Coach wants to keep: X, Y".
- How it works: "Coach has a say" section.

## 7. Save upgrade
All fields lazy (`csOf`, `t.cgt == null` = 60). Old saves start every coach at 60 with no ask.

## 8. Test plan
- `tools/g4-check.js`: franchise snap, scripted moves (good trade, bad trade, trade favorite, good / bad signing, release), asks met / missed, 30 weeks of ignored asks -> leaks + leave request, effort sign check (200 games eff -6 vs 0 on a cloned league).
- Balance: PBL16 commish snap, 10 seasons, `CSAY.on` true vs false: trades / season, coach firings / season, win spread (stdev of win%), avg coach tenure. Targets: trades within +-10%, firings within +-20%, tenure not shorter by > 10%.
- `f3-same` with `CSAY.on=false` = same fingerprint as main.

## Results (G4.5, Opus review)
PBL16 commish snap, 10 seasons each (`tools/g4-balance.js`), avg of seeds 21 / 22 / 23:
| | Off | On |
|---|---|---|
| AI trades / season | 38.9 (45.5 / 33.4 / 37.9) | 37.8 (37.9 / 37.5 / 37.9) |
| Coach changes / season | 2.13 | 2.37 |
| Coach tenure (seasons) | 4.76 | 4.69 |
| Win% spread (SD) | 0.16 | 0.16 |
| Teams with a coach keep list | 0 | 6.4 of 16 |
- Tuning: the AI coach's +0.15 weight on his system want cut trades ~18% (seed 21, 8 of 10 seasons lower), so it is now text only ("say coach X wants a ..."). The keep list stays.
- AI GM-coach trust (`t.cgt`) stays near 60 (never under 35 in 30 seasons): the keep list stops most sales that would hurt it, so rifts are rare by design.
- Effort (`tools/g4-effort.js`, 600 games, same matchup): engine weight `CSAY.effK` 0.0012 per point. Margin +2.08 at 0, +1.22 at -6 (checked out), +2.61 at +2 (bought in): about 1 point a game, 2-3 wins a season.
- `CSAY.on=false`: f3-same fingerprint 12d338d2402e21f88c16c3071f916866, same as main.
