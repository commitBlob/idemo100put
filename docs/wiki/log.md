# Log

## 2026-12-27: Angular 13 to 14

Architecture page at the time: `angular-14.html` (since replaced).

- Node 16.20.2 for the app (build byte-identical to Node 22 on Angular 13).
- `ng update` core, CLI and Material 14; browser floor raised; `core-js` removed (scripts and styles 68 kB smaller).
- Verified: lint, 47 tests, production build, release-script test; 70 screens against Angular 13 (worst 0.035%);
  page text, addresses, form posts and console messages identical; mutation score 29.07% before and after.
- Not verified: real old phones; maps and charts (Google hosts were blocked where the work was done).
- Known gaps: `du-facts` error without charts; no privacy notice; see the business rules' open questions.

## 2026-12-28: Angular 14 to 15

Architecture page: `docs/architecture/angular-15.html`.

- Node 18.20.8 (build byte-identical to Node 16 on Angular 14). TypeScript 4.9.
- Material 15 with the new (MDC) components; theme limited to the components in use (stylesheet 110 kB to 89 kB,
  main script 1,277 kB to 1,350 kB). Unused tabs, checkbox and tooltip modules removed.
- One source fix: Sass `~` imports are no longer resolved.
- Verified: lint, 47 tests, production build, clean `npm ci`, release-script test; page addresses and form posts
  identical; mutation score 29.07% before, 29.11% after, no mutant newly surviving.
- Screens against Angular 14: the core step alone was identical (worst 0.009%). After Material, 62 of 70 within 0.5%;
  8 contact form states differ by 0.6% to 4.4% (text 1-2 px, dropdown position, focused button shade), accepted by
  the owner.
- Not verified: real phones; maps and charts (Google hosts were blocked where the work was done), so the browser
  walk reported chart errors on Angular 14 and 15 alike.

## 2026-12-28: Angular 15 to 16

No architectural change (same builder, test runner, deploy flow, Node and runtime packages), so no new picture;
`docs/architecture/angular-15.html` still describes the structure.

- Angular and Material 16.2, Zone.js 0.13; TypeScript 4.9 and Node 18.20.8 unchanged. No source changes.
- angular-eslint 16 removed two lint presets; copied to `tools/eslint/`. The effective rules are identical.
- Verified: lint, 47 tests, production build, clean `npm ci`, release-script test; 70 screens against Angular 15
  (worst 0.011%); mutation score 29.11% before and after. Stylesheet 89 kB to 68 kB, main script 1,350 kB to 1,370 kB.
- Not verified: real phones; maps and charts (Google hosts blocked), with the same chart errors on 15 and 16.

## 2026-12-28: Angular 16 to 17, Jasmine 5

No architectural change, so no new picture; `docs/architecture/angular-15.html` still describes the structure.

- Angular and Material 17.3, TypeScript 5.4, Zone.js 0.14, angular-eslint 17; Node 18.20.8 unchanged. The only
  source change for Angular: the spec dropped the deprecated `RouterTestingModule`.
- Jasmine 2.6 to 5.1 with `karma-jasmine` 5.1; two assertions now use `withContext`.
- Verified: lint, 47 tests, production build, clean `npm ci`; lint rules unchanged; mutation score 29.11% before and
  after Angular 17, every mutant with the same result. Screens: 84 of 90 within 0.5% of Angular 16; 6 mobile contact
  form states differ by up to 0.61% (field labels about 1 px higher), accepted by the owner.
- After Jasmine 5: 10 of 10 planted bugs caught. No full mutation score on Jasmine 5 (the run was stopped as too slow).
- Not verified: real phones; maps and charts (Google hosts blocked where the work was done).
- Business rules: no rule affected (test set-up only).


## 2026-12-28: Angular 17 to 18, Node 22

No architectural change, so no new picture; `docs/architecture/angular-15.html` still describes the structure.

