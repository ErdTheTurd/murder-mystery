import raw from './ivo-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

const inner = stripSvgShell(raw);

export function ivoHandArt() {
  return inner;
}