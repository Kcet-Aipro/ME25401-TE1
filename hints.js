/* Hint ladder for "Apply it": open the worked solution one step at a time. Each unit page sets window.APPLY_STEPS() to return its steps. */
(function(){
function init(){var n=document.getElementById('gnew'),c=document.getElementById('gchk'),r=document.getElementById('gres');if(!n||!c||!r||typeof window.APPLY_STEPS!=='function')return;
 var b=document.createElement('button');b.type='button';b.className='btn alt';b.id='ghintb';b.textContent='💡 Show next step';c.parentNode.insertBefore(b,c.nextSibling);
 var w=document.createElement('div');w.className='hintbox';w.innerHTML='<p class="note">Stuck? Open one step at a time. Before you open the next step, try it on paper yourself.</p><ol></ol>';w.hidden=true;r.parentNode.insertBefore(w,r);
 var ol=w.querySelector('ol'),i=0,S=[];
 function reset(){S=[];i=0;ol.innerHTML='';w.hidden=true;b.disabled=false;b.textContent='💡 Show next step'}
 n.addEventListener('click',function(){setTimeout(reset,0)});
 c.addEventListener('click',function(){w.hidden=true;b.disabled=true});
 b.onclick=function(){if(!i){S=window.APPLY_STEPS()||[];if(!S.length){CME.toast('Press New problem first.');return}}
  if(i<S.length){var li=document.createElement('li');li.innerHTML=S[i];ol.appendChild(li);w.hidden=false;i++;
   b.textContent=i<S.length?'💡 Next step ('+(i+1)+' of '+S.length+')':'✔ All steps shown';b.disabled=i>=S.length}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
