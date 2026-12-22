// Keep the poster visible until a video has a frame, and play only what is on screen.
const films = [...document.querySelectorAll<HTMLVideoElement>('[data-film] video')];
const hero = films.find((video) => video.dataset.compactSrc);
const heroPoster = hero?.closest('[data-film]')?.querySelector('img');
const compactScreen = matchMedia('(max-width: 699px)');
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & {
  connection?: EventTarget & { saveData?: boolean; effectiveType?: string };
}).connection;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const preferStills = () => reducedMotion.matches || Boolean(connection?.saveData) ||
  connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';

const onScreen = new Set<HTMLVideoElement>();
const nearby = new Set<HTMLVideoElement>();
const choice = new Map<HTMLVideoElement, boolean>();
let paused = preferStills();

function sync(video: HTMLVideoElement) {
  const page = document.documentElement.classList;
  const allowed = (choice.get(video) ?? !paused) && !document.hidden &&
    !page.contains('viewer-open') && !page.contains('menu-open');
  const visible = onScreen.has(video);

  if (allowed && (visible || nearby.has(video))) {
    if (video === hero && heroPoster && !heroPoster.complete) return;
    const source = (compactScreen.matches && video.dataset.compactSrc) || video.dataset.src;
    if (!source) return;
    if (video.getAttribute('src') !== source) {
      const position = video.currentTime;
      if (video.hasAttribute('data-ambient-loop')) video.preload = 'auto';
      video.src = source;
      if (position > 0) video.currentTime = position;
    }
  }
  if (!allowed || !visible) {
    if (!video.paused) video.pause();
  } else if (video.paused && !video.ended) {
    video.play().catch(() => {});
  }
}

const observer = new IntersectionObserver((entries) => {
  for (const { target, intersectionRatio, boundingClientRect } of entries) {
    const video = target as HTMLVideoElement;
    const minimum = video.hasAttribute('data-preview') ? 0.01 : 0.15;
    if (boundingClientRect.width && boundingClientRect.height && intersectionRatio >= minimum) onScreen.add(video);
    else onScreen.delete(video);
    sync(video);
  }
}, { threshold: [0.01, 0.15] });

const warm = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const video = target as HTMLVideoElement;
    if (isIntersecting) nearby.add(video);
    else nearby.delete(video);
    sync(video);
  }
}, { rootMargin: '420px 0px' });

function setPaused(value: boolean) {
  paused = value;
  choice.clear();
  films.forEach((video) => video.closest('[data-film]')?.classList.remove('is-held'));
  if (toggle) {
    toggle.textContent = paused ? 'Play films' : 'Pause films';
    toggle.setAttribute('aria-pressed', String(paused));
  }
}

const syncAll = () => films.forEach(sync);
if (hero && heroPoster) {
  heroPoster.addEventListener('load', () => sync(hero), { once: true });
  heroPoster.addEventListener('error', () => sync(hero), { once: true });
}
const preferenceChanged = () => {
  setPaused(preferStills());
  syncAll();
};

toggle?.addEventListener('click', () => {
  setPaused(!paused);
  if (!paused) {
    for (const video of onScreen) if (video.ended) video.currentTime = 0;
  }
  syncAll();
});

for (const video of films) {
  const film = video.closest<HTMLElement>('[data-film]')!;
  video.addEventListener('playing', () => {
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) film.classList.add('is-playing');
  });
  video.addEventListener('error', () => film.classList.remove('is-playing'));
  video.addEventListener('emptied', () => film.classList.remove('is-playing'));

  if (video.hasAttribute('data-preview')) continue;
  film.addEventListener('click', () => {
    const play = video.paused || video.ended;
    if (video.error) video.load();
    if (video.ended) video.currentTime = 0;
    choice.set(video, play);
    film.classList.toggle('is-held', !play);
    sync(video);
  });
}

reducedMotion.addEventListener('change', preferenceChanged);
compactScreen.addEventListener('change', syncAll);
connection?.addEventListener('change', preferenceChanged);
document.addEventListener('viewerchange', syncAll);
document.addEventListener('menuchange', syncAll);
document.addEventListener('visibilitychange', syncAll);

function observeFilms() {
  requestAnimationFrame(() => {
    if (toggle) toggle.hidden = false;
    setPaused(paused);
    for (const video of films) {
      observer.observe(video);
      if (video.hasAttribute('data-ambient-loop')) warm.observe(video);
    }
  });
}

// Let fragment navigation settle before deciding which videos are on screen.
const sectionLink = location.hash && location.hash !== '#main';
if (sectionLink && document.readyState !== 'complete') addEventListener('load', observeFilms, { once: true });
else observeFilms();

export {};
