// Serves dist/ the way the real server does, with the same security headers.
//   npm run build && npm run serve        then open http://localhost:4330
//   node scripts/serve.mjs 4330 /renan    to try it under a path, as on GitHub Pages
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';

const port = Number(process.argv[2] ?? 4330);
const base = (process.argv[3] ?? '').replace(/\/$/, '');
const root = new URL('../dist/', import.meta.url).pathname;
const conf = readFileSync(new URL('../hosting/security-headers.conf', import.meta.url), 'utf8');
const headers = Object.fromEntries([...conf.matchAll(/^add_header (\S+) "(.*)" always;$/gm)].map((m) => [m[1], m[2]]));
delete headers['Strict-Transport-Security']; // there is no https on localhost
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/healthz') return res.writeHead(200, headers).end('ok\n');
  let status = 200;
  let file = path.startsWith(base) ? join(root, normalize(path.slice(base.length) || '/')) : '';
  if (file && existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return res.writeHead(301, { ...headers, Location: `${path}/` }).end();
    file = join(file, 'index.html');
  }
  if (!file || !existsSync(file)) { status = 404; file = join(root, '404.html'); }
  const type = types[extname(file)] ?? 'application/octet-stream';
  const zip = /text|svg|xml/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(status, { ...headers, 'Content-Type': type, 'Cache-Control': 'no-cache', ...(zip && { 'Content-Encoding': 'gzip' }) });
  const body = createReadStream(file);
  (zip ? body.pipe(createGzip()) : body).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}${base}/`));
