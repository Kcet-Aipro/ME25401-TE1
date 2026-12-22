/* My progress: milestone strip (the useful part of CME392's "My journey" page, without repeating the Passport). Everything is read from this phone. */
(function(){
function run(){var box=document.getElementById('milebox');if(!box)return;
 var A=CME.rd('te1_actd',{}),K=Object.keys(A),has=function(t){return K.some(function(k){return k.indexOf(t+'|')===0})},cnt=function(t){return K.filter(function(k){return k.indexOf(t+'|')===0}).length};
 var days=CME.rd('te1_days',[]).slice().sort(),best=0,run=0,prev=null;
 days.forEach(function(d){var x=new Date(d+'T00:00:00');run=prev&&(x-prev)===864e5?run+1:1;best=Math.max(best,run);prev=x});
 var EX=Object.keys(CME.rd('te1_exit',{})).length,MS=CME.rd('te1_mis',{}),mis=Object.keys(MS).filter(function(k){return MS[k].done}).length,xp=CME.xp();
 var M=[['👣','First step','Opened the course site',days.length>=1],['✅','First session','Ticked a session Done',has('done')],['🎟️','First exit ticket','Told your faculty what is clear and unclear',EX>=1],
  ['☀️','Daily habit','Finished a Thermo Daily',has('daily')],['🪜','First rung','Finished the daily Exam Ladder',has('ladder')],['🔥','7-day streak','Studied 7 days in a row',best>=7],
  ['🧩','Map master','Finished a Fill-the-word level',has('fill')],['🏭','Field engineer','Finished an Industry Mission',mis>=1],['⚔️','Boss fighter','Fought a Boss Battle',has('boss')],
  ['🎯','Steady learner','20 exit tickets sent',EX>=20],['🚀','Rocket','Reached 1400 XP',xp>=1400],['🏆','Whole course','Finished all six missions',mis>=6]];
 var got=M.filter(function(m){return m[3]}).length;
 box.innerHTML='<p><b>'+got+' of '+M.length+' milestones</b> · longest streak '+best+' day'+(best===1?'':'s')+'</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+M.map(function(m){return '<button type="button" class="pill" data-m="'+CME.esc((m[3]?'✔ ':'Still ahead: ')+m[2])+'" style="cursor:pointer;border:0;min-height:40px;'+(m[3]?'':'opacity:.45;filter:grayscale(1)')+'">'+m[0]+' '+CME.esc(m[1])+'</button>'}).join('')+'</div><p class="note" id="milenote" aria-live="polite">Grey ones are still ahead. Tap a milestone to see what it needs.</p>';
 box.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){document.getElementById('milenote').textContent=b.dataset.m}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
