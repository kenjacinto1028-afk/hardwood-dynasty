// G14 diagnostic: how fast does each aging type decline? SRC=src SEED=21 AGS=1|0 node tools/g14-diag.js [snap]
// Takes every 27-29 year old (60+) in a saved league, copies him 6 times, runs progressPlayer each summer to 37, groups by aging type.
// Prints the average overall change from the start at 30 / 32 / 34 / 36, and the all-player average (should barely move between on and off).
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, SNAP = process.argv[2] || 'tools/snap/nba-commish-s10.json.gz', ON = process.env.AGS !== '0';
const { run } = require('./snap.js')(SRC, SEED, SNAP);
console.log(run(`(()=>{const L=SL;NBA_ON=!!L.nba;AGE_STY.on=${ON};
const G={all:{n:0,d:{}}};const ps=Object.values(L.players).filter(p=>!p.retired&&!p.prospect&&p.age>=26&&p.age<=30&&p.ovr>=55);
for(const p0 of ps){delete p0.ags;const s=ageStyleRead(p0);for(let r=0;r<10;r++){const p=structuredClone(p0);const o0=ovr(p);const row=(G[s]=G[s]||{n:0,d:{}});if(!r){row.n++;G.all.n++;}
 while(p.age<37){progressPlayer(p,null,L.season);const k=p.age;(row.d[k]=row.d[k]||[]).push(ovr(p)-o0);(G.all.d[k]=G.all.d[k]||[]).push(ovr(p)-o0);}}}
const out={};for(const s in G){out[s]={n:G[s].n};for(const k of [30,32,34,36])if(G[s].d[k])out[s]['a'+k]=+(G[s].d[k].reduce((x,y)=>x+y,0)/G[s].d[k].length).toFixed(1);}
return JSON.stringify(out);})()`));
