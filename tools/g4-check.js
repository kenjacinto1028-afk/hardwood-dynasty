// G4 check: coach has a say. Franchise snap, scripted trade / signing / release, ask + leave flow, AI keep lists.
// node tools/g4-check.js [seed=21]   (~1 min)
const seed = +(process.argv[2] || 21), snap = 'tools/snap/nba-team-s10.json.gz';
const { run } = require('./snap.js')('src', seed, snap);
const out = JSON.parse(run(`(()=>{CSAY.on=true;const L=SL,U=L.user,T=L.teams[U],log=[],err=[];let g=0;
  const say=()=>{const s=csOf(L);return {v:s.v,eff:s.eff,band:csBand(s.v).name,ask:s.ask&&s.ask.txt+' ['+s.ask.done+']',low:s.low,out:s.out}};
  while(L.phase==='regular'&&L.day<tradeOpenDay(L)+2&&g++<700)simDay(L);
  log.push(['start',L.phase,L.day,say()]);
  // trade: our 3rd best for an AI team's 3rd best
  const O=L.teams.find(t=>t.id!==U&&t.id!==0&&t.roster.length>=14),pa=rosterOf(L,T).sort((a,b)=>b.ovr-a.ovr)[2],pb=rosterOf(L,O).sort((a,b)=>b.ovr-a.ovr)[2];
  const mk=ids=>({players:ids,picks:[],cash:0,prot:{}});
  try{executeTrade(L,{a:U,b:O.id,aGive:mk([pa.id]),bGive:mk([pb.id])});}catch(e){err.push('trade '+e.stack)}
  log.push(['trade '+pa.name+' '+pa.ovr+' for '+pb.name+' '+pb.ovr,say()]);
  try{const fa=L.fa.map(id=>L.players[id]).sort((a,b)=>b.ovr-a.ovr)[0];signContract(L,fa,U,fa.ask||1,1,'signing');log.push(['sign '+fa.name+' '+fa.ovr,say()]);}catch(e){err.push('sign '+e.stack)}
  try{const r=rosterOf(L,T).sort((a,b)=>b.ovr-a.ovr)[3];release(L,r);log.push(['release '+r.name,say()]);}catch(e){err.push('release '+e.stack)}
  g=0;while(L.phase==='regular'&&L.day<deadlineDay(L)+8&&g++<700){try{simDay(L)}catch(e){err.push('sim '+e.stack);break}}
  log.push(['after deadline',L.day,say(),csOf(L).log.slice(0,4).map(x=>x.d+' '+x.txt)]);
  // checked out: leaks, ask to leave
  csSet(L,csOf(L),20);g=0;const d0=L.day;while(L.phase==='regular'&&L.day<d0+35&&g++<700){simDay(L);if(csOutOpen(L))break}
  const open=csOutOpen(L);log.push(['checked out',L.day,say(),!!open,L.log.filter(x=>/leave|faith|venting|checked out/.test(x.text)).length]);
  let nc=null;if(open){const old=T.coach.name;csLeaveAnswer(L,'go');nc=old+' -> '+T.coach.name+' interim='+T.coach.interim+' owed='+(T.coachOwed||[]).length;}
  // AI side
  const ck=L.teams.filter(t=>t.id!==U&&t.te&&t.te.ck&&t.te.ck.length);teRefresh(L,true);
  const ai=L.teams.filter(t=>t.id!==U&&t.te&&t.te.ck).length,ex=L.teams.find(t=>t.te&&t.te.ckTxt);
  let nan=0;for(const t of L.teams){if(t.cgt!=null&&!(t.cgt>=0))nan++}
  return JSON.stringify({err,log,nc,aiKeep:ai,aiTxt:ex&&ex.te.ckTxt,aiWant:(L.teams.find(t=>t.te&&t.te.wants.some(w=>/coach/.test(w.why)))||{te:{wants:[]}}).te.wants.map(w=>w.why),cgt:L.teams.filter(t=>t.cgt!=null).map(t=>t.abbr+':'+t.cgt).slice(0,8),nan,news:L.log.filter(x=>x.cat==='coach').slice(0,6).map(x=>x.text)});})()`));
console.log(JSON.stringify(out, null, 1));
if (out.err.length || out.nan) { console.error('FAIL'); process.exit(1); }
