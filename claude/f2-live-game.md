# F2 Live game feel: design (Opus, Dec 17 2026)

Goal: your live games feel alive (players get hot, legs get tired, the crowd and clutch time matter, more plays, a real
huddle screen) **without changing season stats** (FG%, 3P%, ppg, minutes, usage within ~noise of main) or sim speed
(NBA season ~54 s after F3; allow +5% at most).

Already in the game (keep, build on): live coaching panel (timeout, subs, play call, defense; `cgPanel` in app.js),
11 play types + transition (`PLAYS`), coverages, runs + run-stopping timeouts (`g.run`), after-timeout plays, clutch-time
tracking and the `tcl` "wants the ball late" nudge, court animation per play (`court.js`), play-by-play text (`FLAVOR`).

## 1. Engine (F2.2, Opus) — all in `playGameG` (engine.js)
| Piece | How | Effect size | Why stats stay put |
|---|---|---|---|
| **Hot / cold hand** | `g.hh[pid]` heat. After each non-fouled FGA: `heat = heat*0.8 + made - pm` (pm = make chance of that shot). Quarter start: heat × 0.5. | make `+ENG.hotMk*clamp(heat,-1.5,1.5)` (0.01); usage × `1 + 0.12*max(0,heat)` | made − pm has mean 0, so heat averages 0 and the bonus cancels across the league. |
| Hot / cold label | heat ≥ 1.3 = 🔥 hot (about 3 straight makes), ≤ −1.5 = 🧊 cold (about 5 straight misses). Log once when a player crosses (flag `h` / `k`). | text only | — |
| **Energy** | `g.en[pid]` 100. On court: −1.6 per minute × (1 − 0.15·motor); bench: +4 per minute; quarter break +6, halftime +15. | below 75: make −0.0008 per point; his man scores +0.0005 per point | The AI rotation plan keeps stints ~6-12 min (energy stays 80+), so AI games barely change. Your locked five that never sits now pays a price. |
| **Crowd** | Home team on an 8-0+ run: home offense +0.006 make until the run ends (a road timeout ends it). Log "crowd on its feet" once per run (flag `w`). | small | Rare; both sides are home half the time. |
| **Clutch pressure** | Clutch time (Q4/OT ≤ 2:00, within 6, already defined). Composure z = (iq−60)/20·0.5 + (tcl−55)/25·0.5. make `+0.012·z` (×1.5 in playoffs); road team −0.004 in playoffs. Log "Clutch time" once per game (flag `C`). | small, only ~4% of shots | z is centered on an average player. |
| UI hooks | `LIVE.ctx` already exposes H / A: UI reads `g.hh`, `g.en`. Engine adds `heatOf(g,pid)`, `enOf(g,pid)` helpers. | — | — |

ENG keys: `hotMk 0.01, hotUse 0.12, hotDecay 0.8, enDrain 1.6, enRegen 4, enKnee 75, enMk 0.0008, crowd 0.006, clutchK 0.012`.

## 2. New play types (F2.3, Sonnet)
Add to `PLAYS`, `PLAY_KEYS`, `PB_SYS`, `PF`, `PF_REF`, `COV_FX`, `COV_OFF`, `PLUR`, court `PLAY_N`:
- **slip** Slip screen: screener cuts to the rim early. Beats blitz / hedge (mk +0.03 / +0.02), hurt by drop / switch. Shooter = big who rolls well. Mix like `roll` with more layups.
- **flare** Flare screen: shooter drifts away for a three. Beats drop / ice (+0.015), switch kills it (−0.02). Shooter = wing shooter (`PF.spot`-like).
- **drag** Drag screen in early offense (half-transition): quick pick-and-roll before the defense sets. More often for fast-pace coaches (`PB_SYS.pace` high). Mix: rim + threes. Small make bonus (+0.006) and slightly more turnovers (1.04).
Weights small (3-6 each per system) so league shot mix holds (playbook normalizes the mix). Old saves: `t.pbAdj` missing keys already default to 1.
Shot names in the play-by-play: "alley-oop" (dunk with an assist off roll / slip / cut / lob), "step-back 3PT" (self-created iso three), "floater" stays.

## 3. Timeout / huddle screen (F2.4, Sonnet)
Replace the select-heavy `cgPanel` with a huddle screen that opens on your timeout (and optionally at quarter breaks
and at clutch time: setting "Pause at quarter breaks / clutch time"):
- Header: score, quarter, clock, timeouts left, current run, team fouls (bonus).
- Floor five + bench as cards: face, name, pos, today's line, fouls (red at 5), energy bar (green / yellow / red), 🔥 / 🧊 chip, clutch tag in clutch time.
- Tap a floor card then a bench card to swap (keeps the select as a fallback for keyboards). "Suggested" button: swaps your most tired / foul-trouble players for the best rested bench fits.
- Play call and defense (existing options, incl. new plays), plus one-line tip of what each does.
- "Back to the game" closes and plays on. Phone: cards stack 2 per row, big tap targets.
Browser check: `tools/browser-f2.js` (desktop 1300 + phone 390): open a live game, call timeout, swap, change play, resume, finish.

## 4. Court scenes (F2.5, Sonnet) — `court.js`
- Animate slip, flare, drag.
- Alley-oop: lob arc to the rim for assisted dunks off roll / slip / cut.
- Hot player: small flame ring on his dot; cold: blue ring. Tired (energy < 60): dot slightly faded.
- Clutch time: a "CLUTCH" banner over the court + a pulsing border; crowd moment: brief "crowd" shake.
- Timeout: dots walk to the bench sidelines (huddle) while the huddle screen is open.

## 5. Commentary (F2.6, Haiku) — `FLAVOR` in engine.js
New keys (4-5 variants each, plain words): `pbp.hot`, `pbp.cold`, `pbp.crowd`, `pbp.clutch`, `pbp.tired` (coach note when a starter is gassed), `pbp.oop`, `pbp.stepback`, play names for slip / flare / drag, huddle tips text. Run `node tools/lint-v30-text.js`.

## 6. Check (F2.7, Sonnet -> Opus review)
- One NBA season from `tools/snap/nba-commish-s10.json.gz` + one 16-team PBL season, main vs F2: league FG%, 3P%, ppg,
  pace, top-10 usage, starter minutes, clutch FG%. Treat < 1% FG / < 0.5 ppg change as fine.
- Hot hand sanity: share of shots taken while 🔥 (target 4-8%), FG% when 🔥 vs normal (+1-2 pts, not more).
- Speed: `node tools/f3-measure.js` season time vs 54 s.
- Browser: `tools/browser-f2.js` + `tools/browser-p2.js`. Quick tests t27 / t266 / t265 / m265 unchanged.
- `sw.js` cache bump, CHANGELOG entry, notes for Kenneth in `claude/f2-notes.md`.
