import { BLOOD, INK } from '../palette.js';

export function defs() {
  return `<svg class="sprite-defs" width="0" height="0" aria-hidden="true">
    <defs>
      <pattern id="half" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1.3" cy="1.3" r="1.15" fill="${INK}"/>
      </pattern>
      <pattern id="half-fine" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="0.8" cy="0.8" r="0.55" fill="${INK}"/>
      </pattern>
      <pattern id="half-loose" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="1.4" cy="1.6" r="0.85" fill="${INK}"/>
      </pattern>
      <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="${INK}" stroke-width="1.15"/>
      </pattern>
      <pattern id="hatch-wide" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="${INK}" stroke-width="1.3"/>
      </pattern>
      <pattern id="dot-blood" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.4" r="0.95" fill="${BLOOD}"/>
      </pattern>
      <pattern id="dot-blood-dense" width="4.2" height="4.2" patternUnits="userSpaceOnUse">
        <circle cx="1.3" cy="1.2" r="1.2" fill="${BLOOD}"/>
      </pattern>
      <pattern id="dot-ink" width="5" height="5" patternUnits="userSpaceOnUse">
        <circle cx="1.1" cy="1.2" r="0.85" fill="${INK}"/>
      </pattern>
      <pattern id="grain" width="90" height="90" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="14" r="0.7" fill="${INK}"/>
        <circle cx="28" cy="8" r="0.4" fill="${INK}"/>
        <circle cx="47" cy="22" r="0.6" fill="${INK}"/>
        <circle cx="71" cy="11" r="0.45" fill="${INK}"/>
        <circle cx="18" cy="41" r="0.5" fill="${INK}"/>
        <circle cx="55" cy="48" r="0.8" fill="${INK}"/>
        <circle cx="82" cy="36" r="0.35" fill="${INK}"/>
        <circle cx="33" cy="67" r="0.55" fill="${INK}"/>
        <circle cx="64" cy="74" r="0.4" fill="${INK}"/>
        <circle cx="12" cy="78" r="0.65" fill="${INK}"/>
        <path d="M44 12 l7 1 M70 58 l5 -1" stroke="${INK}" stroke-width="0.6"/>
      </pattern>
    </defs>
  </svg>`;
}
