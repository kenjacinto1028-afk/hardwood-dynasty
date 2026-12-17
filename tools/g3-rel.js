// G.3 check: relationship bump + firm spill, fade, ask effect, traded detection, first call.  node tools/g3-rel.js
const { run } = require('./snap.js')('src', 3, 'tools/snap/nba-team-s10.json.gz');
run('globalThis.L=SL');
console.log(run(`(function(){
const o={};ensureAgents(L);const u=L.user;
const big=L.agents.filter(a=>a.firm!=null&&(L.firms.find(f=>f.id===a.firm)||{}).big);const a=big[0],mate=big.find(x=>x.id!==a.id&&x.firm===a.firm);
a.rel=50;mate.rel=50;agBump(L,a,'test',10,null);o.spill=[a.rel,mate.rel,mate.hist.slice(-1)[0].k];
const p=Object.values(L.players).filter(q=>q.team===u&&!q.retired).sort((x,y)=>y.ovr-x.ovr)[0];const ag=agentOf(L,p);
const quote=()=>negotiate(L,p.id,MINSAL,3,u,'re-sign',null,{quote:true}).quote;
ag.rel=65;const w=quote();ag.rel=10;const c=quote();ag.rel=50;const n=quote();o.ask={warm:w,neutral:n,cold:c,lab:[agRelLabel({rel:65}),agRelLabel({rel:10})]};
ag.rel=90;L.agFade=null;agentOffseason(L);const r1=ag.rel;agentOffseason(L);o.fade=[90,r1,ag.rel];
ag.rel=50;const t=L.teams[u];L.phase='regular';L.day=10;L.agSign=[];agSigned(L,p,u,'signing');o.logged=L.agSign.length;
const other=L.teams.find(x=>x.id!==u).id;p.team=other;L.day=20;agScan(L);o.traded=[ag.rel,ag.hist.slice(-1)[0].k,L.agSign.length];
// first call
L.phase='off-fa';L.faDay=1;L.agFirst=null;L.faEvents=[];L.agents.forEach(x=>x.rel=70);const pc=Object.values(L.players).filter(q=>q.team==null&&!q.retired&&!q.prospect);L.fa=pc.slice(0,60).map(q=>q.id);
L.teams[u].roster.pop();o.dbg=[L.fa.length,L.agents.filter(x=>agRel(x)>=60).length,L.teams[u].roster.length,L.fa.map(id=>L.players[id]).filter(q=>q.agent!=null).length];agFirstCall(L);o.first=L.fa.map(id=>L.players[id]).filter(q=>q.faTalk&&q.faTalk.first).map(q=>q.name+' '+q.faTalk.amt);
const q2=L.fa.map(id=>L.players[id])[0];ag.rel=10;const pp=L.players[L.fa[0]];agentOf(L,pp).rel=10;o.cold=submitFAOffer(L,pp.id,5,2).msg;
return o;})()`));
