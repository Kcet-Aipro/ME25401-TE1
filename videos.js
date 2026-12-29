/* ME25401 videos by session. k: core (NPTEL lecture, must watch) | opt (optional NPTEL lecture) | vis (one visual from a manufacturer or established educator) | ta (Tamil explanation).
   NPTEL links are lecture pages on nptel.ac.in (free, no login to watch).
   A = IC Engines and Gas Turbines, IIT Guwahati (112103262) · B = Thermal Engineering: Basic and Applied, IIT Guwahati (112103316)
   C = Applied Thermodynamics, IIT Madras (112106133). Drive clips: d = Drive file id ('' = not uploaded yet, hidden). */
(function(){
var Y='https://www.youtube.com/watch?v=',A='https://nptel.ac.in/courses/112103262/lesson/',B='https://nptel.ac.in/courses/112103316/lesson/',C='https://nptel.ac.in/courses/112106133/lesson/';
function a(n,id,t,m){return{k:'core',src:'NPTEL · IIT Guwahati',t:'Lec '+n+': '+t,u:A+id,m:m}}
function b(n,id,t,m){return{k:'core',src:'NPTEL · IIT Guwahati',t:'Lec '+n+': '+t,u:B+id,m:m}}
function c(id,t){return{k:'core',src:'NPTEL · IIT Madras',t:t,u:C+id,m:'lesson'}}
function o(x){x.k='opt';return x}
function v(id,t,ch,len){return{k:'vis',src:ch,t:t,u:Y+id,m:len}}
function ta(id,t,ch,len){return{k:'ta',src:ch,t:t,u:Y+id,m:len,lang:'Tamil'}}
var AU='AUmech-in-tamil (Anna Univ. syllabus)',AT='Automobile Tamil';
window.VID={
38:[v('g5ZkrcDyPYg','How an engine dynamometer works','PowerNation','4 min')],
2:[a(5,82650,'Otto, Diesel and Dual cycles','47 min'),o(c(152205,'Introduction to gas power cycles')),ta('GQc7c3mJBTE','Introduction to gas power cycles (M1.01)',AU,'11 min')],
3:[c(152207,'Carnot cycle')],
4:[a(5,82650,'Otto, Diesel and Dual cycles','47 min'),o(c(152213,'Air-standard Otto cycle')),ta('1Q9Grhielgw','Otto cycle (M1.04)',AU,'20 min')],
5:[a(6,82651,'Otto, Diesel and Dual cycles (contd.)','55 min'),o(b(51,83597,'MEP and indicator diagram','52 min')),ta('rw56urW4DFw','Otto cycle efficiency derivation (M1.05)',AU,'10 min')],
6:[a(6,82651,'Otto, Diesel and Dual cycles (contd.)','55 min'),o(c(152215,'Air-standard Diesel cycle')),ta('V06XGv53YPE','Diesel cycle (M1.13)',AU,'15 min')],
7:[a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min'),ta('vsTR6pQsdC0','Diesel cycle solved problem (M1.14)',AU,'12 min')],
8:[a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min'),o(c(152218,'Limited pressure (Dual) cycle')),ta('BZcRvMVbdJM','Dual cycle (M1.16)',AU,'11 min')],
9:[c(152218,'Limited pressure (Dual) cycle'),o(a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min')),ta('vLOHvYGEl0s','Dual cycle solved problem (M1.18)',AU,'32 min')],
10:[a(8,82653,'Comparison of cycles; actual cycles','39 min'),o(c(152220,'Comparison of Otto, Diesel and Dual cycles')),ta('0w-GTOgtZtc','Comparison of Otto, Diesel and Dual cycles (M1.23)',AU,'10 min')],
11:[c(152222,'Atkinson cycle'),v('z45fM2N-4C4','How the Atkinson cycle works','Engineering Explained','7 min')],
14:[c(152228,'Carnot vapour power cycle'),o(b(9,'l318401','Steam plant efficiency, work ratio, ideal cycle'))],
15:[b(11,'l318403','Carnot limits and the simple Rankine cycle'),o(c(152231,'Rankine cycle')),ta('Aa4Q99KnwYI','Ideal Rankine cycle (M3.34)',AU,'30 min')],
16:[b(12,'l318404','Simple Rankine cycle analysis and modifications')],
17:[c(152240,'Deviation of actual cycle from ideal cycle'),o(b(10,'l318402','Ideal cycle limits and the actual cycle'))],
18:[c(152233,'Mean temperature of heat addition'),o(c(152238,'Modified Rankine cycle'))],
19:[b(13,'l318405','Reheat cycle'),o(b(14,'l318406','Reheat cycle (contd.)')),v('yAySar5gYOk','Rankine cycle with reheat (Prof. Ron Hugo, Univ. of Calgary)','Ron Hugo','6 min'),ta('xRnAEfoYyRg','Rankine reheat cycle (M3.39)',AU,'17 min')],
20:[b(15,'l318407','Regenerative principle'),o(c(152242,'Open feed-water heater')),ta('oAGPVDR830k','Regenerative Rankine cycle (M3.40)',AU,'27 min')],
21:[b(17,'l318409','Regenerative cycle with closed feed-water heater'),o(c(152245,'Closed feed-water heater')),v('QOjcTUR_5fI','Closed feed-water heater (Prof. Ron Hugo, Univ. of Calgary)','Ron Hugo','6 min'),ta('O2QdVCef3i4','Reheat and regenerative Rankine cycle (M3.42)',AU,'9 min')],
22:[b(65,83611,'Gas turbine unit: combined cycle','55 min'),v('eeiu-wcyEbs','Flexible combined-cycle power generation','Siemens','3 min')],
25:[a(3,82648,'Classification of IC engines','44 min'),o(b(43,83589,'IC engines: classification, parts, SI and CI','42 min'))],
26:[o(a(1,82646,'Engine components, SI and CI engines','44 min')),v('ZQvfHyfgBtA','How a car engine works: parts and functions','Animagraffs','8 min')],
27:[o(a(2,82647,'Four-stroke and two-stroke engines','43 min')),v('gqK3dCpwzxE','Engines 101: the basics of how engines work','Toyota','6 min'),v('PFKppLZNVuU','Engines 101: how does a diesel engine work?','Toyota','4 min'),ta('5FRHTLcvAuc','Four-stroke SI engine (M2.13)',AU,'40 min')],
28:[o(b(44,83590,'Comparison of 2-stroke and 4-stroke engines','44 min')),v('z-7AkC3gh4w','Two-stroke engine explained','Engineering Explained','5 min'),ta('xS3-Im92Ie8','Two-stroke SI engine (M2.16)',AU,'15 min')],
29:[v('JqA5Keel6Js','Engines 101: how does a valvetrain work? (valve timing)','Toyota','5 min'),ta('CDv1n8Q7O6I','Theoretical and actual valve timing, SI (M2.15)',AU,'20 min')],
30:[a(8,82653,'Comparison of cycles; actual cycles and losses','39 min'),ta('8ak0PfaeNnY','Port timing diagram, two-stroke SI (M2.17)',AU,'12 min')],
31:[b(45,83591,'Comparison of SI and CI engines; compression ratio','48 min'),o(b(44,83590,'Comparison of 2-stroke and 4-stroke engines','44 min')),ta('nhE2OshUyzg','Four-stroke vs two-stroke engines (M2.24)',AU,'10 min')],
32:[o(a(20,82665,'Combustion in SI engines','48 min')),v('4ZysyokEU60','Knocking and pre-ignition','NGK spark plugs (Niterra)','4 min'),ta('sGP9OBu4u-M','Detonation or knocking (M2.50)',AU,'14 min')],
33:[a(21,82666,'Combustion in CI engines','60 min'),ta('vLa14k5Qo9k','Diesel knock (M2.53)',AU,'11 min')],
36:[b(52,83598,'Performance analysis parameters of IC engines','48 min'),o(a(4,82649,'Engine operating characteristics','45 min'))],
37:[b(55,83604,'Pressure–crank angle diagram; engine efficiencies','52 min'),o(a(4,82649,'Engine operating characteristics','45 min'))],
39:[b(51,83597,'MEP and indicator diagram','52 min'),o(b(55,83604,'Pressure–crank angle diagram; efficiencies','52 min')),{k:'anim',src:'Course animation',t:'Tracing the indicator diagram (p–V loop over one cycle)',u:'media/u4-indicator.mp4',m:'11 s'}],
40:[b(56,83603,'Numerical problems on engine performance','46 min'),o(a(26,82671,'Problems on IC engine','48 min'))],
41:[a(17,82662,'Engine friction, lubrication, forces on piston','67 min')],
43:[a(24,82669,'Heat transfer and energy distribution','60 min')],
42:[v('TD0lVkL_OUk','Morse test on a multi-cylinder petrol engine (lab)','SVNIT Surat, IC engines lab','10 min')],
44:[a(4,82649,'Engine operating characteristics','45 min'),ta('BTvqfWhE-4c','Performance curve: speed vs brake thermal efficiency (M2.64)',AU,'5 min')],
47:[o(a(9,82654,'Carburettor, mixture requirements','69 min')),v('toVfvRhWbj8','Transparent carburettor in slow motion','Smarter Every Day','25 min'),ta('6XcYAEIyltw','Simple carburettor (M2.27)',AU,'15 min')],
48:[o(a(22,82667,'CI engine injection system','52 min')),{k:'vis',src:'Course video',t:'Fuel injection system: pump, injector and nozzle',d:'1EBDJfrDyK1PvSswyjc1qQBQ9PGFlSJed',m:'3.5 MB'},ta('M0F7oRzyNTQ','Types of CI fuel injection systems (M2.39)',AU,'8 min')],
49:[o(a(15,82660,'Mechanical and electronic injection systems','50 min')),v('jAqC0qxIiL8','Port fuel injection (ECU-controlled)','Bosch Mobility','6 min')],
50:[o(a(14,82659,'SI engine injection systems','53 min')),v('LjJSbHxIvnM','Gasoline direct injection','Bosch Mobility','8 min'),ta('MLbY3AI1z3Q','GDI',AT,'7 min')],
51:[o(a(23,82668,'CI engine injection system (contd.)','61 min')),v('AgJRIIMdIM0','Common-rail system','Bosch Mobility','5 min'),ta('jxJAO_ZKC70','Common rail direct injection (CRDI)',AT,'6 min')],
52:[o(a(13,82658,'Ignition system; battery and magneto ignition','58 min')),v('lWyn_eV-DzM','How ignition coils work','National MagLab (Florida State Univ.)','4 min'),ta('-wge1EudcBQ','Battery (coil) ignition (M2.47)',AU,'23 min')],
53:[o(a(17,82662,'Engine friction, lubrication systems','67 min')),v('1EZVgBOKxRQ','Pressure lubrication system animation','Learn Engineering','2 min'),ta('_mRPqid15Gw','Types of lubrication systems (M2.58)',AU,'16 min')],
54:[o(a(25,82670,'Cetane and octane number; cooling systems','54 min')),v('k0ovUHEOtyE','Engine cooling system: how it works (3D)','CARinfo3d','7 min')],
55:[v('F-Iugo2lqvk','How superchargers vs turbochargers work','Animagraffs','7 min'),ta('DcDHe9-yAMQ','How a turbocharger works',AT,'8 min')],
58:[a(28,82673,'Open cycle gas turbine plant; twin shaft','41 min'),o(a(29,82674,'Closed cycle; multi-spool arrangement','41 min')),v('2Jm5RVHLlcQ','How a gas turbine works','GE Vernova','2 min')],
59:[a(31,82676,'Brayton cycle: introduction and relationships','39 min'),o(b(62,83608,'Gas turbine units and thermodynamic cycles','59 min')),ta('yeDHMGscJVA','Brayton cycle (M1.24)',AU,'10 min')],
60:[a(32,82677,'Brayton cycle: efficiency, work ratio, optimum work','41 min'),o(b(63,83609,'Gas compressor and optimum pressure ratio','63 min'))],
61:[a(35,82680,'Real Brayton cycle; solved example','47 min'),o(a(36,82681,'Solved examples for real Brayton cycle','24 min')),ta('hK1UHZE-LJI','Actual Brayton cycle (M1.25)',AU,'7 min')],
62:[a(33,82678,'Brayton cycle with heat exchanger / reheater','53 min'),ta('JigK8Uh-N8I','Brayton cycle with regeneration (M1.26)',AU,'9 min')],
63:[a(34,82679,'Brayton cycle with intercooler','33 min'),o(b(64,83610,'Compressor efficiency; intercooling','66 min'))],
64:[a(37,82682,'Propulsion systems: performance parameters','40 min'),ta('SMw_r6pcVnE','Classification of jet propulsion (M4.05)',AU,'4 min')],
65:[a(38,82683,'Basics of various aircraft engines','31 min'),v('JxkJ-FwFeVI','How jet engines work','Rolls-Royce','2 min'),ta('JLGG7V8u5Bo','Turbojet engine: construction and working (M4.15)',AU,'9 min')],
};})();
