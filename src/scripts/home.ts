// Motion below the hero. The CSS layout is the finished page: start states are only set here, so
// without this script, or with reduced motion, everything is simply in place.
// Two scroll scenes (the prawns pull back, the dining room opens), one rising statement, quiet reveals.
import { gsap, ScrollTrigger, SplitText, ready } from './motion';

const one = (selector: string, root: ParentNode = document) => root.querySelector<HTMLElement>(selector);
const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];

// A sticky scene: its progress drives one continuous move, and its copy arrives whole partway through.
function scene(section: HTMLElement, copy: HTMLElement | null, at: number, move: (tl: gsap.core.Timeline) => void) {
  section.classList.add('is-scene');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => copy?.classList.toggle('is-in', progress > at),
      onRefresh: ({ progress }) => copy?.classList.toggle('is-in', progress > at),
    },
  });
  move(tl);
  return () => {
    section.classList.remove('is-scene');
    copy?.classList.remove('is-in');
  };
}

// The chilli prawns fill the screen's height, never wider than their 1080 px, then settle in the layout.
function workScene() {
  const section = one('[data-work-scene]');
  const film = section && one('.tile-lead .film', section);
  const caption = section && one('.tile-lead figcaption', section);
  if (!section || !film || !caption) return;
  const box = () => {
    // Layout offsets, so neither the transform nor the scroll position skews the measurement.
    let x = film.offsetWidth / 2;
    let y = film.offsetHeight / 2;
    for (let el: HTMLElement | null = film; el && el !== section; el = el.offsetParent as HTMLElement | null) {
      if (el.classList.contains('work-stage')) break;
      x += el.offsetLeft;
      y += el.offsetTop;
    }
    return { x, y };
  };
  return scene(section, one('[data-work-head]'), 0.5, (tl) => {
    tl.from(film, {
      x: () => innerWidth / 2 - box().x,
      y: () => innerHeight / 2 - box().y,
      scale: () => Math.min(1080 / film.offsetWidth, Math.max(1, (innerHeight / film.offsetHeight) * 1.02)),
      duration: 1,
      ease: 'power2.inOut',
    }).from(caption, { opacity: 0, duration: 0.3 }, 0.7);
  });
}

function studioScene() {
  const section = one('[data-studio-scene]');
  const media = one('[data-studio-media]');
  if (!section || !media) return;
  return scene(section, one('[data-studio-copy]'), 0.6, (tl) => {
    tl.fromTo(
      media,
      { clipPath: 'inset(6% 30% 22% 30%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
    ).to({}, { duration: 0.15 });
  });
}

// Films and photos settle in once. Anything a jump has already passed plays straight away.
function reveals() {
  const items = all('[data-reveal]');
  gsap.set(items, { y: 28, opacity: 0 });
  ScrollTrigger.batch(items, {
    start: 'top 94%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.08, clearProps: 'transform,opacity' }),
  });
  return () => gsap.set(items, { clearProps: 'transform,opacity' });
}

function statement() {
  const text = one('[data-statement]');
  if (!text) return;
  SplitText.create(text, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    // Lines stay readable as they are; a label on a paragraph may not be announced.
    aria: 'none',
    onSplit: ({ lines }) =>
      gsap.from(lines, {
        yPercent: 105,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: text, start: 'top 80%', once: true },
      }),
  });
}

// The step nearest the reading line shows its photograph; pointing at a step does the same.
function steps() {
  const rows = all('[data-steps] > li');
  const show = (row: HTMLElement) => rows.forEach((other) => other.classList.toggle('is-active', other === row));
  for (const row of rows) {
    row.addEventListener('pointerenter', () => show(row));
    ScrollTrigger.create({
      trigger: row,
      start: 'top 62%',
      end: 'bottom 62%',
      onEnter: () => show(row),
      onEnterBack: () => show(row),
    });
  }
}

ready(() => {
  const motion = '(prefers-reduced-motion: no-preference)';
  const mm = gsap.matchMedia();
  // The scenes need room; phones, tablets and short screens get the finished layout.
  mm.add(`${motion} and (min-width: 1024px) and (min-height: 600px)`, () => {
    const undo = [workScene(), studioScene()];
    return () => undo.forEach((fn) => fn?.());
  });
  // On its own, so turning a tablet does not replay what has already been seen.
  mm.add(motion, () => {
    const undo = reveals();
    statement();
    return undo;
  });
  steps();

  const word = one('.footer-word');
  if (word) ScrollTrigger.create({ trigger: word, start: 'top 90%', once: true, onEnter: () => word.classList.add('is-in') });
});
