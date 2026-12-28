---
files: [src/app/app.module.ts, src/app/shared/routes/route-definitions.ts, src/app/shared/languages/languages.service.ts, src/app/shared/labels/labels.data.ts, src/index.html, src/polyfills.ts]
---
# Architecture

- Angular 18 single-page app, NgModules (no standalone components), no lazy loading, Angular Material 18 (MDC).
- Content is in TypeScript files; there is no content server. Services that call `./api/...` for content are left over
  and unused or failing (About Us page).
- The only server call that works is `POST ./api/contactform.php`. That script is not in the repository.
- Language: `LanguagesService` pushes `eng` or `cro`; components pick their own text, shared labels use the `label` pipe.
- Google Maps and Google Charts load from Google in `index.html`. Code must cope with them arriving late or not at all.
  Known gap: leaving `du-facts` when the charts script never loaded throws (`unsubscribe` of undefined).
- Forms use the `Untyped` classes written by the Angular 14 migration.
- Old RxJS style (`rxjs/add/operator`, `rxjs-compat`) is still used; RxJS 7 would need it removed first.
