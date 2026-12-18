// G11 balance: minutes shape growth on vs off. SRC=src SEED=21 G11=0|1 NBA=0 SIZE=16 node tools/g14-balance.js [seasons]
// Commissioner league. Prints "S {json}" per season and "SUM {json}": trades, avg payroll, avg overall of 60+ players,
// count of 80+ players, avg overall of 31+ players, and how players 23 and under changed (by system fit, starter / bench).
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, N = +process.argv[2] || 10, NBA = (process.env.NBA || '0') === '1', SIZE = +process.env.SIZE || 16, ON = process.env.G11 !== '0';
const { run } = require('./load.js')(SRC, SEED);
const out = run(`(function(N){if(typeof GROW!=='undefined')GROW.on=${ON};
const L=newLeague({mode:'commish',size:${SIZE},games:82${NBA ? ',nba:true' : ''}}),t00=Date.now();
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):null,S={tr:[],pay:[],o60:[],n80:[],old:[]},D={};
for(let y=1;y<=N;y++){const row={s:L.season};
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);
 row.trades=(L.trades||[]).filter(r=>r.s===L.season).length;
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 const pre={};for(const p of active(L))if(p.age<=23&&p.team!=null&&!p.prospect){const g=typeof growthRead==='function'?growthRead(L,p):{gap:0,starter:false};pre[p.id]=[p.ovr,g.gap>=3?'good':g.gap<=-3?'poor':'avg',g.starter];}
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 startNewSeason(L);const ps=active(L).filter(p=>!p.prospect);
 for(const id in pre){const p=L.players[id];if(!p||p.retired)continue;const d=p.ovr-pre[id][0];(D[pre[id][1]]=D[pre[id][1]]||[]).push(d);(D[pre[id][2]?'start':'bench']=D[pre[id][2]?'start':'bench']||[]).push(d);(D.all=D.all||[]).push(d);}
 row.payAvg=M(L.teams.map(t=>payroll(L,t)));row.o60=M(ps.filter(p=>p.ovr>=60).map(p=>p.ovr));row.n80=ps.filter(p=>p.ovr>=80).length;row.old=M(ps.filter(p=>p.age>=31&&p.team!=null).map(p=>p.ovr));
 S.tr.push(row.trades);S.pay.push(row.payAvg);S.o60.push(row.o60);S.n80.push(row.n80);S.old.push(row.old);
 console.log('S '+JSON.stringify(row));}
const dd={};for(const k in D)dd[k]=[D[k].length,M(D[k])];
return {g11:${ON},trades:M(S.tr),payAvg:M(S.pay),o60:M(S.o60),n80:M(S.n80),old31:M(S.old),young23Change:dd,min:+((Date.now()-t00)/60000).toFixed(1)};})(${N})`);
console.log('SUM ' + JSON.stringify(out));
