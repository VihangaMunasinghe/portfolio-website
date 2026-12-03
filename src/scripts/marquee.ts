/**
 * Slim ticker. Each [data-marquee-row] holds a track with two identical sets,
 * so translating by one set width loops seamlessly.
 *   x += dir * (speed + boost) * dt
 *   - speed: base px/s (data-speed); dir: the row's own direction (data-dir)
 *   - boost: a small, capped speed-up while scrolling, easing back to 0
 * The loop only runs while the band is on screen; reduced motion leaves it static.
 */
interface Row {
  track: HTMLElement;
  speed: number;
  dir: number;
  x: number;
  setWidth: number;
}

export function initMarquee(): void {
  const band = document.querySelector<HTMLElement>('[data-marquee]');
  if (!band || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rows: Row[] = Array.from(band.querySelectorAll<HTMLElement>('[data-marquee-row]')).flatMap((row) => {
    const track = row.querySelector<HTMLElement>('.mq__track');
    if (!track) return [];
    return [{ track, speed: Number(row.dataset.speed ?? 50), dir: Number(row.dataset.dir ?? -1), x: 0, setWidth: 0 }];
  });

  const measure = () => {
    for (const r of rows) r.setWidth = (r.track.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
  };

  let boost = 0;
  let lastY = window.scrollY;
  let lastT = performance.now();
  let running = false;
  let raf = 0;

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      // Gentle velocity kick, capped so it never races.
      boost = Math.min(boost + Math.abs(dy) * 1.2, 140);
    },
    { passive: true },
  );

  const tick = (t: number) => {
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    boost *= 0.92; // ease back to the base speed

    for (const r of rows) {
      if (!r.setWidth) continue;
      r.x += r.dir * (r.speed + boost) * dt;
      // Wrap into (-setWidth, 0]
      if (r.x <= -r.setWidth) r.x += r.setWidth;
      if (r.x > 0) r.x -= r.setWidth;
      r.track.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
    }
    if (running) raf = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running) return;
    running = true;
    lastT = performance.now();
    raf = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  measure();

  new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()), { rootMargin: '100px 0px' }).observe(
    band,
  );
  window.addEventListener('resize', measure);
  // Fonts change the set width once loaded.
  document.fonts?.ready.then(measure).catch(() => {});
}
