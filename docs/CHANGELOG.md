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
