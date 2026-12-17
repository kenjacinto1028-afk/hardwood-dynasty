// My Career mode (Nov 19 2026). Create a player, play a pipeline season (a few games with decisions, the rest simmed), earn XP, get drafted.
// Logic (top) works without the page; the UI part (bottom) needs app.js (window.PBL). State: L.career, player flag p.career.
// Hooks: engine simDay -> careerDay; league pipeSeason -> careerPipeLine / careerPipeRec; growProspect skips p.career; app interruptKind -> CAR.pending.

// ---------- backstories ----------
const CAR_STORIES = {
  grinder: { n: 'Small-town grinder', t: 'No big offers, no hype. You got here by outworking everyone in a gym with a leaky roof.', ovr: -2, pot: 4, wet: 4, xp: 1.1, fame: 0 },
  blue: { n: 'Five-star recruit', t: 'Every scout knows your name. Mixtapes since you were 14, and the pressure that comes with it.', ovr: 3, pot: 2, wet: 2, xp: 1, fame: 30, scout: 4 },
  family: { n: 'Basketball family', t: 'Your father played 11 years as a pro. You grew up in locker rooms and read the game like a coach.', ovr: 1, pot: 1, wet: 3, xp: 1, fame: 15, add: { iq: 8, ocn: 4, dcn: 4 } },
  street: { n: 'Streetball legend', t: 'Famous on every outdoor court in the city. Flashy handles, fearless at the rim, still learning structure.', ovr: 0, pot: 2, wet: 2, xp: 1, fame: 10, add: { hnd: 6, fin: 4, iq: -5 } },
  intl: { n: 'International phenom', t: 'Signed your first pro deal at 16 overseas. Grown men taught you the game the hard way.', ovr: 1, pot: 1, wet: 3, xp: 1, fame: 10, add: { pas: 4, iq: 4 }, path: 'EABL' },
  late: { n: 'Late bloomer', t: 'Grew five inches in two years. Your body is still catching up, but the ceiling is sky high.', ovr: -3, pot: 7, wet: 3, xp: 1, fame: 0, traj: 'late' },
  comeback: { n: 'Injury comeback', t: 'A torn knee cost you a year. You rebuilt your game in the weight room and you are hungrier than anyone.', ovr: -2, pot: 3, wet: 5, xp: 1.15, fame: 5 },
  twosport: { n: 'Two-sport athlete', t: 'You gave up football for basketball. The athleticism is rare; the jump shot is a work in progress.', ovr: 0, pot: 3, wet: 3, xp: 1, fame: 8, add: { spd: 6, vrt: 6, str: 6, tp: -5, mid: -3 } }
};
const CAR_PATHS = { NCHF: 'College (NCHF)', EABL: 'Europe (EABL)', APBA: 'Asia-Pacific (APBA)' };
const CAR_FX = { ovr0: 42, pot0: 71, played: 6, lgAvg: { NCHF: 40, EABL: 48, APBA: 41 }, diff: { NCHF: 48, APBA: 50, EABL: 55, PRO: 57 }, score: { NCHF: 72, EABL: 80, APBA: 84 } };
const CAR_GRADES = ['F', 'D', 'C', 'C+', 'B', 'B+', 'A', 'A+'], CAR_GXP = [0, 6, 12, 18, 25, 32, 40, 50];
const CAR_UP_KEYS = [['Athletic', ['spd', 'agi', 'vrt', 'str']], ['Scoring', ['fin', 'pst', 'mid', 'tp', 'ft', 'drw']], ['Playmaking', ['hnd', 'pas', 'iq']], ['Defense', ['per', 'pdf', 'stl', 'blk']], ['Rebounding', ['orb', 'drb']]];

const carP = L => L && L.career ? L.players[L.career.pid] : null;
const carOn = L => !!(L && L.career && carP(L));

// ---------- create ----------
// o: { first, last, pos (0-4), hgt (inches), style (archetype name for that position), story (key), path (NCHF/EABL/APBA), team (index or null), num }
function carCreate(L, o) {
  const st = CAR_STORIES[o.story] || CAR_STORIES.grinder, posK = POS[o.pos] || 'SF', lg = st.path || o.path || 'NCHF';
  const p = newPlayer(L, posK, 0.4, 19);
  p.first = (o.first || 'Rookie').trim().slice(0, 20); p.last = (o.last || 'Player').trim().slice(0, 24); p.name = p.first + ' ' + p.last;
  if (o.nat) p.nat = o.nat;
  p.hgt = clamp(Math.round(o.hgt || HGT_MEAN[posK]), 69, 90); p.wgt = Math.round(clamp(185 + (p.hgt - 75) * 8 + (posK === 'C' ? 12 : posK === 'PF' ? 6 : 0), 165, 290)); p.wing = p.hgt + 3;
  p.keepPos = o.pos; p.uni = null; delete p.giant; delete p.xo;
  // the style shapes the ratings (archetype weights), then the whole profile is scaled to the starting level
  const w = (ARCH[posK] || {})[o.style] || {};
  for (const k in w) if (PROG_KEYS.includes(k)) p[k] = r99(p[k] + w[k] * 4);
  for (const k in (st.add || {})) p[k] = r99(p[k] + st.add[k]);
  assignPositions(p);
  const ovr0 = CAR_FX.ovr0 + (st.ovr || 0);
  scaleToOvr(p, ovr0);
  for (const k in w) if (PROG_KEYS.includes(k)) p[k] = r99(p[k] + w[k] * 1.5);   // keep his signature skill after scaling
  p.ovr = ovr(p);
  p.age = 19; p.dAge = 19; p.draftOvr = p.ovr; p.peak = 27; p.regStart = 31;
  if (st.traj) setTraj(p, st.traj); else setTraj(p, 'std');
  p.pot = Math.max(p.ovr + 10, CAR_FX.pot0 + (st.pot || 0));
  p.wet = st.wet; p.wrk = r99(WET_WRK[p.wet]); p.knW = true; p.knI = true; p.ipt = 1; p.dur = 70;
  p.path = 'avg'; p.bloom = false; p.noGrow = false; delete p.ceil; delete p.severe;
  p.fame = st.fame || 0; p.num = o.num != null ? clamp(+o.num, 0, 99) : p.num;
  setBallDominance(p); addTendencies(p);
  for (const k in w) { if (TEND_K.includes(k)) { fillTv(p); p.tv[k] += w[k] * 6; p[k] = r99(p[k] + w[k] * 6); } else if (k === 'tbd' || k === 'tpa' || k === 'tcs') p[k] = r99((p[k] || 50) + w[k] * 6); else if (k[0] === 'l' && ['tbd', 'tpa', 'tcs'].includes(k.slice(1))) p[k.slice(1)] = r99((p[k.slice(1)] || 50) - w[k] * 6); }   // the style's habits (archetypes = how he plays)
  p.arch = archetypes(p); p.prospect = true; p.draftYear = L.season; p.tier = 'first'; p.career = true;
  p.scout = Math.round(clamp(p.pot + (st.scout || 0), p.ovr, 99)); p.seen = 0;
  // pipeline: one season with the chosen league / team, then the draft
  L.classes[L.season] = L.classes[L.season] || []; L.classes[L.season].push(p.id);
  pipeInit(L); if (L.pipe.s !== L.season) pipeBuild(L);
  p.src = lg === 'NCHF' ? 'c' : 'i'; if (lg === 'NCHF') p.yrsCol = 1; else p.yrsIntl = 1;
  const nT = PIPE_TEAMS[lg].length, ti = o.team != null && o.team >= 0 && o.team < nT ? +o.team : rint(0, nT - 1);
  p.pl = lg; p.pt = ti; p.pFrom = L.season;
  { const tm = L.pipe.lg[lg].t[ti]; if (tm.f.length) tm.f.splice(tm.f.reduce((m, f, k, a) => f.o < a[m].o ? k : m, 0), 1); }
  p.tx.push({ s: L.season, t: `Joined ${pipeTeamName(lg, ti)} (${lg})` });
  L.career = { pid: p.id, story: o.story, style: o.style || '', lg, team: ti, s0: L.season, xp: 40, xpTot: 40, games: [], log: [], ups: {}, cur: null, trust: 50, stop: 'all', pro: [], chem: 50, rel: {}, iv: [], nf: {}, lastTeam: null };
  if (o.face) L.career.face = o.face;
  carLog(L, `Your story begins: ${st.n}. You start at ${pipeTeamName(lg, ti)} (${lg}).`);
  carSchedule(L);
  return p;
}
function carLog(L, t) { const C = L.career; C.log.push({ s: L.season, d: L.day, t }); if (C.log.length > 200) C.log.shift(); }

// ---------- pipeline schedule ----------
function carSchedule(L) {
  const C = L.career, lg = C.lg, G = PIPE_LG[lg].G, nT = PIPE_TEAMS[lg].length, D = Math.max(G, (L.schedule || []).length - 2);
  const opps = []; let k = 0; while (opps.length < G) { const o = (C.team + 1 + (k++ % (nT - 1))) % nT; opps.push(o); }
  for (let j = opps.length - 1; j > 0; j--) { const m = Math.floor(R() * (j + 1)); [opps[j], opps[m]] = [opps[m], opps[j]]; }
  const play = new Set(); for (let i = 0; i < CAR_FX.played; i++) play.add(Math.min(G - 1, Math.round((i + 0.5) * G / CAR_FX.played)));
  C.games = opps.map((o, i) => ({ i, day: Math.floor(i * D / G), opp: o, home: i % 2 === 0, play: play.has(i), done: false }));
}
function carTeamStr(L, lg, ti) {
  const ros = pipeRosters(L, L.season)[lg][ti] || [], fl = (L.pipe.lg[lg].t[ti] || { f: [] }).f;
  const v = ros.map(p => p.ovr).concat(fl.map(f => f.o)).sort((a, b) => b - a).slice(0, 8);
  return v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
}
// his normal game in this league (season averages before noise)
function carBase(L, p, lg) {
  const raw = pipeRaw(p), q = clamp((p.ovr - (CAR_FX.lgAvg[lg] || 60)) / 8, -1.2, 3);
  const pts = clamp((9 + q * 4) * raw.sc, 3, 30), ast = clamp((2.2 + q * 0.7) * raw.as, 0.5, 10);
  return { min: clamp(24 + q * 4, 14, 36), pts, reb: clamp((4 + q) * raw.rb, 1, 14), ast, stl: clamp(0.9 * raw.st * (1 + q * 0.1), 0.2, 3), blk: clamp(0.6 * raw.bk * (1 + q * 0.1), 0, 4), tov: 1.2 + ast * 0.25, tpm: pts * raw.tp / 3 };
}
const carVal = l => l.pts + 0.7 * l.reb + 0.9 * l.ast + 1.3 * (l.stl + l.blk) - 0.8 * (l.tov || 0);
function carNoise(b, k) { const out = {}; for (const s in b) out[s] = s === 'min' ? Math.round(clamp(b.min * gauss(1, 0.08), 6, 44)) : Math.max(0, Math.round(b[s] * k * Math.exp(gauss(0, 0.35) - 0.06))); if (out.tpm * 3 > out.pts) out.tpm = Math.floor(out.pts / 3); return out; }
function carGradeOf(r) { return r >= 1.55 ? 7 : r >= 1.3 ? 6 : r >= 1.15 ? 5 : r >= 1.0 ? 4 : r >= 0.88 ? 3 : r >= 0.75 ? 2 : r >= 0.55 ? 1 : 0; }
function carXpK(L) { const st = CAR_STORIES[L.career.story]; return st && st.xp || 1; }
// end a game: result, grade, XP, record
function carSettle(L, g, line, mom, played) {
  const C = L.career, p = carP(L), lg = C.lg, b = carBase(L, p, lg);
  const ratio = carVal(line) / Math.max(4, carVal(b));
  const my = carTeamStr(L, lg, C.team), op = carTeamStr(L, lg, g.opp);
  const win = R() < pipeWin(my + mom * 0.8 + (ratio - 1) * 3 + (g.home ? 0.8 : -0.8), op);
  const avg = CAR_FX.score[lg] || 75, mar = rint(1, 16), ws = Math.round(avg + gauss(0, 6) + mar / 2), ls = Math.max(40, ws - mar);
  const us = win ? ws : ls; line.pts = Math.min(line.pts, us - 10);
  const gr = carGradeOf(ratio + (win ? 0.05 : -0.05)), xp = Math.round((played ? 30 + CAR_GXP[gr] + (win ? 10 : 0) : 10 + CAR_GXP[gr] / 3 + (win ? 4 : 0)) * carXpK(L));
  Object.assign(g, { done: true, played: !!played, win, us, them: win ? ls : ws, line, gr, xp });
  C.xp += xp; C.xpTot += xp; carTally(C, line, false, gr, win);
  return g;
}
function carSimOne(L, g) { const p = carP(L); return carSettle(L, g, carNoise(carBase(L, p, L.career.lg), 1), 0, false); }
// called after every sim day: games before today that were not played are simmed
function careerDay(L, games) { if (!carOn(L)) return; if (typeof carInit === 'function') carInit(L); try { careerDay0(L, games); } finally { carCheck(L); try { if (typeof carBizTick === 'function') carBizTick(L); } catch (e) { console.error(e); } } }
function careerDay0(L, games) {
  const p = carP(L);
  if (p.prospect) { if (L.phase === 'regular' && p.pl) for (const g of L.career.games) if (!g.done && g.day < L.day) carSimOne(L, g); try { carStockLog(L, p); } catch (e) { } return; }
  // pro: grade + XP from his real box score; a game you played (decisions) earns more and moves coach trust
  const C = L.career, fx = C.proFx; if ((games || []).some(g => g.home === p.team || g.away === p.team) || L.phase === 'regular') C.proFx = null;
  for (const g of games || []) { const r = (g.box || []).find(x => x[0] === p.id); if (!r) continue;
    const v = k => r[2 + IX[k]] || 0, line = { min: Math.round(v('min') / 60), pts: v('pts'), reb: v('orb') + v('drb'), ast: v('ast'), stl: v('stl'), blk: v('blk'), tov: v('tov'), tpm: v('tpm'), fgm: v('fgm'), fga: v('fga'), ftm: v('ftm') };
    if (!line.min) continue;
    const gs = carVal(line), avg = C.proAvg != null ? C.proAvg : Math.max(4, (p.ovr - 40) * 0.6), played = !!(fx && fx.pid === p.id);
    const side = r[1], tid = side === 0 ? g.home : g.away, win = side === 0 ? g.hs > g.as : g.as > g.hs;
    const gr = carGradeOf(gs / Math.max(4, avg) + (win ? 0.05 : -0.05) + (played ? fx.good * 0.03 : 0));
    const xp = Math.max(1, Math.round((played ? 12 + CAR_GXP[gr] * 0.4 + (win ? 4 : 0) : 3 + Math.max(0, gs) / 4) * (g.playoff ? 1.5 : 1) * carXpK(L) * CAR_PROXP));
    C.xp += xp; C.xpTot += xp; C.proAvg = C.proAvg == null ? gs : C.proAvg * 0.9 + gs * 0.1;
    if (played) C.trust = clamp(C.trust + (gr >= 5 ? 2 : gr >= 3 ? 1 : gr <= 1 ? -2 : 0) + (fx.good >= 3 ? 1 : 0), 0, 100);
    const opp = side === 0 ? g.away : g.home, us = side === 0 ? g.hs : g.as, them = side === 0 ? g.as : g.hs;
    const e = { s: L.season, gid: g.id, po: !!g.playoff, tid, opp, home: side === 0, win, us, them, line, gr, xp, played, res: played ? fx.res : null, plan: played ? fx.plan : null, calls: played ? fx.calls : null };
    C.pro.push(e); if (C.pro.length > 40) C.pro.shift(); carTally(C, line, true, gr, win);
    try { carGameNews(L, p, e, line); carIvCheck(L, p, e, line); } catch (err) { console.error(err); }
    try { if (typeof carBizGame === 'function') carBizGame(L, p, g, e, line, side); } catch (err) { console.error(err); }
    if (played) C.lastRes = e;
    if (gr >= 7 && line.pts >= 30) carLog(L, `${line.pts} points vs ${(L.teams[opp] || {}).abbr || ''}. A+ game.`);
  }
  try { carDayLife(L, p); } catch (err) { console.error(err); }
}
// ---------- draft stock (pre-draft) ----------
// consensus mock rank from the three outlets; a point is saved every couple of weeks so the page can show the trend
function carStock(L, p) {
  if (!p.prospect || typeof mockRanksOf !== 'function') return null;
  const r = mockRanksOf(L, p), cs = r.c; if (!cs) return null;
  const n = L.teams.length, o = (r.o || []).filter(x => x), lo = o.length ? Math.min(...o) : cs, hi = o.length ? Math.max(...o) : cs;
  const tier = cs <= Math.min(14, n / 2 + 1) ? 'Lottery pick' : cs <= n ? 'First-round pick' : cs <= 2 * n ? 'Second-round pick' : 'Likely undrafted';
  const pc = carProdCap(L); return { c: cs, cap: pc ? pc.cap : null, lo, hi, o, n, tier, size: (L.classes[p.draftYear] || []).length };
}
// scouts also look at what he does on the court: a low-production season caps how high he can go.
// production value (points + rebounds + assists + stocks) -> best pick that line supports
const CAR_PRODCAP = [[26, 1], [22, 4], [19, 10], [16.5, 22], [13.5, 36], [10, 52], [7, 70], [0, 90]];
function carProdCap(L) {
  const sl = carSeasonLine(L); if (!sl || sl.gp < 4) return null; const v = carVal(sl), T = CAR_PRODCAP; let cap = T[T.length - 1][1];
  if (v >= T[0][0]) cap = 1; else for (let i = 1; i < T.length; i++) if (v >= T[i][0]) { const [v1, r1] = T[i - 1], [v0, r0] = T[i]; cap = r0 + (r1 - r0) * (v - v0) / (v1 - v0); break; }
  return { cap: Math.max(1, Math.round(cap)), w: Math.min(1, sl.gp / 15), v };
}
// move his scouting grade toward what his stats support (so mocks and the real draft agree); once per mock refresh
function carProdAdj(L, p) {
  const C = L.career, pc = carProdCap(L), key = L.season * 1000 + (typeof mockBucket === 'function' ? mockBucket(L) : 0); if (!pc || C.adjKey === key || typeof mockRanksOf !== 'function') return;
  const c = mockRanksOf(L, p).c; if (!c) return; C.adjKey = key; C.scoutAdj = C.scoutAdj || 0;
  const tgt = c + pc.w * (pc.cap - c), pen = c < tgt ? (tgt - c) * 0.6 : -Math.min(C.scoutAdj, (c - tgt) * 0.6);
  if (Math.abs(pen) < 0.2) return; const d = clamp(pen, -C.scoutAdj, Math.max(0, p.scout - p.ovr)); p.scout = Math.round((p.scout - d) * 10) / 10; C.scoutAdj += d;
}
function carStockLog(L, p) {
  carProdAdj(L, p);
  const C = L.career, st = carStock(L, p); if (!st) return; const h = C.stock = C.stock || [], last = h[h.length - 1], key = L.season * 1000 + Math.floor(L.day / 14);
  if (last && last.k === key) { last.c = st.c; return; } h.push({ k: key, c: st.c, s: L.season, d: L.day }); if (h.length > 14) h.shift();
}
// ---------- pro games ----------
// today's game for his team (regular season or playoffs), or null
function carProToday(L) {
  const p = carP(L); if (!p || p.prospect || p.team == null || p.injury > 0) return null;
  if (L.phase === 'regular') { const d = L.schedule && L.schedule[L.day]; const m = d && d.find(([h, a]) => h === p.team || a === p.team); return m ? { key: L.season + ':r:' + L.day, opp: m[0] === p.team ? m[1] : m[0], home: m[0] === p.team, po: false } : null; }
  if (L.phase === 'playoffs' && L.po) { const sr = (L.po.rounds[L.po.stage] || []).find(x => x.winner == null && (x.hi === p.team || x.lo === p.team)); if (!sr) return null; return { key: L.season + ':p:' + L.po.stage + ':' + sr.games.length, opp: sr.hi === p.team ? sr.lo : sr.hi, home: null, po: true, sr }; }
  return null;
}
function carBigGame(L, t) { if (t.po) return true; const p = carP(L), tm = L.teams[p.team]; try { if (isRivalry(L, p.team, t.opp)) return true; } catch (e) { } try { if (typeof carBizRivalOn === 'function' && carBizRivalOn(L, t.opp)) return true; } catch (e) { } return ((tm.w + tm.l) % 5) === 0; }
function careerProPending(L) {
  if (!carOn(L)) return null; const C = L.career, t = carProToday(L); if (!t || C.proKey === t.key) return null;
  if (C.stop === 'none') return null; if (C.stop === 'big' && !carBigGame(L, t)) return null;
  return t;
}
// decisions for a pro game: the same moments, but they change his form / usage in the real engine (L.career.proFx, read in playGame0)
function carProStart(L) { const t = carProToday(L); if (!t) return null; let rv = null; try { if (typeof carBizTopRival === 'function') { const r = carBizTopRival(L, t.opp); rv = r ? r.name : null; } } catch (e) { } L.career.cur = carMkCur(L, { pro: t.key, rv, po: !!t.po }); return L.career.cur; }
function carProFx(L) {
  const C = L.career, cur = C.cur; if (!cur || !cur.pro) return null;
  const good = cur.res.filter(r => r.ok).length, a = cur.add, shots = (a.pts || 0) / 2, tr = (C.trust - 50) / 50;
  const fx = { key: cur.pro, pid: C.pid, good, res: cur.res.map(r => r.ok ? 1 : 0),
    o: clamp((good - 2) * 1.2 + cur.mom * 0.35 + tr, -4, 5), d: clamp(((a.stl || 0) + (a.blk || 0)) * 0.8 + cur.mom * 0.2, -3, 4),
    ub: clamp(1 + shots * 0.05 + tr * 0.05 - (a.ast || 0) * 0.02, 0.85, 1.35), tm: clamp((a.ast || 0) * 0.3 + cur.mom * 0.1, -1, 1.5) };
  const pl = cur.plan || 'bal'; fx.o = clamp(fx.o + (pl === 'take' ? 0.7 : pl === 'bal' ? 0.15 : 0) + clamp(((cur.en != null ? cur.en : 100) - 50) / 60, -0.8, 0), -4, 5.5); fx.d = clamp(fx.d + (pl === 'lock' ? 1 : 0), -3, 5);
  fx.ub = clamp(fx.ub * (pl === 'take' ? 1.1 : pl === 'dish' ? 0.93 : 1), 0.85, 1.4); fx.tm = clamp(fx.tm + (pl === 'dish' ? 0.45 : 0), -1, 1.9);
  fx.plan = pl; fx.calls = cur.res.map(r => ({ l: r.l, ok: r.ok, t: r.t })); fx.en = cur.en;
  C.proFx = fx; C.proKey = cur.pro; C.cur = null; return fx;
}
// engine hook (buildSide): coach trust adds / takes minutes (-6..+8); a game you play gets at least 12 minutes. Others give the time back evenly.
function careerMinutes(league, avail, target) {
  const C = league.career, p = avail.find(x => x.id === C.pid); if (!p || target[p.id] == null) return;
  const cur = target[p.id] / 60, played = C.proFx && C.proFx.pid === p.id;
  let want = clamp(cur + clamp((C.trust - 50) / 4, -6, 8), 0, 40); if (played) want = Math.max(want, 12);
  const d = (want - cur) * 60, rest = avail.filter(x => x !== p && target[x.id] > 0), tot = rest.reduce((a, x) => a + target[x.id], 0); if (!d || !tot) return;
  target[p.id] = want * 60; for (const x of rest) target[x.id] = Math.max(0, target[x.id] - d * target[x.id] / tot);
}
// engine hook (playGame0): apply today's decisions to his side
function careerGameFx(league, H, A) {
  const C = league.career; if (!C) return; const fx = C.proFx, bf = carBadgeForm(league), cb = C.chem != null ? clamp((C.chem - 50) / 50, 0, 1) * 0.6 : 0;   // good chemistry: teammates +0..0.6 form
  if (!fx && !bf.o && !bf.d && !cb) return;
  for (const g of [H, A]) { const p = g.players.find(x => x.id === C.pid); if (!p || !g.form[p.id]) continue;
    g.form[p.id].o += (fx ? fx.o : 0) + bf.o; g.form[p.id].d += (fx ? fx.d : 0) + bf.d;
    if (cb) for (const q of g.players) if (q !== p && g.form[q.id]) g.form[q.id].o += cb;
    if (!fx) continue;
    g.ub[p.id] = (g.ub[p.id] || 1) * fx.ub;
    for (const q of g.players) if (q !== p && g.form[q.id]) g.form[q.id].o += fx.tm; }
}
// the playable game waiting today (stops the sim)
function careerPending(L) {
  if (!carOn(L)) return null;
  if (!carP(L).prospect) return careerProPending(L);
  if (L.phase !== 'regular') return null;
  const p = carP(L); if (!p.prospect || !p.pl) return null;
  return L.career.games.find(g => !g.done && g.play && g.day <= L.day) || null;
}
// pipeSeason hooks: his season line and his team's record come from his games
function careerPipeLine(L, p, lg) {
  if (!p || !p.career || !carOn(L) || L.career.lg !== lg) return null;
  const gs = L.career.games.filter(g => g.done && g.line); if (!gs.length) return null;
  const n = gs.length, a = k => Math.round(gs.reduce((s, g) => s + (g.line[k] || 0), 0) / n * 10) / 10;
  return { gp: n, min: a('min'), pts: a('pts'), reb: a('reb'), ast: a('ast'), stl: a('stl'), blk: a('blk'), tpm: a('tpm') };
}
function careerPipeRec(L, lg) {
  if (!carOn(L) || L.career.lg !== lg) return null;
  const gs = L.career.games.filter(g => g.done); if (!gs.length) return null;
  const w = gs.filter(g => g.win).length, G = PIPE_LG[lg].G;
  return { t: L.career.team, w: Math.round(w * G / gs.length), l: G - Math.round(w * G / gs.length) };
}

