/**
 * Smart header states, computed in one rAF-throttled scroll handler
 * (Lenis moves the real window scroll, so plain `scroll` events fire):
 *   is-scrolled → past the top: glass pill bar
 *   is-hidden   → scrolling down (past the hero); removed as soon as you scroll up
 *   is-light    → the section under the bar has data-nav-theme="light"
 *   aria-current="true" on the link whose section crosses the viewport's 40% line
 */
const SCROLLED_AT = 40;
const HIDE_AFTER = 480;
const DELTA = 6; // ignore tiny jitters

import { onScroll } from './scroll-bus';

export function initNav(): void {
  const nav = document.querySelector<HTMLElement>('.nav');
  const bar = nav?.querySelector<HTMLElement>('.nav__bar');
  if (!nav || !bar) return;

  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('[data-nav-target]'));
  const menuBtn = nav.querySelector<HTMLButtonElement>('.nav__menu-btn');

  let lastY = window.scrollY;
  let active = '';

  const update = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const menuOpen = menuBtn?.getAttribute('aria-expanded') === 'true';
    const focusInside = nav.contains(document.activeElement);

    nav.classList.toggle('is-scrolled', y > SCROLLED_AT);

    if (Math.abs(y - lastY) > DELTA) {
      const goingDown = y > lastY;
      // Never hide while the menu is open or a nav control has keyboard focus.
      nav.classList.toggle('is-hidden', goingDown && y > HIDE_AFTER && !menuOpen && !focusInside);
      lastY = y;
    }

    // Theme: whichever section sits under the middle of the bar's *resting* position
    // (its live rect is off-screen while hidden, and the theme must be right on return).
    const probe = parseFloat(getComputedStyle(nav).paddingTop) + bar.offsetHeight / 2;
    // findLast: with slide-over sections, the later (higher) one is what's actually visible.
    const under = sections.findLast((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= probe && r.bottom > probe;
    });
    nav.classList.toggle('is-light', under?.dataset.navTheme === 'light');

    // Active link: the section crossing 40% of the viewport.
    const line = vh * 0.4;
    const current = sections.findLast((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= line && r.bottom > line;
    });
    const id = current?.id ?? '';
    if (id !== active) {
      active = id;
      for (const link of links) {
        if (link.dataset.navTarget === id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  };

  onScroll(update);
  window.addEventListener('resize', update);
  // Tabbing into the bar brings it back.
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
  update();
}
