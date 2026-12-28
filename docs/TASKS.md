# Tasks and status

Status based on the local source and Git history reviewed 2026-12-28. Application feature implementation is distinct from producing or publishing campaign media.

## Completed

- Static single page shell with Admin/Guest access gate, navigation, search, notifications and responsive layout (`index.html`, `app.js`, `styles.css`).
- Seed campaign structure: five themes and 25 content briefs with production notes and local WebP artwork (`app.js`, `assets/`).
- Theme/brief editing, timeline schedule and publishing controls, pillar mix/progress, backup import/export and reset (`app.js`).
- Indonesian display copy and English fallback (`brief-id.js`, `app.js`).
- Browser storage and the Apps Script/Google Sheets read/write *implementation* (`app.js`, `sheets-backend/Code.gs`). Live service operation is unverified.
- Vercel route rewrite configuration (`vercel.json`). Deployment status is unverified.

## In Progress

No actively developed task can be confirmed from the repository. The pre-existing uncommitted changes in `app.js` and `index.html` do not establish an owner, goal, or work status.

## Pending

No confirmed outstanding development task is documented in the repository. Seed brief statuses and milestone flags describe campaign plans, not a verified software backlog or real-world production status.

## Technical Debt

- Replace the client-side PIN and unauthenticated Apps Script endpoint with server-enforced access control before treating the workspace as private or multi-user. The current bridge URL grants read/write capability to its holder (`access-config.js`, `app.js`, `Code.gs`).
- Add conflict detection or smaller updates if multiple editors need reliable shared writes; current saves replace entire tabs (`app.js`, `Code.gs`).
- Review guest data exposure through shared-browser `localStorage` and UI-only edit restrictions (`app.js`, `styles.css`).
- Reconcile the outdated `README.md` logo/brief description and the unused tracked `sheets-backend/Access.tsv` with current setup guidance.
- Consolidate duplicate photo preset keys in `app.js`; check whether six unreferenced WebP assets are intentionally retained.
- Review custom-theme presentation: `viewTheme()` returns a basic panel for IDs outside the five built-in themes even though add/edit forms accept richer details (`app.js`).
- Check the declared Playfair Display font against the fonts actually loaded in `index.html` and browser fallback behavior (`styles.css`).

These are source-based limitations or possible improvements, not assigned or approved implementation work.
