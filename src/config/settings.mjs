// @ts-check
// What the site gets from Cloudflare. Neither value is secret: both end up in the pages.

/** Cloudflare Web Analytics: the token from the site's "JS snippet". While it's empty nothing is counted or loaded. */
export const analyticsToken = process.env.ANALYTICS_TOKEN ?? '82587840bd0e4f69a1511e153cb1cd26';

/** Cloudflare Turnstile: the site key of the widget. While it's empty the contact form opens the visitor's mail app instead of sending. */
export const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY ?? '0x4AAAAAAG_Iee14lh5dgTLP';

/** What the content security policy has to allow for them, and nothing more */
export const policy = [
  ...(analyticsToken ? [['script-src', 'https://static.cloudflareinsights.com'], ['connect-src', 'https://cloudflareinsights.com']] : []),
  ...(turnstileSiteKey ? [['script-src', 'https://challenges.cloudflare.com'], ['frame-src', 'https://challenges.cloudflare.com']] : []),
];

if (analyticsToken && !/^[0-9a-f]{32}$/.test(analyticsToken)) throw new Error('src/config/settings.mjs: a Web Analytics token is 32 letters and digits.');
if (turnstileSiteKey && !/^\dx[\w-]{20,}$/.test(turnstileSiteKey)) throw new Error('src/config/settings.mjs: a Turnstile site key looks like 0x4AAAA….');
