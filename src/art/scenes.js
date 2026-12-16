import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';
import { PEOPLE, SPOTS, spotOpen } from '../game/case.js';
import { fillBox, floorBoards, hotTag, propRadio, shape, specks, stroke, wall, windowAt } from './bits.js';
import { portraitInner } from './portrait.js';

function tags(list, state) {
  return list.map(([id, x, y]) => {
    const spot = SPOTS[id];
    if (!spot || !spotOpen(spot, state)) return '';
    return hotTag(x, y, spot.label, 'exam', id, Boolean(state.discovered[spot.clue]));
  }).join('');
}

function bust(id, x, y, w, state) {
  const person = PEOPLE[id];
  if (id === 'bram' && state.flags.bramSilenced) return '';
  const h = (w * 460) / 320;
  const found = Boolean(state.heard[`greet:${id}`]);
  return `<g class="hot figure" data-act="person" data-arg="${id}" tabindex="0" role="button" aria-label="${person.name}">
    <rect x="${x + w * 0.18}" y="${y + 8}" width="${w * 0.64}" height="${h * 0.78}" fill="transparent"/>
    <svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 320 460" pointer-events="none">${portraitInner(person.look, `fig-${id}`)}</svg>
  </g>
  ${hotTag(x + w * 0.55, y + 8, person.short.toUpperCase(), 'person', id, found)}`;
}

function frame(inner) {
  return `<svg class="scene-svg" viewBox="0 0 720 480">
    <path d="M10 12 H706 C712 40, 714 80, 708 120 C714 200, 706 320, 710 400 C700 450, 680 470, 640 468 H40 C18 466, 8 440, 12 400 C6 280, 14 160, 8 80 Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
    ${inner}
    ${specks(4, 18, 30, 30, 660, 420)}
  </svg>`;
}

function bay() {
  return `
    ${wall('left')}
    ${floorBoards(318)}
    ${windowAt(470, 40, 190, 128)}
    <path d="M478 150 C520 120, 600 124, 650 146" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M250 28 C270 70, 250 90, 286 48" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M268 18 V70" stroke="${INK}" stroke-width="3"/>
    ${fillBox(28, 48, 72, 150, PAPER, 3)}
    <path d="M40 70 H78 L74 82 H40 Z" fill="${INK}"/>
    <path d="M46 82 v7 M54 82 v7 M62 82 v7 M70 82 v7" stroke="${PAPER}" stroke-width="2"/>
    <path d="M44 110 C58 98, 70 122, 84 108" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="58" cy="160" r="16" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="58" cy="160" r="4" fill="${INK}"/>
    ${fillBox(96, 250, 500, 22, INK, 5, 3)}
    ${stroke('M140 272 V330 M540 272 V336', 5)}
    <g transform="translate(108 160)">${propRadio()}</g>
    <g transform="translate(214 190)">${shape('M0 0 H78 V42 H0 Z', PAPER, 2)}
      <path d="M6 10 H70 M6 18 H52 M6 26 H66 M6 34 H40" stroke="${INK}" stroke-width="1.5"/>
      <text class="tiny" x="8" y="40" fill="${BLOOD}">MARROW</text>
    </g>
    <path d="M455 168 H600 V236 H455 Z" fill="${INK}"/>
    <path d="M468 236 V332 M588 236 V332" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M410 200 C440 168, 560 164, 590 206 L610 248 H430 Z" fill="${INK}"/>
    <path d="M470 156 C448 150, 442 178, 462 196 C490 212, 530 204, 540 178 C536 152, 498 146, 470 156 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3.5"/>
    <path d="M462 168 C486 158, 520 160, 534 176" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M452 150 C446 124, 548 118, 556 154" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M438 158 h20 v18 h-20 Z" fill="${INK}"/>
    <path d="M548 154 h20 v18 h-20 Z" fill="${INK}"/>
    <path d="M424 228 C392 268, 384 312, 408 338" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M392 328 C410 350, 436 346, 426 322" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M370 346 C408 332, 452 356, 428 374 C392 388, 352 366, 370 346 Z" fill="${BLOOD}"/>
    <path d="M250 360 L320 346 L330 362 L262 378 Z" fill="${INK}"/>
    <path d="M246 356 L262 374" stroke="${SODIUM}" stroke-width="4" stroke-linecap="round"/>
    <path d="M318 354 C380 338, 450 362, 490 346" fill="none" stroke="${INK}" stroke-width="3"/>
    ${shape('M168 292 H200 V318 H168 Z', SODIUM, 2)}
    <path d="M172 304 H196" stroke="${BLOOD}" stroke-width="4"/>
    ${shape('M150 372 C162 356, 188 358, 192 378 C176 392, 154 388, 150 372 Z', PAPER, 2)}
    <circle cx="170" cy="372" r="4" fill="${SODIUM}" stroke="${INK}" stroke-width="1.5"/>
    ${shape('M560 300 C584 278, 622 306, 598 332 C570 342, 546 320, 560 300 Z', SODIUM, 2)}
    ${shape('M330 196 H412 V232 H330 Z', PAPER, 2)}
    <text class="tiny" x="348" y="218">S.V.</text>
  `;
}

