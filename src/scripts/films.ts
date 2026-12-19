// Plays only the films on screen, and none while the viewer is open. Tapping a film pauses or plays it,
// except the Work films, which open in the viewer (viewer.ts); a keyboard-only
// toggle does the same for every film. Reduced motion and data saver start with posters.
// Work films carry a sound button. Only one film is ever heard, and only after a press.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');

const onScreen = new Set<HTMLElement>();
// A tap overrides the page default for that film: true plays, false holds.
const choice = new Map<HTMLElement, boolean>();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);
let soundFilm: HTMLElement | null = null;

// The hero carries a second, tall film for portrait screens.
const sourceFor = (video: HTMLVideoElement) =>
  (portrait.matches && video.dataset.srcPortrait) || video.dataset.src || '';

const wantsPlay = (film: HTMLElement) => choice.get(film) ?? !paused;

const setSoundButton = (film: HTMLElement, on: boolean) =>
  film.querySelector('[data-sound]')?.setAttribute('aria-pressed', String(on));

// Mutes every film on the page except keep (none when null) and resets their sound buttons.
function muteAllExcept(keep: HTMLVideoElement | null) {
  for (const video of document.querySelectorAll<HTMLVideoElement>('[data-film] video')) {
    if (video === keep) continue;
    video.muted = true;
    const film = video.closest<HTMLElement>('[data-film]');
    if (film) setSoundButton(film, false);
    if (film === soundFilm) soundFilm = null;
  }
}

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
    // A paused or off-screen film falls silent, so its sound never comes back on its own.
    if (film === soundFilm) muteAllExcept(null);
    return;
  }
  load(film, video);
  // Rejected in low power mode: the poster is already showing.
  video.play().catch(() => {});
}

// Sound on: everything else is muted first, then this film plays unmuted inside the press itself.
// A press is an explicit request to play, so it also lifts a hold or a paused start.
function toggleSound(film: HTMLElement) {
  const video = film.querySelector('video');
  if (!video) return;
  if (film === soundFilm) {
    muteAllExcept(null);
    // Back to the page default: a film that only played for its sound stops with it.
    choice.delete(film);
    sync(film);
    return;
  }
  muteAllExcept(video);
  soundFilm = film;
  choice.set(film, true);
  film.classList.remove('is-held');
  load(film, video);
  video.muted = false;
  setSoundButton(film, true);
  video.play().catch(() => {
    if (film === soundFilm) muteAllExcept(null);
  });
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
  if (paused) muteAllExcept(null);
  label();
  films.forEach(sync);
});

for (const film of films) {
  film.addEventListener('click', (event) => {
    // The sound and open buttons sit on the film; pressing them never pauses it.
    if ((event.target as Element).closest('[data-sound], [data-open]')) return;
    // Judge by the video itself: when the browser has blocked autoplay, the first tap must start it.
    choice.set(film, film.querySelector('video')?.paused ?? false);
    sync(film);
  });
  film.querySelector('[data-sound]')?.addEventListener('click', () => toggleSound(film));
  // Guard: whenever a video is unmuted, every other one is muted.
  film.querySelector('video')?.addEventListener('volumechange', (event) => {
    const video = event.currentTarget as HTMLVideoElement;
    if (!video.muted) muteAllExcept(video);
  });
}

portrait.addEventListener('change', () => films.forEach(sync));
document.addEventListener('viewerchange', () => films.forEach(sync));

// A background tab never keeps playing out loud.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) muteAllExcept(null);
});

function start() {
  if (toggle) toggle.hidden = false;
  document.querySelectorAll<HTMLElement>('[data-sound]').forEach((button) => (button.hidden = false));
  label();
  films.forEach((film) => observer.observe(film));
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
