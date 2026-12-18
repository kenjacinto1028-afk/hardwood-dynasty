// G10 quick check from a saved league: sim one season (+ summer) and report star requests, won't re-sign, timeline, star packages and 80+ trades.
// node tools/g10-check.js [snap] [seasons]
const snap = process.argv[2] || 'tools/snap/nba-commish-s10.json.gz', N = +process.argv[3] || 1;
const { run } = require('./snap.js')('src', +process.env.SEED || 21, snap);
for (let i = 0; i < N; i++) console.log(run(`(()=>{const L=SL;srCntReset();teCntReset();for(const k in TE_FC)delete TE_FC[k];const S=L.season;let g=0;
while(L.phase==='regular'&&g++<700)simDay(L);processPending(L);const mid=JSON.stringify(SR_CNT);
startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);startOffseason(L);runLottery(L);startDraft(L);g=0;while(L.phase==='off-draft'&&g++<200)aiDraftPick(L);if(L.phase==='off-resign')startFA(L);g=0;while(L.phase==='off-fa'&&g++<60)faDay(L);processPending(L);
const tr=L.trades.filter(r=>r.s===S),st=tr.filter(r=>Math.max(0,...Object.values(r.ov||{}))>=80),s78=tr.filter(r=>Math.max(0,...Object.values(r.ov||{}))>=78);
const k1=tr.reduce((a,r)=>a+[...(r.aIn?r.aIn.picks:[]),...(r.bIn?r.bIn.picks:[])].filter(x=>/ 1st/.test(x)||/1st/.test(x)).length,0),kp=tr.reduce((a,r)=>a+[...(r.aIn?r.aIn.picks:[]),...(r.bIn?r.bIn.picks:[])].filter(x=>/prot/.test(x)).length,0);
const out={S,trades:tr.length,stars80:st.length,stars78:s78.length,sr:SR_CNT,midSeason:mid,fail:TE_FC,prot1:kp+'/'+k1,swaps:tr.filter(r=>/swap/.test(r.aGets+r.bGets)).length,snt:tr.filter(r=>/sign-and-trade|Sign-and-trade/.test((r.kind||'')+r.why)).length,
 deals:st.concat(s78.filter(r=>!st.includes(r))).map(r=>L.teams[r.a].abbr+' get '+r.aGets+' | '+L.teams[r.b].abbr+' get '+r.bGets+' ['+(r.route||'')+']')};
startNewSeason(L);return JSON.stringify(out,null,1);})()`));