// ---------- decisions ----------
// opts: l label, k rating keys, d difficulty shift, ok / no: stat changes (+ m momentum, t text)
const CAR_SCENES = [
  { k: 'open3', w: [3, 3, 2, 1, 0.5], t: 'The defender goes under the screen. You have an open look from deep.', o: [
    { l: 'Let it fly', k: ['tp'], d: 0, ok: { pts: 3, tpm: 1, m: 1, t: 'Splash. Nothing but net.' }, no: { m: -0.3, t: 'Rattles in and out.' } },
    { l: 'Attack the closeout', k: ['fin', 'spd'], d: 3, ok: { pts: 2, m: 0.8, t: 'You blow by him and finish at the rim.' }, no: { tov: 1, m: -0.8, t: 'Help defense strips you on the drive.' } },
    { l: 'Swing it to the open man', k: ['pas', 'iq'], d: -8, ok: { ast: 1, m: 0.5, t: 'Extra pass, corner three, good offense.' }, no: { m: 0, t: 'Your teammate misses the open look.' } }] },
  { k: 'iso', w: [2, 3, 3, 1, 0.5], t: 'Shot clock winding down. Ball in your hands, one-on-one at the top of the key.', o: [
    { l: 'Step-back jumper', k: ['mid', 'hnd'], d: 4, ok: { pts: 2, m: 1, t: 'Step-back, rise, bucket. The bench is on its feet.' }, no: { m: -0.4, t: 'Heavily contested and short.' } },
    { l: 'Drive and draw contact', k: ['fin', 'drw'], d: 2, ok: { pts: 3, m: 1.2, t: 'And-one! You hit the free throw too.' }, no: { tov: 1, m: -0.8, t: 'Charge called. Coach is not happy.' } },
    { l: 'Kick to the corner', k: ['pas'], d: -6, ok: { ast: 1, m: 0.4, t: 'Shooter knocks it down at the buzzer.' }, no: { m: -0.2, t: 'Shot clock violation.' } }] },
  { k: 'break', w: [2, 2, 2, 2, 1], t: 'You poke the ball loose and it is a 2-on-1 the other way.', o: [
    { l: 'Finish it yourself', k: ['fin', 'vrt'], d: 0, ok: { pts: 2, stl: 1, m: 1.5, t: 'You rise up and throw it down. The crowd erupts.' }, no: { stl: 1, m: 0, t: 'The defender recovers and blocks it.' } },
    { l: 'Lob it up', k: ['pas'], d: 2, ok: { ast: 1, stl: 1, m: 1.5, t: 'Perfect lob. Your teammate slams it home.' }, no: { stl: 1, tov: 1, m: -0.5, t: 'The lob sails out of bounds.' } },
    { l: 'Pull up for a jumper', k: ['mid'], d: 4, ok: { pts: 2, stl: 1, m: 0.6, t: 'Smooth pull-up, good.' }, no: { stl: 1, m: -0.3, t: 'Pull-up rims out.' } }] },
  { k: 'post', w: [0, 0.5, 1.5, 3, 4], t: 'You seal a smaller defender deep in the paint.', o: [
    { l: 'Back him down', k: ['pst', 'str'], d: 0, ok: { pts: 2, m: 1, t: 'Drop step, easy two.' }, no: { m: -0.4, t: 'Double team arrives and the shot is altered.' } },
    { l: 'Face up and shoot', k: ['mid'], d: 6, ok: { pts: 2, m: 0.7, t: 'Turnaround jumper, swish.' }, no: { m: -0.3, t: 'Off the back iron.' } },
    { l: 'Pass out of the double', k: ['pas', 'iq'], d: -4, ok: { ast: 1, m: 0.6, t: 'Kick-out, three, money.' }, no: { tov: 1, m: -0.6, t: 'The pass is picked off.' } }] },
  { k: 'stopper', w: [2, 2, 2, 1.5, 1], t: 'Their best scorer has 12 already. Coach asks who wants him.', o: [
    { l: 'I got him', k: ['per', 'agi'], d: 3, ok: { stl: 1, m: 2, t: 'You lock him up. He goes cold the rest of the half.' }, no: { m: -1.2, t: 'He cooks you twice in a row.' } },
    { l: 'Stay on my man, help smart', k: ['iq'], d: -6, ok: { m: 0.6, t: 'Solid team defense. Nobody gets an easy look.' }, no: { m: -0.3, t: 'A blown rotation gives up a layup.' } },
    { l: 'Jump the passing lanes', k: ['stl'], d: 4, ok: { stl: 1, pts: 2, m: 1.5, t: 'Pick-six! Steal and an uncontested layup.' }, no: { m: -1, t: 'You gamble, miss, and they get an open three.' } }] },
  { k: 'rim', w: [0.3, 0.5, 1, 2.5, 4], t: 'A guard turns the corner and attacks the rim.', o: [
    { l: 'Go for the block', k: ['blk', 'vrt'], d: 2, ok: { blk: 1, m: 1.8, t: 'Sent into the third row!' }, no: { m: -0.8, t: 'Foul on the arm, and-one for him.' } },
    { l: 'Take the charge', k: ['iq', 'str'], d: 4, ok: { m: 1.5, t: 'You plant your feet. Offensive foul.' }, no: { m: -0.6, t: 'Blocking foul. Two free throws.' } },
    { l: 'Wall up and box out', k: ['drb', 'pdf'], d: -5, ok: { reb: 1, m: 0.5, t: 'Tough miss, you grab the board.' }, no: { m: -0.4, t: 'He finishes over you.' } }] },
  { k: 'glass', w: [1, 1, 1.5, 3, 3.5], t: 'A teammate fires a three. The ball is in the air.', o: [
    { l: 'Crash the offensive glass', k: ['orb', 'vrt'], d: 2, ok: { reb: 1, pts: 2, m: 1, t: 'Tip-in! Second-chance points.' }, no: { m: -0.6, t: 'They get the board and leak out for a fast break.' } },
    { l: 'Get back on defense', k: ['iq'], d: -10, ok: { m: 0.3, t: 'Transition stopped. Disciplined.' }, no: { m: -0.2, t: 'They score anyway.' } },
    { l: 'Box out and secure it', k: ['drb', 'str'], d: -2, ok: { reb: 1, m: 0.4, t: 'You own the paint.' }, no: { m: -0.3, t: 'Long rebound goes the other way.' } }] },
  { k: 'pnr', w: [4, 3, 1, 0.3, 0], t: 'High pick-and-roll. Their big man drops back into the paint.', o: [
    { l: 'Pull-up jumper', k: ['mid', 'tp'], d: 2, ok: { pts: 2, m: 0.8, t: 'He gave you space, you made him pay.' }, no: { m: -0.3, t: 'Pull-up is long.' } },
    { l: 'Hit the roller', k: ['pas', 'iq'], d: -2, ok: { ast: 1, m: 0.8, t: 'Pocket pass, dunk.' }, no: { tov: 1, m: -0.6, t: 'The pass gets deflected.' } },
    { l: 'Turn the corner', k: ['spd', 'fin'], d: 4, ok: { pts: 2, m: 1, t: 'Around the big, reverse layup.' }, no: { m: -0.5, t: 'The big recovers and swats it.' } }] },
  { k: 'trap', w: [3, 2.5, 1.5, 0.5, 0.3], t: 'They send a hard trap at you near half court.', o: [
    { l: 'Split the trap', k: ['hnd', 'spd'], d: 4, ok: { pts: 2, m: 1.2, t: 'You split it and race to the rim.' }, no: { tov: 1, m: -1, t: 'Stripped. Easy two for them.' } },
    { l: 'Pass out of it', k: ['pas', 'iq'], d: -4, ok: { ast: 1, m: 0.5, t: 'Quick pass, 4-on-3, layup.' }, no: { tov: 1, m: -0.6, t: 'Floating pass picked off.' } },
    { l: 'Call timeout', k: ['iq'], d: -20, ok: { m: 0, t: 'Safe. Coach draws up a new play.' }, no: { m: -0.2, t: 'Ten-second violation.' } }] },
  { k: 'hustle', w: [1, 1, 1, 1, 1], t: 'A loose ball is rolling toward the sideline.', o: [
    { l: 'Dive for it', k: ['str', 'spd'], d: -2, ok: { m: 1.5, t: 'You dive, save it, and the bench goes crazy.' }, no: { m: -0.2, t: 'Just out of reach.' } },
    { l: 'Let it go, stay ready', k: ['iq'], d: -15, ok: { m: 0, t: 'Their ball. On to the next one.' }, no: { m: -0.3, t: 'They inbound for an easy look.' } }] },
  { k: 'fast', w: [3, 2.5, 1.5, 0.5, 0.2], t: 'You grab the rebound and push. Open floor, one defender back.', o: [
    { l: 'Attack the rim', k: ['fin', 'spd'], d: 2, ok: { pts: 2, m: 1.2, t: 'You go right through him. And-one, almost.' }, no: { tov: 1, m: -0.8, t: 'He gets his body in front and you charge.' } },
    { l: 'Pull up for three', k: ['tp'], d: 5, ok: { pts: 3, tpm: 1, m: 1.4, t: 'Transition three. Bang.' }, no: { m: -0.4, t: 'Too early in the clock and it misses.' } },
    { l: 'Find the trailer', k: ['pas'], d: -4, ok: { ast: 1, m: 0.7, t: 'Behind-the-back dime for the layup.' }, no: { tov: 1, m: -0.5, t: 'The trailer was not ready for it.' } }] },
  { k: 'switch', w: [3, 3, 2, 1, 0.5], t: 'They switch a slow big man onto you at the top of the key.', o: [
    { l: 'Attack him off the dribble', k: ['hnd', 'spd'], d: 3, ok: { pts: 2, m: 1.1, t: 'One crossover and he is gone. Easy layup.' }, no: { tov: 1, m: -0.7, t: 'He slides with you and forces a bad pass.' } },
    { l: 'Pull up over the drop', k: ['mid', 'tp'], d: 3, ok: { pts: 2, m: 0.9, t: 'Rhythm jumper in his face. Good.' }, no: { m: -0.3, t: 'Short. He got a hand up.' } },
    { l: 'Reset the offense', k: ['iq'], d: -10, ok: { m: 0.3, t: 'Patient possession ends in a good look.' }, no: { m: -0.2, t: 'Shot clock gets tight and it is a bad shot.' } }] },
  { k: 'hot', w: [2, 2, 1.5, 1, 1], t: 'Your teammate just hit three in a row. The crowd is loud and the bench is up.', o: [
    { l: 'Keep feeding him', k: ['pas', 'iq'], d: -3, ok: { ast: 1, m: 1, t: 'Four straight. He is on fire.' }, no: { m: -0.4, t: 'The defense is waiting for it and he gets denied.' } },
    { l: 'Take the next shot yourself', k: ['best'], d: 4, ok: { pts: 2, m: 0.9, t: 'You answer with one of your own.' }, no: { m: -0.8, t: 'Forced shot, and your teammate looks annoyed.' } },
    { l: 'Set a hard screen for him', k: ['str', 'iq'], d: -5, ok: { ast: 1, m: 0.8, t: 'Great screen. He gets all the room he needs.' }, no: { m: 0, t: 'Illegal screen. Whistle.' } }] },
  { k: 'ref', w: [1, 1, 1, 1, 1], t: 'The ref calls a foul on you that nobody else saw. The bench is yelling.', o: [
    { l: 'Stay quiet and get back', k: ['iq'], d: -10, ok: { m: 0.3, t: 'You keep your head. Coach nods.' }, no: { m: -0.3, t: 'You are still stewing and miss an assignment.' } },
    { l: 'Plead your case', k: ['iq'], d: 6, ok: { m: 0.4, t: 'The ref listens, and the next call goes your way.' }, no: { tov: 1, m: -1.2, t: 'Technical foul. Coach is furious.' } },
    { l: 'Use it as fuel', k: ['str', 'spd'], d: 2, ok: { pts: 2, m: 1.3, t: 'You come back angry and score on the next play.' }, no: { m: -0.8, t: 'You press and the shot is rushed.' } }] },
  { k: 'foul', w: [1, 1, 1, 1.2, 1.4], t: 'Second foul in the first half. Coach is looking down the bench.', o: [
    { l: 'Stay aggressive', k: ['per', 'agi'], d: 4, ok: { stl: 1, m: 1, t: 'You stay in his jersey without reaching. Great defense.' }, no: { m: -1, t: 'Third foul. You have to sit.' } },
    { l: 'Play smart, no reaches', k: ['iq'], d: -6, ok: { m: 0.4, t: 'Disciplined. You stay on the floor.' }, no: { m: -0.3, t: 'He scores over you anyway.' } },
    { l: 'Ask to stay in anyway', k: ['str'], d: 2, ok: { m: 0.6, t: 'Coach trusts you. You stay out of trouble.' }, no: { m: -0.6, t: 'Coach sits you for a stretch.' } }] },
  { k: 'rival', need: 'rival', w: [1, 1, 1, 1, 1], t: '{rival} is talking trash every time down the floor. The crowd is into it.', o: [
    { l: 'Answer on the court', k: ['best'], d: 4, ok: { pts: 2, m: 1.8, t: 'You hit one in his face and the arena erupts.' }, no: { m: -1.2, t: 'You force it and he has something to say about it.' } },
    { l: 'Lock him up on defense', k: ['per', 'agi'], d: 3, ok: { stl: 1, m: 1.7, t: 'You take him out of the game for a few trips.' }, no: { m: -1, t: 'He scores on you and stares you down.' } },
    { l: 'Ignore it, play your game', k: ['iq'], d: -12, ok: { m: 0.5, t: 'You smile and keep running the offense.' }, no: { m: -0.3, t: 'It gets in your head a little.' } }] }
];
// what a skill is about (game plans lean on these)
const CAR_CLS = { tp: 'sc', mid: 'sc', fin: 'sc', pst: 'sc', drw: 'sc', ft: 'sc', best: 'sc', hnd: 'pm', pas: 'pm', iq: 'pm', per: 'df', pdf: 'df', stl: 'df', blk: 'df', orb: 'rb', drb: 'rb', spd: 'at', agi: 'at', vrt: 'at', str: 'at' };
const CAR_PLANS = {
  take: { n: 'Take over', t: 'Hunt your shot. More scoring chances and a few more turnovers.', cls: { sc: 0.06 }, sc: 'sc' },
  dish: { n: 'Facilitate', t: 'Set up your teammates. More assists, and they play better.', cls: { pm: 0.06 }, sc: 'pm' },
  lock: { n: 'Lock down', t: 'Defense and rebounding first. Fewer points, tougher night for them.', cls: { df: 0.06, rb: 0.04 }, sc: 'df' },
  fresh: { n: 'Pace yourself', t: 'Save your legs: energy drains 40% slower. No other edge.', cls: {}, en: 0.6 },
  bal: { n: 'Read the game', t: 'No plan. A small edge on every call.', cls: { sc: 0.02, pm: 0.02, df: 0.02, rb: 0.02, at: 0.02 } }
};
const carOptCls = o => CAR_CLS[o.k[0]] || 'at';
const carSceneCls = sc => { const c = {}; for (const o of sc.o) { const k = carOptCls(o); c[k] = (c[k] || 0) + 1; } return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };
const CAR_CLUTCH = { k: 'clutch', t: '{lead} with 24 seconds left. Timeout. Coach looks at you.', o: [
  { l: 'Give me the ball', k: ['best'], d: 6, ok: { pts: 2, m: 3, t: 'You take over. Bucket! The building shakes.' }, no: { m: -2, t: 'Your shot is off. Game slips away.' } },
  { l: 'Run it for the hot hand', k: ['pas', 'iq'], d: 0, ok: { ast: 1, m: 2.2, t: 'You draw two defenders and find him. Money.' }, no: { m: -1.4, t: 'He misses the look.' } },
  { l: 'Set the screen, crash the boards', k: ['orb', 'str'], d: 2, ok: { reb: 1, pts: 2, m: 2, t: 'Miss, but you tip it in!' }, no: { m: -1.4, t: 'They secure the rebound.' } }] };
