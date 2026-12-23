import { bore, boreSlope, surface, waterPath, type Water } from '../lib/bore';

/**
 * The wave on the home page. Two headlines lie on top of each other, letter by
 * letter: one in the language of the page, one in the other. Left of the front you
 * see the old words, right of it the new ones, and every letter rides the water.
 *
 * It draws only while something moves. At rest nothing runs.
 */
interface Letter { el: HTMLElement; row: number; x: number; fresh: boolean; shown?: boolean }

const root = document.documentElement;
const stage = document.querySelector<HTMLElement>('[data-stage]');

function start(stage: HTMLElement) {
  const bands = [...stage.querySelectorAll<SVGSVGElement>('[data-band]')];
  const buoy = stage.querySelector<HTMLElement>('[data-buoy]')!;
  const slider = stage.querySelector<HTMLInputElement>('input[type=range]')!;
  const again = document.querySelector<HTMLButtonElement>('[data-again]')!;
  const texts: string[] = JSON.parse(stage.dataset.values!);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  const letters: Letter[] = [...stage.querySelectorAll<HTMLElement>('[data-l]')].map((el) => ({
    el,
    x: 0,
    row: Number(el.closest<HTMLElement>('[data-row]')!.dataset.row),
    fresh: el.closest('[data-words]')!.getAttribute('data-words') === 'fresh',
  }));

  let width = 0, height = 0, size = 0, left = 0;
  /** Level of the low river in each band, and how many lines of words there are */
  let levels: number[] = [];
  let rows = 2;
  let front = 0;
  let frame = 0;

  const rest = () => left - size * (rows > 2 ? 0.52 : 0.34);
  const water = (i: number): Water => ({
    width,
    front: front + i * size * 0.14, // the nearer the band, the later the wave
    length: size * (1.7 + i * 0.1),
    rise: size * (0.155 - i * 0.015),
    level: levels[i],
  });
  /** Which water a line of words stands on. With two lines, the last two pieces share one. */
  const under = (row: number) => Math.min(row, rows - 1);

  function measure() {
    const box = stage.getBoundingClientRect();
    const style = getComputedStyle(stage);
    width = Math.round(box.width);
    height = Math.round(box.height);
    size = parseFloat(style.fontSize);
    left = parseFloat(style.paddingLeft);
    rows = Number(style.getPropertyValue('--rows'));
    const step = Number(style.getPropertyValue('--step')), feet = Number(style.getPropertyValue('--feet'));
    const first = stage.querySelector<HTMLElement>('[data-row]')!.offsetTop;
    const line = (n: number) => first + size * (n * step + feet);
    levels = [line(0), line(1), line(rows - 1), line(rows - 1) + size * 0.37];
    for (const band of bands) band.setAttribute('viewBox', `0 0 ${width} ${height}`);
    for (const l of letters) {
      const words = l.el.parentElement!, row = words.parentElement!;
      l.x = row.offsetLeft + words.offsetLeft + l.el.offsetLeft + l.el.offsetWidth / 2;
    }
  }

  function draw() {
    const step = width > 1000 ? 8 : 5;
    bands.forEach((band, i) => {
      if (i === 2 && rows < 3) return; // hidden
      const w = water(i);
      const [body, foam, ...lines] = band.children as unknown as SVGPathElement[];
      body.setAttribute('d', waterPath(w, height + 2, step));
      foam.setAttribute('d', foamPath(w));
      lines.forEach((line, n) => {
        const depth = (n + 1) * size * 0.085;
        line.setAttribute('d', waterPath({ ...w, level: w.level + depth, rise: w.rise * (0.72 - n * 0.2), front: w.front + depth * 0.9 }, undefined, step));
      });
    });

    for (const l of letters) {
      const w = water(under(l.row));
      const d = (l.x - w.front) / w.length;
      const shown = l.fresh ? d > 0 : d <= 0;
      if (shown !== l.shown) { l.el.style.visibility = shown ? 'visible' : 'hidden'; l.shown = shown; }
      if (shown) {
        const y = -w.rise * bore(d);
        const turn = Math.atan((-boreSlope(d) * w.rise) / w.length) * 0.45;
        l.el.style.transform = `translateY(${y.toFixed(1)}px) rotate(${turn.toFixed(3)}rad)`;
      }
    }

    const w = water(3);
    const x = Math.min(Math.max(w.front + w.length * 0.2, 30), width - 30);
    const tilt = Math.atan((-boreSlope((x - w.front) / w.length) * w.rise) / w.length);
    buoy.style.transform = `translate(${x.toFixed(1)}px, ${surface(w, x).toFixed(1)}px) rotate(${tilt.toFixed(3)}rad)`;
  }

  /** White water along the face of the wave, thinning out behind it */
  function foamPath(w: Water): string {
    const top: string[] = [], under: string[] = [];
    for (let d = -0.32; d <= 2.6; d += 0.04) {
      const x = w.front + d * w.length;
      const y = surface(w, x);
      const k = Math.min(1, (d + 0.32) / 0.42);
      const thick = w.rise * 0.6 * k * k * (3 - 2 * k) * Math.exp(-Math.max(0, d) * 1.35);
      top.push(`${x.toFixed(1)} ${(y - 0.5).toFixed(1)}`);
      under.unshift(`${x.toFixed(1)} ${(y + Math.max(0, thick)).toFixed(1)}`);
    }
    return `M${top.join('L')}L${under.join('L')}Z`;
  }

  function report() {
    const at = Math.round((front / width) * 100);
    slider.value = String(Math.min(100, Math.max(0, at)));
    const xs = letters.filter((l) => l.fresh).map((l) => l.x);
    const f = front + size * 0.14;
    slider.setAttribute('aria-valuetext', f <= Math.min(...xs) ? texts[0] : f >= Math.max(...xs) ? texts[2] : texts[1]);
  }

  function place(x: number) {
    front = Math.min(Math.max(x, rest()), width * 1.02);
    draw();
    report();
  }

  function stop() { cancelAnimationFrame(frame); frame = 0; }

  function send() {
    stop();
    const from = width + size * 0.4, to = rest();
    const time = Math.min(5200, 2600 + width * 1.6);
    let t0 = 0;
    const tick = (now: number) => {
      t0 ||= now;
      const t = Math.min(1, (now - t0) / time);
      front = from + (to - from) * (1 - Math.pow(1 - t, 1.7));
      draw();
      if (t < 1) frame = requestAnimationFrame(tick);
      else { frame = 0; report(); }
    };
    front = from;
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Drag anywhere on the river
  let held = false, grip = 0;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    held = true;
    stop();
    const x = e.clientX - stage.getBoundingClientRect().left;
    const onBuoy = (e.target as Element).closest('[data-buoy]');
    grip = onBuoy ? front - x : 0;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('held');
    if (!onBuoy && e.pointerType === 'mouse') place(x);
  });
  stage.addEventListener('pointermove', (e) => {
    if (held) place(e.clientX - stage.getBoundingClientRect().left + grip);
  });
  for (const end of ['pointerup', 'pointercancel'] as const) {
    stage.addEventListener(end, () => { held = false; stage.classList.remove('held'); });
  }
  slider.addEventListener('input', () => { stop(); place((Number(slider.value) / 100) * width); });
  again.addEventListener('click', () => {
    if (!calm.matches) return send();
    // Without motion the button simply turns the words over
    place(front <= rest() + 1 ? width * 1.02 : rest());
  });

  new ResizeObserver(() => {
    const share = width ? (front - rest()) / width : 0;
    measure();
    if (!frame) place(rest() + share * width);
  }).observe(stage);

  measure();
  front = rest();
  const auto = root.dataset.wave === 'waiting' && scrollY < innerHeight * 0.5;
  root.dataset.wave = 'ready';
  if (auto) send();
  else place(rest());
}

if (stage) document.fonts.load('850 100px "Hepta Slab"').then(() => start(stage), () => start(stage));
