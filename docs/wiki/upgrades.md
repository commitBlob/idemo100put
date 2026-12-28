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
- 18 next (check by lookup): it allows Node 22. The copied lint presets use rules that `typescript-eslint` 8 removes,
  so expect to move them to their replacements. `rxjs-compat` and the old RxJS style are still here.
