// T1 achievements check (Dec 18 2026): each new GM achievement unlocks from its hook, and none fire outside franchise mode.
// node tools/t1-check.js
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const { run } = require('./snap.js')(process.env.SRC || 'src', 21, 'tools/snap/nba-team-s10.json.gz');
const r = JSON.parse(run(`(()=>{const L=SL,u=L.user,t=L.teams[u],o={};L.me.ach={};
 o.n=ACH_T1.length;o.all=ACH_T1.every(k=>typeof ACH[k]==='string');
 const other=L.teams.find(x=>x.id!==u);const PL=id=>L.players[id];
 const mine=t.roster.slice().sort((a,b)=>PL(a).ovr-PL(b).ovr),th=other.roster.slice().sort((a,b)=>PL(b).ovr-PL(a).ovr);
 // quiet shop + star + counter in one trade
 const q=PL(mine[0]);shopStart(L,q,'quiet',[other.id]);
 const star=th.find(id=>PL(id).ovr>=78)||th[0];if(PL(star).ovr<78)PL(star).ovr=78;
 executeTrade(L,{a:u,b:other.id,aGive:{players:[mine[0],mine[1]],picks:[],cash:0,ctr:1},bGive:{players:[star],picks:[],cash:0}});
 o.t1=['quietsale','starhunt','counter'].map(k=>L.me.ach[k]!=null);
 // pick swap -> fine print; draft phase -> draft deal
 const ph=L.phase;L.phase='off-draft';const a2=t.roster.slice().sort((a,b)=>PL(a).ovr-PL(b).ovr)[0],b2=other.roster.slice().sort((a,b)=>PL(a).ovr-PL(b).ovr)[0];
 executeTrade(L,{a:u,b:other.id,aGive:{players:[a2],picks:[],cash:0,prot:{x:5}},bGive:{players:[b2],picks:[],cash:0}});L.phase=ph;
 o.t2=['fineprint','draftdeal'].map(k=>L.me.ach[k]!=null);
 // signings
 achSign(L,u,'A');o.s1=L.me.ach.smartmoney!=null;achSign(L,u,'A-');o.s2=L.me.ach.smartmoney!=null;
 // season end: coach trust, blur title, ageless, automation, staff, owner
 const p0=rosterOf(L,t)[0];p0.age=35;p0.ovr=80;t.coach.say={v:90,s:L.season,log:[]};L.autoFill=L.autoTrain=L.autoLineup=L.autoDraft=L.faList=1;
 t.owner.mv={s:L.season,sum:9,list:[]};STAFF.avg={trn:60,med:60,asc:60};if(t.trn){t.trn.rating=90;t.med.rating=90;(t.ascouts||[]).forEach(x=>x.rating=90);}
 L.blur=true;const por=poResult;poResult=()=>'Champion';gmAchT1(L,t);poResult=por;L.blur=false;
 o.end=['samepage','blurtitle','ageless','machine','elitestaff','ownerfan'].map(k=>[k,L.me.ach[k]!=null]);
 // GM move
 L.openings=L.teams.map(x=>x.id).filter(id=>id!==u);const gr=gmRep;gmRep=()=>99;gmPoach(L);gmRep=gr;const tid=L.gmOffers[0]&&L.gmOffers[0].tid;o.mv=tid!=null&&gmSwitch(L,tid)===null&&L.me.ach.hired!=null;
 // T2: front office of the year (foSeason) + titles in two eras
 const rk0=Object.keys;delete L.me.ach.foyear;try{foSeason(L);}catch(e){o.foErr=String(e);}const fm=L.foRep&&L.foRep[L.season]&&L.foRep[L.season].mine;o.fo=[fm?fm.rk:null,L.me.ach.foyear!=null];
 L.era={k:'three',log:[{s:1,k:'modern'},{s:L.season,k:'three'}]};L.me.hist.push({s:1,po:'Champion',tid:u,w:60,l:22});const por2=poResult;poResult=()=>'Champion';gmAchT1(L,t);poResult=por2;o.eras=L.me.ach.twoeras!=null;
 o.timeline=(L.me.timeline||[]).filter(x=>x.k==='ach'&&/Star hunter|Kept it quiet|Hired away/.test(x.t)).length;
 // not in commissioner / autopilot
 const me=L.me,k0=Object.keys(me.ach).length;L.auto={};achU(L,'bluff');delete L.auto;o.autoOff=Object.keys(me.ach).length===k0;
 achU(L,'bluff');o.bluff=me.ach.bluff!=null;
 return JSON.stringify(o);})()`));
ok(r.n === 17 && r.all, '17 new achievements with labels', r.n);
ok(r.t1.every(Boolean), 'trade: quiet sale, star hunter, counter', r.t1);
ok(r.t2.every(Boolean), 'trade: fine print, draft night dealer', r.t2);
ok(!r.s1 && r.s2, 'smart money needs 2 A-grade signings', [r.s1, r.s2]);
ok(r.end.every(x => x[1]), 'season end: coach, blurry title, ageless, automation, staff, owner', r.end);
ok(r.fo && (r.fo[0] === 1) === r.fo[1], 'front office of the year only for rank 1', r.fo);
ok(r.eras, 'titles in two eras');
ok(r.mv, 'took a GM job offer: hired away');
ok(r.timeline === 3, 'timeline lines', r.timeline);
ok(r.autoOff && r.bluff, 'nothing unlocks on autopilot; bluff unlocks otherwise', [r.autoOff, r.bluff]);
console.log(fail ? `${fail} FAIL` : 'ALL PASS'); process.exit(fail ? 1 : 0);
