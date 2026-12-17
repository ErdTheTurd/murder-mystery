import raw from './roof-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

const inner = stripSvgShell(raw);

export function roofHandArt() {
  return inner;
}