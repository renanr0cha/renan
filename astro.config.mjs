// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The address of the site, used in canonical links, the sitemap and link previews. Change it
// here only, or set it from outside: SITE_URL=https://example.com npm run build
const site = process.env.SITE_URL ?? 'https://renan.northedge.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  // Every script and style is a file of our own, so the content security policy
  // can say 'self' and nothing else.
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  // The highlighter writes colours into style attributes, which the policy forbids
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
    }),
  ],
});