const TAGS = {
  bay: [[ 'body', 600, 120 ], [ 'broadcast', 108, 136 ], [ 'notepad', 214, 164 ], [ 'iron', 250, 390 ], [ 'matchbook', 150, 320 ], [ 'tube', 136, 400 ], [ 'smear', 600, 300 ], [ 'shortwave', 330, 164 ]],
  hall: [[ 'wallclock', 230, 36 ], [ 'nail', 330, 78 ], [ 'ledger', 70, 300 ], [ 'tramcard', 560, 168 ], [ 'lamps', 620, 210 ], [ 'boots', 600, 360 ]],
  jules: [[ 'manifests', 470, 70 ], [ 'julescoat', 250, 300 ], [ 'glove', 250, 300 ]],
  ivo: [[ 'sax', 430, 180 ], [ 'casegap', 500, 300 ], [ 'ivowindow', 560, 70 ]],
  roof: [[ 'tar', 360, 250 ], [ 'stub', 430, 220 ], [ 'roofdoor', 80, 250 ]],
  base: [[ 'boiler', 80, 150 ], [ 'keyash', 430, 300 ], [ 'bramtrace', 520, 250 ]],
  street: [[ 'timetable', 250, 70 ], [ 'motorman', 250, 130 ], [ 'punchclock', 80, 200 ]],
};

function hall() {
  return `
    ${wall('right')}
    ${floorBoards(330)}
    ${stroke('M40 40 V300 M70 40 V300 M100 50 V280', 2)}
    ${fillBox(210, 36, 70, 78, PAPER, 4)}
    <circle cx="245" cy="74" r="22" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M245 74 L245 60 M245 74 L258 80" stroke="${INK}" stroke-width="2"/>
    <path d="M348 70 l18 16" stroke="${INK}" stroke-width="3"/>
    <circle cx="346" cy="68" r="3" fill="none" stroke="${INK}" stroke-width="2"/>
    ${fillBox(30, 268, 200, 70, PAPER, 6, 3)}
    ${shape('M48 284 H120 V330 H48 Z', PAPER, 2)}
    <path d="M56 298 H110 M56 308 H100" stroke="${INK}" stroke-width="1.5"/>
    <path d="M500 120 V340" stroke="${INK}" stroke-width="4"/>
    ${shape('M470 150 H545 V250 H470 Z', INK, 3)}
    <path d="M478 168 H530" stroke="${SODIUM}" stroke-width="8"/>
    ${shape('M548 190 H610 V230 H548 Z', SODIUM, 2)}
    ${shape('M560 300 H640 V345 H520 Z', INK, 3)}
    ${shape('M250 150 H330 V310 H250 Z', PAPER, 3)}
    <circle cx="312" cy="230" r="4" fill="${INK}"/>
  `;
}

function jules() {
  return `
    ${wall('left')}
    ${floorBoards(340)}
    ${windowAt(500, 36, 160, 110)}
    ${shape('M40 250 H280 V340 H30 Z', PAPER, 3)}
    ${stroke('M50 270 H260 M50 286 H240 M50 302 H250', 2)}
    ${fillBox(430, 48, 150, 120, PAPER, 2)}
    <path d="M446 70 H560 M446 86 H540 M446 102 H552 M446 118 H500" stroke="${INK}" stroke-width="1.6"/>
    ${shape('M250 300 H330 V390 H240 Z', INK, 3)}
    ${shape('M300 40 H420 V90 H300 Z', PAPER, 2)}
    <text class="tiny" x="312" y="68">DOCK</text>
  `;
}

function ivo() {
  return `
    ${wall('right')}
    ${floorBoards(336)}
    ${windowAt(520, 40, 150, 120)}
    ${shape('M40 240 H250 V340 H30 Z', PAPER, 3)}
    <path d="M60 260 H230 M70 280 H210" stroke="${INK}" stroke-width="2"/>
    <g transform="translate(300 150)">
      <path d="M40 10 C10 20, 8 80, 36 100 C20 140, 30 180, 58 170 C70 120, 66 70, 78 30 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
      <circle cx="48" cy="48" r="4" fill="${INK}"/>
      <circle cx="58" cy="70" r="3" fill="${INK}"/>
      <circle cx="50" cy="90" r="3" fill="${INK}"/>
      <path d="M70 24 C100 10, 120 40, 100 60" fill="none" stroke="${INK}" stroke-width="3"/>
    </g>
    ${shape('M470 300 H640 V390 H450 Z', PAPER, 3)}
    ${shape('M500 318 H560 V360 H500 Z', INK, 2)}
    <circle cx="612" cy="340" r="10" fill="none" stroke="${INK}" stroke-width="3"/>
  `;
}

