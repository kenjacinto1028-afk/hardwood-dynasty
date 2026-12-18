// TE.8: trade-engine balance test. N seasons from a new league with the full-season loop; per season + average stats.
// env: NBA=1 SIZE=30 | NBA=0 SIZE=16, SEED=21, SEASONS=20, TE=0 (force TE.on=false baseline), LABEL=name, SRC=dir
// node tools/te-balance.js   -> prints and writes tools/runs32/te-<LABEL>.txt
const fs = require('fs');
const NBA = process.env.NBA === '1', SIZE = +process.env.SIZE || (NBA ? 30 : 16), SEED = +process.env.SEED || 21, N = +process.env.SEASONS || 20;
const TEON = process.env.TE !== '0', LABEL = process.env.LABEL || `${NBA ? 'nba' : 'pbl'}${SIZE}-${TEON ? 'on' : 'off'}-s${SEED}`;
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
const out = `tools/runs32/te-${LABEL}.txt`; const lines = [];
const P = s => { console.log(s); lines.push(s); fs.writeFileSync(out, lines.join('\n') + '\n'); };
const t0 = Date.now();
run(`var LL=null,TYPES={},TYT={},ERR=[];${TEON ? '' : 'TE.on=false;'}
LL=newLeague({mode:'commish',${NBA ? 'nba:true,games:82,' : ''}size:${SIZE}});`);
const rows = [];
for (let s = 0; s < N; s++) {
  const r = run(`(()=>{const L=LL;teCntReset();if(typeof srCntReset==='function')srCntReset();const startS=L.season;let g,err=0,tag='';
 try{
 g=0;while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);
 var dl=deadlineDay(L);
 var pays=L.teams.map(t=>payroll(L,t)),tax=pays.filter(x=>x>TAXLINE).length,under=pays.filter(x=>x<MINPAY).length,pavg=pays.reduce((a,b)=>a+b,0)/pays.length/CAP;
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 }catch(e){err=1;tag=String(e&&e.stack||e).slice(0,300);}
 const tr=L.trades.filter(r=>r.s===startS);
 const reg=tr.filter(r=>r.ph==='regular'),late=reg.filter(r=>r.day!=null&&r.day>=dl-14).length,dday=reg.filter(r=>r.day!=null&&r.day>=dl-1).length;
 const cnt={};for(const t of L.teams)cnt[t.id]=0;for(const r of tr){cnt[r.a]++;cnt[r.b]++;}
 const zero=L.teams.filter(t=>!cnt[t.id]).length;
 const stars=tr.filter(r=>Math.max(0,...Object.values(r.ov||{}))>=80).length,stars78=tr.filter(r=>Math.max(0,...Object.values(r.ov||{}))>=78).length;
 const pk=r=>[...(r.aIn?r.aIn.picks:[]),...(r.bIn?r.bIn.picks:[])],ai=tr.filter(r=>r.a!==L.user&&r.b!==L.user),p1=ai.reduce((a,r)=>a+pk(r).filter(x=>/1st/.test(x)).length,0),pp=ai.reduce((a,r)=>a+pk(r).filter(x=>/prot/.test(x)).length,0);
 const swp=tr.filter(r=>/right to swap/.test(r.aGets+' '+r.bGets)).length,snt=tr.filter(r=>r.route==='snt'||r.kind==='sign-and-trade').length,noGr=tr.filter(r=>!r.grades).length;
 const sr=typeof SR_CNT==='object'?JSON.parse(JSON.stringify(SR_CNT)):{};
 const routes={};for(const r of tr){const k=r.route||r.kind||'?';routes[k]=(routes[k]||0)+1;}
 const prior=new Set();for(const r of L.trades)if(r.s<startS||r.s===startS-0&&false)prior.add(Math.min(r.a,r.b)+'|'+Math.max(r.a,r.b));
 const rel=tr.filter(r=>prior.has(Math.min(r.a,r.b)+'|'+Math.max(r.a,r.b))).length;
 const top=L.teams.slice().sort((a,b)=>cnt[b.id]-cnt[a.id]).slice(0,3).map(t=>gmType(L,t));
 const byT={},nT={};for(const t of L.teams){const y=gmType(L,t);byT[y]=(byT[y]||0)+cnt[t.id];nT[y]=(nT[y]||0)+1;}
 let nan=0;for(const p of Object.values(L.players)){if(!isFinite(p.ovr)||p.contract&&!isFinite(p.contract.amt))nan++;}
 for(const t of L.teams)if(!isFinite(payroll(L,t)))nan++;
 const row={season:startS,stars78,p1,pp,swp,snt,noGr,sr,total:tr.length,regular:reg.length,off:tr.length-reg.length,late,dday,zero,stars,routes,rel,top,byT,nT,nan,err,tag,tax:typeof tax==='undefined'?0:tax,under:typeof under==='undefined'?0:under,pavg:typeof pavg==='undefined'?0:pavg,
  cnt:JSON.parse(JSON.stringify(TE_CNT)),noRsn:${TEON ? 'tr.filter(r=>!r.rsn).length' : '0'}};
 try{startNewSeason(L);}catch(e){row.err=1;row.tag+=' NS:'+String(e&&e.stack||e).slice(0,200);}
 return JSON.stringify(row);})()`);
  const o = JSON.parse(r); rows.push(o);
  P(`season ${o.season}: trades ${o.total} (reg ${o.regular}, off ${o.off}) last14 ${o.late} dlDay ${o.dday} zeroTeams ${o.zero}/${SIZE} stars80 ${o.stars} stars78 ${o.stars78} req ${o.sr.req || 0} walk ${o.sr.walk || 0} tml ${o.sr.tml || 0} snt ${o.snt} prot1 ${o.pp}/${o.p1} swaps ${o.swp} noGrade ${o.noGr} nothing ${o.cnt.nothing} mkt ${o.cnt.mkt.opened}/${o.cnt.mkt.won}/${o.cnt.mkt.closedNoDeal} pay/cap ${o.pavg.toFixed(3)} tax ${o.tax} underFloor ${o.under} top3 ${o.top.join(',')} noRsn ${o.noRsn} nan ${o.nan}${o.err ? ' ERR ' + o.tag : ''} [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
  if (o.err) break;
}
const A = f => rows.reduce((a, r) => a + f(r), 0) / rows.length, f1 = x => x.toFixed(1);
const reg = A(r => r.regular), tot = A(r => r.total), rt = {}, tt = {}, bt = {}, nt = {}, ng = {};
for (const r of rows) { for (const k in r.routes) rt[k] = (rt[k] || 0) + r.routes[k]; for (const y of r.top) tt[y] = (tt[y] || 0) + 1; for (const y in r.byT) { bt[y] = (bt[y] || 0) + r.byT[y]; nt[y] = (nt[y] || 0) + r.nT[y]; } }
const totalTr = rows.reduce((a, r) => a + r.total, 0);
P(`\n== AVERAGES ${LABEL} (${rows.length} seasons, ${SIZE} teams, TE ${TEON ? 'on' : 'off'}, seed ${SEED}) ==`);
P(`trades/season ${f1(tot)}  regular ${f1(reg)} (${f1(reg / tot * 100)}% of total)  offseason ${f1(A(r => r.off))}`);
P(`last-14-days share of in-season ${f1(A(r => r.late) / Math.max(reg, 0.001) * 100)}%  deadline-day trades ${f1(A(r => r.dday))}`);
P(`zero-trade teams ${f1(A(r => r.zero / SIZE * 100))}%  80+ players moved ${f1(A(r => r.stars))}  TE_CNT.nothing total ${rows.reduce((a, r) => a + r.cnt.nothing, 0)}  missing rsn ${rows.reduce((a, r) => a + r.noRsn, 0)}`);
P(`G10: 80+ moved ${f1(A(r => r.stars))}  78+ moved ${f1(A(r => r.stars78))}  star requests ${f1(A(r => r.sr.req || 0))}  won't re-sign ${f1(A(r => r.sr.walk || 0))}  timeline ${f1(A(r => r.sr.tml || 0))}  sign-and-trades ${f1(A(r => r.snt))}  protected 1sts ${f1(rows.reduce((a, r) => a + r.pp, 0) / Math.max(1, rows.reduce((a, r) => a + r.p1, 0)) * 100)}%  swaps ${f1(A(r => r.swp))}  trades without grades ${rows.reduce((a, r) => a + r.noGr, 0)}`);
P(`markets opened ${f1(A(r => r.cnt.mkt.opened))} won ${f1(A(r => r.cnt.mkt.won))} no-deal ${f1(A(r => r.cnt.mkt.closedNoDeal))} per season`);
P(`payroll/cap avg ${A(r => r.pavg).toFixed(3)}  teams over tax ${f1(A(r => r.tax))}  teams under floor ${f1(A(r => r.under))}`);
P(`top-3 traders GM types (seat count): ${JSON.stringify(tt)}`);
P(`trades per team-season by GM type: ${Object.keys(bt).map(y => y + ' ' + (bt[y] / nt[y]).toFixed(2)).join(', ')}`);
P(`trades with a prior-partner (earlier-season trade with the same team): ${f1(rows.reduce((a, r) => a + r.rel, 0) / Math.max(totalTr, 1) * 100)}%`);
P(`routes (total): ${JSON.stringify(rt)}`);
P(`NaN count ${rows.reduce((a, r) => a + r.nan, 0)}  errors ${rows.filter(r => r.err).length}  time ${((Date.now() - t0) / 1000).toFixed(0)}s`);
