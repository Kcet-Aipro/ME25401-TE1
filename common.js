/* Shared helpers: navigation, learning mode (guided / self), progress. Everything stays on this device. */
(function(){
var S=window.SITE;
window.CME={
 rd:function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},
 wr:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
 mode:function(){return CME.rd('te1_mode','guided')},
 setMode:function(m){CME.wr('te1_mode',m)},
 ymd:function(d){var p=function(n){return(n<10?'0':'')+n};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())},
 today:function(){var q=new URLSearchParams(location.search).get('today');return q||CME.ymd(new Date())},
 fmt:function(iso){var d=new Date(iso+'T00:00:00');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})},
 esc:function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\br_([kcpe])\b/g,'r<sub>$1</sub>').replace(/\b([QW])_(net|in|out|max|[PTCsr])\b/g,'$1<sub>$2</sub>')},
 prof:function(){return CME.rd('te1_prof',{reg:'',nick:'',code:''})},
 setProf:function(p){CME.wr('te1_prof',p)},
 api:function(action,data){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false,error:'off'});var p=CME.prof();
  var body=Object.assign({action:action,reg:p.reg,code:p.code},data);
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){return r.json()}).catch(function(){return{ok:false,error:'network'}})},
 lb:function(set){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false});return fetch(u+(u.indexOf('?')<0?'?':'&')+'action=lb&set='+encodeURIComponent(set||'')).then(function(r){return r.json()}).catch(function(){return{ok:false}})},
 apiMsg:function(e){return({code:'The class code is not right. Ask your faculty for it.',reg:'This register number is not on the class list. Check the digits.',limit:'Too many sends in one hour. Try again later.',network:'No connection right now. Your score is safe on this device. Try again later.',off:'Not connected yet.'})[e]||'Could not send. Try again later.'},
 done:function(){return CME.rd('te1_done',{})},
 mark:function(k,v){var d=CME.done();if(v)d[k]=1;else delete d[k];CME.wr('te1_done',d)}
};
/* Listen engine: English in an Indian-English voice and Tamil in a Tamil voice, spoken in turn, so Thanglish lines are heard in both languages. */
(function(){
var TA=/[\u0B80-\u0BFF]/,STOP={on:0};
function norm(t){return String(t).replace(/<sub>([kcpe])<\/sub>/g,' $1').replace(/\br_([kcpe])\b/g,'r $1').replace(/\b([QW])_(net|in|out|max|[PTCsr])\b/g,'$1 $2')
 .replace(/_{2,}/g,' blank ').replace(/\bkJ\/kg\b/g,'kilo joule per kilo gram').replace(/\bMJ\/kg\b/g,'mega joule per kilo gram')
 .replace(/\bkWh\b/g,'kilo watt hour').replace(/\bMWh\b/g,'mega watt hour').replace(/\bGWh\b/g,'giga watt hour')
 .replace(/\bMW\b/g,'mega watt').replace(/\bkW\b/g,'kilo watt').replace(/\bGW\b/g,'giga watt')
 .replace(/\bkg\/s\b/g,'kilo gram per second').replace(/\bkg\b/g,'kilo gram').replace(/\bkm\b/g,'kilo metre')
 .replace(/m³/g,'cubic metre').replace(/m²/g,'square metre').replace(/°C/g,' degree Celsius').replace(/\bMPa\b/g,'mega pascal').replace(/\bkPa\b/g,'kilo pascal')
 .replace(/%/g,' percent').replace(/\bRs\.?\s?/g,'rupees ').replace(/\bT-s\b/gi,'T S').replace(/\bh-s\b/gi,'H S').replace(/\bP-v\b/gi,'P V')
 .replace(/\bvs\.?\b/g,'versus').replace(/\be\.g\./g,'for example').replace(/\bi\.e\./g,'that is').replace(/\bCO2\b/g,'C O 2').replace(/\bSO2\b/g,'S O 2')
 .replace(/([A-Za-z])-(\d)/g,'$1 $2').replace(/Δ/g,' delta ').replace(/η/g,' eta ').replace(/[≈]/g,' about ').replace(/÷/g,' divided by ').replace(/×/g,' into ').replace(/[→]/g,' gives ').replace(/[×x](?=\s?10\^?)/g,' into ')
 .replace(/CO₂/g,'C O 2').replace(/[₀-₉]/g,function(c){return ' '+(c.charCodeAt(0)-0x2080)+' '}).replace(/\+/g,' plus ').replace(/=/g,' equals ')
 .replace(/([A-Za-z0-9\)\]])[-–]?(?=[\u0B80-\u0BFF])/g,'$1 ').replace(/([\u0B80-\u0BFF])[-–]?(?=[A-Za-z0-9\(])/g,'$1 ')
 .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,' ').replace(/\s+/g,' ').trim()}
