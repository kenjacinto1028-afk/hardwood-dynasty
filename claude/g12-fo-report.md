# G12 Season-end front office report (Dec 18 2026)

Sonnet-level build, Haiku-level text. Report only: nothing in the sim reads it back (f3-same unchanged).

Overlap check: the yearbook already has record, story, best games, a plain list of moves, awards, risers. The report adds what the yearbook lacks: how each move worked out, money, grades, owner and media view, a league ranking.

- Built in `startOffseason` (`foSeason`), after the books close and the season is archived, before games are cleared.
- Moves window: the summer before the season + the season itself. Trades (from `L.trades`), signings and re-signs (`L.mv`), draft picks still with the team.
- With you this season: games, points and win shares with your team only (win shares split by minutes from the season's box scores).
- Now grade: trades = win shares gained minus win shares the players sent away made elsewhere (A at +3, B +1, C above -1, D above -3, else F); signings = win shares per dollar vs the league rate (A 1.4x, B 1.1x, C 0.8x, D 0.5x). Minimum deals, picks-only trades and rookies not graded. "Then" = the media grade at the time (trade grade / G20 signing grade).
- Front office score = record vs preseason pick (+-3) + playoffs (title 3, Finals 2, conf. finals 1, missed -1 for contenders) + moves (avg grade x1.5) + money (profit +-0.5, tax with no playoff win -1). A at 4, B 1.5, C -1, D -3. Every team scored; ranked "by other GMs".
- UI: My team > Season report (season picker, last 30) and a popup after the yearbook (franchise mode). How it works paragraph.
- Checks: `node tools/g12-check.js` 9/9; `node tools/browser-g12.js` ALL PASS (needs `node tools/g12-mksave.js > tools/_g12.json`).
