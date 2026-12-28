/** BDG campaign bridge: baca/simpan data. PIN dicek di website (access-config.js). */
const TAB_COLUMNS = {
  Themes: ['id','name','accentWord','restWord','period','periodFull','startMonth','spanMonths','desc','tagline','quote','photo','photoAdjust','overview','flowIntro','recommendations','conclusion','translations'],
  Briefs: ['id','themeId','order','title','cat','duration','status','startMonth','spanMonths','storyFocus','summary','concept','hook','key','objective','ost','cta','focus','visual','safety','photo','photoAdjust','pillar'],
  Milestones: ['id','label','done'],
};

/** Jalankan sekali dari editor Apps Script untuk membuat tab yang dibutuhkan. */
function setupSheets() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TAB_COLUMNS).forEach(name => {
    const sheet = book.getSheetByName(name) || book.insertSheet(name);
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, TAB_COLUMNS[name].length).setValues([TAB_COLUMNS[name]]);
    }
  });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  const nonce = String(p.nonce || '');
  try { return handle_(p, nonce); }
  catch (error) { return reply_({ ok: false, error: 'Server: ' + error.message }, nonce); }
}

function handle_(p, nonce) {
  if (p.action === 'read') return reply_({ ok: true, schemaVersion: 2, data: readBundle_() }, nonce);
  if (p.action === 'save') {
    const data = JSON.parse(p.payload || '{}').data || {};
    if (!Array.isArray(data.themes) || !data.themes.length || !Array.isArray(data.briefs) || !Array.isArray(data.milestones)) {
      return reply_({ ok: false, error: 'Campaign data is incomplete.' }, nonce);
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      writeTab_('Themes', data.themes);
      writeTab_('Briefs', data.briefs);
      writeTab_('Milestones', data.milestones);
    } finally { lock.releaseLock(); }
    return reply_({ ok: true, schemaVersion: 2, savedAt: new Date().toISOString() }, nonce);
  }
  return reply_({ ok: false, error: 'Unknown action.' }, nonce);
}

function readBundle_() {
  return { themes: readTab_('Themes'), briefs: readTab_('Briefs'), milestones: readTab_('Milestones') };
}

function readTab_(name) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet) throw new Error('Missing sheet: ' + name);
  const rows = sheet.getDataRange().getValues();
  if (!rows.length) return [];
  const headers = rows[0].map(String);
  return rows.slice(1).filter(row => row.some(cell => cell !== '')).map(row => {
    const item = {};
    headers.forEach((header, i) => {
      let value = row[i];
      if (name === 'Milestones' && header === 'done') value = value === true || /^(true|1)$/i.test(String(value));
      else if (['startMonth','spanMonths','order'].includes(header)) value = value === '' ? 0 : Number(value);
      else if (typeof value === 'string' && /^[\[{]/.test(value.trim())) {
        try { value = JSON.parse(value); } catch (_) { /* retain ordinary text */ }
      }
      item[header] = value;
    });
    return item;
  });
}

function writeTab_(name, items) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet) throw new Error('Missing sheet: ' + name);
  const previous = sheet.getDataRange().getValues();
  const previousHeaders = previous.length ? previous[0].map(String) : [];
  const headers = [...new Set([...TAB_COLUMNS[name], ...previousHeaders.filter(Boolean)])];
  const idColumn = previousHeaders.indexOf('id');
  const previousById = new Map(idColumn < 0 ? [] : previous.slice(1).map(row => [String(row[idColumn]), row]));
  const values = [headers].concat(items.map(item => headers.map(header => {
    const oldRow = previousById.get(String(item.id));
    const oldIndex = previousHeaders.indexOf(header);
    const value = Object.prototype.hasOwnProperty.call(item, header) ? item[header] : (oldRow && oldIndex >= 0 ? oldRow[oldIndex] : '');
    return Array.isArray(value) || (value && typeof value === 'object') ? JSON.stringify(value) : (value ?? '');
  })));
  sheet.clearContents();
  sheet.getRange(1, 1, values.length, headers.length).setValues(values);
}

function reply_(object, nonce) {
  const message = JSON.stringify({ source: 'bdg-sheets-bridge', nonce, ...object }).replace(/</g, '\\u003c');
  const html = '<!doctype html><meta charset="utf-8"><script>window.top.postMessage(' + message + ', "*");</script>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
