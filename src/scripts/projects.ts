/**
 * Works section behaviour:
 * - Filters: aria-pressed pills; cards outside the filter get `.is-filtered`.
 * - Show more: among the *visible* cards, index ≥ 6 gets `.is-extra` (desktop) and ≥ 3 gets
 *   `.is-extra-m` (mobile). CSS picks the right one per breakpoint, so resizing needs no JS.
 * - Modal: native <dialog>. Card links open it (plain left-click only); prev/next cycle
 *   through all projects; Esc / backdrop / X close it; focus returns to the opening card.
 */
import { sections } from '../data/sections';
import { lockScroll, unlockScroll } from './scroll-lock';
import { replayDraw } from './motion';

export function initProjects(): void {
  const section = document.getElementById('works');
  const dialog = document.getElementById('project-modal');
  if (!section || !(dialog instanceof HTMLDialogElement)) return;

  initGrid(section);
  initModal(section, dialog);
}

function initGrid(section: HTMLElement): void {
  const limitD = Number(section.dataset.visibleDesktop ?? 6);
  const limitM = Number(section.dataset.visibleMobile ?? 3);
  const filters = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(section.querySelectorAll<HTMLElement>('.card-item'));
  const moreBtn = section.querySelector<HTMLButtonElement>('.more-btn');
  const lblD = moreBtn?.querySelector<HTMLElement>('.lbl-d');
  const lblM = moreBtn?.querySelector<HTMLElement>('.lbl-m');
  const status = section.querySelector<HTMLElement>('[data-works-status]');
  const t = sections.works;

  let filter = 'all';
  let expanded = false;

  const render = (announce: boolean) => {
    const visible = items.filter((el) => filter === 'all' || (el.dataset.filters ?? '').split(' ').includes(filter));

    for (const el of items) el.classList.toggle('is-filtered', !visible.includes(el));
    visible.forEach((el, i) => {
      el.classList.toggle('is-extra', !expanded && i >= limitD);
      el.classList.toggle('is-extra-m', !expanded && i >= limitM);
    });

    const hiddenD = Math.max(0, visible.length - limitD);
    const hiddenM = Math.max(0, visible.length - limitM);
    if (moreBtn && lblD && lblM) {
      moreBtn.classList.toggle('show-d', hiddenD > 0);
      moreBtn.classList.toggle('show-m', hiddenM > 0);
      moreBtn.setAttribute('aria-expanded', String(expanded));
      lblD.textContent = expanded ? t.showLess : t.showMore(hiddenD);
      lblM.textContent = expanded ? t.showLess : t.showMore(hiddenM);
    }
    if (announce && status) status.textContent = t.results(visible.length);
  };

  for (const btn of filters) {
    btn.addEventListener('click', () => {
      filter = btn.dataset.filter ?? 'all';
      expanded = false;
      for (const b of filters) b.setAttribute('aria-pressed', String(b === btn));
      render(true);
    });
  }

  moreBtn?.addEventListener('click', () => {
    expanded = !expanded;
    render(false);
    // Collapsing can leave the button far below the viewport's content; bring it back.
    if (!expanded) moreBtn.scrollIntoView({ block: 'nearest' });
  });

  render(false);
}

function initModal(section: HTMLElement, dialog: HTMLDialogElement): void {
  const panels = Array.from(dialog.querySelectorAll<HTMLElement>('[data-modal-item]'));
  const scroller = dialog.querySelector<HTMLElement>('.m-panel');
  const n = panels.length;
  let current = -1;
  let opener: HTMLElement | null = null;

  const show = (index: number) => {
    current = ((index % n) + n) % n;
    panels.forEach((p, i) => (p.hidden = i !== current));
    const active = panels[current];
    replayDraw(active?.querySelector('[data-draw]'));
    const labelledBy = active?.getAttribute('aria-labelledby');
    if (labelledBy) dialog.setAttribute('aria-labelledby', labelledBy);
    scroller?.scrollTo({ top: 0 });
  };

  const open = (index: number, from: HTMLElement) => {
    opener = from;
    show(index);
    lockScroll();
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[data-modal-close]')?.focus();
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  // Plain left-clicks open the modal; modified clicks (new tab, etc.) follow the link.
  section.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('[data-open-project]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(Number(link.dataset.openProject), link);
  });

  // Only treat it as a backdrop click if the press also started on the backdrop
  // (dragging a text selection out of the panel must not close the modal).
  let downOnBackdrop = false;
  dialog.addEventListener('pointerdown', (e) => {
    downOnBackdrop = e.target === dialog;
  });

  dialog.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (!target) return;
    // The dialog element itself is the dimmed area around the panel.
    if ((target === dialog && downOnBackdrop) || target.closest('[data-modal-close]')) return close();

    const nav = target.closest('[data-modal-prev], [data-modal-next]');
    if (!nav) return;
    const isNext = nav.hasAttribute('data-modal-next');
    show(current + (isNext ? 1 : -1));
    // The clicked button belongs to the panel that just got hidden: move focus to its twin.
    // preventScroll keeps the new project scrolled to its top.
    panels[current]
      ?.querySelector<HTMLButtonElement>(isNext ? '[data-modal-next]' : '[data-modal-prev]')
      ?.focus({ preventScroll: true });
  });

  // Arrow keys step through projects when focus isn't in a text field.
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    show(current + (e.key === 'ArrowRight' ? 1 : -1));
    // If focus was inside the panel that just got hidden, park it on the close button.
    if (document.activeElement instanceof HTMLElement && document.activeElement.closest('[hidden]')) {
      dialog.querySelector<HTMLButtonElement>('[data-modal-close]')?.focus({ preventScroll: true });
    }
  });

  // Esc fires `cancel` then `close`; every close path ends here.
  dialog.addEventListener('close', () => {
    unlockScroll();
    opener?.focus({ preventScroll: true });
    opener = null;
  });
}
