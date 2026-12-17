// G8.7b: do young 70+ players sign deals ending right before an announced TV jump?  SEED=21 node tools/g8-bet.js [seasons=7]   (BET=0: bets off)
const seed = +process.env.SEED || 21, N = +process.argv[2] || 7, bet = process.env.BET !== '0';
const { run } = require('./load.js')(process.env.SRC || 'src', seed);
const o = JSON.parse(run(`(()=>{ECON.on=true;if(!${bet})CBET.min=9;const L=newLeague({mode:'commish',size:16});L.econ.tv=tvMake(L,L.season+5);
const rec=[],sc=signContract;signContract=function(L2,p,tid,amt,yrs){if(L2.phase.startsWith('off')&&p.ovr>=70&&p.age<=28)rec.push([L2.season,capSeason(L2),yrs,L2.econ.tv.s]);return sc.apply(this,arguments);};
for(let i=0;i<${N};i++){let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);}
return JSON.stringify(rec);})()`));
const by = {}; for (const [S, cs, y, tv] of o) { const k = by[S] = by[S] || { tv, toJump: tv - cs, n: 0, end: 0, y: 0 }; k.n++; k.y += y; if (cs + y - 1 === tv - 1) k.end++; }
const pre = [0, 0], oth = [0, 0];
for (const S in by) { const k = by[S], a = k.toJump >= 1 && k.toJump <= 2 ? pre : oth; a[0] += k.n; a[1] += k.end; console.log(`summer after S${S}: ${k.toJump} to TV jump (S${k.tv}), 70+ <=28 deals ${k.n}, ending at the jump ${k.end}, avg ${(k.y / k.n).toFixed(2)} yr`); }
console.log(`bets ${bet ? 'on' : 'off'}: 2 summers before the jump ${pre[1]}/${pre[0]} end at the jump; other summers ${oth[1]}/${oth[0]}`);
