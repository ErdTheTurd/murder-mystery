import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';
import { SPOTS, spotOpen } from '../game/case.js';

function mark(n, x, y, id, state) {
  const spot = SPOTS[id];
  if (!spot || !spotOpen(spot, state)) return '';
  const found = Boolean(state.discovered[spot.clue]);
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
  return plate(`
    <path d="M18 16 H470 V250 H18 Z" fill="${INK}"/>
    <path d="M36 40 l14 6 M80 32 l8 12 M140 48 l16 3" stroke="${PAPER}" stroke-width="1.3"/>
    <path d="M470 16 H844 V268 H470 Z" fill="${PAPER}"/>
    <path d="M470 16 H844 V90 H620 Z" fill="url(#hatch)"/>
    <path d="M560 36 H820 V150 H548 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="6"/>
    <path d="M560 36 H820 V70 H548 Z" fill="${INK}"/>
    <path d="M650 70 V146" stroke="${INK}" stroke-width="7"/>
    <path d="M730 70 V148" stroke="${INK}" stroke-width="5"/>
    <path d="M690 90 L706 112 L674 118 Z" fill="${INK}"/>
    <path d="M250 22 C286 64, 268 88, 304 36" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M274 12 V70" stroke="${INK}" stroke-width="4"/>
    <path d="M200 78 L310 70 L300 132 L190 142 Z" fill="${INK}" stroke="${PAPER}" stroke-width="2"/>
    <path d="M214 96 H286 M210 110 H270" stroke="${SODIUM}" stroke-width="3"/>
    <path d="M18 300 H844 L844 528 H18 Z" fill="${PAPER}"/>
    <path d="M24 328 C180 340, 400 318, 820 336" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M20 372 C220 356, 480 388, 830 364" fill="none" stroke="${INK}" stroke-width="1.3"/>
    <path d="M18 424 C160 440, 500 408, 840 432" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M16 478 H840" fill="none" stroke="${INK}" stroke-width="1.5"/>
    <path d="M18 430 H844 V528 H18 Z" fill="url(#hatch)"/>
    <path d="M70 268 H760 L790 318 H40 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
    <path d="M560 272 H740 L756 310 H548 Z" fill="${SODIUM}"/>
    <path d="M120 318 L138 430" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M680 316 L700 455" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M90 176 L230 164 L248 268 L78 282 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M108 190 C130 184, 176 188, 184 220 C168 246, 118 248, 108 220 Z" fill="${INK}"/>
    <circle cx="124" cy="208" r="2.4" fill="${PAPER}"/>
    <circle cx="140" cy="204" r="2" fill="${PAPER}"/>
    <circle cx="156" cy="212" r="2.5" fill="${PAPER}"/>
    <circle cx="132" cy="224" r="2" fill="${PAPER}"/>
    <circle cx="152" cy="226" r="2.2" fill="${PAPER}"/>
    <circle cx="176" cy="200" r="18" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M176 200 L190 186" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="176" cy="200" r="3" fill="${BLOOD}"/>
    <path d="M118 252 H200" stroke="${SODIUM}" stroke-width="7"/>
    <path d="M270 250 L390 242 L398 308 L262 318 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M284 262 H370 M282 276 H350 M286 290 H366" stroke="${INK}" stroke-width="1.3"/>
    <text class="tiny" x="292" y="306" fill="${BLOOD}">MARROW</text>
    <path d="M430 300 C470 250, 620 248, 660 290 L640 330 L450 340 Z" fill="${INK}"/>
    <path d="M500 292 L470 250 L430 300 Z" fill="${INK}"/>
    <path d="M470 168 C430 160, 424 210, 460 248 C500 280, 590 270, 610 220 C624 176, 560 150, 500 162 C470 168, 450 160, 470 168 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M455 175 C430 168, 424 200, 448 214 C442 196, 448 182, 455 175 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M490 196 C520 184, 555 188, 562 204" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M498 214 C522 208, 548 214, 552 226" fill="none" stroke="${INK}" stroke-width="3.4"/>
    <path d="M548 222 C562 236, 556 254, 540 252" fill="none" stroke="${INK}" stroke-width="3.2"/>
    <path d="M536 248 C546 258, 560 254, 554 244 Z" fill="${INK}"/>
    <path d="M505 258 C528 268, 552 260, 546 250" fill="none" stroke="${INK}" stroke-width="2.6"/>
    <path d="M470 200 C500 230, 560 228, 575 200" fill="url(#half)"/>
    <path d="M455 155 C448 118, 620 108, 628 168" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M436 168 h28 v24 h-28 Z" fill="${INK}"/>
    <path d="M608 162 h28 v24 h-28 Z" fill="${INK}"/>
    <path d="M520 250 C560 270, 610 248, 590 232" fill="${SODIUM}"/>
    <path d="M448 320 C400 370, 388 430, 430 478" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
    <path d="M408 460 C394 488, 438 510, 468 488 C486 470, 460 448, 436 456 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M420 478 L412 498 M434 484 L428 504 M450 476 L454 496" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M380 478 C420 456, 490 500, 456 522 C400 538, 350 508, 380 478 Z" fill="${BLOOD}"/>
    <path d="M220 430 L330 412 L348 442 L236 462 Z" fill="${INK}"/>
    <path d="M324 420 L352 402 L366 430 L336 446 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M310 440 C400 410, 540 460, 640 418" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <path d="M150 360 L196 350 L190 384 L142 392 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M156 368 H190" stroke="${BLOOD}" stroke-width="4"/>
    <path d="M250 470 C286 448, 330 458, 318 482 C294 498, 248 490, 250 470 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <circle cx="286" cy="468" r="6" fill="${SODIUM}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M720 330 C760 300, 820 330, 790 372 C750 396, 708 360, 720 330 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2.2"/>
    ${mark(1, 600, 190, 'body', state)}
    ${mark(2, 200, 190, 'broadcast', state)}
    ${mark(3, 340, 270, 'notepad', state)}
    ${mark(4, 280, 430, 'iron', state)}
    ${mark(5, 170, 360, 'matchbook', state)}
    ${mark(6, 290, 470, 'tube', state)}
    ${mark(7, 760, 350, 'smear', state)}
    ${mark(8, 250, 100, 'shortwave', state)}
  `);
}

