// G.7 free-agency balance harness. SRC=src SEED=21 [SNAP=file] MODE=commish|team SIZE=16 NBA=0 node tools/g7-balance.js [seasons]
// Works on old and new source (main vs G1/G2). Prints one "S {json}" line per season and "SUM {json}". In team mode your team is run by the AI in the offseason (as r30 / snap-make).
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, MODE = process.env.MODE || 'commish', N = +process.argv[2] || 10, NBA = (process.env.NBA || '0') === '1', SIZE = +process.env.SIZE || 16;
const { run } = process.env.SNAP ? require('./snap.js')(SRC, SEED, process.env.SNAP) : require('./load.js')(SRC, SEED);
run(`var G7={sg:[],ho:new Set()};(function(){const sc=signContract;signContract=function(L,p,tid,amt,yrs,type,opt,extra){if(type==='signing'||type==='re-sign')G7.sg.push({ty:type,off:L.phase!=='regular',amt,yrs,o:p.ovr,a:p.age,mv:p.mval,fa:p.team==null});return sc.apply(this,arguments);};})();`);
const out = run(`(function(N){
const L=${process.env.SNAP ? 'SL' : `newLeague({mode:'${MODE}',size:${SIZE},userTeam:${MODE === 'team' ? 5 : 'undefined'},games:82${NBA ? ',nba:true' : ''}})`};const U=L.user,t00=Date.now();
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):null;
for(let y=1;y<=N;y++){const row={s:L.season},t0=Date.now();G7.sg=[];G7.ho=new Set();
 let g=0;while(L.phase==='regular'&&g++<400){simDay(L);for(const id of L.holdouts||[])G7.ho.add(id);}
 processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);if(U!=null)L.user=null;g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 G7.sg=[];if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);if(U!=null)L.user=U;
 const off=G7.sg.filter(x=>x.off&&x.ty==='signing'),rs=G7.sg.filter(x=>x.off&&x.ty==='re-sign');
 row.faSign=off.length;row.reSign=rs.length;row.top5=M(G7.sg.map(x=>x.amt).sort((a,b)=>b-a).slice(0,5));row.n30=G7.sg.filter(x=>x.amt>=30).length;row.maxDeal=Math.max(0,...G7.sg.map(x=>x.amt));row.maxFA=Math.max(0,...off.map(x=>x.amt));
 const rr=off.filter(x=>x.mv>1).map(x=>x.amt/x.mv);row.amtVsMval=M(rr);row.avgFAamt=M(off.map(x=>x.amt));row.avgFA70=M(off.filter(x=>x.o>=70).map(x=>x.amt));
 if(U!=null){const t=L.teams[U];while(t.roster.length>15){const p=rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr)[0];release(L,p);}}
 startNewSeason(L);
 const fa=(L.fa||[]).map(id=>L.players[id]).filter(p=>p&&!p.retired&&!p.prospect&&!p.abroad);
 row.unsigned60=fa.filter(p=>p.ovr>=60).length;row.unsigned65=fa.filter(p=>p.ovr>=65).length;row.faPool=fa.length;
 row.payAvg=M(L.teams.map(t=>payroll(L,t)));row.payMax=Math.max(...L.teams.map(t=>payroll(L,t)));row.payMin=Math.min(...L.teams.map(t=>payroll(L,t)));
 const all=Object.values(L.players).filter(p=>p.contract&&p.team!=null&&!p.retired&&p.mval>1);row.rosterAmtVsMval=M(all.map(p=>p.contract.amt/p.mval));
 row.holdStart=(L.holdouts||[]).length;
 g=0;const ho0=new Set(L.holdouts||[]);while(L.phase==='regular'&&g++<20){simDay(L);for(const id of L.holdouts||[])ho0.add(id);}row.holdouts=ho0.size;
 // the days above belong to next season: nothing else to rewind, they are part of the next loop's season
 const ag=L.agents||[];const cnt={};for(const p of Object.values(L.players)){if(p.retired||p.prospect)continue;let a=null;try{a=agentOf(L,p);}catch(e){}if(a)cnt[a.id]=(cnt[a.id]||0)+1;}
 const kinds={};for(const a of ag){const k=kinds[a.kind]=kinds[a.kind]||{n:0,cl:[]};k.n++;k.cl.push(cnt[a.id]||0);}
 row.agents=ag.length;row.byKind=Object.fromEntries(Object.entries(kinds).map(([k,v])=>[k,v.n+' ('+Math.min(...v.cl)+'-'+Math.max(...v.cl)+')']));
 const cl=ag.map(a=>cnt[a.id]||0);row.clients=cl.length?[Math.min(...cl),Math.max(...cl)]:null;
 row.ms=Date.now()-t0;console.log('S '+JSON.stringify(row));}
return {ms:Date.now()-t00};})(${N})`);
console.log('SUM ' + JSON.stringify(out));
