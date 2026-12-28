# Apartments Dubrovnik Center

Website for https://www.apartmentsdubrovnik-center.com, built with Angular and hosted on cPanel.

## Development

- Angular 22. The Node version that builds the app is in `.nvmrc`; CI uses Node 22 for the release and browser-check tools.
- `npm ci`, then `npm start` (development server), `npm test` (unit tests), `npm run lint`, `npm run build:prod` (build into `dist/`).
- Unit tests run with Vitest in a headless browser. Set `CHROME_BIN` to use an installed Chrome, or run
  `npx playwright install chromium` once.
- `npm run e2e` builds the site and runs the end-to-end tests (Playwright) on it. CI runs them on every change.

Notes on the code: `docs/wiki/`. Business rules: `docs/BUSINESS_LOGIC.md`.

## Releasing

Merging to `master` publishes the website. GitHub tests, builds and publishes a release with `website.zip`;
the server looks for a new release every 5 minutes and installs it. GitHub holds no key to the server.

Versioning is fully automated with [semantic-release](https://github.com/semantic-release/semantic-release), the same
way as in [folioAngular](https://github.com/commitBlob/folioAngular). Each release commits its version to `package.json`.
Use [Conventional Commits](https://www.conventionalcommits.org/):

| Commit message                             | Release |
| ------------------------------------------ | ------- |
| `fix: ...` / `perf: ...`                   | patch   |
| `chore(deps): ...` / `chore(upgrade): ...` | patch, listed under "Dependency Upgrades" in the notes |
| `feat: ...`                                | minor. Angular upgrades are features: `feat(upgrade): ...` |
| `feat!: ...` / `BREAKING CHANGE:` footer   | major   |

Other types (plain `chore:`, `docs:`, `test:`, `ci:`, `refactor:`) publish nothing.

- The release job pushes the version to protected `master` with the `RELEASE_PAT` secret, kept in the `release`
  environment (`master` only). When that token expires, releases stop until it is replaced.
- The footer shows the live version and commit.
- The CI run fails if the live site does not show the new version within 20 minutes.
- **Roll back:** on GitHub, edit the older release and tick "Set as the latest release".

## The server side

`scripts/server-fetch-release.sh` is installed by hand, outside `public_html`, and releases never update it.
It accepts only website files and never touches `api/`, `.well-known/`, `cgi-bin/` or `.htaccess`.
A release with a new kind of file is rejected until the script's allowed list is updated on the server too.

- Location: `~/site-releases/fetch-release.sh`; history in `~/site-releases/log`
- cPanel > Cron Jobs: `*/5 * * * * /bin/bash $HOME/site-releases/fetch-release.sh`
- **Stop automatic updates:** delete that cron job.

The mail script (`api/`) and its settings live on the server only and are never in this repository.
