// The viewer: one film at a time, looped, with its own soundtrack on. Arrows or a swipe change film,
// a press on the film or Space pauses it, and Escape or a press beside it closes.
import { lenis } from './motion';
import { holdSound, playTrack } from './sound';

interface ViewerFilm { width: number; height: number; title: string; alt: string; src: string; poster: string; sound: string }

const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
const part = <T extends HTMLElement>(name: string) => dialog!.querySelector<T>(`[data-viewer-${name}]`)!;

if (dialog && typeof dialog.showModal === 'function') {
  const films: ViewerFilm[] = JSON.parse(part('films').textContent ?? '[]');
  const video = part<HTMLVideoElement>('video');
  const stage = part('stage');
  const root = document.documentElement;
  let index = 0;

  const show = (i: number) => {
    // Still pressable while it fades out.
    if (!dialog.open) return;
    index = (i + films.length) % films.length;
    const { src, poster, width, height, title, alt, sound } = films[index];
    stage.style.setProperty('--w', String(width));
    stage.style.setProperty('--h', String(height));
    part('count').textContent = `${index + 1} / ${films.length}`;
    part('title').textContent = title;
    video.setAttribute('aria-label', alt);
    video.poster = poster;
    video.src = src;
    video.play().catch(() => {});
    playTrack(sound);
  };

  const open = (i: number) => {
    root.classList.add('viewer-open');
    root.style.overflow = 'hidden';
    lenis?.stop();
    dialog.showModal();
    // Not a button: Space would press it instead of pausing the film.
    stage.focus();
    document.dispatchEvent(new Event('viewerchange'));
    show(i);
  };

  const toggle = () => {
    const pausing = !video.paused;
    if (pausing) video.pause();
    else video.play().catch(() => {});
    holdSound(pausing);
  };

  part('prev').addEventListener('click', () => show(index - 1));
  part('next').addEventListener('click', () => show(index + 1));
  part('close').addEventListener('click', () => dialog.close());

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

  // On the document: a press on the film can leave focus on the page, outside the dialog.
  document.addEventListener('keydown', (e) => {
    if (!dialog.open || e.repeat) return;
    if (e.key === ' ' && !(e.target as HTMLElement).closest('button')) {
      e.preventDefault();
      toggle();
    }
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });

  // The film waits with its sound while the tab is hidden, and carries on after.
  let resume = false;
  document.addEventListener('visibilitychange', () => {
    if (!dialog.open) return;
    if (document.hidden) {
      resume = !video.paused;
      video.pause();
    } else if (resume) video.play().catch(() => {});
  });

  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    root.classList.remove('viewer-open');
    root.style.overflow = '';
    lenis?.start();
    playTrack(null);
    document.dispatchEvent(new Event('viewerchange'));
  });

  document.querySelectorAll<HTMLElement>('[data-open]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => open(Number(button.dataset.open)));
  });
}
