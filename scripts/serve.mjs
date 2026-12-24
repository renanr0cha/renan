// Serves dist/ the way Cloudflare does: the same addresses, 404 page and headers (dist/_headers).
//   npm run build && npm run serve        then open http://localhost:4330
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const port = Number(process.argv[2] ?? 4330);
const root = new URL('../dist/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

const rules = [];
for (const line of (await readFile(join(root, '_headers'), 'utf8')).split('\n').filter((l) => l.trim() && !l.startsWith('#'))) {
  if (/^\S/.test(line)) rules.push([new RegExp(`^${line.split('*').map(RegExp.escape).join('.*')}$`), []]);
  else rules.at(-1)[1].push(line.trim().split(/:\s*(.*)/));
}

const read = (path) => readFile(join(root, path)).catch(() => null);
async function answer(request) {
  const path = decodeURIComponent(new URL(request.url).pathname);
  const headers = new Headers();
  for (const [match, set] of rules) if (match.test(path)) for (const [name, value] of set) headers.append(name, value);
  headers.set('Cache-Control', 'no-cache'); // here you want to see what you just built
  let file = normalize(path.endsWith('/') ? `${path}index.html` : path), status = 200;
  let body = /^\/[_.](?!astro\/)/.test(file) ? null : await read(file);
  if (!body && !path.endsWith('/') && await read(`${file}/index.html`)) { headers.set('Location', `${path}/`); return new Response(null, { status: 307, headers }); }
  if (!body) { file = '/404.html'; status = 404; body = await read(file); }
  headers.set('Content-Type', types[extname(file)] ?? 'application/octet-stream');
  return new Response(body, { status, headers });
}

createServer(async (req, res) => {
  const out = await answer(new Request(new URL(req.url, `http://${req.headers.host}`), { method: req.method, headers: req.headers }));
  const body = Buffer.from(await out.arrayBuffer());
  res.writeHead(out.status, { ...Object.fromEntries(out.headers), 'content-length': body.length }).end(body);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
