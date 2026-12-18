// A7 + A4 + A5 + A8 + G25 UI check: Settings > Automation, new sim stops, the alert popup, to-do items, Trades call-filter line.
// node tools/browser-auto.js (headless; builds its own franchise save). Screenshots to /mnt/project-files/screenshots/auto/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/auto/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<30&&g++<600)simDay(L);L.offers=[];
const t=L.teams[3];L.autoFill=true;L.autoTrain=true;L.callFilter=1;
while(t.roster.length>11)release(L,rosterOf(L,t).sort((a,b)=>a.ovr-b.ovr)[0]);autoRoster(L,'after roster moves');autoTrainSet(L,true);
const top=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr);
L.autoNoteTest=1;L.autoLog.unshift({s:L.season,ph:'regular',d:L.day,t:"turned down DAL's trade call (grade F for you): they wanted "+top[0].name,k:'call'});L.callN={s:L.season,n:3};
L.alerts=[];srAsk(L,t,top[0]);top[2].block=true;csSet(L,csOf(L),35);L.pauseDrama=false;
top[1].injury=14;top[1].injName='Sprained ankle';injAlert(L,top[1],3,14,false);
L.g25={star:top[0].id};
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_auto.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-auto', txt); await put('slots', JSON.stringify([{ id: 'slot-auto', name: 'auto', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-auto');
  }, '/tools/_auto.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  // 1. Settings > Automation
  await ev('FX.openSettings()'); await pg.waitForTimeout(500);
  const st = await ev("document.querySelector('#fx-modal').innerText");
  ok(tag + ' automation section', /Automation/i.test(st) && /Auto roster fill/.test(st) && /Coach runs training/.test(st) && /Trade call filter/.test(st), st.slice(0,300));
  ok(tag + ' new stops', /Only big trade offers/.test(st) && /A player asks for a trade/.test(st) && /Starter injured/.test(st));
  ok(tag + ' switches show saved state', await ev("document.querySelector('[data-fxauto=autoFill]').checked && document.querySelector('[data-fxauto=autoTrain]').checked && document.querySelector('[data-fxcall=\"1\"]').classList.contains('primary')"));
  await ev("document.querySelector('.fx-autolog').open=true");
  await shot('1-settings-automation', "const h=[...document.querySelectorAll('#fx-modal h3')].find(x=>/^Automation$/i.test(x.textContent));h.scrollIntoView({block:'start'})");
  await ev("document.querySelector('[data-fxcall=\"2\"]').click()"); await pg.waitForTimeout(200);
  ok(tag + ' filter switch saves', await ev('L.callFilter===2'));
  await ev("document.querySelector('[data-stop=offBig]').click()"); await pg.waitForTimeout(200);
  ok(tag + ' big-offer stop saves', await ev("L.pauseOffers==='big'"));
  await shot('2-settings-stops', "const h=[...document.querySelectorAll('#fx-modal h3')].find(x=>/Stop the sim/.test(x.textContent));h.scrollIntoView({block:'start'})");
  await ev("L.callFilter=1;L.pauseOffers=true;document.getElementById('fx-modal').innerHTML=''");
  // 2. alert popup
  await ev("window.__pbl.render()"); await pg.waitForTimeout(300);
  { const k = await ev("window.__pbl.interruptKind()"); ok(tag + ' sim stops for alerts', k === 'alert', [k, await ev("JSON.stringify(L.alerts)")]); }
  await ev("window.__pbl.autoUi.dlg(window.__pbl.autoUi.open())"); await pg.waitForTimeout(400);
  const md = await ev("document.querySelector('#modal').innerText");
  ok(tag + ' alert popup text', /asked for a trade/.test(md) && /out about 14 games/.test(md), md.slice(0, 120));
  await shot('3-alert-popup');
  await ev("window.__pbl.autoUi.close()");
  // 3. to-do items
  await ev("location.hash='#myteam';ui.mtab='roster';window.__pbl.render()"); await pg.waitForTimeout(800);
  const td = await ev("(document.getElementById('todo')||{}).innerText||''");
  ok(tag + ' to-do: coach trust', /Coach trust is low/.test(td), td.slice(0, 200));
  ok(tag + ' to-do: trade request', /asked for a trade/.test(td));
  ok(tag + ' to-do: on the block', await ev("window.__pbl.v30.todo.list().some(x=>x.id==='g25c')"));
  await shot('4-todo', "document.getElementById('todo').scrollIntoView({block:'start'});window.scrollBy(0,-70)");
  ok(tag + ' no overflow (my team)', !(await overflow()));
  // 4. Trades > Offers line
  await ev("location.hash='#trades';ui.trTab='offers';window.__pbl.render()"); await pg.waitForTimeout(900);
  const tt = await ev("document.querySelector('#main').innerText");
  ok(tag + ' trades: call filter line', /Call filter on \(C or better for you\) · your staff turned down 3 calls/.test(tt));
  await shot('5-trades-filter', "const e=[...document.querySelectorAll('#main h2')].find(x=>x.textContent==='Offers for you');if(e){e.scrollIntoView({block:'start'});window.scrollBy(0,-70)}");
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