- Angular and Material 18.2, angular-eslint 18, `eslint-plugin-deprecation` 3; TypeScript 5.4 and Zone.js 0.14
  unchanged. Node 18.20.8 to 22.24.0 (the owner's choice); the Angular 17 build was byte-identical on both.
- Source changes: `provideHttpClient` and `provideHttpClientTesting` replace the deprecated HTTP modules; the Material
  theme functions take the `m2-` prefix.
- Verified: clean `npm ci`, lint (same effective rules), 47 tests, production build, 10 of 10 planted bugs caught.
  Screens: all 90 within 0.25% of Angular 17 (text edges in the open date picker); addresses and form posts identical.
  `npm audit --omit=dev`: 13 findings before and after. Main script 1,397 to 1,380 kB, CSS 70 to 73 kB.
- Not done: full mutation run (the owner chose planted bugs).
- Not verified: real phones; maps and charts (Google hosts blocked where the work was done).
- Business rules: no rule affected.

## 2026-12-28: Angular 18 to 19

No architectural change, so no new picture; `docs/architecture/angular-15.html` still describes the structure.

- Angular and Material 19.2, angular-eslint 19, TypeScript 5.8, Zone.js 0.15; Node 22.24.0 unchanged.
- Source changes: `standalone: false` on 40 declarations; the Material theme replaces `mat.core()` with
  `elevation-classes` and `app-background`. Material's migration had also removed `mat.core-theme`; restored by hand.
- Test guard restored: `fakeAsync` now drains pending timers by default, so the specs pass `flush: false`.
- Verified: clean `npm ci`, lint, 47 tests, production build. Screens: all 90 within 0.01% of Angular 18; text,
  addresses and form posts identical. The browser walk gives the same results on 18 and 19 (it cannot pass where
  Google Charts is blocked). Main script 1,380 to 1,396 kB, CSS 73 to 71 kB.
- Planted bugs: 10 of 10 caught. The first run caught 9: the timer bug passed until `flush: false` was added.
  `npm audit --omit=dev`: 13 findings before and after.
- Not done: full mutation run (the owner chose planted bugs).
- Not verified: real phones; maps and charts (Google hosts blocked where the work was done).
- Business rules: no rule affected.

## 2026-12-28: Angular 19 to 20

No new picture; `docs/architecture/angular-15.html` still describes the structure. The build tool changed.

- Angular 20.3, Material 20.2, angular-eslint 20.7, karma 6.4; TypeScript 5.8, Zone.js 0.15, Node 22.24.0 unchanged.
- `application` builder instead of the webpack `browser` builder. Start-up scripts 1,433 to 1,078 kB (main 1,396 to
  1,043 kB); CSS 71 to 83 kB.
- The new builder dropped the RxJS patching imports: 47 tests passed while no page of the built site worked. Rewritten
  to pipeable operators; `rxjs-compat` removed. `platform-browser-dynamic` removed.
- Browser floor raised to Chrome 111 and Safari 16.2 (owner's choice) because of `color-mix()`. iPhones that stop at
  iOS 15 will show wrong colours in places.
- The deploy script on the server would have rejected the package (`prerendered-routes.json`); the file is deleted
  after the build.
- Google Fonts CSS is now copied into the built styles, so pages no longer wait for `fonts.googleapis.com`.
- Verified: clean `npm ci`, lint (two new deprecation warnings for the animations modules), 47 tests, build,
  release-script test with the real package, planted bugs 11 of 11, dev server pages and date picker.
- Screens: 85 of 90 within 0.5% of Angular 19. Five differ by 1.0 to 5.2%: Material 20's own styling (select arrow
  turns when open, darker focused option and button). Text, addresses and form posts identical.
- `moment` replaced by `date-fns` (owner's choice: `moment` is in maintenance only). Typed dates are read day first,
  with slashes, dots or dashes; a date typed without a year is no longer accepted. Screens, text and posted dates
  unchanged by the swap. Main 1,043 to 1,026 kB.
- `npm audit --omit=dev`: 13 findings before, 0 after.
- Not done: full mutation run (the owner chose planted bugs).
- Not verified: real phones, older browsers; maps and charts (Google hosts blocked where the work was done).
- Business rules: no rule affected.

## 2026-12-28: Date picker hover and departure before arrival

Both reported by the owner; neither came from the upgrades.

- A `button:hover` rule written for dialogs painted the calendar icon (off centre) and every calendar day, past ones
  too, solid yellow. Scoped to the site's buttons and dialogs; highlight moved onto the icon and no longer clipped.
- Departure could be before arrival. Now it must be a later day (owner's choice: at least one night), with a message
  in both languages, and the departure calendar starts the day after arrival.
- Guards: unit tests for the style rule and for the dates, and a hover step in CI's browser walk. Each was seen to
  fail before its fix.

## 2026-12-28: Angular 21, Vitest

- Angular, CLI and Material 21.2, TypeScript 5.9, angular-eslint 21.4. Node unchanged.
- The owner chose: convert templates to `@if`/`@for`, move from Karma to Vitest in the same pull request, remove
  `@angular/animations`, planted bugs instead of a mutation run.
- The converted templates tracked list items by object. Two loops build their list on every check, so their elements
  were rebuilt each time; six tests failed. They now track the key.
- Vitest: `fakeAsync` could not be kept (see [testing](testing.md)); the 56 tests keep their assertions.
- Production main 1,027 to 973 kB, mostly the animations package.
- Verified: clean `npm ci` and CI's steps, lint (no warnings left), 56 tests, planted bugs 14 of 14.
- Screens: 90 compared with Angular 20; see the pull request for the result.
- `npm audit --omit=dev`: 0. Development tools: 68 findings before and after; removing Protractor and
  `@angular-devkit/build-angular` would leave 32 (measured on a copy of the lockfile, not done).
- Not verified: real phones, older browsers; maps and charts (Google hosts blocked where the work was done).
- Business rules: no rule affected.
- Before merging, the built Angular 20 and 21 sites were compared on what screenshots had not touched: article pages,
  live language change, gallery arrows and dots, menu, back buttons. No difference apart from the randomly chosen
  fact. Those clicks are now unit tests (62 in all), each seen to fail with its feature broken.
- Found in that comparison, older than this upgrade: swiping does not work (see [architecture](architecture.md)).
- Swiping fixed in the same pull request: a small directive replaces HammerJS, in the direction the old code had.
  Tests first: unit tests and a real-touch step in the browser walk failed before the fix. 64 tests. Main 973 to 952 kB.

## 2026-12-28: Angular 21 to 22

- Angular, CDK, Material and CLI 22.3, TypeScript 6.0, angular-eslint 22.9, ESLint 10. Node unchanged (22.24.0).
- Before the update, on 21: Playwright end-to-end tests replaced Protractor; lint moved to flat config, with the same
  findings as before on a file of deliberate violations (95 of 95).
- HTTP now uses `fetch`. The end-to-end form test fails on the Angular 21 build (`xhr`) and passes on 22.
- Verified: lint, 65 unit tests, 21 end-to-end tests (five runs in a row on 21), planted bugs 15 of 15 (unit) and
  5 of 5 (end-to-end). `npm audit`: 68 findings to 5, none critical; production 0.
- Screens: 90 compared with Angular 21. Two mobile dialog shots differed above 0.5%: the focus highlight on the OK
  button was caught in one shot and not the other. Fresh shots of that dialog from both builds are identical.
- Main script 952 to 975 kB (gzip 195 to 201 kB).
- Not verified: real phones, Safari, Firefox, older browsers; real maps and charts (Google hosts blocked where the
  work was done); a real enquiry.
- Business rules: no rule affected.
- Older than this upgrade, unchanged: the hidden About Us page throws (now reported as NG0957); `du-facts` errors
  without charts.

## 2026-12-31: Editing through Pages CMS

- Apartment content moved from TypeScript to `src/content/apartments/*.json`; `.pages.yml` defines the forms.
- The tests held fixed prices and photo names, so the first price change would have blocked releases. They now read the
  content files.
- Verified: lint, 68 unit and 21 end-to-end tests, release-script test; browser walk with the same chart errors as 1.10.0
  (Google hosts blocked where the work was done). Screens against 1.10.0: identical
  except the photo dialog on low windows (now fits the window) and home page covers on phones (cropped, no longer squashed).
- Edit drill on a copy: all prices, texts, facilities and photo orders changed and a 12-megapixel phone photo added to
  each apartment. It showed that upright photos pushed the gallery dots off the screen; fixed.
- `.pages.yml` and the content files checked with the Pages CMS 3.12.0 source: no errors, and reading and writing a file
  gives the same bytes.
- Pages CMS writes to a `content` branch, not to `master`: a bypass for it would have let an outside service change the
  live site's code. `publish-content.test.sh` tries code, workflows, links, renames and broken content (all refused), and
  a release that moves `master` in the middle.
- Not verified: Pages CMS itself on this repository, and the content workflows on GitHub (they run only from `master`).
