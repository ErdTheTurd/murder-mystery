import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';
import { esc } from '../util.js';

export const DEFAULT_LOOK = {
  face: 0,
  tone: 1,
  brows: 3,
  eyes: 0,
  nose: 3,
  mouth: 1,
  hair: 0,
  hairInk: 0,
  whiskers: 1,
  hat: 1,
  coat: 0,
  coatInk: 1,
  extra: 0,
};

const FACES = [
  {
    outline: 'M152 98 C118 104, 96 142, 94 182 C92 222, 108 258, 136 272 C158 284, 188 278, 212 258 C234 238, 244 198, 238 158 C228 118, 192 92, 152 98 Z',
    earL: 'M98 156 C72 148, 68 194, 96 208 C112 214, 116 174, 104 160',
    earR: 'M238 158 C264 150, 270 196, 242 212 C226 218, 222 178, 232 164',
    eyeL: [128, 168],
    eyeR: [202, 170],
    browL: [126, 148],
    browR: [204, 150],
    nose: [164, 186],
    mouth: [162, 222],
    hatch: 'M108 192 C102 212, 118 224, 132 214 M214 178 C228 194, 234 214, 220 218 M138 138 C152 132, 172 134, 178 146',
    wrinkles: 'M142 152 C154 148, 168 150, 174 158',
  },
  {
    outline: 'M160 108 C110 112, 78 158, 82 204 C86 252, 120 286, 162 290 C208 294, 246 254, 248 204 C250 154, 212 104, 160 108 Z',
    earL: 'M86 168 C58 160, 52 210, 84 224 C100 228, 104 186, 92 172',
    earR: 'M246 170 C274 162, 280 212, 248 226 C232 230, 228 188, 240 174',
    eyeL: [124, 176],
    eyeR: [208, 178],
    browL: [122, 156],
    browR: [210, 158],
    nose: [166, 194],
    mouth: [164, 228],
    hatch: 'M96 204 C90 228, 112 238, 128 224 M228 200 C238 222, 224 236, 210 226',
    wrinkles: 'M118 162 C136 156, 156 158, 168 168 M200 164 C218 158, 232 164, 238 174',
  },
  {
    outline: 'M162 118 C138 120, 122 148, 118 178 C114 210, 126 244, 148 258 C166 270, 190 268, 206 252 C224 234, 232 202, 228 172 C222 142, 200 114, 162 118 Z',
    earL: 'M116 162 C98 158, 94 192, 114 204 C124 208, 126 178, 118 166',
    earR: 'M224 164 C244 158, 248 192, 226 206 C216 210, 214 180, 222 168',
    eyeL: [140, 174],
    eyeR: [194, 176],
    browL: [138, 158],
    browR: [196, 160],
    nose: [166, 188],
    mouth: [166, 214],
    hatch: 'M128 186 C124 202, 138 208, 148 198 M198 182 C206 198, 194 206, 186 196',
    wrinkles: '',
  },
  {
    outline: 'M164 96 C128 98, 100 128, 96 168 C92 212, 104 260, 132 280 C154 296, 182 290, 200 268 C222 242, 228 198, 220 154 C210 110, 188 92, 164 96 Z',
    earL: 'M104 158 C84 150, 80 196, 106 210 C118 214, 120 176, 110 162',
    earR: 'M228 160 C250 152, 254 198, 228 212 C216 216, 214 180, 224 166',
    eyeL: [132, 170],
    eyeR: [200, 172],
    browL: [130, 150],
    browR: [202, 152],
    nose: [166, 192],
    mouth: [166, 232],
    hatch: 'M112 198 C106 222, 126 236, 140 220 M204 186 C216 208, 202 222, 188 212',
    wrinkles: 'M128 148 C146 140, 168 142, 182 152 M134 162 C150 156, 170 160, 178 170 M190 150 C208 144, 220 152, 224 164',
  },
  {
    outline: 'M168 104 C148 108, 132 130, 126 158 C120 188, 128 222, 148 242 C162 256, 182 260, 198 246 C216 230, 224 198, 218 166 C212 132, 194 100, 168 104 Z',
    earL: 'M122 156 C108 150, 104 184, 120 196 C128 200, 130 172, 124 160',
    earR: 'M218 158 C234 152, 238 186, 220 198 C212 202, 210 174, 216 162',
    eyeL: [146, 168],
    eyeR: [188, 170],
    browL: [144, 150],
    browR: [190, 152],
    nose: [166, 184],
    mouth: [166, 210],
    hatch: 'M136 178 C132 194, 144 200, 152 192 M188 176 C194 192, 184 198, 178 190',
    wrinkles: '',
  },
  {
    outline: 'M158 110 C126 116, 104 152, 102 190 C100 228, 118 266, 148 278 C174 288, 204 276, 224 248 C244 220, 248 178, 236 142 C222 108, 190 104, 158 110 Z',
    earL: 'M100 164 C78 156, 76 200, 102 214 C116 218, 118 180, 108 168',
    earR: 'M232 166 C254 158, 258 202, 232 216 C218 220, 216 182, 226 170',
    eyeL: [130, 174],
    eyeR: [204, 176],
    browL: [128, 154],
    browR: [206, 156],
    nose: [168, 190],
    mouth: [166, 224],
    hatch: 'M114 196 C108 216, 130 226, 144 214 M216 192 C226 214, 210 224, 198 214',
    wrinkles: 'M124 158 C142 152, 162 154, 174 164 M198 156 C214 152, 226 158, 230 168 M142 172 C158 168, 172 172, 178 180',
  },
  {
    outline: 'M156 94 C120 100, 94 138, 92 180 C90 224, 112 268, 146 282 C178 296, 214 278, 230 242 C246 206, 242 158, 218 122 C198 98, 174 90, 156 94 Z',
    earL: 'M94 154 C70 146, 66 192, 94 206 C110 212, 114 172, 102 158',
    earR: 'M236 156 C262 148, 266 194, 238 208 C222 214, 218 174, 230 160',
    eyeL: [126, 166],
    eyeR: [206, 168],
    browL: [124, 144],
    browR: [208, 146],
    nose: [164, 184],
    mouth: [162, 220],
    hatch: 'M108 188 C102 208, 122 218, 136 206 M218 182 C232 200, 220 214, 206 204',
    wrinkles: 'M118 146 C138 138, 160 140, 174 150',
  },
  {
    outline: 'M160 116 C134 118, 114 140, 108 168 C102 198, 110 232, 130 252 C148 270, 174 274, 194 258 C216 240, 226 210, 222 178 C216 146, 196 114, 160 116 Z',
    earL: 'M108 160 C92 154, 88 188, 106 200 C116 204, 118 176, 112 164',
    earR: 'M220 162 C238 156, 242 190, 224 202 C214 206, 212 178, 218 166',
    eyeL: [138, 172],
    eyeR: [196, 174],
    browL: [136, 156],
    browR: [198, 158],
    nose: [166, 188],
    mouth: [166, 212],
    hatch: 'M122 184 C118 200, 132 206, 142 196 M198 180 C206 196, 196 202, 188 194',
    wrinkles: 'M130 150 C146 146, 162 148, 170 156',
  },
];

