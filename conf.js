/* C4 Confidence before the class: one tap at the start of today's session; the exit ticket asks again at the end. */
(function(){
var LV=[['😟','Lost'],['🤔','Shaky'],['🙂','Fairly sure'],['😎','Can teach it']];
function init(){var box=document.getElementById('sess');if(!box)return;var C=CME.rd('te1_conf0',{});
 box.querySelectorAll('details.s[open]').forEach(function(d){var cb=d.querySelector('[data-d]'),inn=d.querySelector('.in');if(!cb||!inn||d.querySelector('.conf0'))return;var k=cb.dataset.d,u=+((k.match(/^u(\d)/)||[])[1]);
  var w=document.createElement('div');w.className='conf0';
  function show(){var c=C[k];w.innerHTML=c?'<p><b>🎯 Before class</b> you chose '+LV[c-1][0]+' '+LV[c-1][1]+'. The exit ticket at the end asks again, so you can see how far you came.</p>':
   '<p><b>🎯 Before we start:</b> how sure are you about today\'s idea?</p><p class="gamebar">'+LV.map(function(v,i){return '<button type="button" class="btn alt" data-c="'+(i+1)+'">'+v[0]+' '+v[1]+'</button>'}).join('')+'</p>';
   w.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var c=+b.dataset.c;C[k]=c;CME.wr('te1_conf0',C);CME.act('conf0',u,k,c);show()}})}
  show();inn.insertBefore(w,inn.firstChild)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
