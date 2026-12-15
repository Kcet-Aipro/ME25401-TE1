window.QBANK=(window.QBANK||[]).concat([
 {
  "id": "ME25401-U1-Q01",
  "u": 1,
  "s": "L1",
  "t": "Air standard assumptions",
  "k": "K1",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "Which of the following is NOT an assumption of air standard cycle analysis?",
  "o": [
   "Fresh air is drawn in and burnt gases are pushed out every cycle",
   "Air behaves as a perfect gas with constant specific heats throughout",
   "Heat is supplied from an external source and not by combustion",
   "Every process in the cycle is internally reversible"
  ],
  "a": 0,
  "ex": "Air standard analysis uses a fixed mass of air in a closed loop. The gas exchange of a real engine is not modelled.",
  "tip": "Air standard-ல் ஒரே air மீண்டும் மீண்டும் சுற்றுவதாக எடுப்போம்; ஒவ்வொரு cycle-லும் புது air உள்ளே வருவது அனுமானம் அல்ல."
 },
 {
  "id": "ME25401-U1-Q02",
  "u": 1,
  "s": "L1",
  "t": "P-V diagram and work",
  "k": "K2",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "On a P-V diagram, the net work done in one cycle is represented by",
  "o": [
   "the area under the expansion process drawn on its own",
   "the area enclosed by the full closed curve of the cycle",
   "the area under the heat addition process on the T-s plane",
   "the area under the compression process drawn on its own"
  ],
  "a": 1,
  "ex": "Net work = expansion work minus compression work, which is the enclosed area. The area under expansion alone is the gross work output.",
  "tip": "P-V diagram-ல் மூடிய area தான் net work."
 },
 {
  "id": "ME25401-U1-Q03",
  "u": 1,
  "s": "L2",
  "t": "Carnot efficiency",
  "k": "K3",
  "co": "CO2",
  "df": "Easy",
  "ty": "Numerical",
  "q": "A Carnot engine works between a source at 727 °C and a sink at 27 °C. Its efficiency is",
  "o": [
   "30.0 %",
   "42.9 %",
   "70.0 %",
   "96.3 %"
  ],
  "a": 2,
  "ex": "T1 = 727 + 273 = 1000 K and T2 = 27 + 273 = 300 K. η = 1 − 300/1000 = 0.70. Using °C directly gives the wrong 96.3 %.",
  "tip": "Temperature-ஐ எப்போதும் kelvin-ல் மாற்றுங்கள்: 1000 K, 300 K → η = 70 %."
 },
 {
  "id": "ME25401-U1-Q04",
  "u": 1,
  "s": "L3",
  "t": "Otto efficiency",
  "k": "K3",
  "co": "CO2",
  "df": "Easy",
  "ty": "Numerical",
  "q": "An ideal Otto cycle has compression ratio 8. Take γ = 1.4. The air standard efficiency is",
  "o": [
   "56.5 %",
   "43.5 %",
   "87.5 %",
   "94.6 %"
  ],
  "a": 0,
  "ex": "η = 1 − 1/r^(γ−1) = 1 − 1/8^0.4 = 1 − 0.4353 = 0.565.",
  "tip": "η = 1 − 1/r^(γ−1) = 1 − 1/8^0.4 = 56.5 %."
 },
 {
  "id": "ME25401-U1-Q05",
  "u": 1,
  "s": "L4",
  "t": "Effect of compression ratio",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "The compression ratio of an ideal Otto engine is raised from 6 to 9 (γ = 1.4). The efficiency rises by about",
  "o": [
   "5.6 percentage points",
   "14.6 percentage points",
   "3.7 percentage points",
   "7.3 percentage points"
  ],
  "a": 3,
  "ex": "η at r = 6 is 51.2 % and at r = 9 is 58.5 %. The rise is 7.3 percentage points.",
  "tip": "r = 6 → 51.2 %, r = 9 → 58.5 %; வித்தியாசம் 7.3 percentage points."
 },
 {
  "id": "ME25401-U1-Q06",
  "u": 1,
  "s": "L9",
  "t": "Comparison at equal r",
  "k": "K4",
  "co": "CO3",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "For the same compression ratio and the same heat input, which statement is correct?",
  "o": [
   "Diesel is most efficient because it burns its fuel at constant pressure",
   "Dual is most efficient because the heat is added in two stages",
   "All three are equally efficient because compression ratio is equal",
   "Otto is most efficient and Diesel least, with Dual placed in between"
  ],
  "a": 3,
  "ex": "At equal r and heat input, the more heat is added at constant volume, the higher the efficiency: Otto > Dual > Diesel.",
  "tip": "ஒரே compression ratio, ஒரே heat input: Otto > Dual > Diesel."
 },
 {
  "id": "ME25401-U1-Q07",
  "u": 1,
  "s": "L5-L6",
  "t": "Diesel efficiency",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "An ideal Diesel cycle has compression ratio 16 and cut-off ratio 2 (γ = 1.4). Its efficiency is about",
  "o": [
   "67.0 %",
   "45.9 %",
   "61.4 %",
   "38.6 %"
  ],
  "a": 2,
  "ex": "η = 1 − (1/16^0.4) × (2^1.4 − 1)/(1.4 × (2 − 1)) = 1 − 0.3299 × 1.1708 = 0.614. An Otto cycle at r = 16 would give 67.0 %.",
  "tip": "Diesel formula-வில் (ρ^γ − 1)/(γ(ρ − 1)) = 1.1708 என்பதை மறக்காதீர்கள்; η = 61.4 %."
 },
 {
  "id": "ME25401-U1-Q08",
  "u": 1,
  "s": "L5",
  "t": "Cut-off ratio effect",
  "k": "K4",
  "co": "CO2",
  "df": "Hard",
  "ty": "Conceptual",
  "q": "For a Diesel cycle with fixed compression ratio, increasing the cut-off ratio",
  "o": [
   "raises the efficiency and lowers the mean effective pressure also",
   "lowers the efficiency yet raises the mean effective pressure",
   "raises both the efficiency and the mean effective pressure",
   "lowers both the efficiency and the mean effective pressure"
  ],
  "a": 1,
  "ex": "A larger cut-off ratio means more heat added at constant pressure and a longer expansion later, so the average temperature of heat addition falls and efficiency drops, while net work per swept volume rises.",
  "tip": "Cut-off ratio கூட்டினால் efficiency குறையும்; ஆனால் mep கூடும்."
 },
 {
  "id": "ME25401-U1-Q09",
  "u": 1,
  "s": "L7",
  "t": "Dual cycle special cases",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "A dual cycle reduces to the Diesel cycle when its",
  "o": [
   "cut-off ratio during constant-pressure heat addition equals 1",
   "compression ratio equals the expansion ratio of the cycle",
   "pressure ratio and cut-off ratio are made equal to each other",
   "pressure ratio during constant-volume heat addition equals 1"
  ],
  "a": 3,
  "ex": "With α = P3/P2 = 1 no heat is added at constant volume, leaving only constant-pressure heat addition: the Diesel cycle. With ρ = 1 it becomes the Otto cycle.",
  "tip": "α = 1 என்றால் Diesel; ρ = 1 என்றால் Otto."
 },
 {
  "id": "ME25401-U1-Q10",
  "u": 1,
  "s": "L3-L4",
  "t": "Compression temperature",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "In an Otto cycle, air enters at 300 K and the compression ratio is 8 (γ = 1.4). The temperature after isentropic compression is",
  "o": [
   "2400 K",
   "1325 K",
   "689 K",
   "5514 K"
  ],
  "a": 2,
  "ex": "T2 = T1 r^(γ−1) = 300 × 8^0.4 = 300 × 2.297 = 689 K.",
  "tip": "T2 = T1 × r^(γ−1) = 300 × 2.297 = 689 K."
 },
 {
  "id": "ME25401-U1-Q11",
  "u": 1,
  "s": "L3-L4",
  "t": "Mean effective pressure",
  "k": "K3",
  "co": "CO2",
  "df": "Medium",
  "ty": "Numerical",
  "q": "An Otto cycle with r = 8 gives net work 560 kJ/kg of air. The specific volume at the start of compression is 0.86 m³/kg. The mean effective pressure is about",
  "o": [
   "651 kPa",
   "744 kPa",
   "421 kPa",
   "1120 kPa"
  ],
  "a": 1,
  "ex": "Swept volume = v1 − v2 = v1 (1 − 1/r) = 0.86 × 0.875 = 0.7525 m³/kg. mep = 560/0.7525 = 744 kPa.",
  "tip": "mep = net work ÷ swept volume; swept volume = v1(1 − 1/r) = 0.7525."
 },
 {
  "id": "ME25401-U1-Q12",
  "u": 1,
  "s": "L4",
  "t": "Otto net work",
  "k": "K3",
  "co": "CO2",
  "df": "Hard",
  "ty": "Numerical",
  "q": "An Otto cycle has r = 8, T1 = 300 K and maximum temperature T3 = 1700 K. Take cv = 0.717 kJ/kg K and γ = 1.4. The net work per kg is about",
  "o": [
   "315 kJ/kg",
   "725 kJ/kg",
   "1040 kJ/kg",
   "409 kJ/kg"
  ],
  "a": 3,
  "ex": "T2 = 689 K, T4 = 1700/2.297 = 740 K. q supplied = 0.717 × (1700 − 689) = 725 kJ/kg; q rejected = 0.717 × (740 − 300) = 315 kJ/kg. Net work = 725 − 315 = 409 kJ/kg.",
  "tip": "q supplied − q rejected = 725 − 315 = 409 kJ/kg."
 },
 {
  "id": "ME25401-U1-Q13",
  "u": 1,
  "s": "L9",
  "t": "Comparison at equal maximum pressure",
  "k": "K4",
  "co": "CO3",
  "df": "Medium",
  "ty": "Ordering",
  "q": "For the same maximum pressure and the same heat input, the cycles in decreasing order of efficiency are",
  "o": [
   "Diesel, Dual, Otto",
   "Otto, Dual, Diesel",
   "Dual, Diesel, Otto",
   "Otto, Diesel, Dual"
  ],
  "a": 0,
  "ex": "At equal maximum pressure the Diesel cycle can use a higher compression ratio, so Diesel > Dual > Otto. The order reverses for equal compression ratio.",
  "tip": "ஒரே maximum pressure: Diesel > Dual > Otto (equal r-க்கு நேர்மாறு)."
 },
 {
  "id": "ME25401-U1-Q14",
  "u": 1,
  "s": "L3",
  "t": "Otto efficiency dependence",
  "k": "K2",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "The efficiency of the ideal Otto cycle depends on",
  "o": [
   "the compression ratio and the amount of heat supplied",
   "the compression ratio and specific heat ratio only",
   "the maximum temperature and the compression ratio",
   "the cut-off ratio and the ratio of specific heats"
  ],
  "a": 1,
  "ex": "η = 1 − 1/r^(γ−1) has only r and γ in it. Heat supplied and maximum temperature do not appear.",
  "tip": "Otto efficiency r மற்றும் γ-ஐ மட்டுமே சார்ந்தது."
 },
 {
  "id": "ME25401-U1-Q15",
  "u": 1,
  "s": "L10",
  "t": "Atkinson cycle",
  "k": "K2",
  "co": "CO3",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "Compared with the Otto cycle, the Atkinson cycle is different because",
  "o": [
   "its heat is added at constant pressure and not at constant volume",
   "its compression is isothermal and not isentropic in nature",
   "its expansion stops at the same volume where compression began",
   "its expansion ratio is made larger than its compression ratio"
  ],
  "a": 3,
  "ex": "In the Atkinson cycle the gas expands further than it was compressed, taking more work from the same heat. Heat is rejected at constant pressure.",
  "tip": "Atkinson-ல் expansion ratio, compression ratio-ஐ விட அதிகம்."
 },
 {
  "id": "ME25401-U1-Q16",
  "u": 1,
  "s": "L2",
  "t": "Carnot limitation",
  "k": "K2",
  "co": "CO1",
  "df": "Medium",
  "ty": "Conceptual",
  "q": "The Carnot cycle is not used in practical engines mainly because",
  "o": [
   "its isothermal strokes need huge volumes and give a very low mean effective pressure",
   "its efficiency is lower than that of the Otto cycle between the same two temperatures",
   "it needs the heat to be added at constant volume at a very high pressure level",
   "its isentropic compression needs a working fluid that expands when it is heated"
  ],
  "a": 0,
  "ex": "Carnot is the most efficient cycle between two temperatures, but slow isothermal strokes and a low mep make a real engine large and heavy.",
  "tip": "Carnot-ல் isothermal processes-க்கு பெரிய volume வேண்டும்; mep மிகக் குறைவு."
 },
 {
  "id": "ME25401-U1-Q17",
  "u": 1,
  "s": "L1",
  "t": "Gas constant from specific heats",
  "k": "K2",
  "co": "CO2",
  "df": "Easy",
  "ty": "Numerical",
  "q": "For air, cp = 1.005 kJ/kg K and cv = 0.717 kJ/kg K. The characteristic gas constant R is approximately",
  "o": [
   "1.722 kJ/kg K",
   "1.402 kJ/kg K",
   "0.288 kJ/kg K",
   "0.405 kJ/kg K"
  ],
  "a": 2,
  "ex": "R = cp − cv = 1.005 − 0.717 = 0.288 kJ/kg K. The usual value 0.287 differs only in rounding.",
  "tip": "R = cp − cv = 0.288 kJ/kg K."
 },
 {
  "id": "ME25401-U1-Q18",
  "u": 1,
  "s": "L1",
  "t": "Compression ratio",
  "k": "K3",
  "co": "CO2",
  "df": "Easy",
  "ty": "Numerical",
  "q": "An engine has swept volume 500 cc and clearance volume 50 cc. Its compression ratio is",
  "o": [
   "10",
   "12",
   "11",
   "5.5"
  ],
  "a": 2,
  "ex": "r = (swept + clearance)/clearance = (500 + 50)/50 = 11. Dividing swept volume by clearance gives the wrong 10.",
  "tip": "r = (swept + clearance) ÷ clearance = 550 ÷ 50 = 11."
 },
 {
  "id": "ME25401-U1-Q19",
  "u": 1,
  "s": "L7",
  "t": "Dual cycle heat addition",
  "k": "K1",
  "co": "CO1",
  "df": "Easy",
  "ty": "Conceptual",
  "q": "In the dual cycle the heat addition takes place",
  "o": [
   "first at constant volume, then at constant pressure afterwards",
   "first at constant pressure and then at constant volume after that",
   "first at constant volume and then at constant temperature",
   "first at constant temperature and then at constant pressure"
  ],
  "a": 0,
  "ex": "Heat is added in two stages: 2-3 at constant volume (pressure rises), then 3-4 at constant pressure (volume rises).",
  "tip": "Dual cycle: முதலில் constant volume, பிறகு constant pressure."
 },
 {
  "id": "ME25401-U1-Q20",
  "u": 1,
  "s": "L9",
  "t": "Otto vs Diesel at equal r",
  "k": "K4",
  "co": "CO3",
  "df": "Hard",
  "ty": "Numerical",
  "q": "At a compression ratio of 18 (γ = 1.4, cut-off ratio 2 for the Diesel cycle), the Otto cycle exceeds the Diesel cycle in efficiency by about",
  "o": [
   "2.1 percentage points",
   "5.4 percentage points",
   "9.8 percentage points",
   "12.6 percentage points"
  ],
  "a": 1,
  "ex": "Otto: 1 − 1/18^0.4 = 68.5 %. Diesel: 63.2 %. The gap is 5.4 percentage points. Diesel engines still win in practice because they run at a higher r.",
  "tip": "Otto 68.5 %, Diesel 63.2 %; வித்தியாசம் 5.4 percentage points."
 }
]);