const HAIR = [
  {
    back: 'M108 146 C86 96, 150 58, 214 74 C252 90, 250 146, 228 156 L214 124 C190 104, 132 108, 118 148 Z',
    front: 'M118 140 C140 112, 196 108, 222 136 C196 128, 150 132, 118 140 Z',
  },
  {
    back: 'M112 150 C100 108, 154 86, 206 96 C236 106, 234 142, 214 148 C190 120, 140 122, 120 150 Z',
    front: 'M124 146 C150 128, 190 128, 214 148 C190 140, 146 140, 124 146 Z',
  },
  {
    back: 'M86 150 C78 100, 140 70, 230 86 C276 108, 270 210, 236 248 C220 230, 210 180, 200 160 C170 150, 120 156, 104 200 C96 230, 80 240, 74 210 C66 176, 78 156, 86 150 Z',
    front: 'M108 148 C136 118, 196 114, 230 146 C200 136, 146 138, 108 148 Z',
  },
  {
    back: 'M100 150 C70 120, 86 70, 130 66 C156 40, 196 48, 220 72 C268 64, 286 130, 250 160 C230 140, 200 150, 180 130 C150 156, 120 140, 100 150 Z',
    front: 'M112 146 C130 112, 156 128, 176 112 C198 130, 220 114, 236 146 C200 134, 150 138, 112 146 Z',
  },
  {
    back: 'M96 156 C80 90, 140 60, 250 96 C270 140, 250 180, 220 170 C200 120, 150 130, 110 160 Z',
    front: 'M124 150 C150 112, 210 100, 246 140 C210 122, 160 150, 124 168 C140 150, 130 150, 124 150 Z',
  },
  { back: '', front: '' },
];

