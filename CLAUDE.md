# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Angular 9 marketing site for a small German beekeeping business ("Honig" = honey). Built on the
Paper Kit Bootstrap theme, deployed as a static site to Firebase Hosting, with Firestore/Storage
used for a couple of dynamic pieces (contact form, product images).

## Commands

- `npm start` — `ng serve`, dev server at `http://localhost:4200`.
- `npm run build` — `ng build` (add `--configuration production` for the prod build: AOT,
  minification, `environment.prod.ts` swapped in via `fileReplacements`).
- `npm test` — `ng test`, Karma/Jasmine in Chrome. Single run (CI-style): `ng test --watch=false`.
  Single spec file: `ng test --include='**/honig.component.spec.ts'`.
- `npm run lint` — `ng lint` (TSLint + codelyzer, config in `tslint.json`).
- `npm run e2e` — `ng e2e` (Protractor, config in `protractor.conf.js`), boots the dev server first.
- `ng deploy` — builds and deploys to Firebase Hosting via the `@angular/fire` builder
  (`firebase.json` / `.firebaserc`, hosting target `honig-143a7`). Equivalent to `firebase deploy`
  after a build.
- `npm run install:clean` — nukes `node_modules`/`package-lock.json`, reinstalls, starts dev server.

## Architecture

**Routing** (`src/app/app.routing.ts`) uses hash-based routing (`useHash: true`, so URLs look like
`/#/home`) with four routes: `home` → `ComponentsComponent`, `home/regionalerHonig` →
`ImkereiComponent`, `impressum` and `sachkunde` → static legal/info pages under `src/app/examples/`.

**Module layout:**
- `AppModule` — root; wires up `AngularFireModule.initializeApp(environment.firebase)`,
  Firestore, and Storage, and declares the app-shell pieces that live outside feature modules:
  navbar, footer, and the order modal (`src/app/shared/`).
- `ComponentsModule` (`src/app/components/`) — the actual site content: `ComponentsComponent` is
  the one-page-scroll home view that composes `CarouselComponent`, `HonigComponent` (honey
  products), `ImkereiComponent` (about the apiary), `ProdukteComponent` (product list).
- `ExamplesModule` (`src/app/examples/`) — standalone legal pages (Impressum, Sachkundenachweis)
  with no cross-links into `ComponentsModule`.

**Firebase usage** — this is the one place the app isn't purely static:
- `src/environments/environment.ts` / `environment.prod.ts` are **gitignored** and must supply an
  `environment.firebase` config object locally (project `honig-143a7`) for anything Firebase-backed
  to work; the versions tracked in git history are placeholders.
- `ImageUrlService` (`src/app/services/imageUrl.service.ts`) resolves product image URLs from
  Firebase Storage at `assets/img/{filename}.jpg` at runtime rather than the images being bundled
  from `src/assets/img` — see commit history ("Remove img/product assets from src code") for why.
- The order/contact modal (`src/app/shared/order/order.component.ts`) writes a document into the
  Firestore `mail` collection on submit; delivery is handled by the Firebase "Trigger Email"
  extension listening on that collection, not by any code in this repo.

**Styling** is theme-driven rather than component-scoped: `angular.json` globally injects
Bootstrap, `src/assets/sass/paper-kit.scss`, `demo.css`, and `nucleo-icons.css` for both `build`
and `test`. Component `.scss` files hold only page-specific overrides on top of that.
