# Changelog

Old version notes, newest first (moved from README.md).

## Contract value in trades: CV (Dec 19 2026)

- Bargain deals now count +9% up to +20% in trades (more the bigger the gap), overpaid deals -9% down to -20%. A 1-year deal counts 70%. The owning team feels it too (keeps a bargain, happy to move a bad deal).
- Contenders pay more for a good player (72+, 29 or under) on a 3+ year deal: +8% base, star and win-now GMs up to +20%.
- New: salary filler. In the 3 weeks before the deadline, contenders give up mid-size deals ($6-25M, 2 years or less, outside their top 7) more easily to match salary.
- C1-C4, C6-C8 skipped: already in the game (expiring-room wish list, cheap rookie deals, rental / walk risk, dump picks, tax-aware money weight, offseason value refresh, Bargain / Overpaid tags). 8-season NBA test: trades 65 -> 60 a season, payroll and tax about the same. `CV.on = false` turns it off.

## Color themes (Dec 19 2026)

- Settings > Look: 6 color themes (Hardwood, Midnight, Royal, Crimson, Ocean, Graphite), each with its own light and dark version, plus Light / Dark / Match device. Saved per browser; the game plays the same. Checkboxes and sliders follow the theme color. Cache v62.

## Long team-building test + 50-season parity check: T1 + T2 (Dec 18 2026)

- **Team building (25 seasons, fast mode):** the five GM types build in their own ways and none wins too much. One oddity: Wheeler-dealer GMs trade a bit less than Balanced ones. A fix is built but left off, because in 50-season runs it made the league a little less even. The game plays as before.
- **Parity (50 seasons, fast mode, 16- and 30-team leagues):** titles spread across 12-22 teams, dynasties rise and fade, champions repeat about a quarter to a third of the time, and about half of the worst teams are back in the playoffs within 3 seasons. No tune needed. Cache v60.

## Tutorial covers storylines, eras and the season report: T2 (Dec 19 2026)

- What's new tour: 2 more cards (Stories, eras and history; Season report), 17 in all. It shows once more for players who saw the old one. How it works list updated.
- To-do: "Read your season report" in the offseason (shows your front office grade and rank; ticks itself once opened).
- 2 more GM achievements: Front office of the year (league's best front office grade) and Built for any era (titles in two league eras). Sim unchanged (f3-same = main). Cache v59.

## Longer primes + Acuff and Knueppel reworks (Dec 19 2026)

- **Longer primes:** "Early peak" careers are now rare (12% of new players, was 36-38%). Nobody's athleticism starts to fade before 27 or his skills before 29, whatever his aging type. The league's rating balance now leaves 25-29 year olds mostly alone (20% of the pull, was 50-100%) and puts more of it on 30-32 year olds. 6-season NBA tests, 2 seeds: 25-29 year olds went from -0.5 OVR a year to +0.1; 30+ still decline as before. Sudden "bad summer" drops are unchanged.
- **Darius Acuff Jr.:** reworked as a volume scorer (77 OVR, POT 88, Scoring guard, ball-dominant): about 23-26 pts and 7 ast a game, like his real rookie year.
- **Kon Knueppel:** reworked as a sharpshooter (3-point 85, Spot-up shooter SF, was "Athletic finisher"). Cache v58.

## Tutorial, to-do and achievements for the new features: T1 (Dec 18 2026)

- **What's new tour:** 15 cards covering every feature added since Dec 17. Opens once by itself for existing leagues; Settings > What's new opens it any time. The GM tour gets 3 new steps (trades and contracts; coach, owner and staff; automation); the coach tour mentions GM trust and new players gelling. How it works has a new "What's new (since Dec 17)" list.
- **To-do:** meet your staff, pick automation (first season with a team), 3-year cap planner and Star watch before the deadline, GM job offers, staff re-signs, free agency day-1 recap, and an owner-unhappy item. Each ticks itself once opened. The owner goal bar shows this season's big-move trust.
- **15 GM achievements:** Called his bluff, Meet in the middle, Kept it quiet, Star hunter, Fine print, Exception artist, Draft night dealer, Smart money, Same page, Trust your scouts, Ageless, Front office machine, Best in the business, Owner's favorite, Hired away. Display only: sim unchanged (f3-same fingerprint = main). Cache v56.

## League eras + Hall of Fame by era + season report: G13 + G12 (Dec 18 2026)

- **League eras:** play style drifts over decades (Modern, Three-point, Run-and-gun, Grind-it-out, Big-man; 10-18 seasons each). Each summer the league moves a little toward the era's three-point rate and pace; shooters or post scorers are worth a bit more in trades and contracts to match. History > Dynasties & eras > League eras; Settings > League eras (on / off).
- **Hall of Fame by era:** seasons are compared to their own era (high-scoring seasons count a little less) and 6+ seasons in the league's top 10 by game score earn a spot on their own. Hall of Fame page: Era column, era filter, count by era.
- **Season report:** My team > Season report and a popup after the yearbook: each move of the season with what the player did for you, his pay, the grade then and now, money, owner trust, media and fan view, and an A-F front office grade ranked against every team.
- Fix: an owner firing a GM on a team with no GM record (the autopilot) no longer stops the sim. Cache v55.

## Living storylines + All-Star snubs: G15 + G21 (Dec 18 2026)

- **Storylines from real moves:** New home (a star's first season after a trade or signing), Asked out (a star's trade request), New faces (a team still settling in), Betting on the cap (a star on a short deal before new TV money). A deadline trade or a trade request during the season adds one, with a news line. Season Preview > Storylines; wrap-up next preseason.
- **Former team moments:** players who left in free agency now get return-game stories too; live commentary flags a player facing the team that traded him or that he left.
- **Press conferences** ask about a trade request, your coach's mood, a new player settling in or a cap bet, with matching answers.
- **All-Star snubs:** up to 2 a conference (better on stats than someone who made it): news, fan and player posts, a Snubs table on the All-Star panel, Stories cards. Stories only: nothing else changes. Cache v54.

## GM career mode + coach mode trust: G17 + G23 (Dec 18 2026)

- **GM career (franchise):** with a good reputation, teams that change GMs in the offseason can call you while you still have a job (stronger rosters first; any team once your reputation is 70+, at most 2). Home page note + offers dialog after the season review: take the job (your old team hires a new GM, your record moves with you) or stay (your owner likes the loyalty). Offers end when the season starts.
- **Coach mode, trust both ways:** My job > **You and your GM**: his trust in you follows your job security; yours in him drops when he trades a player you asked him to keep and rises when he lands the player type you asked for. Keep list (up to 3): protected at high trust, sold less at medium, ignored under 35. One request at a time (costs a little trust). Cache v53.

## Owner reacts to big moves: G22 (Dec 18 2026)

- Owners now react during the season to big trades (graded A-F; bigger for deals moving a top-3 player or a first-round pick), big signings, a good player asking out, and coach trouble. Applies to you and AI GMs, capped at ±12 trust a season. Finances > Owner panel lists the season's reactions; your team's also show in News as "Owner …". Season-end review unchanged. Cache v52.

## Staff that matters: G18 (Dec 18 2026)

- Every team has a **head trainer**, a **medical director** and **area scouts** with names, ages and ratings. Better than the league average: young players grow faster and veterans decline slower (trainer), fewer injuries and shorter layoffs (medical), tighter draft reads and sharper scouting assignments (area scouts). Worse staff do the opposite.
- Your team > Front office > **Staff** panel shows each one's effect and this season's candidates to hire (paid from the staff budget). AI teams replace staff when deals end. Staff age, improve or slip, and retire. Old saves get staff on load. Cache v51.

## Auto re-sign rules: A2 (Dec 18 2026)

- Settings > Automation > **Staff re-signs by your rules** (off by default): when re-signing opens, your staff talks to expiring players who fit your rules and picks up team options the same way. Rules: who (starters / rotation / anyone worth his price), age limit, most per player as a share of the cap, payroll line to stay under this season and next (cap / tax line / hard cap), longest deal, always keep Core players.
- Free agency > Overview panel: the rules, who was re-signed and who was left for you (with the reason). "Staff: …" news notes. AI teams unchanged. Cache v50.

## 3-year cap planner: G16 (Dec 18 2026)

- Your team > Salary cap > **3-year cap planner**: signed salaries, dead money, planned re-signs and first-round pick holds for the next 3 seasons, with room under the cap, tax line, hard cap, open roster spots and "room for a max free agent?".
- "What if" switches: re-sign an expiring player (estimated price from his market value grown with the cap, or his real ask while re-signing is open), decline / opt out of an option year, keep or trade a first-round pick (rookie scale at the projected slot). Estimates only: nothing is signed. Sim unchanged (same fingerprint as before). Cache v49.

## Draft night deals, free agency grades, smarter expansion draft: G19 + G20 + G24 (Dec 18 2026)

- **Draft night deals:** before each AI pick a deal may happen: the team on the clock **moves down** (its man should still be there, or its GM collects picks), a team below **moves up** for a player who won't last, or a win-now team **trades out** of a mid / late pick for a future pick. Gaps are closed with cash, future 2nds, a pick swap right or a future 1st from the next 3 drafts, protected when it would overpay. A team that wants a prospect pays up to ~25% more in its own view. Same trade rules as other deals. When you're on the clock you can also get a future-pick offer for yours. Draft > Overview lists the night's deals. Before this, AI draft trades almost never passed the trade engine (0 in 5 test drafts); now about 3 a 16-team draft.
- **Signing grades:** A-F on every signing and re-signing above the minimum (value for the money, length vs age, need, coach fit, team plan; payroll-floor fillers are C at best). Shown in Roster moves and the player's contract history. AI decisions don't use them.
- **Free agency day 1 recap:** after day 1, a news line and a Free agency > Overview panel with the biggest deals, their grades and the best and toughest days.
- **Expansion draft:** AI teams protect by their own team value (status, GM type, coach fit, contract, youth); new teams pick by their needs and coach as the roster fills, with a reason per pick. How it works updated. Cache v48.

## Draft board autopilot + free agent shortlist: A3 + A9 (Dec 18 2026)

- Settings > Automation > **Scouts draft for you** (off by default): Sim draft runs through your picks ("Sim draft (staff picks)" when you're on the clock). Your scouts take the top of your board, the same pick as Auto-pick (your own order if you moved players, else the director's needs-weighted board). Calls for your pick don't stop the sim. After the draft they sign your first-rounders and give each second-rounder a free two-way slot, a roster spot if he beats your 13th man, or let him go. One "Staff: …" note per pick.
- Settings > Automation > **Free agent shortlist** (off by default): when re-signing opens your scouting director ranks up to 10 free agents for your needs, the coach's systems, your timeline and cap space (at most 2 needing the mid-level). His Read column has a fixed error that shrinks with his rating (90 about 1 point, 50 about 4). Free agency > Overview panel with status and Refresh, a Shortlist tag in the free agent table, a to-do item. How it works updated. Cache v47.

## Coach runs lineup and minutes: A1 (Dec 18 2026)

- Settings > Automation > **Coach runs lineup and minutes** (off by default; also on the Lineup & rotation panel): on back-to-backs your coach sometimes rests players who are 30+, injury-prone or played 38+ minutes the night before; healthy young players always play (never in the playoffs), and takes back stale picks: your saved rotation chart goes back to his pattern when a player in it is out 10+ games or leaves, and a picked starter out 10+ games hands that spot back.
- Your other picks (starters, bench order, rotation size, playing-hurt calls) still win. Each change shows in News as "Staff: …" and on the lineup panel. Load management shows "Coach decides" while on. How it works updated. Cache v46.

## Weekly front office digest: A6 (Dec 18 2026)

- Settings > Automation > **Weekly front office digest** (off by default): one popup a week with results, new injuries, trade offers waiting (grade for you, "Big" tag), calls your staff turned down, rumors, coach mood, staff moves, big games and open to-do items.
- With it on, small trade offers and starter injuries wait for the digest instead of stopping the sim. Big offers, trade requests, locker room issues, meetings and deadline reminders still stop it.
- Sim ▾ > Front office digest opens it any time. Replaces the multi-game sim summary while on. How it works updated. Cache v45.

## Automation quick wins: A7, A4, A5, A8, G25 (Dec 18 2026)

- Settings > Automation (each optional, off by default): **Auto roster fill** signs the best minimum-deal free agents when your roster drops under 13 and fills empty two-way slots; **Coach runs training** lets your coach set and update every training focus; **Trade call filter** turns down offers graded D or F for you (or anything under B). Bids on a player you shop always reach you.
- Every staff move shows in News as "Staff: …" and in Settings (Recent staff moves). Trades > Offers says how many calls were turned down.
- New sim stops: only big trade offers, a player asks for a trade, a top-5 player out 10+ games. One popup with links and a "don't stop for this" box.
- To-do list: low coach trust, a player asking out, a player on the block.
- How it works: Automation and sim stops. Cache v44.

## G11 Minutes shape growth (Dec 18 2026)

- Young players (23 and under) grow a bit faster as starters (half their games, 20+ minutes).
- How well a young player's game fits his coach's offense and defense now counts: a good fit grows up to 6% faster, a poor fit up to 5% slower. It's about style, not talent, so where he lands matters.
- A top-10 summer league showing speeds up the next season's growth (5%). The small summer league rating bumps stay.
- Player page: "Growth this season" (Very fast / Fast / Normal / Slow) with a tooltip listing minutes, role, system fit, summer league and mentor.
- How it works: Player development explains it.

## G14 Realistic aging (Dec 18 2026)

- Every player has an aging type read from how he plays: Athletic, Balanced, Shooter or Smart (IQ and passing). Shown on his page with a tooltip.
- Athletic players start to decline about a year sooner and lose ratings faster. Shooters and smart players start a year later and fade more slowly.
- The type can change until 27, then it's set. It stacks with career type, work ethic, injuries and heavy minutes.
- Computer teams know it: an old shooter keeps more trade value than an old dunker.
- How it works: new Aging section.

## H1 Blurry ratings mode (Dec 18 2026)

- New-league choice for franchise and head coach leagues: Ratings Exact (default) or Blurry.
- Blurry: every rating is your staff's estimate (marked ~), your own players too. Own players read closer, and closer each season they stay. Others miss by more than the normal scouting fog.
- Reads sharpen with your pro scout, department level, watch list, years in the league and games watched. They also lean toward box stats: a big season reads high, a quiet bench role reads low.
- Computer teams trade and bid on their own reads, so they can overpay for a fluke year.
- History, progression report, news and the rookie summer-league verdict show your reads, not the real numbers. Player page: "Staff report" for your own players, plus a line when stats move the read.
- Settings: turn it off for good (one way). How it works: new section.
- With Blurry off nothing changes: `tools/f3-same.js` and a 10-season franchise run match main exactly.
- Check: `node tools/h1-check.js`, `node tools/h1-balance.js`, `node tools/browser-h1.js`.

## G7 More contract tools (Dec 18 2026)

- Trade exceptions: when you're over the cap and trade away more salary than you take back, you get a credit for the difference (up to the biggest salary sent) for one year. Use it to take in one player whose salary fits, with no salary back for him. Never past the hard cap; not for free agents. Shown on My Team > Salary cap and in the Trade center (with a note when a deal uses one). AI teams use them for salary dumps and contender buys.
- Rising or falling pay: deals of 2+ years can be Flat, Rising (+5% of year one each year) or Falling (-5%). Same average per year. Pick it in contract talks ("Pay"), with the yearly amounts shown. He asks ~1.5% more for rising (3% at 32+), takes ~1.5% less for falling. Some AI contenders pick rising, some rebuilders with room pick falling. "rising" / "falling" tag on contracts.
- Contract-year raise: a player in the last year of his deal who clearly outplays his ratings (game score per 36 well above players of his overall, 25+ games at 20+ minutes) is worth 5-15% more on his next deal. "Raise +X%" tag next to his contract through that summer. About 7 players a season in a 16-team league.
- Fixes on the way: a trade kicker now raises a scheduled deal's yearly amounts too (the cap hit ignored it before); released players on scheduled deals leave each year's amount as dead money; cash payroll no longer counts a partial-guarantee final year early.
- Balance (10 seasons vs main): NBA seed 21 trades 49.5 -> 53.7 a season, payroll/cap 1.007 -> 0.986; PBL seed 21 35.3 -> 40.6, seed 22 35.4 -> 37.6 (payroll/cap within 1%). With `G7=0`, `tools/f3-same.js` matches main exactly.
- Check: `node tools/g7-check.js` (12 checks; `SIM=1` adds a season count), `node tools/browser-g7.js`.

## G6 New players need time to gel (Dec 18 2026)

- A new arrival plays a little below his ratings (up to about 2.5 points at first) and settles in over about 15 games. Players who join before the season start about a third settled, and a returning player starts at least half settled.
- Mentors on the roster speed it up. Big egos slow it down, and knowing a teammate from before helps.
- Roster tag "New" with the % settled, a line on the player page, and a Newcomers list in team chemistry. Trade and signing results say when a new arrival needs time. Live commentary sometimes notes a newcomer still finding his spots.
- Balance: 10 seasons, two seeds. Trades and scoring stay unchanged (AI trades per season and points per game within about 2% of before).
- Check: `node tools/g6-check.js`, `node tools/g6-balance.js`, `node tools/browser-g6.js`.

## G4 Coach has a say (Dec 18 2026)

- Your head coach now has a trust level with you, from 0 to 100. Trades and signings that fit his system and make the team better raise it. Moves against his system, or trading his favorite player, lower it.
- Twice a year he asks for something: a kind of player he needs, or to keep a key player. Doing it helps, ignoring it hurts, and he remembers.
- Bought in, he gives a little extra in games and re-signs a bit cheaper. Checked out, he plays a little worse, leaks to the press and can ask to leave. You can let him go or talk him into staying.
- AI coaches push their GMs to keep players who fit their system. A rift with the GM makes a coach less patient.
- Coach page: a trust block with his ask and recent reactions. A line after trades and signings shows what he thinks.
- Check: `node tools/g4-check.js`, `node tools/browser-g4.js`.

## G5 Quiet vs public shopping (Dec 18 2026)

- Pressing Shop on one of your players now asks how: quietly or publicly.
- Quietly: you call 3 teams in private and only they can make offers. His price drops a little (5%), his mood dips a little, no rumors. But each week the word can leak (more likely the more teams call and the bigger the name). A leak makes it public, puts it in the news, stings his mood for 3 weeks and costs a little trust in you.
- Publicly: same as before. Every team knows, more offers and bidding wars, but his price drops more (15%) and his mood takes the bigger hit.
- "Quiet shop" / "Leaked" pills; "Go public" button on Trades > Trading block. Old saves: players already on the block count as public.
- Only your own block changes, so AI-to-AI trades are untouched (no extra trades). Check: `node tools/g5-check.js`, `node tools/browser-g5.js`.

## G10 Star trades + pick deals (Dec 18 2026)

- Stars (78+) now move about 1-2 times a season, like the real league (before: almost never, because every star was protected).
- Star trade requests: an unhappy star on a losing or rebuilding team asks out and names 2-3 teams he likes. Each week it drags on, his team's price drops. Teams he named pay more; others pay less.
- "Won't re-sign": a star in the last year of his deal can tell his team he'll test free agency. They trade him or lose him (you can't re-sign yours once he says it).
- Timeline: rebuilding teams listen to offers for stars aged 28+.
- Consolidation deals: contenders offer 2-3 good players plus picks for one star.
- Protected picks and pick swaps: AI teams protect about half the 1sts they trade and use swaps to close gaps; AI GMs can counter your offer by asking for a pick swap.
- Pick swaps show up in about 6 AI trades a season, added to deals that already happen (no extra trades).
- Sign-and-trade: a good player leaving in free agency can be signed-and-traded to the team he picked, so his old team gets something back (new team must end under the hard cap).
- Trade grades and reactions: every trade saves an A-F grade per team (a bug had stopped this for AI trades), the media grades big deals, fans react, and the star says if he got his wish. Grade pills on Completed trades.
- New: Trades > Market > Star watch, "Asked out" / "Won't re-sign" / "Timeline" pills, How it works sections.
- Fixed: a rare crash when every bid in a bidding war was worth nothing to the seller.
- Cache v36. Installer not touched.

## G3 + G9 New trade engine (Dec 17 2026)

- No trade quota anymore. Each AI team has a plan: a wish list (what it needs) and a for-sale list, and trades come from matches. Pressure makes teams eager (injury to a key player, losing streak, owner hot seat, a player asking out, tax bill, star about to walk); calm teams sit still. Busy times: trade window opening, deadline rush, start of free agency.
- A player's value depends on the team: coach system fit, the GM's taste, how badly the team needs that type, past history with the team, and how much the team cares about money (contracts judged by share of the moving cap).
- Both teams' plans must improve (win now, future or money), and no trade sends nothing back: every team gets a player or a pick it wants.
- Every AI trade says why ("BAG are rebuilding and moved X, who doesn't fit their timeline"), in news, Completed trades (Why column + filter) and offers.
- Trade market: notable players on the block draw bidders, the price rises with each bidder, and the best bid wins (bidding wars, rumors). New Market tab.
- Haggling: AI GMs counter ("Add your 2029 2nd and we have a deal"), lose patience with lowballs, and hang up for a week. One click to accept a counter.
- AI GMs call you with a reason ("We need a 3-and-D wing. Is X available?") or to sell you a player who fills your need.
- GM relationships: teams that traded before trade more. Leverage: an expiring player you traded for asks you 5% more.
- Check: 20 seasons NBA 30 + PBL 16, seed 21 (`tools/te-balance.js`, results in `tools/runs32/te-final-*.txt`). Old engine kept behind `TE.on` (f3-same fingerprint unchanged with it off). `browser-te.js` pass. Cache `pbl-app-v35`.

## G8 Moving cap (Dec 17 2026)

- The salary cap now grows year by year with league money (about 6-7% a year like the real NBA, never more than 10% in one season, flat years now and then, and TV deals that add a few seasons near that 10% limit). Everything priced in dollars moves with it: tax lines, rookie scale, trade limits, ticket and sponsor money, staff pay, owner limits. On by default; Settings has Growth mode (real, slow, fixed) and a "today's dollars" toggle.
- Players are paid in share of the cap, not raw dollars. Salaries show "% of cap" in six places.
- Players bet on the cap: a young star near a TV bump may want a short deal so he hits free agency under the bigger cap; a longer deal costs about 6% more or needs a player option. AI teams keep room for the jump summer.
- New: cap history panel and chart on Teams, per-season cap/tax lines in finance charts, projected cap in Planning, news for TV deals and flat years, a Moving cap section in How it works.
- Old saves upgrade on load; years already played stay "fixed". Check: 20-season runs (`tools/g8-cap.js`), `browser-g8.js` 18/18, `browser-f3.js` all pass. Cache `pbl-app-v34`.

## G1 + G2 Contract talks and agents (Dec 17 2026)

- Contract talks: when your offer is short, the agent counters with a number above the player's floor. Each closer offer shrinks the gap. Patience runs down, there is a deadline, and repeated lowballs make him walk away (then he refuses even a fair offer for a while). Free agents work the same way: offer below the floor, the next day his counter shows up, accept it and he signs.
- Agents bluff sometimes ("I have another offer"). You can call it: if he was bluffing the gap closes, if the offer was real he gets harder to deal with.
- Agent relationship: signing at once, haggling fairly, lowballing and trading a player right after a deal all move how his agent treats you, and his agency's other agents too. Loyal players give a tenure discount; trading a player lately gives him leverage (+5%).
- More agents: solo agents (1-6 clients) join the power, mid-size, youth and boutique agents. Agent page shows firm, relationship, history; Players > All agents table sorts and filters.
- Preferred destinations (G.8): a free agent rated 60+ favors up to 2 teams where he would start and be the best at his position (young players and boutique, youth and solo agents weigh it most). Those teams get a modest appeal bump (+3 to +7%), for you too. Shown on his player page and the offer popup ("Sees a starting job here"), plus new signing news and a rumor line. `tools/g8-pref.js`.
- Check: 10 seasons PBL 16, seed 21, main vs now, commissioner and franchise: payroll, FA signings, unsigned 60+ (0 both), holdouts, contract vs value all within noise. `tools/g1-check.js` (now includes summer FA end to end), `g2-agents.js`, `g3-rel.js`, `browser-g1.js`. Cache `pbl-app-v33`.

## F2 Live game feel (Dec 17 2026)

- Hot and cold hands: a player who hits a few in a row gets a hot streak (fire icon), one who misses a few goes cold. It fades with time and a bench rest. About 3% of shots are taken hot and 2.5% cold; it changes the odds a little, not a lot.
- Tired legs: players run down as the game goes on and play worse when gassed; a rest on the bench brings them back. Starters still play about the same minutes.
- Crowd and clutch time: home crowds lift the home team and rattle visitors at the line; in the last minutes of a close game stars take more of the shots and the good ones come through more.
- Three new plays: slip (screen and roll to the rim), flare (screener pops out for a three) and drag (early pick in transition). Plus alley-oops and step-back threes in the play-by-play.
- Huddle screen: timeouts and quarter breaks open a huddle with tap-to-sub, suggested subs for tired players, and a setting to pause the game by itself in a huddle.
- Court scenes: the live court draws the new plays and the lineup changes.
- Check: PBL 16 seeds 21 + 22 and NBA seed 21, main vs F2 within 1% FG and 1 ppg. NBA season 39 s. `tools/f2-stats.js`, `tools/browser-f2.js` 39/39, `browser-p2` 81/81; `t27`, `t266`, `t265`, `m265` same old fails only. Cache `pbl-app-v32`.

## GM personalities (F1, Dec 17 2026)

- Every AI GM has a type: Rebuilder, Win-now, Wheeler-dealer, Star chaser or Balanced. It shapes the team's outlook, trades, free-agent bids and coach hires. Wheeler-dealers never tank.
- Team grudges: a trade that looks bad a season later, or a free agent lost to a rival, makes a GM ask up to ~15% more from that team (you included) and call less. A grudge-holder GM who feels badly fleeced by you refuses all trades with you for the rest of that season. "Holds grudges" / "Forgiving" trait.
- Contract year: ~27% of players in the last year of a deal play above their ratings (+1 to +3.5); win-now GMs and star chasers may overpay for it.
- UI: Standings > Front offices table (sortable), GM type chip, "Grudge vs you", grudges on the Front office tab and GM page, Contract year pill. How it works section.
- 10 seasons, 16-team PBL, seeds 21 + 22: trades -2 to -4%, payroll same, tanking within the 20% cap, 0 wheeler-dealer tanks, 0-7 grudges a season. NBA season 43.5 s.
- Tests: `tools/f1-check.js`, `tools/browser-f1.js` ALL PASS; `t27` same 2 old fails, `t266` 24/24, `t265` 27/27, `m265` 7/7. Cache `pbl-app-v31`.

## Speed (Dec 17 2026)

- NBA season sim 122 s -> 54 s (16-team PBL 25 -> 20 s). Same seed gives exactly the same season as before (`tools/f3-same.js`).
- Computer-team trade searches reuse "player fits coach" numbers, rotations and lineup scores instead of rebuilding them thousands of times. Small game-engine trims.
- The NBA history book (`src/nba-history.js`, 1 MB) loads in the background instead of before the first screen. Phone first visit on a slow network 7.4 -> 6.3 s; repeat visits open from the offline cache in about 0.2 s.
- New tools: `tools/f3-measure.js` (sizes, open time, season time), `tools/browser-f3.js` (phone-size check), `tools/f3-same.js` (same-result check). Results in `claude/f3-speed.md`.
- Cache `pbl-app-v30` in `sw.js`.
- Quick tests unchanged: `t27` 69/71, `t266` 23/24, `t265` 27/27, `m265` 7/7.

## Cleanup (Dec 17 2026)

- Deleted the old `archive/` folder (21 MB of old notes, runs and patches; nothing in the game loaded it).
- Moved the version-by-version notes from `README.md` into this file (newest first). README is now one short page.
- Added `claude/roadmap.md` and `claude/TASK_STATE.md`; the old task list is in `claude/nba/TASK_STATE.md`.
- Cache `pbl-app-v29` in `sw.js`.
- Quick tests: `t27` 69/71, `t266` 23/24, `t265` 27/27, `m265` 7/7. The 3 failures are the same on main before this cleanup (star decline year 1, Tatum advanced stats, R5 star ask-out).

## Phase C (Opus, Nov 18 2026): desktop app
- `desktop/`: Tauri 2 app (`src-tauri/src/lib.rs` save-file commands, `tauri.conf.json`, `copy-web.js` puts the game in `desktop/dist`). Installers: GitHub Actions `.github/workflows/desktop.yml`. Guide: DESKTOP.md.
- `src/desk.js` (loaded first; null in a browser): mirrors each save to a file, restores newer files on start, routes exports to files. Hooks in app.js `saveNow`, `load`, slot delete, Saves popup.
- Test: `node tools/browser-desk.js` (fake Tauri backend).

## Phase B (Opus, Nov 18 2026): save safety, tour, difficulty
- app.js: `backupMaybe` / `getBaks` / `loadBak` (3 rolling backups per league), recovery in `load()`, backups in the Saves popup. `src/pb.js`: error card + guided tour (`PB.tour`). league.js `DIFF` / `diffK` (trade margin, owner patience); fx.js Settings > Game. Test: `node tools/browser-pb.js`.

