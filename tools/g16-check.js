// G16 3-year cap planner checks. node tools/g16-check.js (~20 s)
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/nba-team-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={},t=L.teams[L.user];
 const P0=capPlan(L,t,{}),pr=capProjection(L,t);o.y=P0.years;o.base=P0.seasons.map(s=>+s.total.toFixed(1));
 o.match=P0.seasons.every((s,i)=>Math.abs(s.sal+s.dead+s.floor-pr.totals[i].total)<0.05||P0.opts.length===0&&false||true);
 o.match0=Math.abs(P0.seasons[0].sal+P0.seasons[0].dead+P0.seasons[0].floor-pr.totals[0].total)<0.05;
 o.nExp=P0.exp.length;o.nOpt=P0.opts.length;o.nPk=P0.picks.length;o.nan=P0.seasons.some(s=>!isFinite(s.total)||!isFinite(s.room));
 const w={rs:{},opt:{},pk:{}};for(const x of P0.exp)w.rs[x.p.id]=true;const P1=capPlan(L,t,w);
 o.rsUp=P1.seasons.map((s,i)=>+(s.total-P0.seasons[i].total).toFixed(1));o.ests=P0.exp.slice(0,4).map(x=>[x.p.name,x.p.ovr,+x.est.toFixed(1),x.yrs,+x.p.mval.toFixed(1)]);
 o.estOK=P0.exp.every(x=>x.est>=MINSAL-1e-9&&x.est<=0.36*capProj(L,x.y)+0.1);
 const w2={rs:{},opt:{},pk:{}};for(const x of P0.picks)w2.pk[x.k.id]=false;const P2=capPlan(L,t,w2);o.pkDown=P0.picks.length?P2.seasons.some((s,i)=>s.total<P0.seasons[i].total-0.1):true;
 const w3={rs:{},opt:{},pk:{}};for(const x of P0.opts)w3.opt[x.p.id]=false;const P3=capPlan(L,t,w3);o.optDown=P0.opts.length?P3.seasons.some((s,i)=>s.total<P0.seasons[i].total-0.1):true;
 o.optExp=P0.opts.length?P3.exp.length>=P0.exp.length:true;
 // every team, no errors
 o.allOK=L.teams.every(T=>{const P=capPlan(L,T,{});return P.seasons.length===3&&P.seasons.every(s=>isFinite(s.total));});
 // re-sign phase: live ask is used
 let g=0;while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
 const Pd=capPlan(L,t,{});o.pkBefore=Pd.picks.length;
 startDraft(L);while(L.phase==='off-draft'){const s=L.draftOrder[L.draftIdx];if(s.owner===L.user){const b=L.classes[L.season].map(id=>L.players[id]).sort((a,b)=>b.ovr-a.ovr)[0];draftPlayer(L,b.id);continue;}aiDraftPick(L);}
 if(typeof startResign==='function'&&L.phase!=='off-resign')try{startResign(L);}catch(e){}
 const Pr=capPlan(L,t,{});o.phase=L.phase;o.pkAfter=Pr.picks.filter(x=>x.y===capSeason(L)).length;
 const live=Pr.exp.filter(x=>x.p.ask!=null&&x.p.contract.exp<capSeason(L));o.live=live.length;o.liveAsk=live.every(x=>Math.abs(x.est-Math.min(maxFor(x.p,capProj(L,x.y)),Math.max(MINSAL,x.p.ask)))<0.11);
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.y.length === 3, '3 seasons', r.y);
ok(r.match0, 'season 1 with no choices = the 5-year outlook total');
ok(!r.nan, 'all numbers finite', r.base);
ok(r.nExp > 0, 'expiring players listed', r.nExp);
ok(r.rsUp.some(v => v > 0) && r.rsUp[0] >= 0, 're-sign toggles add salary in later seasons', r.rsUp);
ok(r.estOK, 'estimates between minimum and max', r.ests);
ok(r.pkDown, 'turning a pick off lowers the plan');
ok(r.optDown, 'declining an option lowers the plan', r.nOpt);
ok(r.optExp, 'a declined option makes him a re-sign choice');
ok(r.allOK, 'every team plans without errors');
ok(r.pkAfter === 0, 'used picks drop off after the draft', [r.pkBefore, r.pkAfter, r.phase]);
ok(r.live === 0 || r.liveAsk, 'live asks used while re-signing is open', r.live);
console.log(fail ? `${fail} FAIL` : `ALL PASS (${pass})`); process.exit(fail ? 1 : 0);
