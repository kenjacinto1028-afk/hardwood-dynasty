// G7: trade exceptions + rising / falling pay. Unit checks on the PBL16 snap, then (SIM=1) one season counting exceptions and ramped deals.
// node tools/g7-check.js   (env SEED=21, SIM=0|1)
const SEED = +process.env.SEED || 21;
const { run } = require('./snap.js')(process.env.SRC || 'src', SEED, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 L.phase='regular';L.day=20;const cs=capSeason(L);
 // ramps
 const up=rampSched(mk(10),4,1),dn=rampSched(mk(10),4,-1),avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 o.upAvg=avg(up)/mk(10);o.dnAvg=avg(dn)/mk(10);o.upInc=up.every((x,i)=>!i||x>up[i-1]);o.dnDec=dn.every((x,i)=>!i||x<dn[i-1]);
 const fa=L.fa.map(id=>L.players[id]).sort((a,b)=>b.ovr-a.ovr)[0],T0=L.teams[0];
 signContract(L,fa,0,mk(9),4,'signing',null,{ramp:1});const c=fa.contract;
 o.rSched=c.sched.length===4&&c.s0===cs&&c.amt===c.sched[0]&&c.ramp===1;o.rHit=Math.abs(capHit(L,fa,cs)-c.sched[0])<1e-6&&Math.abs(capHit(L,fa,cs+1)-c.sched[1])<1e-6;
 L.season++;rampSync(L,fa);o.rSync=c.amt===c.sched[1];L.season--;rampSync(L,fa);
 o.mult=[rampMult({age:25},4,1),rampMult({age:25},4,-1),rampMult({age:33},4,1)];
 // release: dead money per year follows the schedule
 const d0=T0.dead.length;release(L,fa);const dd=T0.dead.slice(d0);o.dead=dd.length===4&&dd.every((d,i)=>Math.abs(d.amt-c.sched[i])<0.051&&d.from===cs+i);
 // trade exceptions
 const pick2=()=>{for(let a=0;a<L.teams.length;a++)for(let b=0;b<L.teams.length;b++)for(let x=0;x<L.teams.length;x++)if(a!==b&&a!==x&&b!==x&&!isRivalry(L,a,b)&&!isRivalry(L,a,x)&&!isRivalry(L,b,x))return[a,b,x];};
 const [a,b,x]=pick2(),A=L.teams[a],B=L.teams[b],X=L.teams[x];
 for(const T of [A,B,X]){if(T.owner)T.owner.tight=false;T.tpe=[];for(const p of rosterOf(L,T))p.noTrade=null;}
 const big=T=>rosterOf(L,T).filter(p=>p.contract&&capHit(L,p,cs)>=mk(4)).sort((p,q)=>capHit(L,q,cs)-capHit(L,p,cs));
 // A over the cap: push its payroll to CAP+20 by raising its other deals
 const lift=(T,to)=>{const f=to/payroll(L,T,cs);for(const p of rosterOf(L,T))if(p.contract&&p.contract.amt>MINSAL){p.contract.amt=r1(p.contract.amt*f);delete p.contract.sched;}};
 lift(A,CAP+mk(40));lift(B,CAP-mk(25));
 const out=big(A)[2],h=capHit(L,out,cs);o.h=h;
 executeTrade(L,{a,b,aGive:{players:[out.id],picks:[]},bGive:{players:[],picks:[]}});
 o.made=(A.tpe||[]).length===1&&Math.abs(A.tpe[0].amt-r1(h))<1e-6;o.noB=!(B.tpe||[]).length;
 // A takes a smaller player from X with nothing back: only legal with the exception
 lift(X,CAP+mk(5));const inP=rosterOf(L,X).filter(p=>p.contract&&capHit(L,p,cs)>=mk(2)&&capHit(L,p,cs)<Math.min(h-mk(1),APRON-payroll(L,A,cs)-mk(1))).sort((p,q)=>capHit(L,q,cs)-capHit(L,p,cs))[0];
 o.inH=capHit(L,inP,cs);
 const tr={a:x,b:a,aGive:{players:[inP.id],picks:[]},bGive:{players:[],picks:[]}};
 o.aiOff=tradeCheck(L,x,a,tr.aGive,tr.bGive);TPE.ai=true;tr.dump=true;
 const sv=A.tpe;A.tpe=[];o.without=tradeCheck(L,x,a,tr.aGive,tr.bGive);A.tpe=sv;o.withE=tradeCheck(L,x,a,tr.aGive,tr.bGive);TPE.ai=false;
 executeTrade(L,tr);o.used=A.tpe.length===1&&Math.abs(A.tpe[0].amt-r1(r1(h)-o.inH))<0.051;
 // expiry: a year later it is gone
 L.season++;o.exp=tpeList(L,A).length===0;L.season--;
 TPE.ai=true;TPE.on=false;A.tpe=[{amt:mk(10),s:L.season,at:tpeStamp(L)}];o.off=tradeCheck(L,x,a,{players:[rosterOf(L,X).filter(p=>p.contract&&capHit(L,p,cs)>=mk(1)&&capHit(L,p,cs)<mk(9))[0].id],picks:[]},{players:[],picks:[]});TPE.on=true;TPE.ai=false;
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(Math.abs(r.upAvg - 1) < 0.01 && Math.abs(r.dnAvg - 1) < 0.01, 'ramps keep the average');
ok(r.upInc && r.dnDec, 'rising rises, falling falls');
ok(r.rSched && r.rHit, 'rising deal: schedule + cap hit by year');
ok(r.rSync, 'rampSync moves the amount each season');
ok(r.mult[0] > 1 && r.mult[1] < 1 && r.mult[2] > r.mult[0], 'player asks more for rising, less for falling, older more');
ok(r.dead, 'release: dead money per scheduled year');
ok(r.made && r.noB, 'exception made for the over-cap team only');
ok(!!r.without && r.withE === null, 'exception makes an unmatched trade legal');
ok(!!r.aiOff, 'AI teams use exceptions only in dumps / contender buys');
ok(r.used, 'exception shrinks by the player taken in');
ok(r.exp, 'exception runs out after a year');
ok(!!r.off, 'TPE.on=false: no exception use');
const y = JSON.parse(run(`(()=>{const L=SL;let g=0;while(L.phase==='regular'&&L.day<85&&g++<200)simDay(L);computeMarket(L);
 const ps=Object.values(L.players).filter(p=>p.cyr&&p.cyr.s===L.season),S=L.season;
 const q=ps[0];let mv0=0,mv1=0;if(q){mv1=q.mval;const k=q.cyr;q.cyr=undefined;CYR.on=false;computeMarket(L);mv0=q.mval;CYR.on=true;q.cyr=k;}
 return JSON.stringify({n:ps.length,allCY:ps.every(p=>p.contract&&p.contract.exp===S&&p.contract.type!=='rookie'),kOK:ps.every(p=>p.cyr.k>0&&p.cyr.k<=0.15+1e-9&&p.cyr.z>1),mv0,mv1,cap:q?maxFor(q):0});})()`));
console.log('cyr', JSON.stringify(y));
ok(y.n >= 3 && y.allCY && y.kOK, 'contract-year raise: a few players, only last-year deals, 0-15%');
ok(y.mv1 > y.mv0 || y.mv0 >= y.cap - 0.05, 'raise lifts his market value');
if (process.env.SIM === '1') {
  const s = JSON.parse(run(`(()=>{const L=SL,S0=L.season;let g=0;const cnt={made:0,used:0};
   const f0=tpePost;tpePost=function(L,pre){if(pre)for(const x of pre){if(x.use)cnt.used++;}const n0=L.teams.reduce((a,t)=>a+(t.tpe||[]).length,0);f0(L,pre);const n1=L.teams.reduce((a,t)=>a+(t.tpe||[]).length,0);cnt.made+=Math.max(0,n1-n0+(pre?pre.filter(x=>x.use).length:0)*0);};
   while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
   startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
   const ps=Object.values(L.players).filter(p=>p.contract&&p.team!=null),ramp=ps.filter(p=>p.contract.ramp);
   return JSON.stringify({trades:L.trades.filter(r=>r.s===S0).length,tpeMade:cnt.made,tpeUsed:cnt.used,tpeNow:L.teams.reduce((a,t)=>a+tpeList(L,t).length,0),ramped:ramp.length,up:ramp.filter(p=>p.contract.ramp>0).length,down:ramp.filter(p=>p.contract.ramp<0).length});})()`));
  console.log('season', JSON.stringify(s));
}
console.log(`g7-check: ${pass}/${pass + fail} pass`);
process.exit(fail ? 1 : 0);
