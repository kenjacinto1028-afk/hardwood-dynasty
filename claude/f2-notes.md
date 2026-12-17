# F2 Live game feel: notes for Kenneth (Dec 17 2026)

What's new in your live games:
- Players get **hot** (orange ring, 3 makes or so in a row) or **cold** (blue ring). Teammates feed the hot hand a little more.
- **Tired legs.** Players lose energy on the floor and get it back on the bench. If you leave your starters in too long, they miss more. AI teams rest players normally, so their games barely change.
- The **home crowd** gives a small lift during an 8-0 run. A timeout from the road team ends the run.
- **Clutch time** (last 2 minutes, close game): a banner shows up, and calm, smart players who want the ball do a bit better. In the playoffs the road team feels some pressure.
- **Three new plays:** slip screen, flare screen and drag screen. Alley-oops and step-back threes now show in the play-by-play and on the court.
- **Huddle screen.** A timeout opens a card view: tap a player on the floor, then one on the bench, to sub. "Suggested subs" swaps tired players and players in foul trouble. There's an optional setting to pause at quarter breaks and at clutch time.

Checks: league stats match the old version within normal season-to-season noise. A season sims as fast as before. All tests and browser checks pass, apart from fails the old version already had.

## What to adjust before moving on (your call)
1. **How often players get hot or cold.** Right now it's about 3 shots in 100 hot and 2-3 cold, so it's noticeable but rare. It could be made more common.
2. **How big the hot bonus is.** It's small (+1% to make a shot). A hot player shoots about the same overall, because he starts taking harder shots, which is like real basketball. Say if you want it stronger.
3. **How much tired legs cost.** Starters you never rest lose a few % by the 4th quarter. This could be harsher or softer.
4. **Pause setting.** It's only on the live game screen for now, not in Settings.
5. Before G6 (new players need time to gel): play a few live games and say whether the huddle screen feels right on your phone.

## Polish done (F2.8, all 9 items)
- Hot / cold now happens on ~6 of 100 shots (was 3); hot bonus a bit bigger.
- AI coaches rest a gassed player (later in the playoffs, so stars still play big minutes).
- Pause option is also in Settings. Box score shows 🔥 / 🧊 and "Low energy".
- Player page shows a clutch line and a plain rating (needs 15+ clutch shots).
- More play-by-play lines for slip / flare / drag and alley-oops.
- Phone: bigger buttons in the huddle. 10-season test: same as before within noise.

**Check on your phone:** call a timeout in a live game. Do the buttons feel easy to tap? Can you read the cards? Is the bench easy to reach without too much scrolling? Does the Notes button get in the way?
