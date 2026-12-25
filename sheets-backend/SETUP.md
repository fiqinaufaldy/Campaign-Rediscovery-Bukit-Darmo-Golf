# Google Sheets bridge

## PIN
The Admin PIN is `window.BDG_TEAM_PIN` in `access-config.js`. It is checked in the browser only.
The old `Access` tab is no longer used and can be deleted.

Note: anyone who can open the website files can read the PIN and the bridge URL, and anyone with the URL can read and overwrite the campaign data. Use this only for local or trusted team use.

## Bind the bridge to the spreadsheet
1. In the spreadsheet, choose Extensions → Apps Script.
2. Replace the editor contents with `Code.gs` from this folder.
3. Save, pick `setupSheets` in the function dropdown, and click Run once.
4. Choose Deploy → New deployment → Web app (Execute as: your account, access: Anyone).
5. Put the Web app URL in `access-config.js` as `window.BDG_SHEETS_BRIDGE_URL`.

After changing `Code.gs`: Deploy → Manage deployments → Edit → Version: New version (keeps the same URL).
