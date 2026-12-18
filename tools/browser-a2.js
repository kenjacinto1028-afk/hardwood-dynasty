// A2 UI check: auto re-sign rules in Settings > Automation and the Free agency overview panel (desktop + phone).
// node tools/browser-a2.js (headless; builds its own franchise save at re-signing). Screenshots to /mnt/project-files/screenshots/a2/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/a2/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }

const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
L.autoDraft=true;L.autoRs=true;L.rsRules={who:'rot',age:31,share:25,line:'apron',yrs:4,core:true};startDraft(L);while(L.phase==='off-draft'){const s=L.draftOrder[L.draftIdx];if(s.owner===3&&autoDraftPick(L))continue;aiDraftPick(L);}
L.offers=[];L.alerts=[];L.ivs=[];L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_a2.json'), SAVE);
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
    await put('league:slot-a2', txt); await put('slots', JSON.stringify([{ id: 'slot-a2', name: 'a2', mode: 'team', season: 1, phase: 'off-resign', updated: Date.now() }])); await put('current', 'slot-a2');
  }, '/tools/_a2.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // 1. settings: switch + rules
await ev('FX.openSettings()'); await pg.waitForTimeout(500);
  const st = await ev("document.querySelector('#fx-modal').innerText");
  ok(tag + ' settings switch + rules', /Staff re-signs by your rules/.test(st) && /Stay under/.test(st), st.slice(st.search(/re-signs by/i),st.search(/re-signs by/i)+500));
  await shot('1-settings', "const h=[...document.querySelectorAll('#fx-modal label')].find(x=>/Staff re-signs/.test(x.textContent));h.scrollIntoView({block:'start'})");
  await ev("document.getElementById('fx-modal').innerHTML=''");
  // 2. free agency overview: rules panel with results
  await ev("location.hash='#fa';ui.faTab='over';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const rp = await ev("const e=document.getElementById('rspanel');e?e.innerText:''");
  ok(tag + ' re-sign panel with results', /Staff re-sign rules/i.test(rp) && /(Re-signed|Left for you)/.test(rp), rp.slice(0, 160));
  const sc = "const e=document.getElementById('rspanel');e.scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)";
  await shot('2-fa-panel', sc);
  // 3. change a rule from the panel (stays saved), run again
  await ev("const s=document.querySelector('[data-rsr=\"share\"]');s.value='10';s.dispatchEvent(new Event('change',{bubbles:true}))"); await pg.waitForTimeout(400);
  ok(tag + ' rule change saved', await ev("L.rsRules.share===10"));
  await ev("document.querySelector('[data-rsgo=\"run\"]').click()"); await pg.waitForTimeout(500); await ev(clr);
  await shot('3-rule-changed', sc);
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_a2.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
