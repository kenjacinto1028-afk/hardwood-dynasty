// Color themes UI check: Settings > Look, every theme in light and dark (desktop + phone), plus a contact sheet.
// node tools/browser-themes.js (headless; builds its own franchise save). Screenshots to /mnt/project-files/screenshots/themes/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/themes/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const PALS = ['hardwood', 'navy', 'royal', 'crimson', 'ocean', 'graphite'];
const { run } = require('./load.js')('src', 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;while(L.phase==='regular'&&L.day<20&&g++<600)simDay(L);L.offers=[];L.alerts=[];
L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_th.json'), SAVE);
async function go(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-th', txt); await put('slots', JSON.stringify([{ id: 'slot-th', name: 'th', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-th');
  }, '/tools/_th.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => eval(j), js);
  const clean = "document.querySelector('#modal').innerHTML='';const tb=document.getElementById('todotoast');if(tb)tb.hidden=true;document.querySelectorAll('.p3-tour,.pb-tour,#pbtour').forEach(e=>e.remove())";
  await ev(clean);
  // Settings > Look: pick Royal by clicking, dark by clicking
  await ev('FX.openSettings()'); await pg.waitForTimeout(400);
  ok(tag + ' look section', await ev("!!document.querySelector('#fx-modal .fx-pal') && document.querySelectorAll('[data-fxpal]').length===6"));
  await pg.click('[data-fxpal="royal"]'); await pg.waitForTimeout(200);
  ok(tag + ' click sets data-pal', await ev("document.documentElement.getAttribute('data-pal')") === 'royal');
  ok(tag + ' saved', await ev("JSON.parse(localStorage.getItem('pbl-fx')).pal") === 'royal');
  await pg.screenshot({ path: SHOT + '1-settings-light-' + tag + '.png' });
  await pg.click('[data-fxlook="dark"]'); await pg.waitForTimeout(200);
  ok(tag + ' dark sets data-theme', await ev("document.documentElement.getAttribute('data-theme')") === 'dark');
  ok(tag + ' dark accent', await ev("getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()") === '#b58cff');
  await pg.screenshot({ path: SHOT + '2-settings-dark-' + tag + '.png' });
  await pg.click('[data-fxlook="auto"]'); await pg.waitForTimeout(100);
  ok(tag + ' auto clears data-theme', await ev("!document.documentElement.hasAttribute('data-theme')"));
  await ev("document.querySelector('#fx-modal').innerHTML=''");
  // reload keeps the theme
  await pg.reload(); await pg.waitForTimeout(4000); await ev(clean);
  ok(tag + ' persists after reload', await ev("document.documentElement.getAttribute('data-pal')") === 'royal');
  // every theme, light and dark, on the home page
  for (const look of ['light', 'dark']) for (const p of PALS) {
    await ev(`FX.set('look','${look}');FX.set('pal','${p}')`); await pg.waitForTimeout(250);
    if (p !== 'hardwood') ok(`${tag} ${p} ${look} header color`, await ev("getComputedStyle(document.querySelector('header.top')).backgroundColor") !== 'rgb(20, 32, 25)');
    await pg.screenshot({ path: SHOT + `g-${p}-${look}-${tag}.png` });
  }
  await ev("FX.set('look','auto');FX.set('pal','hardwood')");
  ok(tag + ' no page errors', errs.length === 0, errs.slice(0, 3));
  await b.close();
}
(async () => {
  await go(1366, false, 'desktop'); await go(390, true, 'phone');
  // contact sheet: 6 themes x light/dark (desktop)
  const b = await chromium.launch({ args: ['--no-sandbox'] }), pg = await b.newPage({ viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1 });
  const img = (p, l) => 'data:image/png;base64,' + fs.readFileSync(SHOT + `g-${p}-${l}-desktop.png`).toString('base64');
  const cell = (p, l) => `<figure><img src="${img(p, l)}"><figcaption>${p} · ${l}</figcaption></figure>`;
  await pg.setContent(`<style>body{margin:0;padding:16px;background:#222;font:16px system-ui;color:#eee;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}figure{margin:0}img{width:100%;border-radius:6px;display:block}figcaption{padding:4px 2px}</style>${PALS.map(p => cell(p, 'light') + cell(p, 'dark')).join('')}`);
  await pg.screenshot({ path: SHOT + '3-all-themes-desktop.png', fullPage: true });
  await b.close();
  try { fs.unlinkSync(path.join(ROOT, 'tools/_th.json')); } catch (e) { }
  console.error(bad ? bad + ' FAILED' : 'ALL PASS'); process.exit(bad ? 1 : 0);
})();
