// F3 browser check: lazy NBA history + every main page on a phone-size screen. No web server needed.
// gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json ; node tools/browser-f3.js [index.html|pbl-single.html]
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PAGE = process.argv[2] || 'index.html', SAVE = 'tools/_t1.json';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
let fails = 0; const ok = (n, c, x) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' ' + (x === undefined ? '' : JSON.stringify(x)))); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.route('http://pbl.test/**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: MIME[path.extname(f)] || 'application/octet-stream' }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e)));
  const ev = s => pg.evaluate(s), wait = ms => pg.waitForTimeout(ms);
  // 1. first visit: setup screen, history arrives afterwards
  await pg.goto('http://pbl.test/' + PAGE); await wait(1500);
  ok('setup screen shows on first visit', await ev("!!document.querySelector('#main') && document.querySelector('#main').textContent.length > 50"));
  ok('NBA history loaded in the background', await ev("typeof NBA_HX === 'object' && typeof hxOn === 'function'"));
  // 1b. start a new league from the setup screen (default choices), then go back to a fresh page
  { const n = errs.length; await ev("document.querySelector('#create') && document.querySelector('#create').click()"); await wait(2500);
    ok('new league starts from the setup screen', await ev("!!(window.__pbl && window.__pbl.L && window.__pbl.L.teams.length)") && errs.length === n, errs.slice(n));
    console.log('  new league: ' + await ev("(() => { const L = window.__pbl.L; return (L.nba ? 'NBA' : 'PBL') + ', ' + L.teams.length + ' teams, mode ' + L.mode; })()")); }
  // 2. returning player with an NBA save
  await ev(`(async f => { const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-f3', txt); await put('slots', JSON.stringify([{ id: 'slot-f3', name: 'f3', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-f3'); })('/${SAVE}')`);
  const t0 = Date.now(); await pg.reload();
  await pg.waitForFunction(() => window.__pbl && window.__pbl.L && document.querySelector('#tabs').children.length > 0, null, { timeout: 60000 });
  console.log(`NBA save opened in ${((Date.now() - t0) / 1000).toFixed(2)} s (phone size, no slowdown)`);
  ok('history ready when the NBA save opened', await ev("typeof NBA_HX === 'object'"));
  await ev("document.querySelector('#modal').innerHTML = ''; const m = document.getElementById('fx-modal'); if (m) m.innerHTML = ''");
  for (const v of ['myteam', 'standings', 'schedule', 'stats', 'players', 'awards', 'teams', 'trades', 'fa', 'draft', 'coaches', 'history', 'news', 'trophies', 'cards', 'stories', 'pipeline', 'rules']) {
    const n = errs.length; await ev(`location.hash = '#${v}'`); await wait(400);
    ok(`page ${v} opens without errors`, errs.length === n && await ev("document.querySelector('#main').textContent.length > 20"), errs.slice(n));
  }
  // history book, all-time greats and a team's history panel read NBA_HX
  const n = errs.length; await ev("location.hash = '#history'"); await wait(400);
  ok('history page shows real NBA seasons (from the lazy file)', await ev("/19[5-9][0-9]/.test(document.querySelector('#main').textContent)"), errs.slice(n));
  // sim a week
  const n2 = errs.length; await ev("(() => { const L = window.__pbl.L; for (let i = 0; i < 7 && L.phase === 'regular'; i++) simDay(L); window.__pbl.render(); })()"); await wait(500);
  ok('sim a week without errors', errs.length === n2, errs.slice(n2));
  ok('no page errors at all', errs.length === 0, errs.slice(0, 3));
  await b.close(); console.log(fails ? `${fails} FAILED` : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
