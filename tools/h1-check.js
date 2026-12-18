// H1 Blurry ratings mode: unit checks on a new PBL16 franchise league (blur on vs off), then one regular season with reads.
// node tools/h1-check.js   (env SEED=21)
const SEED = +process.env.SEED || 21;
const { run } = require('./load.js')(process.env.SRC || 'src', SEED);
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const r = JSON.parse(run(`(()=>{const o={};
 const A=newLeague({mode:'team',size:16,userTeam:5,games:82}),B=newLeague({mode:'team',size:16,userTeam:5,games:82,blur:true}),C=newLeague({mode:'commish',size:16,games:82,blur:true});
 o.flag=[!!A.blur,!!B.blur,!!C.blur];
 const own=L=>rosterOf(L,L.teams[L.user]),oth=L=>active(L).filter(p=>p.team!=null&&p.team!==L.user&&!p.prospect);
 o.offOwnExact=own(A).every(p=>proOvr(A,A.user,p)===p.ovr);
 o.onOwnFog=own(B).some(p=>proOvr(B,B.user,p)!==p.ovr);
 const err=(L,ps,tid)=>{const e=ps.map(p=>Math.abs(proOvr(L,tid==null?L.user:tid,p)-p.ovr));return +(e.reduce((a,b)=>a+b,0)/e.length).toFixed(2);};
 B.blur=0;o.errOffOth=err(B,oth(B));B.blur=1;o.errOnOth=err(B,oth(B));o.errOnOwn=err(B,own(B));
 o.aiOwn=err(B,rosterOf(B,B.teams[0]),0);
 // a season of games on B
 let g=0;while(B.phase==='regular'&&g++<400)simDay(B);
 o.errEndOth=err(B,oth(B));o.errEndOwn=err(B,own(B));
 const pulls=oth(B).map(p=>blurPull(B,p));o.pullMax=Math.max(...pulls.map(Math.abs));o.pullSd=+Math.sqrt(pulls.reduce((a,b)=>a+b*b,0)/pulls.length).toFixed(2);
 // stat pull matches production: top-residual players read above truth on average
 const s=oth(B).map(p=>({p,d:blurPull(B,p)})).sort((a,b)=>b.d-a.d);const top=s.slice(0,10),bot=s.slice(-10);
 o.topRead=+(top.reduce((a,x)=>a+proOvr(B,B.user,x.p)-x.p.ovr,0)/10).toFixed(2);o.botRead=+(bot.reduce((a,x)=>a+proOvr(B,B.user,x.p)-x.p.ovr,0)/10).toFixed(2);
 o.newsOvr=nOvr(B,own(B)[0])===proOvr(B,B.user,own(B)[0])&&nOvr(A,own(A)[0])===own(A)[0].ovr;
 // AI values on its own read in blur mode, true value otherwise
 const p=oth(B).find(p=>proOvr(B,0,p)!==p.ovr&&p.team!==0);const t0=B.teams[0];const v1=playerTV(B,t0,p,false);B.blur=0;const v2=playerTV(B,t0,p,false);B.blur=1;o.tvDiff=v1!==v2;
 o.valK=[proValK(B,0,p),proValK(A,0,oth(A).find(q=>q.team!==0))];
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.flag[0] === false && r.flag[1] === true && r.flag[2] === false, 'setting only in franchise mode');
ok(r.offOwnExact, 'blur off: own players exact');
ok(r.onOwnFog, 'blur on: own players are reads');
ok(r.errOnOth > r.errOffOth * 1.3, 'blur on: bigger misses than normal fog');
ok(r.errOnOwn < r.errOnOth, 'own players read tighter than others');
ok(r.aiOwn > 0, 'AI teams read their own players too');
ok(r.pullMax <= 6 + 1e-9 && r.pullSd > 0.5, 'stat pull in range');
ok(r.topRead > 1 && r.botRead < -1, 'big stat seasons read high, quiet ones low');
ok(r.newsOvr, 'news shows your read only in blur mode');
ok(r.tvDiff, 'AI trade value uses its read');
ok(r.valK[0] >= 0.7 && r.valK[0] <= 1.4, 'FA value range');
console.log(fail ? `${pass} pass, ${fail} FAIL` : `ALL PASS (${pass})`);
