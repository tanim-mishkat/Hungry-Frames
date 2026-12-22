// Loop each on-screen preview. The link in each tile opens a separate full-length source.
const previews = [...document.querySelectorAll<HTMLVideoElement>('video[data-preview]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-preview-toggle]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const prefersStill = () => reducedMotion.matches || Boolean(connection?.saveData) ||
  connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';

if (toggle && previews.length && typeof IntersectionObserver !== 'undefined') {
  const visible = new Set<HTMLVideoElement>();
  const minimumVisible = 0.01;
  let paused = prefersStill();

  function sync() {
    const page = document.documentElement.classList;
    const canPlay = !paused && !document.hidden && !page.contains('viewer-open') && !page.contains('menu-open');
    for (const video of previews) {
      if (!canPlay || !visible.has(video)) {
        if (!video.paused) video.pause();
        continue;
      }
      if (!video.hasAttribute('src') && video.dataset.src) video.src = video.dataset.src;
      if (video.paused) video.play().catch(() => {});
    }
  }

  function updateToggle() {
    if (!toggle) return;
    toggle.textContent = paused ? 'Play previews' : 'Pause previews';
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target as HTMLVideoElement;
      if (entry.isIntersecting && entry.intersectionRatio >= minimumVisible) visible.add(video);
      else visible.delete(video);
    }
    sync();
  }, { threshold: minimumVisible });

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
