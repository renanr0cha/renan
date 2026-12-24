// The contact form. It sends without leaving the page if the page has a Turnstile key.
// Without one, or if sending fails, it writes the same thing into an email.
interface Turnstile { render(where: string, how: Record<string, unknown>): string; reset(id: string): void }
declare global { interface Window { turnstile?: Turnstile } }

const form = document.querySelector<HTMLFormElement>('#ask')!, at = (id: string) => document.getElementById(id)!;
const { key, email, greeting, subject } = form.dataset as Record<string, string>;
const words = form.querySelector('template')!.content;
const say = (what: string) => { at('said').textContent = words.querySelector(`[data-say=${what}]`)!.textContent; };
const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';

/* ------------------------------------------------------ by email */

function letter() {
  const text = [greeting, value('message'), value('name')].filter(Boolean).join('\n\n');
  const short = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  const whole = `${short}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  return { text, link: whole.length > 1900 ? short : whole, long: whole.length > 1900 }; // some mail apps cut off longer ones
}
const copy = () => navigator.clipboard?.writeText(letter().text).then(() => true, () => false) ?? Promise.resolve(false);
async function byMail() {
  const { link, long } = letter();
  at('copy').hidden = false;
  say(!long ? 'mail' : (await copy()) ? 'toolong' : 'nocopy');
  location.href = link;
}
document.getElementById('mail')?.addEventListener('click', (e) => { e.preventDefault(); byMail(); });
at('copy').addEventListener('click', async () => say((await copy()) ? 'copied' : 'nocopy'));

/* ------------------------------------------------- from the page */

// Turnstile comes from Cloudflare, so it is only loaded once somebody starts to write
let turnstile: Promise<Turnstile> | null = null, box: string | undefined, token: string | null = null, hand: ((got: string | null) => void) | null = null;
const load = () => (turnstile ??= new Promise<Turnstile>((ok, no) => {
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  s.onload = () => ok(window.turnstile!); s.onerror = () => { turnstile = null; no(new Error('no check')); };
  document.head.append(s);
}).then((t) => {
  box = t.render('#check', {
    sitekey: key, action: 'contact', appearance: 'interaction-only', 'response-field': false,
    language: document.documentElement.lang.toLowerCase(), theme: document.documentElement.dataset.theme ?? 'auto',
    callback: (got: string) => { token = got; hand?.(got); },
    'expired-callback': () => { token = null; },
    'before-interactive-callback': () => { if (hand) say('tick'); },
    'error-callback': () => { hand?.(null); return true; },
  });
  return t;
}));
if (key) form.addEventListener('focusin', () => load().catch(() => {}), { once: true });
const checked = async () => { await load(); return token ?? new Promise<string | null>((ok) => { hand = ok; }); };

let busy = false;
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!key) return byMail();
  if (busy) return;
  busy = true; say('sending');
  let why: string | undefined = 'failed';
  try {
    const got = await checked();
    if (!got) why = 'check';
    else {
      const body = new URLSearchParams([...new FormData(form)] as [string, string][]); body.set('cf-turnstile-response', got);
      const answer = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      why = (await answer.json()).why;
    }
  } catch { /* no network, or something between us blocked it */ }
  busy = false; hand = null;
  if (!why) {
    at('sentto').textContent = value('email');
    form.hidden = true; at('sent').hidden = false; at('sent').focus();
    return;
  }
  say(why); at('copy').hidden = false;
  token = null; if (box) (await turnstile)?.reset(box); // a token works once
});

export {};