const CAR_CLUTCH_UP = { k: 'clutch', t: 'Up {u} with 24 seconds left. Their star has the ball and a head of steam.', o: [
  { l: 'Take away his shot', k: ['per', 'pdf'], d: 4, ok: { stl: 1, m: 3, t: 'You smother him. Bad shot, you grab the rebound.' }, no: { m: -2, t: 'He gets by you and scores. It is a one-possession game.' } },
  { l: 'Foul before he shoots', k: ['iq'], d: -4, ok: { m: 2, t: 'Smart foul. He splits the free throws and you hold on.' }, no: { m: -1.4, t: 'You foul him on the shot. And-one.' } },
  { l: 'Switch and contest everything', k: ['agi', 'pdf'], d: 0, ok: { blk: 1, m: 2.5, t: 'You get a hand up and the shot is short.' }, no: { m: -1.6, t: 'A late switch leaves him wide open.' } }] };
const carRating = (p, ks) => ks[0] === 'best' ? Math.max(p.fin, p.mid, p.tp) : ks.reduce((a, k) => a + (p[k] || 50), 0) / ks.length;
// cost of an option in energy: athletic and risky plays cost more, safe plays are cheap
const carOptCost = (o, cur) => { const c = carOptCls(o), base = c === 'at' || (o.d || 0) >= 4 ? 14 : c === 'sc' ? 10 : (o.d || 0) <= -8 ? 4 : 8, pl = CAR_PLANS[(cur && cur.plan) || 'bal']; return Math.round(base * (pl.en || 1)); };
// chance = skill vs difficulty + badges + game plan + energy (tired legs hurt) + momentum (confidence)
function carChance(L, p, opt, cur) {
  cur = cur || L.career.cur; const D = p.prospect ? (CAR_FX.diff[L.career.lg] || 50) : CAR_FX.diff.PRO + (L.career.trust - 50) / -10;
  const pl = CAR_PLANS[(cur && cur.plan) || 'bal'], bp = pl.cls[carOptCls(opt)] || 0, en = cur && cur.en != null ? cur.en : 100, em = en >= 60 ? 0 : -(60 - en) / 200, cm = cur ? clamp(cur.mom * 0.012, -0.06, 0.08) : 0;
  return clamp(0.5 + (carRating(p, opt.k) - D - (opt.d || 0)) / 40 + carBadgeBonus(L, opt.k) + bp + em + cm, 0.08, 0.92);
}
const carRisk = ch => ch >= 0.65 ? 'Safe' : ch >= 0.45 ? 'Balanced' : 'Bold';
// the chips under an option: what you can win
function carOptReward(o) { const f = o.ok, out = []; if (f.pts) out.push('+' + f.pts + ' pts'); if (f.ast) out.push('+' + f.ast + ' ast'); if (f.reb) out.push('+' + f.reb + ' reb'); if (f.stl) out.push('+' + f.stl + ' stl'); if (f.blk) out.push('+' + f.blk + ' blk'); if (f.m >= 1.5) out.push('big swing'); else if (f.m >= 0.8) out.push('momentum'); return out; }
// 3 scenes from the pool (weighted by position, leaning toward the plan), then the clutch moment
function carScenes(p, plan, ctx) {
  ctx = ctx || {}; const pc = (CAR_PLANS[plan] || CAR_PLANS.bal).sc, pool = CAR_SCENES.filter(s => !s.need || (s.need === 'rival' && (ctx.rival || ctx.rv))), out = [];
  for (let i = 0; i < 3; i++) { const sc = wpick(pool, pool.map(s => ((s.w[p.pos] != null ? s.w[p.pos] : 1) + 0.05) * (pc && carSceneCls(s) === pc ? 1.8 : 1) * (s.k === 'rival' ? 5 : 1) * (s.k === 'foul' && i > 1 ? 0.3 : 1))); out.push(sc.k); pool.splice(pool.indexOf(sc), 1); }
  out.push('clutch'); return out;
}
const carScene = (k, cur) => k === 'clutch' ? (cur && cur.lead > 0 ? CAR_CLUTCH_UP : CAR_CLUTCH) : CAR_SCENES.find(s => s.k === k);
const carLeadTxt = d => d > 0 ? 'Up ' + d : d < 0 ? 'Down ' + -d : 'Tied';
function carSceneText(sc, cur) { return sc.t.replace('{lead}', carLeadTxt(cur.lead || 0)).replace('{u}', Math.abs(cur.lead || 0)).replace('{d}', cur.down || 2).replace('{rival}', cur.rv || 'Their star'); }
// start / step / finish a played game (state in L.career.cur). The plan comes first (cur.plan null), then 4 moments.
function carMkCur(L, extra) { const p = carP(L), C = L.career, cur = Object.assign({ sc: carScenes(p, 'bal', extra), step: 0, mom: 0, add: {}, res: [], down: rint(1, 3), plan: null, tip: 0, lead: rint(-4, 4), en: 100, rest: 0 }, extra || {}); return cur; }
function carStart(L, g) { L.career.cur = carMkCur(L, { gi: g.i }); return L.career.cur; }
function carPlan(L, key) { const C = L.career, cur = C.cur; if (!cur || cur.step || !CAR_PLANS[key]) return null; cur.plan = key; cur.tip = 1; cur.sc = carScenes(carP(L), key, { rival: cur.rv }); return cur; }
function carChoose(L, oi) {
  const C = L.career, cur = C.cur, p = carP(L); if (!cur || cur.step >= cur.sc.length) return null; if (cur.plan === null) cur.plan = 'bal';
  const sc = carScene(cur.sc[cur.step], cur), opt = sc.o[oi]; if (!opt) return null;
  const ch = carChance(L, p, opt, cur), ok = R() < ch, fx = ok ? opt.ok : opt.no, cost = carOptCost(opt, cur);
  for (const k in fx) if (k !== 't' && k !== 'm') cur.add[k] = (cur.add[k] || 0) + fx[k];
  cur.mom += fx.m || 0; cur.en = clamp((cur.en != null ? cur.en : 100) - cost, 0, 100);
  cur.lead = clamp((cur.lead || 0) + Math.round((fx.pts || 0) * 0.7 + (fx.m || 0) * 1.2 + (ok ? 0.4 : -0.4)) + rint(-2, 2), -18, 18);
  if (cur.step === cur.sc.length - 2) cur.lead = clamp(cur.lead, -6, 6);   // it is always close at the end
  cur.res.push({ k: sc.k, o: oi, ok, t: fx.t, l: opt.l, ch: Math.round(ch * 100) }); cur.step++; cur.note = null; if (ok) { const t = C.tot = C.tot || {}; t.ok = (t.ok || 0) + 1; }
  return { ok, t: fx.t, ch };
}
// ask for a breather: +35 energy, the other team makes a small run. Once a game, not on the first or last moment.
function carRest(L) {
  const cur = L.career.cur; if (!cur || cur.rest || cur.step < 1 || cur.step >= cur.sc.length - 1) return null;
  cur.rest = 1; cur.en = clamp((cur.en != null ? cur.en : 100) + 35, 0, 100); cur.mom -= 0.3; cur.lead = clamp((cur.lead || 0) - 2, -18, 18); cur.note = 'Coach gives you a breather. Legs back, but they went on a small run.'; return cur;
}
const carPlanLine = (line, pl) => {
  if (pl === 'take') { line.pts = Math.round(line.pts * 1.12); line.tov = (line.tov || 0) + 1; }
  else if (pl === 'dish') { line.ast = Math.round(line.ast * 1.25 + 0.4); line.pts = Math.round(line.pts * 0.92); }
  else if (pl === 'lock') { line.stl = Math.round(line.stl * 1.3); line.blk = Math.round(line.blk * 1.25 + 0.2); line.pts = Math.round(line.pts * 0.93); }
  if (line.tpm * 3 > line.pts) line.tpm = Math.floor(line.pts / 3); return line;
};
function carFinish(L) {
  const C = L.career, cur = C.cur; if (!cur) return null;
  const g = C.games[cur.gi], p = carP(L), line = carNoise(carBase(L, p, C.lg), 0.8);
  for (const k in cur.add) line[k] = (line[k] || 0) + cur.add[k];
  carPlanLine(line, cur.plan || 'bal');
  const good = cur.res.filter(r => r.ok).length; line.min = Math.round(line.min + (good - 2) * 1.5 - (cur.en < 35 ? 2 : 0));
  carSettle(L, g, line, cur.mom, true); g.res = cur.res.map(r => r.ok ? 1 : 0); g.plan = cur.plan || 'bal'; g.calls = cur.res.map(r => ({ l: r.l, ok: r.ok, t: r.t })); g.en = cur.en; C.cur = null;
  carCheck(L);
  if (g.gr >= 6) carLog(L, `${CAR_GRADES[g.gr]} game vs ${pipeTeam(C.lg, g.opp).abbr}: ${line.pts} pts, ${line.reb} reb, ${line.ast} ast.`);
  return g;
}

// ---------- XP upgrades ----------
// pre-draft XP and costs stay easy; as a pro, XP per game is lower and upgrades cost more the higher the rating
const CAR_PROXP = 0.4;
function carCost(p, k) { const r = p[k] || 50, phys = ATH.includes(k) ? 1.5 : 1, pro = p.prospect ? 1 : 2 + Math.max(0, r - 60) / 15; return Math.round((5 + Math.max(0, r - 40) / 5 + Math.pow(Math.max(0, r - 75), 2) / 25) * phys * pro); }
function carUpgrade(L, k) {
  const C = L.career, p = carP(L); if (!p || !PROG_KEYS.includes(k)) return 'Unknown rating.';
  if (p[k] >= 99) return 'Already maxed.';
  const c = carCost(p, k); if (C.xp < c) return `Not enough XP (needs ${c}).`;
  const o0 = p.ovr; C.xp -= c; p[k] = Math.min(99, p[k] + 1); C.ups[k] = (C.ups[k] || 0) + 1;
  assignPositions(p); p.ovr = ovr(p);
  if (p.ovr > o0) { const d = p.ovr - o0; p.pot = Math.max(p.pot + d * 0.5, p.ovr + 3); p.pot = Math.round(p.pot); if (p.prospect) { p.draftOvr = p.ovr; p.scout = Math.round(clamp(p.scout + d * 0.7, p.ovr, 99)); } }
  if (p.pot <= p.ovr) p.pot = p.ovr + 1;
  p.arch = archetypes(p); setBallDominance(p);
  return null;
}
// season averages from his games
function carSeasonLine(L) {
  const gs = (L.career.games || []).filter(g => g.done && g.line); if (!gs.length) return null;
  const n = gs.length, a = k => Math.round(gs.reduce((s, g) => s + (g.line[k] || 0), 0) / n * 10) / 10;
  return { gp: n, w: gs.filter(g => g.win).length, min: a('min'), pts: a('pts'), reb: a('reb'), ast: a('ast'), stl: a('stl'), blk: a('blk'), tov: a('tov'), tpm: a('tpm') };
}

// ---------- badges ----------
// k: rating keys it relates to; side: o = offense form, d = defense form; st / need: stat milestone that EARNS each tier (L.career.tot); buying needs an average rating (CAR_BREQ) and XP (CAR_BCOST)
const CAR_TIERS = ['Bronze', 'Silver', 'Gold', 'Hall of Fame'], CAR_BCOST = [60, 120, 220, 400], CAR_BP = [0.03, 0.05, 0.07, 0.09], CAR_BF = [0.3, 0.6, 0.9, 1.2], CAR_BREQ = [50, 62, 74, 85];
const CAR_BADGES = [
  { k: 'deadeye', n: 'Deadeye', t: 'Three-pointers', keys: ['tp'], side: 'o', st: 'tpm', need: [40, 120, 300, 700], u: 'threes made' },
  { k: 'midrange', n: 'Mid-range Maestro', t: 'Two-point shots', keys: ['mid'], side: 'o', st: 'fg2', need: [80, 250, 650, 1400], u: 'twos made' },
  { k: 'posterizer', n: 'Posterizer', t: 'Finishing at the rim', keys: ['fin', 'vrt'], side: 'o', st: 'g20', need: [3, 10, 25, 50], u: '20-pt games' },
  { k: 'ankle', n: 'Ankle Breaker', t: 'Handles', keys: ['hnd', 'agi'], side: 'o', st: 'pts', need: [250, 800, 2000, 4500], u: 'points' },
  { k: 'dimer', n: 'Dimer', t: 'Passing', keys: ['pas'], side: 'o', st: 'a8', need: [2, 8, 20, 40], u: '8-assist games' },
  { k: 'lockdown', n: 'Lockdown', t: 'Perimeter defense', keys: ['per', 'pdf'], side: 'd', st: 'd3', need: [2, 8, 20, 40], u: '3+ stocks games' },
  { k: 'pocket', n: 'Pick Pocket', t: 'Steals', keys: ['stl'], side: 'd', st: 'stl', need: [20, 70, 180, 400], u: 'steals' },
  { k: 'rimprot', n: 'Rim Protector', t: 'Blocks', keys: ['blk'], side: 'd', st: 'blk', need: [15, 50, 130, 300], u: 'blocks' },
  { k: 'glass', n: 'Glass Cleaner', t: 'Rebounding', keys: ['drb', 'orb'], side: 'd', st: 'reb', need: [100, 350, 900, 2000], u: 'rebounds' },
  { k: 'clutch', n: 'Clutch Gene', t: 'Big moments', keys: ['iq', 'mid', 'tp'], side: 'o', st: 'ok', need: [10, 30, 70, 140], u: 'good calls' },
  { k: 'microwave', n: 'Microwave', t: 'Instant offense in short minutes', keys: ['tp', 'fin'], side: 'o', st: 'mw', need: [2, 6, 15, 30], u: 'hot short games' },
  { k: 'ironman', n: 'Iron Man', t: 'Durability', keys: ['str', 'spd'], side: 'd', st: 'g', need: [30, 100, 250, 500], u: 'games played' },
  { k: 'general', n: 'Floor General', t: 'Basketball IQ', keys: ['iq', 'pas'], side: 'o', st: 'ast', need: [80, 300, 800, 1800], u: 'assists' },
  { k: 'post', n: 'Post Wizard', t: 'Post game', keys: ['pst'], side: 'o', st: 'dd', need: [3, 10, 25, 50], u: 'double-doubles' },
  { k: 'ftace', n: 'Free Throw Ace', t: 'Free throws', keys: ['ft', 'drw'], side: 'o', st: 'ftm', need: [60, 200, 500, 1100], u: 'free throws' },
  { k: 'hustle', n: 'Hustle', t: 'Effort plays', keys: ['orb', 'str', 'spd'], side: 'd', st: 'r10', need: [3, 10, 25, 50], u: '10-rebound games' }
];
// his running totals (pipeline + pro games); the 40-game list in L.career.pro is too short for career milestones
function carTally(C, l, pro, gr, win) {
  const t = C.tot = C.tot || {}, a = (k, v) => { t[k] = (t[k] || 0) + v; };
  for (const k of ['pts', 'reb', 'ast', 'stl', 'blk', 'tpm', 'tov', 'min']) a(k, l[k] || 0);
  const fgm = l.fgm != null ? l.fgm : Math.round(l.pts * 0.38); a('g', 1); a('fg2', Math.max(0, fgm - (l.tpm || 0))); a('ftm', l.ftm != null ? l.ftm : Math.round(l.pts * 0.15));
  if (l.pts >= 20) a('g20', 1); if (l.reb >= 10) a('r10', 1); if (l.ast >= 8) a('a8', 1); if (l.stl + l.blk >= 3) a('d3', 1); if (l.pts >= 15 && l.min <= 22) a('mw', 1);
  const dbl = [l.pts, l.reb, l.ast, l.stl, l.blk].filter(x => x >= 10).length; if (dbl >= 2) a('dd', 1);
  if (gr >= 7) a('aplus', 1); if (win) a('w', 1);
  if (pro) { a('pg', 1); t.pm = Math.max(t.pm || 0, l.pts); if (dbl >= 3) a('ptd', 1); }
}
const carBadgeTier = (b, tot) => { let t = -1; for (let i = 0; i < 4; i++) if ((tot[b.st] || 0) >= b.need[i]) t = i; return t; };
function carBadgeBonus(L, ks) {
  const B = (L.career && L.career.badges) || {}, kk = []; for (const k of ks) { if (k === 'best') kk.push('fin', 'mid', 'tp'); else kk.push(k); }
  let m = 0; for (const b of CAR_BADGES) { const t = B[b.k]; if (t != null && b.keys.some(k => kk.includes(k))) m = Math.max(m, CAR_BP[t]); } return m;
}
function carBadgeForm(L) {
  const B = (L.career && L.career.badges) || {}, f = { o: 0, d: 0 }; for (const b of CAR_BADGES) { const t = B[b.k]; if (t != null) f[b.side] += CAR_BF[t]; }
  f.o = Math.min(3, f.o); f.d = Math.min(3, f.d); return f;
}
// can he buy the next tier? returns { tier, cost, ok, why }
function carBadgeBuy(L, b) {
  const C = L.career, p = carP(L), have = (C.badges || {})[b.k], tier = have == null ? 0 : have + 1; if (tier > 3) return null;
  const r = Math.round(carRating(p, b.keys)), cost = CAR_BCOST[tier];
  return { tier, cost, r, req: CAR_BREQ[tier], ok: r >= CAR_BREQ[tier] && C.xp >= cost, why: r < CAR_BREQ[tier] ? `Needs ${CAR_BREQ[tier]} average ${b.keys.map(k => LABELS[k] || k).join(' + ')} (yours ${r})` : C.xp < cost ? `Needs ${cost} XP` : '' };
}
function carBuyBadge(L, key) {
  const C = L.career, b = CAR_BADGES.find(x => x.k === key); if (!b) return 'Unknown badge.';
  const o = carBadgeBuy(L, b); if (!o) return 'Already Hall of Fame tier.'; if (!o.ok) return o.why;
  C.xp -= o.cost; (C.badges = C.badges || {})[key] = o.tier; carLog(L, `Bought the ${b.n} badge (${CAR_TIERS[o.tier]}).`); return null;
}
// ---------- achievements ----------
const carAw = (p, a) => (p.awards || []).filter(x => x.a === a).length;
// his pro seasons: finished ones from p.hist plus the current one
function carSeasons(L, p) {
  const out = (p.hist || []).filter(h => h.rs && h.rs.gp).map(h => ({ s: h.s, tid: h.tid, age: h.age, ...h.rs })), cur = p.stats && p.stats.rs;
  if (cur && cur.gp && !out.some(x => x.s === L.season)) out.push({ s: L.season, tid: p.team, age: p.age, ...cur });
  return out;
}
const carProTot = (L, p, k) => carSeasons(L, p).reduce((a, x) => a + (x[k] || 0), 0);
const CAR_ACH = [
  { k: 'first1', n: 'First round', t: 'Get drafted in the 1st round', xp: 40, f: (L, p) => !!(p.draft && p.draft.rd === 1) },
  { k: 'top5', n: 'Top 5 pick', t: 'Go in the top 5 of the draft', xp: 80, f: (L, p) => !!(p.draft && p.draft.rd === 1 && p.draft.no <= 5) },
  { k: 'progame', n: 'Welcome to the pros', t: 'Play your first pro game', xp: 25, f: (L, p, C) => (C.tot.pg || 0) >= 1 },
  { k: 'roy', n: 'Rookie of the Year', t: 'Win Rookie of the Year', xp: 120, f: (L, p) => carAw(p, 'Rookie of the Year') > 0 },
  { k: 'p20', n: 'Twenty piece', t: 'Score 20 in a pro game', xp: 30, f: (L, p, C) => (C.tot.pm || 0) >= 20 },
  { k: 'p30', n: 'Thirty ball', t: 'Score 30 in a pro game', xp: 60, f: (L, p, C) => (C.tot.pm || 0) >= 30 },
  { k: 'p40', n: 'Forty burger', t: 'Score 40 in a pro game', xp: 100, f: (L, p, C) => (C.tot.pm || 0) >= 40 },
  { k: 'p50', n: 'Fifty bomb', t: 'Score 50 in a pro game', xp: 160, f: (L, p, C) => (C.tot.pm || 0) >= 50 },
  { k: 'td', n: 'Triple-double', t: 'Get a triple-double in a pro game', xp: 80, f: (L, p, C) => (C.tot.ptd || 0) >= 1 },
  { k: 'asg', n: 'All-Star', t: 'Make the All-Star Game', xp: 100, f: (L, p) => carAw(p, 'All-Star') >= 1 },
  { k: 'asg5', n: 'Perennial All-Star', t: 'Make five All-Star Games', xp: 200, f: (L, p) => carAw(p, 'All-Star') >= 5 },
  { k: 'mvp', n: 'Most Valuable Player', t: 'Win MVP', xp: 300, f: (L, p) => carAw(p, 'MVP') >= 1 },
  { k: 'dpoy', n: 'Defensive Player of the Year', t: 'Win DPOY', xp: 200, f: (L, p) => carAw(p, 'Defensive Player of the Year') >= 1 },
  { k: 'champ', n: 'Champion', t: 'Win a championship', xp: 150, f: (L, p) => carAw(p, 'Champion') >= 1 },
  { k: 'fmvp', n: 'Finals MVP', t: 'Win Finals MVP', xp: 250, f: (L, p) => carAw(p, 'Finals MVP') >= 1 },
  { k: 'c1k', n: '1,000 points', t: 'Score 1,000 career pro points', xp: 50, f: (L, p) => carProTot(L, p, 'pts') >= 1000 },
  { k: 'c10k', n: '10,000 points', t: 'Score 10,000 career pro points', xp: 200, f: (L, p) => carProTot(L, p, 'pts') >= 10000 },
  { k: 'c20k', n: '20,000 points', t: 'Score 20,000 career pro points', xp: 400, f: (L, p) => carProTot(L, p, 'pts') >= 20000 },
  { k: 'gp100', n: 'Veteran', t: 'Play 100 pro games', xp: 60, f: (L, p) => carProTot(L, p, 'gp') >= 100 },
  { k: 'trust90', n: 'Coach\'s guy', t: 'Reach coach trust 90+', xp: 70, f: (L, p, C) => C.trust >= 90 },
  { k: 'aplus', n: 'A+ game', t: 'Earn an A+ grade in a game', xp: 50, f: (L, p, C) => (C.tot.aplus || 0) >= 1 },
  { k: 'bigsix', n: 'Big-game player', t: 'Win all 6 big games of your pipeline season', xp: 70, f: (L, p, C) => { const b = (C.games || []).filter(g => g.play); return b.length >= CAR_FX.played && b.every(g => g.done && g.win); } },
  { k: 'r90', n: 'Elite skill', t: 'Get any rating to 90+', xp: 90, f: (L, p) => PROG_KEYS.some(k => p[k] >= 90) },
  { k: 'badges5', n: 'Badge collector', t: 'Own 5 badges', xp: 60, f: (L, p, C) => Object.keys(C.badges || {}).length >= 5 },
  { k: 'hof', n: 'Hall of Famer', t: 'Get inducted into the Hall of Fame', xp: 500, f: (L, p) => !!p.hof }
];
// after every game and at season end: earn badges from milestones, unlock achievements (XP, story line, popup list in C.pop)
function carCheck(L) {
  if (!carOn(L)) return; const C = L.career, p = carP(L); C.tot = C.tot || {}; C.badges = C.badges || {}; C.ach = C.ach || {}; C.pop = C.pop || [];
  for (const b of CAR_BADGES) { const t = carBadgeTier(b, C.tot), have = C.badges[b.k]; if (t >= 0 && (have == null || t > have)) { C.badges[b.k] = t; C.pop.push({ t: 'badge', n: `${b.n}: ${CAR_TIERS[t]}`, d: 'Earned from your stats' }); carLog(L, `Earned the ${b.n} badge (${CAR_TIERS[t]}).`); } }
  for (const a of CAR_ACH) { if (C.ach[a.k] != null) continue; let ok = false; try { ok = a.f(L, p, C); } catch (e) { } if (!ok) continue;
    C.ach[a.k] = L.season; C.xp += a.xp; C.xpTot += a.xp; C.pop.push({ t: 'ach', n: a.n, d: a.t, xp: a.xp }); carLog(L, `Achievement unlocked: ${a.n} (+${a.xp} XP).`); }
  // awards he has won since the last check: one popup line each (and an interview about the big ones)
  C.awSeen = C.awSeen || {};
  for (const a of p.awards || []) { if (a.real || a.s < C.s0) continue; const key = a.s + '|' + a.a; if (C.awSeen[key]) continue; C.awSeen[key] = 1;
    C.pop.push({ t: 'award', n: a.a, d: seasonName(a.s), s: a.s }); carLog(L, `Won ${a.a} (${seasonName(a.s)}).`);
    if (CAR_BIGAW.includes(a.a)) { try { carIvAsk(L, 'award', { award: a.a }); } catch (e) { } } }
  try { carLifeCheck(L); } catch (e) { console.error(e); }
}
const CAR_BIGAW = ['MVP', 'Finals MVP', 'Rookie of the Year', 'Defensive Player of the Year', 'All-Star', 'Champion', 'Sixth Man of the Year', 'Most Improved Player', 'All-NBA 1st Team'];
// ---------- Legend meter ----------
const CAR_LEGEND = [[0, 'Prospect'], [10, 'Rotation player'], [25, 'Starter'], [40, 'All-Star'], [55, 'Superstar'], [75, 'Legend'], [90, 'GOAT conversation']];
function carLegend(L) {
  const C = L.career, p = carP(L), ach = Object.keys(C.ach || {}).length; let s = 0;
  try { s = typeof legacyScore === 'function' ? legacyScore(p) : 0; } catch (e) { }
  try { if (!(p.hist || []).some(h => h.s === L.season) && p.stats && p.stats.rs && p.stats.rs.gp) s += seasonValue({ rs: p.stats.rs }) + (p.stats.po && p.stats.po.gp ? poValue({ po: p.stats.po }) : 0); } catch (e) { }
  const base = s; s += ach * 6 + Math.max(0, (p.ovr || 0) - 45) * 1.2;
  const v = Math.round(clamp(100 * (1 - Math.exp(-s / 700)), 0, 100) * 10) / 10; let ti = 0; CAR_LEGEND.forEach(([m], i) => { if (v >= m) ti = i; });
  const need = typeof hofMin === 'function' ? hofMin(L) : 650, yrs = Math.max(0, 34 - (p.age || 25)), n = (p.hist || []).filter(h => h.rs && h.rs.gp).length;
  const per = n ? Math.max(0, base / n) : Math.max(0, ((p.ovr || 0) + (p.pot || 0)) / 2 - 55) * 7, proj = Math.round(s + yrs * per * 0.8);
  return { s: Math.round(s), v, tier: CAR_LEGEND[ti][1], ti, next: CAR_LEGEND[ti + 1] || null, need, proj, hof: !!p.hof, on: !!p.hof || proj >= need };
}

