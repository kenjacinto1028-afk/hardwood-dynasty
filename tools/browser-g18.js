// G18 UI check: Staff panel on your Front office tab, hiring from the candidates (desktop + phone). node tools/browser-g18.js
// Uses the franchise save tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/g18/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g18/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const SAVE = process.env.SAVEF || 'tools/snap/nba-team-s10.json.gz';
fs.writeFileSync(path.join(ROOT, 'tools/_g18.json'), zlib.gunzipSync(fs.readFileSync(path.join(ROOT, SAVE))));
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
  }, '/tools/_g18.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const shot = async (n, scroll) => { await ev("const tb=document.getElementById('todotoast');if(tb)tb.hidden=true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const top = "const e=document.getElementById('staffpanel');e.scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)";
  await ev("location.hash='#team/'+L.user;ui.mtab='office';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const t0 = await ev("const e=document.getElementById('staffpanel');e?e.innerText:''");
  ok(tag + ' staff panel', /Head trainer/i.test(t0) && /Medical director/i.test(t0) && /Area scout/i.test(t0) && /growth/.test(t0), t0.slice(0, 120));
  await shot('1-staff', top);
  const before = await ev("L.teams[L.user].trn.name");
  await ev("document.getElementById('staffhire').open=true"); await pg.waitForTimeout(200);
  await ev("const b=[...document.querySelectorAll('[data-staffhire^=\"trn:\"]')].find(x=>!x.disabled);b&&b.click()"); await pg.waitForTimeout(500); await ev(clr);
  const after = await ev("L.teams[L.user].trn.name");
  ok(tag + ' hire a trainer', before !== after, [before, after]);
  await shot('2-hire', "const e=document.getElementById('staffhire');e.scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)");
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_g18.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
