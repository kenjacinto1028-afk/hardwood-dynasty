# Testing tiers (Nov 15 2026)

Pick the smallest tier that covers what changed. Run long sims in the background while doing other work.

| Change touches | Test | Rough time |
|---|---|---|
| UI or text only | `node --check`, `node tools/lint-v30-text.js`, the one browser test for that page | 2-5 min |
| One system (two-way, interviews, jerseys, one dialog's logic) | Its unit test + 3 seasons from a saved league | 5-8 min |
| Several systems (free agency, progression, trade AI, contracts) | 10 seasons, one league (start from a saved league if the issue is late-game) | ~15 min |
| End of a version | 20 seasons, one NBA league from a new league (`tools/r30.js`) | ~35 min |

Speed rules
- Use a 16-team PBL league for logic checks (~40 s a season); use NBA only for NBA features (~95 s a season).
- One league per check, not four. Compare against the last saved results in `tools/runs30/`.
- Only run the browser tests for pages that changed.
- One seed per test: treat differences under ~10% as noise.

## Saved leagues (start tests 10 seasons in)
Files in `tools/snap/` (gzip JSON, saved at day 0 of season 11):
- `nba-commish-s10.json.gz` — NBA, commissioner
- `nba-team-s10.json.gz` — NBA, franchise (your team id 5)
- `pbl16-commish-s10.json.gz` — PBL, 16 teams, commissioner

Use in a test:
```js
const {run} = require('./snap.js')('src', 3, 'tools/snap/pbl16-commish-s10.json.gz');
run(`(()=>{ const L = SL; /* sim from here */ })()`);
```
Long-sim harness from a saved league: `SNAP=tools/snap/nba-commish-s10.json.gz node tools/r30.js 3`

Remake them when save fields change (each version): `SEED=21 NBA=1 SIZE=30 MODE=commish node tools/snap-make.js 10` (MODE=team for franchise; NBA=0 SIZE=16 for PBL).
v33d: the 20-season run can write the commissioner saves on the way: `SEED=21 NBA=1 MODE=commish SNAPOUT=tools/snap/nba-commish-s10.json.gz node tools/r30.js 20` (SNAPAT=10 default; same loop as snap-make).

Caveats
- A saved league goes stale when save fields change; `migrateLeague` covers most of it, but remake each version.
- Slow problems (rating climb, contract inflation) still need the 20-season run at the end of a version.

v33e: browser check for legends' trophy cases, the single-file build and the floor messages: `tools/browser-v33e.py.txt` (rename to .py, serve the folder, `python3 browser-v33e.py PORT [PAGE] [SAVE]`). Saves it needs are not committed (big): `gunzip -c tools/snap/nba-commish-s10.json.gz > tools/_s1.json` for the legends part; for the floor part play S11 into free agency day 11 from that snap (`faDay(L)` loop after the offseason calls, as in tools/snap-make.js) and write the league JSON to tools/_fa.json. Single file: `python3 -I build.py --single . pbl-single.html`, then pass `pbl-single.html` as PAGE.

v34: `node tools/t34.js` (scouting, young asks, top cap, legends awards; uses tools/snap/nba-team-s10.json.gz). Browser: `tools/browser-v34.py.txt` on the franchise save (`gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json`). Run summary: `tools/v34sum.py.txt` (payroll, floor, re-sign, top PER / WS, young asks).

v35b: pro-fog sort check `tools/browser-v35b.py.txt` (same loader as browser-v34, franchise save `tools/_t1.json`); PBL top-cap check: `SEED=21 SNAP=tools/snap/pbl16-commish-s10.json.gz node tools/r30.js 10` (cap shows only in a new league's later seasons: `SEED=21 NBA=0 SIZE=16 MODE=commish node tools/r30.js 20`), then `python3 tools/v34sum.py.txt <file>`.

v36a: `node tools/t36.js` (forced PBL top cap on the PBL save, NBA re-sign / early FA / top cap / owner cash on the NBA save; ~1 min). `tools/v34sum.py.txt` also prints 60+ re-sign losses by reason and owner cash (r30 `cash` row).

v36: MVP weight tuning on frozen seasons: `SNAP=tools/snap/nba-commish-s10.json.gz SEED=21 node tools/t36-awsnap.js dump 10 /tmp/awsnap` (~15 min), then `node tools/t36-awsnap.js grid /tmp/awsnap [sets.json|-] [show]` (seconds per run; sets.json = `{name:{mvp:{gs,ws,ws48,per,bpm},mvpTeam,fat1,fat2,fatOld}}`; `show` prints the top-5 ladder with WS rank). Hold-out: dump a second run with SEED=22.
v36a part 2: `node tools/per36.js [save]` = one NBA season, top PER / usage / TS / ppg (env SC / SK / UT try other engine values; `python3 tools/per36show.py.txt <out>` prints it).
v36c: same flow as v36; the in-spec sets grid used fat1 / fat2 / fatOld and gs (bpm = .50 - gs) with WS .35, ws48 .10, per .05 fixed (`tools/runs32/v36c-awgrid-s21.txt`, `-s22.txt`). Award run: `SNAP=tools/snap/nba-commish-s10.json.gz SEED=21 node tools/t33c-awards.js 10 > tools/runs32/v36c-awards-new.txt`, then `python3 tools/t33c-awsum.py.txt <file>` (~15 min).

v36d: `node tools/t36.js` also checks the hard-cap clear room (25 checks). To-do list browser check: `tools/browser-v36d.py.txt` (franchise save `tools/_t1.json`, as browser-v34). `tools/v34sum.py.txt` prints `capCleared` and why no move (`ccWhy`). MVP vs WS leader from a save's past seasons: sum each player's `hist` rows per season (traded players have one row per team).

v37a: UI tier checks for wide pages, the ⋯ menu, records tabs and the pipeline overview: `tools/browser-v37a.py.txt` (rename to .py, serve the game folder, `gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json`, `python3 browser-v37a.py PORT [PAGE] [SAVE]`; it also starts a new day-1 NBA league from the setup screen). It measures every table's natural width against its scroll box at 1600 / 1300 and taps through the menu at 390.

v37b: `node tools/t37b.js` (legacy mapping: day-1 top 3, legends' estimates, award -> season team, no double induction, real vs sim calibration on the commish save; ~1 min). HoF counts: `node tools/t37b-hof5.js` (5 seasons from `tools/snap/nba-commish-s10.json.gz`, ~10 min; `SRC=<old src>` for a baseline). Browser: `tools/browser-v37b.py.txt` (History book, All-time greats Top 100, Hall of Fame tab; day-1 NBA league + franchise save `tools/_t1.json`, same loader as browser-v37a).

Phase 1 (Nov 18 2026): sound / animations / settings / shot charts: `node tools/browser-p1.js 8801 [index.html|pbl-single.html]` (Node Playwright; needs tools/_t1.json from the franchise snap).

Phase 2 (Nov 18 2026): live court / commentary / top plays: `node tools/browser-p2.js [index.html|pbl-single.html]` (serves the folder through Playwright, no web server). `tools/browser-p1.js` also takes `route` as PORT for the same no-server mode.

Phase 3: `node tools/_mkdraft.js` once (draft save), then `node tools/browser-p3.js [index.html|pbl-single.html]` (cards, trophy room, ceremonies, music; later parts add draft show, stories, save/share, phone layout). `SHOTS=1` writes screenshots to tools/_p3-*.png.
Mobile: `node tools/browser-mobile.js [index.html|pbl-single.html]` (every page + sub tabs + popups at 390 and 360 px; ~10 min; `SHOTS=1` for screenshots). Run it after any layout change.

F3 speed (Dec 17 2026): `node tools/f3-measure.js [sizes|open|sim]` (file sizes, open time desktop / phone, one season NBA + PBL), `node tools/f3-same.js` (same seed -> same season fingerprint; run before and after any speed change), `node tools/browser-f3.js [index.html|pbl-single.html]` (phone-size check; needs tools/_t1.json from the franchise snap). Re-run the measure after F1 and F2.
F2 live game (Dec 17 2026): `SRC=src SEED=21 [SNAP=tools/snap/nba-commish-s10.json.gz] node tools/f2-stats.js` (one regular season: FG/3P/ppg/minutes/usage plus hot-hand tally; use `SRC=<old src>` for main), `node tools/browser-f2.js` (huddle, tap-to-sub, pause setting, court scenes at 390px).

G1 + G2 talks and agents (Dec 17 2026): `node tools/g1-check.js` (contract talks, bluff, walk-away, leverage, summer FA end to end, quotes and a PBL season identical to the pre-G.4 source; `SKIP_AI=1` / `SKIP_FA=1` skip the long parts), `node tools/g2-agents.js` (agent kinds, clients, firms, old-save upgrade), `node tools/g3-rel.js` (relationship bumps, fade, first call), `node tools/browser-g1.js [index.html|pbl-single.html]` (popup talks, All agents table, 390 px; needs tools/_t1.json from the franchise snap). FA balance vs main: `SRC=<main src> SEED=21 SNAP=tools/snap/pbl16-commish-s10.json.gz node tools/g7-balance.js 10` (or `MODE=team` for a new 16-team franchise league), then the same on `src`.
G8 moving cap (Dec 17 2026, on by default since G8.11): `SEED=21 NBA=0|1 ON=0|1 node tools/g8-cap.js [seasons]` plays full seasons and prints one JSON (payroll/cap, tax, floor, cash, FA deals; `CAPONLY=1` = cap path only, seconds; MODE=real|slow|off); results in `claude/g8-cap.md` 7b. `node tools/f3-same.js` runs with the cap off (`ECON=1` for on) and must keep its fingerprint.
G7 contract tools (Dec 18 2026): `node tools/g7-check.js` (exceptions made / used / expire, ramps, dead money; `SIM=1` = one PBL season count), `node tools/browser-g7.js` (cap tab, trade note, Pay choice; 1280 + 390). Balance: `SRC=src NBA=1 SEASONS=10 LABEL=x node tools/te-balance.js`; `G7=0 node tools/f3-same.js` must match main.
Fast mode runs (Dec 18 2026): `tools/fastrun.js` plays many seasons with the autopilot fast mode (`autoBegin(L,N,true)`: no play-by-play, trimmed feed), as a library for the long tests below. T1 team building: `SEED=21 [NBA=0 SIZE=16] node tools/t1-teambuild.js 25 out.json` (~25 min NBA), then `node tools/t1-report.js out.json [more.json]` (tables by GM type, team status, coach offense; flags). `T1X=1` = with the wheeler-dealer tune (off in the game). T2 parity: `SEED=21 [NBA=0 SIZE=16] node tools/t2-parity.js 50 out.json` (~25-50 min), then `node tools/t2-report.js out.json "label"`. `node tools/f3-same.js` must match main. Results in `claude/t1-teambuild.md`, `claude/t2-parity.md`.
