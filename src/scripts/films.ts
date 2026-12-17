// Plays only the films on screen. Posters stay put for reduced motion and data saver.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

const onScreen = new Set<HTMLElement>();
const held = new Set<HTMLElement>();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);

function sync(film: HTMLElement) {
  const video = film.querySelector('video');
  if (!video) return;

  if (paused || held.has(film) || !onScreen.has(film)) {
    video.pause();
    return;
  }
  if (!video.src) {
    video.src = video.dataset.src ?? '';
    video.addEventListener('playing', () => film.classList.add('is-playing'), { once: true });
  }
  // Rejected in low power mode: the poster is already showing.
  video.play().catch(() => {});
}

// A held film is covered by another frame, so it should not play yet.
export function hold(film: HTMLElement, isHeld: boolean) {
  if (held.has(film) === isHeld) return;
  if (isHeld) held.add(film);
  else held.delete(film);
  sync(film);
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
  toggle.classList.toggle('is-paused', paused);
}

toggle?.addEventListener('click', () => {
  paused = !paused;
  label();
  films.forEach(sync);
});

function start() {
  if (toggle) toggle.hidden = false;
  label();
  films.forEach((film) => observer.observe(film));
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
