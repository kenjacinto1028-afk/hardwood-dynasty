# G15 Living storylines + G21 All-Star snubs (Dec 18 2026)

Opus design + build, Haiku-level text. Text only: no dice (R()), no ratings, morale or money change, so sims are unchanged (f3-same fingerprint = main, c6655a71).

## 1. What it adds
- **Storylines from real moves** (`stxStart`, added after the old shuffle so the dice are the same): New home (best 72+ arrival by trade or free agency), Asked out (a star's trade request carried in), New faces (team with 4+ new rotation players, not rookies), Betting on the cap (75+ star whose deal ends right before the TV jump, G8). At most 2 new ones, 8 total.
- **Mid-season**: a star asking out (`srAsk`) or a 72+ player traded in season adds a storyline with a news line (`stxAsk`, `stxMoved`).
- **Former team**: free agency exits are remembered (`p.exF`, set in `addToTeam`; separate from `p.exT` so trade leverage is untouched). Return games now cover them (`feat.returnFA`). Live commentary: a "Storyline:" line at tip-off and a line on his first bucket.
- **Press**: when no subject player, the second question can be topical: trade request > coach trust under 45 (G4) > a newcomer still gelling (G6) > a cap bet (G8). Own answers per topic (`press.a.<choice>.<topic>`); effects are the same as before.
- **G21 snubs** (`asSnubs` in `runAllStar`): up to 2 a conference, healthy, 70%+ of team games, better on `allStarStat` than the weakest player picked. News (k `snub`), national / fan / player posts, All-Star panel "Snubs" table, All-Star popup pill for yours, Stories card.
- Stories page also shows return games ("Former team").

## 2. Checks
- `node tools/g15-check.js`: 11/11 (snubs 4 in one PBL season, 12 posts; exF 4; new storyline at season start; wrap-ups; press sreq question + answer; former team; mid-season add).
- `node tools/f3-same.js`: c6655a7130e65be6f57020aa8481d20a = main. Trades and payroll unchanged by design (no dice, no money).
- `node tools/browser-g15.js`: ALL PASS desktop + phone (screens `screenshots/g15/`).
