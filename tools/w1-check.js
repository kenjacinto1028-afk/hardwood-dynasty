// W1 wishlist check: follow a few stars/superstars over N seasons: their wishlists, what their teams did, mood and trade requests.
// node tools/w1-check.js [snap] [seasons]   (SEED=21 default)
const snap = process.argv[2] || 'tools/snap/nba-commish-s10.json.gz', N = +process.argv[3] || 3;
const { run } = require('./snap.js')('src', +process.env.SEED || 21, snap);
run(`var TRK = null, WS = [];`);
const season = () => run(`(()=>{const L=SL;const S=L.season;let g=0;
while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);
startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
return S;})()`);
// start: build wishlists now, pick 8 stars (mix of 80-84 and 85+) that have one
run(`(()=>{const L=SL;wlBuild(L);const all=[];for(const t of L.teams)for(const p of rosterOf(L,t))if(p.wish)all.push(p);
all.sort((a,b)=>b.ovr-a.ovr);const sup=all.filter(p=>p.ovr>=85).slice(0,4),st=all.filter(p=>p.ovr<85).slice(0,4);TRK=sup.concat(st).map(p=>p.id);
globalThis.WSTAT={wished:all.length,sup:all.filter(p=>p.ovr>=85).length,stars:all.filter(p=>p.ovr<85).length,bigStars:Object.values(L.players).filter(p=>!p.retired&&p.team!=null&&p.ovr>=80).length};})()`);
console.log('START', run(`JSON.stringify(WSTAT)`));
const show = tag => console.log(run(`(()=>{const L=SL;return ${JSON.stringify(tag)}+'\\n'+TRK.map(id=>{const p=L.players[id],w=p.wish;const t=p.team!=null?L.teams[p.team].abbr:'FA';
const nm=w?w.names.map(n=>{const q=L.players[n.id];return q.name+' ('+q.ovr+', '+n.k+', '+(q.team!=null?L.teams[q.team].abbr:'FA')+')'}).join('; '):'(none)';
return p.name+' '+p.ovr+' '+t+' mood '+p.morale+(p.tradeReq===L.season?' ASKED OUT':'')+(w?' | str '+w.str+' types '+w.arch.join('/')+(w.granted===L.season?' GRANTED':'')+(w.miss===L.season?' MISSED':'')+' | '+nm:' | wishlist gone (traded or re-rolled)');}).join('\\n');})()`));
show('--- start');
for (let i = 0; i < N; i++) { run(`globalThis.S0=SL.season;`); season(); run(`wlTick(SL)`); show('--- after season ' + run('SL.season')); console.log(run(`(()=>{const L=SL;const out=[];for(const id of TRK){const p=L.players[id];const tid=p.team;if(tid==null)continue;const nm=p.wish?p.wish.names.map(n=>L.players[n.id].name):[];
const tr=L.trades.filter(r=>r.s>=S0&&(r.a===tid||r.b===tid)).map(r=>L.teams[r.a].abbr+' get '+r.aGets+' | '+L.teams[r.b].abbr+' get '+r.bGets);
out.push(p.name+' ('+L.teams[tid].abbr+') team trades: '+(tr.length?tr.join(' // '):'none')+(nm.length?' | wish-name moves: '+tr.filter(x=>nm.some(n=>x.includes(n))).length:'')+' | granted: '+(p.wish&&p.wish.granted===L.season?'yes':'no'));}
return out.join('\\n');})()`)); console.log('COUNTERS', run('JSON.stringify(WL_CNT)'));
  run(`startNewSeason(SL);wlBuild(SL)`); }
