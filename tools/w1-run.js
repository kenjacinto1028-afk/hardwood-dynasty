// W1 10-season wishlist test (Dec 19 2026), fast mode (tools/fastrun.js, same as Settings > Autopilot > Fast mode).
// Follows 8 stars (Luka, Wemby, Cade, Duren + the 4 best other stars with a list): wishlists each summer, granted / missed, mood, team moves.
// Team-trades log: every trade (regular season, deadline, draft, summer) is tagged once when first seen, so each season row lists all deals since the last row.
// node tools/w1-run.js [seasons]   env: SEED=21  WL=0 (wishlists off, for the payroll / trades comparison)   OUT=file.json
const N = +process.argv[2] || 10, ON = process.env.WL !== '0';
const pre = `WL.on=${ON};globalThis.WEV=[];globalThis.WSUM=[];
const _ln=logNews;logNews=function(L,txt){const r=_ln.apply(this,arguments);if(/wishlist|wants help next to him|wanted him|is unhappy that/.test(txt))WEV.push({s:L.season,ph:L.phase,t:txt});return r;};
const _wb=wlBuild;wlBuild=function(L){_wb(L);if(!WL.on)return;let st=0,w=0,nm=0,go=0,kp=0,fr=0;for(const t of L.teams)for(const p of rosterOf(L,t)){if(p.ovr<WL.ovr||p.age<22)continue;st++;if(p.wish&&p.wish.tid===t.id){w++;for(const n of p.wish.names){nm++;if(n.go)go++;if(n.k==='keep')kp++;if(n.k==='friend')fr++;}}}const cc={};for(const t of L.teams)for(const p of rosterOf(L,t))if(p.wish&&p.wish.tid===t.id)for(const n of p.wish.names)if(n.k==='arch')cc[n.id]=(cc[n.id]||0)+1;const sh=Object.values(cc);WSUM.push({s:L.season,stars:st,wished:w,names:nm,go,keep:kp,friend:fr,uniq:sh.length,shared:sh.filter(x=>x>=2).length,shared3:sh.filter(x=>x>=3).length});};
if(WL.on)wlBuild(L);
const pick=['Luka Doncic','Victor Wembanyama','Cade Cunningham','Jalen Duren'];const all=Object.values(L.players).filter(p=>!p.retired&&p.team!=null);
const trk=pick.map(n=>all.find(p=>p.name===n)).filter(Boolean);
for(const p of all.filter(p=>p.wish&&!trk.includes(p)).sort((a,b)=>b.ovr-a.ovr)){if(trk.length>=8)break;trk.push(p);}
globalThis.TRK=trk.map(p=>p.id);for(const r of L.trades||[])r._w=1;`;
const row = `(()=>{const ab=id=>id==null?'FA':id===-1?'retired':L.teams[id].abbr,nm=id=>L.players[id]?L.players[id].name:'?';
const fresh=(L.trades||[]).filter(r=>!r._w);for(const r of fresh)r._w=1;
const stars=TRK.map(id=>{const p=L.players[id],w=p.wish,tid=p.retired?-1:p.team;
 const tr=fresh.filter(r=>[r.a,r.b,r.c].includes(tid)).map(r=>({when:r.when,a:ab(r.a),b:ab(r.b),aGets:r.aGets,bGets:r.bGets,kind:r.kind,grades:r.grades}));
 const T=tid>=0&&tid!=null?L.teams[tid]:null;
 return {id,name:p.name,ovr:p.ovr,age:p.age,team:ab(tid),mood:p.morale,ask:p.tradeReq===L.season,wishMood:p.retired?0:wlMorale(L,p),
  rec:T?T.w+'-'+T.l:'',mode:T?T.mode:'',gm:T?gmType(L,T):'',pay:T?Math.round(payroll(L,T,L.season)*10)/10:0,
  wish:w&&w.tid===p.team?{s:w.s,str:w.str,arch:w.arch,granted:w.granted||null,miss:w.miss||null,names:w.names.map(n=>({n:nm(n.id),k:n.k,go:!!n.go,ovr:L.players[n.id].ovr,now:ab(L.players[n.id].retired?-1:L.players[n.id].team)}))}:null,trades:tr};});
const pays=L.teams.map(t=>payroll(L,t,L.season)),cap=capProj(L,L.season);
return {stars,nTrades:fresh.length,payAvg:Math.round(pays.reduce((a,b)=>a+b,0)/pays.length*10)/10,overTax:pays.filter(x=>x>capProj(L,L.season,'tax')).length,cnt:Object.assign({},WL_CNT),ev:WEV.splice(0)};})()`;
const t0 = Date.now();
const r = require('./fastrun.js')({ src: process.env.SRC || 'src', seed: +process.env.SEED || 21, nba: true, size: 30, seasons: N, log: 'true', pre, row, post: 'WSUM' });
r.ms = Date.now() - t0;
require('fs').writeFileSync(process.env.OUT || 'w1-run.json', JSON.stringify(r, null, 1));
console.log('done', N, 'seasons', Math.round(r.ms / 1000) + 's', 'trades', r.rows.map(x => x.nTrades).join(','), 'cnt', JSON.stringify(r.rows.at(-1).cnt));
