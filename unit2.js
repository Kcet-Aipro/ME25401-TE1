window.UNIT={
 "n": 2,
 "approved": true,
 "tamilReviewed": true,
 "goldenCircle": [
  {
   "part": "Why",
   "en": "Most of India's electricity still comes from steam power plants that boil water and spin a turbine. The Rankine cycle decides how much of the coal's heat becomes electricity. Learn it and you can see why plants raise pressure, reheat steam and heat the feed water.",
   "ta": "இந்தியாவில் மின்சாரத்தின் பெரும்பகுதி தண்ணீரை கொதிக்க வைத்து turbine-ஐ சுழற்றும் power plant-ல் தான் உருவாகிறது. கரி எரிக்கும் heat-ல் எவ்வளவு மின்சாரமாக மாறுகிறது என்பதை Rankine cycle தீர்மானிக்கிறது. இதைப் புரிந்தால் plant-கள் ஏன் pressure கூட்டுகின்றன, steam-ஐ reheat செய்கின்றன, feed water-ஐ சூடாக்குகின்றன என்பது புரியும்."
  },
  {
   "part": "How",
   "en": "Start from the steam table and the T-s diagram of water, build the Rankine cycle in four steps, solve it with the four-step method, then see how reheat and regeneration improve it with sliders and plant layouts.",
   "ta": "Steam table மற்றும் தண்ணீரின் T-s diagram-ல் இருந்து தொடங்குவோம்; Rankine cycle-ஐ நான்கு படிகளில் உருவாக்குவோம்; நான்கு படி முறையில் numerical solve செய்வோம்; reheat, regeneration எப்படி efficiency-ஐ கூட்டுகிறது என்பதை slider-லும் plant layout-லும் பார்ப்போம்."
  },
  {
   "part": "What",
   "en": "By the end of Unit 2 you can draw and explain the Rankine, reheat and regenerative cycles, calculate their efficiency, compare them, and explain a combined cycle plant.",
   "ta": "Unit 2 முடிவில் Rankine, reheat, regenerative cycle-களை வரைந்து விளக்கவும், efficiency கணக்கிடவும், ஒப்பிடவும், combined cycle plant-ஐ விளக்கவும் உங்களால் முடியும்."
  }
 ],
 "keyPoints": [
  {
   "n": 1,
   "session": "L12",
   "en": "Steam is a good working fluid because water is cheap and safe, and it takes in a large amount of heat at constant temperature while it boils.",
   "ta": "Water மலிவானது, பாதுகாப்பானது. அது கொதிக்கும்போது நிலையான temperature-ல் அதிக heat எடுத்துக்கொள்ளும்; அதனால் steam power plant-ல் working fluid ஆக பயன்படுகிறது.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 2,
   "session": "L12",
   "en": "A steam table gives hf, hfg, hg, sf, sfg, sg and v at each pressure. For wet steam h = hf + x hfg, where x is the dryness fraction.",
   "ta": "Steam table ஒவ்வொரு pressure-க்கும் hf, hfg, hg, sf, sfg, sg, v தரும். Wet steam-க்கு h = hf + x hfg; இங்கு x என்பது dryness fraction.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 3,
   "session": "L12",
   "en": "On the T-s diagram of water the saturated liquid line and saturated vapour line meet at the critical point, about 374 °C and 221 bar. Under the dome the steam is wet.",
   "ta": "தண்ணீரின் T-s diagram-ல் saturated liquid line, saturated vapour line இரண்டும் critical point-ல் சந்திக்கும்; அது ஏறக்குறைய 374 °C, 221 bar. Dome-க்குள் steam ஈரமாக (wet) இருக்கும்.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 4,
   "session": "L13",
   "en": "The Carnot vapour cycle has two isothermal and two isentropic processes, and its efficiency is 1 − TL/TH. It is not used because pumping wet steam is hard, the top temperature is limited to the critical point, and the turbine exit becomes too wet.",
   "ta": "Carnot vapour cycle-ல் இரண்டு isothermal, இரண்டு isentropic processes; efficiency = 1 − TL/TH. ஈர steam-ஐ pump செய்வது கடினம், அதிகபட்ச temperature critical point-க்குள் மட்டுமே, turbine வெளியேறும் steam மிக ஈரமாகும்; அதனால் இது பயன்படுவதில்லை.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 5,
   "session": "L14",
   "en": "The Rankine cycle has four processes: 1-2 pump raises the water pressure, 2-3 boiler adds heat at constant pressure, 3-4 turbine expands the steam, 4-1 condenser rejects heat at constant pressure.",
   "ta": "Rankine cycle-ல் நான்கு processes: 1-2 pump தண்ணீரின் pressure-ஐ கூட்டும்; 2-3 boiler constant pressure-ல் heat சேர்க்கும்; 3-4 turbine-ல் steam expand ஆகும்; 4-1 condenser constant pressure-ல் heat வெளியேற்றும்.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 6,
   "session": "L14",
   "en": "Efficiency = (turbine work − pump work) ÷ heat supplied = [(h3 − h4) − (h2 − h1)] ÷ (h3 − h2). Pump work = v1 (p2 − p1) is very small, so the work ratio is close to 1.",
   "ta": "Efficiency = (turbine work − pump work) ÷ heat supplied. Pump work = v1 (p2 − p1) மிகச் சிறியது; அதனால் work ratio ஏறக்குறைய 1.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 7,
   "session": "L15-L16",
   "en": "In a Rankine numerical, first fix four states. State 1 is saturated liquid at condenser pressure, state 2 follows from pump work, state 3 is from the boiler pressure and temperature, state 4 comes from s4 = s3.",
   "ta": "Rankine numerical-ல் முதலில் நான்கு states-ஐ உறுதி செய்யுங்கள்: state 1 = condenser pressure-ல் saturated liquid; state 2 = pump work-ல் இருந்து; state 3 = boiler pressure, temperature-ல் இருந்து; state 4 = s4 = s3 என்ற விதியிலிருந்து.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 8,
   "session": "L17",
   "en": "Efficiency rises with a higher boiler pressure, a higher superheat temperature and a lower condenser pressure. Each has a limit: metal strength, wetness at the turbine exit and the cooling water temperature.",
   "ta": "Boiler pressure கூட்டினால், superheat temperature கூட்டினால், condenser pressure குறைத்தால் efficiency கூடும். ஒவ்வொன்றுக்கும் எல்லை உண்டு: metal-ன் வலிமை, turbine வெளியேற்றத்தில் ஈரப்பதம், cooling water temperature.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 9,
   "session": "L18",
   "en": "In the reheat cycle the steam leaves the high-pressure turbine, is heated again at constant pressure, and then expands in the low-pressure turbine. Its main gain is drier steam at the exit, about 0.88 or more, plus a small gain in efficiency.",
   "ta": "Reheat cycle-ல் steam high-pressure turbine-ல் இருந்து வெளியேறி, constant pressure-ல் மீண்டும் சூடாக்கப்பட்டு, low-pressure turbine-ல் expand ஆகிறது. முக்கிய பலன்: வெளியேறும் steam உலர்வாக (dryness ஏறக்குறைய 0.88 அல்லது அதற்கு மேல்) இருக்கும்; efficiency சிறிது கூடும்.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 10,
   "session": "L19",
   "en": "In the regenerative cycle a little steam is bled from the turbine to heat the feed water. This raises the average temperature at which heat is added, so efficiency rises. Open heaters mix the streams; closed heaters do not.",
   "ta": "Regenerative cycle-ல் turbine-ல் இருந்து சிறிதளவு steam எடுக்கப்பட்டு feed water-ஐ சூடாக்கும். இதனால் heat சேர்க்கும் சராசரி temperature உயர்ந்து efficiency கூடும். Open heater-ல் steam, water கலக்கும்; closed heater-ல் கலக்காது.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 11,
   "session": "L20",
   "en": "For a feed water heater use an energy balance to find the bleed fraction. For an open heater: y × h(bleed) + (1 − y) × h(feed) = h(heater outlet).",
   "ta": "Feed water heater-க்கு energy balance-ஐ பயன்படுத்தி bleed fraction y கண்டுபிடிக்கலாம். Open heater-க்கு: y × h(bleed) + (1 − y) × h(feed) = h(heater outlet).",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  },
  {
   "n": 12,
   "session": "L21",
   "en": "A combined cycle plant uses the hot exhaust of a gas turbine to make steam for a steam turbine. If all the exhaust heat were used, efficiency = ηgas + ηsteam − ηgas × ηsteam. Modern plants reach about 55 to 60 %.",
   "ta": "Combined cycle plant-ல் gas turbine-ன் சூடான exhaust steam turbine-க்கான steam-ஐ உருவாக்கும். எல்லா exhaust heat-ம் பயன்பட்டால் efficiency = ηgas + ηsteam − ηgas × ηsteam. நவீன plants ஏறக்குறைய 55 முதல் 60 % வரை அடைகின்றன.",
   "source": "Standard result; syllabus references 1, 3, 4, 5 (Rathore, Ballaney, Rajput, Onkar Singh); steam values from IAPWS-IF97 (steam tables)"
  }
 ],
 "glossary": [
  {
   "term": "Boiler",
   "meaning": "Equipment that makes steam by adding heat to water at constant pressure",
   "ta": "கொதிகலன்"
  },
  {
   "term": "Superheater",
   "meaning": "Part that heats steam above its boiling temperature",
   "ta": "மிகை வெப்பமாக்கி"
  },
  {
   "term": "Turbine",
   "meaning": "Machine that turns the energy of steam into shaft work",
   "ta": "விசையாழி"
  },
  {
   "term": "Condenser",
   "meaning": "Equipment that turns exhaust steam back into water",
   "ta": "ஒடுக்கி (condenser)"
  },
  {
   "term": "Feed pump",
   "meaning": "Pump that raises the pressure of the water going to the boiler",
   "ta": "நீர் ஊட்டும் பம்பு"
  },
  {
   "term": "Saturated liquid",
   "meaning": "Water at its boiling temperature, ready to start boiling",
   "ta": "நிறைவுற்ற திரவம்"
  },
  {
   "term": "Saturated vapour",
   "meaning": "Steam at its boiling temperature with no water drops",
   "ta": "நிறைவுற்ற ஆவி"
  },
  {
   "term": "Wet steam",
   "meaning": "Mixture of steam and tiny water drops",
   "ta": "ஈர நீராவி"
  },
  {
   "term": "Dryness fraction",
   "meaning": "Mass of steam divided by the total mass of the mixture (x)",
   "ta": "உலர்வு விகிதம்"
  },
  {
   "term": "Superheated steam",
   "meaning": "Steam hotter than its boiling temperature at that pressure",
   "ta": "மிகை வெப்ப நீராவி"
  },
  {
   "term": "Enthalpy",
   "meaning": "Heat content of the steam per kg (h)",
   "ta": "என்தால்பி (வெப்ப உள்ளடக்கம்)"
  },
  {
   "term": "Entropy",
   "meaning": "A property that stays constant in a reversible adiabatic process (s)",
   "ta": "என்ட்ரோபி"
  },
  {
   "term": "Critical point",
   "meaning": "The pressure and temperature above which water and steam look the same",
   "ta": "மாறுநிலைப் புள்ளி"
  },
  {
   "term": "Rankine cycle",
   "meaning": "The practical ideal cycle for steam power plants",
   "ta": "Rankine சுழற்சி"
  },
  {
   "term": "Work ratio",
   "meaning": "Net work divided by turbine work",
   "ta": "வேலை விகிதம்"
  },
  {
   "term": "Reheat",
   "meaning": "Heating the steam again between two turbine stages",
   "ta": "மறு வெப்பமூட்டல்"
  },
  {
   "term": "Regeneration",
   "meaning": "Using turbine steam to heat the feed water",
   "ta": "வெப்ப மீட்பு (regeneration)"
  },
  {
   "term": "Feed water heater",
   "meaning": "Heat exchanger that warms feed water with bled steam",
   "ta": "ஊட்டு நீர் சூடாக்கி"
  },
  {
   "term": "Bleed steam",
   "meaning": "Steam taken out of the turbine part-way",
   "ta": "பிரித்தெடுத்த நீராவி"
  },
  {
   "term": "HRSG",
   "meaning": "Boiler that makes steam from gas turbine exhaust heat",
   "ta": "வெப்ப மீட்பு நீராவி கொதிகலன்"
  },
  {
   "term": "Combined cycle",
   "meaning": "Gas turbine cycle plus steam cycle working together",
   "ta": "இணைந்த சுழற்சி"
  }
 ],
 "formulas": [
  {
   "name": "Wet steam enthalpy",
   "formula": "h = hf + x hfg",
   "symbols": "x dryness fraction; kJ/kg"
  },
  {
   "name": "Pump work",
   "formula": "wp = v1 (p2 − p1) = h2 − h1",
   "symbols": "v1 specific volume of saturated liquid; p in kPa gives kJ/kg"
  },
  {
   "name": "Turbine work",
   "formula": "wt = h3 − h4",
   "symbols": "kJ/kg"
  },
  {
   "name": "Heat supplied (Rankine)",
   "formula": "qin = h3 − h2",
   "symbols": "kJ/kg"
  },
  {
   "name": "Rankine efficiency",
   "formula": "η = (wt − wp) / qin",
   "symbols": "Net work over heat supplied"
  },
  {
   "name": "Work ratio",
   "formula": "rw = (wt − wp) / wt",
   "symbols": "Close to 1 for steam"
  },
  {
   "name": "Exit dryness",
   "formula": "x4 = (s3 − sf4) / sfg4",
   "symbols": "From s4 = s3 at condenser pressure"
  },
  {
   "name": "Open feed water heater",
   "formula": "y h(bleed) + (1 − y) h(feed) = h(out)",
   "symbols": "y bleed fraction"
  },
  {
   "name": "Combined cycle (ideal)",
   "formula": "η = ηgas + ηsteam − ηgas ηsteam",
   "symbols": "All exhaust heat used"
  }
 ],
 "examples": [
  {
   "item": "Example 1",
   "problem": "Rankine cycle: steam at 4 MPa and 400 °C enters the turbine; condenser pressure is 10 kPa. Find the efficiency and the dryness at the turbine exit.",
   "solution": "Given: p2 = p3 = 4 MPa, T3 = 400 °C, p1 = p4 = 10 kPa.\nFind: η and x4.\nFormula: wp = v1 (p2 − p1); wt = h3 − h4 with s4 = s3; η = (wt − wp)/(h3 − h2).\nAnswer: h1 = 191.8 kJ/kg, v1 = 0.00101 m3/kg, wp = 4.0 kJ/kg, h2 = 195.8, h3 = 3214.4, s3 = 6.771 kJ/kg K, x4 = 0.816, h4 = 2144.5, wt = 1069.9 kJ/kg, qin = 3018.5 kJ/kg. η = 35.3 %, work ratio = 0.996.",
   "ta": "கொடுக்கப்பட்டவை: 4 MPa, 400 °C, condenser 10 kPa. கண்டுபிடிக்க: η மற்றும் x4. நான்கு states-ஐ வரிசையாக எடுத்தால் η = 35.3 %, x4 = 0.816. Pump work (4 kJ/kg) மிகச் சிறியது என்பதைக் கவனியுங்கள்."
  },
  {
   "item": "Rung 2 (change one number)",
   "problem": "Repeat Example 1 with boiler pressure 8 MPa. What happens to the efficiency and to x4?",
   "solution": "Hint: only p2 and p3 change; condenser and temperature stay the same.\nAnswer: wp = 8.1 kJ/kg, h3 = 3139.3, x4 = 0.762, wt = 1124.2, η = 38.0 %. Efficiency rises, but the exit steam gets wetter, which damages turbine blades. This is why reheat is used.",
   "ta": "Hint: boiler pressure மட்டும் மாறுகிறது. விடை: η = 38.0 %; ஆனால் x4 = 0.762, அதாவது steam மிக ஈரமாகிறது. இதனால் turbine blade சேதமடையும்; அதனால் தான் reheat பயன்படுகிறது."
  },
  {
   "item": "Rung 2b (change the temperature)",
   "problem": "Repeat Example 1 with a turbine inlet temperature of 500 °C. What changes?",
   "solution": "Hint: only T3 changes.\nAnswer: h3 = 3445.8, x4 = 0.859, wt = 1199.1, η = 36.8 %. Superheating raises efficiency and also makes the exit steam drier.",
   "ta": "Hint: T3 மட்டும் மாறுகிறது. விடை: η = 36.8 %, x4 = 0.859. Superheat செய்தால் efficiency கூடும், exit steam-ம் உலர்வாகும்."
  }
 ]
};