function fgOf(tone) {
  return tone === 3 ? PAPER : INK;
}

function skinFill(tone) {
  return tone === 3 ? INK : PAPER;
}

function hairColor(ink) {
  if (ink === 1) return PAPER;
  if (ink === 2) return SODIUM;
  if (ink === 3) return BLOOD;
  return INK;
}

function accent(coatInk) {
  if (coatInk === 1) return BLOOD;
  if (coatInk === 2) return SODIUM;
  if (coatInk === 3) return INK;
  return PAPER;
}

function coatFill(coatInk) {
  return coatInk === 3 ? BLOOD : INK;
}

function eye(style, side, fg) {
  const flip = side === 'r' ? -1 : 1;
  const lids = [
    'M-16 -3 C-12 -11, 12 -12, 17 -2 C12 7, -8 9, -16 -3 Z',
    'M-15 -8 C-20 -1, -16 11, 0 13 C16 11, 20 -1, 14 -9 C6 -15, -6 -15, -15 -8 Z',
    'M-17 1 L14 -9 L17 2 C8 9, -6 10, -17 1 Z',
    'M-18 -7 C-22 6, -8 15, 2 13 C18 15, 22 2, 16 -9 C4 -17, -8 -16, -18 -7 Z',
    'M-16 -1 C-6 -11, 12 -10, 17 -1 C8 5, -6 6, -16 -1 Z',
  ];
  const pupil = [
    [3, 1, 3.1],
    [1, 2, 4],
    [5, -1, 3.3],
    [1, 2, 4.4],
    [3, 0, 2.8],
  ][style];
  const sleepy = style === 4 ? `<path d="M-14 -1 C0 -7, 12 -5, 16 -1" fill="none" stroke="${fg}" stroke-width="2.6"/>` : '';
  const bag = side === 'l' && (style === 0 || style === 4)
    ? `<path d="M-12 9 C-2 13, 8 12, 14 8" fill="none" stroke="${fg}" stroke-width="1.6"/>`
    : '';
  return `<g transform="scale(${flip} 1)">
    <path d="${lids[style]}" fill="${PAPER}" stroke="${fg}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-17 -1 C-6 -12, 10 -12, 17 -1 C6 -7, -4 -7, -17 -1 Z" fill="${fg}"/>
    <circle cx="${pupil[0]}" cy="${pupil[1] + 1}" r="${pupil[2] + 0.6}" fill="${INK}"/>
    <path d="M${pupil[0] - 1} ${pupil[1]} h2.2 v2.2 h-2.2 Z" fill="${PAPER}"/>
    ${sleepy}${bag}
  </g>`;
}