function hall(state) {
  return plate(`
    <path d="M16 20 H844 V300 L700 340 L160 360 L16 320 Z" fill="${PAPER}"/>
    <path d="M16 20 H300 V320 L16 300 Z" fill="url(#hatch)"/>
    <path d="M40 40 V300 M78 36 V290 M116 44 V280" stroke="${INK}" stroke-width="2"/>
    <path d="M620 30 L844 24 L844 250 L700 300 Z" fill="${SODIUM}"/>
    <path d="M700 40 L820 36 L824 200 L704 230 Z" fill="${INK}"/>
    <path d="M724 70 L800 66 L802 160 L726 170 Z" fill="${SODIUM}"/>
    <path d="M16 330 L860 300 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M200 340 L660 318 L700 520 L120 528 Z" fill="url(#half-fine)"/>
    <path d="M30 360 C250 348, 520 370, 830 350" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M20 410 C300 390, 560 430, 840 400" fill="none" stroke="${INK}" stroke-width="1.4"/>
    <path d="M16 470 H850" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M80 250 L280 236 L300 390 L60 410 Z" fill="${INK}"/>
    <path d="M100 270 L240 260 L230 300 L96 312 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <path d="M110 280 H210 M108 292 H190" stroke="${INK}" stroke-width="1.3"/>
    <path d="M150 160 C120 150, 110 210, 140 250 C160 280, 210 270, 220 220 C230 170, 190 150, 150 160 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M130 150 C150 110, 210 108, 220 150 C190 130, 150 132, 130 150 Z" fill="${INK}"/>
    <path d="M145 175 C165 168, 185 174, 188 186" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <path d="M168 188 C174 200, 170 212, 160 210" fill="none" stroke="${INK}" stroke-width="2"/>
    <circle cx="156" cy="178" r="10" fill="none" stroke="${INK}" stroke-width="2"/>
    <circle cx="188" cy="180" r="10" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M146 178 H198" stroke="${INK}" stroke-width="1.4"/>
    <path d="M140 230 L200 220 L230 360 L90 380 Z" fill="${INK}"/>
    <path d="M150 250 L190 242 L186 300 L146 306 Z" fill="${PAPER}"/>
    <path d="M360 120 L430 112 L436 300 L352 310 Z" fill="${INK}"/>
    <path d="M430 130 L500 140 L490 320 L424 300 Z" fill="${INK}"/>
    <path d="M448 150 H490" stroke="${SODIUM}" stroke-width="8"/>
    <path d="M470 200 C450 190, 448 240, 480 270 C500 250, 500 200, 470 200 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M455 175 C475 155, 510 160, 508 185 C490 170, 465 172, 455 175 Z" fill="${BLOOD}"/>
    <path d="M462 195 C474 190, 488 194, 490 204" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M478 206 C484 214, 480 222, 472 218" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M456 198 h12 v8 h-14 Z" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M486 200 h12 v8 h-14 Z" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M500 360 L640 348 L660 420 L490 436 Z" fill="${INK}"/>
    <path d="M300 70 L360 64 L366 120 L294 128 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="330" cy="92" r="18" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M330 92 L330 80 M330 92 L342 98" stroke="${INK}" stroke-width="2"/>
    <path d="M430 70 l22 16" stroke="${INK}" stroke-width="3"/>
    <circle cx="428" cy="68" r="4" fill="none" stroke="${INK}" stroke-width="2"/>
    ${callout('NELL', 250, 150, 190, 200, 'nell')}
    ${callout('SERA', 560, 150, 490, 210, 'sera')}
    ${mark(1, 330, 70, 'wallclock', state)}
    ${mark(2, 450, 80, 'nail', state)}
    ${mark(3, 160, 290, 'ledger', state)}
    ${mark(4, 470, 160, 'tramcard', state)}
    ${mark(5, 520, 200, 'lamps', state)}
    ${mark(6, 560, 390, 'boots', state)}
  `);
}

