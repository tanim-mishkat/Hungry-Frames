// The page's soundtrack. On by default below the hero, which stays silent and shows no sound button.
// Browsers only allow sound after a press, so it waits for the visitor's first one. Any sound button
// turns it off, and the choice is remembered. The viewer swaps in the soundtrack of the film it shows,
// and a film opened there always starts with its sound on, even when the page is muted.
import { gsap, reduced } from './motion';

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-sound]')];
const pageButton = document.querySelector<HTMLElement>('[data-sound-track]');
const page = pageButton?.dataset.soundTrack ?? '';
const hero = document.querySelector('.hero');
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const KEY = 'sound';

const audio = new Audio();
audio.loop = true;
audio.preload = 'none';

// Storage can be blocked; the choice then lasts for the visit.
const saved = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
const save = (value: string) => {
  try { localStorage.setItem(KEY, value); } catch { /* nothing to do */ }
};

let on = saved() ? saved() === 'on' : !reduced && !connection?.saveData;
// The viewer's soundtrack, or null while it is closed, and whether that film is to be heard.
let film: string | null = null;
let filmOn = true;
// The page's choice from before the film was opened.
let before = on;
let held = false;
let inHero = Boolean(hero);
// Whether the browser has allowed sound yet. Until then the buttons show it as off.
let started = false;
let loaded = '';
// Where each soundtrack was left, so coming back to one carries on.
const places = new Map<string, number>();
audio.addEventListener('loadedmetadata', () => (audio.currentTime = places.get(loaded) ?? 0));

const heard = () => (film === null ? on : filmOn) && started;
const show = () => buttons.forEach((button) => button.setAttribute('aria-pressed', String(heard())));

function sync() {
  const track = film ?? page;
  const wanted = film === null ? on && !inHero : filmOn && !held;
  if (!wanted || document.hidden || !track) {
    audio.pause();
    return;
  }
  if (loaded !== track) {
    if (loaded && audio.readyState) places.set(loaded, audio.currentTime);
    loaded = track;
    audio.src = track;
  } else if (!audio.paused) return;
  gsap.killTweensOf(audio);
  audio.volume = 0;
  audio.play().then(
    // Under the page it eases in; with a film it is there almost at once.
    () => gsap.to(audio, { volume: 1, duration: film === null ? 1.2 : 0.25, ease: 'none', overwrite: true }),
    ({ name }: DOMException) => {
      // Refused, as it always is before the first press: the next press tries again.
      if (name === 'NotAllowedError') {
        started = false;
        show();
      }
      // The file did not arrive: forget it, so the next press fetches it afresh.
      if (audio.error) loaded = '';
    },
  );
}

// Muting a film mutes the page too, so closing the viewer does not bring music back.
function turn(value: boolean) {
  if (film === null) on = value;
  else {
    filmOn = value;
    on = value && before;
  }
  save(on ? 'on' : 'off');
  show();
  sync();
}

// null: back to the page's own soundtrack.
export function playTrack(src: string | null) {
  if (film === null && src !== null) {
    filmOn = true;
    before = on;
  }
  film = src;
  held = false;
  show();
  sync();
}

// The viewer's film is paused, so its sound is too.
export function holdSound(hold: boolean) {
  held = hold;
  sync();
}

for (const button of buttons) {
  button.hidden = false;
  button.addEventListener('click', () => turn(!heard()));
}

// Media keys, headsets and lock screens do the same as the button.
navigator.mediaSession?.setActionHandler('play', () => turn(true));
navigator.mediaSession?.setActionHandler('pause', () => turn(false));

// Any press starts the sound if it is on but not yet playing. A press on a sound button is left to the button.
const press = (event: Event) => {
  if ((event.target as Element).closest?.('[data-sound]')) return;
  // Safari lets a player start later, without a press, once it has been loaded during one.
  if (inHero && !started) audio.load();
  sync();
};
for (const name of ['pointerup', 'click', 'keydown']) document.addEventListener(name, press);
audio.addEventListener('playing', () => {
  started = true;
  show();
});

document.addEventListener('visibilitychange', sync);

// The hero counts until it has left the lower half of the screen.
const place = () => {
  pageButton?.classList.toggle('is-away', inHero);
  sync();
};
if (hero) {
  new IntersectionObserver((entries) => {
    inHero = entries[entries.length - 1].isIntersecting;
    place();
  }, { rootMargin: '-50% 0px 0px' }).observe(hero);
}
place();
