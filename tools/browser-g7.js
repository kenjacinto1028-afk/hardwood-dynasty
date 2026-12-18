// G7 UI check: trade exceptions (cap tab, trade center note), Pay choice in contract talks, rising pill, how it works. node tools/browser-g7.js (headless; builds its own team-mode save). Screenshots to /mnt/project-files/screenshots/g7/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g7/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<tradeOpenDay(L)+9&&g++<600)simDay(L);L.offers=[];teRefresh(L,true);
const u=L.teams[3],cs=capSeason(L),f=(CAP+mk(12))/payroll(L,u,cs);for(const p of rosterOf(L,u))if(p.contract&&p.contract.amt>MINSAL){p.contract.amt=r1(p.contract.amt*f);delete p.contract.sched;}
const r=rosterOf(L,u).filter(p=>p.contract&&p.contract.amt>MINSAL).sort((a,b)=>b.ovr-a.ovr)[1];signContract(L,r,3,r.contract.amt,4,'re-sign',null,{ramp:1});
u.tpe=[{amt:mk(9),s:L.season,at:tpeStamp(L),from:rosterOf(L,u)[5].id}];
const fx=t=>rosterOf(L,t).filter(p=>p.contract&&capHit(L,p,cs)>mk(2)&&capHit(L,p,cs)<mk(8.5)&&!tradeRestricted(L,p))[0],o=L.teams.find(t=>t.id!==3&&!isRivalry(L,3,t.id)&&fx(t)),x=fx(o);
L.g7={o:o.id,x:x.id,r:r.id};
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g7.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g7', txt); await put('slots', JSON.stringify([{ id: 'slot-g7', name: 'g7', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g7');
  }, '/tools/_g7.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  // before each shot: hide the to-do toast (it covers the popup buttons) and optionally scroll a target into view
  const shot = async (n, scroll) => { await ev("const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(200); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const txt = () => ev("document.querySelector('#main').textContent");
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  const G = await ev("L.g7");
  await ev("ui.player=null;ui.view='myteam';ui.mtab='cap';window.__pbl.render()"); await pg.waitForTimeout(800);
  let t = await ev("document.querySelector('#main').innerText");
  ok(tag + ' cap tab shows the exception', /Trade exception: \$9\.0M until/.test(t), t.match(/Trade exception[^\n]*/));
  await shot('1-cap-exception', "[...document.querySelectorAll('p')].filter(p=>/Trade exception/.test(p.textContent)).forEach(p=>p.scrollIntoView({block:'center'}))"); ok(tag + ' no overflow (cap)', !(await overflow()));
  await ev("ui.mtab='roster';window.__pbl.render()"); await pg.waitForTimeout(500);
  ok(tag + ' rising flag on the contract', await ev("/rising/.test(document.querySelector('#main').innerText)"));
  await ev(`ui.view='trades';ui.tradeWith=${G.o};ui.tGive={players:[],picks:[],cash:0,prot:{}};ui.tGet={players:[${G.x}],picks:[],cash:0,prot:{}};window.__pbl.render()`); await pg.waitForTimeout(800);
  t = await ev("document.querySelector('#main').innerText");
  ok(tag + ' trade center: exception line + use note', /Trade exception: \$9\.0M/.test(t) && /This deal uses \$[\d.]+M of your \$9\.0M trade exception/.test(t), t.match(/This deal[^\n]*/));
  await shot('2-trade-uses-exception', "[...document.querySelectorAll('p')].filter(p=>/This deal uses/.test(p.textContent)).forEach(p=>p.scrollIntoView({block:'center'}))"); ok(tag + ' no overflow (trades)', !(await overflow()));
  const fa = await ev("L.fa.map(i=>L.players[i]).filter(p=>!p.retired).sort((a,b)=>b.ovr-a.ovr)[0].id");
  await ev(`ui.view='players';ui.neg=ui.neg||{};ui.neg[${fa}]={amt:+(MINSAL*3).toFixed(1),yrs:3,ramp:1};ui.player=null;window.__pbl.render();const bb=document.createElement('button');bb.dataset.nego=${fa};document.body.appendChild(bb);bb.click();bb.remove()`); await pg.waitForTimeout(900);
  const sel = await ev("(()=>{const s=document.getElementById('neg-ramp');return s?s.value+'|'+s.parentElement.parentElement.innerText:''})()");
  ok(tag + ' Pay select in talks', /^1\|/.test(sel) && /Rising/.test(sel), sel.slice(0, 120));
  ok(tag + ' yearly amounts shown', await ev("/\\$[\\d.]+M · \\$[\\d.]+M · \\$[\\d.]+M/.test(document.body.innerText)"));
  await shot('3-talks-pay', "(document.getElementById('neg-ramp')||document.body).scrollIntoView({block:'center'})"); ok(tag + ' no overflow (talks)', !(await overflow()));
  await ev("ui.negOpen=null;document.querySelector('#modal').innerHTML='';ui.player=null;ui.view='rules';window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' how it works section', /Trade exceptions and rising or falling pay/.test(await txt()));
  await shot('4-how-it-works', "[...document.querySelectorAll('h3')].filter(h=>/Trade exceptions and rising/.test(h.textContent)).forEach(h=>h.scrollIntoView({block:'start'}))");
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
