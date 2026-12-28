---
files: [karma.conf.js, src/test.ts, src/app/app.spec.ts, scripts/server-fetch-release.test.sh]
---
# Testing

`npm run lint`, `npm test` (47 tests), `npm run build:prod`, then CI's browser walk and release-script test.

## Extra gates for an upgrade (not kept in the repository)

- Screenshots of 70 states before and after, desktop and mobile. Count a pixel as changed only above 16/255:
  image resampling gives small differences between identical runs.
- Mutation testing with StrykerJS 7.3.0 and the Karma runner, **coverage analysis off**. With `perTest`, the old
  Jasmine hangs and every mutant times out. About half an hour per run.
- Baseline: **29.07%** (684 of 2353) on Angular 13 and 14, **29.11%** (685 of 2353) on 15 and 16. Most survivors are content that no test reads.
