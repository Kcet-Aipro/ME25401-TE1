/* C3 Warm-up: 3 quick questions from the last class of this unit (retrieval practice). Same questions for the whole class on a given day. */
(function(){
var RM=['','I','II','III','IV','V','VI'];
function init(){var p=document.getElementById('path'),u=+((location.pathname.match(/unit(\d)/)||[])[1]),Q=CME.QZ(u);if(!p||!Q.length||!window.SCHEDULE)return;
 var T=CME.today(),L=SCHEDULE.filter(function(x){return x.u===RM[u]&&x.t==='Lecture'}),li=0,sn=0;
 L.forEach(function(x,i){if(x.d<T){li=i+1;sn=x.n}});if(!li)return;
 var seed=0;for(var i=0;i<T.length;i++)seed=(seed*31+T.charCodeAt(i))%9973;
 function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
 var pick=[];for(var l=li;l>0&&pick.length<3;l--){var pool=Q.filter(function(x){return x.s==='L'+l});while(pool.length&&pick.length<3)pick.push(pool.splice(Math.floor(rnd()*pool.length),1)[0])}
 if(!pick.length)return;
 var key='te1_warm',D=CME.rd(key,{}),dk=u+'|'+T,w=document.createElement('div');w.className='warm';
 var h='<h3>🔁 Warm-up <small>(2 minutes · from S'+sn+', the last class)</small></h3><p class="note">Answer from memory first. Recalling is what makes it stick.</p>';
 pick.forEach(function(q,j){h+='<div class="wq" data-j="'+j+'"><p><b>'+(j+1)+'.</b> '+CME.esc(q.q)+'</p>'+q.o.map(function(o,k){return '<button type="button" class="opt" data-k="'+k+'">'+'abcd'[k]+') '+CME.esc(o)+'</button>'}).join('')+'<p class="note" data-why></p></div>'});
 w.innerHTML=h+'<p class="wscore"></p>';
 var h2=p.querySelector('h2');h2.parentNode.insertBefore(w,h2.nextSibling);
 var got=0,ans=0;
 w.querySelectorAll('.wq').forEach(function(b){var q=pick[+b.dataset.j];b.querySelectorAll('.opt').forEach(function(o){o.onclick=function(){if(b.dataset.done)return;b.dataset.done=1;var k=+o.dataset.k,ok=k===q.a;ans++;if(ok)got++;
  o.classList.add(ok?'right':'wrong');b.querySelectorAll('.opt')[q.a].classList.add('right');b.querySelector('[data-why]').innerHTML=(ok?'✔ ':'✘ ')+CME.esc(q.w?q.w[k]:'');
  if(ans===pick.length){w.querySelector('.wscore').innerHTML='<b>'+got+' of '+pick.length+'</b> '+(got===pick.length?'🎉 Ready for today.':'Read the reasons above, then start today\'s session.');
   if(!D[dk]){D[dk]=got;CME.wr(key,D);CME.act('warm',u,'s'+sn+'-'+got+'of'+pick.length,1)}}}})});
 if(D[dk]!=null)w.querySelector('.wscore').innerHTML='<span class="note">Done today: '+D[dk]+' of '+pick.length+'. You can try again for practice.</span>'}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
