/**
 * Shared photo viewer (<dialog id="photo-lightbox">, components/ui/Lightbox.astro).
 *
 * Triggers are any [data-lightbox] element:
 *   - single photo: data-full (large image URL) + data-caption
 *   - a set: the trigger sits inside [data-lightbox-set='[{"src","caption"}, …]'] and carries
 *     data-index; the arrows and ←/→ keys then step through that set
 * Esc / backdrop / close button close it. Page scroll (and Lenis) are locked while it's open,
 * and focus returns to the thumbnail that opened it.
 */
import { lockScroll, unlockScroll } from './scroll-lock';

interface Photo {
  src: string;
  caption: string;
}

export function initLightbox(): void {
  const dialog = document.getElementById('photo-lightbox');
  if (!(dialog instanceof HTMLDialogElement)) return;
  // Set up once, even if this module runs again (dev hot reload): two click listeners
  // would lock the page scroll twice per open and leave it locked after closing.
  if (dialog.dataset.ready) return;
  dialog.dataset.ready = 'true';

  const img = dialog.querySelector<HTMLImageElement>('.lb__img');
  const caption = dialog.querySelector<HTMLElement>('.lb__cap-text');
  const count = dialog.querySelector<HTMLElement>('.lb__count');
  const prev = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  if (!img) return;

  let photos: Photo[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;
  let downOnBackdrop = false;
  let locked = false; // whether *this viewer* currently holds a scroll lock

  const show = (i: number) => {
    index = (i + photos.length) % photos.length;
    const photo = photos[index];
    if (!photo) return;
    img.src = photo.src;
    img.alt = photo.caption;
    if (caption) caption.textContent = photo.caption;
    const many = photos.length > 1;
    if (count) count.textContent = many ? `${index + 1} / ${photos.length}` : '';
    if (prev) prev.hidden = !many;
    if (next) next.hidden = !many;
  };

  const readSet = (trigger: HTMLElement): Photo[] => {
    const group = trigger.closest<HTMLElement>('[data-lightbox-set]');
    if (!group) return [{ src: trigger.dataset.full ?? '', caption: trigger.dataset.caption ?? '' }];
    try {
      const parsed: unknown = JSON.parse(group.dataset.lightboxSet ?? '[]');
      return Array.isArray(parsed) ? (parsed as Photo[]) : [];
    } catch {
      return [];
    }
  };

  document.addEventListener('click', (e) => {
    const trigger = (e.target as Element | null)?.closest<HTMLElement>('[data-lightbox]');
    if (!trigger) return;
    photos = readSet(trigger).filter((p) => p.src);
    if (photos.length === 0) return;
    opener = trigger;
    show(Number(trigger.dataset.index ?? 0));
    if (!locked) {
      lockScroll();
      locked = true;
    }
    if (!dialog.open) dialog.showModal();
  });

  prev?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));

  dialog.addEventListener('keydown', (e) => {
    if (photos.length < 2) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });

  // A press that starts inside the photo and ends on the backdrop must not close it.
  dialog.addEventListener('pointerdown', (e) => {
    downOnBackdrop = e.target === dialog;
  });
  dialog.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if ((target === dialog && downOnBackdrop) || target?.closest('[data-lightbox-close]')) dialog.close();
  });

  // `close` is dispatched asynchronously: if the viewer was reopened in the meantime, leave
  // the new photo and lock alone.
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    if (locked) {
      unlockScroll();
      locked = false;
    }
    opener?.focus({ preventScroll: true });
    opener = null;
    img.removeAttribute('src');
  });
}
