// TE.7 UI check: Trades tabs (offers with GM ask + bidding war, market, haggle + counter, reasons), team page wants / sells. Screenshots to /mnt/project-files/screenshots/te/.
// node tools/browser-te.js   (builds its own team-mode save; headless; no web server needed)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = 'http://pbl.test/', SHOT = '/mnt/project-files/screenshots/te/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip' };
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.error((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + JSON.stringify(x) + ']' : '')); };
// build a mid-season team-mode save with offers, an open market and bidding-war offers on the block
const { run } = require('./load.js')('src', +process.env.SEED || 7);
const SAVE = run(`(()=>{const L=newLeague({mode:'team',size:16,userTeam:3});let g=0;
const ps=rosterOf(L,L.teams[L.user]).sort((a,b)=>b.ovr-a.ovr);ps[0].block=true;ps[1].block=true;ps[2].block=true;
while(L.phase==='regular'&&L.day<deadlineDay(L)-3&&g++<600){simDay(L);if(L.day>=70&&L.offers.filter(o=>o.mkt).length>=2&&L.offers.some(o=>o.mkt&&o.best)&&L.trades.length>=5)break;}
L.offers=L.offers.filter(o=>o.mkt).slice(0,2);if(!L.offers.some(o=>o.best))L.offers[0].best=true;for(let i=0;i<60&&!L.offers.some(o=>o.ask);i++)teOffers(L,300);
L.pauseOffers=false;return JSON.stringify(L,(k,v)=>k==='_used'?undefined:v);})()`);
fs.writeFileSync(path.join(ROOT, 'tools/_te.json'), SAVE);
async function run2(W, touch, tag) {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: W, height: 900 }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 2 });
  await ctx.route(BASE + '**', r => { const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' } }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(async f => {
    const txt = await (await fetch(f)).text();
    const db = await new Promise((res, rej) => { const r = indexedDB.open('pbl-league', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const put = (k, v) => new Promise((res, rej) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    await put('league:slot-te', txt); await put('slots', JSON.stringify([{ id: 'slot-te', name: 'te', mode: 'team', season: 1, phase: 'regular', updated: Date.now() }])); await put('current', 'slot-te');
  }, '/tools/_te.json');
  await pg.reload(); await pg.waitForTimeout(5000);
  const ev = js => pg.evaluate(j => { const L = window.__pbl.L, ui = window.__pbl.ui; return eval(j); }, js);
  await ev("document.querySelector('#modal').innerHTML=''");
  const shot = async n => { if (fs.existsSync(SHOT)) await pg.screenshot({ path: SHOT + n + '-' + tag + '.png' }); };
  const top = async sel => pg.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'start' }); return !!e; }, sel);
  const tab = async t => { await ev(`ui.view='trades';ui.trTab='${t}';window.__pbl.render()`); await pg.waitForTimeout(500); };
  const txt = () => ev("document.querySelector('#main').textContent");
  // 1 offers
  await tab('offers'); let t = await txt();
  ok(tag + ' offers tab: GM ask line', await ev("!!document.querySelector('#main .gmask')"));
  ok(tag + ' offers: bidding war group', await ev("!!document.querySelector('#main .mktgrp')") && /Bidding war/.test(t) && await ev("!!document.querySelector('#main .offercard.best')"));
  await top('#main'); await shot('1-offers');
  // 2 market
  await tab('market'); t = await txt();
  ok(tag + ' market tab lists open markets', /Trade market/.test(t) && await ev("document.querySelectorAll('#main table tbody tr').length>=1"));
  await shot('2-market');
  // 3 haggle: lowball to an AI team, then take the counter
  await tab('center');
  const setup = await ev(`(()=>{const U=L.teams[L.user];const my=rosterOf(L,U);let pick=null;
    const DK=diffK(L).trade,mkd=(a,b)=>({players:a,picks:b});
    for(const t of L.teams){if(t.id===L.user||noTalk(L,t))continue;for(const p of rosterOf(L,t).filter(x=>x.ovr>=62&&x.ovr<=78&&x.contract&&!tradeRestricted(L,x)&&!(tradeStatus(L,x)&&tradeStatus(L,x).k==='protect')&&!marketFor(L,x.id))){
      for(const q of my.filter(q=>!q.protect&&q.contract&&q.contract.amt>=p.contract.amt*0.6&&q.contract.amt<=p.contract.amt*1.1&&!tradeRestricted(L,q))){for(const xk of [[],[L.picks.find(k=>k.owner===L.user&&k.rd===2).id]]){const g=mkd([q.id],xk),gt=mkd([p.id],[]);if(tradeCheck(L,L.user,t.id,g,gt))continue;const v=dealView(L,t,L.user,g,gt,tradeSides(L.user,t.id,g,gt));const r=v.gain/(v.loss*DK);if(r>=0.8&&r<0.95){pick={t:t.id,p:p.id,q:q.id,xk};}if(pick)break;}if(pick)break;}if(pick)break;}if(pick)break;}
    return pick;})()`);
  ok(tag + ' found a close offer to test', !!setup, setup);
  await ev(`ui.tradeWith=${setup.t};ui.tGet={players:[${setup.p}],picks:[]};ui.tGive={players:[${setup.q}],picks:[]};ui.tGet.picks=[L.picks.find(k=>k.owner===${setup.t}&&k.rd===1).id];window.__pbl.render()`);
  await pg.click('#propose'); await pg.waitForTimeout(400);
  ok(tag + ' lowball: GM box with patience meter', await ev("!!document.querySelector('#main .gmbox .patmeter')"));
  await ev(`ui.tGive={players:[${setup.q}],picks:${JSON.stringify(setup.xk)}};ui.tGet={players:[${setup.p}],picks:[]};window.__pbl.render()`);
  await pg.click('#propose'); await pg.waitForTimeout(400);
  ok(tag + ' close offer: counter button', await ev("!!document.querySelector('#acceptctr')"));
  await pg.evaluate(() => document.querySelector('.gmbox').scrollIntoView({ block: 'center' })); await shot('3-haggle-counter');
  await pg.click('#acceptctr'); await pg.waitForTimeout(400);
  ok(tag + ' counter re-checked and accepted', await ev("!!document.querySelector('#tconfirm')"), await ev("ui.tradeMsg&&ui.tradeMsg.msg"));
  await pg.click('#tconfirm'); await pg.waitForTimeout(500);
  // 4 team page: wants and sells
  const tid = await ev("L.teams.find(t=>t.id!==L.user&&t.te&&t.te.sells.length).id");
  await ev(`ui.view='teams';ui.team=${tid};ui.teamTab='overview';ui.mtab='office';window.__pbl.render()`); await pg.waitForTimeout(500);
  ok(tag + ' team page: looking for / willing to move', /Looking for/.test(await txt()) && /Willing to move/.test(await txt()));
  await top('#main'); await shot('4-team-wants');
  // 5 completed trades with reasons
  await tab('done'); ok(tag + ' completed trades: Why column + reasons', await ev("[...document.querySelectorAll('#main th')].some(x=>x.textContent==='Why')&&!!document.querySelector('#main .pill.rsn')"));
  await ev("document.querySelectorAll('#main tr.trx').forEach((r,i)=>{if(i<3)r.click()})"); await pg.waitForTimeout(300);
  await top('#main'); await shot('5-trade-reasons');
  ok(tag + ' reasons visible when a deal is opened', await ev("document.querySelectorAll('#main .rsnline').length>=1"));
  await pg.evaluate(() => document.querySelector('[data-trr="need"]') && document.querySelector('[data-trr="need"]').click()); await pg.waitForTimeout(300);
  ok(tag + ' reason filter works', await ev("ui.trR==='need'"));
  ok(tag + ' no page errors', !errs.length, errs.slice(0, 3));
  ok(tag + ' no horizontal page scroll', await ev("document.documentElement.scrollWidth<=window.innerWidth+2"), await ev("document.documentElement.scrollWidth+'/'+window.innerWidth"));
  await b.close();
}
(async () => { await run2(1280, false, 'desktop'); await run2(390, true, 'phone'); try { fs.unlinkSync(path.join(ROOT, 'tools/_te.json')); } catch (e) { } process.exit(bad ? 1 : 0); })();
