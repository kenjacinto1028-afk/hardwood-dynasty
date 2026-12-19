// T1 long team-building test (Dec 18 2026): N seasons in fast mode (autopilot fast mode, tools/fastrun.js); how GM type, team status and
// coach systems shape roster building. SEED=21 NBA=1 SIZE=30 node tools/t1-teambuild.js [seasons] [out.json]
// Each finished season: per team GM type, status, coach systems, wins, rotation age, stars (75+), best player, 8th man, payroll,
// trades (count, best OVR in minus best OVR out, 45 when none), summer signings (count, money), grudges held, title.
const fs = require('fs');
const N = +process.argv[2] || 25, OUT = process.argv[3] || 'tools/_t1.json';
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: process.env.NBA !== '0', size: +process.env.SIZE || 30, seasons: N, log: 'true', pre: `if(typeof T1X!=='undefined'){T1X.on=${process.env.T1X === '1'};${process.env.T1XB ? 'T1X.wdBar=' + process.env.T1XB + ';' : ''}${process.env.T1XP ? 'T1X.wdPlan=' + process.env.T1XP + ';' : ''}}`,
  row: `(()=>{const S=L.season,win=(s,ph)=>(s===S&&!/^off/.test(ph||''))||(s===S-1&&/^off/.test(ph||''));
   const tr={},sg={};for(const x of L.trades||[]){if(!win(x.s,x.ph))continue;const sides=x.multi?['a','b','c']:['a','b'];for(const k of sides){const t=x[k];const ins=((x[k+'In']||{}).players||[]).map(id=>L.players[id]).filter(Boolean);const outs=sides.filter(o=>o!==k).flatMap(o=>((x[o+'In']||{}).players||[])).map(id=>L.players[id]).filter(p=>p&&(!x.multi||(p.exT&&p.exT.tid===t)));
     const o=tr[t]=tr[t]||{n:0,net:0,pin:0,pout:0};o.n++;o.net+=ins.reduce((a,p)=>Math.max(a,p.ovr),45)-outs.reduce((a,p)=>Math.max(a,p.ovr),45);o.nin=(o.nin||0)+ins.length;o.nout=(o.nout||0)+outs.length;o.pin+=((x[k+'In']||{}).picks||[]).length;o.pout+=sides.filter(q=>q!==k).reduce((a,q)=>a+(((x[q+'In']||{}).picks||[]).length),0)/(x.multi?2:1);}}
   for(const e of L.mv||[]){if(e.kind!=='sign'||!win(e.s,e.ph)||!/^off/.test(e.ph||''))continue;const o=sg[e.tids[0]]=sg[e.tids[0]]||{n:0,amt:0};o.n++;o.amt+=e.amt||0;}
   const champ=L.po?L.po.champion:null;
   return {champ,teams:L.teams.map(t=>{const ro=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr),rot=rotationOf(L,t).slice(0,8);return {id:t.id,gm:gmType(L,t),grd:(foOf(L,t)||{}).grd||0,st:t.status,mode:t.mode,off:t.coach?t.coach.off:'',def:t.coach?t.coach.def:'',w:t.w,l:t.l,
     age:+(rot.reduce((a,p)=>a+p.age,0)/Math.max(1,rot.length)).toFixed(1),stars:ro.filter(p=>p.ovr>=75).length,top:ro[0]?ro[0].ovr:0,d8:ro[7]?ro[7].ovr:0,pay:Math.round(payroll(L,t)*10)/10,
     tr:tr[t.id]||{n:0,net:0,pin:0,pout:0},sg:sg[t.id]||{n:0,amt:0},grudge:Object.values(t.grudge||{}).filter(g=>g.v>0).length};})};})()` });
fs.writeFileSync(OUT, JSON.stringify(r.rows));
console.log('seasons ' + r.rows.length + ', ' + (r.rows.length ? (r.rows[r.rows.length - 1].ms / 60000).toFixed(1) : 0) + ' min -> ' + OUT);
