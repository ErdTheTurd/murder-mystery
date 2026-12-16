import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';

const J = [1.4, -0.9, 1.7, -1.5, 0.6, -1.8, 1.2, -0.4, 2, -1.1, 0.5, -1.6, 1.3, -0.7];

export function boxPath(x, y, w, h, k = 0) {
  const o = (i) => J[Math.abs(i + k) % J.length];
  return `M${(x + o(0)).toFixed(1)} ${(y + o(1)).toFixed(1)} L${(x + w + o(2)).toFixed(1)} ${(y + o(3)).toFixed(1)} L${(x + w + o(4)).toFixed(1)} ${(y + h + o(5)).toFixed(1)} L${(x + o(6)).toFixed(1)} ${(y + h + o(7)).toFixed(1)} Z`;
}

export function fillBox(x, y, w, h, fill, k = 0, sw = 3) {
  return `<path d="${boxPath(x, y, w, h, k)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
}

export function stroke(d, sw = 3) {
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function shape(d, fill, sw = 3) {
  return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
}

export function hotTag(x, y, label, act, arg, found) {
  const w = Math.max(68, label.length * 12 + 22);
  return `<g class="hot ${found ? 'is-found' : ''}" data-act="${act}" data-arg="${arg}" tabindex="0" role="button" aria-label="${label}">
    <rect x="${x}" y="${y}" width="${w}" height="30" fill="transparent"/>
    <path class="tag-body" d="M${x + 1} ${y + 7} H${x + w - 12} l9 7 v12 H${x + 9} l-8 -9 z" fill="${found ? SODIUM : PAPER}" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="${x + 11}" cy="${y + 18}" r="2.3" fill="${found ? BLOOD : INK}"/>
    <text class="tag-text" x="${x + 18}" y="${y + 22}">${label}</text>
  </g>`;
}

export function specks(seed, count, x, y, w, h) {
  let s = seed;
  let out = '';
  for (let i = 0; i < count; i += 1) {
    s = (s * 17 + 29) % 997;
    const px = x + ((s % 100) / 100) * w;
    const py = y + (((s * 3) % 100) / 100) * h;
    const r = 0.35 + (s % 4) * 0.18;
    out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(2)}" fill="${INK}"/>`;
  }
  return out;
}

export function floorBoards(y = 332) {
  let out = shape(`M14 ${y - 6} H706 L700 468 H20 Z`, PAPER, 4);
  for (let i = 0; i < 7; i += 1) {
    const yy = y + 16 + i * 18;
    const wob = (i % 2 === 0 ? 4 : -3);
    out += stroke(`M22 ${yy} C 180 ${yy + wob}, 420 ${yy - wob}, 694 ${yy + wob / 2}`, 2);
  }
  out += `<rect x="18" y="${y - 8}" width="684" height="150" fill="url(#grain)" opacity="1"/>`;
  return out;
}

export function wall(hatchSide = 'left') {
  const shade = hatchSide === 'left'
    ? `<path d="M16 16 H250 C 230 80, 200 160, 180 250 L16 300 Z" fill="url(#hatch)"/>`
    : `<path d="M470 16 H704 V280 C 640 200, 560 120, 470 16 Z" fill="url(#half-fine)"/>`;
  return `${fillBox(16, 16, 688, 300, PAPER, 2, 4)}
    <rect x="16" y="16" width="688" height="300" fill="url(#grain)"/>
    ${shade}
    <path d="M16 18 H700" stroke="${INK}" stroke-width="5" fill="none"/>`;
}

export function windowAt(x, y, w, h) {
  return `${shape(`M${x} ${y} h${w} v${h} h${-w} Z`, SODIUM, 3.5)}
    ${stroke(`M${x + w * 0.33} ${y + 2} V${y + h - 2}`, 3)}
    ${stroke(`M${x + w * 0.66} ${y + 2} V${y + h - 2}`, 3)}
    ${stroke(`M${x + 2} ${y + h * 0.46} H${x + w - 2}`, 3)}
    <path d="M${x - 8} ${y + h} h${w + 16} v9 h${-(w + 16)} Z" fill="${INK}"/>
    <path d="M${x + 8} ${y + 10} h${w * 0.2} v6 h${-w * 0.2} Z" fill="${PAPER}"/>`;
}