function segs(t){var w=norm(t).split(' '),out=[],cur=null;
 w.forEach(function(x){if(!x)return;var ta=TA.test(x);if(cur&&cur.ta===ta)cur.t+=' '+x;else{cur={ta:ta,t:x};out.push(cur)}});
 var r=[];out.forEach(function(s){var p=s.t.replace(/([.?!।;:])\s+/g,'$1\u0001').split('\u0001'),b='';p.forEach(function(q){if((b+' '+q).length>170&&b){r.push({ta:s.ta,t:b});b=q}else b=b?b+' '+q:q});if(b)r.push({ta:s.ta,t:b})});return r}
function voices(){return window.speechSynthesis?speechSynthesis.getVoices():[]}
function pick(re){return voices().filter(function(v){return re.test(v.lang)})[0]}
CME.say=function(text){
 if(!window.speechSynthesis)return{ok:false,why:'none'};
 speechSynthesis.cancel();var S2=segs(text);if(!S2.length)return{ok:false,why:'empty'};
 var en=pick(/^en[-_]IN/i)||pick(/^en[-_](GB|AU|ZA)/i)||pick(/^en/i),ta=pick(/^ta/i),miss=false,enx=voices().length>0&&!pick(/^en[-_]IN/i);
 S2.forEach(function(s){if(s.ta&&!ta){miss=true;return}var u=new SpeechSynthesisUtterance(s.t);u.lang=s.ta?'ta-IN':'en-IN';u.rate=s.ta?.92:.85;var v=s.ta?ta:en;if(v)u.voice=v;speechSynthesis.speak(u)});
 return{ok:true,taMissing:miss,enFallback:enx}};
CME.stopSay=function(){if(window.speechSynthesis)speechSynthesis.cancel()};
CME.toast=function(m){var d=document.getElementById('cmetoast');if(!d){d=document.createElement('div');d.id='cmetoast';d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:92vw;background:#1f3864;color:#fff;padding:10px 16px;border-radius:10px;font:15px/1.4 var(--body);z-index:99;box-shadow:0 2px 10px rgba(0,0,0,.3)';document.body.appendChild(d)}d.textContent=m;d.hidden=false;clearTimeout(d._t);d._t=setTimeout(function(){d.hidden=true},7000)};
CME.sayNote=function(r){if(!r.ok){CME.toast(r.why==='none'?'Listen is not available on this browser.':'Nothing to read here.');return}if(r.enFallback&&!r.taMissing){var sn=0;try{sn=sessionStorage.getItem('te1_enn')}catch(e){}if(!sn){try{sessionStorage.setItem('te1_enn','1')}catch(e){}CME.toast('For the Indian English accent: Settings, Text-to-speech, install the English (India) voice, then try Listen again.');return}}if(r.taMissing)CME.toast('This phone has no Tamil voice yet, so only the English is read. In your phone settings, add the Tamil voice for Text-to-speech, then try again.')};
if(window.speechSynthesis&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){});
window.addEventListener('pagehide',function(){CME.stopSay()});
CME.listenPage=function(){var sel=String(getSelection?getSelection():'').trim();
 if(window.speechSynthesis&&speechSynthesis.speaking&&!sel){CME.stopSay();return}
 var t=sel;if(!t){var m=document.getElementById('main')||document.body;var p=[];['h1','.lede','.gc'].forEach(function(q){var e=m.querySelector(q);if(e)p.push(e.innerText)});if(p.length<2){var f=m.querySelector('p');if(f)p.push(f.innerText)}t=p.join('. ')}
 CME.sayNote(CME.say(t))};
CME.lisBtn=function(en,ta){return '<button type="button" class="lis" data-listen="'+CME.esc(en||'').replace(/"/g,'&quot;')+'"'+(ta?' data-listen-ta="'+CME.esc(ta).replace(/"/g,'&quot;')+'"':'')+' aria-label="Listen">🔊 Listen</button>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-listen]');if(!b)return;var t=b.getAttribute('data-listen'),ta=b.getAttribute('data-listen-ta');if(ta&&!document.documentElement.classList.contains('no-ta'))t+='. '+ta;CME.sayNote(CME.say(t))});
})();

