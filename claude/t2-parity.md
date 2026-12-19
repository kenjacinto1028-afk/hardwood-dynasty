# T2 50-season parity check (Dec 18 2026)

Sonnet-level tools, Opus-level review. **Question:** over 50 seasons, do dynasties rise and fall on their own, are titles spread out, and do bad teams recover?

**How:** `tools/t2-parity.js` plays 50 seasons in the autopilot fast mode (`tools/fastrun.js`) and saves each season's champion, runner-up, records, playoff teams, best player, payrolls, era and (from Dec 18) GM types and team statuses. `tools/t2-report.js` turns a run into the summary below. Four runs on the shipping code: PBL 16 teams and NBA 30 teams, seeds 21 and 22 (about 3.5 hours of sims in all).

## Verdict: healthy, no tune needed

| | PBL s21 | PBL s22 | NBA s21 | NBA s22 |
|---|---|---|---|---|
| Different champions (of 50) | 12 | 12 | 18 | 22 |
| Top 3 teams' share of titles | 48% | 44% | 34% | 26% |
| Title concentration (HHI; all equal = 0.063 PBL, 0.033 NBA) | 0.120 | 0.103 | 0.075 | 0.058 |
| Longest title streak | 6 | 4 | 3 | 4 |
| Dynasties (3+ titles in 5 seasons) | 7 | 6 | 7 | 6 |
| Champion back in the playoffs next season | 92% | 92% | 100% | 96% |
| Champion repeats | 31% | 37% | 24% | 27% |
| Bottom-3 team back in the playoffs within 3 / 5 seasons | 50% / 70% | 43% / 65% | 51% / 84% | 45% / 73% |
| Longest playoff drought | 14 | 24 | 15 | 16 |

- **Dynasties rise and fall.** Every run has 6-7 dynasty runs, each ending within a few seasons, and the champion list keeps turning over in every decade (4-7 different champions per 10 seasons).
- **No runaway team.** Longest title streak 3-6. The 6-straight (PBL s21, team 14) ended and that team did not win again for 4 seasons.
- **Bad teams recover.** About half of bottom-3 teams are back in the playoffs within 3 seasons (median wait 3-4 seasons).
- **Win spread stays flat** decade to decade (standard deviation of win % 0.14-0.17), and the best player stays between 85 and 96 OVR; no slow drift toward one super team or a flat league.
- **Payroll steady.** This season's payrolls (PBL s22 / NBA s22): top team about 1.7x the lowest on average; average payroll about 80-90% of the cap.

Real NBA, last 50 seasons (checked Dec 19 2026, see `claude/t3-droughts.md`): 19 different champions, longest title streak 3, champion repeats 24%, top 3 teams won 44% of titles (HHI 0.102), longest playoff drought 16 (Kings, also the all-time record), 7 droughts of 10+ seasons. The 30-team runs land close on droughts and repeats; the real NBA is a bit more top-heavy than the game.

## Flags
- **Long droughts happen.** One team per run can miss the playoffs 14-24 seasons in a row (PBL s22: 24). It also happened in every run with the T1 tune on (16-28). Cause found in `claude/t3-droughts.md` (stuck in the middle, rebuilds reset by GM changes, young stars sold at 25-26). Could be a future tune (for example, a GM change after a long drought).
- **The T1 wheeler-dealer tune cost some parity**, so it ships off. With it on (NBA, same two seeds): different champions 16 and 19 (vs 18 and 22 off), bottom-3 teams back within 5 seasons 70% and 63% (vs 84% and 73%). Small samples, but both seeds moved the same way.
- **"Next-season payroll" columns** read contracts already signed for next season at season end (before re-signings and free agency), so a team with many expiring deals can look near-empty. Checked: those teams had full 13-15 man rosters. The tool now also stores this season's payroll (`pay0`).

## Full tables
### PBL 16 teams, seed 21: 50 seasons, 16 teams
- Champions: 12 different teams. Most titles: team 0 9, team 15 8, team 14 7. Top 3 teams won 48% of titles. Concentration (HHI) 0.120 (all equal = 0.063).
- Longest title streak: 6 (team 14, ending season 31). Dynasties (3+ titles in 5 seasons): 7 (team 4 from season 9; team 0 from season 16; team 0 from season 21; team 14 from season 24; team 14 from season 29; team 15 from season 38; team 15 from season 45).
- Champion next season: made the playoffs 92%, repeated 31%, average win 68%.
- Longest playoff streak 17 seasons (team 4); longest playoff drought 14 (team 2).
- Bottom-3 teams: back in the playoffs within 3 seasons 50%, within 5 70%; median wait 3 seasons; 15 of 150 still waiting at the end.

| Seasons | Different champions | Win % spread (SD) | Best player OVR | Next-season payroll high / low (median) | Next-season payroll / cap | Teams under 25% of average | Era |
|---|---|---|---|---|---|---|---|
| 1-10 | 6 | 0.157 | 92.5 | 4.3x | n/a | 1 | modern |
| 11-20 | 5 | 0.169 | 91.5 | 3.9x | n/a | 1 | modern, grind |
| 21-30 | 4 | 0.163 | 85.4 | 3.6x | n/a | 1 | grind, run |
| 31-40 | 7 | 0.158 | 87.2 | 3.8x | n/a | 2 | run |
| 41-50 | 5 | 0.160 | 90.7 | 3.0x | n/a | 0 | run, grind |

Champions by season: 10 5 10 15 15 4 13 13 4 1 4 1 4 3 4 13 0 0 3 0 12 0 0 0 10 14 14 14 14 14 14 0 1 1 4 14 12 0 2 15 15 15 13 13 15 1 0 15 15 9

