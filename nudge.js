/* Home page: gentle nudges (at most two, never more) and the faculty's "You said, we did" line from the register. */
(function(){
var RM=['','I','II','III','IV','V','VI'];
function add(d,n){var x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return CME.ymd(x)}
function run(){var box=document.getElementById('nudge');if(!box)return;
 var T=CME.today(),open=SITE.units.filter(function(u){return u.ready}).map(function(u){return u.n}),N=[];
 /* Boss Battle open and not yet fought */
 var BR=CME.rd('te1_boss',{});open.forEach(function(u){var L=SCHEDULE.filter(function(x){return x.u===RM[u]});if(!L.length)return;var f=L[L.length-1].d;
  if(T>=f&&T<=add(f,7)&&!BR['BB'+u])N.push(['⚔️','The Unit '+RM[u]+' Boss Battle is open until '+CME.fmt(add(f,7))+'. Your team needs your hits.','boss.html'])});
 /* Exit tickets not yet sent for this week's sessions */
 var EX=CME.rd('te1_exit',{}),miss=SCHEDULE.filter(function(s){return s.t==='Lecture'&&s.d<=T&&s.d>=add(T,-7)&&CME.unitOf(s.n)&&!EX['u'+CME.unitOf(s.n)+'s'+s.n]});
 if(miss.length){var s=miss[miss.length-1],u=CME.unitOf(s.n);N.push(['🎟️',miss.length+' exit ticket'+(miss.length>1?'s':'')+' from this week still to send (1 minute each).','unit'+u+'.html#s'+s.n])}
 /* Exam Ladder cards due */
 var LB=CME.rd('te1_lb',{}),due=Object.keys(LB).filter(function(k){return LB[k].d<=T}).length;
 if(due>=5)N.push(['🪜',due+' Ladder cards are due today. About 5 minutes.','ladder.html']);
 /* Mission for an open unit not finished */
 var MS=CME.rd('te1_mis',{}),mu=open.filter(function(u){return !(MS['M'+u]||{}).done});
 if(mu.length&&T>=add(SCHEDULE.filter(function(x){return x.u===RM[mu[0]]})[0].d,7))N.push(['🏭','The Unit '+RM[mu[0]]+' Industry Mission is waiting: 20 minutes, earns your Apply strand.','missions.html']);
 /* Welcome back after a gap */
 var D=CME.rd('te1_days',[]).filter(function(d){return d<T}).sort(),last=D[D.length-1];
 if(last&&last<=add(T,-3))N.unshift(['👋','Welcome back! Start small: today\'s 2-minute Daily below.','#daily']);
 /* Your next small step (always one): the latest taught session's Core, else a mistake to redo, else the Daily */
 var DN=CME.done?CME.done():{},lt=SCHEDULE.filter(function(x){return x.t==='Lecture'&&x.d<=T&&x.d>=add(T,-7)&&CME.unitOf(x.n)}).filter(function(x){return !DN['u'+CME.unitOf(x.n)+'s'+x.n]}).pop(),step;
 if(!CME.prof().reg)step=['👣','Your next small step: join the class register (Orientation, step 7), 1 minute.','orientation.html#join'];
 else if(lt)step=['👣','Your next small step: ✅ Core of S'+lt.n+' ('+lt.topic.split(':')[0]+'), about 15 minutes.','unit'+CME.unitOf(lt.n)+'.html#s'+lt.n];
 else{var mi=Object.keys(CME.rd('te1_mist',{})).length;step=mi?['👣','Your next small step: redo '+mi+' quiz mistake'+(mi>1?'s':'')+' (right twice and they leave the list).','progress.html#mist']:['👣','Your next small step: today\'s 2-minute Daily below.','#daily']}
 N=N.filter(function(n){return n[2]!==step[2]});N.unshift(step);
 var h=N.slice(0,2).map(function(n){return '<p style="margin:6px 0">'+n[0]+' <a href="'+n[2]+'">'+CME.esc(n[1])+'</a></p>'}).join('');
 box.innerHTML=h;box.hidden=!h;
 var EP=(SITE.analytics||{}).endpoint;if(EP&&navigator.onLine!==false)fetch(EP+'?action=news').then(function(r){return r.json()}).then(function(d){if(d&&d.ok&&d.said){box.insertAdjacentHTML('afterbegin','<p style="margin:6px 0"><b>📣 You said, we did:</b> '+CME.esc(d.said)+'</p>');box.hidden=false}}).catch(function(){})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
