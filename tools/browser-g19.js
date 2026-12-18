// G19 + G20 + G24 UI check: draft night deals panel, free agency day-1 recap + grades, Roster moves grade pills, expansion picks with reasons (desktop + phone).
// node tools/browser-g19.js (headless; builds its own franchise save in free agency). Screenshots to /mnt/project-files/screenshots/g19/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g19/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }

const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
while(L.phase!=='off-lottery'&&g++<5000){const ph=L.phase;if(ph==='regular')simDay(L);else if(ph==='regular-done'){processPending(L);startPlayoffs(L);}else if(ph==='playoffs')simPlayoffDay(L);else if(ph==='season-done')startOffseason(L);else if(ph==='off-review')runLottery(L);}
startDraft(L);L.autoDraft=true;DN.rate=1;while(L.phase==='off-draft'){const s=L.draftOrder[L.draftIdx];if(s.owner===3&&autoDraftPick(L))continue;aiDraftPick(L);}DN.rate=0.5;
const defs=xpnCandidates(L).slice(0,2).map((d,i)=>Object.assign({},d,{conf:i?'South':'North'}));xpnPlan(L,defs);
startFA(L);faDay(L);L.xpnShow=null;
L.offers=[];L.alerts=[];L.ivs=[];L.pauseDrama=false;L.pauseIv=false;L.pauseMtg=false;L.pausePress=false;L.pauseWarn=false;
return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_g19.json'), SAVE);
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
    await put('league:slot-g19', txt); await put('slots', JSON.stringify([{ id: 'slot-g19', name: 'g19', mode: 'team', season: 1, phase: 'off-fa', updated: Date.now() }])); await put('current', 'slot-g19');
  }, '/tools/_g19.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const hideToast = "const tb = document.getElementById('todotoast'); if (tb) tb.hidden = true";
  const shot = async (n, scroll) => { await ev(hideToast); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // 1. draft overview: draft night deals panel
  await ev("location.hash='#draft';ui.dpage='over';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const dn = await ev("const e=document.getElementById('dndeals');e?e.innerText:''");
  ok(tag + ' draft deals panel', /Draft night deals · \d/i.test(dn) && /(Moved up|Moved down|Traded out)/.test(dn), dn.slice(0, 120));
  await shot('1-draft-deals', "document.getElementById('dndeals').scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)");
  // 2. free agency overview: day-1 recap with grades
  await ev("location.hash='#fa';ui.faTab='over';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const rc = await ev("const e=document.getElementById('farecap');e?e.innerText:''");
  ok(tag + ' day-1 recap', /Free agency day 1 recap/i.test(rc) && /committed/.test(rc) && /\b[A-F]\b/.test(rc), rc.slice(0, 120));
  await shot('2-fa-recap', "document.getElementById('farecap').scrollIntoView({block:'start'});window.scrollBy(0,-(document.querySelector('header')||{offsetHeight:0}).offsetHeight-10)");
  // 3. Roster moves (league, signings): grade pills
  await ev("location.hash='#rmoves';window.__pbl.render()"); await pg.waitForTimeout(600);
  await ev("ui.rmTab='league';ui.rmF='sign';window.__pbl.render()"); await pg.waitForTimeout(600); await ev(clr);
  ok(tag + ' signing grade pills', await ev("[...document.querySelectorAll('.mvtbl .pill')].some(p=>/^[A-F]$/.test(p.innerText)&&/Signing grade/.test(p.title))"));
  await shot('3-moves-grades', "const e=document.querySelector('.mvtbl');e.scrollIntoView({block:'start'})");
  // 4. expansion page: picks with reasons
  await ev("location.hash='#expansion';window.__pbl.render()"); await pg.waitForTimeout(800); await ev(clr);
  const xw = await ev("document.querySelector('#main').innerText");
  ok(tag + ' expansion why column', /Why/i.test(xw) && /(young, with upside|needed a|fits the coach|fills a need|best player left|good value contract)/.test(xw));
  await shot('4-expansion-why', "const e=document.querySelector('#main details.panel');if(e)e.scrollIntoView({block:'start'})");
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_g19.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
