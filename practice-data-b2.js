window.QBANK=(window.QBANK||[]).concat([
 {
  "id": "ME25401-U2-Q01",
  "u": 2,
  "s": "L12",
  "t": "Wet steam",
  "k": "K1",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "Wet steam is a mixture of",
  "o": [
   "superheated steam and saturated liquid at two quite different temperatures",
   "dry saturated steam and air at the same pressure and temperature",
   "saturated liquid and saturated vapour at one pressure and temperature",
   "saturated vapour and superheated steam at the same pressure level"
  ],
  "a": 2,
  "ex": "Under the dome of the T-s diagram water exists as a mixture of saturated liquid and saturated vapour at one pressure and one temperature.",
  "tip": "Wet steam = saturated liquid + saturated vapour, ஒரே pressure, ஒரே temperature."
 },
 {
  "id": "ME25401-U2-Q02",
  "u": 2,
  "s": "L12",
  "t": "Enthalpy of wet steam",
  "k": "K3",
  "co": "CO2",
  "df": "Easy",
  "ty": "Numerical",
  "q": "At 10 kPa, hf = 191.8 kJ/kg and hfg = 2392.1 kJ/kg. Wet steam at this pressure with dryness fraction 0.9 has enthalpy",
  "o": [
   "2345 kJ/kg",
   "2153 kJ/kg",
   "2584 kJ/kg",
   "2326 kJ/kg"
  ],
  "a": 0,
  "ex": "h = hf + x hfg = 191.8 + 0.9 × 2392.1 = 2344.7 kJ/kg. Leaving out hf gives 2153.",
  "tip": "h = hf + x·hfg = 191.8 + 0.9 × 2392.1 = 2345 kJ/kg."
 },
 {
  "id": "ME25401-U2-Q03",
  "u": 2,
  "s": "L12",
  "t": "T-s diagram of water",
  "k": "K2",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "On the T-s diagram of water, the region under the dome represents",
  "o": [
   "wet steam, which is a mixture of liquid and vapour together",
   "superheated steam at the given pressure and nothing more",
   "compressed liquid water below its boiling point at that pressure",
   "steam above the critical temperature of water at any pressure"
  ],
  "a": 0,
  "ex": "The dome is bounded by the saturated liquid and saturated vapour lines. Inside it liquid and vapour exist together.",
  "tip": "Dome-க்குள் இருப்பது wet steam (liquid + vapour)."
 },
 {
  "id": "ME25401-U2-Q04",
  "u": 2,
  "s": "L13",
  "t": "Carnot vapour cycle limit",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "The Carnot vapour cycle is impractical mainly because",
  "o": [
   "its efficiency is lower than the Rankine cycle at the same temperatures",
   "heat cannot be added at constant temperature in a boiler",
   "the turbine would need steam above the critical temperature",
   "the pump would have to compress a wet mixture of liquid and vapour"
  ],
  "a": 3,
  "ex": "A pump cannot handle a liquid-vapour mixture well, and the turbine exit becomes very wet. Boiling is isothermal, so constant-temperature heat addition is possible.",
  "tip": "Carnot vapour cycle-ல் wet steam-ஐ pump செய்ய வேண்டும்; அது கடினம்."
 },
 {
  "id": "ME25401-U2-Q05",
  "u": 2,
  "s": "L14",
  "t": "Rankine process order",
  "k": "K1",
  "co": "CO1",
  "df": "Easy",
  "ty": "Ordering",
  "q": "In the Rankine cycle the processes, in the order of the working fluid, are",
  "o": [
   "boiler, pump, turbine, condenser",
   "pump, turbine, boiler, condenser",
   "turbine, boiler, pump, condenser",
   "pump, boiler, turbine, condenser"
  ],
  "a": 3,
  "ex": "Water is pumped to boiler pressure, heated and boiled in the boiler, expanded in the turbine, and condensed back to liquid.",
  "tip": "Pump → Boiler → Turbine → Condenser."
 },
 {
  "id": "ME25401-U2-Q06",
  "u": 2,
  "s": "L14",
  "t": "Pump work",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "In a Rankine cycle the pump work is very small because",
  "o": [
   "the pump handles only a small mass of steam each second in actual operation",
   "the pressure rise across the pump is always very small in its value",
   "water is nearly incompressible, so its specific volume is very small",
   "the feed water enters the pump at a very low temperature level"
  ],
  "a": 2,
  "ex": "Pump work = v (p2 − p1), and v of liquid water is only about 0.001 m³/kg. The pressure rise is large; the volume is tiny.",
  "tip": "Water-ன் specific volume மிகச் சிறியது, அதனால் pump work சிறியது."
 },
 {
  "id": "ME25401-U2-Q07",
  "u": 2,
  "s": "L14-L16",
  "t": "Pump work calculation",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "Saturated water at 10 kPa (v = 0.00101 m³/kg) is pumped to 4 MPa. The pump work is about",
  "o": [
   "4.0 kJ/kg",
   "0.004 kJ/kg",
   "40 kJ/kg",
   "4000 kJ/kg"
  ],
  "a": 0,
  "ex": "wp = v (p2 − p1) = 0.00101 × (4000 − 10) kPa = 4.03 kJ/kg. Using MPa without converting to kPa gives the wrong 0.004.",
  "tip": "Pressure-ஐ kPa-ல் எடுங்கள்: 0.00101 × 3990 = 4.0 kJ/kg."
 },
 {
  "id": "ME25401-U2-Q08",
  "u": 2,
  "s": "L15-L16",
  "t": "Rankine efficiency",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "Steam enters a turbine at 4 MPa and 400 °C and the condenser pressure is 10 kPa. The Rankine cycle efficiency is about",
  "o": [
   "33.3 %",
   "52.6 %",
   "64.7 %",
   "35.3 %"
  ],
  "a": 3,
  "ex": "h3 = 3214.4, h4 = 2144.5 kJ/kg, so wt = 1069.9. wp = 4.0 and qin = 3018.5. η = (1069.9 − 4.0)/3018.5 = 35.3 %. Dividing by h3 alone gives 33.3 %.",
  "tip": "η = (wt − wp)/qin = 1065.9 ÷ 3018.5 = 35.3 %."
 },
 {
  "id": "ME25401-U2-Q09",
  "u": 2,
  "s": "L15-L16",
  "t": "Turbine exit dryness",
  "k": "K3",
  "co": "CO2",
  "df": "Hard",
  "ty": "Numerical",
  "q": "For the same cycle (4 MPa, 400 °C, 10 kPa; s3 = 6.771 kJ/kg K, sf = 0.649, sfg = 7.500) the dryness fraction at the turbine exit is about",
  "o": [
   "0.92",
   "0.72",
   "0.65",
   "0.82"
  ],
  "a": 3,
  "ex": "Isentropic expansion gives s4 = s3. x4 = (s3 − sf)/sfg = (6.771 − 0.649)/7.500 = 0.816.",
  "tip": "x4 = (6.771 − 0.649) ÷ 7.500 = 0.82."
 },
 {
  "id": "ME25401-U2-Q10",
  "u": 2,
  "s": "L17",
  "t": "Superheat effect",
  "k": "K4",
  "co": "CO3",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "Raising the superheat temperature at constant boiler pressure makes the turbine exit steam",
  "o": [
   "wetter and raises the cycle efficiency",
   "drier but lowers the cycle efficiency by a little",
   "wetter and lowers the efficiency of the cycle",
   "drier and also raises the cycle efficiency"
  ],
  "a": 3,
  "ex": "At 4 MPa, going from 400 °C to 500 °C raises the exit dryness from 0.816 to 0.859 and the efficiency from 35.3 % to 36.8 %.",
  "tip": "Superheat கூட்டினால் steam உலர்வாகும், efficiency கூடும்."
 },
 {
  "id": "ME25401-U2-Q11",
  "u": 2,
  "s": "L17",
  "t": "Boiler pressure effect",
  "k": "K4",
  "co": "CO3",
  "df": "Hard",
  "ty": "Numerical",
  "q": "Raising the boiler pressure from 4 MPa to 8 MPa at 400 °C and 10 kPa condenser pressure changes the exit dryness from 0.82 to about",
  "o": [
   "0.86",
   "0.76",
   "0.66",
   "0.96"
  ],
  "a": 1,
  "ex": "At 8 MPa, h3 = 3139.3 and s3 = 6.366, which gives x4 = 0.762. Efficiency rises to 38.0 % but the steam gets wetter.",
  "tip": "Pressure கூட்டினால் efficiency கூடும், ஆனால் exit steam ஈரமாகும்: x4 = 0.76."
 },
 {
  "id": "ME25401-U2-Q12",
  "u": 2,
  "s": "L18",
  "t": "Purpose of reheat",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "The main purpose of reheating steam between turbine stages is to",
  "o": [
   "reduce the work required by the feed pump in the cycle",
   "raise the pressure of the steam entering the first turbine",
   "keep the exhaust steam dry enough to protect the blades",
   "bring the condenser pressure down to a much lower value"
  ],
  "a": 2,
  "ex": "Reheat raises the steam temperature again at constant pressure, so the steam leaves the low-pressure turbine drier. The efficiency gain is small.",
  "tip": "Reheat-ன் முக்கிய நோக்கம் exit steam-ஐ உலர்வாக வைப்பது."
 },
 {
  "id": "ME25401-U2-Q13",
  "u": 2,
  "s": "L19",
  "t": "Open feed water heater",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "In an open feed water heater",
  "o": [
   "the bled steam and feed water stay apart and no pump is needed after it",
   "the bled steam mixes directly with the feed water and a pump follows",
   "the feed water is warmed by the exhaust steam of the condenser unit",
   "the steam is reheated at constant pressure just before it is bled off"
  ],
  "a": 1,
  "ex": "An open heater is a mixing chamber that leaves saturated liquid at the bleed pressure, so another pump must raise it to boiler pressure.",
  "tip": "Open heater-ல் steam, water நேரடியாக கலக்கும்; அதற்குப் பிறகு pump வேண்டும்."
 },
 {
  "id": "ME25401-U2-Q14",
  "u": 2,
  "s": "L19",
  "t": "Why regeneration helps",
  "k": "K2",
  "co": "CO3",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "Regeneration raises the efficiency of a Rankine cycle mainly because it",
  "o": [
   "lowers the temperature at which heat is rejected from the cycle",
   "raises the steam pressure at the turbine exit in the plant",
   "raises the average temperature of heat addition",
   "removes the need for a condenser in the plant"
  ],
  "a": 2,
  "ex": "Feed water enters the boiler already warm, so less heat is added at low temperature and the average temperature of heat addition goes up.",
  "tip": "Regeneration-ல் heat சேர்க்கும் சராசரி temperature உயரும்."
 },
 {
  "id": "ME25401-U2-Q15",
  "u": 2,
  "s": "L20",
  "t": "Bleed fraction",
  "k": "K3",
  "co": "CO2",
  "df": "Hard",
  "ty": "Numerical",
  "q": "In an open feed water heater, bled steam has h = 2800 kJ/kg, feed water enters with h = 200 kJ/kg and the heater outlet is saturated liquid with h = 700 kJ/kg. The bled mass fraction is about",
  "o": [
   "0.24",
   "0.07",
   "0.19",
   "0.81"
  ],
  "a": 2,
  "ex": "Energy balance: y × 2800 + (1 − y) × 200 = 700. So y = (700 − 200)/(2800 − 200) = 0.192. 0.81 is the fraction (1 − y) that goes on through the turbine.",
  "tip": "y = (700 − 200) ÷ (2800 − 200) = 0.19."
 },
 {
  "id": "ME25401-U2-Q16",
  "u": 2,
  "s": "L21",
  "t": "Combined cycle efficiency",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "A gas turbine of 35 % efficiency has all its exhaust heat used in a steam cycle of 30 % efficiency. The combined efficiency is",
  "o": [
   "65.0 %",
   "54.5 %",
   "32.5 %",
   "10.5 %"
  ],
  "a": 1,
  "ex": "η = ηgas + ηsteam − ηgas × ηsteam = 0.35 + 0.30 − 0.105 = 0.545. Adding the two efficiencies gives the impossible 65 %.",
  "tip": "η = 0.35 + 0.30 − 0.35 × 0.30 = 54.5 %."
 },
 {
  "id": "ME25401-U2-Q17",
  "u": 2,
  "s": "L21",
  "t": "HRSG",
  "k": "K2",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "In a combined cycle plant the heat recovery steam generator",
  "o": [
   "uses the gas turbine exhaust to make steam for the steam turbine",
   "burns extra fuel to dry the steam leaving the steam turbine unit",
   "cools the compressor inlet air using water from the condenser unit",
   "pumps feed water into the boiler at a very high pressure level"
  ],
  "a": 0,
  "ex": "The HRSG is a boiler heated by the gas turbine exhaust. It joins the gas cycle to the steam cycle.",
  "tip": "HRSG, gas turbine exhaust heat-ல் இருந்து steam உருவாக்கும்."
 },
 {
  "id": "ME25401-U2-Q18",
  "u": 2,
  "s": "L12",
  "t": "Dryness fraction",
  "k": "K1",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "The dryness fraction of wet steam is defined as",
  "o": [
   "the mass of liquid divided by the total mass of the whole mixture",
   "the mass of dry vapour divided by the total mass of the mixture",
   "the mass of vapour divided by the mass of liquid in the mixture now",
   "the volume of vapour divided by the volume of liquid"
  ],
  "a": 1,
  "ex": "x = m vapour / (m vapour + m liquid). x = 0 is saturated liquid and x = 1 is dry saturated vapour.",
  "tip": "x = vapour-ன் நிறை ÷ மொத்த நிறை."
 },
 {
  "id": "ME25401-U2-Q19",
  "u": 2,
  "s": "L13-L15",
  "t": "Carnot vs Rankine",
  "k": "K4",
  "co": "CO3",
  "df": "Hard",
  "ty": "Numerical",
  "q": "A Rankine plant works between 400 °C and 45.8 °C (saturation temperature at 10 kPa) with an efficiency of 35.3 %. The Carnot efficiency between the same two temperatures is about",
  "o": [
   "52.6 %",
   "11.5 %",
   "88.5 %",
   "47.4 %"
  ],
  "a": 0,
  "ex": "TH = 673.15 K and TL = 318.95 K. η Carnot = 1 − 318.95/673.15 = 0.526. The Rankine cycle is lower because most heat is added below 400 °C.",
  "tip": "Kelvin-ல்: 1 − 318.95 ÷ 673.15 = 52.6 %."
 }
]);
