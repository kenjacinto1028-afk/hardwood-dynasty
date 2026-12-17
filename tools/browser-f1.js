// F1 browser check: GM type chips, Front offices table, grudges, contract-year pill. No web server needed.
// Save: SEED=21 NBA=0 SIZE=16 MODE=team OUT=tools/_f1.json.gz node tools/snap-make.js 3 ; gunzip -c tools/_f1.json.gz > tools/_f1.json
// node tools/browser-f1.js [index.html|pbl-single.html]   (SHOTS=dir writes screenshots there)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PAGE = process.argv[2] || 'index.html', SAVE = 'tools/_f1.json', SHOTS = process.env.SHOTS;
let fails = 0; const ok = (n, c, x) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' ' + (x === undefined ? '' : JSON.stringify(x)))); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  for (const [w, h, tag] of [[1300, 900, 'desk'], [390, 844, 'phone']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: w < 500, hasTouch: w < 500, serviceWorkers: 'block' });
    await ctx.route('http://pbl.test/**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); });
    const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e)));
    const ev = s => pg.evaluate(s), wait = ms => pg.waitForTimeout(ms), shot = async n => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, `${n}-${tag}.png`), fullPage: false }); };
    await pg.goto('http://pbl.test/' + PAGE); await wait(800);
    await ev(`(async f => { const txt = await (await fetch(f)).text();
      const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
      await put('league:slot-f1', txt); await put('slots', JSON.stringify([{ id: 'slot-f1', name: 'f1', mode: 'team', season: 4, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-f1'); })('/${SAVE}')`);
    await pg.reload(); await pg.waitForFunction(() => window.__pbl && window.__pbl.L && document.querySelector('#tabs').children.length > 0, null, { timeout: 60000 });
    await ev("document.querySelector('#modal').innerHTML = ''; const m = document.getElementById('fx-modal'); if (m) m.innerHTML = ''");
    // sim 20 days so contract-year players show; give one AI team a grudge against you
    await ev(`(() => { const L = window.__pbl.L; for (let i = 0; i < 40 && L.phase === 'regular'; i++) simDay(L); const t = L.teams.find(x => x.id !== L.user); t.grudge = { [L.user]: { v: 40, s: L.season, k: 'trade', n: 'Test Player' } }; window.__T = t.id; window.__pbl.render(); })()`); await wait(400);
    let n = errs.length; await ev("location.hash = '#standings'"); await wait(400);
    await ev("const d = document.querySelector('#fodet'); if (d) { d.open = true; d.scrollIntoView(); }"); await wait(300);
    ok(`${tag}: Front offices table on Standings`, await ev("!!document.querySelector('#fodet table.sortable') && document.querySelectorAll('#fodet tbody tr').length >= 10"), errs.slice(n));
    ok(`${tag}: table shows GM types`, await ev("/Rebuilder|Win-now|Wheeler-dealer|Star chaser|Balanced/.test(document.querySelector('#fodet').textContent)"));
    ok(`${tag}: table fits its scroll box`, await ev("(() => { const w = document.querySelector('#fodet .tblwrap'); return w && w.scrollWidth <= w.clientWidth + 2 || getComputedStyle(w).overflowX !== 'visible'; })()"));
    await ev("document.querySelector('#fodet thead th:nth-child(5)').click()"); await wait(200);
    ok(`${tag}: sort by Patience works`, errs.length === n && await ev("!!document.querySelector('#fodet th.sorted')"), errs.slice(n));
    await shot('f1-front-offices');
    n = errs.length; await ev("document.querySelector('#main').insertAdjacentHTML('beforeend', '<a id=\"x-t\" data-team=\"' + window.__T + '\">t</a>'); document.querySelector('#x-t').click()"); await wait(400);
    ok(`${tag}: AI team page shows "Grudge vs you"`, await ev("/Grudge vs you/.test(document.querySelector('#main').textContent)"), errs.slice(n));
    const off = await ev("(() => { const b = [...document.querySelectorAll('#main [data-mtab]')].find(x => x.dataset.mtab === 'office'); if (b) b.click(); return !!b; })()"); await wait(400);
    if (off) { ok(`${tag}: office tab lists grudges`, await ev("/Holds grudges against/.test(document.querySelector('#main').textContent)"), errs.slice(n)); await shot('f1-office'); }
    n = errs.length; const pid = await ev("(() => { const L = window.__pbl.L; const p = Object.values(L.players).find(p => cyOn(L, p) && p.stats && p.stats.rs && p.stats.rs.gp >= 15); return p ? p.id : null; })()");
    if (pid != null) { await ev(`document.querySelector('#main').insertAdjacentHTML('beforeend', '<a id="x-p" data-player="${pid}">p</a>'); document.querySelector('#x-p').click()`); await wait(400); ok(`${tag}: contract-year pill on player page`, await ev("/Contract year/.test(document.querySelector('#main').textContent)"), errs.slice(n)); }
    else ok(`${tag}: a contract-year player exists`, false);
    n = errs.length; const gid = await ev("(() => { const t = window.__pbl.L.teams.find(t => t.gm); return t ? t.gm.id : null; })()");
    if (gid != null) { await ev(`document.querySelector('#main').insertAdjacentHTML('beforeend', '<a id="x-gm" data-gm="${gid}">gm</a>'); document.querySelector('#x-gm').click()`); await wait(400); ok(`${tag}: GM page opens with type`, errs.length === n && /Rebuilder|Win-now|Wheeler-dealer|Star chaser|Balanced/.test(await ev("document.querySelector('#main').textContent")), errs.slice(n)); }
    n = errs.length; await ev("location.hash = '#trades'"); await wait(400); ok(`${tag}: trades page opens`, errs.length === n, errs.slice(n));
    ok(`${tag}: no page errors`, errs.length === 0, errs.slice(0, 3));
    await ctx.close();
  }
  await b.close(); console.log(fails ? `${fails} FAILED` : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