function jules(state) {
  return plate(`
    <path d="M16 18 H844 V280 L16 320 Z" fill="${PAPER}"/>
    <path d="M16 18 H280 V300 L16 280 Z" fill="url(#hatch)"/>
    <path d="M560 40 L820 32 L830 170 L548 190 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M640 40 V180 M730 36 V174 M560 100 H828" stroke="${INK}" stroke-width="4"/>
    <path d="M16 310 L860 290 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M20 340 H840 M18 390 H850 M16 450 H840" stroke="${INK}" stroke-width="1.6"/>
    <path d="M40 240 L320 220 L340 400 L30 420 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M60 260 H300 M70 280 H280 M55 310 H290" stroke="${INK}" stroke-width="2"/>
    <path d="M80 200 C70 140, 140 120, 170 160 C200 130, 250 160, 220 210 C190 240, 100 240, 80 200 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M100 150 C140 110, 230 120, 220 170 L150 160 Z" fill="${INK}"/>
    <path d="M90 145 L250 155 L240 175 L80 168 Z" fill="${INK}"/>
    <path d="M150 175 C170 168, 190 172, 188 184" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M160 200 C175 194, 195 198, 200 206" fill="${INK}"/>
    <path d="M120 230 L230 220 L250 400 L90 410 Z" fill="${INK}"/>
    <path d="M150 250 L190 244 L184 320 L146 324 Z" fill="${BLOOD}"/>
    <path d="M480 70 L700 60 L710 200 L470 210 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M500 90 H680 M500 110 H640 M500 130 H670" stroke="${INK}" stroke-width="1.4"/>
    <path d="M360 300 L470 290 L490 460 L340 470 Z" fill="${INK}"/>
    ${callout('JULES', 300, 180, 200, 210, 'jules')}
    ${mark(1, 620, 100, 'manifests', state)}
    ${mark(2, 400, 340, 'julescoat', state)}
    ${mark(3, 400, 360, 'glove', state)}
  `);
}

