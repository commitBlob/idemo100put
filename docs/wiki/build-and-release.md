---
files: [.nvmrc, .browserslistrc, .github/workflows/ci.yml, .releaserc.json, scripts/set-version.js, scripts/server-fetch-release.sh, scripts/browser-walk.js, scripts/check-content.js, scripts/shrink-photos.js, scripts/publish-content.sh, .github/workflows/content.yml, .github/workflows/content-saved.yml]
---
# Build and release

- `.nvmrc` (Node 22) builds, lints and tests the app. The built site was byte-identical on Node 18.20.8 and 22.24.0.
- `semantic-release` and `playwright-core` need Node 20 or later. CI pins their Node (`TOOLS_NODE_VERSION`) apart from
  `.nvmrc`, so the two can move separately.
- Browsers: see `.browserslistrc` (releases from about 2023). Zone.js is the only polyfill.
- `build:prod` deletes `dist/prerendered-routes.json`: the server's script rejects `.json` files.
- Content edits: Pages CMS writes to `content`; `content-saved.yml` only signals; `content.yml` runs `publish-content.sh`
  from `master`, which refuses everything but apartment JSON and photos, then merges to `master` and back. The bypass
  of `master` stays with `RELEASE_PAT`; Pages CMS never gets one.
- `workflow_run` is used because it runs the file on `master` and may use the `release` environment. A workflow
  triggered by a push to `content` would run whatever that branch holds.
- `check-content.js` runs before the unit tests and the production build. `shrink-photos.js` runs after the build, on `dist/`
  only: longest side 1600 px, GPS data removed, other photos untouched.
- Pages CMS gives uploads random names (`rename: random`), because one name with a space or an accent makes the server
  refuse the whole release.
- The server never deletes old photos: one removed from a gallery can still be opened by its address.
- The build downloads Google Fonts CSS and copies it into the output, so it needs network access.
- Merging to `master` publishes the live site: `feat`, `fix`, `perf`, `content`, `chore(upgrade)` and `chore(deps)` release.
- The server pulls releases itself; details and roll-back are in the root README.
