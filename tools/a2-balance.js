// A2: franchise PBL16 league, your team idle (staff fills, drafts), auto re-sign on vs off. SEED=21 A2=1 node tools/a2-balance.js [seasons]
// Prints trades / season, league avg payroll, your payroll, your re-signs by staff, your wins.
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 5, ON = process.env.A2 === '1';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:16,games:82,userTeam:0}),U=L.teams[0];L.autoFill=true;L.callFilter=1;L.autoDraft=true;L.autoRs=${ON};
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):0,S={tr:[],pay:[],upay:[],w:[],rs:0,left:0,nan:0};
for(let y=1;y<=N;y++){let g=0;
 while(L.phase==='regular'&&g++<400)simDay(L);
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);S.w.push(U.w);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200){const s=L.draftOrder[L.draftIdx];if(s.owner===0&&autoDraftPick(L))continue;aiDraftPick(L);}
 if(L.autoRsLog&&L.autoRsLog.s===L.season){S.rs+=L.autoRsLog.kept.length+L.autoRsLog.opts.length;S.left+=L.autoRsLog.left.length+L.autoRsLog.fail.length;}
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 startNewSeason(L);
 if(L.teams.some(t=>!isFinite(payroll(L,t))))S.nan++;
 S.pay.push(M(L.teams.map(t=>payroll(L,t))));S.upay.push(+payroll(L,U).toFixed(1));}
return {a2:${ON},trades:M(S.tr),payAvg:M(S.pay),pays:S.pay.join(','),userPay:S.upay.join(','),userW:S.w.join(','),staffRs:S.rs,leftForYou:S.left,nan:S.nan};})(${N})`);
console.log(JSON.stringify(out));
