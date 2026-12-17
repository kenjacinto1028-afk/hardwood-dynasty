// TE.5/TE.6 scripted talks. node tools/te-talk.js  (SEED=n, SRC=dir)
// 1) haggle: lowball -> close offer gets a counter -> counter accepted; then lowballs until the GM hangs up.  2) market price on an AI player.  3) leverage ask (see te-lev section).
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 7);
const out = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;while(L.phase==='regular'&&L.day<tradeOpenDay(L)+4&&g++<400)simDay(L);
const mkd=(pl,pk)=>({players:pl,picks:pk});L.user=L.teams.slice().sort((a,b)=>payroll(L,a,capSeason(L))-payroll(L,b,capSeason(L)))[0].id;const o=[],U=L.teams[L.user],say=(t,r)=>o.push(t+'\\n     -> ok='+r.ok+(r.hung?' HUNG':'')+(r.talk?' patience '+r.talk.pat+'/'+r.talk.max+' ratio '+r.talk.ratio:'')+'\\n     '+r.msg+(r.why?'\\n     GM reason: '+r.why:'')+(r.counter?'\\n     COUNTER ['+r.counter.kind+']: give '+describe(L,r.counter.give)+' | get '+describe(L,r.counter.get):''));
const my=rosterOf(L,U).sort((a,b)=>a.ovr-b.ovr), mp=L.picks.filter(k=>k.owner===L.user&&k.s>=L.season).sort((a,b)=>b.rd-a.rd||b.s-a.s);
let T=null,P=null,six=null,extra=null;const DK=diffK(L).trade,rat=(t,g,gt)=>{const v=dealView(L,t,L.user,g,gt,tradeSides(L.user,t.id,g,gt));return v.gain/(v.loss*DK);};
outer:for(const t of L.teams){if(t.id===L.user||noTalk(L,t))continue;for(const p of rosterOf(L,t).filter(x=>x.ovr>=62&&x.ovr<=78&&x.contract&&!(tradeStatus(L,x)&&tradeStatus(L,x).k==='protect')&&!tradeRestricted(L,x)&&!marketFor(L,x.id))){
 for(const q of my.filter(q=>!q.protect&&q.contract&&q.contract.amt>=p.contract.amt*0.6&&q.contract.amt<=p.contract.amt*1.1&&!tradeRestricted(L,q))){for(const xk of [[],[mp[0].id],[mp.find(k=>k.rd===1).id]]){const g=mkd([q.id],xk),gt=mkd([p.id],[]);if(tradeCheck(L,L.user,t.id,g,gt))continue;const r=rat(t,g,gt);if(r>=0.8&&r<0.95){T=t;P=p;six=q;extra=xk;break outer;}}}}}
o.push('GM '+T.abbr+' ('+gmType(L,T)+', '+T.status+') target '+P.name+' ovr '+P.ovr+' age '+P.age);
// 1. lowball: a 2nd for him
say('1. Lowball: our 2nd-round pick for '+P.name,evaluateUserTrade(L,T.id,mkd([],[mp[0].id]),mkd([P.id],[])));
// 2. better: our 6th man for him
let r=evaluateUserTrade(L,T.id,mkd([six.id],extra),mkd([P.id],[]));say('2. Offer '+six.name+' ('+six.ovr+', age '+six.age+')'+(extra.length?' + a pick':'')+' for '+P.name,r);
if(r.counter){const c=evaluateUserTrade(L,T.id,r.counter.give,r.counter.get);say('3. Take his counter as proposed',c);}
// 4. keep lowballing the same call until he hangs up
for(let i=0;i<5;i++){const x=evaluateUserTrade(L,T.id,mkd([],[mp[0].id]),mkd([P.id],[]));say('4.'+(i+1)+' Same lowball again',x);if(x.hung)break;}
const x2=evaluateUserTrade(L,T.id,mkd([six.id],extra),mkd([P.id],[]));say('5. Call back right away with a fair offer',x2);
// market price
return o.join('\\n');})()`);
console.log(out);
// AI calls you: a full team-mode season, offers to the user and their reasons
const o2 = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;const seen=new Set(),rows=[];teCntReset();
const grab=()=>{for(const o of L.offers||[])if(o.isNew&&!seen.has(o.id)){seen.add(o.id);rows.push((L.phase==='regular'?'Day '+L.day:'FA')+' | '+L.teams[o.a].abbr+' offer: '+(o.ask||'')+' They give '+describe(L,o.aGive)+' for '+describe(L,o.bGive)+(o.mkt?' [market bid'+(o.best?', best':'')+']':'')+(o.dump?' [dump]':''));}};
while(L.phase==='regular'&&g++<600){simDay(L);grab();}processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60){faDay(L);grab();}
return JSON.stringify({n:rows.length,rows:rows.slice(0,8),cnt:TE_CNT.offers+" shop "+TE_CNT.shop,mkt:TE_CNT.mkt});})()`);
const j = JSON.parse(o2); console.log(`\n== AI calls you: ${j.n} offers in a season (TE_CNT.offers ${j.cnt}), markets ${JSON.stringify(j.mkt)}`); j.rows.forEach(x => console.log('  - ' + x));
// TE.6 leverage: a player you traded for, one year left: quote with vs without the leverage (+5%), and the talk line
const o3 = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;while(L.phase==='regular'&&L.day<tradeOpenDay(L)+4&&g++<400)simDay(L);
const cs=capSeason(L),p=Object.values(L.players).filter(x=>x.team!=null&&x.team!==L.user&&x.contract&&x.contract.exp===cs&&x.ovr>=62&&x.ovr<=72&&!x.contract.opt&&!tradeRestricted(L,x)).sort((a,b)=>b.ovr-a.ovr)[0];
const from=p.team,pk=L.picks.find(k=>k.owner===L.user&&k.rd===2);executeTrade(L,{a:L.user,b:from,aGive:{players:[],picks:[pk.id]},bGive:{players:[p.id],picks:[]}});
const q=()=>negotiate(L,p.id,p.ask,3,L.user,'re-sign',null,{quote:true});
const a=q();const row={player:p.name+' ovr '+p.ovr+' (traded for from '+L.teams[from].abbr+')',withLev:a.quote,line:a.lev};
const sv=[p.exT,p.lastTrade];p.exT=null;p.lastTrade=null;const b=q();row.without=b.quote;row.pct=Math.round((a.quote/b.quote-1)*1000)/10+'%';
p.exT=sv[0];p.lastTrade=sv[1];const r=negotiate(L,p.id,p.ask*0.8,3,L.user,'re-sign',null,{});row.talkLev=r.talk&&r.talk.lev;
return JSON.stringify(row);})()`);
console.log('\n== leverage ask: ' + o3);
