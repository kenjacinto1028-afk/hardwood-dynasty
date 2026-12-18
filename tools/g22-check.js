// G22 owner reacts to big moves: checks. node tools/g22-check.js (~1 min). PBL16 save, half a season, then unit cases.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 const T0=L.teams.map(t=>t.owner.trust);
 let g=0;const half=Math.floor(totalDays(L)*0.6);while(L.phase==='regular'&&L.day<half&&g++<400)simDay(L);
 const mv=L.teams.filter(t=>t.owner.mv&&t.owner.mv.s===L.season&&t.owner.mv.list.length);o.teamsMv=mv.length;
 o.kinds=Object.keys(OWNX_CNT);o.gd={};for(const t of mv)for(const x of t.owner.mv.list){const m=x.txt.match(/grade ([A-F])/);if(m)o.gd[m[1]]=(o.gd[m[1]]||0)+1;}o.cnt=Object.assign({},OWNX_CNT);
 o.sums=mv.map(t=>t.owner.mv.sum);o.capOK=L.teams.every(t=>!t.owner.mv||Math.abs(t.owner.mv.sum)<=OWNX.cap);
 o.trades=(L.trades||[]).filter(x=>x.s===L.season).length;
 // unit: a fake F trade for team 0, an A for team 1
 const t0=L.teams[0],t1=L.teams[1];t0.owner.mv=null;t1.owner.mv=null;const a0=t0.owner.trust,a1=t1.owner.trust;
 ownerTradeReact(L,0,1,{players:[t0.roster[0]],picks:[]},{players:[t1.roster[12]],picks:[]},{a:'F',b:'A'});
 o.dF=t0.owner.trust-a0;o.dA=t1.owner.trust-a1;o.txt=t0.owner.mv.list[0].txt;
 // cap
 for(let i=0;i<10;i++)ownerReact(L,t0,-4,'trade','test');o.capped=t0.owner.mv.sum;
 // star asks out
 const t2=L.teams[2],st=rosterOf(L,t2).sort((a,b)=>b.ovr-a.ovr)[0],b2=t2.owner.trust;t2.owner.mv=null;srAsk(L,t2,st);o.dS=t2.owner.trust-b2;
 // big signing grade
 const t3=L.teams[3],p=Object.values(L.players).find(q=>q.team===3);t3.owner.mv=null;const b3=t3.owner.trust;ownerSignReact(L,p,3,0.2*CAP,'F');o.dSign=t3.owner.trust-b3;ownerSignReact(L,p,3,MINSAL,'F');o.minIgn=t3.owner.trust-b3;
 // off
 OWNX.on=false;const b4=t1.owner.trust;ownerReact(L,t1,-5,'x','x');o.off=t1.owner.trust-b4;OWNX.on=true;
 // season end: review records the total
 g=0;while(L.phase!=='season-done'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);}
 startOffseason(L);o.histMv=L.teams.filter(t=>(t.owner.hist.slice(-1)[0]||{}).mv).length;o.nan=L.teams.some(t=>!isFinite(t.owner.trust));
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.teamsMv >= 3, 'owners react during a normal season', [r.teamsMv, r.cnt, r.trades]);
ok(r.capOK, 'season totals within the cap', r.sums);
ok(r.dF < 0 && r.dA > 0, 'F trade costs trust, A trade earns it', [r.dF, r.dA, r.txt]);
ok(r.capped === -12, 'season total capped at 12', r.capped);
ok(r.dS <= -3, 'star asking out costs trust', r.dS);
ok(r.dSign < 0 && r.minIgn === r.dSign, 'big F signing costs trust; a minimum deal is ignored', [r.dSign, r.minIgn]);
ok(r.off === 0, 'switch off: no effect');
ok(r.histMv >= 1, 'season review records the big-move total', r.histMv);
ok(!r.nan, 'trust stays a number');
console.log(fail ? `${fail} FAIL` : `ALL PASS (${pass})`); process.exit(fail ? 1 : 0);
