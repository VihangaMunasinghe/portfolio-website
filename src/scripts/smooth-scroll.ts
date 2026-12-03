/**
 * Lenis smooth scrolling. Lenis drives the real window scroll position, so CSS
 * scroll-driven animations, IntersectionObservers and `scroll` listeners keep working.
 * Skipped for prefers-reduced-motion (native scroll; sections aren't pinned then either).
 *
 * In-page anchors are handled here, not by Lenis: pinned (sticky) sections report their
 * stuck position, so we scroll to their natural position via naturalTop().
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { naturalTop } from './slides';
import { bindLenis } from './scroll-bus';

let lenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenis;
}

/** Scroll to an in-page target (smoothly when Lenis runs) and move focus there. */
export function scrollToTarget(target: HTMLElement): void {
  const y = target.id === 'top' ? 0 : naturalTop(target);
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

export function initSmoothScroll(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!lenis && !reduced) {
    lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      // Let scrollable children (the modal panel) scroll natively.
      allowNestedScroll: true,
    });
    bindLenis(lenis);
  }

  // Same-page hash links. The mobile menu handles its own links (it must unlock first).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.closest('#mobile-menu')) return;
    const hash = link.getAttribute('href') ?? '';
    const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
    history.replaceState(null, '', hash);
  });
}
