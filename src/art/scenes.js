import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';
import { SPOTS, spotOpen } from '../game/case.js';
import { baseHandArt } from './illustrations/base-hand.js';
import { bayHandArt } from './illustrations/bay-hand.js';
import { hallIllustration } from './illustrations/hall.js';
import { ivoHandArt } from './illustrations/ivo-hand.js';
import { julesHandArt } from './illustrations/jules-hand.js';
import { roofHandArt } from './illustrations/roof-hand.js';
import { streetHandArt } from './illustrations/street-hand.js';

function mark(n, x, y, id, state, { ghost } = {}) {
  const spot = SPOTS[id];
  if (!spot || !spotOpen(spot, state)) return '';
  const found = Boolean(state.discovered[spot.clue]);
  if (ghost) {
    const foundClass = found ? ' ev-found' : '';
    return `<g class="hot ev ev-ghost${foundClass}" data-act="exam" data-arg="${id}" tabindex="0" role="button" aria-label="${spot.label}">
    <circle class="ev-hit" cx="${x}" cy="${y}" r="22" fill="transparent"/>
    <circle class="ev-ring" cx="${x}" cy="${y}" r="15" fill="none" stroke="${found ? BLOOD : INK}" stroke-width="1.5"/>
    <circle class="ev-focus-ring" cx="${x}" cy="${y}" r="24" fill="none" stroke="${BLOOD}" stroke-width="2" vector-effect="non-scaling-stroke"/>
    <text class="ev-hover-label" x="${x}" y="${y - 20}" text-anchor="middle">${spot.label}</text>
  </g>`;
  }
  return `<g class="hot ev" data-act="exam" data-arg="${id}" tabindex="0" role="button" aria-label="${spot.label}">
    <circle cx="${x}" cy="${y}" r="18" fill="transparent"/>
    <circle cx="${x}" cy="${y}" r="8" fill="${found ? BLOOD : PAPER}" stroke="${INK}" stroke-width="1.7"/>
    <path d="M${x - 11} ${y - 3} C${x - 6} ${y - 12}, ${x + 7} ${y - 11}, ${x + 11} ${y - 2}" fill="none" stroke="${INK}" stroke-width="1"/>
    <text class="ev-num" x="${x}" y="${y + 3.5}" text-anchor="middle">${n}</text>
  </g>`;
}

function callout(name, x, y, ax, ay, id) {
  return `<g class="hot name-call" data-act="person" data-arg="${id}" tabindex="0" role="button" aria-label="${name}">
    <path d="M${ax} ${ay} C${(ax + x) / 2} ${ay - 10}, ${x - 20} ${y + 6}, ${x - 2} ${y - 2}" fill="none" stroke="${INK}" stroke-width="1.4"/>
    <text class="ink-name" x="${x}" y="${y}">${name}</text>
  </g>`;
}

function plate(inner) {
  return `<svg class="scene-svg" viewBox="0 0 860 540">
    <path d="M8 10 H850 L846 530 H14 Z" fill="${PAPER}"/>
    <path d="M10 12 H848 L844 528 H16 Z" fill="none" stroke="${BLOOD}" stroke-width="2" transform="translate(1.4 -1.2)"/>
    <path d="M8 10 H850 L846 530 H14 Z" fill="none" stroke="${INK}" stroke-width="5"/>
    ${inner}
  </svg>`;
}

function bay(state) {
  return handScene('bay', bayHandArt, `
    ${mark(1, 518, 188, 'body', state, { ghost: true })}
    ${mark(2, 228, 218, 'broadcast', state, { ghost: true })}
    ${mark(3, 358, 252, 'notepad', state, { ghost: true })}
    ${mark(4, 310, 378, 'iron', state, { ghost: true })}
    ${mark(5, 164, 348, 'matchbook', state, { ghost: true })}
    ${mark(6, 266, 462, 'tube', state, { ghost: true })}
    ${mark(7, 738, 376, 'smear', state, { ghost: true })}
    ${mark(8, 244, 138, 'shortwave', state, { ghost: true })}
  `);
}

function hall(state) {
  return plate(`
    ${hallIllustration()}
    ${callout('NELL', 220, 140, 168, 188, 'nell')}
    ${callout('SERA', 520, 130, 452, 178, 'sera')}
    ${mark(1, 332, 86, 'wallclock', state)}
    ${mark(2, 438, 78, 'nail', state)}
    ${mark(3, 168, 298, 'ledger', state)}
    ${mark(4, 438, 168, 'tramcard', state)}
    ${mark(5, 448, 268, 'lamps', state)}
    ${mark(6, 578, 392, 'boots', state)}
  `);
}

function handScene(room, art, marks) {
  return `<svg class="scene-svg scene-svg--hand scene-svg--${room}" viewBox="0 0 860 540">
    ${art()}
    ${marks}
  </svg>`;
}

function jules(state) {
  return handScene('jules', julesHandArt, `
    ${mark(1, 620, 100, 'manifests', state, { ghost: true })}
    ${mark(2, 400, 340, 'julescoat', state, { ghost: true })}
    ${mark(3, 400, 360, 'glove', state, { ghost: true })}
  `);
}

function ivo(state) {
  return handScene('ivo', ivoHandArt, `
    ${mark(1, 460, 200, 'sax', state, { ghost: true })}
    ${mark(2, 640, 380, 'casegap', state, { ghost: true })}
    ${mark(3, 140, 80, 'ivowindow', state, { ghost: true })}
  `);
}

function roof(state) {
  return handScene('roof', roofHandArt, `
    ${mark(1, 480, 280, 'tar', state, { ghost: true })}
    ${mark(2, 540, 240, 'stub', state, { ghost: true })}
    ${mark(3, 160, 200, 'roofdoor', state, { ghost: true })}
  `);
}

function base(state) {
  return handScene('base', baseHandArt, `
    ${mark(1, 170, 140, 'boiler', state, { ghost: true })}
    ${mark(2, 690, 486, 'keyash', state, { ghost: true })}
    ${mark(3, 752, 470, 'bramtrace', state, { ghost: true })}
  `);
}

function street(state) {
  return handScene('street', streetHandArt, `
    ${mark(1, 140, 200, 'timetable', state, { ghost: true })}
    ${mark(2, 160, 240, 'motorman', state, { ghost: true })}
    ${mark(3, 70, 230, 'punchclock', state, { ghost: true })}
  `);
}

const DRAW = { bay, hall, jules, ivo, roof, base, street };

export function sceneSvg(loc, state, enter) {
  const draw = DRAW[loc] || hall;
  return draw(state).replace('class="scene-svg"', `class="scene-svg${enter ? ' enter' : ''}"`);
}
