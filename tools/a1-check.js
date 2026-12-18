// A1 unit checks (coach runs lineup and minutes). node tools/a1-check.js
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 o.commish=autoLineupOn(L);L.autoLineup=true;o.commishOn=autoLineupFix(L);
 L.mode='team';L.user=0;const t=L.teams[0];
 const top=rosterOf(L,t).slice().sort((a,b)=>b.ovr-a.ovr),five=top.slice(0,5).map(p=>p.id),b5=top.slice(5,10).map(p=>p.id);
 const chart=()=>({q:[0,1,2,3].map(q=>[0,1,2,3].map(b=>(b%2?b5:five).slice()))});
 const reset=()=>{for(const p of top)p.injury=0;t.rotChart=chart();t.manual={starters:five.slice(),order:[],depth:9};L.autoLog=[];};
 // off: nothing changes
 L.autoLineup=false;reset();L.players[five[1]].injury=20;o.off=autoLineupFix(L);o.offKept=!!t.rotChart&&t.manual.starters[1]===five[1];
 // on, short injury: nothing changes
 L.autoLineup=true;reset();L.players[five[1]].injury=3;o.short=autoLineupFix(L);o.shortKept=!!t.rotChart&&t.manual.starters[1]===five[1];
 // on, long injury: chart back to coach, that starter spot back to coach, other picks kept
 reset();L.players[five[1]].injury=20;o.long=autoLineupFix(L);o.chart=t.rotChart;o.st=t.manual.starters.slice();o.depth=t.manual.depth;o.log=L.autoLog.map(x=>x.k+':'+x.t);
 // on, player left: chart back to coach (manual already cleared by removeFromTeam)
 reset();release(L,L.players[b5[0]]);o.gone=autoLineupFix(L);o.goneChart=t.rotChart;o.goneLog=L.autoLog.map(x=>x.t);
 // autopilot: nothing
 reset();L.players[five[2]].injury=20;L.auto={};o.auto=autoLineupFix(L);delete L.auto;
 // rest rule on a back-to-back: your team rests like AI teams when on
 const n0=top.reduce((a,p)=>a+(p.rested||0),0);
 L.autoLineup=false;t.loadMgmt=0;t.rotChart=null;t.manual=null;for(const p of top){p.injury=0;p.lastDay=L.day-1;p.lastMin=36;}
 const py=playedYesterday;let offR=0,onR=0;playedYesterday=()=>true;
 for(let i=0;i<200;i++)buildSide(L,0,true,false);offR=top.reduce((a,p)=>a+(p.rested||0),0)-n0;
 L.autoLineup=true;for(let i=0;i<200;i++)buildSide(L,0,true,false);onR=top.reduce((a,p)=>a+(p.rested||0),0)-n0-offR;
 const yg=top.filter(p=>p.age<30&&!(p.ipt>=2)&&!(p.prone>=L.season-1));o.young=0;if(yg.length){for(const p of top)p.lastMin=30;const y0=yg.reduce((a,p)=>a+(p.rested||0),0);for(let i=0;i<200;i++)buildSide(L,0,true,false);o.young=yg.reduce((a,p)=>a+(p.rested||0),0)-y0;}else o.young=-1;
 L.playoffs=1;let poR0=top.reduce((a,p)=>a+(p.rested||0),0);for(let i=0;i<50;i++)buildSide(L,0,true,true);o.poR=top.reduce((a,p)=>a+(p.rested||0),0)-poR0;
 playedYesterday=py;o.offR=offR;o.onR=onR;
 return JSON.stringify(o);})()`));
ok(r.commish === false && r.commishOn === 0, 'nothing runs in a commissioner league');
ok(r.off === 0 && r.offKept, 'switch off: your chart and starters stay', [r.off, r.offKept]);
ok(r.short === 0 && r.shortKept, 'short injury: nothing changes', [r.short, r.shortKept]);
ok(r.long === 2 && r.chart === null && r.st[1] === null && r.st.filter(x => x != null).length === 4 && r.depth === 9, 'long injury: chart and that starter go back to the coach, other picks kept', r);
ok(r.log.length === 2 && r.log.every(x => x.startsWith('lineup:')), 'one staff note each', r.log);
ok(r.gone === 1 && r.goneChart === null && /left the team/.test(r.goneLog[0]), 'player left: chart back to the coach', r.goneLog);
ok(r.auto === 0, 'nothing during autopilot');
ok(r.offR === 0 && r.onR > 0 && r.young === 0, 'back-to-back rest: none when off; when on only old, injury-prone or worn-out (38+ min) players', [r.offR, r.onR, r.young]);
ok(r.poR === 0, 'no rest in the playoffs', r.poR);
console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
