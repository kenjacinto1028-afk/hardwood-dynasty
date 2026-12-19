// G13 league eras + Hall of Fame by era: checks. node tools/g13-check.js (~1 min). PBL16 save + unit cases.
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};
 const E=eraOf(L);o.k0=E.k;o.end=E.end-L.season;
 // a new era when the old one runs out; values move a quarter of the way each summer
 E.end=L.season;eraYear(L);o.k1=E.k;o.news=L.log[0].k==='era';o.tp1=E.tp;const tgt=ERA_KINDS[E.k].tp;
 for(let i=0;i<12;i++){E.end=L.season+99;eraYear(L);}o.tp12=E.tp;o.tgt=tgt;
 // same seed, same path
 const p1=[],p2=[];for(const P of [p1,p2]){const X={teams:L.teams,players:L.players,season:1,y0:0,log:[],logN:0};for(let s=1;s<60;s++){X.season=s;eraYear(X);P.push(X.era.k);}}o.same=p1.join()===p2.join();o.kinds=[...new Set(p1)];
 o.lens=(()=>{const X={teams:L.teams,players:L.players,season:1,y0:0,log:[],logN:0};for(let s=1;s<120;s++){X.season=s;eraYear(X);}const lg=X.era.log;return lg.slice(1).map((x,i)=>x.s-lg[i].s);})();
 // value: shooter up, big down in a three-point era
 E.k='three';E.tp=1.2;const sh={tp:80,pst:30,fin:50},big={tp:30,pst:75,fin:75};o.vSh=eraValK(L,sh);o.vBig=eraValK(L,big);
 E.tp=0.85;o.vSh2=eraValK(L,sh);o.vBig2=eraValK(L,big);
 L.eraOff=true;o.offK=eraValK(L,sh);o.offTp=eraTp(L);delete L.eraOff;
 E.k='modern';E.tp=1;E.pace=0;
 // a half season: games feel the era (three-point weight)
 // archive: league context, ranks, era adjustment
 let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);startOffseason(L);
 const H=L.history[L.history.length-1];o.lg=H.lg;o.ranked=Object.values(L.players).filter(p=>p.hist.some(h=>h.s===H.s&&h.gsR)).length;
 o.ref=L.eraRef;
 // Hall by era: 6 top-10 seasons is a credential (16 teams: 5 in the top 6)
 const p=Object.values(L.players).find(p=>p.hist.length>=6);const keep=p.hist.map(h=>h.gsR);p.hist.forEach((h,i)=>{if(i<5)h.gsR=3;});o.cred=hofCredentials({awards:[],hist:p.hist},L);p.hist.forEach((h,i)=>h.gsR=keep[i]);
 o.credNo=hofCredentials({awards:[],hist:[]},L);
 // era adjustment lowers a season's value in a high-scoring year
 const h0={rs:{gp:82,min:2800*60,pts:2000,fgm:750,fga:1500,tpm:150,tpa:400,ftm:350,fta:420,orb:80,drb:400,ast:400,stl:90,blk:40,tov:200,pf:180}};o.sv1=seasonValue(h0);o.sv2=seasonValue(Object.assign({eaK:0.9},h0));
 return JSON.stringify(o);})()`));
ok(r.k0 === 'modern' && r.end >= 0 && r.end <= 18, 'league starts in the modern era', [r.k0, r.end]);
ok(r.k1 !== 'modern' && r.news, 'new era + news when it runs out', r.k1);
ok(Math.abs(r.tp12 - r.tgt) < 0.02 && Math.abs(r.tp1 - 1) < Math.abs(r.tgt - 1), 'drifts toward the target', [r.tp1, r.tp12, r.tgt]);
ok(r.same && r.kinds.length >= 3, 'seeded path, several eras in 60 seasons', r.kinds);
ok(r.lens.every(x => x >= 10 && x <= 18), 'eras last 10-18 seasons', r.lens);
ok(r.vSh > 1.05 && r.vBig < 0.95, 'three-point era: shooter up, post scorer down', [r.vSh, r.vBig]);
ok(r.vSh2 < 1 && r.vBig2 > 1, 'few threes: the other way', [r.vSh2, r.vBig2]);
ok(r.offK === 1 && r.offTp === 1, 'Settings off = no effect');
ok(r.lg && r.lg.tpa > 10 && r.lg.ppg > 80 && r.lg.era, 'season context archived', r.lg);
ok(r.ranked === 15, 'top 15 ranked each season', r.ranked);
ok(r.cred === true && r.credNo === false, 'Hall credential from top seasons');
ok(r.sv2 < r.sv1, 'era adjustment trims a high-scoring season', [r.sv1, r.sv2]);
console.log(pass + ' pass, ' + fail + ' fail');