export function splashSvg() {
  return `<svg viewBox="0 0 240 180" width="420" height="300">
    <path d="M118 18 C78 10, 46 38, 52 68 C18 74, 16 112, 48 124 C40 156, 86 176, 118 158 C150 184, 206 160, 196 124 C230 112, 226 70, 188 62 C196 28, 154 8, 118 18 Z" fill="${INK}"/>
    <path d="M36 48 l18 8 M204 40 l-16 14 M28 130 l22 -6 M214 138 l-20 -8 M120 8 l4 16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  </svg>`;
}

export function watchSvg(offset) {
  const total = (23 * 60 + 10 + (offset || 0)) % (24 * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  const minA = (mm / 60) * Math.PI * 2 - Math.PI / 2;
  const hourA = (((hh % 12) + mm / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const hand = (ang, len, sw) => {
    const x = 60 + Math.cos(ang) * len;
    const y = 62 + Math.sin(ang) * len;
    return `<path d="M60 62 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  return `<svg class="watch" viewBox="0 0 120 132" aria-hidden="true">
    <path d="M60 8 C40 8, 38 20, 46 24 L42 36 C18 42, 8 70, 18 96 C28 118, 52 124, 60 124 C92 126, 114 104, 112 78 C110 46, 86 34, 78 34 L74 22 C82 16, 78 6, 60 8 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="60" cy="62" r="34" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="60" cy="62" r="28" fill="none" stroke="${INK}" stroke-width="1.2"/>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
      const a = (deg * Math.PI) / 180 - Math.PI / 2;
      const inner = deg % 90 === 0 ? 20 : 23;
      return `<path d="M${(60 + Math.cos(a) * inner).toFixed(1)} ${(62 + Math.sin(a) * inner).toFixed(1)} L${(60 + Math.cos(a) * 27).toFixed(1)} ${(62 + Math.sin(a) * 27).toFixed(1)}" stroke="${INK}" stroke-width="${deg % 90 === 0 ? 2.4 : 1.2}"/>`;
    }).join('')}
    ${hand(hourA, 14, 3.4)}
    ${hand(minA, 22, 2.2)}
    <circle cx="60" cy="62" r="2.4" fill="${BLOOD}"/>
    <path d="M52 24 h16 v8 h-16 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="1.5"/>
  </svg>`;
}

const PLAN = [
  { id: 'roof', d: 'M48 18 L158 8 L168 62 L36 70 Z', label: 'ROOF', lx: 70, ly: 44 },
  { id: 'ivo', d: 'M14 78 L92 70 L100 132 L10 140 Z', label: 'IVO', lx: 28, ly: 108 },
  { id: 'jules', d: 'M100 66 L176 78 L166 140 L92 128 Z', label: 'JULES', lx: 108, ly: 108 },
  { id: 'hall', d: 'M28 146 L162 132 L170 206 L20 220 Z', label: 'HALL', lx: 60, ly: 178 },
  { id: 'bay', d: 'M36 214 L176 200 L186 286 L24 302 Z', label: 'BAY', lx: 78, ly: 252 },
  { id: 'base', d: 'M12 300 L104 292 L112 360 L6 370 Z', label: 'CELLAR', lx: 22, ly: 334 },
  { id: 'street', d: 'M112 296 L184 286 L192 368 L104 380 Z', label: 'ROW', lx: 124, ly: 338 },
];

export function mapSvg(current, lettersByRoom) {
  const rooms = PLAN.map((room) => {
    const on = room.id === current;
    const letters = (lettersByRoom[room.id] || []).slice(0, 2).join('');
    return `<g class="hot" data-act="move" data-arg="${room.id}" tabindex="0" role="button" aria-label="${room.label}">
      <path d="${room.d}" fill="${on ? SODIUM : PAPER}" stroke="${INK}" stroke-width="${on ? 3.2 : 1.8}"/>
      ${on ? '' : `<path d="${room.d}" fill="url(#half-fine)"/>`}
      <text class="map-label" x="${room.lx}" y="${room.ly}">${room.label}</text>
      ${letters ? `<text class="map-letter" x="${room.lx}" y="${room.ly + 12}">${letters}</text>` : ''}
    </g>`;
  }).join('');
  return `<svg class="map-svg" viewBox="0 0 200 400">
    <path d="M20 8 C80 2, 150 6, 186 16" fill="none" stroke="${INK}" stroke-width="1.2"/>
    <path d="M90 62 C86 90, 100 110, 96 140" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M100 140 C90 170, 110 190, 100 214" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M90 286 C70 300, 120 292, 130 310" fill="none" stroke="${INK}" stroke-width="1.4"/>
    ${rooms}
    <path d="M16 392 L28 378 L22 392 Z" fill="${INK}"/>
    <text class="map-kicker" x="36" y="394">north, roughly</text>
  </svg>`;
}

export function propRadio() {
  return `<g>
    ${shape('M0 10 H92 V78 H0 Z', PAPER, 3)}
    ${shape('M8 18 H40 V52 H8 Z', INK, 2)}
    <circle cx="66" cy="36" r="16" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="66" cy="36" r="3" fill="${BLOOD}"/>
    <path d="M66 36 L76 26" stroke="${INK}" stroke-width="2"/>
    ${shape('M48 62 H86 V74 H48 Z', SODIUM, 2)}
    <path d="M14 28 h18 M14 34 h18 M14 40 h12" stroke="${PAPER}" stroke-width="2"/>
  </g>`;
}

export function propBody() {
  return `<g>
    <path d="M20 78 H130 V108 H12 Z" fill="${INK}"/>
    <path d="M36 108 V132 M118 108 V132" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M28 70 C48 48, 110 46, 124 72 L118 96 H34 Z" fill="${INK}"/>
    <path d="M46 58 C40 40, 58 28, 74 34 C90 26, 112 40, 104 58 C90 66, 62 66, 46 58 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M48 46 C62 34, 96 34, 108 48" fill="none" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="44" cy="52" r="7" fill="${INK}"/>
    <circle cx="108" cy="52" r="7" fill="${INK}"/>
    <path d="M22 74 C8 96, 6 118, 24 122" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M18 118 C28 132, 42 128, 36 114" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <path d="M70 126 C88 118, 112 132, 96 142 C78 148, 60 138, 70 126 Z" fill="${BLOOD}"/>
  </g>`;
}

export function propIron() {
  return `<g>
    <path d="M10 28 C10 16, 28 12, 34 24 L40 48 L18 54 Z" fill="${INK}"/>
    <path d="M40 46 C70 40, 96 52, 110 44" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M8 30 h10" stroke="${SODIUM}" stroke-width="3"/>
  </g>`;
}

export function coffeeRing() {
  return `<svg class="ring" viewBox="0 0 160 150" aria-hidden="true">
    <path d="M30 40 C50 16, 120 18, 136 48 C154 78, 146 122, 108 136 C70 152, 18 128, 16 90 C14 62, 18 52, 30 40 Z" fill="none" stroke="${INK}" stroke-width="7"/>
    <path d="M42 50 C58 34, 112 36, 122 56 C134 80, 126 112, 98 122 C68 134, 32 114, 32 86 C32 66, 34 58, 42 50 Z" fill="none" stroke="${INK}" stroke-width="2"/>
  </svg>`;
}

export function paperclip() {
  return `<svg class="clip" viewBox="0 0 40 90" aria-hidden="true">
    <path d="M14 20 C14 8, 30 8, 30 24 V62 C30 76, 12 78, 12 62 V30" fill="none" stroke="${INK}" stroke-width="3"/>
  </svg>`;
}

export function pencilSvg() {
  return `<svg class="pencil" viewBox="0 0 140 28" aria-hidden="true">
    <path d="M8 8 H110 L132 14 L110 20 H8 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M110 8 L132 14 L110 20 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <path d="M124 12 L132 14 L124 16 Z" fill="${INK}"/>
    <path d="M8 8 v12" stroke="${BLOOD}" stroke-width="4"/>
  </svg>`;
}

export function matchbookSvg() {
  return `<svg class="matchbook" viewBox="0 0 70 90" aria-hidden="true">
    <path d="M8 16 H62 V84 H8 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <path d="M8 16 H62 V28 H8 Z" fill="${INK}"/>
    <path d="M14 70 H56 V80 H14 Z" fill="${BLOOD}"/>
    <text class="tiny" x="35" y="52" text-anchor="middle" fill="${INK}">ADA</text>
  </svg>`;
}

export function speakerIcon(on) {
  const waves = on
    ? `<path d="M22 8 C28 12, 28 24, 22 28 M26 4 C34 10, 34 26, 26 32" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
    : `<path d="M24 6 L8 30" stroke="${BLOOD}" stroke-width="3"/>`;
  return `<svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
    <path d="M6 12 H12 L20 6 V30 L12 24 H6 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    ${waves}
  </svg>`;
}