// ===================== Phase 4: career life (interviews, relations, news, trade requests, contracts) =====================
const CAR_OFF = ['off-review', 'off-lottery', 'off-draft', 'off-resign', 'off-fa', 'off-ready'];
const CAR_MODE = { contend: 'Contender', hopeful: 'Playoff hopeful', rebuild: 'Rebuilding', tank: 'Tanking' };
const carTx = () => typeof CAR_TEXT !== 'undefined' && CAR_TEXT ? CAR_TEXT : { iv: [], news: {}, rel: {} };
const carFmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] != null ? o[k] : m);
const carTm = (L, t) => t != null && L.teams[t] ? L.teams[t].city + ' ' + L.teams[t].name : 'the league';
const carNum = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// every new field has a default, so old saves load
function carInit(L) {
  const C = L.career; if (!C) return C; const p = carP(L);
  if (C.chem == null) C.chem = 50;
  C.rel = C.rel || {}; C.iv = C.iv || []; C.nf = C.nf || {}; C.ivGap = C.ivGap || 0;
  if (C.lastTeam === undefined) C.lastTeam = p && p.team != null ? p.team : null;
  if (C.ltSeen === undefined) C.ltSeen = p && p.lastTrade != null ? p.lastTrade : null;
  return C;
}
const carMates = L => { const p = carP(L); return p && p.team != null && L.teams[p.team] ? rosterOf(L, L.teams[p.team]).filter(q => q.id !== p.id).sort((a, b) => b.ovr - a.ovr) : []; };
const carCoach = L => { const p = carP(L), t = p && p.team != null ? L.teams[p.team] : null; return t && t.coach ? t.coach : null; };
// ---------- news: milestones in the league log ----------
function carNews(L, key, o) {
  const p = carP(L); let arr = (carTx().news || {})[key]; if (!arr || !arr.length || !p) return null; o = o || {};
  const tid = o.tid != null ? o.tid : p.team;
  const ok = arr.filter(s => !(/\{opp\}/.test(s) && o.opp == null) && !(/\{pts\}/.test(s) && o.pts == null) && !(/\{n\}/.test(s) && o.n == null)); if (ok.length) arr = ok;
  const txt = carFmt(pick(arr), { name: p.name, team: carTm(L, tid), opp: o.opp != null ? carTm(L, o.opp) : 'the opposition', pts: o.pts != null ? o.pts : '', n: o.n != null ? o.n : '' });
  logNews(L, txt, tid, o.cat || 'feat', 'car'); return txt;
}
function carGameNews(L, p, e, line) {
  const C = L.career, nf = C.nf, o = { tid: e.tid, opp: e.opp, pts: line.pts };
  if (!nf.debut) { nf.debut = L.season; carNews(L, 'debut', o); }
  let top = 0; for (const k of [20, 30, 40]) if (line.pts >= k && !nf['f' + k]) { nf['f' + k] = L.season; top = k; }
  if (top) carNews(L, 'first' + top, o);
  if ([line.pts, line.reb, line.ast, line.stl, line.blk].filter(x => x >= 10).length >= 3) carNews(L, 'tripleDouble', Object.assign({ n: line.pts }, o));
  const after = (C.tot || {}).pts || 0, before = after - line.pts;
  for (const [th, key] of [[1000, 'milestone1k'], [10000, 'milestone10k']]) if (before < th && after >= th && !nf['m' + th]) { nf['m' + th] = L.season; carNews(L, key, Object.assign({}, o, { n: carNum(th) })); }
}
const CAR_AWK = [[/^Rookie of the Year/, 'roy'], [/^Finals MVP$/, 'fmvp'], [/^MVP$/, 'mvp'], [/^Defensive Player of the Year$/, 'dpoy'], [/^All-Star$/, 'allStar'], [/^Champion$/, 'title']];
function carNewsCheck(L) {
  const p = carP(L), C = carInit(L), aw = p.awards || []; if (C.awN == null) { C.awN = aw.length; return; }
  for (const a of aw.slice(C.awN)) { const m = CAR_AWK.find(([rx]) => rx.test(a.a)); if (m) carNews(L, m[1], { cat: 'award' }); }
  C.awN = aw.length;
  if (p.retired && !C.nf.ret) { C.nf.ret = 1; carNews(L, 'legend', { n: (p.hist || []).length, cat: 'award' }); }
  const n = (p.contracts || []).length;
  if (C.nCon == null) C.nCon = n; else if (n > C.nCon) { const c = p.contracts[n - 1]; C.nCon = n; if (c) { if (c.type === 'signing' || c.type === 're-sign') carNews(L, 'signed', { tid: c.tid, cat: 'tx' }); else if (c.type === 'extension') carNews(L, 'extension', { tid: c.tid, cat: 'tx' }); } }
}
// ---------- relationships ----------
function carRelBase(L, q) {
  const p = carP(L); let s = 8;
  if (q.pos === p.pos && q.ovr > p.ovr + 2) s -= 6;
  if (q.age <= 21) s += 4; if (q.pers === 'Mentor') s += 4;
  try { if (rivalsOf(L, p).some(x => x.other && x.other.id === q.id)) s -= 30; } catch (e) { }
  try { if (typeof duoYears === 'function') s += Math.min(18, duoYears(L, p.id, q.id) * 6); } catch (e) { }
  return clamp(s, -100, 100);
}
function carRelOf(L, key) {
  const C = carInit(L); if (C.rel[key] != null) return C.rel[key];
  if (key === 'c') { const co = carCoach(L), p = carP(L); return clamp(10 + Math.round((C.trust - 50) / 5) - (co && (p.friction || []).includes(co.id) ? 15 : 0), -100, 100); }
  const q = L.players[key]; return q ? carRelBase(L, q) : 0;
}
function carRelAdd(L, key, d) { const C = carInit(L); C.rel[key] = clamp(Math.round(carRelOf(L, key) + d), -100, 100); }
const carChemWord = c => c >= 75 ? 'Tight' : c >= 58 ? 'Good' : c >= 42 ? 'Okay' : c >= 25 ? 'Tense' : 'Toxic';
function carRelEvent(L) {
  const T = carTx().rel || {}, keys = Object.keys(T).filter(k => T[k] && T[k].length), mates = carMates(L), co = carCoach(L); if (!keys.length || !mates.length) return null;
  const young = mates.filter(q => q.age <= 22), w = keys.map(k => k === 'rookieHaze' || k === 'mentor' ? (young.length ? 1 : 0) : k === 'beef' ? 0.7 : 1), k = wpick(keys, w), ev = pick(T[k]);
  const mate = (k === 'rookieHaze' || k === 'mentor') && young.length ? pick(young) : pick(mates), d = (ev.fx && ev.fx.chem) || 0, C = L.career;
  const txt = carFmt(ev.t, { mate: mate.name, coach: co ? co.name : 'Coach', name: carP(L).name });
  C.chem = clamp(C.chem + d, 0, 100);
  if (/\{mate\}/.test(ev.t)) carRelAdd(L, mate.id, d * 4); if (/\{coach\}/.test(ev.t)) carRelAdd(L, 'c', d * 4);
  carLog(L, txt); return { k, txt, d };
}
function carWeek(L, p) {
  const C = carInit(L), mates = carMates(L); if (!mates.length) return;
  if (R() < 0.75) carRelEvent(L);
  const avg = mates.slice(0, 8).reduce((a, q) => a + carRelOf(L, q.id), 0) / Math.max(1, Math.min(8, mates.length)), t = L.teams[p.team], g = t.w + t.l, wp = g >= 5 ? t.w / g : 0.5;
  C.chem = clamp(Math.round((C.chem + clamp((50 + avg * 0.6 - C.chem) * 0.12, -2, 2) + (wp - 0.5) * 3) * 10) / 10, 0, 100);
}
// ask the coach for a bigger role: once a week
const carTalkKey = L => L.phase === 'regular' ? L.season + ':w' + Math.floor(L.day / 7) : L.season + ':' + L.phase;
function carTalkOK(L) { const p = carP(L); if (!p || p.prospect || p.team == null || !L.teams[p.team]) return 'You need a team first.'; if (carInit(L).talk === carTalkKey(L)) return 'You already talked to the coach this week.'; return null; }
function carTalkChance(L) {
  const C = carInit(L), p = carP(L), rv = carMates(L).filter(q => q.pos === p.pos || q.pos2 === p.pos || (p.pos2 != null && q.pos === p.pos2)), best = rv.length ? rv[0].ovr : p.ovr - 6;
  const gr = C.pro.slice(-5).map(e => e.gr), g = gr.length ? gr.reduce((a, b) => a + b, 0) / gr.length : 3.5;
  return clamp(0.32 + (C.trust - 50) / 110 + (p.ovr - best) / 45 + (g - 3.5) * 0.045 + carRelOf(L, 'c') / 400, 0.08, 0.88);
}
function carTalk(L) {
  const err = carTalkOK(L); if (err) return { err }; const C = carInit(L), p = carP(L), co = carCoach(L), ch = carTalkChance(L), ok = R() < ch, nm = co ? co.name : 'The coach';
  C.talk = carTalkKey(L); let msg;
  if (ok) { const d = rint(4, 8); C.trust = clamp(C.trust + d, 0, 100); carRelAdd(L, 'c', 8); msg = `${nm} hears you out and agrees to give you a bigger role. Coach trust +${d}.`; }
  else { const d = rint(1, 4); C.trust = clamp(C.trust - d, 0, 100); carRelAdd(L, 'c', -5); if (ch < 0.3) C.chem = clamp(C.chem - 1, 0, 100); msg = `${nm} says you have to earn it first. Coach trust -${d}.`; }
  C.talkRes = { ok, msg, s: L.season, d: L.day }; carLog(L, 'Talked to the coach about your role. ' + msg); return { ok, msg, chance: ch };
}
// ---------- interviews ----------
function carIvFind(k) { return (carTx().iv || []).find(q => q.k === k) || null; }
// what is true about his season so far, so a question is only asked when it fits (no MVP talk at 15 points a game)
function carIvTags(L, p, ctx) {
  const t = {}, rs = p.stats && p.stats.rs, gp = rs ? rs.gp : 0, ppg = gp ? rs.pts / gp : 0; ctx = ctx || {};
  let rank = 999, rrank = 999;
  if (gp >= 8) { rank = rrank = 1; for (const q of Object.values(L.players)) { const r = q.stats && q.stats.rs; if (q === p || q.team == null || q.prospect || !r || r.gp < 8 || r.pts / r.gp <= ppg) continue; rank++; if (q.rookieSeason === L.season) rrank++; } }
  const tm = L.teams[p.team], wp = tm && tm.w + tm.l ? tm.w / (tm.w + tm.l) : 0.5, rook = p.rookieSeason === L.season;
  t.star = gp >= 8 && (ppg >= 20 || rank <= 40);
  t.mvp = gp >= 15 && ppg >= 24 && rank <= 6 && wp >= 0.5;
  t.roy = rook && gp >= 10 && ppg >= 12 && rrank <= 3;
  t.hyped = !!(p.draft && p.draft.rd === 1 && p.draft.no <= 10) || (p.fame || 0) >= 40;
  t.bench = gp >= 8 && ppg < 9;
  t.good = (ctx.pts || 0) >= 15;
  return t;
}
function carIvFmt(L, s, ctx) { const co = carCoach(L), p = carP(L); ctx = ctx || {}; return carFmt(s, { award: ctx.award || 'the award', name: p.name, team: carTm(L, p.team), opp: ctx.opp != null ? carTm(L, ctx.opp) : 'the other team', coach: co ? co.name : 'Coach', pts: ctx.pts != null ? ctx.pts : '' }); }
function carIvAsk(L, when, ctx) {
  const C = carInit(L); if (C.ivQ) return C.ivQ; const tg = carIvTags(L, carP(L), ctx), Q = (carTx().iv || []).filter(q => !q.req || tg[q.req]), recent = C.iv.slice(0, 16).map(x => x.k);
  let pool = Q.filter(q => q.when === when && !recent.includes(q.k)); if (!pool.length) pool = Q.filter(q => q.when === when); if (!pool.length) pool = Q.filter(q => q.when === 'any'); if (!pool.length) return null;
  const q = pick(pool); C.ivQ = { k: q.k, when, ctx: ctx || {}, s: L.season, d: L.day, shown: false }; C.ivGap = 0; return C.ivQ;
}
function carIvAnswer(L, i) {
  const C = carInit(L), p = carP(L), Q = C.ivQ, q = Q && carIvFind(Q.k), a = q && q.a[i]; if (!a) return null; const fx = a.fx || {};
  p.fameBase = (p.fameBase || 0) + (fx.fame || 0); p.fame = clamp((p.fame || 0) + (fx.fame || 0), 0, 100);
  C.trust = clamp(C.trust + (fx.trust || 0), 0, 100); C.chem = clamp(C.chem + (fx.chem || 0), 0, 100); if (fx.trust) carRelAdd(L, 'c', fx.trust * 2);
  const rec = { s: L.season, d: L.day, k: q.k, when: Q.when, q: carIvFmt(L, q.q, Q.ctx), t: carIvFmt(L, a.t, Q.ctx), tone: a.tone, fx: { fame: fx.fame || 0, trust: fx.trust || 0, chem: fx.chem || 0 }, tm: p.team };
  C.iv.unshift(rec); if (C.iv.length > 40) C.iv.length = 40; C.ivQ = null; carLog(L, `Told reporters: "${rec.t}"`); return rec;
}
function carIvCheck(L, p, e, line) {
  const C = carInit(L); C.ivGap = (C.ivGap || 0) + 1; if (C.ivQ) return;
  const pro = C.pro; let loss = 0; for (let i = pro.length - 1; i >= 0 && !pro[i].win; i--) loss++;
  let when = null;
  if (e.po && !pro.slice(0, -1).some(x => x.po && x.s === e.s)) when = 'playoffs';
  else if (L.phase === 'regular' && p.contract && p.contract.exp <= L.season && L.day >= deadlineDay(L) && C.ivCon !== L.season) { when = 'contract'; C.ivCon = L.season; }
  else if (line.pts >= 30) when = 'hot';
  else if (loss >= 3 && C.ivGap >= 3) when = 'slump';
  else if (C.ivGap >= 2 && R() < 1 / 6) {
    const rook = p.rookieSeason === L.season, moved = C.movedS === L.season && L.day - (C.movedD || 0) < 15;
    when = moved && R() < 0.4 ? 'trade' : p.tradeReq === L.season && R() < 0.4 ? 'trade' : rook && R() < 0.35 ? 'rookie' : R() < 0.2 ? 'any' : e.win ? 'win' : 'loss';
  }
  if (when) carIvAsk(L, when, { opp: e.opp, pts: line.pts, win: e.win, home: e.home });
}

