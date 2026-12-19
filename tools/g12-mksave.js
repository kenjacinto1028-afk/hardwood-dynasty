// G12: a 16-team franchise save at the season review with a front office report, for tools/browser-g12.js. node tools/g12-mksave.js > tools/_g12.json
const { run } = require('./snap.js')(process.env.SRC || 'src', +process.env.SEED || 21, 'tools/snap/pbl16-commish-s10.json.gz');
process.stdout.write(run(`(()=>{const L=SL;L.user=0;L.mode='team';processPending(L);let g=0;while(L.phase==='regular'&&g++<400)simDay(L);processPending(L);startPlayoffs(L);g=0;while(L.phase==='playoffs'&&g++<400)simPlayoffDay(L);startOffseason(L);return JSON.stringify(L);})()`));
