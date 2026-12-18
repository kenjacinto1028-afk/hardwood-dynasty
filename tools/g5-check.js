// G5 check: quiet vs public shopping. From the franchise save, shop the same 2 players 3 ways (off / quiet / public),
// sim to the trade deadline, and compare offers, bidders, leaks, mood, price and total league trades.
// node tools/g5-check.js [seeds=21,22]   (~1 min a run)
const seeds = (process.argv[2] || '21,22').split(',').map(Number), snap = 'tools/snap/nba-team-s10.json.gz';
const rows = [];
for (const seed of seeds) for (const mode of ['off', 'quiet', 'public']) {
  const { run } = require('./snap.js')('src', seed, snap);
  const r = JSON.parse(run(`(()=>{const L=SL;teCntReset();for(const k in SHOP_CNT)SHOP_CNT[k]=0;const S=L.season;let g=0;
  while(L.phase==='regular'&&L.day<tradeOpenDay(L)+3&&g++<700)simDay(L);
  const U=L.teams[L.user],pick=rosterOf(L,U).filter(p=>!p.protect&&!p.hardship&&!tradeRestricted(L,p)&&p.ovr>=66&&p.ovr<=79).sort((a,b)=>b.ovr-a.ovr).slice(1,3);
  const mode='${mode}';for(const p of pick)if(mode!=='off')shopStart(L,p,mode);
  const ids=new Set(pick.map(p=>p.id)),seen=new Set(),from=new Set(),best=[];let mood=0,md=0;L.pauseOffers=false;
  g=0;while(L.phase==='regular'&&L.day<deadlineDay(L)&&g++<700){simDay(L);for(const o of L.offers||[])if(o.b===L.user&&o.bGive.players.some(id=>ids.has(id))&&!seen.has(o.id||JSON.stringify(o.aGive))){seen.add(o.id||JSON.stringify(o.aGive));from.add(o.a);best.push(assetsValue(L,U,o.aGive,false));}
   for(const p of pick){mood+=p.morale==null?60:p.morale;md++;} L.offers=(L.offers||[]).filter(o=>!o.bGive.players.some(id=>ids.has(id)));}
  const tr=L.trades.filter(x=>x.s===S),mk=(L.tmk&&L.tmk.list||[]).filter(m=>m.user&&ids.has(m.pid));
  return JSON.stringify({offers:seen.size,teams:from.size,avgOfferV:best.length?+(best.reduce((a,b)=>a+b,0)/best.length).toFixed(1):0,bids:mk.reduce((a,m)=>a+m.bids.length,0),markets:mk.length,
   leaks:SHOP_CNT.leak,mood:+(mood/Math.max(1,md)).toFixed(1),leagueTrades:tr.length,userTrades:tr.filter(x=>x.a===L.user||x.b===L.user).length,players:pick.map(p=>p.name+' '+p.ovr).join(', ')});})()`));
  rows.push({ seed, mode, ...r }); console.error(seed, mode, JSON.stringify(r));
}
console.log('seed mode   offers teams avgV  bids leaks mood  leagueTrades');
for (const r of rows) console.log(`${r.seed}   ${r.mode.padEnd(7)}${String(r.offers).padStart(6)}${String(r.teams).padStart(6)}${String(r.avgOfferV).padStart(6)}${String(r.bids).padStart(6)}${String(r.leaks).padStart(6)}${String(r.mood).padStart(6)}${String(r.leagueTrades).padStart(8)}`);
