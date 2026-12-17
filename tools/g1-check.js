// G.4 check: contract talks (counter gap, patience, walk-away, deadline, bluff, loyal discount, leverage) + AI / quote unchanged.
// node tools/g1-check.js   (BASE=<git ref> for the before-G.4 source; default 0ffc161; SKIP_AI=1 skips the commissioner season)
const { execSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const { run } = require('./snap.js')('src', 3, 'tools/snap/nba-team-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, name, info) => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'} ${name}${info != null ? '  ' + JSON.stringify(info) : ''}`); };
const o = JSON.parse(run(`(function(){
const o={},u=SL.user,KG=788,DP=1271;   // Jaka Kosir (re-sign), Desmond Parker (rookie extension)
const fresh=(pid,f)=>{const L=structuredClone(SL),p=L.players[pid],a=agentOf(L,p);if(p.ask==null)setAsk(L,p);p.ask=Math.min(p.ask,30);p.prefY=3;p.tk=null;p.insult=0;p.suitors=0;p.pers='Balanced';p.tr=Object.assign({},p.tr,{loy:50});p.lastTrade=null;if(a){a.rel=50;a.style='fair';a.kind='mid';}if(f)f(L,p,a);return [L,p,a];};
{ const L=structuredClone(SL),ids=Object.values(L.players).filter(p=>!p.retired&&!p.prospect).slice(0,120).map(p=>p.id),qq=()=>ids.map(id=>{const p=L.players[id],r=negotiate(L,id,MINSAL,2,u,p.team===u?'re-sign':'signing',null,{quote:true});return r&&r.quote;}).join(',');o.quotes=qq(); }
const q=(L,p,ty,y)=>negotiate(L,p.id,MINSAL,y,u,ty,null,{quote:true}).quote;
const off=(L,p,ty,amt,y)=>negotiate(L,p.id,amt,y,u,ty,null,{});
{ const [L,p]=fresh(KG),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y),r=off(L,p,'re-sign',r1(fl*0.9),y); o.ctr={floor:fl,counter:r.talk&&r.talk.counter,max:r1(maxForTeam(L,p,u)),talk:r.talk,msg:r.msg}; }
{ const [L,p]=fresh(KG),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y);off(L,p,'re-sign',r1(fl*0.9),y);const r=off(L,p,'re-sign',fl,y);o.floorSigns={fl,ok:r.ok,msg:r.msg}; }
{ const g=k=>{const [L,p]=fresh(KG),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y),g0=talkState(L,p,'re-sign',y)&&p.tk.gap;off(L,p,'re-sign',r1(fl*k),y);return +(p.tk.gap/g0).toFixed(3);}; o.shrink={far:g(0.8),mid:g(0.92),close:g(0.97)}; }
{ const g=s=>{const [L,p]=fresh(KG,(L,p)=>{p.suitors=s;}),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y);talkState(L,p,'re-sign',y);const g0=p.tk.gap;off(L,p,'re-sign',r1(fl*0.97),y);return [+g0.toFixed(3),+(p.tk.gap/g0).toFixed(3),p.tk.pat];}; o.firm={none:g(0),three:g(3)}; }
{ const [L,p,a]=fresh(KG),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y),rs=[];for(let i=0;i<5;i++){const r=off(L,p,'re-sign',r1(fl*0.6),y);rs.push(r.walked?'walk':'ctr');if(r.walked)break;}
  const after=off(L,p,'re-sign',fl,y);o.walk={rs,rel:a.rel,hist:a.hist.slice(-3).map(h=>h.k+h.d),after:[after.ok,after.walked,after.msg],insult:p.insult}; }
{ const y=3,dl=late=>{const [L,p]=fresh(DP),fl=q(L,p,'extension',y);off(L,p,'extension',r1(fl*0.97),y);p.tk.pat=90;const d=p.tk.ddl;if(late)L.day=d+1;const r=off(L,p,'extension',r1(fl*0.97),y);return {d,pat:p.tk.pat,gap:+p.tk.gap.toFixed(4),walked:!!r.walked};};
  const [L2,p2]=fresh(DP),f2=q(L2,p2,'extension',y);off(L2,p2,'extension',r1(f2*0.97),y);p2.tk.pat=45;L2.day=p2.tk.ddl+1;const r3=off(L2,p2,'extension',r1(f2*0.97),y);
  o.ddl={onTime:dl(false),late:dl(true),lowPat:[r3.walked,r3.msg]}; }
{ const b=real=>{let tries=0;for(;tries<200;tries++){const [L,p,a]=fresh(KG,(L,p,a)=>{a.style='tough';a.rel=10;}),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y),r=off(L,p,'re-sign',r1(fl*0.97),y);
    if(!p.tk.bl)continue;p.tk.bl.real=real;const pat=p.tk.pat,rel=a.rel,ask=p.ask,bl=Object.assign({},p.tk.bl),c=callBluff(L,p.id),f=talkState(L,p,'re-sign',y);
    return {tries,bl,pat:[pat,p.tk.pat],rel:[rel,a.rel],ask:[ask,p.ask],gap:p.tk.gap,counter:f&&f.counter,floor:q(L,p,'re-sign',y),msg:c.msg,again:callBluff(L,p.id).ok,signs:off(L,p,'re-sign',f.counter,y).ok};}return {tries};};
  o.bluff={bluff:b(false),real:b(true)}; }
{ const c=f=>{const [L,p]=fresh(KG,f),y=p.prefY||yrsFor(p,p.ask);talkState(L,p,'re-sign',y);p.tk.gap=0;return talkState(L,p,'re-sign',y).counter;};
  const L=SL,p=L.players[KG],yrs=tkYrs(p,u);o.loyal={yrs,base:c(),loyal:c((L,p)=>{p.pers='Loyal';}),pat:(()=>{const [L,p]=fresh(KG),[L2,p2]=fresh(KG,(L,p)=>{p.pers='Loyal';});return [talkState(L,p,'re-sign').pat,talkState(L2,p2,'re-sign').pat];})()};
  o.lev={base:c(),traded:c((L,p)=>{p.lastTrade=L.season*1000+20;}),lastSummer:c((L,p)=>{p.lastTrade=(L.season-1)*1000+900;}),old:c((L,p)=>{p.lastTrade=(L.season-1)*1000+40;})};
  const [L3,p3]=fresh(KG,(L,p)=>{p.lastTrade=L.season*1000+20;});o.lev.gap=[(()=>{const [L,p]=fresh(KG);talkState(L,p,'re-sign');return +p.tk.gap.toFixed(3);})(),(talkState(L3,p3,'re-sign'),+p3.tk.gap.toFixed(3))]; }
{ const [L,p,a]=fresh(KG),y=p.prefY||yrsFor(p,p.ask),fl=q(L,p,'re-sign',y);const r0=a.rel;off(L,p,'re-sign',fl,y);const r1x=a.rel;const [L2,p2,a2]=fresh(KG);off(L2,p2,'re-sign',r1(fl*0.97),y);const c=p2.tk.c;let s=off(L2,p2,'re-sign',r1((fl+c)/2),y);if(!s.ok)s=off(L2,p2,'re-sign',fl,y);
  o.relEv={at0:r1x-r0,haggled:[s.ok,a2.rel-50,(a2.hist||[]).map(h=>h.k),s.msg]}; }
