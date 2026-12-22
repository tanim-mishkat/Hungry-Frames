// Work films open with sound when the browser allows it. The still stays in place
// until the selected film has a frame ready to show.
import { lenis } from './motion';

const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
const openers = [...document.querySelectorAll<HTMLAnchorElement>('[data-open]')];

if (dialog && openers.length && typeof dialog.showModal === 'function') {
  const part = <T extends HTMLElement>(name: string) => dialog.querySelector<T>('[data-viewer-' + name + ']')!;
  const video = part<HTMLVideoElement>('video');
  const poster = part<HTMLImageElement>('poster');
  const stage = part('stage');
  const media = part('media');
  const toggleButton = part('toggle');
  const muteButton = part('mute');
  const seek = part<HTMLInputElement>('seek');
  const time = part('time');
  const status = part('status');
  let index = 0;
  let openedAt = 0;
  let statusTimer = 0;
  let resume = false;
  let previewTime: number | null = null;

  const formatTime = (seconds: number) => {
    const whole = Math.floor(seconds);
    return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
  };
  const showStatus = (message = '', delay = 0) => {
    clearTimeout(statusTimer);
    status.textContent = delay ? '' : message;
    if (delay) statusTimer = window.setTimeout(() => { status.textContent = message; }, delay);
  };
  const updateProgress = () => {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    const position = duration ? previewTime ?? video.currentTime : 0;
    seek.disabled = duration <= 0;
    seek.max = String(duration);
    if (previewTime === null) seek.value = String(position);
    const current = formatTime(video.ended && previewTime === null ? Math.round(duration) : position);
    const total = duration > 0 ? formatTime(Math.round(duration)) : openers[index].dataset.duration ?? '0:00';
    time.textContent = current + ' / ' + total;
    seek.setAttribute('aria-valuetext', current + ' of ' + total);
  };
  seek.addEventListener('input', () => {
    previewTime = seek.valueAsNumber;
    updateProgress();
  });
  seek.addEventListener('change', () => {
    if (!seek.disabled) video.currentTime = seek.valueAsNumber;
    previewTime = null;
    updateProgress();
  });
  seek.addEventListener('pointercancel', () => {
    previewTime = null;
    updateProgress();
  });

  const label = () => {
    const action = video.error ? 'Retry film' : video.ended ? 'Replay film' : video.paused ? 'Play' : 'Pause';
    toggleButton.setAttribute('aria-label', action);
    toggleButton.classList.toggle('is-off', video.paused);
    muteButton.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute');
    muteButton.classList.toggle('is-off', video.muted);
  };

  const play = () => {
    const source = video.src;
    video.play().catch((error: DOMException) => {
      if (error.name !== 'NotAllowedError' || video.muted || !dialog.open || source !== video.src) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  };
  const show = (i: number) => {
    index = (i + openers.length) % openers.length;
    const opener = openers[index];
    const image = opener.querySelector('img')!;
    stage.style.setProperty('--w', opener.dataset.width ?? '');
    stage.style.setProperty('--h', opener.dataset.height ?? '');
    part('count').textContent = (index + 1) + ' / ' + openers.length;
    part('title').textContent = opener.dataset.title ?? '';
    video.setAttribute('aria-label', opener.dataset.open ?? '');

    previewTime = null;
    media.classList.remove('has-frame');
    poster.src = image.currentSrc || image.src;
    showStatus('Loading film…', 300);
    video.src = opener.href;
    updateProgress();
    play();
  };

  const changed = (open: boolean) => {
    document.documentElement.classList.toggle('viewer-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
    document.dispatchEvent(new Event('viewerchange'));
  };
  const open = (opener: HTMLAnchorElement) => {
    resume = false;
    openedAt = performance.now();
    changed(true);
    video.muted = false;
    // Safari does not consistently focus a pressed link.
    opener.focus({ preventScroll: true });
    dialog.showModal();
    toggleButton.focus();
    show(openers.indexOf(opener));
  };
  const toggle = () => {
    if (video.error) {
      show(index);
      return;
    }
    if (video.ended) video.currentTime = 0;
    if (video.paused) play();
    else video.pause();
  };

  for (const type of ['play', 'pause', 'ended', 'volumechange', 'emptied', 'error']) video.addEventListener(type, label);
  for (const type of ['durationchange', 'timeupdate', 'ended', 'emptied']) video.addEventListener(type, updateProgress);
  video.addEventListener('loadeddata', () => {
    if (dialog.open) media.classList.add('has-frame');
  });
  video.addEventListener('playing', () => {
    media.classList.add('has-frame');
    showStatus();
  });
  video.addEventListener('waiting', () => {
    if (dialog.open && !video.paused && media.classList.contains('has-frame')) showStatus('Buffering…', 300);
  });
  video.addEventListener('pause', () => {
    if (!video.error && video.readyState > 0) showStatus();
  });
  video.addEventListener('error', () => {
    if (dialog.open) showStatus('Film unavailable. Press Play to retry.');
  });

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
  stage.addEventListener('click', (e) => {
    if (swiped || performance.now() - openedAt < 400) return;
    if (media.contains(e.target as Node)) toggle();
    else dialog.close();
  });

  document.addEventListener('keydown', (e) => {
    if (!dialog.open || e.repeat) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.close();
      return;
    }
    if (e.target === seek) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
    if (e.key === ' ' && !(e.target as HTMLElement).closest('button, a, input')) {
      e.preventDefault();
      toggle();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!dialog.open) return;
    if (document.hidden) {
      resume = !video.paused;
      video.pause();
    } else if (resume) play();
  });

  dialog.addEventListener('close', () => {
    showStatus();
    video.pause();
    video.removeAttribute('src');
    video.load();
    changed(false);
  });

  for (const opener of openers) {
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(opener);
    });
  }
}
