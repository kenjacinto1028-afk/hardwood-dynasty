// G.2 check: agent counts by kind, clients per kind, firms, offseason stability, old-save upgrade.  SRC=src node tools/g2-agents.js
const fs = require('fs'), zlib = require('zlib');
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
const rep = `(function(){const rows={};const n=agentCounts(L);for(const a of L.agents){const r=rows[a.kind]=rows[a.kind]||{n:0,c:[]};r.n++;r.c.push(n[a.id]||0);}
const out={};for(const k in rows){const c=rows[k].c;out[k]=rows[k].n+' agents, clients '+Math.min(...c)+'/'+(c.reduce((x,y)=>x+y,0)/c.length).toFixed(1)+'/'+Math.max(...c);}
const f=L.firms||[];out.firms=f.length+' ('+f.filter(x=>x.big).length+' big): '+f.filter(x=>x.big).map(x=>x.name+'['+L.agents.filter(a=>a.firm===x.id).length+']').join(', ');
out.noFirm=L.agents.filter(a=>a.kind!=='solo'&&a.firm==null).length;out.unassigned=Object.values(L.players).filter(p=>!p.retired&&p.agent==null).length;
out.solo62=Object.values(L.players).filter(p=>!p.retired&&!p.prospect&&p.ovr<62).filter(p=>(agentOf(L,p)||{}).kind==='solo').length;return out;})()`;
for (const nba of [false, true]) {
  console.log('== ' + (nba ? 'NBA 30' : 'PBL 16'));
  run(`globalThis.L=newLeague({mode:'commish',size:${nba ? 30 : 16},games:82${nba ? ',nba:true' : ''}})`);
  console.log(run(rep));
  for (let y = 1; y <= 3; y++) { run('agentOffseason(L)'); console.log('offseason ' + y, JSON.stringify(run(rep))); }
}
console.log('== old save pbl16-commish-s10');
const snap = JSON.parse(zlib.gunzipSync(fs.readFileSync(__dirname + '/snap/pbl16-commish-s10.json.gz')));
run('globalThis.L=' + JSON.stringify(snap.L || snap));
console.log('before g2:', run('JSON.stringify([L.g2,(L.firms||[]).length,L.agents.length])'));
run('migrateLeague(L)'); console.log(JSON.stringify(run(rep), null, 1)); console.log('g2 =', run('L.g2'));
