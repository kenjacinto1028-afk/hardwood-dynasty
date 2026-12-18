// A6 weekly digest unit checks. node tools/a6-check.js
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 o.commish=dgOn(L);
 L.mode='team';L.user=0;const t=L.teams[0];
 if(L.phase!=='regular'){ for(let i=0;i<400&&L.phase!=='regular';i++){ if(L.phase==='off-fa'){faDay(L);continue;} if(L.phase==='preseason'||L.phase==='off-done'){startNewSeason(L);continue;} break; } }
 o.phase=L.phase;
 o.offSwitch=dgOn(L); L.digest=true; o.onSwitch=dgOn(L);
 const b=dgReset(L); o.b0=[b.day,b.g];
 o.due0=dgDue(L);
 for(let i=0;i<7;i++) simDay(L);
 o.due7=dgDue(L);
 const d=dgData(L); o.d={games:d.games,w:d.w,l:d.l,rec:d.rec,from:d.from,to:d.to,news:d.news.length,coach:!!d.coach};
 o.wl=d.w+d.l===d.games && d.games>0;
 // a fake new injury shows as new; healing shows as back
 const p=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr)[0]; dgReset(L);
 p.injury=12; p.injName='Test sprain'; p.injuries.push({s:L.season,games:12,name:'Test sprain'});
 o.injNew=dgData(L).injNew.map(x=>x.pid===p.id); 
 dgReset(L); p.injury=0; o.injBack=dgData(L).injBack.some(x=>x.pid===p.id);
 // staff move and turned-down call counted since the last digest
 dgReset(L); autoNote(L,'test move','fill'); autoNote(L,'turned down a call','call'); const d2=dgData(L); o.staff=d2.staff; o.calls=d2.calls;
 // offers listed with big tag
 const E={players:[],picks:[],cash:0},top=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr),ob=rosterOf(L,L.teams[1]).sort((a,b)=>a.ovr-b.ovr)[0];
 L.offers=[{id:'x1',a:1,b:0,aGive:{...E,players:[ob.id]},bGive:{...E,players:[top[0].id]},isNew:true}];
 o.offers=dgData(L).offers.map(x=>[x.tid,x.big]);
 // season change resets the baseline
 L.dg.s=L.season-1; o.reset=dgBase(L).s===L.season;
 L.auto={}; o.autoRun=dgOn(L); delete L.auto;
 return JSON.stringify(o);})()`));
ok(r.commish === false, 'digest never runs in a commissioner league');
ok(r.phase === 'regular', 'test reached the regular season', r.phase);
ok(!r.offSwitch && r.onSwitch, 'switch off / on');
ok(!r.due0 && r.due7, 'due after 7 days, not before', [r.due0, r.due7]);
ok(r.wl, 'results add up', r.d);
ok(r.injNew.length === 1 && r.injNew[0], 'new injury listed', r.injNew);
ok(r.injBack, 'player back from injury listed');
ok(r.staff.length === 1 && r.calls === 1, 'staff moves and turned-down calls', [r.staff, r.calls]);
ok(r.offers.length === 1 && r.offers[0][1] === true, 'offer listed with big tag', r.offers);
ok(r.reset, 'new season resets the baseline');
ok(r.autoRun === false, 'off while autopilot runs your team');
console.log(`\n${pass}/${pass + fail} passed`); if (fail) process.exit(1);
