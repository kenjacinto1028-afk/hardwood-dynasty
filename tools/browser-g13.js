// G13 UI check: History > League eras, Hall of Fame by era, Settings switch (desktop + phone). node tools/g13-mksave.js 16 > tools/_g13.json first, then node tools/browser-g13.js
// Uses the franchise save tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/g13/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g13/';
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
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 17, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_g13.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const shot = async (n, scroll) => { await ev("const tb=document.getElementById('todotoast');if(tb)tb.hidden=true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  await ev("location.hash='#history'"); await pg.waitForTimeout(900); await ev(clr); await ev("document.querySelector('[data-histtab=\"dyn\"]').click()"); await pg.waitForTimeout(600); await ev(clr);
  if (process.env.DBG) console.error(await ev("(L.season)+' '+!!L.era+' '+document.getElementById('main').innerText.slice(0,300)"), errs);
  const ep = await ev("const e=document.getElementById('era-panel');e?e.innerText:''");
  ok(tag + ' eras panel', /League eras/i.test(ep) && /Eras so far/i.test(ep) && /3PA/i.test(ep), ep.slice(0, 160));
  await shot('1-league-eras', "document.getElementById('era-panel').scrollIntoView({block:'start'});window.scrollBy(0,-70)");
  await ev("location.hash='#hofc'"); await pg.waitForTimeout(900); await ev(clr);
  const hf = await ev("document.getElementById('main').innerText");
  ok(tag + ' Hall of Fame era column + filter', /Every era/.test(await ev("document.getElementById('main').innerHTML")) && /By era/.test(hf), hf.slice(0, 80));
  await shot('2-hof-by-era', "const s=document.getElementById('hof-e');if(s)s.scrollIntoView({block:'start'});window.scrollBy(0,-90)");
  await ev("const s=document.getElementById('hof-e');s.value=s.options[1].value;s.dispatchEvent(new Event('change'))"); await pg.waitForTimeout(500);
  ok(tag + ' era filter works', await ev("const rows=[...document.querySelectorAll('#main table tbody tr')];rows.length>0"));
  await pg.evaluate(() => document.querySelector('#b-settings') && document.querySelector('#b-settings').click()); await pg.waitForTimeout(500);
  ok(tag + ' settings switch', await ev("!!document.querySelector('[data-fxera]')"));
  await pg.evaluate(() => { const e = document.querySelector('[data-fxera]'); if (e) e.scrollIntoView({ block: 'center' }); }); await shot('3-settings');
  await ev("document.querySelector('[data-fxera=\"off\"]').click()"); await pg.waitForTimeout(300);
  ok(tag + ' off switch', await ev("L.eraOff===true&&eraTp(L)===1"));
  await ev("document.querySelector('[data-fxera=\"on\"]').click()"); await pg.waitForTimeout(300);
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
