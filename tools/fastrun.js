// Fast-mode league runner (Dec 18 2026): plays N seasons with the autopilot's fast mode (autoBegin(L, N, true): no play-by-play kept,
// feed trimmed to 60, no screen work), the same mode as Settings > Autopilot > Fast mode. Used by G13 / T1 / T2 tests and reports.
// const rows = require('./fastrun.js')({ src, seed, nba, size, seasons, pre, row });
//   pre: JS run once on L after the league is made; row: JS expression for one season row (L in scope), taken when each season is done (after the playoffs).
module.exports = function (o) {
  const { run } = require('./load.js')(o.src || 'src', o.seed || 21);
  const code = `(function(){const L=newLeague({mode:'team',size:${o.size || 16},userTeam:0,games:82${o.nba ? ',nba:true' : ''}});
${o.pre || ''}
AUTO_FX.maxSeasons=Math.max(AUTO_FX.maxSeasons,${o.seasons});const t0=Date.now();autoBegin(L,${o.seasons},true);
const rows=[];let g=0,ph='';
while(autoStep(L)&&g++<1e7){if(L.phase==='season-done'&&ph!=='season-done'){const r=(function(){return ${o.row || '{}'};})();r.s=L.season;r.ms=Date.now()-t0;rows.push(r);${o.log ? `if(${o.log})console.error('season '+L.season+' '+Math.round((Date.now()-t0)/1000)+'s');` : ''}}ph=L.phase;}
autoEnd(L);${o.post ? `rows.post=(function(){return ${o.post};})();` : ''}return JSON.stringify({rows,post:rows.post||null});})()`;
  return JSON.parse(run(code));
};
