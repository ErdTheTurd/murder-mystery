import { BLOOD, INK, PAPER, SODIUM } from '../palette.js';

function frame(inner) {
  return `<svg class="close-svg" viewBox="0 0 320 200">
    <path d="M6 8 H312 L308 192 H10 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M8 10 H310" fill="none" stroke="${BLOOD}" stroke-width="1.2" transform="translate(1.2 -1)"/>
    ${inner}
  </svg>`;
}

const ART = {
  body: () => frame(`
    <path d="M70 150 C60 90, 110 40, 170 48 C230 36, 280 80, 268 140 C250 170, 120 176, 70 150 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M150 70 C190 60, 230 78, 236 110" fill="none" stroke="${INK}" stroke-width="5"/>
    <path d="M118 108 C140 98, 168 102, 172 114" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M188 150 C200 168, 230 166, 236 150" fill="${INK}"/>
    <path d="M90 78 C80 40, 250 30, 270 90" fill="none" stroke="${INK}" stroke-width="7"/>
    <path d="M78 96 h28 v32 h-28 Z" fill="${INK}"/>
    <path d="M248 90 h28 v32 h-28 Z" fill="${INK}"/>
    <path d="M40 168 C80 150, 140 176, 120 190 C70 198, 30 184, 40 168 Z" fill="${BLOOD}"/>
  `),
  broadcast: () => frame(`
    <path d="M36 36 L250 28 L268 170 L28 178 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M58 58 C90 48, 150 52, 160 90 C150 130, 80 136, 58 108 Z" fill="${INK}"/>
    <circle cx="78" cy="78" r="3" fill="${PAPER}"/><circle cx="96" cy="74" r="2.4" fill="${PAPER}"/>
    <circle cx="112" cy="80" r="3" fill="${PAPER}"/><circle cx="88" cy="96" r="2.6" fill="${PAPER}"/>
    <circle cx="108" cy="100" r="3" fill="${PAPER}"/><circle cx="128" cy="92" r="2.2" fill="${PAPER}"/>
    <circle cx="210" cy="90" r="28" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M210 90 L230 72" stroke="${INK}" stroke-width="2"/>
    <circle cx="210" cy="90" r="3" fill="${BLOOD}"/>
    <path d="M250 40 H300 V70 H246 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <text class="tiny" x="258" y="60">11:12</text>
  `),
  notepad: () => frame(`
    <path d="M70 24 L250 40 L236 180 L48 160 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M80 58 H200 M78 74 H190 M82 90 H210 M76 106 H180" stroke="${INK}" stroke-width="1.3"/>
    <text class="tiny" x="86" y="132" fill="${BLOOD}">MARROW</text>
    <text class="tiny" x="86" y="152">S.V.</text>
    <path d="M230 30 L268 120 L250 128 L214 40 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
  `),
  iron: () => frame(`
    <path d="M40 120 L150 78 L176 110 L70 156 Z" fill="${INK}"/>
    <path d="M150 86 L168 78 L186 100 L168 112 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M168 100 C220 80, 270 110, 290 90" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M176 96 C200 70, 230 120, 250 100" fill="none" stroke="${INK}" stroke-width="1.4"/>
  `),
  matchbook: () => frame(`
    <path d="M90 30 H210 L206 160 H86 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M90 30 H210 V58 H88 Z" fill="${INK}"/>
    <path d="M104 120 H196 V142 H104 Z" fill="${BLOOD}"/>
    <text class="tiny" x="148" y="100" text-anchor="middle">ADA</text>
  `),
  tube: () => frame(`
    <path d="M120 30 H170 L184 150 H108 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M126 48 H164 L170 90 H120 Z" fill="${SODIUM}"/>
    <path d="M130 70 H158 M128 86 H160" stroke="${INK}" stroke-width="1.5"/>
    <path d="M108 150 H184 V168 H108 Z" fill="${INK}"/>
    <text class="tiny" x="200" y="80">I.M.</text>
  `),
  smear: () => frame(`
    <path d="M20 40 H300 V170 H20 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M20 70 H300 M20 100 H300 M20 130 H300" stroke="${INK}" stroke-width="1.2"/>
    <path d="M70 60 C110 40, 180 90, 160 130 C120 160, 60 120, 70 60 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <path d="M100 80 C130 70, 150 100, 140 120" fill="none" stroke="${INK}" stroke-width="1"/>
  `),
  shortwave: () => frame(`
    <path d="M40 50 L250 40 L270 150 L30 160 Z" fill="${INK}"/>
    <path d="M70 70 H160 V110 H70 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <path d="M180 78 h40 M180 92 h30 M180 106 h36" stroke="${SODIUM}" stroke-width="3"/>
    <text class="tiny" x="82" y="96">S.V.</text>
  `),
  nail: () => frame(`
    <path d="M30 30 H290 V170 H30 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M40 40 L80 160 M70 36 L40 150 M120 44 L90 168" stroke="${INK}" stroke-width="1"/>
    <path d="M150 50 L210 70" stroke="${INK}" stroke-width="4"/>
    <circle cx="148" cy="48" r="6" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M200 60 L250 110" stroke="${BLOOD}" stroke-width="2"/>
  `),
  tramcard: () => frame(`
    <path d="M70 36 H250 L240 170 H60 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M80 60 H220 M80 80 H200 M80 100 H210" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="190" cy="130" r="14" fill="none" stroke="${INK}" stroke-width="3"/>
    <text class="tiny" x="86" y="140">9:14</text>
  `),
  lamps: () => frame(`
    <path d="M110 40 H200 L214 150 H96 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M110 40 H200 V70 H108 Z" fill="${INK}"/>
    <text class="tiny on-paper" x="155" y="60" text-anchor="middle">LAMP</text>
    <path d="M130 100 H180" stroke="${INK}" stroke-width="2"/>
  `),
  boots: () => frame(`
    <path d="M40 80 L90 40 L130 70 L150 150 L40 160 Z" fill="${INK}"/>
    <path d="M160 70 L220 46 L270 90 L250 160 L150 150 Z" fill="${INK}"/>
    <path d="M50 130 H140 M170 120 H250" stroke="${SODIUM}" stroke-width="6"/>
  `),
  ledger: () => frame(`
    <path d="M40 30 H270 V175 H40 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M40 30 H80 V175 H40 Z" fill="${BLOOD}"/>
    <path d="M100 55 H240 M100 75 H220 M100 95 H245 M100 115 H200" stroke="${INK}" stroke-width="1.4"/>
    <text class="tiny" x="100" y="150">leave him be</text>
  `),
  wallclock: () => frame(`
    <circle cx="150" cy="100" r="70" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
    <path d="M150 100 L150 55" stroke="${INK}" stroke-width="4"/>
    <path d="M150 100 L190 120" stroke="${BLOOD}" stroke-width="3"/>
  `),
  manifests: () => frame(`
    <path d="M30 40 H200 V170 H30 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M50 50 H230 V150 H70 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M80 70 H210 M80 88 H190 M80 106 H200" stroke="${INK}" stroke-width="1.3"/>
    <path d="M150 100 L190 130" stroke="${BLOOD}" stroke-width="2"/>
  `),
  julescoat: () => frame(`
    <path d="M90 20 L210 30 L230 180 L70 170 Z" fill="${INK}"/>
    <path d="M130 70 H170 L180 120 H120 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <path d="M128 90 H168" stroke="${INK}" stroke-width="1"/>
  `),
  glove: () => frame(`
    <path d="M90 70 C70 40, 120 20, 140 50 L150 30 C170 10, 200 30, 180 60 L200 40 C230 20, 250 60, 210 80 L230 150 H100 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M100 140 H220" stroke="${SODIUM}" stroke-width="12"/>
    <path d="M130 70 V120" stroke="${INK}" stroke-width="2"/>
  `),
  casegap: () => frame(`
    <path d="M40 50 H280 V160 H40 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M40 50 H280 V78 H40 Z" fill="${INK}"/>
    <circle cx="90" cy="115" r="16" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="140" cy="115" r="16" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <circle cx="190" cy="115" r="16" fill="none" stroke="${BLOOD}" stroke-width="3"/>
  `),
  sax: () => frame(`
    <path d="M150 20 C90 40, 80 110, 120 140 C90 180, 130 190, 160 160 C180 110, 170 50, 200 30 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <circle cx="130" cy="90" r="4" fill="${INK}"/>
    <circle cx="145" cy="115" r="3" fill="${INK}"/>
  `),
  ivowindow: () => frame(`
    <path d="M30 20 H290 V180 H30 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <path d="M150 20 V180 M30 100 H290" stroke="${INK}" stroke-width="4"/>
    <path d="M40 150 C100 120, 180 140, 250 110" fill="none" stroke="${INK}" stroke-width="3"/>
  `),
  tar: () => frame(`
    <path d="M20 40 H300 V170 H20 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M60 70 C120 40, 220 60, 250 120 C180 160, 70 150, 60 70 Z" fill="${INK}"/>
    <path d="M140 90 L170 130 L150 140 Z" fill="${PAPER}"/>
  `),
  stub: () => frame(`
    <path d="M40 120 C80 100, 200 90, 260 130 C200 150, 80 150, 40 120 Z" fill="${INK}"/>
    <path d="M150 80 L210 60" stroke="${SODIUM}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="214" cy="58" r="6" fill="${INK}"/>
    <path d="M120 140 C140 155, 180 150, 170 136" fill="none" stroke="${INK}" stroke-width="2"/>
  `),
  roofdoor: () => frame(`
    <path d="M90 20 H230 L240 180 H80 Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>
    <circle cx="200" cy="100" r="6" fill="${INK}"/>
    <path d="M40 40 L90 70 M30 90 H80" stroke="${INK}" stroke-width="2"/>
  `),
  boiler: () => frame(`
    <path d="M70 30 H230 V160 H70 Z" fill="${INK}"/>
    <path d="M86 48 H214 V130 H86 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <circle cx="150" cy="88" r="24" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M150 88 L166 74" stroke="${BLOOD}" stroke-width="3"/>
  `),
  keyash: () => frame(`
    <path d="M30 80 C80 40, 200 50, 280 100 C220 160, 60 170, 30 80 Z" fill="${INK}"/>
    <path d="M120 90 L200 70 L210 84 L150 100 L156 120 H140 L146 100 Z" fill="${SODIUM}" stroke="${INK}" stroke-width="2"/>
    <circle cx="118" cy="92" r="10" fill="none" stroke="${INK}" stroke-width="3"/>
  `),
  bramtrace: () => frame(`
    <circle cx="140" cy="90" r="50" fill="${SODIUM}" stroke="${INK}" stroke-width="4"/>
    <circle cx="140" cy="90" r="34" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <text class="tiny" x="140" y="96" text-anchor="middle">NIGHT</text>
    <path d="M200 40 L270 150" stroke="${PAPER}" stroke-width="16"/>
    <path d="M200 40 L270 150" stroke="${INK}" stroke-width="2"/>
    <text class="tiny" x="210" y="100">she came</text>
  `),
  timetable: () => frame(`
    <path d="M80 20 H200 V180 H80 Z" fill="${INK}"/>
    <path d="M100 40 H250 V150 H100 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <text class="sign" x="175" y="100" text-anchor="middle">1:10</text>
  `),
  motorman: () => frame(`
    <path d="M60 40 L250 30 L240 160 L50 150 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <text class="tiny" x="80" y="80">10:52</text>
    <text class="tiny" x="80" y="104">dark coat</text>
    <text class="tiny" x="80" y="128">roof door</text>
  `),
  punchclock: () => frame(`
    <path d="M70 30 H240 V170 H70 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M90 55 H220 V100 H90 Z" fill="${INK}"/>
    <path d="M120 120 H190" stroke="${INK}" stroke-width="6"/>
    <circle cx="150" cy="78" r="8" fill="${SODIUM}"/>
    <text class="tiny" x="96" y="150">O. FEN</text>
  `),
  bram: () => frame(`
    <path d="M80 40 C40 80, 50 160, 110 170 C160 180, 230 140, 220 80 C210 30, 130 20, 80 40 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>
    <path d="M110 80 C130 70, 160 74, 166 90" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M100 50 C140 20, 200 30, 210 60" fill="${SODIUM}" stroke="${INK}" stroke-width="3"/>
    <text class="tiny" x="40" y="30">BRAM</text>
  `),
};

export function closeupSvg(id) {
  const draw = ART[id];
  if (draw) return draw();
  return frame(`<path d="M40 100 H280" stroke="${INK}" stroke-width="2"/>`);
}
