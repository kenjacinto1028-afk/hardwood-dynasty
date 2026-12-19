// T3 (Dec 19 2026): logs every move of a young core player (age<=26, scout>=85 or OVR>=78): trade, signing, re-sign. Same seed = same league as t3-drought.
// SEED=22 NBA=0 SIZE=16 node tools/t3-moves.js 50 out.json
const fs = require('fs');
const N = +process.argv[2] || 50, OUT = process.argv[3] || 'tools/_t3m.json';
const pre = `L._mv=[];const core=p=>p&&p.age<=26&&((p.scout||0)>=80||p.ovr>=75);L._n={tr:0,sg:0};
const tidOf=id=>{const t=L.teams.find(t=>t.roster.includes(id));return t?t.id:null;};const snap=(ids)=>ids.map(id=>[id,tidOf(id)]);
const log=(how,before,extra)=>{for(const [id,t0] of before){const p=L.players[id];const t1=tidOf(id);if(p&&t1!==t0&&core(p))L._mv.push({s:L.season,ph:L.phase,how,id,from:t0,to:t1,age:p.age,ovr:p.ovr,sc:p.scout||p.pot,dt:p.draft?p.draft.tid:null,...(extra||{})});}};
executeTrade=(f=>function(L2,tr){L._n.tr++;const ids=[...(tr.aGive&&tr.aGive.players||[]),...(tr.bGive&&tr.bGive.players||[])];const b=snap(ids);const r=f.apply(this,arguments);log('trade',b,{st:[L.teams[tr.a].status,L.teams[tr.b].status]});return r;})(executeTrade);
signContract=(f=>function(L2,p,tid,amt,yrs,type){L._n.sg++;const t0=tidOf(p.id),c=core(p),pre=p.contract?p.contract.amt:null;const r=f.apply(this,arguments);if(c&&tid!==t0)L._mv.push({s:L.season,ph:L.phase,how:'sign:'+type,id:p.id,from:t0,to:tid,age:p.age,ovr:p.ovr,sc:p.scout||p.pot,dt:p.draft?p.draft.tid:null,amt});return r;})(signContract);`;
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: process.env.NBA !== '0', size: +process.env.SIZE || 30, seasons: N, log: 'true', pre,
  row: `(()=>{const m=L._mv;L._mv=[];return {n:{...L._n},mv:m,core:L.teams.flatMap(t=>t.roster.map(id=>L.players[id]).filter(core).map(p=>[p.id,t.id,p.age,p.ovr,p.scout||p.pot,p.draft?p.draft.tid:null,p.contract?p.contract.exp:null]))};})()` });
fs.writeFileSync(OUT, JSON.stringify(r.rows));
console.log('seasons ' + r.rows.length + ' -> ' + OUT);
