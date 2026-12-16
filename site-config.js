/* ME25401 Thermal Engineering – I | KCET Cuddalore | edit this one file for each cohort */
window.SITE = {
  course: { code: "ME25401", title: "Thermal Engineering – I", titleTa: "வெப்ப இயந்திரவியல் – I",
    programme: "B.E. Mechanical Engineering", semester: "IV", regulation: "R2025", cohort: "2026-27 (Even)",
    firstClass: "2026-12-21", examStart: "2027-05-05", dateNote: "Dates are tentative until the college calendar is circulated" },
  faculty: { name: "Dr. S. Karthikeyan", role: "Professor of Mechanical Engineering", college: "Krishnasamy College of Engineering & Technology, Cuddalore", home: "https://kcet-aipro.github.io/" },
  banner: "kcet-banner.jpg",
  /* Units follow the approved course work plan: periods per unit and colour code */
  units: [
    { n: 1, name: "Air Standard Cycles", ta: "காற்று அடிப்படை சுழற்சிகள்", icon: "🔁", c: "#d9622b", t: "#fbe9de", periods: 11, ready: true },
    { n: 2, name: "Vapour Power Cycles", ta: "நீராவி சக்தி சுழற்சிகள்", icon: "♨️", c: "#2f7d46", t: "#e6f3ea", periods: 10, ready: true },
    { n: 3, name: "Internal Combustion Engines", ta: "உள் எரி பொறிகள்", icon: "🏍️", c: "#2f6db5", t: "#e3edf8", periods: 10, ready: false },
    { n: 4, name: "IC Engine Testing and Auxiliary Systems", ta: "பொறி சோதனையும் துணை அமைப்புகளும்", icon: "🧪", c: "#6a4c93", t: "#efe9f6", periods: 11, ready: false },
    { n: 5, name: "Gas Turbine Cycles and Jet Propulsion", ta: "வாயு விசையாழி சுழற்சிகளும் ஜெட் உந்துதலும்", icon: "✈️", c: "#14877c", t: "#e0f3f1", periods: 10, ready: false }
  ],
  tamilStatus: "under review",          /* change to "reviewed" after Tamil approval */
  flags: { orientation: true, thanglish: true, listen: true, glossary: true, formulas: true, maps: false, sims: false, ladder: false,
           practice: true, leaderboard: false, revision: false, last24: false, agent: false, analytics: false },
  analyticsEndpoint: "",                /* Apps Script web app URL, added at the analytics stage */
  /* R2025 continuous assessment: two web portal entries, each out of 100 (50 activity + 50 tests) */
  assessment: {
    entries: [
      { id: "CA-I",  activity: { min: 45, max: 50 }, test: "IAT 1 (100)",                         slipBonus: "3 slip tests, 20 marks each" },
      { id: "CA-II", activity: { min: 45, max: 50 }, test: "Better of (Unit Test 1 + Unit Test 2) or IAT 2 (100)", slipBonus: "3 slip tests, 20 marks each" }
    ],
    testCap: 100, testToMarks: 50,
    slipTests: ["Air standard cycles", "Vapour power cycles", "IC engines", "IC engine testing", "IC engine auxiliary systems", "Gas turbine cycles"]
  },
  privacy: "Public pages store no names. Graded activity is logged against register numbers in a restricted Google Sheet only; the leaderboard uses opt-in nicknames."
};
