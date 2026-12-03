/**
 * "Copy email" buttons ([data-copy]). Writes to the clipboard, shows the "Copied!" label
 * for 2s and announces it through the nearby aria-live region. If the Clipboard API is
 * unavailable (insecure context, old browser) it falls back to opening the mail client.
 */
const RESET_MS = 2000;

export function initClipboard(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = btn.querySelector<HTMLElement>('.copy-btn__label');
    const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
    let timer: number | undefined;

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy ?? '';
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.location.href = `mailto:${value}`;
        return;
      }
      const done = btn.dataset.labelDone ?? '';
      if (label) label.textContent = done;
      if (status) status.textContent = done;
      btn.classList.add('is-copied');

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (label) label.textContent = btn.dataset.label ?? '';
        if (status) status.textContent = '';
        btn.classList.remove('is-copied');
      }, RESET_MS);
    });
  });
}
