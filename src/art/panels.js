import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';
import { PEOPLE, SUSPECT_ORDER } from '../game/case.js';
import { propBody, propRadio, shape, stroke } from './bits.js';
import { portraitInner } from './portrait.js';

function panelFrame(inner) {
  return `<svg viewBox="0 0 360 230" class="panel-svg">
    <path d="M8 8 H350 V220 H12 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    ${inner}
  </svg>`;
}

export function panelArt(name, look) {
  if (name === 'street') {
    return panelFrame(`
      <path d="M8 8 H350 V110 H8 Z" fill="url(#hatch)"/>
      <circle cx="70" cy="48" r="18" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
      <path d="M70 66 V180" stroke="${INK}" stroke-width="4"/>
      ${shape('M140 70 H250 V180 H140 Z', PAPER, 3)}
      <path d="M150 90 H230 M156 110 H220" stroke="${INK}" stroke-width="2"/>
      ${shape('M168 130 H220 V180 H168 Z', INK, 2)}
      <path d="M8 180 H350" stroke="${INK}" stroke-width="3"/>
    `);
  }
  if (name === 'bay' || name === 'bench') {
    return panelFrame(`
      <path d="M8 8 H180 V140 H8 Z" fill="url(#hatch)"/>
      <g transform="translate(150 40) scale(0.9)">${propRadio()}</g>
      <g transform="translate(40 70) scale(0.75)">${propBody()}</g>
      <path d="M20 190 H330" stroke="${INK}" stroke-width="4"/>
    `);
  }
  if (name === 'tram') {
    return panelFrame(`
      <path d="M8 8 H350 V90 H8 Z" fill="url(#hatch-wide)"/>
      ${shape('M40 70 H300 V170 H40 Z', PAPER, 4)}
      ${shape('M60 86 H120 V130 H60 Z', SODIUM, 2)}
      ${shape('M140 86 H200 V130 H140 Z', SODIUM, 2)}
      ${shape('M220 86 H280 V130 H220 Z', INK, 2)}
      <circle cx="90" cy="176" r="14" fill="${INK}"/>
      <circle cx="250" cy="176" r="14" fill="${INK}"/>
      <path d="M20 40 H330" stroke="${INK}" stroke-width="2"/>
    `);
  }
  if (name === 'lineup') {
    const row = SUSPECT_ORDER.map((id, i) => {
      const person = PEOPLE[id];
      return `<svg x="${12 + i * 68}" y="12" width="64" height="100" viewBox="0 0 320 460">${portraitInner(person.look, `line-${id}`)}</svg>
        <text class="tiny" x="${44 + i * 68}" y="128" text-anchor="middle">${person.short}</text>`;
    }).join('');
    return panelFrame(row);
  }
  if (name === 'sera') {
    return panelFrame(`
      <svg x="18" y="10" width="150" height="210" viewBox="0 0 320 460">${portraitInner(PEOPLE.sera.look, 'end-sera')}</svg>
      ${shape('M180 46 H336 V140 H176 Z', PAPER, 3)}
      <text class="tiny" x="192" y="84">The clock</text>
      <text class="tiny" x="192" y="108">sticks.</text>
    `);
  }
  if (name === 'file') {
    return panelFrame(`
      ${shape('M70 30 H290 V200 H70 Z', PAPER, 4)}
      <path d="M90 60 H250 M90 80 H230 M90 100 H260 M90 120 H200" stroke="${INK}" stroke-width="2"/>
      ${shape('M180 130 H270 V190 H180 Z', BLOOD, 3)}
      <text class="tiny on-paper" x="196" y="168">HELD</text>
    `);
  }
  if (name === 'clock') {
    return panelFrame(`
      <circle cx="180" cy="110" r="70" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
      <path d="M180 110 L180 62" stroke="${INK}" stroke-width="4"/>
      <path d="M180 110 L220 128" stroke="${BLOOD}" stroke-width="3"/>
      <circle cx="180" cy="110" r="4" fill="${BLOOD}"/>
    `);
  }
  if (name === 'cell') {
    return panelFrame(`
      ${stroke('M40 20 V200 M80 20 V200 M120 20 V200 M160 20 V200', 4)}
      <svg x="170" y="20" width="160" height="190" viewBox="0 0 320 460">${portraitInner(look || PEOPLE.jules.look, 'end-cell')}</svg>
    `);
  }
  if (name === 'roof') {
    return panelFrame(`
      <path d="M8 8 H350 V100 H8 Z" fill="url(#hatch)"/>
      ${shape('M40 120 H160 V200 H40 Z', PAPER, 3)}
      ${shape('M180 150 C220 120, 300 130, 310 170 C260 200, 190 190, 180 160 Z', INK, 3)}
    `);
  }
  if (name === 'sax') {
    return panelFrame(`
      <path d="M150 30 C90 50, 80 120, 120 150 C90 190, 110 210, 150 190 C170 140, 160 80, 190 40 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
      <circle cx="130" cy="90" r="5" fill="${INK}"/>
      <circle cx="140" cy="120" r="4" fill="${INK}"/>
    `);
  }
  if (name === 'glove') {
    return panelFrame(`
      ${shape('M120 40 C100 40, 90 80, 110 100 L100 160 H210 L200 100 C230 70, 200 30, 170 50 C160 30, 136 28, 120 40 Z', PAPER, 4)}
      <path d="M110 150 H200" stroke="${SODIUM}" stroke-width="10"/>
      <path d="M140 70 V120 M165 64 V120" stroke="${INK}" stroke-width="2"/>
    `);
  }
  if (name === 'door') {
    return panelFrame(`
      ${shape('M120 24 H250 V200 H120 Z', PAPER, 5)}
      <circle cx="226" cy="112" r="5" fill="${INK}"/>
      ${stroke('M40 80 L100 60 M30 120 H110 M50 160 L110 140', 3)}
    `);
  }
  if (name === 'badge') {
    return panelFrame(`
      <circle cx="180" cy="110" r="64" fill="${SODIUM}" stroke="${INK}" stroke-width="5"/>
      <circle cx="180" cy="110" r="46" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
      <text class="sign" x="180" y="118" text-anchor="middle">NIGHT</text>
    `);
  }
  if (name === 'bram') {
    return panelFrame(`
      <svg x="100" y="8" width="160" height="210" viewBox="0 0 320 460">${portraitInner(PEOPLE.bram.look, 'end-bram')}</svg>
    `);
  }
  return panelFrame(stroke('M20 180 H320', 3));
}

export function beatArt(name) {
  return panelArt(name);
}
