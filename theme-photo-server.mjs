import { createServer } from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const assetsRoot = join(root, 'assets', 'images', 'themes');
const port = Number(process.env.BDG_THEME_PHOTO_PORT || 4179);
const maxBytes = 15 * 1024 * 1024;
const allowed = new Map([['image/jpeg', '.jpg'], ['image/png', '.png'], ['image/webp', '.webp'], ['image/gif', '.gif'], ['image/avif', '.avif']]);
const token = randomUUID();
const mime = { '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' };
const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': 'null' }); res.end(JSON.stringify(body)); };
const safeName = name => /^[a-f0-9-]+\.(jpg|png|webp|gif|avif)$/.test(name);

await mkdir(assetsRoot, { recursive: true });
const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': 'null', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,X-BDG-Token', 'Access-Control-Max-Age': '600' }); return res.end(); }
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  if (url.pathname === '/health' && req.method === 'GET') return json(res, 200, { ok: true, token });
  if (url.pathname === '/open' && req.method === 'GET') {
    const htmlPath = join(root, 'index.html');
    if (!existsSync(htmlPath)) return json(res, 404, { error: 'Project index.html not found.' });
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(`<!doctype html><meta charset="utf-8"><title>Opening campaign workspace</title><script>window.opener?.postMessage({bdgThemePhotoHelper:true,token:${JSON.stringify(token)}},location.origin);location.replace('/index.html');</script>`);
  }
  if (req.headers['x-bdg-token'] !== token) return json(res, 403, { error: 'Local photo session token required.' });
  if (url.pathname === '/photos' && req.method === 'GET') {
    const files = (await readdir(assetsRoot, { withFileTypes: true })).filter(entry => entry.isFile() && safeName(entry.name));
    return json(res, 200, { files: files.map(entry => ({ name: entry.name, url: `http://127.0.0.1:${port}/photo/${entry.name}` })) });
  }
  if (url.pathname.startsWith('/photo/') && req.method === 'GET') {
    const name = decodeURIComponent(url.pathname.slice('/photo/'.length));
    if (!safeName(name)) return json(res, 400, { error: 'Invalid filename.' });
    const path = join(assetsRoot, name);
    if (!existsSync(path)) return json(res, 404, { error: 'Photo not found.' });
    res.writeHead(200, { 'Content-Type': mime[extname(name)], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    return createReadStream(path).pipe(res);
  }
  if (url.pathname === '/photos' && req.method === 'POST') {
    const type = String(req.headers['content-type'] || '').split(';')[0].toLowerCase();
    if (!allowed.has(type)) return json(res, 415, { error: 'Use JPEG, PNG, WebP, GIF, or AVIF.' });
    const chunks = []; let size = 0;
    for await (const chunk of req) { size += chunk.length; if (size > maxBytes) return json(res, 413, { error: 'Photo exceeds 15 MB.' }); chunks.push(chunk); }
    const data = Buffer.concat(chunks);
    const signatures = { 'image/jpeg': data.length > 2 && data[0] === 0xff && data[1] === 0xd8, 'image/png': data.length > 8 && data.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])), 'image/webp': data.length > 12 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP', 'image/gif': data.length > 6 && /^GIF8[79]a$/.test(data.toString('ascii', 0, 6)), 'image/avif': data.length > 12 && data.toString('ascii', 4, 8) === 'ftyp' && /avif|avis/.test(data.toString('ascii', 8, 16)) };
    if (!signatures[type]) return json(res, 415, { error: 'File contents do not match an accepted image format.' });
    const name = `${randomUUID()}${allowed.get(type)}`;
    await writeFile(join(assetsRoot, name), data, { flag: 'wx' });
    return json(res, 201, { name, url: `http://127.0.0.1:${port}/photo/${name}` });
  }
  if (url.pathname.startsWith('/photos/') && req.method === 'DELETE') {
    const name = decodeURIComponent(url.pathname.slice('/photos/'.length));
    if (!safeName(name)) return json(res, 400, { error: 'Invalid filename.' });
    const path = normalize(join(assetsRoot, name));
    try { await stat(path); await unlink(path); return json(res, 200, { ok: true }); }
    catch { return json(res, 404, { error: 'Photo not found.' }); }
  }
  return json(res, 404, { error: 'Not found.' });
});
server.listen(port, '127.0.0.1', () => console.log(`Theme photo helper listening on http://127.0.0.1:${port}; keep this terminal open while using local photo management.`));
