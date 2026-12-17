import raw from './street-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

const inner = stripSvgShell(raw);

export function streetHandArt() {
  return inner;
}