// G5 UI check: Shop asks Quiet or Public, Quiet shop pill, Go public on the trading block.
// node tools/browser-g5.js   (builds its own team-mode save; headless; no web server needed). Screenshots to /mnt/project-files/screenshots/g5/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g5/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<tradeOpenDay(L)+2&&g++<600)simDay(L);L.offers=[];return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g5.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g5', txt); await put('slots', JSON.stringify([{ id: 'slot-g5', name: 'g5', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g5');
  }, '/tools/_g5.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const shot = async n => pg.screenshot({ path: SHOT + n + '-' + tag + '.png' });
  const txt = () => ev("document.querySelector('#main').textContent");
  const pid = await ev("rosterOf(L,L.teams[L.user]).filter(p=>!p.protect).sort((a,b)=>b.ovr-a.ovr)[2].id");
  await ev(`ui.view='myteam';ui.player=${pid};window.__pbl.render()`); await pg.waitForTimeout(600);
  await pg.click(`.pactions [data-block="${pid}"]`); await pg.waitForTimeout(400);
  const dt = await ev("document.querySelector('#modal').textContent");
  ok(tag + ' Shop opens the quiet / public choice', /Shop quietly/.test(dt) && /Shop publicly/.test(dt) && /Can leak/.test(dt));
  await shot('1-shop-choice');
  await pg.click('#shop-q'); await pg.waitForTimeout(500);
  ok(tag + ' quiet shop started (3 teams told)', await ev(`shopMode(L.players[${pid}])==='quiet'&&L.players[${pid}].shop.tids.length===3`));
  ok(tag + ' player page: Quiet shop button', /Quiet shop/.test(await txt()));
  await ev(`ui.player=null;ui.view='trades';ui.trTab='block';window.__pbl.render()`); await pg.waitForTimeout(600);
  ok(tag + ' trading block: Quiet shop pill + Go public', /Quiet shop/.test(await txt()) && await ev(`!!document.querySelector('[data-shoppub="${pid}"]')`));
  await pg.evaluate(() => window.scrollTo(0, 0)); await shot('2-block-quiet');
  await pg.click(`[data-shoppub="${pid}"]`); await pg.waitForTimeout(500);
  ok(tag + ' go public', await ev(`shopMode(L.players[${pid}])==='public'`) && !/Quiet shop/.test(await txt()));
  await ev(`ui.view='myteam';ui.player=${pid};window.__pbl.render()`); await pg.waitForTimeout(500);
  await pg.click(`.pactions [data-block="${pid}"]`); await pg.waitForTimeout(400);
  ok(tag + ' Shop again takes him off the block', await ev(`!L.players[${pid}].block&&!L.players[${pid}].shop`));
  await ev("ui.player=null;ui.view='feed';window.__pbl.render()"); await pg.waitForTimeout(500);
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1300, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
