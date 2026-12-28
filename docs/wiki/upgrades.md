---
files: [package.json, angular.json, tsconfig.json]
---
# Angular upgrades

One major version per pull request. Core and CLI first (with `@angular-eslint/schematics` of the same major), then
Material. Run `ng update` from a scratch install of the target CLI with `NG_DISABLE_VERSION_CHECK=1`.

- 12 to 13: moved TSLint to ESLint first. Material 13 turned calendar cells into buttons, so a global
  disabled-button style broke the date picker. `.browserslistrc` became necessary.
- 13 to 14: no manual code changes. The `@nrwl/cli` override went. `core-js` removed with the new browser floor.
- 14 to 15: Sass no longer resolves `~`; use a relative path or a package name. `ng update @angular/material` only
  switches to the `legacy-*` components; then run `ng generate @angular/material:mdc-migration`. MDC form fields need
  `<mat-label>` for a floating label. The theme includes one mixin per component in use: add one when using another.
  The form overrides in `src/styles/mainStyle.scss` name internal `mdc-*` classes, so look at the contact form first
  after any Material upgrade.
- 15 to 16: no source changes; Zone.js 0.13. angular-eslint 16 removed the `ng-cli-compat` presets, now copied into
  `tools/eslint/`. Screens unchanged; Material's stylesheet shrank.
- 16 to 17: TypeScript 5.4, Zone.js 0.14, angular-eslint 17 with `typescript-eslint` 7 (lint rules unchanged).
  Only source edit: the spec dropped the deprecated `RouterTestingModule`. Angular 17 removes the styles of destroyed
  components, so screenshots must also reach pages by navigating inside the app, not only by loading each address.
- 17 to 18: Node 22, angular-eslint 18. The update swaps `HttpClientModule` for `provideHttpClient` but reformats the
  whole `@NgModule`: put the old layout back. Material renames its theming functions with an `m2-` prefix.
  `eslint-plugin-deprecation` must be 3, or its old `typescript-eslint` utilities break angular-eslint's peers.
- 18 to 19: TypeScript 5.8, Zone.js 0.15, angular-eslint 19. Declarations are marked `standalone: false`; the
  migration also re-indents every decorator, so put the old layout back. angular-eslint 19 dropped
  `no-host-metadata-property`; `no-restricted-syntax` keeps the ban. **Material 19's theme migration deletes
  `mat.core-theme(...)`** (it matches any name starting `mat.core`): restore that line. Screens cannot show ripple or
  option colours, so compare the `--mat-`/`--mdc-` variables in the built stylesheet. Zone.js 0.15 makes `fakeAsync`
  drain pending timers by default: the specs pass `flush: false` so a timer left running still fails them.
- 19 to 20: TypeScript 5.8, angular-eslint 20. Core and Material go in one commit. `moduleResolution` becomes
  `bundler`; an unclosed `<app-root>` in `index.html` now fails lint. The Material migration again deletes
  `mat.core-theme(...)`. Material's colours use `color-mix()`, so the browser floor rose. Moved to the `application`
  builder, which needs: `outputPath.browser: ""`; no `rxjs/add/...`
  imports; deleting `prerendered-routes.json` (the server rejects `.json`); new script names in CI's live check.
  Read the build's "Ignoring this import" warnings, and walk the built site. `moment` was replaced by `date-fns` in
  the same pull request (the builder also leaves out `moment`'s locales).
- 20 to 21: TypeScript 5.9, angular-eslint 21, Zone.js kept at 0.15. The core migration converts every template to
  `@if`/`@for` and writes `track item`: **give loops over freshly built lists a stable key**, or dev mode fails with
  NG0100. TestBed is zoneless unless the builder or the test setup provides Zone change detection. Components without
  a selector and with similar templates warn about colliding IDs (NG0912). `@angular/animations` removed. Karma
  replaced by Vitest, which needs `@angular/build` builders, `zone.js` as the polyfill entry, no `typeRoots`, and
  tests without `fakeAsync`.
- 21 to 22: TypeScript 6.0, angular-eslint 22. Before the update, on 21: lint moved to flat config (`eslint.config.js`,
  ESLint 10; angular-eslint 22 reads nothing else) and Playwright end-to-end tests replaced Protractor (22 removes its
  builder). **Unset `NODE_PATH` or any global Prettier for `ng update`**, or it reformats every file it touches. The
  migrations add `withXhr()`, `strictTemplates: false` and two suppressed diagnostics: all removed (HTTP now uses
  `fetch`). TypeScript 6 is strict by default, so `tsconfig.json` says `"strict": false`, and `baseUrl` went.
  angular-eslint dropped `no-conflicting-lifecycle`. Dev mode now warns NG0956 where a loop over a rebuilt list
  tracks by identity.
- 23 next (check by lookup): Node 22 support ends in April 2027; `platformBrowserDynamic` is deprecated.
