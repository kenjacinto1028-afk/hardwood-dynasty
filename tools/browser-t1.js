// T1 UI check: What's new tour, Settings button, new to-do items, owner goal bar, new achievements on the GM profile (desktop + phone).
// node tools/browser-t1.js   Uses tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/t1/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/t1/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
fs.writeFileSync(path.join(ROOT, 'tools/_t1.json'), zlib.gunzipSync(fs.readFileSync(path.join(ROOT, 'tools/snap/nba-team-s10.json.gz'))));
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  // an existing player: main tour done before, What's new not seen yet
  await pg.evaluate(() => { try { localStorage.setItem('pbl-fx', JSON.stringify({ draftShow: false, cer: false, confetti: false, music: false, mute: true })); localStorage.setItem('pbl-tour', 'done'); } catch (e) { } });
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_t1.json');
  await pg.reload(); await pg.waitForTimeout(4000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  const hideToast = "const tb=document.getElementById('todotoast');if(tb)tb.hidden=true";
  // 1. the What's new tour opens by itself once (popups closed first)
  for (let i = 0; i < 6 && !(await ev("!!document.getElementById('pb-tour')")); i++) { await ev(clr); await ev('window.__pbl.render()'); await pg.waitForTimeout(1300); }
  const t0 = await ev("const o=document.getElementById('pb-tour');o?o.innerText:''");
  ok(tag + " What's new tour auto-opens", /What's new/i.test(t0) && /1 \/ 17/.test(t0), t0.slice(0, 80));
  await ev(hideToast); await pg.screenshot({ path: SHOT + '1-whats-new-' + tag + '.png' });
  let all = []; for (let i = 0; i < 17; i++) { all.push(await ev("document.querySelector('#pb-tour h3').innerText")); if (i === 10) { await ev(hideToast); await pg.screenshot({ path: SHOT + '2-tour-automation-' + tag + '.png' }); } await pg.click('#pb-next'); await pg.waitForTimeout(150); }
  ok(tag + ' tour has all 17 cards and closes', all.length === 17 && !(await ev("!!document.getElementById('pb-tour')")), all);
  ok(tag + ' tour remembered', (await ev("localStorage.getItem('pbl-tour-new-dec17b')")) === 'done');
  // 2. Settings button reopens it
  await ev("document.getElementById('b-settings')?document.getElementById('b-settings').click():document.getElementById('b-more').click()"); await pg.waitForTimeout(500);
  if (!(await ev("!!document.getElementById('fx-tournew')"))) { await ev("const x=[...document.querySelectorAll('button,a')].find(e=>/Settings/.test(e.innerText||''));if(x)x.click()"); await pg.waitForTimeout(500); }
  ok(tag + " Settings has What's new", await ev("!!document.getElementById('fx-tournew')"));
  await ev("document.getElementById('fx-tournew').scrollIntoView({block:'center'})"); await pg.waitForTimeout(200); await pg.screenshot({ path: SHOT + '3-settings-' + tag + '.png' });
  await ev("document.getElementById('fx-tournew').click()"); await pg.waitForTimeout(400);
  ok(tag + ' button opens the tour', /1 \/ 17/.test(await ev("const o=document.getElementById('pb-tour');o?o.innerText:''")));
  await ev("document.getElementById('pb-skip').click()");
  // 3. to-do: new items (all phases) + owner big moves on the goal bar
  await pg.evaluate(() => { const L = window.__pbl.L, t = L.teams[L.user]; t.owner.mv = { s: L.season, sum: -7, list: [{ k: 'trade', d: -7, raw: -7, txt: 'did not like a trade', day: L.day }] }; L.gmOffers = [{ tid: (L.user + 1) % L.teams.length, s: L.season, rank: 3, mine: 9, rep: 70 }]; L.me.stints[L.me.stints.length - 1].from = L.season; L.foRep = { [L.season]: { rows: {}, mine: { tid: L.user, g: 'A', rk: 1, n: 30 } } }; });
  await ev("location.hash='#myteam'"); await pg.waitForTimeout(500);
  await ev("ui.mtab='roster';ui.teamTab='overview';ui.todoAll=true;L.todo&&(L.todo.fold=false);window.__pbl.render()"); await pg.waitForTimeout(600); await ev(clr); await ev(hideToast);
  const td = await ev("const e=document.getElementById('todo');e?e.innerText:''");
  ok(tag + ' new to-do items', ['Meet your staff', 'Pick what your staff handles', '3-year cap planner', 'Star watch', "owner didn't like", 'season report'].every(x => td.includes(x)), td.slice(0, 120));
  await ev("const e=[...document.querySelectorAll('.todo-row')].find(r=>/Meet your staff/.test(r.innerText));e&&e.scrollIntoView({block:'start'});window.scrollBy(0,-260)"); await pg.waitForTimeout(250); await pg.screenshot({ path: SHOT + '4-todo-' + tag + '.png' });
  const gb = await ev("const e=document.querySelector('.goalbar');e?e.innerText:''");
  ok(tag + ' goal bar shows big-move trust', /big moves -7 trust/.test(gb), gb);
  // the staff item ticks itself once the Staff panel is seen
  await ev("ui.mtab='office';window.__pbl.render()"); await pg.waitForTimeout(400);
  ok(tag + ' staff item ticks itself', await ev("!!(L.todo.seen&&L.todo.seen.staff)"));
  // 4. achievements on the GM profile
  await pg.evaluate(() => { const L = window.__pbl.L; for (const k of ['bluff', 'starhunt', 'machine', 'elitestaff']) window.__pbl.L.me.ach[k] = L.season; });
  await ev("location.hash='#coaches'"); await pg.waitForTimeout(400); await ev("ui.stab='me';window.__pbl.render()"); await pg.waitForTimeout(500); await ev(clr); await ev(hideToast);
  const ach = await ev("document.getElementById('main').innerText");
  ok(tag + ' new achievements listed', /Called his bluff/.test(ach) && /Hired away/.test(ach) && /Front office machine/.test(ach));
  await ev("const h=[...document.querySelectorAll('h3')].find(e=>e.innerText.trim()==='Achievements');h&&h.scrollIntoView({block:'start'})"); await pg.waitForTimeout(250); await pg.screenshot({ path: SHOT + '5-achievements-' + tag + '.png' });
  // 5. How it works list
  await ev("location.hash='#rules'"); await pg.waitForTimeout(500); await ev(clr); await ev(hideToast); await ev("const h=[...document.querySelectorAll('h3')].find(e=>/since Dec 17/.test(e.innerText));h&&h.scrollIntoView({block:'start'})"); await pg.waitForTimeout(250); await pg.screenshot({ path: SHOT + '6-how-it-works-' + tag + '.png' });
  ok(tag + " How it works What's new", /What's new \(since Dec 17\)/i.test(await ev("document.getElementById('main').innerText")));
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_t1.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
