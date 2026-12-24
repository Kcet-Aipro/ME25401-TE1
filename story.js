/* Story cards with the guide "Karthi": a short story, where the analogy breaks, a Thanglish line, Listen,
   and an optional predict-first question (commit an answer, then see why). Nothing is sent; predictions stay on the phone. */
(function(){
var KARTHI=CME.KARTHI='<svg class="karthi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e8eef8"/>'
 +'<path d="M14 60c2-11 9-16 18-16s16 5 18 16" fill="#1f3864"/><path d="M27 44l5 7 5-7" fill="#fff"/>'
 +'<ellipse cx="32" cy="29" rx="12" ry="14" fill="#c98e63"/><path d="M20 25c0-9 5-14 12-14s12 5 12 14c-3-5-7-7-12-7s-9 2-12 7z" fill="#2b2b2b"/>'
 +'<g class="eyes"><circle cx="27" cy="29" r="1.6" fill="#222"/><circle cx="37" cy="29" r="1.6" fill="#222"/></g>'
 +'<rect x="22.5" y="26" width="9" height="6.5" rx="2" fill="none" stroke="#333" stroke-width="1.2"/><rect x="32.5" y="26" width="9" height="6.5" rx="2" fill="none" stroke="#333" stroke-width="1.2"/><path d="M31.5 28.5h1" stroke="#333" stroke-width="1.2"/>'
 +'<path class="mouth" d="M28 36.5q4 3 8 0" stroke="#5a2e1a" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
 +'<g class="hand"><path d="M50 50l6-10" stroke="#c98e63" stroke-width="4" stroke-linecap="round"/><circle cx="56.5" cy="38.5" r="3" fill="#c98e63"/></g></svg>';
function card(un,n,c,title){
 var P=CME.rd('te1_pred',{}),k=un+'s'+n,pr='';
 if(c.p){var q=c.p,done=P[k];
  pr='<div class="pred" data-k="'+k+'"><p><b>🔮 Predict first</b> <span class="tag">⭐ Stretch</span>: '+CME.esc(q[0])+' …</p><p class="opts">'+q[1].map(function(o,i){return '<button type="button" class="btn alt" data-i="'+i+'"'+(done!=null?' disabled':'')+'>'+CME.esc(o)+'</button>'}).join(' ')+'</p>'
   +'<p class="why"'+(done==null?' hidden':'')+'>'+(done!=null?(done===q[2]?'✅ ':'💡 ')+CME.esc(q[3]):'')+'</p></div>'}
 return '<div class="story">'+KARTHI+'<div class="sb"><p class="st"><b>📖 '+CME.esc(title)+'</b> '+CME.lisBtn(c.s+' Where the analogy breaks: '+c.b,c.ta)+'</p>'
  +'<p>'+CME.esc(c.s)+'</p><p class="brk"><b>⚠️ Where the analogy breaks:</b> '+CME.esc(c.b)+'</p><p class="ta">'+CME.esc(c.ta)+'</p>'+pr+'</div></div>'}
CME.coreTags=function(){var sb=document.getElementById('sess');if(!sb||sb.dataset.core)return;sb.dataset.core=1;
 sb.insertAdjacentHTML('beforebegin','<p class="corekey">✅ <b>Core</b>: about 15 minutes, for every learner (sketch, worked example, reflect, Done). ⭐ <b>Stretch</b>: extra practice for higher marks.</p><p class="ta">✅ Core எல்லோருக்கும் (சுமார் 15 நிமிடம்). ⭐ Stretch விருப்பம்.</p>');
 sb.querySelectorAll('ol.steps').forEach(function(ol){[].forEach.call(ol.children,function(li,i){var st=i>=2||/^\s*(Try|Extend)/i.test(li.textContent);li.classList.add(st?'stx':'core');li.insertAdjacentHTML('afterbegin','<span class="tag">'+(st?'⭐':'✅')+'</span> ')})})};
CME.story=function(){var m=/unit(\d)\.html$/.exec(location.pathname)||/unit(\d)\.html$/.exec(location.href);if(!m||!document.getElementById('sess'))return;var un=+m[1];CME.coreTags();
 var sc=document.createElement('script');sc.src='story-data.js';sc.onload=function(){var U=(window.STORY||{})[un];if(!U)return;
  Object.keys(U.c).forEach(function(n){var box=document.querySelector('#s'+n+' .in');if(box)box.insertAdjacentHTML('afterbegin',card(un,n,U.c[n],U.t))});
  document.querySelectorAll('#sess .pred button').forEach(function(b){b.onclick=function(){var w=b.closest('.pred'),k=w.dataset.k,n=k.split('s')[1],q=U.c[n].p,i=+b.dataset.i,P=CME.rd('te1_pred',{});
   P[k]=i;CME.wr('te1_pred',P);w.querySelectorAll('button').forEach(function(x){x.disabled=true;if(+x.dataset.i===q[2])x.classList.add('ok')});
   var y=w.querySelector('.why');y.hidden=false;y.textContent=(i===q[2]?'✅ Right. ':'💡 Not quite. ')+q[3];
   var kar=w.closest('.story').querySelector('.karthi');if(kar){kar.classList.remove('wave');void kar.offsetWidth;kar.classList.add('wave')}
   if(CME.act)CME.act('pred',un,k,1)}});
 };document.body.appendChild(sc)};
})();
