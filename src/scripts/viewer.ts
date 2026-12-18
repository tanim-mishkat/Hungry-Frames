// The cinematic viewer. Opened from a film it loops that film; opened by "Watch the films" it plays
// them all in order. Arrows or a swipe change film, Space pauses, Escape closes. Sound starts off.
import { lenis } from './motion';
import type { WorkFilm } from '../data/site';

interface ViewerFilm extends Omit<WorkFilm, 'file'> { number: string; src: string; poster: string }

const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
const part = <T extends HTMLElement>(name: string) => dialog!.querySelector<T>(`[data-viewer-${name}]`)!;

if (dialog && typeof dialog.showModal === 'function') {
  const films: ViewerFilm[] = JSON.parse(part('films').textContent ?? '[]');
  const video = part<HTMLVideoElement>('video');
  const stage = part('stage');
  const seek = part<HTMLInputElement>('seek');
  const sound = part('sound');
  const playButton = part('play');
  let index = 0;

  const clock = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`;
  const play = () => video.play().catch(() => {});

  const show = (i: number) => {
    index = (i + films.length) % films.length;
    const { src, poster, width, height, title, detail, alt, number } = films[index];
    stage.style.setProperty('--w', String(width));
    stage.style.setProperty('--h', String(height));
    part('count').textContent = `${number}  /  ${films.length} films`;
    part('title').textContent = title;
    part('detail').textContent = detail;
    video.setAttribute('aria-label', alt);
    video.poster = poster;
    video.src = src;
    play();
  };

  const open = (i: number, all: boolean) => {
    video.loop = !all;
    document.documentElement.classList.add('viewer-open');
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
    setSound(false);
    dialog.showModal();
    // Not Close, which comes first: Space would shut the viewer at once.
    playButton.focus();
    document.dispatchEvent(new Event('viewerchange'));
    show(i);
  };

  const progress = () => {
    const { currentTime, duration } = video;
    const at = duration ? currentTime / duration : 0;
    seek.value = String(at);
    seek.style.setProperty('--at', String(at));
    part('time').textContent = duration ? `${clock(currentTime)} / ${clock(duration)}` : '';
  };

  const toggle = () => (video.paused ? play() : video.pause());

  const setSound = (on: boolean) => {
    video.muted = !on;
    sound.setAttribute('aria-pressed', String(on));
  };

  const state = () => {
    dialog.classList.toggle('is-paused', video.paused);
    playButton.setAttribute('aria-label', video.paused ? 'Play' : 'Pause');
  };

  for (const event of ['play', 'pause']) video.addEventListener(event, state);
  for (const event of ['timeupdate', 'loadedmetadata', 'seeked']) video.addEventListener(event, progress);
  video.addEventListener('ended', () => show(index + 1));

  seek.addEventListener('input', () => {
    if (video.duration) video.currentTime = Number(seek.value) * video.duration;
  });
  part('prev').addEventListener('click', () => show(index - 1));
  part('next').addEventListener('click', () => show(index + 1));
  playButton.addEventListener('click', toggle);
  sound.addEventListener('click', () => setSound(video.muted));
  part('close').addEventListener('click', () => dialog.close());

  // iPhones only offer full screen on the video itself.
  part('full').addEventListener('click', () => {
    const phone = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else phone.webkitEnterFullscreen?.();
  });

  // A sideways swipe changes film; a plain press on the film pauses it, and beside it closes.
  let from: number | null = null;
  stage.addEventListener('pointerdown', (e) => (from = e.isPrimary && e.button === 0 ? e.clientX : null));
  stage.addEventListener('pointercancel', () => (from = null));
  stage.addEventListener('pointerup', (e) => {
    if (from === null) return;
    const moved = e.clientX - from;
    from = null;
    if (Math.abs(moved) > 48) show(index + (moved < 0 ? 1 : -1));
    else if (e.target === video) toggle();
    else dialog.close();
  });

  // On the document: a press on the film leaves focus on the page, outside the dialog.
  document.addEventListener('keydown', (e) => {
    if (!dialog.open) return;
    const target = e.target as HTMLElement;
    if (e.key === ' ' && !target.closest('button')) {
      e.preventDefault();
      toggle();
    }
    if (target === seek) return;
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });

  document.addEventListener('visibilitychange', () => document.hidden && video.pause());

  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.documentElement.classList.remove('viewer-open');
    document.documentElement.style.overflow = '';
    lenis?.start();
    document.dispatchEvent(new Event('viewerchange'));
  });

  document.querySelectorAll<HTMLElement>('[data-open]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => open(Number(button.dataset.open), false));
  });
  document.querySelectorAll<HTMLElement>('[data-play-all]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => open(0, true));
  });
}
