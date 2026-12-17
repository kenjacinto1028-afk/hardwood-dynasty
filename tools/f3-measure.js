// F3 speed check. node tools/f3-measure.js [sizes|sim|open|all]  (default all)
// sizes: raw + gzip size of every file index.html loads.
// sim:   one full season (regular + playoffs + offseason) in Node, NBA 30 teams and PBL 16 teams. SEED=21.
// open:  headless Chromium, time until the first screen is usable (desktop; phone = 4x slower CPU + fast-4G 9 Mbps or slow-4G 1.6 Mbps, 150 ms latency, first visit, nothing cached).
// SRC=src by default; PAGE=index.html by default.
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = process.env.SRC || 'src', PAGE = process.env.PAGE || 'index.html';
const what = process.argv[2] || 'all';
const kb = n => Math.round(n / 1024);

function sizes() {
  const html = fs.readFileSync(path.join(ROOT, PAGE), 'utf8');
  const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  let raw = 0, gz = 0; const rows = [];
  for (const f of files) { const b = fs.readFileSync(path.join(ROOT, f)); const g = zlib.gzipSync(b).length; raw += b.length; gz += g; rows.push(`${f.padEnd(24)} ${String(kb(b.length)).padStart(6)} KB ${String(kb(g)).padStart(5)} KB gz`); }
  console.log(rows.join('\n')); console.log(`SCRIPTS AT START: ${files.length} files, ${kb(raw)} KB raw, ${kb(gz)} KB gz`);
}

function sim() {
  for (const [name, opt] of [['NBA 30', "nba:true,size:30"], ['PBL 16', "size:16"]]) {
    const t0 = Date.now(); const { run } = require('./load.js')(SRC, +process.env.SEED || 21); const tl = Date.now() - t0;
    const r = run(`(()=>{const T=()=>Date.now(),o={};let t=T();const L=newLeague({mode:'commish',games:82,${opt}});o.make=T()-t;t=T();
let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);o.regular=T()-t;t=T();
startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);o.playoffs=T()-t;t=T();
startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);startNewSeason(L);o.offseason=T()-t;
return JSON.stringify(o);})()`);
    const o = JSON.parse(r), tot = o.regular + o.playoffs + o.offseason;
    console.log(`SIM ${name}: load ${(tl / 1000).toFixed(1)} s, new league ${(o.make / 1000).toFixed(1)} s, regular ${(o.regular / 1000).toFixed(1)} s, playoffs ${(o.playoffs / 1000).toFixed(1)} s, offseason ${(o.offseason / 1000).toFixed(1)} s, SEASON ${(tot / 1000).toFixed(1)} s`);
  }
}

async function open() {
  const { chromium } = require('playwright');
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
  const b = await chromium.launch();
  // Small web server with gzip, like GitHub Pages, so the phone network limit applies to real downloads.
  const srv = require('http').createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } const ext = path.extname(f), body = fs.readFileSync(f); const z = /\.(html|js|css|webmanifest)$/.test(ext); r.writeHead(200, { 'content-type': mime[ext] || 'application/octet-stream', ...(z ? { 'content-encoding': 'gzip' } : {}) }); r.end(z ? zlib.gzipSync(body) : body); });
  await new Promise(ok => srv.listen(0, ok)); const base = `http://127.0.0.1:${srv.address().port}/`;
  for (const [name, phone, mbps] of [['desktop', false], ['phone fast-4G', true, 9], ['phone slow-4G', true, 1.6]]) {
    const runs = [];
    for (let i = 0; i < 3; i++) {
      const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' } : { viewport: { width: 1400, height: 900 }, serviceWorkers: 'block' });
      const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
      if (phone) { await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: mbps * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 }); }
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      const t0 = Date.now(); await p.goto(base + PAGE, { waitUntil: 'commit', timeout: 120000 });
      // first screen = #main shows the setup screen or a league (not the 'Loading your league' line)
      const tReady = await (await p.waitForFunction(() => { const m = document.querySelector('#main'); return m && m.textContent.length > 40 && !/Loading your league/.test(m.textContent) && performance.now(); }, null, { timeout: 120000, polling: 50 })).jsonValue();
      await p.waitForLoadState('load', { timeout: 120000 }); const tLoad = Date.now() - t0;
      const m = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; const fcp = performance.getEntriesByName('first-contentful-paint')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), fcp: fcp ? Math.round(fcp.startTime) : -1 }; });
      runs.push({ tLoad, tReady, ...m, errs: errs.length }); await ctx.close();
    }
    const med = k => runs.map(r => Math.round(r[k])).sort((a, b) => a - b)[1];
    console.log(`OPEN ${name}: first paint ${(med('fcp') / 1000).toFixed(2)} s, scripts done ${(med('dcl') / 1000).toFixed(2)} s, first screen ready ${(med('tReady') / 1000).toFixed(2)} s, everything loaded ${(med('tLoad') / 1000).toFixed(2)} s (median of 3; page errors ${runs[0].errs})`);
  }
  // repeat visit on a slow-4G phone: the offline cache (sw.js) already has the files
  { const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); await p.goto(base + PAGE, { waitUntil: 'load' }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(3000);
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await p.goto(base + PAGE, { waitUntil: 'commit' });
    const t = await (await p.waitForFunction(() => { const m = document.querySelector('#main'); return m && m.textContent.length > 40 && !/Loading your league/.test(m.textContent) && performance.now(); }, null, { timeout: 120000, polling: 50 })).jsonValue();
    console.log(`OPEN phone slow-4G repeat visit (offline cache): first screen ready ${(t / 1000).toFixed(2)} s`); await ctx.close(); }
  await b.close(); srv.close();
}

(async () => { if (what === 'sizes' || what === 'all') sizes(); if (what === 'open' || what === 'all') await open(); if (what === 'sim' || what === 'all') sim(); })();
