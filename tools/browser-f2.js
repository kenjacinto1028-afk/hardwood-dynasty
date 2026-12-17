// F2.4 UI checks: coached live game, huddle screen (timeout, tap-swap, play call, back, pause setting).
// gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json, then:
//   node tools/browser-f2.js [PAGE] [SAVE]      (PAGE = index.html or pbl-single.html)
// No web server needed: the page is served from this folder through Playwright (page.route).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PAGE = process.argv[2] || 'index.html', SAVE = process.argv[3] || 'tools/_t1.json', BASE = 'http://pbl.test/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
const res = [];
const ok = (n, c, x) => { const l = (c ? 'PASS ' : 'FAIL ') + n + (x !== undefined && x !== '' ? '  [' + JSON.stringify(x) + ']' : ''); res.push(l); console.error(l); };
const ev = (pg, js) => pg.evaluate(js0 => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(js0); }, js);
const wait = (pg, ms) => pg.waitForTimeout(ms);
const closeModals = pg => pg.evaluate(() => { document.querySelector('#modal').innerHTML = ''; const m = document.getElementById('fx-modal'); if (m) m.innerHTML = ''; });

async function load(W, touch) {
  const b = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: MIME[path.extname(f)] || 'application/octet-stream' }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(BASE + PAGE); await wait(pg, 1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-f2', txt); await put('slots', JSON.stringify([{ id: 'slot-f2', name: 'f2', mode: 'team', season: 11, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-f2');
  }, '/' + SAVE);
  await pg.reload(); await wait(pg, 5000); await closeModals(pg);
  return { b, pg, errs };
}

