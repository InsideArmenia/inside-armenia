// Local preview: node serve.mjs [port] [--open] [--phone].
// --phone also answers other devices in the same Wi-Fi network (only the finished site in dist/ is served).
// Serves dist/ the way a static host does.
import { createServer } from 'node:http';
import { exec, execFile } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { networkInterfaces } from 'node:os';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dist = join(dirname(fileURLToPath(import.meta.url)), 'dist'), first = +process.argv[2] || 4173, open = process.argv.includes('--open');
const share = process.argv.includes('--share');   // behind a temporary internet link: let the phone keep files
const phone = process.argv.includes('--phone'), host = phone ? '0.0.0.0' : '127.0.0.1';
let port = first;
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
const seen = new Set();   // devices that have already opened the site
const server = createServer(async (q, r) => {
  const from = q.socket.remoteAddress; if (phone && !seen.has(from)) { seen.add(from); console.log(`  Connected: ${from}`); }
  let p;
  try { p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\\/g, '/'); } catch { r.writeHead(400); return r.end(); }
  if (p.endsWith('/')) p += 'index.html';
  else if (!extname(p)) { r.writeHead(301, { location: p + '/' }); return r.end(); }
  try { const raw = await readFile(join(dist, p)), zip = /\.(html|css|js|json|xml|txt)$/.test(p) && /gzip/.test(q.headers['accept-encoding'] || '');
    const b = zip ? gzipSync(raw) : raw, head = { 'content-type': mime[extname(p)] || 'application/octet-stream', 'content-length': b.length, 'cache-control': share && !p.endsWith('.html') ? 'public, max-age=3600' : 'no-cache' };
    if (zip) head['content-encoding'] = 'gzip';
    r.writeHead(200, head); r.end(b); }
  catch { r.writeHead(404, { 'content-type': mime['.html'] }); r.end(await readFile(join(dist, '404.html'))); }
});
// Port taken (for example the opener was started twice): use the next one.
server.on('error', e => { if (e.code === 'EADDRINUSE' && port < first + 20) server.listen(++port, host); else throw e; });
// The browser opens only once the server answers.
server.on('listening', () => {
  const u = `http://127.0.0.1:${port}/`;
  console.log(`\n  Inside Armenia: ${u}`);
  if (phone) {
    const ips = Object.entries(networkInterfaces()).filter(([n]) => !/vethernet|virtual|vmware|wsl|loopback/i.test(n)).flatMap(([, a]) => a).filter(a => a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.'));
    console.log(`\n  ON YOUR PHONE (same Wi-Fi) open:\n${ips.map(a => `\n      http://${a.address}:${port}`).join('') || '\n      no Wi-Fi address found'}\n`);
  }
  console.log('  Keep this window open while you look at the site.\n');
  if (open) exec(`start "" "${u}"`);
});
server.listen(port, host);
// While the window is open, look for a new YouTube film every 15 minutes (build.mjs does the check).
if (open || phone) setInterval(() => execFile(process.execPath, [join(dirname(dist), 'build.mjs')], (e, out) => { if (e || /added automatically: [1-9]/.test(out)) console.log(out); }), 15 * 60e3);