### PBL 16 teams, seed 22: 50 seasons, 16 teams
- Champions: 12 different teams. Most titles: team 0 8, team 3 8, team 13 6. Top 3 teams won 44% of titles. Concentration (HHI) 0.103 (all equal = 0.063).
- Longest title streak: 4 (team 7, ending season 5). Dynasties (3+ titles in 5 seasons): 6 (team 7 from season 1; team 14 from season 11; team 3 from season 14; team 10 from season 19; team 0 from season 24; team 13 from season 43).
- Champion next season: made the playoffs 92%, repeated 37%, average win 70%.
- Longest playoff streak 15 seasons (team 4); longest playoff drought 24 (team 14).
- Bottom-3 teams: back in the playoffs within 3 seasons 43%, within 5 65%; median wait 4 seasons; 18 of 150 still waiting at the end.

| Seasons | Different champions | Win % spread (SD) | Best player OVR | Next-season payroll high / low (median) | Next-season payroll / cap | Teams under 25% of average | Era |
|---|---|---|---|---|---|---|---|
| 1-10 | 5 | 0.166 | 96.1 | 4.1x | 63% | 1 | modern |
| 11-20 | 4 | 0.165 | 93.7 | 3.1x | 69% | 1 | modern, grind |
| 21-30 | 4 | 0.153 | 90.6 | 2.9x | 69% | 2 | grind, run |
| 31-40 | 7 | 0.150 | 93.0 | 3.8x | 67% | 1 | run |
| 41-50 | 6 | 0.164 | 91.1 | 3.6x | 66% | 2 | run, grind |

Champions by season: 0 7 7 7 7 4 2 0 0 3 3 14 14 0 14 3 3 3 4 4 10 10 10 0 0 13 13 0 11 11 0 9 5 9 2 4 3 3 8 9 5 9 5 14 13 13 13 13 8 3

### NBA 30 teams, seed 21: 50 seasons, 30 teams
- Champions: 18 different teams. Most titles: team 2 7, team 1 5, team 12 5. Top 3 teams won 34% of titles. Concentration (HHI) 0.075 (all equal = 0.033).
- Longest title streak: 3 (team 2, ending season 29). Dynasties (3+ titles in 5 seasons): 7 (team 1 from season 11; team 5 from season 16; team 2 from season 25; team 12 from season 30; team 9 from season 34; team 11 from season 36; team 29 from season 40).
- Champion next season: made the playoffs 100%, repeated 24%, average win 70%.
- Longest playoff streak 22 seasons (team 10); longest playoff drought 15 (team 14).
- Bottom-3 teams: back in the playoffs within 3 seasons 51%, within 5 84%; median wait 3 seasons; 18 of 150 still waiting at the end.

| Seasons | Different champions | Win % spread (SD) | Best player OVR | Next-season payroll high / low (median) | Next-season payroll / cap | Teams under 25% of average | Era |
|---|---|---|---|---|---|---|---|
| 1-10 | 7 | 0.149 | 91.5 | 5.1x | n/a | 3 | modern |
| 11-20 | 4 | 0.144 | 95.0 | 4.0x | n/a | 2 | modern, grind |
| 21-30 | 5 | 0.151 | 94.2 | 8.3x | n/a | 6 | grind |
| 31-40 | 4 | 0.158 | 94.4 | 8.4x | n/a | 5 | run |
| 41-50 | 7 | 0.151 | 94.7 | 3.8x | n/a | 3 | run, grind |

Champions by season: 26 13 27 8 13 10 6 26 2 26 6 1 1 25 1 1 5 1 5 5 20 2 20 29 12 12 2 2 2 19 18 12 12 12 9 9 11 9 11 11 29 29 7 29 5 2 2 19 13 18

### NBA 30 teams, seed 22: 50 seasons, 30 teams
- Champions: 22 different teams. Most titles: team 1 5, team 0 4, team 10 4. Top 3 teams won 26% of titles. Concentration (HHI) 0.058 (all equal = 0.033).
- Longest title streak: 4 (team 1, ending season 11). Dynasties (3+ titles in 5 seasons): 6 (team 10 from season 1; team 1 from season 5; team 15 from season 13; team 26 from season 29; team 0 from season 34; team 23 from season 45).
- Champion next season: made the playoffs 96%, repeated 27%, average win 68%.
- Longest playoff streak 17 seasons (team 18); longest playoff drought 16 (team 2).
- Bottom-3 teams: back in the playoffs within 3 seasons 45%, within 5 73%; median wait 4 seasons; 20 of 150 still waiting at the end.

| Seasons | Different champions | Win % spread (SD) | Best player OVR | Next-season payroll high / low (median) | Next-season payroll / cap | Teams under 25% of average | Era |
|---|---|---|---|---|---|---|---|
| 1-10 | 5 | 0.156 | 93.3 | 3.7x | 84% | 2 | modern |
| 11-20 | 7 | 0.143 | 92.9 | 4.0x | 82% | 1 | modern, grind |
| 21-30 | 7 | 0.164 | 93.1 | 4.1x | 78% | 3 | grind |
| 31-40 | 5 | 0.157 | 93.5 | 5.1x | 78% | 4 | run |
| 41-50 | 7 | 0.144 | 94.8 | 5.3x | 77% | 6 | run, grind |

Champions by season: 27 10 10 10 8 1 2 1 1 1 1 13 27 10 15 15 15 25 25 19 19 14 21 25 25 14 18 18 29 26 3 26 26 0 20 0 27 0 20 0 13 6 16 11 9 23 8 23 23 13


Run: `SEED=21 [NBA=0 SIZE=16] node tools/t2-parity.js 50 out.json` (25-50 min), then `node tools/t2-report.js out.json "label"`. `T1X=1` turns the T1 tune on.
