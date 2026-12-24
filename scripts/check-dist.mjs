// Reads the finished site in dist/ and fails if something is broken or against the rules.
// No dependencies. Run it after a build: npm run build && npm test
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';
import { policy } from '../src/config/settings.mjs';

const root = new URL('../dist/', import.meta.url).pathname;
const EMAIL = 'renanrochadev@gmail.com';
const FIRST_VIEW_KB = 600;

const problems = [];
const bad = (file, what) => problems.push(`${relative(root, file)}: ${what}`);
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const read = (file) => readFileSync(file, 'utf8');
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]?.replaceAll('&amp;', '&');
const all = (html, name) => [...html.matchAll(new RegExp(`<${name}(?=[\\s>])[^>]*>`, 'g'))].map((m) => m[0]);

const files = walk(root);
const pages = files.filter((f) => f.endsWith('.html'));
const origin = new URL(attr(all(read(join(root, 'index.html')), 'link').find((l) => attr(l, 'rel') === 'canonical'), 'href')).origin;
const sitemap = existsSync(join(root, 'sitemap-0.xml')) ? read(join(root, 'sitemap-0.xml')) : '';
const html = new Map(pages.map((f) => [f, read(f)]));

/** The file behind an address of our own, or nothing if it is not there */
function find(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  if (!clean.startsWith('/')) return undefined;
  const file = join(root, clean);
  if (existsSync(file) && statSync(file).isFile()) return file;
  return clean.endsWith('/') && existsSync(join(file, 'index.html')) ? join(file, 'index.html') : undefined;
}
const sources = (tag) => [attr(tag, 'src'), ...(attr(tag, 'srcset') ?? '').split(',').map((s) => s.trim().split(' ')[0])].filter(Boolean);

