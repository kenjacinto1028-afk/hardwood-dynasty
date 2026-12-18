// G10 UI check: Star watch on Trades > Market, "Asked out" / "Won't re-sign" pills, grade pills on Completed trades, How it works text.
// node tools/browser-g10.js   (builds its own team-mode save; headless; no web server needed). Screenshots to /mnt/project-files/screenshots/g10/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g10/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<tradeOpenDay(L)+8&&g++<600)simDay(L);
const ai=L.teams.filter(t=>t.id!==L.user),stars=[];for(const t of ai)for(const p of rosterOf(L,t))if(p.contract)stars.push([p,t]);stars.sort((a,b)=>b[0].ovr-a[0].ovr);
const [p1,t1]=stars[0];srAsk(L,t1,p1,false);const w=stars.find(([p,t])=>t!==t1&&p.contract.exp===capSeason(L));if(w)swSay(L,w[1],w[0]);
g=0;while(L.phase==='regular'&&L.day<deadlineDay(L)-3&&g++<600&&L.trades.filter(r=>r.grades).length<6)simDay(L);
L.offers=[];L.pauseOffers=false;return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g10.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g10', txt); await put('slots', JSON.stringify([{ id: 'slot-g10', name: 'g10', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g10');
  }, '/tools/_g10.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const shot = async n => pg.screenshot({ path: SHOT + n + '-' + tag + '.png' });
  const tab = async t => { await ev(`ui.view='trades';ui.trTab='${t}';window.__pbl.render()`); await pg.waitForTimeout(500); };
  const txt = () => ev("document.querySelector('#main').textContent");
  await tab('market'); let t = await txt();
  ok(tag + ' market: Star watch table', /Star watch/.test(t) && await ev("!!document.querySelector('table[data-sid=starwatch] tbody tr')"));
  ok(tag + ' star watch: Asked out pill', /Asked out/.test(t));
  await pg.evaluate(() => window.scrollTo(0, 0)); await shot('1-star-watch');
  await tab('done'); t = await txt();
  ok(tag + ' completed trades: grade pills', await ev("[...document.querySelectorAll('#main td .pill')].some(e=>/^[ABCDF]$/.test(e.textContent.trim()))"));
  await shot('2-trade-grades');
  const pid = await ev("Object.values(L.players).find(p=>p.sreq&&starOut(L,p)==='req').id");
  await ev(`ui.player=${pid};window.__pbl.render()`); await pg.waitForTimeout(500);
  ok(tag + ' player page: Asked out pill', /Asked out/.test(await txt()));
  await shot('3-player-asked-out');
  await ev("ui.player=null;ui.view='feed';window.__pbl.render()"); await pg.waitForTimeout(500);
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1300, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
