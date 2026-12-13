/**
 * One scroll subscription for every scroll-linked script (slides, Experience timeline, nav).
 *
 * Why: Lenis moves the page inside its own requestAnimationFrame callback. A plain
 * `scroll` listener only fires on the *next* frame, so anything positioned from it
 * trails the scroll by one frame, which shows up as jitter on pinned sections.
 * Lenis' own 'scroll' event fires right after it sets the position, in the same frame,
 * so handlers bound through bindLenis() stay perfectly in sync.
 * Without Lenis (reduced motion), native scroll events are batched into one rAF.
 */
type Handler = () => void;

interface ScrollSource {
  on(event: 'scroll', cb: () => void): unknown;
}

const handlers = new Set<Handler>();
let queued = false;

const run = () => {
  queued = false;
  handlers.forEach((h) => h());
};

// Native scrolling (keyboard, scrollbar, no Lenis): batched to one call per frame.
window.addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(run);
  },
  { passive: true },
);

export function onScroll(handler: Handler): void {
  handlers.add(handler);
}

/** Called once by smooth-scroll.ts when Lenis starts. */
export function bindLenis(lenis: ScrollSource): void {
  lenis.on('scroll', run);
}
