// H1 UI check: Blurry ratings. New-league choice, ~ reads on your roster, staff report, stats pull line, How it works, Settings switch.
// node tools/browser-h1.js (headless; builds its own blurry franchise save). Screenshots to /mnt/project-files/screenshots/h1/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/h1/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3,blur:true});let g=0;
while(L.phase==='regular'&&L.day<45&&g++<600)simDay(L);L.offers=[];
const oth=active(L).filter(p=>p.team!=null&&p.team!==3&&!p.prospect).map(p=>({p,d:blurPull(L,p)})).sort((a,b)=>b.d-a.d);
const own=rosterOf(L,L.teams[3]).sort((a,b)=>b.ovr-a.ovr)[0];
L.h1={hot:oth[0].p.id,own:own.id};
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_h1.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-h1', txt); await put('slots', JSON.stringify([{ id: 'slot-h1', name: 'h1', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-h1');
  }, '/tools/_h1.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const shot = async (n, scroll) => { await ev("const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(200); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const txt = () => ev("document.querySelector('#main').innerText");
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  const G = await ev("L.h1");
  // 1 roster: own players show ~ reads
  await ev("ui.player=null;ui.view='myteam';ui.mtab='roster';ui.teamTab='overview';window.__pbl.render()"); await pg.waitForTimeout(800);
  const n = await ev("document.querySelectorAll('#main .rdq').length");
  ok(tag + ' roster shows reads (~)', n >= 8, n);
  ok(tag + ' own read tooltip says blurry', await ev("[...document.querySelectorAll('#main .rdq')].some(x=>/Blurry ratings/.test(x.title))"));
  await shot('1-roster-reads', "(()=>{const t=document.querySelector('#main .rdq').closest('table')||document.querySelector('#main .rdq');window.scrollTo(0,t.getBoundingClientRect().top+scrollY-(innerWidth<600?150:110));})()"); ok(tag + ' no overflow (roster)', !(await overflow()));
  // 2 own player: staff report
  await ev(`ui.player=${G.own};window.__pbl.render()`); await pg.waitForTimeout(900);
  let t = await txt();
  ok(tag + ' own player staff report', /Staff report/i.test(t) && /Our read: \d+/.test(t), (t.match(/Our read[^\n]*/) || [])[0]);
  await shot('2-own-staff-report', "[...document.querySelectorAll('h3')].filter(h=>/Staff report/.test(h.textContent)).slice(0,1).forEach(h=>{const sec=h.closest('section')||h;window.scrollTo(0,sec.getBoundingClientRect().top+scrollY-(innerWidth<600?150:110));})");
  // 3 hot-stats player on another team: stats push the read up
  await ev(`ui.player=${G.hot};window.__pbl.render()`); await pg.waitForTimeout(900);
  t = await txt();
  ok(tag + ' stats pull line', /His box stats move our read up \d+/.test(t), (t.match(/His box stats[^\n]*/) || [])[0]);
  await shot('3-stats-push-read', "[...document.querySelectorAll('h3')].filter(h=>/Pro scouting report/.test(h.textContent)).slice(0,1).forEach(h=>{const sec=h.closest('section')||h;window.scrollTo(0,sec.getBoundingClientRect().top+scrollY-(innerWidth<600?150:110));})"); ok(tag + ' no overflow (player)', !(await overflow()));
  // 4 settings switch
  await ev("ui.player=null;window.__pbl.render();FX.openSettings()"); await pg.waitForTimeout(600);
  ok(tag + ' settings shows Blurry ratings', await ev("/Blurry ratings/.test(document.getElementById('fx-modal').innerText)"));
  await shot('4-settings', "(document.getElementById('fx-blur')||document.body).scrollIntoView({block:'center'})");
  await ev("document.getElementById('fx-modal').innerHTML=''");
  // 5 how it works
  await ev("ui.view='rules';window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' how it works section', /Blurry ratings/i.test(await txt()) && /On in this league/i.test(await txt()));
  await shot('5-how-it-works', "[...document.querySelectorAll('h3')].filter(h=>/^Blurry ratings$/.test(h.textContent)).slice(0,1).forEach(h=>{const sec=h.closest('section')||h;window.scrollTo(0,sec.getBoundingClientRect().top+scrollY-(innerWidth<600?150:110));})");
  // 6 new-league screen: Ratings choice
  await ev("ui.setupOpen=true;ui.setup.mode='team';ui.setup.blur=true;window.__pbl.render()"); await pg.waitForTimeout(700);
  ok(tag + ' setup ratings choice', await ev("!!document.querySelector('[data-setblur=\"1\"].on')"));
  await shot('6-new-league-choice', "(document.querySelector('[data-setblur]')||document.body).scrollIntoView({block:'center'})");
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
