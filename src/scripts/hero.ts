// The hero's shot count and what is on screen, read from the film's own clock.
import type { Shot } from '../data/site';

const line = document.querySelector<HTMLElement>('[data-shots]');
const video = document.querySelector<HTMLVideoElement>('[data-hero] video');
const count = line?.querySelector('[data-shot-count]');
const label = line?.querySelector('[data-shot-label]');

if (line && video && count && label) {
  const shots: Record<'wide' | 'tall', Shot[]> = JSON.parse(line.dataset.shots ?? '{}');
  const portrait = matchMedia('(orientation: portrait)');
  const show = () => {
    const list = portrait.matches ? shots.tall : shots.wide;
    const now = list.findIndex(({ until }) => video.currentTime < until);
    const i = now < 0 ? list.length - 1 : now;
    if (label.textContent === list[i].label) return;
    count.textContent = `${i + 1} / ${list.length}`;
    label.textContent = list[i].label;
  };
  show();
  line.hidden = false;
  video.addEventListener('timeupdate', show);
  portrait.addEventListener('change', show);
}
