// Makes the pictures that appear when someone shares a link: public/og/*.jpg, 1200 by 630.
// They are photographs of the real pages with the navigation taken away. Playwright is not
// a dependency of this site, so bring it along only when you need it:
//   npm run build && npm run serve
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/previews.mjs
import { readdirSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');

const site = process.env.SITE ?? 'http://localhost:4330';
const out = new URL('../public/og/', import.meta.url).pathname;
const slugs = readdirSync(new URL('../src/content/projects/', import.meta.url)).map((f) => f.replace('.yaml', ''));

const home = `
  header nav, header .language, header button, .note, .actions, .sr-only { display: none !important; }
  .stage { --f: 158px !important; --top: 108px !important; height: 512px !important; padding-left: 64px !important; }
  .row, .deck { left: 64px !important; } .deck { padding: 0 64px 60px !important; } .lead { font-size: 30px !important; } .intro { grid-column: 1 / -1 !important; }
  .stage:lang(pt) { --f: 146px !important; }
  .top { padding: 26px 64px !important; }`;
const project = `
  header nav, header .language, header button, dl, .actions, .sample { display: none !important; }
  .top { padding: 26px 64px !important; } .wrap { padding-inline: 64px !important; }
  .head { padding-top: 108px !important; --water: 84px !important; }
  h1 { font-size: 168px !important; } h1.long { font-size: 98px !important; }
  .deep { padding-top: 0 !important; } .what { grid-column: 1 / -1 !important; } .line { font-size: 32px !important; }
  .cover { margin-top: -262px !important; } div.deep:not(.tucked) { min-height: 400px; }`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', colorScheme: 'light', bypassCSP: true });
for (const [name, path, css] of [['en', '/', home], ['pt', '/pt/', home], ...slugs.map((s) => [s, `/work/${s}/`, project])]) {
  await page.goto(site + path, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: css });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}${name}.jpg`, type: 'jpeg', quality: 86 });
}
await browser.close();
