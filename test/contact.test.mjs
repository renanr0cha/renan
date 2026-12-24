// The contact form's Worker, with a pretend mailer and a pretend Turnstile that answers
// its documented test secrets the way the real one does. Run `npm run build` first.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { afterEach, beforeEach, mock, test } from 'node:test';
import worker from '../worker/index.js';

const PASS = '1x0000000000000000000000000000000AA', FAIL = '2x0000000000000000000000000000000AA', SPENT = '3x0000000000000000000000000000000AA';
const good = { name: 'Zoë Tremblay', email: 'zoe@example.com', lang: 'en', message: 'Parents book ski lessons.\nInstructors see their day.', website: '', 'cf-turnstile-response': 'XXXX.DUMMY.TOKEN.XXXX' };
let sent, asked, logged;

const env = (more = {}) => ({
  TURNSTILE_SECRET: PASS,
  CONTACT_TO: 'desk@example.com',
  EMAIL: { send: async (mail) => { sent.push(mail); return { messageId: 'test' }; } },
  LIMIT: { limit: async ({ key }) => { asked.key = key; return { success: true }; } },
  ASSETS: { fetch: async (r) => new Response(await readFile(new URL(`../dist${new URL(r.url).pathname}index.html`, import.meta.url)), { headers: { 'Content-Type': 'text/html', ETag: '"1"', 'Content-Security-Policy': "default-src 'none'" } }) },
  ...more,
});
const post = (fields, { json = true, headers = {}, ...more } = {}) => worker.fetch(new Request('https://renan.example/api/contact', {
  method: 'POST', body: new URLSearchParams({ ...good, ...fields }),
  headers: { 'CF-Connecting-IP': '203.0.113.7', ...(json ? { Accept: 'application/json' } : {}), ...headers },
}), env(more));
const why = async (response, status, word) => { assert.equal(response.status, status); assert.deepEqual(await response.json(), word ? { ok: false, why: word } : { ok: true }); };

