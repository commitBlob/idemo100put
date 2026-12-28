# Log

## 2026-12-27: Angular 13 to 14

Architecture page at the time: `angular-14.html` (since replaced).

- Node 16.20.2 for the app (build byte-identical to Node 22 on Angular 13).
- `ng update` core, CLI and Material 14; browser floor raised; `core-js` removed (scripts and styles 68 kB smaller).
- Verified: lint, 47 tests, production build, release-script test; 70 screens against Angular 13 (worst 0.035%);
  page text, addresses, form posts and console messages identical; mutation score 29.07% before and after.
- Not verified: real old phones; maps and charts (Google hosts were blocked where the work was done).
- Known gaps: `du-facts` error without charts; no privacy notice; see the business rules' open questions.
