// G11 unit checks: starter bonus, fit gap direction, summer league flag + boost, switch off. node tools/g11-check.js
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={},S=L.season;
 const p=active(L).find(p=>p.team!=null&&!p.prospect&&p.age<=23);
 p.hist=p.hist.filter(h=>h.s!==S);p.stats={rs:{gp:60,gs:50,min:60*30*60}};p.dl=null;delete p.slg;
 const a=growthRead(L,p);o.starter=a.starter;o.mpg=+a.mpg.toFixed(1);o.minK=a.minK;
 p.stats.rs.gs=5;o.bench=growthRead(L,p).starter;
 // fit: a pace & space coach rates a 3pt/speed player above his average; an inside coach rates him below
 const q=structuredClone(p);q.tp=q.spd=q.agi=85;q.pst=q.str=q.orb=35;
 o.fitPace=growFitGap(q,{off:'pace',def:'switch'});o.fitIn=growFitGap(q,{off:'inside',def:'rim'});
 // summer league flag next season
 p.slg=S-1;o.sl=growthRead(L,p).parts.some(x=>x.k==='sl');p.slg=S-2;o.slOld=growthRead(L,p).parts.some(x=>x.k==='sl');
 // range
 const ks=active(L).filter(x=>x.team!=null&&x.age<=23).map(x=>growthRead(L,x).k);o.kMin=Math.min(...ks);o.kMax=Math.max(...ks);
 // summerLeague marks top lines
 summerLeague(L);o.marked=active(L).filter(x=>x.slg===S).length;
 return JSON.stringify(o);})()`));
ok(r.starter && r.mpg === 30 && r.minK === 1.32, 'starter with 30 min a game', r);
ok(!r.bench, 'bench player is not a starter');
ok(r.fitPace > 3 && r.fitIn < -3, 'fit gap follows style (pace good, inside poor)', [r.fitPace, r.fitIn]);
ok(r.sl && !r.slOld, 'summer league boost only the next season');
ok(r.kMin >= 0.94 && r.kMax <= 1.17, 'k range', [r.kMin, r.kMax]);
ok(r.marked > 0 && r.marked <= 10, 'summer league marks up to 10', r.marked);
console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
