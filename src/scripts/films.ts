export {};

// One film plays at a time: the one under the pointer, else the one nearest the middle of the screen.
// The wall of films counts as one, and its films on screen take turns. The rest show their posters.
// Every film is silent (sound.ts). Reduced motion and data saver stay on posters.
const films = [...document.querySelectorAll<HTMLElement>('[data-film]')];
const wall = document.querySelector<HTMLElement>('[data-wall]');
const root = document.documentElement;
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const portrait = matchMedia('(orientation: portrait)');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);

const onScreen = new Set<HTMLElement>();
let active: HTMLElement | null = null;
let hovered: HTMLElement | null = null;
const releases = new Map<HTMLElement, number>();

const videoOf = (film: HTMLElement) => film.querySelector('video')!;
const inWall = (film: HTMLElement) => Boolean(wall?.contains(film));

// The hero carries a second, tall film for portrait screens.
function load(film: HTMLElement) {
  const video = videoOf(film);
  const src = (portrait.matches && video.dataset.srcPortrait) || video.dataset.src || '';
  video.preload = 'auto';
  if (video.getAttribute('src') === src) return;
  film.classList.remove('is-playing');
  video.src = src;
}

function play(film: HTMLElement) {
  clearTimeout(releases.get(film));
  load(film);
  // Rejected in low power mode: the poster is already showing, and the next press tries again.
  videoOf(film).play().catch(() => {});
}

// A film left part-way keeps downloading and holds up what is below it. Wait for the fade, then
// drop what is unfinished; the poster is showing, and a later visit starts it again.
function release(film: HTMLElement) {
  const video = videoOf(film);
  const { buffered, duration } = video;
  if (film === active) return;
  if (buffered.length && buffered.end(buffered.length - 1) >= duration - 0.1) return;
  video.removeAttribute('src');
  video.load();
}

function stop(film: HTMLElement) {
  videoOf(film).pause();
  film.classList.remove('is-playing');
  clearTimeout(releases.get(film));
  releases.set(film, window.setTimeout(release, 600, film));
}

// next: the active film has finished, so the wall moves on to the following one.
function pick(next: boolean) {
  if (document.hidden || root.classList.contains('viewer-open')) return null;
  const ready = films.filter((film) => onScreen.has(film));
  if (hovered && ready.includes(hovered)) return hovered;
  const distance = (film: HTMLElement) => {
    const { top, height } = (inWall(film) ? wall! : film).getBoundingClientRect();
    return Math.abs(top + height / 2 - innerHeight / 2);
  };
  const best = ready.reduce<HTMLElement | null>((a, b) => (a && distance(a) <= distance(b) ? a : b), null);
  if (!best || !inWall(best)) return best;
  const turns = ready.filter(inWall);
  if (!active || !turns.includes(active)) return best;
  return next ? turns[(turns.indexOf(active) + 1) % turns.length] : active;
}

function update({ next = false, pressed = false } = {}) {
  const film = pick(next);
  if (film === active && !((pressed || next) && film && videoOf(film).paused)) return;
  if (active && active !== film) stop(active);
  active = film;
  if (film) play(film);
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

for (const film of films) {
  const video = videoOf(film);
  video.addEventListener('playing', () => film === active && film.classList.add('is-playing'));
  video.addEventListener('ended', () => film === active && update({ next: true }));
  film.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = film;
    schedule();
  });
  film.addEventListener('pointerleave', () => {
    if (hovered === film) hovered = null;
  });
}

portrait.addEventListener('change', () => {
  if (active) play(active);
});
document.addEventListener('click', () => update({ pressed: true }));
document.addEventListener('visibilitychange', () => update());
document.addEventListener('viewerchange', () => update());
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);

const seen = new IntersectionObserver(
  (entries) => {
    for (const { target, intersectionRatio } of entries) {
      const film = target as HTMLElement;
      if (intersectionRatio >= 0.35) onScreen.add(film);
      else onScreen.delete(film);
    }
    schedule();
  },
  { threshold: [0, 0.35] },
);

// Let the first poster and the type paint before any video is requested.
const start = () => films.forEach((film) => seen.observe(film));
if (!still) {
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}
