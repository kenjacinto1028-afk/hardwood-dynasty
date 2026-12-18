// G11 diag: growth factor spread for players 23 and under after one regular season. node tools/g11-diag.js
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 3);
console.log(run(`(()=>{const L=newLeague({mode:'commish',size:16,games:82});let g=0;while(L.phase==='regular'&&g++<400)simDay(L);
const ys=active(L).filter(p=>p.team!=null&&p.age<=23).map(p=>growthRead(L,p));
const q=a=>{a=a.slice().sort((x,y)=>x-y);return [a[0],a[a.length>>2],a[a.length>>1],a[3*a.length>>2],a[a.length-1]].map(x=>+x.toFixed(3));};
return JSON.stringify({n:ys.length,gap:q(ys.map(x=>x.gap)),k:q(ys.map(x=>x.k)),meanK:+(ys.reduce((a,x)=>a+x.k,0)/ys.length).toFixed(3),starters:ys.filter(x=>x.starter).length,mpg:q(ys.map(x=>x.mpg)),good:ys.filter(x=>x.gap>=3).length,poor:ys.filter(x=>x.gap<=-3).length});})()`));
