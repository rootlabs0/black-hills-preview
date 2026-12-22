/**
 * Premade icons, inlined at build time. Nothing here ships as JavaScript.
 * - Lucide (ISC): interface icons.
 * - The pine silhouette on the skylines: see pineUse().
 */
import { getIconData, iconToSVG, iconToHTML } from '@iconify/utils';
import lucide from '@iconify-json/lucide/icons.json';
import pine from '../data/pine.json';
import type { IconifyJSON } from '@iconify/types';

export function icon(name: string, cls = 'icon'): string {
  const data = getIconData(lucide as IconifyJSON, name);
  if (!data) throw new Error(`Missing Lucide icon: ${name}`);
  const r = iconToSVG(data, { height: 24 });
  return iconToHTML(r.body, { ...r.attributes, class: cls, 'aria-hidden': 'true', focusable: 'false' } as Record<string, string>);
}

/**
 * A pine (Wikimedia Commons "Pinus vector.svg", CC0, traced from a photograph)
 * drawn from the page's one <symbol id="bh-pine"> (PineSprite.astro). Its trunk
 * foot lands on (x, y); h is its height in the parent's units; w narrows or
 * widens it; flip mirrors it, so one tree gives several. Colour it with fill on
 * a parent the template renders (scoped styles do not reach set:html markup).
 */
export function pineUse(x: number, y: number, h: number, { w = 1, flip = false } = {}): string {
  const k = h / pine.footY;
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return `<use href="#bh-pine" width="238" height="${pine.footY}" transform="translate(${r(x)} ${r(y)}) scale(${r((flip ? -1 : 1) * k * w)} ${r(k)}) translate(${-pine.footX} ${-pine.footY})"/>`;
}