function roof(state) {
  return `
    <path d="M16 16 H704 V250 H16 Z" fill="${PAPER}"/>
    <path d="M16 16 H704 V120 H16 Z" fill="url(#hatch)"/>
    ${stroke('M20 40 H700 M20 70 H680 M30 100 H690', 2)}
    ${shape('M80 150 H250 V300 H60 Z', PAPER, 4)}
    <path d="M150 150 V300" stroke="${INK}" stroke-width="3"/>
    ${shape('M300 250 C340 220, 430 230, 460 270 C420 300, 330 300, 300 270 Z', INK, 3)}
    <path d="M360 300 L390 250 L410 300" fill="none" stroke="${PAPER}" stroke-width="3"/>
    ${shape('M430 240 H470 V258 H430 Z', SODIUM, 2)}
    <circle cx="466" cy="246" r="3" fill="${INK}"/>
    ${fillBox(520, 220, 70, 50, PAPER, 8)}
    <path d="M16 300 H704 L690 460 H30 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    ${stroke('M40 330 H680 M40 360 H700 M50 400 H660', 2)}
    <path d="M180 40 C260 20, 420 24, 560 50" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M200 16 V80 M520 16 V70" stroke="${INK}" stroke-width="2"/>
    ${state ? '' : ''}
  `;
}

function base() {
  return `
    ${wall('left')}
    <path d="M16 300 H704 V468 H16 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    ${stroke('M30 330 H690 M40 360 H680 M24 400 H700', 2)}
    <path d="M70 80 H250 V300 H70 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
    <path d="M86 100 H234 V250 H86 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="160" cy="160" r="28" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M160 160 L176 146" stroke="${BLOOD}" stroke-width="3"/>
    <circle cx="110" cy="120" r="4" fill="${INK}"/>
    <circle cx="210" cy="120" r="4" fill="${INK}"/>
    <circle cx="110" cy="210" r="4" fill="${INK}"/>
    <circle cx="210" cy="210" r="4" fill="${INK}"/>
    <path d="M250 140 H320 V170 H250 Z" fill="${INK}"/>
    ${shape('M400 250 C430 220, 520 230, 560 270 C500 330, 410 320, 400 270 Z', INK, 3)}
    ${shape('M470 280 L490 250 L500 290 L478 300 Z', SODIUM, 2)}
    ${shape('M500 120 H640 V300 H500 Z', PAPER, 3)}
    <path d="M560 120 V300" stroke="${INK}" stroke-width="3"/>
    <circle cx="546" cy="210" r="4" fill="${INK}"/>
  `;
}

function street() {
  return `
    <path d="M16 16 H704 V250 H16 Z" fill="${PAPER}"/>
    <path d="M16 16 H704 V150 H16 Z" fill="url(#hatch-wide)"/>
    ${fillBox(40, 70, 200, 250, PAPER, 1, 4)}
    <text class="sign" x="58" y="110">HALCYON</text>
    <text class="sign" x="64" y="138">ROOMS</text>
    ${windowAt(60, 160, 70, 60)}
    ${windowAt(150, 160, 70, 60)}
    ${shape('M100 250 H180 V320 H100 Z', INK, 3)}
    ${fillBox(250, 40, 36, 280, INK, 2, 3)}
    <circle cx="268" cy="36" r="22" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    ${fillBox(300, 70, 90, 70, PAPER, 5)}
    <text class="tiny" x="312" y="100">1:10</text>
    ${shape('M308 118 H380 V150 H308 Z', PAPER, 2)}
    ${fillBox(40, 200, 48, 70, PAPER, 7)}
    <path d="M52 214 H76 M52 228 H70" stroke="${INK}" stroke-width="2"/>
    ${fillBox(470, 80, 200, 220, PAPER, 3, 4)}
    <path d="M490 110 H650" stroke="${INK}" stroke-width="4"/>
    <text class="sign" x="500" y="150">ADA'S</text>
    <text class="sign" x="496" y="176">KETTLE</text>
    ${shape('M520 190 H640 V270 H520 Z', SODIUM, 3)}
    <path d="M16 340 H704 V468 H16 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    ${stroke('M20 380 H700 M30 400 H680 M40 430 H690', 3)}
    ${shape('M200 400 C260 390, 340 392, 400 408 C340 430, 250 428, 200 412 Z', INK, 2)}
  `;
}

const DRAW = { bay, hall, jules, ivo, roof, base, street };

const PEOPLE_AT = {
  hall: [['nell', 250, 130, 150], ['sera', 360, 115, 155]],
  jules: [['jules', 40, 70, 200]],
  ivo: [['ivo', 40, 60, 200]],
  roof: [['pike', 500, 120, 180]],
  base: [['bram', 250, 150, 150]],
  street: [['ada', 500, 150, 140]],
};

export function sceneSvg(loc, state, enter) {
  const draw = DRAW[loc] || hall;
  const people = (PEOPLE_AT[loc] || []).map(([id, x, y, w]) => bust(id, x, y, w, state)).join('');
  return frame(`
    ${draw(state)}
    ${people}
    ${tags(TAGS[loc] || [], state)}
  `).replace('class="scene-svg"', `class="scene-svg${enter ? ' enter' : ''}"`);
}
