// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Both can be set from outside, so the same code serves from any address:
//   SITE_URL=https://example.com BASE_PATH=/renan npm run build
const site = process.env.SITE_URL ?? 'https://renan.northedge.app';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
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
