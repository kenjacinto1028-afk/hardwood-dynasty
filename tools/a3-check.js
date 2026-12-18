// A3 + A9 unit checks (draft board autopilot + free agent shortlist). node tools/a3-check.js  (~40 s)
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 L.autoDraft=true;L.faList=true;o.commish=autoDraftOn(L)||faListOn(L);L.autoDraft=false;L.faList=false;
 L.mode='team';L.user=0;const t=L.teams[0];
 let g=0;while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
 t.twoWay=(t.twoWay||[]).slice(0,1);
 startDraft(L);const S=L.season;
 // make sure we own a 1st and a 2nd
 o.mine=L.draftOrder.filter(s=>s.owner===0).map(s=>s.rd+'-'+s.no);
 while(L.draftOrder[L.draftIdx].owner!==0)aiDraftPick(L);
 o.offPick=autoDraftPick(L);
 L.autoDraft=true;L.autoLog=[];o.match=[];o.custom=null;let first=true;
 while(L.phase==='off-draft'){const s=L.draftOrder[L.draftIdx];
   if(s.owner!==0){aiDraftPick(L);continue;}
   if(first){first=false;const b=draftBoard(L,0,S).map(p=>p.id);L.myBoard={[S]:[b[3],b[0],b[1],b[2]].concat(b.slice(4))};o.custom=b[3];}
   const exp=draftBoard(L,0,S)[0].id;autoDraftPick(L);o.match.push(s.pid===exp);
   if(o.custom!=null&&o.customGot==null)o.customGot=s.pid;}
 o.notes=L.autoLog.map(x=>x.k+':'+x.t);o.phase=L.phase;o.r2=(L.r2Pending||[]).length;
 o.drafted=L.draftOrder.filter(s=>s.owner===0).map(s=>{const p=L.players[s.pid];return {rd:s.rd,team:p.team,tw:(t.twoWay||[]).includes(p.id),fa:L.fa.includes(p.id)};});
 // A9 shortlist
 o.faShort0=!!L.faShort;
 L.faList=true;const a=faShortBuild(L,true),b=faShortlist(L);
 o.n=a.list.length;o.same=JSON.stringify(a.list)===JSON.stringify(b);o.inFA=a.list.every(x=>L.fa.includes(x.pid));
 o.mid=a.list.filter(x=>/mid-level/.test(x.cap||'')).length;o.err=a.list.map(x=>Math.abs(x.read-L.players[x.pid].ovr));
 o.note=L.autoLog[0]&&L.autoLog[0].k;o.now=!!faShortNow(L);
 const pool=L.fa.map(id=>L.players[id]).filter(p=>p&&!p.prospect&&!hiddenFor(L,p));
 const mae=r=>{t.scout.rating=r;return pool.reduce((s,p)=>s+Math.abs(dirOvrRead(L,t,p)-p.ovr),0)/pool.length;};
 const r0=t.scout.rating;o.mae90=mae(90);o.mae45=mae(45);t.scout.rating=r0;
 L.auto={};o.autoOff=faShortBuild(L)===null&&!autoDraftOn(L);delete L.auto;
 return JSON.stringify(o);})()`));
ok(!r.commish, 'nothing runs in a commissioner league');
ok(r.mine.some(x => x.startsWith('1-')) && r.mine.some(x => x.startsWith('2-')), 'test team owns a 1st and a 2nd', r.mine);
ok(r.offPick === false, 'switch off: staff does not pick');
ok(r.match.length >= 2 && r.match.every(Boolean), 'each pick = top of your board (same as Auto-pick)', r.match);
ok(r.customGot === r.custom, 'your custom board order wins', [r.custom, r.customGot]);
ok(r.notes.filter(x => /^draft:drafted/.test(x)).length === r.match.length, 'one staff note per pick', r.notes);
ok(r.phase === 'off-resign' && r.r2 === 0 && r.notes.some(x => /after the draft/.test(x)), 'after the draft: staff settled every pick, no popup left', [r.phase, r.r2]);
ok(r.drafted.filter(x => x.rd === 1).every(x => x.team === 0), '1st-rounders signed', r.drafted);
ok(r.drafted.filter(x => x.rd === 2).every(x => x.team === 0 || x.tw || x.fa), '2nd-rounders: signed, two-way or let go', r.drafted);
ok(!r.faShort0, 'shortlist switch off: no list');
ok(r.n > 0 && r.n <= 10 && r.inFA && r.mid <= 2, 'shortlist: up to 10 free agents, at most 2 mid-level', [r.n, r.mid]);
ok(r.same, 'shortlist is the same when built twice (no random numbers)');
ok(r.err.every(e => e <= 6) && r.note === 'fa' && r.now, 'director read within 6; one staff note; shown now', r.err);
ok(r.mae90 < r.mae45, 'a better director reads free agents closer to the truth', [r.mae90.toFixed(2), r.mae45.toFixed(2)]);
ok(r.autoOff, 'nothing during autopilot');
console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
