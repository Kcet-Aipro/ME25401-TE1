/* Predict-Observe-Explain on the simulators, and a Class vote for the projector (peer instruction).
   Predictions stay on the phone; nothing is sent except a 'pred' activity tick. */
(function(){
var POE={
1:{anim:[['Switch the animation from Otto to Diesel (same r_k = 8, same heat added). Which shows the higher efficiency?',['Otto','Diesel','Both the same'],0,'For the same compression ratio and heat added, Otto rejects the least heat, so it is the most efficient.'],
 ['In "Compare Otto, Dual, Diesel", which loop encloses the largest p–v area (net work) for the same heat added?',['Otto','Dual','Diesel'],0,'Same heat in and the highest efficiency means the most work: the Otto loop is the largest.']]},
2:{anim:[['Move from "Rankine, dry saturated (15 bar)" to "Rankine, superheated (60 bar, 500 °C)". The cycle efficiency will',['rise','fall','stay the same'],0,'Higher pressure and superheat raise the mean temperature of heat addition, so efficiency rises.'],
 ['Pick "Reheat (150 bar, 550 °C; 40 bar)". Compared with expanding straight from 150 bar to the condenser, the steam at turbine exit is',['drier','wetter','the same'],0,'Reheating moves the second expansion to the right on the T–s diagram, so the exit steam is drier.']]},
3:{anim:[['In the four-stroke engine, how many crank revolutions pass between one power stroke and the next?',['1','2','4'],1,'Four strokes take two revolutions, so there is one power stroke every two revolutions.'],
 ['In the two-stroke engine, as the piston moves down, which port opens first?',['exhaust port','transfer port','both together'],0,'The exhaust port opens first so the pressure drops before fresh charge enters through the transfer port.']]},
4:{bed:[['At constant speed, you raise the dead load W. The brake power will',['rise','fall','stay the same'],0,'BP = (W − S)πDN/60; a larger net load at the same speed gives more brake power.'],
 ['Take readings from light load to full load. The brake specific fuel consumption will',['keep rising','fall, then level off near full load','stay constant'],1,'At light load friction wastes much of the fuel; bsfc falls as load rises and is lowest near three-quarter to full load.']]},
5:{carb:[['Open the throttle further (lower throat pressure, more air). The A/F ratio from this simple carburettor becomes',['richer (lower A/F)','leaner (higher A/F)','unchanged'],0,'Fuel flow rises faster than air flow in a simple carburettor, so the mixture gets richer: that is why compensating devices are needed.']],
 boost:[['Raise the boost from 1.0 to 1.8 bar with the intercooler OFF. Power rises',['exactly in proportion to boost','less than in proportion','more than in proportion'],1,'Compression heats the air, so its density rises less than the pressure; power rises less than in proportion.'],
 ['Now switch the intercooler ON at the same boost. Power will',['rise','fall','stay the same'],0,'Cooler air is denser, so more air (and fuel) fits in each cycle.']]},
6:{brayton:[['Set r_p = 16 and switch on the regenerator. The efficiency will',['always rise','may fall at high pressure ratio','not change'],1,'If the compressor exit is hotter than the turbine exhaust, the regenerator would heat the exhaust instead: it helps only at lower pressure ratios.'],
 ['Raise T max at the same pressure ratio. The net work will',['rise','fall','stay the same'],0,'A hotter turbine inlet gives more turbine work while the compressor work is unchanged.']],
 jet:[['Raise the bypass ratio from 0 to 5 with the same core. The propulsive efficiency will',['rise','fall','stay the same'],0,'Moving more air at a lower jet speed brings the jet speed closer to flight speed: η_p = 2u/(u + u_jet) rises.'],
 ['At the same flight speed, raise the jet speed. Thrust rises, but the propulsive efficiency',['rises','falls','stays the same'],1,'A faster jet wastes more kinetic energy behind the aircraft, so η_p falls.']]}};
function box(un,sec,L){var P=CME.rd('te1_pred',{});
 return '<div class="poe"><p><b>🔮 Predict, then watch</b> <span class="tag">⭐ Stretch</span> <span class="note">Commit to an answer before you move the controls; then check it on the simulator and explain why.</span></p>'+L.map(function(q,j){var k=un+sec+j,d=P[k];
  return '<div class="pred" data-k="'+k+'" data-j="'+j+'"><p>'+CME.esc(q[0])+' …</p><p class="opts">'+q[1].map(function(o,i){return '<button type="button" class="btn alt'+(d!=null&&i===q[2]?' ok':'')+'" data-i="'+i+'"'+(d!=null?' disabled':'')+'>'+CME.esc(o)+'</button>'}).join(' ')+'</p><p class="why"'+(d==null?' hidden':'')+'>'+(d!=null?(d===q[2]?'✅ ':'💡 ')+CME.esc(q[3]):'')+'</p></div>'}).join('')+'</div>'}
CME.poe=function(un){var U=POE[un];if(!U)return;Object.keys(U).forEach(function(sec){var s=document.getElementById(sec);if(!s)return;var h=s.querySelector('h2');if(!h)return;
 h.insertAdjacentHTML('afterend',box(un,sec,U[sec]));
 s.querySelectorAll('.poe .pred button').forEach(function(b){b.onclick=function(){var w=b.closest('.pred'),q=U[sec][+w.dataset.j],i=+b.dataset.i,P=CME.rd('te1_pred',{});P[w.dataset.k]=i;CME.wr('te1_pred',P);
  w.querySelectorAll('button').forEach(function(x){x.disabled=true;if(+x.dataset.i===q[2])x.classList.add('ok')});var y=w.querySelector('.why');y.hidden=false;y.textContent=(i===q[2]?'✅ Right. ':'💡 Not quite. ')+q[3];if(CME.act)CME.act('pred',un,w.dataset.k,1)}})})};

/* Class vote (projector, teacher-run): students show 1–4 fingers; the teacher may tap + to count hands.
   Vote, talk to your neighbour, vote again, reveal with a before/after chart. Counts stay on this PC only. */
CME.vote=function(un){var qz=document.getElementById('quiz');if(!qz||!window.matchMedia('(min-width:700px)').matches)return;var h=qz.querySelector('h2');if(!h)return;
 h.insertAdjacentHTML('beforeend',' <button type="button" class="btn alt" id="cvote" style="font-size:.6em;vertical-align:middle" title="For the projector: run a peer-instruction vote with the class">🙋 Class vote</button>');
 var Q=CME.QZ(un),RMs=['','I','II','III','IV','V','VI'],T=CME.today(),L=SCHEDULE.filter(function(x){return x.u===RMs[un]&&x.t==='Lecture'}),taught=0;L.forEach(function(x,i){if(x.d<=T)taught=i+1});
 var pool=Q.map(function(q,i){return i}).filter(function(i){var n=+String(Q[i].s||'').replace(/\D/g,'');return !taught||n<=taught});if(!pool.length)pool=Q.map(function(q,i){return i});
 var ov,st=0,qi=-1,tm=null,V=[[],[]];
 function pct(v,a){var t=v.reduce(function(x,y){return x+y},0);return t?Math.round(100*(v[a]||0)/t):null}
 function draw(){var q=Q[qi],steps=['Vote 1: students show 1–4 fingers','Talk to your neighbour (1 minute)','Vote 2: show 1–4 fingers again','Answer'],vs=st===0?0:st===2?1:-1;
  var opts=q.o.map(function(o,i){var c=vs>=0?' <span class="cvc"><button type="button" class="btn alt cvm" data-i="'+i+'" aria-label="minus one">−</button> <b>'+(V[vs][i]||0)+'</b> <button type="button" class="btn alt cvp" data-i="'+i+'" aria-label="plus one">+</button></span>':'';
   return '<li class="'+(st===3&&i===q.a?'ok':'')+'"><span><b>'+(i+1)+'.</b> '+CME.esc(o)+'</span>'+c+'</li>'}).join('');
  var chart='';if(st===3){var p1=pct(V[0],q.a),p2=pct(V[1],q.a);
   chart=(p1==null&&p2==null)?'<p class="note">No counts entered. Next time, tap + beside each choice while hands are up to see the before/after change.</p>'
    :'<div class="cvch">'+[['Vote 1',p1],['Vote 2',p2]].map(function(r){return '<p><b>'+r[0]+'</b> <span class="cvbar"><span style="width:'+(r[1]||0)+'%"></span></span> '+(r[1]==null?'not counted':r[1]+' % correct')+'</p>'}).join('')+(p1!=null&&p2!=null?'<p class="note">'+(p2>p1?'⬆️ Discussion helped: +'+(p2-p1)+' points.':p2===p1?'No change: explain the idea once more.':'⬇️ Fewer correct after discussion: re-teach this idea next class.')+'</p>':'')+'</div>'}
  ov.innerHTML='<div class="cvb">'+(st===0?'<p class="cvtip">📽️ <b>For the projector.</b> Students do not click: they show 1–4 fingers. Tap + to count hands if you wish (optional), then press Next step, → or Space. The timer is only a guide.</p>':'')
   +'<p class="note">Class vote · Unit '+RMs[un]+' · step '+(st+1)+' of 4: <b>'+steps[st]+'</b> <span id="cvt"></span></p><h2>'+CME.esc(q.q)+'</h2><ol class="cvo">'+opts+'</ol>'
   +(st===3?'<p class="why">✅ '+CME.esc(q.w[q.a])+'</p>'+chart:'')+'<p class="gamebar"><button type="button" class="btn" id="cvn">'+(st<3?'Next step ▶':'Next question ↻')+'</button> <button type="button" class="btn alt" id="cvq"'+(st===3?' hidden':'')+'>Skip question</button> <button type="button" class="btn alt" id="cvx">Close (Esc)</button></p></div>';
  ov.querySelector('#cvn').onclick=next;ov.querySelector('#cvq').onclick=newq;ov.querySelector('#cvx').onclick=close;
  ov.querySelectorAll('.cvp,.cvm').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;V[vs][i]=Math.max(0,(V[vs][i]||0)+(b.classList.contains('cvp')?1:-1));var keep=ov.querySelector('#cvt').textContent;clearInterval(tm);draw2(keep)}});
  clearInterval(tm);var secs=st===1?60:st===0||st===2?30:0,el=ov.querySelector('#cvt');if(secs)run(el,secs)}
 function run(el,secs){el.textContent='· ⏱ '+secs+' s';tm=setInterval(function(){secs--;el.textContent=secs>0?'· ⏱ '+secs+' s':'· ⏱ time';if(secs<=0)clearInterval(tm)},1000)}
 function draw2(keep){var m=/(\d+) s/.exec(keep||'');draw();clearInterval(tm);var el=ov.querySelector('#cvt');if(m)run(el,+m[1]);else el.textContent=keep||''}
 function newq(){qi=pool[Math.floor(Math.random()*pool.length)];st=0;V=[[],[]];draw()}
 function next(){if(st<3){st++;draw()}else newq()}
 function close(){clearInterval(tm);ov.remove();ov=null;document.removeEventListener('keydown',key)}
 function key(e){if(e.key==='Escape')close();else if(e.key===' '||e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='n'||e.key==='N')newq()}
 document.getElementById('cvote').onclick=function(){ov=document.createElement('div');ov.className='cvote';document.body.appendChild(ov);document.addEventListener('keydown',key);newq()}};
})();