if(CME.rd('te1_ta',1)===0)document.documentElement.classList.add('no-ta');
var cur=(location.pathname.split('/').pop()||'index.html');
var RM=['','I','II','III','IV','V','VI'];
function fam(label,f){return {fam:label,f:f}}
/* Participation Passport: remember what the learner did on this device; send it to the faculty only if they switch that on. */
CME.unitOf=function(n){n=+n;var U=S.units;for(var i=U.length-1;i>=0;i--){if(n>=U[i].s0)return U[i].n}return 0};
CME.words=function(s){return(String(s||'').trim().match(/\S+/g)||[]).length};
CME.act=function(t,u,i,w){var d=CME.rd('te1_actd',{}),k=t+'|'+u+'|'+i;if(d[k])return;d[k]=w||1;CME.wr('te1_actd',d);var q=CME.rd('te1_actq',[]);q.push({t:t,u:u,i:i,w:w||1});CME.wr('te1_actq',q);CME.actFlush()};
CME.actW=function(t,u,i,text){var w=CME.words(text);if(w>=20)CME.act(t,u,i,w)};
CME.actFlush=function(force){var p=CME.prof();if(!p.reg||!p.code||!(force||CME.rd('te1_auto',0)))return Promise.resolve({ok:false,error:'off'});var q=CME.rd('te1_actq',[]);if(!q.length)return Promise.resolve({ok:true});var b=q.slice(0,60);return CME.api('act',{items:b}).then(function(r){if(r&&r.ok){var n=CME.rd('te1_actq',[]);CME.wr('te1_actq',n.slice(b.length))}return r})};
CME.use=function(){if(!CME.rd('te1_auto',0)||CME.rd('te1_nouse',0))return;var p=CME.prof();if(!p.reg||!p.code)return;var g=((location.pathname.split('/').pop()||'home').replace(/\.html$/,'').replace(/[0-9]+$/,'').replace(/[^a-z0-9]/gi,'').slice(0,16))||'home',t=CME.ymd(new Date()),d=CME.rd('te1_use',{});if(d.day!==t)d={day:t};if(d[g])return;d[g]=1;CME.wr('te1_use',d);var v=CME.rd('te1_dev','');if(!v){v=Math.random().toString(36).slice(2,12);CME.wr('te1_dev',v)}CME.api('use',{dev:v,grp:g})};
/* My mistakes: wrong quiz answers stay on this device until answered right twice in a row. */
CME.qlog=function(u,n,ok){var m=CME.rd('te1_mist',{}),k=u+':'+n,e=m[k];if(!ok){m[k]={u:u,n:n,w:(e?e.w:0)+1,r:0,t:CME.today()}}else if(e){e.r++;if(e.r>=2){delete m[k];CME.wr('te1_mclr',CME.rd('te1_mclr',0)+1)}}CME.wr('te1_mist',m);var iq=CME.rd('te1_iq',[]);iq.push([+u,+n,ok?1:0]);CME.wr('te1_iq',iq.slice(-300));if(iq.length>=10)CME.itemFlush()};
/* Item analysis: answers go to the register in small batches when the student is signed in with auto-send on. */
CME.itemFlush=function(){var p=CME.prof();if(!p.reg||!p.code||!CME.rd('te1_auto',0))return;var q=CME.rd('te1_iq',[]);if(!q.length||CME._if)return;CME._if=1;var b=q.slice(0,100);CME.api('items',{list:b}).then(function(r){CME._if=0;if(r&&r.ok){CME.wr('te1_iq',CME.rd('te1_iq',[]).slice(b.length))}}).catch(function(){CME._if=0})};
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')CME.itemFlush()});
/* XP and levels: a small reward on this device for showing up and practising. Not used for marks. */
CME.LV=[[0,'🔥 Spark'],[100,'⚙️ Piston'],[250,'🔩 Crankshaft'],[500,'🌀 Turbine'],[900,'✈️ Jet'],[1400,'🚀 Rocket']];
CME.xp=function(n){var x=CME.rd('te1_xp',0)+(n||0);if(n)CME.wr('te1_xp',x);return x};
CME.level=function(x){x=x==null?CME.xp():x;var L=CME.LV,i=0;while(i<L.length-1&&x>=L[i+1][0])i++;return{name:L[i][1],next:L[i+1]?L[i+1][0]:null,from:L[i][0]}};
/* Offline: a small core is saved on the first visit; the full pack only when the student asks (My progress > Save for offline). Add new pages/data files to CME.PACK. */
CME.PACK=["story.js", "story-data.js", "poe.js", "mistakes.js", "jigsaw.html", "depot.html", "roleplay.html", "starter.js", "myrecord.js", "countdown.js", "milestones.js", "ask-class.js", "faq-data.js", "fill-data.js", "fill.js", "present.js", "survey.html", "nudge.js", "exit.js", "arena.html", "boss.html", "calendar.html", "cme.css", "coach.html", "coming.html", "common.js", "daily.js", "glossary.html", "glossary.js", "index.html", "kcet-banner.jpg", "ladder-data.js", "ladder.html", "last24.html", "missions-data.js", "missions.html", "mock.html", "orientation.html", "passport.js", "practice-data-d.js", "progress.html", "schedule.js", "site-config.js", "steam.js", "syllabus.html", "tests.html", "unit1-quiz.js", "unit1.html", "unit2-quiz.js", "unit2.html", "unit3-quiz.js", "unit3.html", "unit4-quiz.js", "unit4.html", "unit5-quiz.js", "unit5.html", "unit6-quiz.js", "unit6.html", "videos.js", "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css", "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js", "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"];
CME.offlinePack=function(){if(!('caches' in window))return Promise.reject('no');return caches.open('te1-pack').then(function(c){return Promise.all(CME.PACK.map(function(f){return fetch(f,{mode:f.indexOf('http')===0?'cors':'same-origin'}).then(function(r){if(r.ok)return c.put(f,r)}).catch(function(){})}))}).then(function(){CME.wr('te1_pack',CME.today())})};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
CME.QZ=function(u){return window['QUIZ'+u]||[]};
CME.coOf=function(u,s){var L=SCHEDULE.filter(function(x){return x.u===RM[u]&&x.t==='Lecture'}),i=+String(s||'').replace(/\D/g,'')-1,x=L[i];return x?(x.co.match(/CO\d/g)||[]):[]};

