// Ambient films are silent, play only on screen and hold their last frame when they finish.
const films = [...document.querySelectorAll<HTMLVideoElement>('[data-film] video:not([data-preview])')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const onScreen = new Set<HTMLVideoElement>();
const choice = new Map<HTMLVideoElement, boolean>();
let paused = reducedMotion.matches || Boolean(connection?.saveData);

function sync(video: HTMLVideoElement) {
  const allowed = choice.get(video) ?? !paused;
  const page = document.documentElement.classList;
  if (!allowed || !onScreen.has(video) || document.hidden || page.contains('viewer-open') || page.contains('menu-open')) {
    video.pause();
    return;
  }

  const source = (portrait.matches && video.dataset.srcPortrait) || video.dataset.src;
  if (source && video.getAttribute('src') !== source) {
    video.closest('[data-film]')?.classList.remove('is-playing');
    video.src = source;
  }
  // Re-entering the viewport resumes an unfinished film. A finished film needs an explicit replay.
  if (!video.ended) video.play().catch(() => {});
}

const visibleFraction = 0.15;
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, intersectionRatio } of entries) {
      const video = target.querySelector('video')!;
      if (intersectionRatio >= visibleFraction) onScreen.add(video);
      else onScreen.delete(video);
      sync(video);
    }
  },
  { threshold: visibleFraction },
);

function setPaused(value: boolean) {
  paused = value;
  if (toggle) {
    toggle.textContent = paused ? 'Play films' : 'Pause films';
    toggle.setAttribute('aria-pressed', String(paused));
  }
}

function clearChoices() {
  choice.clear();
  films.forEach((video) => video.closest('[data-film]')?.classList.remove('is-held'));
}

toggle?.addEventListener('click', () => {
  setPaused(!paused);
  clearChoices();
  if (!paused) {
    for (const video of onScreen) if (video.ended) video.currentTime = 0;
  }
  films.forEach(sync);
});

for (const video of films) {
  const film = video.closest<HTMLElement>('[data-film]')!;
  video.addEventListener('playing', () => film.classList.add('is-playing'));
  video.addEventListener('error', () => film.classList.remove('is-playing'));
  film.addEventListener('click', () => {
    const play = video.paused || video.ended;
    if (video.ended) video.currentTime = 0;
    choice.set(video, play);
    film.classList.toggle('is-held', !play);
    sync(video);
  });
}

portrait.addEventListener('change', () => films.forEach(sync));
reducedMotion.addEventListener('change', () => {
  setPaused(reducedMotion.matches || Boolean(connection?.saveData));
  clearChoices();
  films.forEach(sync);
});
document.addEventListener('viewerchange', () => films.forEach(sync));
document.addEventListener('menuchange', () => films.forEach(sync));
document.addEventListener('visibilitychange', () => films.forEach(sync));

function start() {
  if (toggle) toggle.hidden = false;
  setPaused(paused);
  films.forEach((video) => observer.observe(video.closest('[data-film]')!));
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
