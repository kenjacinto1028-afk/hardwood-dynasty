// G8.9 UI check: league cap history panel, planning / cap tab, finance charts, settings, 390px phone. Screenshots to /mnt/project-files/screenshots/g8/.
// gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json, then: node tools/browser-g8.js [PAGE] [SAVE]   (headless; no web server needed)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PAGE = process.argv[2] || 'index.html', SAVE = process.argv[3] || 'tools/_t1.json', BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g8/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
async function run(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: MIME[path.extname(f)] || 'application/octet-stream' }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(BASE + PAGE); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g8', txt); await put('slots', JSON.stringify([{ id: 'slot-g8', name: 'g8', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g8');
  }, '/' + SAVE);
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  // moving cap on, 8 seasons of history built by rolling the model with the season counter lowered
  await ev("(()=>{ECON.on=true;ECON.mode.real.spree=1;const s0=L.season;delete L.econ;L.season=Math.max(1,s0-8);econInit(L,false);for(let s=L.season+1;s<=s0;s++){L.season=s;capRoll(L)}capSync(L);window.__pbl.render()})()");
  const go = async (view, f) => { await ev(`ui.view='${view}';ui.team=null;ui.player=null;ui.teamTab='overview';${f || ''};window.__pbl.render()`); await pg.waitForTimeout(500); };
  const shot = async n => { if (fs.existsSync(SHOT)) await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const here = async sel => pg.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'start' }); return !!e; }, sel);
  await go('teams');
  ok(tag + ' league cap history panel + chart', await ev("/Salary cap history/.test(document.querySelector('#main').textContent)&&!!document.querySelector('#main svg.lchart')"));
  await pg.evaluate(() => { const h = [...document.querySelectorAll('#main h3')].find(x => /Salary cap history/.test(x.textContent)); h.scrollIntoView({ block: 'start' }); });
  ok(tag + ' two projected rows', await ev("document.querySelectorAll('#main tbody tr.muted').length===2"));
  await shot('1-cap-history');
  await go('myteam', "ui.mtab='cap'");
  ok(tag + ' cap tab: share of cap + projected cap row', await ev("/% of cap/.test(document.querySelector('#main').textContent)&&/Salary cap/.test(document.querySelector('#main').textContent)"));
  await shot('2-cap-outlook');
  await go('myteam', "ui.teamTab='fin'");
  ok(tag + ' finance: planning cap column + charts', await ev("/Planning/.test(document.querySelector('#main').textContent)&&document.querySelectorAll('#main svg').length>=2"));
  await here('svg[aria-label^="Payroll"]'); await shot('3-finance-lines');
  ok(tag + ' player page share of cap', await (async () => { const id = await ev("Object.values(L.players).find(p=>p.team===L.user&&p.contract).id"); await ev(`ui.player=${id};window.__pbl.render()`); await pg.waitForTimeout(400); return ev("/% of cap/.test(document.querySelector('#main').textContent)"); })());
  await ev("ui.player=null;window.__pbl.render()");
  await pg.evaluate(() => document.querySelector('#b-settings') && document.querySelector('#b-settings').click()); await pg.waitForTimeout(500);
  ok(tag + ' settings: growth mode + today\'s dollars', await ev("/Salary cap growth/.test(document.body.textContent)&&!!document.querySelector('#fx-mt')"));
  await pg.evaluate(() => { const e = document.querySelector('[data-fxecon]'); if (e) e.scrollIntoView({ block: 'center' }); }); await shot('4-settings');
  await pg.evaluate(() => document.querySelector('[data-fxecon="slow"]').click()); await pg.waitForTimeout(200);
  ok(tag + ' growth mode switches', await ev("L.econ.mode==='slow'"));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 2));
  ok(tag + ' no horizontal page scroll', await ev("document.documentElement.scrollWidth<=window.innerWidth+2"), await ev("document.documentElement.scrollWidth+'/'+window.innerWidth"));
  await b.close();
}
(async () => { await run(1280, false, 'desktop'); await run(390, true, 'phone'); process.exit(bad ? 1 : 0); })();
