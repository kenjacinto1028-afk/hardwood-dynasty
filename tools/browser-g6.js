// G6 UI check: gel pill, player line, chemistry newcomers, how it works. node tools/browser-g4.js  (headless; builds its own team-mode save). Screenshots to /mnt/project-files/screenshots/g6/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g6/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<tradeOpenDay(L)+9&&g++<600)simDay(L);L.offers=[];teRefresh(L,true);
const u=L.teams[3],o=L.teams[5],pk=t=>t.roster.map(i=>L.players[i]).filter(p=>p.stats.rs.gp>0).sort((a,b)=>b.ovr-a.ovr)[3];
const x=pk(u),y=pk(o);executeTrade(L,{a:3,b:5,aGive:{players:[x.id],picks:[]},bGive:{players:[y.id],picks:[]}});
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g6.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g6', txt); await put('slots', JSON.stringify([{ id: 'slot-g6', name: 'g6', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g6');
  }, '/tools/_g6.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  // before each shot: hide the to-do toast (it covers the popup buttons) and optionally scroll a target into view
  const shot = async (n, scroll) => { await ev("const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(200); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const txt = () => ev("document.querySelector('#main').textContent");
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  const gp = await ev("L.teams[L.user].roster.map(i=>L.players[i]).find(p=>p.gel&&p.gel.t===L.user).id");
  ok(tag + ' user team has a gelling player', gp > 0);
  await ev("window.__pbl.ui.view='myteam';ui.mtab='roster';ui.teamTab='overview';ui.player=null;window.__pbl.render()"); await pg.waitForTimeout(800);
  ok(tag + ' roster pill', /New \d+%/.test(await ev("document.querySelector('#main').innerText")));
  await shot('1-roster-new', "(document.querySelector('.pill.pos[title^=\"Still settling\"]')||document.body).scrollIntoView({block:'center'})"); ok(tag + ' no overflow (roster)', !(await overflow()));
  await ev(`ui.player=${gp};window.__pbl.render()`); await pg.waitForTimeout(800);
  let t = await txt(); ok(tag + ' player line', /Settling in with [A-Z]+: \d+%\. About \d+ more game/.test(t));
  await shot('2-player-settling', "[...document.querySelectorAll('p')].filter(p=>/Settling in with/.test(p.textContent)).forEach(p=>p.scrollIntoView({block:'center'}))"); ok(tag + ' no overflow (player)', !(await overflow()));
  await ev("ui.player=null;ui.view='myteam';ui.teamTab='overview';ui.twin={chem:'Team chemistry'};window.__pbl.render()"); await pg.waitForTimeout(600);
  t = await txt(); if (!/Newcomers/.test(t)) { await ev("ui.teamTab='roster';window.__pbl.render()"); await pg.waitForTimeout(500); t = await txt(); }
  ok(tag + ' chemistry newcomers block', /Newcomers/.test(t) && /Mentors:/.test(t) && /Mentors speed it up/.test(t));
  await shot('3-chemistry-newcomers', "[...document.querySelectorAll('h4')].filter(h=>/Newcomers/.test(h.textContent)).forEach(h=>h.scrollIntoView({block:'center'}))"); ok(tag + ' no overflow (chemistry)', !(await overflow()));
  const ai = await ev("(L.teams.find(t=>t.id!==L.user&&t.roster.some(i=>L.players[i].gel&&L.players[i].gel.t===t.id))||{id:-1}).id");
  ok(tag + ' AI team has a gelling player', ai >= 0);
  if (ai >= 0) { await ev(`ui.player=null;ui.mtab='roster';ui.teamTab='overview';ui.view='teams';ui.team=${ai};window.__pbl.render()`); await pg.waitForTimeout(700); ok(tag + ' AI roster pill', /New \d+%/.test(await ev("document.querySelector('#main').innerText"))); }
  await ev("ui.team=null;ui.view='rules';window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' how it works section', /New players need time to gel/.test(await txt()));
  await shot('4-how-it-works', "[...document.querySelectorAll('h3')].filter(h=>/need time to gel/.test(h.textContent)).forEach(h=>h.scrollIntoView({block:'start'}))");
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