// ---------- trade requests ----------
function carTradeErr(L) {
  const p = carP(L); if (!p || p.prospect || p.team == null || p.retired) return 'You need to be on a team first.';
  if (p.tradeReq === L.season) return 'You already asked for a trade.';
  if (!((L.phase === 'regular' && L.day < deadlineDay(L)) || CAR_OFF.includes(L.phase))) return 'Trade requests are only possible in the regular season before the deadline, or in the offseason.';
  return null;
}
function carReqTrade(L) {
  const err = carTradeErr(L); if (err) return { err }; const C = carInit(L), p = carP(L), t = L.teams[p.team], co = t.coach;
  C.treqTry = 0; p.tradeReq = L.season; C.trust = clamp(C.trust - 12, 0, 100); C.chem = clamp(C.chem - 8, 0, 100); carRelAdd(L, 'c', -15);
  if (co && !(p.friction || []).includes(co.id)) p.friction = (p.friction || []).concat(co.id);
  p.tx.push({ s: L.season, t: `Requested a trade from ${t.abbr}` });
  carNews(L, 'tradeRequest', { cat: 'tx' }); carLog(L, `You asked ${t.abbr} for a trade. Coach trust and team chemistry took a hit.`);
  if (CAR_OFF.includes(L.phase) && inTradeWindow(L) && R() < 0.5) carTradeTry(L, 40);
  return { ok: true };
}
// the AI trades him more readily: while he has asked out, the front office works the phones (only deals that send him away count)
// fallback after a few quiet days: a plain one-for-one swap with a team that has a similar player
function carTradeSwap(L, p) {
  const B = L.teams[p.team];
  for (const A of L.teams.filter(t => t.id !== B.id && t.id !== L.user).sort(() => R() - 0.5)) {
    const cs = rosterOf(L, A).filter(q => !q.hardship && !q.career && !tradeRestricted(L, q) && q.ovr <= p.ovr + 6 && q.ovr >= p.ovr - 15 && Math.abs((q.contract ? q.contract.amt : 1) - (p.contract ? p.contract.amt : 1)) <= Math.max(8, (p.contract ? p.contract.amt : 1) * 0.3)).sort((x, y) => y.ovr - x.ovr);
    for (const q of cs.slice(0, 5)) {
      const tr = { a: A.id, b: B.id, aGive: { players: [q.id], picks: [] }, bGive: { players: [p.id], picks: [] }, id: 'swap-career' };
      try { if (tradeCheck(L, tr.a, tr.b, tr.aGive, tr.bGive) || !afterTradeOK(L, tr)) continue; addWhy(L, tr); executeTrade(L, tr); countDeal(L, tr); return true; } catch (e) { continue; }
    }
  }
  return false;
}
function carTradeTry(L, tries) {
  const p = carP(L); if (!p || p.team == null || p.tradeReq !== L.season || !inTradeWindow(L) || L.mode === 'commish' || tradeRestricted(L, p)) return false;
  const C = carInit(L); C.treqTry = (C.treqTry || 0) + 1;
  for (let i = 0; i < (tries || 24); i++) {
    let tr = null; try { tr = aiTradeAttempt(L, p.team, undefined); } catch (e) { tr = null; }
    if (!tr || !tr.bGive.players.includes(p.id) || tr.bGive.players.length > 1 + 1) continue;
    try { if (!afterTradeOK(L, tr)) continue; addWhy(L, tr); executeTrade(L, tr); countDeal(L, tr); } catch (e) { console.error(e); return false; }
    carTeamCheck(L); return true;
  }
  if (C.treqTry >= 5 && carTradeSwap(L, p)) { C.treqTry = 0; carTeamCheck(L); return true; }
  return false;
}
// a new team: popup, and chemistry / relationships start over
function carTeamCheck(L) {
  const p = carP(L); if (!p || p.prospect || p.team == null) return; const C = carInit(L);
  if (C.lastTeam == null) { C.lastTeam = p.team; C.ltSeen = p.lastTrade != null ? p.lastTrade : null; return; }
  if (C.lastTeam === p.team) { if (p.lastTrade != null) C.ltSeen = p.lastTrade; return; }
  const from = C.lastTeam, byTrade = p.lastTrade != null && p.lastTrade !== C.ltSeen;
  C.lastTeam = p.team; C.ltSeen = p.lastTrade != null ? p.lastTrade : null;
  C.chem = 45; C.rel = {}; C.trust = 50; C.talk = null; C.talkRes = null; C.movedS = L.season; C.movedD = L.day; C.ext = null; C.testFA = null;
  C.moveQ = { from, to: p.team, how: byTrade ? 'trade' : 'signed', s: L.season };
  if (byTrade) { carNews(L, 'traded', { tid: from, cat: 'trade' }); carLog(L, `Traded from ${L.teams[from].abbr} to ${L.teams[p.team].abbr}. New coach, new teammates, a fresh start.`); }
  else carLog(L, `Signed with ${L.teams[p.team].abbr}. New coach, new teammates, a fresh start.`);
}
// ---------- contract: extension with agent negotiation ----------
function carAgent(L, p) { const a = agentOf(L, p); return a ? { name: a.name, style: a.style, txt: (AGENT_STYLE[a.style] || {}).txt || '', kind: a.kind } : null; }
// extensions only talk to a player who has played at least 2 pro seasons, in the last year of his deal
function carExtOK(L, p) {
  if (!canExtend(L, p) || !p.contract || p.contract.exp > L.season) return false;
  const yrs = carSeasons(L, p).filter(x => x.s < L.season).length;
  return yrs >= 1 && p.rookieSeason !== L.season;
}
function carExtMake(L) {
  const p = carP(L), C = carInit(L), t = L.teams[p.team]; if (!carExtOK(L, p)) return null; if (C.ext && C.ext.s === L.season) return C.ext;
  const want = rotationOf(L, t).some(x => x.id === p.id) || (p.age <= 24 && p.scout >= 72);
  let amt = Math.min(maxForTeam(L, p, t.id), r1(Math.max(MINSAL, (p.mval || MINSAL) * (p.age >= 30 ? Math.max(0.85, 1 - 0.03 * (p.age - 29)) : 1) * (t.mode === 'contend' && p.ovr >= 70 ? 1.05 : 1))));
  if (amt < mk(1.5)) amt = MINSAL; let g = 0; while (amt > MINSAL && !canFit(L, t, amt, false, 'extension') && g++ < 12) amt = r1(amt * 0.93);
  if (!want || amt < (p.mval || 0) * 0.7) { C.ext = { s: L.season, st: 'none', tid: t.id }; carLog(L, `${t.abbr} are not ready to talk about an extension.`); return C.ext; }
  C.ext = { s: L.season, st: 'open', tid: t.id, amt, amt0: amt, yrs: clamp(yrsFor(p, amt), 2, 5), ask: false, shown: false, msg: '' };
  carLog(L, `${t.abbr} offer an extension: ${money(amt)} a year for ${C.ext.yrs} years.`); return C.ext;
}
function carExtLive(L) { const p = carP(L), C = carInit(L), x = C.ext; return !!(x && x.s === L.season && x.st === 'open' && p.team === x.tid && carExtOK(L, p)); }
function carExtChance(L) {
  const p = carP(L), C = carInit(L), a = agentOf(L, p), k = a ? (a.style === 'tough' ? 0.06 : a.style === 'loyal' ? -0.04 : 0) + (a.kind === 'power' ? 0.06 : 0) : 0;
  return clamp(0.28 + (p.ovr - 62) / 70 + (p.fame || 0) / 500 + (C.trust - 50) / 300 + (p.age <= 25 ? 0.04 : 0) + k, 0.1, 0.8);
}
function carExtAct(L, act) {
  const p = carP(L), C = carInit(L), x = C.ext; if (!carExtLive(L)) return { err: 'That offer is no longer on the table.' }; const t = L.teams[x.tid];
  if (act === 'ok') {
    p.ext = { amt: x.amt, yrs: x.yrs, hg: false, opt: autoOption(p, x.yrs, x.amt) }; x.st = 'done'; C.trust = clamp(C.trust + 3, 0, 100);
    p.tx.push({ s: L.season, t: `Signed an extension with ${t.abbr}: ${x.yrs} yr, ${money(x.amt)}/yr from next season` });
    carNews(L, 'extension', { cat: 'tx' }); carLog(L, `Signed an extension with ${t.abbr}: ${money(x.amt)} a year for ${x.yrs} years.`); x.msg = 'Deal done.'; return { ok: true };
  }
  if (act === 'fa') { x.st = 'test'; C.testFA = L.season; C.trust = clamp(C.trust - 2, 0, 100); carLog(L, `You turned down the extension and will test free agency.`); x.msg = 'You will hit free agency after the season.'; return { ok: true }; }
  if (act === 'ask') {
    if (x.ask) return { err: 'Your agent already pushed once.' }; const ch = carExtChance(L), a = agentOf(L, p); x.ask = true;
    if (R() < ch) { const na = Math.min(maxForTeam(L, p, t.id), r1(x.amt * (rnd(1.06, 1.16) + (a && a.style === 'tough' ? 0.03 : 0)))); x.amt = Math.max(x.amt, na); x.msg = `Your agent got ${t.abbr} up to ${money(x.amt)} a year.`; carLog(L, x.msg); return { ok: true, up: true }; }
    const walk = clamp(0.32 - (p.ovr - 65) / 150 + (C.trust < 40 ? 0.1 : 0), 0.1, 0.5);
    if (R() < walk) { x.st = 'walked'; x.msg = `${t.abbr} pulled the offer off the table.`; C.trust = clamp(C.trust - 2, 0, 100); carLog(L, x.msg); return { ok: false, walked: true }; }
    x.msg = `${t.abbr} will not budge. The offer is still ${money(x.amt)} a year.`; carLog(L, x.msg); return { ok: false };
  }
  return { err: 'Unknown choice.' };
}
// ---------- contract: free agency offers ----------
function carFaOffers(L, p) {
  const out = [];
  for (const t of L.teams) {
    if (t.roster.length >= 15) continue; let W = null;
    try {
      const rot = rotationOf(L, t), pov = teamOvr(L, t.id, p);
      if (pov >= (rot[8] ? rot[8].ovr : 0) - 1) W = Math.min(maxForTeam(L, p, t.id), (p.mval || MINSAL) * Math.max(needMult(L, t, p), demPay(p)) * modeSpend(t, p) * wetPay(p) * rnd(0.95, 1.05));
      if (W != null) { const room = Math.min(faRoom(L, t), futRoom(L, t)); if (W > MINSAL && W > room) W = room >= mk(1.5) ? room : MINSAL; W = W < mk(1.5) ? MINSAL : r1(W); if (W > MINSAL && !canFit(L, t, W, false, 'signing')) W = MINSAL; }
    } catch (e) { W = null; }
    if (W == null) continue; let role = 'bench', ap = 1; try { role = expRole(L, t, p); ap = negAppeal(p, t, 'signing', L) * roleAppeal(p, role) * oppAppeal(L, p, t); } catch (e) { }
    out.push({ tid: t.id, amt: W, yrs: yrsFor(p, W), role, sc: W * ap });
  }
  out.sort((a, b) => b.sc - a.sc);
  const top = out.filter(o => o.amt > MINSAL + 0.05).slice(0, 6), have = new Set(top.map(o => o.tid));
  if (top.length < 3) for (const o of out.filter(o => !have.has(o.tid)).slice(0, 3 - top.length)) { top.push(o); have.add(o.tid); }
  if (top.length < 3) for (const t of L.teams.filter(t => !have.has(t.id) && t.roster.length < 15).sort((a, b) => a.roster.length - b.roster.length).slice(0, 3 - top.length)) { let role = 'bench'; try { role = expRole(L, t, p); } catch (e) { } top.push({ tid: t.id, amt: MINSAL, yrs: 1, role, sc: 0 }); }
  return top.sort((a, b) => b.sc - a.sc || b.amt - a.amt);
}
// engine hook (end of startFA): a career free agent is held out of the AI's picks until he chooses (or 5 FA days pass)
function careerFaStart(L) {
  if (!carOn(L)) return; const p = carP(L), C = carInit(L); C.hold = null;
  if (p.prospect || p.retired || p.team != null || !L.fa.includes(p.id)) return;
  if (p.rfa) { p.rfa = null; p.sheet = null; }
  const offers = carFaOffers(L, p); if (!offers.length) return;
  C.hold = { s: capSeason(L), days: 0, offers, shown: false, msg: '' }; L.fa = L.fa.filter(id => id !== p.id);
  carLog(L, `Free agency: ${offers.length} team${offers.length === 1 ? '' : 's'} want${offers.length === 1 ? 's' : ''} to sign you. Pick your next team.`);
}
function carFaPick(L, i, auto) {
  const p = carP(L), C = carInit(L), h = C.hold; if (!h) return { err: 'No offers on the table.' };
  let o = h.offers[i]; if (!o || L.teams[o.tid].roster.length >= 15) o = h.offers.find(x => L.teams[x.tid].roster.length < 15);
  if (!o) { const t = L.teams.slice().sort((a, b) => a.roster.length - b.roster.length)[0]; o = { tid: t.id, amt: MINSAL, yrs: 1, role: 'bench' }; }
  C.hold = null; if (!L.fa.includes(p.id)) L.fa.push(p.id);
  signContract(L, p, o.tid, o.amt, o.yrs, 'signing', undefined, { rl: o.role });
  carLog(L, auto ? `No decision in five days, so your agent took the best offer: ${L.teams[o.tid].abbr}, ${money(o.amt)} a year for ${o.yrs}.` : `You chose ${L.teams[o.tid].abbr}: ${money(o.amt)} a year for ${o.yrs} year${o.yrs === 1 ? '' : 's'}.`);
  carTeamCheck(L); carNewsCheck(L); return { ok: true, tid: o.tid };
}
// engine hook (faDay, start and end of the day)
function careerFaDay(L, end) {
  if (!carOn(L)) return; const C = carInit(L), p = carP(L);
  if (end) { if (C.hold && (L.phase !== 'off-fa' || end === 2)) carFaPick(L, 0, true); return; }
  if (C.hold) { if (C.hold.days >= 5) carFaPick(L, 0, true); else C.hold.days++; }
  if (p.team != null && p.tradeReq === L.season && R() < 0.5) carTradeTry(L, 30);
}
// ---------- daily upkeep (after careerDay0's games) ----------
function carDayLife(L, p) {
  const C = carInit(L), nf = C.nf;
  if (p.injury > 0) { if (!nf.inj) { nf.inj = 1; const last = C.pro[C.pro.length - 1]; carNews(L, 'injury', { cat: 'inj', opp: last ? last.opp : null }); } } else nf.inj = 0;
  if (L.phase === 'regular' && p.team != null) {
    const wk = L.season * 1000 + Math.floor(L.day / 7); if (C.wk !== wk) { C.wk = wk; carWeek(L, p); }
    if (p.tradeReq === L.season && inTradeWindow(L) && R() < 0.35) carTradeTry(L, 24);
    if (p.team != null) { if (carExtOK(L, p)) { if (!(C.ext && C.ext.s === L.season)) carExtMake(L); } else if (C.ext && C.ext.s === L.season && C.ext.st === 'open' && !p.ext) { C.ext.st = 'expired'; carLog(L, 'The extension window closed.'); } }
  }
  carTeamCheck(L);
}
function carLifeCheck(L) { const p = carP(L); if (!p || p.prospect) return; carInit(L); carTeamCheck(L); carNewsCheck(L); }

