# Hardwood Dynasty: next features (Dec 17 2026)

Plan with Opus. Build with Sonnet. Review with Haiku. Repo: kenjacinto1028-afk/hardwood-dynasty

| # | Feature | What | Model |
|---|---|---|---|
| F1 | **GM personalities + team status AI** (merges old ideas 1 + 2) | Each team gets a GM type (rebuilder, win-now, always-mid "buy and sell", star-chaser, grudge-holder). Team status (contender / mid / rebuilding) is a starting point, not a fixed path: GMs can ignore it (a mid team that should rebuild keeps buying/selling). Status changes by owner patience, record, assets, GM type. Grudges: teams remember bad trades/snubs and affect offers. Same logic in trades + free agency (`league.js`). | Opus design + engine, Sonnet UI (GM card, team status page), Haiku text |
| F2 | **Live game feel** | More play types, hot/cold streaks, clutch moments, timeout + substitution screen, better commentary and court scenes (`engine.js`, `court.js`, live game UI). | Opus engine, Sonnet UI, Haiku text |
| F3 | **Load speed + phone check** | JS is ~4.7 MB. Measure startup and sim time on a phone. Lazy-load big data (history, NBA data, career modes), trim, cache. NBA mode sim ~95 s/season: profile. | Opus profiling + plan, Sonnet fixes |
| F4 | **Cleanup** | Delete `archive/`. Shrink README: keep short current docs, move the old change log to one `CHANGELOG.md`. Keep README in sync after each feature. | Haiku |
| G1 | **Real back-and-forth contract talks** | Agent counters instead of naming an exact price, may bluff about other offers, sets a deadline, can walk away. Loyal players give their own team a discount. Improves the Negotiate popup (`negotiate`, `negoDlg`). | Opus design, Sonnet build |
| G2 | **More agents + agents remember you** | Many more agencies, like real life (big agencies plus lots of small ones and solo agents). Each agent keeps a relationship with you: lowballs, broken promises or trading a client after a promise make him cold; good treatment gets first calls and small discounts. Improves agent types (`AGENT_KIND`, `newAgent`). | Opus, Sonnet |
| G3 | **Trade talks that haggle** | AI GMs counter ("add a 2nd and it's done") and hang up after repeated lowballs. Haggling style comes from the F1 GM type. Needs F1. Trade engine (Kenneth Dec 17): **TE4 trade market + bidding wars** (a player on the block draws several bidders, price rises, rumors show who is shopping); **TE6 AI calls you with a reason** ("we need a 3-and-D wing, is X available?"). | Opus |
| G4 | **Coach has a say** (built Dec 18, design `claude/g4-coach-say.md`) | Coach reacts to your moves, keeps a trust level with you; if ignored: less effort, press leaks, asks to leave. Improves coach fit / philosophy. Also (Kenneth, Dec 17): the AI coach weighs in on the AI team's buy / sell plan with its GM. | Opus, Sonnet |
| G5 | **Quiet vs public shopping** (built Dec 18, design `claude/g5-shopping.md`) | Shop a player quietly or loudly: loud finds more buyers but the leak hurts his mood and price. Improves the Shop button + rumors. | Sonnet |
| G6 | **New players need time to gel (chemistry)** (built Dec 18, design `claude/g6-gel.md`) | New arrivals play a bit below their rating for a few weeks; mentors speed it up, big egos slow it. Builds on team / lineup chemistry. With or after F2. | Opus engine, Sonnet |
| G7 | **More contract tools** (built Dec 18: trade exceptions + rising / falling pay + contract-year raise, design `claude/g7-contracts.md`) | (Economy, Kenneth Dec 17: decide whether a big contract-year season raises the next contract. Today market value uses ratings only; just win-now GMs and star chasers add ~5%.) Trade exception (salary credit) when you trade salary away; rising or falling pay structures. Improves contracts + trades. | Sonnet, Haiku review |
| H1 | **Blurry ratings mode** (built Dec 18; `claude/h1-blurry.md`) | Optional new-league setting: the ratings you see are estimates, not the truth. Each shown rating = true rating + an error that shrinks with your scout's skill and with how long the player has been watched, and drifts toward his recent stats (a 20 / 10 season pushes his read up, even if it was a one-off career year). True ratings stay hidden; you learn them only from games. AI GMs also judge from their own reads, so they can overpay too. Builds on the rookie scouting fog (`hiddenFor`, `ovrRead`). | Opus design, Sonnet UI |
| G8 | **Salary cap that moves** | Cap and tax line rise with league money, sometimes jump (spending sprees). Long deals become smart bets or traps. Big balance change. Kenneth Dec 17: do this before G3/G9 so trades and contracts use it. Salaries grow over time like real life. Contract value uses **cap share over the deal's life** (20% of the cap now, 15-18% in later years = worth more than a flat 20%), in trades, FA asks and re-signs. | Opus |
| G9 | **Value depends on the team + smarter asks + deeper trade reasons** (Kenneth Dec 17) | No single fixed value: each team prices a player by its needs, status, GM and coach fit, archetype and relationships, so a team can overpay a player it really wants. Players and agents use leverage: an expiring player a team just traded for asks it for more (it already paid assets), and a player wanted by several teams holds firm. AI trades come from a team plan (needs + status + GM + coach strategy) and each deal shows its real "why". Fewer trades for nothing: every trade must send back real value (a player, a useful pick or real cap relief the team needs), no free giveaways. Builds on today's fit and need checks in trades (`fitCheck`, `dealView`). Pairs with G1 (asks) and G3 (trade talks). Trade engine (Kenneth Dec 17), no trade quota: **TE1 wish lists + for-sale lists** (each AI team posts needs and what it would sell every few weeks; trades come from matches); **TE2 pressure triggers** (injury, losing streak, hot seat, trade request, tax bill, falling out of the race, star near FA without extension make a team eager; calm teams sit still); **TE3 both plans must improve** (yes only if the deal helps its own plan: win now, future or money). Small extras: **TE5 natural trade calendar** (draft night, FA start, newly-signed-tradable day, deadline week busy; rest quieter); **TE7 GM relationships** (past partners trade more, rivals and grudge-holders less, builds on F1). Volume is not a target: tune look-for-deals rate, pressure weights and pickiness in 20-season tests to a realistic range; a very quiet season only makes teams with a real reason a bit more eager. | Opus design + engine, Sonnet UI, Haiku text |
| G10 | **Star trades + pick deals** (Kenneth Dec 18, approved 1-4, 6, 7, 9) | Star trade requests with preferred teams, "won't re-sign" leverage, consolidation deals, timeline mismatch, more protected picks and pick swaps, sign-and-trade, trade grades + reactions. Design `claude/g10-star-trades.md`. | Opus design + star logic, Sonnet build, Haiku text |
| G11 | **Minutes shape growth** (Kenneth Dec 18; built Dec 18, design `claude/g11-growth.md`) | Deepen today's growth rules (minutes for 23 and under, coach dev, mentors in `progressPlayer` / season end): role and coach-system fit also count, so where a young player lands matters. Show it on the player page. Plus a small growth boost for a strong summer league (today summer league only reveals rookie ratings). | Opus design, Sonnet build |
| G12 | **Season-end front office report** (Kenneth Dec 18; built Dec 18, `claude/g12-fo-report.md`) | One end-of-season page: your moves, how each worked out (stats, wins, money), grades, what the league and media think. Check overlap with the yearbook first. | Sonnet build, Haiku text |
| G13 | **League eras** (Kenneth Dec 18; built Dec 18, `claude/g13-eras.md`) | Play style drifts over decades (more 3s, faster or slower pace), so player values shift too (a shooter is worth more in a 3-point era). Today "eras" only label dynasties. Big balance change: needs a long test. Plus Hall of Fame by era: compare careers fairly across eras (today `hofCredentials` counts awards only). | Opus |
| G14 | **Realistic aging** (Kenneth Dec 18; built Dec 18, design `claude/g14-aging.md`) | Stars decline at different speeds by player type: athletic players fall off faster, shooters and smart players last longer. Builds on today's athletic-decline age (`athAge` in `progressPlayer`). | Sonnet, Opus review |
| G15 | **Living storylines** (Kenneth Dec 18; built Dec 18, `claude/g15-g21-stories.md`) | Rivalries, revenge games and "former team" moments built from real trades and signings, shown in news and live games. Builds on v17 revenge games and rivalries. Also: Stories page, play-by-play lines and press conference questions about trade requests, coach leaks, cap bets, new players gelling (today stories and press use older triggers only). | Sonnet, Haiku text |
| A1-A9 | **Automation** (Kenneth Dec 18, all approved; A7 + A4 + A5 + A8 + G25 built Dec 18, design `claude/a-quick-wins.md`) | Each one optional, with its own on / off switch in Settings; you can always override. One short note says what your staff did. | see rows |
| A1 | Auto lineup and minutes (built Dec 18, design `claude/a1-lineup.md`) | Coach sets the rotation and rests tired or injured players. Check overlap first: today there is a Lineup & rotation panel, a coach minutes plan and back-to-back load management. | Sonnet |
| A2 | Auto re-sign rules (built Dec 18, `claude/a2-resign-rules.md`) | Rules like "re-sign starters under 30 up to X% of the cap" (cap share from G8); staff handles the talks. | Opus |
| A3 | Draft board autopilot (built Dec 18, design `claude/a3-a9-draft-fa.md`) | Scouts rank prospects by team needs and draft for you if you skip draft night. Builds on today's "Auto-pick for me" and your custom board (`myBoard`); check whether auto-pick already uses your board. | Sonnet |
| A4 | Smart sim stops | Today the sim already pauses for new offers, drama, coach asks out, meetings, deadline / extension / buyout warnings and to-do stops, each with a switch. Add: star asks out (G10), starter injured, and "only big offers" (pairs with A5). | Sonnet |
| A5 | Trade call filter | Low-value AI calls declined for you; only serious offers reach you. | Sonnet |
| A6 | Weekly front office digest (built Dec 18, design `claude/a6-digest.md`) | One summary instead of many popups: injuries, rumors, offers, coach mood. | Haiku |
| A7 | Auto roster fill | Empty spots filled with the best minimum-deal players. Today this is a button when the roster is short (`autoFillUser`); make it automatic, plus two-way spots. | Sonnet |
| A8 | Coach runs training | One switch: your coach sets every player's training focus and updates it each season. Today you set focus per player (Training check) and AI teams already pick their own; reuse that AI logic. | Sonnet |
| A9 | Free agent shortlist (built Dec 18, design `claude/a3-a9-draft-fa.md`) | Before free agency, staff ranks targets that fit your needs and cap space. Builds on today's coach targets and fit checks; your scouting director's skill shapes the list. | Sonnet |
| G16 | **3-year cap planner** (built Dec 18, `claude/g16-planner.md`) | One screen: future payroll, expiring deals, cap holds, room under the cap, with "what if I re-sign X" toggles. Builds on today's 5-year cap outlook panel (G8). | Sonnet |
| G17 | **GM career mode** (built Dec 18, `claude/g17-g23.md`) | Other teams can offer you their GM job based on your record, even while you have a job. Today job offers only come after you're fired (`jobOffersDialog`, `gmRep`). | Opus |
| G18 | **Staff that matters** (built Dec 18, `claude/g18-staff.md`) | Scouts, trainers and medical staff with names and ratings that affect drafting, growth and injuries; scouts can be assigned to watch players. Today: a scouting director, coach dev rating, and medical is just staff budget (`medFactor`). Balance change. | Opus |
| G19 | **Draft night deals** (Kenneth Dec 18) | AI teams also trade down, and pick swaps and protected picks happen on the clock, using the new trade engine. Today AI only sometimes trades up (`draftTrades`); you can trade up or down. | Opus |
| G20 | **Free agency grades** (Kenneth Dec 18) | Grades for signings (trades already have them) and a first-day free agency recap. Builds on the signing feed (`feedSign`). | Sonnet |
| G21 | **All-Star snubs** (Kenneth Dec 18; built Dec 18, `claude/g15-g21-stories.md`) | "Snub" stories when a deserving player misses out. Fan votes already use fame, market and record (`allStarVotes`). | Haiku |
| G22 | **Owner reacts to big moves** (built Dec 18, `claude/g22-owner-moves.md`) | Trade grades, a star asking out and your coach quitting change owner trust, for you and AI GMs. No new goals. Today `ownerReview` judges goals, playoffs, profit and payroll only. | Opus |
| G23 | **Coach mode: trust both ways** (built Dec 18, `claude/g17-g23.md`) | Your AI GM uses the G4 coach trust system: honors your keep list and requests when trust is high, ignores you when low. Today `coach-mode.js` has no link to it. | Opus design, Sonnet build |
| G24 | **Smarter expansion draft** (Kenneth Dec 18) | Teams protect and pick by needs, GM type and coach fit (G9 team value). Today `xpnValue` uses rating, age and contract only. | Sonnet |
| G25 | **Season to-do list knows new systems** (Kenneth Dec 18) | To-dos for low coach trust, a star asking out, a player on the block. | Haiku |
| T1 | **Long team-building test** (last, after G1-G8 + H1; built Dec 18, `claude/t1-teambuild.md`) | 20-30 season sim test of how team status, GM types and coach types shape how teams are built: roster age / stars / depth, offseason signings, trades (who buys, who sells, grudges). Report per type, flag types that act the same or break balance, then tune. Tool `tools/t1-teambuild.js`, results `claude/t1-teambuild.md`. | Opus design + review, Sonnet build |
| T2 | **50-season parity check** (Kenneth Dec 18; very last; built Dec 18, `claude/t2-parity.md`) | 50-season sim test that dynasties rise and fall naturally (title spread, longest runs, how fast bad teams recover), run after everything else. Tool `tools/t2-parity.js`, results `claude/t2-parity.md`. | Sonnet build, Opus review + tune |

