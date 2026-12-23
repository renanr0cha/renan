/**
 * The shape of a tidal bore: a wave that runs up a river when the tide comes in.
 *
 * Upstream of the front the river is low and flat. At the front the level jumps,
 * and behind it follows a train of smaller waves that dies down on the new, higher
 * level. Everything wavy on this site is drawn with this one function.
 *
 * @param d distance behind the front, in wavelengths (negative = not reached yet)
 * @returns height above the low river, where 1 is the new level
 */
export function bore(d: number): number {
  if (d < -0.8) return 0;
  // The face of the wave: a steep but smooth rise
  const rise = 1 / (1 + Math.exp(-9.5 * (d - 0.04)));
  if (d <= 0) return rise;
  // The waves that follow, each lower than the one before. They ease in, so the face has no corner.
  const k = Math.min(1, d / 0.22);
  const ease = k * k * (3 - 2 * k);
  return rise * (1 + 1.08 * ease * Math.sin(d * Math.PI * 2) * Math.exp(-d * 0.6));
}

/** Slope of the same curve, in heights per wavelength */
export function boreSlope(d: number): number {
  return (bore(d + 0.01) - bore(d - 0.01)) / 0.02;
}

export interface Water {
  /** Width of the drawing in pixels */
  width: number;
  /** Where the front is, in pixels from the left */
  front: number;
  /** Length of one wave in pixels */
  length: number;
  /** How far the water rises, in pixels */
  rise: number;
  /** Level of the low river, in pixels from the top of the drawing */
  level: number;
}

/** Level of the surface at x, in pixels from the top */
export const surface = (w: Water, x: number) => w.level - w.rise * bore((x - w.front) / w.length);

/** The surface as an SVG path. With `bottom` the path is closed into a body of water. */
export function waterPath(w: Water, bottom?: number, step = 8): string {
  let d = '';
  for (let x = 0; x <= w.width + step; x += step) {
    d += `${x ? 'L' : 'M'}${x} ${surface(w, x).toFixed(1)}`;
  }
  return bottom === undefined ? d : `${d}V${bottom}H0Z`;
}