/* Session videos: 🎬 Watch block in each session card and a Videos section on unit pages. */
CME.vids=function(){var m=/^unit(\d)\.html$/.exec(cur);if(!m||!document.getElementById('sess'))return;var un=+m[1];
 var sc=document.createElement('script');sc.src='videos.js';sc.onload=function(){var V=window.VID||{},LB={core:'▶️ Lecture (must watch)',opt:'➕ Lecture (optional)',vis:'🎞️ Visual',ta:'🗣️ தமிழ் explanation',anim:'🎞️ Animation'};
  function li(x){var u=x.u||(x.d?'https://drive.google.com/file/d/'+x.d+'/view':'');if(!u)return '';return '<li><a href="'+u+'" target="_blank" rel="noopener">'+CME.esc(x.t.replace(/^S\d+ /,''))+'</a> <span class="note">· '+LB[x.k]+' · '+x.src+(x.m?' · '+x.m:'')+(x.lang==='Tamil'?' · <b>தமிழ்</b>':'')+'</span></li>'}
  var rows=[];SCHEDULE.filter(function(s){return CME.unitOf(s.n)===un}).forEach(function(s){var L=(V[s.n]||[]).map(li).filter(Boolean);if(!L.length)return;
   rows.push('<details class="s"><summary><span class="chip">S'+s.n+'</span>'+CME.esc(s.topic)+' <span class="note">('+L.length+')</span></summary><ul>'+L.join('')+'</ul></details>');
   var box=document.querySelector('#s'+s.n+' .in');if(box)box.insertAdjacentHTML('beforeend','<div class="note" style="margin-top:8px"><b>🎬 Watch</b><ul style="margin:4px 0">'+L.join('')+'</ul></div>')});
  if(!rows.length)return;var anchor=document.getElementById('fill')||document.getElementById('drive');if(!anchor)return;
  anchor.insertAdjacentHTML('beforebegin','<section class="blk" id="vids"><h2>🎬 Videos</h2><p>One NPTEL lecture per topic (IIT Guwahati, IIT Madras), at most one visual from a manufacturer or established engineering educator, and one Tamil explanation (AUmech-in-tamil, Anna University syllabus). All free and open.</p>'+rows.join('')+'</section>');
  var tc=document.querySelector('.toc'),dl=tc&&(tc.querySelector('a[href="#fill"]')||tc.querySelector('a[href="#drive"]'));if(dl)dl.insertAdjacentHTML('beforebegin','<a class="pill" href="#vids">🎬 Videos</a>');if(location.hash==='#vids'){var vv=document.getElementById('vids');if(vv)setTimeout(function(){vv.scrollIntoView()},50)}
  if(CME.tabsRefresh)CME.tabsRefresh()};document.body.appendChild(sc)};
