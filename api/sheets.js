const { randomUUID } = require('node:crypto');
const { BDG_SHEETS_BRIDGE_URL, BDG_TEAM_PIN } = require('../access-config.js');

// HtmlService wraps the bridge's postMessage in a second, escaped JSON string.
// Decode the data only. Never execute the returned page or its scripts.
function readBridgeReply(page, nonce) {
  const init = /goog\.script\.init\(\s*("(?:[^"\\]|\\.)*")/.exec(page);
  if (init) {
    const encoded = init[1].replace(/\\x([0-9a-f]{2})/gi, '\\u00$1');
    page = JSON.parse(JSON.parse(encoded)).userHtml;
  }
  const match = /window\.top\.postMessage\((\{[\s\S]*\}),\s*"\*"\);/.exec(page);
  if (!match) throw new Error('Missing bridge reply');
  const reply = JSON.parse(match[1]);
  if (reply.source !== 'bdg-sheets-bridge' || reply.nonce !== nonce || reply.ok !== true) {
    throw new Error('Unconfirmed bridge reply');
  }
  return reply;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') return res.status(403).json({ ok: false });
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
    return res.status(415).json({ ok: false });
  }
  const { action, payload, pin } = req.body || {};
  if (action !== 'read' && action !== 'save') return res.status(400).json({ ok: false });
  if (action === 'save') {
    if (!BDG_TEAM_PIN || pin !== String(BDG_TEAM_PIN)) return res.status(403).json({ ok: false });
    const data = payload?.data;
    if (!Array.isArray(data?.themes) || !data.themes.length ||
        !Array.isArray(data.briefs) || !Array.isArray(data.milestones)) {
      return res.status(400).json({ ok: false });
    }
  }

  const nonce = randomUUID();
  try {
    const response = await fetch(BDG_SHEETS_BRIDGE_URL, {
      method: 'POST',
      body: new URLSearchParams({ action, nonce, payload: JSON.stringify(action === 'save' ? payload : {}) }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error('Bridge unavailable');
    const reply = readBridgeReply(await response.text(), nonce);
    return res.status(200).json(reply);
  } catch (err) {
    return res.status(err.name === 'TimeoutError' ? 504 : 502).json({ ok: false });
  }
};
