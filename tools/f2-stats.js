// F2.7: one regular season from a saved league; league shooting, scoring, minutes, usage (+ hot hand / energy tallies when the engine has them).
// SRC=src SEED=21 SNAP=tools/snap/pbl16-commish-s10.json.gz node tools/f2-stats.js
const SNAP = process.env.SNAP || 'tools/snap/pbl16-commish-s10.json.gz';
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, SNAP);
const t0 = Date.now();
const o = JSON.parse(run(`(()=>{ const L = SL; L.noLog = true; this.F2_TALLY = {}; let d = 0; while (L.phase === 'regular' && d++ < 400) simDay(L);
  const T = { g: 0 }; for (const t of L.teams) { const x = t.trs || {}; for (const k in x) T[k] = (T[k] || 0) + x[k]; }
  const ps = Object.values(L.players).filter(p => p.stats && p.stats.rs && p.stats.rs.gp >= 40);
  const mpg = p => p.stats.rs.min / p.stats.rs.gp / 60, usg = p => (p.stats.rs.fga + 0.44 * p.stats.rs.fta + p.stats.rs.tov) / p.stats.rs.gp;
  const top = ps.slice().sort((a, b) => mpg(b) - mpg(a)), st5 = []; for (const t of L.teams) { const r = ps.filter(p => p.team === t.id).sort((a, b) => mpg(b) - mpg(a)).slice(0, 5); st5.push(...r.map(mpg)); }
  return JSON.stringify({ g: T.g / 2, fg: T.fgm / T.fga, tp: T.tpm / T.tpa, tpr: T.tpa / T.fga, ftr: T.fta / T.fga, ppg: T.pts / T.g, fga: T.fga / T.g, tov: T.tov / T.g,
    st5: st5.reduce((a, b) => a + b, 0) / st5.length, mpgTop: mpg(top[0]), ppgTop: Math.max(...ps.map(p => p.stats.rs.pts / p.stats.rs.gp)), usgTop10: ps.map(usg).sort((a, b) => b - a).slice(0, 10).reduce((a, b) => a + b, 0) / 10, tally: this.F2_TALLY }); })()`));
const f = (x, n = 3) => typeof x === 'number' ? x.toFixed(n) : x;
console.log(`games ${o.g}  FG ${f(o.fg)}  3P ${f(o.tp)}  3PA/FGA ${f(o.tpr)}  FTA/FGA ${f(o.ftr)}  ppg ${f(o.ppg, 1)}  FGA/g ${f(o.fga, 1)}  TOV/g ${f(o.tov, 1)}`);
console.log(`starter mpg ${f(o.st5, 1)}  top mpg ${f(o.mpgTop, 1)}  top ppg ${f(o.ppgTop, 1)}  top-10 usage/g ${f(o.usgTop10, 1)}`);
if (o.tally && Object.keys(o.tally).length) console.log('tally', JSON.stringify(o.tally));
console.log(`time ${((Date.now() - t0) / 1000).toFixed(1)} s`);
