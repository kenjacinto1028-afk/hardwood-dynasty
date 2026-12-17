# Hardwood Dynasty: task state (resume here)

Plan: `claude/roadmap.md`. Repo: kenjacinto1028-afk/hardwood-dynasty. Model guide: `claude/model-routing.md`.
(Old NBA-mode v28 steps live in `claude/nba/TASK_STATE.md`; done, don't redo.)

**Rules:** Take the first unchecked step for your model. Do one step, commit (`git add -A && git commit -m "checkpoint: <step>"`), then mark it `[x]` here with a 1-line note (files changed). Never redo a checked step.
Prompt: **"Do the next unchecked step in claude/TASK_STATE.md."**

## F4 Cleanup (current)
- [x] F4.1 (Haiku) Delete `archive/`. First check nothing in `index.html`, `src/` or `tools/` loads a file from it (search for "archive"). If something does, stop and note it here.
  - Done: `archive/` removed (21 MB). Nothing loaded it; only old code comments in league.js/engine.js named archive/notes docs.
- [x] F4.2 (Haiku) Move the old version-by-version change log out of `README.md` into a new `CHANGELOG.md` (newest first, text unchanged).
  - Done: 111 version sections + old "Updating" notes moved to `CHANGELOG.md`, sorted newest first; README.md now 30 lines.
- [x] F4.3 (Haiku) Rewrite `README.md` short (~1 page): what the game is, how to run it, modes, where tests are, link to `CHANGELOG.md`. Only current facts.
  - Done: README.md rewritten (~55 lines): game, leagues + 5 modes, how to run, code map, tests, plan links.
- [x] F4.4 (Sonnet) Run quick tests (per `TESTING.md`, e.g. `node tools/t27.js`, `t266.js`, `t265.js`, `m265.js`). Bump the cache version in `sw.js`. Add a "Cleanup" entry to `CHANGELOG.md`. Note results here.
  - Done: t27 69/71, t266 23/24, t265 27/27, m265 7/7 (3 fails also on main: t27 star decline yr1 + Tatum advanced, t266 R5 ask-out). sw.js cache v29; CHANGELOG Cleanup entry.

## F3 Speed (next; Opus writes detailed steps when F4 is done)
- [ ] F3.1 measure · F3.2 profile · F3.3 lazy-load · F3.4 sim fixes · F3.5 cache + phone test

## F1 GM AI (later)
- [ ] F1.1-F1.8 (see roadmap)

## F2 Live game (later)
- [ ] F2.1-F2.7 (see roadmap)