async function run(W, touch) {
  const { b, pg, errs } = await load(W, touch), T = `${W}px: `, click = s => touch ? pg.tap(s) : pg.click(s);
  let live = false;
  for (let k = 0; k < 6 && !live; k++) {
    if (!await ev(pg, "!!document.querySelector('#simctl [data-sim=\"live\"]')")) { await click('#simctl [data-sim="day"]'); await wait(pg, 3000); await closeModals(pg); continue; }
    await pg.evaluate(() => { const m = document.querySelector('#simctl .sim-more'); if (m && getComputedStyle(m).display !== 'none' && !document.querySelector('#simctl.open')) m.click(); }); await click('#simctl [data-sim="live"]'); await wait(pg, 3000); await closeModals(pg);
    live = await ev(pg, '!!ui.cg');
  }
  ok(T + 'coached live game started', live);
  if (live) {
    await click('[data-lv="sp:4"]'); await wait(pg, 1500);
    ok(T + 'compact strip: 5 small cards + timeout + open huddle', await ev(pg, "document.querySelectorAll('.cg-panel .hc-mini').length===5&&!!document.querySelector('[data-cg=\"to\"]')&&!!document.querySelector('[data-cg=\"open\"]')&&!document.querySelector('.hd-ov')"));
    // F2.5: court scenes for the new plays, alley-oop, rings and clutch on a copy of a real shot entry
    const cs = await ev(pg, `(()=>{ const g0=ui.cg.g||{}, log=g0.pbp||[]; let i=log.findIndex(e=>e[7]&&e[7].some((v,k)=>k%3===1&&v===3&&e[7][k+1]>0)&&e[8]); if(i<0) return {skip:true}; const out={};
      for(const pl of ['slip','flare','drag','roll']) for(const lob of [false,true]){ const e=log[i].slice(); e[11]=[pl,e[8][0],0,'drop',0]; if(lob){ e[3]='alley-oop '+e[3]; e[7]=[...e[7],e[8][1],10,1]; } const g={...g0,id:777,pbp:[...log.slice(0,i),e,{...[]}].slice(0,i+1)}; g.pbp[i]=e; try{ COURT.live(g,i+1,800); out[pl+(lob?'L':'')]=Object.keys(COURT.scenes.live.dots).length; }catch(x){ out[pl+(lob?'L':'')]='ERR '+x; } }
      const g1={...g0,id:778,pbp:log.slice(0,i+1)}; g1.pbp=log.slice(0,i).concat([log[i].slice()]); g1.pbp[i][6]+='C'; COURT.live(g1,i+1,800); out.clutch=!!COURT.scenes.live.clutch; return out; })()`);
    ok(T + 'court scenes slip/flare/drag/alley-oop + clutch build', cs.skip || (cs.slip === 10 && cs.flare === 10 && cs.drag === 10 && cs.slipL === 10 && cs.dragL === 10 && cs.clutch === true), cs);
    await click('[data-cg="to"]'); await wait(pg, 500);
    ok(T + 'timeout opens the huddle', await ev(pg, "!!document.querySelector('.hd-ov')&&document.querySelectorAll('.hd-ov .hc.fl').length===5&&document.querySelectorAll('.hd-ov .hc.bn').length>=3"));
    ok(T + 'huddle header: score, timeouts, fouls', await ev(pg, "/Timeouts/.test(document.querySelector('.hd-head').textContent)&&/Team fouls/.test(document.querySelector('.hd-head').textContent)"));
    ok(T + 'game paused in huddle', await ev(pg, 'ui.lv.paused'));
    const i0 = await ev(pg, 'ui.lv.i'); await wait(pg, 1200);
    ok(T + 'game does not advance in the huddle', i0 === await ev(pg, 'ui.lv.i'));
    ok(T + 'cards show energy bar and line', await ev(pg, "[...document.querySelectorAll('.hd-ov .hc')].every(c=>c.querySelector('.hc-en')&&/pts/.test(c.textContent))"));
    if (touch) ok(T + 'phone: 2 cards per row, 44px+ taps', await ev(pg, "(()=>{const r=[...document.querySelectorAll('.hd-ov .hc.fl')].map(c=>c.getBoundingClientRect());return r[0].top===r[1].top&&r[2].top>r[0].top&&[...document.querySelectorAll('.hd-ov .hc-b')].every(b=>b.getBoundingClientRect().height>=44)})()"));
    const ids = await ev(pg, "(()=>{const c=ui.cg,G=c.me===0?c.lg.ctx.H:c.lg.ctx.A;return {f:+document.querySelector('.hd-ov .hc.fl .hc-b').dataset.cgc,b:+document.querySelector('.hd-ov .hc.bn .hc-b').dataset.cgc}})()");
    await click(`.hd-ov .hc.fl [data-cgc="${ids.f}"]`); await wait(pg, 200);
    ok(T + 'tap floor card selects it', await ev(pg, "document.querySelectorAll('.hd-ov .hc.sel').length===1"));
    await click(`.hd-ov .hc.bn [data-cgc="${ids.b}"]`); await wait(pg, 300);
    ok(T + 'tap bench card swaps the players', await ev(pg, `(()=>{const c=ui.cg,G=c.me===0?c.lg.ctx.H:c.lg.ctx.A;return G.court.some(p=>p&&p.id===${ids.b})&&!G.court.some(p=>p&&p.id===${ids.f})})()`));
    ok(T + 'swap message shown', await ev(pg, "/ in for /.test(document.querySelector('.hd-ov .cg-msg').textContent)"));
    await click('.hd-ov [data-cg="sug"]'); await wait(pg, 300);
    ok(T + 'suggested subs answers', await ev(pg, "/Suggested|Nobody/.test(document.querySelector('.hd-ov .cg-msg').textContent)"));
    await pg.selectOption('.hd-ov [data-cgplay]', 'slip'); await wait(pg, 300);
    ok(T + 'play call changes (slip)', await ev(pg, "(ui.cg.me===0?ui.cg.lg.ctx.H:ui.cg.lg.ctx.A).uPlay==='slip'&&/Slip/i.test(document.querySelector('.hd-ov .cg-tip').textContent)"));
    ok(T + 'no page side-scroll', await ev(pg, 'document.documentElement.scrollWidth<=innerWidth+1'));
    await pg.screenshot({ path: `tools/_f2-huddle-${W}.png` }); if (touch && fs.existsSync('/mnt/project-files/screenshots')) await pg.screenshot({ path: '/mnt/project-files/screenshots/38-huddle-phone.png' });
    await click('.hd-ov [data-cgpause]'); await wait(pg, 200);
    ok(T + 'pause setting saved on the team', await ev(pg, 'L.teams[L.user].cgPause===true'));
    await click('.hd-ov [data-cg="back"]'); await wait(pg, 600);
    ok(T + 'back closes the huddle and resumes', await ev(pg, "!document.querySelector('.hd-ov')&&!ui.lv.paused"));
    // let it run: the setting should stop us at a quarter break or clutch time
    let stops = 0, lastQ = '';
    for (let k = 0; k < 60; k++) {
      if (await ev(pg, '!ui.cg')) break;
      if (await ev(pg, "!!document.querySelector('.hd-ov')")) { stops++; lastQ = await ev(pg, "document.querySelector('.hd-ov .cg-msg').textContent"); if (stops >= 2) break; await click('.hd-ov [data-cg="back"]'); }
      await wait(pg, 500);
    }
    ok(T + 'setting on: game paused itself in a huddle', stops >= 1, lastQ);
    await ev(pg, "(()=>{const t=L.teams[L.user];t.cgPause=false})()");
    if (await ev(pg, "!!document.querySelector('.hd-ov')")) await click('.hd-ov [data-cg="back"]');
    await click('[data-lv="sp:inst"]'); await wait(pg, 7000); await closeModals(pg);
    ok(T + 'game finishes', await ev(pg, '!ui.cg'));
    // F2.8b: Settings toggle in sync with the team flag, box score markers, clutch line
    await pg.evaluate(() => window.FX.openSettings()); await wait(pg, 400);
    ok(T + 'settings has the pause toggle, unchecked', await ev(pg, "(()=>{const c=document.querySelector('#fx-modal [data-cgpause]');return !!c&&c.checked===false})()"));
    await pg.evaluate(() => document.querySelector('#fx-modal [data-cgpause]').click()); await wait(pg, 200);
    ok(T + 'settings toggle sets team flag', await ev(pg, 'L.teams[L.user].cgPause===true'));
    await ev(pg, "(()=>{L.teams[L.user].cgPause=false})()"); await closeModals(pg);
    const gid = await ev(pg, "(()=>{const g=[...L.games].reverse().find(g=>g.pbp&&(g.home===L.user||g.away===L.user));return g?g.id:null})()");
    await ev(pg, `(()=>{const g=L.games.find(g=>g.id===${gid});g.f2=Object.assign({},g.f2);const r=g.box.filter(r=>r[1]===(g.home===L.user?0:1));g.f2[r[0][0]]=[40,1];g.f2[r[1][0]]=[90,-1];ui.liveMode=null;ui.game=${gid};window.__pbl.render()})()`); await wait(pg, 400);
    ok(T + 'box score shows hot, cold and low energy markers', await ev(pg, "(()=>{const t=document.querySelector('#main').textContent;return /\\u{1F525}/u.test(t)&&/\\u{1F9CA}/u.test(t)&&/Low energy/.test(t)})()"));
    if (touch && fs.existsSync('/mnt/project-files/screenshots')) { await pg.evaluate(() => document.querySelector('#main table').scrollIntoView()); await pg.screenshot({ path: '/mnt/project-files/screenshots/39-boxscore-f2-phone.png' }); }
    await ev(pg, `(()=>{const g=L.games.find(g=>g.id===${gid});delete g.f2.__x;const p=L.players[g.box.filter(r=>r[1]===(g.home===L.user?0:1))[0][0]];p.stats.cl=[10,20,20,12,5,3];p.stats.rs=Object.assign({},p.stats.rs,{fga:100,fgm:40});ui.game=null;window.__pbl.openPlayer(p.id)})()`); await wait(pg, 400);
    ok(T + 'player page clutch line with rating', await ev(pg, "(()=>{const e=document.querySelector('#clutchline');return !!e&&/Ice cold/.test(e.textContent)&&/12-20/.test(e.textContent)})()"));
  }
  ok(T + 'no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => {
  await run(1300, false);
  await run(390, true);
  console.log(res.join('\n')); console.log(`${res.filter(r => r.startsWith('PASS')).length}/${res.length} passed`);
})();
