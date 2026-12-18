// G14 diagnostic: how fast do players of each style decline? SRC=src SEED=21 node tools/g14-diag.js [snap]
// Takes every 27-29 year old (60+) in a saved league, copies him 6 times, runs progressPlayer each summer to 37, groups by style.
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, SNAP = process.argv[2] || 'tools/snap/nba-commish-s10.json.gz';
const { run } = require('./snap.js')(SRC, SEED, SNAP);
console.log(run(`(()=>{const L=SL;NBA_ON=!!L.nba;const st=typeof ageStyle==='function'?p=>ageStyle(p):p=>{const q=structuredClone(p);for(const k of ATH)q[k]=q[k]*0.9;const a=ovr(p)-ovr(q);const sh=(p.tp+p.mid+p.ft)/3,sm=(p.iq+p.pas)/2;return a>=3.2?'ath':sh>=70&&sh-ovr(p)>=0?'sht':sm-ovr(p)>=4?'iq':'mix';};
const G={},peak={};const ps=Object.values(L.players).filter(p=>!p.retired&&!p.prospect&&p.age>=27&&p.age<=29&&p.ovr>=60);
for(const p0 of ps){const s=st(p0);for(let r=0;r<6;r++){const p=structuredClone(p0);const o0=ovr(p);let a=p.age;const row=(G[s]=G[s]||{n:0,d:{}});if(!r)row.n++;
 while(p.age<37){progressPlayer(p,null,L.season);const k=p.age;(row.d[k]=row.d[k]||[]).push(ovr(p)-o0);}}}
const out={};for(const s in G){out[s]={n:G[s].n};for(const k of [30,32,34,36])if(G[s].d[k])out[s]['a'+k]=+(G[s].d[k].reduce((x,y)=>x+y,0)/G[s].d[k].length).toFixed(1);}
return JSON.stringify(out);})()`));
