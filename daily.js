/* Thermo Daily: three questions a day, the same for the whole class, from the units open so far. About 2 minutes. */
(function(){
var RM=['','I','II','III','IV','V','VI'];
function rng(seed){var h=2166136261;for(var i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)}return function(){h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000}}
function load(units,cb){var n=units.length;if(!n){cb();return}units.forEach(function(u){if(window['QUIZ'+u]){if(--n===0)cb();return}var s=document.createElement('script');s.src='unit'+u+'-quiz.js';s.onload=s.onerror=function(){if(--n===0)cb()};document.head.appendChild(s)})}
function run(){var box=document.getElementById('daily');if(!box)return;
 var T=CME.today(),open=SITE.units.filter(function(u){return u.ready}).map(function(u){return u.n});
 load(open,function(){
  var pool=[];open.forEach(function(u){CME.QZ(u).forEach(function(q,i){pool.push({u:u,n:i})})});
  if(pool.length<3){box.hidden=true;return}
  var r=rng('te1-'+T),P=[],used={};while(P.length<3){var k=Math.floor(r()*pool.length);if(!used[k]){used[k]=1;P.push(pool[k])}}
  var rec=CME.rd('te1_daily',{}),at=0,score=0;
  function head(){var x=CME.xp(),L=CME.level(x);return '<h2>☀️ Thermo Daily <span class="pill">'+L.name+' · '+x+' XP</span></h2>'+(L.next?'<div class="bar" aria-hidden="true" style="height:8px;background:#e6ebf5;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;background:var(--navy);width:'+Math.round((x-L.from)/(L.next-L.from)*100)+'%"></i></div><p class="note">'+(L.next-x)+' XP to the next level</p>':'')}
  function done(){var d=rec[T];box.innerHTML=head()+'<p><b>✔ Today\'s Daily is done: '+d+' / 3.</b> New questions tomorrow. Next: <a href="ladder.html">🪜 Exam Ladder</a> (10 minutes).</p>'}
  if(rec[T]!=null){done();return}
  function show(){var p=P[at],q=CME.QZ(p.u)[p.n];
   box.innerHTML=head()+'<p class="qnum">Question '+(at+1)+' of 3 · Unit '+RM[p.u]+'</p><p><b>'+CME.esc(q.q)+'</b></p>'+q.o.map(function(o,i){return '<button class="opt" type="button" data-i="'+i+'">'+'abcd'[i]+') '+CME.esc(o)+'</button>'}).join('')+'<div id="dfb"></div>';
   box.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var i=+b.dataset.i,ok=i===q.a;if(ok)score++;CME.qlog(p.u,p.n,ok);
    box.querySelectorAll('.opt').forEach(function(x){x.disabled=true;if(+x.dataset.i===q.a)x.style.background='#d7efe1';else if(x===b)x.style.background='#fde2e2'});
    var why=q.w&&q.w[i]?q.w[i]:'';document.getElementById('dfb').innerHTML='<p class="'+(ok?'ok':'no')+'">'+(ok?'✔ ':'✘ ')+CME.esc(why)+'</p><button class="btn" type="button" id="dnx">'+(at<2?'Next ▶':'Finish')+'</button>';
    document.getElementById('dnx').onclick=function(){if(at<2){at++;show()}else{rec[T]=score;var ks=Object.keys(rec).sort().slice(-60),o={};ks.forEach(function(k){o[k]=rec[k]});CME.wr('te1_daily',o);CME.xp(10+2*score);CME.act('daily',0,T,score);done()}}}})}
  show()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
