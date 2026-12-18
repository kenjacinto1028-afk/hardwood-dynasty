// G11 UI check: growth line on the player page (fast starter + slow bench player) and the How it works sentence.
// node tools/browser-g11.js (headless; builds its own franchise save). Screenshots to /mnt/project-files/screenshots/g11/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g11/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<30&&g++<600)simDay(L);L.offers=[];
const ys=active(L).filter(p=>p.team!=null&&!p.prospect&&p.age<=23).map(p=>[p,growthRead(L,p)]).map(([p,g])=>[p,g.k*g.minK]).sort((a,b)=>b[1]-a[1]);
L.g14={fast:ys[0][0].id,slow:ys[ys.length-1][0].id};
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g11.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g11', txt); await put('slots', JSON.stringify([{ id: 'slot-g11', name: 'g11', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g11');
  }, '/tools/_g11.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const shot = async (n, scroll) => { await ev("const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(200); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const txt = () => ev("document.querySelector('#main').innerText");
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  const G = await ev("L.g14");
  const toTxt = re => `(()=>{const w=document.createTreeWalker(document.querySelector('#main'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(${re}.test(n.textContent)){const e=n.parentElement;e.style.outline='2px solid #f5a524';e.style.outlineOffset='2px';window.scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth<600?220:260));return;}})()`;
  let i = 1;
  for (const k of ['fast', 'slow']) {
    await ev(`ui.player=${G[k]};window.__pbl.render()`); await pg.waitForTimeout(900);
    const t = await txt(), want = k === 'fast' ? '(Very fast|Fast)' : '(Slow|Normal)';
    ok(tag + ' ' + k + ' player shows growth', new RegExp('Growth this season: ' + want).test(t), (t.match(/Growth this season: [\w ]+/) || [])[0]);
    ok(tag + ' ' + k + ' tooltip', await ev("[...document.querySelectorAll('#main .tipword')].some(x=>/minutes a game.*fit with the coach/.test(x.title))"));
    await shot((i++) + '-player-' + k, toTxt('/^(Very fast|Fast|Normal|Slow)$/'));
    ok(tag + ' no overflow (player)', !(await overflow()));
  }
  await ev("ui.player=null;ui.view='rules';window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' how it works section', /Where he lands matters too/.test(await txt()));
  await shot((i++) + '-how-it-works', "[...document.querySelectorAll('h3')].filter(h=>/^Player development$/.test(h.textContent)).slice(0,1).forEach(h=>{window.scrollTo(0,h.getBoundingClientRect().top+scrollY-(innerWidth<600?150:110));})");
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
