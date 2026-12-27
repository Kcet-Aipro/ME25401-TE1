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
   ['📘 Learn','Sessions ticked Done, with reflection',learn,C.learn,C.learn+' sessions Done in this window\'s units'],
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
 box.innerHTML='<p><span class="pill">'+L.name+'</span><span class="pill">'+x+' XP</span></p>'+h+'<p class="note">The split date '+CME.fmt(E)+' is tentative until the college calendar is out. Paper work recorded by your teacher also counts, so the register is the final word.</p>'}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
