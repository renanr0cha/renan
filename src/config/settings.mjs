// @ts-check
// What the site gets from Cloudflare. Neither value is secret: both end up in the pages.

/** Cloudflare Web Analytics: the token from the site's "JS snippet". While it's empty nothing is counted or loaded. */
export const analyticsToken = process.env.ANALYTICS_TOKEN ?? '';

/** What the content security policy has to allow for that, and nothing more */
export const policy = [
  ...(analyticsToken ? [['script-src', 'https://static.cloudflareinsights.com/beacon.min.js'], ['connect-src', 'https://cloudflareinsights.com']] : []),
];

if (analyticsToken && !/^[0-9a-f]{32}$/.test(analyticsToken)) throw new Error('src/config/settings.mjs: a Web Analytics token is 32 letters and digits.');
