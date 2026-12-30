/* "You asked" — faculty replies to the latest "still unclear" exit-ticket points. Curated by the faculty; no student names. */
window.ASKED={
1:{d:'30 Dec 2026',L:[
 {q:'How do I draw the p–v diagram for a cycle?',a:'Start at state 1 (bottom right). Compression 1→2 goes up and left on a curve. Heat addition is a straight line: vertical for constant volume (Otto), horizontal for constant pressure (Diesel). Expansion comes down and right on a curve, then a vertical line closes the cycle back to 1. Draw the axes first, then the states, then join them.'},
 {q:'How do I find the temperature after isentropic expansion?',a:'Use the volume ratio of that process. For Otto, T<sub>4</sub> = T<sub>3</sub>/r<sub>k</sub><sup>γ−1</sup>. For Diesel, T<sub>4</sub> = T<sub>3</sub>(r<sub>c</sub>/r<sub>k</sub>)<sup>γ−1</sup>. Check: T<sub>4</sub> must be lower than T<sub>3</sub> and higher than T<sub>1</sub>.'},
 {q:'What exactly happens in process 2–3?',a:'Process 2–3 is heat addition, when the fuel burns. In Otto it is at constant volume: the piston has no time to move, so pressure shoots up. In Diesel it is at constant pressure: fuel burns while the piston moves down, so volume grows by r<sub>c</sub>. Q<sub>s</sub> = c<sub>v</sub>(T<sub>3</sub> − T<sub>2</sub>) or c<sub>p</sub>(T<sub>3</sub> − T<sub>2</sub>).'}
]}};
(function(){function init(){var p=document.getElementById('path'),u=window.UN||(+((location.pathname.match(/unit(\d)/)||[])[1])),A=window.ASKED&&window.ASKED[u];if(!p||!A||!A.L.length)return;
 var d=document.createElement('div');d.className='asked';d.innerHTML='<h3>💬 You asked <small>(exit tickets up to '+A.d+')</small></h3>'+A.L.map(function(x){return '<details><summary>'+x.q+'</summary><p>'+x.a+'</p></details>'}).join('')+'<p class="note">Still unclear? Write it in today\'s exit ticket. Replies come here.</p>';
 var h=p.querySelector('h2');h.parentNode.insertBefore(d,h.nextSibling)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
