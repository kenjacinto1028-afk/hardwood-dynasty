// G19 + G20: franchise PBL16 league, your team idle (staff drafts for you). SEED=21 node tools/g19-balance.js [seasons]
// SRC=<old src> for a baseline. Prints trades / season, draft-night deals by kind (up / down / out), protected picks and swaps in them,
// league avg payroll, your payroll, and the free agency grade spread (G20, when the code has it).
const SEED = +process.env.SEED || 21, N = +process.argv[2] || 5;
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:16,games:82,userTeam:0}),U=L.teams[0];L.autoFill=true;L.callFilter=1;L.autoDraft=true;
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):0,S={tr:[],pay:[],upay:[],dn:[],kinds:{},prot:0,swap:0,fut:0,gr:{},grN:0,recap:0};
for(let y=1;y<=N;y++){let g=0;
 while(L.phase==='regular'&&g++<400)simDay(L);
 processPending(L);S.tr.push((L.trades||[]).filter(r=>r.s===L.season).length);
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200){const s=L.draftOrder[L.draftIdx];if(s.owner===0&&typeof autoDraftPick==='function'&&autoDraftPick(L))continue;aiDraftPick(L);}
 const dts=(L.trades||[]).filter(r=>r.s===L.season&&r.when==='Draft');S.dn.push(dts.length);
 for(const r of dts){const k=r.dn||'up';S.kinds[k]=(S.kinds[k]||0)+1;const tx=(r.aGets||'')+' | '+(r.bGets||'');
  if(/protected/.test(tx))S.prot++;if(/right to swap/.test(tx))S.swap++;if(tx.split(/[|,]/).some(x=>/1st/.test(x)&&!/\(#\d+\)/.test(x)))S.fut++;}
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 for(const e of (L.mv||[]).filter(e=>e.s===L.season&&e.gr)){S.gr[e.gr]=(S.gr[e.gr]||0)+1;S.grN++;}
 if(L.faRecap&&L.faRecap.s===L.season)S.recap++;
 startNewSeason(L);
 S.pay.push(M(L.teams.map(t=>payroll(L,t))));S.upay.push(+payroll(L,U).toFixed(1));}
return {trades:M(S.tr),draftDeals:S.dn.join(','),kinds:S.kinds,withProt:S.prot,withSwap:S.swap,withFuture1st:S.fut,payAvg:M(S.pay),userPay:S.upay.join(','),grades:S.gr,graded:S.grN,recaps:S.recap};})(${N})`);
console.log(JSON.stringify(out));
