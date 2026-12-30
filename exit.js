/* Exit ticket (60 seconds) in every session card from the session date: confidence 1-4, clearest idea, still unclear, one check question.
   Sent to the faculty's Exit Tickets tab (register number + class code); kept on the phone and sent later if offline. Submitting also ticks Done. */
(function(){
var RM=['','I','II','III','IV','V','VI'],EX=['','Otto efficiency rises with compression ratio','Reheat raises dryness at turbine exit','A four-stroke engine has one power stroke in two revolutions','Morse test finds the indicated power of each cylinder','CRDI keeps diesel at high pressure in a common rail','Regeneration uses exhaust heat to warm the compressed air'],LV=[['😟','Lost'],['🤔','Shaky'],['🙂','Fairly sure'],['😎','Can teach it']];
function q(){return CME.rd('te1_exq',[])}
function flush(){var Q=q();if(!Q.length)return;var p=CME.prof();if(!p.reg||!p.code)return;var x=Q[0];
 CME.api('exit',x).then(function(r){if(r&&r.ok){var n=q();n.shift();CME.wr('te1_exq',n);flush()}})}
function lecIdx(u,n){var L=SCHEDULE.filter(function(x){return x.u===RM[u]&&x.t==='Lecture'});for(var i=0;i<L.length;i++)if(L[i].n===n)return i+1;return 0}
function run(){var box=document.getElementById('sess');if(!box)return;var T=CME.today(),ST=CME.rd('te1_exit',{});
 box.querySelectorAll('details.s').forEach(function(d){var cb=d.querySelector('[data-d]');if(!cb)return;var k=cb.dataset.d,m=/^u(\d)s(\d+)$/.exec(k);if(!m)return;
  var u=+m[1],n=+m[2],s=SCHEDULE.filter(function(x){return x.n===n})[0];if(!s||s.d>T||d.querySelector('.exit'))return;
  var li=s.t==='Lecture'?lecIdx(u,n):0,qq=li?CME.QZ(u).filter(function(x){return x.s==='L'+li})[0]:null,done=ST[k];
  var w=document.createElement('div');w.className='exit card';w.style.cssText='background:#f4f7fc;margin-top:12px';
  if(done){w.innerHTML='<p><b>🎟️ Exit ticket sent</b> · '+LV[done.c-1][0]+' '+LV[done.c-1][1]+(done.q?'':' · <span class="note">waiting to send</span>')+'</p>';d.querySelector('.in').appendChild(w);return}
  w.innerHTML='<p><b>🎟️ Exit ticket</b> <span class="note">(1 minute · goes to your faculty)</span></p>'+
   '<p>How sure are you about today\'s idea?</p><p class="gamebar" role="radiogroup" aria-label="Confidence">'+LV.map(function(v,i){return '<button type="button" class="btn alt" data-c="'+(i+1)+'" aria-pressed="false">'+v[0]+' '+v[1]+'</button>'}).join('')+'</p>'+
   '<label>One thing that is clear to me now <span class="note">(at least 3 words, in your own words)</span><br><input type="text" maxlength="200" data-f="clear" style="width:100%" placeholder="e.g. '+EX[u]+'"></label>'+
   '<label>One thing still unclear (leave blank if none)<br><input type="text" maxlength="200" data-f="unclear" style="width:100%" placeholder="e.g. which formula to use in step 2"></label>'+
   (qq?'<p style="margin-top:10px"><b>Quick check:</b> '+CME.esc(qq.q)+'</p>'+qq.o.map(function(o,i){return '<button type="button" class="opt" data-o="'+i+'">'+'abcd'[i]+') '+CME.esc(o)+'</button>'}).join('')+'<p class="note" data-why></p>':'')+
   '<p class="gamebar"><button class="btn" type="button" data-send>Send exit ticket</button><span class="note" data-msg></span></p>';
  d.querySelector('.in').appendChild(w);
  var c=0,ok=null;
  w.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){c=+b.dataset.c;w.querySelectorAll('[data-c]').forEach(function(x){x.setAttribute('aria-pressed',x===b);x.className='btn'+(x===b?'':' alt')})}});
  w.querySelectorAll('[data-o]').forEach(function(b){b.onclick=function(){if(ok!==null)return;var i=+b.dataset.o;ok=i===qq.a?1:0;CME.qlog(u,CME.QZ(u).indexOf(qq),!!ok);
   w.querySelectorAll('[data-o]').forEach(function(x){x.disabled=true;if(+x.dataset.o===qq.a)x.style.background='#d7efe1';else if(x===b)x.style.background='#fde2e2'});w.querySelector('[data-why]').textContent=(ok?'✔ ':'✘ ')+((qq.w||[])[i]||'')}});
  w.querySelector('[data-send]').onclick=function(){var cl=w.querySelector('[data-f=clear]').value.trim(),un=w.querySelector('[data-f=unclear]').value.trim(),msg=w.querySelector('[data-msg]');
   if(!c){msg.textContent='Pick how sure you are first.';return}if(cl.split(/\s+/).filter(Boolean).length<3){msg.textContent='Write your clear idea in at least 3 words. A short sentence is enough.';return}if(/^(no|nil|none|nothing|na|n\/a|-|ok|okay|yes|nope)\.?$/i.test(un))un='';
   var x={u:u,k:k,c:c,clear:cl,unclear:un,ok:ok};var Q=q();Q.push(x);CME.wr('te1_exq',Q);
   var p=CME.prof();ST[k]={c:c,q:!!(p.reg&&p.code),t:T};CME.wr('te1_exit',ST);CME.mark(k,true);cb.checked=true;CME.act('done',u,k);CME.xp(5);
   w.innerHTML='<p><b>🎟️ Thank you!</b> '+(p.reg&&p.code?'Sent to your faculty.':'Saved on this phone. It will go to your faculty once you join the register on <a href="progress.html">My progress</a>.')+'</p>';flush()}})}
/* Deep link from the QR code on a deck's last slide: unitN.html?exit=today opens the latest session's exit ticket */
function go(){if(!/[?&]exit=/.test(location.search))return;var box=document.getElementById('sess');if(!box)return;
 var L=box.querySelectorAll('details.s .exit');if(!L.length){box.scrollIntoView({block:'start'});return}var e=L[L.length-1],d=e.closest('details');if(d)d.open=true;
 e.style.scrollMarginTop='calc(var(--hdr,110px) + 8px)';setTimeout(function(){e.scrollIntoView({behavior:'smooth',block:'start'});e.style.outline='3px solid #e69b00';setTimeout(function(){e.style.outline=''},2500)},350)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();flush();go()});else{run();flush();go()}
})();
