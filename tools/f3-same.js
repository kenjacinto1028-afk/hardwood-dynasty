// F3.4: same seed -> same season? Prints a fingerprint of one NBA season (records, champion, trades, top scorers, next-season rosters).
// SRC=src node tools/f3-same.js   (compare the last line before and after a speed change; moving cap off unless ECON=1)
const crypto = require('crypto');
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
const t0 = Date.now();
const r = run(`(()=>{if(typeof ERA!=='undefined')ERA.on=${process.env.G13 !== '0'};if(typeof T1X!=='undefined')T1X.on=${process.env.T1X === '1'};ECON.on=${process.env.ECON === '1'};if(typeof GEL!=='undefined')GEL.on=${process.env.GEL !== '0'};if(typeof TPE!=='undefined'){TPE.on=${process.env.G7 !== '0'};RAMP.on=${process.env.G7 !== '0'};CYR.on=${process.env.G7 !== '0'};}if(typeof AGE_STY!=='undefined')AGE_STY.on=${process.env.G14 !== '0'};if(typeof GROW!=='undefined')GROW.on=${process.env.G11 !== '0'};const L=newLeague({mode:'commish',games:82,nba:true,size:30});let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);
const rec=L.teams.map(t=>t.w+'-'+t.l).join(' ');startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);
const ros=L.teams.map(t=>t.roster.slice().sort((a,b)=>a-b).join(',')).join('|');const tx=(L.trades||L.tradeLog||[]).length;
return JSON.stringify({rec,ros,tx,news:(L.news||[]).length,ovr:Object.values(L.players).reduce((a,p)=>a+p.ovr,0)});})()`);
const o = JSON.parse(r);
console.log('records', o.rec); console.log('trades', o.tx, 'news', o.news, 'ovr sum', o.ovr);
console.log(`time ${((Date.now() - t0) / 1000).toFixed(1)} s  FINGERPRINT ${crypto.createHash('md5').update(r).digest('hex')}`);