**Future ideas (not approved yet, Dec 18):**
| # | Idea | What | Model |
|---|---|---|---|
| FI-5 | Three-team AI trades | A third AI team joins to make salaries or needs work (your 3-team screen exists; AI never builds them). | Opus |
| FI-8 | Tax-apron squeeze | Teams deep in the tax are forced to dump good players. | Sonnet |

## Steps (Opus, Dec 17)
**F4 Cleanup:** F4.1 delete `archive/` (Haiku) · F4.2 change log → `CHANGELOG.md` (Haiku) · F4.3 short README (Haiku) · F4.4 quick tests + bump `sw.js` (Sonnet)

**F3 Speed:** F3.1 measure sizes, startup, season sim time (Sonnet) · F3.2 profile NBA sim (Opus) · F3.3 lazy-load history / NBA data / careers (Sonnet) · F3.4 sim speed fixes (Sonnet → Opus review) · F3.5 cache + phone test (Sonnet → Haiku review). Targets: open < 3 s on phone, season sim < 30 s.

**F1 GM AI:** design in `claude/f1-gm-ai.md`. Steps in `claude/TASK_STATE.md`.

**F2 Live game:** F2.1 design (Opus) · F2.2 streaks + clutch engine (Opus) · F2.3 new play types (Sonnet) · F2.4 timeout / sub screen (Sonnet) · F2.5 court scenes (Sonnet) · F2.6 commentary (Haiku) · F2.7 stat check + speed re-check vs F3 (Sonnet → Opus review)

