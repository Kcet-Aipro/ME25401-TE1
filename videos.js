/* ME25401 videos by session. k: core (must watch) | opt (optional) | drive (faculty clip on Drive).
   NPTEL links are lecture pages on nptel.ac.in (free, no login to watch).
   A = IC Engines and Gas Turbines, IIT Guwahati (112103262) · B = Thermal Engineering: Basic and Applied, IIT Guwahati (112103316)
   C = Applied Thermodynamics, IIT Madras (112106133). Drive clips: d = Drive file id ('' = not uploaded yet, hidden). */
(function(){
var A='https://nptel.ac.in/courses/112103262/lesson/',B='https://nptel.ac.in/courses/112103316/lesson/',C='https://nptel.ac.in/courses/112106133/lesson/';
function a(n,id,t,m){return{k:'core',src:'NPTEL · IIT Guwahati',t:'Lec '+n+': '+t,u:A+id,m:m}}
function b(n,id,t,m){return{k:'core',src:'NPTEL · IIT Guwahati',t:'Lec '+n+': '+t,u:B+id,m:m}}
function c(id,t){return{k:'core',src:'NPTEL · IIT Madras',t:t,u:C+id,m:'lesson'}}
function o(x){x.k='opt';return x}
function d(t,lang){return{k:'drive',src:'Faculty clip',t:t,d:'',lang:lang||'English'}}
window.VID={
2:[a(5,82650,'Otto, Diesel and Dual cycles','47 min'),o(c(152205,'Introduction to gas power cycles')),d('S02 Thermodynamic cycles')],
3:[c(152207,'Carnot cycle'),d('S03 Heat engines and second law')],
4:[a(5,82650,'Otto, Diesel and Dual cycles','47 min'),o(c(152213,'Air-standard Otto cycle'))],
5:[a(6,82651,'Otto, Diesel and Dual cycles (contd.)','55 min'),o(b(51,83597,'MEP and indicator diagram','52 min'))],
6:[a(6,82651,'Otto, Diesel and Dual cycles (contd.)','55 min'),o(c(152215,'Air-standard Diesel cycle'))],
7:[a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min')],
8:[a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min'),o(c(152218,'Limited pressure (Dual) cycle'))],
9:[c(152218,'Limited pressure (Dual) cycle'),o(a(7,82652,'Otto, Diesel and Dual cycles (contd.)','60 min'))],
10:[a(8,82653,'Comparison of cycles; actual cycles','39 min'),o(c(152220,'Comparison of Otto, Diesel and Dual cycles'))],
11:[c(152222,'Atkinson cycle')],
14:[c(152228,'Carnot vapour power cycle'),o(b(9,'l318401','Steam plant efficiency, work ratio, ideal cycle'))],
15:[b(11,'l318403','Carnot limits and the simple Rankine cycle'),o(c(152231,'Rankine cycle'))],
16:[b(12,'l318404','Simple Rankine cycle analysis and modifications'),o(c(152236,'Capacity of steam power plant'))],
17:[c(152240,'Deviation of actual cycle from ideal cycle'),o(b(10,'l318402','Ideal cycle limits and the actual cycle'))],
18:[c(152233,'Mean temperature of heat addition'),o(c(152238,'Modified Rankine cycle'))],
19:[b(13,'l318405','Reheat cycle'),o(b(14,'l318406','Reheat cycle (contd.)'))],
20:[b(15,'l318407','Regenerative principle'),o(c(152242,'Open feed-water heater'))],
21:[b(17,'l318409','Regenerative cycle with closed feed-water heater'),o(c(152245,'Closed feed-water heater'))],
22:[b(65,83611,'Gas turbine unit: combined cycle','55 min'),d('S22 Combined cycle gas turbine')],
25:[a(3,82648,'Classification of IC engines','44 min'),o(b(43,83589,'IC engines: classification, parts, SI and CI','42 min'))],
26:[d('S26 Engine components 3D'),o(a(1,82646,'Engine components, SI and CI engines','44 min'))],
27:[d('S27 Four-stroke engine animation'),d('S27 IC engine working principle'),d('S27 Diesel engine how it works'),o(a(2,82647,'Four-stroke and two-stroke engines','43 min'))],
28:[d('S28 Two-stroke engine animation'),d('S28 Marine two-stroke diesel K98MC'),o(b(44,83590,'Comparison of 2-stroke and 4-stroke engines','44 min'))],
29:[d('S29 Valve timing diagram animation'),d('S29 Setting engine valve timing'),d('S29 Diesel valve timing diagram')],
30:[a(8,82653,'Comparison of cycles; actual cycles and losses','39 min')],
31:[b(45,83591,'Comparison of SI and CI engines; compression ratio','48 min'),o(b(44,83590,'Comparison of 2-stroke and 4-stroke engines','44 min'))],
32:[d('S32 Stages of combustion SI'),d('S32 Flame propagation SI'),d('S32 Knocking and pre-ignition'),d('S32 Preignition and detonation'),d('S32 Detonation (Tamil)','Tamil'),d('S32 Knocking effects and factors (Tamil)','Tamil'),d('S32 Pre-ignition (Tamil)','Tamil'),d('S32 Engine knock sound (Tamil)','Tamil'),o(a(20,82665,'Combustion in SI engines','48 min'))],
33:[a(21,82666,'Combustion in CI engines','60 min'),d('S33 Combustion in CI stages'),d('S33 Ignition delay CI'),d('S33 Diesel knock (Tamil)','Tamil'),d('S33 Pre-combustion chamber'),d('S33 Swirl')],
36:[b(52,83598,'Performance analysis parameters of IC engines','48 min'),o(a(4,82649,'Engine operating characteristics','45 min'))],
37:[b(55,83604,'Pressure–crank angle diagram; engine efficiencies','52 min'),o(a(4,82649,'Engine operating characteristics','45 min'))],
39:[b(51,83597,'MEP and indicator diagram','52 min'),o(b(55,83604,'Pressure–crank angle diagram; efficiencies','52 min'))],
40:[b(56,83603,'Numerical problems on engine performance','46 min'),o(a(26,82671,'Problems on IC engine','48 min'))],
41:[a(17,82662,'Engine friction, lubrication, forces on piston','67 min')],
43:[a(24,82669,'Heat transfer and energy distribution','60 min')],
44:[a(4,82649,'Engine operating characteristics','45 min')],
47:[d('S47 How a carburettor works'),o(a(9,82654,'Carburettor, mixture requirements','69 min'))],
48:[d('S48 Diesel injector and nozzle spray'),d('S48 CI injection systems (Tamil)','Tamil'),o(a(22,82667,'CI engine injection system','52 min'))],
49:[d('S49 Electronic fuel injection'),o(a(15,82660,'Mechanical and electronic injection systems','50 min'))],
50:[d('S50 GDI (Tamil)','Tamil'),o(a(14,82659,'SI engine injection systems','53 min'))],
51:[d('S51 CRDI (Tamil)','Tamil'),d('S51 Bosch common rail CRS3-25'),d('S51 Common rail injector'),o(a(23,82668,'CI engine injection system (contd.)','61 min'))],
52:[d('S52 How ignition works'),d('S52 Magneto ignition'),o(a(13,82658,'Ignition system; battery and magneto ignition','58 min'))],
53:[d('S53 Lubrication system'),o(a(17,82662,'Engine friction, lubrication systems','67 min'))],
54:[d('S54 Cooling system'),o(a(25,82670,'Cetane and octane number; cooling systems','54 min'))],
55:[d('S55 Turbocharger (Tamil)','Tamil')],
58:[a(28,82673,'Open cycle gas turbine plant; twin shaft','41 min'),o(a(29,82674,'Closed cycle; multi-spool arrangement','41 min'))],
59:[a(31,82676,'Brayton cycle: introduction and relationships','39 min'),o(b(62,83608,'Gas turbine units and thermodynamic cycles','59 min'))],
60:[a(32,82677,'Brayton cycle: efficiency, work ratio, optimum work','41 min'),o(b(63,83609,'Gas compressor and optimum pressure ratio','63 min'))],
61:[a(35,82680,'Real Brayton cycle; solved example','47 min'),o(a(36,82681,'Solved examples for real Brayton cycle','24 min'))],
62:[a(33,82678,'Brayton cycle with heat exchanger / reheater','53 min')],
63:[a(34,82679,'Brayton cycle with intercooler','33 min'),o(b(64,83610,'Compressor efficiency; intercooling','66 min'))],
64:[a(37,82682,'Propulsion systems: performance parameters','40 min')],
65:[a(38,82683,'Basics of various aircraft engines','31 min'),d('S65 Jet engine animation')]
};})();