function ivo(state) {
  return plate(`
    <path d="M16 18 H844 V300 L16 330 Z" fill="${PAPER}"/>
    <path d="M520 18 H844 V200 L600 240 Z" fill="url(#hatch)"/>
    <path d="M40 50 L250 40 L260 180 L30 196 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M110 48 V184 M180 44 V180 M40 110 H250" stroke="${INK}" stroke-width="4"/>
    <path d="M16 320 L860 300 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M20 360 H840 M18 420 H850 M16 480 H830" stroke="${INK}" stroke-width="1.5"/>
    <path d="M80 250 L300 230 L320 400 L60 420 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M200 160 C150 140, 140 220, 190 260 C230 300, 300 260, 280 200 C260 160, 230 150, 200 160 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M170 140 C190 90, 250 80, 280 130 C250 110, 190 120, 170 140 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M190 180 C210 172, 230 178, 228 190" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M250 210 C270 230, 250 250, 230 240" fill="${INK}"/>
    <path d="M160 240 L280 230 L300 400 L140 410 Z" fill="${BLOOD}"/>
    <path d="M400 180 C360 160, 370 280, 430 340 C470 300, 500 220, 450 180 C430 160, 410 170, 400 180 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <circle cx="420" cy="230" r="4" fill="${INK}"/>
    <circle cx="435" cy="260" r="3" fill="${INK}"/>
    <path d="M520 340 L760 320 L780 460 L500 470 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M560 360 H700 V420 H540 Z" fill="${INK}"/>
    <circle cx="700" cy="400" r="12" fill="none" stroke="${INK}" stroke-width="3"/>
    ${callout('IVO', 330, 170, 250, 200, 'ivo')}
    ${mark(1, 460, 200, 'sax', state)}
    ${mark(2, 640, 380, 'casegap', state)}
    ${mark(3, 140, 80, 'ivowindow', state)}
  `);
}

function roof(state) {
  return plate(`
    <path d="M16 16 H844 V220 H16 Z" fill="${PAPER}"/>
    <path d="M16 16 H844 V120 H16 Z" fill="url(#hatch)"/>
    <path d="M20 40 H820 M30 78 H800 M16 120 H830" stroke="${INK}" stroke-width="1.5"/>
    <path d="M40 160 L280 140 L300 360 L20 380 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M150 150 V360" stroke="${INK}" stroke-width="4"/>
    <path d="M80 200 C60 160, 140 140, 180 190 C210 150, 280 180, 250 230 C220 270, 110 260, 80 200 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M110 175 C150 150, 230 160, 240 200 L160 190 Z" fill="${INK}"/>
    <path d="M90 185 L250 195 L240 215 L80 208 Z" fill="${INK}"/>
    <path d="M120 250 L240 240 L260 400 L90 410 Z" fill="${INK}"/>
    <path d="M360 250 C420 200, 560 210, 600 280 C520 330, 380 320, 360 260 Z" fill="${INK}"/>
    <path d="M430 270 L470 240 L490 290 Z" fill="${PAPER}"/>
    <path d="M520 250 L560 230" stroke="${SODIUM}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="564" cy="226" r="5" fill="${INK}"/>
    <path d="M16 360 L860 340 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M20 400 H840 M18 460 H850" stroke="${INK}" stroke-width="1.6"/>
    <path d="M200 20 C360 8, 560 16, 700 40" fill="none" stroke="${INK}" stroke-width="2"/>
    ${callout('PIKE', 300, 180, 200, 220, 'pike')}
    ${mark(1, 480, 280, 'tar', state)}
    ${mark(2, 540, 240, 'stub', state)}
    ${mark(3, 160, 200, 'roofdoor', state)}
  `);
}

