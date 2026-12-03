/**
 * Scroll-reveal fallback. Browsers that support `animation-timeline: view()` get the
 * CSS scroll-driven version from global.css and this module does nothing. Others
 * (Safari, Firefox) get `html.io-reveal` + an IntersectionObserver that adds `.is-visible`.
 * Content stays visible when JS is off, since the hidden state needs `html.io-reveal`.
 */
const SELECTOR = '.reveal';

export function initReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollDriven = CSS.supports('animation-timeline: view()');
  if (reduced || scrollDriven || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  const observe = (scope: ParentNode) => {
    scope.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (!el.classList.contains('is-visible')) io.observe(el);
    });
  };

  // Anything already on screen at load is revealed right away (no flash of hidden content).
  const vh = window.innerHeight;
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('is-visible');
  });

  root.classList.add('io-reveal');
  observe(document);

  // Cards that appear later (filters / "Show more") get observed too.
  document.addEventListener('reveal:refresh', (e) => {
    const target = e.target instanceof Element ? e.target : document;
    observe(target);
  });
}
