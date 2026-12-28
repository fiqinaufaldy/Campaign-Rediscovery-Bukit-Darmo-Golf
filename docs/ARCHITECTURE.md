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

`index.html` contains the access gate, topbar/sidebar, empty `<main id="view">`, search and editing dialogs, inline SVG symbols, and script/style imports. `app.js` is loaded after `access-config.js` and `brief-id.js`. It owns the seed arrays, mutable `themes`, `briefs`, and `milestones`, route/UI state, view functions, event binding, storage, and bridge calls. `render()` replaces the main view HTML and `wireView()` reconnects view-specific events. Built-in and custom themes now share `viewTheme()`. The Theme dialog edits English fields and optional `translations.id` fields, including ordered list entries. `brief-id.js` supplies built-in Indonesian fallback copy; untranslated fields fall back to English.

The views are `home`, `campaigns`, `theme`, `brief`, `plan`, and `about`. Navigation is handled with History API state; initial route restoration also accepts legacy hash, query, or path values. `vercel.json` rewrites `/campaigns`, `/theme`, `/brief`, `/plan`, `/about`, and `/home` to `index.html`. The route implementation itself normally pushes the site root URL and stores the selected view/theme/brief in history state.

`styles.css` defines variables, glass panels, component styles, guest visibility rules, responsive breakpoints, motion handling, and the scrollable seven-section Theme dialog. Theme cards, detail heroes, and the modal preview use the selected local WebP preset. `home-fx.css` adds home effects. The HTML loads Outfit and Plus Jakarta Sans from Google Fonts. No frontend framework or bundler is present.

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

The three main arrays use `localStorage` keys `bdg-v17-themes`, `bdg-v17-briefs`, and `bdg-v17-milestones`. The timeline's six month widths use `bdg-timeline-month-widths` and do not go to Sheets. Edited theme IDs are recorded separately in `bdg-v17-theme-pending-sync` until confirmed remotely. On missing/corrupt local JSON, the app uses bundled seed arrays. On Admin entry, `bridgeRequest('read')` submits an HTML form targeting a hidden iframe. The Apps Script HTML response sends a `postMessage` to the top window; the client checks the message origin pattern, a source marker, and a request nonce. The nonce pairs responses with requests; it does not authorize requests.

The client requires bridge schema version 2 before enabling remote sync. On a successful read, remote briefs and milestones are loaded; remote themes are merged with locally pending theme edits by ID, and those edits are scheduled for upload. If Themes is empty, the client retains local data and uploads it. All edits save locally first. With `sheetReady`, the client debounces a `save` by 350 ms, serializes save promises, and verifies changed brief pillar values and pending theme fields with a follow-up read. Failure displays a local-only or unconfirmed sync notice. The server uses `LockService` during a save and rewrites all three tabs, including the Themes `translations` column. Existing extra headers and cell values are retained for rows with matching IDs. It parses numeric fields, milestone booleans, and JSON-shaped cell values on read. There is no general per-record update, revision token, or conflict resolution; last successful full-bundle write wins.

`sheets-backend/SETUP.md` documents manual Apps Script setup (`setupSheets`) and deployment. The changed `Code.gs` must be deployed as a new web-app version for schema version 2 sync; this local source update does not change the deployed script. `sheets-backend/Access.tsv` is a legacy tracked file, not read by current `Code.gs`. The configured endpoint and actual spreadsheet data were not independently validated.

## Deployment and dependencies

The repository contains static site files and `vercel.json`; Vercel serves the files and rewrites selected paths to the single HTML shell when deployed as configured. Google Apps Script is deployed separately from the static site and uses an active spreadsheet. External runtime dependencies are Google Fonts and the configured Apps Script web app. There is no `package.json`, database schema migration tool, server API in this repository, or evidence of a CI test pipeline.
