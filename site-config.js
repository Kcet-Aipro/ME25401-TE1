/* ME25401 site settings. EACH NEW COHORT: edit only this file and schedule.js (see README.md). */
window.SITE = {
  course: "ME25401", title: "Thermal Engineering – I",
  siteUrl: "https://kcet-aipro.github.io/ME25401-TE1/",
  regulation: "R2025", cohort: "2026–27", startDate: "2026-12-21",
  myRecord: false,   /* My record (PIN): set true after PINs are issued (menu ME25401 > Generate PINs) */
  updated: "19 Dec 2026",
  /* s0 = first session number of the unit in schedule.js */
  units: [
    {n:1, r:"I",   s0:2,  short:"Air Standard Cycles",  name:"Air Standard Cycles",                     ta:"Air standard cycles (காற்றுத் திட்டச் சுழற்சிகள்)",       c:"#c43d52", t:"#fbe9ec", ready:true},
    {n:2, r:"II",  s0:14, short:"Vapour Power Cycles",  name:"Vapour Power Cycles",                     ta:"Vapour power cycles (நீராவி ஆற்றல் சுழற்சிகள்)",      c:"#2f7d46", t:"#e6f3ea", ready:false},
    {n:3, r:"III", s0:25, short:"IC Engines",           name:"Internal Combustion Engines",             ta:"IC engines (உள் எரி பொறிகள்)",                         c:"#6a4c93", t:"#efe9f6", ready:false},
    {n:4, r:"IV",  s0:36, short:"Engine Testing",       name:"IC Engine Testing",                       ta:"Engine testing (பொறிச் சோதனை)",                          c:"#14877c", t:"#e0f3f1", ready:false},
    {n:5, r:"V",   s0:47, short:"Auxiliary Systems",    name:"IC Engine Auxiliary Systems",             ta:"Auxiliary systems (பொறித் துணை அமைப்புகள்)",                  c:"#c98512", t:"#fbf0da", ready:false},
    {n:6, r:"VI",  s0:58, short:"Gas Turbines and Jets",name:"Gas Turbines and Jet Propulsion",         ta:"Gas turbine, jet propulsion (வாயு டர்பைன், ஜெட் உந்துவிசை)", c:"#8e3b2f", t:"#f6e3df", ready:false}
  ],
  readyDates: {1:"21 Dec 2026", 2:"20 Jan 2027", 3:"2 Feb 2027", 4:"16 Feb 2027", 5:"8 Mar 2027", 6:"22 Mar 2027"},
  /* A unit opens by itself on its date (ISO) once its pack is uploaded (packReady). */
  /* Exam dates for the Last-24-hours countdown. Type a date as "YYYY-MM-DD"; leave "" to show "date to be announced". Slip tests come from the calendar. */
  exams: [{name:"IAT 1 (tentative)", units:"I–II", d:"2027-02-15"}, {name:"Unit Test 1 (tentative)", units:"III–IV", d:"2027-03-08"}, {name:"Unit Test 2 (tentative)", units:"V–VI", d:"2027-04-05"}, {name:"IAT 2 (tentative)", units:"I–VI", d:"2027-04-12"}, {name:"End-semester examination", units:"I–VI", d:"2027-05-05"}],
  /* Participation passport: CA-I/CA-II split for date-based strands (tentative until the academic calendar) and the counts for each strand. Keep in step with the register Settings rows 12-17. */
  strands: {split:"2027-02-26", habit:20, learn:8, practise:4, apply:1, team:1},
  openOn: {2:"2027-01-20", 3:"2027-02-03", 4:"2027-02-23", 5:"2027-03-08", 6:"2027-03-20"}, packReady: {2:true, 3:true, 4:true, 5:true, 6:true},
  /* R2025: CA 40 % + ESE 60 %. Split of CA follows the ME25401 syllabus; the faculty may adjust it (see tests.html). */
  ca: { split:{quiz:10, assignments:20, gate:20, test:50}, assignMin:45, assignMax:50, slipMarks:20, slipPerEntry:2, testCap:100,
        entries:{ "CA-I":{units:[1,2,3], test:"IAT 1 (100)"}, "CA-II":{units:[4,5,6], test:"best of UT1+UT2 (50+50) or IAT 2 (100)"} },
        attendanceMarks:"1–5 (R2025 clause 11.3), added to each entry, entry capped at 100" },
  analytics: { endpoint: "https://script.google.com/macros/s/AKfycbwTOcoJLc5WsCgE1RPvJ2jDkwJ0L148HLXKlB3EF7JCw7aXvghRkKmh2OaXGRG6Cg5gOA/exec" /* register web app (Apps Script) */, showCounter:false },
  leaderboard: { optIn:true, top:10 },
  ask: { faculty:true }
};
/* Open a unit on its date, or at once in Self-learning mode once its pack is uploaded. ?today=YYYY-MM-DD previews a date. */
(function(S){var q=new URLSearchParams(location.search).get("today"),d=new Date(),p=function(n){return(n<10?"0":"")+n},t=q||d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());var self=false;try{self=JSON.parse(localStorage.getItem("te1_mode"))==="self"}catch(e){}S.units.forEach(function(u){if(!u.ready&&S.packReady[u.n]&&(self||(S.openOn[u.n]&&t>=S.openOn[u.n])))u.ready=true})})(window.SITE);