function brow(style, side, fg) {
  const flip = side === 'r' ? -1 : 1;
  const paths = [
    'M-18 2 H17',
    'M-18 5 C-6 -8, 8 -5, 18 3',
    'M-18 6 C-4 5, 8 -2, 18 -7',
    'M-17 3 H15',
  ];
  const sw = style === 3 ? 6.5 : style === 0 ? 4.2 : 3.2;
  return `<g transform="scale(${flip} 1)"><path d="${paths[style]}" fill="none" stroke="${fg}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
}

function nose(style, fg) {
  const bridges = [
    'M0 -18 C3 -4, 2 8, -1 16',
    'M1 -28 C7 -8, 5 10, -1 22',
    'M3 -16 C8 0, 6 10, 0 16',
    'M8 -24 C16 -6, 14 8, 2 18',
  ];
  return `<path d="${bridges[style]}" fill="none" stroke="${fg}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="${bridges[style]}" fill="none" stroke="${fg}" stroke-width="1.4" transform="translate(5 1)"/>
    <path d="M-8 12 C-2 20, 6 20, 10 12 C4 16, -2 16, -8 12 Z" fill="${fg}"/>
    <path d="M-10 14 C-4 8, 2 12, -2 18" fill="none" stroke="${PAPER}" stroke-width="1.2"/>`;
}

function mouth(style, fg) {
  if (style === 1) {
    return `<path d="M-16 -4 C-4 6, 12 8, 20 -2 C8 4, -2 2, -16 -4 Z" fill="${fg}"/>
      <path d="M-12 0 C0 6, 12 4, 16 -1" fill="none" stroke="${PAPER}" stroke-width="1.2"/>`;
  }
  if (style === 2) {
    return `<path d="M-18 2 C-8 -2, 6 -4, 18 -8" fill="none" stroke="${fg}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M-14 3 C-4 1, 8 -1, 14 -4" fill="none" stroke="${fg}" stroke-width="1.3"/>`;
  }
  return `<path d="M-18 0 C-6 3, 8 2, 20 -2" fill="none" stroke="${fg}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M-14 2 C-2 5, 10 4, 16 0" fill="none" stroke="${fg}" stroke-width="1.2"/>`;
}

function whiskers(style, color, line) {
  if (style === 1) {
    return `<path d="M-30 -4 C-18 6, -6 5, 0 -1 C6 5, 18 6, 30 -4 C18 1, 6 -3, 0 -6 C-6 -3, -18 1, -30 -4 Z" fill="${color}" stroke="${line}" stroke-width="1.6"/>`;
  }
  if (style === 2) {
    const pts = [[-24, 6], [-14, 12], [-4, 8], [8, 14], [18, 8], [26, 14], [-18, 20], [0, 22], [14, 20], [-8, 2], [10, 0], [22, 2]];
    return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.45" fill="${color}"/>`).join('');
  }
  if (style === 3) {
    return `<path d="M-40 2 C-46 40, -16 64, 2 62 C28 66, 48 36, 40 2 C26 20, 8 10, 0 12 C-14 10, -28 18, -40 2 Z" fill="${color}" stroke="${line}" stroke-width="2.4"/>`;
  }
  if (style === 4) {
    return `<path d="M-12 6 C-16 28, -6 42, 2 40 C12 38, 16 22, 12 6 C4 12, -4 12, -12 6 Z" fill="${color}" stroke="${line}" stroke-width="2"/>`;
  }
  return '';
}

function coatBody(style, fill) {
  if (style === 1) {
    return `<path d="M18 336 C40 292, 78 286, 108 312 L132 352 L160 324 L190 354 L214 310 C246 284, 286 292, 304 340 L316 452 H8 Z" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M118 318 L146 360 L160 330 L176 360 L204 316" fill="none" stroke="${PAPER}" stroke-width="2"/>`;
  }
  if (style === 2) {
    return `<path d="M36 330 C58 300, 90 304, 118 326 L150 300 L170 300 L204 326 C232 304, 268 300, 286 332 L300 452 H24 Z" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M150 304 L132 392 H188 L170 304" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`;
  }
  if (style === 3) {
    return `<path d="M34 348 C52 310, 86 312, 112 334 L160 318 L210 334 C236 312, 272 310, 290 350 L286 452 H36 Z" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M160 326 V430" stroke="${PAPER}" stroke-width="2.4"/>
      <circle cx="160" cy="360" r="3" fill="${SODIUM}"/>
      <circle cx="160" cy="384" r="3" fill="${SODIUM}"/>`;
  }
  return `<path d="M16 348 C48 300, 86 292, 112 324 L140 292 L160 314 L182 292 L210 324 C240 292, 280 302, 306 350 L318 452 H6 Z" fill="${fill}" stroke="${INK}" stroke-width="3.5"/>
    <path d="M46 390 H274" stroke="${PAPER}" stroke-width="4"/>
    <path d="M118 330 L150 378 L170 378 L204 328" fill="none" stroke="${PAPER}" stroke-width="2"/>
    <circle cx="160" cy="392" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>`;
}

