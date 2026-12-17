# F3 Speed: measurements

Tool: `node tools/f3-measure.js [sizes|open|sim]`. Machine: 4-core cloud box, headless Chromium. Phone = 390 px, 4x slower CPU, first visit (nothing cached). Sim = one full season, commissioner, SEED=21.

## Before (Dec 17, v29)
| What | Result |
|---|---|
| Scripts loaded at start | 20 files, 4608 KB (1376 KB gzipped) |
| Biggest | nba-history 1056 KB, app 967 KB, league 933 KB, nba-2026 547 KB, vendor-faces 333 KB, engine 276 KB |
| Open, desktop | 0.23 s |
| Open, phone fast-4G (9 Mbps) | 1.72 s |
| Open, phone slow-4G (1.6 Mbps) | **7.43 s** (download bound) |
| NBA season sim | **122 s** = regular 65 s + playoffs 2 s + offseason **55 s** |
| PBL 16 season sim | 25 s = regular 20 s + offseason 5 s |

Notes: opening is mostly download time; on a repeat visit the offline cache (sw.js) serves files, so only the slow first visit misses 3 s. The NBA offseason (55 s) is the biggest surprise: PBL takes 5 s.
