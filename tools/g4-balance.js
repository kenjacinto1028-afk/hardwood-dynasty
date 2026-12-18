// G4.5: coach-has-a-say balance. N seasons from a saved PBL16 commish league, CSAY on vs off.
// env: CS=0 (CSAY.on=false), SEASONS=10, SEED=21, SNAP=tools/snap/pbl16-commish-s10.json.gz, SRC=src
// node tools/g4-balance.js -> per season + average: trades, coach changes, win% spread, coach tenure, GM-coach rifts
const SEED = +process.env.SEED || 21, N = +process.env.SEASONS || 10, ON = process.env.CS !== '0';
const { run } = require('./snap.js')(process.env.SRC || 'src', SEED, process.env.SNAP || 'tools/snap/pbl16-commish-s10.json.gz');
run(`CSAY.on=${ON};var LL=SL;`);
const rows = [];
for (let s = 0; s < N; s++) {
  const r = run(`(()=>{const L=LL,S=L.season,c0=L.teams.map(t=>t.coach.id);let g=0,err='';
  try{while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);
  const wp=L.teams.map(t=>t.w/Math.max(1,t.w+t.l)),m=wp.reduce((a,b)=>a+b,0)/wp.length,sd=Math.sqrt(wp.reduce((a,b)=>a+(b-m)**2,0)/wp.length);
  const mid=L.teams.filter((t,i)=>t.coach.id!==c0[i]).length;
  startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
  startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
  const ch=L.teams.filter((t,i)=>t.coach.id!==c0[i]).length;
  const ten=L.teams.map(t=>L.season-(t.coach.stints[t.coach.stints.length-1].from||L.season)+1),tn=ten.reduce((a,b)=>a+b,0)/ten.length;
  const tr=L.trades.filter(x=>x.s===S).length,rift=L.log.filter(x=>x.season===S&&/rift|wants to keep/i.test(x.text||'')).length;
  const cg=L.teams.map(t=>t.cgt==null?60:t.cgt),cgt=cg.reduce((a,b)=>a+b,0)/cg.length,low=cg.filter(x=>x<35).length;
  const ck=L.teams.filter(t=>t.te&&t.te.ck&&t.te.ck.length).length;
  startNewSeason(L);
  return {S,tr,mid,ch,sd:+sd.toFixed(3),tn:+tn.toFixed(2),cgt:+cgt.toFixed(1),low,ck,rift};
  }catch(e){return {S,err:String(e&&e.stack||e).slice(0,300)};}})()`);
  rows.push(r); console.log(JSON.stringify(r));
  if (r.err) break;
}
const ok = rows.filter(r => !r.err), avg = k => (ok.reduce((a, r) => a + r[k], 0) / Math.max(1, ok.length)).toFixed(2);
console.log(`CSAY.on=${ON} seasons=${ok.length} trades=${avg('tr')} midFires=${avg('mid')} coachChanges=${avg('ch')} winSD=${avg('sd')} tenure=${avg('tn')} cgt=${avg('cgt')} cgtLow=${avg('low')} keepLists=${avg('ck')}`);
