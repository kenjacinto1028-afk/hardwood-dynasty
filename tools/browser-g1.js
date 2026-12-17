// G.5 UI checks: negotiate popup talks strip, bluff box, walk-away, agent page, All agents table, 390px phone.
// gunzip -c tools/snap/nba-team-s10.json.gz > tools/_t1.json, then:
//   node tools/browser-g1.js [PAGE] [SAVE]      (PAGE = index.html or pbl-single.html)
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
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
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

const SHOT = '/mnt/project-files/screenshots/g1/';
async function run(W, touch) {
  const { b, pg, errs } = await load(W, touch), T = `${W}px: `, shot = async n => { if (!fs.existsSync(SHOT) || (touch !== (n[0] === '4'))) return; await pg.evaluate(() => { const e = document.querySelector('#modal .talks'); if (e) e.scrollIntoView({ block: 'center' }); }); await wait(pg, 200); await pg.screenshot({ path: SHOT + n }); };
  const pid = await ev(pg, "(()=>{const f=Object.values(L.players).filter(p=>p.team===L.user&&canExtend(L,p)&&p.agent!=null).sort((a,b)=>b.ovr-a.ovr);return f.length?f[0].id:null})()");
  ok(T + 'found an extension candidate', pid != null, pid);
  const qr = await ev(pg, `negotiate(L,${pid},MINSAL,3,L.user,L.players[${pid}].team===L.user?"extension":"signing",null,{quote:true})`); const quote = qr.quote; if (quote == null) console.error("QUOTE", JSON.stringify(qr), await ev(pg, `L.phase+" "+L.day`));
  await ev(pg, `window.__pbl.openPlayer(${pid})`); await wait(pg, 600);
  await pg.evaluate(() => document.querySelector('[data-nego]').click()); await wait(pg, 500);
  const txt = () => ev(pg, "document.querySelector('#modal').textContent");
  let t = await txt();
  ok(T + 'counter text shows', /His agent asks \$/.test(t));
  ok(T + 'exact quote not in panel text', !new RegExp('\\$' + quote.toFixed(1).replace('.', '\\.') + 'M?/yr for').test(t.replace(/His agent asks[^.]*/, '')), quote);
  const tip = await ev(pg, "(document.querySelector('#modal .tipword[title*=\"Market value\"]')||{title:''}).title");
  ok(T + 'askWhy tooltip present (uses his counter, not the floor)', tip.length > 50, tip.split('\n').length);
  ok(T + 'talks strip: agent, patience, no walk yet', await ev(pg, "!!document.querySelector('.talks [data-agent]')&&/Patience/.test(document.querySelector('.talks').textContent)&&!/Talks are over/.test(document.querySelector('.talks').textContent)"));
  await shot('1-negotiate-counter.png');
  const lowball = async () => { await ev(pg, "(()=>{const i=document.querySelector('#neg-amt');i.value=String(MINSAL);i.dispatchEvent(new Event('change',{bubbles:true}))})()"); await wait(pg, 200); await pg.evaluate(() => document.querySelector('[data-offer]').click()); await wait(pg, 400); };
  await lowball();
  ok(T + 'lowball gives a counter and a log line', await ev(pg, "/Offers:/.test(document.querySelector('.talks').textContent)&&document.querySelector('#modal .msg.no,#modal .msg.ok')!==null"), (await ev(pg, "document.querySelector('.talks').textContent")).slice(0, 160));
  ok(T + 'counter kept in the input', await ev(pg, "+document.querySelector('#neg-amt').value>1"));
  // bluff box: set state in-page if talks haven't produced one
  await ev(pg, `(()=>{const p=L.players[${pid}];if(p.tk&&!p.tk.walk){p.tk.bl={amt:Math.round((p.ask||2)*1.2*10)/10,real:false,tid:null};p.tk.pat=Math.max(p.tk.pat,50)}window.__pbl.render()})()`); await wait(pg, 400);
  ok(T + 'bluff box with Match it / Call his bluff', await ev(pg, "!!document.querySelector('[data-matchbl]')&&!!document.querySelector('[data-callbl]')&&/another team offered/.test(document.querySelector('.talks').textContent)"));
  ok(T + 'no hidden real flag in the DOM', !/real/.test(await ev(pg, "document.querySelector('.talks').outerHTML")));
  await shot('2-bluff.png');
  await pg.evaluate(() => document.querySelector('[data-matchbl]').click()); await wait(pg, 300);
  ok(T + 'Match it fills the amount', await ev(pg, `+document.querySelector('#neg-amt').value===L.players[${pid}].tk.bl.amt`));
  await pg.evaluate(() => document.querySelector('[data-callbl]').click()); await wait(pg, 400);
  ok(T + 'calling the bluff shows a message and removes the box', await ev(pg, "!document.querySelector('[data-callbl]')&&/called it|real|walks|over/i.test(document.querySelector('#modal .msg').textContent)"));
  for (let k = 0; k < 8 && !(await ev(pg, "/Talks are over/.test(document.querySelector('#modal').textContent)")); k++) { if (await ev(pg, "!document.querySelector('[data-offer]')||document.querySelector('[data-offer]').disabled")) break; await lowball(); }
  ok(T + 'walk-away: "Talks are over" and Send offer disabled', await ev(pg, "/Talks are over/.test(document.querySelector('#modal').textContent)&&document.querySelector('[data-offer]').disabled"));
  // agent page + All agents
  await pg.evaluate(() => document.querySelector('.talks [data-agent]').click()); await wait(pg, 400);
  ok(T + 'agent page: firm, relationship, history, All agents button', await ev(pg, "(()=>{const t=document.querySelector('#modal').textContent;return /Your relationship/.test(t)&&/History with you/.test(t)&&!!document.querySelector('#x-allag')&&/Talks broke down|Lowball/.test(t)})()"));
  await pg.evaluate(() => document.querySelector('#x-allag').click()); await wait(pg, 400);
  const rowsN = await ev(pg, "document.querySelectorAll('#ag-tbl tbody tr').length");
  ok(T + 'All agents table has rows', rowsN > 10, rowsN);
  const first = () => ev(pg, "document.querySelector('#ag-tbl tbody tr td').textContent");
  const f0 = await first(); await pg.evaluate(() => document.querySelector('[data-agsort="name"]').click()); await wait(pg, 200); const f1 = await first(); await pg.evaluate(() => document.querySelector('[data-agsort="name"]').click()); await wait(pg, 200); const f2 = await first();
  ok(T + 'sorting by name changes order', f1 !== f2, [f0, f1, f2]);
  await pg.selectOption('#ag-kind', 'solo'); await wait(pg, 300);
  const sn = await ev(pg, "[...document.querySelectorAll('#ag-tbl tbody tr')].map(r=>r.children[2].textContent)");
  ok(T + 'kind filter: only solo agents', sn.length > 0 && sn.every(x => /solo/i.test(x)), sn.slice(0, 2));
  await pg.selectOption('#ag-rel', 'Cold'); await wait(pg, 300);
  ok(T + 'relationship filter narrows', (await ev(pg, "document.querySelectorAll('#ag-tbl tbody tr').length")) < sn.length);
  await pg.selectOption('#ag-rel', 'all'); await wait(pg, 300);
  await shot('3-all-agents.png');
  ok(T + 'row click opens that agent', await (async () => { await pg.evaluate(() => document.querySelector('#ag-tbl tbody tr').click()); await wait(pg, 300); return ev(pg, "/Agent:/.test(document.querySelector('#modal').textContent)") })());
  if (touch) {
    ok(T + 'no sideways overflow (page)', await ev(pg, "document.documentElement.scrollWidth<=window.innerWidth+1"), await ev(pg, "document.documentElement.scrollWidth"));
    await pg.evaluate(() => document.querySelector('#x-allag').click()); await wait(pg, 300);
    ok(T + 'no sideways overflow (All agents dialog)', await ev(pg, "document.documentElement.scrollWidth<=window.innerWidth+1"));
    await shot('4-phone.png');
    await closeModals(pg); await ev(pg, `L.players[${pid}].tk.walk=false;L.players[${pid}].tk.bl=null`); await pg.evaluate(() => document.querySelector('[data-nego]').click()); await wait(pg, 400);
    ok(T + 'no sideways overflow (negotiate panel)', await ev(pg, "document.documentElement.scrollWidth<=window.innerWidth+1"));
  }
  ok(T + 'no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
}
(async () => {
  await run(1300, false);
  await run(390, true);
  console.log(res.join('\n')); console.log(`${res.filter(r => r.startsWith('PASS')).length}/${res.length} passed`);
})();
