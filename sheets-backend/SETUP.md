# Google Sheets PIN bridge

## Configure the team PIN
1. Open the `Access` tab in the campaign spreadsheet.
2. Enter a private six-digit number in cell B2 (next to `team_pin`).
3. Restrict sheet sharing to the people who should know this PIN.

## Bind the bridge to the spreadsheet
1. In the spreadsheet, choose Extensions → Apps Script.
2. Replace the editor contents with `Code.gs` from this folder.
3. Save the project.
4. Choose Deploy → New deployment → Web app.
5. Set Execute as to your account. Set access to Anyone so the local website can post login requests; the script checks the PIN and requires a temporary token for data reads and writes.
6. Deploy, complete Google's authorization prompts, and copy the Web app URL.
7. Put that URL in `access-config.js` as the value of `window.BDG_SHEETS_BRIDGE_URL`.

Do not share the deployment URL together with the PIN. Redeploy a new version after changing `Code.gs`.
