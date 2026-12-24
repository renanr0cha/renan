import { en, type Dictionary } from './en';
import { pt } from './pt';

/**
 * To add French: write src/i18n/fr.ts with the same shape as en.ts, add `fr`
 * here and in LOCALES, give every file in src/content/projects an `fr:` block, and
 * write the French text in src/i18n/privacy.ts.
 * The build stops with a clear message if something is missing.
 */
export const LOCALES = ['en', 'pt'] as const;
export type Locale = (typeof LOCALES)[number] | 'fr';
export const DEFAULT_LOCALE: Locale = 'en';

const dictionaries: Partial<Record<Locale, Dictionary>> = { en, pt };

export function t(locale: Locale): Dictionary {
  const found = dictionaries[locale];
  if (!found) throw new Error(`No dictionary for "${locale}". Add src/i18n/${locale}.ts and register it in src/i18n/index.ts.`);
  return found;
}

/** Text that exists in some languages: the wanted one, or English */
export const pick = (text: Partial<Record<Locale, string>> & { en: string }, locale: Locale) => text[locale] ?? text.en;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Address of a file or page, with the base path in front */
export const at = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;

const prefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`);

export const homePath = (locale: Locale, hash = '') => at(`${prefix(locale)}/${hash}`);
export const workPath = (locale: Locale, slug: string) => at(`${prefix(locale)}/${t(locale).routes.work}/${slug}/`);
export const privacyPath = (locale: Locale) => at(`${prefix(locale)}/${t(locale).routes.privacy}/`);
/** The contact form, or one of its two answers for browsers without JavaScript. worker/contact.js knows these addresses too. */
export const contactPath = (locale: Locale, answer?: 'sent' | 'notSent') => at(`${prefix(locale)}/${t(locale).routes.contact}/${answer ? `${t(locale).routes[answer]}/` : ''}`);
export const notePath = (locale: Locale, slug: string) => at(`${prefix(locale)}/notes/${slug}/`);
export const feedPath = (locale: Locale) => at(`${prefix(locale)}/rss.xml`);

/** `params.locale` of a page: undefined for the default language, which has no prefix */
export const localeParam = (locale: Locale) => (locale === DEFAULT_LOCALE ? undefined : locale);
