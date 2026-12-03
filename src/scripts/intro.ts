/**
 * Releases the hero intro (see "Hero intro gate" in global.css) once the things that would
 * change its layout are ready: the two heading fonts and the hero photo. Never waits longer
 * than MAX_WAIT_MS, and the <head> script has its own, longer, safety timer.
 */
const MAX_WAIT_MS = 1800;

export function initIntro(): void {
  const root = document.documentElement;
  if (root.classList.contains('intro-ready')) return;

  const fonts = document.fonts
    ? Promise.all([
        document.fonts.load('700 64px "Plus Jakarta Sans"'),
        document.fonts.load('800 64px "Plus Jakarta Sans"'),
      ]).catch(() => undefined)
    : Promise.resolve();

  const img = document.querySelector<HTMLImageElement>('.hero__img');
  const photo = img ? img.decode().catch(() => undefined) : Promise.resolve();

  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT_MS));
  Promise.race([Promise.all([fonts, photo]), timeout]).then(() => {
    // One frame so the first paint is the held state, then release.
    requestAnimationFrame(() => root.classList.add('intro-ready'));
  });
}
