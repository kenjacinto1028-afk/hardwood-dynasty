# G10 Star trades, pick deals, sign-and-trade, trade reactions: design (Opus, Dec 18 2026)

Kenneth approved: 1 star trade requests, 2 "won't re-sign" leverage, 3 consolidation deals, 4 timeline mismatch,
6 protected picks + pick swaps (AI and your trade screen), 7 sign-and-trade, 9 trade grades and reactions.
Not approved (roadmap only): 5 three-team AI trades, 8 tax-apron squeeze.

Goal: 80+ players get traded rarely but really (NBA ~1-3 a season). Today: 0.1 a season.

## 0. What already exists (checked in code, Dec 18)
| Feature | State today | Gap |
|---|---|---|
| Protected picks (top-3/5/10) | Your trade screen + AI (`aiProt`, `protCheck`, rollover) | AI almost never uses them: 3 of the last 200 AI trades. Contenders never protect. |
| Pick swaps | Your trade screen + AI (`aiSwap`, 35% to close a small gap) | 2 of the last 200 AI trades. |
| Sign-and-trade | Your offers (`sntOffers`) + AI at re-sign time | 1 in 20 seasons: needs the buyer under the cap (real rule: under the apron), and never runs when the player chose to leave. |
| Trade grades A-F | `tradeGrades` | Bug since F1.4: the line that saves `rec.grades / rec.top / rec.kind` was pulled into a comment, so AI trades never saved grades and big AI trades got no fan / media posts. |
| Trade requests | `p.tradeReq` when morale < 30 | No preferred teams, no pressure; stars are still protected. |

**Why stars never move (diagnostic on the NBA save, season 11):** all 15 players at 80+ are "protected" (franchise icon / cornerstone),
so no team even calls. With protection lifted, the package builder still fails: it keeps the buyer's top 2-3, stops at 4 assets,
and can't reach a star's value or match his salary.

## 1. Star context `starOut(L, p)` -> 'req' | 'walk' | 'time' | null
A star (OVR 78+) in one of these states loses his protection, goes on his team's for-sale list (w 0.95 / 0.9 / 0.85) and opens a market
(bidding war). Used by `refreshTradeStatus`, `tradeStatus`, `tePlan`, `sellLeverage`, the icon rule in AI trades.

## 2. Star trade request (`p.sreq = { s, at, teams, wk }`)
Checked weekly in season (after 15% of the season, before the deadline) and once in the summer (after the draft).
- Who: 78+, age 23+, with his team since last season, not traded this season, 2+ years left on his deal (1 year left uses rule 3 instead).
- Unhappy score: losing (win% under .45: up to +1), team rebuilding/tanking +0.6, fell out of the race +0.3, low morale (+ up to 0.8);
  times win-trait (0.5-1.5); loyal players (loy 70+) x0.35; franchise icons x0.5. Chance a week = `SR.k x score`.
- He names 2-3 preferred teams (contenders he likes: strength, friends, a former team, big market; never a team he holds a grudge against).
- Pressure each week it drags on: his team's asking price falls (leverage 0.7 -> 0.55 over ~6 weeks), his morale -2, team hype -1, team heat high.
- Buyers: a preferred team values him +8%; a team he didn't name values him -15% (he may not re-sign there).
- Lasts through the summer. Next season: half drop it, half ask again.
- Your star can ask out too: you get the meeting (exists) and his market draws real offers.

## 3. "Won't re-sign" (`p.walk = { s, at }`)
- Who: 76+, final contract year (in season) or one year left (summer), no extension, not a loyal icon.
- Score: team not winning x win-trait, morale under 55, money-trait on a team over the tax, prime age 25-31. Chance a week = `SR.kw x score`.
- Effect: news ("X tells TEAM he won't sign an extension"), for-sale w 0.9, leverage x0.8, AI team will not re-sign him in the summer
  (he walks unless traded). Non-contenders value him -10% (rental). You can't re-sign your own walker.

## 4. Timeline mismatch
Rebuilding / tanking / retooling team + star 76+ aged 28+ -> 'time'. A franchise icon only if 30+ and he wants to win (win-trait 55+),
decided once a season (`p.tml`), so it doesn't flip day to day.

## 5. Consolidation deals `starPkg(L, A, B, p)`
Buyer A (contend / all-in / push / hopeful, or a star-chaser GM). A keeps only its best player (best 2 when all in).
Package: up to 3 players + 3 picks (+ a swap), chosen by how much more B values them than A (rebuilders get young players and 1sts).
1. Salary: players are added until the salary rules pass (`tradeCheck`).
2. Value: B needs `vb x leverage x 1.04`.
3. Fine-tune: overpaying by 12%+ -> protect the 1sts (top-10, then top-5, top-3) while B still says yes; a small gap -> a pick swap or a 2nd.
4. Then `teOK` (both plans improve, both get real assets, reasons).
Used by: star markets (bids), the `star` want route, and the star loop below.

