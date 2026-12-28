# Architecture

Verified from the local working tree on 2026-12-28. This is a static browser application with an optional Google Sheets data bridge. No deployed runtime or spreadsheet was inspected.

## Overall structure

```mermaid
flowchart LR
  U[Admin or guest] --> H[index.html shell]
  H --> J[app.js views and state]
  T[brief-id.js translations] --> J
  C[access-config.js browser config] --> J
  J <--> L[Browser localStorage]
  J -->|Admin read/save via form and iframe| G[Apps Script web app: Code.gs]
  G <--> S[Google Sheets: Themes, Briefs, Milestones]
  V[Vercel static hosting and rewrites] --> H
```

## Frontend

`index.html` contains the access gate, topbar/sidebar, empty `<main id="view">`, search and editing dialogs, inline SVG symbols, and script/style imports. `app.js` is loaded after `access-config.js` and `brief-id.js`. It owns the seed arrays, mutable `themes`, `briefs`, and `milestones`, route/UI state, view functions, event binding, storage, and bridge calls. `render()` replaces the main view HTML and `wireView()` reconnects view-specific events. `brief-id.js` supplies Indonesian copy keyed mainly by theme ID and brief title, with optional `translations.id` values on records. Display falls back to original fields when a translation is missing.

The views are `home`, `campaigns`, `theme`, `brief`, `plan`, and `about`. Navigation is handled with History API state; initial route restoration also accepts legacy hash, query, or path values. `vercel.json` rewrites `/campaigns`, `/theme`, `/brief`, `/plan`, `/about`, and `/home` to `index.html`. The route implementation itself normally pushes the site root URL and stores the selected view/theme/brief in history state.

`styles.css` defines variables, glass panels, component styles, guest visibility rules, responsive breakpoints, and motion handling. `home-fx.css` adds home effects. Images are local WebP files; the HTML loads Outfit and Plus Jakarta Sans from Google Fonts. No frontend framework or bundler is present.

## Access flow

```mermaid
flowchart TD
  A[Access gate] -->|Guest| B[Set guest UI; local data]
  A -->|Admin PIN submitted| C{Browser comparison with config}
  C -->|Mismatch| A
  C -->|Match| D[Attempt Sheets read]
  D -->|Success| E[Use remote bundle; team UI; remote saves enabled]
  D -->|Failure| F[Keep local bundle; team UI; local-only saves]
  B --> G[Read-only intent via hidden controls]
```

The PIN is checked only in `app.js`; `Code.gs` performs no PIN or identity check. Guest restrictions are mainly CSS and client event checks, so they do not provide a trusted authorization layer. Logout reloads after pending save work, returning to the access gate. Do not place PIN or bridge URL values in docs.

## Data and synchronization

The three main arrays use `localStorage` keys `bdg-v17-themes`, `bdg-v17-briefs`, and `bdg-v17-milestones`. The timeline's six month widths use `bdg-timeline-month-widths` and do not go to Sheets. On missing/corrupt local JSON, the app uses bundled seed arrays. On Admin entry, `bridgeRequest('read')` submits an HTML form targeting a hidden iframe. The Apps Script HTML response sends a `postMessage` to the top window; the client checks the message origin pattern, a source marker, and a request nonce. The nonce pairs responses with requests; it does not authorize requests.

After a successful remote read, a nonempty Themes tab replaces all three in-memory arrays. If Themes is empty, the client retains local data and uploads it. All edits save locally first. With `sheetReady`, the client debounces a `save` by 350 ms, serializes save promises, and verifies changed brief pillar values with a follow-up read. Failure displays a local-only or unconfirmed sync notice. The server uses `LockService` during a save and clears/rewrites all three tabs with fixed columns. It parses numeric fields, milestone booleans, and JSON-shaped cell values on read. There is no per-record update, revision token, or conflict resolution; last successful full-bundle write wins.

`sheets-backend/SETUP.md` documents manual Apps Script setup (`setupSheets`) and deployment. `sheets-backend/Access.tsv` is a legacy tracked file, not read by current `Code.gs`. The configured endpoint and actual spreadsheet data were not independently validated.

## Deployment and dependencies

The repository contains static site files and `vercel.json`; Vercel serves the files and rewrites selected paths to the single HTML shell when deployed as configured. Google Apps Script is deployed separately from the static site and uses an active spreadsheet. External runtime dependencies are Google Fonts and the configured Apps Script web app. There is no `package.json`, database schema migration tool, server API in this repository, or evidence of a CI test pipeline.
