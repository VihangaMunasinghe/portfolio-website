/**
 * One-shot "play when it enters the viewport" triggers, used in every browser
 * (the effects are CSS transitions, so they don't depend on scroll-timeline support):
 *   [data-split] → .is-in      (split-text rise, when ~15% is on screen)
 *   [data-draw]  → .is-drawn   (line-art traces itself, a little before it's on screen)
 * With reduced motion the CSS never hides anything, so we just mark everything done.
 */
interface Target {
  selector: string;
  cls: string;
  /** IntersectionObserver options. */
  rootMargin: string;
  threshold: number;
}

const TARGETS: Target[] = [
  { selector: '[data-split]', cls: 'is-in', rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
  // Line-art starts while it's still ~30% of a screen below the fold, so the drawing is
  // (almost) finished by the time it scrolls into view instead of playing in front of you.
  { selector: '[data-draw]', cls: 'is-drawn', rootMargin: '0px 0px 30% 0px', threshold: 0 },
];

export function initMotion(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canObserve = !reduced && 'IntersectionObserver' in window;

  for (const { selector, cls, rootMargin, threshold } of TARGETS) {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      // Elements opting out (e.g. the modal art, replayed manually) are skipped.
      (el) => el.dataset.motionManual === undefined,
    );

    if (!canObserve) {
      els.forEach((el) => el.classList.add(cls));
      continue;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(cls);
          io.unobserve(entry.target);
        }
      },
      { rootMargin, threshold },
    );
    els.forEach((el) => io.observe(el));
  }
}

/** Replay the draw-in on an element (modal art when a project is shown). */
export function replayDraw(el: Element | null | undefined): void {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el?.classList.add('is-drawn');
    return;
  }
  el.classList.remove('is-drawn');
  // Two frames: let the reset state paint before transitioning again.
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-drawn')));
}
