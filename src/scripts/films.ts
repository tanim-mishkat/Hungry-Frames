// Plays only the films on screen, always muted, and none while the viewer is open.
// Tapping a film pauses or plays it, except the Work films, which open in the viewer (viewer.ts);
// a keyboard-only toggle does the same for every film. Reduced motion and data saver start with posters.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');

const onScreen = new Set<HTMLElement>();
// A tap overrides the page default for that film: true plays, false holds.
const choice = new Map<HTMLElement, boolean>();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);

// The hero carries a second, tall film for portrait screens.
const sourceFor = (video: HTMLVideoElement) =>
  (portrait.matches && video.dataset.srcPortrait) || video.dataset.src || '';

const wantsPlay = (film: HTMLElement) => choice.get(film) ?? !paused;

function load(film: HTMLElement, video: HTMLVideoElement) {
  const src = sourceFor(video);
  if (video.getAttribute('src') === src) return;
  film.classList.remove('is-playing');
  video.src = src;
  video.addEventListener('playing', () => film.classList.add('is-playing'), { once: true });
}

function sync(film: HTMLElement) {
  const video = film.querySelector('video');
  if (!video) return;

  film.classList.toggle('is-held', choice.get(film) === false);
  if (!wantsPlay(film) || !onScreen.has(film) || document.documentElement.classList.contains('viewer-open')) {
    video.pause();
    return;
  }
  load(film, video);
  // Rejected in low power mode: the poster is already showing.
  video.play().catch(() => {});
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const film = target as HTMLElement;
      if (isIntersecting) onScreen.add(film);
      else onScreen.delete(film);
      sync(film);
    }
  },
  { threshold: 0.15 },
);

function label() {
  if (!toggle) return;
  toggle.textContent = paused ? 'Play films' : 'Pause films';
  toggle.setAttribute('aria-pressed', String(paused));
}

toggle?.addEventListener('click', () => {
  paused = !paused;
  choice.clear();
  label();
  films.forEach(sync);
});

for (const film of films) {
  film.addEventListener('click', (event) => {
    if ((event.target as Element).closest('[data-open]')) return;
    // Judge by the video itself: when the browser has blocked autoplay, the first tap must start it.
    choice.set(film, film.querySelector('video')?.paused ?? false);
    sync(film);
  });
}

portrait.addEventListener('change', () => films.forEach(sync));
document.addEventListener('viewerchange', () => films.forEach(sync));

function start() {
  if (toggle) toggle.hidden = false;
  label();
  films.forEach((film) => observer.observe(film));
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
