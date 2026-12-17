// G8: cap path only (no games). node tools/g8-cap.js [seasons=20]   env SEEDS=21,22 MODE=real|slow|off SPREE=1 (force sprees)
const N = +process.argv[2] || 20, seeds = (process.env.SEEDS || '21,22').split(',').map(Number);
for (const nba of [0, 1]) for (const seed of seeds) {
  const { run } = require('./load.js')('src', seed);
  const o = JSON.parse(run(`(()=>{ECON.on=true;if(${!!process.env.SPREE})ECON.mode.real.spree=1;const L=newLeague({mode:'commish',nba:${!!nba},size:${nba ? 30 : 16},econ:'${process.env.MODE || 'real'}'});
    const out=[];for(let i=0;i<${N};i++){const s=L.season,h=L.econ.h[s];out.push([yr(s),h.cap,h.tax,h.apron,h.min,h.mle,h.capK,h.revK,h.medK,h.ev,L.econ.tv.s,L.econ.tv.ann]);L.season++;capRoll(L);}return JSON.stringify(out);})()`));
  console.log(`\n${nba ? 'NBA' : 'PBL'} seed ${seed}   year  cap    tax    apron  min  mle   capK   revK   medK   growth  event  nextTV(ann)`);
  let drops = 0, prev = null;
  for (const r of o) { const g = prev ? (r[1] / prev - 1) * 100 : 0; if (g < 0) drops++; console.log(`  ${r[0]}  ${r.slice(1, 9).map(x => String(x).padEnd(6)).join(' ')} ${(g >= 0 ? '+' : '') + g.toFixed(1)}%`.padEnd(88) + ` ${r[9].padEnd(6)} ${r[10]}(${r[11]})`); prev = r[1]; }
  const yrs = o.length - 1, mean = (Math.pow(o[yrs][1] / o[0][1], 1 / yrs) - 1) * 100;
  console.log(`  mean growth ${mean.toFixed(2)}%/yr, x${(o[yrs][1] / o[0][1]).toFixed(2)} over ${yrs} seasons, drops ${drops}`);
}
