/* Starter quiz: 10 prerequisite questions (thermodynamics basics), no marks. Shown on the Orientation page. */
(function(){
var Q=[
['For a closed system, the first law is','Q − W = ΔU',['Q − W = ΔU','Q + W = ΔH','Q = W always'],'Heat in minus work out equals the change in internal energy.'],
['An adiabatic turbine, neglecting kinetic and potential energy: the work per kg is','h₁ − h₂',['h₁ − h₂','u₁ − u₂','p₁v₁ − p₂v₂'],'Steady-flow energy equation with q = 0: w = h₁ − h₂.'],
['For air, c_p = 1.005 and c_v = 0.718 kJ/kg K. The gas constant R is','0.287 kJ/kg K',['0.287 kJ/kg K','1.723 kJ/kg K','1.4 kJ/kg K'],'R = c_p − c_v = 0.287 kJ/kg K.'],
['γ for air (c_p / c_v) is about','1.4',['1.4','0.4','1.67'],'1.005 / 0.718 = 1.4. (1.67 is for a monatomic gas such as helium.)'],
['Air at 300 K is compressed isentropically through a pressure ratio of 8 (γ = 1.4). The final temperature is about','543 K',['543 K','689 K','2400 K'],'T₂ = T₁ (p₂/p₁)^((γ−1)/γ) = 300 × 8^0.286 = 543 K. 689 K is for a volume ratio of 8.'],
['Air at 300 K is compressed isentropically through a volume ratio of 8. The final temperature is about','689 K',['689 K','543 K','390 K'],'T₂ = T₁ (V₁/V₂)^(γ−1) = 300 × 8^0.4 = 689 K.'],
['The highest possible efficiency of an engine working between 1000 K and 300 K is','70 %',['70 %','30 %','100 %'],'Carnot: η = 1 − T_L/T_H = 1 − 300/1000 = 0.70.'],
['Wet steam: h_f = 191.8 and h_fg = 2392.8 kJ/kg, dryness 0.9. Its enthalpy is about','2345 kJ/kg',['2345 kJ/kg','2584 kJ/kg','2153 kJ/kg'],'h = h_f + x h_fg = 191.8 + 0.9 × 2392.8 = 2345 kJ/kg.'],
['1 bar is equal to','100 kPa',['100 kPa','1000 kPa','10 kPa'],'1 bar = 10⁵ Pa = 100 kPa. Always convert bar to kPa before using v Δp or pV.'],
['In a reversible adiabatic (isentropic) process the entropy','stays constant',['stays constant','always increases','always decreases'],'Reversible and no heat transfer: ds = δq/T = 0.']];
function mix(a,i){var k=(i*2+1)%a.length;return a.slice(k).concat(a.slice(0,k))}
CME.starter=function(){var host=document.getElementById('start');if(!host)return;var S=CME.rd('te1_start',null);
 function draw(){var A={},h='<p class="note">10 quick questions on what you already need from earlier semesters. No marks; it shows you where to revise first.</p>';
  h+=Q.map(function(q,i){return '<div class="sq" data-i="'+i+'"><p><b>'+(i+1)+'.</b> '+CME.esc(q[0])+' …</p><p class="opts">'+mix(q[2],i).map(function(o){return '<button type="button" class="btn alt">'+CME.esc(o)+'</button>'}).join(' ')+'</p><p class="why" hidden></p></div>'}).join('')+'<p id="sres" class="why" hidden></p>';
  host.innerHTML=h;
  host.querySelectorAll('.sq').forEach(function(d){var i=+d.dataset.i,q=Q[i];d.querySelectorAll('button').forEach(function(b){b.onclick=function(){var ok=b.textContent===q[1];A[i]=ok;d.querySelectorAll('button').forEach(function(x){x.disabled=true;if(x.textContent===q[1])x.classList.add('ok')});var w=d.querySelector('.why');w.hidden=false;w.textContent=(ok?'✅ ':'💡 ')+q[3];
   if(Object.keys(A).length===Q.length){var n=Object.values(A).filter(Boolean).length;CME.wr('te1_start',{n:n,d:CME.today()});if(CME.act)CME.act('starter',0,'s'+n,1);res(n)}}})})}
 function res(n){var r=document.getElementById('sres')||host.appendChild(document.createElement('p'));r.id='sres';r.className='why';r.hidden=false;
  r.innerHTML=(CME.mentor?'<span style="float:left;margin:0 8px 0 0">'+CME.mentor(n>=8?'cheer':n>=5?'smile':'encourage')+'</span>':'')+'<b>You scored '+n+' / 10.</b> '+(n>=8?'🌟 Strong start. You are ready for Unit I.':n>=5?'👍 Good base. Revise the ones marked 💡 before the first class: the Q&A book’s “Before you start” page has them all.':'🌱 No worry: everyone starts somewhere. Revise the 💡 ones with the “Before you start” page of the Q&A book, then try again.')+' <button type="button" class="btn alt" id="sagain">Try again</button>';
  document.getElementById('sagain').onclick=draw}
 if(S){host.innerHTML='<p class="why">Last try ('+CME.esc(CME.fmt(S.d))+'): <b>'+S.n+' / 10</b>. <button type="button" class="btn alt" id="sagain">Take it again</button></p>';document.getElementById('sagain').onclick=draw}else draw()};
})();
