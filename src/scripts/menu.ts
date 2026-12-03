/**
 * Mobile menu (≤860px). Toggles `hidden` on #mobile-menu and keeps `aria-expanded`
 * in sync. While open: page scroll is locked, Tab cycles between the toggle button and
 * the menu links, Esc closes, and focus goes back to the toggle.
 */
import { lockScroll, unlockScroll } from './scroll-lock';
import { scrollToTarget } from './smooth-scroll';

export function initMenu(): void {
  const btn = document.querySelector<HTMLButtonElement>('.nav__menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  const links = () => Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[href]'));
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';

  const setOpen = (open: boolean, returnFocus = true) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', (open ? btn.dataset.labelClose : btn.dataset.labelOpen) ?? '');
    if (menu.hidden === !open) return;
    menu.hidden = !open;
    if (open) lockScroll();
    else unlockScroll();
    if (open) links()[0]?.focus();
    else if (returnFocus) btn.focus();
  };

  btn.addEventListener('click', () => setOpen(!isOpen()));

  // Links and the backdrop close the menu. In-page links scroll *after* the lock is
  // released (Lenis ignores scrollTo while stopped); other links navigate normally.
  menu.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (!target?.closest('[data-menu-close]')) return;
    setOpen(false, false);

    const hash = target.closest('a')?.getAttribute('href') ?? '';
    const section = hash.startsWith('#') ? document.getElementById(hash.slice(1)) : null;
    if (!section) return;
    e.preventDefault();
    scrollToTarget(section);
    history.replaceState(null, '', hash);
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key !== 'Tab') return;
    const ring: HTMLElement[] = [btn, ...links()];
    const first = ring[0];
    const lastEl = ring[ring.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      lastEl?.focus();
    } else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault();
      first?.focus();
    }
  });

  // Growing past the breakpoint while open would leave the page locked.
  window.matchMedia('(min-width: 861px)').addEventListener('change', (mq) => {
    if (mq.matches && isOpen()) setOpen(false, false);
  });
}