var VIS={1:'anim',2:'anim',3:'anim',4:'bed',5:'carb',6:'brayton'};
function sec(id){return S.units.map(function(u){return 'unit'+u.n+'.html#'+(id==='vis'?VIS[u.n]:id)})}
var G=[['Home','index.html'],
['Units',[['orientation.html','Orientation'],['orientation.html#start','🧪 Starter quiz']].concat(S.units.map(function(u){return ['unit'+u.n+'.html','Unit '+u.r+' '+u.short,'soon']}))],
['Learn',[fam('🗺️ Today\'s path',sec('path')),fam('🧠 Concept map',sec('map')),fam('🎞️ Simulator',sec('vis')),fam('🎬 Videos',sec('vids')),fam('📁 Slides and bank',sec('drive')),['glossary.html','📖 Glossary (Tamil)']]],
['Practise',[{hd:'Do'},fam('🧮 Apply it',sec('apply')),fam('🎮 Quiz and game',sec('quiz')),['missions.html','🏭 Industry Missions'],['boss.html','🐉 Boss Battles'],['depot.html','🚌 Depot story (Unit IV)'],{hd:'My record'},['progress.html','📊 My progress']].concat(S.myRecord?[['progress.html#rec','🔐 My record (PIN)']]:[]).concat([['progress.html#pass','🛂 My passport'],['progress.html#mist','🔁 My mistakes']])],
['Exam',[{hd:'Revise'},['ladder.html','🪜 Exam Ladder (daily)'],['ladder.html#spot','🔍 Spot the mistake'],['last24.html','🌙 The last 24 hours'],['survey.html','🗳️ Exit survey (after each IAT)'],['mock.html','⏱️ Mock test and unit drill'],fam('📄 Revision sheet',sec('rev')),{hd:'Course info'},['tests.html','📝 Assessment, CA marks and dates'],['calendar.html','📅 Session calendar'],['syllabus.html','🎯 Syllabus and outcomes (R2025)']]],
['AI Coach',[['coach.html#ask','🙋 Ask the class'],['coach.html#build','🧩 Build your prompt'],['coach.html#rules','🛡️ 5 rules for using AI'],['coach.html#after','✍️ After the chat']]],['Team',[['arena.html','🏆 Team arena'],['jigsaw.html','🧩 Jigsaw (Unit V)'],['roleplay.html','🎭 Role-play: bus fleet']]]];
function item(l){if(l.hd)return '<span class="mh" role="presentation">'+l.hd+'</span>';if(l.fam)return '<div class="fam"><span class="fl">'+l.fam+'</span><span class="fc">'+l.f.map(function(f,i){var on=f.split('#')[0]===cur,ok=(S.units[i]||{}).ready;return ok?'<a href="'+f+'"'+(on?' aria-current="page"':'')+' aria-label="'+l.fam.replace(/^\S+ /,'')+', Unit '+RM[i+1]+'">'+RM[i+1]+'</a>':'<a class="soon" href="coming.html?u='+(i+1)+'" aria-label="Unit '+RM[i+1]+' opens later">'+RM[i+1]+'</a>'}).join('')+'</span></div>';var u=/^unit(\d)/.exec(l[0]);var off=l[2]==='soon'&&!(S.units[u[1]-1]||{}).ready;return off?'<a class="soon" href="coming.html?u='+u[1]+'">'+l[1]+' (soon)</a>':'<a href="'+l[0]+'"'+(cur===l[0]?' aria-current="page"':'')+'>'+l[1]+'</a>'}
var nav='<nav class="nav" aria-label="Sections">'+G.map(function(g,i){if(typeof g[1]==='string')return '<a class="top" href="'+g[1]+'"'+(cur===g[1]?' aria-current="page"':'')+'>'+g[0]+'</a>';
 var has=g[1].some(function(l){return l.hd?false:l.fam?l.f.some(function(f){return f.split('#')[0]===cur}):l[0].split('#')[0]===cur});return '<span class="dd"><button type="button" class="ddb'+(has?' cur':'')+'" aria-expanded="false" aria-controls="dd'+i+'">'+g[0]+' ▾</button><span class="ddp" id="dd'+i+'" hidden>'+g[1].map(item).join('')+'</span></span>'}).join('')+'<button type="button" class="tatog" id="lisall" title="Listen: reads the selected text, or the start of this page. With Tamil ON you hear both English and Tamil.">🔊 Listen</button><button type="button" class="tatog" id="tatog" aria-pressed="true" title="Show or hide Tamil (Thanglish) lines"></button></nav>';
