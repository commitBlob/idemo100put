---
files: [package.json, angular.json, tsconfig.json]
---
# Angular upgrades

One major version per pull request. Core and CLI first (with `@angular-eslint/schematics` of the same major), then
Material. Run `ng update` from a scratch install of the target CLI with `NG_DISABLE_VERSION_CHECK=1`.

- 12 to 13: moved TSLint to ESLint first. Material 13 turned calendar cells into buttons, so a global
  disabled-button style broke the date picker. `.browserslistrc` became necessary.
- 13 to 14: no manual code changes. The `@nrwl/cli` override went. `core-js` removed with the new browser floor.
- 15 next: Material components are rebuilt (MDC). Expect visual differences; keep screenshot baselines.
