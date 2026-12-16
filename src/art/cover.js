import { INK, PAPER, SODIUM } from '../palette.js';
import { fillBox, shape, stroke, windowAt } from './bits.js';

export function coverSvg() {
  return `<svg class="cover-svg" viewBox="0 0 640 560" role="img" aria-label="Halcyon Rooms on Lampblack Row">
    <path d="M0 0 H640 V340 H0 Z" fill="${PAPER}"/>
    <path d="M0 0 H640 V180 H0 Z" fill="url(#hatch)"/>
    <path d="M0 150 H640" stroke="${INK}" stroke-width="3"/>
    <path d="M20 40 H620 M30 78 H600 M16 116 H630" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="118" cy="78" r="42" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M118 120 V390" stroke="${INK}" stroke-width="8"/>
    <path d="M78 150 H158" stroke="${INK}" stroke-width="4"/>
    ${fillBox(250, 70, 340, 300, PAPER, 2, 5)}
    <path d="M270 96 H560" stroke="${INK}" stroke-width="6"/>
    <text class="sign" x="286" y="132">HALCYON ROOMS</text>
    ${windowAt(280, 160, 90, 80)}
    ${windowAt(400, 160, 90, 80)}
    <path d="M418 176 C430 210, 450 200, 468 230 C450 220, 430 240, 420 210 Z" fill="${INK}"/>
    ${shape('M470 250 H560 V370 H470 Z', INK, 3)}
    <circle cx="536" cy="310" r="5" fill="${SODIUM}"/>
    <path d="M0 360 H640 V560 H0 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    ${stroke('M0 400 H640 M10 430 H630 M0 468 H640 M20 510 H620', 3)}
    ${shape('M180 470 C260 450, 380 454, 470 486 C360 510, 240 508, 180 478 Z', INK, 2)}
    <path d="M40 20 C120 8, 200 30, 160 16" fill="none" stroke="${INK}" stroke-width="2"/>
    <text class="tiny" x="500" y="40">NO. 1</text>
  </svg>`;
}
