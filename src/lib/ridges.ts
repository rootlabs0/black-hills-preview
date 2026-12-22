/**
 * Real skylines for section edges, from src/data/ridges.json
 * (USGS elevation profiles). Build time only.
 */
import ridges from '../data/ridges.json';

export type RidgeName = keyof typeof ridges;

interface Opts {
  /** viewBox width */
  w?: number;
  /** viewBox height; the area is filled down to it */
  h?: number;
  /** y of the highest point and of the lowest point of the profile */
  top: number;
  low: number;
  /** moving-average window (samples); 1 = raw */
  smooth?: number;
  /** mirror the profile left to right */
  flip?: boolean;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function points(name: RidgeName, { w = 1000, top, low, smooth = 1, flip = false }: Opts) {
  const hs = flip ? [...ridges[name].h].reverse() : ridges[name].h;
  const k = Math.floor(smooth / 2);
  return hs.map((_, i) => {
    let s = 0, c = 0;
    for (let j = i - k; j <= i + k; j++) if (hs[j] !== undefined) (s += hs[j]), c++;
    return [r1((i / (hs.length - 1)) * w), r1(low - (s / c) * (low - top))] as const;
  });
}

/** Closed silhouette, filled to the bottom of the viewBox. */
export function ridgeArea(name: RidgeName, o: Opts) {
  const w = o.w ?? 1000, h = o.h ?? 100;
  const pts = points(name, o);
  return `M0 ${h}L${pts.map(([x, y]) => `${x} ${y}`).join('L')}L${w} ${h}Z`;
}

/** Height of the profile at x (linear between samples), to stand things on the ridge. */
export function ridgeAt(name: RidgeName, o: Opts, x: number) {
  const pts = points(name, o);
  const i = pts.findIndex(([px]) => px >= x);
  if (i <= 0) return pts[Math.max(i, 0)][1];
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

/** The skyline alone, as an open line. */
export function ridgeLine(name: RidgeName, o: Opts) {
  return 'M' + points(name, o).map(([x, y]) => `${x} ${y}`).join('L');
}
