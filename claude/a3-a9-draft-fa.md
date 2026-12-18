# A3 + A9 Draft board autopilot + free agent shortlist (Opus design, Dec 18 2026)

Both are optional switches in Settings > Automation, saved with the league, **off by default**. Franchise mode only (`autoOK`: no commissioner, coach mode, autopilot or jobless). You can always override.

## 1. Today (checked in code)
- **Auto-pick already uses your board.** `aiDraftPick` takes `draftBoard(L, tid, season)[0]`; for your team `draftBoard` reorders by `L.myBoard[season]` when you set a custom order. The director's board already ranks by his potential read (`teamPotEst`, scout skill + bias), current read, team needs (`needMult`), age, combine and flags.
- "Sim draft" (`draftend`) and "Sim to my pick" stop at every one of your picks. Only "Auto-pick for me" picks for you, one pick at a time.
- Your picks wait in `L.r2Pending`; a popup asks sign / two-way / let go. If you never answer, free agency signs 1st-rounders and lets 2nd-rounders go.
- Free agency: "Coach targets" (`coachTargets`, kind `fa`) ranks today's free agents by needs, systems, timeline and cap fit. It uses true ratings for veterans, so your scouting director's skill does not matter there.

## 2. A3 Draft board autopilot (`L.autoDraft`)
| Rule | What it does |
|---|---|
| Sim through your picks | With the switch on, "Sim draft" no longer stops at your picks. On the clock you also get "Sim draft (staff picks)". |
| Who they pick | Top of your board, the same pick as "Auto-pick for me": your custom order if you set one, else the director's board (needs-weighted). |
| Staff note | One line per pick: `drafted NAME (POS, age) at #1-12: #2 on your board, mocked #5; fills a need: ...`. |
| Draft-day calls | Offers for your pick are dropped as today when the pick is made. |
| After the draft | Staff settles your picks: 1st-rounders signed (hard-cap check as today); 2nd-rounders take a free two-way slot, else signed if the roster has room (under 15) and his read beats your 13th man, else let go. One note. No popup. |

## 3. A9 Free agent shortlist (`L.faList`)
| Rule | What it does |
|---|---|
| When | Built when the re-sign phase opens (the market is known: AI teams already decided), and rebuilt on "Refresh" during re-signing and free agency. |
| Who ranks | Your **scouting director**. Same scoring as coach targets (needs, systems, timeline, cap fit), but with his read of each player: true rating + a fixed error that grows as his rating drops (rating 90 about 1 point, 50 about 4, max 6; `hgauss`, no random numbers). |
| Size | 10 players, at most 2 over the cap needing the mid-level. Each row: his read, ask, why, cap fit. |
| Status | Rows show Available / Signed with you / Signed with TEAM as free agency runs. |
| Shown | FA page "Staff shortlist" panel (top), a "Shortlist" pill in the free agent table, one news line, a to-do item in re-signing. |

## 4. Rules
- No random numbers in either switch's picks or list, and nothing runs with the switch off, so leagues with both off play exactly as before (`f3-same`).
- The shortlist only reads; it never signs anyone. The draft autopilot never trades your pick.

## 5. Steps (TASK_STATE.md)
B.1 design (Opus) · B.2 engine: `autoDraftPick`, `autoDraftSettle`, `faShortlist`, `tools/a3-check.js` (Sonnet) · B.3 UI: Settings, draft controls, shortlist panel, pill, to-do, help (Sonnet, Haiku text) · B.4 checks: a3-check, f3-same, franchise sim on vs off for trades + payroll (Sonnet) · B.5 screenshots, cache, CHANGELOG, PR (Haiku)

## 6. Results (Dec 18, `tools/a3-balance.js`, PBL16 franchise, 5 seasons, your team idle and skipping draft night)
| Run | Trades / season | Avg payroll (league) | Your payroll by season | Your picks kept / draft | Shortlist size |
|---|---|---|---|---|---|
| off, seed 21 | 17.8 | 163.3 | 130-162 | 1.2 | 0 |
| on, seed 21 | 17.4 | 162.5 | same | 1.6 | 10 |
| off, seed 22 | 19.4 | 162.1 | 128-160 | 1.2 | 0 |
| on, seed 22 | 21.8 | 161.4 | same | 2.0 | 8.2 |

- Trades -2% / +12% by seed: noise (no trade code touched; seed-to-seed spread with it off is 17.8 vs 19.4). League payroll within 0.5%. Your payroll identical on vs off (the shortlist never signs anyone).
- On, more of your picks stay with you (second-rounders go to two-way slots instead of walking at free agency).
- Early in a new league the shortlist can be short (3-4): few free agents beat your rotation bar; by season 3+ it fills to 8-10.
- `tools/f3-same.js` = main (b5388519...): commissioner sims unchanged. a3-check 15/15, a-check 12/12, a1-check 9/9, browser-a3 ALL PASS (1280 + 390).
