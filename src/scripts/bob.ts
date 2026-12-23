import { bore } from '../lib/bore';

/** Pointing at a project's name sends one small wave through its letters. */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const LENGTH = 5; // letters per wave

function split(link: HTMLElement): HTMLElement[] {
  const text = link.textContent!.trim();
  const letters = document.createElement('span');
  letters.className = 'letters';
  letters.setAttribute('aria-hidden', 'true');
  for (const c of text) letters.append(Object.assign(document.createElement('span'), { textContent: c }));
  link.setAttribute('aria-label', text);
  link.replaceChildren(letters);
  return [...letters.children] as HTMLElement[];
}

document.querySelectorAll<HTMLElement>('[data-bob]').forEach((link) => {
  const area = link.closest<HTMLElement>('article, nav') ?? link;
  let letters: HTMLElement[] | undefined;
  area.addEventListener('pointerenter', (e) => {
    if (calm.matches || e.pointerType !== 'mouse') return;
    letters ??= split(link);
    const n = letters.length;
    letters.forEach((letter, i) => {
      // What one letter sees while the wave comes in from the right and leaves on the left
      const frames = Array.from({ length: 25 }, (_, k) => {
        const front = n + 1 - (k / 24) * (n + LENGTH * 2.4);
        const d = (i - front) / LENGTH;
        const fade = Math.max(0, 1 - Math.max(0, d) / 2.2);
        return { transform: `translateY(${(-0.17 * bore(d) * fade).toFixed(3)}em)` };
      });
      letter.animate(frames, { duration: 900 + n * 30, easing: 'linear' });
    });
  });
});
