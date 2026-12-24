// The contact form. It checks a message, passes it on by email and keeps nothing.
// Never log what people write, not even in an error.

// The form and its two answers for browsers without JavaScript. The addresses come from src/i18n.
const PAGES = {
  en: { form: '/contact/', sent: '/contact/sent/', notSent: '/contact/not-sent/' },
  pt: { form: '/pt/contato/', sent: '/pt/contato/enviada/', notSent: '/pt/contato/nao-enviada/' },
};
const pagesIn = (lang) => (Object.hasOwn(PAGES, lang ?? '') ? PAGES[lang] : PAGES.en);
const TO = 'support@northedge.app'; // unless the secret CONTACT_TO says otherwise
const FROM = { name: 'Northedge', email: 'noreply@northedge.app' };
const MOST = { name: 100, email: 254, lang: 5, message: 5000 }; // characters
const STATUS = { missing: 400, script: 403, check: 403, long: 413, busy: 429, failed: 502, off: 503 };

export async function contact(request, env) {
  if (request.method === 'GET') return new Response(null, { status: 303, headers: { Location: PAGES.en.form } }); // somebody reloaded the answer
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  if (!/^application\/x-www-form-urlencoded\b/i.test(request.headers.get('Content-Type') ?? '')) return new Response(null, { status: 415 });
  const from = request.headers.get('Sec-Fetch-Site');
  if (from && from !== 'same-origin') return new Response(null, { status: 403 }); // another site's form

  const said = await read(request);
  const why = said ? await pass(said, request, env) : 'long';
  if (request.headers.get('Accept') === 'application/json') return Response.json({ ok: !why, why }, { status: STATUS[why] ?? 200, headers: { 'Cache-Control': 'no-store' } });
  const pages = pagesIn(said?.lang);
  return why ? notSent(why, said ?? {}, pages.notSent, request, env) : new Response(null, { status: 303, headers: { Location: pages.sent } });
}

/** The fields, cleaned, or null if there is more than anyone would write by hand */
async function read(request) {
  const parts = [];
  let size = 0;
  for await (const part of request.body ?? []) {
    size += part.length;
    if (size > 60_000) return null;
    parts.push(part);
  }
  const form = new URLSearchParams(await new Blob(parts).text()), said = {};
  for (const name of [...Object.keys(MOST), 'website', 'cf-turnstile-response']) {
    const text = (form.get(name) ?? '').replaceAll('\r\n', '\n');
    // One line stays one line, so nothing typed here can add a header to the email
    said[name] = (name === 'message' ? text.replace(/[^\P{Cc}\n\t]/gu, '') : text.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ')).trim();
  }
  return said;
}

/** Sends the message. Returns nothing if that worked, or the word for what went wrong. */
async function pass(said, request, env) {
  if (!env.TURNSTILE_SECRET) return 'off'; // nothing goes out unchecked
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  const home = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip; // one IPv6 household has billions of addresses
  if (!(await env.LIMIT.limit({ key: home })).success) return 'busy';

  if (said.website) return 'check'; // a field people don't see
  if (Object.entries(MOST).some(([name, most]) => said[name].length > most)) return 'long';
  if (!said.name || !said.message || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]+$/.test(said.email)) return 'missing';

  const token = said['cf-turnstile-response'];
  if (!token) return 'script';
  if (token.length > 2048) return 'check';
  try {
    const answer = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }), signal: AbortSignal.timeout(8000),
    });
    if (!(await answer.json()).success) return 'check';
    await env.EMAIL.send(letter(said, request, env));
  } catch (e) {
    console.error('contact form: not sent,', e.code ?? e.name);
    return 'failed';
  }
}

function letter(said, request, env) {
  return {
    to: env.CONTACT_TO || TO,
    from: FROM,
    replyTo: { name: said.name, email: said.email },
    subject: `Message from ${said.name}`,
    text: `Name: ${said.name}\nEmail: ${said.email}\n\n${said.message}\n\n--\nSent with the form on ${new URL(request.url).host}${pagesIn(said.lang).form}. Answering this email writes to ${said.email}.`,
  };
}

/** For a browser without JavaScript: the page that hands people their text back, ready to send by email */
async function notSent(why, said, path, request, env) {
  const page = await env.ASSETS.fetch(new Request(new URL(path, request.url)));
  const text = [said.message, said.name].filter(Boolean).join('\n\n');
  const body = `?body=${encodeURIComponent(text.replaceAll('\n', '\r\n'))}`;
  const mail = body.length < 1900 ? body : ''; // some mail apps cut off longer ones
  const safe = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`);
  const html = (await page.text())
    .replace(` hidden data-why="${why}"`, '')
    .replace('></textarea>', () => `>\n${safe(text)}</textarea>`)
    .replace(/(id="mail" href="mailto:[^"]+)/, (link) => link + safe(mail));
  const headers = new Headers(page.headers);
  headers.delete('ETag');
  headers.set('Cache-Control', 'no-store');
  return new Response(html, { status: STATUS[why], headers });
}
