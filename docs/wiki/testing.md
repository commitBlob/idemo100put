---
files: [angular.json, src/app/app.spec.ts, src/styles/buttons.spec.ts, scripts/server-fetch-release.test.sh, playwright.config.js, e2e/fixtures.js]
---
# Testing

`npm run lint`, `npm test` (68 tests), `npm run build:prod`, then CI's end-to-end tests, browser walk and
release-script test.

Unit tests run with Vitest (`@angular/build:unit-test`) in headless Chromium. `CHROME_BIN` points it at an installed
Chrome; without it, run `npx playwright install chromium` once. A failed test saves screenshots, which git ignores.

Do not use `fakeAsync`: Vitest loads Angular's packages with native `async`/`await`, which it cannot control, so
navigation never finishes and pages stay empty. `app.spec.ts` uses Vitest's fake clock instead, and `closingPages`
fails a test whose page leaves a timer running.

End-to-end tests (`e2e/`, `npm run e2e`) drive the production build in Chrome: every page, the menu, both languages,
the gallery with real touch swipes, and the enquiry form down to the request it sends. `e2e/fixtures.js` stubs Google
Maps and Charts, blocks everything else outside the machine, and fails a test on any script error. So they say nothing
about real maps and charts.

`npm run build:prod` ends with `scripts/check-workflow-patterns.js`: the script names the workflows look for must
match what was built. The host check still looked for `main.HASH.js` a whole upgrade after the build stopped writing it.

The browser walk runs the production build with the real Google scripts, and again after the release build. Unit
tests are compiled differently and stayed green on Angular 20 while every page of the built site was broken. The walk
also hovers the booking date picker and swipes the photos with real touches: unit tests cannot do either.

**Never write today's prices, texts or photo names into a test.** Editors change them, a failing test blocks every
release, and they cannot see why. Compare with the files in `src/content/apartments/`, or give the test its own content
(`withNote` in `app.spec.ts`).

## Extra gates for an upgrade (not kept in the repository)

- Screenshots of 90 states before and after, desktop and mobile. Count a pixel as changed only above 16/255:
  image resampling gives small differences between identical runs.
- Mutation testing: the figures below came from StrykerJS 7.3.0 and its Karma runner, about 35 to 40 minutes a run.
  It has not been set up for Vitest. About 970 of the 2353 mutants are in content loaded once at start ("static")
  and take most of the time.
- Quick check when a full run is not worth it: plant deliberate bugs one at a time and expect the tests to fail.
  Fourteen bugs, about 2 minutes on Angular 21; all caught. Parallel copies that share `node_modules` can fail to
  load a test file: rerun those one at a time. It does not replace the mutation score.
- Baseline: **29.07%** (684 of 2353) on Angular 13 and 14, **29.11%** (685 of 2353) on 15, 16 and 17. Not run on 18, 19 or 20. Most survivors are content that no test reads.
