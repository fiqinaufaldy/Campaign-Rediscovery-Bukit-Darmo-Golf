# Tasks and status

Status based on the local source and Git history reviewed 2026-12-28. Application feature implementation is distinct from producing or publishing campaign media.

## Completed

- Static single page shell with Admin/Guest access gate, navigation, search, notifications and responsive layout (`index.html`, `app.js`, `styles.css`).
- Seed campaign structure: five themes and 25 content briefs with production notes and local WebP artwork (`app.js`, `assets/`).
- Full Theme editor for built-in and new themes: English/Indonesian content, ordered lists, cover preview, complete detail view, and refresh persistence (`index.html`, `app.js`, `styles.css`).
- Brief editing, timeline schedule and publishing controls, pillar mix/progress, backup import/export and reset (`app.js`).
- Indonesian display copy and English fallback (`brief-id.js`, `app.js`).
- Browser storage and the Apps Script/Google Sheets read/write *implementation* (`app.js`, `sheets-backend/Code.gs`). Live service operation is unverified.
- Vercel route rewrite configuration (`vercel.json`). Deployment status is unverified.

## In Progress

No other actively developed task is confirmed. The Theme editor implementation is complete in the local working tree and remains uncommitted.

## Pending

- Deploy the updated `sheets-backend/Code.gs` as a new Apps Script version when authorized; the current deployed version was not verified, and the browser keeps theme edits local when the bridge does not report schema version 2.
- Validate the new schema against a nonproduction spreadsheet before relying on live synchronization. Only isolated browser and mock spreadsheet tests have run.

## Technical Debt

- Replace the client-side PIN and unauthenticated Apps Script endpoint with server-enforced access control before treating the workspace as private or multi-user. The current bridge URL grants read/write capability to its holder (`access-config.js`, `app.js`, `Code.gs`).
- Add conflict detection or smaller updates if multiple editors need reliable shared writes; current saves replace entire tabs (`app.js`, `Code.gs`).
- Review guest data exposure through shared-browser `localStorage` and UI-only edit restrictions (`app.js`, `styles.css`).
- Reconcile the outdated `README.md` logo/brief description and the unused tracked `sheets-backend/Access.tsv` with current setup guidance.
- Consolidate duplicate photo preset keys in `app.js`; check whether six unreferenced WebP assets are intentionally retained.
- Check the declared Playfair Display font against the fonts actually loaded in `index.html` and browser fallback behavior (`styles.css`).

These are source-based limitations or possible improvements, not assigned or approved implementation work.
