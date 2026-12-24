// Runs only for the contact form's address, "run_worker_first" in wrangler.jsonc.
// Cloudflare serves every page and every file without it.
import { contact } from './contact.js';

export default {
  fetch: (request, env) => (new URL(request.url).pathname === '/api/contact' ? contact(request, env) : env.ASSETS.fetch(request)),
};
