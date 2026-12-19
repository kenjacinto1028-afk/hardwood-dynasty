// G13: make a 16-team franchise save with a few eras and Hall of Famers (fast mode), for tools/browser-g13.js. node tools/g13-mksave.js [seasons] > tools/_g13.json
const N = +process.argv[2] || 16;
const { run } = require('./load.js')(process.env.SRC || 'src', +process.env.SEED || 21);
process.stdout.write(run(`(function(){const L=newLeague({mode:'team',size:16,userTeam:0,games:82});eraOf(L);L.era.end=L.season+3;
AUTO_FX.maxSeasons=60;autoBegin(L,${N},true);let g=0,seen=0;while(autoStep(L)&&g++<1e7){if(L.era&&L.era.log.length>seen){seen=L.era.log.length;if(seen===2)L.era.end=L.season+6;}}autoEnd(L);startNewSeason(L);return JSON.stringify(L);})()`));