function base(state) {
  return plate(`
    <path d="M16 18 H844 V320 L16 340 Z" fill="${PAPER}"/>
    <path d="M16 18 H844 V140 H16 Z" fill="url(#hatch)"/>
    <path d="M70 70 L280 60 L290 300 L60 320 Z" fill="${INK}"/>
    <path d="M96 96 L250 90 L246 230 L100 240 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="170" cy="160" r="28" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M170 160 L188 142" stroke="${BLOOD}" stroke-width="3"/>
    <circle cx="120" cy="120" r="4" fill="${INK}"/>
    <circle cx="220" cy="118" r="4" fill="${INK}"/>
    <circle cx="118" cy="200" r="4" fill="${INK}"/>
    <path d="M290 140 H380 V180 H290 Z" fill="${INK}"/>
    <path d="M16 330 L860 310 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M20 370 H840 M18 430 H850 M16 490 H830" stroke="${INK}" stroke-width="1.5"/>
    <path d="M460 250 C520 200, 680 210, 720 300 C640 380, 480 360, 460 270 Z" fill="${INK}"/>
    <path d="M560 280 L590 250 L610 300 L575 312 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M500 160 L680 150 L690 300 L490 310 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M575 155 V300" stroke="${INK}" stroke-width="4"/>
    <path d="M520 200 C500 180, 530 230, 560 260 C580 230, 560 190, 540 200 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M515 185 C540 165, 575 170, 570 195" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    ${state.flags.bramSilenced ? '' : callout('BRAM', 430, 200, 540, 230, 'bram')}
    ${mark(1, 170, 140, 'boiler', state)}
    ${mark(2, 600, 290, 'keyash', state)}
    ${mark(3, 640, 200, 'bramtrace', state)}
  `);
}

function street(state) {
  return plate(`
    <path d="M16 16 H844 V240 H16 Z" fill="${PAPER}"/>
    <path d="M16 16 H844 V140 H16 Z" fill="url(#hatch-wide)"/>
    <path d="M20 36 H800 M30 78 H780 M16 120 H820" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="120" cy="70" r="36" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M120 106 V420" stroke="${INK}" stroke-width="8"/>
    <path d="M70 150 H170" stroke="${INK}" stroke-width="5"/>
    <path d="M220 80 L520 60 L540 300 L200 330 Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
    <path d="M240 100 H480" stroke="${INK}" stroke-width="6"/>
    <text class="sign" x="270" y="140">HALCYON</text>
    <path d="M250 160 L330 155 L334 230 L246 236 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M360 158 L450 152 L454 228 L356 234 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M380 170 C400 200, 420 190, 430 220" fill="${INK}"/>
    <path d="M300 250 L400 240 L410 330 L290 338 Z" fill="${INK}"/>
    <path d="M560 90 L780 80 L800 280 L540 300 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <text class="sign" x="590" y="140">ADA</text>
    <path d="M590 160 L740 155 L748 240 L584 248 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M620 180 C600 170, 610 230, 660 250 C700 230, 690 180, 650 185 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M615 165 C640 145, 700 150, 690 175" fill="${INK}"/>
    <path d="M16 340 L860 320 L860 528 L16 528 Z" fill="${PAPER}"/>
    <path d="M20 380 H840 M18 430 H850 M16 490 H820" stroke="${INK}" stroke-width="2.4"/>
    <path d="M200 450 C300 430, 460 436, 540 470 C420 500, 260 490, 200 460 Z" fill="${INK}"/>
    <path d="M40 200 L90 190 L96 280 L34 290 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M48 220 H84 M50 236 H78" stroke="${INK}" stroke-width="2"/>
    ${callout('ADA', 760, 170, 680, 200, 'ada')}
    ${mark(1, 140, 200, 'timetable', state)}
    ${mark(2, 160, 240, 'motorman', state)}
    ${mark(3, 70, 230, 'punchclock', state)}
  `);
}

const DRAW = { bay, hall, jules, ivo, roof, base, street };

export function sceneSvg(loc, state, enter) {
  const draw = DRAW[loc] || hall;
  return draw(state).replace('class="scene-svg"', `class="scene-svg${enter ? ' enter' : ''}"`);
}