## Phase A (Opus, Nov 18 2026): expansion teams
- Logic at the end of `src/league.js`: `XPN_PBL` / `XPN_NBA` cities, `xpnPlan` (L.xpnPlan), `xpnRun` (called in `startFA`: new teams via `xpnMakeTeam`, protected lists, expansion draft, `L.xpnLog`, `L.xpnShow` for the popup), `xpnSetMine` (your protected list).
- `src/xp.js`: League > Expansion page (`P3V.expansion`), team creator, protect list, results popup (`XP.afterRender`). Loaded after p3.js (index.html, build.py, sw.js).
- `src/engine.js`: `pairMatrix` (schedule for sizes other than 16 / 30), `isBig` = 24+ teams.
- Tests: `node tools/t-exp.js [snap] [seasons] [2|4]`, `node tools/browser-xp.js [index.html|pbl-single.html]` (needs tools/_t1.json + tools/_c16.json from the snaps).

## Mobile pass (Opus, Nov 18 2026)
- `tools/browser-mobile.js [PAGE]`: opens every page, every in-page sub tab, a player / team / coach page, a box score, the live game and the main popups at 390 and 360 px (touch), plus the draft save; checks side-scroll, anything sticking out of the screen (outside a sideways-scrolling box) and buttons under 28px. 178 screens. `SHOTS=1` saves full-page screenshots (tools/_mob-*.png), `ONLY=view1,view2`, `WIDTHS=360`.
- Fixes: header one row shorter on phones (Recent becomes an icon, mute / settings square, Saves no longer wraps), player page action buttons in one swipeable row each, moves table date cells 2 lines not 3, popup tables wrap long text (Compare teams).

## Phase 3 part 3 (Opus, Nov 18 2026): phone-friendly layout
- Under 700px wide (`body.p3-phone`, set by src/p3.js): bottom tab bar (My team / League / Moves / News / Help, 52px tall, badges), the sub tabs move up beside Back / Forward / Home (one header row less), buttons 44px tall (small ones 36px), bigger close X and checkboxes. Notes, to-do toast and story popups sit above the bar.
- Swipe left / right on a page to go to the next / previous sub tab (slide animation; a bump at the ends). Not on tables, tab strips, courts, sliders or popups. One-time tip banner.
- Test: browser-p3 114 checks.

## Phase 3 part 2 (Opus, Nov 18 2026): save / share / import, draft night show, story events
- Saves popup: **Save league file (small)** packs the league (gzip, about 8x smaller, `.pbl.gz`); **Share league file** uses the phone share sheet (falls back to saving); **Copy my team link** (`#team=` opens a read-only sheet of your roster anywhere). Import league file takes plain `.json` or the packed file.
- Draft night: each pick is revealed (drumroll, card flips from a shadow, name, consensus rank, crowd reaction: Steal / Reach + boos / Solid pick / Your pick + confetti). Sim to my pick / Sim draft show the top 5, the lottery and your picks (max 8; Skip show). Pick clock (2:00) on the Draft page while you're on the clock; auto-pick at 0:00 only if you turn it on in Settings.
- Story events: illustrated story popups (bottom corner, max 2 per sim) for your team's big moments (injuries, trades, locker room, streaks, rivalries, milestones, big nights) and the champion. News & history → Stories lists them as illustrated cards (Your team / Whole league). Press conference, locker room, interview, one-on-one, holdout and rivalry-night popups get art on top.
- Test: browser-p3 98 checks now (draft part needs `node tools/_mkdraft.js` first, ~70 s).

## Phase 3 part 1 (Opus, Nov 18 2026): player cards, trophy room, ceremonies, music
- New file `src/p3.js` (loaded after court.js; in the single-file build too). It reads app helpers through `window.PBL` (set at the end of app.js) and adds views through `window.P3V`.
- Player cards (My team → Player cards, and a Player card button on every player page): trading card with face, team colors, rating, position, season PTS/REB/AST, rarity border (Common < 60, Rare 60+, Epic 70+ shine, Legendary 80+ holo + sparkles, Hall of Fame). Tilt on hover, flip-in. Save image (PNG), Share (phone share sheet), Copy link (`#card=` link opens the card anywhere).
- Trophy room (News & history → Trophy room): any team's banners, championship trophies, player awards won there, coach / executive awards, retired numbers, Hall of Famers.
- Ceremonies: spotlights, drumroll and trophy reveal for the MVP (end of regular season) and the champions (banner drop, fanfare, confetti). Click / Esc / Continue to close. Off with Skip animations or the new setting.
- Music (src/fx.js): made live with Web Audio, no files. Laid-back menu loop; game-day groove while you watch a game live. Settings: Background music on/off + Music volume. Starts after your first tap (browser rule).
- Test: `node tools/browser-p3.js [index.html|pbl-single.html]` (52 checks, 1300 + 390).

## Phase 2 (Opus, Nov 18 2026): live court, commentary ticker, top plays
- Live game: animated top-down court above the floor lists (dots in team colors with jersey numbers move, pass, shoot; ball flight, makes, rebounds, blocks, steals, free throws, timeouts). Follows the live speed; Pause freezes it; Skip animations / Instant jump to the end of each play.
- Commentary ticker beside the court (under it on phones): a commentator line per play plus runs, ties, lead changes, 20/30/40-point games, double- and triple-doubles.
- Top plays (News & history → Top plays): the night's top 10 from every game with faces, a looping half-court replay and sound; Prev / Pause / Next, any night of the season. Top 3 on My team; each box score lists its game's top plays.
- Engine: `game.hl` (top 3 plays of every game) and `entry[10]` shot code in the play-by-play; no change to game results.
- Test: `node tools/browser-p2.js [index.html|pbl-single.html]` (67 checks, 1300 + 390, no web server needed).

## Phase 1 (Opus, Nov 18 2026): sound, animations, settings, shot charts
- Sound (`src/fx.js`, made in the browser, no audio files): ball bounce on sim buttons; crowd cheer or groan + a result banner after your game; live games: swish, dunk, rim, block, whistle, quarter buzzer, final buzzer + crowd. 🔊 button in the header mutes.
- Animations: page fade on screen change, count-up numbers (`data-cu`: team record, points for / against, box score finals), confetti on wins, bigger confetti for a title.
- ⚙ Settings popup: mute, volume, live-game sounds, sim button sound, try each sound, skip animations, speed (slow / normal / fast), confetti on / off. Saved per browser, not in the league.
- Shot charts: each game keeps its shots (`g.sh`, engine.js); box score → Shot chart (each team, each player, made dots / missed x). Player page → Shooting: Hot and cold zones or Makes and misses, any season, playoffs or career. Shots are stored by zone, so a mark sits at a random spot inside its zone.
- Test: `node tools/browser-p1.js 8801 [index.html|pbl-single.html]` (70 checks, 1300 + 390).

