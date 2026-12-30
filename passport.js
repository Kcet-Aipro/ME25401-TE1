/* Participation passport: 5 strands per CA window, counted on this device. The register (with your teacher's paper entries) is final. */
(function(){
function run(){var box=document.getElementById('passbox');if(!box)return;
 var C=SITE.strands||{split:'2027-02-24',habit:20,learn:8,practise:4,apply:1,team:1},E=C.split,A=CME.rd('te1_actd',{}),days=CME.rd('te1_days',[]);
 var keys=Object.keys(A).map(function(k){var p=k.split('|');return{t:p[0],u:+p[1],i:p.slice(2).join('|')}});
 function dOf(x){var m=/(\d{4}-\d{2}-\d{2})/.exec(x.i);if(m)return m[1];m=/(\d{13})$/.exec(x.i);return m?CME.ymd(new Date(+m[1])):CME.today()}
 function inW(w,d){return w===1?d<=E:d>E}
 function uW(w,u){return w===1?(u>=1&&u<=3):(u>=4&&u<=6)}
 function count(w){
  var hab=days.filter(function(d){return inW(w,d)}).length,
   learn=keys.filter(function(x){return x.t==='done'&&uW(w,x.u)}).length,
   lad=keys.filter(function(x){return x.t==='ladder'&&inW(w,dOf(x))}).length,
   mock=keys.filter(function(x){return x.t==='mock'&&inW(w,dOf(x))}).length,
   app=keys.filter(function(x){return(x.t==='apply'||x.t==='mission')&&uW(w,x.u)}).length,
   team=keys.filter(function(x){return(x.t==='boss'&&uW(w,x.u))||(x.t==='challenge'&&inW(w,dOf(x)))}).length;
  return[['🗓️ Habit','Active days on the site',hab,C.habit,'Open the site on '+C.habit+' different days'],
   ['📘 Learn','Sessions ticked Done (write your reflection too)',learn,C.learn,C.learn+' sessions Done in this window\'s units'],
   ['🪜 Practise','Exam Ladder days finished (a mock counts in full)',mock?C.practise:lad,C.practise,'Finish the daily rung on '+C.practise+' days, or take one mock test'],
   ['🏭 Apply','Apply-it task, mission or case study',app,C.apply,'Complete '+C.apply+' Apply-it task or case study'],
   ['🤝 Team','Boss Battle or class challenge',team,C.team,'Take part in '+C.team+' team challenge (your teacher may record it on paper)']]}
 var cur=CME.today()<=E?1:2,h='';
 [1,2].forEach(function(w){var S=count(w),got=S.filter(function(s){return s[2]>=s[3]}).length;
  h+='<div class="card"'+(w===cur?' style="border:2px solid var(--navy)"':'')+'><h3>CA-'+(w===1?'I (Units I–III)':'II (Units IV–VI)')+(w===cur?' <span class="pill">now</span>':'')+'</h3><p><b>'+got+' / 5 strands</b> · Part 1: '+(45+got)+' / 50 (everyone starts at 45)</p><ul class="plain" style="list-style:none;padding:0">'+
  S.map(function(s){var ok=s[2]>=s[3];return '<li style="margin:8px 0">'+(ok?'✅':'⬜')+' <b>'+s[0]+'</b> '+Math.min(s[2],s[3])+' / '+s[3]+' <span class="note">· '+(ok?s[1]:s[4])+'</span></li>'}).join('')+'</ul></div>'});
 var cg=count(cur).filter(function(s){return s[2]>=s[3]}).length,SN=CME.rd('te1_strseen',{}),sk='w'+cur;
 if(cg>(SN[sk]||0)){h='<div class="story">'+(CME.mentor?CME.mentor('cheer'):'')+'<div class="sb"><p><b>Well done!</b> You earned '+(cg-(SN[sk]||0)===1?'a new strand':'new strands')+': now '+cg+' / 5 in CA-'+(cur===1?'I':'II')+'. Small steps every day make an engineer. Keep going! 👏</p><p class="ta">சூப்பர்! ஒவ்வொரு நாளும் சின்ன சின்ன step தான் ஒரு engineer-ஐ உருவாக்கும். தொடருங்க! 👏</p></div></div>'+h;SN[sk]=cg;CME.wr('te1_strseen',SN)}
 var x=CME.xp(),L=CME.level(x);
var G='<div class="card guide" id="full"><div class="story">'+(CME.mentor?CME.mentor('encourage'):'')+'<div class="sb"><h3>🎯 How to earn full assignment marks (50 / 50)</h3><p>Everyone starts at <b>45</b>. Each strand below adds <b>1 mark</b>, up to 50, in each CA window. Marks come from taking part, not from scores.</p><ol class="steps">'
 +'<li><b>Every day, about 15 minutes:</b> open the site and do one ✅ Core session (sketch, worked example), then tick <b>Done</b> with a short reflection. <span class="note">→ 🗓️ Habit (20 days) and 📘 Learn (8 sessions)</span></li>'
 +'<li><b>Twice a week:</b> finish the daily rung on the <a href="ladder.html">Exam Ladder</a>, or take one <a href="mock.html">mock test</a>. <span class="note">→ 🪜 Practise (4 days)</span></li>'
 +'<li><b>Once in each unit:</b> one Apply-it problem set, mission, case study or the depot story (Practise menu). <span class="note">→ 🏭 Apply</span></li>'
 +'<li><b>With your team:</b> a Boss Battle, the jigsaw expert check, the role-play or a class challenge (Team menu). <span class="note">→ 🤝 Team</span></li>'
 +'<li><b>Every Monday:</b> look at this page. Each ✅ below is one mark. Do the missing strand first.</li></ol>'
 +'<p class="note">Join once (Orientation, step 7) and keep using the same phone and browser. Go online at least once a day so your work reaches the class register. New phone or cleared browser: join again. No phone or internet: tell your teacher; paper work is entered in the register.</p>'
 +'<p class="ta">தினமும் 15 நிமிடம் Core + Done, வாரம் இரண்டு முறை Exam Ladder, ஒவ்வொரு unit-லும் ஒரு Apply, team-ஓட ஒரு challenge: இதுவே 50 / 50-க்கு வழி.</p></div></div></div>';
 box.innerHTML='<p><span class="pill">'+L.name+'</span><span class="pill">'+x+' XP</span></p>'+G+h+'<p class="note">The split date '+CME.fmt(E)+' is tentative until the college calendar is out. Paper work recorded by your teacher also counts, so the register is the final word.</p>'}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
