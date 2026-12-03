/**
 * Section slide-over transitions for <main data-slides>.
 * Every section is `position: sticky` (global.css). This script:
 *   - sets --stick-top = min(0, viewport − height): a section taller than the screen pins
 *     only once its *bottom* reaches the bottom edge, so all of its content gets read first;
 *   - sets --cover (0 → 1) on each section as the next one slides up over it
 *     (0 when the next section's top is at the bottom of the screen, 1 when it reaches the top).
 * CSS maps --cover to scale / drift / dim; the hero also uses it for its exit.
 * Heights change (Show more, accordions, <details>), so a ResizeObserver re-measures.
 */
import { onScroll } from './scroll-bus';

export function initSlides(): void {
  const main = document.querySelector<HTMLElement>('[data-slides]');
  if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const slides = Array.from(main.children).filter((el): el is HTMLElement => el.tagName === 'SECTION');
  if (slides.length < 2) return;

  // Layout geometry, measured without transforms. getBoundingClientRect() can't be used
  // for progress: it includes each section's own scale/drift, so a receding section never
  // reports reaching the top and the one beneath it would never count as fully covered.
  let naturals: number[] = [];
  let sticks: number[] = [];

  const measure = () => {
    const vh = window.innerHeight;
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    let y = mainTop;
    let child = main.firstElementChild as HTMLElement | null;
    const starts = new Map<HTMLElement, number>();
    while (child) {
      starts.set(child, y);
      y += child.offsetHeight;
      child = child.nextElementSibling as HTMLElement | null;
    }
    naturals = slides.map((s) => starts.get(s) ?? 0);
    sticks = slides.map((s) => Math.min(0, vh - s.offsetHeight));
    slides.forEach((s, i) => s.style.setProperty('--stick-top', `${sticks[i]}px`));
    frame();
  };

  const frame = () => {
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    slides.forEach((s, i) => {
      const next = slides[i + 1];
      if (!next) return;
      // Where the next section's top sits in the viewport: scrolling naturally, or pinned.
      const top = Math.max((naturals[i + 1] ?? 0) - scrollY, sticks[i + 1] ?? 0);
      const p = Math.min(1, Math.max(0, (vh - top) / vh));
      s.style.setProperty('--cover', p.toFixed(4));
      // Promote to its own layer only while it's actually moving.
      s.classList.toggle('is-covering', p > 0 && p < 1);
      // Fully covered: stop painting it. Keeps older sections from peeking through the
      // side gutters of the one currently receding, and saves paint work.
      s.classList.toggle('is-covered', p >= 1);
    });
  };

  onScroll(frame);
  window.addEventListener('resize', measure);
  const ro = new ResizeObserver(measure);
  slides.forEach((s) => ro.observe(s));
  measure();
}

/**
 * Document Y of an element ignoring sticky offsets. A pinned section's live rect reports
 * where it is *stuck*, not where it starts, so anchors use the sum of the sections before it.
 */
export function naturalTop(el: HTMLElement): number {
  const parent = el.parentElement;
  if (parent?.hasAttribute('data-slides')) {
    let y = parent.getBoundingClientRect().top + window.scrollY;
    for (const sib of Array.from(parent.children)) {
      if (sib === el) break;
      y += (sib as HTMLElement).offsetHeight;
    }
    return y;
  }
  const section = el.closest<HTMLElement>('[data-slides] > section');
  if (section && section !== el) {
    // Element inside a section: section start + offset within it.
    return naturalTop(section) + (el.getBoundingClientRect().top - section.getBoundingClientRect().top);
  }
  return el.getBoundingClientRect().top + window.scrollY;
}
