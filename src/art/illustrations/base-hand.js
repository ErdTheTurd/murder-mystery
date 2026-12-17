import raw from './base-hand.svg?raw';
import { stripSvgShell } from './hand-raw.js';

const inner = stripSvgShell(raw);

export function baseHandArt() {
  return inner;
}