// H1 balance: Blurry ratings on vs off. SRC=src SEED=21 BLUR=0|1 NBA=0 SIZE=16 node tools/h1-balance.js [seasons]
// Franchise league (your team 5, run by the AI in the offseason). Prints "S {json}" per season and "SUM {json}".
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, N = +process.argv[2] || 10, NBA = (process.env.NBA || '0') === '1', SIZE = +process.env.SIZE || 16, BL = process.env.BLUR === '1';
const { run } = require('./load.js')(SRC, SEED);
run(`var H1={sg:[]};(function(){const sc=signContract;signContract=function(L,p,tid,amt,yrs,type){if(type==='signing'&&L.phase!=='regular')H1.sg.push({amt,mv:p.mval,pull:typeof blurPull==='function'&&L.blur?blurPull(L,p):0,o:p.ovr});return sc.apply(this,arguments);};})();`);
const out = run(`(function(N){
const L=newLeague({mode:'team',size:${SIZE},userTeam:5,games:82${NBA ? ',nba:true' : ''}${BL ? ',blur:true' : ''}});const U=L.user,t00=Date.now();
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):null,S={tr:[],pay:[],amv:[],hi:[],lo:[],eo:[],eu:[]};
for(let y=1;y<=N;y++){const row={s:L.season};H1.sg=[];
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);
 if(L.blur){const oth=active(L).filter(p=>p.team!=null&&p.team!==U&&!p.prospect),own=rosterOf(L,L.teams[U]);row.errOth=M(oth.map(p=>Math.abs(proOvr(L,U,p)-p.ovr)));row.errOwn=M(own.map(p=>Math.abs(proOvr(L,U,p)-p.ovr)));S.eo.push(row.errOth);S.eu.push(row.errOwn);}
 row.trades=(L.trades||[]).filter(r=>r.s===L.season).length;
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);L.user=null;g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 H1.sg=[];if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);L.user=U;
 const off=H1.sg.filter(x=>x.mv>1);row.faSign=off.length;row.amtVsMval=M(off.map(x=>x.amt/x.mv));row.hiPull=M(off.filter(x=>x.pull>=2).map(x=>x.amt/x.mv));row.loPull=M(off.filter(x=>x.pull<=-2).map(x=>x.amt/x.mv));
 {const t=L.teams[U];while(t.roster.length>15){const p=rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr)[0];release(L,p);}}
 startNewSeason(L);row.payAvg=M(L.teams.map(t=>payroll(L,t)));
 S.tr.push(row.trades);S.pay.push(row.payAvg);S.amv.push(row.amtVsMval);if(row.hiPull!=null)S.hi.push(row.hiPull);if(row.loPull!=null)S.lo.push(row.loPull);
 console.log('S '+JSON.stringify(row));}
return {blur:!!L.blur,trades:M(S.tr),payAvg:M(S.pay),amtVsMval:M(S.amv),hiPull:M(S.hi),loPull:M(S.lo),errOth:M(S.eo),errOwn:M(S.eu),min:+((Date.now()-t00)/60000).toFixed(1)};})(${N})`);
console.log('SUM ' + JSON.stringify(out));
