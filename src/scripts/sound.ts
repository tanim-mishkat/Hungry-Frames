// The page's soundtrack. On by default: browsers only allow sound after a press, so it starts with the
// visitor's first one, wherever that is. Any sound button turns it off, and the choice is remembered.
// The viewer swaps in the soundtrack of the film it shows.
import { gsap, reduced } from './motion';

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-sound]')];
const page = document.querySelector<HTMLElement>('[data-sound-track]')?.dataset.soundTrack ?? '';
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
let track = page;
let held = false;
// Whether the browser has allowed sound yet. Until then the buttons show it as off.
let started = false;
let loaded = '';
// Where each soundtrack was left, so coming back to one carries on.
const places = new Map<string, number>();
audio.addEventListener('loadedmetadata', () => (audio.currentTime = places.get(loaded) ?? 0));

const show = () => buttons.forEach((button) => button.setAttribute('aria-pressed', String(on && started)));

function sync() {
  if (!on || held || document.hidden || !track) {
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
    () => gsap.to(audio, { volume: 1, duration: 1.2, ease: 'none', overwrite: true }),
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

function turn(value: boolean) {
  on = value;
  save(on ? 'on' : 'off');
  show();
  sync();
}

// null: back to the page's own soundtrack.
export function playTrack(src: string | null) {
  track = src ?? page;
  held = false;
  sync();
}

// The viewer's film is paused, so its sound is too.
export function holdSound(hold: boolean) {
  held = hold;
  sync();
}

for (const button of buttons) {
  button.hidden = false;
  button.addEventListener('click', () => turn(!(on && started)));
}

// Media keys, headsets and lock screens do the same as the button.
navigator.mediaSession?.setActionHandler('play', () => turn(true));
navigator.mediaSession?.setActionHandler('pause', () => turn(false));

// Any press starts the sound if it is on but not yet playing. A press on a sound button is left to the button.
const press = (event: Event) => {
  if ((event.target as Element).closest?.('[data-sound]')) return;
  sync();
};
for (const name of ['pointerup', 'click', 'keydown']) document.addEventListener(name, press);
audio.addEventListener('playing', () => {
  started = true;
  show();
});

document.addEventListener('visibilitychange', sync);
sync();
