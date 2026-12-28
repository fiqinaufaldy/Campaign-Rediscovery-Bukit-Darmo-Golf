# Project context — Campaign Rediscovery Bukit Darmo Golf 2027

Audited 2026-12-28 against the local working tree. This describes the website code and bundled default data, not the current contents of a deployed spreadsheet or the status of campaign production.

## Project overview

A single page creative planning workspace for the **Rediscover Bukit Darmo Golf 2027** campaign. It organizes campaign themes, video content briefs, publishing schedules, and progress for the creative team. Visitors can enter as guests to browse; team members can enter the Admin PIN to use editing controls and attempt Google Sheets synchronization. The bundled plan spans January–June 2027 and seeds five themes and 25 briefs. These are *plans*, not evidence that videos have been produced or published.

## Technology stack

| Layer | Verified implementation |
| --- | --- |
| Frontend | Plain HTML5 (`index.html`), CSS (`styles.css`, `home-fx.css`), and browser JavaScript (`app.js`, `brief-id.js`, `access-config.js`); no package manifest or build system in this repository. |
| Local storage | Browser `localStorage` for themes, briefs, milestones, and timeline column widths. |
| Shared storage/backend | Google Sheets with Google Apps Script (`sheets-backend/Code.gs`) as a web app bridge. No other application server is present. |
| Hosting | `vercel.json` defines route rewrites for static hosting on Vercel. A live Vercel deployment was not verified. |
| External services | Google Sheets/Apps Script when configured; Google Fonts for Outfit and Plus Jakarta Sans. |

## Project structure

```text
index.html                  App shell, access gate, navigation, dialogs, script/style imports
app.js                      Seed data, rendering, routes, editing, storage and sync
brief-id.js                 Indonesian display copy and translation fallbacks
access-config.js            Client-side PIN and bridge URL configuration (sensitive)
styles.css                  Core theme, components and responsive rules
home-fx.css                 Home visual effects
assets/                     38 local WebP images, including logo and login background
sheets-backend/Code.gs      Apps Script spreadsheet read/write bridge
sheets-backend/SETUP.md     Bridge setup instructions and security caveat
sheets-backend/Access.tsv   Tracked legacy Access tab data; not used by current code
vercel.json                 Static route rewrites
README.md                   Short, partly outdated project introduction
docs/                       Permanent project documentation
```

## Application features

| Feature | Source | Current state |
| --- | --- | --- |
| Access gate with Admin and Guest choices | `index.html`, `app.js`, `styles.css`, `access-config.js` | Implemented in browser; Admin compares a six digit entry with client configuration. |
| Home dashboard and campaign spotlight | `app.js` (`viewHome`) | Implemented; shows five themes, pillar mix, and counts from current browser data. |
| Theme and detailed brief views | `app.js` (`viewCampaigns`, `viewTheme`, `viewBrief`) | Built-in and newly added themes use the same full detail view. The seed data contains five themes and 25 briefs. |
| Theme/brief editing | `index.html` dialogs, `app.js` | Admin can edit all theme narrative fields, title emphasis, period, cover preset, and ordered paragraph/recommendation lists; brief editing remains in its own dialog. |
| English/Indonesian display copy | `brief-id.js`, `app.js` | Theme editor supports optional `translations.id` fields. Existing built-in Indonesian copy remains a fallback; English is used where no Indonesian copy exists. |
| Search and navigation | `index.html`, `app.js` | Search themes/briefs (Ctrl/Cmd+K), client-side views, browser history, mobile back navigation. |
| Plan and timeline | `app.js`, `styles.css` | January–June grid with filters, schedule dialog, bar move/resize, within-theme reorder, adjustable month columns, published checkboxes and progress totals. |
| Milestone notifications | `app.js` | Seed milestone counts and a notification popover display; no active milestone edit control was found in the current UI. |
| Backup and reset | `app.js` (`viewAbout`, `wireView`) | JSON export/import and reset to seed data. Import accepts themes/briefs arrays and optional milestones array. |
| Local and remote save | `app.js`, `sheets-backend/Code.gs` | Local save on edits; Admin attempts remote read on entry and debounced remote save after edits. Actual live bridge operation was not tested. |

## Authentication and access

