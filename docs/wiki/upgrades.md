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
- 17 next (check by lookup): it needs Node 18.13 or later. The copied lint presets use rules that newer
  `typescript-eslint` majors remove, so expect to move them to their replacements. `rxjs-compat` and the old RxJS
  style are still here.
