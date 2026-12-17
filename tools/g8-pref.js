// G.8 check: preferred destinations (prefDest) are sensible, and what they do to 3 summers of AI free agency (PBL 16 snapshot, seed 21): OPP.on=false vs true.
// node tools/g8-pref.js
const load = () => require('./snap.js')('src', +(process.env.SEED || 21), 'tools/snap/pbl16-commish-s10.json.gz').run;   // fresh engine per run so both runs get the same random stream (SEED=n to change)
let pass = 0, fail = 0; const ok = (c, name, info) => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'} ${name}${info != null ? '  ' + JSON.stringify(info) : ''}`); };
const sim = on => JSON.parse(load()(`(()=>{OPP.on=${on};const L=structuredClone(SL),c={n:0,pref:0,amt:0,sane:0,pd:0,bad:0};
const _sc=signContract;signContract=function(L,p,tid,amt,y,ty){if(ty==='signing'&&L.phase==='off-fa'&&p.ovr>=60){c.n++;c.amt+=amt;if(prefDest(L,p).includes(tid))c.pref++;}return _sc.apply(this,arguments);};
for(let s=0;s<3;s++){let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);
for(const id of L.fa){const p=L.players[id];if(!p||p.ovr<60)continue;const ids=prefDest(L,p);if(!ids.length)continue;c.pd++;
 for(const t of ids){const T=L.teams[t],r=expRole(L,T,p),top=Math.max(0,...rosterOf(L,T).filter(x=>x.pos===p.pos).map(x=>x.ovr));if(['fs','star','starter'].includes(r)&&top<p.ovr)c.sane++;else c.bad++;}}
g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);}
const pay=L.teams.reduce((a,t)=>a+payroll(L,t),0),cs=Object.values(L.players).filter(p=>p.contract&&p.team!=null);
return JSON.stringify({n:c.n,pref:c.pref,avgFA:+(c.amt/c.n).toFixed(2),pay:+pay.toFixed(1),avgC:+(cs.reduce((a,p)=>a+p.contract.amt,0)/cs.length).toFixed(3),pd:c.pd,sane:c.sane,bad:c.bad});})()`));
const off = sim(false), on = sim(true), pc = x => +(100 * x.pref / x.n).toFixed(1);
console.log('off', JSON.stringify(off), pc(off) + '%\non ', JSON.stringify(on), pc(on) + '%');
ok(on.pd > 0 && on.bad === 0 && on.sane > 0, 'prefDest: FAs with a preferred team; every one starts there and tops his position', { fa60WithPref: on.pd, teams: on.sane });
console.log(`share of 60+ FA signings that went to a preferred destination: off ${pc(off)}%, on ${pc(on)}% (small samples, about 15 signings; run SEED=21,22,23 and pool)`);
ok(Math.abs(on.pay / off.pay - 1) <= 0.05 && Math.abs(on.avgC / off.avgC - 1) <= 0.05, 'league payroll and average contract within 5% of OPP off', { pay: [off.pay, on.pay], avgC: [off.avgC, on.avgC] });
console.log(`${pass}/${pass + fail} pass`);