`access-config.js` supplies the PIN and bridge URL to the browser. Admin submission compares the entry in `app.js`; successful comparison triggers a Sheets read, then marks the page as `team`. Guest marks the page as `guest` and does not initiate the Sheets read. Guest styling hides many editing controls; some interaction handlers also check the `team` marker. Logout waits for queued sync work and reloads the page. Login state is not persisted.

This is a **client-side access gate**, not server-enforced authentication. The PIN and bridge URL are shipped in a tracked browser file. The Apps Script `read` and `save` actions check no credential or user identity. The setup guide specifies an `Anyone` web-app deployment. Anyone who obtains the bridge URL can potentially read or replace shared campaign data. Guest mode also loads data already in that browser's `localStorage`; it is not a confidentiality boundary. Keep actual PINs, URLs, credentials, and spreadsheet data out of documentation.

## Data management

On startup, `app.js` loads `bdg-v17-themes`, `bdg-v17-briefs`, and `bdg-v17-milestones` from `localStorage` or bundled seed arrays. It no longer overwrites saved Finale theme fields or the Things That Make Us Different cover. The timeline month widths use `bdg-timeline-month-widths` locally. Theme edits are marked in `bdg-v17-theme-pending-sync`; on a successful Admin read, pending local themes take precedence over matching remote themes and are uploaded. An empty remote Themes tab causes current local data to be saved as the initial remote bundle. A failed or outdated bridge read leaves editing available with local-only saves and a visible sync warning. Guest mode uses local data only.

Each edit writes the three arrays to `localStorage`. When a Sheets read has succeeded, it also schedules a remote save after 350 ms. Theme changes remain pending until a remote readback matches the saved theme fields. The updated Apps Script bridge reports schema version 2 and includes `translations` in the Themes tab; it retains existing extra columns when rewriting rows. A script lock serializes writes, but there is no general merge or version conflict check for concurrent editors. See [ARCHITECTURE.md](ARCHITECTURE.md) for the request/response flow.

## UI/UX guidelines from current code

- Emerald glass surfaces, golf imagery, champagne/gold accents, light text, rounded panels and subtle movement (`styles.css`, `home-fx.css`). Core tokens include deep emerald `#072722`, gold `#c89738`, and light ink `#eef3ed`.
- Google Fonts loads **Outfit** and **Plus Jakarta Sans** in `index.html`. `styles.css` uses Plus Jakarta Sans for body text and declares a Playfair Display/Georgia serif stack; Playfair Display is not loaded in the current HTML.
- Desktop uses topbar, sidebar, panels, cards and a horizontal timeline. Breakpoints in `styles.css` rearrange navigation and views for tablets and phones. Reduced-motion rules are present.
- The Theme dialog has seven named sections, repeatable ordered lists, a cover preview, a scrollable body, and Save/Cancel controls that remain visible while scrolling.
- Photos and icons are local: `assets/*.webp` and an inline SVG symbol set in `index.html`. The CSS background uses a local WebP image.

## Technical constraints and current status

- The codebase has no package manager, automated test suite, or build step. `index.html` can be opened locally, though remote services and Google Fonts need network access.
- The Vercel config only supplies rewrites; deployment environment, production state, spreadsheet contents and permissions were not verified. The updated `Code.gs` must be deployed as a new Apps Script version before remote theme editing can resume; an older bridge is treated as disconnected.
- `README.md` still names `assets/logo-bdg.png`; the actual file and HTML favicon use `assets/logo-bdg.webp`. The README also summarizes fewer campaign stories than the current seed data.
- `sheets-backend/SETUP.md` says the `Access` tab is unused; `sheets-backend/Access.tsv` remains tracked. Avoid publishing legacy access data in future documentation.
- Client-side PIN and an unauthenticated bridge are the main security limitations. Remote writes replace complete tabs, so concurrent editors can overwrite each other's changes.
- Some bundled photo preset keys appear twice in `app.js`; six WebP files in `assets/` are not directly referenced by current source.
- Theme edits were tested locally in an isolated browser profile, including refresh and JSON backup. Google Sheets behavior was tested with mocks, not with the live spreadsheet.

For future work: read this document first, consult architecture/history/tasks as relevant, verify source before changes, and update the documentation after completed changes.
