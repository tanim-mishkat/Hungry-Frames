// The film viewer. Pressing a Work film opens it full screen, looped, with its own sound on.
// Buttons, arrow keys or a swipe change film; a press on the film pauses it; Escape, the X or a
// press beside the film closes. Muting lasts from film to film until the viewer closes.
import { lenis } from './motion';

const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
const openers = [...document.querySelectorAll<HTMLButtonElement>('[data-open]')];

if (dialog && typeof dialog.showModal === 'function') {
  const part = <T extends HTMLElement>(name: string) => dialog.querySelector<T>(`[data-viewer-${name}]`)!;
  const video = part<HTMLVideoElement>('video');
  const stage = part('stage');
  const toggleButton = part('toggle');
  const muteButton = part('mute');
  // Phones show the films in their own order, so Next follows the order on screen.
  const order = (opener: HTMLElement) => Number(getComputedStyle(opener.closest('li')!).order);
  let films = openers;
  let index = 0;
  let openedAt = 0;

  const play = () =>
    video.play().catch((error: DOMException) => {
      // Sound refused: play silently rather than not at all.
      if (error.name !== 'NotAllowedError' || video.muted) return;
      video.muted = true;
      video.play().catch(() => {});
    });

  const show = (i: number) => {
    index = (i + films.length) % films.length;
    const film = films[index].closest<HTMLElement>('[data-film]')!;
    const image = film.querySelector('img')!;
    const caption = films[index].dataset.open ?? '';
    // The attributes hold the film's true size; the element is only as large as its tile.
    stage.style.setProperty('--w', image.getAttribute('width'));
    stage.style.setProperty('--h', image.getAttribute('height'));
    part('count').textContent = `${index + 1} / ${films.length}`;
    part('title').textContent = caption;
    video.setAttribute('aria-label', caption);
    video.poster = image.src;
    video.src = film.querySelector('video')!.dataset.src!;
    play();
  };

  const changed = (open: boolean) => {
    document.documentElement.classList.toggle('viewer-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
    // films.ts stops every film on the page while the viewer is open.
    document.dispatchEvent(new Event('viewerchange'));
  };

  const open = (opener: HTMLButtonElement) => {
    films = [...openers].sort((a, b) => order(a) - order(b));
    openedAt = performance.now();
    changed(true);
    video.muted = false;
    // Safari does not focus a pressed button, and the dialog returns focus to whatever had it.
    opener.focus({ preventScroll: true });
    dialog.showModal();
    toggleButton.focus();
    show(films.indexOf(opener));
  };

  const toggle = () => {
    if (video.paused) play();
    else video.pause();
  };

  const label = () => {
    toggleButton.setAttribute('aria-label', video.paused ? 'Play' : 'Pause');
    toggleButton.classList.toggle('is-off', video.paused);
    muteButton.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute');
    muteButton.classList.toggle('is-off', video.muted);
  };
  for (const type of ['play', 'pause', 'volumechange']) video.addEventListener(type, label);

  toggleButton.addEventListener('click', toggle);
  muteButton.addEventListener('click', () => (video.muted = !video.muted));
  part('prev').addEventListener('click', () => show(index - 1));
  part('next').addEventListener('click', () => show(index + 1));
  part('close').addEventListener('click', () => dialog.close());

  let from: number | null = null;
  let swiped = false;
  stage.addEventListener('pointerdown', (e) => {
    from = e.isPrimary && e.button === 0 ? e.clientX : null;
    swiped = false;
  });
  stage.addEventListener('pointercancel', () => (from = null));
  stage.addEventListener('pointerup', (e) => {
    if (from === null) return;
    const moved = e.clientX - from;
    from = null;
    swiped = Math.abs(moved) > 48;
    if (swiped) show(index + (moved < 0 ? 1 : -1));
  });
  // On click, not pointerup: closing any sooner lets the same tap land on the page underneath.
  stage.addEventListener('click', (e) => {
    // The second half of a double-click on a film lands here: it must not close what it opened.
    if (swiped || performance.now() - openedAt < 400) return;
    if (e.target === video) toggle();
    else dialog.close();
  });

  // On the document: a press on the film can leave focus outside the dialog.
  document.addEventListener('keydown', (e) => {
    if (!dialog.open || e.repeat) return;
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === ' ' && !(e.target as HTMLElement).closest('button')) {
      e.preventDefault();
      toggle();
    }
  });

  // The film waits while the tab is hidden, and carries on after.
  let resume = false;
  document.addEventListener('visibilitychange', () => {
    if (!dialog.open) return;
    if (document.hidden) {
      resume = !video.paused;
      video.pause();
    } else if (resume) play();
  });

  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    changed(false);
  });

  for (const opener of openers) {
    opener.hidden = false;
    opener.addEventListener('click', () => open(opener));
  }
}
