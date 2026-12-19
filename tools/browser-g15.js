// G15 + G21 UI check: All-Star snubs, Stories, storylines, topical press question, former-team commentary (desktop + phone). node tools/browser-g15.js
// Uses the franchise save tools/snap/nba-team-s10.json.gz. Screenshots to /mnt/project-files/screenshots/g15/.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = process.env.SHOT || '/mnt/project-files/screenshots/g15/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip', '.webmanifest': 'application/json' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
try { fs.mkdirSync(SHOT, { recursive: true }); } catch (e) { }
const SAVE = process.env.SAVEF || 'tools/snap/nba-team-s10.json.gz';
fs.writeFileSync(path.join(ROOT, 'tools/_g15.json'), zlib.gunzipSync(fs.readFileSync(path.join(ROOT, SAVE))));
const PREP = process.env.PREP || '';
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: touch ? 844 : 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { try { localStorage.setItem('pbl-fx', JSON.stringify({ draftShow: false, cer: false, confetti: false, music: false, mute: true, stories: false })); } catch (e) { } });
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-t', txt); await put('slots', JSON.stringify([{ id: 'slot-t', name: 't', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-t');
  }, '/tools/_g15.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  const clr = "document.querySelector('#modal').innerHTML='';const f=document.getElementById('fx-modal');if(f)f.innerHTML=''";
  await ev(clr);
  const shot = async (n, scroll) => { await ev("const tb=document.getElementById('todotoast');if(tb)tb.hidden=true"); if (scroll) { await ev(scroll); await pg.waitForTimeout(250); } await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  // half a season, then the All-Star selection (snubs)
  await ev("let g=0;while(L.phase==='regular'&&L.day<allStarDay(L)&&g++<400)simDay(L);if(!L.allStar||L.allStar.s!==L.season)runAllStar(L);L.allStar.shown=true;const h=L.allStarHist[L.season];if(!(h.snubs||[]).length){STX.snubK=0.85;h.snubs=L.allStar.snubs=asSnubs(L,h.rosters);STX.snubK=1;}window.__pbl.save()");
  const nsn = await ev("(L.allStarHist[L.season].snubs||[]).length");
  ok(tag + ' snubs picked', nsn >= 1 && nsn <= 4, nsn);
  await ev("location.hash='#awards'"); await pg.waitForTimeout(800); await ev(clr);
  const st = await ev("const e=document.getElementById('as-snubs');e?e.innerText:''");
  ok(tag + ' snubs table', /Made it instead/i.test(st), st.slice(0, 120));
  await shot('1-all-star-snubs', "document.getElementById('as-snubs').scrollIntoView({block:'center'})");
  // a storyline from a real move on your team + the Stories page
  await ev("const t=L.teams[L.user],p=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr)[1];stxAdd(L,{k:'newhome',pid:p.id,tid:t.id,from:(t.id+1)%L.teams.length,how:'trade',mid:1},true);window.__pbl.save()");
  await ev("location.hash='#preview'"); await pg.waitForTimeout(800); await ev(clr);
  const pv = await ev("document.getElementById('main').innerText");
  ok(tag + ' new-home storyline', /New home:/.test(pv));
  await shot('2-storylines', "const h=[...document.querySelectorAll('h3')].find(x=>x.textContent==='Storylines');if(h)h.scrollIntoView({block:'start'});window.scrollBy(0,-70)");
  await ev("ui.p3stF='all';location.hash='#stories'"); await pg.waitForTimeout(800); await ev(clr);
  const sp = await ev("document.getElementById('main').innerText");
  ok(tag + ' stories show the snub', /All-Star snub/i.test(sp));
  await shot('3-stories-snub', "const c=[...document.querySelectorAll('.p3-stcard')].find(x=>/All-Star snub/i.test(x.innerText));if(c)c.scrollIntoView({block:'center'})");
  // topical press question: your best player asked out
  await ev("const t=L.teams[L.user],s=rosterOf(L,t).sort((a,b)=>b.ovr-a.ovr)[0];s.tradeReq=L.season;s.sreq={s:L.season,tid:t.id,at:0,teams:[],wk:1};L.press=null;pressTrigger(L,'streakL',{n:5});answerPress(L,0,'deflect');window.__pbl.save()");
  await ev("window.__pbl.pressDialog()"); await pg.waitForTimeout(700);
  const pd = await ev("document.getElementById('modal').innerText");
  ok(tag + ' press asks about the request', /wants out|trade request|asking for a trade/.test(pd), pd.slice(0, 160));
  await pg.screenshot({ path: SHOT + '4-press-sreq-' + tag + '.png' });
  await ev(clr);
  // former-team commentary line
  const cm = await ev("const g=[...L.games].reverse().find(x=>x.pbp&&x.pbp.length&&x.box);if(!g)'';else{const r=g.box.find(b=>b[2]>0&&b[3]>=6);const p=L.players[r[0]];p.exF={tid:r[1]===0?g.away:g.home,s:L.season};const lines=window.__pbl.lvTickerLines(Object.assign({},g,{id:'x'+Date.now()}));delete p.exF;lines.filter(x=>/Storyline:|against the team/.test(x.txt)).map(x=>x.txt).join(' | ')}");
  ok(tag + ' commentary former team', /Storyline:/.test(cm), cm.slice(0, 200));
  ok(tag + ' no overflow', !(await ev('document.documentElement.scrollWidth>document.documentElement.clientWidth+1')));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_g15.json')); } catch (e) { } console.error(bad ? `${bad} FAIL` : 'ALL PASS'); process.exit(bad ? 1 : 0); })();
