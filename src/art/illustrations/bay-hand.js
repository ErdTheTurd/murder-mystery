import raw from './bay-hand.svg?raw';

/** Inner markup from the approved hand-drawn SVG (unchanged art). */
const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/i, '').replace(/<\/svg>\s*$/i, '');

export function bayHandArt() {
  return inner;
}