// F1 check: GM types, statuses by type, trades, team grudges, contract-year boost.
// SRC=src SEED=21 NBA=0 SIZE=16 MODE=commish node tools/f1-check.js [seasons]   (works on pre-F1 code too: F1 parts print as null)
const N = +process.argv[2] || 3, NBA = (process.env.NBA || '0') === '1', MODE = process.env.MODE || 'commish', SIZE = +process.env.SIZE || 16;
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
const t0 = Date.now();
run(`(function(N){const L=newLeague({mode:'${MODE}',size:${SIZE},userTeam:${MODE === 'team' ? 5 : 'undefined'},games:82${NBA ? ',nba:true' : ''}});const U=L.user;
const F1=typeof GM_TYPE!=='undefined', tot={trades:0,st:{},tankBy:{},cy:0,cyElig:0};
const e36=p=>{const s=p.stats&&p.stats.rs;return s&&s.min>=600*60?(s.pts+s.orb+s.drb+s.ast+s.stl+s.blk-(s.fga-s.fgm)-(s.fta-s.ftm)-s.tov)/(s.min/60)*36:null;};
for(let y=1;y<=N;y++){const t1=Date.now(),S=L.season;
 const cyP=F1?Object.values(L.players).filter(p=>cyOn(L,p)):[], elig=Object.values(L.players).filter(p=>!p.retired&&p.team!=null&&p.contract&&p.contract.exp===S&&p.contract.type!=='rookie'&&!p.ext&&p.age<=33&&p.ovr>=55);
 const statsSeen={};
 let g=0;while(L.phase==='regular'&&g++<400){simDay(L);for(const t of L.teams){const k=t.status||t.mode;}}
 for(const t of L.teams){const ty=F1?gmType(L,t):'-';const k=ty+'|'+(t.status||t.mode);statsSeen[k]=(statsSeen[k]||0)+1;}
 processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);
 const cyE=cyP.map(e36).filter(x=>x!=null), oE=elig.filter(p=>!cyP.includes(p)).map(e36).filter(x=>x!=null), avg=a=>a.length?+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1):null;
 const cyO=avg(cyP.map(p=>p.ovr)), oO=avg(elig.filter(p=>!cyP.includes(p)).map(p=>p.ovr));
 startOffseason(L);runLottery(L);startDraft(L);if(U!=null)L.user=null;g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
 if(U!=null){L.user=U;const t=L.teams[U];while(t.roster.length>15){const p=rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr)[0];release(L,p);}}
 const tr=(L.trades||[]).filter(r=>r.s===S).length; tot.trades+=tr;
 const types={};if(F1)for(const t of L.teams){const k=gmType(L,t);types[k]=(types[k]||0)+1;}
 const gr=F1?L.teams.reduce((a,t)=>a+Object.values(t.grudge||{}).filter(x=>x.v>=10).length,0):null;
 const grUser=F1&&U!=null?L.teams.filter(t=>t.grudge&&t.grudge[U]&&t.grudge[U].v>=10).length:null;
 for(const k in statsSeen){const [ty,st]=k.split('|');tot.st[st]=(tot.st[st]||0)+statsSeen[k];if(st==='tank')tot.tankBy[ty]=(tot.tankBy[ty]||0)+statsSeen[k];}
 tot.cy+=cyP.length;tot.cyElig+=elig.length;
 console.log('S '+JSON.stringify({s:S,trades:tr,types,endStatus:statsSeen,grudges:gr,grudgesVsUser:grUser,cy:cyP.length+'/'+elig.length,cyEff36:cyE.length?avg(cyE)+' vs '+avg(oE):null,cyOvr:cyO+' vs '+oO,payAvg:+(L.teams.reduce((a,t)=>a+payroll(L,t),0)/L.teams.length).toFixed(1),sec:Math.round((Date.now()-t1)/1000)}));
 startNewSeason(L);}
console.log('SUM '+JSON.stringify(tot));})(${N})`);
console.log(`done ${Math.round((Date.now() - t0) / 1000)} s`);
