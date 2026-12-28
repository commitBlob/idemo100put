---
files: [karma.conf.js, src/test.ts, src/app/app.spec.ts, scripts/server-fetch-release.test.sh]
---
# Testing

`npm run lint`, `npm test` (56 tests), `npm run build:prod`, then CI's browser walk and release-script test.

The browser walk is the only repository gate that runs the production build. Unit tests are compiled differently and
stayed green on Angular 20 while every page of the built site was broken. The walk also hovers the booking date
picker: unit tests cannot hover.

## Extra gates for an upgrade (not kept in the repository)

- Screenshots of 90 states before and after, desktop and mobile. Count a pixel as changed only above 16/255:
  image resampling gives small differences between identical runs.
- Mutation testing with StrykerJS 7.3.0 and the Karma runner, coverage analysis off: about 35 to 40 minutes a run.
  Since Jasmine 5, `perTest` no longer hangs, but a full `perTest` run is slower still (over two hours): about 970
  of the 2353 mutants are in content loaded once at start ("static") and take most of the time.
- Quick check when a full run is not worth it: plant deliberate bugs one at a time and expect the tests to fail.
  Ten bugs, about 6 minutes; all caught on Angular 17, 18, 19 and 20 with Jasmine 5. It does not replace the mutation score.
- Baseline: **29.07%** (684 of 2353) on Angular 13 and 14, **29.11%** (685 of 2353) on 15, 16 and 17. Not run on 18, 19 or 20. Most survivors are content that no test reads.