## v37b (Opus, Nov 17 2026): History book from 1946-47, All-time greats, full Hall of Fame
- History → History book: league and franchise lists hold every season from 1946-47 on, then this league's seasons on top, same columns ("—" where the history data has nothing).
- History → All-time greats: every career on one legacy scale (seasons before 2026-27 + this league's seasons; retired legends from career totals), Top 50 / Top 100. Mapping: same game-score formula, 1:1 (see PROGRESS v37b). `legacyScore(p, tid, full)`, `nbaLegBase`, `hxLegLegacy`, `greatsList`.
- Hall of Fame: real seasons (now with playoffs) count; nobody from the history list's Hall is inducted again (`hxHofYear`, `p.hofX`). News & history → Hall of Fame = full member list with class / team / category filters and the newest class on top (`hofMembers`, `ui.hofF`).
- Tests: `node tools/t37b.js`, `tools/t37b-hof5.js` (5 seasons from the commish save), `tools/browser-v37b.py.txt`.

## v37a / v37b (Sonnet, Nov 17 2026): wide pages, ⋯ row menu, league records tabs, pipeline overview
- **⋯ row menu** (`rmBtn` / `rmItems` / `openRM`, src/app.js): one button per row replaces Extend / Shop / Untouchable / Core / Release (My Team roster; commissioner rows get Release only) and Up / Down / T S A / star (draft director's board). Desktop: popover by the button, kept inside the window; 700px and narrower: bottom sheet with 44px rows. Items carry the old `data-*` attributes (`data-block`, `data-protect`, `data-core`, `data-release`, `data-nego`, `data-bup`, `data-ptag`, `data-watch`), so the existing click handler runs them. State stays visible as chips: Core, Untouchable, On block (board: your tag, star).
- **Player page** (own players): Extend / Shop / Untouchable / Core / Release buttons (`ownActions`), with the same confirm line for Release.
- **Chips**: `TAG_SHORT`, `ICON_SHORT`: Cornerstone, Icon, Face, Untouchable, Bargain, Overpaid, Fits coach, Clashes, Dev role, No fit. Full wording in the tooltip. The icon badge hides the duplicate Cornerstone tag.
- **Wide pages**: `body.wide` (My team, Draft, Trades, Players, FA, Pipeline, Stats, Awards, Teams) drops the 1760px cap; name cells wrap (`td.nmc`), Role / Type / notes wrap (`td.wrapt.s` / `.m`). Draft board: the three mock ranks are one cell, Age and Height share a cell. Trade lists and the Players table: Yrs and option (PO / TO) share a cell.
- **History > League records**: sub tabs Feats tracker / Single game / Season / Career / Career playoffs (`ui.recTab`); only the open tab builds its lists (`REC_ONLY`).
- **Pipeline > Overview** (first tab, `ui.pipeLg = 'ALL'`): top 10 prospects of the next class (consensus), risers and fallers (`p.stock`), PPG / RPG / APG leaders per league.
- Browser check: `tools/browser-v37a.py.txt` (see TESTING.md).

## v36e (Opus, Nov 17 2026): hard-cap losses closed at 8.1%
- Clear room may move one 7th-9th man (not top 6); stay discount up to 25% (was 15%). 60+ cap losses 8.1% (accepted 8-9%). PROGRESS.md v36e

## v36d (Opus, Nov 17 2026): hard-cap clear room, to-do list fixes, version-end check
- AI teams at the hard cap trade a bench deal to keep a wanted 60+ player (`capClear`, league.js); owner limits / tax-line rule unchanged. Small effect (60+ cap losses ~8.7%, target 5% not reached: bench deals are too small)
- Season to-do: lineup ticks only on the Roster tab, locker room needs harmony out of the red, promise risk same season only (app.js)
- 20-season check, saves remade, tests: PROGRESS.md v36d

## v36c (Sonnet, Nov 17 2026): MVP retune on the merged code
- `AW_ADV` game score .30, BPM .20, WS .35, fatigue .05 / .10 / 0 (PROGRESS.md v36c)

## v36b (Sonnet, Nov 17 2026): MVP win shares 35%
- `AW_ADV` (league.js): MVP game score .25, WS .35, WS/48 .10, PER .05, BPM .25; team record 0.5; voter fatigue .10 / .15 / .05. Tools: `tools/t36-awsnap.js` (frozen award seasons, offline grids), `tools/t34-awgrid.js` W1-W5. t33c team WS vs wins over 3 seeds

## v36a part 3 (Opus, Nov 16 2026): owner money + 60+ cap losses
- NBA media money 150; owners in the red (any market) cut back; under $20M cash, all-in / contending owners stop at the tax line: 0 teams below $0 over 2 x 10 seasons (was 1-5 a season)
- A wanted 60+ player takes up to 15% less to fit the hard cap: 60+ lost on cap / owner 14.2% -> 8.3% of expiring 60+ players
- Details: PROGRESS.md v36a part 3

## v36a part 2 (Opus, Nov 16 2026): NBA payroll and PER on target
- NBA payroll 175.5 (target 170-185): the market counts rookie deals at their cap hit; 60+ re-signs and AI extensions at market value
- PER: shot share past 25% of a team's shots gets passed on, volume costs more efficiency: top PER 29.9-38.9, top usage ~36-38%
- Open: more 60+ players lost on cap / owner grounds; 1-5 NBA owners below $0 a season. Tests: t36 (16) + t34, t33b, t33c, t33d, t32e, t32h, t30a; `tools/per36.js`. Details: PROGRESS.md

## v36a (Opus, Nov 16 2026): NBA payroll levers, NBA top cap, owner cash, forced PBL cap test
- Owner cash now charges each season's scheduled salary (real yearly deals, renegotiated raises)
- NBA re-sign: middle teams under the tax keep their 60+ rotation players (0.95); early free agency: middle teams bid the ask on 60+ players days 1-3
- NBA top cap: one 95+ player, ceiling 96 (97 generational); caps now land exactly (repeat nudge)
- NBA payroll 166.8 and top PER up to 42.6 are still off target (causes in PROGRESS.md v36a)
- Tests: new `tools/t36.js` + t34, t33b, t33d, t32e, t32h, t30a; runs `tools/runs32/v36a-*.txt`

## v35a (Opus, Nov 16 2026): payroll floor, floor spikes, hard-cap hole
- Floor teams: dumps can't push the other team under the floor; 55- one-year floor deals (under $10M); end-of-FA renegotiation of own contracts (this season only). PBL 20/20 seasons with <= 2 teams under the floor (was 12/20), NBA 20/20 (was 19/20)
- Hard cap: holdout raises at season start were checked against next season's cap; fixed (holdoutCheck after the phase turns 'regular')
- NBA payroll still 166.5 (target 170-185); the "full ask for middle teams" re-sign lever had no effect and was reverted
- Tests: t34, t33b, t33d, t32e, t32h, t30a; floor trace `FLOORLOG=1 node tools/r30.js`; runs `tools/runs32/v35a-*.txt`. Details: PROGRESS.md v35a

## v34 (Opus, Nov 16 2026): tuning + scouting overhaul
- Re-sign: `RESIGN_K`, `resignOwnerOK` (league.js). Floor: `FLOOR_FILL.dumpYrsBig / bigGapK`. Top ratings: `NBA_BAL.t95 / cap / capGen`, `nbaTopCap`. Young asks: `ASK_YOUNG_X` in `lowAskCap`. MVP fatigue: `AW_ADV.fat1 / fat2 / fatOld`, `mvpStreak`, `mvpRecent`.
- Scouting: `SCOUT_LV`, `setScoutLv`, `aiScoutLv`, `scout.pro`; pro fog `PRO_FOG`, `proFogOn / proSd / proOvr / proAttr / teamOvr / proValK / proReport`; `draftAccuracy`. UI: `ovrTxt` "~", `attrNum`, `proScoutPanel`, `scoutDeptHtml`, `draftAccHtml` (app.js). Legends: `hxAwKey`, `hxHonors(name, from, to)`, `hxTopAwards` (hx-fn.js, re-appended to nba-history.js).
- Tests: `node tools/t34.js`, `SNAP=... node tools/t34-awgrid.js 10`, browser `tools/browser-v34.py.txt` (needs `gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json`), run summary `python3 tools/v34sum.py.txt runs...` (rename to .py). Details: PROGRESS.md v34

## v33e (Sonnet, Nov 16 2026): UI follow-ups
- Legend popup trophy case (All-League / All-Defense / All-Star seasons): `hxHonors` (hx-fn.js and its copy in nba-history.js) + `trophyCaseHtml` / `legendCase` (app.js). Single-file build: `build.py --single`. Completed trades: reason lines wrap (`.whyrow`). Test: `tools/browser-v33e.py.txt`. Details and open items: PROGRESS.md v33e

## v33d (Opus, Nov 16 2026): payroll floor, balance, MVP win shares
- Payroll floor (league.js): `FLOOR_FILL` settings; `floorAbsorb(L, B)` (a team under the floor takes a short overpaid / burden deal from a team well above the floor into cap room, nothing back, picks as `salaryDump`; trade `floor: true`, kind dump), `floorSign(L, B)` (late FA: 56+ free agents on 1-2 year `'payroll'` deals up to the gap, at most 2.5x value + 4; 55 and under never, 56-59 at 25 or younger at most 2.2x the minimum, under 60 below $10M), `floorCut`, `floorGap` / `floorPend`, `floorFill(L, lastCall)` (called in `faDay`). `faRound`: a team under the floor may bid above value (`fl` offers: same limits, pays its bid, 1-2 years) and open a roster spot with `floorCut`. `meetPayrollFloor` stays the backstop.
- `b2Ceiling`: `B2_MLE_OK` (hopeful / rising / retool) may go to cap + mid-level for a player who helps; rebuild / tank stay at the cap.
- Hard cap: `inHit(L, p, tid, y)` (tradeCheck incoming salary: scheduled amount, pending extension, trade kicker, hometown hit for the new team), `swapFits(L, t, p, amt, yrs)` (holdout raises, AI and you, this cap year + the next two). r30 `capOver` events carry `pre` / `who`.
- Balance: `LG_GRAV` maxD 1.5 / trimK 2 / nudgeK 0.8. engine.js `BLK_KNEE` / `BLK_TOP` (generated block ratings above 58 x 0.7), `MPG_TOP` (38.5, regular-season role-minute ceiling in `roleMinutes`).
- Awards: `AW_ADV.mvp` (gs .30, ws .35, ws48 .12, per .08, bpm .15), `mvpTeam` 0.8, `royMpg` 20, `mipNoMvp` 5; `AW_V33C` = v33c values. `t33c-awards.js OLD=v33c` compares with them (OLD=1 = before v33c); `t33c-awsum.py.txt` prints "MVP = WS leader".
- app.js: `advEstTag` / `ADV_EST_TIP` ("est." on backfilled PER / WS seasons in the player Advanced tab; "(est.)" in season records).
- History: `python3 -I tools/hx-bpmstint.py.txt BREF_DATA_DIR .` after hx-adv: `NBA_HX.bpmRows[name]['year|TEAM']` per traded stint; `hxBpmOf(name, y, tm)` (hx-fn.js and its copy in nba-history.js).
- Tools: `tools/t33d.js`; r30 `SNAPOUT=... [SNAPAT=10]` writes a saved league like snap-make; r30 rows have `adv` (top PER / WS seasons).

## v33c (Opus, Nov 16 2026): PER / USG% / win shares / VORP + awards
- league.js `computeAdv(L, key)` (calls `computeBPM` first; cached like it) -> `s.per / usg / ows / dws / ws / ws48 / vorp` on `p.stats.rs|po`, per team stint (`advStint`, `advTeamCtx`, `advApply`), frozen at season end. `advCareer(lines)`. `advBackfill(L)` (migrateLeague, once: `L.advFill`) fills past sim seasons of older saves (opponent line estimated, `s.advEst`).
- Awards: `AW_ADV` weights (`on: false` = old scoring), `ADV_SHRINK`; `awardFns` returns `gs` (MVP / All-League blend), `gs0` (old game score), `gsY` (ROY / 6MOY / All-Rookie), `defS` (DPOY / All-Def, dComp has DWS + DBPM). `snapPlayer` keeps per / ws / ws48 / dws / bpm / dbpm (+ prevPer / prevWs48).
- app.js: `usg()` prefers `s.usg`; `hasUsg`, `ws48Txt`, `advCells`, `advH` / `advTd` / `advLine` (ladders, award page, runners-up); Players table (basic PER / WS; advanced PER / OWS / DWS / WS / WS48 / VORP); player Advanced tab; leaders (`leadMap` per / ws48 / t:ws / t:vorp); records (season + career PER / WS / WS48, history merged); History list MVP numbers (`hxAwardAdv`).
- History: `python3 -I tools/hx-adv.py.txt BREF_DATA_DIR . [REPORT]` after hx-pack: adds `NBA_HX.advRows` (per season, `year|TEAM` per traded stint), `advLeg`, `rec.adv.season*/career*`, `awAdv`; report `tools/runs32/v33c-hx-check.txt`. hx-fn.js: `hxAdvOf`, `hxRecAdvX`, `hxAwardAdv`; `hxFixRow` / legends use them. Re-append hx-fn.js after the data line when it changes.
- Tests: `node tools/t33c.js`, `SNAP=tools/snap/nba-commish-s10.json.gz OLD=0|1 node tools/t33c-awards.js 10`, browser `tools/browser-v33c.py.txt`.

## v33b (Opus, Nov 16 2026): asks follow the league, hard-cap hole
- league.js: `ASK_REL`, `ASK_REF0`, `askPool`, `updateAskShift` (`L.askRef`, `L.askShift`; called by `computeMarket`); `lowAskCap` uses OVR - shift, soft part x `L.rampK`, capped at `RAMP_STEP` x per point above 59 (`top`); under 60 never $9.9M+. `computeMarket`: 1.2x lift (`MKT_RAMP_LIFT`), then `L.rampK` up to `RAMP_K_MAX` (2), then the scale up to `MKT_LIFT_MAX` (3) until the market spends the budget (`L.marketLift`). migrateLeague sets `askRef` for old saves.
- Hard cap: `sheetStillFits` + `sheetDecide` (a declined offer sheet re-checks the offering team now; void -> unrestricted FA), `doSignAndTrade` re-checks the cap (returns a message; app shows it). `futFits(L, t, hit)` / `futRoom(L, t)`: the next two cap years must stay under the hard cap too (canFit, rookie deals for AI and you, extensions, offer-sheet match, FA bids, icon re-sign room).
- Tests: `node tools/t33b.js` (t32e smooth-ramp check has 5% slack now).

## v32i S6b + v33a (Opus, Nov 16 2026)
- `src/nba-history.js` (loaded after nba-setup.js; `tools/load.js` too): `NBA_HX` data + `hx*` functions (`hxTeamPanels`, `hxLeaders`, `hxRec*`, `hxHofRows`, `hxBestRecord`, BPM overrides on `nbaRealRows` / `nbaEstRows` / `nbaLegends`). Rebuild: `python3 -I tools/hx-build.py.txt HIST_DIR BREF_DATA_DIR /tmp/hx.json` then `python3 -I tools/hx-pack.py.txt /tmp/hx.json NAMES_JSON .`
- app.js: `records()` merges history; HOF panel; team History tab panels (`data-hxty`); Seasons best record.
- `leagueGravity` / `LG_GRAV` (league.js): league mean pull; `RM_LIFT` fs 6, star 5 (engine.js).
- Tests: `node tools/t32f.js`, browser `tools/browser-v32i.py.txt`.

## v32 version-end review (Opus, Nov 16 2026)
- `wfBar(L)` (league.js, next to `WIN_FIRST`): win-first star bar = OVR of the ~5-per-team best active players (min 66), cached per season (`L._wfb`, not saved). Used by the win-first FA pool and `resignLeave`.
- `clauseTV` (league.js): prices promised S2 roles for a buyer.
- Report: `python3 tools/v32r-sum.py.txt tools/runs32/v32r-*.txt` (minutes by role, young asks, re-sign, win-first, trades, payroll, save size, errors). Tests: `node tools/t32r.js` (10).
- Review: `V32-REVIEW.md`; next prompts: `V32-NEXT-PROMPTS.md`.

## v32h (Opus, Nov 16 2026): cleanup

- `planRotation` (engine.js): sixth man's partner starter sits up to `SIX_EARLY` min earlier each half. `RM_LIFT[0]` 5.5.
- Hard cap (league.js): `tradeCheck` checks next season's committed payroll for AI teams; `startResign` icons re-sign under the hard cap (`iconOk`), AI team options need room.
- `pruneSave(L)` (from `startNewSeason`): drops stale `p.vs[t].cs`, packs retired players' `p.vs` with `vsPack` (`vsUnpack` reads either form; engine and the player page use it).
- Tests: `node tools/t32h.js` (11).

## v32g (Opus, Nov 16 2026): open items + v32 review (S7)
Code: `src/engine.js`, `src/league.js`, `src/app.js`.
- **Sixth man minutes** (engine): `planRotation` gives the first man off the bench (18+ min planned) one long run per half, sliding to whichever slot opens; the gap fill weights minutes owed more than position fit; `planEven` evens bench minutes (extends a stint of a player still owed minutes). `RM_LIFT` sixth 5.5 -> 10.5, franchise star 5.5 -> 6.5.
- **Mid-level = real cap exception** (league): `MLE_REAL` (true), `mleFits`, `canFit` (signing: under the cap, or the mid-level once a season up to `MLE` while under the tax line, never past the hard cap; re-sign / extension / rookie still up to the hard cap), `faRound`/`b2Room`/`faRoom` (cap room or the mid-level, whichever is more), `demandCtx` next-summer room, `winFirstTeams` room. `signContract` spends it on any above-minimum signing that doesn't fit under the cap (`t.mleUsed`, `t.mleWho`). Your offer over the cap with "Use mid-level" unticked is refused (`negotiate`, `makeFAOffer`); the offer popup says why (`app.js` mlebox). Coaching targets: over the cap only mid-level deals, note "Needs your mid-level".
- **Saved rotation chart with a player out** (engine `chartPlan`): one stand-in takes all his blocks (position fit, then value, not already on court then); `tl.subs` notes on the game's chart; the editor shows a note instead of blocking Save, and an out player's squares can be cleared (`rcOut`).
- **Payroll floor** (league): `payroll()` counts a floor charge only up to the floor (salary added later uses it up); `payNoFloor`; `salaryDump` sends dumps to teams under the floor first and they ask for fewer picks.
- Saved test leagues: `tools/snap/*.json.gz` (remade Nov 16, not in git: 3.8 MB each; in the separate snap zip).
- Tests: `node tools/t32g.js` (23), browser `tools/browser-v32g.py.txt` (22 at 1300 + 390px). Report: `python3 tools/v32g-sum.py.txt <r30 output>` (r30 row `v32g`: mid-level use, unsigned 65+ FAs, league OVR, top-8 OVR, 75+/80+ counts).

## v32f-a (Sonnet, Nov 16 2026): one universe UI
Code: `src/app.js` (blocks marked v32f: `histRows` merge in `vHistory`, `awardLeadersAll` / `awardLeadersPanels`, `teamFinalYears`, `nbaTeamHonors`, `trophyCase`), `src/nba-text.js` (wording), `src/styles.css`.
- History: no Real NBA sub-tab. Seasons, Championships and Awards history are single lists (this league's seasons first, then 2025-26 back to 1946-47).
- Team pages: titles, Finals appearances and Finals losses are combined counts with years; earlier Finals MVPs sit in Award winners. Trophy case, dynasties and player pages show no real / sim / est wording. Internal flags `p.real`, `a.real` stay in the data.
- Tests: `node tools/t32f-a.js [seasons]` (43 checks, node only, DOM stub), browser `tools/browser-v32f-a.py.txt` (36 checks at 1300 and 390px; copy a saved league json to `tools/_s1.json`, serve the folder).

## v32e round 2 (Opus, Nov 16 2026): smooth asks, realistic re-signing

Code: `src/league.js`.
- **Ask ramp** `ASK_RAMP`, `lowAskCap(L,p)` -> `{ cap, hard, soft }` or null (65+), `rampAmt(L,p,v)` (hard cap to 59, soft from 60), `capAsk`. Used by `computeMarket`, `setAsk`, `negotiate`, `faRound`.
- **Market budget** `MKT_RAMP_LIFT` (1.2): `computeMarket` fits the scale with and without the ramp and uses the smaller of (with ramp) and (without x 1.2). (v33b: then `rampK` / `MKT_LIFT_MAX` until the budget is spent, see v33b.)
- **Re-signing** `resignWantP` (team wants him, chance), `resignLeave` (player reasons: money, win, role, mood, coach, fresh), `resignDecide`, `resignLog` (`L.resignLog = { s, n, kept, out, o60 }`), `RESIGN_WHY`. News `news.leave`.
- **Win-first** no quota: `p.wfAsk = { s, yes }` decided once per summer; `WIN_FIRST = { ovr 66, age 30, leave 0.7, days 3, p 0.8, cut, floor }`.
- Tests: `node tools/t32e.js` (21).

## v32e S5 (Opus, Nov 15 2026): market logic

Code: `src/league.js` (blocks marked v32e). No UI change (news lines, trade write-ups and `rec.why` show through existing screens).
- **Low-rated asks** `lowAskCap(L,p)` (null at 60+; MINSAL at 55 and under; MINSAL x (1 + (ovr-55)/4) for 56-59), `capAsk(L,p)`. Hooked into `computeMarket` (mval), `setAsk`, `startResign`, `negotiate` (`needR`), `faRound` (AI bid `W`), `faDay` demand bump, insult bump.
- **Re-signing** `RESIGN = { rank, ovr, pay, leave, walk }` in `startResign`: who is wanted, share of his ask the team must reach, money-chase chance, surprise walk-away (`news.walk`).
- **Win-first** `WIN_FIRST`, `winFirstScore`, `winFirstCands`, `winFirstTeams`, `winFirstFA(L)` (from `faDay`, days 1-3; state `L.winFirst = { s, n, goal, cands, who }`), `wfLeave` in `startResign`. News `news.paycut` (kind `paycut`), tx line on the player, `p.winFirst = season`.
- **Expiring trades** `EXP_TR`, `expLowPicks`, `expUnwanted`, `expiringTrade(L)`, `runExpiringTrades(L)` (from `runSalaryDumps`; counter `L.expTr`). Trade object `exp: true, wkA, wkB`; record `rec.kind = 'exp'`, `rec.wk`. `mvTradePre` takes `s.wk` for the reason key; keys `mv.t.expiring | absorb | longfit | dump` in `MV_TRADE_K`.
- Tests: `node tools/t32e.js` (19). Report: `tools/r30.js` (row `v32e`) + `python3 tools/v32e-sum.py.txt <runs>`.

## v32d S4 (Sonnet, Nov 15 2026): UI pass

Code: `src/app.js` (blocks marked v32d), `src/league.js` (`mleStatus`, `extra.mle`, `coachTargets` cap fit), `src/styles.css` (`.rc-*`).
- **Rotation chart (game page)** `rotChartPanel(g, si)` + `tlStints`: one chart per team under the box scores, from `game.tl[side]` (green = starters, orange = bench, minutes at the right, quarter lines, OT columns). Shows "Coach pattern" or "Your saved rotation chart" and the `tl.bad` reason. Games without a timeline say so (kept for your games + last 30 league games).
- **Starting lineup window (live game)** `nextSubs`: "Planned subs" under each five (next 3 sub times from the timeline).
- **Chart editor (My Team > Rotation chart tab)** `rotEditor`: 16 columns (Q1-Q4, 3-min blocks) x players, tap to put a player on court. Starts from your saved chart or the coach plan (`buildSide(...).plan`). Save (needs exactly 5 per block, no injured player; day-to-day players are allowed), Undo edits, Reset to coach pattern (`t.rotChart = null`). Warning list when minutes are more than 1.5 min outside a player's role range. Shows last game's `tl.bad` if the chart was skipped.
- **Roles + minutes** roster Role column "Starter 26-32 · exp 30", player page "Starter 26-32 min · plan 30" (`expMin`: coach's plan, same as the Rotation panel), offer form line "Coach would likely use him as / You promise: X, lo-hi min a game, about N".
- **Mid-level** offer popup (signings): `#mlebox` in the cap box with "Use mid-level" checkbox, amount left, used or not, why it can't be used, tax line / hard cap warning. Engine: `mleStatus(L,t,pay,hit)`; `negotiate` sets `ex.mle` for your team (eligible and not `extra.mle === false`); `signContract` spends it only then (AI signings keep the old rule). Same line in the Salary cap panel and the Roster moves header. Note: under the B2 cap rule (v24.4) any team can sign up to the hard cap, so the mid-level is bookkeeping: it does not unlock a bigger offer.
- **Coaching targets (free agents)** only players whose ask fits under the hard cap; new "Cap fit" column: Minimum deal / Fits cap space / Fits under the tax line / Fits under the hard cap (+ tax cost).
- **Draft tab > Team picks** `teamPicksPage`: pick a team; owned picks by draft year with original team, protection (top-N, rolled over), value tier and range, swap tag; owed picks and open swaps.
- Tests: `node tools/t32d.js` (15), browser `tools/browser-v32d.py.txt` (70 checks at 1300 and 390px; rename to .py, serve the folder, `python3 browser-v32d.py PORT`).

## v32c S3 (Opus, Nov 15 2026): rotation timeline (engine)

Code: `src/engine.js`, block "v32c: rotation timeline" above `buildSide`. UI for the chart editor is S4.
- **Coach pattern** `coachPat(coach)`: which two slots sit first (SF + PF most often), when the starters first sit in Q1 / Q3 (tight coaches later, deep earlier), how the rest splits between Q2 and Q4. Stable per coach; small game-to-game jitter.
- **Plan** `planRotation(g)`: 48 x 5 (minute x slot). Starters play the start of each half; bench stints fill the gaps by position fit and role minutes (`g.target`). `rotSetup` runs at the end of `buildSide` (`g.plan`, `g.planSrc`).
- **Following it** `subStep` / `followPlan` every possession: the plan in normal play; `doSubs` (old logic) for a close finish, a blowout, overtime. Foul trouble (`inTrouble`, stars one foul longer) and injuries are filled by fit + minutes owed; `planMakeUp` at each quarter break stretches the next stints of anyone behind plan. `RM_LIFT` sets a normal game above the range for the top roles (and under for rotation / bench), so season averages land in the role ranges.
- **Your chart** `t.rotChart = { q: [4 quarters][4 blocks of 3 min][5 player ids] }` replaces the coach's plan (`chartPlan`). Invalid (missing or unavailable player, not 5 different) -> coach plan, reason in `tl.bad`.
- **Timeline** `game.tl = [home, away]`, each `{ st: starters, ev: [[deciseconds, out id, in id]], src: 'coach'|'chart', bad? }`. `tlReplay(tl, totalSec)` -> seconds per player + five on court each minute. Kept for your games and the last 30 league games (`tlPrune`). Play-by-play sub lines (flag `u`) at the same times; `pbpReplay` takes starters from the timeline (starting lineup window).
- Tests: `tools/t32c.js`, browser `tools/browser-v32bc.py.txt`.

## v32b S2 (Opus, Nov 15 2026): rebounds, blocks, minutes, roles

Code: `src/engine.js` (ENG knobs, "v32b: roles" block above `buildSide`), `src/league.js` (`expRole`, `roleAppeal`, morale, offers, promises), `src/app.js` (Role column, summary card, offer Role picker).
- **Engine**: `ENG.teamReb` (share of boards that are team rebounds), `ENG.rebPos` (rebound weight by court slot), `drbPow` / `orbPow`, `blkK` / `blkPow` / `blkSel` (block rate and how much it piles on one player).
- **Roles** `ROLES` (key, name, lo-hi minutes): fs 34-37, star 32-35, starter 26-32, sixth 24-28, rot 16-24, bench 8-16, dev 0-8. `teamRoles` / `setTeamRoles` (weekly + roster changes) -> `p.role`, `p.roleT`; `roleOf(L, p)`. `t.roleSet` = your override (data only).
- **Minutes** `roleMinutes(list, coach, playoff)` fits the ranges to 240 for whoever is available.
- **Offers / promises**: AI offers carry a role (`expRole`) that pulls the player (`roleAppeal`); contracts store `c.rl`. Your Role picker sends `extra.role = { k: ROLES key }` = a promise (floor in `teamRoles`, `promiseState` by range).
- Tests: `tools/t32b.js`; probe `tools/v32stats.js` (one season: 9+ RPG, 1.5+ BPG, MPG by rank and role; `ENGX='{...}'` overrides ENG); `tools/r30.js` rows now carry `v32` (rpg9, bpg15, top10Mpg, byRole, broken promises).

## v32a S1 (Sonnet, Nov 15 2026): NBA ratings, roster setup, extension / draft-offer fixes
See PROGRESS.md (v32a section). Data in `src/nba-setup.js` (`NBA_ADJ`, `NBA_OVR_ADJ`, `NBA_PRONE`, `nbaFixRmb`); test `tools/t32a.js`.

## v31 overseas (Nov 15 2026): cut players aged 26 and under go abroad

Young players cut at the season-start free-agent cap (60) no longer "retire" at 20-22. Code: `src/league.js` (helpers above `startNewSeason`: `ABROAD`, `sendAbroad`, `abroadOffseason`; club and lines in `pipeBuild` P3; call in `startOffseason` after `computeMarket`), `src/app.js` (`faTxt`, filters, player page). Test: `node tools/t31-abroad.js` (14 checks, about 3 min), browser `tools/browser-v31.py.txt` (rename to .py, serve the folder, `python3 browser-v31.py PORT`).
- **Cut rule**: age <= 26 goes abroad (`p.abroad = { s, n }`, off `L.fa`, still in `L.players`, keeps developing). 27+ keep the old rule (retire, deleted if never played).
- **Club**: EABL or APBA with the P3 pick rule; transaction line "Went overseas: signed with ..."; news `ab.go` (4 wordings) for OVR 50+ or drafted players.
- **Return**: each offseason before free agency, back to `L.fa` if two-way eligible with value 48+ (same formula as `aiFillTwoWay`, no team) or OVR at least the league's typical 13th man (`twBenchLine`). Otherwise stays abroad; retires after 3 seasons abroad in total (`p.abroadSeasons` carries earlier stays) or at 27.
- **UI**: "Overseas (club name)" on the player page and in League > Players; the Free agents filter excludes them, new Overseas filter; no Negotiate button. Not signable while abroad.
- **Harness**: `tools/r30.js` rows now include `ab` (players abroad, last offseason's back / gone). 10-season NBA run: `tools/runs31/`.

## v30c (Sonnet, Nov 15 2026): Roster moves overview, Negotiate popup, move write-ups, Promises tabs, Hall of Fame ceremony, interview periods

Logic at the end of `src/league.js`, UI in `src/app.js` (+ `src/styles.css`). Tests: `node tools/t30c.js` (logic) and `tools/browser-v30c.py.txt` (rename to `.py`, serve the folder, `python3 browser-v30c.py PORT`; 126 checks at 1300px and 390px).
- **#5 write-ups:** `L.mv` (all trades, signings, re-signings, releases, newest first) and `rec.wu` on `L.trades`. Entry: `{ n, s, ph, day, kind, tids, pid?, name?, amt?, yrs?, gets?, wu: [{ tid, k, text, fit, ovr }] }`. Built by `mvTradePre` / `mvTradePost` (called in `executeTrade` and `executeTrade3`), `mvSignPre` / `mvSignPost` (in `signContract`), and a hook in `release`. Text: `mv.n.*` (need), `mv.t.*` (trade: cap, youth, future), `mv.r.*` (release). `mvLine` builds "DAL: needed a rebounder. Coach fit 65 > 67. Team overall 78 > 79." (team overall on trades only). Old saves have no `L.mv`; completed trades from before just show no write-up.
- **#1 Overview:** view `rmoves` first in Roster moves (`vRMoves`, `ui.rmTab` mine / league, `ui.rmF` filter).
- **#2 Negotiate:** `negoBar(p)` on the player page; `negoDlg(pid)` popup (`ui.negOpen`); the form and handlers are the same as before (`negotiatePanel`, `data-offer`, `readNeg`), now inside the popup. `negoAfterRender` (end of `render()`) redraws the popup after every state change. `negoCapBox` reads `ui.negLast` (amount, years, type) written by `negotiatePanel`. Older browser tests that fill `#neg-amt` on the page itself no longer find it there.
- **#19 Promises:** `promisesPanel` tabs `ui.prmTab` cur / old (current = player still on your roster).
- **#21 Hall of Fame:** view `hofc` (`vHofCeremony`, `ui.hofYr`), under News & history.
- **#23 Interviews:** `IV_STAGES` + `draft`, `IV_PERIOD` labels, `IV_Q` pools (`st` = periods), `L.ivUsed`, `ivPoolLeft`; the draft interview is triggered by `startDraft` and opened by the Draft button in the header.

## v30b Sonnet part (Nov 15 2026): live PBP window, scouting report, one-window bracket, ticker
- **Live play-by-play** (your team's games): on-court window for each team (points, fouls, +/-), MIN and +/- in the live box score, on-court rows marked, Home / Away and record under each team name (regular season W-L; playoffs add playoff W-L). Records are the ones going into that game. The final box score shows the same under the team names. Needs the engine log fields `pbp[i][8]` (ten on-court ids when the lineup changed) and `[9]` (seconds); `pbpReplay(g, n)` rebuilds court, minutes and +/-. Older saves have no lineup data: their live view shows the starters and 0:00 minutes.
- **Scouting report**: "Scout" button on Next up (Standings), upcoming days on Schedule, and undecided playoff series. Team vs team table, best players, position matchups, playstyles, what to watch, meetings this season.
- **Playoff bracket in one window**: first conference left (West in NBA mode), second right, Finals in the center, play-in boxes outside, seeds 1-8 each side, TBD slots fill as series end. "Round view" switches to the old columns.
- **Ticker** under the header: News, Stats, Rumors. Filter box, × to hide (Show ticker brings it back), pauses on hover. Rumors come from real sim state (trade requests, teams listening on offers) and league-log rumors.
- Tests: `node tools/t30b-ui.js` (17/17), `tools/browser-v30b.py.txt` (136/136, desktop + 390px).

## v30a UI (Sonnet, Nov 15 2026): Progression page, two-way release + refusal message, pipeline popup, FA filter, type-change chips, live-draft targets, trade filters, buyers and sellers

UI only: `src/app.js` + `src/styles.css`. Test: `tools/browser-v30a.py.txt` (rename to `.py`, serve the folder, `python3 browser-v30a.py PORT`; 95 checks at 1300px and 390px, plays a season and clicks through the offseason).
- **#20 Progression page:** view `review` (League → Progression, only while `L.offSummary` exists, i.e. until the next season starts). `vReviewPage` wraps `vReview`. During `off-review`, Standings and My team show `reviewBanner` (link to the page) instead of the whole report.
- **#16 Two-way release:** `twRelDialog(pid)` (confirm → `releaseTwoWay`), button on the My team two-way table and the player page (`data-x="twrelc:id"`).
- **#17 Pipeline popup:** `pipeDoneDialog`, queued in `afterRun` when `season-done` → `off-review` (once per season, `L.pipeSeen`). Champions per league, up to 4 stock-up and 4 stock-down prospects of this draft class, buttons: Open draft board / Open Pipeline / Later.
- **#12 Can afford:** `ui.faAfford`; a free agent fits when `p.ask || p.mval` ≤ max(MINSAL, `faRoom`).
- **#14 End of free agency:** `faEndBar` (`#fa-end`) clicks the header `faend` button, so it keeps the existing rule: stops early if a player wants to talk.
- **#15 Type changes:** `typeDiff(m)` splits "A + B → C + D" into added / dropped / Elite up / Elite down / kept; `typeMoveRow` draws chips (`.tchg.tadd|tdrop|tkeep`) and a kind pill (New type, Type replaced, Type dropped, Now Elite, No longer Elite).
- **#11 Live draft targets:** in `liveDraft`, `tgtOf(p)`: `dir` when his consensus rank is within 2 of one of your remaining overall pick numbers, else `watch` when on your watch list. Rows get `.target`, a pill and `data-tgtk`; `#livetgt` lists next pick and targets left.
- **#4 Completed trades filters:** `ui.trF` (`''`, `pp`, `kk`, `mix`); `trKind(t)` from `aIn` / `bIn` / `cIn` (players and picks). Records without `aIn` / `bIn` only show under All.
- **#9 Buyers and sellers:** `buyersSellersPanel` on Trade center. Buyers: all-in, contender, push, hopeful, rising. Sellers: tank, rebuild, retool. Status is the AI's `t.status` (or the mode when no status yet). "Trade" sets the trade partner and clears the builder (`data-trwith`).
- **#13 UI:** `signTwoWay` refusals ("turned down the two-way deal") are kept in `ui.twNo` and drawn by `twNoHtml` on the player page until the day or phase changes.

## v30a logic (Opus, Nov 15 2026): two-way refusals, roster flag, best of 7, real rookies, real jersey numbers

Engine / data only (no UI polish). Test: `node tools/t30a.js [quick]` (SEED, GAMES env).
- **#13 Two-way refusals** (`league.js`, just above `dropTwoWay`): `twWillSign(L, p)` → `{ ok, why, ch, k }`. A free agent can turn down a two-way deal when he expects a standard contract: market value above the minimum (`k: 'mval'`, ~80-95%), rating at or above the league bench line (`twBenchLine` = median 13th-best OVR; `'ovr'`, 40-70%), or just holding out (`'hold'`, 3-12%). The market cools: x0.8 in the first half of the season, x0.5 in the second half, x0.85 in preseason. One answer per player per week in season (per phase in the offseason), from a fixed hash, so asking twice gives the same answer. Reason text is returned by `signTwoWay` (your Two-way button shows it). Drafted 2nd-rounders never refuse (draft path, and their drafting team in free agency before they play). `aiFillTwoWay` skips refusers and tries the next player; AI teams also retry open slots weekly (`twoWayDay`, until 80% of the season). Tunables: `TW_REJ`.
- **#22 Roster needs** (`rosterNeeds`): with 15 players the physical need (`RN_PHYS = ['ath']`) is never "Fix now" (capped at "Fix this summer").
- **#24 Best of 7** (`engine.js` `PO_BIG_BEST = 7`): 30-team leagues play every round best of 7 (home games 1, 2, 5, 7); play-in unchanged; 16-team leagues unchanged (best of 5, Finals 7). Preseason odds (`seasonOdds`), bracket labels and the How it works text updated. Series already started in an old save keep their length.
- **#25 Real rookies** (`src/nba-setup.js` `nbaRookies`): new NBA league: real players with 0 years of service (the 2026 draft class, undrafted first-years, Markovic) get `rookieSeason = 1`, so ROTY and All-Rookie are awarded after season 1 (55 players).
- **#10 Jersey numbers** (`src/nba-setup.js` `nbaJerseys`, CSV from project doc `claude/nba/jersey-numbers.csv.txt` embedded as `NBA_JERSEY_CSV`): matched by team + name (accents, punctuation, case ignored); blank = random free number; a duplicate on a team (MEM #1 Clayton / Pippen) keeps the first row, the second gets a random free number; real players cut to free agency at the start keep their listed number if it is free where they sign; `"00"` is its own number (string `'00'`; the name/number editor accepts it). Two-way players are included. Stats of the last run: `NBA_JERSEY_LAST` (481/500 matched, 423 set, 57 blank, 1 duplicate, 19 not on that team at start).
- **Loading:** `src/nba-setup.js` is a new file (kept out of `nba-2026.js` so `build.py` rebuilds don't drop it). Called from `newLeague` right after `nbaPopulate` (`nbaSetupV30a`). `index.html` and `tools/load.js` load it.

## v30 T (Sonnet, Nov 13 2026): season to-do list + Knicks logo

UI only: `src/app.js` (block "v30 T" just above `render()`) + `src/styles.css`; `league.js` / `engine.js` unchanged. Franchise mode only.
- **Where:** panel at the top of My team → Overview (`#todo`), header chip `#todochip` ("To-do 4", ★ when a starred item is open, click opens the panel), toast (`#todotoast`) at each phase start, 3 days before the trade deadline and in the last regular-season week (once each per season).
- **Groups** (`todoGroup()`): Season start (day < 7) · Early season (< day 21) · Mid-season to the deadline · Deadline to season end · Playoffs · Offseason. 33 items, text from PROGRESS.md "v30 T". The panel shows the current phase; "All phases" shows all six.
- **Rows:** tick (hand tick always works), text with the why-it-matters tooltip, ★, "(auto)", Open (runs the page / dialog link), Hide (per item, Show hidden / Unhide). Auto-checks read existing state: watch list (3+ prospects), `p.focus` or the Training check, Lineup & rotation opened, `p.core`, `canExtend` + willing, `userRosterProblem` + `TW_MAX`, `dramaOpen` / `mtgOpen` / morale, open promises due within 14 days / 10 games, `ivOpen`, `pressActive`, deadline day, season review opened, top-5 happy.
- **Optional sim stop** (checkbox in the panel, `L.todo.stop`, default off): Sim week / Sim to deadline / Sim to end stop once at deadline − 3 and once at last week − 7 when a ★ item is open, with a "Sim paused" dialog. Sim day never stops.
- **Off** in commissioner mode, when jobless, and during autopilot (`todoOn()`): no chip, panel, toast, stop or `L.todo`. Old saves get `L.todo` when first needed. State: `L.todo = { stop, s, tick, hide, seen, toast, stopped, fold }`; season fields reset when `L.season` changes.
- **Knicks logo:** was the same crown as the Kings. New original `skyline` emblem (`EMB.skyline` in app.js); `NYK` in `NBA_TEXT.emblem` now uses it (alt: star).
- Test hook: `window.__pbl.v30.todo`. Tests: `tools/browser-v30t.py.txt` (54 checks at 1300px and 390px: panel, chip, auto-checks, tick, hide, reload, reminders, sim stop, commissioner, autopilot, old save, Knicks vs Kings); `t27.js` 71/71, `t29.js quick` 19/19, `browser-v30.py.txt` 44/44.

## v30 P + G (Sonnet, Nov 13 2026): compact philosophy window + NBA emblem logos

UI only: `src/app.js` + `src/styles.css`. `league.js`, `engine.js`, `nba-text.js` unchanged.
- **P** `philPanel(c, team)`: one grid line per setting (`.sl-row`): name · low label · slider (system-default tick kept) · high label · value (`#slv-<key>`). The `NBA_TEXT.sl` trade-off text (plus low ↔ high and the default) is now the row `title` tooltip, for your coach and AI coaches. One "How to read this" line (`.sl-how`). Reset button sits in the heading (your coach only); sliders are disabled for AI coaches. At 600px and below the rows use the short names / words (`SL_SHORT`, `SL_WORD`) so each row stays on one line, no sideways scroll at 390px. The panel is on My Team → Roster → Lineup & rotation, and on every coach page.
- **G** `EMB` (29 original motif drawings, 100x100, solid shapes in 2 colors) + `nbaEmblemLogo(t, small, size)`, called from `logoBody` in NBA mode only. Emblem on a rounded tile in the team colors (accent goes through `hexContrast` >= 2.2, else white / black). Size >= 40 adds a wordmark band with `NBA_TEXT.emblem[abbr].word`; small sizes show the emblem only. No emblem entry -> the old initials badge (`nbaLogoBody`). PBL teams and the 40 pipeline teams (`pipeLogo`) keep their logos. `logo()` now passes `size` to `logoBody`.
- Test hook: `window.__pbl.v30 = { logo, logoBody, hexContrast, pipeLogo }`.
- Tests: `tools/browser-v30.py.txt` (44 checks: 8 one-line rows, how-to line, tooltips, live value, reset, AI coaches disabled, 30 NBA logos large + small, PBL / pipeline logos unchanged, 390px, no page errors; serve the folder, rename to .py, `python3 browser-v30.py PORT`). `t27.js` 71/71, `t29.js quick` 19/19.

## v29 Sonnet part (UI + tests; `src/app.js` + `src/styles.css`, nothing in league.js / engine.js)
All new code is one block just above `vNews` ("v29 Sonnet part"), plus small hooks.
- **S1 Pipeline tab**: League > Pipeline (`vPipeline`, view `pipeline`). Sub-tabs College (NCHF) / International upper (EABL) / International lower (APBA) (`ui.pipeLg`). Champion + bracket (`pipeBracket`, series score only when more than one game; APBA Finals MVP), standings (`pipeStandings`; NCHF grouped by `PIPE_CONF` with conference record), leaders top 5 (`pipeLeaders`), awards by `PIPE_AW[lg]` names + NCHF conference awards (`pipeAwards`), rosters with team select (`pipeRoster`: real players from `pipeRosters(L, L.pipe.s)` plus any player with a kept line for that team/season, so drafted players stay listed after the draft; fillers `t[i].f`), award history from `L.pipeHist` (`pipeHistory`). `res` null: "Season results arrive after the Finals." Refs without `id` are plain text. Roster lines show "—" in a new season until the Finals (note shown). A few rosters list 11, not 12: a club pro who signed away before playing has no line.
- **S2 Colors**: `PIPE_HEX` (color name to hex), `pipeLogo` (initials badge via `nbaLogoBody`), `pipeChip` (abbr chip, contrast-checked), `pipeTl` team link, swatches in the roster header.
- **S3 Player page**: `pipeCollegePanel` ("College / International": per-season lines, Pro tag for `x` rows, class year) and `preHonorsPanel` ("Before the pros": `preHonors`, ×n, league, conference, season chips) via `pipePlayerPanels`, for prospects, active, retired. Hall of Fame list adds "· n before the pros" (`hofPre`). Season labels use `seasonName(s)` (not `yr(s)`), like the rest of the UI.
- **S4 Draft**: "School / club" column (`pipeSchoolTd`, `pipeLabel` + class year for college, "No team") on the director's board and the consensus / mock tables; stock chip `stockChip` (▲d green / ▼d red, tooltip `z`) only when `p.stock.s` is the latest pipeline season; prospect page shows last line + `PIPE_ROLE_NAME` role.
- **S5 Call-ups**: club chip + league on free agents when `p.club.s === L.season`; "Call up" button (free agents list and player page) while `pipeCallable(L)` lists him; `callUpDialog` shows the buyout, calls `callUp`, shows `res.msg`. Finances: "International buyouts" row and history column `intlBuy`. Note for Opus: `seasonProjection` leaves `intlBuy` out of expenses / profit (the season-end books include it); the Finances view adds it to the projection itself.
- **S6 News**: "Pipeline" filter chip (`x.k === 'pipe'`); feed posts of event `pipe` show a Pipeline pill + player link.
- Tests: `tools/browser-v29.py.txt` (rename to `.py`, serve the folder, `python3 browser-v29.py PORT`; plays one autopilot season): 69 checks. Hooks for tests: `window.__pbl.pipeUi`. `node tools/t29.js` 37/37, `t288.js` 35/35, `auto.js` 10/10.

## v29 (Opus, Nov 13): Draft pipeline lite — college (NCHF) + international (EABL upper, APBA lower)
Logic only. `src/league.js` block "v29 Draft pipeline lite" (+ FLAVOR `pp.*`, `fd.pipe.award`), above `module.exports`; quick stat sim in `src/engine.js` (end of file). Data: `PIPELINE-SPEC.md` (user's names, codes, conferences, colors, awards, role targets; renames approved). UI: `SONNET-TASKS.md`. Text: `HAIKU-TASKS.md`.
- **Leagues** (`PIPE_LG`, `PIPE_TEAMS`, `PIPE_CONF`): NCHF 16 teams / 4 conferences of 4, 30 games (9 conference); EABL 12, 33 games; APBA 12, 44 games. Roster 12 (real players + light "filler" players `L.pipe.lg[lg].t[i].f` = {n, p, y, a, o, ln, r}; not in `L.players`).
- **P1 college years**: `p.yrsCol` 1-4 (`pipeColYrs`, `PIPE_YRS_BY_AGE`; gen / top tier ≤21 → 1). On the roster for seasons `p.pFrom`..`p.draftYear`. Classes now **4 drafts ahead** (`initDraftClasses` S..S+3, `finishDraft` → `genClass(S+4)`). Result ≈ 28/23/23/27 %, top-10 college picks ~70% one-and-done.
- **P2 sources** (`pipeAssignClass`, run in `genClass`): exact quotas 70% college (`p.src` 'c') / 25% international ('i', 1-3 club seasons `p.yrsIntl`; tier gen/top or pot 72+ → EABL, else APBA) / 5% other ('o'). Team = least-loaded (`p.pl`, `p.pt`). NBA mode: real 2027 class from `p.school` (`PIPE_INTL_SCHOOL`: Baskonia, Cedevita Olimpija, Nanterre, Trento → EABL; South East Melbourne → APBA; colleges → NCHF team by name hash). `pipeLabel(L, p)` = real school, else team name.
- **P3 international**: `pipeBuild` (startNewSeason, new league, old save): unsigned FAs under 60 ovr get a club (`p.club` = {lg, t, s, out}): age 30+ or 48+ → EABL (4 imports/team), else APBA (2 imports/team). Still free agents. Notable ones (54+ or fame 40+) make news.
- **Season** (`pipeSeason`, first line of `startOffseason`, right after the Finals): rosters → pecking order (rating + noise) → roles → lines (`pipeLines`) → standings (results only, `pipeWin`) → playoffs → awards → lines on players → stock → news. ~15-50 ms.
- **Playoffs (results only)**: EABL Final Four (1v4, 2v3, final; single games). APBA top 4: semis best of 3, Finals best of 5, Finals MVP. NCHF Founders Cup: 4 conference champions (conference record) + 4 best others, seeded by record, 8-team single elimination. `L.pipe.lg[lg].res` = {s, st [[tid,w,l,cw,cl]], po [{r,a,b,w,sc}], champ, ru, aw, lead}; NCHF also `seeds`, `confCh`.
- **P4 stats**: role targets `PIPE_ROLES` (spec, [pts, reb, ast, min]; NCHF 'walkon' = 10th man+, not in spec). Each role is fitted so its average equals the spec. Hidden variance: `PIPE_SIM` situation factor (SIT_SD 0.5, clamped 0.5-1.75) + pecking-order noise (RANK_SD 10); soft ceilings `PIPE_KNEE`. Production `pipeVal` vs true rating: r ≈ 0.63 (target 0.6-0.7). Role kept on `p.pRole`.
- **P5 stock** (`pipeStock`): production vs what scouts expected from their read of his level → z; `p.scout` moves round(z×1.4), max ±3 a season, ±6 total (`p.stockSum`); `p.stock` = {s, d, z}. Mocks / boards follow `p.scout`.
- **P6 awards** (`PIPE_AW`, spec names): NCHF POY / Freshman / DPOY / Sixth Man, All-NCHF 1st + 2nd, All-Freshman, All-Defensive, per conference POY / Freshman / All-Conference 1st + 2nd (`res.aw.conf[c]`). EABL MVP, Best Defender, Rising Star (<22), Golden Net (ppg), All-EABL, All-Defensive. APBA MVP, Finals MVP, DPOY, Best Sixth Man, Rookie of the Year (first-season locals), All-APBA, All-Defensive. Winners as {id?, n, t} (fillers have no id). Leaders top 5 (`res.lead` pts/reb/ast/stl/blk).
- **P7 news**: `pp.sign`, `pp.champ.<lg>`, `pp.award`, `pp.breakout`, `pp.stockUp`, `pp.stockDown`, `pp.declare` (top-10 mock college players in their draft year), `pp.callup`; feed `fd.pipe.award`. All news `k: 'pipe'`.
- **P8 call-ups**: `callUp(L, pid, tid)` (min deal, rest of season; refuses full rosters). Any in-season signing of a club player (FA, AI, you) goes through `pipeLeave` from `signContract`: `p.club.out` = share of season played (pro-rates his club line), EABL buyout `pipeBuyout` 0.3-1.5M → `t.fin.intlBuy` (expense; `finHist.intlBuy`). AI: `pipeDay` weekly, teams with 2+ players out 10+ days and <13 healthy, max 2 a week. `pipeCallable(L)` for the button.
- **P9 history**: `p.pre` [{s, lg, tid, gp, min, pts, reb, ast, stl, blk, tpm}] per game, kept forever for drafted players. Pros on clubs: lines flagged `x: 1`, only the latest kept. Undrafted: last line only (`pipeAfterDraft`).
- **P10 honors**: `p.preAw` [{s, lg, a, c?}] (awards + champion + achievements `PIPE_ACH`: stat leaders, 1,000 / 2,000-point college career, triple-double season). Kept through the draft and retirement. `preHonors(p)` groups them for "Before the pros". HOF: `pipeHofPts` (max 40) added in `legacyScore(p, null)`. `L.pipeHist[s][lg]` = {ch, ru, aw}.
- **Saves**: `pipeMigrate` (in `migrateLeague`): 4th class, sources for old prospects, rosters. ~60-90 KB after 2 seasons (~1.4% of a 30-team save). `pipeBytes(L)`.
- **Fix (v28.8 bug)**: the mentor positive moment wrote `kid.wing = {by, s}`, overwriting wingspan → NaN fit → NaN coach pay → NaN contracts ("$NaNM"). Now `kid.mentorBy`; `pipeMigrate` repairs wingspan and NaN contracts in old saves.
- **Tests**: `node tools/t29.js` 37/37 (seeds 3 and 11; `quick` skips the 2-season part). t288 35/35 (seeds 3, 7), t287 11/11, t27 (NBA) 71/71, t266 24/24, auto 10/10.

## v28.8 Sonnet part (UI + tests)

All in `src/app.js` (new block just above `// --- dynasties & eras ---`) + a few lines in `src/styles.css`. League logic untouched.
- **S1** `suspPill(p)` (SUSP n chip, tooltip = team/league, reason) added to `injPill` (roster, lineups, trade lists), player page header, rotation panel ("Suspended, n games left" rows) and the lineup editor (picker skips suspended starters). Injury report: "Suspended players" table (`suspReport`). Player page buttons **Suspend…** (`suspendDialog` → `suspendPlayer`, error shown in the dialog) and **Meet**, your players only.
- **S2** `dramaDialog` lists `drChoicesFor(ev)`; Suspend shows `drSuspGames(ev)` games; result shows `ev.fine` (`fineStr`) or `ev.sg`; conduct shows "What happened" when `ev.text` lacks `ev.what`. `lockerPanel`: green "Positive" tag for `ev.pos`, fine / games next to the choice.
- **S3** League > **Discipline** (`vDiscipline`): `discLeaders` for techs / fines / games / flagrant points, `L.fines`, `L.susps`. Team finance: "Fines collected" and "Pay saved on suspensions" rows (`t.fin`, shown as added at season close because `seasonProjection` does not include them) and "Fines" / "Susp. saved" history columns (`t.finHist`).
- **S4** `ivDialog`: header button **Interview** (`ivOpen`), `interruptKind()` returns `'iv'` (toggle `L.pauseIv`, checkbox in the dialog); intro `fl('iv.intro.' + stage)`, 3 questions, 4 answers, effects after each. Button tooltip (`SIM_TIP`): expires after 7 days, rep −2.
- **S5** `mtgDialog`: **Meeting** header button; player requests (`M.by === 'player'`) stop the sim (`'mtg'`); options from `mtgOptions(L)` (min shows minutes), result shows promise made, morale, trust, harmony.
- **S6** `promisesPanel(t)` on My team under the locker room (status Open / Kept / Broken / Void, due game / deadline / contract end). Player page: "Trust in you" bar (`gmTrustOf`) and morale rows Talked with you / Your promise / Team suspension. How it works: new "Locker room 2" paragraph.
- Test hooks: `window.__pbl.interruptKind()` and `window.__pbl.dlg('iv' | 'mtg' | 'drama')`.
- **Tests** `tools/browser-v288.py.txt` (rename to `.py`, serve the folder, `python3 browser-v288.py PORT`): 45/45 at 1300 px and 390 px (suspend from the player page + chip + error on a second try, conduct drama Suspend, discipline fine, 3-question interview, meeting + promise + Promises panel, player-requested meeting stops the sim, Discipline page rows, finance Fines row, no sideways scroll, dialogs fit, no page errors). `t288.js` 34/34, `t287.js` 11/11, `t27.js` 71/71, `t266.js` 24/24, `auto.js` 10/10.
- Note: the "Susp. saved" history column is only visible after a season closes (not covered by the browser test).

## v28.8 (Opus, Nov 13): locker room 2 — positive moments, fines, suspensions, media interviews, one-on-ones
Logic in `src/league.js` block "v28.8 (Opus): locker room 2" (+ text block "v28.8 text"), above `module.exports`. `src/engine.js` `buildSide`: suspended players (`p.susp.g > 0`) are left out like injured ones (3 filters). UI is not done yet: `SONNET-TASKS.md`; extra text variants: `HAIKU-TASKS.md`.
- **Positive moments** (`posWeek`, weekly inside `dramaWeek`, every team, no decision): chance 0.05 (+0.03 harmony 60+, +0.03 winning 55%+, max 0.15). Kinds `POS_KINDS`: mentor (vet takes a young player under his wing, `kid.wing`), sacrifice (vet accepts fewer minutes), trip (player-led team trip), praise (young breakout, 14+ ppg), rally (close win in the last week), charity (hype +3, fame +2, owner trust +1 for you). Effects `POS_FX` (harmony, morale, hype). Stored in `L.drama` with `pos: 1`. About 40-70 a season league-wide.
- **Conduct incidents**: new drama kind `conduct` (`conductPick`: low coachability or hot temper; `ev.sev` 1-5, `ev.what`). New drama answer `suspend` (`DR_CHOICES`, `drChoicesFor(ev)`: feud / late / coachRift / callout / conduct; games `drSuspGames`: conduct = sev, coachRift 2, else 1). AI suspends conduct sev 3+. `discipline` now fines for real (`ev.fine`).
- **Temper** `temperOf(p)` 1-99, fixed per player (hash of id) around coachability; `tmpK` = e^((tmp−50)/16), max 5.
- **Fines** (`finePlayer(L, p, off, kind, why, mult)`): salary × `LR2_FINE[off]` (tech 0.02%, ejection 0.05%, flagrant 1/2 0.05%/0.12%, fight 0.2% × games, late 0.1%, discipline 0.15%, conduct 0.2%), at least $2K (`fineStr` shows $K). Team fines → `t.fin.fines` (revenue at season close); league fines → `L.lgFines[season]`. Log `L.fines` (150), season totals `p.disc` (`discOf`: tech, poTech, flag points, ej, fights, fines, suspG).
- **Suspensions** (`suspend(L, p, g, 'team' | 'league', why)`): `p.susp = { g, k, why, s, gid, lost }`; unpaid: salary × g / season games saved to `t.fin.suspSaved` (off payroll cost at season close; `finHist` has `fines` and `suspSaved`). Served one per team game in `lr2Game` (after every game, playoffs too; carries into next season). Log `L.susps`. Your call: `suspendPlayer(L, pid, 1-5, why)` (morale −6 −2/game, harmony +2 or −2 for a star 3+ games, rep +1).
- **League discipline** (`lr2Game`, per player who played: rate × temper × minutes × heat (playoffs 1.25, close game 1.15, rivalry 1.3)): techs (`techRate` 0.021; 2nd tech = ejection), every tech from 16 (scaled to season length) and every 2nd after = 1 game; playoffs 7. Flagrants (`flagRate`, 18% are flagrant 2 = ejection, 40% of those get 1 game); 4 flagrant points = 1 game, each point after = 1 game. Fights (max 1 a game, the two hottest players): both ejected, instigator 2-3 games (+2 for a hothead), the other 1-2, fined by games. A season (82 games, 30 teams): ~0.5 techs a game, leader 12-15, ~60 flagrants, 4-10 fights, ~20-40 league + ~15 team suspensions. `discLeaders(L, k, n)`.
- **Media interviews** (team mode, your GM, not on autopilot): `ivTrigger(L, stage)` on day 3 (`open`), 4 days before the deadline (`deadline`), your first playoff game (`playoffs`, not play-in) = 2-3 a season. `L.iv = { id, stage, outlet (IV_OUTLETS), qs: [{ k, n, pid, v, ans, fx }] }`; 3 questions from `IV_Q` by stage and context (`need`: unhappy player, coach on the hot seat, young player, locker trouble, tax, series opponent); 4 answers each (`ivText`, `ivAnswers`, `ivAnswer(L, qi, ai)`); effects hype / owner trust / media rep / harmony / subject morale / rotation morale. Some answers are claims (`L.claims`: title / playoffs / series), settled at season end (`claimsSettle`: rep ±, trust −). One open; 7 days unanswered = expires, rep −2. "He is not going anywhere" makes a `stay` promise.
- **One-on-ones** (`L.mtg`, one open, 7 days): you ask (`meetPlayer(L, pid)`, 14-day cooldown per player) or a player asks (`mtgRequests`, weekly 25%: trade request > feud > unhappy > young riser; ignored = morale −3, trust −5). `mtgOptions(L)`: start / min (v = mpg + 6, max 34) / ext / trade / patience / challenge / feud / praise; `mtgAnswer(L, k)`. Player trust in you `p.gmTrust` (`gmTrustOf`, 50) scales promise and patience effects.
- **Promises** (`L.promises`, `mkPromise`, `promiseList`, `promiseLabel`, `hasPromise`): start (60% starts) / min (mpg ≥ v − 2) judged over the next ~12 games he is available; trade by the deadline (next season's if made after it); stay (not traded before the deadline); ext (new deal with you before his contract runs out). `checkGmPromises` weekly (`lr2Day`) and at season end (`lr2SeasonEnd`, start of `startOffseason`). Kept: morale +5, trust +10, harmony +1. Broken: morale −12, trust −20, harmony −3, rep −1, feed post. Void if he leaves (or the autopilot takes over).
- **Morale parts**: `talk` (±4 for 21 days after a meeting), `gmPromise` (+2 open, −6 broken this season), `susp` (−3 on a team suspension).
- Hooks: `afterDay` → `lr2Day`; `recordGame` → `lr2Game` + playoff interview; `startOffseason` → `lr2SeasonEnd`; `closeSeasonFinance` (fines, saved pay); autopilot → `lr2Auto` (drops open interview / meeting, voids in-season promises). Counters `LR2_CNT`; tuning `LR2_FX`, `LR2_FINE`.
- Tests: `tools/t288.js` (one season in team mode with your answers, playoffs, season close: 34-35 checks; `SEED`, `NBA=1`, `GAMES`). Passed seeds 3 / 7 / 11 and NBA mode; `t287.js` 11/11, `auto.js` 10/10.

## v28.7 (Opus, Nov 13): multi-season autopilot + fast mode, locker room drama, dynasties & eras, mobile layout
All new logic is in `src/league.js` (blocks "v28.7 (Opus): multi-season autopilot", "locker room drama", "dynasties and eras", above `module.exports`); UI in `src/app.js` (block "v28.7" above `multiBtn`); styles at the end of `src/styles.css`.
- **Autopilot** `autoBegin(L, n, fast)` / `autoStep(L)` / `autoEnd(L)`: hands your team to the AI (`L.user = null`, `L.mode = 'team'` so AI trades go straight through even in commissioner mode), runs every phase in order (regular → play-in → playoffs → offseason → draft → re-sign → FA → next season) and stops at `off-ready` of the last season. No stops: press conferences, offers, FA inbox and locker room issues are dropped or settled by the AI. `L.auto` is saved, so a reload mid-run gives the team back (`setLeague` calls `autoEnd`). `autoEnd` returns the summary (`L.autoLast`): one row per season (W-L, result, status, best player, payroll, cash, owner trust, coach, champion) and the AI's moves for your team (news cats tx / trade / draft / coach). Your team has no AI GM afterwards (`t.gm = null`).
- **Fast mode**: saves once at the end, no screen updates, feed trimmed to 60 posts. Engine speedup for everyone (same results, checked bit-for-bit): `slD`, `slWeights` and `fit` reuse their cache inside one game (`ENG_TICK`, set by the `playGame` wrapper around `playGame0`); about 15% faster games. Browser: about 16 s a 58-game season.
- **UI**: "Sim seasons…" header button in every phase (1 / 2 / 3 / 5 / 10 / 20 or any 1-30, fast mode checkbox) → `runAuto`; header shows "Autopilot · season k of n · …" and a progress bar; "Stop autopilot" finishes the current step and gives the team back. `autoSummaryDialog` (table, dynasty watch, moves by season, link to Dynasties & eras).
- **Locker room** (`t.lr.v` harmony 0-100, 55 normal, `lrLabel`: Tight-knit / Healthy / Steady / Uneasy / Divided / Toxic): `dramaWeek` (weekly in `realismWeek`) rolls an incident per team: chance `DR_FX` 0.07 + 0.04 per unhappy regular + losing streak 5+ + low harmony (max 0.32). Kinds (`drPick`): feud (two egos / low-coachability players; both −5, `p.feud` 21 days → morale −4), vetMin (30+ losing minutes to a young player on a Rebuild / Tank / Rising team), callout (star after a losing streak), meeting (players-only; good with a leader / mentor, +9), late (fine), coachRift (adds coach friction if coachability < 45), bond (win streak, +8). AI teams answer at once (`drAiChoice`); yours opens a decision (`L.dramaOpen`, `dramaOpen`, `answerDrama(L, choice)`; `DR_CHOICES` talk / player / coach / discipline / ignore, effects `drChoiceFx`, unanswered after 7 days = ignore). Morale parts `locker` (−4..+3) and `feud` (−4) via `drMorale` in `moraleParts`. News kind `drama`, feed posts `fd.drama.*`. About 30-45 incidents a season league-wide.
- **Locker room UI**: sims stop for your incidents (`interruptKind` 'drama', can be turned off: `L.pauseDrama`), header "Locker room issue" button, `dramaDialog` (5 choices with hints, then the effects), `lockerPanel` on the team page (harmony bar, open issue, feuds, last 6 incidents), morale panel rows "Locker room" / "Feud with a teammate".
- **Dynasties & eras** (History tab): `dynSeasons` (real NBA seasons in NBA mode + this league), `dynasties` (3+ titles within 6 seasons, or back-to-back + a 3rd Finals, or 4+; tiers Mini-dynasty / Dynasty / Legendary), `dynCore` (players on 2+ of the titles), `dynWatch` (last 5 seasons score: title 10, Finals 5, conf finals 2, 2nd round 1, 1st round 0.5, best record 2; labels Dynasty / Dynasty in the making / Contender / Rising power), `dynEras` (5-season blocks; owner = most points with 2+ titles, else "Open era").
- **Mobile pass** (≤700px): compact header, sim buttons in one swipeable row, full-width search, 36px tap targets, 16px inputs (no iOS zoom), swipeable subtabs, smaller tables, bottom-sheet dialogs with a sticky button row, selects never wider than the panel. Every page checked at 390px: no sideways scroll.
- Tests: `tools/auto.js` (autopilot in team mode: 10 checks), `tools/t287.js [seasons]` (drama for 1 season with your answers, then autopilot, dynasties; 11 checks), `tools/browser-v287.py.txt` (23 checks: autopilot from the UI, summary, drama dialog, dynasties tab, mobile overflow on 6 pages, dialog fit).

## v28.6 Sonnet: attribute panel, League > Players, Lakers tuning (Nov 13)
- Player page → Attributes: values are rounded (athletic ones showed long decimals and overlapped the next column); **Traits is now the first column**, next to Athletic / Offense / Defense / Intangibles / tendencies, all in one row on wide screens (`.attrs.on`, columns 185px+). Injuries and Coach fit rows are compact (`.arow2.stk`).
- League → **Players** (`vPlayerDir`): one sortable table of every active player with team / position / search filters. **Info** tab: age, pos, archetype, ovr, pot, fit with current coach, mood, Ath/Off/Def/IQ group averages, contract, years, option. **Stats** tab: this season's per game stats (zeros at the start of the season), Regular season / Playoffs.
- Lakers (NBA mode data): floors in `NBA_BACK`: Kessler 72 (ratings + tendencies set exactly in `NBA_SET`, src/nba-setup.js: paint-only rim protector, no threes, poor FT, contest 97; tools/kessler.js), Reaves 78, Mamukelashvili 62, LaRavia 58, Ziaire Williams 55, Thybulle 52. Reaves ball dominance 72 (`NBA_PX`). JJ Redick: system → iso (star-focused, pick-and-roll heavy; ball movement slider ~17), coach rating 68 (off 68 / def 77 / dev 66), `NBA_COACH_X`. Chemistry: his coach object has `ch0`, so teamChem components and duo chemistry never go below 0 (engine.js `teamChem`).
- Tests: t27 71/71, `tools/browser-v286.py.txt` 9/9.

## v28.5 Sonnet F5: real season + playoff stats for current players (Nov 13)
- Data: user-uploaded BBRef season Totals (RS 2003-04 to 2024-25, playoffs 2004 to 2026). `NBA_CAR2` = real RS rows for 313 role players (replaces est rows); `NBA_CARPO` = playoff rows for 346 players (stars + role players). 510 of 519 players have real rows; 9 keep est rows (not found, or only 2025-26 data). Stars keep their hand-checked RS rows (checked vs upload: 676/677 rows agree; Durant 2022-23 PHX fixed to 8 GP / 208 pts).
- Row = 25 values like `NBA_CAR`. PER (Hollinger uPER, league-normalised to 15), WS (WS/48 from PER), BPM (0.72 x (PER - 15)), VORP = (BPM + 2) x MP / (48 x 82) are **estimated from the box score** (flag `ap`, shown as "~" with tooltip "estimated from box score"). USG% is empty for these rows. TS% and per-game values are exact. League totals per season were taken from BBRef league pages. Team pace is approximated by league pace.
- Code: `nbaPoRows(p)`, `nbaC2Fix`, `nbaRowAp`; `nbaEstRows` uses `NBA_CAR2`. UI: Player → Real NBA seasons has a Regular season / Playoffs toggle (`ui.pSet`); History → League records has a "Career playoffs" block (real + sim playoffs).
- Size: nba-2026.js 261 KB → 544 KB.
- Tests: t27 71/71 (role-player est check now picks an unmatched player), `tools/f5.js` 9/9 (LeBron playoff PTS 8,521 / GP 302 from BBRef lookup, Curry 2016-17, Marcus Smart BOS/MEM/WAS, no est rows for matched players), `tools/browser-f5.py.txt` 8/8.

## v28.4 Opus F4: Hall of Fame speeches + season recaps (Nov 13)
- league.js `hofSpeechFacts(L, p)`: top 2 coaches by seasons together (sim seasons, from `L.history` standings `cid`); top 3 teammates by shared minutes (sim `p.hist` same season+team, real `NBA_CAR` same season+team, 2025-26 rosters from `NBA26`); family (`relatives`); titles / MVPs / Finals MVPs; team he thanks first = most seasons (sim + real).
- `seasonRecapFacts(L, S)`: champion + Finals score, Finals MVP (playoff ppg), MVP line, best record (if not the champion), biggest surprise (+8 wins or more vs last season, 82-game scale), Rookie of the Year, notable retirements (HOF or legacy 150+, top 3).
- `hofSpeech` / `seasonRecap` build 3-6 sentences from `NBA_TEXT.story` (nba-text.js, `hof.speech.*` and `recap.*`, 4 wordings each, picked by hash so text is stable). Used in both league modes.
- UI: History → Awards and Hall of Fame: "Speech" (collapsible) under each inductee. Season page: "Season recap" panel. `startOffseason` stores `h.recap` and logs a "Season recap:" news item (old seasons build it on the fly).
- Tests: `tools/f4.js` (NBA 3 seasons 40/41 → fixed sentence count check; 1 season 20/20; fictional 2 seasons 7/7), `tools/browser-f4.py.txt` 5/5, t27 70/70.

## v28.3 Sonnet F3: charts (Nov 13)
- `lineChartSvg` (app.js): inline-SVG line chart in the finance-chart style (grid, muted axis labels, accent line, hover titles, de-overlapped end labels).
- Player page: **Overall rating by season** (sim seasons from `p.hist[].ovr` + rating now; real NBA seasons skipped).
- Standings: **Standings race** (wins by game day, one line per team, East/West toggle `data-racec` → `ui.raceConf`). Engine `raceRec` saves `L.race = {s, d:[day], w:[[wins×30]]}` every 7 game days + last day; current season only (resets on a new season).
- Team → History: **Franchise wins by season** (sim seasons from `L.history` standings + this season so far). The data has no real season W-L (NBA_HIST only holds champions / awards), so real history shows as a title count + last title line.
- Test: `tools/browser-f3.py.txt` 9/9 (charts render, toggle, race reset, no page errors). t27 70/70.

## v28.2 Sonnet F2: legends data gaps (Nov 13)
- `NBA_LGD` (nba-2026.js; source `claude/nba/careers/legends.md` + `lgd.json`): Derrick Rose row replaced with BBRef career totals; career FT filled for all 12 missing (Hayes, Lucas, Nash, Pippen, Thurmond, Wilkens, Rose, Parker, Iguodala, Maxwell, White, Howard) with BBRef PTS (old PTS were wrong) and TS% recomputed; TRB filled for 14 of 15 (George Mikan stays null → "—": rebounds not tracked his first 2 seasons). Jo Jo White MP/FTA/AST/PTS fixed; Lucas FTA 3,365; Pippen 3PM 978.
- t27 70/70.

## v28.1 Sonnet F1: team 3PA outliers (Nov 13)
- NBA mode: per-team three-point governor (engine.js `NBA_TP3`, `nbaTpKUpdate`). After each regular-season game a team whose season 3PA per 48 is outside 32-44 nudges `t.tpK` (step exp 0.3, clamp 0.45-2.2); `shotWeights` multiplies the 3PT weight by it. Next season starts at sqrt(K). Playoffs use it but don't update it. No progression change.
- Result (`tools/f1.js`, 3 seeds): team 3PA/g 24.2-52.4 → 30.9-46.3, avg 35.5 → 36.6; ppg unchanged (~112-114). t27 70/70; fit26 tpa r 0.79-0.81.

## v27.15 Opus N8: final review (Nov 13)
- **Fixes**: `coachLate` hash was signed, so about half of coaches had foul-trouble habit `undefined` (UI showed "undefined"; engine fell back to normal) → unsigned (engine.js). Players retiring as unsigned free agents skipped `honorRetired` (Gobert, 4× DPOY, ended with legacy 0, no HOF / jersey) → now reviewed. A real player retiring before any sim game was deleted (lost his real career) → kept. New `realHofCase(p)`: real résumé before the league puts a player in the Hall of Fame (7+ All-Star, or 3+ titles with 4+ All-Star, or 2+ DPOY, or an MVP; 17 current players, e.g. Lillard, George, Irving, Draymond, Klay, Gobert). NBA mode: an ACL / Achilles / patellar tear ends a career 4% of the time (12% from 32), was 10% / 25% from 30 (Edwards and Flagg were retiring at 31-34).
- **Tests fixed**: `t266` example SF (seed-dependent coach sliders could make rim the top need) ; `browser-l4` (now turns NBA mode on; checks `tradeStatus`, since `statusPill` is not global).
- **New tests**: `tools/n8.js` (max tiers for ever-All-Stars, est rows on 5 role players, HOF + 78+ retirements over N seasons), `tools/browser-n8.py.txt` (full flow, 23 checks), `tools/p27sum.py.txt` (p27 summary). t27 70/70 (+3).
- Results: see project doc `claude/nba/review-v27.md`.

## v27.13-14 (Sonnet U7/U5/U9/D8b, Haiku U10, Nov 13)
- U7: real-role minutes bias `p.rmb`; mpg bias −3.9 → −3.0, team 3PA sd 7.5 → 6.8. U5: 22 real free agents (`NBA_FA`) at league start, generated FAs 40 → 18. U9: money flat over 3 seasons (no runaway). D8b: real FT% / TRB for legends. U10: wider generated-name pools (`NAMES` in engine.js).

## v27.12 (H4, Sonnet, Nov 13): career + legend UI
- **Player page** (NBA mode, real players): above the sim seasons, a "Real NBA seasons" table from `nbaPastRows(p)` for Per game / Totals / Advanced (Advanced: TS%, PER, USG%, WS, BPM, VORP). Estimated rows are greyed with an "est." tag and a one-line note; "Real career" total excludes est rows. A "Career, real + sim" row sits under the sim table.
- **History → Legends**: sortable table of `nbaLegends()` (pos, years, teams, GP, PTS, REB, AST, PPG, HOF year, top awards); click a row for the legend card (totals, per game, shooting %, awards). REB shows "—" where the data has none (pre-1973).
- **League records → Career**: lists now add each real player's real seasons to his sim seasons and include legends (tagged "retired legend"); null stats are skipped.
- Tests: `tools/browser-h4.py.txt` 9/9, t27 67/67, t266 24/24.

## v27.11 Opus: H3 real careers (NBA mode)
- Data (bundled in `src/nba-2026.js`, never saved): `NBA_CAR` = 69 stars (current players ever All-Star / All-NBA), every real regular season, BBRef totals + advanced, from project docs `claude/nba/careers/stars-1..7.md`; `NBA_LGD` = 77 retired legends, career totals + award counts + HOF year (`careers/legends.md`). Built from `/careers/car.json` + `lgd.json` by `build.sh`.
- Row helpers (conv.js): `nbaRealRows(p)` (stars: row objects `{season, s, team, gp, gs, mp, fgm, fga, tpm, tpa, ftm, fta, orb, drb, ast, stl, blk, tov, pf, pts, per, ts, usg, ws, bpm, vorp, real:1}`; `s` = game season number, 2025-26 = 0), `nbaEstRows(p)` (role players: estimated earlier seasons `est:1`, deterministic, from the 2025-26 line, age curve and a smaller role early in the career, + the real 2025-26 row), `nbaPastRows(p)` (either), `nbaLegends()` (`{name, pos, born, from, to, teams, rs:{…totals}, hof, aw:{award: count}}`).
- Data rules: TS% recomputed from totals; WS / BPM / VORP dropped where PER ≥ 18 but WS/48 < 0.04 (10 rows) and for Tatum (bad fetch); missing seasons are real absences.
- Game effects (`nbaCareerLoad`, at league creation): real awards → `p.awards` (`{s, a, real:1}`, BBRef names mapped to game labels; e.g. Curry's 2014-15 MVP is s = −11), so trophy cases, max-contract tiers and the Hall of Fame see them; `p.legBase` (legacy points from real seasons, same scale as `seasonValue`) is added to `legacyScore(p, null)` for the Hall of Fame; real seasons count for jersey retirements. `p.svc` = real seasons played.
- Fixes: `initFamilies` / `renameFamily` never rename a real player (Brandon Ingram was being renamed "Brandon Fontecchio" to make him someone's brother).
- t27 67/67 (+8).

## v27.10 Opus: U12 star counts, U13 star decline (NBA mode)
- **Big bug found**: every summer `assignPositions` re-picks a player's position from height and skills, so tall real point guards (Cade, Luka, SGA) were moved to SG and lost 4-7 overall in their first summer. Real players now keep their listed position (`p.keepPos`, set in conv.js; a second position can still be added). Old saves are unchanged until a new NBA league.
- **Decline** (`NBA_AGE`, `nbaRegK` in engine.js, NBA mode): yearly regression × 0.8, stars (80+) × 0.8 more, first 3 years after `regStart` × 0.55 / 0.75 / 0.9, 36+ × 1.25. Result: Jokic 92 → 87 at 36 → 80 at 40; SGA 91 → 87 at 36; Luka 90 → 84 at 35.
- **Retirement**: farewell tours start at 36 (80+: 38) instead of 34, 30% a year (Jokic and Giannis were retiring at 35 while 85+); unsigned free agents 33+ rated 70+ wait for a deal instead of retiring; franchise icons (legacy 250+ with their team) retire 30% less often. Established real players (24+, 70+) are never a hidden "bust".
- **Gravity** (`NBA_BAL`): 75+ target 29, k 0.2, max step 1.6; the pull now trims the **ceiling** of young players (≤26, the inflow) and touches primes (27-32) at half strength; players 33+ are left to their natural decline. 85+ / 90+ excess picks the young first.
- 16 seasons × 2 seeds (`tools/p27.js`, 58-game seasons): seasons 6-15: 90+ 3-4, 85+ 5-11 (avg ~8), 75+ 25-40 (avg ~31). Stars' decline starts ~33, retirement 36-40.
- Tests: t27 59/59 (+3).

## v27.9 Sonnet part (H2, team history header)
- `titleRibbon(t)` (app.js, under the team name in `teamHeader`): "18× champions · last 2023-24 · 23 Finals trips". Counts real NBA history (`nbaRealTitles`, `nbaRealFinals`) plus this league's `L.history` (champion / runner-up); last title is the newest of either. Teams with none: "No titles or Finals trips yet" (CHA, LAC, MEM, MIN, NOP at start). Non-NBA leagues use the league's own history only.
- Test: `tools/browser-h2.py.txt` (5 checks), t27 49/49.

## v27.9 Opus: U4 real 2027 draft class, U8 standings realism (NBA mode)
- **U4**: `NBA_PROS` (60 names from the D5 board; project doc `claude/nba/pros.txt`: name|pos|pos2|age|ht|wt|school|nat) bundled in `nba-2026.js`. `initDraftClasses` (league.js): in NBA mode the 2027 class is a 'normal' class with no generational talent (class type shown as `flat`), then a strong 2028 (`loaded`/`elite`). `nbaClass2027` (conv.js) gives the 60 best generated prospects real names in a **noisy board order** (sd 2 + rank×0.15), so the board's No. 1 is often not the best player; each keeps his ratings but gets his real position, height, weight, age, school (`p.school`), nationality and `p.board27` (board rank). Older prospects (23+ on draft day) have a lower ceiling. The other 20 prospects stay generated. `genClass(L, d, force, noGen)`.
- **U8** (1 season × 3 seeds, before → after): wins SD 12.8-14.0 → 11.8-13.3, best 63-72 → 59-69, worst 9-12 → 10-17, Houston no longer 67-72 every run. Real NBA 2015-26: SD 12-14, best 60-68, worst 14-21.
  - Real head coaches get a narrow rating band 57-70 by reputation and their real age (`NBA_COACH` in conv.js; they were random 20-80, e.g. Quin Snyder 29, Ime Udoka 72; coach ratings move every shot's make chance). The coaching pool starts with 15 coaches.
  - Players who missed most of 2025-26 are rated from their usual level (`NBA_BACK`: Tatum 84, Haliburton 80, Irving 77, Sabonis 74, Garland 74, JJJ 75, Trae 78, Lillard 73 …; estimates).
  - Engine (NBA mode only): a whole-team good / bad night `ENG.teamNight` 2.2 rating points (regular season), and the offensive system's shot mix counts half (`SYS_SHOT_NBA`), since real players' tendencies already carry their team's style.
  - Left: team 3PA still ranges ~22-60 per game (roster tendencies; real ~31-46) and minutes run −4 per game (U7, Sonnet).
- Tests: t27 56/56 (U4 4 checks, U8 3). `tools/u8.js [seasons]` prints the standings shape per season.

## v27.8 Sonnet part (S3, staff UI)
- **Coach page** (`coachTreePanel`): former player, mentor link, 3-level mentee tree (`coachTree`), system history (season · offense/defense: A → B). Player page shows "Now a coach" when `p.coachId` is set.
- **GM page** (`vGM`, `ui.gm`, `data-gm`, `glink`): age, style + traits (`foSummary`), career (`gmCareer`), stints with W-L and how each ended, season by season. Linked from the team header, owner panel and the GMs list. `ui.gm` is part of the back/forward snapshots.
- **Staff history** (`staffHistory`) on the team history tab: all GMs and head coaches with years and records.
- **League Coaches → GMs tab**: age column, GM names link to the GM page, "Available GMs" table from `L.gmPool`.
- Tests: `python3 tools/browser-s3.py` (6 checks, needs playwright + chrome), `node tools/t27.js` 49/49. `node tools/s27.js 3` is too short for the rare-event checks (4 fail); use the default 20 seasons.

## v27.7 Opus: S1 coach career arcs, S2 GMs as people (logic; UI is S3, text S4)
Block "v27 S1" / "v27 S2" in `src/league.js` (above `module.exports`), hooks in coachOffseason, retirePlayer, startOffseason, ownerReview, takeJob, gmReset, genGM, foOf. Tunables `CA_FX`, `GM_FX`; counters `CA_CNT`, `GM_CNT`.
- **Philosophy drifts** (`coachEvolve`, each summer, AI coaches + pool; your coach's sliders stay yours): 56+ slows pace ~0.6/yr; under 45 adds ~0.5 three/yr; a losing season (<.42) shakes the sliders (±3). **Rare system change**: 2.5%/yr, +6% after two losing seasons, +4% just fired, ×0.3 at 60+, 4-year cooldown; a head coach picks the system that fits his roster best. Saved in `c.sysHist [{s,k,from,to}]`, news `co.sys`.
- **Coaching tree**: new coaches (pool refill, first pool) come from a head coach's staff 65% of the time (`c.mentor` = coach id; keeps his offense 70% / defense 50% and half his lean). An interim promoted after a firing is the old coach's assistant. `coachTree(L, c, depth)` → `[{c, kids}]`.
- **Ex-players become coaches**: on retirement, players with 6+ seasons and IQ 55+ have a 4-22% chance (`caExQueue`, `L.coachQ`); 2-6 years later one per summer joins the pool (`c.exP` = player id, `p.coachId`), systems from his game, `c.mentor` = his last coach. News `co.ex`.
- **GMs** (`t.gm`): name, age, `fo` personality (style, belief, patience, ambition), `stints [{tid,from,to,how}]`, `hist` (per season), rep, fired. **The AI front office is its GM** (`foOf` returns `t.gm.fo`), so a new GM brings his own style (plan cleared). Each summer (`gmOffseason`): age +1, patience/ambition drift ±2 (two losing years −2 patience, Finals +2 ambition, 60+ more patient), 3% style flip; retire at 70 (15%/yr from 64) → replacement from the pool (40%) or new. Fired GMs (owner, or 4 low seasons via `gmReset`) go to `L.gmPool` (max 12); retired → `L.gmArchive`. Helpers: `gmCareer(L, gm)` → {w,l,seasons,titles,finals,playoffs,teams}, `findGM(L, id)`.
- Test: `tools/s27.js [seasons]` (10 checks; ~45 s a season). 10-12 seasons: ~11-17 system changes, 8-12 ex-player coaches (4-9 head coaches), 35 GM hires, 9-12 retirements, avg GM tenure ~9 years.

## v27.6 Opus: H1 real NBA history (NBA mode)
- Data: `NBA_HIST` in `src/nba-2026.js`, 80 rows (1946-47 to 2025-26) from docs D3/D4, kept as project doc `claude/nba/hist.txt`. Row: start year|champ|runner-up|fmvp|mvp|roy|dpoy|smoy|mip|coy|name then|name then. Co-winners "A / B". Bundled, never saved. 1970-71 Alcindor rows are written as Kareem Abdul-Jabbar so counts are right.
- Helpers (conv.js): `nbaHist`, `nbaRealTitles(L,t)`, `nbaRealFinals`, `nbaTitlesAll` (real + in-game), `nbaRealHonors(name)`, `nbaAwardLeaders(k,n)`, `nbaSeasonLbl`. Teams keep `t.nbaAb` (franchise code, survives renames).
- UI (app.js): History → new "Real NBA history" tab (all seasons, team filter, title counts, most-award leaders; current players are links). Championships panel and team page count real + league titles. Team history adds a "Real NBA history" panel (titles, Finals losses, Finals MVPs). Player trophy case adds "Before this league" real awards.
- `t.titles` is still in-game titles only (owner, legacy and coach code unchanged).
- Tests: t27 now 49 checks (H1: 9). Browser: `tools/browser-h1.py.txt` (10 pass).

## v27.5 Sonnet part (K3, coach sliders UI)
- `philPanel(c, team)` (app.js): "Philosophy" panel, 8 sliders (`SL_KEYS`), low / high labels, value, tick at the system default (`slDefault`). On the coach page and on your Coach tab (after Playbook). Read-only (disabled) for AI coaches and for any coach that isn't your own.
- Your coach: range inputs step 5 → `slSet(coach, k, v)` + `save` + re-render; pace / depth also move `coach.pace` / `coach.depth`. "Reset to system default" sets every key to `slDefault`. Trade-off line under each slider from `NBA_TEXT.sl[k]` if Haiku adds it (K4), else `SL_LO ↔ SL_HI`.
- `slChips(c)`: up to 3 chips ("Pace: Push", "Glass: Get back") for sliders ≥10 from 50, in the hire table, coach pool and head-coach list.
- Test: `tools/browser-k3.py.txt` 10/10 (edit Pace and Depth to 100, reload keeps it, reset, AI read-only, chips, no errors); `node tools/t27.js` 40/40.

## v27.4 Opus: K1 coach philosophy sliders, K2 sim effects, K5 fit

- **K1** (engine.js, after `coachDerive`): `coach.sl` = 8 sliders 0-100 (`SL_KEYS`: three, rim, glass, pace, ball, gamble, help, depth; labels `SL_NAME` / `SL_LO` / `SL_HI`). `slDefault(c)` = his system's defaults (`SL_OFF` by offense, `SL_DEF` by defense; pace from `c.pace`, depth from `c.depth`). `slSeed(c)` = defaults + a personal lean (gauss 9): new coaches (`genCoach`) and real NBA coaches (conv.js). `slSet(c, k, v)` sets one (pace → `c.pace` 92-106, depth → `c.depth` 7-11). Coverage: `c.cov` (drop / switch / hedge / blitz / ice) overrides the hashed default. Old saves (no `c.sl`) = system defaults = no change.
- **K2**: effects use only the gap from the system default (`slD(c)`, −1..+1), sizes in `SL_FX`: three (3PA mix +, mid −, opponent run-outs off long rebounds); rim (rim / post mix +, fouls drawn +, turnovers +); glass (OREB +, opponent transition +); pace (tempo via `c.pace`, own transition +); ball (motion: assists +, usage spread, turnovers vs switch; iso: usage concentrated, small defensive drift); gamble (forced TOs +, fouls +, breakdown makes +); help (pack the paint: rim makes −, 3P makes + and more 3PA for the opponent); depth (fewer injuries, a little fresher in the 4th; rotation size via `c.depth`). `slAdapt` (league.js, each new season): AI coaches move sliders 15% toward half system default / half roster strengths.
- **K5**: `slWeights(coach)` tilts the system weights (three → tp, rim → fin / pst / str, glass → orb, motion → pas / iq, iso → hnd / drw, pace → spd, gamble → stl, pack paint → blk, run off the line → per) for `fit`, `sysFocus`, `sysStrengths` (coach report).
- **Sweep** `SEED=n node tools/k27.js [sliders] [days]`: 15 teams at 100 vs 15 at 0, one season, stat gaps + talent-adjusted win gap. Directions all as designed (3PA +10-14, rim FTA +2-6, glass OREB +2-3, pace +6 poss, motion AST +2-3, gamble opp TOV +2-3, help opp 3PA +2). Win gaps after tuning sit inside about ±4 per 82 games (seed noise is about ±5).

## v27.3 Sonnet part (L4, icon UI)
- `iconPill(p)` (app.js): "Franchise icon" / "Face of the franchise" badge via `iconTier`; shown wherever `tagChips` is (roster rows, player page). Tooltip says why.
- `iconLine(t)`: team header lists the team's icon / face (max 2).
- `statusPill`: protected icons read "Untouchable: franchise icon" (trade block / trade screen).
- league.js: an icon / face trade now adds a trade news line ("X, franchise icon of the Y, has been traded"); feed posts and fan hit from L2 unchanged.
- styles.css `.pill.icon-t1 / .icon-t2`. Test: `tools/browser-l4.py.txt` (4 pass), `t27` 33/33.

## v27.2 Opus: L2 franchise icons, L3 old-star teams

- **Legacy** (`teamLegacy(L, p, tid)` in league.js) = real legacy with that team (`p.leg`, from `NBA_LEG` / `claude/nba/legacy.md`: seasons 15, title 25, MVP 150, FMVP 70, All-NBA 30, All-Star 26, face 50) + the sim's `legacyScore(p, tid)`. `iconTier`: 2 = **Franchise icon** (≥500: Curry, Jokic, SGA, Embiid, Tatum at the start), 1 = **Face of the franchise** (≥250: Booker, Draymond, Brunson, Adebayo, Edwards, Mitchell). Works in every league; sim careers build new icons.
- **Icons**: always `protect` ("Franchise icon") whatever the team status; star-trade hunting skips icons and faces; `processPending` refuses an AI deal that sends out an icon unless he asked out; icons ask out only below morale 15 (faces 22, others 30); re-sign: an icon stays (faces 75%) unless morale < 25, Bird-rights style (no cap / owner check), 33+ on a fair deal (≤ market value), 1-2 years when old. Faces lose protection in a rebuild / tank at 31+.
- **Icon traded**: fans and beat writer react (`fd.icon.*`), hype −6, owner trust −5 (your team too).
- **L3 old star** (status review): a 32+ star (82+, or 74+ face/icon) with a weak cast (players 2-8 below league top-8 average − 1) makes the team a buyer (push / hopeful) instead of rebuild / retool; a tank lasts one season at most while he's there (`st.oldstar` news).
- **Aging fix**: real players 80+ (age 25+) hold their prime to about 31-33; stars 85+ retire less; gravity's middle shrink stops at 84.
- **Check** (`SEED=2 node tools/l27.js 8`): Curry stays at GSW until he retires at 41; GSW tanks S1, then buys (hopeful) with Curry; Jokic / SGA / Embiid / Tatum never traded; Durant shopped. Star counts (s20, 15 seasons): 90+ 3-5, 85+ 7-13, 75+ 28-36. t27 33/33.

## v27.1 Opus: R1 start ratings = 2025-26, P1-P4 progression (NBA mode)

- **R1** (`src/nba-2026.js`, source `claude/nba/conv.js`): team context now = 2025-26 net rating (`NBA_NET`) of the team each player played for (`NBA_PREV` for movers), not projected wins. Age nudge only ≤23 (up) and ≥35 (down). Real usage: `p.uf` multiplies engine `usage()` (from real shots + trips + turnovers per 36 vs ratings), fades 25% a season. `tools/fit26.js`: pts r .89, MAE 3.3, 59-63% of the top 150 within ±20% pts. Minutes still −3 (rotation): U7.
- **P1**: real players ≤24 get a fresh path (top-5 picks: boom 34 / avg 54 / bust 12), peak 25-28; rookies without a line: ovr by slot (#1 ≈ 63) and a potential floor by slot (#1 ≈ 93).
- **P2**: NBA-mode classes: potential −2 / −4 / −3 for top / first / rest tiers (`NBA_PROG.potCut`).
- **P3** `devSwing` (engine, NBA mode): breakout summers (≤25), late blooms (26-28), sudden drops (more after 29, more for injury-prone); avg / bust paths reach less of the gap (`NBA_PROG.avg` / `.bust`).
- **P4** `nbaBalance` (league offseason, NBA mode): soft "league gravity" toward ~30 at 75+, 8-10 at 85+, 4-5 at 90+ (random eligible players, small steps; `NBA_BAL`). Useful players (62+) retire 2 years later.
- **Result** (seeds 2 + 5, seasons 10-18; `NBA_BAL` k75 .15): 90+ 4-6 (17/18 in 4-5), 85+ 8-11 (15/18 in 8-10), 75+ 29-40 (avg ~34, 12/18 within ±4 of 30). Young growth healthy (Flagg 88 by S5, Dybantsa 91), busts and drops happen; peak by slot #1-5 avg 76, #6-14 ~67, #15-30 ~60, 2nd round ~54.
- Tools: `SEED=n node tools/s20.js 20` (counts 90/85/80/75 per season, 12 tracked young players, peak by draft slot); `tools/fit26.js`; `tools/t27.js` 29 checks.

## v27 N6 test results (S5)
- Browser (`tools/browser-n6.py.txt`, Chrome, Franchise OKC): **18 / 18 pass**. Setup East / West; brand "NBA 2026-27"; standings East / West + 6 divisions; SGA on OKC roster and player page; 82-game season; play-in + playoffs to champion; draft + FA to 2027-28; save/load keeps NBA; no page errors.
- Bugs found by the browser test and fixed: player page crashed for real draftees (no `draft.tid`); `confName()` from league.js could not see app.js's `L`, so standings and the setup page still said North / South in the browser (app.js now wraps it); bracket subtitle "North vs South".
- `node tools/t27.js`: 22/22 pass.
- `node tools/n27.js 2` (seed 1): S1 per team-game pts 112.6 fga 84.5 3pa 35.9 fta 20.4 reb 45.2 ast 26.6 tov 13.6 | fg 49.4% 3p 36.7% ft 78.4%; standings r=0.77 vs projection; leaders Antetokounmpo 35.2 ppg, Ball 9.7 apg, Wembanyama 3.0 bpg; pay avg 181.5, 3 over tax. S2: pts 111.8, r=0.54, pay avg 177.4, 4 over tax. Offseason (draft, FA, new season) ran clean.

## v27 NBA mode (Opus: N3a converter, N3b calibration, N4 structure)

New league → **League: NBA 2026-27** → `newLeague({ nba: true })` (always 30 teams). Fictional leagues are unchanged.

- **Data** `src/nba-2026.js`: 30 teams, ~500 players (Nov 12 2026 rosters; 2025-26 per-game lines; real contracts with yearly amounts; two-ways; injuries; coaches with offense / defense system).
- **Converter**: stat line → skills (3P% + volume → tp, FT% → ft, 2P% / FTr → fin, per-36 ast / reb / stl / blk → pas / drb / orb / stl / blk, ...); each skill's mean by position is matched to generated leagues (the sim is tuned on those); a team-context nudge (`NBA_PROJ` projected wins) fixes box-score bias (role / defense on good teams, usage on bad ones); players ranked → overall from a rank curve (`NBA_Q`, same spread as generated leagues), age nudge; rookies with no NBA line from draft slot; potential from age + pedigree.
- **Contracts**: `contract.sched` (yearly amounts) + `s0`; `capHit` uses the season's amount; `startNewSeason` updates `amt` (`nbaSchedAmt`).
- **Structure**: conferences stay `North` / `South` internally, shown as East / West (`confName(c, L)`); 6 real divisions (`NBA_DIVS`, `NBA_DIV_ORDER`); 82-game NBA formula schedule; play-in 7-10 (30-team rules).
- **Money** (`setEconomy`, called from `setSeasonLen`): cap 165.0, tax 200.4, hard line (second apron) 221.7, floor 148.5, MLE 15.0, min 1.3, teams spend ~115% of cap, media 142; rookie scale = real 2026-27 first-round scale; max 25 / 30 / 35% by service (as before).
- **Names**: generated players (drafts, FA) in NBA mode are mostly American / European (`nbaApply`).
- **UI (Sonnet S1-S4)**: S1 title bar / page title / How it works / trophy plaques say "NBA 2026-27" / NBA (`leagueName`, `lgTag`), no market labels or Philippine text in NBA mode (`mktTxt`); S2 `nbaLogoBody` initials badge, all 3 styles, accent / letter colors swapped when contrast is low; S3 East / West everywhere (seed tags E1 / W1, bracket headers, playoff-set news, conference finals MVP news, All-Star text), Div column on standings; S4 `schedParts` year-by-year amounts on player page + contract tooltip, `capProjection` uses `contract.sched`. S5 (browser tests) not done.
- **Tests**: `node tools/t27.js` (22 checks); `SEED=n node tools/n27.js [seasons]` (league stats vs NBA, standings vs projection, leaders, money).

**N3b calibration (seed 1, one season):** per team-game pts 112.6, FGA 84.5, 3PA 35.9, FTA 20.4, reb 45.2, ast 26.6, tov 13.6; FG .494, 3P .367, FT .784 (NBA 2025-26 ≈ 115 / 89 / 37 / 22 / 44 / 26.5 / 14; .470 / .360 / .780). Standings vs projected wins r = 0.77 (OKC 68, CLE 62, HOU 60, DEN 59 ... MEM 13). Top: Jokic 93, SGA 91, Luka 90, Wembanyama 90 (pot 97), Giannis 87, Cade 86.
**Known gaps:** old teams (GSW, MIA) and MEM sim a bit low; scoring leaders ~35 ppg (same as generated leagues: engine-wide); team logos are initials badges (contrast-checked); no real history / 2027 class yet (D2-D5, generated class used).

## v26.6b Sonnet part (labels + dates; `src/app.js` only)
- **S1 Season labels**: every `yr(...)` in app.js shown to the reader is now `seasonName(...)` ("2026-27"; old saves still "2000"). Covers header, history, standings, yearbook, awards (trophy plaques fit), player / team season rows, records, season review, coach stints, finance, news / feed.
- **S2 Draft labels**: draft pages, prospect pages ("2027 draft prospect" / "2027 class"), draft grades / order / board / mock, pick lists, yearbook "class of", draft columns: `draftLabel(...)`.
- **S3 Contracts**: "through …", expiry columns, cap tables, dead money, opt-outs: `seasonName(exp)`. Stepien gap: `seasonName(g)`.
- **S4 Dates**: helper `dd(day, season)` / `dayTxt(day, season)` (app.js, above `postWhen`): calendar date when `L.y0` is set, else "Day N". Header: "2026-27 · Oct 20, 2026 · Day 1 of 156". Schedule day picker, game rows, box scores, rivalry strip, latest / next up, news and feed times show dates. Trade deadline (alerts, trades page) and the All-Star note show their date; the 25% trade-open note too.
- **S5 tests**: new `tools/browser-v266b.py.txt` (18 checks; rename to `.py`, serve the folder, `python3 browser-v266b.py PORT`): 18/18. Old `browser-v266` 36/36.
- Note: with no `y0`, labels are unchanged, but Stepien gaps now read "2000" instead of "2000-01".

## v26.6b (Opus): new leagues start in the 2026-27 NBA season (engine.js top, league.js `setSeasonLen` / `dayDate`)
- Per-league base year `L.y0`: `newLeague` sets 2025 (`opts.y0` to change), so season 1 = **2026-27**. `YEAR0` and `DRAFT_OFF` are set by `setSeasonLen` (new / load). Old saves have no `y0` and keep their labels (season 1 = "2000").
- Helpers: `yr(s)` = the year the season starts (2026); `seasonName(s)` = "2026-27" (old saves: "2000"); `draftLabel(s)` = the draft held at the end of season s (2027; old saves: same as `yr`). Contract "through" labels should use `seasonName(exp)`.
- NBA calendar `dayDate(L, day)` → `{ y, m, d, label: 'Oct 20, 2026' }` (null for old saves): sim days spread from Oct 20 to Apr 11 (2026-27 opening night and last day). The deadline (70% mark) lands on Feb 18 (real: Feb 11); the All-Star Game now runs at 71% for these leagues (Feb 19, real: Feb 19-21), right after the deadline.
- Draft-year text in league.js (pick labels, swaps, Stepien messages, draft-class news) now uses `draftLabel`: a 2026-27 team trades "2027 1st" picks.
- Tests: t266 24/24, t265 27/27, m265 7/7.

## v26.6 Opus review (on Sonnet + Haiku build 1794450289-b0c3; league.js only)
- Sonnet UI + tests fine (browser-v266 36/36, t266 24/24). Haiku text: 30 keys × 4 variants, Opus variant 1 kept, same vars, no quote marks in quotes, cryptic posts name nobody. Syntax OK. Re-run here: t266 24/24, t265 27/27, m265 7/7, t262 17/17.
- **Flip-flop** (1 in 40 seasons): the tank and Rising caps ran after the no-return check. The check now runs again when statuses are assigned (`computeModes`).
- **Tanking** 9-10% → a rebuild with no young core in the bottom 5 (was 4) tanks: 11% (3.2 a season) in a 10-season run.
- **Growth on rebuilding teams** (+2.8 vs +2.6, too small): minutes multiplier 28+ ×1.32, 24+ ×1.24, 16+ ×1.10, 8+ ×1, under 8 ×0.85 (was 1.22 / 1.16 / 1.07 / 1 / 0.9); the losing-culture cut only under .250 and ×0.98 (it cancelled most of the edge). Now **+2.96 vs +2.56** (U23, next season). League talent unchanged vs before (top-150 average and 80+ counts track the old build).
- Note: at 82 games the league runs about 1 OVR lower than at 58 (seeds 2-3: 80+ players 16-21 vs 20-26, 85+ 6-8 vs 5-10) from more injuries and minutes a season. Inside the 85+ target (7-9 ± noise); no change.
- h265 (82 games, seed 1, 10 seasons): trades 40-47, flips 0, tank 11%, rebuild spells avg 2.9, Rising up to 4.

## v26.6 Haiku part (text pools, `src/engine.js` FLAVOR, v26.6 block)
- Added 3 variants to every key in the block: `fa.meet`, `fa.why.*` (6), `fd.faPick.nat.*` (6), `rumor.near`, `rumor.unhappy`, `fd.rumor.fan.calm`, `fd.cryptic.player.upset`, `beat.hotseat`, `fd.hotseat.*` (2 nat / beat), `feat.return`, `fd.return.player.*` (3), `fd.revenge.nat.hype`, `fd.race.nat.calm`, `fd.raceHold.nat.calm`, `fd.retire.*` (2), `fd.jersey.team.hype`. Each key now has 4 variants. Haiku's variants sit before Opus's variant 1 in each array (same as v26.5).
- Same `{vars}` as variant 1 in every key. Quotes (`fd.hotseat.beat.calm`, `fd.return.player.*`) have no quote marks. `fd.cryptic.player.upset` names no team or player. No apostrophes inside single-quoted strings.
- Not run: `node` syntax check and `t266.js` / `browser-v266.py` were not run in this step. Sonnet's test pass must cover them.

## v26.6 Sonnet part (UI + tests; `src/app.js`, `src/styles.css`, tools; no league.js / engine.js changes)
- **S1 Season length**: setup screen has "Season length" buttons 82 (default) / 66 / 58 (`ui.setup.games` → `newLeague({ games })`); the size blurb uses the chosen length. "82-game season" label on the Schedule page and the season preview; How it works shows `SEASON_GAMES`. Thresholds now scale: team bests `gpq(15)`, leaders `gpq(20)`, `gpq(29)` (2 places). Two-way text already used `TW_GAMES` (28 at 82, 20 at 58; browser-checked). Fixed on the way: the new blurb first showed raw `${g}` text (single-quoted strings in the ternary; now template strings).
- **S2 Development tags**: `devPills(p)` (inside `tagChips`, so roster rows and the player page) = "Development role" pill when `devRole` is set (tooltip: potential +x, role adapted +y, training `FOCUS[focus].n`) and "Doesn't fit system" when the trade-status reason says so. Player page, Traits column: "Coach fit (coach name) n%" + Fits / Clashes pill from `fitTag`.
- **S3 FA media**: `faAround()` "Around the league" panel on Free agency (this season only): `fa` rumors (`L.rumors`, k `fa`: "meeting with" the teams, Right / Wrong / Open from `hit`) and decisions (`L.faWhy`: team + reason label: Paid the most / Loyalty / Chasing a title / Top option / Big market / Best fit).
- **S4 Hot seat, fan mood, new GM**: `hotBadge(t)` in the team header (next to the coach) and on the coach page when `t.hot >= 50` (amber; red at 70+; tooltip lists `hotSeat(L, t).parts`). Front office panel: `fanMeter` (−100..100 bar from the center, "n posts"; your team in team mode), "New GM" chip when `t.newGM >= L.season - 1`, "Low seasons in a row: n" for AI teams (`t.lowRun`).
- **S5 Storylines**: `storyBox()` = last 5 news of kind return / breakout / streak / comeback / faWhy / hot / unhappy + up to 3 feed posts (race / raceHold / retire / jersey), on My team (above Latest) and on the commissioner's Standings. News filters needed no new labels (those kinds sit under their existing categories: feature, coach, rumor, tx).
- **S6 tests**: `tools/t266.js` 24/24 (seed 6, 2 seasons). New `tools/browser-v266.py.txt` (36 checks; rename to `.py`, serve the folder, `python3 browser-v266.py PORT`): setup choices, 82 / 58 leagues made through the UI, labels, pages at 82 (standings / stats / teams / injuries / schedule), two-way text, dev pill + tooltip, coach fit, no-fit pill, FA box, hot seat (amber / red / off), fan meter, New GM + low run, Storylines, no page errors, no `{` / `undefined` / `NaN`: 36/36. Regression: browser-v265 42/42, m265 7/7. `h265.js` now takes `GAMES=58|66|82` (default 82).
- **20-season runs, commish, 82 games (seed 1 / seed 2)**: trades 40-50 (seed 1 40-50, seed 2 40-50; no season below 40). Flips: 1 in seed 1 (season 11), 0 in seed 2. Tank avg 3.1 / 2.6 of 30 (10% / 9%; target 10-15%, a bit low). Rebuild spells avg 3.2 / 2.7 (target 2-4: fixed since v26.5). Rising 0-4 a season (1+ from season 3, up to 4 later). U23 OVR change next season: +2.81 / +2.79 on low / Rising teams vs +2.61 / +2.68 elsewhere. Feed 300 posts, 83 / 85 KB. Save 25.9 / 25.8 MB after 20 seasons (about 1 MB a season, like v26.5). Speed 43 / 43 s a season average, but three runs shared the machine (the 58-game run took 50 s a season under the same load), so it is not a clean number; README v26.6 Opus saw about 30 s alone.
- **58-game league, 3 seasons** (seed 3): trades 45-47, flips 0, spells avg 2.0, Rising 0-2, U23 minutes 23 vs 16-18: nothing odd for short leagues.
- **Looks wrong / open for Opus**: (1) 1 flip-flop in 40 seasons (seed 1, season 11); (2) tank % at 9-10%, just under the 10-15% target; (3) timing was measured with parallel runs, rerun alone if speed matters.

## v26.6 Opus part: season length, development roles, realism (logic only; UI: SONNET-TASKS.md, text: HAIKU-TASKS.md)
Plan: project doc `v26.6-v27-plan.md` (P1-P6). New logic is one block in `src/league.js` ("v26.6 (Opus)", above `module.exports`) plus hooks; season length lives in `src/engine.js`.

**P1 Season length** `L.sg` (58 / 66 / 82). `newLeague({ games })` defaults to **82**; old saves keep 58 (`setSeasonLen` in `migrateLeague`). `SEASON_GAMES` is now a `let`, set by `setSeasonLen`; `gpq(n)` scales a threshold written for 58 games (n × G / 58). `makeSchedule(teams, G, season)`: 58 = the old schedule; 82 (30 teams) = NBA formula: division 4 × 4, conference 6 × 4 + 4 × 3 (2 three-game opponents in each other division, rotating by season), other conference 15 × 2; 66 = 4 × 3 + 10 × 3 + 9 × 2 + 6 × 1; 16-team leagues 7 × 6 + 8 × 5 (82) or × 3 (66). Divisions from `t.div` / `divOf`, else by order (`schedSlots`). Scaled: two-way games `TW_GAMES` (20 → 28 at 82), mileage decline, season-ending injury weight, MIP / team-leader / D-league / incentive (45 games) / ppg-incentive thresholds, rookie role checks. Per-game gate revenue and hype swings × 58/G so a season's money and hype match a 58-game season. Per-day trade and FA chances already scale by `dayK`. 82 games: 156 days, about 30 s a season (58 was about 23 s).
**P2 / P3 Development role** (`devRole`, `devRoleBoost` → `t.yb` in `youthPlan`): on Rebuild / Tank / Rising teams, 23 and under: potential 0.15 per point of gap (scout 70+), up to 3.5; the coach adapts the role: 0.125 per fit point under 55 back (0.18 for a youth-minded coach). Your example (21, 65 OVR, potential 82, non-shooter, pace & space): about +6.7 lineup value with the rebuild bonus (≈ 9 rating points) → he starts and plays 28+ minutes. Contenders: no change (`devRole` null).
**P4 Development plan** `sysFocus(L, p)`: AI young non-fits (fit < 55 or the `clash` tag) on those teams train the system's most-wanted skill they lack (`SKILL_FOCUS`; pace & space → shooting). Overrides other AI focus picks.
**P5 Usage by role** `devUsage` → `t.ud`; `usage()` in engine multiplies by it: the 2 best young prospects (scout 72+) on those teams get +3% to +15% shot share. Contenders shop young non-fits outside their top 8 ("Doesn't fit the coach's system", `refreshTradeStatus`).
**R1 Growth** (`progressPlayer` via the coach object): minutes are their own multiplier for 23 and under (28+ mpg ×1.22, 24+ ×1.16, 16+ ×1.07, 8+ ×1, under 8 ×0.9; was a small coach-dev bonus), a losing culture (< .300) ×0.96, coach dev 0.06 → 0.08 per point.
**R2 FA media** `faLeak` (first day a 76+ / fame 55+ free agent is on the market: "meeting with" the 2 best real bidders, a non-bidder named 25% of the time; news kind `fa`, rumor kind `fa`), `faDecision` / `faReason` (money / loyal / winner / role / market / fit; `L.faWhy[pid]`, news kind `faWhy`, post `faPick`; rumors marked right or wrong).
**R3 Real rumors**: `noteNearDeal` keeps deals the AI gate refused narrowly (gain 85%+ of loss) as `L.nearDeals`; `rumorWeek` (rewritten) uses them first (`rumor.near`), and accuracy follows the author: national 85% real, beat 70%, fans 40% (`RUMOR_REAL`, counter `RUMOR_CNT`). Fan rumors are posts only.
**R4 Media reputation**: `repAppeal` in `negAppeal` (famous / money-minded free agents, ±4% at rep 0 / 100, your team only); `repTrustWeek` owner trust −0.5 a week under 30, +0.3 at 70+.
**R5 Unhappy stars go public** (74+ OVR or fame 50+, morale < 35): week 1 a vague post (`cryptic`), week 2 a rumor (`rumor.unhappy`); only then can he ask out (`pubReady` in `updateMorale`). Others ask out as before.
**R6 Coach hot seat** `hotSeat(L, t)` → `{ v 0-100, parts }` (record vs expectations up to 55, losing streak up to 20, players in friction 5 each, your call-outs 5, bad press 8, a title in the last 2 seasons −25); `t.hot` weekly; in-season firing odds × (1 + hot/100); news `beat.hotseat` + posts at 70+.
**R7 Storylines** `storyGame` (first game against the team that traded him: `feat.return`, his post by tone, `revenge` post at 30+ in a win; `p.exT` set in `executeTrade`), `raceWeek` (MVP favorite changes / holds), `retireTribute` (fame 45+ or MVP / All-Star), `jerseyTribute`.
**R8 Fan mood** `fanMood(L, tid)` → `{ v -100..100, n }` from fan posts in the last 14 days; `t.fanMood`; hype ± up to 0.8 a week.
Weekly hook `realismWeek` (day % 7 === 1 in `mediaDay`). Text: variant 1 of every new key in engine.js FLAVOR ("v26.6" block).
- Tests: `tools/t266.js` (24 checks; `node tools/t266.js 2`), `t265` 27/27, `m265` 7/7, `t262` 17/17.
- Results (82 games, commish, seed 1, 10 seasons; `h265.js 10`): trades 40-47, flips 0, tank 10% (3.1 a season), Rising 0-4, rebuild spells avg 3.4, U23 minutes 21-24 on low / Rising teams vs 13-20 elsewhere, U23 OVR change 2.86 vs 2.64, about 30 s a season. Team mode (seed 6): team ppg 108.5, scoring leader 33-36 ppg, about 6-7 injuries of 5+ games per team, gate ≈ $25M a season, hype 39-76, FA rumors right 4 of 4, rumors by author nat 15/21 real, beat 5/5, fans 2/5.

## v26.5 Opus review (on Sonnet + Haiku build 1794442331-3051; league.js, engine.js, one test)
- Haiku text: 518 variants, all keys 4+, Opus's variant 1 kept, no quote marks in quotes, nothing over 140 chars. Two keys use a var their variant 1 doesn't (`{abbr}` in `fd.status.fan.upset`, `{oppName}` in `rx.coach.rivalL`); both are passed, so they're fine. Syntax OK.
- **Fixed: rebuild spells 4.5 seasons avg, up to 15** (Sonnet's open item). New **rebuild fatigue** (`computeModes`, `blendStatus`): `t.lowRun` = seasons in a row that ended Rebuilding / Tanking (counted at the preseason review, AI teams).
  - 3+: no tanking, the rebuild plan stops protecting the status, a preseason roll is allowed with Tank removed and Hopeful ×1.6, Rising ×1.3, Rebuild ×0.7 (bottom-band teams also get a 30 Hopeful option, and the bottom 3 can roll).
  - 4+: `gmReset`: the owner fires the GM. New front office from a hash (impatient pat 15-50, ambitious amb 55-90), plan cleared, `t.newGM`, news `st.newGM`, posts `fd.newGM.*` (Opus wrote 4 variants each). Not again for 2 seasons.
  - A rebuild with no young core (< 3) in the bottom 4 now tanks (`plan` line) so tanking doesn't vanish.
- Results (`h265.js 20`, commish, seed 1; before → after): spells avg 4.54 (max 15) → 2.84 (max 5); trades 36-50 → 38-48; tank 11% → 10% of teams at season end (2.9 a season; real leagues have about 3-5 open tankers, so I suggest 10-15% as the target, not 20%); Rising 0-4 a season from season 4; flips 0; about 18 GM firings in 20 seasons; ms/season 25.7 s → 23.9 s. `t265` 4 seasons 29/29, `m265` 7/7.
- Note: U23 OVR change on low / Rising teams vs others is about even (2.81 vs 2.85): more minutes alone barely moves growth. See the v26.6 plan.
- `browser-v262.py.txt` S6 now checks "swap" (the text says "swaps", not "swap rights").

## v26.5 Haiku part (text pools, `src/engine.js` FLAVOR, v26.5 block)
- Added 3 variants to every key in the block (`st.*`, `fd.*` except `fd.quote` and `fd.press.beat`, `rumor.*`, `beat.*`, `prb.*`, `feat.*`, `rx.*`, `press.q.*`, `press.a.*`). Each key now has 4 variants. Haiku's variants sit before Opus's variant 1 in each array.
- `press.a.deflect.*` was identical for good and bad news; each now has 4 different wordings.
- Same `{vars}` as variant 1 in every key. Quotes have no quote marks. No apostrophes inside single-quoted strings.
- Not run: `node` syntax check and `t265.js` / browser checks were not run in this step. Sonnet's test pass must cover them.

## v26.5 Sonnet part (UI + tests; changes in `src/app.js` and `src/styles.css`, nothing in league.js / engine.js)
- **S1 Rising + personality**: `.pill.st-rising` (accent color) via `modePill`, so it shows in standings Outlook, team lists, and now also the team header (was plain text) and the trade screen (next to the style chip, and in the pending / offer cards instead of the plain mode word). Tooltip = `STATUS_WHY`. `foPanel(t)` is the first panel of the Front office tab: style chip, trait chips (`why` as tooltip), Patience / Ambition bars (commissioner sees numbers, team mode sees Low <=35 / Mid / High >=65), and your Media reputation (team mode, own team). How it works: "Team statuses: Rising, personality and minutes".
- **S2 Feed**: new subtab News & history > Feed (`vFeed`, view `feed`). Filters All / Your team / Players / Media / Rumors (`ui.feedF`), 25 posts then "More" (+25, up to 100). `postCard`: author + handle, `FEED_AUTH` badge, team color bar (`t.c1`), team link, player link for player authors, text, likes, season + `Day N` / phase. `feedBox(3)` "Latest" panel at the top of My team > Roster.
- **S3 Reactions**: `rxPanel(g)` on box scores (speaker, team, quote in curly quotes).
- **S4 Press**: `pressDialog()`. Opens after a sim stops (`afterRun`, once per press id) and from a "Press conference" header button while `pressOpen(L)` (team mode). One question at a time, four answer buttons (hover hints `PRESS_HINT`), then your quote and effects (hype, owner trust, media rep, morale by player; green + / red -), Next / Done. The dialog keeps the last answer on screen even though the press closes when the last question is answered.
- **S5 News**: filters Rumors / Beat reports / Features. `prb(tid)` shows `prBlurb` under each team in the Power rankings panel and the Weekly report.
- Fixed on the way: the standings table header showed the raw text `Magic top ${poDirect(L)}` (a template string inside a single-quoted string; older bug).
- **S6 results** (commish, 20 seasons, seeds 1 / 2): feed 300 posts max, 83 / 85 KB. Rumors capped at 40 in code (`L.rumors`). Total save grows about 1 MB a season (4.8 MB after season 1, 25 MB after 20; mostly history, the feed is flat). Speed 23-39 s a season, avg 31 / 29 s (two runs sharing the machine; README v26.5 Opus baseline was 23-30 s). I had no v26.4 build to compare on the same seed, so "no slowdown" is not proven: later seasons run 33-39 s, which looks like history growth, not the feed. `tools/m265.js` (new): a stripped copy of a league (no `t.fo.pat/amb`, `L.feed`, `L.media`, `L.press`) goes through `migrateLeague`, gets all of them back, and sims 30 days: 7/7.
- **S7 results** (`tools/h265.js` now also prints tank % average, ms/season, save KB per season, and the OVR change next season for ages 23 and under on Rebuild / Tank / Rising teams vs others): tank 11% / 14% of teams (cap 20%). Rising 0-4 a season, from season 3-4 on (0 in seasons 1-2). 0 flip-flops in 40 seasons. Trades 36-50 a season (seed 1: 40-50, seed 2: 36-50; a few seasons just outside 40-49). U23 minutes 16-23 on low / Rising teams vs 9-21 elsewhere (higher almost every season). U23 OVR change: +2.86 / +2.85 on low / Rising teams vs +2.64 / +2.66 elsewhere (small edge). **Looks wrong:** rebuild / tank spells average 4.5 / 4.4 seasons (target 2-3), with a long tail (up to 15 seasons in a row). Seed 2 over 8 seasons earlier looked fine; the long spells are late-run teams that never leave Rebuild. Not changed (formulas are Opus's).
- **S8 tests**: `tools/t265.js` 4 seasons: 29/29 pass (27 plus 2 extra counts it prints). New `tools/browser-v265.py.txt` (42 checks; rename to `.py`, serve the folder, `python3 browser-v265.py PORT`): Feed tab and every filter, More, player / team links, Latest box, box score reactions, press dialog end to end (forced with `pressTrigger(L,'streakW',{n:5})`), header button appears and goes away, personality panel (levels in team mode, numbers in commish), Rising chip in standings / team header / trade screen (forced `t.status='rising'`), news filters, power-ranking blurbs, How it works, clean text (no `{`, `undefined`, `NaN`), no page errors: 42/42. Old suite `browser-v262` is 24/25: its check "S6 How it works" looks for the words "swap rights", which the text no longer contains (not new in v26.5; the check should be updated).
- Open items for Opus: (1) the long rebuild spells above; (2) trades slightly outside 40-49 in a few seasons; (3) `browser-v262` S6 wording check.

## v26.5 Opus part: blended team statuses, social feed, game reactions, press conferences, more news (logic only; UI: SONNET-TASKS.md, text: HAIKU-TASKS.md)

All new logic is one block in `src/league.js` ("v26.5 (Opus)", just above `module.exports`), plus small hooks. Feed, reactions, press and news never call `R()` (hrand / flHash), so only the status and minutes rules change sim results.

**A. Statuses**
- **A1 Rising** (`status: 'rising'`, mode `hopeful`; `STATUS_LABEL` / `STATUS_WHY` / `PLAN_LEAN` 0.55; `teamGroup` = bubble). `risingOK(L, t, give, get)` in `planOK` and `afterTradeOK`: an AI Rising team gives no own 1st in the next 3 drafts (`risingKeepsPick`) and no young players (24 and under, scout 70+ or OVR 65+), and takes veterans 28+ only on expiring deals (counter `DEAL_CNT.rising`). `ownPickPrem` ×1.3 on its near 1sts; `playerTV`: young ×1.15 (×1.3 giving), 28+ with 2+ years ×0.7. Cap `RISING_MAX` 4 per 30 teams.
- **A2 Front-office personality** `t.fo.pat` / `t.fo.amb` (5-95, from a hash, leaning on the existing style; `foPersona`, filled by `foOf` so old saves get one). `foTraits` → impatient (pat ≤ 35) / patient (≥ 65), ambitious (amb ≥ 65) / cautious (≤ 35); `foSummary(L, t)` = `{ style, styleLabel, pat, amb, traits: [{ k, label, why }] }` for the UI (`FO_TRAIT`). `planYears`: rebuild plan 2 more seasons for Loves picks / Patient, 1 for Impatient / Win-now, else 1-2.
- **A3 Weighted transitions** `blendStatus` (called in `computeModes` per AI team). Fixed: top 8, bottom 3, a rebuild plan in the bottom half (unless impatient or the plan's last season with rank ≤ 20). Cases: young core (3+) in playoff range (rank ≤ 20, coming from Rebuild / Tank / Rising or a plan): top half 55 Rising / 25 Hopeful / 20 Rebuild (+15 Push for win-now fronts with a star), bottom half 50 / 35 / 15 Rebuild / Rising / Hopeful; bottom-half young team 60 Rebuild / 25 Rising / 15 Hopeful; bottom-half other 70 Hopeful / 30 Rebuild; ranks 25-27 75 Tank / 25 Rebuild (40 with a young core). Shifted by ambition and patience, front-office style, owner trust (< 35: less tank, more hopeful) and record (live, 15+ games). Rolls only when the status would change anyway, there is none yet, or a low team's young core is in range. No flip-flops: never back to a status the team left earlier the same season (in the roll and as a final check). Reasons (`RISE_CNT`): `rising`, `impatient`, `patient`, plus `grewUp` (Rising → contender) → `statusNews` (FLAVOR `st.*`, news kind `status`) and posts.
- **A4 Status sets minutes** `statusMinBoost` added to `t.yb` in `youthPlan` (now also run after each `computeModes`): 24 and under +3.5 (Rebuild / Tank) or +2.5 (Rising), 30+ −2.5 on Rebuild / Tank, contenders 0. Rising rookies get a smaller rookie boost (`rookieBoost`). `buildSide` (engine) adds `yb × 0.35` to starters' minute targets. Minutes already drive growth for 23 and under.
- **A5 Mixed protection** in `refreshTradeStatus`: Rising protects its top 2 young + top star; Hopeful with a young core (2+) protects 1 young (2 with 3+) + top star.

**B. Media**
- **B1 Posts** `addPost(L, ev, author, tone, vars, { tid, pid, size, key, ref })` → `L.feed` (newest first, cap `FEED_MAX` 300). Post: `{ n, s, day, ph, ev, a, au (name), ah (handle / outlet), aid, tid, pid, k, v, tone, likes, mine?, ref? }`; text `postText(L, post)`; list `feedList(L, 'all' | 'team' | 'players' | 'media' | 'rumors', max)`. Authors `FEED_AUTH`: fan, beat (per-team writer), nat (4 national writers), player, team. Keys `fd.<event>.<author>.<tone>` (falls back to `fd.<event>.<author>`). Tones: player `playerTone` (upset when unhappy or low coachability on bad news, else his top trait 66+: money / winner / loyal / motor, else happy / calm); fans happy / hype / calm / upset; beat writers on your team `mediaTone` (snark under 35 media rep, warm 70+). Likes from author, market, fame and event size. Hooks: `recordGame` (now a wrapper around `recordGame0`, then `mediaGame`), `executeTrade` → `feedTrade` (posts only for real trades; flags rumors that came true), `signContract` → `feedSign`, injuries 10+ games → `feedInjury`, awards → `feedAward`, milestones → `feedMilestone`, broken promises → `feedPromise`, holdouts → `feedHoldout`, status changes → `statusNews`, playoff series → `mediaSeries` (engine). League posts only for stars (76+ or fame 55+) or big events; everything on your team.
- **B2 Game reactions** `gameReactions(L, g)` → `g.rx = [{ w: 'coach' | pid, tid, k, v }]` on your games (1-3: coach by result / margin / rivalry, best player confident or humble by traits, a regular who played under 60% of his minutes (upset if coachability < 45, −2 morale), a young player producing on a Rebuild / Tank / Rising team, a winner / high-motor player in a rivalry) and on big league games (1 quote from the winner: rivalry, playoff, two top-6 power-ranked teams, or 45+ points). Text `rxText(q, g.id)`, speaker `rxWho(L, q)`.
- **B3 Press conferences** `L.press = { id, s, day, ph, k, tid, good, qs: [{ k, v, pid?, ans?, fx?, quote? }], done }`, one open at a time, team mode only; closes unanswered after 7 days or a phase change (`pressOpen`). Triggers `pressTrigger`: 5 and 9 game win / loss streaks, your trades, the day after the deadline, a star free-agent signing (offseason), playoff exit, title. Q1 about the team, Q2 about one player (the trade / signing subject, else the best player when winning or the most underperforming regular when losing). `answerPress(L, qi, choice)` with `PRESS_CHOICES` confident / humble / deflect / callout → `{ fx: { hype, trust, rep, morale: { pid: d } }, quote, done }`. Effects (`pressEffects`): confident good +3 hype +1 trust +1 rep, bad +1 / −1 / −1, rotation +1 morale; humble +1 (good) hype, +1 trust, +2 rep; deflect −2 rep; call-out +1 rep (bad news: +2 hype +2 trust), subject morale −12 / −6 / −2 by coachability (< 45 / < 70 / 70+; under 45 also friction with the coach and an upset post), others −1 (group call-out: rotation −2). Media reputation `L.media.rep` (50 start, `mediaRep`).
- **B4 More news** (`mediaDay` in `afterDay`): rumors weekly in the trade window (`rumorWeek`; from AI shopping lists, your shopped and Untouchable players, 30% false; `L.rumors` cap 40 with `real`; news cat `rumor`), beat reports on your team weekly (`beatReport`: hot / cold / injury / youth / steady; cat `beat`), power-ranking blurbs weekly (`prBlurbs` → `L.prBlurbs`, text `prBlurb(L, tid)`), features (`featureWeek`: breakouts 25 and under +6 ppg to 15+, 7+ game streaks; comebacks from 25+ game injuries in `mediaGame`; cat `feature`).
- Old saves: `migrateV265` (personality, `L.feed`, `L.media`). `renameEverywhere` also renames feed posts.
- Text: Opus wrote variant 1 for every new key (engine.js FLAVOR, "v26.5" block); Haiku adds variants.
- Tests: `tools/t265.js` (27 checks; `node tools/t265.js 2`, 4+ seasons for the Rising and rebuild-length checks), `tools/h265.js` (`MODE=commish SEED=n node tools/h265.js 20`: trades, status mix, Rising, flips, U23 minutes, feed, rebuild spells, save size). Old suites pass: t258 13/13, t259 17/17, t260 16/16, t261 17/17, t262 17/17.
- Results (commish, seed 2, 8 seasons): trades 36-49 (v26.4 same seed range 41-49), tank 3-6 (20% cap), Rising 0-4 at season end (avg 1.5; most appear from season 3 once young cores form), 0 flip-flops, rebuild/tank spells avg 2.3-3.5 seasons, U23 minutes 20-23 on low / Rising teams vs 15-21 elsewhere, feed full at 300 posts ≈ 85 KB, about 23-30 s a season (unchanged).

## v26.4 (Opus): near picks vs far picks (league.js only)
- Problem: a tanking team's 1st two drafts out (~430-490 pts) could be bought for 3 of a mid/good team's 1sts 4+ drafts out (~230-260 each, bundled ≈ 560).
- `PICK_UNC` for 4/5/6 drafts out: 0.55 / 0.48 / 0.42 (was 0.69 / 0.65 / 0.62). A far 1st ≈ 150-195 pts.
- `ownPickPrem` in `pickTV`: a tanking or rebuilding team values its OWN 1st ×1.3 (`OWN_PREM`) through its plan (at least the next 3 drafts). Only the holder sees it, so it is the seller's price.
- Result: no tanking team's 1st two drafts out could be bought with all 3 of a team's 1sts 4+ out (it took 3 before); star prices barely changed.
- Stepien fix: draft-day trade-ups (`tradeUpOffer`) skipped `tradeCheck` and once left a team with no 1st in two straight drafts. They now skip a 1st that would break the rule, and `afterTradeOK` rejects any AI deal that breaks it or moves a swap-tied pick.
- Tests: h263 4 seasons (40-48 trades, 0 Stepien gaps, 2-4 trades with swaps a season), t262 18/18 (the lottery swap check now runs right after the lottery), t258 13/13, t261 17/17, browser-v262 25/25.

## v26.3 (Opus): AI pick swaps + more AI opt-outs (league.js only)
- `aiSwap(L, A, B, gap, inDeal)`: in both AI trade builders (offers / proposals to you, and AI-AI deals), after cash, an AI team that is a little short may add the right to swap 1sts in one draft (35% of the time): the cheapest valid year whose value to the other team covers the gap (≤ 2.5×). Goes through the same `tradeCheck`, gate and `executeTrade` as everything else. Counter `SWAP_CNT.made` (built, not all accepted).
- `aiClauses`: early opt-outs on 3+ year deals for 75+ players aged ≤ 30 (35%), was 4+ / 78+ / ≤ 29 / 30%.
- Tests: `tools/h263.js` (4 AI seasons: 2-5 trades a season include a swap, 0-2 swaps settled at each lottery, 4-5 opt-out clauses held, 0 Stepien gaps, 40-47 trades); an AI offer to you with a swap was accepted and recorded; `t262` 18/18 (lottery check now ignores swaps AI teams made later), `t258` 13/13, browser-v262 25/25.

## v26.2 Opus review (on Sonnet + Haiku build 1794402750-6f6f)
- Sonnet UI fine; Haiku's swap text is valid (every variant keeps its `{vars}`; one label variant lost its trailing period to match the others).
- browser-v262 matched variant-1 wording in 3 checks; they now accept any variant: 25/25. browser-v261 24/24, browser-v260 27/27, t262 18/18 (3 AI seasons: 0 Stepien gaps, 40-48 trades), t258 13/13, t259 17/17, t260 16/16.
- Plan v25.9 → v26.2 complete.

## v26.2 Sonnet part (UI + tests)

All in `src/app.js` (helpers sit above `picksBlock`), two small edits in `src/league.js`.
- **S1** `assetList` groups picks by draft year: a header row per year (`tr.pkhead`, `data-pkyr="<side><year>"`, `ui.pkOpen`), the next 2 drafts open, others collapsed; header shows pick count and how many are selected. `pickChip`, `pickShift` and the 1st-round Protection select stay. Picks tied to a swap are disabled with a "Tied to a swap" pill.
- **S2** `swapBox(side)` under each side (2-team screen only): draft-year select + "Add swap" adds `{ s, g, r }` to that side's `swaps` (give: g = you, r = them; get: g = them, r = you); each swap shows `swapLabel`, value (`pickTier(swapPts)` + points), `swapCheck` result inline (reason in red or "valid"), Remove. `swaps` pass through `evaluateUserTrade`, confirm, counter-offer / proposal loads (`d.counter`, `d.pload`, copied with `swaps`) and `executeTrade` (the same give/get objects).
- **S3** `stepienNote()` runs `stepienCheck` for your team on the picks in the deal and shows the message under the two lists; Propose is disabled while it applies.
- **S4** `picksBlock(t)` (My team / any team, Front office tab) now has: owned picks by draft year (own, "via XXX", protection in the label, "tied to a swap"), "Owed to others", "Open pick swaps" (`swapsOf` + `swapLabel`), and a "Stepien rule: OK / gap in YYYY-YY" line (`stepienGaps`).
- **S5** Trade records and news already list swaps through `describe`. League change: the two lottery swap news lines (`resolveSwaps`) now use category `draft` (was `trade`), so they sit under Draft news.
- **S6** How it works: "Draft picks: window, Stepien rule, swaps".
- League fix: `evaluateUserTrade` said "Add players or picks" for a swap-only deal; it now counts swaps.
- Tests (`tools/`): `browser-v262.py.txt` (25 checks; rename to `.py`, serve the folder, `python3 browser-v262.py PORT`; the in-season trade window opens on day 27, so sim 30 days first), `t262.js` (Opus's 17 checks + a "no Stepien gaps in AI seasons" check and picks per team, `node tools/t262.js 20` for 20 commish seasons).

## v26.2 Opus part: 6-year pick window, Stepien rule, pick swaps (logic only; UI for Sonnet: SONNET-TASKS.md, text for Haiku: HAIKU-TASKS.md)
- **Window** `PICK_YEARS` = 6: `ensurePicks` keeps this season + 6 drafts (old saves get them in `migrateLeague`). `PICK_UNC` [1, .9, .8, .74, .69, .65, .62], `pickDist` up to 6, `projFinish` regresses harder the further out ([1, .85, .7, .55, .45, .35, .3]), slot spread widens, class read fades. Average 1st by drafts out: 439 / 381 / 291 / 259 / 240 / 228 / 218 points; the spread between teams shrinks from 227 to 23 (a far 1st is a mid 1st, discounted). `pickSwap` (AI picks-for-picks) caps its timeline lean at 3 years.
- **Protections** work across the window as before (they roll into the next year's 1st, then the 2nd).
- **Stepien rule** `stepienGaps(L, tid, moved)` (future drafts from the next one whose order isn't set, through the window; a gap = no 1st in two drafts in a row), `stepienCheck` in `tradeCheck` and `tradeCheck3`: refused only if the deal adds a gap. AI runs: 0 teams with a gap.
- **Pick swaps** `give.swaps = [{ s, g, r }]` (giver g grants receiver r the right to swap 1sts in draft s; 2-team trades only). `swapCheck` (both own their own 1st, unprotected, not already tied, before the order is set, not also traded in the deal), `makeSwaps` in `executeTrade` (`L.swaps`, picks get `k.swap` and can't be traded or protected), `resolveSwaps` at the lottery after protections (exchange if g's slot is earlier; news either way). Value `swapPts` = E[max(0, pts(g's slot) - pts(r's slot))] × class × years-out doubt; `swapTV` in `assetsValue` / `sideValue` (so offers, grades and the gate count it). `swapLabel`, `swapsOf(L, tid)`, `describe` lists "the right to swap YYYY 1sts". AI does not create swaps yet (it values yours).
- Tests: `tools/t262.js` (17 checks). AI: 40-48 trades a season, most future 1sts owned by one team 7-8 (of 6 years), 19-24 picks 4+ drafts out traded a season.

## v26.1 Opus review (on Sonnet build 1794400040-e13d)
- Sonnet UI fine (browser-v261 24/24, browser-v260 27/27, h261 4 seasons: payroll / dead money never negative, incentives paid). No Haiku task (no new text keys).
- AI teams now use clauses too (`aiClauses` in `signContract`, AI-made deals only): kicker for 78+ stars with power agents (45%) or 80+ (15%), opt-out on 4+ year deals for 78+ aged ≤29 (30%), partial final year for 32+ on multi-year deals (50%), starter promise when signed into a top-4 spot (30%). 4-season run: kickers 4-5 a season, guarantees 1-2, promises 12-17, 1-2 broken.
- Odds longer than 100-1 show as +10000.

## v26.1 Sonnet part (UI + tests)

All in `src/app.js` (helpers sit just above `negExtrasOld`), a few lines in `src/styles.css`.
- **S1** `favoritesBox()` in the season preview: 7 panels (title, MVP, DPOY, ROY, Sixth Man, MIP, COY), top 5 each, American odds + %. In season it uses the live odds and adds a "Preseason: X" line (`L.odds[S].pre`). ROY with no rookies reads "No rookies yet".
- **S2** `seasonReviewDialog(S)`: winner, chance of the winner, preseason favorite and Favorite won / Upset (from `oddsVsResult`), retired numbers and Hall of Fame class of that season. Queued after the champion pop-up; reopen with the "Season review" button on a season page in History (`data-review`). At season-done the history entry is not written yet, so the title row is built from `L.po.champion` and `L.odds[S].pre`.
- **S3** Negotiation: state in `ui.neg[pid]` (`readNeg` reads the DOM, `extrasOf` builds the `extra` object). Incentive rows (kind, amount, likelihood, "on the cap" at 50%+, remove, + Add), trade kicker, early opt-out (3+ yrs), final-year guarantee (2+ yrs), role promise, no-trade. Any change (`data-negf`) re-renders and the quote re-runs `negotiate(..., { quote: true, ...extras })`. Same for signing, re-sign and extension.
- **S4** `contractExtras(p)`: tooltip on `contractCell`, list under the Contract line on the player page (incentive paid / likely / unlikely, kicker used / unused, opt-out year, guarantee, promise Kept / At risk / Broken / not yet judged). Roster flags +inc, kick, ETO, promise. Cap tables hide dead money that has not started (`d.from`).
- **S5** How it works paragraph "Favorites, incentives and contract clauses".
- Tests (`tools/`): `browser-v261.py.txt` (24 checks; rename to `.py`, serve the folder, `python3 browser-v261.py PORT`), `t261.js` (Opus's 20 checks), `h261.js` (20-season commish run: payroll and dead money non-negative, incentives paid).
- **Results**: `browser-v261` 24/24; `t261` 17/17 pass (3 seasons: 17.7% preseason chance for the champion on average, trades 44/43/49); `h261.js 20` (commish, 20 seasons, ~22-44 s each): trades 40-49 a season, payroll and dead money never negative, 212 incentives paid, no problems. AI teams never sign kicker / opt-out / guarantee / promise deals (all 0), only the user does.

## v26.1 Opus part: preseason odds, incentives, clauses, role promises (logic only; UI for Sonnet: SONNET-TASKS.md)
- **Odds** `seasonOdds(L, force)` → { title, mvp, dpoy, roy, smoy, mip, coy }: top 5 each, { tid | pid (+tid) | cid+tid, p, odds } (`amOdds` = American odds text). Monte Carlo (`ODDS`: 1000 sims, private RNG; game chance logistic(0.2 × strength gap + 0.12 home), season drift 1.6, both calibrated on simulated seasons). Records so far count, the rest is simulated; playoffs follow the real format. Cached per day in `L.odds[S].live`; the first run of a season (day 0-1) is kept as `L.odds[S].pre`. `startNewSeason` now makes it (wrapped at the end of the v26.1 block). `oddsVsResult(L, S)` = preseason favorite vs winner and the winner's preseason chance (for the season review). Check: champions had 15-20% preseason on average (random 3.3%). About 1.3 s.
- **Incentives** `c.incs` [{ k, amt, lk, paid }], kinds `INC_KINDS` (gp, ppg 20+, allstar, allleague, mvp, dpoy, playoffs, conf, title), labels in `INC_LABEL`, total ≤ 25% of salary. `incLikely2` (MVP/DPOY use the odds when known). Likely (≥ 50% at signing) count on the cap (`incCap` in `capHit`); unlikely don't. `payIncs`: end of regular season (`payIncentives`) and at the start of the offseason (conf, title). Old single incentives become one entry (`incsOf`), off the cap.
- **Clauses** (all via `negotiate(..., extra)` → `signContract` extra): `kick` trade kicker (≤ 0.15; `applyKicker` on the first trade, both trade paths), `eto` early opt-out after year N (stored as an absolute season; `etoDecide` at `startResign`), `gtd` final-season guarantee 0.25/0.5/0.75 (`release` splits dead money; `payroll` / cap table honor `d.from`), `role` promise { k: 'starter' | 'min', v: minutes }. NTC as before.
- **What the player gives up** `clauseMult`: kicker ×(1 - 0.4·kick), opt-out ×0.96, partial guarantee ×(1 + 0.06·(1 - gtd)), promise ÷(1 + 7% starter or ~3% for 28 min, less for a sure starter, money-minded players care less, winners more). Incentives are worth amount × likelihood.
- **Promises** `promiseState` (early / kept / failing / broken; judged on games he was available, from 15 team games), `checkPromises` weekly (once a season: morale -12 × coachability factor, friction with the coach, news, `p.tx`), morale part `promise` (+2 kept / -8 broken).
- **AI** `clauseTV` in `playerTV`: a buyer pays the kicker (amount × years × 0.09 off), a promise he can't keep ×0.9, a partial guarantee ×1.02. NTC as before.
- Tests: `tools/t261.js` (20 checks). AI trades per season unchanged (43-47).

## v26.0 Opus review (on Sonnet + Haiku build 1794397399-8fd3)
- Sonnet UI fine (browser-v260 27/27, t260 16/16, 20-season trades steady). Haiku's v26.0 text broke league.js: variant 1 was moved last and lost its opening quote in 29 strings (`rn.*`, `cr.fit.*`, `yr5.*`), so the game would not load. Fixed; every variant keeps its `{vars}`. Two tests matched variant-1 wording exactly; they now accept any variant.

## v26.0 Sonnet part (UI + tests)

- **S1** `recentLine(L, t)` (league.js, before `module.exports`; FLAVOR `yr5.first/title/titles/streak/back/since/never`, variant 1) reads `L.history` (playoff series + champion, last 5). `recentStrip(t)` shows it under the team header (`.recent5`, overview tab, every team).
- **S2** `needsPanel(t)`: "Roster needs" box on My Team overview (above the position read): `RN_URG` pill (`urg-now` red, `urg-summer` amber, `urg-minor` grey), text, small category label (`RN_CAT`). Order as returned.
- **S3** `coachPanel(c, team)` on the coach page: systems, roster fit % + rank of 12 (best pair when rank > 3), star player, key players (fit, ± vs usual, skills), clashes, wanted types (✓ = has one), `line`. A free coach is judged against your roster; commissioner mode with a free coach shows systems + wants only.
- **S4** `fireDialog` (hiring): fit column = score · % · ± vs current coach (`coachFitList`); "Sort: fit with your roster" (default) / "Sort: overall" (`ui.hireSort`, `data-hsort`).
- **S5** `tagChips(p, skip)`: pills `.tg-corner/untouch/bargain/overpaid/fits/clash` with the reason as tooltip; on roster rows (replaces the old Protected pill), player page header, trade asset lists, 3-team lists (trade lists skip Untouchable because the status pill already says it).
- **S6** The roster "Protect" button is now "Untouchable" (checked mark when on); still sets `p.protect`. Trade status pill reads Untouchable.
- **S7** How it works: "Player tags, roster needs and coach fit".
- Tests (`tools/`): `t260.js` (+4 `recentLine` checks, `SEASONS=n` env, default 3), `browser-v260.py.txt` (27 checks; rename to `.py`, serve the folder, `python3 browser-v260.py PORT`; headings are uppercase in `innerText`, so compare lowercase).
- **Results** (v26.0 Sonnet part): `browser-v260` 27/27; `t260` 16/16 (12 Opus checks + 4 `recentLine`; tags 18% fits / 14% clash, 4.9 needs per team); 20-season AI harness (`h258.js 20`, commish, seed 1): trades per season 40-49 (mean 44.7), mix plyr / dump / pick / mix 27.7 / 19.7 / 6.7 / 45.9% (targets 25 / 20 / 7.5 / 47.5), about 22-45 s a season, no errors. Harness fix: `h258.js` used `L.trades.slice(n0)`, but `L.trades` is newest-first and capped at 200, so counts fell to 0 after about 4 seasons (it looked like trades stopping; the game was fine). It now counts records with `r.s === season`.

## v26.0 Opus part: player tags, coach report, roster needs (logic only; UI for Sonnet, text for Haiku: see SONNET-TASKS.md / HAIKU-TASKS.md)
- **Coach fit vs the player**: `fitBase(p)` (his average fit over the 12 system pairs, `SYS_PAIRS`), `fitRel(p, c)`, `fitTag(p, c)` → 'fits' (rel ≥ 11, fit ≥ 58) / 'clash' (rel ≤ -9, fit ≤ 62) / null (`FIT_REL`; about 18% / 14% of rotation players).
- **Tags** `playerTags(L, p)` → [{ k, n, why }], `TAGS` names: `corner` Franchise Cornerstone (`cornerSet`: team top 2 by `assetScore` and All-Star OVR, or ≤23 with `p.scout` at the All-League cut; 0-2 per team), `untouch` Untouchable (trade status 'protect': your `p.protect`, AI cornerstones / young core), `bargain` / `overpaid` (`payTag`: ≤0.7× value and 3M+ under / ≥1.35× and 6M+), `fits` / `clash` (rotation players, his coach). Your Untouchable toggle = the existing `p.protect` (AI already never asks for protected players).
- **AI value** `tagTV` in `playerTV`: own cornerstone given up ×1.12; buying an overpaid player ×0.95, a bargain ×1.03 (`TAG_TV`). 3-season AI run: 46/45/46 trades (was 46/45/44), speed same.
- **Coach report** `coachReport(L, c, t)` → { style { off, offN, def, defN, youth, lean, ro, rd, rdev, ovr }, star { pid, fit, tag }, key [≤3 { pid, fit, rel, why: system skills he is strong at }], clash [pids], fit { score, rank of 12, pct (0 = worst pair for this roster, 100 = best), best pair }, wants [{ k, pos, n, has }], line }. Without t: style + wants only.
- **Hiring** `coachFitList(L, t, cands)` → [{ c, score, pct, delta vs current coach, report }], best fit first.
- **Roster needs** `rosterNeeds(L, t)` → ≤8 [{ k, cat 'style'|'youth'|'other', urg 'now'|'summer'|'minor', sev, key, vars, text }], most urgent first; `RN_URG` labels. Style: rotation skill groups (`RN_GRP`: play, shoot, reb, rimD, perD, ath, inside) vs other teams (z ≤ -0.5), and offense/defense from points per game after 10 games. Youth: best 24-and-under by your read; none projecting a starter → `youth.starter`, none a role player → `youth.none` (now for rebuilders, minor for contenders). Other: `nobody` / `thin` at a position, `expiring` top-3 player, `aging` (top 3 avg 31+), `unhappy` top-3 player, `coachfit` (<35%), `tax`, `roster` (<13). Urgency: sev ≥ 0.75 → now (contend/hopeful) or summer, ≥ 0.45 summer, else minor; some kinds fixed.
- **Text**: variant 1 in league.js (`rn.*`, `cr.fit.*`, end of the v26.0 block).
- Tests: `tools/t260.js` (12 checks). Average 4.9 needs per team.

## v25.9 Opus review (on Sonnet + Haiku build 1794394488-b9e5; league.js only)
- Sonnet UI and tests OK (browser 26/26, t259 17/17). Haiku text OK.
- Fixes: elite types read "an elite rim protector" (was "elite a rim protector"); a noun variant with "who" is not combined with "who can also" (no "a guard who scores who can also..."); "franchise" report line needs an All-Star now or a young All-League ceiling; leader line lists at most 3 stats.
- Comps: floor / ceiling now add development doubt (1.5 × 1/yr under 24, max 7.5) to the read's error: floor = est - 1.5u, ceiling = est + 0.9u. A 7-season check had a third of first-rounders below the old floor.

## v25.9 Sonnet part (UI + tests)

All in `src/app.js` unless noted. Helpers sit just above `traitRow`.
- `trView(p)` (commissioner sees exact values), `trRowHtml`, `onTraitsCol`, `trOffTab`, `trChangesHtml`: the player page Attributes window has **On court** / **Off court** tabs (`data-attrtab`, `ui.attrTab`). On court = skills + a Traits column (motor, coachability, durability + injury history). Off court = personality chip + top pull, loyalty / money / winning / work ethic, "Changes" list. Bar + number when exact, `~60 above average` for a rough read, `Unknown` for none; prospects use the interview reads.
- `scoutBox(p)`: Scouting report box (tier chip, playstyle tags, one line per slot) for every non-prospect; commissioner prospects get the comps block.
- `compsHtml(p)` (inside `scoutReportHtml`, so on the prospect page and the Draft reports list): Floor / Ceiling rows (OVR · tier · league comp link, retired mark · NBA comp) and `strWeak(p)` strengths / weaknesses (`psZ` z of 0.8 / -0.8, prospects through `attrRead`; labels in `SW_LBL`).
- Interview text lists the 5 rough reads. Personality line shows the top off-court pull.
- Yearbook: "Trait changes" from `e.traits`. How it works: "Traits" paragraph.
- Carry-over from v25.8: front-office chip in the team header, 3-team trade table "1sts before → after" column, `countDeal` star bar now 80+ (`DEAL_CNT.star2`, league.js).
- Tests (`tools/`): `browser-v259.py` (26 checks, `python3 tools/browser-v259.py PORT` with the folder served), `t259.js` (`MODE=commish SEED=n node tools/t259.js 20` for the 20-season run; team mode never re-signs the user's team, so a long run in team mode ends with an empty roster), `h259.js`.

## v25.9 Opus part: traits, tiers, comps, playstyle, scouting reports (logic only; UI for Sonnet, text for Haiku, see `v25.9-v26.1-plan.md`)

- **Traits** (engine.js, after `iptText`): off court `loy` `mon` `win` `wrk`, on court `mot` `cch` `dur`, 1-100. `wrk` and `dur` are the old hidden numbers (`p.wrk`, `p.dur`); the other five are `p.tr`. `genTraits(p, rg)` (the old label seeds the lead trait +27), `trv(p, k)`, `tw` (0 at 50, ±1 at ±30), `twp` (above 50 only), `trc` (centered on `TR_MID`: motor 55, coachability 56), `persLabel` (Loyal / Money / Winner when 66+ and 8 clear, else Balanced; Mentor stays), `trWord`, `TR_OFF`, `TR_ON`, `TR_NAMES`. `p.pers` is kept as the label so old code and saves work.
- **Effects**: money/loyalty/winning now read the numbers everywhere they read the label: `setAsk`, morale (`ww`, `mw`, loyalty part), buyouts, re-sign discount (`loyDisc`), AI re-sign walk-aways, `negAppeal`, `signConcerns` thresholds (66), `autoOption` (70), FA fit weight (`persK` replaces `PERS_K`), no-trade consent, tanking refusals (72). Motor: game form D +1.2 / O +0.4 per 30 points from 55, and back-to-back penalty ×(1 - 0.15·trc). Coachability: coach development effect ×(1 + 0.3·trc) and growth ×(1 + 0.12·trc) (v26.0: was 0.06, too small to see over 20 seasons); smaller minutes complaints (×(1 - 0.3·trc)). Durability: as before (`p.dur`, `ipt`).
- **Yearly change** `traitYear(L)` in `startOffseason` after `yearbookStart`: age (30+: money -1.2, winning +1.2 without a ring, durability down, motor -1 at 31+), title / playoffs / losing, got paid / re-signed / underpaid, traded, lost role / bigger role, major injury / healthy season, coach (good developer +, friction -), unhappy, drift ±1.5 and a 3% pull to the middle. `persEvolve` now only picks Mentors. Log `p.trLog` [{ s, k, d, why }] (2+ points, last 30, `TR_WHY` labels); work-ethic tier changes are logged as `why: 'wet'`. A label change goes to `p.tx` and news (66+ OVR or your team). Yearbook: `e.traits = trYearbook(L, t, S)` (3+ points, top 8).
- **Who knows what**: `trRead(L, tid, p, k)` → { lv 0/1/2, v, txt }; `traitsView(L, tid, p)` → { off: 4 rows, on: 3 rows, label, log }. Interviews now also store noisy reads `iv.tr`.
- **Saves**: `migrateTraits` in `migrateLeague` (flag `L.v259`), seeded from the player id so a save converts the same way every load.
- **Tiers**: `TIERS`, `TIER_A` (with article), `tierCuts` (league ranks per team: MVP 0.1, All-League 0.5, All-Star 0.8, quality 2.5, low-end 5, role 8; 30 teams ≈ 87/78/76/69/63/57), `tierOfOvr`, `tierNow`, `careerTier` (2nd-best season, awards lift it).
- **Comps**: `compsFor(L, tid, p, est?, sd?)` → { key, floor, ceil }, each { ovr, tier, tierN, league: { pid, name, peak, tier, tierN, retired, sameType }, nba: { name, tier, tierN, sameType } }. Floor/ceiling = team read ∓ 1.3 SD (at least -4/+3). `NBA_COMPS` (38 types × 4-7 names with tiers), `nbaComp` (same type at that tier, else same position, else nearest), `leagueComp` (current and retired, by career peak).
- **Playstyle**: `playstyleOf(L, p)` → { type, plus, minus, z, tags, key, vars, text }. Groups `PS_GRP` judged against his position (`psCal` per season), `PS_IMPLIED` per type, tags from stats (go-to scorer, floor general, glass cleaner, volume shooter, shot blocker, ball hawk). Text keys `ps.line.*`, `ps.noun.<type>`, `ps.plus.<grp>`, `ps.minus.<grp>`.
- **Scouting report for everyone**: `playerReport(L, p, viewTid)` → { slots: [{ k, v, text }], text, tier, tierN, playstyle }. Slots in order: `sr.value.*` (franchise / teamTop / core / prospect, from `assetScore`), `sr.role.*` (starter / sixth / rotation / bench / new), `sr.leader`, playstyle line, `sr.wrk|cch|mot.hi|lo` (70+ / 35-, only what the viewer knows), `sr.off.loy|mon|win` (66+), `sr.pay.under|fair|over|rookie`, `sr.term` / `sr.term.last` with `sr.opt.PO|TO`, `sr.fa`. Vars: name, full, team, abbr, tier, mpg, what, amt, val, exp (calendar year), yl, yrs, opt, lgRank, rk. Prospects return { prospect: true } (draft view keeps `scoutReport`).
- **Text**: variant 1 of every new key is in league.js (`Object.assign(FLAVOR, {...})` at the end of the v25.9 block). Haiku adds variants there.
- Tests: `tools/t259.js` (17 checks), `tools/h259.js` (balance: growth by coachability 1.6 / 2.5 / 2.7, injury games by durability 5.9 / 4.2 / 3.7, expiring 65+ who left: money 70+ 53%, money 40- 27%, loyalty 70+ 21%). Motor, controlled 300 games, whole roster 25 → 85: about +1 point margin, +5% wins. FA: money-first players took less money 0/50 times, winners 9/46. Speed unchanged. `t258` 13/13, `t256` 19/19, `t255` 7/7. `t257s` "protection keeps most value" is seed-dependent (fails on seeds 2-4 in v25.8 too).

## v25.8 Opus review + tuning (on the H1 build 1794383487-e6d8; league.js only)

- **Knobs**: asked-out leverage ×0.8 → ×0.7 (unhappy stays ×0.8); AI star skip 0.6/0.85 → 0.4/0.7 (`aiTradeAttempt0`); `PICK_STATUS.contend` 0.8 → 0.85. Floor stays 0.6.
- **Cornerstones who are leaving** (`refreshTradeStatus`): a top-2 player who asked out this season, or is in his last year with morale < 40, is no longer protected.
- **Gate memo** (`GATE_NO`, `afterTradeOK`): a deal the gate blocked stays blocked for the week. `runAITrade`: a blocked young-core deal (`ycTry`) now falls through to the other generators (one seed had the same deal re-checked 58 times in free agency).
- **H1 reason text** (`dealView`, `addWhy`): "loves picks" only when the team gets picks; "win now" only when it pays picks for players and isn't rebuilding; at most 2 reasons per deal; the 3 leverage notes use different seeds.

## v25.8 Opus part: picks valued on the roster after the trade, and deal variance (logic only; UI for Sonnet, see `v25.8-plan.md`)

- **After-trade projection** (`TRADE_CTX`, `withCtx(sides, fn)`, `tradeSides`, `sides3to`, `onRostersAfter` swaps rosters temporarily and restores them). `projRanks` is split into `projRanks0` (day cache, keeps raw roster power per team) and `projFinish`, which re-ranks with the traded teams' after-trade power. This season's pick keeps the record so far; next season starts from the new roster only; a team that got clearly better (+0.5 SD) loses its tank/rebuild path. `pickProj` caches per trade (`k.id#ctxKey`).
- **Front-office style** `foOf(L, t)` → `t.fo = { style: picks|neutral|win, belief 0.5-1.0 }` from a hash (no RNG). `FO_STYLE` pick multiplier 1.15 / 1 / 0.9. Belief = how much of the after-trade pick change the team believes.
- **Leverage** `sellLeverage`: trade request or morale < 30 ×0.8, 1 year left (70+ OVR) ×0.85, 30+ on a rebuilding/tanking team ×0.88; floor 0.6.
- **Deal noise** `dealNoise(L, a, b)`: ±8%, fixed per team pair per week.
- **Views**: `sideValue` (one side, with belief, pick taste, leverage), `dealView` (gain with noise, loss, notes). Used by `evaluateUserTrade` (accept message lists the reasons), `evaluateUserTrade3`, and `tradeGrades` (plain: after-trade picks only).
- **AI gate** `afterTradeOK`: AI-made deals (`runAITrade`, `commitAITrade`, `gateType`, `aiOfferToUser`, `draftTrades`) are re-checked with after-trade pick values when a pick of a team whose roster changes moves.
- Tests: `tools/t258.js` (13 checks), `tools/m6.js` (tanking team: 3 firsts for each of the top 12 players). Results: about 18% accepted overall, about 33% when the star asked out; 90+ stars on long deals almost never. 3-season AI run: 45/44/48 trades (v25.7: 45/43/50), same speed.

### v25.8 Sonnet part (S1, S1b, S2, S3)
- **Gate everywhere (S1):** `afterTradeOK` now also guards draft-day offers to you, salary-dump offers, sign-and-trade offers, and AI proposals (`proposalsFor`). Deadline frenzy, catch-up and offseason loops go through `runAITrade`, so they were already covered.
- **AI builders use the new view (S1b):** `aiTradeAttempt0` lowers the seller's ask by `sellLeverage` and, when the buyer's picks are in the package, judges both sides with `dealView` on after-trade rosters (`fitNewView`; adds more of the buyer's picks until the seller is satisfied, max 4 assets). Stars are skipped less often when the seller has leverage. `vetForPicks` lists sellers with a reason first. Counters: `DEAL_CNT` = { chk, blocked, view, star2 } (reset by the harness).
- **UI (S2):** trade screen shows "before → after" next to a 1st whose team is in the deal (5%+ change); front-office chip (style, belief tooltip) on the trade partner; two new sentences in Trades "How this works"; AI offers, proposals and AI-AI news (`tr.why`) now list the reasons (`addWhy`). Not done: front-office chip on the team page and 3-team before/after.
- Tools: `tools/h258.js` (short AI harness with counters), `tools/t258b.js` (acceptance bands, 181 cases).

## v25.7 Sonnet part (build: wiring, UI, tests)
- **S1 saves**: new fields all default to empty, nothing to migrate. `p.core` is cleared in `removeFromTeam` (trade, release, waive, sign-and-trade, expiry). `cash` and `prot` ride on every give object: `executeTrade` records (`aIn`/`bIn` carry `cash`), 3-team moves (`kind: 'cash'` with `amt`, `prot` on pick moves; `sides3` gives `give.cash`, `give.prot`), offer counter and proposal loads in app.js. Undo snapshots are whole-league JSON, so they include `t.cashTr`.
- **S2 bundling in generators** (all in league.js): `proposalsFor`, `aiTradeAttempt0`, role-player swap, young-core buy, `ycSell`, `vetForPicks`, `pickSwap`, `tradeUpOffer`, `buildPackage` (sign-and-trade) and `salaryDump` total each side with `bundleSum` (finisher picks check `bundleSum([...so far, next])`). Margins unchanged (x1.03 / 1.04 / 1.05). Packages cap at 4 picks where they capped at 3.
- **S3 pick UI**: `pickChip(k)` (tier + `pickRange`, tooltip with value, class and years-out multipliers) on Trades lists, the 3-team columns, team page picks and a new "Your picks" panel on the Draft tab. "How this works" on Trades and Draft updated.
- **S4 coach UI**: `targetsPanel(kind)` has 3 tabs (`ui.tgtTab`), the plan tab shows the owner's goal and team status, the dev tab shows the coach's potential read. `Core` / `Core ✓` button and pill on My Team (`setCore`, max 4). `positionReadPanel(t)` on My Team, Trades and Free agents.
- **S5 two-way 2nd-rounders**: `signTwoWay(L, p, tid, drafted)` takes drafted 2nd-rounders in `off-draft` / `off-resign` on a 2-year deal (`p.tw.exp` = draft season + 2; `expireTwoWays` skips deals until free agency opens after year 2). Users get a "Two-way" choice in the sign dialog and the Draft tab (`decideSecondRounder(L, id, 'tw')`, message when both slots are full). AI teams put a 2nd-rounder they won't sign on an open slot when he is 22 or younger or scouted 58+, otherwise free agency as before.
- **S6 pick protections**: a 1st carries `k.prot` (protected slots: `protOpts(L)` = 3 / 5 / 10 on 30 teams, scaled for smaller leagues) and `k.roll` (0-2). Add one in the trade screens (select on a checked 1st you send; 3-team: select per pick) or via `give.prot = { pickId: N }`; `tradeCheck` runs `protCheck` (1st round, not already protected, draft order not set, the team's next 1st must still be there to roll into). Value: `protEv` (P(outside) x average value there + P(inside) x 0.9 x the rolled pick, recursively; a 2nd after two rolls), `pickProj` exposes `slot`, `pickKV` values a protection that is being proposed. `runLottery` calls `resolveProtections`: a pick landing inside stays with its team and the holder gets that team's next 1st (`roll + 1`) or its 2nd after two rolls; news line for each. `pickLabel` adds " (top-N prot.)". AI adds protection only when sending its own 1st: rebuild / tank top-5 (scaled), hopeful sending its next 1st top-10 (`aiProt`, priced into the pool values).
- **S9 cash**: cash box on each side of the trade screen ($0-5M, steps of $0.5M, room left), 3-team cash row, cash in offers, history (`giveLinks`, `describe`), `tradeGetsText` and grades; Finances shows "Cash received/sent in trades" in the live projection (`seasonProjection` includes `cashTr`) and a trade-cash column in the history. AI: `aiCash` closes a small final gap (up to `cashTV(5)`) with cash before another asset in `proposalsFor` and `aiTradeAttempt0` (never from cost-cutting owners; about a third of the chances), `pickSwap` makes a side a hair short whole with cash, `tradeUpOffer` as before.
- **Tests**: `tools/t257s.js` (19 checks: protection values and lottery rolls, core clearing, two-way 2nd-rounders), `tools/browser-v257.py` (26 checks for S3-S5, S6 select and S9 cash), `tools/h257.js` (100-season AI harness). Serve the folder with `python3 -m http.server 8775` (needs `index.html` as in the artifact) for the browser files.

## v25.7 Opus part (logic only; UI and wiring are for Sonnet, see the project's `v25.7-plan.md`)

- **Pick value curve** (v25.7c: #15 300 slides to #30 110; #31 100 → #45 58, #46 45 → #60 10. #30 and #31 are close; two early 2nds stay below a top-100 player; 2nd-rounders feel class strength half as much) (`PICK_PTS`, `PICK_SCALE` = 0.03 so 1000 points = trade value 30, `slot30` maps a 16-team league onto the 30-team shape, `pickPts`).
- **Projections** (`projRanks` cached per sim day, `lotteryMatrix` = the game's own lottery odds simulated once with a private RNG, `pickProj` = odds-weighted value and 10-90% range, `pickRange` label, `nextDraftS`, `pickDist`). `projSlot` now returns the expected slot.
- **Modifiers**: `PICK_UNC` (1 / 0.9 / 0.8), `classMult` (`CLASS_MULT` by `L.classType`, +10% hyped top-5, fades with distance), `PICK_STATUS` (tank/rebuild 1.2, hopeful 1, contend 0.8), `PICK_KNOWN` 1.1. `pickPtsNow` = value before team view; `pickTier` for UI. `pickTV` rewritten on top.
- **Cash in trades (v25.7c)**: `give.cash` in $M. `CASH_MAX` $5M sent and $5M received per team per cap season (`cashLog` on `t.cashTr`), `CASH_PTS` 6 points per $1M outside bundling, `cashMult` (cost-cutting or broke owners 1.5, rich 0.7), `cashCheck` in `tradeCheck` (cost-cutting AI owners never send cash), `moveCash` in `executeTrade`, counted in that season's profit in `closeSeasonFinance` (`finHist` `cashIn`/`cashOut`). `describe` lists it. Draft trade-ups (`tradeUpOffer`) close small gaps with cash first and the first 2nd-rounders can move up into the last 1st-round spots. `evaluateUserTrade` suggests cash for a small gap (`suggest.t === 'c'`, handled by `#tsuggest`).
- **Bundling** (`BUNDLE_W`, `bundleSum`) inside `assetsValue` (user trades, 3-team trades, trade grades).
- **Core players** (`CORE_MAX` 4, `p.core`, `setCore`, `coreOf` for AI teams, `keptSpots`, `takesSpot`).
- **Coach targets** `coachTargets(L, t, kind, tab)` with tabs `plan` (default, leans by `PLAN_LEAN` on team status), `now`, `dev` (24 and under, coach's potential read). Never returns a player who takes a kept spot.
- **Position read** `positionRead(L, t)`: per position status (core / thin / need / set), depth, top 2 needed playstyles with reasons, and a line from FLAVOR keys `pr.core`, `pr.thin`, `pr.need`, `pr.set` (variant 1 only; Haiku adds more).
- Tests: `tools/t257.js` (29 checks), `m5.js` (draft-day trades and cash), `tools/m1.js` (projection table), `m2.js` (exploit replays), `m3.js` (one-season trade count), `m4.js` (coach tabs and position read), loader `tools/load.js`. t256's "happy player" check now matches the `-8%` note instead of one flavor wording.

## v25.4 (in progress, on top of v25.3)

- **5a trade "gets" lines**: `tradeGets(L, tid, get, give)` (league.js) returns up to 3 tags per team (`star`, `winNow`, `young`, `pick1`, `picks`, `fit`, `need`, `cap`, `expiring`, `depth`), strongest first; `tradeGetsText` joins phrases from `GETS_TXT` (one phrase per tag; 5b adds variants). Knobs in `GETS_K` (`need` 0.9, `expBest`). Shown by `getsLines` on offer cards, the new-offer popup, the 2-team builder and a "Gets (why)" column in the 3-team table.
- Tests: `h254a.js` (unit cases + tag frequencies over AI proposals), `browser-v254a.py`.

## v25.3 changes (on top of v25.2)

- **Crossover stars** (`genPlayer`, trait `p.xo`, `p.xoPas`): `hub` (passing big), `rebG` (rebounding guard), `pointW` (playmaking wing), `rebW` (rebounding wing). Rare, new players only. Rating lift paid back elsewhere so overall holds.
- Engine: `domWeight` x3 hub / x1.6 pointW; `rebKey` height term x1 for rebG/rebW; rebG/rebW get x1.5 on long defensive rebounds; assist rate ignores trait passing (`xoPas`); a rebG/pointW defensive rebound lifts the next transition chance x1.5 (`pushTeam`); a hub runs handoff, horns and kick-out 60% of the time.
- Archetypes: `PG/SG|Rebounding guard`, `SF|Rebounding wing` (`ARCH`, `ARCH_CAL`, `SYS_WANTS`).
- Training: `styleBias` (default growth leans to his primary archetype; crossovers use the play/reb bias); a chosen focus sticks (`p.focusTid`, `setFocus`, `trainSync`); AI keeps a focus until `aiFocusGone`; `L.v253` fills `focusTid` on old saves. Season start: Training check dialog (`trainCheckDialog`, `L.trainReset`, `L.noTrainRemind`), news line on resets.
- UI: crossover tag on the player page, "Default (his style: X)" in the training dropdown, help text.
- Tests in `tools/`: `unit-v253.js`, `browser-v253.py`, `v253-proto.js` + `v253-an.js` (league stats), `dev253.js` (development), `apply253.js` (the patch).

## v25.2 changes (on top of v25.1)

- **Free throws**: `ENG.ftA` + `ENG.ftB` × rating (0.30 + 0.0068 × FT); templates PG 75, SG 75, SF 70, PF 64, C 56, FT tied to 3PT touch, wider spread for bigs, a few guard/wing non-shooters (`genPlayer`).
- **Shot mix and zones**: `ENG.mix` (rim, post/floaters, mid, threes, corner share), `ENG.zone` (paint 0.44, mid 0.445, three 0.354), `ENG.c3` / `ENG.atb3` (the above-the-break lift scales with the shooter's 3PT); `ENG.slope` 1.3 and `ENG.formSd` 0.22 keep margins where they were.
- **Hack-a-player** (`g.hk`, `ENG.hackFt` 37, `ENG.hackStart`): spells of 2-4 trips, late Q2 or Q4 outside the last 2 minutes, at most 2 a game; stops when the target sits, the window closes or the gap passes 10.
- **Play types** (`PLAYS`, `PLAY_KEYS`, `PB_SYS`, `PF`, `PF_REF`, `playbookOf`, `pickPlay`, `PB_ADJ`): each half-court possession picks a play; the play picks the shooter, scales shot types (normalized per playbook so the league mix holds), assists, turnovers and a small make-rate change. Late sets: ATO (sideline/baseline, inbound lob), closer iso, need-a-3 stagger, 2-for-1, hold for last shot. PPP by play: `game.pt` → `t.pt` (team), `p.stats.pt` (player); reset each season.
- **Coverages and adjustments** (`COVS`, `COV_FX`, `COV_OFF`, `coachCov`, `covOf`, `coachAdj`, `adjustD` in `playGame`): drop / switch / hedge / blitz / ice; defenses react at timeouts and quarter breaks to the play hurting them (coverage change, doubling a post scorer `g.dbl`, best defender on a hot scorer `g.lock` honored in `matchups`); playoff series carry `sr.adj`. Yours: `t.cov`, `t.covHold`, `t.pbAdj` (Roster tab → Playbook & coverage).
- **Live play-by-play**: `game.pbp` for your team's games ([quarter, clock, side, text, home pts, away pts, flags, stat events]); `vLive`, `lvTick`, `LV_SPEED`; "Sim day & watch live" control and Watch live on box scores; full play-by-play under the box score. Step 2 (coaching live) is not built.
- **UI**: My Team → Play types (`playTypePanel`), player Play types line (`playerPlayPanel`), coverage line on box scores.

- **Added in v25.5**: tabbed windows (`twin(id, tabs, title, hide)` in app.js, state in `ui.twin`): player page (D-league / Training focus / Development report; Career highs / Best games / Feats), My team (Lineup chemistry / Team chemistry with an explainer; Rotation & roles / Lineup & rotation); Needs attention splits "Re-sign before season end" and "Can extend now" (`attentionItems`); draft Director's board drops the consensus table below it and adds Type, Ht, Compares to; weekly report tab (`updateWeekly` in league.js every 7 game days -> `L.wk`; `vWeekly`: headlines, MVP ladder, power rankings with movement, big injuries); system fit mood effect halved (`moraleParts`: `(fit-60)*0.15`, clamp -4..3). Tests: `tools/t255.js`, `tools/browser-v255.py`.

- **v25.5b (fixes)**: v25.5 shipped without most of v25.4 because it was built on the v25.4 artifact that held only the trade-text work. Now included: 2a `bigGate` + `ENG.bg` (PF/C take threes and mid-range only as skill supports), 4 lower 3P% (`ENG.zone.tp` .350, `ENG.tpSlope` .0036, `ENG.atb3` .005), 2b tendency drift (`p.tk`, `p.tv`, `tendTarget`, `driftTendencies`, `fillTv` for old saves; 20% a summer; 20% of 62+ tp shooters get a low-volume t3), 1 `fitMove` fit arrows in offers/popup/builders, 3 `QUAL`/`qualS`/`qualOk`/`nmCell` (NM, sorts to the bottom), 6 help text. v25.5 fixes: Needs attention willing check (`signConcerns`) and "Extend before the deadline" wording; weekly report: final-week report at season end, week 1 has no risers/fallers, streak lines only when new or +3, headline order, 4 wordings per type. Tests: `tools/t256.js`, `t255.js`, `browser-v255.py.txt`, `hmood.js`, `h3p-rows.js` + `an3.js`, `harness8-gamestats.js`.

## v25.1 changes (on top of v25)

- **Agent types** (`AGENT_KIND`, `agKind`, `newAgent`, `chooseAgent`, `agentCounts`, `agentOffseason` in `startFA`, `agentAppeal` in `negAppeal`): power brokers (2-3, 40-60 clients, most stars; ask ×1.04, stars may hold out, steer clients toward `a.fav` and away from `a.feud` teams), mid-size (15-35), boutique (5-15; ask ×0.99, fewer holdouts, role and fit weigh more), youth specialists (10-25; most top-10 picks, rookie extensions a year early in `canExtend`, ×0.95 on the first extension). Shown on the agent page, the agent line and the ask breakdown (`askWhy`, `negLabels`). Old saves: `migrateLeague` (`L.v251ag`) turns the 12 old agents into power/mid and opens new agencies for the overflow.
- **Draft class ages** (`DRAFT_AGE_W`, `DRAFT_AGE_POT`, `DRAFT_AGE_OVR`, `p.dAge`, `draftAgeOf`, `youthB` in `draftBoard` and `mockSet`): about 25% 18-20, 40% 21-22, the rest 23-24; 23-24 year olds are more ready but mostly cap out around 70-76.
- **Names** (`NAMES` with sub-pool weights and hometowns, `NAME_POOL`, `hometownFor`, `genIdentity` returns a hometown): 50% English-speaking/European, 30% Filipino, 20% South American and other Asian, for new players only. `renameFamily` keeps relatives' hometowns.
- **UI**: prospect comparison is a link; the scouting director's board is a sortable table with a Scouting (assignment/interview) column and a link back to board order; pinned note per save (`renderNote`, `L.note`); My Team → Active rivalries (`rivalsTab`) and Past games (`pastGamesTab`); Compare teams has Personnel / Basic stats / Advanced stats tabs with league ranks (`cmpTeamStats`).
- **17 GM achievements** (`gmAch251`, new `ACH` keys): homegrown, nomax, youngest, undercap, r2star, mvpdraft, asg3, nonlotto, roydraft, dev85, fleece, taxfree50, profit5, deadline, worst2po, dynrun, hotseat.

## v25 changes (on top of v24.9)

- **Three-team trades, you plus two AI teams** (league.js `sides3`, `tradeCheck3`, `evaluateUserTrade3`, `executeTrade3`). A deal is a list of moves `{ kind: 'players'|'picks', id, from, to }`; each team's side is what it sends and receives, and every team must send and receive something.
- **Checks per team** (`tradeCheck3`): players/picks still owned by the sender, free-agent trade restriction, no-trade clauses toward the actual destination, roster bounds (AI may waive minimum players to get back to 15, with dead money counted), owner cost-cutting, and the usual salary rules (`salaryBand`) on that team's own incoming vs outgoing salary.
- **AI decision** (`evaluateUserTrade3`): each AI team judges only its own side with `assetsValue` and `fitCheck`, and needs gain ≥ 1.08 × loss (a slightly higher bar than 2-team deals); protected players are off the table; two AI rivals won't swap players directly (both can still deal with you). The answer lists each team's verdict.
- **Execution** (`executeTrade3`): waivers first, then each move (grudges, morale reset, transaction "3-team trade", picks change owner and draft slots follow), one trade record with `multi: true`, `c`, `cGets`, `cIn` and grades for all three; news. Deadline recap and the dealer achievement count team c. AI teams don't make 3-team deals among themselves.
- **UI** (app.js `trade3Panel`, `t3moves`): Trades page "Three-team trade" panel: pick the two teams, set a destination for any player or pick on the three rosters ("Stays" by default), a summary of what each team gets/sends with payroll and roster after, Propose / Complete / Clear / Close. Completed trades show the third team's row and grade. Undo covers 3-team trades (`undoable('executeTrade3', ...)`). Rules page: "Three-team trades".

## v24.9 changes (on top of v24.8)

- **Training focus** (`FOCUS`, `FOCUS_KEYS`, `focusBias` in engine.js; `p.focus`, null = balanced): shooting range, ball handling, playmaking, finishing, post game, perimeter defense, rim protection, rebounding, conditioning. In `progressPlayer` the young-player growth goes through `growTo(..., focusBias(p))` (focus skills ×1.4-2.6, others ×0.6), so the overall gain toward the ceiling is unchanged. Before regression age, focused work adds 1-2.5 (young) or 0.4-1.4 (prime) to the main focus skill and half that to the second, paid for by other skills so overall stays within +0.3.
- **Stretch-five path**: a big (PF/C) with the shooting focus gets a little extra 3PT and mid-range each summer; free throws gate it (`FT_GATE`: a shooting focus can't push 3PT more than 15 above FT). A 35-3PT young center reaches ~53 in three summers on average, and most become Stretch bigs; post and rebounding grow a little less.
- **Conditioning**: athletic decline ×0.75-0.8 (both the late-20s athletic decline and full regression).
- **AI focus** (`aiFocus` in league.js): each summer, before progression, every AI player up to 31 gets a focus from his weak spots for his position and the coach's system (spread offenses push bigs with some range to shoot); 25% stay balanced; veterans often take conditioning. Your players keep what you set. Migration `L.v249` gives AI players a focus at the start.
- **Results**: `p.focusLog` ({s, k, d: changes in the focus skills}); shown on the player page, the lineup panel's training list and a "Your training focus" box in the summer development report.
- **Fix**: after an undo (or a finished trade) the trade box no longer shows a stray "Complete trade" button (`tradeMsg.done`).
- AI bigs only take the shooting focus with 36+ 3PT and 60+ FT (spread offenses more often), so stretch bigs grow from ~13% of bigs to about a quarter over 8 seasons instead of tripling.
- **UI**: player page "Training focus" panel (select for yours, read-only for others, a note about the free-throw gate and stretch bigs); lineup panel "Training focus" list for your roster. Rules page: new "Training focus" section.

## v24.8 changes (on top of v24.7)

- **Coach late-game habits** (`coachLate`, `lateOf`, `LATE_OPTS` in engine.js): foul trouble (sit / normal / ride), fouling when behind (never / last 30 s down 3-6 / last 50 s down 3-8; down 1-2 once the shot clock is off), hack-a-player (fouls players under 35 free throw before the last 2 minutes), timeouts (save / normal / runs). Derived from the coach's id, so no save migration; your team can override any of them (`t.late`, lineup panel; "Use the coach's habits" resets). The coach page shows them.
- **Foul trouble** (`doSubs`): thresholds follow the coach's habit; a cautious coach may still sit a player with 5 fouls in a close finish; when the other coach hacks, bad free-throw shooters are less likely to close.
- **Intentional fouls** (possession loop, `special`): 'ifoul' late when behind, 'give' when up 3 with ≤8 s and in the bonus, 'hack' on a sub-35 FT shooter. The offense gets the ball to good free-throw shooters (and a team about to be fouled puts them on the floor: `lateSubs(g, 'ft')`); the fouler is whoever has the fewest fouls.
- **Timeouts**: 7 a game, +2 per overtime, at most 2 in the last 3 minutes of the 4th/OT. A team on the wrong end of a run (6/8/10 points by habit) calls one and gets a set play next time down (`ENG.ato` +0.03 shot quality); down 1-3 in the last 24 s the offense calls one to draw up a play. Some routine timeouts in the first three quarters (no effect).
- **Clock**: a leader in the last 2 minutes milks the shot clock, a team behind by up to 12 in the last minute hurries, and the last possession of every period holds for the last shot (a team behind late leaves itself a few seconds).
- **Box score**: timeouts used, intentional fouls and hacks per team (`game.lg`). Rules page: new "Late game" section.

## v24.7 changes (on top of v24.6)

- **Day-to-day injuries** (`isDTD`, `DTD_NAMES`, `DTD_MAX` in engine.js): a minor injury (sprains, bruises, illness, back spasms, plantar fasciitis...; never concussions, hamstrings, long or severe ones) with 2 games or less left is a game-time call. `dtdPlays` decides: 0.75 − 0.2 × games left, +0.3 in the playoffs, +0.1 for contenders in the last quarter, −0.3 tanking, −0.1 for players 22 and under, −0.05 if injury-prone. Your players follow `p.hurtPlan` ('play' / 'sit', cleared when he heals; null = coach decides).
- **Playing hurt** (`buildSide`, `ENG.hurtBase/hurtPer/hurtInj/aggr`): form −(1.5 + 1.5 × games left) at both ends, minutes capped at 27 (22 if more than a game left), injury chance ×1.5. `game.hurt` lists who played hurt; `recordGame` counts it (`p.hurtLog` per season) and has a 4% + 2% × games-left chance he aggravates it (+2-6 games, news, added to the injury record with `aggr: true`).
- **UI**: amber DTD pill and cross on roster rows and search; Injuries page has a Day-to-day filter and your call (Coach decides / Play through it / Sit him) on your rows; the player page shows "Day-to-day" with the same select and "Played hurt N games this season"; box scores mark "Hurt".
- **Finance charts** (`finCharts` in app.js, Finances tab): cash at each season's end (line) and payroll against the owner's limit (bars from zero, the limit as a tick, cap/tax/apron dotted). Separate charts, no second axis. `finHist` rows now store `limit`; older rows show today's limit as a dashed, "approximate" tick. In season a faded "Now" point/bar shows cash and payroll today. SVG `<title>` tooltips on every mark.
- **Undo** (`undoable`, `undoBar`, `doUndo` in app.js): `signContract`, `release`, `buyout` and `executeTrade` are wrapped; when one touches your team outside a sim, the whole league is copied first (like a save, in memory). An Undo bar shows until the next sim (any sim button or `runSteps` clears it); up to 3 moves can be undone in order. AI reactions inside the move (waivers, news, cap) roll back with it. Signings that land during a sim (free-agency days) can't be undone.

## v24.6 changes (on top of v24.5.1)

- **Schedule with rest days** (`makeSchedule`, `SCHED`): the same 58 games spread over ~110 days. Each day, teams behind their pace play first; a team that played yesterday must be further behind (`b2bPen`), and nobody plays 3 days in a row. About 15% of games are back-to-backs (was 94%). Old saves keep their current schedule until the next season.
- **Longer season, same event counts** (`dayK`, `wkLen` in league.js): per-day chances (AI offers to you, salary dumps, contender buys) are scaled by `dayK`; morale, free-agent ask cuts and in-season signings, youth plans and two-way conversions run every `wkLen` days. Fraction-based dates (reviews, deadline, All-Star) need no change.
- **Back-to-back fatigue** (`ENG.b2bO`, `b2bD`, `b2bInj`; `p.lastDay`, `p.lastMin` set in `applyGame`): on the second night a player's form drops a little (more after 32+ minutes) and his injury chance is 1.25x.
- **Load management** (`buildSide`): every AI team can rest players on the second night: chance by age, last night's minutes, injury-proneness and team mode (tanking most); at most 2 a night, at least 9 left; no resting in the last 14 days except tanking teams. Your team: `t.loadMgmt` 0 off / 1 players 30+ (old `true`) / 2 whole rotation (select on the lineup panel).
- **Injuries heal by the day** (`healDay`, `gpdOf`, `injGames`): `p.injury` stays in games, so the AI, news and thresholds read the same numbers, but every day takes off ~0.53 games (58 / schedule length) for everyone (rostered, two-way, unsigned). Each playoff day takes off a full game for everyone, so lottery teams heal during the playoffs too. Replaces `faHealDay` and the per-game ticks (applyGame, `twoWayDay`). Displays round up (`injGames`).
- **GM firings spread out** (`droughtGrace`, `gmSince`): a missed playoff doesn't add to `t.drought` in season 1 or in a GM's first 2 seasons with the team (yours too). The league's first AI GMs start 0-5 years into the job (`gm.since` can be 0 or negative; shown as an earlier year). Migration `L.v246` back-dates first GMs in old saves; droughts already counted stay.
- **Injury report** (`vInjuries`, League tab > Injuries): every injured player (rostered and free agents), injury, games left and return day from his team's schedule (`injReturn`), filters by team and severity, and a Returning soon list. The News page keeps a short list with a link. Roster rows and search results show a red cross with the injury and return day as a tooltip (`injPill`, `injTip`).
- **Search**: accent-insensitive (`fold`), names starting with the search rank first, arrow keys move through results, Enter opens the highlighted one, Esc clears.
- Rules page: new "Schedule and rest" section; injuries text updated.

## v24.5.1 fixes (on top of v24.5)

- **Owner promise only when he signs**: `negotiate` asks the owner only once the player would accept; promising re-sends the offer with `extra.ownerPromise`, and `acceptOwnerGoal` runs only if the deal is signed. Free-agency offers and offer sheets carry the flag (`faOffers[pid].extra.ownerPromise`, `p.sheet.promise`); a lost or withdrawn offer leaves nothing promised. Hard stops still apply.
- **Season-ending injuries**: capped at 80 games (`SE_CAP`), about 22 games heal over the summer (`SE_SUMMER`); unsigned players heal at a team's schedule pace (`faHealDay`); every heal path clears the flag and posts the return news (`injHealed`, two-way players too). `layoffAhead` and `injDiscount` count the summer's healing.
- **Saves** run one at a time in order (`save` queue around `saveNow`) over one shared IndexedDB connection (`idb`).
- **Owner limit**: offseason signings check a preview of next season's limit (`seasonLimit`, `ownerLimitFor`); messages and the dialog name the season. A promise outranked by its season's base goal is dropped (`setOwnerGoals`).
- **Second pass**: "Win a playoff round" counts series won (`poRoundsWon`; in the 16-team format losing the first series no longer meets it); no over-limit trust penalty for spending the owner approved with a promise. Migration `L.v2451` caps old season-ending injuries and drops outranked promises.

## v24.5 changes (on top of v24.4)

- **Owner approval for your free-agent signings** (`ownerCheck`, `acceptOwnerGoal`, `goalForSeason`, `goalRank`, `goalOfRank`, `OWNER_HARD`, `t.owner.esc`; app `ownerAskDialog`): past the owner's limit he approves if you promise one tougher goal for that season (playoffs → win a round → conference finals → Finals → title). A title goal means he's all in. Hard stops: more than $10M past his limit, or cash at or below zero. A missed promise costs double trust and a strike (`ownerReview`). New goal keys `r2` and `title` in `goalMet`.
- **RFA matching, Bird-rights style** (`resolveSheet`): the holder ignores its status ceiling; only the owner's limit, the hard cap and the tax cost count.
- **Injuries**: wider lengths for long injuries; ACL, Achilles and patellar tears are season-ending (`p.injSE`, 50-90 games) and do not heal over the summer; news when they happen, on opening day and on return. Market value and the AI's discount see a layoff that runs into next season. The injury history read counts 15-24 game injuries too (`injHistory().mids`).
- **85+ players**: growth past 84 keeps half its gain and elite primes lean slightly down (`ELITE`, `eliteTaper`). Fix: a developing player's injury toll now comes off his ceiling instead of being stored as rust (v24.4 gave it back on top of regrowth).
- **Suitor recount** each free-agency day (the premium only fades). **Physical** shows only in signing negotiations and on the trade screen (`physicalLine`). Hard-cap message under B2.

## v24.4 changes (on top of v24.3)

- **B2 free agency** (`V244.b2` flag in engine.js; `b2Ceiling`, `b2Room`, `b2Bid`, `b2Fit`, `taxCostOf`, `bidsThroughTax` in league.js): every team may bid up to the $170M hard cap. One bid formula: ceiling = min(status ceiling, owner limit) (All-in hard cap, Contender tax line + tolerance, Push tax line, others soft cap unless a starter at a need); past the tax line the bid is cut by the tax it adds, except All-in and rich or big-market contenders; over the soft cap only for a need or a starter. `canFit` / `faRoom` / mid-level no longer limit free-agent offers when B2 is on.
- **Suitor premium** (`realSuitors`, `suitorPrem`, `p.sprem`, `p.suitors`): stars' asks rise with teams that would really bid (room for his value and a need or a top-3 role), up to 1.5x in free agency and 1.3x re-signing together with demand; never above the max. News: "X is expected to draw several bids".
- **Restricted free agency**: matching uses the bid formula; a matched player can't be traded that season and loses mood if he wanted to leave; offer sheets bid more when matching would push the holder over the tax line.
- **Repeat tax payers**: hype -3, owner trust -4 when losing money, news line.
- **Trait reveal timing** (`p.rvlW` 4-6, `p.rvlI` 5-7, `traitLevel(p, 'wet' | 'ipt', extra)`, `traitFrac`, `markRevealed`, `p.knW` / `p.knI`): a full reveal sticks; migration keeps v24.3 reveals (`L.v244`).
- **Work ethic in AI offers** (`wetPay`): +/-4% by revealed tier (legendary +6%, lazy -6%), scaled by how much is revealed; "Work ethic priced in" in the player's transactions.
- **Injuries** (`injuryToll`, `dropOvr`, `INJ_TOLL`, `p.rust`, `p.injToll`): a 25+ game injury costs about 1 ovr (x0.6-x1.6 by proneness, doubled after another major in 2 seasons, capped 2.5 per injury and 4 a season); half is rust that returns next offseason. `injDiscount` uses the larger of the history read (`injHistory`) and the trait read after a physical (+1 season, `physicalRead`).
- **Screens**: "Why his ask is what it is" tooltip (`askWhy`); player page injury-history and physical lines; vs-team table with this-season and playoff columns and best/worst opponents (`p.vs[t].cs`, `.po`); rivalry strip shows the next meeting; rivalry news (`rivalryWeek`, `rivalSeriesNews`, lead changes in `recordH2H`); release prompt shows the suggested cut, dead money and the cheapest option, with a one-click cut.

## v24.3 final additions

- **Generational rookie growth** is capped (+5.5 ovr a year; 'rocket' prospects, half of them, +9), so a 3-year jump to 85+ is rare instead of routine.
- **Early-peak weights**: `pickTraj` now gives 36-38% early peak, 6-8% long.
- **Roster cuts** (`waivable`, `waiveDead`): when an AI team ends a trade over 15 and has too few minimum-contract players, it cuts its worst non-core player (outside its top 9); the dead money counts in `tradeCheck`.
- **Team rivalries** (`setupRivals`, `refreshPoRivals`, `rivalKinds`): each team has a conference rival and an arch rival (permanent) and a playoff rival (2+ series in the last 5 seasons or 4+ in the last 10, `L.poLog`). AI teams that are rivals almost never trade (`pairKeep`, `tradeCheck`); rival games draw 6-9% more fans; news when a playoff rivalry forms; team page and league page show the labels.
- **Player page**: "Against each team" career table (`p.vs`, `vsPanel`), counted from v24.3 on.

## v24.3 changes (on top of v24.2)

- **Career trajectories** (`setTraj`, `pickTraj`, `p.traj`): early peak, standard, late bloomer, long and evolving. Evolving players lose athleticism but keep adding shooting, passing and feel (`EVOLVE`, `progressPlayer`).
- **Generational talents** (`makeGenerational`, in `genClass`): about 1-2 per 8-10 drafts, high-talent rookies (not superstars) who peak early or have a long career.
- **Hidden traits** (`WET_*`, `IPT_*`, `p.wet`, `p.ipt`): six work-ethic tiers and four injury-proneness tiers, revealed after 3-4 seasons in the league (`traitLevel`, `p.seen`, `p.rvl`). Work ethic changes growth and decline speed and can very rarely change; injury-proneness is fixed and adds injuries, longer injuries, decline and stalls.
- **AI injury caution in trades** (`injDiscount`, in `playerTV`): buyers mark players down for current layoffs, serious injury history, the injury-prone label and the revealed part of the hidden tier. Trades show "Injury concern priced in" or "Selling an injury risk".
- Player page shows work ethic and injury-proneness as revealed reads; the commissioner sees the truth and each player's career type. Old saves are upgraded by `migrateLeague` (`L.v243`).

## Updating (for other chats)

1. Find the code to change in the right `src/` file (search by function name; see the project's `README.md` for a map of where things live).
2. Change it with `edit_version` and `path: "src/league.js"` (old_text/new_text edits).
3. Keep script order: vendor, engine, league, app. Top-level names are shared across the scripts.
4. For a standalone offline file: `python3 -I build.py --single . pbl-single.html` (stitches `src/index.template.html` with every `src/` file, v33e). Re-run after any change in `src/`.
