import raw from './jules-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

const inner = stripSvgShell(raw);

export function julesHandArt() {
  return inner;
}