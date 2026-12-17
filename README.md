# Hardwood Dynasty

A basketball management game: run a franchise (or the whole league as commissioner), draft, trade, sign and play the games live. Runs in your browser, works offline, and installs as a desktop app.

- **Play in the browser:** https://kenjacinto1028-afk.github.io/hardwood-dynasty/
- **Desktop app (Windows / Mac / Linux):** see [DESKTOP.md](DESKTOP.md)
- **Change log:** [CHANGELOG.md](CHANGELOG.md)

## Leagues and modes

Two leagues: the fictional **Pacific Basketball League** (16 teams) or the real **NBA 2026-27** (real rosters and history back to 1946-47).

| Mode | You are |
|---|---|
| General manager | Run one team: trades, free agency, draft, contracts, lineups |
| Commissioner | Control the whole league, see every hidden value |
| Play as coach | Head coach of one team; an AI GM runs the roster and can fire you |
| My Career | Create a player, play college, get drafted, build a career and a brand |
| Fantasy | Draft sim players against 7 AI managers, weekly matchups |

Also: live games on an animated court with commentary, college + international pipeline, draft combine, expansion teams, trophy room, Hall of Fame, guided tour.

## Run it

- **Online:** open the link above.
- **On your computer:** serve the folder (for example `python3 -m http.server`) and open `index.html`. Offline mode needs https or localhost.
- **One offline file:** `python3 -I build.py --single . pbl-single.html`.
- After a release, bump the cache version in `sw.js` so players get the new files.

## Code map

| File | What it holds |
|---|---|
| `index.html` | Loads every file in `src/` |
| `src/engine.js` | Players, ratings, game sim, schedule, playoffs |
| `src/league.js` | Contracts, free agency, trades, awards, history, offseason |
| `src/app.js` | Main screens, dialogs, saves |
| `src/nba-*.js` | NBA rosters, setup, text and history data |
| `src/court.js`, `src/fx.js` | Animated court, sound, animations, settings |
| `src/p3.js`, `src/xp.js`, `src/pb.js` | Cards, trophies, ceremonies, expansion, tour, error screen |
| `src/career*.js` | My Career mode |
| `src/coach-mode.js`, `src/fantasy.js`, `src/combine.js` | Coach mode, fantasy league, draft combine |
| `src/desk.js`, `desktop/` | Desktop app bridge and build |
| `src/styles.css` | All styles |

## Tests

Tests live in `tools/` (node scripts and browser checks). [TESTING.md](TESTING.md) says which to run for each kind of change. Quick ones: `node tools/t27.js`, `node tools/t266.js`.

## Plans and progress

- Next features: [claude/roadmap.md](claude/roadmap.md), step list: [claude/TASK_STATE.md](claude/TASK_STATE.md)
- Done work: [PROGRESS.md](PROGRESS.md)
