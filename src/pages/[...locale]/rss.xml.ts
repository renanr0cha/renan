import type { APIRoute, GetStaticPaths } from 'astro';
import { LOCALES, homePath, localeParam, notePath, t, type Locale } from '../../i18n';
import { noteSlug, notesIn } from '../../lib/content';

// The feed exists only in languages that have something to read
export const getStaticPaths = (async () => {
  const feeds = await Promise.all(LOCALES.map(async (locale) => ({ locale, notes: await notesIn(locale) })));
  return feeds.filter((f) => f.notes.length).map(({ locale }) => ({ params: { locale: localeParam(locale) }, props: { locale } }));
}) satisfies GetStaticPaths;

const safe = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ props, site }) => {
  const locale = props.locale as Locale;
  const d = t(locale);
  const full = (path: string) => new URL(path, site).href;
  const items = (await notesIn(locale)).map(({ id, data }) => {
    const link = full(notePath(locale, noteSlug(id)));
    return `<item><title>${safe(data.title)}</title><link>${link}</link><guid>${link}</guid><description>${safe(data.description)}</description><pubDate>${data.date.toUTCString()}</pubDate></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${safe(d.meta.title)}</title><link>${full(homePath(locale))}</link><description>${safe(d.meta.description)}</description><language>${d.lang}</language>${items.join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
