// W1 report from tools/w1-run.js output: node tools/w1-report.js on.json [off.json]
const on = require(require('path').resolve(process.argv[2])), off = process.argv[3] ? require(require('path').resolve(process.argv[3])) : null;
const R = on.rows, last = R.at(-1).cnt, S = on.post || [];
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, f1 = x => Math.round(x * 10) / 10;
console.log('## League');
const ws = S.filter((x, i) => i > 0);   // skip the pre-season build
console.log('builds (FA + mid-season):', ws.length, '| stars 80+ per summer', f1(avg(ws.map(x => x.stars))), '| with a list', f1(avg(ws.map(x => x.wished))), '(' + Math.round(100 * avg(ws.map(x => x.wished / Math.max(1, x.stars)))) + '%)',
  '| names per list', f1(avg(ws.map(x => x.names / Math.max(1, x.wished)))), '| names teams chase (go)', Math.round(100 * avg(ws.map(x => x.go / Math.max(1, x.names)))) + '%', '| keep', ws.reduce((a, x) => a + x.keep, 0), '| friend', ws.reduce((a, x) => a + x.friend, 0));
if (ws[0] && ws[0].uniq != null) console.log('named role players per build', f1(avg(ws.map(x => x.uniq))), '| wanted by 2+ stars', f1(avg(ws.map(x => x.shared))), '| by 3+', f1(avg(ws.map(x => x.shared3))));
console.log('lists made', last.wished, '| granted', last.granted, '| missed', last.missed);
if (last.gFA != null) console.log('granted: free agency', last.gFA, '| trade', last.gTr, '|| missed: free agency', last.mFA, '| trade', last.mTr, '| let go', last.mLet, '| lost race to another wishing team', last.mRace);
let pc = { granted: 0, missed: 0 };
for (const r of R) { const g = r.cnt.granted - pc.granted, m = r.cnt.missed - pc.missed; pc = r.cnt; console.log(`S${r.s}: trades ${r.nTrades}, granted ${g}, missed ${m}, avg payroll ${r.payAvg}, teams over tax ${r.overTax}`); }
if (off) { const a = x => f1(avg(x.rows.map(r => r[k]))); let k;
  for (k of ['nTrades', 'payAvg', 'overTax']) console.log(`${k}: on ${a(on)} vs off ${a(off)}`); }
console.log('\n## Stars');
for (const id of R[0].stars.map(s => s.id)) {
  const name = R[0].stars.find(s => s.id === id).name; console.log('\n### ' + name);
  for (const r of R) { const s = r.stars.find(x => x.id === id); const w = s.wish;
    console.log(`S${r.s} ${s.team} ${s.ovr} age ${s.age} ${s.rec} ${s.mode}/${s.gm} mood ${s.mood}${s.ask ? ' ASKED OUT' : ''} pay ${s.pay}` +
      (w ? ` | list S${w.s} str ${w.str} [${w.arch.join(', ')}] ${w.names.map(n => n.n + (n.k !== 'arch' ? '(' + n.k + ')' : '') + (n.go ? '*' : '') + ' ' + n.ovr + ' ' + n.now).join('; ') || 'no names'}${w.granted ? ' GRANTED S' + w.granted : ''}${w.miss ? ' MISSED S' + w.miss : ''}` : ' | no list'));
    for (const t of s.trades) console.log(`     trade ${t.when}: ${t.a} get ${t.aGets} | ${t.b} get ${t.bGets}`);
  }
  const ev = R.flatMap(r => r.ev).filter(e => e.t.includes(name) && !/wants help/.test(e.t)); for (const e of ev) console.log('   news S' + e.s + ' ' + e.ph + ': ' + e.t);
}
