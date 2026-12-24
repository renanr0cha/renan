import type { APIRoute } from 'astro';
import { at } from '../i18n';

/** The crawlers of the AI assistants, by name. The README says where each name comes from. */
const ASSISTANTS = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Bingbot', 'Applebot-Extended'];

export const GET: APIRoute = ({ site }) => new Response(`# Everything here may be read, indexed, quoted and linked to.
User-agent: *
Allow: /

${ASSISTANTS.map((name) => `User-agent: ${name}\n`).join('')}Allow: /

Sitemap: ${new URL(at('/sitemap-index.xml'), site).href}
`);
