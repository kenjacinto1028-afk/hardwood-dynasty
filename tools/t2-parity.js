// T2 50-season parity check (Dec 18 2026): N seasons in fast mode (autopilot fast mode, tools/fastrun.js). Do dynasties rise and fall?
// SEED=21 NBA=1 SIZE=30 node tools/t2-parity.js [seasons] [out.json]; then node tools/t2-report.js out.json
const fs = require('fs');
const N = +process.argv[2] || 50, OUT = process.argv[3] || 'tools/_t2.json';
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: process.env.NBA !== '0', size: +process.env.SIZE || 30, seasons: N, log: 'true', pre: `if(typeof T1X!=='undefined')T1X.on=${process.env.T1X === '1'};`,
  row: `(()=>{const po=new Set(),fin=[];if(L.po)L.po.rounds.forEach((r,i)=>{if(isPlayin(L,i))return;for(const s of r){po.add(s.hi);po.add(s.lo);}});
   const last=L.po&&L.po.rounds.length?L.po.rounds[L.po.rounds.length-1][0]:null;
   return {champ:L.po?L.po.champion:null,ru:last?(last.winner===last.hi?last.lo:last.hi):null,w:L.teams.map(t=>t.w),l:L.teams.map(t=>t.l),po:[...po],top:Math.max(...L.teams.map(t=>rosterOf(L,t).reduce((a,p)=>Math.max(a,p.ovr),0))),pay:L.teams.map(t=>Math.round(payroll(L,t))),pay0:L.teams.map(t=>Math.round(payroll(L,t,L.season))),cap:Math.round(CAP),nr:L.teams.map(t=>rosterOf(L,t).length),gm:L.teams.map(t=>gmType(L,t)),st:L.teams.map(t=>t.status),era:L.era?L.era.k:null};})()` });
fs.writeFileSync(OUT, JSON.stringify(r.rows));
console.log('seasons ' + r.rows.length + ', ' + (r.rows.length ? (r.rows[r.rows.length - 1].ms / 60000).toFixed(1) : 0) + ' min -> ' + OUT);
