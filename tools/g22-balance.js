// G22: PBL16 commissioner league, N seasons, owner reactions on vs off. OWN=0|1 SEED=21 node tools/g22-balance.js [seasons]
// Prints trades / season, avg payroll, GMs fired per season, avg owner trust at season end, reactions by kind.
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 10, ON = process.env.OWN !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){if(typeof OWNX!=='undefined')OWNX.on=${ON};const L=newLeague({mode:'commish',size:16,games:82});
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):0,S={tr:[],pay:[],fired:[],trust:[]};
for(let y=1;y<=N;y++){let g=0;
 while(L.phase==='regular'&&g++<400)simDay(L);
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);S.fired.push((L.openings||[]).length);S.trust.push(M(L.teams.map(t=>t.owner.trust)));
 runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 startNewSeason(L);S.pay.push(M(L.teams.map(t=>payroll(L,t))));}
return {own:${ON},trades:M(S.tr),payAvg:M(S.pay),firedPerSeason:M(S.fired),fired:S.fired.join(','),trustAvg:M(S.trust),kinds:typeof OWNX_CNT!=='undefined'?OWNX_CNT:null};})(${N})`);
console.log(JSON.stringify(out));
