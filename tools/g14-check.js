// G14 unit checks: aging type read, fixed at 27, decline start / speed, AI trade value, switch off. node tools/g14-check.js
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const r = JSON.parse(run(`(()=>{const L=SL,o={};const base=Object.values(L.players).find(p=>!p.retired&&!p.prospect&&p.age>=24&&p.ovr>=60);
 const mk=(a,sh,sm)=>{const p=structuredClone(base);p.spd=p.agi=p.vrt=a;p.tp=p.mid=p.ft=sh;p.iq=p.pas=sm;delete p.ags;return p;};
 o.ath=ageStyleRead(mk(75,55,55));o.sht=ageStyleRead(mk(55,72,60));o.iq=ageStyleRead(mk(55,58,72));o.bal=ageStyleRead(mk(62,62,62));o.slowAth=ageStyleRead(mk(50,35,35));
 // fixed at 27
 const y=mk(75,55,55);y.age=26;progressPlayer(y,null,L.season);o.fix26=y.ags||null;progressPlayer(y,null,L.season);o.fix27=y.ags||null;
 // decline start: regStartOf shifts by type
 const a=mk(75,55,55),s=mk(55,72,60);a.regStart=s.regStart=31;o.rsA=regStartOf(a);o.rsS=regStartOf(s);
 // decline speed: same player, 400 runs of regressYear as athletic vs shooter type
 let dA=0,dS=0;for(let i=0;i<400;i++){const p1=structuredClone(base);p1.ags='ath';const p2=structuredClone(base);p2.ags='sht';const o0=ovr(base);regressYear(p1,33);regressYear(p2,33);dA+=o0-ovr(p1);dS+=o0-ovr(p2);}o.dA=dA/400;o.dS=dS/400;
 // AI trade value at 33
 const t=L.teams[0],v=structuredClone(base);v.age=33;v.ags='ath';const vA=playerTV(L,t,v);v.ags='sht';const vS=playerTV(L,t,v);o.tvA=vA;o.tvS=vS;
 // switch off
 AGE_STY.on=false;o.offK=ageSty(v).k;o.offRs=regStartOf(a);AGE_STY.on=true;
 return JSON.stringify(o);})()`));
console.log(JSON.stringify(r));
ok(r.ath === 'ath' && r.sht === 'sht' && r.iq === 'iq' && r.bal === 'bal', 'four types read from ratings');
ok(r.slowAth === 'bal', 'low athleticism is not "athletic"');
ok(r.fix26 === null && r.fix27 === 'ath', 'type set at 27, not before');
ok(r.rsA === 30 && r.rsS === 32, 'decline starts a year sooner / later', [r.rsA, r.rsS]);
ok(r.dA > r.dS * 1.3, 'athletic loses more per year than shooter', [r.dA.toFixed(2), r.dS.toFixed(2)]);
ok(r.tvS > r.tvA, 'AI values an old shooter above an old athlete', [r.tvA, r.tvS]);
ok(r.offK === 1 && r.offRs === 31, 'switch off = old behavior');
console.log(fail ? fail + ' FAIL' : 'ALL PASS (' + pass + ')'); process.exit(fail ? 1 : 0);
