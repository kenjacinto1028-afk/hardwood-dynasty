// G16 UI check: 3-year cap planner on your Salary cap tab, toggles (desktop + phone). node tools/browser-g16.js
// Uses the franchise save tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/g16/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g16/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const SAVE = process.env.SAVEF || 'tools/snap/nba-team-s10.json.gz';
fs.writeFileSync(path.join(ROOT, 'tools/_g16.json'), zlib.gunzipSync(fs.readFileSync(path.join(ROOT, SAVE))));
const PREP = process.env.PREP || '';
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
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_g16.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const shot = async (n, scroll) => { await ev("const tb=document.getElementById('todotoast');if(tb)tb.hidden=true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const top = "const e=document.getElementById('cplan');e.scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)";
  await ev("location.hash='#team/'+L.user;ui.mtab='cap';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const t0 = await ev("const e=document.getElementById('cplan');e?e.innerText:''");
  ok(tag + ' planner panel', /3-year cap planner/i.test(t0) && /Room under the cap/i.test(t0) && /What if/i.test(t0), t0.slice(0, 100));
  const p0 = await ev("[...document.querySelectorAll('#cplan tbody tr')].find(r=>/Planned payroll/.test(r.innerText)).cells[3].innerText");
  await shot('1-planner', top);
  await ev("document.querySelector('[data-cpl^=\"rs:\"]').click()"); await pg.waitForTimeout(400);
  await ev("document.querySelector('[data-cpl=\"all:1\"]').click()"); await pg.waitForTimeout(400);
  const p1 = await ev("[...document.querySelectorAll('#cplan tbody tr')].find(r=>/Planned payroll/.test(r.innerText)).cells[3].innerText");
  ok(tag + ' re-sign all raises a later season', p0 !== p1, [p0, p1]);
  await shot('2-resign-all', "const e=document.querySelector('#cplan h4');e.scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)");
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_g16.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
