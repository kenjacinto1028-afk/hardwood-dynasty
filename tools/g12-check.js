// G12 season-end front office report: checks. node tools/g12-check.js (~1 min). PBL16 save as a franchise (team 0), one season.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};L.user=0;L.mode='team';processPending(L);
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);startOffseason(L);
 const R=L.foRep&&L.foRep[L.season];o.has=!!R;o.rows=R?Object.keys(R.rows).length:0;o.mine=R&&R.mine?R.mine:null;
 o.rks=R?Object.values(R.rows).map(x=>x.rk).sort((a,b)=>a-b).join():'';o.grades=R?Object.values(R.rows).map(x=>x.g).join(''):'';
 o.allMoves=0;o.tradeMoves=0;o.withG=0;
 return JSON.stringify(o);})()`));
ok(r.has && r.rows === 16, 'a report row for every team', r.rows);
ok(r.rks === Array.from({ length: 16 }, (_, i) => i + 1).join(), 'teams ranked 1-16');
ok(/[AB]/.test(r.grades) && /[DF]/.test(r.grades) || /[C]/.test(r.grades), 'grades spread', r.grades);
const m = r.mine; ok(!!m, 'your team has full detail');
if (m) {
  ok(m.moves.length > 0, 'moves listed', m.moves.length);
  ok(m.moves.every(x => ['trade', 'sign', 'resign', 'rookie'].includes(x.k)), 'move kinds');
  ok(m.moves.filter(x => x.k !== 'trade').every(x => x.gp >= 0 && x.ws != null), 'stats with your team');
  ok(m.media.length >= 2 && m.media.every(x => !/undefined|NaN/.test(x)), 'media lines', m.media);
  ok(['A', 'B', 'C', 'D', 'F'].includes(m.g) && m.rk >= 1, 'overall grade + rank', [m.g, m.rk, m.score, m.parts]);
  console.log('  ' + m.w + '-' + m.l + ' ' + m.po + ' finish ' + m.finish + ' (picked ' + m.exp + ') profit ' + m.profit + ' payroll ' + m.payroll);
  m.moves.forEach(x => console.log('  ' + x.k + ' ' + (x.n || x.ins.map(i => i.n).join('+') + ' for ' + x.outs.map(i => i.n).join('+')) + ' g=' + x.g + ' g0=' + x.g0 + ' ws=' + (x.ws != null ? x.ws : x.net)));
}
console.log(pass + ' pass, ' + fail + ' fail');
