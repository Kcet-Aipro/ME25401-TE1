/* My record: the student's own attendance and marks from the class register, behind a 4-digit PIN.
   The PIN is never stored on the phone; the reply is shown once and not saved. */
(function(){
CME.myrec=function(){var box=document.getElementById('recbox');if(!box)return;if(!SITE.myRecord){var sec=document.getElementById('rec');if(sec)sec.hidden=true;return}var p=CME.prof();
 if(!p.reg){box.innerHTML='<p class="note">Join the class register first (Orientation, step 7). Then enter the PIN your faculty gave you on paper.</p>';return}
 box.innerHTML='<p>Register number ending …'+CME.esc(p.reg.slice(-3))+'</p><p class="gamebar"><label>PIN <input id="rpin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" style="width:6em"></label> <button type="button" class="btn" id="rgo">Show my record</button></p><div id="rout"></div>';
 var out=document.getElementById('rout'),go=document.getElementById('rgo'),pin=document.getElementById('rpin');
 function row(x){var v=x[1];return '<tr><td>'+CME.esc(x[0])+'</td><td>'+(v===''?'<span class="note">not yet entered</span>':'<b>'+CME.esc(v)+'</b> / '+x[2])+'</td></tr>'}
 go.onclick=function(){var v=pin.value.trim();if(!/^\d{4}$/.test(v)){out.innerHTML='<p class="why">Enter the 4-digit PIN.</p>';return}
  go.disabled=true;out.innerHTML='<p class="note">Checking…</p>';
  CME.api('me',{pin:v}).then(function(r){go.disabled=false;pin.value='';
   if(!r||!r.ok){var m={pin:'That PIN is not right.'+(r&&r.left!=null?' '+r.left+' tries left this hour.':''),locked:'Too many wrong PINs. Try again after one hour, or ask your faculty.',nopin:'No PIN has been issued to you yet. Ask your faculty.'};out.innerHTML='<p class="why">💡 '+CME.esc(m[r&&r.error]||CME.apiMsg(r&&r.error))+'</p>';return}
   var a=r.att,h='';
   if(a){var pc=parseFloat(a.pct)||0;h+='<h3>🗓️ Attendance</h3><div class="tw"><table class="st"><tr><td>Up to the CA-I split</td><td><b>'+CME.esc(a.presI)+'</b> of '+CME.esc(a.heldI)+' ('+CME.esc(a.pctI)+')</td></tr><tr><td>Whole course so far</td><td><b>'+CME.esc(a.pres)+'</b> of '+CME.esc(a.held)+' ('+CME.esc(a.pct)+')</td></tr></table></div>'
    +'<p class="'+(pc<80?'why':'note')+'">'+(pc<80?'⚠️ Below 80 %. You need at least 80 % overall to write the end-semester exam. Talk to your faculty this week.':'✅ Above 80 %. Keep it up.')+'</p>'
    +(a.missed&&a.missed.length?'<p class="note">Sessions marked absent: '+a.missed.map(CME.esc).join('; ')+'. Catch up on the session cards of those days.</p>':'')}
   h+='<h3>📝 Tests</h3><div class="tw"><table class="st">'+r.marks.map(row).join('')+'</table></div><h3>📊 Continuous assessment</h3><div class="tw"><table class="st">'+r.ca.map(row).join('')+'</table></div>'
    +'<p class="note">These are the marks entered so far in the class register. If something looks wrong, show this screen to your faculty. Nothing here is saved on your phone.</p>';
   out.innerHTML=h;if(CME.act)CME.act('record',0,'view',1)})}};
})();
