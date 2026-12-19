// G15 + G21 living storylines and All-Star snubs: checks. node tools/g15-check.js (~2 min). PBL16 save: one season to the next season's start, then unit cases.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);
 const AS=L.allStarHist[L.season];o.snubs=AS&&AS.snubs?AS.snubs.length:-1;o.snubNews=L.log.filter(x=>x.k==='snub').length;
 o.snubOK=!AS||!AS.snubs||AS.snubs.every(x=>{const p=L.players[x.pid];return p&&!AS.rosters[x.conf].starters.includes(x.pid)&&!AS.rosters[x.conf].reserves.includes(x.pid);});
 o.snubFeed=(L.feed||[]).filter(x=>x.ev==='snub').length;o.snubTxt=(L.log.find(x=>x.k==='snub')||{}).text||'';
 o.mid=STX_CNT.mid;o.ret=STX_CNT.ret;o.retNews=L.log.filter(x=>x.k==='return').length;o.th0=L.story?L.story.th.map(x=>x.k):[];
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 o.exF=Object.values(L.players).filter(p=>p.exF&&p.exF.s===L.season).length;
 startNewSeason(L);
 o.th1=L.story.th.map(x=>x.k);o.titles=L.story.th.map(x=>storyTitle(L,x)+' :: '+storyStatus(L,x));
 const last=(L.storyHist||{})[L.season-1]||[];o.ends=last.map(x=>x.t+' :: '+x.r);
 // unit: stxStart picks up a 72+ arrival and a team of new faces
 o.newKinds=o.th1.filter(k=>['newhome','askout','gel','capbet'].includes(k));
 // unit: press topical question for a star who asked out
 L.user=0;L.mode='team';const t=L.teams[0];const star=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr)[0];
 L.phase='regular';L.day=10;L.press=null;star.tradeReq=L.season;star.sreq={s:L.season,tid:t.id,at:0,teams:[],wk:2};
 const P=pressTrigger(L,'streakL',{n:5});o.pq=P?P.qs.map(q=>q.k):[];o.pqTxt=P?pressText(P.qs[1]):'';
 const a=P?answerPress(L,1,'humble'):null;o.quote=a?a.quote:'';
 // unit: former team
 const q=rosterOf(L,L.teams[1])[0];q.exF={tid:2,s:L.season};o.former=stxFormer(L,q,2);o.notFormer=stxFormer(L,q,3);
 // unit: mid-season trade request adds a storyline with news
 const n0=L.story.th.length;delete star.sreq;stxAsk(L,t,star);o.midAdd=L.story.th.length-n0;
 return JSON.stringify(o);})()`));
ok(r.snubs >= 0 && r.snubs <= 4, 'snubs 0-4 per All-Star Game', r.snubs);
ok(r.snubs === r.snubNews, 'one news line per snub', [r.snubs, r.snubNews]);
ok(r.snubOK, 'snubs were not picked');
ok(r.snubs === 0 || r.snubFeed >= r.snubs * 2, 'snub feed posts', r.snubFeed);
console.log('  snub: ' + r.snubTxt);
ok(r.exF > 0, 'free agency exits remembered (exF)', r.exF);
ok(r.newKinds.length >= 1, 'new storyline kinds at season start', r.th1);
r.titles.forEach(x => console.log('  ' + x));
ok(r.ends.length >= 3, 'last season wrapped up', r.ends.length);
r.ends.forEach(x => console.log('  end: ' + x));
ok(r.pq[1] === 'press.q.sreq', 'press asks about the trade request', r.pq);
ok(/\S/.test(r.pqTxt) && !/\{/.test(r.pqTxt + r.quote), 'press text filled', [r.pqTxt, r.quote]);
ok(r.former === 'left' && r.notFormer === null, 'former team check', [r.former, r.notFormer]);
ok(r.midAdd === 1, 'mid-season trade request adds a storyline');
console.log('  return games ' + r.ret + ' (news ' + r.retNews + '), mid-season storylines ' + r.mid);
console.log(pass + ' pass, ' + fail + ' fail');
