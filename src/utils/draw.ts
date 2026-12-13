/**
 * Prepares inline SVG markup for the draw-in effect (global.css `[data-draw]`), at build time.
 * - Stroked <path>/<rect>/<circle>/<line>/<polyline> get pathLength="1", a `dp` class and a
 *   stagger index (--dn), so CSS can animate stroke-dashoffset 1 → 0 on any shape length.
 *   CSS targets the `dp` class, NOT the [pathLength] attribute: SVG attribute names are
 *   case-sensitive and Chrome doesn't restyle descendants matched by a camelCase attribute
 *   selector when an ancestor's class changes, which left the art stuck invisible.
 * - Shapes that already use dashes (.flow, .typing, stroke-dasharray) keep their own look.
 * - Fill-only shapes (stroke="none") and <text> get .draw-fade and fade in after the lines.
 */
const SKIP_CLASS = /class="[^"]*\b(?:flow|typing)\b/;

function addClass(attrs: string, cls: string): string {
  return /class="/.test(attrs) ? attrs.replace(/class="/, `class="${cls} `) : `${attrs} class="${cls}"`;
}

export function withDraw(svg: string): string {
  let n = 0;
  return svg
    .replace(/<(path|rect|circle|line|polyline)\b([^>]*?)(\s*\/?)>/g, (match, tag: string, attrs: string, end: string) => {
      if (SKIP_CLASS.test(attrs) || /stroke-dasharray/.test(attrs)) return match;
      if (/stroke="none"/.test(attrs)) return `<${tag}${addClass(attrs, 'draw-fade')}${end}>`;
      const stagger = /style="/.test(attrs) ? '' : ` style="--dn:${n}"`;
      n += 1;
      return `<${tag}${addClass(attrs, 'dp')} pathLength="1"${stagger}${end}>`;
    })
    .replace(/<text\b([^>]*)>/g, (_m, attrs: string) => `<text${addClass(attrs, 'draw-fade')}>`);
}
