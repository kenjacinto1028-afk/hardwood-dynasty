# T1 Long team-building test (Dec 18 2026)

Opus-level design of the test, Sonnet-level tool code, Haiku-level review of the tables.

**Question:** over 25 seasons, do the five GM types (Balanced, Rebuilder, Wheeler-dealer, Star hunter, Win-now) build teams in different ways, and does any one of them win too much?

**How:** `tools/t1-teambuild.js` plays seasons in the autopilot fast mode (`tools/fastrun.js`: no play-by-play, trimmed feed) and records each team at season end: GM type, team status, coach systems, record, rotation age, stars (75+), best player, 8th man, payroll (contracts signed for next season at that moment), trades (count, best player in minus out, picks in and out), summer signings and grudges. `tools/t1-report.js` turns one or more runs into tables by GM type, team status and coach offense, plus flags.

## Before the tune: NBA 30 teams, seeds 21 and 22, 25 seasons each (1,500 team-seasons)

| GM type | Win % | Titles vs fair share | Rotation age | Stars 75+ | Payroll | Trades | Best in - out per trade | Picks in - out |
|---|---|---|---|---|---|---|---|---|
| Balanced | 50% | 0.95 | 26.8 | 0.92 | 309 | 3.90 | -0.1 | +0.04 |
| Rebuilder | 49% | 1.24 | 26.6 | 0.91 | 283 | 4.08 | -1.0 | +0.34 |
| Wheeler-dealer | 51% | 0.76 | 27.4 | 1.14 | 331 | 3.66 | +0.2 | -0.07 |
| Star hunter | 48% | 1.03 | 27.0 | 1.05 | 329 | 3.55 | +1.0 | -0.30 |
| Win-now | 52% | 0.97 | 27.8 | 1.14 | 296 | 3.85 | +0.7 | -0.34 |

What it shows (full tables: `claude/t1-data-before.md`):
- Each type builds its own way: Rebuilders are youngest, gather picks and give up the best player in deals; Star hunters and Win-now GMs trade picks for the best player; Win-now teams are oldest. The "act the same" check (8 building numbers within 8%) found no pair.
- No type wins too much: win % 48-52%, titles 0.76-1.24x a fair share (limit 2.2x).
- Team statuses behave as named: tanking teams trade most (6.1 a season), contenders and all-in teams least (2.7); all-in teams win 5.6x their share of titles.

**Problem found (still open):** Wheeler-dealers traded *less* than Balanced GMs (3.66 vs 3.90 a season; as hopeful mid teams 3.4 vs 4.4, in run 1 2.9 vs 4.7). The name says they should trade the most.

## The tune (`T1X` in src/league.js): built, left OFF

**Decision:** the tune works (Wheeler-dealers trade the most), but in the 50-season parity runs it cost some parity in the 30-team league (fewer different champions, bad teams slower to recover; `claude/t2-parity.md`). So it ships switched off and the game plays exactly as before. `T1X.on = true` turns it on.


With it on, a Wheeler-dealer says yes to a trade that fits its plan slightly worse (plan score above -0.25 instead of above 0), except while rebuilding, tanking or retooling. Its value bar is unchanged. Off (the default) matches main's same-seed fingerprint (`node tools/f3-same.js`).

Tried first, NBA 12 seasons seed 31:

| Setting | League trades per team | Payroll | Wheeler as hopeful | Balanced as hopeful |
|---|---|---|---|---|
| Off (before) | 3.93 | 204 | 3.63 | 3.96 |
| Value bar -0.03 and plan -0.6 | 5.56 (+41%, too much) | 199 | 8.68 | 4.38 |
| Value bar -0.01 only | 3.97 | 204 | 4.35 | 4.88 |
| **Plan -0.25 only (picked)** | 4.14 (+5%) | 194 | 5.18 | 3.53 |

## After the tune: NBA 30 teams, seed 21, 25 seasons (compare with the same seed before)

Version 1 (all statuses) kept one Wheeler-dealer team stuck rebuilding from season 9 on, at 4-17 trades a year (the T2 parity check caught it). Version 2 (built, off) leaves the rule off while a team is rebuilding, tanking or retooling (`T1X.skip`).

| | Before | Version 2 (built, off) |
|---|---|---|
| Trades per team per season (whole league) | 3.93 | 4.50 (+15%) |
| Most trades by one team in a season | 20 | 19 |
| Payroll (average) | 313 | 315 (+1%) |
| Wheeler-dealer trades | 3.45 | 5.27 (most of any type) |
| Balanced trades | 4.16 | 4.43 |
| Wheeler-dealer win % / titles vs fair share | 51% / 1.29 | 50% / 0.39 |
| Any two types acting the same | none | none |
| Outside the balance limits | none | Win-now 2.45x its share of titles (see flags) |

With it on, Wheeler-dealers trade the most. League trades went up 15% on this seed (5% on the 12-season seed 31 test); the G13 seed spread was about ±15%, so this is at the top of normal noise. Payroll stayed steady.

## Flags (not changed)
- Win-now GMs won 2.45x their share of titles in the version 2 run (6 of 25 titles from 98 team-seasons). The same seed gave 0.97-1.89x in the other runs, so I read it as noise from a small sample (a guess). The 50-season runs in `claude/t2-parity.md` show no team type running away with titles.
- Grudges are rare: about 0.03 per team at season end. Fine for flavor; no tune.
- Tanking teams spend the most in summer (about 50-63 a season). My guess: they are filling up to the payroll floor. Not checked further.
- Iso and inside coaches win a little more (52%) than pace and motion (49%); inside the limits.
- Payroll here is the money already signed for *next* season at season end, so it reads lower than the real cap number. Fine for before/after comparisons.

Run: `SEED=21 node tools/t1-teambuild.js 25 out.json` (~25 min), `node tools/t1-report.js out.json`. `T1X=1` for the tune (off in the game).
