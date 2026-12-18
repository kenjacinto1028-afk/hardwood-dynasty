// A6 digest: franchise league, digest on vs off. SEED=21 DG=0|1 node tools/a6-balance.js [seasons]
// On: reads the digest every day and resets it weekly (as the game does), so any random-number side effect would change the league.
// Prints trades, avg payroll, your wins, and sim stops for offers / starter injuries (off: every new offer + injury alert; on: big offers only).
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 5, ON = process.env.DG !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:16,games:82,userTeam:0}),U=L.teams[0];L.autoFill=true;L.callFilter=1;if(${ON})L.digest=true;
const M=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),S={tr:[],pay:[],w:[],stop:[],dg:[]};const seen=new Set(),al=new Set();
for(let y=1;y<=N;y++){let stop=0,dg=0,g=0;
 while(L.phase==='regular'&&g++<400){simDay(L);
  for(const o of L.offers||[])if(!seen.has(o.id)){seen.add(o.id);if(o.a===0||o.b===0){if(!${ON}||bigOffer(L,o))stop++;}}
  for(const a of L.alerts||[])if(!al.has(a.id)){al.add(a.id);if(a.k!=='inj'||!${ON})stop++;}
  if(${ON}&&dgOn(L)){dgData(L);if(dgDue(L)){dg++;dgReset(L);}}}
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);S.w.push(U.w);S.stop.push(stop);S.dg.push(dg);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);
 S.pay.push(M(L.teams.map(t=>payroll(L,t))));}
return {digest:${ON},trades:M(S.tr),payAvg:M(S.pay),userWins:M(S.w),stopsPerSeason:M(S.stop),digestsPerSeason:M(S.dg),fp:S.tr.join(',')+'|'+S.pay.join(',')};})(${N})`);
console.log(JSON.stringify(out));
