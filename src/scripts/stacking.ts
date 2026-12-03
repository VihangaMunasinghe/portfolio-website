/**
 * Sticky stacking cards ([data-stack] > [data-stack-item]).
 * On every scroll frame (scripts/scroll-bus.ts, in sync with Lenis):
 *   --p on each card's .row__card = how far the *next* card has slid over it (0 → 1).
 *   The last card has no successor, so its --p follows its own progress up the screen
 *   (which fills its timeline segment; the scale/dim are skipped for it).
 * On resize / <details> toggle: each card's sticky top is clamped so a card taller than
 * the viewport still scrolls fully into view before the next one covers it.
 */
import { onScroll } from './scroll-bus';

export function initStacking(): void {
  document.querySelectorAll<HTMLElement>('[data-stack]').forEach(setup);
}

function setup(list: HTMLElement): void {
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-stack-item]'));
  const cards = items.map((li) => li.querySelector<HTMLElement>('.row__card'));
  if (items.length === 0) return;

  let tops: number[] = [];

  const measure = () => {
    const vh = window.innerHeight;
    tops = items.map((li) => {
      li.style.removeProperty('--stack-top');
      const natural = parseFloat(getComputedStyle(li).top) || 0;
      const h = li.offsetHeight;
      // Tall card: stick lower than its top so its bottom edge reaches the screen first.
      const top = Math.min(natural, vh - h - 24);
      li.style.setProperty('--stack-top', `${top}px`);
      return top;
    });
    frame();
  };

  const frame = () => {
    const vh = window.innerHeight;
    items.forEach((li, i) => {
      const card = cards[i];
      if (!card) return;
      const rect = li.getBoundingClientRect();
      const next = items[i + 1];
      let p: number;
      if (next) {
        // 0 when the next card is a full card-height below; 1 when it reaches its own stop.
        const nextTop = next.getBoundingClientRect().top;
        const start = (tops[i] ?? 0) + rect.height;
        const end = tops[i + 1] ?? 0;
        p = (start - nextTop) / Math.max(1, start - end);
      } else {
        // Last card: 0 as it enters the lower screen, 1 once it reaches its sticky stop.
        const from = vh * 0.9;
        const to = tops[i] ?? 0;
        p = (from - rect.top) / Math.max(1, from - to);
      }
      p = Math.min(1, Math.max(0, p));
      card.style.setProperty('--p', p.toFixed(3));
    });
  };

  onScroll(frame);
  window.addEventListener('resize', measure);
  list.addEventListener('toggle', measure, true); // <details> opened / closed
  measure();
}