## 6. Star loop `starDay(L)` (in `teDay`)
Each day there is a star on a market or for sale, the market brings in the top 4 buyers by value. Deadline week x3.
No quota: if no package passes, he stays. `SR` knobs are tuned in the 20-season test.

## 7. Protected picks + pick swaps (AI and you)
- `aiProt`: contenders / hopeful teams protect their next two 1sts (top-10 if projected 11-18, top-5 if projected 19+... chance by GM),
  rebuilders top-5 (as now). Every builder fine-tunes with protection when it overpays (rule 5.3).
- `aiSwap`: 35% -> 60%, and star deals may add a swap.
- Your screen already has both. New: an AI counter can ask for a **pick swap** (counter type 'swap'), and AI offers to you use protections.
- Targets: 25-45% of AI-traded 1sts protected; 2-6 swaps a season.

## 8. Sign-and-trade
- Runs when a 68+ player leaves by choice (wants a contender, more money) as well as when his team won't pay; chance 0.45 x 30/teams.
- Buyer: a team he'd sign with (contenders first when he wants to win); ends at or under the apron (hard cap); over the cap it must send
  back salary (at least 75% of his first-year pay).
- Old team gets a real asset (`teOK`). Target 1-3 a summer.

## 9. Trade grades + reactions
- Fix the F1.4 bug (save grades, top, kind on every trade record).
- Each big trade (a 76+ player, a star request, or yours): media grade post (national, "LAL B, CHA C+"), fan post per team by grade,
  the player's own post (named-team wish granted / not), plus a "league reacts" news line for star trades.
- Grade pills in the trade log (Completed trades).
- Text: Haiku.

## 10. UI (Sonnet)
Player page + rows: "Asked out" pill with preferred teams, "Won't re-sign" pill. Trades: grade pills; Star watch line on the Market tab
(who asked out / won't re-sign). How it works: new section.

## 11. Balance test (20 seasons NBA-30, `tools/te-balance.js`)
| Per season | Target |
|---|---|
| 80+ players traded | 1-3 (avg ~1.5) |
| Star requests / won't re-sign | 1-2 / 1-3 |
| Sign-and-trades | 1-3 |
| AI-traded 1sts with protection | 25-45% |
| Pick swaps | 2-6 |
| Total trades | still 35-60, nothing-back 0, payroll / cap within 10% |

## 12. Results (G10.8, 20 seasons NBA-30, seed 21; `tools/runs32/te-g10-nba30-c.txt`, before = `te-final-nba30-on.txt`)
| Per season | Before (main) | After | Target |
|---|---|---|---|
| 80+ players traded | 0.1 | **1.4** | 1-3 |
| 78+ players traded | - | 2.0 | - |
| Star trade requests / won't re-sign / timeline | - | 1.0 / 1.4 / 0.6 | 1-2 / 1-3 |
| Sign-and-trades | ~0.05 | 1.0 | 1-3 |
| AI-traded 1sts with protection | ~2% | 46% | 25-45% |
| Pick swaps | ~0.2 | 0.3 | 2-6 (missed: swaps need both teams' own unprotected 1st) |
| Total trades | 51.3 | 59.9 | 35-60 (top edge) |
| Trades sending nothing back / without a reason / without grades | 0 / 0 / all | 0 / 0 / 0 | 0 |
| Payroll / cap | 0.99 | 0.99 | within 10% |
Tuning (Opus): SR.k 0.03 -> 0.22, SR.kw 0.03 -> 0.15, protection chances lowered twice, overpay protections only past +20% and half the time,
sign-and-trade chance 0.8 x 30/teams for 66+, TE.rate 1.3 -> 1.2. Bug fixes found on the way: trade grades not saved (F1.4), market crash when every bid is worth 0.

## 13. Pick swaps as sweeteners (Kenneth Dec 18; `swapSweeten`, `SWS`)
Goal: more swaps without more trades. Once an AI deal is agreed, 35% of the time a side that sends a 2nd may send a swap right of about the same value
instead (0.6x-2.5x), or, if no 2nd is in the deal, add a small swap (at most 15% of what the other team gets). Both gates must still pass.
20 seasons NBA (`te-g10-nba30-d.txt`): swaps 0.3 -> 6.4 a season, trades 59.9 -> 56.8, protected 1sts 43%. In this run 80+ moved 0.7 (1.4 in run c):
star counts swing a lot from run to run on one seed.
Check on 2 more leagues (seeds 22, 23; `te-g10-nba30-d-s22/s23.txt`): 80+ moved 0.8 / 0.9, 78+ moved 2.1 / 1.7, swaps 6.6 / 7.3, trades 58.8 / 56.1.
So with the swap change, 80+ stars move ~0.8 a season across 3 leagues (a bit under the 1-3 target); 78+ ~1.8.
