// Phone menu: a full-screen sheet that opens as a circle from the button, links rising from masks.
// Closing plays the same timeline backwards, faster. Reduced motion gets a short fade.
import { gsap, lenis, reduced } from './motion';

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const sheet = document.querySelector<HTMLElement>('[data-menu]');

if (button && sheet) {
  const page = [...document.querySelectorAll<HTMLElement>('main, [data-footer]')];
  const words = [...sheet.querySelectorAll<HTMLElement>('.menu-nav .mask > span')];
  const marks = [...sheet.querySelectorAll<HTMLElement>('.menu-index, .menu-arrow')];
  const actions = [...sheet.querySelectorAll<HTMLElement>('.menu-actions > *, .menu-line')];
  const first = sheet.querySelector<HTMLElement>('a');
  let open = false;
  let tl: gsap.core.Timeline | null = null;

  const finish = () => {
    tl?.revert();
    tl = null;
    sheet.hidden = true;
  };

  const build = () => {
    const timeline = gsap.timeline({ onReverseComplete: finish });
    if (reduced) return timeline.fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none' });

    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    return timeline
      .fromTo(
        sheet,
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, duration: 0.75, ease: 'expo.inOut' },
      )
      .fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.3)
      .fromTo(marks, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.03 }, 0.4)
      .fromTo(actions, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 0.45);
  };

  // instant: close without animation or moving focus, as when the screen grows past the phone layout.
  const setOpen = (next: boolean, instant = false) => {
    if (next === open) return;
    open = next;
    button.setAttribute('aria-expanded', String(next));
    page.forEach((el) => (el.inert = next));
    root.style.overflow = next ? 'hidden' : '';
    if (next) lenis?.stop();
    else lenis?.start();
    root.classList.toggle('menu-open', next);
    document.dispatchEvent(new Event('menuchange'));

    if (next) {
      sheet.hidden = false;
      if (tl) tl.timeScale(1).play();
      else tl = build();
      first?.focus({ preventScroll: true });
    } else if (instant || !tl) {
      finish();
    } else {
      tl.timeScale(reduced ? 1 : 1.8).reverse();
      button.focus({ preventScroll: true });
    }
  };

  button.hidden = false;
  button.addEventListener('click', () => setOpen(!open));

  // Any same-page link (sheet, wordmark, skip link) closes the menu first; Lenis, listening on window,
  // or the browser then scrolls with the header offset.
  document.addEventListener('click', (e) => {
    if (open && (e.target as Element).closest('a[href^="#"]')) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (open && e.key === 'Escape') setOpen(false);
  });

  matchMedia('(min-width: 700px)').addEventListener('change', (e) => {
    if (!e.matches || !open) return;
    const focused = sheet.contains(document.activeElement);
    setOpen(false, true);
    if (focused) document.querySelector<HTMLElement>('.header nav a')?.focus();
  });
}
