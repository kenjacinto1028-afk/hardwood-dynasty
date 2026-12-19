// T2 report: node tools/t2-report.js run.json [label] -> markdown: title spread, longest runs, recovery of bad teams, parity by decade.
// Payroll columns: contracts already signed for next season, read at season end (before re-signings and free agency), so they run below the cap; tools/t2-parity.js also stores pay0 (this season) from Dec 18 2026.
const fs = require('fs');
const R = JSON.parse(fs.readFileSync(process.argv[2])), label = process.argv[3] || process.argv[2], N = R.length, T = R[0].w.length;
const wp = (s, t) => s.w[t] / Math.max(1, s.w[t] + s.l[t]), sd = a => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length); };
const champs = R.map(s => s.champ), cnt = {}; champs.forEach(c => { if (c != null) cnt[c] = (cnt[c] || 0) + 1; });
const sorted = Object.entries(cnt).sort((a, b) => b[1] - a[1]), hhi = sorted.reduce((a, [, n]) => a + (n / N) ** 2, 0);
let streak = { n: 0 }, cur = 0; for (let i = 0; i < N; i++) { cur = i && champs[i] === champs[i - 1] ? cur + 1 : 1; if (cur > streak.n) streak = { n: cur, t: champs[i], s: R[i].s }; }
const dyn = []; for (let i = 0; i < N; i++) { const w = champs.slice(i, i + 5); for (const t of new Set(w)) if (t != null && w.filter(x => x === t).length >= 3 && !dyn.some(d => d.t === t && d.s + 5 > R[i].s)) dyn.push({ t, s: R[i].s }); }
const poStreak = { n: 0 }, poDrought = { n: 0 };
for (let t = 0; t < T; t++) { let a = 0, b = 0; for (const s of R) { if (s.po.includes(t)) { a++; b = 0; } else { b++; a = 0; } if (a > poStreak.n) Object.assign(poStreak, { n: a, t, s: s.s }); if (b > poDrought.n) Object.assign(poDrought, { n: b, t, s: s.s }); } }
// recovery: team-seasons in the bottom 3 by win%; seasons until the next playoff trip
const rec = [];
for (let i = 0; i < N; i++) { const ord = [...Array(T).keys()].sort((a, b) => wp(R[i], a) - wp(R[i], b)).slice(0, 3); for (const t of ord) { let k = null; for (let j = i + 1; j < N; j++) if (R[j].po.includes(t)) { k = j - i; break; } rec.push({ k, left: N - 1 - i }); } }
const done = rec.filter(r => r.k != null), cens = rec.filter(r => r.k == null), within = n => rec.filter(r => r.left >= n).length ? (rec.filter(r => r.left >= n && r.k != null && r.k <= n).length / rec.filter(r => r.left >= n).length) : 0;
const med = a => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };
// champion next season
const nx = []; for (let i = 0; i + 1 < N; i++) if (champs[i] != null) nx.push({ po: R[i + 1].po.includes(champs[i]), wp: wp(R[i + 1], champs[i]), rep: champs[i + 1] === champs[i] });
const dec = []; for (let i = 0; i < N; i += 10) { const sl = R.slice(i, i + 10); dec.push({ from: sl[0].s, to: sl[sl.length - 1].s, champs: new Set(sl.map(s => s.champ)).size, sd: sl.reduce((a, s) => a + sd([...Array(T).keys()].map(t => wp(s, t))), 0) / sl.length, top: sl.reduce((a, s) => a + s.top, 0) / sl.length, era: [...new Set(sl.map(s => s.era).filter(Boolean))].join(', ') || 'modern', payR: med(sl.map(s => Math.max(...s.pay) / Math.max(1, Math.min(...s.pay)))), payC: sl[0].cap ? sl.reduce((a, s) => a + s.pay.reduce((x, y) => x + y, 0) / T / s.cap, 0) / sl.length : null, low: sl.reduce((a, s) => a + s.pay.filter(x => x < 0.25 * s.pay.reduce((q, y) => q + y, 0) / T).length, 0) }); }
const P = v => (v * 100).toFixed(0) + '%';
console.log(`## ${label}: ${N} seasons, ${T} teams
- Champions: ${Object.keys(cnt).length} different teams. Most titles: ${sorted.slice(0, 3).map(([t, n]) => `team ${t} ${n}`).join(', ')}. Top 3 teams won ${P(sorted.slice(0, 3).reduce((a, [, n]) => a + n, 0) / N)} of titles. Concentration (HHI) ${hhi.toFixed(3)} (all equal = ${(1 / T).toFixed(3)}).
- Longest title streak: ${streak.n} (team ${streak.t}, ending season ${streak.s}). Dynasties (3+ titles in 5 seasons): ${dyn.length}${dyn.length ? ' (' + dyn.map(d => `team ${d.t} from season ${d.s}`).join('; ') + ')' : ''}.
- Champion next season: made the playoffs ${P(nx.filter(x => x.po).length / Math.max(1, nx.length))}, repeated ${P(nx.filter(x => x.rep).length / Math.max(1, nx.length))}, average win ${P(nx.reduce((a, x) => a + x.wp, 0) / Math.max(1, nx.length))}.
- Longest playoff streak ${poStreak.n} seasons (team ${poStreak.t}); longest playoff drought ${poDrought.n} (team ${poDrought.t}).
- Bottom-3 teams: back in the playoffs within 3 seasons ${P(within(3))}, within 5 ${P(within(5))}; median wait ${med(done.map(r => r.k))} seasons; ${cens.length} of ${rec.length} still waiting at the end.

| Seasons | Different champions | Win % spread (SD) | Best player OVR | Next-season payroll high / low (median) | Next-season payroll / cap | Teams under 25% of average | Era |
|---|---|---|---|---|---|---|---|
${dec.map(d => `| ${d.from}-${d.to} | ${d.champs} | ${d.sd.toFixed(3)} | ${d.top.toFixed(1)} | ${d.payR.toFixed(1)}x | ${d.payC == null ? 'n/a' : (d.payC * 100).toFixed(0) + '%'} | ${d.low} | ${d.era} |`).join('\n')}

Champions by season: ${champs.join(' ')}`);
