/**
 * Experience timeline rail ([data-timeline] > [data-timeline-item]).
 * On every scroll frame (scripts/scroll-bus.ts, in sync with Lenis), per entry:
 *   --seg   px from this entry's ring to the next ring (the line between them)
 *   --fill  how much of that line is "scrolled past" (0 → 1): it fills down to a reading
 *           line at READ_LINE of the viewport height, like a progress line
 *   .is-reached once the entry has crossed the reading line: its ring lights up
 */
import { onScroll } from './scroll-bus';

/** Where, as a fraction of the viewport height, the timeline counts as "here". */
const READ_LINE = 0.62;

export function initTimeline(): void {
  document.querySelectorAll<HTMLElement>('[data-timeline]').forEach(setup);
}

function setup(list: HTMLElement): void {
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-timeline-item]'));
  if (items.length === 0) return;

  const frame = () => {
    const line = window.innerHeight * READ_LINE;
    items.forEach((li, i) => {
      const top = li.getBoundingClientRect().top;
      const next = items[i + 1];
      if (next) {
        const seg = next.getBoundingClientRect().top - top;
        li.style.setProperty('--seg', `${Math.max(0, seg).toFixed(1)}px`);
        li.style.setProperty('--fill', Math.min(1, Math.max(0, (line - top) / Math.max(1, seg))).toFixed(3));
      }
      li.classList.toggle('is-reached', top <= line);
    });
  };

  onScroll(frame);
  window.addEventListener('resize', frame);
  list.addEventListener('toggle', frame, true); // <details> opened / closed
  frame();
}