return JSON.stringify(o);})()`));
const c = o.ctr; ok(c.counter > c.floor && c.counter <= c.max, 'counter above floor, at most the max', { floor: c.floor, counter: c.counter, max: c.max });
console.log('   talk:', JSON.stringify(c.talk), '\n   msg:', c.msg);
ok(o.floorSigns.ok, 'offer at the floor signs (after a counter)', o.floorSigns);
ok(o.shrink.close < o.shrink.mid && o.shrink.mid < o.shrink.far, 'gap shrinks more with closer offers', o.shrink);
ok(o.firm.three[1] > o.firm.none[1] && o.firm.three[0] > o.firm.none[0] && o.firm.three[2] < o.firm.none[2], '3+ suitors: bigger gap, holds firm, less patience', o.firm);
ok(o.walk.rs[o.walk.rs.length - 1] === 'walk' && o.walk.after[1] && !o.walk.after[0] && o.walk.insult === 2, 'walks after repeated lowballs, refuses the floor after; insult kept', o.walk);
ok(o.walk.rel === 50 - 3 - 3 - 6, 'relationship: 2 lowballs (-3 each) + walked (-6)', o.walk.hist);
ok(typeof o.ddl.late.d === 'number' && o.ddl.late.d >= 5 && o.ddl.late.d <= 8 && o.ddl.late.pat === o.ddl.onTime.pat - 15 && o.ddl.late.gap > o.ddl.onTime.gap && !o.ddl.late.walked && o.ddl.lowPat[0], 'deadline: past it costs patience + gap; walks under 40', o.ddl);
const B = o.bluff.bluff, Rl = o.bluff.real;
ok(B.bl && B.gap === 0 && B.counter <= B.floor + 0.1 && B.pat[1] === B.pat[0] - 10 && B.rel[1] === B.rel[0] - 2 && B.signs && !B.again, 'bluff called: gap 0, counter = floor, patience -10, rel -2', B);
ok(Rl.bl && Rl.pat[1] === Rl.pat[0] - 25 && Rl.ask[1] > Rl.ask[0] && Rl.rel[1] === Rl.rel[0] - 3, 'real offer called: patience -25, ask up, rel -3', Rl);
const lp = o.loyal.loyal / o.loyal.base; ok(o.loyal.yrs >= 1 && Math.abs(lp - (1 - 0.01 * o.loyal.yrs)) < 0.012 && o.loyal.pat[1] === Math.min(100, o.loyal.pat[0] + 15), 'loyal tenure discount + patience', Object.assign({ ratio: +lp.toFixed(3) }, o.loyal));
ok(Math.abs(o.lev.traded / o.lev.base - 1.05) < 0.01 && Math.abs(o.lev.lastSummer / o.lev.base - 1.05) < 0.01 && o.lev.old === o.lev.base && Math.abs(o.lev.gap[1] - o.lev.gap[0] - 0.02) < 1e-6, 'trade leverage +5% and gap +0.02 (this season / last summer only)', o.lev);
ok(o.relEv.at0 === 3 && o.relEv.haggled[0] && o.relEv.haggled[1] === 1, 'signed at once +3, after haggling +1', o.relEv);
// quotes and AI calls unchanged vs the source before G.4
const BASE = process.env.BASE || '0ffc161', dir = fs.mkdtempSync(path.join(os.tmpdir(), 'g1base-'));
execSync(`git archive ${BASE} src | tar -x -C ${dir}`);
const B0 = require('./snap.js')(dir + '/src', 3, 'tools/snap/nba-team-s10.json.gz');
const q0 = JSON.parse(B0.run(`(function(){const L=structuredClone(SL),u=L.user,ids=Object.values(L.players).filter(p=>!p.retired&&!p.prospect).slice(0,120).map(p=>p.id);return JSON.stringify(ids.map(id=>{const p=L.players[id],r=negotiate(L,id,MINSAL,2,u,p.team===u?'re-sign':'signing',null,{quote:true});return r&&r.quote;}).join(','));})()`));
ok(q0 === o.quotes, 'quotes for your team unchanged (120 players)');
if (!process.env.SKIP_AI) {
  const season = src => require('./snap.js')(src, 21, 'tools/snap/pbl16-commish-s10.json.gz').run(`(()=>{const L=SL;let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
    startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);
    return JSON.stringify({pay:L.teams.map(t=>r1(payroll(L,t))),sign:Object.values(L.players).filter(p=>p.contract).map(p=>p.id+':'+p.team+':'+p.contract.amt+':'+p.contract.yrs).sort().join(','),tx:L.trades.length});})()`);
  const a = JSON.parse(season(dir + '/src')), b = JSON.parse(season('src'));
  ok(JSON.stringify(a) === JSON.stringify(b), 'PBL 16 commissioner season identical (payroll, every contract, trades)', { pay: b.pay.reduce((x, y) => x + y, 0).toFixed(1), contracts: b.sign.split(',').length, trades: b.tx });
}
fs.rmSync(dir, { recursive: true, force: true });
console.log(`${pass}/${pass + fail} pass`);