const titles = new Map(), descriptions = new Map();
for (const [file, text] of html) {
  const links = all(text, 'link');
  const rel = (name) => links.filter((l) => attr(l, 'rel') === name);

  // Links lead somewhere
  for (const a of all(text, 'a')) {
    const href = attr(a, 'href') ?? '';
    if (/^(https:|mailto:)/.test(href)) continue;
    const target = href.startsWith('#') ? file : find(href);
    if (!target) { bad(file, `broken link ${href}`); continue; }
    const id = href.split('#')[1];
    if (id && !html.get(target)?.includes(` id="${id}"`)) bad(file, `no "${id}" on the page behind ${href}`);
  }

  // Every file is there, and from elsewhere comes only what the settings turn on
  const loads = [...['img', 'script', 'source', 'video', 'audio', 'iframe'].flatMap((n) => all(text, n).flatMap(sources)),
    ...links.filter((l) => /stylesheet|preload|icon|manifest/.test(attr(l, 'rel') ?? '')).map((l) => attr(l, 'href'))];
  for (const src of loads) if (!find(src) && !policy.some(([what, from]) => what === 'script-src' && (src === from || src.startsWith(from + '/')))) bad(file, `cannot load ${src}`);

  // The content security policy forbids these
  if (/<style[\s>]/.test(text) || /<[a-z][^>]*\sstyle="/.test(text)) bad(file, 'inline style');
  if (/<[a-z][^>]*\son[a-z]+="/.test(text)) bad(file, 'inline event handler');
  for (const s of all(text, 'script')) if (!attr(s, 'src') && attr(s, 'type') !== 'application/ld+json') bad(file, 'inline script');

  // Basics
  if (all(text, 'h1').length !== 1) bad(file, `${all(text, 'h1').length} h1 headings`);
  if (!/<html[^>]*\slang="/.test(text)) bad(file, 'no language');
  if (!/<title>[^<]{5,}<\/title>/.test(text)) bad(file, 'no title');
  for (const img of all(text, 'img')) {
    if (attr(img, 'alt') === undefined) bad(file, `picture without alt text: ${attr(img, 'src')}`);
    if (!attr(img, 'width') || !attr(img, 'height')) bad(file, `picture without a size: ${attr(img, 'src')}`);
  }
  const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) bad(file, `id "${id}" is used twice`);
  for (const [, json] of text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);

  // What search engines and link previews need
  if (!file.endsWith('404.html')) {
    const me = attr(rel('canonical')[0] ?? '', 'href');
    if (!me) bad(file, 'no canonical address');
    for (const l of rel('alternate').filter((x) => attr(x, 'hreflang'))) {
      const other = find(new URL(attr(l, 'href')).pathname);
      if (!other) bad(file, `hreflang leads nowhere: ${attr(l, 'href')}`);
      else if (!html.get(other).includes(`href="${me}"`)) bad(file, `${attr(l, 'href')} does not link back`);
    }
    const metas = all(text, 'meta');
    const picture = attr(metas.find((m) => attr(m, 'property') === 'og:image') ?? '', 'content');
    if (!picture || !picture.startsWith(origin) || !find(new URL(picture).pathname)) bad(file, `no preview picture at ${picture}`);
    const title = text.match(/<title>([^<]*)/)[1], description = attr(metas.find((m) => attr(m, 'name') === 'description') ?? '', 'content') ?? '';
    const hidden = metas.some((m) => attr(m, 'name') === 'robots' && attr(m, 'content') === 'noindex');
    if (title.length > 62) bad(file, `the title has ${title.length} characters, search results show about 60`);
    if (!hidden && (description.length < 70 || description.length > 160)) bad(file, `the description has ${description.length} characters`);
    for (const [seen, what] of [[titles, title], [descriptions, description]]) { if (seen.has(what)) bad(file, `same title or description as ${relative(root, seen.get(what))}`); seen.set(what, file); }
    if (sitemap.includes(`<loc>${me}</loc>`) === hidden) bad(file, hidden ? 'is in the sitemap' : 'is not in the sitemap');
    const levels = [...text.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    if (levels[0] !== 1 || levels.some((l, i) => i && l > levels[i - 1] + 1)) bad(file, `headings out of order: ${levels.join(' ')}`);
  }
}

for (const file of files.filter((f) => /\.(html|css|js|xml|txt|svg)$/.test(f))) {
  const text = read(file);
  for (const [mail] of text.matchAll(/[\w.+-]+@[a-z\d-]+\.[a-z]{2,}/gi)) if (mail !== EMAIL) bad(file, `an address that should not be here: ${mail}`);
  if (/lorem ipsum/i.test(text)) bad(file, 'lorem ipsum');
  if (file.endsWith('.css')) for (const [, url] of text.matchAll(/url\(["']?([^"')]+)/g)) if (!url.startsWith('data:') && !find(url)) bad(file, `cannot load ${url}`);
}

// What Cloudflare is told
const headers = existsSync(join(root, '_headers')) ? read(join(root, '_headers')) : '';
for (const name of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'Cross-Origin-Opener-Policy'])
  if (headers.split(`\n  ${name}: `).length !== 2) bad(join(root, '_headers'), `${name} should be there once`);
if (/unsafe|\*[ ;]|https?:[ ;]/.test(headers.match(/Content-Security-Policy: (.*)/)?.[1] ?? '')) bad(join(root, '_headers'), 'the content security policy is too loose');
for (const [what, from] of policy) if (!headers.split(/[;\n]/).some((part) => part.trim().split(' ')[0] === what && part.split(' ').includes(from))) bad(join(root, '_headers'), `${what} does not allow ${from}`);
if (headers.split('\n').some((l) => l.length > 2000)) bad(join(root, '_headers'), 'Cloudflare drops lines over 2,000 characters');

// Weight of the first view: the page, its styles and scripts (compressed), fonts, and pictures that are not lazy at their largest
const size = (file) => (/\.(html|css|js|svg)$/.test(file) ? gzipSync(readFileSync(file)).length : statSync(file).size);
let heaviest = ['', 0];
for (const [file, text] of html) {
  const needed = new Set([file]);
  for (const l of all(text, 'link')) if (/stylesheet|preload/.test(attr(l, 'rel') ?? '')) needed.add(find(attr(l, 'href')));
  for (const s of all(text, 'script')) if (attr(s, 'src')) needed.add(find(attr(s, 'src')));
  for (const i of all(text, 'img')) if (attr(i, 'loading') !== 'lazy') needed.add(sources(i).map(find).filter(Boolean).sort((a, b) => size(b) - size(a))[0]);
  const kb = [...needed].filter(Boolean).reduce((sum, f) => sum + size(f), 0) / 1024;
  if (kb > FIRST_VIEW_KB) bad(file, `first view weighs ${kb.toFixed(0)} KB, the limit is ${FIRST_VIEW_KB}`);
  if (kb > heaviest[1]) heaviest = [relative(root, file), kb];
}

if (problems.length) {
  console.error(`${problems.length} problem(s)\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`${pages.length} pages are fine. Heaviest first view: ${heaviest[0]}, ${heaviest[1].toFixed(0)} KB.`);
