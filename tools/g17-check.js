// G17 GM career offers + G23 coach mode trust checks. node tools/g17-check.js (~30 s)
const fs = require('fs');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
{ // G17 on the NBA franchise save
  const { run } = require('./snap.js')(process.env.SRC || 'src', 21, 'tools/snap/nba-team-s10.json.gz');
  const r = JSON.parse(run(`(()=>{const L=SL,o={},u0=L.user;
   const rank=L.teams.map(t=>t.id).sort((a,b)=>teamStrength(L,L.teams[b])-teamStrength(L,L.teams[a]));o.mine=rank.indexOf(u0);
   const better=rank.filter(id=>id!==u0).slice(0,3),worse=rank.filter(id=>id!==u0).slice(-2);
   const rep0=gmRep;gmRep=()=>20;L.openings=better.concat(worse);o.low=gmPoach(L).length;
   gmRep=()=>60;o.mid=gmPoach(L).map(x=>x.rank);o.midBetter=L.gmOffers.every(x=>x.rank-1<o.mine);o.max=L.gmOffers.length<=GMC.max;
   gmRep=()=>85;o.hi=gmPoach(L).length;
   o.news=L.log.slice(0,8).some(e=>/GM job/.test(e.text));
   const tid=L.gmOffers[0].tid,st0=L.me.stints.length;const err=gmSwitch(L,tid);
   o.err=err;o.user=L.user===tid;o.oldGM=!!L.teams[u0].gm;o.stints=[st0,L.me.stints.length,L.me.stints[st0-1].to!=null];o.offers=(L.gmOffers||[]).length;o.jobless=L.jobless;
   gmRep=rep0;L.openings=[better[0]];gmPoach(L);o.stayN=L.gmOffers.length;const tr0=L.teams[L.user].owner.trust;gmStay(L);o.stay=[L.gmOffers.length,L.teams[L.user].owner.trust-tr0];
   L.openings=[better[1]];GMC.on=false;o.off=gmPoach(L).length;GMC.on=true;
   return JSON.stringify(o);})()`));
  console.log(JSON.stringify(r));
  ok(r.low === 0, 'low reputation: no calls');
  ok(r.mid.length > 0 && r.midBetter && r.max, 'reputation 60: only teams with a stronger roster call, at most 2', r.mid);
  ok(r.hi >= r.mid.length, 'reputation 85: any opening can call', r.hi);
  ok(r.news, 'news line for the offers');
  ok(r.err === null && r.user && r.oldGM && !r.jobless, 'take the job: you move, your old team hires a GM', r);
  ok(r.stints[1] === r.stints[0] + 1 && r.stints[2], 'career stints updated', r.stints);
  ok(r.offers === 0, 'offers cleared after the move');
  ok(r.stay[0] === 0, 'stay clears offers (owner likes it when G22 is on)', [r.stayN, r.stay]);
  ok(r.off === 0, 'switch off: no offers');
}
{ // G23 coach mode on the PBL save
  const o = require('./snap.js')(process.env.SRC || 'src', 21, 'tools/snap/pbl16-commish-s10.json.gz');
  o.run(fs.readFileSync((process.env.SRC || 'src') + '/coach-mode.js', 'utf8'));
  const r = JSON.parse(o.run(`(()=>{const L=SL,o={};cmBegin(L,2,'Me');const t=L.teams[2];
   const top=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr),keep=[top[1].id,top[3].id];for(const id of keep){const p=L.players[id];p.morale=70;p.tradeReq=null;}cmSetKeep(L,keep);o.keep=L.cm.keep.length;L.user=null;
   t.cgt=90;refreshTradeStatus(L);o.protHi=keep.filter(id=>(t.tstat[id]||{}).k==='protect').length;o.kHi=cmGmK(L,t);
   t.tstat[keep[0]]={k:'block',why:'test'};tePlan(L,t);const s1=(t.te.sells||[]).find(x=>x.pid===keep[0]);o.sellHi=s1?s1.w:null;
   t.cgt=20;refreshTradeStatus(L);o.protLo=keep.filter(id=>(t.tstat[id]||{}).k==='protect'&&(t.tstat[id].why||'').includes('coach')).length;o.kLo=cmGmK(L,t);
   t.tstat[keep[0]]={k:'block',why:'test'};tePlan(L,t);const s2=(t.te.sells||[]).find(x=>x.pid===keep[0]);o.sellLo=s2?s2.w:null;
   const key=Object.keys(teamNeeds(L,t))[0];t.cgt=80;const g0=t.cgt;L.user=2;cmSetAsk(L,key,key);L.user=null;o.askCost=t.cgt-g0;tePlan(L,t);o.wantAsk=(t.te.wants||[]).some(w=>w.key===key&&/asked for/.test(w.why));
   t.cgt=20;tePlan(L,t);o.wantAskLo=(t.te.wants||[]).some(w=>/asked for/.test(w.why));
   L.cm.yt=60;cmTradeSeen(L,2,[keep[1]],[]);o.yt=L.cm.yt;o.keepAfter=L.cm.keep.length;
   L.phase='regular';L.day=14;t.cgt=60;cmTrustWeek(L);o.week=t.cgt;
   return JSON.stringify(o);})()`));
  console.log(JSON.stringify(r));
  ok(r.keep === 2, 'keep list set');
  ok(r.protHi === 2 && r.kHi === 1, 'high GM trust: keep list protected from trades', [r.protHi, r.kHi]);
  ok(r.protLo === 0 && r.kLo === 0, 'low GM trust: keep list ignored', [r.protLo, r.kLo]);
  ok(r.sellHi != null && r.sellLo != null && r.sellHi < r.sellLo, 'keep-list player sold less when trust is high', [r.sellHi, r.sellLo]);
  ok(r.askCost < 0 && r.wantAsk, 'a request costs a little trust and shows in the GM plan', r.askCost);
  ok(!r.wantAskLo, 'low trust: request ignored');
  ok(r.yt < 60 && r.keepAfter === 1, 'trading a keep-list player cuts your trust in the GM', [r.yt, r.keepAfter]);
  ok(r.week != null && isFinite(r.week), 'weekly trust update follows job security', r.week);
}
console.log(fail ? `${fail} FAIL` : `ALL PASS (${pass})`); process.exit(fail ? 1 : 0);