// ===================== UI =====================
if (typeof window !== 'undefined') window.CAR = (function () {
  if (!window.PBL) return null;
  with (window.PBL) {   // eslint-disable-line no-with
    const S = () => (ui.car = ui.car || { face: null, first: '', last: '', pos: 2, hgt: 79, style: '', story: 'grinder', path: 'NCHF', team: -1, num: 23 });
    // ----- face builder (setup form + "Edit look" on the hub) -----
    const CF_SKIN = ['#f2d3b8', '#e0b48c', '#c68e63', '#aa816f', '#8d5a3c', '#74453d', '#5a3226', '#3e2219'];
    const CF_HAIRC = ['#272421', '#3b2a1d', '#6b4423', '#a9753a', '#d9b46a', '#8c8c8c', '#b5412b', '#2e5d9f'];
    const CF = { head: ['head1', 'head2', 'head3', 'head4', 'head5', 'head6', 'head7', 'head8', 'head9', 'head10', 'head11', 'head12', 'head13', 'head14', 'head15', 'head16', 'head17', 'head18'],
      hair: ['bald', 'short-bald', 'crop', 'crop-fade', 'crop-fade2', 'short', 'short2', 'short3', 'short-fade', 'short-fade-2', 'blowoutFade', 'tall-fade', 'fauxhawk-fade', 'faux-hawk', 'parted', 'middle-part', 'curly', 'curlyFade1', 'curlyFade2', 'afro', 'afro2', 'cornrows', 'dreads', 'messy', 'messy-short', 'shaggy1', 'spike', 'juice', 'longHair', 'emo'],
      eye: ['eye1', 'eye2', 'eye3', 'eye4', 'eye5', 'eye6', 'eye7', 'eye8', 'eye9', 'eye10', 'eye11', 'eye12', 'eye13', 'eye14', 'eye15', 'eye16', 'eye17', 'eye18', 'eye19'],
      eyebrow: ['eyebrow1', 'eyebrow2', 'eyebrow3', 'eyebrow4', 'eyebrow5', 'eyebrow6', 'eyebrow7', 'eyebrow8', 'eyebrow9', 'eyebrow10', 'eyebrow11', 'eyebrow12', 'eyebrow13', 'eyebrow14', 'eyebrow15', 'eyebrow16', 'eyebrow17', 'eyebrow18', 'eyebrow19', 'eyebrow20'],
      nose: ['nose1', 'nose2', 'nose3', 'nose4', 'nose5', 'nose6', 'nose7', 'nose8', 'nose9', 'nose10', 'nose11', 'nose12', 'nose13', 'nose14', 'small'],
      mouth: ['mouth', 'mouth2', 'mouth3', 'mouth4', 'mouth5', 'mouth6', 'mouth7', 'mouth8', 'smile', 'smile2', 'smile3', 'smile4', 'smile-closed', 'straight', 'closed', 'side'],
      facialHair: ['none', 'mustache-thin', 'mustache1', 'sideburns1', 'sideburns2', 'goatee-thin', 'goatee1', 'goatee1-stache', 'fullgoatee', 'chin-strap', 'soul', 'soul-stache', 'beard1', 'beard2', 'beard3', 'beard4', 'beard5', 'beard6', 'neckbeard', 'muttonStache', 'wilt'],
      glasses: ['none', 'glasses1-primary', 'glasses1-secondary', 'glasses2-black', 'glasses2-primary', 'glasses2-secondary'] };
    const CF_ROWS = [['head', 'Head shape', i => 'Shape ' + (i + 1)], ['hair', 'Hair'], ['eye', 'Eyes', i => 'Eyes ' + (i + 1)], ['eyebrow', 'Eyebrows', i => 'Brows ' + (i + 1)], ['nose', 'Nose', i => 'Nose ' + (i + 1)], ['mouth', 'Mouth'], ['facialHair', 'Facial hair'], ['glasses', 'Glasses']];
    const cfName = id => id === 'none' ? 'None' : id.replace(/([A-Z])/g, ' $1').replace(/[-_]/g, ' ').replace(/\bglasses(\d)/, 'Glasses $1').replace(/^./, m => m.toUpperCase());
    function faceRand() { const f = { skin: pick(CF_SKIN), hairColor: pick(CF_HAIRC) }; for (const k in CF) f[k] = pick(CF[k]); if (Math.random() < 0.7) f.facialHair = 'none'; if (Math.random() < 0.85) f.glasses = 'none'; return f; }
    function faceBuilder(f) {
      const rows = CF_ROWS.map(([k, lab, nm]) => { const i = Math.max(0, CF[k].indexOf(f[k])); return `<div class="cf-row"><span>${lab}</span><div class="cf-pick"><button type="button" class="sm" data-cf="${k}|-1" aria-label="Previous ${lab}">‹</button><b>${esc(nm ? nm(i) : cfName(CF[k][i]))}</b><button type="button" class="sm" data-cf="${k}|1" aria-label="Next ${lab}">›</button></div></div>`; });
      const sw = (k, lab, arr) => `<div class="cf-row"><span>${lab}</span><div class="cf-sw">${arr.map(c => `<button type="button" data-cfs="${k}|${c}" class="${f[k] === c ? 'on' : ''}" style="background:${c}" aria-label="${lab} ${c}"></button>`).join('')}</div></div>`;
      return `<div class="cf"><div class="cf-prev">${faceCustom(f, '', null)}<button type="button" class="sm" id="cf-rand" style="margin-top:8px;width:100%">🎲 Random</button></div><div class="cf-rows">${sw('skin', 'Skin tone', CF_SKIN)}${sw('hairColor', 'Hair color', CF_HAIRC)}${rows.join('')}</div></div>`;
    }
    function cfTarget() { return ui.setupOpen ? S().face : ui.carFace; }
    function cfRedraw() { if (ui.setupOpen) render(); else editLook(); }
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-cf],[data-cfs],#cf-rand'); if (!a) return;
      const f = cfTarget(); if (!f) return;
      if (a.id === 'cf-rand') Object.assign(f, faceRand());
      else if (a.dataset.cfs) { const [k, v] = a.dataset.cfs.split('|'); f[k] = v; }
      else { const [k, d] = a.dataset.cf.split('|'), arr = CF[k], i = Math.max(0, arr.indexOf(f[k])); f[k] = arr[(i + +d + arr.length) % arr.length]; }
      cfRedraw();
    });
    function editLook() {
      const C = L.career, p = carP(L); if (!p) return;
      if (!ui.carFace) ui.carFace = Object.assign(faceRand(), C.face || {});
      dialog(`<h2 style="margin-top:0">Edit your look</h2>${faceBuilder(ui.carFace)}<div class="row" style="gap:8px;justify-content:flex-end"><button id="cf-cancel" type="button">Cancel</button><button id="cf-save" type="button" class="primary">Save look</button></div>`, 'wide');
      $('#cf-cancel').onclick = () => { ui.carFace = null; closeDialog(); };
      $('#cf-save').onclick = () => { C.face = Object.assign({}, ui.carFace); ui.carFace = null; closeDialog(); save(); render(); };
    }
    document.addEventListener('click', e => { if (e.target.closest('#car-look') && L && !ui.setupOpen) { ui.carFace = null; editLook(); } });
    const styles = pos => Object.keys(ARCH[POS[pos]] || {});
    // ----- setup form (shown on New league when My Career is picked) -----
    function setupForm() {
      const s = S(), st = CAR_STORIES[s.story], pk = POS[s.pos], m = HGT_MEAN[pk], sty = styles(s.pos);
      if (!sty.includes(s.style)) s.style = sty[0];
      const hs = []; for (let h = Math.round(m - 4); h <= Math.round(m + 4); h++) hs.push(h);
      if (!hs.includes(s.hgt)) s.hgt = Math.round(m);
      const ft = h => Math.floor(h / 12) + "'" + (h % 12) + '"';
      const path = st.path || s.path, teams = PIPE_TEAMS[path] || [];
      if (!s.face) s.face = faceRand();
      return `<h3>Create your player</h3>
      <p class="k" style="margin:0 0 4px">Your look</p>${faceBuilder(s.face)}
      <div class="car-form">
        <label class="xp-f">First name <input id="car-first" maxlength="20" value="${esc(s.first)}" placeholder="First"></label>
        <label class="xp-f">Last name <input id="car-last" maxlength="24" value="${esc(s.last)}" placeholder="Last"></label>
        <label class="xp-f">Jersey number <input id="car-num" type="number" min="0" max="99" value="${s.num}" style="width:80px"></label>
      </div>
      <p class="k" style="margin:12px 0 6px">Position</p><div class="choice car-pos">${POS.map((n, i) => `<button data-carpos="${i}" class="${s.pos === i ? 'on' : ''}"><strong>${n}</strong></button>`).join('')}</div>
      <div class="car-form"><label class="xp-f">Height <select id="car-hgt">${hs.map(h => `<option value="${h}" ${h === s.hgt ? 'selected' : ''}>${ft(h)}</option>`).join('')}</select></label>
      <label class="xp-f">Style <select id="car-style">${sty.map(n => `<option ${n === s.style ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div>
      <p class="k" style="margin:12px 0 6px">Your story <button class="sm" id="car-roll" type="button">🎲 Random</button></p>
      <div class="choice car-story">${Object.entries(CAR_STORIES).map(([k, v]) => `<button data-carstory="${k}" class="${s.story === k ? 'on' : ''}"><strong>${esc(v.n)}</strong><br><span class="muted">${esc(v.t)}</span></button>`).join('')}</div>
      <p class="k" style="margin:12px 0 6px">Where you play before the draft</p>
      ${st.path ? `<p class="muted">Your story starts you in ${esc(CAR_PATHS[st.path])}.</p>` : `<div class="choice">${Object.entries(CAR_PATHS).map(([k, v]) => `<button data-carpath="${k}" class="${s.path === k ? 'on' : ''}"><strong>${esc(v)}</strong><br><span class="muted">${PIPE_LG[k].G} games, ${k === 'NCHF' ? 'one-and-done freshman' : 'a pro club as a teenager'}</span></button>`).join('')}</div>`}
      <label class="xp-f">Team <select id="car-team"><option value="-1">Random</option>${teams.map((t, i) => `<option value="${i}" ${s.team === i ? 'selected' : ''}>${esc(t[0] + ' ' + t[1])}</option>`).join('')}</select></label>
      <p class="muted" style="margin-top:10px">You play ${CAR_FX.played} big games and the rest are simmed. Every game earns XP to spend on your ratings. Then it is draft night.</p>`;
    }
    document.addEventListener('click', e => {
      if (!ui.setupOpen && L) return;
      const a = e.target.closest('[data-carpos],[data-carstory],[data-carpath],#car-roll'); if (!a) return;
      const s = S();
      if (a.dataset.carpos != null) { s.pos = +a.dataset.carpos; s.hgt = Math.round(HGT_MEAN[POS[s.pos]]); s.style = ''; }
      else if (a.dataset.carstory) s.story = a.dataset.carstory;
      else if (a.dataset.carpath) { s.path = a.dataset.carpath; s.team = -1; }
      else if (a.id === 'car-roll') { s.story = pick(Object.keys(CAR_STORIES)); }
      render();
    });
    document.addEventListener('input', e => { const id = e.target && e.target.id; if (!id || !id.startsWith('car-')) return; const s = S();
      if (id === 'car-first') s.first = e.target.value; else if (id === 'car-last') s.last = e.target.value; else if (id === 'car-num') s.num = +e.target.value; });
    document.addEventListener('change', e => { const id = e.target && e.target.id; if (!id || !id.startsWith('car-')) return; const s = S();
      if (id === 'car-hgt') s.hgt = +e.target.value; else if (id === 'car-style') s.style = e.target.value; else if (id === 'car-team') s.team = +e.target.value; });
    function createFrom(Lnew) { const s = S(); if (!s.first.trim()) s.first = 'Rookie'; if (!s.last.trim()) s.last = 'Player'; carCreate(Lnew, { first: s.first, last: s.last, pos: s.pos, hgt: s.hgt, style: s.style, story: s.story, path: s.path, team: s.team >= 0 ? s.team : null, num: s.num, face: s.face }); }

    // ----- hub page -----
    const pct = x => Math.round(x * 100) + '%';
    const gline = l => `${l.pts} pts · ${l.reb} reb · ${l.ast} ast${l.stl ? ' · ' + l.stl + ' stl' : ''}${l.blk ? ' · ' + l.blk + ' blk' : ''}`;
    function hub() {
      const C = L.career, p = carP(L); if (!p) return '<section class="panel"><p>No career player.</p></section>';
      const st = CAR_STORIES[C.story] || {}, pre = p.prospect && p.pl, sl = pre ? carSeasonLine(L) : null, nxt = pre ? C.games.find(g => !g.done) : null;
      const club = pre ? pipeTeamName(C.lg, C.team) : p.team != null ? tname(p.team) : 'Free agent';
      const head = `<section class="panel car-head"><div class="car-id">${portrait('p', p.id, p.nat, p.team)}<div><div class="k">${esc(st.n || '')} · ${posLabel(p)} · ${Math.floor(p.hgt / 12)}'${p.hgt % 12}" · Age ${p.age}</div><div class="big">${esc(p.name)} <span class="muted">#${p.num}</span></div><div>${esc(club)}${pre ? ` <span class="muted">(${C.lg})</span>` : ''} · ${esc(archLabel(p))}</div></div></div>
        <div class="car-stats"><div><div class="k">Overall</div><div class="v">${p.ovr}</div></div><div><div class="k">XP to spend</div><div class="v">${C.xp}</div></div>${window.CARBIZ ? CARBIZ.headStats() : ''}${pre ? `<div><div class="k">Record</div><div class="v">${sl ? sl.w + '-' + (sl.gp - sl.w) : '0-0'}</div></div><div><div class="k">Draft</div><div class="v" style="font-size:16px">${esc(draftLabel(p.draftYear))}</div></div>` : p.draft ? `<div><div class="k">Drafted</div><div class="v" style="font-size:16px">${p.draft.rd === 1 ? '1st' : '2nd'} round, #${p.draft.no}</div></div>` : ''}</div>
        <div class="row" style="gap:8px;margin-top:8px"><button class="sm" data-player="${p.id}">Full player page</button><button class="sm" id="car-look" type="button">🎨 Edit look</button></div>${legendBar()}</section>`;
      const next = nxt ? `<section class="panel"><h3>Next game</h3><p>${nxt.home ? 'vs' : 'at'} <strong>${esc(pipeTeamName(C.lg, nxt.opp))}</strong> · ${esc(dayLbl(nxt.day))}${nxt.play ? ' · <span class="pill">Big game: you make the calls</span>' : ' · simmed'}</p>${careerPending(L) ? '<button class="primary" id="car-playnow">Play it now</button>' : `<p class="muted">Use the sim buttons at the top. The sim stops on your big games.</p>`}</section>`
        : pre ? `<section class="panel"><h3>Season over</h3><p>Your ${C.lg} season is done. Sim to the end of the league season, then the playoffs, then the draft. Your name will be called… or not.</p></section>` : proNote(p);
      const ups = upPanel(p);
      const sched = pre ? `<section class="panel"><h3>${esc(pipeTeamName(C.lg, C.team))} schedule</h3><div class="tblwrap"><table class="car-sched"><thead><tr><th>#</th><th class="l">Date</th><th class="l">Opponent</th><th>Result</th><th class="l">Your line</th><th>Grade</th><th>XP</th></tr></thead><tbody>${C.games.map(g => `<tr class="${g.play ? 'car-big' : ''}"><td>${g.i + 1}</td><td class="l">${esc(dayLbl(g.day))}</td><td class="l">${g.home ? 'vs' : 'at'} ${esc(pipeTeam(C.lg, g.opp).abbr)}${g.play ? ' ★' : ''}</td><td>${g.done ? `<span class="${g.win ? 'w' : 'lo'}">${g.win ? 'W' : 'L'}</span> ${g.us}-${g.them}` : ''}</td><td class="l">${g.done ? gline(g.line) : ''}</td><td>${g.done ? CAR_GRADES[g.gr] : ''}</td><td>${g.done ? '+' + g.xp : ''}</td></tr>`).join('')}</tbody></table></div>${sl ? `<p class="muted">Averages: ${sl.pts} pts, ${sl.reb} reb, ${sl.ast} ast, ${sl.stl} stl, ${sl.blk} blk in ${sl.min} min over ${sl.gp} games. ★ = big game you play.</p>` : '<p class="muted">★ = big game you play.</p>'}</section>` : '';
      const log = `<section class="panel"><h3>Career story</h3>${C.log.slice().reverse().slice(0, 30).map(x => `<div class="leader" style="grid-template-columns:auto minmax(0,1fr)"><span class="muted">${esc(seasonName(x.s))}</span><span>${esc(x.t)}</span></div>`).join('')}</section>`;
      const B = C.biz || {}, pend = (C.ivQ && !C.ivQ.shown ? 1 : 0) + (carExtLive(L) ? 1 : 0) + (C.hold ? 1 : 0), nOff = (B.offers || []).length;
      const tabs = [['overview', 'Overview'], ['skills', 'Skills'], ...(!p.prospect ? [['life', 'Life', pend]] : []), ['brand', 'Brand', nOff], ...(!p.prospect ? [['rivals', 'Rivals']] : []), ['story', 'Career story']];
      let tab = ui.carTab; if (!tabs.some(t => t[0] === tab)) tab = 'overview';
      const lifeP = [contractPanel(p), relPanel(p), ivPanel(p), newsPanel(p)];
      const body = tab === 'overview' ? `<div class="stack">${next}${pre ? stockPanel(p) : ''}${sched}</div>`
        : tab === 'skills' ? `<div class="grid2"><div class="stack">${ups}</div><div class="stack">${badgePanel(p)}${achPanel()}</div></div>`
        : tab === 'life' ? `<div class="grid2"><div class="stack">${lifeP[0]}${lifeP[1]}</div><div class="stack">${lifeP[2]}${lifeP[3]}</div></div>`
        : tab === 'brand' ? (window.CARBIZ ? CARBIZ.brand() : '') : tab === 'rivals' ? (window.CARBIZ ? CARBIZ.rivals() : '')
        : `<div class="grid2"><div class="stack">${statsPanel(p)}</div><div class="stack">${log}</div></div>`;
      const bar = `<div class="row car-tabs" role="tablist" style="gap:6px;flex-wrap:nowrap;overflow-x:auto;margin:0 0 12px;padding-bottom:2px">${tabs.map(([k, n, c]) => `<button class="sm chipbtn ${tab === k ? 'primary' : ''}" role="tab" aria-selected="${tab === k}" data-cartab="${k}">${n}${c ? ` <span class="pill">${c}</span>` : ''}</button>`).join('')}</div>`;
      return `<div class="car">${head}${bar}${body}</div>`;
    }

    // ----- Legend meter, badges, achievements, awards + stats -----
    function legendBar() {
      const g = carLegend(L), nx = g.next;
      return `<div class="car-legend" id="car-legend"><div class="car-lg-top"><span><span class="k">Legend meter</span> <strong class="car-lg-tier">${esc(g.tier)}</strong></span><span class="v car-lg-v">${g.v}<span class="muted" style="font-size:13px">/100</span></span></div>
        <span class="car-bar car-lgbar"><i style="width:${g.v}%"></i>${CAR_LEGEND.slice(1).map(([m]) => `<b style="left:${m}%"></b>`).join('')}</span>
        <div class="muted car-lg-sub">${nx ? `${nx[0] - g.v > 0 ? (Math.round((nx[0] - g.v) * 10) / 10) : 0} to ${esc(nx[1])}` : 'Top of the meter'} · Hall of Fame tracker: ${g.hof ? '<span class="pill w">Hall of Famer</span>' : g.on ? `<span class="pill w">On pace</span> projected ${g.proj} of ${g.need} legacy points` : `<span class="pill">Not yet</span> projected ${g.proj} of ${g.need} legacy points`}</div></div>`;
    }
    function badgePanel(p) {
      const C = L.career, B = C.badges || {}, tot = C.tot || {};
      const row = b => {
        const have = B[b.k], nt = carBadgeTier(b, tot), nxt = have == null ? 0 : have + 1, buy = carBadgeBuy(L, b), v = tot[b.st] || 0;
        const earnT = nxt <= 3 ? b.need[nxt] : null, pg = earnT ? Math.min(100, Math.round(100 * v / earnT)) : 100;
        return `<div class="car-badge ${have != null ? 'own' : ''}"><div class="car-bh"><strong>${esc(b.n)}</strong><span class="car-pips" title="${have != null ? esc(CAR_TIERS[have]) : 'Not owned'}">${[0, 1, 2, 3].map(i => `<i class="t${i} ${have != null && i <= have ? 'on' : ''}"></i>`).join('')}</span></div>
          <div class="muted car-bs">${esc(b.t)}${have != null ? ' · ' + esc(CAR_TIERS[have]) : ''}</div>
          ${earnT ? `<span class="car-bar"><i style="width:${pg}%"></i></span><div class="muted car-bs">${v}/${earnT} ${esc(b.u)} earns ${esc(CAR_TIERS[nxt])}</div>` : '<div class="muted car-bs">Maxed out</div>'}
          ${buy ? `<button class="sm ${buy.ok ? 'primary' : ''}" data-carbuy="${b.k}" ${buy.ok ? '' : 'disabled'} title="${esc(buy.ok ? 'Buy now' : buy.why)}">Buy ${esc(CAR_TIERS[buy.tier])} · ${buy.cost} XP</button>${buy.ok ? '' : `<div class="muted car-bs">${esc(buy.why)}</div>`}` : ''}</div>`;
      };
      const n = Object.keys(B).length;
      return `<section class="panel" id="car-badges"><h3>Badges <span class="muted" style="font-weight:normal">· ${n} of ${CAR_BADGES.length} · ${C.xp} XP</span></h3><p class="muted" style="margin-top:-4px">Earn tiers from your stats, or buy the next tier with XP once your ratings are high enough. Badges add +3 to +9% to calls that use their skills and a little form in every game.</p><div class="car-badges">${CAR_BADGES.map(row).join('')}</div><div id="car-badgemsg" class="muted"></div></section>`;
    }
    function achPanel() {
      const A = L.career.ach || {}, n = CAR_ACH.filter(a => A[a.k] != null).length;
      return `<section class="panel" id="car-ach"><h3>Achievements <span class="muted" style="font-weight:normal">· ${n} of ${CAR_ACH.length}</span></h3><div class="car-achgrid">${CAR_ACH.map(a => { const on = A[a.k] != null; return `<div class="car-achc ${on ? 'on' : ''}" title="${esc(a.t)}"><strong>${on ? '✓ ' : ''}${esc(a.n)}</strong><span class="muted">${esc(a.t)}</span><span class="car-achx">${on ? esc(seasonName(A[a.k])) + ' · ' : ''}+${a.xp} XP</span></div>`; }).join('')}</div></section>`;
    }
    function statsPanel(p) {
      const aw = {}; for (const a of p.awards || []) { (aw[a.a] = aw[a.a] || []).push(a.s); }
      const keys = Object.keys(aw).sort((a, b) => (AWARD_PTS[b] || 0) - (AWARD_PTS[a] || 0));
      const chips = keys.length ? keys.map(k => `<span class="pill" title="${esc(aw[k].map(seasonName).join(', '))}">${esc(k)}${aw[k].length > 1 ? ' ×' + aw[k].length : ''}</span>`).join(' ') : '<span class="muted">No awards yet. They show up here as you win them.</span>';
      const rows = [], tm = t => t != null && L.teams[t] ? L.teams[t].abbr : '—', f = (v, g) => g ? (Math.round(v / g * 10) / 10).toFixed(1) : '0.0';
      for (const h of (p.pre || [])) if (h.gp) rows.push({ s: h.s, tm: h.lg || (L.career.lg), age: '', gp: h.gp, min: h.min, pts: h.pts, reb: h.reb, ast: h.ast, stl: h.stl, blk: h.blk, pre: 1 });
      for (const x of carSeasons(L, p)) rows.push({ s: x.s, tm: tm(x.tid), age: x.age, gp: x.gp, min: x.min / 60 / x.gp, pts: x.pts / x.gp, reb: (x.orb + x.drb) / x.gp, ast: x.ast / x.gp, stl: x.stl / x.gp, blk: x.blk / x.gp });
      const T = carSeasons(L, p).reduce((a, x) => { a.gp += x.gp; for (const k of ['min', 'pts', 'orb', 'drb', 'ast', 'stl', 'blk']) a[k] += x[k] || 0; return a; }, { gp: 0, min: 0, pts: 0, orb: 0, drb: 0, ast: 0, stl: 0, blk: 0 });
      const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
      return `<section class="panel" id="car-stats"><h3>Awards &amp; career stats</h3><div class="car-awards">${chips}</div>
        <div class="tblwrap" style="margin-top:10px"><table class="sortable" data-sid="car-stats"><thead><tr><th class="l">Season</th><th class="l">Team</th><th>GP</th><th>Min</th><th>Pts</th><th>Reb</th><th>Ast</th><th>Stl</th><th>Blk</th></tr></thead><tbody>${rows.map(r => `<tr><td class="l" data-v="${r.s}">${esc(seasonName(r.s))}${r.pre ? ' <span class="muted">(pre-draft)</span>' : ''}</td><td class="l">${esc(r.tm)}</td><td>${r.gp}</td><td>${n1(r.min)}</td><td>${n1(r.pts)}</td><td>${n1(r.reb)}</td><td>${n1(r.ast)}</td><td>${n1(r.stl)}</td><td>${n1(r.blk)}</td></tr>`).join('') || '<tr><td class="l muted" colspan="9">No games yet.</td></tr>'}</tbody>${T.gp ? `<tfoot><tr><td class="l" colspan="2"><strong>Pro career</strong></td><td>${T.gp}</td><td>${f(T.min / 60, T.gp)}</td><td>${f(T.pts, T.gp)}</td><td>${f(T.orb + T.drb, T.gp)}</td><td>${f(T.ast, T.gp)}</td><td>${f(T.stl, T.gp)}</td><td>${f(T.blk, T.gp)}</td></tr></tfoot>` : ''}</table></div><p class="muted" style="font-size:12px;margin:6px 0 0">Per game, regular season. ${T.pts ? T.pts.toLocaleString() + ' career pro points. ' : ''}Click a column to sort.</p></section>`;
    }
    function achDialog(list) {
      const aw = list.filter(x => x.t === 'award').length, ttl = aw === list.length ? (aw > 1 ? 'Awards won' : 'Award won') : aw ? 'Awards and achievements' : 'Achievement unlocked' + (list.length > 1 ? 's' : '');
      dialog(`<h2>${ttl}</h2><div class="car-pop">${list.map(x => `<div class="car-popi"><strong>${x.t === 'badge' ? '🏅 ' : x.t === 'award' ? '⭐ ' : '🏆 '}${esc(x.n)}</strong><div class="muted">${esc(x.d || '')}${x.xp ? ' · +' + x.xp + ' XP' : ''}</div></div>`).join('')}</div><div class="row" style="margin-top:12px"><button class="primary" id="car-ok">Nice</button></div>`);
      try { if (aw && window.FX && FX.gameResult) FX.gameResult({ title: true }); } catch (e) { }
      $('#car-ok').onclick = closeDialog;
    }

    // ----- Phase 4 panels: contract & agent, locker room, interviews, your news -----
    const NCAT = { tx: 'Contracts & moves', trade: 'Trades', award: 'Awards', inj: 'Injuries', feat: 'Milestones', draft: 'Draft', league: 'League', coach: 'Coaches' };
    const sgn = n => (n > 0 ? '+' : '') + n;
    const fxTxt = f => [f.fame ? `Fame ${sgn(f.fame)}` : '', f.trust ? `Trust ${sgn(f.trust)}` : '', f.chem ? `Chemistry ${sgn(f.chem)}` : ''].filter(Boolean).join(' · ') || 'No change';
    const relBar = v => `<span class="car-rel" title="${v}"><i class="${v < 0 ? 'neg' : 'pos'}" style="width:${Math.abs(v) / 2}%;${v < 0 ? 'right' : 'left'}:50%"></i></span>`;
    function offerCards(h) {
      return `<div class="car-offers">${h.offers.map((o, i) => { const t = L.teams[o.tid]; return `<div class="car-offer"><div class="car-oh"><strong>${esc(t.city + ' ' + t.name)}</strong><span class="pill">${esc(CAR_MODE[t.mode] || 'Team')}</span></div>
        <div class="car-os"><span><span class="k">Per year</span><b>${money(o.amt)}</b></span><span><span class="k">Years</span><b>${o.yrs}</b></span><span><span class="k">Role</span><b>${esc(roleName(o.role))}</b></span></div>
        <button class="primary sm" data-carfa="${i}">Sign with ${esc(t.abbr)}</button></div>`; }).join('')}</div>`;
    }
    function extBlock() {
      const C = L.career, p = carP(L), x = C.ext, ag = carAgent(L, p);
      const agt = ag ? `<p class="muted car-bs">Your agent: ${esc(ag.name)} (${esc(ag.txt)})</p>` : '';
      if (carExtLive(L)) return `<div class="car-ext"><strong>${esc(L.teams[x.tid].abbr)} offer an extension</strong><div class="car-os"><span><span class="k">Per year</span><b>${money(x.amt)}</b></span><span><span class="k">Years</span><b>${x.yrs}</b></span><span><span class="k">Starts</span><b>${esc(seasonName(L.season + 1))}</b></span></div>${agt}
        ${x.msg ? `<div class="msg ${/pulled|not budge/.test(x.msg) ? 'no' : 'ok'}">${esc(x.msg)}</div>` : ''}
        <div class="row" style="gap:8px;flex-wrap:wrap"><button class="primary sm" data-carext="ok">Accept</button>${x.ask ? '' : `<button class="sm" data-carext="ask" title="Agent counter">Ask for more (~${Math.round(carExtChance(L) * 100)}%)</button>`}<button class="sm" data-carext="fa">Test free agency</button></div>${x.ask ? '' : '<p class="muted car-bs">Asking can win a better deal, but the team may walk away.</p>'}</div>`;
      if (p.ext) return `<div class="msg ok">Extension agreed: ${money(p.ext.amt)} a year for ${p.ext.yrs} years from next season.</div>`;
      if (x && x.s === L.season && x.st === 'walked') return `<div class="msg no">${esc(x.msg)} No more extension talks this season.</div>`;
      if (x && x.s === L.season && x.st === 'test') return `<div class="msg ok">${esc(x.msg)}</div>`;
      if (x && x.s === L.season && x.st === 'none') return `<p class="muted">${esc(L.teams[x.tid].abbr)} are not ready to talk about an extension.</p>`;
      return '';
    }
    function contractPanel(p) {
      const C = L.career; if (p.prospect) return '';
      if (p.team == null) return `<section class="panel" id="car-contract"><h3>Free agency</h3>${C.hold ? `<p class="muted" style="margin-top:-4px">${C.hold.offers.length} offer${C.hold.offers.length === 1 ? '' : 's'}. Choose a team. If you wait ${Math.max(0, 5 - C.hold.days)} more day${5 - C.hold.days === 1 ? '' : 's'}, your agent takes the best one.</p>${offerCards(C.hold)}` : '<p class="muted">No offers yet. Teams call when free agency opens.</p>'}</section>`;
      const c = p.contract, ag = carAgent(L, p), err = carTradeErr(L);
      return `<section class="panel" id="car-contract"><h3>Contract &amp; agent</h3>
        <div class="car-stats" style="margin-bottom:8px"><div><div class="k">Salary</div><div class="v">${c ? money(c.amt) : '—'}</div></div><div><div class="k">Through</div><div class="v" style="font-size:16px">${c ? esc(seasonName(contractEnd(p))) : '—'}</div></div><div><div class="k">Agent</div><div class="v" style="font-size:16px">${ag ? esc(ag.name) : '—'}</div></div></div>
        ${extBlock()}
        ${p.tradeReq === L.season ? '<div class="msg no">You asked for a trade. The front office is listening, and your coach and teammates noticed.</div>' : err ? `<p class="muted car-bs">${esc(err)}</p>` : '<button class="sm" id="car-treq">Request a trade</button>'}
        <div id="car-conmsg" class="muted"></div></section>`;
    }
    function relPanel(p) {
      const C = L.career; if (p.prospect || p.team == null) return '';
      const mates = carMates(L), co = carCoach(L), ch = C.chem, err = carTalkOK(L), tr = C.talkRes;
      return `<section class="panel" id="car-rel"><h3>Locker room <span class="muted" style="font-weight:normal">· chemistry ${Math.round(ch)} (${carChemWord(ch)})</span></h3>
        <span class="car-bar"><i style="width:${ch}%"></i></span><p class="muted car-bs" style="margin:4px 0 8px">Good chemistry gives your teammates a little form and lifts your mood. Events happen about weekly.</p>
        ${co ? `<div class="car-relrow"><span class="nm">Coach ${esc(co.name)}</span><span class="muted">Trust ${C.trust}</span>${relBar(carRelOf(L, 'c'))}</div>` : ''}
        ${mates.map(q => `<div class="car-relrow" data-player="${q.id}"><span class="nm">${esc(q.name)}</span><span class="muted">${esc(posLabel(q))} · ${q.ovr}</span>${relBar(carRelOf(L, q.id))}</div>`).join('')}
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="sm primary" id="car-talk" ${err ? 'disabled' : ''}>Talk to coach</button><span class="muted car-bs">${err ? esc(err) : `Ask for more minutes or a bigger role (about ${Math.round(carTalkChance(L) * 100)}%)`}</span></div>
        ${tr && tr.s === L.season ? `<div class="msg ${tr.ok ? 'ok' : 'no'}" style="margin-top:8px">${esc(tr.msg)}</div>` : ''}</section>`;
    }
    function ivPanel(p) {
      const C = L.career; if (p.prospect) return '';
      const q = C.ivQ && carIvFind(C.ivQ.k), last = C.iv.slice(0, 5);
      return `<section class="panel" id="car-iv"><h3>Interviews</h3>
        ${q ? `<div class="msg" style="margin:0 0 8px">Reporters are waiting: “${esc(carIvFmt(L, q.q, C.ivQ.ctx))}” <button class="sm primary" id="car-ivopen">Answer</button></div>` : ''}
        ${last.length ? last.map(r => `<div class="car-ivrow"><div class="car-ivq muted">${esc(seasonName(r.s))} · ${esc(r.q)}</div><div>“${esc(r.t)}” <span class="pill">${esc(r.tone || '')}</span></div><div class="muted car-bs">${esc(fxTxt(r.fx))}</div></div>`).join('') : '<p class="muted">No interviews yet. Reporters ask after some games, big nights, losing streaks and playoff openers.</p>'}</section>`;
    }
    function newsPanel(p) {
      if (p.prospect) return '';
      const all = (L.log || []).filter(x => x.text && x.text.includes(p.name)), f = ui.carNews || '', cats = [...new Set(all.map(x => x.cat))];
      const list = all.filter(x => !f || x.cat === f).slice(0, 30), when = x => x.phase && (x.phase.startsWith('off') || x.phase === 'season-done') ? 'Offseason' : x.phase === 'playoffs' ? 'Playoffs' : 'Day ' + (x.day + 1);
      return `<section class="panel" id="car-news"><h3>Your news</h3>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:8px"><button class="sm chipbtn ${f ? '' : 'primary'}" data-carnews="">All</button>${cats.map(k => `<button class="sm chipbtn ${f === k ? 'primary' : ''}" data-carnews="${k}">${esc(NCAT[k] || k)}</button>`).join('')}</div>
        ${list.length ? list.map(x => `<div class="car-nrow"><span class="muted">${esc(seasonName(x.season))} · ${when(x)}</span><span>${esc(x.text)}</span></div>`).join('') : '<p class="muted">Nothing yet. Debuts, big games, awards, contracts and trades that name you show up here.</p>'}</section>`;
    }
    // ----- Phase 4 popups -----
    function ivDlg() {
      const C = L.career, Q = C.ivQ, q = Q && carIvFind(Q.k); if (!q) return; const x = Q.ctx || {};
      dialog(`<h2>Post-game interview</h2>${x.opp != null ? `<div class="k">${x.win ? 'After the win' : 'After the loss'} ${x.home ? 'vs' : 'at'} ${esc((L.teams[x.opp] || {}).abbr || '')} · ${x.pts} pts</div>` : ''}
        <div class="msg" style="margin:8px 0"><strong>“${esc(carIvFmt(L, q.q, x))}”</strong></div><div class="car-opts">${q.a.map((a, i) => `<button class="car-opt" data-civ="${i}"><strong>${esc(carIvFmt(L, a.t, x))}</strong><span class="pill">${esc(a.tone || '')}</span></button>`).join('')}</div>`);
    }
    function ivResult(r) {
      dialog(`<h2>On the record</h2><div class="car-quote">“${esc(r.t)}”<div class="muted">${esc(carP(L).name)} · ${esc(r.tone || '')}</div></div><div class="car-fxl ${r.fx.trust < 0 || r.fx.chem < 0 ? 'lo' : 'w'}">${esc(fxTxt(r.fx))}</div><div class="row" style="margin-top:12px"><button class="primary" id="car-ok">Continue</button></div>`);
      $('#car-ok').onclick = closeDialog;
    }
    function moveDlg(m) {
      const t = L.teams[m.to], f = L.teams[m.from], co = t.coach, rk = rotationOf(L, t), idx = rk.findIndex(x => x.id === carP(L).id);
      dialog(`<div style="text-align:center"><div class="k">${m.how === 'trade' ? 'Traded' : 'New team'}</div>${logo(t.id, 72)}<h2 style="margin-top:6px">${m.how === 'trade' ? `${esc(f.abbr)} trades you to the ${esc(tname(t.id))}` : `You signed with the ${esc(tname(t.id))}`}</h2></div>
        <p class="muted" style="text-align:center">${esc(CAR_MODE[t.mode] || '')} · Coach ${esc(co ? co.name : '—')}${idx >= 0 ? ` · you are #${idx + 1} in the rotation` : ''}</p><p>Chemistry and relationships start over with your new teammates, and your coach trust resets.</p><div class="row" style="justify-content:center;margin-top:12px"><button class="primary" id="car-ok">Let's go</button></div>`);
      $('#car-ok').onclick = closeDialog;
    }
    function extDlg() {
      if (!carExtLive(L)) return; const C = L.career;
      dialog(`<h2>Contract talks</h2>${extBlock()}<div class="row" style="margin-top:12px"><button id="car-ok">Later</button></div>`); $('#car-ok').onclick = closeDialog;
    }
    function faDlg() {
      const h = L.career.hold; if (!h) return;
      dialog(`<h2>Free agency offers</h2><p class="muted">Teams want to sign you. Pick one now, or your agent takes the best offer in ${Math.max(0, 5 - h.days)} day${5 - h.days === 1 ? '' : 's'}.</p>${offerCards(h)}<div class="row" style="margin-top:12px"><button id="car-ok">Decide later</button></div>`); $('#car-ok').onclick = closeDialog;
    }
    function treqDlg() {
      dialog(`<h2>Request a trade?</h2><p>Your team will know. Coach trust and chemistry drop, and the front office starts looking for a deal. You may not like where you land.</p><div class="row" style="gap:8px;margin-top:12px"><button class="primary" id="car-treq-go">Request trade</button><button id="car-ok">Cancel</button></div>`);
      $('#car-ok').onclick = closeDialog;
    }
    document.addEventListener('click', e => {
      if (!L || !L.career || !e.target.closest) return; const C = carInit(L), T = e.target.closest('[data-civ],[data-carfa],[data-carext],[data-carnews],#car-treq,#car-treq-go,#car-talk,#car-ivopen'); if (!T) return;
      const inDlg = !!T.closest('#modal');
      if (T.dataset.civ != null) { const r = carIvAnswer(L, +T.dataset.civ); save(); render(); if (r) ivResult(r); return; }
      if (T.dataset.carfa != null) { const r = carFaPick(L, +T.dataset.carfa); save(); closeDialog(); render(); if (r.ok) { const m = C.moveQ; if (m) { C.moveQ = null; queueDialog(() => moveDlg(m)); } } return; }
      if (T.dataset.carext) { const r = carExtAct(L, T.dataset.carext); save(); if (r.err) { const m = document.getElementById('car-conmsg'); if (m) m.textContent = r.err; return; } closeDialog(); render(); if (inDlg && carExtLive(L)) queueDialog(extDlg); return; }
      if (T.dataset.carnews != null) { ui.carNews = T.dataset.carnews; render(); return; }
      if (T.id === 'car-treq') { treqDlg(); return; }
      if (T.id === 'car-treq-go') { const r = carReqTrade(L); save(); closeDialog(); render(); if (r.err) { const m = document.getElementById('car-conmsg'); if (m) m.textContent = r.err; } return; }
      if (T.id === 'car-talk') { carTalk(L); save(); render(); return; }
      if (T.id === 'car-ivopen') { ivDlg(); return; }
    });
    const dayLbl = d => { try { const t = dayDate(L, d); if (t) return t.label.replace(/, \d{4}$/, ''); } catch (e) { } return 'Day ' + (d + 1); };
    function proNote(p) {
      if (p.team == null) return `<section class="panel"><h3>Free agent</h3><p>${L.career.hold ? 'Teams want you. Pick an offer below.' : 'No team has signed you yet. Keep improving and wait for a call.'}</p></section>`;
      const C = L.career, t = carProToday(L), rec = C.pro.slice().reverse().slice(0, 12);
      const tr = C.trust, trW = tr >= 75 ? 'Go-to guy' : tr >= 60 ? 'Trusted' : tr >= 40 ? 'Earning it' : 'On a short leash';
      return `<section class="panel"><h3>You're a pro: ${esc(tname(p.team))}</h3>
        <div class="car-stats" style="margin-bottom:8px"><div><div class="k">Coach trust</div><div class="v">${tr}</div><div class="muted" style="font-size:12px">${trW}</div></div><div><div class="k">Role</div><div class="v" style="font-size:16px">${esc(roleName(roleOf(L, p)) || '—')}</div></div></div>
        ${seasonAvgs(p)}<p class="muted" style="margin-top:0">Trust grows with good games you play. More trust = more touches and easier calls.</p>
        ${t && careerPending(L) ? `<button class="primary" id="car-playnow">Today: ${t.home === false ? 'at' : 'vs'} ${esc(L.teams[t.opp].abbr)}. Play it now</button>` : ''}
        <p style="margin:10px 0 4px">Stop the sim for: ${stopBtns()}</p></section>
        ${rec.length ? `<section class="panel"><h3>Recent games</h3><div class="tblwrap"><table><thead><tr><th class="l">Opp</th><th>Result</th><th class="l">Your line</th><th>Grade</th><th>XP</th></tr></thead><tbody>${rec.map(e => `<tr class="${e.played ? 'car-big' : ''}"><td class="l">${e.home ? 'vs' : 'at'} ${esc((L.teams[e.opp] || {}).abbr || '')}${e.po ? ' (PO)' : ''}</td><td><span class="${e.win ? 'w' : 'lo'}">${e.win ? 'W' : 'L'}</span> ${e.us}-${e.them}</td><td class="l">${gline(e.line)}</td><td>${CAR_GRADES[e.gr]}</td><td>+${e.xp}</td></tr>`).join('')}</tbody></table></div><p class="muted" style="font-size:12px">Shaded = you made the calls.</p></section>` : ''}`;
    }
    function stockPanel(p) {
      const st = carStock(L, p); if (!st) return '';
      const h = (L.career.stock || []).slice(), prev = h.length > 1 ? h[h.length - 2].c : null, mv = prev == null ? 0 : prev - st.c;
      const trend = !mv ? '<span class="muted">steady</span>' : mv > 0 ? `<span class="w">▲ up ${mv} spot${mv > 1 ? 's' : ''}</span>` : `<span class="lo">▼ down ${-mv} spot${mv < -1 ? 's' : ''}</span>`;
      const names = ['Hoops Insider', 'The Upside Report', 'Courtside Daily'], spark = h.length > 1 ? `<div class="muted" style="font-size:12px;margin-top:6px">Recent mock rank: ${h.map(x => '#' + x.c).join(' → ')}</div>` : '';
      return `<section class="panel" id="car-stock"><h3>Draft stock</h3><div class="car-stats"><div><div class="k">Mock draft</div><div class="v">#${st.c}</div><div class="muted" style="font-size:12px">${trend}</div></div><div><div class="k">Projection</div><div class="v" style="font-size:16px">${esc(st.tier)}</div></div><div><div class="k">Range</div><div class="v" style="font-size:16px">#${st.lo}${st.hi > st.lo ? ' to #' + st.hi : ''}</div></div></div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">${st.o.map((v, i) => esc(names[i] || '') + ' #' + v).join(' · ')}. Out of ${st.size} prospects in the ${esc(draftLabel(p.draftYear))} class. ${st.cap ? `Your stats (${(L.career.games.filter(g => g.done && g.line).length)} games) support a pick around #${st.cap}. ` : ''}Play well and upgrade your ratings to move up the boards.</p>${spark}</section>`;
    }
    function seasonAvgs(p) {
      const rs = p.stats && p.stats.rs, f = v => (Math.round(v * 10) / 10).toFixed(1);
      if (!rs || !rs.gp) return `<div class="muted" style="margin:0 0 8px">${esc(seasonName(L.season))} averages: no games played yet.</div>`;
      const g = rs.gp, tm = L.teams[p.team], pct = rs.fga ? Math.round(rs.fgm / rs.fga * 1000) / 10 : 0;
      return `<div class="k" style="margin-top:4px">${esc(seasonName(L.season))} averages · ${g} GP${tm ? ` · team ${tm.w}-${tm.l}` : ''}</div>
        <div class="car-stats" style="margin:4px 0 8px"><div><div class="k">PTS</div><div class="v">${f(rs.pts / g)}</div></div><div><div class="k">REB</div><div class="v">${f((rs.orb + rs.drb) / g)}</div></div><div><div class="k">AST</div><div class="v">${f(rs.ast / g)}</div></div><div><div class="k">STL</div><div class="v">${f(rs.stl / g)}</div></div><div><div class="k">BLK</div><div class="v">${f(rs.blk / g)}</div></div><div><div class="k">MIN</div><div class="v">${f(rs.min / 60 / g)}</div></div><div><div class="k">FG%</div><div class="v">${pct.toFixed(1)}</div></div></div>`;
    }
    function upPanel(p) {
      const C = L.career;
      return `<section class="panel"><h3>Upgrade ratings <span class="muted" style="font-weight:normal">· ${C.xp} XP</span></h3><p class="muted" style="margin-top:-4px">Costs rise as a rating climbs. Athletic ratings cost 50% more.</p>
        <div class="car-ups">${CAR_UP_KEYS.map(([g, ks]) => `<div><div class="k">${g}</div>${ks.map(k => { const c = carCost(p, k), can = C.xp >= c && p[k] < 99; return `<div class="car-up"><span>${esc(LABELS[k] || k)}</span><strong>${p[k]}</strong><button class="sm ${can ? 'primary' : ''}" data-carup="${k}" ${can ? '' : 'disabled'} title="Costs ${c} XP">+1 · ${c}</button></div>`; }).join('')}</div>`).join('')}</div><div id="car-upmsg" class="muted"></div></section>`;
    }

    // ----- game dialog -----
    function proDialog() {
      const C = L.career, p = carP(L), t = carProToday(L); if (!t) { closeDialog(); return; }
      const me = L.teams[p.team], ot = L.teams[t.opp], vs = t.home === false ? 'at' : 'vs';
      const title = `${esc(me.abbr)} ${vs} ${esc(ot.city + ' ' + ot.name)}${t.po ? ' · ' + esc(poStages(L)[L.po.stage]) + ' game ' + (t.sr.games.length + 1) : ''}`;
      if (!C.cur || C.cur.pro !== t.key) {
        dialog(`<h2>Game day: ${title}</h2><p>${t.po ? 'Playoff basketball. ' : carBigGame(L, t) ? 'A big one tonight. ' : ''}Coach trust ${C.trust}/100. Pick a game plan and make the calls at four key moments (they change how you play in the real game), or let it sim.</p>
          <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="primary" id="car-go">Play the game</button><button id="car-sim">Sim it</button></div>
          <p class="muted" style="font-size:12px;margin-top:10px">Stop the sim for: ${stopBtns()}</p>`);
        $('#car-go').onclick = () => { carProStart(L); save(); proDialog(); };
        $('#car-sim').onclick = () => { C.proKey = t.key; save(); closeDialog(); simToday(); };
        bindStop(); return;
      }
      const cur = C.cur;
      runMoments(cur, `${esc(me.abbr)} ${vs} ${esc(ot.abbr)}`, p, t.po ? 'Playoff basketball. How do you want to attack?' : 'Pick how you want to play tonight.', proDialog, () => { carProFx(L); save(); closeDialog(); simToday(); });
    }
    const STOPS = [['all', 'every game'], ['big', 'big games'], ['none', 'never']];
    const stopBtns = () => STOPS.map(([k, n]) => `<button class="sm ${L.career.stop === k ? 'on primary' : ''}" data-carstop="${k}">${n}</button>`).join(' ');
    function bindStop() { document.querySelectorAll('#modal [data-carstop]').forEach(b => b.onclick = () => { L.career.stop = b.dataset.carstop; save(); render(); proDialog(); }); }
    function simToday() { const b = document.querySelector(`#simctl [data-sim="${L.phase === 'playoffs' ? 'pday' : 'day'}"]`); if (b) { b.disabled = false; b.click(); } }
    const QLBL = ['1st quarter', '2nd quarter', '3rd quarter', 'Crunch time'];
    const meter = (k, v, cls) => `<div class="car-meter ${cls || ''}"><span class="k">${k}</span><span class="car-bar"><i style="width:${clamp(v, 0, 100)}%"></i></span></div>`;
    function planHtml(cur, lbl, intro, onTip) {
      const pl = cur.plan || 'bal';
      dialog(`<div class="car-game"><div class="k">${lbl}</div><h2 style="margin:4px 0 2px">Game plan</h2><p class="muted" style="margin:0 0 8px">${intro} It nudges your odds on matching plays and the kind of night you have.</p>
        <div class="car-plans">${Object.keys(CAR_PLANS).map(k => `<button class="car-plan ${k === pl ? 'on' : ''}" data-carplan="${k}"><strong>${esc(CAR_PLANS[k].n)}</strong><span class="muted">${esc(CAR_PLANS[k].t)}</span></button>`).join('')}</div>
        ${cur.rv ? `<div class="msg" style="margin:10px 0 0">Rivalry game: <strong>${esc(cur.rv)}</strong> is on the other side tonight.</div>` : ''}
        <div class="row" style="gap:8px;margin-top:12px"><button class="primary" id="car-tip">Tip off</button></div></div>`);
      document.querySelectorAll('[data-carplan]').forEach(b => b.onclick = () => { cur.plan = b.dataset.carplan; planHtml(cur, lbl, intro, onTip); });
      $('#car-tip').onclick = onTip;
    }
    function momentHtml(cur, lbl, p) {
      const sc = carScene(cur.sc[cur.step], cur), Q = QLBL[cur.step] || '', last = cur.res[cur.res.length - 1], pl = CAR_PLANS[cur.plan || 'bal'];
      const dots = cur.sc.map((_, i) => i < cur.res.length ? `<i class="${cur.res[i].ok ? 'ok' : 'no'}">${cur.res[i].ok ? '✓' : '✗'}</i>` : `<i class="${i === cur.step ? 'now' : ''}">${i + 1}</i>`).join('');
      const lead = cur.lead || 0, canRest = !cur.rest && cur.step >= 1 && cur.step < cur.sc.length - 1;
      dialog(`<div class="car-game"><div class="car-hud"><span class="k">${lbl} · ${Q}</span><span class="car-dots">${dots}</span></div>
        <div class="car-meters"><div class="car-lead ${lead > 0 ? 'up' : lead < 0 ? 'down' : ''}"><span class="k">Margin</span><strong>${carLeadTxt(lead)}</strong></div>${meter('Momentum', 50 + cur.mom * 7, cur.mom >= 0 ? 'good' : 'bad')}${meter('Energy', cur.en != null ? cur.en : 100, (cur.en != null ? cur.en : 100) < 40 ? 'bad' : '')}<span class="pill" title="${esc(pl.t)}">${esc(pl.n)}</span></div>
        ${cur.note ? `<div class="msg" style="margin:8px 0">${esc(cur.note)}</div>` : last ? `<div class="msg ${last.ok ? 'ok' : 'no'}" style="margin:8px 0">${esc(last.t)}</div>` : ''}
        <div class="panel" style="margin:8px 0"><strong>${esc(carSceneText(sc, cur))}</strong></div>
        <div class="car-opts">${sc.o.map((o, i) => { const ch = carChance(L, p, o, cur), tag = carRisk(ch), rw = carOptReward(o), pb = pl.cls[carOptCls(o)] || 0; return `<button class="car-opt" data-carop="${i}"><span class="car-oh"><strong>${esc(o.l)}</strong><span class="car-tag ${tag.toLowerCase()}">${tag}</span></span><span class="car-bar"><i style="width:${pct(ch)}"></i></span><span class="muted">${pct(ch)} chance · ${esc(o.k.map(k => k === 'best' ? 'best scoring skill' : (LABELS[k] || k)).join(' + '))} · −${carOptCost(o, cur)} energy${pb ? ` · plan +${Math.round(pb * 100)}%` : ''}</span>${rw.length ? `<span class="car-chips">${rw.map(x => `<span class="car-chip">${esc(x)}</span>`).join('')}</span>` : ''}</button>`; }).join('')}</div>
        ${canRest ? `<div class="row" style="margin-top:8px"><button class="sm" id="car-rest" title="Once a game. Energy +35, but they go on a small run.">Ask for a breather</button></div>` : ''}
        <p class="muted" style="font-size:12px;margin-bottom:0">Safe plays are likely but small. Bold plays swing the game and cost more energy. Tired legs hurt every call.</p></div>`);
    }
    // plan screen, then the moments; shared by college and pro games
    function runMoments(cur, lbl, p, intro, again, done) {
      if (cur.tip === 0 && !cur.step) { planHtml(cur, lbl, intro, () => { carPlan(L, cur.plan || 'bal'); save(); again(); }); return; }
      if (cur.step >= cur.sc.length) { done(); return; }
      momentHtml(cur, lbl, p);
      document.querySelectorAll('[data-carop]').forEach(b => b.onclick = () => { carChoose(L, +b.dataset.carop); save(); again(); });
      const r = $('#car-rest'); if (r) r.onclick = () => { carRest(L); save(); again(); };
    }
    function proResultDialog(e) {
      const ot = L.teams[e.opp] || {}, l = e.line;
      dialog(`<h2>${e.win ? 'Win' : 'Loss'} ${e.us}-${e.them} ${e.home ? 'vs' : 'at'} ${esc(ot.abbr || '')}</h2><div class="car-res"><div class="car-grade g${e.gr}">${CAR_GRADES[e.gr]}</div><div><div><strong>${gline(l)}</strong></div><div class="muted">${l.min} min · ${l.fgm}-${l.fga} FG · ${l.tpm} threes · ${l.tov} turnovers</div><div style="margin-top:6px">Your calls: ${(e.res || []).map(x => x ? '✓' : '✗').join(' ')} · +${e.xp} XP · coach trust ${L.career.trust}/100</div></div></div>${reviewHtml(e.plan, e.calls)}<div class="row" style="gap:8px;margin-top:12px"><button class="primary" id="car-ok">Continue</button><a class="btn" href="#career" id="car-up">Spend XP</a></div>`);
      $('#car-ok').onclick = closeDialog; $('#car-up').onclick = () => closeDialog();
    }
    function gameDialog() {
      const C = L.career; if (!C) return;
      if (!carP(L).prospect) { proDialog(); return; }
      const g = C.cur ? C.games[C.cur.gi] : careerPending(L); if (!g) { closeDialog(); return; }
      const opp = pipeTeam(C.lg, g.opp), me = pipeTeam(C.lg, C.team);
      if (!C.cur) {
        dialog(`<h2>Game day: ${esc(me.abbr)} ${g.home ? 'vs' : 'at'} ${esc(opp.full)}</h2><p>One of your big games this season. Pick a game plan, then make the calls at four key moments, or let it sim.</p><div class="row" style="gap:8px;margin-top:12px"><button class="primary" id="car-go">Play the game</button><button id="car-sim">Sim it</button></div>`);
        $('#car-go').onclick = () => { carStart(L, g); save(); gameDialog(); };
        $('#car-sim').onclick = () => { carSimOne(L, g); save(); closeDialog(); render(); resultDialog(g); };
        return;
      }
      const cur = C.cur, p = carP(L);
      runMoments(cur, `${esc(me.abbr)} ${g.home ? 'vs' : 'at'} ${esc(opp.abbr)}`, p, 'Pick how you want to play tonight.', gameDialog, () => { const done = carFinish(L); save(); closeDialog(); render(); resultDialog(done); });
    }
    // after a game you played: the plan and each call
    function reviewHtml(plan, calls) {
      if (!calls || !calls.length) return '';
      return `<div class="car-review"><div class="k">Plan: ${esc((CAR_PLANS[plan] || CAR_PLANS.bal).n)}</div>${calls.map(c => `<div class="car-rv ${c.ok ? 'ok' : 'no'}"><span>${c.ok ? '✓' : '✗'}</span><span><strong>${esc(c.l || '')}</strong> <span class="muted">${esc(c.t || '')}</span></span></div>`).join('')}</div>`;
    }
    function resultDialog(g) {
      const C = L.career, opp = pipeTeam(C.lg, g.opp);
      dialog(`<h2>${g.win ? 'Win' : 'Loss'} ${g.us}-${g.them} ${g.home ? 'vs' : 'at'} ${esc(opp.abbr)}</h2><div class="car-res"><div class="car-grade g${g.gr}">${CAR_GRADES[g.gr]}</div><div><div><strong>${gline(g.line)}</strong></div><div class="muted">${g.line.min} min · ${g.line.tpm} threes · ${g.line.tov || 0} turnovers</div><div style="margin-top:6px">+${g.xp} XP${g.played ? '' : ' (simmed games earn less)'} · ${C.xp} XP to spend</div></div></div>${reviewHtml(g.plan, g.calls)}<div class="row" style="gap:8px;margin-top:12px"><button class="primary" id="car-ok">Continue</button><a class="btn" href="#career" id="car-up">Spend XP</a></div>`);
      $('#car-ok').onclick = closeDialog; $('#car-up').onclick = () => closeDialog();
    }
    function draftDialog() {
      const C = L.career, p = carP(L); C.draftShown = L.season;
      if (p.draft && p.draft.s === L.season) { const t = L.teams[p.draft.tid], no = L.draftOrder ? L.draftOrder.findIndex(o => o.pid === p.id) + 1 : p.draft.no;
        carLog(L, `Drafted ${p.draft.rd === 1 ? '1st' : '2nd'} round, pick ${p.draft.no} (${no} overall) by the ${tname(t.id)}.`);
        dialog(`<div style="text-align:center"><div class="k">Draft night · ${esc(draftLabel(L.season))}</div>${logo(t.id, 84)}<h2 style="margin-top:8px">With pick #${no}, the ${esc(tname(t.id))} select…</h2><div class="big" style="font-size:30px">${esc(p.name)}</div><p class="muted">${posLabel(p)} · ${esc(pipeTeamName(C.lg, C.team))}</p></div><div class="row" style="justify-content:center;margin-top:12px"><button class="primary" id="car-ok">Let's go</button></div>`);
        try { if (window.FX && FX.gameResult) FX.gameResult({ title: true }); } catch (e) { }
      } else { carLog(L, 'Went undrafted. Time to prove everyone wrong.');
        dialog(`<h2>Undrafted</h2><p>Your name was not called. Plenty of legends started this way. Keep earning XP; teams sign free agents all summer.</p><div class="row"><button class="primary" id="car-ok">OK</button></div>`); }
      $('#car-ok').onclick = closeDialog; save();
    }
    function afterRender() {
      if (!carOn(L)) return;
      const p = carP(L);
      if (L.career.lastRes) { const e = L.career.lastRes; L.career.lastRes = null; queueDialog(() => proResultDialog(e)); }
      if (L.phase !== 'off-draft' && L.career.draftShown !== L.season && !p.prospect && ['off-resign', 'off-fa', 'off-ready', 'off-draft'].includes(L.phase) && (p.draft ? p.draft.s === L.season : p.draftYear === L.season)) queueDialog(draftDialog);
      else if (L.phase === 'off-draft' && L.career.draftShown !== L.season && !p.prospect && (p.draft ? p.draft.s === L.season : p.draftYear === L.season)) queueDialog(draftDialog);
      try { carLifeCheck(L); } catch (e) { console.error(e); }
      try { if (window.CARBIZ) CARBIZ.afterRender(); } catch (e) { console.error(e); }
      { const C = L.career, busy = !!C.cur;
        if (C.moveQ && !busy) { const m = C.moveQ; C.moveQ = null; queueDialog(() => moveDlg(m)); save(); }
        if (C.ivQ && !C.ivQ.shown && !busy) { C.ivQ.shown = true; queueDialog(ivDlg); save(); }
        if (!p.prospect && carExtLive(L) && C.ext && !C.ext.shown && !busy) { C.ext.shown = true; queueDialog(extDlg); save(); }
        if (C.hold && !C.hold.shown) { C.hold.shown = true; queueDialog(faDlg); save(); } }
      // achievements / badges earned since last time: one popup (waits while a game is waiting to be played)
      try { if (p.prospect && L.phase !== 'off-draft') carStockLog(L, p); } catch (e) { console.error(e); }
      try { carCheck(L); } catch (e) { console.error(e); }
      const C = L.career; if (C.pop && C.pop.length && !C.cur && !careerPending(L)) { const list = C.pop.splice(0, C.pop.length); queueDialog(() => achDialog(list)); save(); }
    }
    document.addEventListener('click', e => {
      if (!L || !L.career) return;
      const u = e.target.closest('[data-carup]');
      if (u) { const err = carUpgrade(L, u.dataset.carup); if (!err) { save(); render(); } else { const m = document.getElementById('car-upmsg'); if (m) m.textContent = err; } return; }
      const bb = e.target.closest('[data-carbuy]');
      if (bb) { const err = carBuyBadge(L, bb.dataset.carbuy); if (!err) { carCheck(L); save(); render(); } else { const m = document.getElementById('car-badgemsg'); if (m) m.textContent = err; } return; }
      const tb = e.target.closest('[data-cartab]'); if (tb) { ui.carTab = tb.dataset.cartab; render(); try { window.scrollTo(0, 0); } catch (er) { } return; }
      if (e.target.id === 'car-playnow') { gameDialog(); return; }
      const sb = e.target.closest('#main [data-carstop]'); if (sb) { L.career.stop = sb.dataset.carstop; save(); render(); }
    });
    window.P3V = window.P3V || {}; P3V.career = hub;
    return { setupForm, createFrom, afterRender, gameDialog, pending: () => !!careerPending(L) };
  }
})();
if (typeof module !== 'undefined') module.exports = { CAR_STORIES, CAR_FX, carCreate, careerDay, careerPending, careerPipeLine, careerPipeRec, carStart, carChoose, carFinish, carUpgrade, carCost, carSeasonLine, carSimOne, carCheck, carBuyBadge, carLegend, carTally, CAR_BADGES, CAR_ACH };
