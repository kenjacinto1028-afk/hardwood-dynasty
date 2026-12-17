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

## Results (F2.7)
Engine numbers, one regular season each (`tools/f2-stats.js`). Main = pre-F2 engine.

| Run | FG | 3P | 3PA/FGA | FTA/FGA | ppg | FGA/g | TOV/g | starter mpg | top mpg | top ppg | top-10 usage/g |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PBL s21 main | .477 | .365 | .377 | .260 | 107.4 | 83.6 | 14.6 | 29.4 | 36.3 | 30.6 | 24.4 |
| PBL s21 F2 | .478 | .366 | .376 | .253 | 107.5 | 83.9 | 14.3 | 29.2 | 36.6 | 29.4 | 24.4 |
| PBL s22 main | .472 | .361 | .380 | .260 | 106.3 | 83.5 | 14.4 | 29.3 | 36.0 | 28.0 | 23.8 |
| PBL s22 F2 | .479 | .364 | .374 | .258 | 107.5 | 83.6 | 14.4 | 29.1 | 35.3 | 31.1 | 23.8 |
| NBA s21 main | .472 | .365 | .416 | .238 | 108.8 | 85.6 | 14.6 | 29.5 | 36.0 | 32.7 | 26.2 |
| NBA s21 F2 | .471 | .365 | .417 | .242 | 109.5 | 85.9 | 14.6 | 29.9 | 37.7 | 33.0 | 27.0 |

Not done: clutch FG% (the stats tool has no clutch tally). PBL s22 FG +0.7 pts and ppg +1.2 (s21 is flat), so slightly over the "fine" line; NBA ppg +0.7, top-10 usage +0.8, top mpg +1.7.

Hot hand (shots by shooter state; hot = heat above F2.hot, cold = below F2.cold):

| Run | shots hot | shots cold | FG hot | FG normal | FG cold |
|---|---|---|---|---|---|
| PBL s21 | 3.3% | 2.5% | .453 | .462 | .452 |
| PBL s22 | 3.1% | 2.3% | .450 | .463 | .474 |
| NBA s21 | 3.2% | 2.7% | .434 | .457 | .457 |

Hot share is under the 4-8% target. FG hot is NOT above normal (-1 to -2 pts), so the hot effect does not show in raw FG%: likely hot shooters take harder shots (usage/step-backs) or the tally buckets by heat before the shot's quality. Needs Opus's look. Tired shots: 0.4-0.5% of shots (505 / 391 PBL, 720 NBA).

Speed (`node tools/f3-measure.js sim`, run alone): NBA 30 season **39.1 s** (regular 28.2, playoffs 1.5, offseason 9.4) vs F3 54 s; PBL 16 season 15.9 s (F3: 20 s). Stats runs alone: NBA regular season 41.6 s with tally on, PBL 23-25 s with 4 runs in parallel.

Tests: t27 69/71, t266 23/24, t265 26/27, m265 6/7 (all the known old fails, same as main); `lint-v30-text` pass; `browser-f2` 39/39; `browser-p2` 81/81. Cache `pbl-app-v32`.

## 10-season check (F2.8d)

PBL 16-team commissioner snapshot `tools/snap/pbl16-commish-s10.json.gz`, SEED=21, 10 seasons, run with `tools/r30.js` on pre-F2 `src-main` and on current `src`. Same start, so differences come from the engine plus sim drift (no tuning). r30 does not print FG% / 3P% / ppg / pace, so a scratch copy of r30 added a per-season league-totals hook (pace = FGA + 0.44 FTA - ORB + TOV per team game; usage = (FGA + 0.44 FTA + TOV) per 36). Cells are mean [min-max over the 10 seasons].

| Metric | Main (pre-F2) | F2 (now) |
|---|---|---|
| League FG% | 47.5 [47.0-47.9] | 47.6 [47.0-48.4] |
| League 3P% | 35.9 [35.4-36.5] | 36.2 [35.4-36.6] |
| Points / team game | 104.5 [103.8-106.8] | 104.7 [103.7-107.2] |
| Pace | 95.4 [94.6-96.9] | 95.2 [94.5-96.9] |
| Turnovers / team game | 14.2 [13.9-14.6] | 14.2 [13.8-14.5] |
| Fouls / team game | 17.2 [16.8-17.8] | 16.9 [16.6-17.2] |
| Top-10 player mpg (best / 10th) | 36.3 / 33.0 | 36.1 / 33.0 |
| Starter / star / bench mpg (role avg) | 27.3 / 32.2 / 11.1 | 27.2 / 32.1 / 10.9 |
| Scoring leader ppg (50+ gp) | 29.5 [26.8-31.2] | 30.0 [27.6-32.5] |
| 5th scorer ppg | 25.2 [24.0-26.7] | 25.8 [25.2-26.5] |
| Top usage / 36 (best / 5th) | 31.0 / 27.2 | 30.8 / 27.2 |
| Top PER | 33.2 [29.9-36.3] | 32.8 [31.6-33.7] |
| Top Win Shares | 16.0 [14.7-17.4] | 15.1 [12.6-17.2] |
| Injuries / season (RS) | 248 [230-270] | 247 [227-274] |
| Games lost to injury / season | 1406 [1280-1596] | 1345 [1149-1492] |
| Top-10 ovr players: RS min | 22878 | 23196 |
| Top-10 ovr players: playoff min | 2289 [1896-2914] | 2076 [1443-2644] |
| Team win SD (parity) | 13.4 [8.9-15.1] | 12.8 [9.0-15.6] |
| Best record (wins) | 64.8 [56-76] | 63.5 [57-72] |
| 60-win teams / season | 1.4 | 0.9 |
| Players ovr 80+ / 75+ | 8.1 / 15.4 | 8.8 / 16.3 |
| League avg ovr | 59.0 | 59.0 |
| Playoff games / yr | 32.9 | 31.7 |

Reading: all means are within normal seed noise. Largest gaps: scoring leader +0.5 ppg, 3P% +0.3, games lost to injury -4%, playoff minutes of top-10 players -9% (F2 range reaches lower, 1443 vs 1896), 60-win teams 0.9 vs 1.4. Max single-season deviation inside either engine is larger than the main-vs-F2 gap for FG%, ppg, pace and minutes. No crashes or errors in either run (SUM err empty). Nothing tuned.
