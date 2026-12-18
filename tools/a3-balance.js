// A3 + A9: franchise league, switches on vs off. SEED=21 AD=0|1 node tools/a3-balance.js [seasons]
// Your team idles like a player who skips draft night. Off: picks = Auto-pick, unsigned picks decided at FA start (1st signed, 2nd let go).
// On: staff picks + settles after the draft; the shortlist is built each summer. Prints trades, avg payroll, your payroll / roster / two-way, shortlist size.
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 5, ON = process.env.AD !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:16,games:82,userTeam:0}),U=L.teams[0];L.autoFill=true;L.callFilter=1;if(${ON}){L.autoDraft=true;L.faList=true;}
const M=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),S={tr:[],pay:[],upay:[],ros:[],tw:[],sl:[],kept:[]};
for(let y=1;y<=N;y++){let g=0;
 while(L.phase==='regular'&&g++<400)simDay(L);
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200){const s=L.draftOrder[L.draftIdx];if(s.owner===0&&autoDraftPick(L))continue;aiDraftPick(L);}
 S.sl.push(L.faShort&&L.faShort.s===L.season?L.faShort.list.length:0);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 S.kept.push(L.draftOrder.filter(s=>s.owner===0&&s.pid!=null&&(L.players[s.pid].team===0||(U.twoWay||[]).includes(s.pid))).length);
 startNewSeason(L);
 S.pay.push(M(L.teams.map(t=>payroll(L,t))));S.upay.push(+payroll(L,U).toFixed(1));S.ros.push(U.roster.length);S.tw.push((U.twoWay||[]).length);}
return {on:${ON},trades:M(S.tr),payAvg:M(S.pay),userPay:S.upay.join(','),roster:M(S.ros),twoWay:M(S.tw),picksKept:M(S.kept),shortlist:M(S.sl)};})(${N})`);
console.log(JSON.stringify(out));
