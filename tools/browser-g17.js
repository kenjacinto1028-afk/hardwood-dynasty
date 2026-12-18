// G17 + G23 UI check: GM offers while employed (franchise save) and coach mode "You and your GM" panel. Desktop + phone.
// node tools/browser-g17.js   Screenshots to /mnt/project-files/screenshots/g17/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g17/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
fs.writeFileSync(path.join(ROOT, 'tools/_g17.json'), zlib.gunzipSync(fs.readFileSync(path.join(ROOT, 'tools/snap/nba-team-s10.json.gz'))));
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { try { localStorage.setItem('pbl-fx', JSON.stringify({ draftShow: false, cer: false, confetti: false, music: false, mute: true })); } catch (e) { } });
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_g17.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML='';const t=document.getElementById('pb-tour');if(t)t.remove()";
  const noOver = () => ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1');
  await ev(clr);
  // G17: two better teams call while you have a job
  const u0 = await ev("const r=L.teams.map(t=>t.id).sort((a,b)=>teamStrength(L,L.teams[b])-teamStrength(L,L.teams[a])),m=r.indexOf(L.user);L.phase='off-review';L.gmOffers=r.filter(id=>id!==L.user).slice(0,2).map(tid=>({tid,s:L.season,rank:r.indexOf(tid)+1,mine:m+1,rep:72}));location.hash='#home';window.__pbl.render();L.user");
  await pg.waitForTimeout(800); await ev(clr);
  ok(tag + ' career note button', await ev("!!document.querySelector('[data-joboffers]')"));
  await pg.click('[data-joboffers]'); await pg.waitForTimeout(500);
  const t1 = await ev("document.querySelector('#modal').innerText");
  ok(tag + ' GM offers dialog', /Teams want you as their GM/i.test(t1) && /Stay with/i.test(t1) && (await ev("document.querySelectorAll('[data-gmmove]').length")) === 2, t1.slice(0, 120));
  await pg.screenshot({ path: SHOT + '1-gm-offers-' + tag + '.png' });
  const tid = await ev("+document.querySelector('[data-gmmove]').dataset.gmmove");
  await pg.click('[data-gmmove]'); await pg.waitForTimeout(800); await ev(clr);
  ok(tag + ' took the job', await ev(`L.user===${tid}&&!!L.teams[${u0}].gm&&!(L.gmOffers||[]).length`));
  ok(tag + ' no overflow (franchise)', await noOver());
  // G23: coach mode trust panel
  await ev(`cmBegin(L,${u0},'Coach Test');L.phase='regular';location.hash='#cmjob';window.__pbl.render()`); await pg.waitForTimeout(800); await ev(clr);
  ok(tag + ' trust panel', await ev("!!document.getElementById('cmtrust')&&/You and your GM/i.test(document.getElementById('cmtrust').innerText)"));
  await pg.click('[data-cmkeepadd]'); await pg.waitForTimeout(500); await ev(clr);
  ok(tag + ' keep list add', await ev("(L.cm.keep||[]).length===1&&!!document.querySelector('[data-cmkeepdel]')"));
  await pg.click('[data-cmask="+"]'); await pg.waitForTimeout(500); await ev(clr);
  ok(tag + ' request sent', await ev("!!L.cm.ask&&!!document.querySelector('[data-cmask=\"-\"]')"));
  await ev("document.getElementById('cmtrust').scrollIntoView({block:'start'})"); await pg.waitForTimeout(250);
  await pg.screenshot({ path: SHOT + '2-coach-gm-trust-' + tag + '.png' });
  ok(tag + ' no overflow (coach)', await noOver());
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_g17.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
