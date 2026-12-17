// G8 balance: 20 full seasons. node tools/g8-cap.js [seasons=20]  env SEED=21 NBA=1 ON=0|1 (ON=0 baseline) MODE=real|slow|off SPREE=1 CAPONLY=1 (cap path only, no games)
// Prints one "R {json}" per season and "SUM {json}"; tools/g8-sum.js-style tables are built from these lines.
const N = +process.argv[2] || 20, seed = +process.env.SEED || 21, nba = process.env.NBA === '1', on = process.env.ON !== '0', capOnly = !!process.env.CAPONLY;
const { run } = require('./load.js')('src', seed);
run(`var G8={sg:[]};(function(){const sc=signContract;signContract=function(L,p,tid,amt,yrs,type){if((type==='signing'||type==='re-sign')&&L.phase.startsWith('off'))G8.sg.push({t:type[0],ak:p.ask,po:arguments[6]==='PO'?1:0,bf:(capBetPref(L,p,capSeason(L))||{}).firm||0,cs:capSeason(L),o:p.ovr,a:p.age,y:yrs,amt,mv:p.mval,tvs:L.econ.tv.s,ann:L.econ.tv.ann,end:capSeason(L)+yrs-1});return sc.apply(this,arguments);};})();`);
const out = run(`(N=>{ECON.on=${on};if(${!!process.env.SPREE})ECON.mode.real.spree=1;const L=newLeague({mode:'commish',nba:${nba},size:${nba ? 30 : 16},econ:'${process.env.MODE || 'real'}'});
const M=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,med=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[a.length>>1]:0;};
const rows=[],t00=Date.now(),sgAll=[];
for(let i=0;i<N;i++){const S=L.season,row={S,yr:yr(S)},t0=Date.now();
 if(${capOnly}){const h=L.econ.h[S];row.cap=h.cap;row.tax=h.tax;row.ev=h.ev;rows.push(row);L.season++;capRoll(L);continue;}
 const h=L.econ.h[S];row.cap=h.cap;row.capK=h.capK;row.revK=h.revK;row.ev=h.ev;row.tvS=L.econ.tv.s;row.tvAnn=L.econ.tv.ann;
 // season start (preseason numbers)
 const pay=L.teams.map(t=>payroll(L,t));row.pr=M(pay)/CAP;row.prMin=Math.min(...pay)/CAP;row.prMax=Math.max(...pay)/CAP;row.prSd=Math.sqrt(M(pay.map(x=>(x/CAP-row.pr)**2)));
 row.over=pay.filter(x=>x>TAXLINE).length;row.hard=pay.filter(x=>x>APRON+1e-6).length;row.under=pay.filter(x=>x<MINPAY-1e-6).length;
 const ps=Object.values(L.players).filter(p=>p.contract&&p.team!=null&&!p.retired);const top=Math.max(0,...ps.map(p=>p.contract.amt));row.top=top/CAP;row.nMax=ps.filter(p=>p.contract.amt>=maxFor(p,capProj(L,p.contract.exp-(p.contract.len||1)+1))*0.97).length;
 row.rk1=rookieScale(1,1,L.teams.length)/CAP;row.mv=ps.reduce((a,p)=>a+(p.mval||0),0)/CAP;
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 row.tr=(L.trades||[]).filter(r=>r.s===S).length;
 startOffseason(L);const T=L.teams.map(t=>t.finHist.slice(-1)[0]).filter(f=>f&&f.s===S);
 row.taxT=T.filter(f=>f.tax>0).length;row.cashMin=Math.min(...T.map(f=>f.cash))/REVK;row.cashMed=med(T.map(f=>f.cash))/REVK;row.cashMinAbs=Math.min(...T.map(f=>f.cash));
 row.red=T.filter(f=>f.cash<rk(OWNER_RED)).length;row.deep=T.filter(f=>f.cash<rk(-60)).length;row.revK2=REVK;
 G8.sg=[];runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);
 for(const x of G8.sg)sgAll.push(x);G8.sg=G8.sg.filter(x=>x.t==='s');row.fa=G8.sg.length;row.faY=M(G8.sg.map(x=>x.y));
 const y70=G8.sg.filter(x=>x.o>=70&&x.a<=28);row.n70=y70.length;row.y70=M(y70.map(x=>x.y));row.ms=Date.now()-t0;rows.push(row);console.error("season "+S+" "+row.ms+"ms");}
const hs=L.econ&&L.econ.h;const share=x=>{let a=0;for(let s=x.cs;s<=x.end;s++){const h=hs[s]||hs[Math.max(...Object.keys(hs).map(Number))];a+=x.amt/h.cap;}return a/(x.y);};
return JSON.stringify({rows,sg:sgAll.map(x=>[x.cs,x.o,x.a,x.y,x.amt,x.tvs,x.ann,x.end,+share(x).toFixed(4),x.mv,x.t,x.bf,x.ak,x.po]),ms:Date.now()-t00,h:Object.fromEntries(Object.entries(hs).map(([k,v])=>[k,[v.cap,v.capK,v.revK,v.g,v.ev]]))});})(${N})`);
console.log(out);
