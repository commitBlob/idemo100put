# Apartments Dubrovnik Center

Website for https://www.apartmentsdubrovnik-center.com, built with Angular and hosted on cPanel.

## Development

- Angular 22. The Node version that builds the app is in `.nvmrc`; CI uses Node 22 for the release and browser-check tools.
- `npm ci`, then `npm start` (development server), `npm test` (unit tests), `npm run lint`, `npm run build:prod` (build into `dist/`).
- Unit tests run with Vitest in a headless browser. Set `CHROME_BIN` to use an installed Chrome, or run
  `npx playwright install chromium` once.
- `npm run e2e` builds the site and runs the end-to-end tests (Playwright) on it. CI runs them on every change.

Notes on the code: `docs/wiki/`. Business rules: `docs/BUSINESS_LOGIC.md`.

## Editing content

Prices, texts, facilities, addresses, gallery and cover photos of the apartments are edited in
[Pages CMS](https://app.pagescms.org), without touching code. `.pages.yml` defines the forms; the content is in
`src/content/apartments/` and the photos in `src/assets/images/apartments/`.

- **Saving publishes.** Each save is a commit on the `content` branch (`content(lavanda): ...`). `content.yml` moves it to
  `master`, which releases it like any other change: about 10 to 15 minutes until it is live, without approval. Uploading a photo alone publishes nothing; saving the apartment does.
- **Undo:** revert the commit on GitHub, or roll back the release (below).
- **When a check fails,** the edit stays on `content`, the live site and other releases are not affected, and a GitHub issue
  says what is wrong. It closes itself once the content is fixed.
- **Only texts and photos get through.** `scripts/publish-content.sh` refuses any other changed file on `content`, so
  Pages CMS cannot change the website's code. Change `.pages.yml` by pull request to `master`.
- The build shrinks big photos and removes where they were taken. **The originals, with that information, stay visible in
  this public repository**, so editors should not upload private photos.

Set up once:

1. Sign in to Pages CMS with GitHub and install its GitHub App for this repository only. Do **not** let it bypass the
   protection of `master`.
2. Open <https://app.pagescms.org/github/commitBlob/idemo100put/content>. Editors must use this address: without
   `/content` the project opens on `master`, where their saves are refused.
3. Make one small test edit there, then invite editors by e-mail under Collaborators. They need no GitHub account.

The `content` branch is created and kept up to date automatically. Do not delete it while an edit is waiting on it.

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
| `content(...): ...`                        | patch, listed under "Content". Written by Pages CMS |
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
