/** Strip outer &lt;svg&gt; wrapper from a raw SVG import. Art inside is unchanged. */
export function stripSvgShell(raw) {
  return raw.replace(/^[\s\S]*?<svg[^>]*>/i, '').replace(/<\/svg>\s*$/i, '');
}