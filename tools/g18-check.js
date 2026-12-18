// G18 staff that matters checks. node tools/g18-check.js (~2 min). PBL16 save: even teams get 90-rated staff, odd teams 30, one season.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 o.mig=L.teams.every(t=>t.trn&&t.med&&t.ascouts&&t.ascouts.length>=3);o.names=L.teams.every(t=>t.trn.name&&t.med.name);
 const c0=staffCost(L,L.teams[0]);o.inCost=staffPay(L,L.teams[0])>0;
 const H=t=>t.id%2===0;for(const t of L.teams){const v=H(t)?90:30;t.trn.rating=v;t.med.rating=v;t.ascouts.forEach(s=>s.rating=v);}
 o.medF=[+medFactor(L.teams[0]).toFixed(3),+medFactor(L.teams[1]).toFixed(3)];o.ascK=[+ascK(L,0).toFixed(2),+ascK(L,1).toFixed(2)];
 // area scout in an assignment slot
 const t0=L.teams[0];t0.scoutAssign=[{k:'pos',v:0,s:L.season-1,d:0}];const pr=Object.values(L.players).find(p=>p.prospect&&p.pos===0);
 o.slotHi=assignMult(L,0,pr);t0.ascouts[0].rating=30;o.slotLo=assignMult(L,0,pr);t0.ascouts[0].rating=90;t0.scoutAssign=[];
 const inj={1:0,0:0},gp={1:0,0:0};
 let g=0;while(L.phase==='regular'&&g++<400){simDay(L);for(const t of L.teams)for(const id of t.roster){const p=L.players[id];if(p.injury>0){inj[t.id%2]++;}}}
 for(const t of L.teams)gp[t.id%2]+=t.roster.length;
 o.injDays=[inj[0],inj[1]];
 processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 const pre={};for(const p of Object.values(L.players))if(p.team!=null&&!p.retired)pre[p.id]={o:p.ovr,a:p.age,t:p.team};
 startOffseason(L);
 runLottery(L);startDraft(L);while(L.phase==='off-draft')aiDraftPick(L);startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 startNewSeason(L);
 const st={y:{h:[],l:[]},v:{h:[],l:[]}};
 for(const id in pre){const p=L.players[id],x=pre[id];if(!p||p.retired)continue;const d=p.ovr-x.o,k=x.t%2===0?'h':'l';if(x.a<=23)st.y[k].push(d);else if(x.a>=31)st.v[k].push(d);}
 const M=a=>a.length?+(a.reduce((s,v)=>s+v,0)/a.length).toFixed(2):0;
 o.young=[M(st.y.h),M(st.y.l),st.y.h.length,st.y.l.length];o.vets=[M(st.v.h),M(st.v.l),st.v.h.length,st.v.l.length];
 o.after=L.teams.every(t=>t.trn&&t.med&&t.trn.contract&&t.med.contract);o.ages=L.teams[2].trn.age;
 // hiring: pool, budget room
 const U=L.teams[3],P=staffPool(L),c=P.trn[0];o.pool=[P.trn.length,P.med.length,P.asc.length];o.hireErr=staffHire(L,3,'trn',c.id);o.hired=U.trn.id===c.id;
 o.nan=L.teams.some(t=>!isFinite(staffCost(L,t)));
 // switch off: neutral
 STAFF.on=false;o.offMed=+medFactor(L.teams[0]).toFixed(3);o.offAsc=ascK(L,0);STAFF.on=true;
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.mig && r.names, 'old save gets a trainer, a medical director and area scouts with names');
ok(r.inCost, 'staff pay counts in staff costs');
ok(r.medF[0] < r.medF[1], 'better medical staff = shorter injuries', r.medF);
ok(r.ascK[0] < 1 && r.ascK[1] > 1, 'area scouts tighten / widen draft reads', r.ascK);
ok(r.slotHi < r.slotLo, 'a better area scout makes an assignment sharper', [r.slotHi, r.slotLo]);
ok(r.injDays[0] < r.injDays[1], 'fewer injury days with 90 medical staff (one season)', r.injDays);
ok(r.young[0] > r.young[1], 'young players grow more with a 90 trainer', r.young);
ok(r.vets[0] >= r.vets[1] - 0.3, 'veterans decline no faster with a 90 trainer', r.vets);
ok(r.after, 'every team still has staff with contracts after the new season', r.ages);
ok(r.pool.every(n => n >= 4) && r.hireErr === null && r.hired, 'hire from the candidate pool', [r.pool, r.hireErr]);
ok(!r.nan, 'staff costs are numbers');
ok(r.offMed > 0 && r.offAsc === 1, 'switch off = old behavior', r.offMed);
console.log(fail ? `${fail} FAIL` : `ALL PASS (${pass})`); process.exit(fail ? 1 : 0);
