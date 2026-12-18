// G4 UI check: coach trust block, leave popup, AI keep line. node tools/browser-g4.js  (headless; builds its own team-mode save). Screenshots to /mnt/project-files/screenshots/g4/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/g4/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase==='regular'&&L.day<tradeOpenDay(L)+9&&g++<600)simDay(L);L.offers=[];teRefresh(L,true);return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g4.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-g4', txt); await put('slots', JSON.stringify([{ id: 'slot-g4', name: 'g4', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-g4');
  }, '/tools/_g4.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  // before each shot: hide the to-do toast (it covers the popup buttons) and optionally scroll a target into view
  const shot = async (n, scroll) => { await ev("const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(200); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const trustIntoView = "[...document.querySelectorAll('h4')].filter(h => /Trust with you/.test(h.textContent)).forEach(h => h.scrollIntoView({ block: 'center' }))";
  const txt = () => ev("document.querySelector('#main').textContent");
  const overflow = () => ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1');
  await ev("csAdd(L,-4,'This trade hurts our team.','trade');csAsk(L,'deadline');ui.player=null;ui.coach=L.teams[L.user].coach.id;ui.view='coach';window.__pbl.render()"); await pg.waitForTimeout(700);
  let t = await txt();
  if (!/Trust with you/.test(t)) { await ev("ui.view='myteam';window.__pbl.render()"); await pg.waitForTimeout(600); t = await txt(); }
  ok(tag + ' trust block renders', /Trust with you/.test(t) && /Game effort/.test(t) && /His ask/.test(t) && /This trade hurts/.test(t));
  await shot('1-coach-trust', trustIntoView); ok(tag + ' no horizontal overflow (coach panel)', !(await overflow()));
  await ev("csOf(L).v=20;csOf(L).low=4;L.coachOut={s:L.season,cid:L.teams[L.user].coach.id,day:L.day,id:'t1'};window.__pbl.render()"); await pg.waitForTimeout(400);
  await pg.evaluate(() => { const b = document.querySelector('[data-sim="coachOut"]'); if (b) b.click(); else window.__pbl.ui.__x = 1; }); await pg.waitForTimeout(500);
  const has = await ev("!!document.querySelector('#co-go')");
  ok(tag + ' leave popup with both buttons', has && await ev("!!document.querySelector('#co-stay')"));
  await shot('2-leave-popup'); ok(tag + ' no horizontal overflow (popup)', !(await overflow()));
  await pg.click('#co-stay'); await pg.waitForTimeout(500);
  ok(tag + ' stay: trust 40, request closed', await ev("csOf(L).v===40&&!L.coachOut"));
  await ev("L.coachOut={s:L.season,cid:L.teams[L.user].coach.id,day:L.day,id:'t2'};window.__pbl.render()"); await pg.waitForTimeout(400); await pg.evaluate(() => document.querySelector('[data-sim="coachOut"]').click()); await pg.waitForTimeout(400);
  const old = await ev('L.teams[L.user].coach.name'); await pg.click('#co-go'); await pg.waitForTimeout(500);
  ok(tag + ' go: new interim coach, no money owed', await ev(`L.teams[L.user].coach.name!==${JSON.stringify(old)}&&L.teams[L.user].coach.interim&&!(L.teams[L.user].coachOwed||[]).length`));
  const ck = await ev("(L.teams.find(t=>t.id!==L.user&&t.te&&t.te.ckTxt)||{id:-1}).id");
  if (ck >= 0) { await ev(`ui.view='team';ui.team=${ck};window.__pbl.render()`); await pg.waitForTimeout(600); }
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
