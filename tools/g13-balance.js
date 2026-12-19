// G13 league eras: N seasons in fast mode (autopilot fast mode), eras on vs off. ERA=0|1 SEED=21 NBA=0 SIZE=16 node tools/g13-balance.js [seasons]
// FORCE=three|grind|... starts that era in season 2 (era shifts are 10-18 seasons apart, so a short run would not see one).
// Prints per run: trades / season, avg payroll, 3PA and points per team game, HoF inductions, era path.
const N = +process.argv[2] || 10, ON = process.env.ERA !== '0', F = process.env.FORCE || '';
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: process.env.NBA === '1', size: +process.env.SIZE || 16, seasons: N,
  pre: `if(typeof ERA!=='undefined'){ERA.on=${ON};${F ? `if(ERA.on){eraOf(L);L.era.k='${F}';L.era.end=L.season+60;L.era.log.push({s:L.season+1,k:'${F}'});}` : ''}}`,
  row: `(()=>{const M=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;const tg=L.teams.reduce((a,t)=>a+t.w+t.l,0);const tpa=Object.values(L.players).reduce((a,p)=>a+(p.stats.rs?p.stats.rs.tpa||0:0),0);
   return {tr:(L.trades||[]).filter(x=>x.s===L.season).length,pay:Math.round(M(L.teams.map(t=>payroll(L,t)))*10)/10,tpa:Math.round(tpa/tg*10)/10,ppg:Math.round(L.teams.reduce((a,t)=>a+t.pf,0)/tg*10)/10,era:L.era?L.era.k+' '+L.era.tp+' '+L.era.pace:'-',hof:(L.hof||[]).length};})()` });
const R = r.rows, M = k => +(R.reduce((a, x) => a + x[k], 0) / R.length).toFixed(2);
console.log(JSON.stringify({ era: ON, force: F, seasons: R.length, trades: M('tr'), payAvg: M('pay'), tpa: M('tpa'), ppg: M('ppg'), hof: R.length ? R[R.length - 1].hof : 0, minPerSeason: +(R[R.length - 1].ms / R.length / 60000).toFixed(2) }));
console.log(R.map(x => `${x.s}: tpa ${x.tpa} ppg ${x.ppg} tr ${x.tr} pay ${x.pay} ${x.era}`).join('\n'));
