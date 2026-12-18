# G14 Realistic aging (Opus design, Dec 18 2026)

Goal (Kenneth): stars decline at different speeds by player type. Athletic players fall off faster; shooters and smart players last longer.

## 1. Today
- Decline is set by hidden career type (`traj`: early / standard / late / long), a random speed (`regr` 0.6 / 1 / 1.5), work ethic and injury-proneness.
- Career type is random: it does not look at how the player plays.
- Athletic ratings already drop 1.3x faster than others, so very athletic players lose a bit more overall. Diagnostic (`tools/g14-diag.js`, before): average overall change from age 28 to 34 is about -7 for everyone; the play style barely shows.

## 2. Aging type (new, from ratings)
`ageStyle(p)`, in `src/engine.js` (block `AGE_STY`). Uses the player's own ratings:
- A = athleticism (speed, agility, vertical), Sh = shooting (3-pt, mid, free throw), Sm = smarts (IQ, passing).
- **Athletic**: max(Sh, Sm) is 8+ below A and A is 55+ (leans on his legs).
- **Shooter**: Sh is 3+ above A and Sh >= Sm. **Smart**: Sm is 3+ above A and Sm > Sh.
- **Balanced**: everyone else.
- Read live until age 27, then fixed (`p.ags`), so a fading athlete does not turn into a "shooter" as his legs go.
- Share (S11 saves, ages 24-31): NBA about 25 / 50 / 25 (athletic / balanced / skilled), PBL about 15 / 50 / 35.

| Type | Decline speed | Decline starts | AI trade value age cut (31+) |
|---|---|---|---|
| Athletic | x1.25 | 1 year earlier | x1.3 |
| Balanced | x1.0 | same | x1.0 |
| Shooter | x0.8 | 1 year later | x0.7 |
| Smart | x0.85 | 1 year later | x0.75 |

- Stacks with today's traits (career type, speed, work ethic, injuries). A lazy shooter can still fall fast.
- League average stays about the same (weights balance near 1), so ratings don't creep up.
- AI teams know this too: an old shooter keeps more trade value than an old dunker (`playerTV`).
- Switch: `AGE_STY.on = false` = old behavior (for `tools/f3-same.js`).

## 3. UI
- Player page: "Aging type: Shooter (usually lasts longer)" with a tooltip. Shown to everyone (read from visible ratings).
- How it works: one short section.

## 4. Steps (TASK_STATE.md)
G14.1 design (Opus) · G14.2 engine (Sonnet, Opus review) · G14.3 UI (Sonnet) · G14.4 checks + balance (Sonnet) · G14.5 text, cache, changelog (Haiku)

## 5. Results
(filled in G14.4)
