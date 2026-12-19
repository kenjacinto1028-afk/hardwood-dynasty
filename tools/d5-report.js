// D5 drought check (Dec 19 2026): before / after table from tools/t2-parity.js runs.
// node tools/d5-report.js dir   (files named base-<size>-<seed>.json and new-<size>-<seed>.json)
const fs = require('fs'), dir = process.argv[2] || '.';
function stats(R) {
  const N = R.length, T = R[0].w.length, champs = R.map(s => s.champ);
  let streak = 0, cur = 0; for (let i = 0; i < N; i++) { cur = i && champs[i] === champs[i - 1] ? cur + 1 : 1; streak = Math.max(streak, cur); }
  let rep = 0, nx = 0; for (let i = 0; i + 1 < N; i++) if (champs[i] != null) { nx++; if (champs[i + 1] === champs[i]) rep++; }
  const runs = []; for (let t = 1; t < T; t++) { let b = 0; for (const s of R) { if (s.po.includes(t)) { if (b) runs.push(b); b = 0; } else b++; } if (b) runs.push(b); }   // team 0 = the autopilot (user) team, left out
  return { champs: new Set(champs.filter(c => c != null)).size, streak, rep: nx ? rep / nx : 0, long: Math.max(0, ...runs), d10: runs.filter(x => x >= 10).length, n: N, T };
}
const files = fs.readdirSync(dir).filter(f => /^(base|new)-\d+-\d+\.json$/.test(f));
const by = {}; for (const f of files) { const [, tag, size, seed] = f.match(/^(\w+)-(\d+)-(\d+)\.json$/); const k = size + '|' + seed; (by[k] = by[k] || {})[tag] = stats(JSON.parse(fs.readFileSync(dir + '/' + f))); }
const keys = Object.keys(by).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const cell = (o, k, f) => o ? (f ? f(o[k]) : o[k]) : '-';
const P = v => Math.round(v * 100) + '%';
console.log('| League | Seed | Seasons | Champions (old / new) | Longest title streak | Champion repeats | Longest drought | Droughts of 10+ |\n|---|---|---|---|---|---|---|---|');
for (const k of keys) { const [size, seed] = k.split('|'), a = by[k].base, b = by[k].new;
  console.log(`| ${size} teams | ${seed} | ${(a || b).n} | ${cell(a, 'champs')} / ${cell(b, 'champs')} | ${cell(a, 'streak')} / ${cell(b, 'streak')} | ${cell(a, 'rep', P)} / ${cell(b, 'rep', P)} | ${cell(a, 'long')} / ${cell(b, 'long')} | ${cell(a, 'd10')} / ${cell(b, 'd10')} |`); }
for (const size of [...new Set(keys.map(k => k.split('|')[0]))]) for (const tag of ['base', 'new']) {
  const xs = keys.filter(k => k.startsWith(size + '|')).map(k => by[k][tag]).filter(Boolean); if (!xs.length) continue;
  const avg = k => xs.reduce((a, x) => a + x[k], 0) / xs.length;
  console.log(`${size} teams ${tag === 'base' ? 'old' : 'new'} (${xs.length} runs): champions ${avg('champs').toFixed(1)}, streak ${avg('streak').toFixed(1)}, repeats ${P(avg('rep'))}, longest drought avg ${avg('long').toFixed(1)} (max ${Math.max(...xs.map(x => x.long))}), 10+ droughts ${avg('d10').toFixed(1)} a run`);
}
