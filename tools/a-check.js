// A7 + A4 + A5 + A8 unit checks (automation switches). node tools/a-check.js
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 o.commish=autoOK(L);
 L.mode='team';L.user=0;const t=L.teams[0];o.phase=L.phase;
 // A7 fill
 const ps=rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr);while(t.roster.length>11)release(L,rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr)[0]);
 o.offFill=autoRoster(L);o.n11=t.roster.length;
 L.autoFill=true;for(const id of (t.twoWay||[]).slice())releaseTwoWay(L,L.players[id]);o.tw0=(t.twoWay||[]).length;
 o.fill=autoRoster(L,'test');o.n13=t.roster.length;o.tw1=(t.twoWay||[]).length;o.log=(L.autoLog||[]).map(x=>x.k);
 o.legal=!userRosterProblem(L);
 // A8 training
 for(const p of rosterOf(L,t))p.focus=null;o.trOff=autoTrainSet(L,true);
 L.autoTrain=true;o.trOn=autoTrainSet(L,true);o.withFocus=rosterOf(L,t).filter(p=>p.focus).length;
 L.autoTrain=false;const q=rosterOf(L,t)[0];q.focus='shoot';q.focusTid=0;trainSync(L,q);o.keepMine=q.focus;
 // A4 big offer
 const top=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr),bot=top[top.length-1],o1=L.teams[1],ob=rosterOf(L,o1).sort((a,b)=>a.ovr-b.ovr)[0];
 const E={players:[],picks:[],cash:0};
 const big={id:'x1',a:1,b:0,aGive:{...E,players:[ob.id]},bGive:{...E,players:[top[0].id]},isNew:true};
 const small={id:'x2',a:1,b:0,aGive:{...E,players:[ob.id]},bGive:{...E,players:[bot.id]},isNew:true};
 o.big=bigOffer(L,big);o.small=bigOffer(L,small);
 // A5 call filter: a scrub for your best player is an F for you
 L.offers=[big,{...big,id:'x3',mkt:1}];L.callFilter=0;o.f0=callScreen(L);
 L.callFilter=1;o.grade=offerGradeMine(L,big);o.f1=callScreen(L);o.left=L.offers.map(x=>x.id);
 // A4 alerts
 L.alerts=[];injAlert(L,top[0],0,12,false);injAlert(L,top[0],0,5,false);injAlert(L,bot,0,20,false);injAlert(L,top[0],0,12,true);
 o.inj=L.alerts.map(a=>a.k+':'+a.games);
 L.alerts=[];L.auto={};autoAlert(L,'inj',top[0],12);o.autoRun=L.alerts.length;delete L.auto;
 return JSON.stringify(o);})()`));
ok(r.commish === false, 'nothing runs in a commissioner league');
ok(r.offFill === 0 && r.n11 === 11, 'fill off: roster stays short', [r.offFill, r.n11]);
ok(r.n13 === 13 && r.log.includes('fill'), 'fill on: roster back to 13 with a staff note', r);
ok(r.tw1 > r.tw0 && r.log.includes('tw'), 'fill on: open two-way slots filled', [r.tw0, r.tw1]);
ok(r.legal, 'roster legal after fill');
ok(r.trOff === 0 && r.trOn > 0 && r.withFocus > 0, 'coach training only when on', [r.trOff, r.trOn, r.withFocus]);
ok(r.keepMine === 'shoot', 'switch off: your own focus is kept');
ok(r.big && !r.small, 'big offer test', [r.big, r.small]);
ok(r.f0 === 0, 'filter off declines nothing');
ok(['D', 'F'].includes(r.grade) && r.f1 === 1 && r.left.join() === 'x3', 'filter on declines a bad call, keeps a shop bid', [r.grade, r.f1, r.left]);
ok(r.inj.join() === 'inj:12', 'injury alert: top-5, 10+ games, regular season only', r.inj);
ok(r.autoRun === 0, 'no alerts during autopilot');
console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
