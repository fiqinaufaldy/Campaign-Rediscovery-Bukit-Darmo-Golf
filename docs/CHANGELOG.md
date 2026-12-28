# Changelog

Selected significant, verifiable repository changes, in chronological order. Commit dates and file lists come from local Git history; this is not a claim that any change was deployed. The 2026-12-28 documentation entry records this initial documentation setup.

## 2026-12-26 — Initial campaign workspace (`13bfb41`)

### Added
- Initial HTML, CSS and JavaScript workspace, assets, README, Apps Script bridge, and setup instructions.

### Files Modified
- `index.html`, `app.js`, `styles.css`, `README.md`, `access-config.js`, `sheets-backend/Code.gs`, `sheets-backend/SETUP.md`, `sheets-backend/Access.tsv`, and original image assets.

### Testing
- Historical test results are not recorded in the inspected commit.

## 2026-12-26 — Client PIN access changes (`d217e27`)

### Changed
- Access configuration and browser/bridge access flow were revised. The current implementation checks the PIN in the browser.

### Files Modified
- `access-config.js`, `app.js`, `sheets-backend/Code.gs`, `sheets-backend/SETUP.md`.

### Testing
- Historical test results are not recorded in the inspected commit.

## 2026-12-28 — Sheets sync feedback (`7adf8d2`)

### Added
- Client sync feedback and related bridge/UI changes, including the Sheets synced notice present in current source.

### Files Modified
- `app.js`, `index.html`, `sheets-backend/Code.gs`, `styles.css`.

### Testing
- Historical test results are not recorded in the inspected commit.

## 2026-12-28 — Campaign progress and Indonesian copy (`5798002`, `bce4c94`)

### Added
- Campaign progress UI and `brief-id.js` Indonesian display copy.

### Files Modified
- `app.js`, `index.html`, `styles.css`, `brief-id.js`.

### Testing
- Historical test results are not recorded in the inspected commits.

## 2026-12-28 — Adjustable timeline and typography (`5388853`, `8c7cfc2`)

### Changed
- Timeline column/schedule interactions and dashboard typography/fonts, as reflected in current source.

### Files Modified
- `app.js`, `index.html`, `styles.css`.

### Testing
- Historical test results are not recorded in the inspected commits.

## 2026-12-28 — Initial documentation setup

### Added
- Source-audited project context, architecture, task status, and changelog documentation.

### Files Modified
- `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/TASKS.md`, `docs/CHANGELOG.md`.

### Testing
- Inspected current files, Git history and configuration; checked JavaScript syntax with `node --check` for `app.js`, `brief-id.js`, and `access-config.js` (all passed). Cross-checked documented paths, assets and sensitive values. No live deployment or Google Sheets integration test was run.

## 2026-12-28 — Expand Theme editing (local, uncommitted)

### Added
- Seven-section Theme modal with editable English/Indonesian copy, ordered lists, cover preview, and full detail views for new themes.
- Pending local theme tracking and schema version 2 readback verification for Google Sheets sync.

### Changed
- Theme covers now use the saved preset. Saved Finale fields and the Things That Make Us Different cover are no longer replaced during startup.
- Apps Script Themes rows include `translations` and retain existing extra columns when saved.

### Fixed
- Guest edit/import controls have additional client-side guards.

### Files Modified
- `app.js`, `index.html`, `styles.css`, `sheets-backend/Code.gs`, `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/CHANGELOG.md`, `docs/TASKS.md`.

### Testing
- Isolated headless Chrome: edited all five built-in themes and a new theme; checked covers, EN/ID copy, list add/remove/reorder, clearing ID lists, refresh persistence, JSON export/import, Guest view-only controls, and browser exceptions (passed).
- Mock bridge: pending theme merge, readback confirmation, and rejection of an older schema (passed). Mock Apps Script sheet: nested data round trip and retention of an existing extra column (passed). `node --check` passed for browser and Apps Script source.
- Live Google Sheets synchronization and deployment were not tested.
