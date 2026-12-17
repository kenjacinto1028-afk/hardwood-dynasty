// TE.3: PBL16 commissioner league, N seasons with TE.on. Prints per season: trades (regular / offseason / deadline last 14 days), routes, TE_CNT,
// teams with 0 trades, and sample reasons.  node tools/te-run.js   (SEED=n, SEASONS=3, SRC=dir, RATE=x to override TE.rate, SIZE=16)
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
const N = +process.env.SEASONS || 3, SIZE = +process.env.SIZE || 16, RATE = process.env.RATE ? +process.env.RATE : null;
const t0 = Date.now();
const out = run(`(()=>{
${RATE != null ? 'TE.rate=' + RATE + ';' : ''}
const L=newLeague({mode:'commish',size:${SIZE}});const rows=[];let g;
for(let s=0;s<${N};s++){
 teCntReset();const startS=L.season;
 g=0;while(L.phase==='regular'&&g++<600)simDay(L);processPending(L);
 const dl=deadlineDay(L);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 const tr=L.trades.filter(r=>r.s===startS);
 const reg=tr.filter(r=>r.ph==='regular'),off=tr.length-reg.length,late=reg.filter(r=>r.day!=null&&r.day>=dl-14).length;
 const zero=L.teams.filter(t=>!tr.some(r=>r.a===t.id||r.b===t.id)).length;
 const kinds={};for(const r of tr)kinds[r.kind||'?']=(kinds[r.kind||'?']||0)+1;
 const noRsn=tr.filter(r=>!r.rsn).length, stars=tr.filter(r=>Math.max(0,...Object.values(r.ov||{}))>=80).length;
 rows.push({season:startS,total:tr.length,regular:reg.length,offseason:off,deadline14:late,zeroTeams:zero,kinds,noRsn,stars80:stars,cnt:JSON.parse(JSON.stringify(TE_CNT)),
  sample:tr.filter(r=>r.rsn).sort(()=>Math.random()-0.5).slice(0,8).map(r=>r.when+' | '+L.teams[r.a].abbr+' gets '+r.aGets+' ; '+L.teams[r.b].abbr+' gets '+r.bGets+' || '+Object.keys(r.rsn).map(k=>L.teams[k].abbr+': '+r.rsn[k]).join(' / '))});
 startNewSeason(L);
}
return JSON.stringify(rows);})()`);
for (const r of JSON.parse(out)) {
  console.log(`\n== season ${r.season}: trades ${r.total} (regular ${r.regular}, offseason ${r.offseason}, deadline last 14d ${r.deadline14}) zero-trade teams ${r.zeroTeams}/${SIZE}, stars80 ${r.stars80}, missing rsn ${r.noRsn}`);
  console.log('kinds', JSON.stringify(r.kinds)); console.log('TE_CNT', JSON.stringify(r.cnt));
  r.sample.forEach(x => console.log('  - ' + x));
}
console.log(`\ntime ${((Date.now() - t0) / 1000).toFixed(1)} s`);
