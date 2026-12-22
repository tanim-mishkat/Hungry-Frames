// Play one visible, silent preview. The link in each tile opens a separate full-length source.
const previews = [...document.querySelectorAll<HTMLVideoElement>('video[data-preview]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-preview-toggle]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const prefersStill = () => reducedMotion.matches || Boolean(connection?.saveData) ||
  connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';

if (toggle && previews.length && typeof IntersectionObserver !== 'undefined') {
  const visibility = new Map<HTMLVideoElement, number>();
  let active: HTMLVideoElement | undefined;
  let paused = prefersStill();

  function sync() {
    const page = document.documentElement.classList;
    const canPlay = !paused && !document.hidden && !page.contains('viewer-open') && !page.contains('menu-open');
    let next: HTMLVideoElement | undefined;
    let best = 0.49;
    if (canPlay) {
      for (const video of previews) {
        const ratio = visibility.get(video) ?? 0;
        // Keep the current tile when its visibility is close to the next one's.
        const score = ratio >= 0.5 ? ratio + (video === active ? 0.06 : 0) : 0;
        if (score > best) {
          next = video;
          best = score;
        }
      }
    }
    if (active === next) return;
    active?.pause();
    active = next;
    if (!next) return;
    if (!next.hasAttribute('src') && next.dataset.src) next.src = next.dataset.src;
    next.play().catch(() => {});
  }

  function updateToggle() {
    if (!toggle) return;
    toggle.textContent = paused ? 'Play previews' : 'Pause previews';
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) visibility.set(entry.target as HTMLVideoElement, entry.intersectionRatio);
    sync();
  }, { threshold: [0, 0.5, 0.75, 0.9, 1] });

  for (const video of previews) {
    observer.observe(video);
    const tile = video.closest('[data-film]')!;
    video.addEventListener('playing', () => tile.classList.add('is-playing'));
    video.addEventListener('error', () => tile.classList.remove('is-playing'));
  }

  toggle.hidden = false;
  updateToggle();
  toggle.addEventListener('click', () => {
    paused = !paused;
    updateToggle();
    sync();
  });
  reducedMotion.addEventListener('change', () => {
    paused = prefersStill();
    updateToggle();
    sync();
  });
  document.addEventListener('viewerchange', sync);
  document.addEventListener('menuchange', sync);
  document.addEventListener('visibilitychange', sync);
}

export {};
