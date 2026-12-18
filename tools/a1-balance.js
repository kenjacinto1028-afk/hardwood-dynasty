// A1 coach runs lineup and minutes: franchise league, switch on vs off. SEED=21 AL=0|1 node tools/a1-balance.js [seasons]
// Your team keeps a picked lineup (starters + a saved chart) like a player who set it once and walked away. Off: stale picks stay; on: coach clears them and rests on back-to-backs.
// Prints trades, avg payroll, your wins, rests a season, coach clean-ups a season, games your chart used a stand-in.
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 5, ON = process.env.AL !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:16,games:82,userTeam:0}),U=L.teams[0];L.autoFill=true;L.callFilter=1;if(${ON})L.autoLineup=true;
const M=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),S={tr:[],pay:[],w:[],rest:[],fix:[],sub:[],lw:[]};
const pick=()=>{const top=rosterOf(L,U).slice().sort((a,b)=>b.ovr-a.ovr),f=top.slice(0,5).map(p=>p.id),b=top.slice(5,10).map(p=>p.id);U.manual={starters:f.slice(),order:[],depth:9};U.rotChart={q:[0,1,2,3].map(q=>[0,1,2,3].map(k=>(k===1?b:f).slice()))};};
for(let y=1;y<=N;y++){let g=0;pick();const r0=rosterOf(L,U).reduce((a,p)=>a+(p.rested||0),0);
 while(L.phase==='regular'&&g++<400)simDay(L);
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);S.w.push(U.w);
 S.rest.push(rosterOf(L,U).reduce((a,p)=>a+(p.rested||0),0)-r0);S.fix.push((L.autoLog||[]).filter(x=>x.k==='lineup'&&x.s===L.season).length);
 S.sub.push(L.games.filter(x=>(x.home===0||x.away===0)&&x.tl&&x.tl[x.home===0?0:1].subs).length);
 S.lw.push(M(L.teams.filter(t=>t.id).map(t=>t.w)));
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);
 S.pay.push(M(L.teams.map(t=>payroll(L,t))));}
return {autoLineup:${ON},trades:M(S.tr),payAvg:M(S.pay),userWins:S.w.join(','),restsPerSeason:M(S.rest),cleanupsPerSeason:M(S.fix),standInGames:M(S.sub)};})(${N})`);
console.log(JSON.stringify(out));
