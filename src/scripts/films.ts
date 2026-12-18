// Plays only the films on screen. Posters stay put for reduced motion and data saver.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');

const onScreen = new Set<HTMLElement>();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);

// The hero carries a second, tall film for portrait screens.
const sourceFor = (video: HTMLVideoElement) =>
  (portrait.matches && video.dataset.srcPortrait) || video.dataset.src || '';

function sync(film: HTMLElement) {
  const video = film.querySelector('video');
  if (!video) return;

  if (paused || !onScreen.has(film)) {
    video.pause();
    return;
  }
  const src = sourceFor(video);
  if (video.getAttribute('src') !== src) {
    film.classList.remove('is-playing');
    video.src = src;
    video.addEventListener('playing', () => film.classList.add('is-playing'), { once: true });
  }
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
  toggle.querySelector('span')!.textContent = paused ? 'Play films' : 'Pause films';
  toggle.setAttribute('aria-pressed', String(paused));
}

toggle?.addEventListener('click', () => {
  paused = !paused;
  label();
  films.forEach(sync);
});

portrait.addEventListener('change', () => films.forEach(sync));

function start() {
  if (toggle) toggle.hidden = false;
  label();
  films.forEach((film) => observer.observe(film));
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
