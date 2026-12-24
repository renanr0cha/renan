// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { policy } from './src/config/settings.mjs';

// The address of the site, used in canonical links, the sitemap and link previews. Change it
// here only, or set it from outside: SITE_URL=https://example.com npm run build
const site = process.env.SITE_URL ?? 'https://renan.northedge.app';

/** Adds to the policy in dist/_headers what src/config/settings.mjs asks for
 * @type {import('astro').AstroIntegration} */
const headers = {
  name: 'headers',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const file = new URL('_headers', dir);
      let text = await readFile(file, 'utf8');
      for (const [what, source] of policy) text = text.includes(` ${what} `) ? text.replace(new RegExp(`( ${what} [^;\\n]*)`), `$1 ${source}`) : text.replace('; base-uri', `; ${what} ${source}; base-uri`);
      await writeFile(file, text);
    },
  },
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  // Every script and style is a file, so the content security policy needs no 'unsafe-inline'
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  // The highlighter writes colours into style attributes, which the policy forbids
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
  integrations: [
    headers,
    // Without the answers of the contact form. The pages themselves say which other language they exist in.
    sitemap({ filter: (page) => !/\/404|\/(contact|contato)\/./.test(page) }),
  ],
});
