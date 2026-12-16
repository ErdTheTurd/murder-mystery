import { INK, PAPER } from '../palette.js';

/** Filled silhouette (spot black or flat). */
export function sil(d, fill = INK) {
  return `<path d="${d}" fill="${fill}"/>`;
}

/** Ink line; pair with a wider under-stroke for taper feel. */
export function line(d, w = 2.2) {
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function linePair(d, w = 4, thin = 1.4) {
  return `${line(d, w)}${line(d, thin)}`;
}

/** Contour: fill + heavy outline + thin rim highlight on one side. */
export function contour(d, fill = PAPER, rim) {
  const rimPath = rim ? `<path d="${rim}" fill="none" stroke="${PAPER}" stroke-width="1.2" stroke-linecap="round"/>` : '';
  return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/>${rimPath}`;
}

export function shade(d, pattern = 'hatch') {
  return `<path d="${d}" fill="url(#${pattern})"/>`;
}

export function dots(d, dense = false) {
  return `<path d="${d}" fill="url(#${dense ? 'dot-blood-dense' : 'dot-blood'})"/>`;
}

/** Hand-inked cross on shadow side. */
export function cross(d, strokeW = 1.1) {
  return `<g stroke="${INK}" stroke-width="${strokeW}" stroke-linecap="round" fill="none">${d}</g>`;
}