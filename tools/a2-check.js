// A2 auto re-sign rules checks. node tools/a2-check.js (~1 min). Franchise NBA save, sim to re-signing with the switch on.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/nba-team-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={},t=L.teams[L.user];
 let g=0;while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
 startDraft(L);L.autoDraft=true;while(L.phase==='off-draft'){const s=L.draftOrder[L.draftIdx];if(s.owner===L.user&&autoDraftPick(L))continue;aiDraftPick(L);}
 // off: nothing happens for you
 o.offNull=autoResign(L)===null||L.phase!=='off-resign';
 o.phase=L.phase;o.nList=(L.resign||[]).length;o.nTO=(L.teamOptions||[]).length;
 const snap=JSON.stringify({r:L.resign,to:L.teamOptions,pay:payroll(L,t)});
 L.autoRs=true;L.rsRules={who:'any',age:40,share:35,line:'apron',yrs:5,core:true};
 const pay0=payroll(L,t),list0=(L.resign||[]).slice();const out=autoResign(L);
 o.kept=out.kept.length;o.left=out.left.length;o.fail=out.fail.length;o.fails=out.fail.map(x=>x.why).slice(0,4);o.opts=out.opts.length;
 o.keptOff=out.kept.every(x=>!L.resign.includes(x.pid)&&L.players[x.pid].team===L.user);
 o.payUp=payroll(L,t)>=pay0;o.apron=payNoFloor(L,t,capSeason(L))<=capProj(L,capSeason(L),'apron')+1e-6;
 o.notes=(L.autoLog||[]).filter(x=>x.k==='rs').length;
 o.yrsOK=out.kept.every(x=>x.yrs<=5);o.list0=list0.length;
 // strict rules: starters under 25 at 5% of cap, stay under the cap -> few or none
 const p=Object.values(L.players).find(q=>q.team===L.user&&q.contract);
 L.rsRules={who:'start',age:24,share:5,line:'cap',yrs:2,core:false};
 o.why1=rsRuleWhy(L,t,Object.assign({},p,{age:33}),MINSAL+1,1);o.why2=rsRuleWhy(L,t,Object.assign({},p,{age:20}),0.2*CAP,1);o.why3=rsRuleWhy(L,t,Object.assign({},p,{age:20}),MINSAL+1,12);
 o.whyCore=(L.rsRules.core=true,rsRuleWhy(L,t,Object.assign({},p,{age:33,core:true}),MINSAL+1,12));
 o.nan=L.teams.some(T=>!isFinite(payroll(L,T)));
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.offNull, 'switch off: staff does nothing');
ok(r.phase === 'off-resign' && r.list0 > 0, 're-signing open with expiring players', [r.phase, r.list0, r.nTO]);
ok(r.kept > 0, 'loose rules: staff re-signs players', [r.kept, r.left, r.fail, r.fails]);
ok(r.keptOff, 're-signed players leave the list and stay on the team');
ok(r.notes > 0, 'Staff note in news');
ok(r.payUp && r.apron, 'payroll rises and stays under the hard cap');
ok(r.yrsOK, 'years within the rule');
ok(/older/.test(r.why1), 'age rule', r.why1);
ok(/% of the cap/.test(r.why2), 'cap share rule', r.why2);
ok(/starter/.test(r.why3), 'role rule', r.why3);
ok(r.whyCore === '' || /cap/.test(r.whyCore), 'Core players skip the age / role rules', r.whyCore);
ok(!r.nan, 'payrolls are numbers');
console.log(fail ? `${fail} FAIL` : `ALL PASS (${pass})`); process.exit(fail ? 1 : 0);