function hat(style, band) {
  if (style === 1) {
    return `<path d="M118 132 C116 78, 150 60, 206 72 C240 82, 242 124, 226 138 L122 142 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
      <path d="M70 140 C112 122, 214 118, 262 144 C214 158, 112 162, 70 140 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
      <path d="M124 126 H226" stroke="${band}" stroke-width="7"/>
      <path d="M156 74 C166 98, 190 100, 202 78" fill="none" stroke="${PAPER}" stroke-width="2"/>`;
  }
  if (style === 2) {
    return `<path d="M124 128 C122 84, 156 68, 204 78 C230 88, 232 122, 214 132 L128 136 Z" fill="${INK}"/>
      <path d="M96 134 C130 122, 210 120, 240 138 C206 146, 124 148, 96 134 Z" fill="${INK}"/>
      <path d="M128 124 H210" stroke="${band}" stroke-width="5"/>`;
  }
  if (style === 3) {
    return `<path d="M96 138 C100 96, 140 78, 168 100 C190 74, 236 96, 232 140 C200 128, 130 128, 96 138 Z" fill="${INK}" stroke="${INK}" stroke-width="3"/>
      <path d="M86 142 C120 132, 210 130, 246 146 C200 156, 120 156, 86 142 Z" fill="${INK}"/>
      <path d="M150 96 V132 M186 92 V130" stroke="${PAPER}" stroke-width="2"/>
      <path d="M110 136 H220" stroke="${band}" stroke-width="4"/>`;
  }
  if (style === 4) {
    return `<path d="M108 128 C104 108, 150 96, 214 108 C236 114, 240 132, 220 138 L112 140 Z" fill="${INK}"/>
      <path d="M78 136 C120 124, 220 122, 258 142 C210 154, 110 154, 78 136 Z" fill="${INK}"/>
      <path d="M120 128 H214" stroke="${band}" stroke-width="5"/>`;
  }
  return '';
}

function extraMark(style, face, fg, band) {
  const midX = (face.eyeL[0] + face.eyeR[0]) / 2;
  const midY = (face.eyeL[1] + face.eyeR[1]) / 2;
  if (style === 1) {
    return `<g transform="translate(${midX} ${midY})" fill="none" stroke="${fg}" stroke-width="3.2">
      <circle cx="-34" cy="2" r="16"/>
      <circle cx="34" cy="2" r="16"/>
      <path d="M-18 2 H18 M-50 0 L-66 -8 M50 0 L66 -8"/>
    </g>`;
  }
  if (style === 2) {
    return `<g transform="translate(${midX} ${midY})" fill="none" stroke="${fg}" stroke-linejoin="round">
      <path d="M-52 -14 H-18" stroke-width="5"/>
      <path d="M18 -14 H52" stroke-width="5"/>
      <path d="M-50 -14 v16 c0 12 12 16 16 16 s16 -6 16 -16 v-16" stroke-width="3"/>
      <path d="M18 -14 v16 c0 12 12 16 16 16 s16 -6 16 -16 v-14" stroke-width="3"/>
      <path d="M-18 -6 H18" stroke-width="3"/>
    </g>`;
  }
  if (style === 3) {
    return `<g transform="translate(${face.eyeL[0]} ${face.eyeL[1]})">
      <path d="M0 -18 C20 -16, 24 16, 0 20 C-22 14, -24 -14, 0 -18 Z" fill="${INK}" stroke="${fg}" stroke-width="2"/>
      <path d="M4 -12 C40 -46, 90 -10, 20 8" fill="none" stroke="${INK}" stroke-width="3.2"/>
    </g>`;
  }
  if (style === 4) {
    return `<g transform="translate(${face.eyeL[0] - 28} ${face.eyeL[1] + 18})" fill="none" stroke="${fg}" stroke-linecap="round">
      <path d="M0 -16 C6 -4, 4 12, 14 26" stroke-width="2.6"/>
      <path d="M2 -8 l8 2 M4 4 l8 1 M8 16 l7 2" stroke-width="1.6"/>
    </g>`;
  }
  if (style === 5) {
    return `<g transform="translate(${face.mouth[0] + 8} ${face.mouth[1]})">
      <path d="M6 2 L34 10" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
      <circle cx="36" cy="11" r="3.2" fill="${SODIUM}" stroke="${INK}" stroke-width="1.4"/>
      <path d="M40 6 C48 -2, 46 -10, 54 -6" fill="none" stroke="${INK}" stroke-width="1.6"/>
    </g>`;
  }
  if (style === 6) {
    return `<g transform="translate(236 196)">
      <circle cx="0" cy="0" r="6" fill="none" stroke="${fg}" stroke-width="2.4"/>
      <circle cx="0" cy="8" r="2.4" fill="${band === PAPER ? BLOOD : band}"/>
    </g>`;
  }
  if (style === 7) {
    return `<g fill="${INK}" stroke="${INK}" stroke-width="2">
      <path d="M78 150 C70 90, 160 70, 250 92 C258 140, 230 150, 220 140 C200 100, 120 104, 100 146 Z" fill="none" stroke-width="6"/>
      <path d="M96 168 h22 v28 h-22 Z"/>
      <path d="M214 166 h22 v28 h-22 Z"/>
      <path d="M100 176 H118 M218 174 H236" stroke="${PAPER}" stroke-width="2" fill="none"/>
    </g>`;
  }
  return '';
}

