# Hardwood Dynasty

A basketball management game: run a franchise (or the whole league as commissioner), draft, trade, sign and play the games live. Runs in your browser, works offline, and installs as a desktop app.

- **Play in the browser:** https://kenjacinto1028-afk.github.io/hardwood-dynasty/
- **Desktop app (Windows / Mac / Linux):** see [DESKTOP.md](DESKTOP.md)
- Leagues inside the game: the fictional **Pacific Basketball League** (16 teams) or the real **NBA 2026-27**.

---

## Source layout (v26.6 Opus part, on v26.5 final)

The game is split into small files so a change rewrites one file, not 1.3 MB.

| File | What it holds |
|---|---|
| `index.html` | Dev page. Loads the files below by relative path, so this artifact is the playable game. |
| `src/styles.css` | All styles |
| `src/vendor-faces.js` | Bundled facesjs (portraits). Do not edit. |
| `src/engine.js` | Player generation, ratings, game engine, schedule, playoffs |
| `src/league.js` | Archetypes, contracts, free agency, trades, awards, history, offseason (starts at the "League layer" comment) |
| `src/app.js` | UI: views, dialogs, click handlers, saves |
| `src/nba-2026.js` | v27 NBA mode: real 2026-27 rosters (`NBA26`) + real history (`NBA_HIST`) + converter. Built from project docs `claude/nba/nba-compact.json`, `claude/nba/hist.txt` + `claude/nba/conv.js`; edit those, then rebuild |
| `src/nba-setup.js` | v30a NBA setup extras: real rookies (`nbaRookies`) + real jersey numbers (`NBA_JERSEY_CSV`, `nbaJerseys`) |
| `src/fx.js` | Phase 1: sound effects (Web Audio, no files), screen animations, settings popup (`window.FX`, settings in localStorage `pbl-fx`) |
| `src/court.js` | Phase 2: animated court on a canvas: live game scenes per play (`COURT.live`) and the top-plays half-court replay (`COURT.reel`); reads the league through `window.__pblCourt` |
| `manifest.webmanifest`, `sw.js`, `icons/` | Install as an app + offline (I1): the service worker saves the game files; saves stay in IndexedDB. Needs https or localhost |
| `src/index.template.html` | Page shell with markers `/*CSS*/ /*VENDOR*/ /*ENGINE*/ /*LEAGUE*/ /*NBA*/ /*APP*/` for the single-file build (`python3 -I build.py --single . [out.html]`, v33e) |

Old version notes: [CHANGELOG.md](CHANGELOG.md).
