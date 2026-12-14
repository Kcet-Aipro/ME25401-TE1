# ME25401 Thermal Engineering – I (R2025) | KCET Cuddalore

Course site for B.E. Mechanical Engineering, Semester IV, 2026-27 (even semester). Faculty: Dr. S. Karthikeyan.

## Files
- `site-config.js` – the one file edited per cohort: dates, units, feature flags, assessment rules.
- `index.html` – home page with the five unit cards; a unit opens when its `ready` flag is true in `site-config.js`.
- `unit.html` – one page for every unit (`unit.html?n=2`): golden circle, key points with a Listen button and Tamil switch, formula gist, glossary search, worked examples that open after an attempt.
- `unit1.js`, `unit2.js` – unit content from the approved review sheets (`approved` and `tamilReviewed` flags control the draft notes).
- `kcet-banner.jpg` – college banner.
- `schedule.js`, `tests.html`, unit pages, practice, simulations – added stage by stage after approval.

## Rules followed
- Short sentences; Thanglish (Tamil with English technical words) with a switch to turn Tamil off; Tamil marked "under review" until approved.
- Every item stays inside the ME25401 syllabus; sources are acknowledged.
- Public pages store no names or marks. No question papers or answer keys are published here.
- Dates stay tentative until the college academic calendar is circulated.

## R2025 continuous assessment (two web portal entries, each out of 100)
- Activity marks 45 to 50 from engagement (quiz, GATE-standard review, MCQ, simulation, concept map).
- Test marks 50: CA-I from IAT 1 (100); CA-II from the better of Unit Test 1 + Unit Test 2 (50 + 50) or IAT 2 (100).
- Three slip tests (20 marks each) per entry are added as bonus to the test marks, capped at 100 and converted to 50.

## Publishing
Repository: https://github.com/Kcet-Aipro/ME25401-TE1 . Settings → Pages → Deploy from branch → `main` / root. The site then opens at https://kcet-aipro.github.io/ME25401-TE1/ . Turn flags on in `site-config.js` only after the content is approved.
