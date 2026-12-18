// A1 coach runs lineup and minutes UI check: Settings switch, lineup panel switch + note, load management locked, chart note (desktop + phone).
// node tools/browser-a1.js (headless; builds its own franchise save). Screenshots to /mnt/project-files/screenshots/a1/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/a1/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }

const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<23&&g++<600)simDay(L);L.offers=[];L.alerts=[];
const t=L.teams[3],top=rosterOf(L,t).slice().sort((a,b)=>b.ovr-a.ovr),five=top.slice(0,5).map(p=>p.id);
t.manual={starters:five.slice(),order:[],depth:9};t.loadMgmt=1;
L.autoLineup=true;top[1].injury=18;top[1].injName='Sprained ankle';autoLineupFix(L);
L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_a1.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-a1', txt); await put('slots', JSON.stringify([{ id: 'slot-a1', name: 'a1', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-a1');
  }, '/tools/_a1.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // 1. Settings switch
  await ev('FX.openSettings()'); await pg.waitForTimeout(500);
  ok(tag + ' settings switch', /Coach runs lineup and minutes/.test(await ev("document.querySelector('#fx-modal').innerText")) && await ev("document.querySelector('[data-fxauto=autoLineup]').checked"));
  await shot('1-settings', "document.querySelector('[data-fxauto=autoLineup]').closest('label').scrollIntoView({block:'center'})");
  await ev("document.getElementById('fx-modal').innerHTML=''");
  // 2. lineup panel: switch on, latest staff note, load management locked to Coach decides, starter spot back to the coach
  await ev("location.hash='#myteam';ui.player=null;ui.mtab='roster';ui.twin=Object.assign({},ui.twin,{rot:'Lineup & rotation'});window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' lineup switch on', await ev("!!document.querySelector('#lnauto')&&document.querySelector('#lnauto').checked"));
  ok(tag + ' staff note shown', /took over the starting SG spot/.test(await ev("document.querySelector('#lnauto').closest('.panel').innerText")));
  ok(tag + ' load management locked', await ev("const s=document.querySelector('#loadmgmt');s.disabled&&/Coach decides/.test(s.innerText)"));
  ok(tag + ' starter spot back to coach', await ev("L.teams[L.user].manual.starters[1]===null&&L.teams[L.user].manual.starters.filter(x=>x!=null).length===4"));
  await shot('2-lineup-on', "document.querySelector('#lnauto').closest('.panel').scrollIntoView({block:'start'});window.scrollBy(0,-300)");
  // 3. turn it off from the panel: load management back to your setting
  await ev("const c=document.querySelector('#lnauto');c.checked=false;c.dispatchEvent(new Event('change',{bubbles:true}))"); await pg.waitForTimeout(500);
  ok(tag + ' switch off from panel', await ev("!L.autoLineup&&!document.querySelector('#loadmgmt').disabled&&document.querySelector('#loadmgmt').value==='1'"));
  await shot('3-lineup-off', "document.querySelector('#lnauto').closest('.panel').scrollIntoView({block:'start'});window.scrollBy(0,-300)");
  await ev("const c=document.querySelector('#lnauto');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))"); await pg.waitForTimeout(400);
  // 4. rotation chart note
  await ev("ui.twin=Object.assign({},ui.twin,{rot:'Rotation chart'});window.__pbl.render()"); await pg.waitForTimeout(600);
  ok(tag + ' chart note', /Coach runs lineup and minutes is on/.test(await ev("document.querySelector('.rc-edit').closest('.panel').innerText")));
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_a1.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
