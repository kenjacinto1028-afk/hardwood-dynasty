// T1 report: node tools/t1-report.js a.json [b.json ...] -> markdown tables by GM type, team status and coach offense; flags.
const fs = require('fs');
const files = process.argv.slice(2), rows = [];
for (const f of files) for (const s of JSON.parse(fs.readFileSync(f))) for (const t of s.teams) rows.push(Object.assign({ s: s.s, champ: s.champ === t.id ? 1 : 0, run: f }, t));
const M = (a, f) => a.length ? a.reduce((x, y) => x + f(y), 0) / a.length : 0, f1 = v => (Math.round(v * 10) / 10).toFixed(1), f2 = v => v.toFixed(2), pct = v => (v * 100).toFixed(0) + '%';
const seasons = new Set(rows.map(r => r.run + ':' + r.s)).size, teamsPer = rows.length / seasons;
const COLS = [['n', 'Team-seasons', g => g.length, v => v], ['win', 'Win %', g => M(g, r => r.w / Math.max(1, r.w + r.l)), pct], ['titles', 'Titles (share vs fair)', g => g.reduce((a, r) => a + r.champ, 0) / Math.max(1e-9, g.length / teamsPer), f2],
  ['age', 'Rotation age', g => M(g, r => r.age), f1], ['stars', 'Stars 75+', g => M(g, r => r.stars), f2], ['top', 'Best OVR', g => M(g, r => r.top), f1], ['d8', '8th man OVR', g => M(g, r => r.d8), f1], ['pay', 'Payroll', g => M(g, r => r.pay), f1],
  ['tr', 'Trades', g => M(g, r => r.tr.n), f2], ['net', 'Top OVR in - out per trade', g => { const t = g.filter(r => r.tr.n); return t.length ? M(t, r => r.tr.net / r.tr.n) : 0; }, f1], ['picks', 'Picks in - out', g => M(g, r => r.tr.pin - r.tr.pout), f2],
  ['sg', 'Summer signings', g => M(g, r => r.sg.n), f2], ['sga', 'Summer $', g => M(g, r => r.sg.amt), f1], ['grudge', 'Grudges', g => M(g, r => r.grudge), f2]];
function table(key, label) {
  const by = {}; for (const r of rows) (by[r[key]] = by[r[key]] || []).push(r);
  const ks = Object.keys(by).filter(k => by[k].length >= 10).sort((a, b) => by[b].length - by[a].length), stats = {};
  for (const k of ks) { stats[k] = {}; for (const [c, , fn] of COLS) stats[k][c] = fn(by[k]); }
  const out = [`| ${label} | ${COLS.map(c => c[1]).join(' | ')} |`, `|${'---|'.repeat(COLS.length + 1)}`];
  for (const k of ks) out.push(`| ${k} | ${COLS.map(([c, , , fmt]) => fmt(stats[k][c])).join(' | ')} |`);
  return { md: out.join('\n'), stats, ks };
}
const all = {}; for (const [c, , fn] of COLS) all[c] = fn(rows);
const gm = table('gm', 'GM type'), st = table('st', 'Team status'), co = table('off', 'Coach offense');
// flags: GM types that build the same way (every building metric within 8% of each other), and any group outside balance limits
const BUILD = ['age', 'stars', 'd8', 'tr', 'net', 'picks', 'sg', 'sga'];
const same = []; for (let i = 0; i < gm.ks.length; i++) for (let j = i + 1; j < gm.ks.length; j++) { const a = gm.stats[gm.ks[i]], b = gm.stats[gm.ks[j]]; const close = BUILD.filter(c => { const d = Math.abs(a[c] - b[c]), sc = Math.max(Math.abs(all[c]), 0.5); return d / sc < 0.08; }); if (close.length >= BUILD.length - 1) same.push(`${gm.ks[i]} and ${gm.ks[j]} (${close.length}/${BUILD.length} building numbers within 8%)`); }
const bal = []; for (const [t, k] of [[gm, 'GM type'], [co, 'Coach offense']]) for (const x of t.ks) { const s = t.stats[x]; if (s.win > 0.58 || s.win < 0.42) bal.push(`${k} ${x}: win ${pct(s.win)}`); if (s.titles > 2.2 && s.n >= 40) bal.push(`${k} ${x}: ${f2(s.titles)}x its fair share of titles`); }
console.log(`Runs: ${files.length}, ${seasons} seasons, ${rows.length} team-seasons.\n\n### By GM type\n${gm.md}\n\n### By team status (end of season)\n${st.md}\n\n### By coach offense\n${co.md}\n\n### All teams\n${COLS.slice(1).map(([c, n, , fmt]) => `${n} ${fmt(all[c])}`).join(' · ')}\n\n### Flags\n- Act the same: ${same.length ? same.join('; ') : 'none'}\n- Outside balance limits (win 42-58%, titles under 2.2x fair share): ${bal.length ? bal.join('; ') : 'none'}`);
