---
files: [.nvmrc, .browserslistrc, .github/workflows/ci.yml, .releaserc.json, scripts/set-version.js, scripts/server-fetch-release.sh, scripts/browser-walk.js]
---
# Build and release

- `.nvmrc` (Node 18) builds, lints and tests the app. Node 18 no longer receives security fixes either; Angular 17
  needs it at 18.13 or later, and Angular 18 allows 22.
- `semantic-release` and `playwright-core` need Node 20 or later, so CI switches to Node 22 for those steps only.
- Browsers: see `.browserslistrc` (releases from about 2021). Zone.js is the only polyfill.
- Merging to `master` publishes the live site: `feat`, `fix`, `perf`, `chore(upgrade)` and `chore(deps)` release.
- The server pulls releases itself; details and roll-back are in the root README.
