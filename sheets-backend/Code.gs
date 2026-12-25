/** BDG campaign bridge for a PIN-gated local dashboard. */
const TAB_COLUMNS = {
  Themes: ['id','name','accentWord','restWord','period','periodFull','startMonth','spanMonths','desc','tagline','quote','photo','overview','flowIntro','recommendations','conclusion'],
  Briefs: ['id','themeId','order','title','cat','duration','status','startMonth','spanMonths','storyFocus','summary','concept','hook','key','objective','ost','cta','focus','visual','safety','photo'],
  Milestones: ['id','label','done'],
};

function doPost(e) {
  const p = (e && e.parameter) || {};
  const nonce = String(p.nonce || '');
  let payload = {};
  try { payload = JSON.parse(p.payload || '{}'); }
  catch (_) { return reply_({ ok: false, error: 'Invalid request.' }, nonce); }

  if (p.action === 'login') return login_(String(payload.pin || ''), nonce);

  const token = String(payload.token || '');
  if (!token || !CacheService.getScriptCache().get('session:' + token)) {
    return reply_({ ok: false, error: 'Session expired. Please enter your PIN again.' }, nonce);
  }
  if (p.action === 'read') return reply_({ ok: true, data: readBundle_() }, nonce);
  if (p.action === 'save') {
    const data = payload.data || {};
    if (!Array.isArray(data.themes) || !Array.isArray(data.briefs) || !Array.isArray(data.milestones)) {
      return reply_({ ok: false, error: 'Campaign data is incomplete.' }, nonce);
    }
    const lock = LockService.getDocumentLock();
    lock.waitLock(10000);
    try {
      writeTab_('Themes', data.themes);
      writeTab_('Briefs', data.briefs);
      writeTab_('Milestones', data.milestones);
    } finally { lock.releaseLock(); }
    return reply_({ ok: true, savedAt: new Date().toISOString() }, nonce);
  }
  return reply_({ ok: false, error: 'Unknown action.' }, nonce);
}

function login_(pin, nonce) {
  const cache = CacheService.getScriptCache();
  const failures = Number(cache.get('pin-failures') || 0);
  if (failures >= 8) return reply_({ ok: false, error: 'Too many attempts. Try again in five minutes.' }, nonce);
  if (!/^\d{6}$/.test(pin) || pin !== getTeamPin_()) {
    cache.put('pin-failures', String(failures + 1), 300);
    return reply_({ ok: false, error: 'That PIN did not match. Try again.' }, nonce);
  }
  cache.remove('pin-failures');
  const token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
  cache.put('session:' + token, 'authorized', 14400);
  return reply_({ ok: true, token, data: readBundle_() }, nonce);
}

function getTeamPin_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Access');
  if (!sheet) throw new Error('Access tab is missing.');
  const rows = sheet.getDataRange().getDisplayValues();
  const header = rows[0] || [];
  const keyCol = header.indexOf('key');
  const valueCol = header.indexOf('value');
  if (keyCol < 0 || valueCol < 0) throw new Error('Access tab needs key and value columns.');
  const row = rows.slice(1).find(r => String(r[keyCol]).trim() === 'team_pin');
  return row ? String(row[valueCol]).trim() : '';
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
  const headers = TAB_COLUMNS[name];
  const values = [headers].concat(items.map(item => headers.map(header => {
    const value = item[header];
    return Array.isArray(value) || (value && typeof value === 'object') ? JSON.stringify(value) : (value ?? '');
  })));
  sheet.clearContents();
  sheet.getRange(1, 1, values.length, headers.length).setValues(values);
}

function reply_(object, nonce) {
  const message = JSON.stringify({ source: 'bdg-sheets-bridge', nonce, ...object }).replace(/</g, '\\u003c');
  const html = '<!doctype html><meta charset="utf-8"><script>parent.postMessage(' + message + ', "*");</script>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
