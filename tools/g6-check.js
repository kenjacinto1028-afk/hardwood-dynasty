// G6: new players need time to gel. Unit checks from the PBL16 snap + an effect check (same matchup, new five vs settled).
// node tools/g6-check.js   (env SEED=21, GAMES=300)
const SEED = +process.env.SEED || 21, GAMES = +process.env.GAMES || 300;
const { run } = require('./snap.js')(process.env.SRC || 'src', SEED, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 const vet=t=>L.teams[t].roster.map(id=>L.players[id]).filter(p=>p.hist&&p.hist.length).sort((a,b)=>b.ovr-a.ovr)[0];
 // summer trade: camp head start
 L.phase='off-fa';const a=vet(0),b=vet(1);executeTrade(L,{a:0,b:1,aGive:{players:[a.id],picks:[]},bGive:{players:[b.id],picks:[]}});
 o.sum=a.gel&&a.gel.t===1?a.gel.p:-1;
 // in-season trade: from 0
 L.phase='regular';L.day=20;const c=vet(2),d=vet(3);executeTrade(L,{a:2,b:3,aGive:{players:[c.id],picks:[]},bGive:{players:[d.id],picks:[]}});
 o.inS=c.gel?c.gel.p:-1;
 // back to an old team: 0.5
 executeTrade(L,{a:3,b:2,aGive:{players:[c.id],picks:[]},bGive:{players:[],picks:[]}});o.back=c.gel?c.gel.p:-1;
 // off switch
 GEL.on=false;const e=vet(4),f=vet(5);executeTrade(L,{a:4,b:5,aGive:{players:[e.id],picks:[]},bGive:{players:[f.id],picks:[]}});o.off=e.gel?1:0;GEL.on=true;
 // speed: mentor vs ego vs plain on the same team
 const t=L.teams[1],base=gelSpeed(L,a,t);o.base=base;
 const men=Object.values(L.players).find(p=>p.pers==='Mentor'&&p.team!==1&&!p.retired);const r0=t.roster.slice();t.roster.push(men.id);o.men=gelSpeed(L,a,t);t.roster=r0.slice();
 const eg=Object.values(L.players).find(p=>isEgo(p)&&p.pers!=='Mentor'&&p.team!==1&&p.id!==a.id&&!p.retired);t.roster.push(eg.id);o.ego=gelSpeed(L,a,t);t.roster=r0.slice();
 o.why=gelWhy(L,a,t).map(x=>x[0]).join(',');o.left=gelLeft(L,a);
 // ticks: 15 played games settle a plain player at speed 1 (summer start 0.35)
 const p0=a.gel.p;gelTick(L,[t],[[a.id,1,30]]);o.step=a.gel.p-p0;gelTick(L,[t],[]);o.sit=a.gel.p-p0-o.step;
 for(let i=0;i<40&&a.gel;i++)gelTick(L,[t],[[a.id,1,30]]);o.done=a.gel?0:1;
 o.ok=1;return JSON.stringify(o);})()`));
console.log(r);
ok(Math.abs(r.sum - 0.35) < 1e-9, 'summer trade starts at camp 0.35');
ok(r.inS === 0, 'in-season trade starts at 0');
ok(r.back === 0.5, 'back to an old team starts at 0.5');
ok(r.off === 0, 'GEL.on=false: no record');
ok(r.men > r.base && r.ego < r.base, 'mentor speeds up, ego slows down');
ok(r.step > 0 && r.sit > 0 && r.sit < r.step, 'played game = full step, sat = part');
ok(r.done === 1, 'settled record removed');
// effect: team 0 at home, N games vs rotating opponents, same seed: settled vs whole roster brand new (p 0) vs half settled (p 0.5)
const eff = {};
for (const gp of [-1, 0, 0.5]) {
  const { run: r2 } = require('./snap.js')(process.env.SRC || 'src', SEED, 'tools/snap/pbl16-commish-s10.json.gz');
  eff[gp] = JSON.parse(r2(`(()=>{const L=SL;L.phase='regular';for(const id of L.teams[0].roster){const p=L.players[id];if(${gp}>=0)p.gel={t:0,p:${gp}};else delete p.gel;}let m=0,pts=0;for(let i=0;i<${GAMES};i++){for(const p of Object.values(L.players))if(p.injury)p.injury=0;const g=playGame(L,0,1+(i%15),false);m+=g.hs-g.as;pts+=g.hs;}return JSON.stringify({margin:+(m/${GAMES}).toFixed(2),pts:+(pts/${GAMES}).toFixed(1)});})()`));
}
console.log('effect (settled / all new / half):', JSON.stringify(eff));
ok(eff[0].margin < eff[-1].margin && eff[0.5].margin < eff[-1].margin + 0.5, 'new roster plays worse than settled');
console.log(`g6-check: ${pass} pass, ${fail} fail`);
