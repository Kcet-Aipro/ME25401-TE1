/* C6 "3 things to know": the three must-know ideas of each unit, with the CO. [English, Thanglish, CO] */
window.KEY3={
1:[['The efficiency of an air-standard cycle depends on its ratios (r_k, r_c, α), not on the size of the engine. Otto: η = 1 − 1/r_k<sup>γ−1</sup>.','Efficiency ratio-களைப் பொறுத்தது; engine size-ஐப் பொறுத்தது அல்ல.','CO1'],
 ['Solve any cycle state by state: T after compression, T after heat addition, T after expansion; then Q_r, W_net = Q_s − Q_r, η and p_m.','ஒவ்வொரு state-லும் T கண்டுபிடி; பிறகு Q, W, η, p_m.','CO2'],
 ['For the same r_k and the same Q_s, η of Otto > Dual > Diesel. For the same peak pressure the order reverses, so diesel engines work at a higher r_k.','Same r_k-ல் Otto-க்கு அதிக η; same peak pressure-ல் Diesel-க்கு அதிக η.','CO3']],
2:[['The Rankine cycle has four parts: pump, boiler, turbine and condenser. Read h and s from the steam tables or the Mollier chart.','Rankine cycle = pump, boiler, turbine, condenser; h, s steam table-ல் பார்.','CO1'],
 ['η = W_net/Q_s, where W_net = W_T − W_P. W_T is the enthalpy drop in the turbine; W_P = v_f × (pressure rise) is very small.','η = W_net / Q_s; W_P மிகச் சிறியது.','CO2'],
 ['Raise η with higher boiler pressure and temperature, lower condenser pressure, reheat (it also keeps the turbine exhaust dry) and regeneration (feed-water heaters). A combined cycle uses gas-turbine exhaust to make steam.','Reheat, regeneration, combined cycle — மூன்றும் η-வை உயர்த்தும் வழிகள்.','CO3']],
3:[['A four-stroke engine gives one power stroke every two revolutions; a two-stroke engine gives one every revolution, using ports instead of valves.','4-stroke: இரண்டு சுற்றுக்கு ஒரு power stroke; 2-stroke: ஒவ்வொரு சுற்றுக்கும் ஒன்று.','CO1'],
 ['In the actual valve timing diagram, valves open early and close late (lead, lag and overlap) so the cylinder fills and empties better at high speed.','Valve முன்னதாகத் திறந்து, தாமதமாக மூடும்; அதனால் cylinder நன்றாக நிரம்பும்.','CO1'],
 ['SI knock (detonation) happens at the end of combustion, when the last unburnt charge self-ignites. CI knock happens at the start, when too much fuel collects during the delay period.','SI knock: combustion முடிவில்; CI knock: delay period-ல் சேர்ந்த fuel-ஆல் தொடக்கத்தில்.','CO3']],
4:[['Power chain: fuel energy → indicated power → brake power. Mechanical efficiency η_m = BP/IP; brake power BP = 2πNT/60000 kW (N in rpm, T in N·m).','Fuel → IP → BP; η_m = BP / IP.','CO4'],
 ['The Morse test finds the indicated power of a multi-cylinder engine by cutting off one cylinder at a time and measuring the drop in brake power.','Morse test: ஒவ்வொரு cylinder-ஐயும் cut-off செய்து IP கண்டுபிடி.','CO4'],
 ['The heat balance sheet shows where the fuel energy goes: brake power, cooling water, exhaust gases and unaccounted losses.','Heat balance: fuel energy எங்கே போகிறது என்று காட்டும் கணக்கு.','CO4']],
5:[['The simple carburettor mixes air and fuel by venturi suction. MPFI, GDI and CRDI inject a measured quantity of fuel under electronic control, for better economy and lower emissions.','Carburettor: venturi suction; MPFI, GDI, CRDI: electronic control-ல் சரியான அளவு fuel.','CO4'],
 ['The ignition system raises the battery voltage to a very high voltage so the spark plug can fire at the right crank angle.','Ignition: battery voltage-ஐ மிக உயர்ந்த voltage ஆக்கி spark கொடுக்கிறது.','CO4'],
 ['Cooling and lubrication keep parts at a safe temperature and reduce friction and wear. Supercharging and turbocharging push more air into the cylinder to get more power from the same engine.','Cooling, lubrication: பாதுகாப்பு; supercharging, turbocharging: அதிக air, அதிக power.','CO4']],
6:[['The ideal Brayton cycle (compressor, combustion chamber, turbine) has η = 1 − 1/r_p<sup>(γ−1)/γ</sup>; it depends only on the pressure ratio.','Brayton η, pressure ratio r_p-ஐ மட்டும் பொறுத்தது.','CO1'],
 ['The compressor uses a large part of the turbine work, so the work ratio is small. Net work is greatest at an optimum r_p; regeneration, intercooling and reheat improve the cycle.','Compressor turbine work-ல் பெரும் பகுதியை எடுக்கிறது; regeneration, intercooling, reheat மேம்படுத்தும்.','CO3'],
 ['A jet engine turns gas energy into thrust: F = ṁ(V_j − V_a). Turbojet, turbofan and turboprop differ in how they share the energy between the jet and a fan or propeller.','Jet engine: gas energy → thrust; turbojet, turbofan, turboprop வேறுபாடு.','CO3']]};
(function(){function init(){var p=document.getElementById('path'),u=+((location.pathname.match(/unit(\d)/)||[])[1]),K=window.KEY3&&window.KEY3[u];if(!p||!K)return;
 var f=function(t){return CME.esc(t).replace(/&lt;(\/?sup)>/g,'<$1>').replace(/([ηvVp])_([mfja])\b/g,'$1<sub>$2</sub>')};
 var s=document.createElement('section');s.className='blk key3';s.id='key3';
 s.innerHTML='<h2>⭐ 3 things to know</h2><p class="note">If you remember only three things from this unit, remember these.</p><ol>'+K.map(function(k){return '<li><span class="cop">'+k[2]+'</span> '+f(k[0])+'<p class="ta">'+CME.esc(k[1])+'</p></li>'}).join('')+'</ol>';
 p.parentNode.insertBefore(s,p)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