document.addEventListener('DOMContentLoaded',function(){
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ddb');document.querySelectorAll('.ddb').forEach(function(x){var p=document.getElementById(x.getAttribute('aria-controls')),open=x===b&&x.getAttribute('aria-expanded')!=='true';x.setAttribute('aria-expanded',open);p.hidden=!open;if(open){var nb=document.querySelector('.nav').getBoundingClientRect();if(window.innerWidth<=640){p.style.top=nb.bottom+'px'}else p.style.top=''}})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.ddb[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded',false);document.getElementById(x.getAttribute('aria-controls')).hidden=true;x.focus()})});
 try{var dd=CME.rd('te1_days',[]),td=CME.ymd(new Date());if(dd.indexOf(td)<0){dd.push(td);CME.wr('te1_days',dd.slice(-200))}}catch(e){}try{CME.use()}catch(e){}
 var h=document.getElementById('top');if(h)h.innerHTML='<a class="skip" href="#main">Skip to content</a><div class="kb"><a href="index.html"><img src="kcet-banner.jpg" width="1045" height="205" alt="Krishnasamy College of Engineering and Technology, Cuddalore"></a></div>'+nav;
 var la=document.getElementById('lisall');if(la)la.onclick=function(){CME.listenPage()};
 var tb=document.getElementById('tatog');if(tb){var tp=function(){var on=!document.documentElement.classList.contains('no-ta');tb.setAttribute('aria-pressed',on);tb.textContent='தமிழ்: '+(on?'ON':'OFF')};tp();tb.onclick=function(){var off=document.documentElement.classList.toggle('no-ta');CME.wr('te1_ta',off?0:1);tp()}}
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.ddp a');if(a)document.querySelectorAll('.ddb[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded',false);document.getElementById(x.getAttribute('aria-controls')).hidden=true})});
 (function(){var tc=document.querySelector('.toc');if(!tc)return;var nv=document.querySelector('.nav'),un=/^unit(\d)/.exec(cur);tc.classList.add('tabs');tc.setAttribute('role','navigation');tc.setAttribute('aria-label','Sections of this page');
  if(un){var sl=document.createElement('select');sl.className='tsel';sl.setAttribute('aria-label','Go to another unit');sl.innerHTML=S.units.map(function(u){return '<option value="'+u.n+'"'+(u.n==un[1]?' selected':'')+(u.ready?'':' disabled')+'>Unit '+u.r+(u.ready?'':' (later)')+'</option>'}).join('');sl.onchange=function(){var h=location.hash,same=/^#(path|map|apply|quiz|rev|drive|vids)$/.test(h);location.href='unit'+sl.value+'.html'+(same?h:'')};tc.insertBefore(sl,tc.firstChild)}
  var L=[].slice.call(tc.querySelectorAll('a[href^="#"]')),T=L.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  L.forEach(function(a){a.addEventListener('click',function(){history.replaceState(null,'',a.getAttribute('href'))})});
  CME.tabsRefresh=function(){L=[].slice.call(tc.querySelectorAll('a[href^="#"]'));T=L.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});L.forEach(function(a){a.onclick=function(){history.replaceState(null,'',a.getAttribute('href'))}});spy()};
  function top(){var h=nv&&getComputedStyle(nv).position==='sticky'?nv.offsetHeight:0;tc.style.top=h+'px';document.documentElement.style.setProperty('--hdr',(h+tc.offsetHeight+8)+'px')}top();window.addEventListener('resize',top);
  function spy(){var y=tc.getBoundingClientRect().bottom+120,on=-1;T.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<=y)on=i});L.forEach(function(a,i){if(i===on){if(a.getAttribute('aria-current')!=='true'){a.setAttribute('aria-current','true');if(tc.scrollWidth>tc.clientWidth)tc.scrollTo({left:a.offsetLeft-40,behavior:'smooth'})}}else a.removeAttribute('aria-current')})}
  window.addEventListener('scroll',spy,{passive:true});spy()})();
 CME.vids();
 if(CME.story)CME.story();else{var ss=document.createElement('script');ss.src='story.js';ss.onload=function(){CME.story&&CME.story()};if(/unit\d\.html/.test(location.pathname))document.body.appendChild(ss)};if(/unit\d\.html/.test(location.pathname)){var pe=document.createElement('script');pe.src='poe.js';pe.onload=function(){var un=+(location.pathname.match(/unit(\d)/)||[])[1];CME.poe&&CME.poe(un);CME.vote&&CME.vote(un)};document.body.appendChild(pe)}
 var f=document.getElementById('foot');if(f)f.innerHTML='ME25401 Thermal Engineering – I (R2025) · Department of Mechanical Engineering, KCET Cuddalore · Cohort '+S.cohort+' · Updated '+S.updated+'<br>Your progress and scores stay on this device unless you choose to join the leaderboard.'
});
})();
/* In-page viewer for course files: a button with data-pv opens the file below its row; tap again or Close to hide. */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-pv]');if(!a)return;e.preventDefault();
var row=a.parentNode,box=row.nextElementSibling,id=a.getAttribute('data-pv');
if(box&&box.className==='pvbox'){if(box.getAttribute('data-id')===id){box.remove();return}box.remove()}
box=document.createElement('div');box.className='pvbox';box.setAttribute('data-id',id);
box.oncontextmenu=function(ev){ev.preventDefault()};box.innerHTML='<div class="pvbar"><b>'+a.textContent+'</b><button type="button">✕ Close</button></div><div class="pvf"><iframe src="https://drive.google.com/file/d/'+id+'/preview" loading="lazy" allow="autoplay" title="'+a.textContent+'"></iframe><span class="pvm" aria-hidden="true"></span></div>';
box.querySelector('button').onclick=function(){box.remove()};row.parentNode.insertBefore(box,row.nextSibling);box.scrollIntoView({behavior:'smooth',block:'start'})});
