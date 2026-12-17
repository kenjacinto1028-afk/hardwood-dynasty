# Hardwood Dynasty: next features (Dec 17 2026)

Plan with Opus. Build with Sonnet. Review with Haiku. Repo: kenjacinto1028-afk/hardwood-dynasty

| # | Feature | What | Model |
|---|---|---|---|
| F1 | **GM personalities + team status AI** (merges old ideas 1 + 2) | Each team gets a GM type (rebuilder, win-now, always-mid "buy and sell", star-chaser, grudge-holder). Team status (contender / mid / rebuilding) is a starting point, not a fixed path: GMs can ignore it (a mid team that should rebuild keeps buying/selling). Status changes by owner patience, record, assets, GM type. Grudges: teams remember bad trades/snubs and affect offers. Same logic in trades + free agency (`league.js`). | Opus design + engine, Sonnet UI (GM card, team status page), Haiku text |
| F2 | **Live game feel** | More play types, hot/cold streaks, clutch moments, timeout + substitution screen, better commentary and court scenes (`engine.js`, `court.js`, live game UI). | Opus engine, Sonnet UI, Haiku text |
| F3 | **Load speed + phone check** | JS is ~4.7 MB. Measure startup and sim time on a phone. Lazy-load big data (history, NBA data, career modes), trim, cache. NBA mode sim ~95 s/season: profile. | Opus profiling + plan, Sonnet fixes |
| F4 | **Cleanup** | Delete `archive/`. Shrink README: keep short current docs, move the old change log to one `CHANGELOG.md`. Keep README in sync after each feature. | Haiku |

## Steps (Opus, Dec 17)
**F4 Cleanup:** F4.1 delete `archive/` (Haiku) · F4.2 change log → `CHANGELOG.md` (Haiku) · F4.3 short README (Haiku) · F4.4 quick tests + bump `sw.js` (Sonnet)

**F3 Speed:** F3.1 measure sizes, startup, season sim time (Sonnet) · F3.2 profile NBA sim (Opus) · F3.3 lazy-load history / NBA data / careers (Sonnet) · F3.4 sim speed fixes (Sonnet → Opus review) · F3.5 cache + phone test (Sonnet → Haiku review). Targets: open < 3 s on phone, season sim < 30 s.

**F1 GM AI:** F1.1 design doc (Opus) · F1.2 save fields + old-save upgrade (Opus) · F1.3 status re-check at deadline + offseason (Opus) · F1.4 trades use GM type + grudges (Opus) · F1.5 free agency same logic (Sonnet) · F1.6 GM card + status page (Sonnet) · F1.7 GM quotes + news (Haiku) · F1.8 10-20 season balance test (Sonnet → Opus review)

**F2 Live game:** F2.1 design (Opus) · F2.2 streaks + clutch engine (Opus) · F2.3 new play types (Sonnet) · F2.4 timeout / sub screen (Sonnet) · F2.5 court scenes (Sonnet) · F2.6 commentary (Haiku) · F2.7 stat check + speed re-check vs F3 (Sonnet → Opus review)

Re-run the F3 speed test after F1 and F2. Live step list: `claude/TASK_STATE.md`.

## Order
1. F4 (cheap, shrinks context for everything after)
2. F3 (measure first, so later features don't make it worse)
3. F1 (biggest change, test with 10-20 season sims)
4. F2

## Rules
- Each feature: Opus writes plan + `TASK_STATE.md` steps, Sonnet builds one step at a time, Haiku reviews.
- Test tier per `TESTING.md`. Bump `sw.js` cache each release. Don't touch desktop installer.
- One chat per feature. Start a fresh chat when a thread passes ~10-15 turns.
