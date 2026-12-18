// G18: PBL16 commissioner league from a new league, N seasons, staff on vs off. STAFF=0|1 SEED=21 node tools/g18-balance.js [seasons]
// Prints trades / season, league avg payroll, avg rating of top-8 per team, injury games per team, avg rating of 22-and-under starters.
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 10, ON = process.env.STAFF !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){if(typeof STAFF!=='undefined')STAFF.on=${ON};${process.env.NOPAY ? 'staffPay=function(){return 0};' : ''}const L=newLeague({mode:'commish',size:16,games:82});
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):0,S={tr:[],pay:[],top8:[],inj:[],cash:[]};
for(let y=1;y<=N;y++){let g=0,inj=0;
 while(L.phase==='regular'&&g++<400){simDay(L);for(const t of L.teams)for(const id of t.roster)if(L.players[id].injury>0)inj++;}
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);S.inj.push(+(inj/L.teams.length).toFixed(0));
 S.top8.push(M(L.teams.map(t=>M(t.roster.map(id=>L.players[id].ovr).sort((a,b)=>b-a).slice(0,8)))));
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 startNewSeason(L);S.pay.push(M(L.teams.map(t=>payroll(L,t))));S.cash.push(M(L.teams.map(t=>t.cash||0)));}
return {staff:${ON},trades:M(S.tr),payAvg:M(S.pay),top8:S.top8.join(','),top8Avg:M(S.top8),injDaysPerTeam:M(S.inj),cashAvgEnd:S.cash[S.cash.length-1],staffAvg:L.teams[0].trn?[M(L.teams.map(t=>t.trn.rating)),M(L.teams.map(t=>t.med.rating)),M(L.teams.map(t=>M(t.ascouts.map(s=>s.rating))))]:null};})(${N})`);
console.log(JSON.stringify(out));
