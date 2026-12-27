# Apartments Dubrovnik Center

Website for https://www.apartmentsdubrovnik-center.com, built with Angular and hosted on cPanel.

## Development

- Node version is in `.nvmrc`. On Node 17 or later set `NODE_OPTIONS=--openssl-legacy-provider`.
- `npm ci`, then `npm start` (development server), `npm test` (unit tests), `npm run build:prod` (build into `dist/`).

## Releasing

Merging to `master` publishes the website. GitHub tests, builds and publishes a release with `website.zip`;
the server looks for a new release every 5 minutes and installs it. GitHub holds no key to the server.

- The version comes from commit messages ([Conventional Commits](https://www.conventionalcommits.org)):
  `fix:` patch, `feat:` minor, `feat!:` major. `docs:`, `test:`, `ci:` and plain `chore:` publish nothing.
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
