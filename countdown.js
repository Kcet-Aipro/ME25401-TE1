/* Exam countdown: a 7-day revision plan before the end-semester exam, shown from 14 days before it. */
(function(){
var box=document.getElementById('cdbox');if(!box)return;
var ese=(SITE.exams||[]).filter(function(e){return /End-semester/i.test(e.name)})[0];if(!ese){box.parentNode.hidden=true;return}
function add(d,n){var x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return CME.ymd(x)}
var T=CME.today(),E=ese.d,open=add(E,-14);
if(T<open){box.innerHTML='<p class="note">This plan opens on '+CME.fmt(open)+', two weeks before the end-semester exam ('+CME.fmt(E)+', tentative until the timetable is out). Until then, use the plan below before each test.</p>';return}
if(T>E){box.parentNode.hidden=true;return}
var RM=['','I','II','III','IV','V','VI'],D=CME.rd('te1_cd',{});
var days=[1,2,3,4,5,6].map(function(u){return [add(E,u-8),'Unit '+RM[u]+': '+SITE.units[u-1].name,'<a href="unit'+u+'.html#rev">revision sheet</a> → <a href="unit'+u+'.html#map">concept map aloud</a> → <a href="unit'+u+'.html#quiz">unit quiz</a> → two Part C answers on the <a href="ladder.html">Exam Ladder</a>','u'+u]})
 .concat([[add(E,-1),'All units: mock and rest','<a href="mock.html">timed mock</a> → <a href="progress.html#mist">my mistakes</a> → the 2-hour plan below → sleep 7 hours','m']]);
box.innerHTML='<p>About 90 minutes a day. Tick a day when it is done.</p><ol class="steps">'+days.map(function(d){var on=d[0]===T;return '<li'+(on?' style="font-weight:bold"':'')+'><label><input type="checkbox" data-k="'+d[3]+'"'+(D[d[3]]?' checked':'')+'> '+CME.fmt(d[0])+(on?' (today)':'')+' · <b>'+d[1]+'</b></label><br><span class="note">'+d[2]+'</span></li>'}).join('')+'</ol>';
box.querySelectorAll('[data-k]').forEach(function(c){c.onchange=function(){var D=CME.rd('te1_cd',{});D[c.dataset.k]=c.checked?1:0;CME.wr('te1_cd',D);if(c.checked&&CME.act)CME.act('cd',0,c.dataset.k,1)}});
})();
