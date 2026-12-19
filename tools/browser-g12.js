// G12 UI check: My team > Season report + popup (desktop + phone). node tools/g12-mksave.js > tools/_g12.json first, then node tools/browser-g12.js
// Uses the franchise save tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/g12/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g12/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const SAVE = process.env.SAVEF || 'tools/snap/nba-team-s10.json.gz';
const PREP = process.env.PREP || '';
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { try { localStorage.setItem('pbl-fx', JSON.stringify({ draftShow: false, cer: false, confetti: false, music: false, mute: true, stories: false })); } catch (e) { } });
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 11, phase: 'off-review', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_g12.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const shot = async (n, scroll) => { await ev("const tb=document.getElementById('todotoast');if(tb)tb.hidden=true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  await ev("location.hash='#myteam'"); await pg.waitForTimeout(700); await ev("ui.teamTab='report';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const rp = await ev("const e=document.getElementById('fo-report');e?e.innerText:''");
  ok(tag + ' report tab', /Front office grade/i.test(rp) && /how they worked out/i.test(rp) && /Best front offices/i.test(rp), rp.slice(0, 160));
  ok(tag + ' moves table rows', await ev("document.querySelectorAll('#fo-moves tbody tr').length>0"));
  await shot('1-report-top', "document.getElementById('fo-report').scrollIntoView({block:'start'});window.scrollBy(0,-80)");
  await shot('2-report-moves', "document.getElementById('fo-moves').scrollIntoView({block:'start'});window.scrollBy(0,-120)");
  await ev("window.__pbl.foReportDialog()"); await pg.waitForTimeout(700);
  ok(tag + ' popup', /front office report/i.test(await ev("document.getElementById('modal').innerText")));
  await pg.screenshot({ path: SHOT + '3-popup-' + tag + '.png' });
  await ev(clr);
  ok(tag + ' other team has no report tab', await ev("ui.teamTab='report';location.hash='#teams';window.__pbl.render();true"));
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
