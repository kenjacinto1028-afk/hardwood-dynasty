// T3 drought diagnosis (Dec 19 2026): like t2-parity but stores per-team detail each season (status, GM, roster strength, age, young core, payroll, picks).
// SEED=22 NBA=0 SIZE=16 node tools/t3-drought.js 50 out.json
const fs = require('fs');
const N = +process.argv[2] || 50, OUT = process.argv[3] || 'tools/_t3.json';
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: process.env.NBA !== '0', size: +process.env.SIZE || 30, seasons: N, log: 'true',
  row: `(()=>{const po=new Set();if(L.po)L.po.rounds.forEach((r,i)=>{if(isPlayin(L,i))return;for(const s of r){po.add(s.hi);po.add(s.lo);}});
   const cs=L.season;
   return {champ:L.po?L.po.champion:null,po:[...po],cap:Math.round(CAP),lg:Math.round(L.lgOvr||0),
    T:L.teams.map(t=>{const ps=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr);const top=ps.slice(0,8);const avg=a=>a.length?Math.round(a.reduce((x,p)=>x+p.ovr,0)/a.length*10)/10:0;
      const yg=ps.filter(p=>p.age<=24&&((p.scout||0)>=70||p.ovr>=65));
      const pk=(L.picks||[]).filter(k=>k.rd===1&&k.s>cs&&k.s<=cs+3);
      return {w:t.w,l:t.l,st:t.status,gm:gmType(L,t),gmn:t.gm?t.gm.name:null,ngm:t.newGM,lr:t.lowRun||0,coach:t.coach?t.coach.name:null,
       o1:ps[0]?ps[0].ovr:0,a1:ps[0]?ps[0].age:0,top3:avg(ps.slice(0,3)),top8:avg(top),age5:Math.round(ps.slice(0,5).reduce((x,p)=>x+p.age,0)/5*10)/10,
       yg:yg.length,ybest:Math.max(0,...yg.map(p=>p.scout||p.pot||0)),pay:Math.round(payroll(L,t,cs)),own1:pk.filter(k=>k.owner===t.id).length,gave1:pk.filter(k=>k.orig===t.id&&k.owner!==t.id).length,
       mkt:t.market,tr:t.owner&&t.owner.trust!=null?Math.round(t.owner.trust):null,rk:t.pwRank,ids:ps.slice(0,3).map(p=>p.id)};})};})()` });
fs.writeFileSync(OUT, JSON.stringify(r.rows));
console.log('seasons ' + r.rows.length + ' -> ' + OUT);
