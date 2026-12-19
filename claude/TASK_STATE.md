# Hardwood Dynasty: task state (resume here)

Plan: `claude/roadmap.md`. Repo: kenjacinto1028-afk/hardwood-dynasty. Model guide: `claude/model-routing.md`.
(Old NBA-mode v28 steps live in `claude/nba/TASK_STATE.md`; done, don't redo.)

## Roadmap finish (Dec 18 thread): G15+G21, G13, G12, T1, T2
- [x] G15 + G21 living storylines + All-Star snubs (`claude/g15-g21-stories.md`, cache v54)
- [x] G13 league eras + Hall of Fame by era (`claude/g13-eras.md`, cache v55)
- [x] G12 season-end front office report (`claude/g12-fo-report.md`, same PR)
- [x] T1 long team-building test (fast mode) (`claude/t1-teambuild.md`; wheeler-dealer tune `T1X` built, off by default; cache v60)
- [x] T2 50-season parity check (fast mode) (`claude/t2-parity.md`; no tune)

**Rules:** Take the first unchecked step for your model. Do one step, commit (`git add -A && git commit -m "checkpoint: <step>"`), then mark it `[x]` here with a 1-line note (files changed). Never redo a checked step.
Prompt: **"Do the next unchecked step in claude/TASK_STATE.md."**

## T2 Tutorial coverage for G15/G21/G13/G12 (Opus thread, Dec 19 2026)
- [x] T2.1 Tour cards + How it works + season report to-do + foyear/twoeras achievements. Done: pb.js, app.js, league.js; t1-check 10/10, browser-t1 ALL PASS, f3-same = main, cache v59.
- [ ] T2.2 After the long team-building test + 50-season parity check merge: check if they add anything players see.

## Progression fixes (Dec 19 thread "Report player progression")
- [x] P1 Acuff volume scorer + Knueppel shooter (`src/nba-setup.js` NBA_SET + NBA_POT)
- [x] P2 Longer primes (`src/engine.js` PRIME, pickTraj, regStartOf/athStartOf; `src/league.js` LG_GRAV.primeK, NBA_BAL prime/vetK)
- [x] P3 6-season NBA tests, seeds 21/22: 25-29 avg -0.5 -> +0.1 a year; 75+ count 31-39; g14/g11 checks pass

## T1 Tutorial, to-do/goals and achievements for Dec 17+ features (Opus thread, Dec 18 2026)
- [x] T1.1 List of changes since Dec 17 (from CHANGELOG / PRs 66-82) for Kenneth. Posted in the thread.
- [x] T1.2 Achievements: 15 new GM achievements for the new systems (league.js ACH + hooks, display-only, no RNG). Done: league.js T1 block (ACH_T1, achTrade, achSign, gmAchT1, hooks in executeTrade, mvSignPost, callBluff, gmSwitch), app.js counter flag; tools/t1-check.js 8/8.
- [x] T1.3 To-do and goals: new to-do items (staff, cap planner, star watch, GM offers, re-sign rules, FA recap, owner reactions) + owner reactions on the goal bar. Done: app.js todoItems s1k s1l s3g s3h s6j s6k s6l t1a + seen flags in todoTick, goalTracker big-moves line.
- [x] T1.4 Tutorial: GM + coach tour steps for new features, new "What's new" tour (Settings + How it works), How it works "What's new" list. Done: pb.js "new" tour (14 cards, auto once for existing leagues) + GM/coach steps; fx.js What's new button; app.js How it works list; cache v54.
- [x] T1.5 Checks: node check (achievements unlock), f3-same = main, FAST autopilot run, browser test + desktop/phone screenshots. Done: t1-check 8/8, f3-same c6655a71 = main, FAST auto.js same as main (1 old roster fail), a/g17/g22/g18/a2 checks pass, browser-t1 ALL PASS (shots t1/1-6).
- [x] T1.6 Pull main, cover any newly merged roadmap items, cache bump, CHANGELOG, PROGRESS, PR. Done: no roadmap items merged since PR 82; PR open.

## A3 + A9 Draft board autopilot + free agent shortlist (design `claude/a3-a9-draft-fa.md`)
- [x] B.1 (Opus) Design: board check, sim-through rule, 2nd-round settle, director-read shortlist. Doc `claude/a3-a9-draft-fa.md`.
- [x] B.2 (Sonnet) Engine: `autoDraftOn/autoDraftPick/autoDraftSettle`, `faShortlist/faShortBuild`, hooks in finishDraft + startResign; `tools/a3-check.js`.
  - Done: src/league.js A3/A9 block + coachTargets optional director read (`o`); tools/a3-check.js 15/15.
- [x] B.3 (Sonnet, Haiku text) UI: Settings switches, draft controls, shortlist panel + pill + to-do, How it works; `tools/browser-a3.js` + screenshots.
  - Done: src/fx.js switches; src/app.js (Sim draft (staff picks), phase note, draft calls don't stop a staff draft, faShortPanel, Shortlist pill, to-do s6i, help); shortlist fills from plan, then win-now / dev lists; browser-a3 ALL PASS, shots a3/1-4.
- [x] B.4 (Sonnet) Checks: a3-check, a-check, f3-same = main, franchise sim on vs off (trades + payroll).
  - Done: tools/a3-balance.js 2 seeds x 5 seasons: trades 17.8/17.4, 19.4/21.8 (noise), payroll within 0.5%; f3-same b5388519 = main; a3 15/15, a 12/12, a1 9/9. Results in design doc section 6.
- [x] B.5 (Haiku) Cache bump, CHANGELOG, roadmap, PROGRESS, PR.
  - Done: sw v47, CHANGELOG, PROGRESS, roadmap A3/A9 built. PR open for Kenneth.

## A1 Auto lineup and minutes (design `claude/a1-lineup.md`)
- [x] L.1 (Opus) Design: overlap check, rest rule, stale override clean-up. Doc `claude/a1-lineup.md`.
- [x] L.2 (Sonnet) Engine: `autoLineupOn`, `autoLineupFix`, rest rule in `buildSide`, `tools/a1-check.js`.
  - Done: league.js A1 block + hook in autoDay, engine.js buildSide rest rule; tools/a1-check.js 9/9.
- [x] L.3 (Sonnet, Haiku text) UI: Settings switch, lineup panel, chart note, to-do, help.
  - Done: fx.js switch, app.js lineup panel switch + note + locked load setting, chart note, to-do s1f, help; tools/browser-a1.js ALL PASS (screens a1/1-3).
- [x] L.4 (Sonnet) Checks: f3-same, a-check, a6-check, franchise sim on vs off.
  - Done: f3-same b5388519 = main, a-check 12/12, a6-check 11/11, a1-check 9/9, text lint pass; tools/a1-balance.js results in a1-lineup.md section 5.
- [x] L.5 (Haiku) Screenshots, cache, CHANGELOG, PROGRESS, PR.
  - Done: screenshots a1/1-3, sw v46, CHANGELOG, PROGRESS, roadmap. PR open for Kenneth.

## A6 Weekly front office digest (design `claude/a6-digest.md`)
- [x] D.1 (Opus) Design: quiet stops, digest sections, timing. Doc `claude/a6-digest.md`.
- [x] D.2 (Sonnet) Engine: `DGST`, `dgOn/dgReset/dgDue/dgData` in src/league.js, season-start reset; `tools/a6-check.js`.
  - Done: src/league.js A6 block (dgBase resets lazily on a new season, before each sim); tools/a6-check.js 11/11.
- [x] D.3 (Sonnet, Haiku text) UI: Settings switch, quiet offers / injury stops, `digestDialog` replaces sim summary, sim-menu "Open digest", How it works; `tools/browser-a6.js` + screenshots.
  - Done: src/app.js (digestDialog, interruptKind quiet stops, afterRun, Sim ▾ > Front office digest, How it works), src/fx.js switch; tools/browser-a6.js ALL PASS (1280 + 390), shots in project-files/screenshots/a6/.
- [x] D.4 (Sonnet) Checks: a6-check, a-check, f3-same = main, franchise sim stops on vs off.
  - Done: tools/a6-balance.js 5 seasons on vs off: identical trades (17.8) and payroll (163.3), stops 11 -> 10, ~22 digests; f3-same b5388519 = main; a6 11/11, a 12/12. Results in design doc section 5.
- [x] D.5 (Haiku) Cache bump, CHANGELOG, roadmap, PROGRESS, PR.
  - Done: sw v45, CHANGELOG, PROGRESS, roadmap A6 built. PR open for Kenneth.

## A7 + A4 + A5 + A8 + G25 Automation quick wins (done; design `claude/a-quick-wins.md`)
- [x] A.1 (Opus) Design: switches, rules, staff note. Doc `claude/a-quick-wins.md`.
- [x] A.2 (Sonnet) Engine: `AUTO` block in src/league.js (autoRoster, autoTrainSet, callScreen, bigOffer, autoAlert / injAlert, autoDay); hooks in afterDay, faDay end, startNewSeason, srAsk, injuries, trainSync. `tools/a-check.js` 12/12.
- [x] A.3 (Sonnet, Haiku text) UI: Settings > Automation + 3 stops (src/fx.js); alert popup, big-offer stop, G25 to-do items, training switch, Trades call-filter line, How it works (src/app.js). `tools/browser-auto.js` ALL PASS.
- [x] A.4 (Sonnet) a-check 12/12, browser-auto ALL PASS, tools/a-balance.js 2 seeds on vs off (trades avg 22.6 vs 22.2, payroll within 1%), f3-same = main. Results in design doc section 5.
- [x] A.5 (Haiku) Cache v44, CHANGELOG, roadmap, PROGRESS. PR open for Kenneth.

## G11 Minutes shape growth (done; design `claude/g11-growth.md`)
- [x] G11.1 (Opus) Design: role, coach-system fit, summer league growth boost, player page line. Doc `claude/g11-growth.md`.
- [x] G11.2 (Sonnet) Engine: `GROW`, `growthRead`, `growFitGap`, `minKOf` in src/league.js; season-end minK x growth k; summerLeague sets `p.slg`. Diag `tools/g11-diag.js` (mean k 1.014).
- [x] G11.3 (Sonnet) UI: `growLineHtml` player page line "Growth this season" with tooltip + How it works sentence (src/app.js).
- [x] G11.4 (Sonnet) g11-check 6/6, browser-g11 ALL PASS, 10-season balance in design doc section 5, f3-same G11=0 = main.
- [x] G11.5 (Haiku) Cache v43, CHANGELOG, roadmap, PROGRESS. PR open for Kenneth.

## G14 Realistic aging (done; design `claude/g14-aging.md`)
- [x] G14.1 (Opus) Design: aging type from ratings (athletic / balanced / shooter / smart), decline speed + start, AI value. Doc `claude/g14-aging.md`, diag `tools/g14-diag.js`.
- [x] G14.2 (Sonnet, Opus review) Engine: `AGE_STY` + `ageStyle` / `regStartOf` in src/engine.js, progressPlayer / regressYear / nbaRegK hooks, playerTV age cut (src/league.js).
- [x] G14.3 (Sonnet) UI: player page aging type line + How it works (src/app.js); stage labels use regStartOf.
- [x] G14.4 (Sonnet) g14-check 7/7, browser-g14 ALL PASS, diag + 10-season balance in design doc section 5, f3-same G14=0 = main.
- [x] G14.5 (Haiku) Cache v42, CHANGELOG, roadmap, PROGRESS. PR open for Kenneth.

## H1 Blurry ratings mode (current; design `claude/h1-blurry.md`)
- [x] H1.1 (Opus) Design: who is blurred, sd, stats pull, AI reads, text. Doc `claude/h1-blurry.md`.
- [x] H1.2 (Opus engine) src/league.js BLUR block (blurOn, blurProd, blurPull), proFogOn / proSd / proErr / proValK hooks, playerTV AI read, nOvr in news, reveal, hist.rd; src/engine.js newLeague opts.blur.
- [x] H1.3 (Sonnet) UI: setup Ratings choice, ovrB / chgB sweep (history, progression, lists), staff report + stats line, How it works, Settings off switch (src/fx.js).
- [x] H1.4 (Sonnet) tools/h1-check.js 11/11, tools/h1-balance.js on vs off, f3-same = main, tools/browser-h1.js ALL PASS.
- [x] H1.5 (Haiku) Cache v41, CHANGELOG, roadmap, PROGRESS. PR open for Kenneth.

## G7 More contract tools (done; design `claude/g7-contracts.md`)
- [x] G7.1 (Opus) Design: trade exceptions + rising / falling pay. Doc `claude/g7-contracts.md`.
- [x] G7.2 (Sonnet) Trade exceptions engine: make / use / expire, trade checks, AI dumps + contender buys.
  - Done: src/league.js TPE block (tpeList, bandX, tpePre / tpePost), tradeCheck / tradeCheck3 / executeTrade(3), salaryDump (tpeTake), contenderBuy (viaTpe).
- [x] G7.3 (Sonnet) Rising / falling pay engine: schedule at signing, season sync, AI choice, player ask, kicker fix.
  - Done: src/league.js RAMP block (rampSched, rampSync, rampAI, rampMult), signContract, negotiate fit + ex.ramp, clauseMult, release per-year dead money, cashPayroll respects dead `from`, applyKicker scales schedules.
- [x] G7.4 (Sonnet + Haiku text) UI: exceptions on the cap page + trade screen, Pay choice in talks, contract pills, How it works.
  - Done: src/app.js tpeBlock, tpeUseNote, Pay select (neg-ramp) with yearly amounts, rising / falling flag + tooltip, How it works section. tools/browser-g7.js ALL PASS (1280 + 390), screenshots project-files/screenshots/g7/.
- [x] G7.5 (Sonnet) `tools/g7-check.js` + 10-season balance NBA + PBL vs main + quick tests.
  - Done: g7-check 12/12; balance in design doc section 4 (NBA +6% trades, PBL +3%, payroll within 1%); f3-same G7=0 = main; text lint PASS.
- [x] G7.6 (Haiku) Text review, cache bump, CHANGELOG, roadmap. Done: sw.js v40, CHANGELOG G7, roadmap G7 built. PR open for Kenneth.
- [x] G7.7 (Sonnet) Contract-year raise (Kenneth Dec 18): cyrScan / cyrMult in src/league.js, cyrPill + How it works in src/app.js, g7-check 14/14, balance in design doc section 5.

## G6 New players need time to gel (current; design `claude/g6-gel.md`)
- [x] G6.1 (Opus) Design: gel progress per player, mentors / egos / friends, camp head start, engine form penalty. Doc `claude/g6-gel.md`.
- [x] G6.2 (Opus engine) `GEL` + `gelStart` / `gelSpeed` / `gelTick` in src/league.js, join hooks, engine form + progress.
  - Done: src/league.js (GEL block near frChem; hooks in addToTeam, executeTrade move, executeTrade3, expansion), src/engine.js (buildSide form, applyGame gelTick), tools/g6-check.js 8/8, tools/g6-balance.js, f3-same GEL=0 switch.
- [x] G6.3 (Sonnet) UI: roster pill, player page line, chemistry panel newcomers, trade / sign line, live commentary, How it works. Done: src/app.js (gelPill, gelLine, gelBlock, gelNewsLine, gelSay, How it works), tools/browser-g6.js; index.html loads src so no rebuild.
- [x] G6.4 (Sonnet) `tools/g6-check.js` + `tools/g6-balance.js` (on vs off, 2 seeds) + f3-same + quick tests.
  - Done: g6-check 8/8, balance 2 seeds x 10 seasons on/off (results in design doc), f3-same GEL=0 = main.
- [x] G6.5 (Haiku) Review text, cache bump, CHANGELOG, roadmap. Done: "settling" text in How it works tightened (camp, returning, rookies), cache v39, CHANGELOG G6, roadmap G6 built; lint + node check + g6-check 8/8 pass.

## G5 Quiet vs public shopping (current; design `claude/g5-shopping.md`)
- [x] G5.1 (Opus) Design: quiet (3 teams, small price/mood hit, leak risk) vs public (today). Doc `claude/g5-shopping.md`.
- [x] G5.2 (Opus engine) `SHOP` helpers + hooks in market, calls, price, rumors, morale (src/league.js).
- [x] G5.3 (Sonnet) UI: Shop asks Quiet or Public; pills; block table mode switch; How it works.
  - Done: src/app.js `shopPill`, `shopAsk`, Go public (`data-shoppub`), How it works text.
- [x] G5.4 (Sonnet) Check `tools/g5-check.js` + balance (no extra trades) + quick tests.
  - Done: g5-check 3 seeds (results in design doc), browser-g5 ALL PASS, g10-check runs, text lint PASS.
- [x] G5.5 (Haiku) Text review, cache bump, CHANGELOG, roadmap.
  - Done: sw.js v37, CHANGELOG, roadmap. PR open for Kenneth.

## G10 Star trades + pick deals (current; design `claude/g10-star-trades.md`; Kenneth approved 1-4, 6, 7, 9 on Dec 18)
- [x] G10.1 (Opus) Design + diagnostic: why stars never move (all 80+ protected; builder can't reach star value / salary). Doc `claude/g10-star-trades.md`.
- [x] G10.2 (Opus) Star context `starOut` + trade requests with preferred teams + pressure; won't re-sign; timeline mismatch.
- [x] G10.3 (Opus) Consolidation builder `starPkg` + star markets / routes use it.
- [x] G10.4 (Sonnet) Protected picks + swaps: AI protects more, fine-tunes deals with protection, swap counter for you.
- [x] G10.5 (Sonnet) Sign-and-trade: player-chosen exits, apron rule, salary match.
- [x] G10.6 (Sonnet + Haiku text) Trade grades fix (F1.4 bug) + media / fan / player reactions + grade pills.
- [x] G10.7 (Sonnet) UI: asked-out / won't re-sign pills, star watch, How it works.
- [x] G10.8 (Opus tune) 20-season NBA balance test (star trades per season), PBL check, quick tests, cache bump, CHANGELOG, roadmap (5 + 8 as future ideas).
  - Done: src/league.js (SR, starOut, srAsk, swSay, tmlCheck, starWeek, starPkg, protTune, sntTry, swap counter, grades fix, feed grades), src/app.js (srPill, grPill, Star watch, How it works), tools/g10-check.js, tools/browser-g10.js (ALL PASS), te-balance G10 line. NBA 20 seasons: 80+ moved 1.4/season (was 0.1). sw.js v36. Results in design doc section 12.

## F4 Cleanup (done)
- [x] F4.1 (Haiku) Delete `archive/`. First check nothing in `index.html`, `src/` or `tools/` loads a file from it (search for "archive"). If something does, stop and note it here.
  - Done: `archive/` removed (21 MB). Nothing loaded it; only old code comments in league.js/engine.js named archive/notes docs.
- [x] F4.2 (Haiku) Move the old version-by-version change log out of `README.md` into a new `CHANGELOG.md` (newest first, text unchanged).
  - Done: 111 version sections + old "Updating" notes moved to `CHANGELOG.md`, sorted newest first; README.md now 30 lines.
- [x] F4.3 (Haiku) Rewrite `README.md` short (~1 page): what the game is, how to run it, modes, where tests are, link to `CHANGELOG.md`. Only current facts.
  - Done: README.md rewritten (~55 lines): game, leagues + 5 modes, how to run, code map, tests, plan links.
- [x] F4.4 (Sonnet) Run quick tests (per `TESTING.md`, e.g. `node tools/t27.js`, `t266.js`, `t265.js`, `m265.js`). Bump the cache version in `sw.js`. Add a "Cleanup" entry to `CHANGELOG.md`. Note results here.
  - Done: t27 69/71, t266 23/24, t265 27/27, m265 7/7 (3 fails also on main: t27 star decline yr1 + Tatum advanced, t266 R5 ask-out). sw.js cache v29; CHANGELOG Cleanup entry.

## F3 Speed (done Dec 17; PR open)
Targets: game opens in under 3 s on a phone; one NBA season sims in under 30 s. Results go in `claude/f3-speed.md`.
- [x] F3.1 (Sonnet) Measure: file sizes (raw + gzip), startup time in headless Chromium (desktop + phone: 4x slower CPU, fast-4G network), one-season sim time for NBA and 16-team PBL in Node. Write a "Before" table to `claude/f3-speed.md`. Script: `tools/f3-measure.js`.
  - Done: `tools/f3-measure.js`, `claude/f3-speed.md`. Start 4.6 MB (1.4 MB gz); phone open 1.7 s fast-4G / 7.4 s slow-4G; NBA season 122 s (regular 65, offseason 55); PBL 25 s.
- [x] F3.2 (Opus) Profile one NBA season (`node --cpu-prof`). List the top 10 slow functions and a fix plan in `claude/f3-speed.md`.
  - Done: AI trade search = 85 of 125 s (fit/slD caches miss outside games, roster re-sorts). Plan in `claude/f3-speed.md`.
- [x] F3.3 (Sonnet) Lazy-load: stop blocking the first screen on big files nobody needs yet (NBA history, career / fantasy / coach modes, etc). Load them in the background or when first needed. Check nothing breaks on start, NBA new league, load save, each mode.
  - Done: nba-history.js loads in the background (`src/app.js` HX_READY, removed from `index.html`); phone slow-4G 7.4 -> 6.3 s. New check `tools/browser-f3.js` all pass.
- [x] F3.4 (Sonnet -> Opus review) Sim speed fixes from the F3.2 plan. Same results for the same seed where possible; run quick tests (t27, t266, t265, m265) and compare season stats.
  - Done: NBA season 122 -> 54 s, identical results (`tools/f3-same.js`). Changes in `src/engine.js` (engTick, fit cache, usage0, stRows) and `src/league.js` (byValue, aiTradeRound memo, fitCheck). Tests unchanged.
- [x] F3.5 (Sonnet -> Haiku review) Bump `sw.js` cache, re-run F3.1 measures ("After" table), phone-size browser check (start, new NBA league, sim a week, open each mode). CHANGELOG entry.
  - Done: sw.js v30; After table in `claude/f3-speed.md`; `tools/browser-f3.js` all pass (index + single file); CHANGELOG + TESTING.md notes.

## F1 GM AI (done Dec 17; PR open; design `claude/f1-gm-ai.md`)
- [x] F1.1 (Opus) Design: GM types, grudges, status by type, player/coach fit, contract-year boost; H1 hidden-ratings mode added to roadmap.
- [x] F1.2 (Opus) GM type + grudge trait on `t.fo` (old saves lazily), contract-year roll + engine boost.
  - Done: `GM_TYPE`, `gmTypeFill`, `gmType`, `cyRoll`, `cyOn` (league.js); engine form boost; check `tools/f1-check.js` (~26% of eligible get the boost).
- [x] F1.3 (Opus) Status by GM type (`blendStatus`, `computeModes`).
  - Done: wheeler-dealers never tank (retool instead, news `st.wheeler`), rarely rebuild; star chasers tank less, push more. 4-season PBL: 0 wheeler tanks.
- [x] F1.4 (Opus) Team grudges (sources, fade) + trades by type and grudge.
  - Done: `addTeamGrudge`, `teamGrudgeSeason` (trade regret a season later, fade), `faStole`; `dealView` + `aiTradeAttempt0` read grudges and GM type; news keys `gr.*` (engine.js). Trade records keep `ov`.
- [x] F1.5 (Sonnet) Free agency + coach hire by GM type.
  - Done: `gmFaMult` (star chasers +8% on 76+, win-now +5% on vets, rebuilders +5% young / -8% 30+, contract-year +5% for win-now / star) in `faRound`; `coachPickScore` used by AI coach hires.
- [x] F1.6 (Sonnet) UI: type chip, GM page, grudges, Front offices table, contract-year tag.
  - Done (app.js `foChip`, `grudgeRows`, `foTable`, `cyPill`; styles.css): Standings > Front offices (sortable), Grudge vs you pill, grudges on office tab + GM page, Contract year pill. Check `tools/browser-f1.js` ALL PASS (1300 + 390).
- [x] F1.7 (Haiku) News / quotes text.
  - Done: `st.wheeler`, `gr.*`, `cy.news` (engine.js), `cyNews` weekly; How it works section "GM personalities and grudges". Text lint PASS.
- [x] F1.8 (Sonnet -> Opus review) 10-season balance test, speed re-check, cache bump, CHANGELOG, notes for Kenneth.
  - Done: results in CHANGELOG + `claude/f1-notes.md`; sw.js v31. F1 done; F2 waits for Kenneth's notes review.

## F2 Live game (current; design `claude/f2-live-game.md`)
- [x] F2.1 (Opus) Design: hot / cold hand, energy, crowd, clutch pressure, 3 new plays, huddle screen, court scenes, text, checks.
  - Done: `claude/f2-live-game.md`.
- [x] F2.2 (Opus) Engine: heat, energy, crowd, clutch pressure + log flags (h k w C) in `playGameG`; `heatOf` / `enOf`.
  - Done: `F2` consts, `heatOf` / `enOf` / `enCost` (engine.js); g.hh / g.en live on each side; tool `tools/f2-stats.js`. PBL season: FG .477 -> .477, ppg 107.4 -> 107.0; hot 3.3% / cold 2.4% of shots; tired 0.3%. Speed same.
- [x] F2.3 (Sonnet) New plays slip / flare / drag + alley-oop / step-back shot names.
  - Done: src/engine.js (PLAYS/PLAY_KEYS/PB_SYS/PF/PF_REF/COV_FX/COV_OFF/PLUR/adjustD/drag shooter/SN alley-oop+step-back), src/court.js PLAY_N; stats FG 0.478 3P 0.366 3PA/FGA 0.376 ppg 107.5 TOV 14.3.
- [x] F2.4 (Sonnet) Huddle screen (replaces `cgPanel` selects) + pause setting + `tools/browser-f2.js`.
  - Done: huddle overlay (cgPanel rewrite, tap-swap cards, suggested subs, pause setting t.cgPause), CSS, tools/browser-f2.js 37/37 pass.
- [x] F2.5 (Sonnet) Court scenes: new plays, alley-oop, hot / cold / tired dots, clutch banner, huddle.
  - Done: court.js scenes for slip / flare / drag, alley-oop lob arc, hot / cold rings + tired fade (app.js lends courtStatus), CLUTCH banner + pulsing border, crowd shake, caller-team huddle; browser-f2 check added.
- [x] F2.6 (Haiku) Commentary text + lint.
  - Done: pbp.hot/cold/crowd/clutch expanded to 5 variants each, added pbp.tired (5 variants, {name}); slip/flare/drag play names already read correctly; node --check and lint-v30-text.js pass.
- [x] F2.7 (Sonnet -> Opus review) Stat + speed check vs main, browser checks, cache bump, CHANGELOG. Done: numbers in `claude/f2-live-game.md` ## Results (F2.7); Opus to review. (`claude/f2-notes.md` not written.)

## F2.8 Polish (Kenneth approved all 9, Dec 17)
- [x] F2.8a (Opus) Hot / cold more often (hot 0.8, cold -1.0), hot bonus 0.015, AI subs out gassed players (`inTrouble`, F2.gas 58).
  - Done: engine.js. PBL s21 / s22: FG .479 / .477, ppg 107.5 / 107.2; hot 5.8% / cold 4.8% of shots; hot FG = normal FG.
- [x] F2.8b (Sonnet) Pause setting on Settings page; energy + hot / cold in box score and player game log; clutch season stat + rating; hot tip text. Done: Settings toggle (fx.js, synced with huddle checkbox), game.f2 = {id:[minEnergy,hot1/cold-1]} stored for logged games (engine, storage only; stats unchanged), box score markers + Low energy pill, p.stats.cl already accumulated so added Clutch line + rating on player page (no leaders table), hot/tired/clutch tip in huddle and How it works. Player game log skipped. browser-f2 47/47, browser-p2 81/81.
- [x] F2.8c (Haiku) More commentary for slip / flare / drag / alley-oop; phone review of the huddle (390 px screenshots). Done: commentary in e047816; phone review: huddle buttons and lineup selects raised to 40-44 px tap height (styles.css end, phone only), browser-f2 47/47, no sideways overflow. Notes button overlaps box-score rows (not changed).
- [x] F2.8d (Sonnet -> Opus review) 10-season balance test (minutes, scoring, star usage) vs main. Done: PBL16 snapshot, SEED=21, 10 seasons each on src-main and src; league FG% 47.5/47.6, 3P% 35.9/36.2, ppg 104.5/104.7, pace 95.4/95.2, scoring leader 29.5/30.0, top PER 33.2/32.8, injuries 248/247, starter mpg 27.3/27.2; all within seed noise, no tuning. Table in claude/f2-live-game.md ("10-season check (F2.8d)"). Opus review: same as main within noise; playoff-minute gap is noise (top-10 min per playoff game swings 45-85 by season). Playoffs now rest gassed players later (F2.gasPo 45).

## G1 + G2 Talks + agents (current; design `claude/g1-g2-talks-agents.md`)
- [x] G.1 (Opus) Design: counters with a hidden floor, patience, walk-away, deadlines, bluffs, loyal discount, trade leverage; solo agents, agencies, relationship with you.
  - Done: `claude/g1-g2-talks-agents.md`.
- [x] G.2 (Sonnet) Solo kind, agencies (`L.firms`), new agent counts, old-save upgrade (`L.g2`); remove unused `negExtrasOld` / `payIncentivesOld`.
  - Done: src/league.js (solo kind, firms, `L.g2` migration, removed payIncentivesOld), src/app.js (negLabels solo, removed negExtrasOld), tools/g2-agents.js. PBL 2/4/4/9/16 + 16 firms (3 big); NBA 3/7/8/16/30 + 28 firms (4 big).
- [x] G.3 (Sonnet) Relationship `a.rel` / `a.hist`, events (promises, `L.agSign` weekly scan), firm spill, offseason fade, ask effects, first call. Done: agRel/agBump/agScan/agFirstCall in league.js, tools/g3-rel.js.
- [x] G.4 (Opus) Talks in `negotiate` (user only): counter gap, patience, walk-away, deadline, bluff + call, loyal tenure discount, leverage. Check `tools/g1-check.js`.
  - Done: src/league.js (`p.tk`, `tkOf`/`tkCounter`/`talkState`/`callBluff`/`tkGone`, faTalk at counter, faBids rival); `tools/g1-check.js` 14/14 (commissioner season identical, quotes unchanged); t265 26/27, m265 6/7 as before.
- [x] G.5 (Sonnet) Popup UI (counter, patience, deadline, log, bluff box), agent page + All agents table, `tools/browser-g1.js`.
  - Done: talks strip (counter, patience, deadline, log, bluff box, walk-away) in negotiatePanel; agent page firm/relationship/history + All agents table in src/app.js; `tools/browser-g1.js` 41/41; shots in screenshots/g1/.
- [x] G.6 (Haiku) Agent lines (variants), How it works, text lint. Done: 30 talk.* variant keys (4 wordings each, lint-checked), "Asking about" line removed, Agents paragraph rewritten (166 words).
- [x] G.7 (Sonnet -> Opus review) 10-season FA balance test vs main, speed, cache bump, CHANGELOG, notes for Kenneth. Done: results in `claude/g1-g2-talks-agents.md` "Results (G.7)", all within noise except biggest-deal size (+5 to +18%, seed noise?); g1-check now 16/16 incl. summer FA; sw.js v33. Opus reviewed: AI/quote paths identical (g1-check 17/17); biggest-deal swing is seed noise (solo agents change the random draws)..
- [x] G.8 (Sonnet) Preferred destinations (Kenneth Dec 17): `prefDest`/`oppAppeal` in `src/league.js` (OPP flag), appeal +3-7% in faRound, label, 'opportunity' signing reason and rumor; `tools/g8-pref.js`.

## G8 Moving cap (design `claude/g8-cap.md`)
- [x] G8.1 (Opus) Design: growth model, constants list, cap-share value, hooks, save upgrade, UI, test plan.
  - Done: `claude/g8-cap.md` (no code changed).
- [x] G8.2 (Opus) Econ core: `ECON`, `L.econ`, `econInit`, `capRoll` (growth, flat years, TV deals, smoothing, spree), `capSync`, `capProj`, `mk/rk`, settings mode, old-save upgrade. `tools/g8-cap.js` prints the cap path only. `ECON.on=false` same results (f3-same).
  - Done: src/league.js (ECON_BASE, ECON, econInit/capRoll/capSync/capProj/econMode, hooks in migrateLeague, startNewSeason, startOffseason), engine.js (season-done capSync, newLeague opts.econ), tools/g8-cap.js. f3-same identical (b3b8d46d); cap path ~4.2-5.5%/yr, x2.2-2.8 in 20 seasons. ECON.on=false until G8.11.
- [x] G8.3 (Sonnet) Season-aware rules: `taxFor` by season, `futFits/futRoom/capProjection/extFits` on `capProj`, `maxFor(p, s)` for extensions, `demandCtx` next season, `closeSeasonFinance` with season S numbers, holdouts.
  - Done: league.js only. `taxFor(s)` uses `capProj(tax)`; `futFits/futRoom/capProjection` on `capProj`; `maxFor(p, cap)` / `maxForTeam(L,p,tid,cap)` (extensions pass `capProj(L,x0)`); `demandCtx` proj uses next season's cap/tax/MLE (b2Ceiling x cap ratio); `capSync(L, s)` + startOffseason syncs to season S around `closeSeasonFinance`. Holdouts unchanged (deal starts now, current CAP). f3-same b3b8d46d identical; 4 ECON.on seasons run clean.
- [x] G8.4 (Sonnet) Scale cap rules (list 2A): rookie scale PBL + NBA, tax brackets, trade bands, cash in trades, $ thresholds, FLOOR_FILL, taxTolerance; app.js `money(5|10)` texts; fix app.js 5021 / 1660.
  - Done: league.js, career.js, app.js. Rules x capK via `mk()`: rookieScale, tax brackets, salaryBand, `cashMax()` (was CASH_MAX; CASH_PTS /CAPK), $ thresholds (1.5 min, homegrown/relief 10, payTag, incentives, news), ASK_REL.u60 / FLOOR_FILL minGap,plus,lowMax as getters, taxTolerance $ part; app.js money(mk(5|10)), hard cap text -> APRON, finCharts legend. Left for G8.5: cash 40/80 thresholds, owner loss text. f3-same b3b8d46d.
- [x] G8.5 (Sonnet) Scale team money (list 2B): media ×medK, tickets (incl. hand-set price), merch, sponsors, staff / coach / scout pay, cash caps, owner thresholds, career endorsements; `finHist` rows store capK / revK.
  - Done: league.js, career-biz.js. New global `BASEK` + `bk()` (capSync sets it): tickets, merch, jerseys, sponsors, star power use baseK (non-media); staff budget/coach pay/scout pay/SCOUT_LV cost, cash caps, owner thresholds/loss limits/wealth, endorsements use revK (`rk`). Hand-set price grows by baseK in `capRoll`. `finHist` rows have capK/revK. f3-same b3b8d46d. ECON.on 20 seasons PBL16: cap 150->~400, avg payroll tracks, min cash never below 22, 1 team over tax once. Quick tests: t27 70/71, t266 22/24 (R5 + SF potential; SF also fails without G8.5), t265 26/27 and m265 6/7 (foSummary test expects styleLabel, which foSummary no longer returns: stale test, not G8).
- [x] G8.6 (Opus) Cap-share value: `capShareOf`, `shareSurplus` into `playerTV` and `payTag`; player option decision in shares.
  - Done: league.js. `capShareOf(L,p,s0)`, `shareSurplus(L,p,yl)` (playerTV), `payTag(L,p)` on average share, PO decision `mval/CAP vs amt/capProj(S+1)`. Real sched/ext amounts even with ECON off: new f3-same b3b8d46d -> 0030d425; AI trades 4 NBA seeds 174 -> 167 (-4%). ECON.on 4 PBL seasons clean (~50 trades/season, no NaN). t27 70/71 (unchanged).
- [x] G8.7 (Opus) Contracts (after G1+G2 merge): `capTermK` in `negotiate` termMult (`PSH.k`, agent hook), `capBetYrs` in `faRound`, `startResign`, AI extensions.
  - Done: league.js. `PSH`, `capTermK` in `needAt` (per year; agent `psh` tough 0.8 / loyal 0.3), `capBetYrs` (star/win-now +1 through a TV step, 31+ -1 when flat) in faRound, startResign, extensionDeadline. f3-same 0030d425 unchanged (ECON off); ECON on 4-yr ask x1.05 before a spree.
- [x] G8.7b (Opus) Players bet on the cap (4b): `capBetPref` (short deal to hit FA in the jump summer vs long safe deal), agent `bet` style, counters ask more for the long deal or a player option, AI teams keep room for the jump summer.
  - Done: league.js, engine.js (`neg.capBet`, `talk.capBet`), tools/g8-bet.js. `capBetPref`, `CBET`, agent `bet`, TV announced 3 seasons ahead (was 2). PBL 16, 6 seasons, ECON on (deals of 70+ <=28 ending at the jump year): 2 summers before 9/17 vs other summers 3/24; bets off 2/16. User talks: prefers short deal, 4-yr ask +9% (PO 4-yr = 3-yr price). f3-same 0030d425. t27 70/71, g1-check 16/17 (the season-identical check has failed since G8.6, same on fb6460e).
- [x] G8.8 (Sonnet) Events: TV deal announcement / start, spree summer, flat year news (keys `econ.*`); one-time old-save note.
  - Done: league.js `capNews` (called at end of `capRoll`, once each via `E.nw`), econInit old-save note, `news.capBet` in faRound for 75+ short bet deals; engine.js keys `news.tvAnn/tvStart/tvSpree/flat/capBet` (cat league). f3-same 0030d425.
- [x] G8.9 (Sonnet) UI: `pctCap` next to salaries (6 places), league page cap history panel + chart, moving lines in `finCharts`, projected cap in Planning, Settings growth mode + "today's dollars" toggle (`moneyT`); browser check `tools/browser-g8.js`.
  - Done: app.js (`pctCap`, `moneyT`, `capPanel` on Teams page, per-season cap/tax/apron lines in `finCharts`, Planning + 5-year cap tab per-year cap/tax), fx.js Settings (growth mode, today's dollars = `L.moneyT`), tools/browser-g8.js 18/18 (desktop + 390px), shots in screenshots/g8/. g1-check 'season identical' compares current src (OPP.on=false) with `git archive 0ffc161` (pre-G1), no stored baseline: G8.6 broke it on purpose; left as is. Career earnings/records not in today's dollars yet.
- [x] G8.10 (Haiku) Text: news variants, How it works "Moving cap" section, tooltips; text lint.
  - Done: engine.js (news.tvAnn/tvStart/tvSpree/flat/capBet now 3 wordings, talk.capBet 4; keys are news.* and talk.*, no econ.* keys exist), app.js (Moving cap section after Salary cap help, pctCap title), fx.js (growth option titles). lint-v30-text PASS, node --check ok. Browser check not run.
- [x] G8.11 (Sonnet -> Opus review) Run the 20-season balance test (section 7), write the results here, Opus tunes `ECON` / `PSH.k` / the 0.09 weight until all pass.
  - Done: league.js (capSync to this season in startNewSeason = main fix; ownerLimit revenue in today's money; AI FA/re-sign capTermK + bet premium/PO; extensions in start-season money; drops rarer; `ECON.on=true`, v1 saves re-roll next season, 'fixed' label in app.js), f3-same runs cap off (0030d425), g8-cap tool per-season max. Payroll/cap PBL -2%, NBA -4.5%; under floor 0.5/0.3; NBA over-tax 4.0 vs 7.4 justified (g8-cap.md 7b). PSH.k / 0.09 unchanged. t27 70/71, browser-g8 18/18.
- [x] G8.12 (Sonnet -> Haiku review) Quick tests (t27, t266, t265, m265), browser checks, `sw.js` bump, CHANGELOG, notes for Kenneth.
  - Done: t27 70/71, t266 23/24, t265 26/27, m265 6/7 (all known); browser-g8 18/18, browser-f3 all pass; shots g8/1-4 refreshed + 5-star-short-deal; sw v34; CHANGELOG, PROGRESS; removed tools/g8-bet.js (g8-cap.js covers it); notes in g8-cap.md section 9.
- [x] G8.13 (Opus, Kenneth) Real NBA cap rules: growth ~6.5%/yr, every year <= +10% (2023 CBA), TV deals = 2-5 seasons at +10% (spree removed).
  - Done: league.js (`ECON`, `capRoll`, `capProj`, `capBetPref`, capNews), engine.js (tvAnn, tvSpree removed), app.js (cap panel, Moving cap help), fx.js, g8-cap.md 1/7/7b/9, CHANGELOG, tools. PBL payroll/cap -3.8%, NBA -4.6%, floor 0.49/0.09, NBA tax 3.4, bets 57%/56% (31%/0% off). f3-same 0030d425; t27 70/71 (Tatum TS fail also on HEAD); browser-g8 pass.

## G3 + G9 New trade engine (design `claude/g3-g9-trade-engine.md`)
- [x] TE.1 (Opus) Design. Done: `claude/g3-g9-trade-engine.md`.
- [x] TE.2 (Sonnet) `TE` constants + `TE.on`, team value `teValueK` in `playerTV` (coach fit, GM taste, wish match, relationship, money weight), `t.te` plan: wants / sells (TE1), heat + pressure (TE2), calendar `teCal` (TE5), GM relationships `L.gmRel` in `pairKeep` (TE7). Tool `tools/te-check.js` prints plans for one league. DONE: src/league.js (TE, moneyK, teValueK, tePlan, teRefresh, teCal, gmRelOf/gmRelAdd/gmRelFade/gmRelReset, hooks in playerTV/pairKeep/executeTrade/teamGrudgeSeason/gmTakeOver/computeModes/startFA/afterDay/faDay), tools/te-check.js; node --check ok, te-check no NaN, f3-same with TE.on=false FINGERPRINT 0030d425876f9dca21d2a50456b195fa == baseline.
- [x] TE.3 (Sonnet) Engine loop `teDay` (no quota, routes from wants/sells, soft brakes), `planScore` gate (TE3), star bar + smaller noise, `teReturn` no-trades-for-nothing on every builder incl. salaryDump / floorAbsorb / capClear, `tr.rsn` reasons on every AI trade. DONE: `teDay` loop (routes want/sell/cap/picks/arch, brakes, TE.rate 1.2), `planScore`/`teGate` (star bar 1.08 + noise +/-3% via dealNoise param), `teReturn`/`teFix` (TE_CNT.nothing=0), `tr.rsn`; builders got optional target/forceA params; hooks in day loop, deadline, FA day, floorFill, capClear, sntOffers, draft, offers. tools/te-run.js: PBL16 ~20 trades/season, 0-1 zero-trade teams, f3-same TE.on=false fingerprint unchanged, t27 70/71.
- [x] TE.4 (Sonnet) Trade market + bidding wars `L.tmk` (TE4) incl. rumors and your block. DONE: teMarket/L.tmk (open on sells w>=.6 / asked out / your block 65+, bids via aiTradeAttempt target, ask +4%/bidder max 15%, one raise, close 4-10 days/deadline/FA10, winner through teOK with 'won a bidding war' rsn, cooldown 20d), marketFor(L,pid), evaluateUserTrade must beat max(ask, topV*1.02), user block bids = simultaneous L.offers (o.mkt, o.best), TE_CNT.mkt. Also: fallback reason now plain words (teGotPlain), short reason leads the trade news line. PBL16 ~13 markets opened/season, 1-2 won; f3-same TE-off fingerprint unchanged.
- [x] TE.5 (Sonnet) Haggling in `evaluateUserTrade` (patience, lowball, counters, hang-up) + AI calls you with a reason (TE6). DONE: L.ttk talks in evaluateUserTrade (patience by GM type, lowball -30 / miss -10 / repeat -15, hang-up 1 week or 3 FA days, weekly reset; res.talk, res.why, res.counter={give,get,txt,kind} add/remove/protect by GM type, wheeler+steady meet 30% of the gap via ttk.cnt.slack; old ok/msg/suggest kept); teOffers replaces the flat AI-call chance (offers from teams whose wants match your players, o.ask text, heat x teCal); tools/te-talk.js scripted transcript. ~17 offers/season; fingerprint unchanged.
- [x] TE.6 (Sonnet) Leverage asks (traded-for expiring player asks more, user + AI). DONE: leverage: teLev/levOf (p.exT this season or last summer, still on team, <=1 yr left) -> ask +5% (also on quotes and without agents), gap +0.02, talk.lev line (4 wordings, engine.js) in talk state (talk.lev) and quote.lev; AI re-sign keep price +5% and want +0.06; te-talk shows 33.5 -> 35.2 (+5.1%). Fingerprint unchanged, t27 70/71.
- [x] TE.7 (Sonnet -> Haiku text) UI: reasons in news / trade log / offers, market panel, counter button, GM patience, trade partners; text variants; browser check. DONE: GM-speech reasons, Why column + filter, offers w/ bidding-war groups, Market tab, GM box + patience + Accept counter, team Looking-for/Willing-to-move, leverage line, help; shop offers; browser-te.js passes at 1280/390.
- [x] TE.8 (Sonnet -> Opus tune) 20-season balance test `tools/te-balance.js` (NBA + PBL16), tune `TE.rate` etc. to targets in design section 13.
  - Done: tools/te-balance.js; results + tuning in design section 14 (NBA 51 trades/season, PBL 34, 0 trades for nothing, 100% with reasons). Haiku review: 15 fixes (b25375f).
- [x] TE.9 (Haiku review) Quick tests, cache bump, CHANGELOG, PROGRESS, notes for Kenneth, PR.
  - Done: browser-te pass, t27 70/71, f3-same TE-off identical, sw v35, CHANGELOG, PROGRESS, PR opened.

## G3-G9 GM realism (later, order in roadmap)
- [x] G3 + G9 New trade engine: see section below
- [x] G5 Quiet vs public shopping (PR 65)
- [x] G4 Coach has a say: see section below
- [x] G6 New players need time to gel (with or after F2)
- [x] G7 More contract tools (PR 69)

## New ideas (Kenneth approved Dec 18; order in roadmap, after G6, G7, H1)
- [x] G14 (Sonnet, Opus review) Realistic aging by player type (PR 71 merged)
- [x] G11 (Opus design, Sonnet) Minutes shape growth + summer league boost (PR 72 merged)
- [x] A7 + A4 + A5 + A8 (Sonnet) Auto roster fill, smart sim stops, trade call filter, coach runs training; G25 (Haiku) to-do list
- [x] A6 (Haiku) Weekly front office digest
- [x] A1 (Sonnet) Auto lineup and minutes
- [x] A3 + A9 (Sonnet) Draft board autopilot + free agent shortlist
- [x] G19 + G20 (Opus, Sonnet) Draft night deals + free agency grades; G24 (Sonnet) expansion draft (design `claude/g19-g20-g24.md`)
  - [x] G19.1 (Opus) Design. Done: `claude/g19-g20-g24.md`, `tools/g19-balance.js` (baseline runs).
  - [x] G19.2 (Opus) Engine: trade down / trade out, swaps + protections in draft deals, your pick offers. Done: league.js DN, dnFill, tradeDownOffer, tradeOutOffer, draftTrades, teGate dnPrem.
  - [x] G20.1 (Sonnet) Engine: `faGrade`, `faRecap`. Done: FAG, faGrade, faRecapMake (mvSignPre/Post).
  - [x] G24.1 (Sonnet) Engine: expansion protect / pick by team value. Done: XG, xpnKeepV, xpnTakeV, xpnWhy.
  - [x] G19.3 (Sonnet, Haiku text) UI: draft deals panel, grade pills, day-1 recap, expansion why, help
  - [x] G19.4 (Sonnet -> Haiku review) Checks: g19-check, balance on vs off (trades + payroll), browser screenshots
  - [x] G19.5 (Haiku) Cache, CHANGELOG, PROGRESS, PR
- [x] G16 (Sonnet) 3-year cap planner. Done: league.js CPL/capPlan/cplEst/cplPicks, app.js capPlanPanel (Salary cap tab), tools/g16-check.js 12/12, browser-g16 ALL PASS, f3-same = main. Doc `claude/g16-planner.md`.
- [x] A2 (Opus) Auto re-sign rules. Done: league.js RSR/rsRules/rsRuleWhy/autoResign (hook in startResign), app.js rsPanel + rsRulesHtml (FA overview), fx.js switch + rules; tools/a2-check.js 12/12, browser-a2 ALL PASS, a2-balance 2 seeds. Doc `claude/a2-resign-rules.md`.
- [x] G18 (Opus) Staff that matters. Done: engine.js STAFF/staffQ (medFactor, injury rate, regressYear tk), league.js staff block (staffSetup/Pool/Hire/Year/AvgSet, ascK, ascSlotK, staffCost), app.js staffPanel + How it works; tools/g18-check.js 12/12, browser-g18 ALL PASS, g18-balance 4 seeds. Doc `claude/g18-staff.md`.
- [x] G22 (Opus) Owner reacts to big moves. Done: league.js OWNX/ownerReact/ownerTradeReact/ownerSignReact/ownerSreqReact + hooks (executeTrade, mvSignPost, srAsk, csQuit, coach out, csSummer rift), ownerReview hist.mv; app.js ownerMovesHtml + help; tools/g22-check.js 9/9, browser-g22 ALL PASS, g22-balance 2 seeds. Doc `claude/g22-owner-moves.md`.
- [x] G17 (Opus) GM career mode + G23 (Opus, Sonnet) coach mode trust both ways. Done: league.js GMC/gmPoach (end of ownerReview)/gmSwitch/gmStay, G23 hooks in refreshTradeStatus/tePlan/executeTrade; app.js gmOffersDialog + careerNote + help; coach-mode.js CMT/cmGmK/cmTrustWeek/cmSetKeep/cmSetAsk/cmTradeSeen/cmSummerTrust + 'You and your GM' panel; tools/g17-check.js 17/17, browser-g17 ALL PASS, g17-balance. Doc `claude/g17-g23.md`.
- [ ] G15 + G21 (Sonnet, Haiku text) Living storylines (stories, commentary, press) + All-Star snubs
- [ ] G13 (Opus) League eras + Hall of Fame by era
- [ ] G12 (Sonnet, Haiku text) Season-end front office report

## T1 Long team-building test (last, after G1-G8 + H1)
- [x] T1.1 (Opus) Design: what to measure per team status, GM type, coach type (roster age, stars, depth, payroll, signings, trades bought / sold, grudges, wins). Posted in the thread.
- [x] T1.2 (Sonnet) Build `tools/t1-teambuild.js` (20-30 season sim, per-type report). Done: league.js T1 block (ACH_T1, achTrade, achSign, gmAchT1, hooks in executeTrade, mvSignPost, callBluff, gmSwitch), app.js counter flag; tools/t1-check.js 8/8.
- [x] T1.3 (Sonnet) Run it, write `claude/t1-teambuild.md`. Done: app.js todoItems s1k s1l s3g s3h s6j s6k s6l t1a + seen flags in todoTick, goalTracker big-moves line.
- [x] T1.4 (Opus) Read results, tune types that act the same or break balance. Done: pb.js "new" tour (14 cards, auto once for existing leagues) + GM/coach steps; fx.js What's new button; app.js How it works list; cache v54.
- [ ] T1.5 (Sonnet -> Haiku review) Re-run, notes for Kenneth.

## T2 50-season parity check (very last, after T1)
- [ ] T2 (Sonnet build, Opus review + tune) 50-season sim: dynasties rise and fall naturally. Tool `tools/t2-parity.js`, results `claude/t2-parity.md`.

## G4 Coach has a say (design `claude/g4-coach-say.md`)
- [x] G4.1 (Opus) Design. Done: `claude/g4-coach-say.md`.
- [x] G4.2 (Sonnet) Your coach: `CSAY`, `csOf/csSet/csAdd/csBand`, trade / sign / release reactions, asks, `csWeek` (results, drift, leaks, leave request), effort in engine `buildSide`, `coachOffseason` renew / leave, `L.coachOut` answer fn. Done: league.js G4 section (CSAY, cs* fns), hooks in executeTrade/signContract/release/faDay/realismWeek/coachOffseason, fireCoach quit flag, engine g.ce; `tools/g4-check.js`; f3-same off = HEAD fingerprint 12d338d2...
- [x] G4.3 (Sonnet) AI coaches: clout, keep list + want boost in `tePlan`, `t.cgt` GM-coach trust, heat. Done: csClout/csKeep/csSummer, tePlan keep list (t.te.ck, ckTxt) + coach want boost, t.cgt in csTradePre, coachHeat +0.15 via t.cgtLow.
- [x] G4.4 (Sonnet, Haiku text) UI: coach panel trust block, trade / sign line, leave popup, AI plan keep line, news keys `cs.*`, How it works. Done: app.js csBlock in coachPanel, coachOutDialog + interruptKind 'coachOut', coach line in trade / signing result, ckTxt on AI plan, help section; tools/browser-g4.js passes at 1280 and 390.
- [x] G4.5 (Sonnet -> Opus review) `tools/g4-check.js` + 10-season PBL16 balance on vs off, f3-same off.
  - Done: trades 37.8 vs 38.9 (3 seeds), effort effK 0.0012, want boost made text only; results in g4-coach-say.md.
- [x] G4.6 (Haiku review) Browser check, sw bump, CHANGELOG, PROGRESS, PR. Done: fixed effort bonus leaking to other teams (engine `ce` only for your team), screenshots scroll to trust block and hide toast, cache v38, `browser-g4.js` ALL PASS.
