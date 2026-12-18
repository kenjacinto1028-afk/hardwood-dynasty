// A7/A5/A8 balance: franchise league with the automation switches on vs off. SRC=src SEED=21 AUTO=0|1 NBA=0 SIZE=16 node tools/a-balance.js [seasons]
// Your team (id 0) is left alone like an idle player (offers wait, no signings) except what the switches do; off = presses the Auto-fill button at season start. Prints "S {json}" per season and "SUM {json}":
// league trades, avg payroll, your roster size / two-way / payroll / wins, offers to you, calls turned down, staff moves.
const SRC = process.env.SRC || 'src', SEED = +process.env.SEED || 21, N = +process.argv[2] || 10, NBA = (process.env.NBA || '0') === '1', SIZE = +process.env.SIZE || 16, ON = process.env.AUTO !== '0';
const { run } = require('./load.js')(SRC, SEED);
const out = run(`(function(N){const L=newLeague({mode:'team',size:${SIZE},games:82,userTeam:0${NBA ? ',nba:true' : ''}}),t00=Date.now(),U=L.teams[0];
if(${ON}){L.autoFill=true;L.autoTrain=true;L.callFilter=1;autoTrainSet(L,true);}
const M=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):null,S={tr:[],pay:[],ros:[],tw:[],upay:[],w:[],off:[],cut:[],st:[]};
let offN=0;const seen=new Set();const tick=()=>{for(const o of L.offers||[])if(!seen.has(o.id)){seen.add(o.id);offN++;}};
for(let y=1;y<=N;y++){const row={s:L.season};offN=0;const c0=L.callN&&L.callN.s===L.season?L.callN.n:0,log0=(L.autoLog||[]).length;
 let g=0;while(L.phase==='regular'&&g++<400){simDay(L);tick();}processPending(L);
 row.trades=(L.trades||[]).filter(r=>r.s===L.season).length;row.w=U.w;row.cut=(L.callN&&L.callN.s===L.season?L.callN.n:0)-c0;
 startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);
 if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60){faDay(L);tick();}processPending(L);
 if(!${ON}&&L.user!=null&&L.teams[L.user])autoFillUser(L);   // off: what the Roster-not-ready button does
 startNewSeason(L);row.offers=offN;row.ros=U.roster.length;row.tw=(U.twoWay||[]).length;row.upay=+payroll(L,U).toFixed(1);row.payAvg=M(L.teams.map(t=>payroll(L,t)));
 row.staff=(L.autoLog||[]).filter(x=>x.s>=L.season-1).map(x=>x.k).join('');
 for(const [k,v] of [['tr','trades'],['pay','payAvg'],['ros','ros'],['tw','tw'],['upay','upay'],['w','w'],['off','offers'],['cut','cut']])S[k].push(row[v]);
 console.log('S '+JSON.stringify(row));}
return {auto:${ON},trades:M(S.tr),payAvg:M(S.pay),userRoster:M(S.ros),userTwoWay:M(S.tw),userPay:M(S.upay),userWins:M(S.w),offersToUser:M(S.off),callsCut:M(S.cut),min:+((Date.now()-t00)/60000).toFixed(1)};})(${N})`);
console.log('SUM ' + JSON.stringify(out));
