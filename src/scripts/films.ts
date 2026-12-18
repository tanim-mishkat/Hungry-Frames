export {};

// One film plays at a time. Of the films on screen it is the one with sound on, else the one under the
// pointer, else the one nearest the middle; the rest show their posters. Reduced motion and data saver
// start on posters. Portfolio films open the viewer; tapping any other film pauses or plays it.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const toggle = document.querySelector<HTMLButtonElement>('[data-films-toggle]');
const toggleLabel = document.querySelector('[data-films-label]');
const root = document.documentElement;
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');

const onScreen = new Set<HTMLElement>();
// A press overrides the page default for that film: true plays, false holds.
const choice = new Map<HTMLElement, boolean>();
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);
let active: HTMLElement | null = null;
let hovered: HTMLElement | null = null;
let heard: HTMLElement | null = null;

const videoOf = (film: HTMLElement) => film.querySelector('video')!;
const wantsPlay = (film: HTMLElement) => choice.get(film) ?? !paused;

// The hero carries a second, tall film for portrait screens.
function load(film: HTMLElement, preload: 'metadata' | 'auto') {
  const video = videoOf(film);
  const src = (portrait.matches && video.dataset.srcPortrait) || video.dataset.src || '';
  video.preload = preload;
  if (video.getAttribute('src') === src) return;
  film.classList.remove('is-playing');
  video.src = src;
}

function silence() {
  if (!heard) return;
  videoOf(heard).muted = true;
  heard.querySelector('[data-sound]')?.setAttribute('aria-pressed', 'false');
  choice.delete(heard);
  heard = null;
}

function play(film: HTMLElement) {
  load(film, 'auto');
  // Rejected in low power mode: the poster is already showing.
  videoOf(film).play().catch(() => film === heard && silence());
}

// A film left part-way keeps downloading and holds up the photos below it. Wait for the fade, then
// drop what is unfinished; the poster is showing, and a later visit starts it again.
function release(film: HTMLElement) {
  const video = videoOf(film);
  const { buffered, duration } = video;
  if (film === active || film.classList.contains('is-playing')) return;
  if (buffered.length && buffered.end(buffered.length - 1) >= duration - 0.1) return;
  video.removeAttribute('src');
  video.load();
}

function stop(film: HTMLElement) {
  videoOf(film).pause();
  if (film === heard) silence();
  // A paused film keeps its frame; one that only gave way to another goes back to its poster.
  if (paused || choice.get(film) === false) return;
  film.classList.remove('is-playing');
  setTimeout(release, 600, film);
}

function pick() {
  if (document.hidden || root.classList.contains('viewer-open')) return null;
  const ready = films.filter((film) => onScreen.has(film) && wantsPlay(film));
  if (heard && ready.includes(heard)) return heard;
  if (hovered && ready.includes(hovered)) return hovered;
  const distance = (film: HTMLElement) => {
    const { top, height } = film.getBoundingClientRect();
    return Math.abs(top + height / 2 - innerHeight / 2);
  };
  return ready.reduce<HTMLElement | null>((best, film) => (best && distance(best) <= distance(film) ? best : film), null);
}

// A press also retries a film the browser refused to start by itself, as in low power mode.
function update(pressed = false) {
  const next = pick();
  if (next === active && !(pressed && next && videoOf(next).paused)) return;
  if (active && active !== next) stop(active);
  active = next;
  if (next) play(next);
}

let queued = false;
const schedule = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
};

// Sound must start inside the press itself, so this plays at once instead of waiting for a frame.
function toggleSound(film: HTMLElement) {
  const on = film !== heard;
  silence();
  if (on) {
    heard = film;
    onScreen.add(film);
    choice.set(film, true);
    videoOf(film).muted = false;
    film.querySelector('[data-sound]')?.setAttribute('aria-pressed', 'true');
  }
  update(true);
}

function showToggle() {
  toggle?.classList.toggle('is-paused', paused);
  if (toggleLabel) toggleLabel.textContent = paused ? 'Play films' : 'Pause films';
}

toggle?.addEventListener('click', () => {
  paused = !paused;
  choice.clear();
  showToggle();
  update(true);
});

for (const film of films) {
  videoOf(film).addEventListener('playing', () => film === active && film.classList.add('is-playing'));
  film.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = film;
    schedule();
  });
  film.addEventListener('pointerleave', () => {
    if (hovered === film) hovered = null;
    schedule();
  });
  const sound = film.querySelector<HTMLButtonElement>('[data-sound]');
  sound?.addEventListener('click', () => toggleSound(film));
  if (!sound) {
    film.addEventListener('click', () => {
      choice.set(film, videoOf(film).paused);
      update(true);
    });
  }
}

portrait.addEventListener('change', () => {
  if (active) play(active);
});
document.addEventListener('visibilitychange', () => update());
document.addEventListener('viewerchange', () => update());
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);

const seen = new IntersectionObserver(
  (entries) => {
    for (const { target, intersectionRatio, intersectionRect } of entries) {
      const film = target as HTMLElement;
      if (intersectionRatio >= 0.35 || intersectionRect.height > innerHeight * 0.5) onScreen.add(film);
      else onScreen.delete(film);
    }
    schedule();
  },
  { threshold: [0, 0.2, 0.35, 0.5] },
);

// Ask for a film's opening just before it arrives.
const near = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const film = target as HTMLElement;
      if (isIntersecting && wantsPlay(film) && film !== active) load(film, 'metadata');
    }
  },
  { rootMargin: '50% 0px' },
);

function start() {
  document.querySelectorAll<HTMLElement>('[data-films-toggle], [data-sound]').forEach((button) => (button.hidden = false));
  showToggle();
  for (const film of films) {
    seen.observe(film);
    near.observe(film);
  }
}

// Let the first poster and the type paint before any video is requested.
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