function baldMarks(fg) {
  return `<g fill="none" stroke="${fg}" stroke-width="1.7" stroke-linecap="round">
    <path d="M128 148 C146 142, 168 144, 176 154"/>
    <path d="M134 164 C156 156, 182 160, 196 172"/>
    <path d="M150 132 C154 140, 150 146, 146 150"/>
  </g>`;
}

export function portraitInner(look, id = 'p') {
  const face = FACES[look.face] || FACES[0];
  const fg = fgOf(look.tone);
  const line = INK;
  const hair = HAIR[look.hair] || HAIR[0];
  const hFill = hairColor(look.hairInk);
  const hLine = look.hairInk === 0 ? PAPER : INK;
  const band = accent(look.coatInk);
  const coat = coatFill(look.coatInk);
  const beard = look.whiskers === 3 || look.whiskers === 4;
  const whiskerFill = look.tone === 3 && look.hairInk < 2 ? PAPER : hFill;
  const whiskerShift = look.whiskers === 1 ? -14 : beard ? 10 : 4;
  const features = `
    <g transform="translate(${face.eyeL[0]} ${face.eyeL[1]})">${eye(look.eyes, 'l', fg)}</g>
    <g transform="translate(${face.eyeR[0]} ${face.eyeR[1]})">${eye(look.eyes, 'r', fg)}</g>
    <g transform="translate(${face.browL[0]} ${face.browL[1]})">${brow(look.brows, 'l', fg)}</g>
    <g transform="translate(${face.browR[0]} ${face.browR[1]})">${brow(look.brows, 'r', fg)}</g>
    <g transform="translate(${face.nose[0]} ${face.nose[1]})">${nose(look.nose, fg)}</g>`;
  const mouthEl = `<g transform="translate(${face.mouth[0]} ${face.mouth[1]})">${mouth(look.mouth, fg)}</g>`;
  const hairBits = `<g transform="translate(${face.mouth[0]} ${face.mouth[1] + whiskerShift})">${whiskers(look.whiskers, whiskerFill, look.tone === 3 ? PAPER : line)}</g>`;
  return `
    ${coatBody(look.coat, coat)}
    ${hair.back ? `<path d="${hair.back}" fill="${hFill}" stroke="${line}" stroke-width="3"/>` : ''}
    ${look.hairInk === 1 && hair.back ? `<path d="${hair.back}" fill="url(#dot-ink)"/>` : ''}
    <path d="${face.earL}" fill="${skinFill(look.tone)}" stroke="${line}" stroke-width="3"/>
    <path d="${face.earR}" fill="${skinFill(look.tone)}" stroke="${line}" stroke-width="3"/>
    <path d="M146 236 L136 328 L188 328 L178 234 Z" fill="${skinFill(look.tone)}" stroke="${line}" stroke-width="3"/>
    <path d="${face.outline}" fill="${skinFill(look.tone)}" stroke="${line}" stroke-width="3.6"/>
    <clipPath id="${id}-skull"><path d="${face.outline}"/></clipPath>
    <g clip-path="url(#${id}-skull)">
      ${look.tone === 1 ? `<path d="${face.outline}" fill="url(#dot-blood)"/>` : ''}
      ${look.tone === 2 ? `<path d="${face.outline}" fill="url(#dot-blood-dense)"/>` : ''}
      ${look.tone === 3 ? `<path d="M132 124 C156 112, 196 116, 208 136 C184 128, 150 132, 132 124 Z M118 186 C108 208, 128 214, 142 202 C130 194, 122 190, 118 186 Z" fill="${PAPER}"/>` : ''}
      <path d="M178 118 C230 132, 248 190, 236 248 C210 220, 198 170, 176 146 Z" fill="url(#hatch)"/>
      <path d="M118 214 C146 246, 196 252, 214 220 C186 240, 150 238, 124 214 Z" fill="url(#half)"/>
      <path d="${face.hatch}" fill="none" stroke="${fg}" stroke-width="1.6" stroke-linecap="round"/>
      ${face.wrinkles ? `<path d="${face.wrinkles}" fill="none" stroke="${fg}" stroke-width="1.35" stroke-linecap="round"/>` : ''}
      ${look.hair === 5 ? baldMarks(fg) : ''}
    </g>
    ${look.hat ? `<g clip-path="url(#${id}-skull)"><path d="M92 146 H252 L228 176 H108 Z" fill="url(#half-fine)"/></g>` : ''}
    <path d="M200 348 L308 372 L314 452 L214 452 Z" fill="url(#hatch)"/>
    ${beard ? hairBits : ''}
    ${features}
    ${mouthEl}
    ${beard ? '' : hairBits}
    ${look.whiskers === 4 ? `<path d="M${face.mouth[0] - 18} ${face.mouth[1] - 6} H${face.mouth[0] + 20}" stroke="${hFill}" stroke-width="4" stroke-linecap="round"/>` : ''}
    ${hair.front ? `<path d="${hair.front}" fill="${hFill}" stroke="${line}" stroke-width="3"/>` : ''}
    ${look.hairInk === 0 && hair.front ? `<path d="M140 124 C160 116, 190 118, 206 130" fill="none" stroke="${PAPER}" stroke-width="2"/>` : ''}
    ${hat(look.hat, band)}
    ${extraMark(look.extra, face, fg, band)}
    <path d="M150 300 L128 352 L192 352 Z" fill="${PAPER}" stroke="${line}" stroke-width="2"/>
    <path d="M154 308 L166 308 L174 368 L160 380 L146 368 Z" fill="${band === PAPER ? INK : band}" stroke="${line}" stroke-width="2"/>
  `;
}