beforeEach(() => {
  sent = []; asked = {}; logged = [];
  mock.method(globalThis, 'fetch', async (url, { body }) => {
    assert.equal(url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    Object.assign(asked, Object.fromEntries(body));
    return Response.json({ success: body.get('secret') === PASS && body.get('response') === 'XXXX.DUMMY.TOKEN.XXXX', 'error-codes': [] });
  });
  mock.method(console, 'error', (...words) => logged.push(words.join(' ')));
});
afterEach(() => mock.restoreAll());

test('a checked message goes out as an email that can be answered', async () => {
  await why(await post(), 200);
  const [mail] = sent;
  assert.equal(sent.length, 1);
  assert.equal(mail.to, 'desk@example.com');
  assert.deepEqual(mail.from, { name: 'Northedge', email: 'noreply@northedge.app' });
  assert.deepEqual(mail.replyTo, { name: 'Zoë Tremblay', email: 'zoe@example.com' });
  assert.equal(mail.subject, 'Message from Zoë Tremblay');
  assert.match(mail.text, /^Name: Zoë Tremblay\nEmail: zoe@example\.com\n\nParents book ski lessons\.\nInstructors see their day\.\n/);
  assert.match(mail.text, /form on renan\.example\/contact\//);
  assert.deepEqual([asked.secret, asked.response, asked.remoteip, asked.key], [PASS, 'XXXX.DUMMY.TOKEN.XXXX', '203.0.113.7', '203.0.113.7']);
});

test('nothing is sent, or even checked, while CONTACT_TO is missing', async () => {
  await why(await post({}, { CONTACT_TO: undefined }), 503, 'off');
  assert.equal(sent.length + fetch.mock.callCount(), 0);
});

test('without JavaScript a sent message leads to the thank-you page in the same language', async () => {
  for (const [lang, page] of [['en', '/contact/sent/'], ['pt', '/pt/contato/enviada/'], ['xx', '/contact/sent/']]) {
    const r = await post({ lang }, { json: false });
    assert.deepEqual([r.status, r.headers.get('Location')], [303, page]);
    await readFile(new URL(`../dist${page}index.html`, import.meta.url));
  }
  assert.equal(sent.length, 3);
});

for (const [name, secret] of [['Turnstile says no', FAIL], ['the token was used before', SPENT]]) test(`nothing is sent when ${name}`, async () => {
  await why(await post({}, { TURNSTILE_SECRET: secret }), 403, 'check');
  assert.equal(sent.length, 0);
});

test('nothing is sent, or even checked, without the Turnstile secret', async () => {
  await why(await post({}, { TURNSTILE_SECRET: undefined }), 503, 'off');
  assert.equal(sent.length + fetch.mock.callCount(), 0);
});

test('nothing is sent without a token', async () => {
  await why(await post({ 'cf-turnstile-response': '' }), 403, 'script');
  assert.equal(sent.length + fetch.mock.callCount(), 0);
});

test('nothing is sent when the hidden field is filled in', async () => {
  await why(await post({ website: 'https://spam.example' }), 403, 'check');
  assert.equal(sent.length, 0);
});

test('nothing is sent when Turnstile cannot be reached', async () => {
  fetch.mock.mockImplementation(async () => { throw new TypeError('network'); });
  await why(await post(), 502, 'failed');
  assert.equal(sent.length, 0);
});

test('missing and wrong fields are refused', async () => {
  for (const fields of [{ name: '' }, { message: ' \n ' }, { email: '' }, { email: 'zoe' }, { email: 'zoe@example' }, { email: 'a@example.com, b@example.com' }, { email: 'a b@example.com' }]) await why(await post(fields), 400, 'missing');
  assert.equal(sent.length + fetch.mock.callCount(), 0);
});

test('too much text is refused, in one field or in all', async () => {
  await why(await post({ message: 'a'.repeat(5001) }), 413, 'long');
  await why(await post({ name: 'a'.repeat(101) }), 413, 'long');
  await why(await post({ other: 'a'.repeat(60_000) }), 413, 'long');
  await why(await post({ message: 'é\n'.repeat(2500) }), 200); // exactly as much as the page allows: browsers count a line break once
  assert.equal(sent.length, 1);
});

test('too many messages are refused before Turnstile is asked', async () => {
  await why(await post({}, { LIMIT: { limit: async () => ({ success: false }) } }), 429, 'busy');
  assert.equal(sent.length + fetch.mock.callCount(), 0);
});

test('an IPv6 household counts as one', async () => {
  await post({}, { headers: { 'CF-Connecting-IP': '2001:db8:1:2:aaaa:bbbb:cccc:dddd' } });
  assert.equal(asked.key, '2001:db8:1:2');
});

test('a line break in a name cannot add a header', async () => {
  await post({ name: 'Zoë\r\nBcc: all@example.com\u2028you\0' });
  assert.equal(sent[0].subject, 'Message from Zoë Bcc: all@example.com you');
  assert.doesNotMatch(sent[0].replyTo.name, /[\r\n]/);
});

test('a failed email is reported without saying what was in it', async () => {
  await why(await post({}, { EMAIL: { send: async (mail) => { throw Object.assign(new Error(`cannot send ${mail.text} to ${mail.to}`), { code: 'E_RECIPIENT_PLAN_RESTRICTED' }); } } }), 502, 'failed');
  assert.deepEqual(logged, ['contact form: not sent, E_RECIPIENT_PLAN_RESTRICTED']);
});

test('without JavaScript people get their text back, escaped, with an email ready to send', async () => {
  for (const [lang, reason] of [['en', 'The form has to check that you’re a person'], ['pt', 'O formulário precisa conferir se você é uma pessoa']]) {
    const r = await post({ lang, 'cf-turnstile-response': '', message: 'A </textarea><script>alert(1)</script> & "more" $& $1' }, { json: false });
    const html = await r.text();
    assert.equal(r.status, 403);
    assert.equal(r.headers.get('Cache-Control'), 'no-store');
    assert.equal(r.headers.get('ETag'), null);
    assert.equal(r.headers.get('Content-Security-Policy'), "default-src 'none'");
    assert.match(html, new RegExp(`<p class="why"(?! hidden)[^>]*>${reason}`));
    assert.equal(html.match(/hidden data-why/g).length, 6);
    assert.ok(html.includes('A &#60;/textarea&#62;&#60;script&#62;alert(1)&#60;/script&#62; &#38; &#34;more&#34; $&#38; $1'));
    assert.ok(!html.includes('<script>alert'));
    const mail = new URL(html.match(/id="mail" href="([^"]+)"/)[1].replaceAll('&#38;', '&'));
    assert.match(mail.pathname, /^[^@]+@[^@]+$/);
    assert.match(mail.searchParams.get('body'), /^A <\/textarea><script>.*\r\n\r\nZoë Tremblay$/s);
  }
});

test('every word for what went wrong has its sentence on the page and the form, in both languages', async () => {
  for (const [form, answer] of [['contact', 'not-sent'], ['pt/contato', 'nao-enviada']]) {
    const [page, ask] = await Promise.all([`${form}/${answer}`, form].map((p) => readFile(new URL(`../dist/${p}/index.html`, import.meta.url), 'utf8')));
    for (const word of ['script', 'check', 'missing', 'long', 'busy', 'failed', 'off']) {
      assert.ok(page.includes(` hidden data-why="${word}"`), word);
      if (word !== 'script') assert.ok(ask.includes(`data-say="${word}"`), word);
    }
  }
});

test('a text too long for a mail link is only on the page', async () => {
  const html = await (await post({ 'cf-turnstile-response': '', message: 'word '.repeat(900) }, { json: false })).text();
  assert.doesNotMatch(html.match(/id="mail" href="([^"]+)"/)[1], /body=/);
  assert.ok(html.includes('word word word'));
});

test('other sites, other formats and other methods get nowhere', async () => {
  const ask = (init) => worker.fetch(new Request('https://renan.example/api/contact', init), env());
  assert.equal((await post({}, { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  assert.equal((await ask({ method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json' } })).status, 415);
  assert.equal((await ask({ method: 'PUT', body: 'a' })).status, 405);
  const get = await ask({});
  assert.deepEqual([get.status, get.headers.get('Location')], [303, '/contact/']);
  assert.equal(sent.length, 0);
});
