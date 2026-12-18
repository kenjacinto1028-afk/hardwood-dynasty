// G19 + G20 + G24 checks: draft night deals, free agency grades + day-1 recap, smarter expansion draft. node tools/g19-check.js  (~1 min)
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 let g=0;while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
 const S=L.season;startDraft(L);
 // G19: every AI pick tries a deal (rate 1) so all three kinds show up
 const rate0=DN.rate;DN.rate=1;const n0=(L.trades||[]).length;
 while(L.phase==='off-draft')aiDraftPick(L);
 DN.rate=rate0;
 const dts=L.trades.filter(r=>r.s===S&&r.when==='Draft');
 o.dn=dts.map(r=>r.dn);o.why=dts.every(r=>r.why&&r.why.length>20);o.kinds=[...new Set(o.dn)];
 o.ownerOK=L.draftOrder.every(s=>{const p=L.players[s.pid];return p&&p.draft&&p.draft.tid===s.owner;});
 o.stepien=L.teams.filter(t=>stepienGaps(L,t.id,null).length).map(t=>t.abbr);
 o.prot=dts.filter(r=>/prot\\./.test(r.aGets+r.bGets)).length;o.swap=dts.filter(r=>/swap/.test(r.aGets+r.bGets)).length;
 o.nan=L.teams.some(t=>!isFinite(payroll(L,t)));
 // G24: plan 2 new teams, compare AI protected lists with the old rating-only order
 const defs=xpnCandidates(L).slice(0,2).map((d,i)=>Object.assign({},d,{conf:i?'South':'North'}));o.planErr=xpnPlan(L,defs);
 o.protDiff=L.teams.filter(t=>{const a=xpnAutoProtect(L,t,8).slice().sort().join(),b=xpnPool(L,t).sort((x,y)=>xpnValue(L,y,false)-xpnValue(L,x,false)).slice(0,8).map(p=>p.id).sort().join();return a!==b;}).length;
 if(L.phase==='off-draft'||L.phase==='off-resign'){if(L.phase!=='off-resign'){}}
 const nT=L.teams.length;startFA(L);
 const x=(L.xpnLog||[]).slice(-1)[0];o.xpn=!!x&&L.teams.length===nT+2;
 if(x){o.xpnN=x.picks.length;o.xpnWhy=x.picks.filter(k=>k.why).length;o.whys=[...new Set(x.picks.map(k=>k.why))];
  o.xpnPos=x.teams.map(tid=>{const c=[0,0,0,0,0];for(const id of L.teams[tid].roster)c[L.players[id].pos]++;return c.filter(v=>v>0).length;});
  o.xpnPay=x.teams.map(tid=>+payroll(L,L.teams[tid]).toFixed(1));o.capLim=+(CAP*0.92).toFixed(1);
  o.lostMax=Math.max(...Object.values(x.picks.reduce((a,k)=>(a[k.from]=(a[k.from]||0)+1,a),{})));o.lose=x.lose;}
 // G20: day 1 of free agency, then the recap and the grades
 faDay(L);
 o.recap=L.faRecap&&L.faRecap.s===S?{n:L.faRecap.n,top:L.faRecap.top.length,best:!!L.faRecap.best}:null;
 o.recapNews=L.log.some(e=>/^Free agency day 1/.test(e.text));
 let d=0;while(L.phase==='off-fa'&&d++<20)faDay(L);
 const ms=(L.mv||[]).filter(e=>e.s===S&&(e.kind==='sign'||e.kind==='resign'));
 o.signs=ms.length;o.graded=ms.filter(e=>e.gr).length;o.minNoGrade=ms.filter(e=>e.amt<=MINSAL+1e-9).every(e=>!e.gr);
 o.abovMinGraded=ms.filter(e=>e.amt>MINSAL+1e-9).every(e=>e.gr);o.spread=ms.reduce((a,e)=>(e.gr&&(a[e.gr]=(a[e.gr]||0)+1),a),{});
 o.grw=ms.filter(e=>e.gr).every(e=>e.grw&&e.grw.length>3);
 const ce=ms.find(e=>e.gr);if(ce){const p=L.players[ce.pid];o.contractGr=(p.contracts||[]).some(c=>c.gr===ce.gr);}
 // faGrade unit cases on a real player
 const p=Object.values(L.players).find(q=>q.team!=null&&q.mval>mk(8)&&q.age>=24&&q.age<=28),tid=p.team;
 o.cheap=faGrade(L,p,tid,p.mval*0.6,2).g;o.fair=faGrade(L,p,tid,p.mval,2).g;o.dear=faGrade(L,p,tid,p.mval*1.6,2).g;o.minG=faGrade(L,p,tid,MINSAL,1);
 const a0=p.age;p.age=33;o.oldLong=faGrade(L,p,tid,p.mval,5);p.age=a0;
 // switches off: older code paths still run
 DN.on=false;XG.on=false;FAG.on=false;o.offProt=xpnAutoProtect(L,L.teams[1],8).length;o.offG=faGrade(L,p,tid,p.mval,2);DN.on=true;XG.on=true;FAG.on=true;
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.dn.length >= 3, 'draft night deals happen when every pick tries one', r.dn);
ok(r.kinds.length >= 2, 'more than one kind of deal (up / down / out)', r.kinds);
ok(r.why, 'every deal has a plain reason');
ok(r.ownerOK, 'each drafted player belongs to the team that made the pick');
ok(!r.stepien.length, 'no team breaks the Stepien rule', r.stepien);
ok(!r.nan, 'payrolls are numbers');
ok(r.planErr === null, 'expansion plan accepted', r.planErr);
ok(r.protDiff >= 3, 'AI protected lists now differ from the rating-only order for several teams', r.protDiff);
ok(r.xpn, 'expansion ran at the start of free agency');
ok(r.xpnN > 0 && r.xpnWhy === r.xpnN, 'every expansion pick has a reason', [r.xpnN, r.xpnWhy, r.whys]);
ok(r.xpnPos && r.xpnPos.every(n => n >= 4), 'new teams cover at least 4 positions', r.xpnPos);
ok(r.xpnPay && r.xpnPay.every(v => v <= r.capLim + 0.1), 'new teams stay under the expansion payroll limit', [r.xpnPay, r.capLim]);
ok(r.lostMax <= r.lose, 'no team loses more than the limit', [r.lostMax, r.lose]);
ok(r.recap && r.recap.top > 0, 'day-1 recap built with top deals', r.recap);
ok(r.recapNews, 'day-1 recap news line');
ok(r.graded > 0 && r.abovMinGraded, 'every signing above the minimum has a grade', [r.signs, r.graded, r.spread]);
ok(r.minNoGrade, 'minimum deals are not graded');
ok(r.grw, 'every grade has a reason');
ok(r.contractGr, 'grade saved on the contract history row');
ok(/[AB]/.test(r.cheap) && r.fair === 'C' || r.fair === 'B', 'bargain grades high, fair price around C', [r.cheap, r.fair]);
ok(/[DF]/.test(r.dear), 'overpay grades D or F', r.dear);
ok(r.minG === null, 'minimum deal: no grade');
ok(r.oldLong && /long deal/.test(r.oldLong.why), 'a 5-year deal for a 33-year-old is flagged', r.oldLong);
ok(r.offProt === 8 && r.offG === null, 'switches off: old paths run');
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
