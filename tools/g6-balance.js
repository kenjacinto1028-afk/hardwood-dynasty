// G6.4: new-player gel balance. N seasons from a saved PBL16 commish league, GEL on vs off.
// env: GEL=0 (GEL.on=false), SEASONS=10, SEED=21, SNAP=tools/snap/pbl16-commish-s10.json.gz, SRC=src
// node tools/g6-balance.js -> per season + average: AI trades, PPG, FG%, 3P%, win% spread, arrivals, settled
const SEED = +process.env.SEED || 21, N = +process.env.SEASONS || 10, ON = process.env.GEL !== '0';
const { run } = require('./snap.js')(process.env.SRC || 'src', SEED, process.env.SNAP || 'tools/snap/pbl16-commish-s10.json.gz');
run(`GEL.on=${ON};var LL=SL;`);
const rows = [];
for (let s = 0; s < N; s++) {
  const r = run(`(()=>{const L=LL,S=L.season;let g=0;const c0=GEL_CNT.start,d0=GEL_CNT.done;
  try{while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);
  const wp=L.teams.map(t=>t.w/Math.max(1,t.w+t.l)),m=wp.reduce((a,b)=>a+b,0)/wp.length,sd=Math.sqrt(wp.reduce((a,b)=>a+(b-m)**2,0)/wp.length);
  const T=k=>L.teams.reduce((a,t)=>a+((t.trs||{})[k]||0),0),G=T('g');
  const ppg=T('pts')/G,fg=T('fgm')/T('fga'),tp=T('tpm')/T('tpa');
  const gel=Object.values(L.players).filter(p=>p.gel&&p.team===p.gel.t).length;
  startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
  startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
  const tr=L.trades.filter(x=>x.s===S).length;
  startNewSeason(L);
  return {S,tr,ppg:+ppg.toFixed(2),fg:+(fg*100).toFixed(2),tp:+(tp*100).toFixed(2),sd:+sd.toFixed(3),arr:GEL_CNT.start-c0,settled:GEL_CNT.done-d0,gelEnd:gel};
  }catch(e){return {S,err:String(e&&e.stack||e).slice(0,300)};}})()`);
  rows.push(r); console.log(JSON.stringify(r));
  if (r.err) break;
}
const ok = rows.filter(r => !r.err), avg = k => (ok.reduce((a, r) => a + r[k], 0) / Math.max(1, ok.length)).toFixed(2);
console.log(`GEL.on=${ON} seed=${SEED} seasons=${ok.length} trades=${avg('tr')} ppg=${avg('ppg')} fg=${avg('fg')} tp=${avg('tp')} winSD=${avg('sd')} arrivals=${avg('arr')} settled=${avg('settled')} stillGellingAtSeasonEnd=${avg('gelEnd')}`);
