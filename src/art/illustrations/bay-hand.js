import raw from './bay-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

/** Inner markup from the approved hand-drawn SVG (unchanged art). */
const inner = stripSvgShell(raw);

export function bayHandArt() {
  return inner;
}