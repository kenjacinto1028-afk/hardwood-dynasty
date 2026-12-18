// A3 + A9 UI check: Settings switches, draft controls + board note, staff-run draft, shortlist panel + pill + to-do (desktop + phone).
// node tools/browser-a3.js (headless; builds its own franchise save at the draft). Screenshots to /mnt/project-files/screenshots/a3/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/a1/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }

const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
startDraft(L);while(L.phase==='off-draft'&&L.draftOrder[L.draftIdx].owner!==3)aiDraftPick(L);
L.offers=[];L.alerts=[];L.autoDraft=true;L.faList=true;L.ivs=[];
L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_a3.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { try { localStorage.setItem('pbl-fx', JSON.stringify({ draftShow: false, cer: false, confetti: false, music: false, mute: true })); } catch (e) { } });
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-a3', txt); await put('slots', JSON.stringify([{ id: 'slot-a3', name: 'a3', mode: 'team', season: 1, phase: 'off-draft', updated: Date.now() }])); await put('current', 'slot-a3');
  }, '/tools/_a3.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // 1. Settings switches
  await ev('FX.openSettings()'); await pg.waitForTimeout(500);
  const st = await ev("document.querySelector('#fx-modal').innerText");
  ok(tag + ' settings switches', /Scouts draft for you/.test(st) && /Free agent shortlist/.test(st) && await ev("document.querySelector('[data-fxauto=autoDraft]').checked&&document.querySelector('[data-fxauto=faList]').checked"));
  await shot('1-settings', "document.querySelector('[data-fxauto=autoDraft]').closest('label').scrollIntoView({block:'center'})");
  await ev(clr);
  // 2. draft page: on the clock, staff button + board note
  await ev("location.hash='#draft';ui.dpage='board';window.__pbl.render()"); await pg.waitForTimeout(800);
  ok(tag + ' staff picks button', await ev("!!document.querySelector('[data-sim=draftend]')&&/staff picks/.test(document.querySelector('[data-sim=draftend]').innerText)"));
  const bn = await ev("document.body.innerText");
  ok(tag + ' board note', /Scouts draft for you is on/.test(bn));
  await shot('2-draft-board', "window.scrollTo(0,0)");
  // 3. Sim draft (staff picks): runs through, staff notes, no sign popup left
  await ev("document.querySelector('[data-sim=draftend]').click()");
  for (let i = 0; i < 60 && await ev("L.phase==='off-draft'||ui.busy"); i++) await pg.waitForTimeout(500);
  const notes = await ev("(L.autoLog||[]).map(x=>x.t)");
  ok(tag + ' draft finished by staff', await ev("L.phase==='off-resign'&&!(L.r2Pending||[]).length") && notes.some(t => /^drafted/.test(t)) && notes.some(t => /after the draft/.test(t)), notes);
  await ev(clr);
  // 4. FA overview: shortlist panel + to-do
  await ev("location.hash='#fa';ui.faTab='over';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  ok(tag + ' shortlist panel', await ev("const h=[...document.querySelectorAll('h2')].find(h=>/Staff shortlist/i.test(h.innerText));!!h&&h.closest('.panel').querySelectorAll('tbody tr').length>=1"));
  await shot('3-shortlist', "const e=[...document.querySelectorAll('h2')].find(h=>/Staff shortlist/i.test(h.innerText));e.scrollIntoView({block:'start'});window.scrollBy(0,-320)");
  // 5. refresh keeps the list, pill in the free agent table
  await ev("document.querySelector('#fsref').click()"); await pg.waitForTimeout(500);
  ok(tag + ' refresh', await ev("!!faShortNow(L)&&faShortNow(L).list.length>=1"));
  await ev("ui.faTab='now';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  ok(tag + ' shortlist pill', await ev("[...document.querySelectorAll('#main .pill')].some(p=>p.innerText==='Shortlist')"));
  await shot('4-fa-pill', "const e=[...document.querySelectorAll('#main .pill')].find(p=>p.innerText==='Shortlist');e.scrollIntoView({block:'center'})");
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_a3.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
