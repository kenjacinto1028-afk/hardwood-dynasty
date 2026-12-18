// A6 weekly digest UI check: Settings switch, quiet stops, sim-menu button, the digest popup (desktop + phone).
// node tools/browser-a6.js (headless; builds its own franchise save). Screenshots to /mnt/project-files/screenshots/a6/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/a6/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<23&&g++<600)simDay(L);L.offers=[];
const t=L.teams[3];L.digest=true;L.autoFill=true;L.callFilter=1;dgReset(L);
for(let i=0;i<8;i++)simDay(L);L.offers=[];L.alerts=[];
const top=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr),E={players:[],picks:[],cash:0};
const o1=rosterOf(L,L.teams[1]).sort((a,b)=>a.ovr-b.ovr),o2=rosterOf(L,L.teams[5]).sort((a,b)=>b.ovr-a.ovr);
L.offers=[{id:'dg1',a:1,b:3,aGive:{...E,players:[o1[0].id]},bGive:{...E,players:[top[top.length-1].id]},isNew:true},{id:'dg2',a:5,b:3,aGive:{...E,players:[o2[0].id]},bGive:{...E,players:[top[0].id,top[6].id]},isNew:false}];
top[1].injury=14;top[1].injName='Sprained ankle';top[1].injuries.push({s:L.season,games:14,name:'Sprained ankle'});injAlert(L,top[1],3,14,false);
autoNote(L,'signed '+o1[1].name+' to a two-way deal','tw');L.autoLog.unshift({s:L.season,ph:'regular',d:L.day,t:'turned down a call',k:'call'});
L.rumors=[{n:(L.rumorN=(L.rumorN||0)+1),s:L.season,day:L.day,pid:top[2].id,from:3,to:7,k:'interest',real:0,a:'beat'}].concat(L.rumors||[]);
csSet(L,csOf(L),52);L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_a6.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-a6', txt); await put('slots', JSON.stringify([{ id: 'slot-a6', name: 'a6', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-a6');
  }, '/tools/_a6.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // 1. Settings switch
  await ev('FX.openSettings()'); await pg.waitForTimeout(500);
  const st = await ev("document.querySelector('#fx-modal').innerText");
  ok(tag + ' digest switch', /Weekly front office digest/.test(st) && await ev("document.querySelector('[data-fxauto=digest]').checked"));
  await shot('1-settings', "document.querySelector('[data-fxauto=digest]').closest('label').scrollIntoView({block:'center'})");
  await ev("document.getElementById('fx-modal').innerHTML=''");
  // 2. quiet stops: small offer + starter injury don't stop the sim, a big offer does once it is new
  ok(tag + ' small offer and injury wait', (await ev("window.__pbl.interruptKind()")) == null, await ev("window.__pbl.interruptKind()"));
  ok(tag + ' big offer still stops', await ev("L.offers[1].isNew=true;const k=window.__pbl.interruptKind();L.offers[1].isNew=false;k==='offer'"));
  ok(tag + ' digest off: injury stops again', await ev("L.digest=false;const k=window.__pbl.interruptKind();L.digest=true;k==='alert'||k==='offer'"));
  // 3. sim menu button
  await ev("window.__pbl.render()"); await pg.waitForTimeout(300);
  ok(tag + ' sim menu button', await ev("!!document.querySelector('#simctl [data-sim=digest]')"));
  // 4. digest after a week of sim days
  ok(tag + ' due', await ev("dgDue(L)"));
  await ev("window.__pbl.digestUi.afterRun('regular')"); await pg.waitForTimeout(800);
  const md = await ev("document.querySelector('#modal').innerText");
  ok(tag + ' digest popup', /Front office digest/i.test(md), md.slice(0, 80));
  ok(tag + ' sections', /Injuries/i.test(md) && /Sprained ankle/i.test(md) && /Trade offers/i.test(md) && /Big/.test(md) && /turned down 1 weak call/.test(md) && /Rumors/i.test(md) && /Coach mood/i.test(md) && /Staff moves/i.test(md), md.slice(0, 600));
  ok(tag + ' baseline reset', await ev("L.dg.day===L.day&&!dgDue(L)"));
  await shot('2-digest');
  if (touch) { await ev("document.querySelector('#modal .dialog, #modal [role=dialog]')?.scrollBy(0,400)"); await pg.waitForTimeout(200); await shot('3-digest-lower'); }
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  // 5. open from the menu: same digest, no reset
  await ev("document.querySelector('#modal').innerHTML='';L.dg.day=L.day-3;document.querySelector('#simctl [data-sim=digest]').click()"); await pg.waitForTimeout(500);
  ok(tag + ' menu opens digest, keeps baseline', /Front office digest/i.test(await ev("document.querySelector('#modal').innerText")) && await ev("L.dg.day===L.day-3"));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_a6.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