export function portrait(look, opts = {}) {
  const id = opts.id || 'portrait';
  const label = opts.label || look.name || 'Detective';
  const pe = opts.passive ? 'pointer-events="none"' : '';
  return `<svg class="portrait" ${pe} viewBox="0 0 320 460" role="img" aria-label="${esc(label)}">${portraitInner(look, id)}</svg>`;
}

const CROPS = {
  face: '95 95 145 175',
  tone: '90 100 150 190',
  brows: '100 120 140 70',
  eyes: '100 140 140 60',
  nose: '120 155 90 90',
  mouth: '110 185 110 70',
  hair: '70 50 190 150',
  hairInk: '70 55 190 140',
  whiskers: '100 185 130 80',
  hat: '55 48 220 130',
  coat: '8 290 304 170',
  coatInk: '110 290 110 160',
  extra: '70 130 190 120',
};

export function optionGlyph(part, index, base) {
  const look = { ...(base || DEFAULT_LOOK), [part]: index };
  if (part === 'face') {
    look.hat = 0;
    look.extra = 0;
    look.whiskers = 0;
    look.coat = 3;
    look.coatInk = 3;
  }
  const crop = CROPS[part] || '60 60 200 240';
  return `<svg viewBox="${crop}">${portraitInner(look, `opt-${part}-${index}`)}</svg>`;
}

export const PART_ROWS = [
  ['face', 'FACE', 8],
  ['tone', 'TONE', 4],
  ['brows', 'BROWS', 4],
  ['eyes', 'EYES', 5],
  ['nose', 'NOSE', 4],
  ['mouth', 'MOUTH', 3],
  ['hair', 'HAIR', 6],
  ['hairInk', 'HAIR INK', 4],
  ['whiskers', 'WHISKERS', 5],
  ['hat', 'HAT', 5],
  ['coat', 'COAT', 4],
  ['coatInk', 'COAT INK', 4],
  ['extra', 'EXTRA', 8],
];
