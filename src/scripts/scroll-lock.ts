/**
 * One place to lock page scrolling (mobile menu, project modal). Stops Lenis as well,
 * otherwise wheel input would keep moving the page behind an overlay.
 * Ref-counted so the menu and modal can't unlock each other by accident.
 */
import { getLenis } from './smooth-scroll';

let locks = 0;

export function lockScroll(): void {
  locks += 1;
  if (locks > 1) return;
  document.body.classList.add('is-locked');
  getLenis()?.stop();
}

export function unlockScroll(): void {
  if (locks === 0) return;
  locks -= 1;
  if (locks > 0) return;
  document.body.classList.remove('is-locked');
  getLenis()?.start();
}
