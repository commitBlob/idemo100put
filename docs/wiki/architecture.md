---
files: [src/app/app.module.ts, src/app/shared/routes/route-definitions.ts, src/app/shared/languages/languages.service.ts, src/app/shared/labels/labels.data.ts, src/index.html, src/main.ts, src/app/shared/apartments/apartments.ts, src/content/apartments/lavanda.json, .pages.yml]
---
# Architecture

- Angular 22 single-page app on Zone.js (`provideZoneChangeDetection` in `main.ts`), NgModules (no standalone components), no lazy loading, Angular Material 22 (MDC). Components use `ChangeDetectionStrategy.Eager`; HTTP uses `fetch`.
- Built by the `application` builder (esbuild). Unit tests are a separate, unoptimised build, so they do not exercise
  the production build. CI's browser walk does.
- Templates use `@if` and `@for`. A loop over a list built on every check (`generateArray`) must track a key,
  not the object, or its elements are rebuilt each time.
- Apartment content (prices, texts, facilities, address, photo lists, covers) is JSON in `src/content/apartments/`, edited
  through Pages CMS and compiled into the build. `apartments.ts` adds the names, which the form does not offer: they are
  also in the enquiry form and the map. Adding an apartment still needs code.
- Other content is in TypeScript files; there is no content server. Services that call `./api/...` for content are left over
  and unused or failing (About Us page).
- The only server call that works is `POST ./api/contactform.php`. That script is not in the repository.
- Language: `LanguagesService` pushes `eng` or `cro`; components pick their own text, shared labels use the `label` pipe.
- Google Maps and Google Charts load from Google in `index.html`. Code must cope with them arriving late or not at all.
  Known gap: leaving `du-facts` when the charts script never loaded throws (`unsubscribe` of undefined).
- Forms use the `Untyped` classes written by the Angular 14 migration.
- Angular Material builds the date picker from plain `<button>` elements: never style `button` site-wide.
- Enquiry dates: departure must be after arrival (form validator in `contact-form.component.ts`). The mail script on
  the server does not check this.
- RxJS 6 with pipeable operators. Import operators, never `rxjs/add/...`: the build drops such imports and the
  operator is then missing at run time.
- The services return `of(throwError(...))` on an HTTP error, so subscribers receive an Observable as data (old bug).
- Dates are native `Date` with `date-fns` (`moment` is gone). `src/app/shared/date-adapter.ts` sets how typed dates
  are read (day first) and shown.
- Swiping photos and facts is `shared/swipe/swipe.directive.ts` (touch and pen only; up and down still scrolls).
  Right shows the next item, left the previous,
  round both ends (the owner's choice). HammerJS is gone: it was imported without `HammerModule`, so swiping did nothing.
- No `@angular/animations`: Material animates with CSS. Tests switch that off with `MATERIAL_ANIMATIONS`.
