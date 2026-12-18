// G4.5: effort check. Same matchup N games with the home coach's effort at -6, 0, +2 (same seed each). Prints home win% and point margin.
const N = +process.env.N || 400;
for (const e of [-6, 0, 2]) {
  const { run } = require('./snap.js')(process.env.SRC||'src', 21, 'tools/snap/pbl16-commish-s10.json.gz');
  const r = run(`(()=>{const L=SL,c=L.teams[0].coach;L.user=0;c.say={v:50,eff:${e},log:[]};let w=0,m=0;for(let i=0;i<${N};i++){for(const p of Object.values(L.players))if(p.injury)p.injury=0;const g=playGame(L,0,1+(i%15),false);w+=g.hs>g.as?1:0;m+=g.hs-g.as;}delete c.say;return {eff:${e},win:+(w/${N}).toFixed(3),margin:+(m/${N}).toFixed(2)};})()`);
  console.log(JSON.stringify(r));
}