**G1 + G2 Talks + agents:** G.1 design doc for talks + agent memory (Opus) · G.2 more agencies + old-save upgrade (Sonnet) · G.3 agent relationship score + effects (Sonnet) · G.4 counter / bluff / deadline / walk-away in `negotiate` (Opus) · G.5 popup UI (Sonnet) · G.6 text (Haiku) · G.7 10-season FA balance test (Sonnet → Opus review)

**G3-G8:** each starts with an Opus design step, split into steps then. G3 after F1; G6 with or after F2; G8 needs a 10-20 season test.

**T1 Team-building test:** T1.1 design what to measure (Opus) · T1.2 sim + report tool (Sonnet) · T1.3 run 20-30 seasons, report (Sonnet) · T1.4 read results, tune GM / coach / status logic (Opus) · T1.5 re-run + notes for Kenneth (Sonnet → Haiku review)

Re-run the F3 speed test after F1 and F2. Live step list: `claude/TASK_STATE.md`.

## Order
1. F4 (cheap, shrinks context for everything after)
2. F3 (measure first, so later features don't make it worse)
3. F1 (biggest change, test with 10-20 season sims)
4. F2
5. G1 + G2 (no F1 need, can start early)
6. G8 (moving cap first: trades and contracts use cap share)
7. G3 + G9 (after F1 and G8, same trade code; trade engine TE1-TE7)
8. G5
9. G4
10. G6 (with or after F2)
11. G7
12. H1 (any time; UI-heavy, low risk)
13. G14 aging (small; changes balance, so before G11 and G13)
14. G11 minutes shape growth
15. A7 + A4 + A5 + A8 + G25 (quick wins: mostly extend what exists)
16. A6 weekly digest
17. A1 auto lineup and minutes
18. A3 + A9 draft board autopilot + free agent shortlist (same scouting logic)
19. G19 draft night deals + G20 free agency grades + G24 expansion draft
20. G16 3-year cap planner
21. A2 auto re-sign rules (uses G8 cap share + G16)
22. G18 staff that matters (balance change, before the long tests)
23. G22 owner reacts to big moves
24. G17 GM career mode + G23 coach mode trust
25. G15 living storylines + G21 All-Star snubs
26. G13 league eras (big balance change)
27. G12 season-end report (late, so it can report on everything above)
28. T1 (long team-building test after everything)
29. T2 (very last: 50-season parity check)

## Rules
- Each feature: Opus writes plan + `TASK_STATE.md` steps, Sonnet builds one step at a time, Haiku reviews.
- Test tier per `TESTING.md`. Bump `sw.js` cache each release. Don't touch desktop installer.
- One chat per feature. Start a fresh chat when a thread passes ~10-15 turns.
