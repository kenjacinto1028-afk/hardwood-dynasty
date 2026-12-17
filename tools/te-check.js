// TE.2: prints each team's status, heat, press, wants and sells for a 16-team PBL commissioner league, and one player's value on 3 teams.
// node tools/te-check.js   (SEED=n to change the league, SRC=dir for another source copy). Asserts no NaN.
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
const out = run(`(()=>{
const L=newLeague({mode:'commish',size:16});let g=0;
const dump=(label)=>{const o=[label+'  day '+L.day+' phase '+L.phase+' deadline '+deadlineDay(L)+' cal '+teCal(L).toFixed(2)];
 for(const t of L.teams){const e=t.te;if(!e){o.push(t.abbr+' NO PLAN');continue;}
  o.push(t.abbr+' '+t.w+'-'+t.l+' '+(t.status||t.mode)+' gm '+gmType(L,t)+' heat '+e.heat+' press ['+e.press.join(', ')+']');
  for(const w of e.wants)o.push('    want '+w.k+' '+w.w+' '+w.why);
  for(const s of e.sells)o.push('    sell '+L.players[s.pid].name+' '+s.w+' '+s.why);
  if(!(e.heat>0)||e.wants.some(w=>!(w.w>=0))||e.sells.some(s=>!(s.w>=0)))throw new Error('NaN in plan '+t.abbr);}
 const ps=Object.values(L.players).filter(p=>p.team!=null&&p.ovr>=72).sort((a,b)=>b.ovr-a.ovr);
 const sample=[ps[0],ps[Math.floor(ps.length/2)],ps[ps.length-1]];
 for(const p of sample){const row=[];for(const t of L.teams.slice(0,6)){if(t.id===p.team)continue;const v=playerTV(L,t,p,false);if(!(v>=0))throw new Error('NaN TV '+p.name+' '+t.abbr);row.push(t.abbr+' '+v.toFixed(1)+' (k '+teValueK(L,t,p,false).toFixed(2)+')');}
  o.push('  TV '+p.name+' ovr '+p.ovr+' age '+p.age+' ('+L.teams[p.team].abbr+'): '+row.join(' | '));}
 o.push('  gmRel entries '+Object.keys(L.gmRel||{}).length+' trades '+(L.trades||[]).length);return o.join('\\n');};
while(L.phase==='regular'&&L.day<40&&g++<400)simDay(L);
const a=dump('== day 40');
while(L.phase==='regular'&&L.day<deadlineDay(L)&&g++<400)simDay(L);
const b=dump('== deadline');
return a+'\\n'+b;})()`);
console.log(out); console.log('te-check OK (no NaN)');
